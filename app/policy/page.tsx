"use client";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import Link from "next/link";
import { useLanguage } from "../../contexts/LanguageContext";
import { PROJECT_SETTINGS } from "../../lib/projectSettings";

const scheduledProjectBriefs = [
  {
    wp: "WP2 / WP6",
    title: "Transnational Baseline Synthesis: Youth Exposure to Online Hate & Educational Gaps (PL, EE, CZ, RO)",
    target: "National Education Authorities & Youth Stakeholders",
    status: "Scheduled — Pending WP2 Empirical Research Completion",
  },
  {
    wp: "WP4 / WP6",
    title: "Responsible Educational AI & Minor Protection Alignment Under DSA Article 28",
    target: "EdTech Practitioners, Schools & Civil Society",
    status: "Scheduled — Pending WP4 Evaluation",
  },
  {
    wp: "WP5 / WP6",
    title: "Final Consortium Policy Recommendations on Counter-Narratives & Digital Citizenship",
    target: "EU & National Policymakers",
    status: "Scheduled — Project Final Phase (2028)",
  },
];

const verifiedEuFrameworks = [
  {
    instrument: "EU Charter of Fundamental Rights (2012/C 326/02)",
    authority: "European Union",
    verifiedDate: "Verified 2026",
    summary: "Articles 1 (Human dignity), 11 (Freedom of expression and information), 21 (Non-discrimination), and 24 (The rights of the child) anchor balanced anti-hate education across the Union.",
    url: "https://eur-lex.europa.eu/eli/treaty/char_2012/oj",
  },
  {
    instrument: "Digital Services Act — Regulation (EU) 2022/2065 (Articles 16 & 28)",
    authority: "European Parliament & Council of the EU",
    verifiedDate: "Verified 2026",
    summary: "Mandates user-friendly notice-and-action reporting for illegal hate content (Art. 16) and obliges online platforms accessible to minors to ensure a high level of privacy, safety, and security (Art. 28).",
    url: "https://eur-lex.europa.eu/eli/reg/2022/2065/oj",
  },
  {
    instrument: "Council Framework Decision 2008/913/JHA",
    authority: "Council of the European Union",
    verifiedDate: "Verified 2026",
    summary: "Establishes minimum EU-wide criminal-law approximations against public incitement to violence or hatred directed against groups or individuals by reference to race, colour, religion, descent, or national/ethnic origin.",
    url: "https://eur-lex.europa.eu/eli/dec_framw/2008/913/oj",
  },
  {
    instrument: "ECRI General Policy Recommendation No. 15 on Combating Hate Speech",
    authority: "Council of Europe — European Commission against Racism and Intolerance",
    verifiedDate: "Verified 2026",
    summary: "Comprehensive human-rights guidance emphasising education, counter-speech, support for targets of hate speech, and proportional safeguards for freedom of expression.",
    url: "https://www.coe.int/en/web/european-commission-against-racism-and-intolerance/recommendation-no.15",
  },
];

export default function PolicyPage() {
  const { ext, locale } = useLanguage();

  return (
    <>
      <Navbar />
      <Breadcrumbs
        items={[
          { label: ext.nav8.resources, href: "/resources" },
          { label: ext.nav8.resourcesSub.policy },
        ]}
      />
      <main id="main-content" tabIndex={-1}>
        {/* Hero */}
        <section
          style={{
            padding: "4.5rem 0 3.5rem",
            background: "linear-gradient(135deg, rgb(0,51,153) 0%, rgb(13,80,200) 60%, rgb(60,130,255) 100%)",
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
              {ext.policyHub.badge}
            </span>
            <h1 style={{ color: "white", fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "1rem" }}>
              {ext.policyHub.title}
            </h1>
            <p style={{ color: "rgba(255,255,255,0.86)", fontSize: "1.08rem", maxWidth: "660px", lineHeight: 1.7 }}>
              {ext.policyHub.sub}
            </p>
          </div>
        </section>

        {/* Educational Non-Legal-Advice Notice */}
        <div style={{ background: "rgba(13,110,253,0.06)", borderBottom: "1px solid rgba(13,110,253,0.18)", padding: "0.85rem 0" }}>
          <div className="container" style={{ fontSize: "0.84rem", color: "rgb(var(--color-text))" }}>
            ⚖️ {ext.policyHub.eduDisclaimer}
          </div>
        </div>

        {/* Verified Official EU Rights & Legal Instruments */}
        <section id="eu-rights" className="section">
          <div className="container">
            <span className="badge badge-primary" style={{ marginBottom: "0.75rem" }}>
              ✓ {ext.common.verifiedSource}
            </span>
            <h2 style={{ marginBottom: "0.5rem" }}>{ext.policyHub.euRightsTitle}</h2>
            <p style={{ color: "rgb(var(--color-text-muted))", marginBottom: "2rem", maxWidth: "660px" }}>
              {ext.policyHub.euRightsSub}
            </p>

            <div style={{ display: "grid", gap: "1.25rem" }}>
              {verifiedEuFrameworks.map((fw) => (
                <div
                  key={fw.instrument}
                  className="card"
                  style={{
                    padding: "1.75rem 2rem",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "1.5rem",
                    flexWrap: "wrap",
                  }}
                >
                  <div style={{ flex: "1 1 420px" }}>
                    <div style={{ display: "flex", gap: "0.6rem", alignItems: "center", marginBottom: "0.5rem", flexWrap: "wrap" }}>
                      <span
                        style={{
                          background: "rgba(16,185,129,0.12)",
                          color: "rgb(5,150,105)",
                          fontWeight: 700,
                          fontSize: "0.7rem",
                          padding: "0.18rem 0.6rem",
                          borderRadius: "999px",
                        }}
                      >
                        ✓ {fw.verifiedDate}
                      </span>
                      <span style={{ fontSize: "0.8rem", color: "rgb(var(--color-text-muted))", fontWeight: 600 }}>
                        {fw.authority}
                      </span>
                    </div>
                    <h3 style={{ fontSize: "1.12rem", marginBottom: "0.45rem" }}>{fw.instrument}</h3>
                    <p style={{ color: "rgb(var(--color-text-muted))", fontSize: "0.9rem", lineHeight: 1.65, margin: 0 }}>
                      {fw.summary}
                    </p>
                  </div>
                  <a
                    href={fw.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    {ext.common.viewSource}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Scheduled SpeakUP Policy Publications (Zero Fictional Reports) */}
        <section className="section" style={{ background: "rgb(var(--color-surface-2))", borderTop: "1px solid rgb(var(--color-border))" }}>
          <div className="container">
            <h2 style={{ marginBottom: "0.6rem" }}>{ext.policyHub.scheduledTitle}</h2>
            <p style={{ color: "rgb(var(--color-text-muted))", marginBottom: "2rem", maxWidth: "680px" }}>
              {ext.policyHub.scheduledDesc}
            </p>

            <div style={{ display: "grid", gap: "1rem" }}>
              {scheduledProjectBriefs.map((b) => (
                <div
                  key={b.title}
                  style={{
                    background: "white",
                    border: "1px solid rgb(var(--color-border))",
                    borderRadius: "var(--radius-md)",
                    padding: "1.5rem 1.75rem",
                  }}
                >
                  <div style={{ display: "flex", gap: "0.65rem", alignItems: "center", marginBottom: "0.5rem", flexWrap: "wrap" }}>
                    <span
                      style={{
                        background: "rgba(0,51,153,0.1)",
                        color: "rgb(0,51,153)",
                        fontWeight: 800,
                        fontSize: "0.72rem",
                        padding: "0.18rem 0.6rem",
                        borderRadius: "6px",
                      }}
                    >
                      {b.wp}
                    </span>
                    <span
                      style={{
                        background: "rgba(245,158,11,0.14)",
                        color: "rgb(180,83,9)",
                        fontWeight: 700,
                        fontSize: "0.72rem",
                        padding: "0.18rem 0.65rem",
                        borderRadius: "999px",
                      }}
                    >
                      {b.status}
                    </span>
                  </div>
                  <h3 style={{ fontSize: "1.05rem", marginBottom: "0.3rem" }}>{b.title}</h3>
                  <div style={{ fontSize: "0.82rem", color: "rgb(var(--color-text-muted))" }}>
                    Target Audience: {b.target}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: "2.5rem",
                background: "white",
                border: "1px solid rgb(var(--color-border))",
                borderRadius: "var(--radius-lg)",
                padding: "2rem",
              }}
            >
              <h3 style={{ marginBottom: "0.6rem" }}>🇪🇺 {PROJECT_SETTINGS.euVisibility.fundingStatement[locale]}</h3>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.7, fontSize: "0.88rem", marginBottom: "1.25rem" }}>
                {PROJECT_SETTINGS.euVisibility.officialDisclaimer[locale]}
              </p>
              <Link href="/about" className="btn btn-primary btn-sm">
                {ext.nav8.about} →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
