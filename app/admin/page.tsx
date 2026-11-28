"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { DynamicBlockRenderer } from "../../components/DynamicBlockRenderer";
import type {
  CmsBlock,
  CmsBlockType,
  CmsPageRecord,
  CmsRevision,
  GlossaryTerm,
  MediaAsset,
  ResourceItem,
  Wp6EvidenceRecord,
  AiToolSetting,
  PactSignatureRecord,
  SafeguardingSubmission,
  KpiIndicator,
  WpMilestoneRecord,
  AuditLogEntry,
} from "../../lib/server/types";
import type { PublicationStatus, SupportedLocale } from "../../lib/projectSettings";

const ALL_30_BLOCK_TYPES: CmsBlockType[] = [
  "hero_banner", "rich_text", "image", "image_gallery", "video", "audio",
  "podcast", "pdf_viewer", "downloadable_document", "call_to_action", "statistics", "cards",
  "accordion", "faq", "timeline", "partner_logos", "team_members", "events",
  "news_feed", "newsletter", "testimonials", "quote", "interactive_quiz", "survey",
  "contact_form", "external_links", "table", "infographic", "learning_module", "eu_funding_acknowledgement",
];

const PUBLICATION_STATUSES: PublicationStatus[] = [
  "Draft", "Under Review", "Translation Required", "Approved", "Scheduled", "Published", "Archived",
];

type StudioTab =
  | "dashboard"
  | "pages"
  | "translations"
  | "wp6"
  | "resources"
  | "media"
  | "ai"
  | "community"
  | "observatory"
  | "settings"
  | "audit";

export default function SpeakUpAdminStudioPage() {
  const [authLoading, setAuthLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [demoProfiles, setDemoProfiles] = useState<{ id: string; email: string; displayName: string; role: string; partnerId: string }[]>([]);
  const [emailInput, setEmailInput] = useState("coordinator@feri.org.pl");
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");

  // Studio payload
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [studio, setStudio] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<StudioTab>("dashboard");
  const [toast, setToast] = useState<string>("");

  // Dynamic Block Builder state
  const [editingPage, setEditingPage] = useState<CmsPageRecord | null>(null);
  const [previewWidth, setPreviewWidth] = useState<"375px" | "768px" | "100%">("100%");
  const [dragIdx, setDragIdx] = useState<number | null>(null);

  // Side-by-Side Translation Studio state
  const [selectedTransGroup, setSelectedTransGroup] = useState<string>("cg-campaign-welcome");
  const [targetLocale, setTargetLocale] = useState<SupportedLocale>("pl");
  const [newGlossaryEn, setNewGlossaryEn] = useState("");
  const [newGlossaryPl, setNewGlossaryPl] = useState("");
  const [newGlossaryRo, setNewGlossaryRo] = useState("");
  const [newGlossaryCs, setNewGlossaryCs] = useState("");
  const [newGlossaryEt, setNewGlossaryEt] = useState("");

  // WP6 Evidence form
  const [evForm, setEvForm] = useState({
    country: "PL" as "PL" | "EE" | "CZ" | "RO" | "EU",
    activityDate: new Date().toISOString().slice(0, 10),
    activityType: "Social Media" as Wp6EvidenceRecord["activityType"],
    wpTask: "WP6.2",
    targetAudience: "Youth & Educators",
    channel: "",
    description: "",
    publishedUrl: "",
    verifiedReach: 0,
    engagementCount: 0,
    participantCount: 0,
    evidenceFilename: "",
  });

  // Resource form
  const [resForm, setResForm] = useState({
    title: "",
    description: "",
    resourceType: "PDF" as ResourceItem["resourceType"],
    locale: "en" as SupportedLocale,
    targetAudience: "Educators" as ResourceItem["targetAudience"],
    wpCode: "WP5",
    sourceUrl: "",
    status: "Under Review" as PublicationStatus,
  });

  // Media registration & binary upload state
  const [mediaForm, setMediaForm] = useState({
    filename: "",
    folder: "wp6-campaigns",
    altText: "",
    visibility: "public" as "public" | "private_wp6",
    licence: "CC BY-NC-SA 4.0",
    url: "",
  });
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadAlt, setUploadAlt] = useState("");
  const [uploadVis, setUploadVis] = useState<"public" | "private_wp6">("public");
  const [kpiDrafts, setKpiDrafts] = useState<Record<string, string>>({});
  const [newPasswordInput, setNewPasswordInput] = useState("");
  const [dpoEmailInput, setDpoEmailInput] = useState("");
  const [generalEmailInput, setGeneralEmailInput] = useState("");
  const [safeguardingEmailInput, setSafeguardingEmailInput] = useState("");

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 4200);
  };

  const loadStudio = async () => {
    const res = await fetch("/api/admin/studio");
    if (res.ok) {
      const data = await res.json();
      setStudio(data);
      setAuthenticated(true);
      setDpoEmailInput(data.runtimeConfig?.dpoEmail || "privacy@feri.org.pl");
      setGeneralEmailInput(data.runtimeConfig?.generalEmail || "contact@feri.org.pl");
      setSafeguardingEmailInput(data.runtimeConfig?.safeguardingEmail || "safeguarding@feri.org.pl");
      const kMap: Record<string, string> = {};
      for (const k of data.kpis || []) {
        kMap[k.id] = k.targetValue === null || k.targetValue === undefined ? "" : String(k.targetValue);
      }
      setKpiDrafts(kMap);
      if (!editingPage && data.pages?.length > 0) {
        setEditingPage(structuredClone(data.pages[0]));
      }
    } else {
      setAuthenticated(false);
    }
  };

  useEffect(() => {
    fetch("/api/auth/")
      .then((r) => r.json())
      .then((data) => {
        setDemoProfiles(data.availableDemoProfiles || []);
        if (data.authenticated) {
          loadStudio().finally(() => setAuthLoading(false));
        } else {
          setAuthLoading(false);
        }
      })
      .catch(() => setAuthLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogin = async (e: React.FormEvent, demoUserId?: string) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/auth/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(demoUserId ? { demoUserId } : { email: emailInput, password: passwordInput }),
    });
    const data = await res.json();
    if (!res.ok) {
      setAuthError(data.error || "Sign-in failed.");
      return;
    }
    await loadStudio();
  };

  const handleLogout = async () => {
    await fetch("/api/auth/", { method: "DELETE" });
    setAuthenticated(false);
    setStudio(null);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const runAction = async (payload: Record<string, any>, successMsg: string) => {
    const res = await fetch("/api/admin/studio/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      notify(`❌ ${data.error || "Action blocked"}`);
      return false;
    }
    notify(`✅ ${successMsg}`);
    await loadStudio();
    return true;
  };

  if (authLoading) {
    return <div style={{ padding: "4rem", textAlign: "center" }}>Loading SpeakUP Admin Studio...</div>;
  }

  /* ── Unauthenticated Sign-In View ── */
  if (!authenticated || !studio) {
    return (
      <main id="main-content" style={{ minHeight: "100dvh", background: "rgb(10,15,35)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
        <div style={{ width: "100%", maxWidth: "520px", background: "white", color: "rgb(var(--color-text))", borderRadius: "var(--radius-xl)", padding: "2.5rem", boxShadow: "var(--shadow-xl)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
            <img src="/speakup-logo.svg" alt="SpeakUP against Hate" style={{ height: 38 }} />
            <span className="badge badge-eu">ADMIN STUDIO V2</span>
          </div>
          <h1 style={{ fontSize: "1.5rem", marginBottom: "0.4rem" }}>SpeakUP Admin Studio</h1>
          <p style={{ fontSize: "0.88rem", color: "rgb(var(--color-text-muted))", marginBottom: "1.5rem" }}>
            Role-based CMS, 30-Block Builder, Translation Studio, WP6 Dissemination Evidence Register & Impact Observatory.
          </p>

          {authError && (
            <div role="alert" style={{ padding: "0.75rem 1rem", background: "rgba(239,68,68,0.1)", color: "rgb(220,38,38)", borderRadius: "8px", fontSize: "0.85rem", marginBottom: "1rem", fontWeight: 600 }}>
              {authError}
            </div>
          )}

          <form onSubmit={(e) => handleLogin(e)} style={{ display: "flex", flexDirection: "column", gap: "0.9rem", marginBottom: "1.5rem" }}>
            <div>
              <label htmlFor="admin-email" style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.3rem" }}>Consortium Email</label>
              <input id="admin-email" type="email" required value={emailInput} onChange={(e) => setEmailInput(e.target.value)} style={{ width: "100%", padding: "0.65rem 0.9rem", border: "1.5px solid rgb(var(--color-border))", borderRadius: "8px" }} />
            </div>
            <div>
              <label htmlFor="admin-pass" style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.3rem" }}>Password</label>
              <input id="admin-pass" type="password" required value={passwordInput} onChange={(e) => setPasswordInput(e.target.value)} placeholder="Configured via SPEAKUP_ADMIN_PASSWORD" style={{ width: "100%", padding: "0.65rem 0.9rem", border: "1.5px solid rgb(var(--color-border))", borderRadius: "8px" }} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Sign In with Password</button>
          </form>

          {demoProfiles.length > 0 && (
            <div style={{ borderTop: "1px solid rgb(var(--color-border))", paddingTop: "1.25rem" }}>
              <div style={{ fontSize: "0.74rem", fontWeight: 800, textTransform: "uppercase", color: "rgb(13,110,253)", marginBottom: "0.5rem" }}>
                🧪 Local Dev Role Switcher (9 RBAC Roles — Disabled in Production)
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.45rem" }}>
                {demoProfiles.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={(e) => handleLogin(e, p.id)}
                    style={{
                      textAlign: "left",
                      padding: "0.5rem 0.65rem",
                      borderRadius: "8px",
                      border: "1px solid rgb(var(--color-border))",
                      background: "rgb(var(--color-surface-2))",
                      cursor: "pointer",
                      fontSize: "0.75rem",
                    }}
                  >
                    <div style={{ fontWeight: 700, color: "rgb(var(--color-text))" }}>{p.role}</div>
                    <div style={{ color: "rgb(var(--color-text-muted))", fontSize: "0.68rem" }}>{p.partnerId.toUpperCase()}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div style={{ marginTop: "1.25rem", textAlign: "center" }}>
            <Link href="/" style={{ fontSize: "0.84rem", fontWeight: 600 }}>← Return to Public Platform</Link>
          </div>
        </div>
      </main>
    );
  }

  const perms: string[] = studio.permissions || [];
  const can = (p: string) => perms.includes(p);

  /* ── Block Builder Helpers ── */
  const addBlock = (type: CmsBlockType) => {
    if (!editingPage) return;
    const nextBlock: CmsBlock = {
      id: `blk-${Math.random().toString(36).slice(2, 8)}`,
      type,
      order: editingPage.blocks.length + 1,
      visible: true,
      locale: editingPage.locale,
      status: "Published",
      heading: `New ${type.replace(/_/g, " ")} block`,
      body: "Enter verified educational content here.",
    };
    setEditingPage({ ...editingPage, blocks: [...editingPage.blocks, nextBlock] });
  };

  const moveBlock = (fromIdx: number, toIdx: number) => {
    if (!editingPage || toIdx < 0 || toIdx >= editingPage.blocks.length) return;
    const copy = [...editingPage.blocks];
    const [moved] = copy.splice(fromIdx, 1);
    copy.splice(toIdx, 0, moved);
    setEditingPage({
      ...editingPage,
      blocks: copy.map((b, idx) => ({ ...b, order: idx + 1 })),
    });
  };

  const duplicateBlock = (idx: number) => {
    if (!editingPage) return;
    const orig = editingPage.blocks[idx];
    const clone: CmsBlock = { ...structuredClone(orig), id: `blk-${Math.random().toString(36).slice(2, 8)}`, heading: `${orig.heading || ""} (Copy)` };
    const copy = [...editingPage.blocks];
    copy.splice(idx + 1, 0, clone);
    setEditingPage({ ...editingPage, blocks: copy.map((b, i) => ({ ...b, order: i + 1 })) });
  };

  const navItems: { id: StudioTab; icon: string; label: string }[] = [
    { id: "dashboard", icon: "📊", label: "Dashboard & Status" },
    { id: "pages", icon: "🧱", label: "Pages & Block Builder" },
    { id: "translations", icon: "🌐", label: "Translation Studio" },
    { id: "wp6", icon: "📣", label: "WP6 Evidence & Media" },
    { id: "resources", icon: "📚", label: "Resources & Schools" },
    { id: "media", icon: "🖼️", label: "Media Repository" },
    { id: "ai", icon: "🤖", label: "AI Safety Controls" },
    { id: "community", icon: "✊", label: "Pact & Safeguarding" },
    { id: "observatory", icon: "📈", label: "KPIs, WPs & Exports" },
    { id: "settings", icon: "⚙️", label: "Settings & Sustainability" },
    { id: "audit", icon: "📜", label: "Audit Logs" },
  ];

  const sourceEnPage: CmsPageRecord | undefined = studio.pages.find(
    (p: CmsPageRecord) => p.contentGroupId === selectedTransGroup && p.locale === "en"
  );
  const targetTransPage: CmsPageRecord | undefined = studio.pages.find(
    (p: CmsPageRecord) => p.contentGroupId === selectedTransGroup && p.locale === targetLocale
  );

  return (
    <div style={{ minHeight: "100dvh", display: "grid", gridTemplateColumns: "260px 1fr", background: "rgb(var(--color-bg))" }} className="module-layout-responsive">
      {/* Sidebar */}
      <aside style={{ background: "rgb(10,15,35)", color: "white", padding: "1.25rem", borderRadius: "var(--radius-lg)", position: "sticky", top: "1rem", alignSelf: "start" }}>
        <div style={{ marginBottom: "1.25rem", paddingBottom: "1rem", borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
          <div style={{ fontWeight: 800, fontSize: "1.05rem", color: "rgb(255,204,0)" }}>SpeakUP Studio</div>
          <div style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.85)", marginTop: "0.25rem" }}>{studio.session.displayName}</div>
          <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.6)", textTransform: "uppercase" }}>
            Role: {studio.session.role} · {studio.session.partnerId}
          </div>
        </div>

        <nav aria-label="Admin Studio modules" style={{ display: "flex", flexDirection: "column", gap: "0.25rem", marginBottom: "1.25rem" }}>
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.55rem",
                padding: "0.58rem 0.75rem",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                fontSize: "0.82rem",
                fontWeight: activeTab === item.id ? 700 : 500,
                background: activeTab === item.id ? "rgb(13,110,253)" : "transparent",
                color: activeTab === item.id ? "white" : "rgba(255,255,255,0.78)",
              }}
            >
              <span aria-hidden="true">{item.icon}</span> {item.label}
            </button>
          ))}
        </nav>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: "1rem" }}>
          <Link href="/" style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.8rem", textDecoration: "none" }}>🌐 Open Public Site ↗</Link>
          <button type="button" onClick={handleLogout} style={{ background: "rgba(239,68,68,0.2)", color: "#fca5a5", border: "1px solid rgba(239,68,68,0.4)", borderRadius: "8px", padding: "0.45rem", fontSize: "0.78rem", fontWeight: 700, cursor: "pointer" }}>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main id="main-content" style={{ minWidth: 0 }}>
        {toast && (
          <div role="status" style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", background: "rgb(10,15,35)", color: "white", padding: "0.75rem 1.5rem", borderRadius: "999px", boxShadow: "var(--shadow-xl)", zIndex: 9999, fontSize: "0.88rem", fontWeight: 600 }}>
            {toast}
          </div>
        )}

        {studio.runtimeConfig.sustainabilityArchiveMode && (
          <div style={{ background: "rgba(245,158,11,0.16)", border: "1px solid rgba(245,158,11,0.4)", padding: "0.85rem 1.25rem", borderRadius: "var(--radius-md)", marginBottom: "1.25rem", fontSize: "0.85rem", fontWeight: 600 }}>
            🏛️ Post-Project Sustainability Read-Only Archive Mode is ACTIVE. Content mutations and public submissions are locked until disabled in Settings.
          </div>
        )}

        {/* ── 1. DASHBOARD ── */}
        {activeTab === "dashboard" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "1.75rem" }}>
              <h1 style={{ fontSize: "1.5rem", marginBottom: "0.35rem" }}>SpeakUP Admin Studio Overview</h1>
              <p style={{ color: "rgb(var(--color-text-muted))", fontSize: "0.9rem", margin: 0 }}>
                Signed in as <strong>{studio.session.email}</strong> ({studio.session.role} · Partner scope: <strong>{studio.session.partnerId.toUpperCase()}</strong>). Backend RBAC enforced on all mutations.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "1rem" }}>
              {[
                { label: "CMS Pages", val: studio.pages.length },
                { label: "Academy Modules", val: `${studio.academyModules.filter((m: { status: string }) => m.status === "Published").length} / 6 Published` },
                { label: "WP6 Evidence (Scoped)", val: studio.wp6Evidence.length },
                { label: "Approved Resources", val: studio.resources.filter((r: { status: string }) => r.status === "Published").length },
                { label: "Newsletter Opt-Ins", val: studio.subscriberCount },
                { label: "Enabled AI Tools", val: `${studio.aiTools.filter((t: AiToolSetting) => t.enabled).length} / 6` },
              ].map((s) => (
                <div key={s.label} className="card" style={{ padding: "1.25rem" }}>
                  <div style={{ fontSize: "0.74rem", color: "rgb(var(--color-text-muted))", textTransform: "uppercase", fontWeight: 700 }}>{s.label}</div>
                  <div style={{ fontSize: "1.4rem", fontWeight: 800, color: "rgb(var(--color-primary))", marginTop: "0.25rem" }}>{s.val}</div>
                </div>
              ))}
            </div>

            {/* Language Completeness Matrix (MP-05) */}
            <div className="card" style={{ padding: "1.75rem" }}>
              <h2 style={{ fontSize: "1.15rem", marginBottom: "1rem" }}>🌐 Multilingual Completeness Matrix (EN / PL / RO / CS / ET)</h2>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.84rem" }}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid rgb(var(--color-border))", textAlign: "left" }}>
                      <th style={{ padding: "0.6rem" }}>Page / Slug</th>
                      <th style={{ padding: "0.6rem" }}>Source v</th>
                      {["EN", "PL", "RO", "CS", "ET"].map((l) => (
                        <th key={l} style={{ padding: "0.6rem" }}>{l}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {studio.languageCompleteness.map((row: { contentGroupId: string; slug: string; sourceTitle: string; sourceVersion: number; localesStatus: { locale: string; status: string; isOutdated: boolean }[] }) => (
                      <tr key={row.contentGroupId} style={{ borderBottom: "1px solid rgb(var(--color-border))" }}>
                        <td style={{ padding: "0.65rem" }}>
                          <strong>{row.sourceTitle}</strong>
                          <div style={{ fontSize: "0.74rem", color: "rgb(var(--color-text-muted))" }}>
                            <Link href={`/p/${row.slug}/`}>/p/{row.slug}/ ↗</Link>
                          </div>
                        </td>
                        <td style={{ padding: "0.65rem" }}>v{row.sourceVersion}</td>
                        {row.localesStatus.map((ls) => (
                          <td key={ls.locale} style={{ padding: "0.65rem" }}>
                            <span style={{
                              padding: "0.18rem 0.55rem",
                              borderRadius: "999px",
                              fontSize: "0.7rem",
                              fontWeight: 700,
                              background: ls.status === "Published" ? "rgba(16,185,129,0.14)" : ls.status === "Missing" ? "rgba(239,68,68,0.1)" : "rgba(245,158,11,0.14)",
                              color: ls.status === "Published" ? "rgb(5,150,105)" : ls.status === "Missing" ? "rgb(220,38,38)" : "rgb(180,83,9)",
                            }}>
                              {ls.status} {ls.isOutdated ? "⚠️ Outdated" : ""}
                            </span>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ── 2. PAGES & 30-BLOCK DYNAMIC PAGE BUILDER (MP-04) ── */}
        {activeTab === "pages" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
              <div>
                <h2 style={{ fontSize: "1.25rem", margin: 0 }}>🧱 Dynamic Block Page Builder</h2>
                <p style={{ fontSize: "0.82rem", color: "rgb(var(--color-text-muted))", margin: 0 }}>
                  Supports 30 block types, drag-and-drop / keyboard reorder, 7-stage workflow, responsive preview, and revision history.
                </p>
              </div>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                <select
                  aria-label="Select page to edit"
                  value={editingPage?.id || ""}
                  onChange={(e) => {
                    const found = studio.pages.find((p: CmsPageRecord) => p.id === e.target.value);
                    if (found) setEditingPage(structuredClone(found));
                  }}
                  style={{ padding: "0.5rem 0.85rem", borderRadius: "8px", border: "1px solid rgb(var(--color-border))" }}
                >
                  {studio.pages.map((p: CmsPageRecord) => (
                    <option key={p.id} value={p.id}>
                      [{p.locale.toUpperCase()}] {p.slug} — {p.status}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() =>
                    setEditingPage({
                      id: "",
                      contentGroupId: `cg-custom-${Date.now()}`,
                      slug: "new-consortium-page",
                      locale: "en",
                      title: "New SpeakUP Page",
                      summary: "",
                      status: "Draft",
                      sourceVersion: 1,
                      translatedFromVersion: 1,
                      isOutdated: false,
                      ownerPartnerId: studio.session.partnerId,
                      blocks: [],
                      updatedAt: new Date().toISOString(),
                      updatedBy: studio.session.email,
                    })
                  }
                >
                  + New Page
                </button>
              </div>
            </div>

            {editingPage && (
              <>
                <div className="card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0.85rem" }}>
                    <div>
                      <label style={{ fontSize: "0.76rem", fontWeight: 700 }}>Slug (`/p/[slug]/`)</label>
                      <input value={editingPage.slug} onChange={(e) => setEditingPage({ ...editingPage, slug: e.target.value })} style={{ width: "100%", padding: "0.55rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }} />
                    </div>
                    <div>
                      <label style={{ fontSize: "0.76rem", fontWeight: 700 }}>Language (ISO)</label>
                      <select value={editingPage.locale} onChange={(e) => setEditingPage({ ...editingPage, locale: e.target.value as SupportedLocale })} style={{ width: "100%", padding: "0.55rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }}>
                        {["en", "pl", "ro", "cs", "et"].map((l) => <option key={l} value={l}>{l.toUpperCase()}</option>)}
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: "0.76rem", fontWeight: 700 }}>Workflow Status</label>
                      <select value={editingPage.status} onChange={(e) => setEditingPage({ ...editingPage, status: e.target.value as PublicationStatus })} style={{ width: "100%", padding: "0.55rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }}>
                        {PUBLICATION_STATUSES.map((st) => <option key={st} value={st}>{st}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label style={{ fontSize: "0.76rem", fontWeight: 700 }}>Page Title</label>
                    <input value={editingPage.title} onChange={(e) => setEditingPage({ ...editingPage, title: e.target.value })} style={{ width: "100%", padding: "0.55rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }} />
                  </div>
                  <div>
                    <label style={{ fontSize: "0.76rem", fontWeight: 700 }}>Summary / Editorial Review Note</label>
                    <input value={editingPage.summary} onChange={(e) => setEditingPage({ ...editingPage, summary: e.target.value })} style={{ width: "100%", padding: "0.55rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }} />
                  </div>

                  {/* Add Any of 30 Block Types */}
                  <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap", paddingTop: "0.5rem", borderTop: "1px solid rgb(var(--color-border))" }}>
                    <span style={{ fontSize: "0.78rem", fontWeight: 700 }}>+ Add Block (30 Types):</span>
                    <select
                      aria-label="Add block type"
                      defaultValue=""
                      onChange={(e) => {
                        if (e.target.value) {
                          addBlock(e.target.value as CmsBlockType);
                          e.target.value = "";
                        }
                      }}
                      style={{ padding: "0.45rem 0.75rem", borderRadius: "8px", border: "1px solid rgb(var(--color-border))" }}
                    >
                      <option value="">Choose block type...</option>
                      {ALL_30_BLOCK_TYPES.map((bt) => (
                        <option key={bt} value={bt}>{bt.replace(/_/g, " ")}</option>
                      ))}
                    </select>

                    <div style={{ marginLeft: "auto", display: "flex", gap: "0.5rem" }}>
                      <Link href={`/p/${editingPage.slug}/`} target="_blank" className="btn btn-ghost btn-sm">
                        Open Public URL ↗
                      </Link>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => runAction({ action: "save_page", page: editingPage }, `Saved '${editingPage.slug}' (${editingPage.status})`)}
                      >
                        💾 Save Page & Create Revision
                      </button>
                    </div>
                  </div>
                </div>

                {/* Block List with Drag & Drop + Accessible Up/Down/Duplicate/Hide/Delete */}
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {editingPage.blocks.map((blk, idx) => (
                    <div
                      key={blk.id}
                      draggable
                      onDragStart={() => setDragIdx(idx)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => {
                        if (dragIdx !== null && dragIdx !== idx) moveBlock(dragIdx, idx);
                        setDragIdx(null);
                      }}
                      className="card"
                      style={{ padding: "1.15rem", opacity: blk.visible ? 1 : 0.55, borderLeft: "4px solid rgb(13,110,253)" }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem", flexWrap: "wrap" }}>
                        <strong style={{ fontSize: "0.82rem", textTransform: "uppercase", color: "rgb(13,110,253)" }}>
                          ⠿ #{idx + 1} · {blk.type.replace(/_/g, " ")}
                        </strong>
                        <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>
                          <button type="button" onClick={() => moveBlock(idx, idx - 1)} disabled={idx === 0} style={{ padding: "0.2rem 0.5rem", fontSize: "0.75rem", cursor: "pointer" }}>↑</button>
                          <button type="button" onClick={() => moveBlock(idx, idx + 1)} disabled={idx === editingPage.blocks.length - 1} style={{ padding: "0.2rem 0.5rem", fontSize: "0.75rem", cursor: "pointer" }}>↓</button>
                          <button type="button" onClick={() => duplicateBlock(idx)} style={{ padding: "0.2rem 0.55rem", fontSize: "0.75rem", cursor: "pointer" }}>Duplicate</button>
                          <button
                            type="button"
                            onClick={() => {
                              const copy = [...editingPage.blocks];
                              copy[idx] = { ...blk, visible: !blk.visible };
                              setEditingPage({ ...editingPage, blocks: copy });
                            }}
                            style={{ padding: "0.2rem 0.55rem", fontSize: "0.75rem", cursor: "pointer" }}
                          >
                            {blk.visible ? "Hide" : "Show"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingPage({ ...editingPage, blocks: editingPage.blocks.filter((_, i) => i !== idx) })}
                            style={{ padding: "0.2rem 0.55rem", fontSize: "0.75rem", color: "rgb(220,38,38)", cursor: "pointer" }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.65rem", marginBottom: "0.65rem" }}>
                        <input
                          placeholder="Heading"
                          value={blk.heading || ""}
                          onChange={(e) => {
                            const copy = [...editingPage.blocks];
                            copy[idx] = { ...blk, heading: e.target.value };
                            setEditingPage({ ...editingPage, blocks: copy });
                          }}
                          style={{ padding: "0.45rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px", fontSize: "0.84rem" }}
                        />
                        <input
                          placeholder="Accessibility Alt / ARIA Label"
                          value={blk.a11yAlt || blk.a11yAriaLabel || ""}
                          onChange={(e) => {
                            const copy = [...editingPage.blocks];
                            copy[idx] = { ...blk, a11yAlt: e.target.value, a11yAriaLabel: e.target.value };
                            setEditingPage({ ...editingPage, blocks: copy });
                          }}
                          style={{ padding: "0.45rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px", fontSize: "0.84rem" }}
                        />
                      </div>

                      <textarea
                        rows={3}
                        placeholder="Body content"
                        value={blk.body || ""}
                        onChange={(e) => {
                          const copy = [...editingPage.blocks];
                          copy[idx] = { ...blk, body: e.target.value };
                          setEditingPage({ ...editingPage, blocks: copy });
                        }}
                        style={{ width: "100%", padding: "0.5rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px", fontSize: "0.84rem", marginBottom: "0.5rem" }}
                      />

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.5rem" }}>
                        <input
                          placeholder="CTA Label (optional)"
                          value={blk.ctaLabel || ""}
                          onChange={(e) => {
                            const copy = [...editingPage.blocks];
                            copy[idx] = { ...blk, ctaLabel: e.target.value };
                            setEditingPage({ ...editingPage, blocks: copy });
                          }}
                          style={{ padding: "0.4rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px", fontSize: "0.8rem" }}
                        />
                        <input
                          placeholder="CTA Link (/learn)"
                          value={blk.ctaHref || ""}
                          onChange={(e) => {
                            const copy = [...editingPage.blocks];
                            copy[idx] = { ...blk, ctaHref: e.target.value };
                            setEditingPage({ ...editingPage, blocks: copy });
                          }}
                          style={{ padding: "0.4rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px", fontSize: "0.8rem" }}
                        />
                        <input
                          placeholder="Media URL (optional)"
                          value={blk.mediaUrl || ""}
                          onChange={(e) => {
                            const copy = [...editingPage.blocks];
                            copy[idx] = { ...blk, mediaUrl: e.target.value };
                            setEditingPage({ ...editingPage, blocks: copy });
                          }}
                          style={{ padding: "0.4rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px", fontSize: "0.8rem" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Live Responsive Preview */}
                <div className="card" style={{ padding: "1.5rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", flexWrap: "wrap", gap: "0.5rem" }}>
                    <h3 style={{ fontSize: "1.05rem", margin: 0 }}>👁️ Pre-Publication Responsive Preview</h3>
                    <div style={{ display: "flex", gap: "0.4rem" }}>
                      {(["375px", "768px", "100%"] as const).map((w) => (
                        <button
                          key={w}
                          type="button"
                          onClick={() => setPreviewWidth(w)}
                          style={{
                            padding: "0.3rem 0.7rem",
                            borderRadius: "999px",
                            border: "1px solid rgb(var(--color-border))",
                            background: previewWidth === w ? "rgb(13,110,253)" : "white",
                            color: previewWidth === w ? "white" : "rgb(var(--color-text))",
                            fontSize: "0.75rem",
                            fontWeight: 700,
                            cursor: "pointer",
                          }}
                        >
                          {w === "375px" ? "📱 Mobile" : w === "768px" ? "📟 Tablet" : "🖥️ Desktop"}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div style={{ width: previewWidth, maxWidth: "100%", margin: "0 auto", border: "1px dashed rgb(var(--color-border))", borderRadius: "12px", padding: "1.25rem", background: "rgb(var(--color-bg))" }}>
                    <DynamicBlockRenderer blocks={editingPage.blocks} previewMode />
                  </div>
                </div>

                {/* Revision History & Restore */}
                <div className="card" style={{ padding: "1.5rem" }}>
                  <h3 style={{ fontSize: "1.05rem", marginBottom: "0.75rem" }}>🕒 Revision History & Version Restore</h3>
                  {studio.revisions.filter((r: CmsRevision) => r.pageId === editingPage.id).length === 0 ? (
                    <p style={{ fontSize: "0.84rem", color: "rgb(var(--color-text-muted))", margin: 0 }}>Save changes above to record versioned snapshots.</p>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      {studio.revisions
                        .filter((r: CmsRevision) => r.pageId === editingPage.id)
                        .slice(0, 6)
                        .map((rev: CmsRevision) => (
                          <div key={rev.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.55rem 0.85rem", background: "rgb(var(--color-surface-2))", borderRadius: "8px", fontSize: "0.82rem" }}>
                            <span>
                              <strong>v{rev.version}</strong> ({rev.status}) · {rev.savedAt.slice(0, 16).replace("T", " ")} by {rev.savedBy} — {rev.note}
                            </span>
                            <button type="button" className="btn btn-outline btn-sm" onClick={() => runAction({ action: "restore_revision", revisionId: rev.id }, `Restored revision v${rev.version}`)}>
                              Restore
                            </button>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {/* ── 3. TRANSLATION STUDIO & GLOSSARY (MP-05) ── */}
        {activeTab === "translations" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "1.5rem" }}>
              <h2 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>🌐 Side-by-Side Translation Editor & Terminology Glossary</h2>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "1rem" }}>
                <select value={selectedTransGroup} onChange={(e) => setSelectedTransGroup(e.target.value)} style={{ padding: "0.5rem", borderRadius: "8px", border: "1px solid rgb(var(--color-border))" }}>
                  {studio.languageCompleteness.map((g: { contentGroupId: string; sourceTitle: string }) => (
                    <option key={g.contentGroupId} value={g.contentGroupId}>{g.sourceTitle}</option>
                  ))}
                </select>
                <select value={targetLocale} onChange={(e) => setTargetLocale(e.target.value as SupportedLocale)} style={{ padding: "0.5rem", borderRadius: "8px", border: "1px solid rgb(var(--color-border))" }}>
                  {(["pl", "ro", "cs", "et"] as const).map((l) => <option key={l} value={l}>Target: {l.toUpperCase()}</option>)}
                </select>
              </div>

              <div className="grid-2col-responsive" style={{ gap: "1.25rem" }}>
                <div style={{ background: "rgb(var(--color-surface-2))", padding: "1.25rem", borderRadius: "10px" }}>
                  <div style={{ fontSize: "0.75rem", fontWeight: 800, color: "rgb(13,110,253)", marginBottom: "0.4rem" }}>
                    SOURCE (EN · v{sourceEnPage?.sourceVersion || 1})
                  </div>
                  <h3 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>{sourceEnPage?.title || "No EN source"}</h3>
                  <p style={{ fontSize: "0.85rem", color: "rgb(var(--color-text-muted))" }}>{sourceEnPage?.summary}</p>
                </div>

                <div style={{ background: "white", border: "1px solid rgb(var(--color-border))", padding: "1.25rem", borderRadius: "10px" }}>
                  <div style={{ fontSize: "0.75rem", fontWeight: 800, color: "rgb(16,185,129)", marginBottom: "0.4rem" }}>
                    TARGET ({targetLocale.toUpperCase()}) — {targetTransPage ? `${targetTransPage.status}${targetTransPage.isOutdated ? " · ⚠️ Outdated vs EN" : ""}` : "Missing"}
                  </div>
                  <p style={{ fontSize: "0.85rem", marginBottom: "0.85rem" }}>
                    {targetTransPage ? targetTransPage.title : `No ${targetLocale.toUpperCase()} version created yet.`}
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      if (targetTransPage) {
                        setEditingPage(structuredClone(targetTransPage));
                      } else if (sourceEnPage) {
                        setEditingPage({
                          ...structuredClone(sourceEnPage),
                          id: "",
                          locale: targetLocale,
                          status: "Draft",
                          title: `[${targetLocale.toUpperCase()} Draft] ${sourceEnPage.title}`,
                        });
                      }
                      setActiveTab("pages");
                    }}
                  >
                    {targetTransPage ? `Edit ${targetLocale.toUpperCase()} in Block Builder →` : `+ Initialise ${targetLocale.toUpperCase()} Draft from EN →`}
                  </button>
                </div>
              </div>
            </div>

            {/* Terminology Glossary */}
            <div className="card" style={{ padding: "1.5rem" }}>
              <h3 style={{ fontSize: "1.1rem", marginBottom: "0.85rem" }}>📖 Consortium Terminology Glossary</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "0.5rem", marginBottom: "0.75rem" }}>
                <input placeholder="EN Term *" value={newGlossaryEn} onChange={(e) => setNewGlossaryEn(e.target.value)} style={{ padding: "0.45rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }} />
                <input placeholder="PL" value={newGlossaryPl} onChange={(e) => setNewGlossaryPl(e.target.value)} style={{ padding: "0.45rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }} />
                <input placeholder="RO" value={newGlossaryRo} onChange={(e) => setNewGlossaryRo(e.target.value)} style={{ padding: "0.45rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }} />
                <input placeholder="CS" value={newGlossaryCs} onChange={(e) => setNewGlossaryCs(e.target.value)} style={{ padding: "0.45rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }} />
                <input placeholder="ET" value={newGlossaryEt} onChange={(e) => setNewGlossaryEt(e.target.value)} style={{ padding: "0.45rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }} />
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={async () => {
                  const ok = await runAction(
                    {
                      action: "save_glossary",
                      term: {
                        termEn: newGlossaryEn,
                        translations: { en: newGlossaryEn, pl: newGlossaryPl, ro: newGlossaryRo, cs: newGlossaryCs, et: newGlossaryEt },
                        category: "Consortium Term",
                        notes: "",
                      },
                    },
                    "Glossary term saved"
                  );
                  if (ok) {
                    setNewGlossaryEn(""); setNewGlossaryPl(""); setNewGlossaryRo(""); setNewGlossaryCs(""); setNewGlossaryEt("");
                  }
                }}
              >
                + Save Glossary Entry
              </button>

              <div style={{ marginTop: "1rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {studio.glossary.map((g: GlossaryTerm) => (
                  <div key={g.id} style={{ padding: "0.65rem 0.9rem", background: "rgb(var(--color-surface-2))", borderRadius: "8px", fontSize: "0.82rem" }}>
                    <strong>EN: {g.termEn}</strong> · PL: {g.translations.pl} · RO: {g.translations.ro} · CS: {g.translations.cs} · ET: {g.translations.et}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── 4. WP6 DISSEMINATION EVIDENCE REGISTER & EXPORTS (MP-08) ── */}
        {activeTab === "wp6" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
              <div>
                <h2 style={{ fontSize: "1.25rem", margin: 0 }}>📣 Private WP6 Dissemination Evidence Register</h2>
                <p style={{ fontSize: "0.82rem", color: "rgb(var(--color-text-muted))", margin: 0 }}>
                  Confidential partner reporting repository (never exposed on public pages). Supports coordinator verification & Excel/CSV export.
                </p>
              </div>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <a href="/api/admin/export/?type=wp6_evidence" className="btn btn-primary btn-sm">📥 Export CSV / Excel</a>
                <button type="button" onClick={() => window.print()} className="btn btn-outline btn-sm">🖨️ Print WP6 Report</button>
              </div>
            </div>

            {can("wp6:submit_evidence") && (
              <form
                className="card"
                style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.85rem" }}
                onSubmit={async (e) => {
                  e.preventDefault();
                  const ok = await runAction({ action: "submit_wp6_evidence", evidence: evForm }, "WP6 dissemination evidence recorded");
                  if (ok) setEvForm({ ...evForm, channel: "", description: "", publishedUrl: "", verifiedReach: 0, engagementCount: 0, participantCount: 0 });
                }}
              >
                <h3 style={{ fontSize: "1rem", margin: 0 }}>+ Log Partner Dissemination Activity ({studio.session.partnerId.toUpperCase()})</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "0.65rem" }}>
                  <input type="date" required value={evForm.activityDate} onChange={(e) => setEvForm({ ...evForm, activityDate: e.target.value })} style={{ padding: "0.5rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }} />
                  <select value={evForm.country} onChange={(e) => setEvForm({ ...evForm, country: e.target.value as "PL" | "EE" | "CZ" | "RO" | "EU" })} style={{ padding: "0.5rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }}>
                    {["PL", "EE", "CZ", "RO", "EU"].map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <select value={evForm.activityType} onChange={(e) => setEvForm({ ...evForm, activityType: e.target.value as Wp6EvidenceRecord["activityType"] })} style={{ padding: "0.5rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }}>
                    {["Social Media", "Newsletter", "Podcast", "Workshop", "Webinar", "Press/Media", "Multiplier Event", "Policy Briefing"].map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <input required placeholder="Channel (e.g. LinkedIn, School Workshop)" value={evForm.channel} onChange={(e) => setEvForm({ ...evForm, channel: e.target.value })} style={{ padding: "0.5rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }} />
                </div>
                <textarea required rows={2} placeholder="Activity description & target group..." value={evForm.description} onChange={(e) => setEvForm({ ...evForm, description: e.target.value })} style={{ padding: "0.5rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }} />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "0.65rem" }}>
                  <input placeholder="Published URL (if public)" value={evForm.publishedUrl} onChange={(e) => setEvForm({ ...evForm, publishedUrl: e.target.value })} style={{ padding: "0.5rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }} />
                  <input type="number" min={0} placeholder="Verified Reach" value={evForm.verifiedReach || ""} onChange={(e) => setEvForm({ ...evForm, verifiedReach: Number(e.target.value) })} style={{ padding: "0.5rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }} />
                  <input type="number" min={0} placeholder="Participants" value={evForm.participantCount || ""} onChange={(e) => setEvForm({ ...evForm, participantCount: Number(e.target.value) })} style={{ padding: "0.5rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }} />
                  <input placeholder="Evidence filename ref" value={evForm.evidenceFilename} onChange={(e) => setEvForm({ ...evForm, evidenceFilename: e.target.value })} style={{ padding: "0.5rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }} />
                </div>
                <div>
                  <button type="submit" className="btn btn-primary btn-sm">Submit Private Evidence Record</button>
                </div>
              </form>
            )}

            <div className="card" style={{ padding: "1.5rem" }}>
              <h3 style={{ fontSize: "1.05rem", marginBottom: "0.75rem" }}>Recorded Dissemination Evidence ({studio.wp6Evidence.length})</h3>
              {studio.wp6Evidence.length === 0 ? (
                <p style={{ fontSize: "0.85rem", color: "rgb(var(--color-text-muted))", margin: 0 }}>No partner dissemination evidence submitted yet (zero fabricated records).</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                  {studio.wp6Evidence.map((ev: Wp6EvidenceRecord) => (
                    <div key={ev.id} style={{ padding: "0.85rem 1rem", background: "rgb(var(--color-surface-2))", borderRadius: "8px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
                      <div style={{ fontSize: "0.83rem" }}>
                        <strong>{ev.activityCode}</strong> · {ev.activityDate} · {ev.partnerId.toUpperCase()} ({ev.country}) · <em>{ev.activityType}</em>
                        <div style={{ color: "rgb(var(--color-text-muted))" }}>{ev.description} (Reach: {ev.verifiedReach}, Participants: {ev.participantCount})</div>
                      </div>
                      <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
                        <span className="badge badge-primary">{ev.verificationStatus}</span>
                        {can("wp6:verify_evidence") && ev.verificationStatus !== "Verified" && (
                          <button type="button" className="btn btn-primary btn-sm" onClick={() => runAction({ action: "verify_wp6_evidence", evidenceId: ev.id, status: "Verified" }, `Verified ${ev.activityCode}`)}>
                            ✓ Verify
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── 5. RESOURCES & SCHOOL NETWORK (MP-07) ── */}
        {activeTab === "resources" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <form
              className="card"
              style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}
              onSubmit={async (e) => {
                e.preventDefault();
                const ok = await runAction({ action: "save_resource", resource: resForm }, "Resource saved to catalogue");
                if (ok) setResForm({ ...resForm, title: "", description: "", sourceUrl: "" });
              }}
            >
              <h2 style={{ fontSize: "1.2rem", margin: 0 }}>📚 Publish Approved Educational Resource</h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.65rem" }}>
                <input required placeholder="Resource Title *" value={resForm.title} onChange={(e) => setResForm({ ...resForm, title: e.target.value })} style={{ padding: "0.5rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }} />
                <input required placeholder="Verified URL or /public file path *" value={resForm.sourceUrl} onChange={(e) => setResForm({ ...resForm, sourceUrl: e.target.value })} style={{ padding: "0.5rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }} />
              </div>
              <textarea rows={2} placeholder="Description" value={resForm.description} onChange={(e) => setResForm({ ...resForm, description: e.target.value })} style={{ padding: "0.5rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }} />
              <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
                <select value={resForm.status} onChange={(e) => setResForm({ ...resForm, status: e.target.value as PublicationStatus })} style={{ padding: "0.45rem", borderRadius: "6px", border: "1px solid rgb(var(--color-border))" }}>
                  {PUBLICATION_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <button type="submit" className="btn btn-primary btn-sm">Save Resource</button>
              </div>
            </form>

            <div className="card" style={{ padding: "1.5rem" }}>
              <h3 style={{ fontSize: "1.05rem", marginBottom: "0.75rem" }}>🏫 School Network Institutional Requests ({studio.schoolNetwork.length})</h3>
              {studio.schoolNetwork.length === 0 ? (
                <p style={{ fontSize: "0.85rem", color: "rgb(var(--color-text-muted))", margin: 0 }}>No institutional requests awaiting review.</p>
              ) : (
                studio.schoolNetwork.map((s: { id: string; institutionName: string; country: string; educatorRole: string; status: string }) => (
                  <div key={s.id} style={{ padding: "0.65rem", borderBottom: "1px solid rgb(var(--color-border))", fontSize: "0.84rem" }}>
                    <strong>{s.institutionName}</strong> ({s.country}) · {s.educatorRole} — <em>{s.status}</em>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ── 6. MEDIA REPOSITORY & NETLIFY BLOBS UPLOAD (MP-04) ── */}
        {activeTab === "media" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "1.5rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>☁️ Direct Binary File Upload (Netlify Blobs EU Region / Local Store)</h2>
              <p style={{ fontSize: "0.82rem", color: "rgb(var(--color-text-muted))", marginBottom: "1rem" }}>
                Allowed: PDF, PNG, JPEG, WebP, SVG, MP3 (max 15 MB). Private WP6 files require authenticated reviewer session to view.
              </p>
              <form
                style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "0.65rem" }}
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!uploadFile || !uploadAlt) return;
                  const fd = new FormData();
                  fd.append("file", uploadFile);
                  fd.append("altText", uploadAlt);
                  fd.append("visibility", uploadVis);
                  const res = await fetch("/api/media", { method: "POST", body: fd });
                  const data = await res.json();
                  if (!res.ok) {
                    notify(`Error: ${data.error || "Upload failed"}`);
                    return;
                  }
                  setUploadFile(null);
                  setUploadAlt("");
                  notify(`Uploaded binary file '${data.asset.filename}'`);
                  await loadStudio();
                }}
              >
                <input
                  type="file"
                  required
                  accept=".pdf,.png,.jpg,.jpeg,.webp,.svg,.mp3"
                  onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                  style={{ padding: "0.4rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }}
                />
                <input
                  required
                  placeholder="Mandatory Alt Text (WCAG 2.2 AA)"
                  value={uploadAlt}
                  onChange={(e) => setUploadAlt(e.target.value)}
                  style={{ padding: "0.5rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }}
                />
                <select
                  value={uploadVis}
                  onChange={(e) => setUploadVis(e.target.value as "public" | "private_wp6")}
                  style={{ padding: "0.5rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }}
                >
                  <option value="public">Public Educational Asset</option>
                  <option value="private_wp6">Private WP6 Evidence (Restricted)</option>
                </select>
                <button type="submit" className="btn btn-primary btn-sm">⬆️ Upload Binary File</button>
              </form>
            </div>

            <div className="card" style={{ padding: "1.5rem" }}>
              <h3 style={{ fontSize: "1.05rem", marginBottom: "0.75rem" }}>🖼️ External / Static Asset Metadata Registration</h3>
              <form
                style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0.65rem", marginBottom: "1.25rem" }}
                onSubmit={async (e) => {
                  e.preventDefault();
                  const ok = await runAction({ action: "register_media", asset: mediaForm }, "Media asset registered");
                  if (ok) setMediaForm({ ...mediaForm, filename: "", altText: "", url: "" });
                }}
              >
                <input required placeholder="Filename (e.g. toolkit-en.pdf)" value={mediaForm.filename} onChange={(e) => setMediaForm({ ...mediaForm, filename: e.target.value })} style={{ padding: "0.5rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }} />
                <input required placeholder="Mandatory Alt Text (WCAG)" value={mediaForm.altText} onChange={(e) => setMediaForm({ ...mediaForm, altText: e.target.value })} style={{ padding: "0.5rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }} />
                <select value={mediaForm.visibility} onChange={(e) => setMediaForm({ ...mediaForm, visibility: e.target.value as "public" | "private_wp6" })} style={{ padding: "0.5rem", border: "1px solid rgb(var(--color-border))", borderRadius: "6px" }}>
                  <option value="public">Public Approved Media</option>
                  <option value="private_wp6">Private WP6 Evidence</option>
                </select>
                <button type="submit" className="btn btn-outline btn-sm">Register Metadata</button>
              </form>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {studio.media.map((m: MediaAsset) => (
                  <div key={m.id} style={{ padding: "0.65rem 0.9rem", background: "rgb(var(--color-surface-2))", borderRadius: "8px", fontSize: "0.82rem", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                    <span><strong>{m.filename}</strong> [{m.visibility}] · Alt: &ldquo;{m.altText}&rdquo; · Licence: {m.licence}</span>
                    {m.url && m.url !== "#" && (
                      <a href={m.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">Open ↗</a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── 7. RESPONSIBLE AI LAB CONTROLS & KILL-SWITCHES (MP-09) ── */}
        {activeTab === "ai" && (
          <div className="card" style={{ padding: "1.75rem" }}>
            <h2 style={{ fontSize: "1.25rem", marginBottom: "0.4rem" }}>🤖 Responsible AI Tools — Emergency Kill-Switches & Quotas</h2>
            <p style={{ fontSize: "0.85rem", color: "rgb(var(--color-text-muted))", marginBottom: "1.25rem" }}>
              Per MP-09, all interactive AI tools default to <strong>Disabled</strong> until child-safety and privacy verification is approved. PII and prompt-injection blocks are tracked without storing user prompts.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {studio.aiTools.map((tool: AiToolSetting) => (
                <div key={tool.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem", background: "rgb(var(--color-surface-2))", borderRadius: "10px", flexWrap: "wrap", gap: "0.75rem" }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>{tool.name}</div>
                    <div style={{ fontSize: "0.78rem", color: "rgb(var(--color-text-muted))" }}>
                      Max {tool.maxInputChars} chars · {tool.rateLimitPerHour}/hr quota · Invocations: {tool.invocations} · Safety Blocks: {tool.safetyBlocks}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={!can("ai:configure")}
                    onClick={() => runAction({ action: "toggle_ai_tool", toolId: tool.id, enabled: !tool.enabled }, `${tool.name} ${!tool.enabled ? "enabled" : "disabled"}`)}
                    style={{
                      padding: "0.45rem 1rem",
                      borderRadius: "999px",
                      border: "none",
                      fontWeight: 700,
                      fontSize: "0.8rem",
                      cursor: can("ai:configure") ? "pointer" : "not-allowed",
                      background: tool.enabled ? "rgb(16,185,129)" : "rgb(239,68,68)",
                      color: "white",
                    }}
                  >
                    {tool.enabled ? "● ENABLED (Click to Kill)" : "○ DISABLED (Safety Gate)"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── 8. COMMUNITY PACT MODERATION & RESTRICTED SAFEGUARDING INBOX (MP-10 & MP-13) ── */}
        {activeTab === "community" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "1.5rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>✊ Anti-Hate Pact Moderation Queue ({studio.pactSignatures.length})</h2>
              {studio.pactSignatures.length === 0 ? (
                <p style={{ fontSize: "0.85rem", color: "rgb(var(--color-text-muted))", margin: 0 }}>No pending Pact participations.</p>
              ) : (
                studio.pactSignatures.map((p: PactSignatureRecord) => (
                  <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.65rem 0", borderBottom: "1px solid rgb(var(--color-border))", fontSize: "0.84rem" }}>
                    <span>
                      <strong>{p.category}</strong> · {p.country} {p.displayLabel ? `(${p.displayLabel})` : "(Anonymous Youth — Zero PII)"} — <em>{p.status}</em>
                    </span>
                    {can("community:moderate") && (
                      <div style={{ display: "flex", gap: "0.4rem" }}>
                        <button type="button" className="btn btn-primary btn-sm" onClick={() => runAction({ action: "moderate_pact", signatureId: p.id, status: "verified" }, "Pact participation verified")}>Approve</button>
                        <button type="button" className="btn btn-ghost btn-sm" onClick={() => runAction({ action: "moderate_pact", signatureId: p.id, status: "archived" }, "Archived")}>Archive</button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="card" style={{ padding: "1.5rem", borderLeft: "4px solid rgb(239,68,68)" }}>
              <h2 style={{ fontSize: "1.15rem", marginBottom: "0.5rem" }}>🛡️ Restricted Safeguarding Submissions</h2>
              {!can("safeguarding:view_restricted") ? (
                <p style={{ fontSize: "0.84rem", color: "rgb(var(--color-text-muted))", margin: 0 }}>
                  Restricted Access: Only Super Admin and Project Coordinator roles are authorised to view safeguarding reports.
                </p>
              ) : studio.safeguardingReports.length === 0 ? (
                <p style={{ fontSize: "0.84rem", color: "rgb(var(--color-text-muted))", margin: 0 }}>Zero open safeguarding reports.</p>
              ) : (
                studio.safeguardingReports.map((s: SafeguardingSubmission) => (
                  <div key={s.id} style={{ padding: "0.75rem", background: "rgba(239,68,68,0.06)", borderRadius: "8px", marginBottom: "0.5rem", fontSize: "0.84rem" }}>
                    <strong>{s.category}</strong> ({s.country}) · {s.createdAt.slice(0, 16)}: {s.summary}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ── 9. KPI REGISTER, WP MONITORING & ANALYTICS EXPORTS (MP-12) ── */}
        {activeTab === "observatory" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
              <div>
                <h2 style={{ fontSize: "1.25rem", margin: 0 }}>📈 Contractual KPI Register & Work Package Monitoring</h2>
                <p style={{ fontSize: "0.82rem", color: "rgb(var(--color-text-muted))", margin: 0 }}>
                  Every indicator links to its verifiable calculation method. Unconfirmed DoA targets remain explicitly marked rather than invented.
                </p>
              </div>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <a href="/api/admin/export/?type=kpis" className="btn btn-primary btn-sm">📥 Export KPIs CSV</a>
                <a href="/api/admin/export/?type=analytics" className="btn btn-outline btn-sm">📥 Export Analytics CSV</a>
              </div>
            </div>

            <div className="card" style={{ padding: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem", flexWrap: "wrap", gap: "0.5rem" }}>
                <h3 style={{ fontSize: "1.05rem", margin: 0 }}>KPI Indicators & Contractual DoA Target Editor</h3>
                {can("settings:manage") && (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      const targets: Record<string, number | null> = {};
                      for (const [kId, rawVal] of Object.entries(kpiDrafts)) {
                        targets[kId] = rawVal.trim() === "" ? null : Number(rawVal);
                      }
                      runAction({ action: "save_kpi_targets", targets }, "Saved contractual DoA KPI targets");
                    }}
                  >
                    💾 Save DoA Targets
                  </button>
                )}
              </div>
              {studio.kpis.map((k: KpiIndicator) => (
                <div key={k.id} style={{ padding: "0.85rem", borderBottom: "1px solid rgb(var(--color-border))", fontSize: "0.85rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
                  <div>
                    <strong>{k.code} — {k.title}</strong> ({k.wpCode})
                    <div style={{ fontSize: "0.76rem", color: "rgb(var(--color-text-muted))" }}>{k.calculationMethod} · Source: {k.dataSource}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                    <span style={{ fontWeight: 800, color: "rgb(13,110,253)" }}>Actual: {k.actualValue} /</span>
                    {can("settings:manage") ? (
                      <input
                        type="number"
                        min={0}
                        aria-label={`Target for ${k.code}`}
                        placeholder="DoA Target"
                        value={kpiDrafts[k.id] ?? ""}
                        onChange={(e) => setKpiDrafts({ ...kpiDrafts, [k.id]: e.target.value })}
                        style={{ width: "110px", padding: "0.35rem 0.55rem", borderRadius: "6px", border: "1px solid rgb(var(--color-border))" }}
                      />
                    ) : (
                      <strong>{k.targetValue === null ? "Pending DoA" : k.targetValue}</strong>
                    )}
                    <span style={{ fontSize: "0.78rem", color: "rgb(var(--color-text-muted))" }}>({k.unit})</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="card" style={{ padding: "1.5rem" }}>
              <h3 style={{ fontSize: "1.05rem", marginBottom: "0.75rem" }}>Work Package Milestones (WP1–WP6)</h3>
              {studio.wpMilestones.map((m: WpMilestoneRecord) => (
                <div key={m.id} style={{ padding: "0.75rem", borderBottom: "1px solid rgb(var(--color-border))", fontSize: "0.84rem", display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
                  <span><strong>{m.wpCode} · {m.code}:</strong> {m.title} ({m.responsiblePartner.toUpperCase()} · {m.duePeriod})</span>
                  <span className="badge badge-primary">{m.progressStatus} · Risk: {m.riskLevel}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── 10. PLATFORM SETTINGS, DPO CONTACTS, PASSWORDS & SUSTAINABILITY ARCHIVE MODE (MP-15) ── */}
        {activeTab === "settings" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "1.75rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>🔐 Individual Account Password Security (scrypt)</h2>
              <p style={{ fontSize: "0.84rem", color: "rgb(var(--color-text-muted))", marginBottom: "0.85rem" }}>
                Set an individual cryptographic <code>scrypt</code> password for <strong>{studio.session.email}</strong> (minimum 10 characters).
              </p>
              <form
                style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}
                onSubmit={async (e) => {
                  e.preventDefault();
                  const ok = await runAction({ action: "change_own_password", newPassword: newPasswordInput }, "Updated individual scrypt password");
                  if (ok) setNewPasswordInput("");
                }}
              >
                <input
                  type="password"
                  minLength={10}
                  required
                  placeholder="New password (min 10 chars)"
                  value={newPasswordInput}
                  onChange={(e) => setNewPasswordInput(e.target.value)}
                  style={{ padding: "0.55rem 0.85rem", borderRadius: "8px", border: "1px solid rgb(var(--color-border))", minWidth: "260px" }}
                />
                <button type="submit" className="btn btn-primary btn-sm">Update My Password</button>
              </form>
            </div>

            {can("settings:manage") && (
              <div className="card" style={{ padding: "1.75rem" }}>
                <h2 style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>🏛️ Official Consortium DPO, Safeguarding & General Contacts</h2>
                <form
                  style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0.75rem" }}
                  onSubmit={(e) => {
                    e.preventDefault();
                    runAction(
                      {
                        action: "save_project_contacts",
                        dpoEmail: dpoEmailInput,
                        generalEmail: generalEmailInput,
                        safeguardingEmail: safeguardingEmailInput,
                      },
                      "Saved official consortium contact addresses"
                    );
                  }}
                >
                  <div>
                    <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, marginBottom: "0.25rem" }}>DPO / Privacy Email</label>
                    <input type="email" value={dpoEmailInput} onChange={(e) => setDpoEmailInput(e.target.value)} style={{ width: "100%", padding: "0.5rem", borderRadius: "6px", border: "1px solid rgb(var(--color-border))" }} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, marginBottom: "0.25rem" }}>Safeguarding Officer Email</label>
                    <input type="email" value={safeguardingEmailInput} onChange={(e) => setSafeguardingEmailInput(e.target.value)} style={{ width: "100%", padding: "0.5rem", borderRadius: "6px", border: "1px solid rgb(var(--color-border))" }} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, marginBottom: "0.25rem" }}>General Consortium Email</label>
                    <input type="email" value={generalEmailInput} onChange={(e) => setGeneralEmailInput(e.target.value)} style={{ width: "100%", padding: "0.5rem", borderRadius: "6px", border: "1px solid rgb(var(--color-border))" }} />
                  </div>
                  <div style={{ display: "flex", alignItems: "flex-end" }}>
                    <button type="submit" className="btn btn-outline btn-sm">💾 Save Official Contacts</button>
                  </div>
                </form>
              </div>
            )}

            <div className="card" style={{ padding: "1.75rem" }}>
              <h2 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>⚙️ Post-Project Sustainability & Archive Configuration (June 2028+)</h2>
              <p style={{ fontSize: "0.88rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.7, marginBottom: "1.25rem" }}>
                Enabling <strong>Sustainability Read-Only Archive Mode</strong> freezes forms, AI endpoints, and database mutations while keeping all approved educational modules, toolkits, and EU rights resources publicly accessible at near-zero operating cost after the funded CERV period concludes.
              </p>
              <button
                type="button"
                disabled={!can("settings:manage")}
                onClick={() => runAction({ action: "toggle_archive_mode", enabled: !studio.runtimeConfig.sustainabilityArchiveMode }, "Updated Sustainability Archive Mode")}
                className="btn btn-primary"
              >
                {studio.runtimeConfig.sustainabilityArchiveMode ? "🔓 Disable Read-Only Archive Mode" : "🏛️ Activate Post-Project Read-Only Archive Mode"}
              </button>
            </div>
          </div>
        )}

        {/* ── 11. IMMUTABLE AUDIT LOGS (MP-04) ── */}
        {activeTab === "audit" && (
          <div className="card" style={{ padding: "1.5rem" }}>
            <h2 style={{ fontSize: "1.2rem", marginBottom: "0.85rem" }}>📜 Immutable Administrative Audit Log</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem", maxHeight: "65vh", overflowY: "auto" }}>
              {studio.auditLogs.map((log: AuditLogEntry) => (
                <div key={log.id} style={{ padding: "0.6rem 0.85rem", background: "rgb(var(--color-surface-2))", borderRadius: "6px", fontSize: "0.8rem" }}>
                  <code>{log.timestamp.slice(0, 19).replace("T", " ")}</code> · <strong>{log.action}</strong> · {log.actorEmail} ({log.actorRole}) — {log.summary}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
