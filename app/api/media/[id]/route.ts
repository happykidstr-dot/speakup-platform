import { NextRequest, NextResponse } from "next/server";
import { getCurrentSession, hasPermission } from "../../../../lib/server/auth";
import { readMediaBlob } from "../../../../lib/server/blobUploads";
import { readDbAsync } from "../../../../lib/server/store";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = await readDbAsync();
  const meta = db.media.find((m) => m.id === id);

  if (!meta) {
    return NextResponse.json({ error: "Media asset not found." }, { status: 404 });
  }

  // Enforce private access control on non-public or unpublished blobs (Netlify Blobs House Rule 4)
  if (meta.visibility === "private_wp6" || meta.approvalStatus !== "Published") {
    const session = await getCurrentSession();
    if (
      !session ||
      (!hasPermission(session.role, "wp6:verify_evidence") &&
        !hasPermission(session.role, "wp6:submit_evidence") &&
        !hasPermission(session.role, "media:manage"))
    ) {
      return NextResponse.json({ error: "Restricted consortium media asset." }, { status: 403 });
    }
  }

  const blob = await readMediaBlob(id);
  if (!blob) {
    return NextResponse.json({ error: "Stored binary object missing." }, { status: 404 });
  }

  // Serve SVG as attachment to prevent inline script execution if uploaded
  const disposition =
    blob.mimeType === "image/svg+xml"
      ? `attachment; filename="${blob.filename}"`
      : `inline; filename="${blob.filename}"`;

  return new NextResponse(blob.data, {
    status: 200,
    headers: {
      "Content-Type": blob.mimeType,
      "Content-Disposition": disposition,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": meta.visibility === "public" ? "public, max-age=3600" : "private, no-store",
    },
  });
}
