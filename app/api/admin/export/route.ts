import { NextRequest, NextResponse } from "next/server";
import { canAccessPartnerScope, getCurrentSession, hasPermission } from "../../../../lib/server/auth";
import { readDb, syncDynamicKpis } from "../../../../lib/server/store";

function escapeCsvCell(val: unknown): string {
  const s = String(val ?? "").replace(/"/g, '""');
  return `"${s}"`;
}

export async function GET(req: NextRequest) {
  const session = await getCurrentSession();
  if (!session || (!hasPermission(session.role, "analytics:view") && !hasPermission(session.role, "wp6:submit_evidence"))) {
    return NextResponse.json({ error: "Unauthorised export request." }, { status: 403 });
  }

  const type = req.nextUrl.searchParams.get("type") || "wp6_evidence";
  const db = readDb();
  syncDynamicKpis(db);

  let rows: string[][] = [];
  let filename = `speakup-${type}-${new Date().toISOString().slice(0, 10)}.csv`;

  if (type === "wp6_evidence") {
    const items = db.wp6Evidence.filter((ev) => canAccessPartnerScope(session, ev.partnerId));
    rows = [
      ["Activity Code", "Partner", "Country", "Date", "Type", "WP Task", "Audience", "Channel", "Verified Reach", "Engagement", "Participants", "Status", "Published URL", "Submitted By", "Reviewed By"],
      ...items.map((e) => [
        e.activityCode, e.partnerId, e.country, e.activityDate, e.activityType, e.wpTask,
        e.targetAudience, e.channel, String(e.verifiedReach), String(e.engagementCount),
        String(e.participantCount), e.verificationStatus, e.publishedUrl, e.submittedBy, e.reviewedBy || "",
      ]),
    ];
  } else if (type === "kpis") {
    filename = `speakup-kpi-register-${new Date().toISOString().slice(0, 10)}.csv`;
    rows = [
      ["Indicator Code", "Title", "WP", "Baseline", "Actual", "Contractual Target", "Unit", "Data Source", "Responsible Partner", "Verification Status", "Updated At"],
      ...db.kpis.map((k) => [
        k.code, k.title, k.wpCode, String(k.baselineValue), String(k.actualValue),
        k.targetValue === null ? "Pending DoA Confirmation" : String(k.targetValue),
        k.unit, k.dataSource, k.responsiblePartner, k.verificationStatus, k.updatedAt,
      ]),
    ];
  } else {
    filename = `speakup-analytics-aggregates-${new Date().toISOString().slice(0, 10)}.csv`;
    rows = [
      ["Date", "Locale", "Metric Category", "Aggregate Count"],
      ...db.analytics.map((a) => [a.date, a.locale, a.category, String(a.count)]),
    ];
  }

  // UTF-8 BOM (\uFEFF) ensures clean Excel opening across Polish, Romanian, Czech, and Estonian characters
  const csvContent = "\uFEFF" + rows.map((r) => r.map(escapeCsvCell).join(",")).join("\r\n");

  return new NextResponse(csvContent, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
