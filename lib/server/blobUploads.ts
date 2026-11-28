import fs from "node:fs";
import path from "node:path";
import { getDeployStore, getStore } from "@netlify/blobs";

const LOCAL_UPLOAD_DIR = path.join(process.cwd(), "data", "uploads");

function isNetlifyRuntime(): boolean {
  return Boolean(process.env.NETLIFY || process.env.NETLIFY_BLOBS_CONTEXT || process.env.SITE_ID);
}

/**
 * Opens an isolated deploy store on previews and an EU-region (eu-central-1) strong-consistency store in production,
 * strictly following Netlify Blobs isolation & GDPR data-residency best practices.
 */
function openNetlifyUploadStore() {
  if (process.env.CONTEXT === "production") {
    return getStore({ name: "speakup-uploads", region: "eu-central-1", consistency: "strong" });
  }
  return getDeployStore("speakup-uploads");
}

export async function saveMediaBlob(
  blobId: string,
  bytes: ArrayBuffer,
  mimeType: string,
  filename: string
): Promise<void> {
  if (isNetlifyRuntime()) {
    const store = openNetlifyUploadStore();
    await store.set(blobId, bytes, {
      metadata: { mimeType, filename },
    });
    return;
  }

  if (!fs.existsSync(LOCAL_UPLOAD_DIR)) {
    fs.mkdirSync(LOCAL_UPLOAD_DIR, { recursive: true });
  }
  fs.writeFileSync(path.join(LOCAL_UPLOAD_DIR, blobId), Buffer.from(bytes));
  fs.writeFileSync(
    path.join(LOCAL_UPLOAD_DIR, `${blobId}.meta.json`),
    JSON.stringify({ mimeType, filename }),
    "utf-8"
  );
}

export async function readMediaBlob(
  blobId: string
): Promise<{ data: ArrayBuffer; mimeType: string; filename: string } | null> {
  const safeKey = blobId.replace(/[^a-zA-Z0-9_-]/g, "");
  if (!safeKey) return null;

  if (isNetlifyRuntime()) {
    const store = openNetlifyUploadStore();
    const entry = await store.getWithMetadata(safeKey, { type: "arrayBuffer", consistency: "strong" });
    if (entry === null || !entry.data) return null;
    const meta = (entry.metadata || {}) as { mimeType?: string; filename?: string };
    return {
      data: entry.data,
      mimeType: meta.mimeType || "application/octet-stream",
      filename: meta.filename || safeKey,
    };
  }

  const binPath = path.join(LOCAL_UPLOAD_DIR, safeKey);
  const metaPath = path.join(LOCAL_UPLOAD_DIR, `${safeKey}.meta.json`);
  if (!fs.existsSync(binPath)) return null;
  const buf = fs.readFileSync(binPath);
  const meta = fs.existsSync(metaPath)
    ? (JSON.parse(fs.readFileSync(metaPath, "utf-8")) as { mimeType?: string; filename?: string })
    : {};
  return {
    data: buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength),
    mimeType: meta.mimeType || "application/octet-stream",
    filename: meta.filename || safeKey,
  };
}
