import crypto from "node:crypto";
import { cookies } from "next/headers";
import type { AdminUser, PartnerId, UserRole } from "./types";

export const SESSION_COOKIE_NAME = "speakup_studio_session";

export type Permission =
  | "studio:view"
  | "pages:edit"
  | "pages:publish"
  | "translations:edit"
  | "translations:approve"
  | "academy:manage"
  | "resources:manage"
  | "wp6:submit_evidence"
  | "wp6:verify_evidence"
  | "media:manage"
  | "ai:configure"
  | "community:moderate"
  | "safeguarding:view_restricted"
  | "analytics:view"
  | "users:manage"
  | "settings:manage";

const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  super_admin: [
    "studio:view", "pages:edit", "pages:publish", "translations:edit", "translations:approve",
    "academy:manage", "resources:manage", "wp6:submit_evidence", "wp6:verify_evidence",
    "media:manage", "ai:configure", "community:moderate", "safeguarding:view_restricted",
    "analytics:view", "users:manage", "settings:manage",
  ],
  project_coordinator: [
    "studio:view", "pages:edit", "pages:publish", "translations:edit", "translations:approve",
    "academy:manage", "resources:manage", "wp6:submit_evidence", "wp6:verify_evidence",
    "media:manage", "ai:configure", "community:moderate", "safeguarding:view_restricted",
    "analytics:view", "settings:manage",
  ],
  partner_admin: [
    "studio:view", "pages:edit", "translations:edit", "resources:manage",
    "wp6:submit_evidence", "media:manage", "analytics:view",
  ],
  wp_manager: [
    "studio:view", "pages:edit", "pages:publish", "academy:manage", "resources:manage",
    "wp6:submit_evidence", "wp6:verify_evidence", "community:moderate", "analytics:view",
  ],
  content_editor: [
    "studio:view", "pages:edit", "academy:manage", "resources:manage", "media:manage", "wp6:submit_evidence",
  ],
  translator: [
    "studio:view", "translations:edit",
  ],
  quality_reviewer: [
    "studio:view", "translations:approve", "pages:publish", "wp6:verify_evidence", "analytics:view",
  ],
  educator: [
    "studio:view", "resources:manage",
  ],
  analytics_viewer: [
    "studio:view", "analytics:view",
  ],
};

function getSessionSecret(): string {
  return process.env.SPEAKUP_SESSION_SECRET || "speakup-v2-dev-local-hmac-secret-change-in-prod-2026";
}

export interface SessionPayload {
  userId: string;
  email: string;
  displayName: string;
  role: UserRole;
  partnerId: PartnerId;
  exp: number;
}

export function signSessionToken(payload: Omit<SessionPayload, "exp">, ttlSeconds = 60 * 60 * 12): string {
  const full: SessionPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const encoded = Buffer.from(JSON.stringify(full), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", getSessionSecret()).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token?: string | null): SessionPayload | null {
  if (!token || !token.includes(".")) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;
  const expected = crypto.createHmac("sha256", getSessionSecret()).update(encoded).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as SessionPayload;
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function signActionToken(data: Record<string, string>, ttlSeconds = 60 * 60 * 48): string {
  const payload = { ...data, exp: Math.floor(Date.now() / 1000) + ttlSeconds };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", getSessionSecret()).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifyActionToken(token?: string | null): Record<string, string> | null {
  if (!token || !token.includes(".")) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;
  const expected = crypto.createHmac("sha256", getSessionSecret()).update(encoded).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function hashPasswordScrypt(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

export function verifyPasswordScrypt(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, salt, expectedHex] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, "hex");
  return derived.length === expected.length && crypto.timingSafeEqual(derived, expected);
}

export async function getCurrentSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(raw);
}

export function hasPermission(role: UserRole, permission: Permission): boolean {
  return (ROLE_PERMISSIONS[role] || []).includes(permission);
}

export function canAccessPartnerScope(session: SessionPayload, targetPartnerId?: PartnerId): boolean {
  if (!targetPartnerId) return true;
  if (
    session.role === "super_admin" ||
    session.role === "project_coordinator" ||
    session.role === "wp_manager" ||
    session.role === "quality_reviewer" ||
    session.role === "analytics_viewer"
  ) {
    return true;
  }
  return session.partnerId === targetPartnerId;
}

export function getPermissionsForRole(role: UserRole): Permission[] {
  return ROLE_PERMISSIONS[role] || [];
}

export function verifyAdminCredentials(email: string, password: string, users: AdminUser[]): AdminUser | null {
  const normalizedEmail = email.trim().toLowerCase();
  const user = users.find((u) => u.email.toLowerCase() === normalizedEmail && u.active);
  if (!user) return null;

  // 1. Individual per-user scrypt password hash takes precedence whenever set
  if (user.passwordHash) {
    return verifyPasswordScrypt(password, user.passwordHash) ? user : null;
  }

  // 2. Bootstrap fallback password via environment variable
  const configuredPass = process.env.SPEAKUP_ADMIN_PASSWORD || "SpeakUP-Dev-2026!";
  const a = Buffer.from(password);
  const b = Buffer.from(configuredPass);
  if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
    return user;
  }
  return null;
}
