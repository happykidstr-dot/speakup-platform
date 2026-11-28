"use client";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import Link from "next/link";
import { useLanguage } from "../../contexts/LanguageContext";
import { PROJECT_SETTINGS } from "../../lib/projectSettings";

const timelineMeta = [
  { month: "M1–M3", icon: "🚀" },
  { month: "M4–M6", icon: "🔬" },
  { month: "M7–M12", icon: "🏗️" },
  { month: "M13–M15", icon: "🧪" },
  { month: "M16–M18", icon: "🌐" },
  { month: "M19–M22", icon: "📈" },
  { month: "M23–M24", icon: "📋" },
];

export default function AboutPage() {
  const { t, ext, locale } = useLanguage();

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: ext.nav8.about }]} />
      <main id="main-content" tabIndex={-1}>
        {/* Hero */}
        <section
          id="overview"
          style={{
            background: "linear-gradient(135deg, rgb(10,15,35) 0%, rgb(0,51,153) 60%, rgb(13,80,200) 100%)",
            padding: "4.5rem 0 3.75rem",
            color: "white",
          }}
        >
          <div className="container">
            <span
              style={{
                display: "inline-flex",
                background: "rgba(255,204,0,0.15)",
                color: "rgb(255,204,0)",
                border: "1px solid rgba(255,204,0,0.3)",
                borderRadius: "999px",
                padding: "0.3rem 0.9rem",
                fontSize: "0.72rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                marginBottom: "1rem",
              }}
            >
              {t.aboutPage.badge} · {PROJECT_SETTINGS.callIdentifier}
            </span>
            <h1 style={{ color: "white", marginBottom: "1rem", maxWidth: "720px" }}>
              {t.aboutPage.title}
            </h1>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1.1rem", maxWidth: "660px", lineHeight: 1.7 }}>
              {t.aboutPage.sub}
            </p>

            {/* Centralised Project Metadata Summary */}
            <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", marginTop: "2rem" }}>
              {[
                { k: "Project ID", v: PROJECT_SETTINGS.grantAgreementNumber },
                { k: "Call", v: PROJECT_SETTINGS.callIdentifier },
                { k: "Duration", v: PROJECT_SETTINGS.durationDisplay },
                { k: "Consortium", v: `${PROJECT_SETTINGS.consortiumPartnersCount} Partners · ${PROJECT_SETTINGS.participatingCountriesCount} Countries` },
              ].map((m) => (
                <div
                  key={m.k}
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.18)",
                    borderRadius: "12px",
                    padding: "0.65rem 1rem",
                  }}
                >
                  <div style={{ fontSize: "0.68rem", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", letterSpacing: "0.06em" }}>
                    {m.k}
                  </div>
                  <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "white" }}>{m.v}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Problem & Solution */}
        <section id="objectives" className="section">
          <div className="container">
            <div className="grid-2col-responsive">
              <div>
                <span
                  style={{
                    display: "inline-flex",
                    background: "rgba(239,68,68,0.08)",
                    color: "rgb(220,38,38)",
                    border: "1px solid rgba(239,68,68,0.2)",
                    borderRadius: "999px",
                    padding: "0.3rem 0.9rem",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    marginBottom: "1rem",
                  }}
                >
                  {t.aboutPage.problemLabel}
                </span>
                <h2 style={{ marginBottom: "1rem" }}>{t.aboutPage.problemTitle}</h2>
                <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.8, marginBottom: "1rem" }}>
                  {t.aboutPage.problemDesc1}
                </p>
                <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.8, marginBottom: "1rem" }}>
                  {t.aboutPage.problemDesc2}
                </p>
                {t.aboutPage.problemPoints.map((pt) => (
                  <div key={pt} style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
                    <span aria-hidden="true" style={{ color: "rgb(239,68,68)", fontSize: "1rem" }}>⚠️</span>
                    <span style={{ fontSize: "0.9rem", color: "rgb(var(--color-text))" }}>{pt}</span>
                  </div>
                ))}
              </div>

              <div>
                <span
                  style={{
                    display: "inline-flex",
                    background: "rgba(16,185,129,0.08)",
                    color: "rgb(5,150,105)",
                    border: "1px solid rgba(16,185,129,0.2)",
                    borderRadius: "999px",
                    padding: "0.3rem 0.9rem",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    marginBottom: "1rem",
                  }}
                >
                  {t.aboutPage.solutionLabel}
                </span>
                <h2 style={{ marginBottom: "1rem" }}>{t.aboutPage.solutionTitle}</h2>
                <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.8, marginBottom: "1.5rem" }}>
                  {t.aboutPage.solutionDesc}
                </p>
                {["📚", "👩‍🏫", "🤖", "🤝", "📑"].map((icon, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", marginBottom: "0.75rem" }}>
                    <span aria-hidden="true" style={{ fontSize: "1.1rem", marginTop: "0.05rem" }}>{icon}</span>
                    <span style={{ fontSize: "0.9rem", color: "rgb(var(--color-text))", lineHeight: 1.6 }}>
                      {t.aboutPage.solutionPoints[i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Work Packages (WP1 - WP6) */}
        <section id="work-packages" className="section" style={{ background: "rgb(var(--color-surface-2))", borderTop: "1px solid rgb(var(--color-border))" }}>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "2.75rem" }}>
              <span className="badge badge-primary" style={{ marginBottom: "0.75rem" }}>
                WP1 – WP6
              </span>
              <h2>{ext.nav8.aboutSub.workPackages}</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.25rem" }}>
              {PROJECT_SETTINGS.workPackages.map((wp) => (
                <div key={wp.code} className="card" style={{ padding: "1.5rem" }}>
                  <span
                    style={{
                      display: "inline-block",
                      background: "rgb(0,51,153)",
                      color: "rgb(255,204,0)",
                      fontWeight: 800,
                      fontSize: "0.72rem",
                      padding: "0.2rem 0.65rem",
                      borderRadius: "999px",
                      marginBottom: "0.65rem",
                    }}
                  >
                    {wp.code}
                  </span>
                  <h3 style={{ fontSize: "1.02rem", marginBottom: "0.5rem" }}>{wp.title[locale]}</h3>
                  <p style={{ fontSize: "0.86rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.6, margin: 0 }}>
                    {wp.focus[locale]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CERV Context & Unified EACEA Disclaimer */}
        <section className="section-sm" style={{ borderTop: "1px solid rgb(var(--color-border))" }}>
          <div className="container">
            <div
              style={{
                background: "white",
                border: "1px solid rgb(var(--color-border))",
                borderRadius: "var(--radius-lg)",
                padding: "2.25rem",
                display: "flex",
                gap: "2rem",
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <div
                style={{
                  flexShrink: 0,
                  background: "white",
                  padding: "0.5rem 0.8rem",
                  border: "1px solid rgb(var(--color-border))",
                  borderRadius: "12px",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <img
                  src={PROJECT_SETTINGS.euVisibility.emblemPath}
                  alt={PROJECT_SETTINGS.euVisibility.fundingStatement[locale]}
                  style={{ width: "140px", height: "auto", display: "block" }}
                />
              </div>
              <div style={{ flex: 1, minWidth: 260 }}>
                <h3 style={{ marginBottom: "0.5rem" }}>{PROJECT_SETTINGS.euVisibility.fundingStatement[locale]}</h3>
                <p style={{ color: "rgb(var(--color-text-muted))", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "0.5rem" }}>
                  {t.aboutPage.cervDesc}
                </p>
                <p style={{ color: "rgb(var(--color-text-muted))", fontSize: "0.82rem", margin: 0 }}>
                  {PROJECT_SETTINGS.euVisibility.officialDisclaimer[locale]}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section id="timeline" className="section" style={{ background: "rgb(var(--color-surface-2))" }}>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <span className="badge badge-primary" style={{ marginBottom: "0.75rem" }}>
                {t.aboutPage.timelineLabel}
              </span>
              <h2>{t.aboutPage.timelineTitle}</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", marginTop: "0.5rem" }}>
                {PROJECT_SETTINGS.durationDisplay}
              </p>
            </div>
            <div style={{ position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  left: "30px",
                  top: 0,
                  bottom: 0,
                  width: "2px",
                  background: "rgb(var(--color-border))",
                }}
              />
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                {t.aboutPage.timeline.map((item, i) => (
                  <div key={timelineMeta[i].month} style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
                    <div
                      style={{
                        width: 60,
                        height: 60,
                        borderRadius: "50%",
                        background: "white",
                        border: "2px solid rgb(var(--color-border))",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1.4rem",
                        flexShrink: 0,
                        position: "relative",
                        zIndex: 1,
                        boxShadow: "var(--shadow-sm)",
                      }}
                      aria-hidden="true"
                    >
                      {timelineMeta[i].icon}
                    </div>
                    <div
                      style={{
                        background: "white",
                        border: "1px solid rgb(var(--color-border))",
                        borderRadius: "var(--radius-md)",
                        padding: "1.25rem 1.5rem",
                        flex: 1,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.4rem", flexWrap: "wrap" }}>
                        <span
                          style={{
                            background: "rgb(0,51,153)",
                            color: "white",
                            borderRadius: "999px",
                            padding: "0.2rem 0.7rem",
                            fontSize: "0.72rem",
                            fontWeight: 700,
                          }}
                        >
                          {timelineMeta[i].month}
                        </span>
                        <h3 style={{ margin: 0, fontSize: "1rem" }}>{item.phase}</h3>
                      </div>
                      <p style={{ color: "rgb(var(--color-text-muted))", fontSize: "0.875rem", lineHeight: 1.6, margin: 0 }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Partners (4 Countries · 5 Partners) */}
        <section id="consortium" className="section">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <span className="badge badge-primary" style={{ marginBottom: "0.75rem" }}>
                {t.aboutPage.partnerLabel}
              </span>
              <h2>{t.aboutPage.partnerTitle}</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
              {PROJECT_SETTINGS.partners.map((p, i) => (
                <div
                  key={p.pic}
                  style={{
                    background: "white",
                    border: "1px solid rgb(var(--color-border))",
                    borderRadius: "var(--radius-lg)",
                    padding: "1.75rem",
                    position: "relative",
                    borderTop: `4px solid ${p.color}`,
                  }}
                >
                  {p.role === "Coordinator" && (
                    <span
                      style={{
                        position: "absolute",
                        top: "1rem",
                        right: "1rem",
                        background: "rgb(255,204,0)",
                        color: "rgb(0,51,153)",
                        borderRadius: "999px",
                        padding: "0.2rem 0.65rem",
                        fontSize: "0.65rem",
                        fontWeight: 800,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {t.aboutPage.coordinatorLabel}
                    </span>
                  )}
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.25rem", flexWrap: "wrap" }}>
                    <div
                      style={{
                        height: 56,
                        width: 140,
                        borderRadius: "10px",
                        background: "white",
                        border: "1px solid rgb(var(--color-border))",
                        padding: "0.4rem 0.6rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
                        flexShrink: 0,
                      }}
                    >
                      <img src={p.logoUrl} alt={p.legalName} style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: "1.02rem", color: p.color, display: "flex", alignItems: "center", gap: "0.4rem" }}>
                        {p.shortName} <span aria-hidden="true">{p.flag}</span>
                      </div>
                      <div style={{ fontSize: "0.75rem", color: "rgb(var(--color-text-muted))" }}>
                        {p.countryName[locale]} · PIC {p.pic}
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: "0.875rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.6, marginBottom: "1rem" }}>
                    {t.aboutPage.partners[i].desc}
                  </p>
                  <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                    {t.aboutPage.partners[i].expertise.map((e) => (
                      <span
                        key={e}
                        style={{
                          background: p.color + "12",
                          color: p.color,
                          border: `1px solid ${p.color}25`,
                          borderRadius: "999px",
                          padding: "0.2rem 0.6rem",
                          fontSize: "0.7rem",
                          fontWeight: 600,
                        }}
                      >
                        {e}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-sm" style={{ background: "rgb(var(--color-surface-2))", borderTop: "1px solid rgb(var(--color-border))" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h3 style={{ marginBottom: "1.25rem" }}>{t.aboutPage.cta}</h3>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/learn" className="btn btn-primary btn-lg">
                {t.aboutPage.ctaLearn}
              </Link>
              <Link href="/community" className="btn btn-outline btn-lg">
                {t.aboutPage.ctaCommunity}
              </Link>
              <Link href="/contact" className="btn btn-ghost btn-lg">
                {t.aboutPage.ctaContact}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
