"use client";
import { useEffect, useMemo, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import Link from "next/link";
import { useLanguage } from "../../contexts/LanguageContext";
import type { GoodPracticeRecord, ResearchRecord } from "../../lib/server/types";

const FALLBACK_RESEARCH: ResearchRecord[] = [
  {
    id: "res-entry-fra",
    title: "Online Content Moderation — Current Challenges in Detecting Hate Speech",
    origin: "external_academic_eu",
    authors: "European Union Agency for Fundamental Rights (FRA)",
    publicationDate: "2023",
    geographicScope: "European Union",
    methodology: "Qualitative & legal comparative analysis of automated moderation and fundamental rights safeguards",
    summary: "Examines bias, context sensitivity, and fundamental-rights safeguards when addressing online hate speech across Europe.",
    sourceUrl: "https://fra.europa.eu/en/publication/2023/online-content-moderation",
    status: "Published",
  },
  {
    id: "res-entry-ecri-15",
    title: "General Policy Recommendation No. 15 on Combating Hate Speech",
    origin: "external_academic_eu",
    authors: "European Commission against Racism and Intolerance (ECRI — Council of Europe)",
    publicationDate: "2016",
    geographicScope: "Council of Europe Member States",
    methodology: "Normative human-rights policy standard & explanatory memorandum",
    summary: "Establishes benchmark standards on preventing hate speech through education, counter-speech, self-regulation, and proportionate legal remedies.",
    sourceUrl: "https://www.coe.int/en/web/european-commission-against-racism-and-intolerance/recommendation-no.15",
    status: "Published",
  },
  {
    id: "res-entry-wp2-needs",
    title: "SpeakUP Transnational Needs Analysis (PL, EE, CZ, RO)",
    origin: "speakup_project",
    authors: "Universitatea Lucian Blaga din Sibiu (ULBS) & SpeakUP WP2 Partners",
    publicationDate: "Scheduled (WP2)",
    geographicScope: "Poland, Estonia, Czechia, Romania",
    methodology: "Mixed-methods youth & educator baseline consultation",
    summary: "Planned WP2 empirical study mapping educational needs of youth aged 12–25 and educators in countering online hate speech across partner countries.",
    sourceUrl: "/about#work-packages",
    status: "Scheduled",
  },
];

const FALLBACK_PRACTICES: GoodPracticeRecord[] = [
  {
    id: "gp-coe-no-hate",
    title: "No Hate Speech Youth Campaign — Human Rights Peer Education Model",
    country: "Pan-European",
    organisation: "Council of Europe Youth Department",
    targetGroup: "Youth aged 13–30, educators & youth NGOs",
    problemAddressed: "Normalisation of xenophobic, antisemitic, anti-Roma, LGBTI-phobic, and gender-based online hostility",
    methodology: "Participatory human-rights education using the Bookmarks and WE CAN! manuals paired with youth-led counter-narrative labs",
    evidenceSummary: "Adopted across 40+ national campaign committees and translated into dozens of European languages.",
    sourceUrl: "https://www.coe.int/en/web/no-hate-campaign",
    status: "Published",
  },
  {
    id: "gp-safer-internet",
    title: "Better Internet for Kids (BIK+) & National Safer Internet Centres",
    country: "EU Member States (incl. PL, EE, CZ, RO)",
    organisation: "European Commission",
    targetGroup: "Children, adolescents (12–18), parents & teachers",
    problemAddressed: "Cyberbullying, online harassment, harmful content exposure, and barriers to youth help-seeking",
    methodology: "Combined awareness centres, free national helplines (116 111), and youth panels co-designing digital safety resources",
    evidenceSummary: "EU-wide pillar supporting Digital Services Act Article 28 minor-protection standards.",
    sourceUrl: "https://better-internet-for-kids.europa.eu/",
    status: "Published",
  },
];

export default function ResearchCentrePage() {
  const { ext } = useLanguage();
  const [research, setResearch] = useState<ResearchRecord[]>(FALLBACK_RESEARCH);
  const [practices, setPractices] = useState<GoodPracticeRecord[]>(FALLBACK_PRACTICES);
  const [originFilter, setOriginFilter] = useState<"all" | "speakup_project" | "external_academic_eu">("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetch("/api/public/hub")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data?.researchEntries) && data.researchEntries.length > 0) {
          const map = new Map<string, ResearchRecord>();
          for (const item of FALLBACK_RESEARCH) map.set(item.id, item);
          for (const live of data.researchEntries as ResearchRecord[]) map.set(live.id, live);
          setResearch(Array.from(map.values()));
        }
        if (Array.isArray(data?.goodPractices) && data.goodPractices.length > 0) {
          const gmap = new Map<string, GoodPracticeRecord>();
          for (const g of FALLBACK_PRACTICES) gmap.set(g.id, g);
          for (const live of data.goodPractices as GoodPracticeRecord[]) gmap.set(live.id, live);
          setPractices(Array.from(gmap.values()));
        }
      })
      .catch(() => {});
  }, []);

  const filteredResearch = useMemo(() => {
    const q = query.trim().toLowerCase();
    return research.filter((r) => {
      if (originFilter !== "all" && r.origin !== originFilter) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.authors.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q) ||
        r.geographicScope.toLowerCase().includes(q)
      );
    });
  }, [research, originFilter, query]);

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: ext.nav8.resources, href: "/resources" }, { label: ext.nav8.resourcesSub.research }]} />
      <main id="main-content" tabIndex={-1}>
        <section style={{ padding: "4rem 0 3rem", background: "linear-gradient(135deg, rgb(10,15,35), rgb(0,51,153))", color: "white" }}>
          <div className="container">
            <span style={{ display: "inline-block", background: "rgba(255,204,0,0.18)", color: "rgb(255,204,0)", borderRadius: "999px", padding: "0.25rem 0.85rem", fontSize: "0.72rem", fontWeight: 700, marginBottom: "0.85rem" }}>
              🔬 WP2 · Research & Good Practices Observatory
            </span>
            <h1 style={{ color: "white", marginBottom: "0.75rem" }}>Research Centre & European Good Practices</h1>
            <p style={{ color: "rgba(255,255,255,0.86)", maxWidth: "680px", lineHeight: 1.7 }}>
              Evidence-based studies, legal analyses, and verified European good practices. SpeakUP consortium outputs in preparation are transparently distinguished from external institutional publications.
            </p>
          </div>
        </section>

        {/* Search & Origin Filter */}
        <section className="section-sm" style={{ background: "rgb(var(--color-surface-2))", borderBottom: "1px solid rgb(var(--color-border))" }}>
          <div className="container" style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", alignItems: "center" }}>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search studies by topic, institution, or country..."
              aria-label="Search research studies"
              style={{ flex: "1 1 260px", padding: "0.7rem 1.1rem", borderRadius: "999px", border: "1.5px solid rgb(var(--color-border))", background: "white", fontSize: "0.9rem" }}
            />
            <select
              aria-label="Filter research by origin"
              value={originFilter}
              onChange={(e) => setOriginFilter(e.target.value as typeof originFilter)}
              style={{ padding: "0.7rem 1.1rem", borderRadius: "999px", border: "1.5px solid rgb(var(--color-border))", background: "white", fontSize: "0.85rem", fontWeight: 600 }}
            >
              <option value="all">All Research Origins</option>
              <option value="external_academic_eu">✓ External EU & Academic Research</option>
              <option value="speakup_project">🛠️ SpeakUP Consortium Research (WP2)</option>
            </select>
          </div>
        </section>

        {/* Research Repository */}
        <section className="section">
          <div className="container">
            <h2 style={{ marginBottom: "1.5rem" }}>Evidence & Comparative Studies</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5rem" }}>
              {filteredResearch.map((item) => {
                const isExternal = item.origin === "external_academic_eu";
                return (
                  <article key={item.id} className="card" style={{ padding: "1.75rem", display: "flex", flexDirection: "column", borderTop: `4px solid ${isExternal ? "rgb(16,185,129)" : "rgb(245,158,11)"}` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.75rem", flexWrap: "wrap" }}>
                      <span style={{ fontSize: "0.68rem", fontWeight: 700, padding: "0.18rem 0.65rem", borderRadius: "999px", background: isExternal ? "rgba(16,185,129,0.12)" : "rgba(245,158,11,0.14)", color: isExternal ? "rgb(5,150,105)" : "rgb(180,83,9)" }}>
                        {isExternal ? "✓ Official EU / Academic Publication" : `🛠️ SpeakUP WP2 (${item.status})`}
                      </span>
                      <span style={{ fontSize: "0.74rem", color: "rgb(var(--color-text-muted))", fontWeight: 600 }}>{item.publicationDate}</span>
                    </div>
                    <h3 style={{ fontSize: "1.08rem", marginBottom: "0.5rem", lineHeight: 1.4 }}>{item.title}</h3>
                    <p style={{ fontSize: "0.86rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.65, flex: 1, marginBottom: "1rem" }}>{item.summary}</p>
                    <div style={{ fontSize: "0.76rem", color: "rgb(var(--color-text-muted))", background: "rgb(var(--color-surface-2))", padding: "0.75rem", borderRadius: "8px", marginBottom: "1rem", lineHeight: 1.55 }}>
                      <div><strong>Authors / Body:</strong> {item.authors}</div>
                      <div><strong>Geographic Scope:</strong> {item.geographicScope}</div>
                      <div><strong>Methodology:</strong> {item.methodology}</div>
                    </div>
                    {item.sourceUrl.startsWith("http") ? (
                      <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm" style={{ alignSelf: "flex-start" }}>
                        Read Official Source ↗
                      </a>
                    ) : (
                      <Link href={item.sourceUrl} className="btn btn-outline btn-sm" style={{ alignSelf: "flex-start" }}>
                        View WP2 Scope →
                      </Link>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Good Practices Observatory */}
        <section id="good-practices" className="section" style={{ background: "rgb(var(--color-surface-2))", borderTop: "1px solid rgb(var(--color-border))" }}>
          <div className="container">
            <h2 style={{ marginBottom: "0.5rem" }}>Verified European Good Practices</h2>
            <p style={{ color: "rgb(var(--color-text-muted))", marginBottom: "2rem", maxWidth: "640px" }}>
              Documented European frameworks and youth-protection models informing SpeakUP pedagogy.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5rem" }}>
              {practices.map((gp) => (
                <div key={gp.id} className="card" style={{ padding: "1.75rem" }}>
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "rgb(13,110,253)", textTransform: "uppercase", marginBottom: "0.35rem" }}>
                    {gp.country} · {gp.organisation}
                  </div>
                  <h3 style={{ fontSize: "1.06rem", marginBottom: "0.5rem" }}>{gp.title}</h3>
                  <p style={{ fontSize: "0.85rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.6, marginBottom: "0.75rem" }}>
                    <strong>Challenge Addressed:</strong> {gp.problemAddressed}
                  </p>
                  <p style={{ fontSize: "0.85rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.6, marginBottom: "1rem" }}>
                    <strong>Methodology & Evidence:</strong> {gp.methodology} — {gp.evidenceSummary}
                  </p>
                  <a href={gp.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                    Official Programme Portal ↗
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
