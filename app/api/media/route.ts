import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getCurrentSession, hasPermission } from "../../../lib/server/auth";
import { saveMediaBlob } from "../../../lib/server/blobUploads";
import { appendAuditLog, readDbAsync, writeDbAsync } from "../../../lib/server/store";
import type { MediaAsset } from "../../../lib/server/types";
import type { SupportedLocale } from "../../../lib/projectSettings";

const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/svg+xml",
  "audio/mpeg",
  "audio/mp4",
]);

const FORBIDDEN_EXT = /\.(exe|bat|cmd|sh|ps1|php|js|mjs|cjs|jsp|asp|aspx|dll|msi|scr|vbs|html|htm)$/i;
const MAX_UPLOAD_BYTES = 15 * 1024 * 1024; // 15 MB

export async function POST(req: NextRequest) {
  const session = await getCurrentSession();
  if (!session || !hasPermission(session.role, "media:manage")) {
    return NextResponse.json({ error: "Unauthorised — media:manage permission required." }, { status: 403 });
  }

  const db = await readDbAsync();
  if (db.runtimeConfig.sustainabilityArchiveMode) {
    return NextResponse.json({ error: "Platform is in read-only archive mode." }, { status: 423 });
  }

  const form = await req.formData();
  const file = form.get("file");
  const altText = String(form.get("altText") || "").trim();
  const visibility = form.get("visibility") === "private_wp6" ? "private_wp6" : "public";
  const category = String(form.get("category") || "Educational Asset").slice(0, 60);
  const licence = String(form.get("licence") || "CC BY-NC-SA 4.0").slice(0, 80);
  const copyrightHolder = String(form.get("copyrightHolder") || "SpeakUP Consortium").slice(0, 80);
  const rawLocale = String(form.get("locale") || "en");
  const locale = (["en", "pl", "ro", "cs", "et"].includes(rawLocale) ? rawLocale : "en") as SupportedLocale;

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Binary file field 'file' is required." }, { status: 400 });
  }
  if (!altText) {
    return NextResponse.json({ error: "Accessible alternative text (altText) is mandatory (WCAG 2.2 AA)." }, { status: 400 });
  }
  if (FORBIDDEN_EXT.test(file.name) || !ALLOWED_MIME_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: `Unsupported or unsafe file type (${file.type || file.name}). Allowed: PDF, PNG, JPEG, WebP, SVG, MP3.` },
      { status: 400 }
    );
  }
  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json({ error: "File size must be between 1 byte and 15 MB." }, { status: 400 });
  }

  const assetId = `blob_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;
  const safeFilename = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const bytes = await file.arrayBuffer();

  await saveMediaBlob(assetId, bytes, file.type, safeFilename);

  const asset: MediaAsset = {
    id: assetId,
    filename: safeFilename,
    folder: visibility === "private_wp6" ? "wp6-evidence" : "uploads",
    category,
    tags: ["uploaded"],
    visibility,
    mimeType: file.type,
    sizeBytes: file.size,
    locale,
    altText,
    copyrightHolder,
    licence,
    approvalStatus: hasPermission(session.role, "pages:publish") ? "Published" : "Under Review",
    url: `/api/media/${assetId}`,
    uploadedBy: session.email,
    uploadedAt: new Date().toISOString(),
  };

  db.media.unshift(asset);
  appendAuditLog(db, session, "MEDIA_BINARY_UPLOADED", "media", asset.id, `Uploaded ${visibility} file '${safeFilename}' (${file.size} bytes)`);
  await writeDbAsync(db);

  return NextResponse.json({ ok: true, asset });
}
