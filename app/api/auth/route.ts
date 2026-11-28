import { NextRequest, NextResponse } from "next/server";
import {
  SESSION_COOKIE_NAME,
  getCurrentSession,
  getPermissionsForRole,
  signSessionToken,
  verifyAdminCredentials,
} from "../../../lib/server/auth";
import { appendAuditLog, readDbAsync, writeDbAsync } from "../../../lib/server/store";

export async function GET() {
  const session = await getCurrentSession();
  const db = await readDbAsync();
  if (!session) {
    return NextResponse.json({
      authenticated: false,
      allowLocalDemoLogin: db.runtimeConfig.allowLocalDemoLogin,
      availableDemoProfiles: db.runtimeConfig.allowLocalDemoLogin
        ? db.users.map((u) => ({ id: u.id, email: u.email, displayName: u.displayName, role: u.role, partnerId: u.partnerId }))
        : [],
    });
  }

  return NextResponse.json({
    authenticated: true,
    session,
    permissions: getPermissionsForRole(session.role),
    sustainabilityArchiveMode: db.runtimeConfig.sustainabilityArchiveMode,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const db = await readDbAsync();

    let matchedUser = null;

    if (body.demoUserId && db.runtimeConfig.allowLocalDemoLogin && process.env.NODE_ENV !== "production") {
      matchedUser = db.users.find((u) => u.id === body.demoUserId && u.active) || null;
    } else if (body.email && body.password) {
      matchedUser = verifyAdminCredentials(String(body.email), String(body.password), db.users);
    }

    if (!matchedUser) {
      return NextResponse.json({ error: "Invalid credentials or inactive account." }, { status: 401 });
    }

    const token = signSessionToken({
      userId: matchedUser.id,
      email: matchedUser.email,
      displayName: matchedUser.displayName,
      role: matchedUser.role,
      partnerId: matchedUser.partnerId,
    });

    appendAuditLog(
      db,
      { userId: matchedUser.id, email: matchedUser.email, role: matchedUser.role, partnerId: matchedUser.partnerId },
      "AUTH_LOGIN_SUCCESS",
      "session",
      matchedUser.id,
      `Signed in to SpeakUP Admin Studio as ${matchedUser.role} (${matchedUser.partnerId})`
    );
    await writeDbAsync(db);

    const res = NextResponse.json({
      ok: true,
      user: {
        userId: matchedUser.id,
        email: matchedUser.email,
        displayName: matchedUser.displayName,
        role: matchedUser.role,
        partnerId: matchedUser.partnerId,
      },
      permissions: getPermissionsForRole(matchedUser.role),
    });

    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Malformed login request." }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}
