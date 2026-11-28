import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  canAccessPartnerScope,
  getCurrentSession,
  getPermissionsForRole,
  hasPermission,
} from "../../../../lib/server/auth";
import { appendAuditLog, readDb, syncDynamicKpis, writeDb } from "../../../../lib/server/store";
import type { CmsPageRecord, Wp6EvidenceRecord, ResourceItem, GlossaryTerm, MediaAsset } from "../../../../lib/server/types";

const FORBIDDEN_UPLOAD_EXT = /\.(exe|bat|cmd|sh|ps1|php|js|mjs|cjs|jsp|asp|aspx|dll|msi|scr|vbs|html|htm)$/i;

export async function GET() {
  const session = await getCurrentSession();
  if (!session || !hasPermission(session.role, "studio:view")) {
    return NextResponse.json({ error: "Unauthorised — Admin Studio sign-in required." }, { status: 401 });
  }

  const db = readDb();
  syncDynamicKpis(db);

  // Enforce partner scoping on private WP6 evidence and restricted safeguarding reports!
  const visibleWp6Evidence = db.wp6Evidence.filter((ev) => canAccessPartnerScope(session, ev.partnerId));
  const visibleSafeguarding = hasPermission(session.role, "safeguarding:view_restricted") ? db.safeguardingReports : [];

  // Compute multilingual completeness report (MP-05)
  const contentGroups = Array.from(new Set(db.pages.map((p) => p.contentGroupId)));
  const languageCompleteness = contentGroups.map((cg) => {
    const groupPages = db.pages.filter((p) => p.contentGroupId === cg);
    const enSource = groupPages.find((p) => p.locale === "en") || groupPages[0];
    const localesStatus = (["en", "pl", "ro", "cs", "et"] as const).map((loc) => {
      const found = groupPages.find((p) => p.locale === loc);
      return {
        locale: loc,
        exists: Boolean(found),
        status: found?.status || "Missing",
        isOutdated: found?.isOutdated || false,
      };
    });
    return {
      contentGroupId: cg,
      slug: enSource?.slug || cg,
      sourceTitle: enSource?.title || cg,
      sourceVersion: enSource?.sourceVersion || 1,
      localesStatus,
    };
  });

  return NextResponse.json({
    session,
    permissions: getPermissionsForRole(session.role),
    runtimeConfig: db.runtimeConfig,
    pages: db.pages,
    revisions: db.revisions.slice(0, 60),
    languageCompleteness,
    glossary: db.glossary,
    media: db.media.filter((m) => m.visibility === "public" || hasPermission(session.role, "wp6:verify_evidence") || hasPermission(session.role, "wp6:submit_evidence")),
    academyModules: db.academyModules,
    resources: db.resources,
    schoolNetwork: hasPermission(session.role, "resources:manage") ? db.schoolNetwork : [],
    newsletters: db.newsletters,
    subscriberCount: db.subscribers.filter((s) => s.status !== "unsubscribed").length,
    podcasts: db.podcasts,
    events: db.events,
    wp6Evidence: visibleWp6Evidence,
    aiTools: db.aiTools,
    pactSignatures: hasPermission(session.role, "community:moderate") ? db.pactSignatures : [],
    safeguardingReports: visibleSafeguarding,
    researchEntries: db.researchEntries,
    countryHelpContacts: db.countryHelpContacts,
    goodPractices: db.goodPractices,
    kpis: db.kpis,
    wpMilestones: db.wpMilestones,
    analytics: hasPermission(session.role, "analytics:view") ? db.analytics : [],
    users: hasPermission(session.role, "users:manage") ? db.users : [],
    auditLogs: db.auditLogs.slice(0, 100),
  });
}

export async function POST(req: NextRequest) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }

  const body = await req.json();
  const action = String(body.action || "");
  const db = readDb();

  if (db.runtimeConfig.sustainabilityArchiveMode && action !== "toggle_archive_mode") {
    return NextResponse.json(
      { error: "Platform is in Post-Project Sustainability Read-Only Archive Mode. Disable archive mode first to edit." },
      { status: 423 }
    );
  }

  switch (action) {
    /* ── MP-04 & MP-05: Save / Create Dynamic Block Page + Auto-Outdate Translations + Save Revision ── */
    case "save_page": {
      const incoming = body.page as CmsPageRecord;
      if (!incoming?.slug || !incoming?.title || !incoming?.locale) {
        return NextResponse.json({ error: "Slug, title, and locale are required." }, { status: 400 });
      }
      const wantsPublish = incoming.status === "Published" || incoming.status === "Approved" || incoming.status === "Scheduled";
      if (wantsPublish && !hasPermission(session.role, "pages:publish")) {
        return NextResponse.json({ error: "Your role cannot approve or publish pages directly; save as Draft or Under Review." }, { status: 403 });
      }
      if (!hasPermission(session.role, "pages:edit") && !hasPermission(session.role, "translations:edit")) {
        return NextResponse.json({ error: "Insufficient permissions to edit pages." }, { status: 403 });
      }
      if (!canAccessPartnerScope(session, incoming.ownerPartnerId || session.partnerId) && session.role !== "translator") {
        return NextResponse.json({ error: "Partner scope restriction: you may only edit pages assigned to your partner." }, { status: 403 });
      }

      const cleanSlug = incoming.slug.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
      const existingIdx = db.pages.findIndex((p) => p.id === incoming.id);
      const now = new Date().toISOString();

      if (existingIdx >= 0) {
        const prev = db.pages[existingIdx];
        const nextSourceVer = prev.locale === "en" ? prev.sourceVersion + 1 : prev.sourceVersion;
        const updated: CmsPageRecord = {
          ...prev,
          ...incoming,
          slug: cleanSlug,
          sourceVersion: nextSourceVer,
          isOutdated: incoming.locale !== "en" ? false : prev.isOutdated,
          updatedAt: now,
          updatedBy: session.email,
        };
        db.pages[existingIdx] = updated;

        // Save immutable revision snapshot (MP-04 Section 4)
        db.revisions.unshift({
          id: `rev-${crypto.randomUUID().slice(0, 8)}`,
          pageId: updated.id,
          version: nextSourceVer,
          status: updated.status,
          savedAt: now,
          savedBy: session.email,
          note: String(body.revisionNote || `Updated (${updated.status})`),
          snapshot: structuredClone(updated),
        });

        // MP-05: If English source page changed, automatically flag sibling translations as outdated!
        if (updated.locale === "en") {
          for (const sibling of db.pages) {
            if (sibling.contentGroupId === updated.contentGroupId && sibling.locale !== "en") {
              sibling.isOutdated = true;
              sibling.sourceVersion = nextSourceVer;
            }
          }
        }

        appendAuditLog(db, session, "CMS_PAGE_UPDATED", "page", updated.id, `Updated page '${updated.slug}' (${updated.locale}) → ${updated.status}`);
      } else {
        const created: CmsPageRecord = {
          id: `page-${crypto.randomUUID().slice(0, 8)}`,
          contentGroupId: incoming.contentGroupId || `cg-${cleanSlug}`,
          slug: cleanSlug,
          locale: incoming.locale,
          title: incoming.title,
          summary: incoming.summary || "",
          status: wantsPublish ? incoming.status : "Draft",
          sourceVersion: 1,
          translatedFromVersion: 1,
          isOutdated: false,
          ownerPartnerId: incoming.ownerPartnerId || session.partnerId,
          assignedTranslator: incoming.assignedTranslator,
          reviewer: incoming.reviewer,
          reviewComments: incoming.reviewComments,
          blocks: incoming.blocks || [],
          updatedAt: now,
          updatedBy: session.email,
        };
        db.pages.unshift(created);
        db.revisions.unshift({
          id: `rev-${crypto.randomUUID().slice(0, 8)}`,
          pageId: created.id,
          version: 1,
          status: created.status,
          savedAt: now,
          savedBy: session.email,
          note: "Initial page creation",
          snapshot: structuredClone(created),
        });
        appendAuditLog(db, session, "CMS_PAGE_CREATED", "page", created.id, `Created page '${created.slug}' (${created.locale})`);
      }

      writeDb(db);
      return NextResponse.json({ ok: true });
    }

    case "restore_revision": {
      if (!hasPermission(session.role, "pages:edit")) {
        return NextResponse.json({ error: "Permission denied." }, { status: 403 });
      }
      const rev = db.revisions.find((r) => r.id === body.revisionId);
      if (!rev) return NextResponse.json({ error: "Revision not found." }, { status: 404 });
      const idx = db.pages.findIndex((p) => p.id === rev.pageId);
      if (idx >= 0) {
        db.pages[idx] = { ...structuredClone(rev.snapshot), updatedAt: new Date().toISOString(), updatedBy: session.email };
        appendAuditLog(db, session, "CMS_REVISION_RESTORED", "page", rev.pageId, `Restored revision ${rev.id} (v${rev.version})`);
        writeDb(db);
      }
      return NextResponse.json({ ok: true });
    }

    /* ── MP-05: Glossary Management ── */
    case "save_glossary": {
      if (!hasPermission(session.role, "translations:edit") && !hasPermission(session.role, "translations:approve")) {
        return NextResponse.json({ error: "Permission denied." }, { status: 403 });
      }
      const g = body.term as GlossaryTerm;
      if (!g?.termEn) return NextResponse.json({ error: "English source term required." }, { status: 400 });
      const entry: GlossaryTerm = {
        id: g.id || `gl-${crypto.randomUUID().slice(0, 6)}`,
        termEn: g.termEn,
        translations: g.translations,
        category: g.category || "General",
        notes: g.notes || "",
        updatedAt: new Date().toISOString(),
      };
      const idx = db.glossary.findIndex((x) => x.id === entry.id);
      if (idx >= 0) db.glossary[idx] = entry;
      else db.glossary.unshift(entry);
      appendAuditLog(db, session, "GLOSSARY_SAVED", "glossary", entry.id, `Saved glossary term '${entry.termEn}'`);
      writeDb(db);
      return NextResponse.json({ ok: true });
    }

    /* ── MP-04: Media Library Metadata Registration with Strict Security Validation ── */
    case "register_media": {
      if (!hasPermission(session.role, "media:manage")) {
        return NextResponse.json({ error: "Permission denied." }, { status: 403 });
      }
      const m = body.asset as Partial<MediaAsset>;
      if (!m?.filename || !m?.altText) {
        return NextResponse.json({ error: "Filename and accessible alternative text (altText) are mandatory." }, { status: 400 });
      }
      if (FORBIDDEN_UPLOAD_EXT.test(m.filename)) {
        return NextResponse.json({ error: "Security Block: Executable, script, or active HTML files are prohibited." }, { status: 400 });
      }
      const asset: MediaAsset = {
        id: `med-${crypto.randomUUID().slice(0, 8)}`,
        filename: m.filename.replace(/[^a-zA-Z0-9._-]/g, "_"),
        folder: m.folder || "general",
        category: m.category || "Educational Asset",
        tags: m.tags || [],
        visibility: m.visibility === "private_wp6" ? "private_wp6" : "public",
        mimeType: m.mimeType || "application/pdf",
        sizeBytes: Math.min(Number(m.sizeBytes) || 1024, 25 * 1024 * 1024),
        locale: m.locale || "en",
        altText: m.altText,
        copyrightHolder: m.copyrightHolder || "SpeakUP Consortium",
        licence: m.licence || "CC BY-NC-SA 4.0",
        approvalStatus: hasPermission(session.role, "pages:publish") ? (m.approvalStatus || "Published") : "Under Review",
        url: m.url || "#",
        uploadedBy: session.email,
        uploadedAt: new Date().toISOString(),
      };
      db.media.unshift(asset);
      appendAuditLog(db, session, "MEDIA_REGISTERED", "media", asset.id, `Registered ${asset.visibility} asset '${asset.filename}'`);
      writeDb(db);
      return NextResponse.json({ ok: true });
    }

    /* ── MP-07: Resource Library Item Creation / Update ── */
    case "save_resource": {
      if (!hasPermission(session.role, "resources:manage")) {
        return NextResponse.json({ error: "Permission denied." }, { status: 403 });
      }
      const r = body.resource as Partial<ResourceItem>;
      if (!r?.title || !r?.sourceUrl) {
        return NextResponse.json({ error: "Resource title and verified source URL are required." }, { status: 400 });
      }
      const item: ResourceItem = {
        id: r.id || `res-${crypto.randomUUID().slice(0, 8)}`,
        contentGroupId: r.contentGroupId || `cg-res-${Date.now()}`,
        title: r.title,
        description: r.description || "",
        resourceType: r.resourceType || "PDF",
        locale: r.locale || "en",
        targetAudience: r.targetAudience || "Educators",
        ageGroup: r.ageGroup || "All Ages",
        topic: r.topic || "Anti-Hate Education",
        authorOrPartner: r.authorOrPartner || session.partnerId.toUpperCase(),
        partnerId: session.partnerId,
        wpCode: r.wpCode || "WP5",
        publicationDate: r.publicationDate || new Date().toISOString().split("T")[0],
        version: r.version || "1.0",
        licence: r.licence || "CC BY-NC-SA 4.0",
        fileSizeLabel: r.fileSizeLabel || "Verified Link",
        accessibilityInfo: r.accessibilityInfo || "Accessible digital resource",
        status: hasPermission(session.role, "pages:publish") ? (r.status || "Published") : "Under Review",
        sourceUrl: r.sourceUrl,
        isOfficialExternal: Boolean(r.isOfficialExternal),
        views: Number(r.views) || 0,
        downloads: Number(r.downloads) || 0,
      };
      const idx = db.resources.findIndex((x) => x.id === item.id);
      if (idx >= 0) db.resources[idx] = item;
      else db.resources.unshift(item);
      appendAuditLog(db, session, "RESOURCE_SAVED", "resource", item.id, `Saved resource '${item.title}' (${item.status})`);
      writeDb(db);
      return NextResponse.json({ ok: true });
    }

    /* ── MP-08: Private Partner WP6 Dissemination Evidence Submission & Verification ── */
    case "submit_wp6_evidence": {
      if (!hasPermission(session.role, "wp6:submit_evidence")) {
        return NextResponse.json({ error: "Permission denied." }, { status: 403 });
      }
      const ev = body.evidence as Partial<Wp6EvidenceRecord>;
      if (!ev?.activityDate || !ev?.description || !ev?.channel) {
        return NextResponse.json({ error: "Activity date, communication channel, and description are required." }, { status: 400 });
      }
      const record: Wp6EvidenceRecord = {
        id: `wp6-${crypto.randomUUID().slice(0, 8)}`,
        activityCode: `WP6-${session.partnerId.toUpperCase().slice(0, 4)}-${String(db.wp6Evidence.length + 1).padStart(3, "0")}`,
        partnerId: session.partnerId,
        country: ev.country || "PL",
        activityDate: ev.activityDate,
        activityType: ev.activityType || "Social Media",
        wpTask: ev.wpTask || "WP6.2",
        targetAudience: ev.targetAudience || "Youth & Educators",
        channel: ev.channel,
        description: ev.description,
        publishedUrl: ev.publishedUrl || "",
        verifiedReach: Math.max(0, Number(ev.verifiedReach) || 0),
        engagementCount: Math.max(0, Number(ev.engagementCount) || 0),
        participantCount: Math.max(0, Number(ev.participantCount) || 0),
        evidenceFilename: ev.evidenceFilename ? ev.evidenceFilename.replace(/[^a-zA-Z0-9._-]/g, "_") : undefined,
        verificationStatus: "Submitted",
        submittedBy: session.email,
        createdAt: new Date().toISOString(),
      };
      db.wp6Evidence.unshift(record);
      syncDynamicKpis(db);
      appendAuditLog(db, session, "WP6_EVIDENCE_SUBMITTED", "wp6_evidence", record.id, `Submitted private WP6 evidence ${record.activityCode}`);
      writeDb(db);
      return NextResponse.json({ ok: true, record });
    }

    case "verify_wp6_evidence": {
      if (!hasPermission(session.role, "wp6:verify_evidence")) {
        return NextResponse.json({ error: "Only WP6 Managers, Quality Reviewers, or Coordinators can verify dissemination evidence." }, { status: 403 });
      }
      const target = db.wp6Evidence.find((e) => e.id === body.evidenceId);
      if (!target) return NextResponse.json({ error: "Evidence record not found." }, { status: 404 });
      target.verificationStatus = body.status === "Verified" ? "Verified" : "Returned";
      target.reviewerNote = String(body.reviewerNote || "");
      target.reviewedBy = session.email;
      syncDynamicKpis(db);
      appendAuditLog(db, session, "WP6_EVIDENCE_REVIEWED", "wp6_evidence", target.id, `Marked ${target.activityCode} as ${target.verificationStatus}`);
      writeDb(db);
      return NextResponse.json({ ok: true });
    }

    /* ── MP-09: Responsible AI Tool Kill-Switch Toggle ── */
    case "toggle_ai_tool": {
      if (!hasPermission(session.role, "ai:configure")) {
        return NextResponse.json({ error: "Only Project Coordinator or Super Admin can toggle AI tools." }, { status: 403 });
      }
      const tool = db.aiTools.find((t) => t.id === body.toolId);
      if (!tool) return NextResponse.json({ error: "AI tool not found." }, { status: 404 });
      tool.enabled = Boolean(body.enabled);
      tool.updatedAt = new Date().toISOString();
      appendAuditLog(db, session, "AI_TOOL_TOGGLED", "ai_tool", tool.id, `Set ${tool.name} enabled=${tool.enabled}`);
      writeDb(db);
      return NextResponse.json({ ok: true });
    }

    /* ── MP-10: Moderate Anti-Hate Pact Submissions ── */
    case "moderate_pact": {
      if (!hasPermission(session.role, "community:moderate")) {
        return NextResponse.json({ error: "Permission denied." }, { status: 403 });
      }
      const sig = db.pactSignatures.find((s) => s.id === body.signatureId);
      if (!sig) return NextResponse.json({ error: "Record not found." }, { status: 404 });
      sig.status = body.status;
      syncDynamicKpis(db);
      appendAuditLog(db, session, "PACT_MODERATED", "pact", sig.id, `Set Pact record ${sig.id} to ${sig.status}`);
      writeDb(db);
      return NextResponse.json({ ok: true });
    }

    /* ── MP-15: Post-Project Sustainability Read-Only Archive Mode Toggle ── */
    case "toggle_archive_mode": {
      if (!hasPermission(session.role, "settings:manage")) {
        return NextResponse.json({ error: "Permission denied." }, { status: 403 });
      }
      db.runtimeConfig.sustainabilityArchiveMode = Boolean(body.enabled);
      db.runtimeConfig.updatedAt = new Date().toISOString();
      appendAuditLog(
        db,
        session,
        "SUSTAINABILITY_ARCHIVE_MODE_CHANGED",
        "settings",
        "runtimeConfig",
        `Set sustainabilityArchiveMode=${db.runtimeConfig.sustainabilityArchiveMode}`
      );
      writeDb(db);
      return NextResponse.json({ ok: true });
    }

    default:
      return NextResponse.json({ error: `Unknown studio action: ${action}` }, { status: 400 });
  }
}
