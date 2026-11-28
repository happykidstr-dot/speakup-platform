"use client";
import { useEffect, useMemo, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import Link from "next/link";
import { useLanguage } from "../../contexts/LanguageContext";
import type { ResourceItem } from "../../lib/server/types";

const BASELINE_RESOURCES: ResourceItem[] = [
  {
    id: "res-speakup-lesson-plan-pdf",
    contentGroupId: "cg-res-lesson-plan",
    title: "SpeakUP 60-Minute Classroom Lesson Plan & Safeguarding Checklist (v2.0)",
    description: "Open-licensed classroom facilitation guide and youth safeguarding checklist aligned with SpeakUP Academy Modules 01–06.",
    resourceType: "PDF",
    locale: "en",
    targetAudience: "Educators",
    ageGroup: "Educators/Adults",
    topic: "Classroom Facilitation",
    authorOrPartner: "SpeakUP Consortium (WP5)",
    wpCode: "WP5",
    publicationDate: "2026-11-28",
    version: "2.0",
    licence: "CC BY-NC-SA 4.0",
    fileSizeLabel: "PDF (~2 KB)",
    accessibilityInfo: "Searchable text PDF",
    status: "Published",
    sourceUrl: "/downloads/speakup-educator-lesson-plan-v2.pdf",
    isOfficialExternal: false,
    views: 0,
    downloads: 0,
  },
  {
    id: "res-speakup-bystander-pdf",
    contentGroupId: "cg-res-bystander",
    title: "SpeakUP Safe Bystander & DSA Art. 16/28 Pocket Guide (v2.0)",
    description: "Youth-friendly 4-step bystander safety card and EU Digital Services Act reporting reference.",
    resourceType: "PDF",
    locale: "en",
    targetAudience: "Youth",
    ageGroup: "12–15",
    topic: "Safe Bystander Action",
    authorOrPartner: "SpeakUP Consortium (WP3/WP4)",
    wpCode: "WP3",
    publicationDate: "2026-11-28",
    version: "2.0",
    licence: "CC BY-NC-SA 4.0",
    fileSizeLabel: "PDF (~2 KB)",
    accessibilityInfo: "Searchable text PDF",
    status: "Published",
    sourceUrl: "/downloads/speakup-bystander-safety-guide-v2.pdf",
    isOfficialExternal: false,
    views: 0,
    downloads: 0,
  },
  {
    id: "res-speakup-worksheet-pdf",
    contentGroupId: "cg-res-worksheet",
    title: "SpeakUP Empathy & Counter-Narrative Workshop Worksheet (v2.0)",
    description: "Printable classroom and youth-NGO worksheet inspired by the Council of Europe WE CAN! framework.",
    resourceType: "Worksheet",
    locale: "en",
    targetAudience: "Educators",
    ageGroup: "15–18",
    topic: "Counter-Narratives",
    authorOrPartner: "SpeakUP Consortium (WP3/WP5)",
    wpCode: "WP5",
    publicationDate: "2026-11-28",
    version: "2.0",
    licence: "CC BY-NC-SA 4.0",
    fileSizeLabel: "PDF (~2 KB)",
    accessibilityInfo: "Searchable text PDF",
    status: "Published",
    sourceUrl: "/downloads/speakup-counter-narrative-worksheet-v2.pdf",
    isOfficialExternal: false,
    views: 0,
    downloads: 0,
  },
  {
    id: "res-coe-bookmarks",
    contentGroupId: "cg-res-bookmarks",
    title: "Bookmarks — Manual for Combating Hate Speech Online through Human Rights Education",
    description: "Flagship Council of Europe curriculum manual providing 24 tested educational activities for young people aged 13–18 on human rights, media literacy, and countering online hate speech.",
    resourceType: "External Reference",
    locale: "en",
    targetAudience: "Educators",
    ageGroup: "12–15",
    topic: "Human Rights Education",
    authorOrPartner: "Council of Europe",
    wpCode: "External Reference",
    publicationDate: "2020 (Revised)",
    version: "2nd Ed.",
    licence: "Council of Europe Educational Use",
    fileSizeLabel: "Official Web & PDF",
    accessibilityInfo: "Structured HTML & tagged PDF editions across partner languages",
    status: "Published",
    sourceUrl: "https://www.coe.int/en/web/no-hate-campaign/bookmarks-connexions",
    isOfficialExternal: true,
    views: 0,
    downloads: 0,
  },
  {
    id: "res-coe-wecan",
    contentGroupId: "cg-res-wecan",
    title: "WE CAN! Taking Action against Hate Speech through Counter and Alternative Narratives",
    description: "Step-by-step Council of Europe guide on designing empathetic, human-rights-based counter-narratives and alternative narratives online.",
    resourceType: "External Reference",
    locale: "en",
    targetAudience: "NGOs",
    ageGroup: "15–18",
    topic: "Counter-Narratives",
    authorOrPartner: "Council of Europe",
    wpCode: "External Reference",
    publicationDate: "2017",
    version: "1.0",
    licence: "Council of Europe Educational Use",
    fileSizeLabel: "Official Web & PDF",
    accessibilityInfo: "Available in multiple European languages",
    status: "Published",
    sourceUrl: "https://www.coe.int/en/web/no-hate-campaign/we-can-",
    isOfficialExternal: true,
    views: 0,
    downloads: 0,
  },
  {
    id: "res-dsa-reg",
    contentGroupId: "cg-res-dsa",
    title: "EU Digital Services Act — Regulation (EU) 2022/2065 (Articles 16 & 28)",
    description: "Binding European Union framework governing illegal hate content notice-and-action reporting (Art. 16) and platform obligations to ensure a high level of privacy and safety for minors (Art. 28).",
    resourceType: "Policy",
    locale: "en",
    targetAudience: "Policymakers",
    ageGroup: "All Ages",
    topic: "EU Digital Rights",
    authorOrPartner: "European Union (EUR-Lex)",
    wpCode: "External Reference",
    publicationDate: "2022",
    version: "OJ L 277",
    licence: "EUR-Lex Reuse Policy",
    fileSizeLabel: "EUR-Lex HTML/PDF",
    accessibilityInfo: "Available in all 24 official EU languages",
    status: "Published",
    sourceUrl: "https://eur-lex.europa.eu/eli/reg/2022/2065/oj",
    isOfficialExternal: true,
    views: 0,
    downloads: 0,
  },
  {
    id: "res-fra-moderation",
    contentGroupId: "cg-res-fra",
    title: "EU Agency for Fundamental Rights (FRA) — Online Content Moderation & Fundamental Rights",
    description: "Empirical European research analysing online hate speech patterns, underreporting, and safeguards for freedom of expression and non-discrimination.",
    resourceType: "Research",
    locale: "en",
    targetAudience: "Policymakers",
    ageGroup: "All Ages",
    topic: "Research & Evidence",
    authorOrPartner: "EU Agency for Fundamental Rights (FRA)",
    wpCode: "External Reference",
    publicationDate: "2023",
    version: "Report",
    licence: "EU FRA Open Reuse",
    fileSizeLabel: "Official Web & PDF",
    accessibilityInfo: "Accessible PDF + EN/EU summaries",
    status: "Published",
    sourceUrl: "https://fra.europa.eu/en/publication/2023/online-content-moderation",
    isOfficialExternal: true,
    views: 0,
    downloads: 0,
  },
];

export default function ResourceLibraryPage() {
  const { ext, locale } = useLanguage();
  const [items, setItems] = useState<ResourceItem[]>(BASELINE_RESOURCES);
  const [query, setQuery] = useState("");
  const [originFilter, setOriginFilter] = useState<"all" | "official_eu" | "project">("all");
  const [audienceFilter, setAudienceFilter] = useState<string>("all");
  const [ageFilter, setAgeFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  useEffect(() => {
    fetch("/api/public/hub")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data?.resources) && data.resources.length > 0) {
          const map = new Map<string, ResourceItem>();
          for (const b of BASELINE_RESOURCES) map.set(b.id, b);
          for (const live of data.resources as ResourceItem[]) map.set(live.id, live);
          setItems(Array.from(map.values()));
        }
      })
      .catch(() => {});
  }, []);

  const recordResourceInteraction = (resourceId: string) => {
    fetch("/api/public/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "analytics_event",
        category: "resource_view",
        locale,
        resourceId,
      }),
    }).catch(() => {});
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (originFilter === "official_eu" && !item.isOfficialExternal) return false;
      if (originFilter === "project" && item.isOfficialExternal) return false;
      if (audienceFilter !== "all" && item.targetAudience !== audienceFilter && item.targetAudience !== "All") return false;
      if (ageFilter !== "all" && item.ageGroup !== ageFilter && item.ageGroup !== "All Ages") return false;
      if (typeFilter !== "all" && item.resourceType !== typeFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.authorOrPartner.toLowerCase().includes(q)
      );
    });
  }, [items, query, originFilter, audienceFilter, ageFilter, typeFilter]);

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: ext.nav8.resources }]} />
      <main id="main-content" tabIndex={-1}>
        {/* Hero */}
        <section
          style={{
            padding: "4.5rem 0 3.5rem",
            background: "linear-gradient(135deg, rgb(10,15,35) 0%, rgb(0,51,153) 60%, rgb(13,110,253) 100%)",
            color: "white",
          }}
        >
          <div className="container">
            <span
              style={{
                display: "inline-block",
                background: "rgba(255,204,0,0.15)",
                color: "rgb(255,204,0)",
                border: "1px solid rgba(255,204,0,0.3)",
                borderRadius: "999px",
                padding: "0.3rem 0.9rem",
                fontSize: "0.75rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                marginBottom: "1rem",
              }}
            >
              {ext.resourcesHub.badge}
            </span>
            <h1 style={{ color: "white", marginBottom: "1rem" }}>{ext.resourcesHub.title}</h1>
            <p style={{ color: "rgba(255,255,255,0.86)", fontSize: "1.08rem", maxWidth: "660px", lineHeight: 1.7 }}>
              {ext.resourcesHub.sub}
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
              <Link href="/research" className="btn btn-accent btn-sm">🔬 Research & Good Practices</Link>
              <Link href="/policy" className="btn btn-ghost btn-sm" style={{ color: "white", borderColor: "rgba(255,255,255,0.35)" }}>⚖️ EU Rights & Policy Hub</Link>
              <Link href="/help-centre" className="btn btn-ghost btn-sm" style={{ color: "white", borderColor: "rgba(255,255,255,0.35)" }}>🆘 4-Country Help Centre</Link>
            </div>
          </div>
        </section>

        {/* Multi-Dimensional MP-07 Search & Filters */}
        <section className="section-sm" style={{ background: "rgb(var(--color-surface-2))", borderBottom: "1px solid rgb(var(--color-border))" }}>
          <div className="container">
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={ext.resourcesHub.searchPlaceholder}
                aria-label={ext.resourcesHub.searchPlaceholder}
                style={{
                  flex: "1 1 250px",
                  padding: "0.7rem 1.1rem",
                  borderRadius: "999px",
                  border: "1.5px solid rgb(var(--color-border))",
                  background: "white",
                  fontSize: "0.9rem",
                }}
              />
              <select
                aria-label="Filter by source"
                value={originFilter}
                onChange={(e) => setOriginFilter(e.target.value as "all" | "official_eu" | "project")}
                style={{ padding: "0.68rem 1rem", borderRadius: "999px", border: "1.5px solid rgb(var(--color-border))", background: "white", fontSize: "0.84rem", fontWeight: 600 }}
              >
                <option value="all">{ext.resourcesHub.allSources}</option>
                <option value="official_eu">✓ {ext.resourcesHub.officialEuRef}</option>
                <option value="project">🛠️ {ext.resourcesHub.projectOutput}</option>
              </select>

              <select
                aria-label="Filter by audience"
                value={audienceFilter}
                onChange={(e) => setAudienceFilter(e.target.value)}
                style={{ padding: "0.68rem 1rem", borderRadius: "999px", border: "1.5px solid rgb(var(--color-border))", background: "white", fontSize: "0.84rem", fontWeight: 600 }}
              >
                <option value="all">All Audiences</option>
                <option value="Youth">Youth</option>
                <option value="Educators">Educators & Schools</option>
                <option value="NGOs">Youth NGOs</option>
                <option value="Policymakers">Researchers & Policymakers</option>
              </select>

              <select
                aria-label="Filter by age group"
                value={ageFilter}
                onChange={(e) => setAgeFilter(e.target.value)}
                style={{ padding: "0.68rem 1rem", borderRadius: "999px", border: "1.5px solid rgb(var(--color-border))", background: "white", fontSize: "0.84rem", fontWeight: 600 }}
              >
                <option value="all">All Age Groups</option>
                <option value="12–15">Ages 12–15</option>
                <option value="15–18">Ages 15–18</option>
                <option value="18–25">Ages 18–25</option>
                <option value="Educators/Adults">Educators / Adults</option>
              </select>

              <select
                aria-label="Filter by resource type"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                style={{ padding: "0.68rem 1rem", borderRadius: "999px", border: "1.5px solid rgb(var(--color-border))", background: "white", fontSize: "0.84rem", fontWeight: 600 }}
              >
                <option value="all">{ext.resourcesHub.allTypes}</option>
                <option value="External Reference">Human Rights Manuals</option>
                <option value="Policy">EU Legal & Policy</option>
                <option value="Research">Empirical Research</option>
                <option value="Toolkit">SpeakUP Toolkits</option>
                <option value="PDF">PDF Guides</option>
              </select>
            </div>
          </div>
        </section>

        {/* Directory Results */}
        <section className="section">
          <div className="container">
            {filtered.length === 0 ? (
              <div style={{ textAlign: "center", padding: "3rem 1rem", color: "rgb(var(--color-text-muted))" }}>
                {ext.common.noResults}
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5rem" }}>
                {filtered.map((item) => {
                  const isOfficialEu = item.isOfficialExternal;
                  return (
                    <div
                      key={item.id}
                      className="card"
                      style={{
                        padding: "1.75rem",
                        display: "flex",
                        flexDirection: "column",
                        borderTop: `4px solid ${isOfficialEu ? "rgb(16,185,129)" : "rgb(13,110,253)"}`,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.75rem", flexWrap: "wrap" }}>
                        <span
                          style={{
                            fontSize: "0.68rem",
                            fontWeight: 700,
                            padding: "0.18rem 0.65rem",
                            borderRadius: "999px",
                            background: isOfficialEu ? "rgba(16,185,129,0.12)" : "rgba(13,110,253,0.12)",
                            color: isOfficialEu ? "rgb(5,150,105)" : "rgb(13,110,253)",
                          }}
                        >
                          {isOfficialEu ? `✓ ${ext.resourcesHub.officialEuRef}` : `✓ Published ${ext.resourcesHub.projectOutput}`}
                        </span>
                        <span style={{ fontSize: "0.74rem", color: "rgb(var(--color-text-muted))", fontWeight: 600 }}>
                          {item.resourceType} · {item.locale.toUpperCase()}
                        </span>
                      </div>

                      <h2 style={{ fontSize: "1.08rem", marginBottom: "0.55rem", lineHeight: 1.4 }}>{item.title}</h2>
                      <p style={{ fontSize: "0.88rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.65, flex: 1, marginBottom: "1.15rem" }}>
                        {item.description}
                      </p>

                      <div style={{ fontSize: "0.75rem", color: "rgb(var(--color-text-muted))", marginBottom: "1rem", lineHeight: 1.6, background: "rgb(var(--color-surface-2))", padding: "0.75rem 0.9rem", borderRadius: "8px" }}>
                        <div><strong>Author / Body:</strong> {item.authorOrPartner} ({item.publicationDate} · v{item.version})</div>
                        <div><strong>Audience & Age:</strong> {item.targetAudience} · {item.ageGroup}</div>
                        <div><strong>Licence & Format:</strong> {item.licence} · {item.fileSizeLabel}</div>
                        <div><strong>Accessibility:</strong> {item.accessibilityInfo}</div>
                      </div>

                      <div style={{ borderTop: "1px solid rgb(var(--color-border))", paddingTop: "0.85rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: "0.72rem", color: "rgb(var(--color-text-muted))" }}>
                          Topic: <strong>{item.topic}</strong>
                        </span>
                        {item.sourceUrl.startsWith("http") ? (
                          <a
                            href={item.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => recordResourceInteraction(item.id)}
                            className="btn btn-primary btn-sm"
                          >
                            {ext.resourcesHub.openExternalBtn}
                          </a>
                        ) : (
                          <Link
                            href={item.sourceUrl}
                            onClick={() => recordResourceInteraction(item.id)}
                            className="btn btn-outline btn-sm"
                          >
                            Open Resource →
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
