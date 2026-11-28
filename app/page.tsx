"use client";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";
import { useLanguage } from "../contexts/LanguageContext";
import { PROJECT_SETTINGS, VERIFIED_EU_CONTEXT_STATISTICS } from "../lib/projectSettings";

const moduleColors = [
  "rgb(13,110,253)", "rgb(245,158,11)", "rgb(16,185,129)",
  "rgb(239,68,68)", "rgb(139,92,246)", "rgb(0,51,153)",
];
const moduleIcons = ["💬", "🔍", "🛡️", "📣", "✏️", "⚖️"];
const moduleNums = ["01", "02", "03", "04", "05", "06"];

const pathwayIcons = ["🎓", "👩‍🏫", "🤖", "✊"];
const pathwayColors = [
  { bg: "rgba(13,110,253,0.08)", accent: "rgb(13,110,253)" },
  { bg: "rgba(16,185,129,0.08)", accent: "rgb(16,185,129)" },
  { bg: "rgba(139,92,246,0.08)", accent: "rgb(139,92,246)" },
  { bg: "rgba(255,100,55,0.08)", accent: "rgb(255,100,55)" },
];

export default function HomePage() {
  const { t, ext, locale } = useLanguage();
  const titles = t.learnPage.moduleTitles;
  const tags = t.learnPage.moduleTags;

  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        {/* Hero Section (Preserved SpeakUP Visual Identity) */}
        <section
          style={{
            padding: "5rem 0 4.5rem",
            position: "relative",
            overflow: "hidden",
            background:
              "radial-gradient(circle at 20% 80%, rgba(255,204,0,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.06) 0%, transparent 50%), linear-gradient(135deg, rgb(0,51,153) 0%, rgb(13,80,200) 40%, rgb(60,130,255) 75%, rgb(30,160,200) 100%)",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-20%",
              right: "-10%",
              width: "600px",
              height: "600px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255,204,0,0.06) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
          <div className="container" style={{ position: "relative", zIndex: 1 }}>
            <div className="hero-grid">
              {/* Left Side Content */}
              <div style={{ maxWidth: "600px" }}>
                <div style={{ marginBottom: "1.5rem" }}>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      background: "rgba(255,204,0,0.15)",
                      color: "rgb(255,204,0)",
                      border: "1px solid rgba(255,204,0,0.3)",
                      borderRadius: "999px",
                      padding: "0.3rem 0.9rem",
                      fontSize: "0.72rem",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {t.hero.badge} · {PROJECT_SETTINGS.callIdentifier}
                  </span>
                </div>
                <h1 className="animate-fade-up" style={{ color: "white", marginBottom: "1.5rem", lineHeight: 1.1 }}>
                  {t.hero.line1}
                  <br />
                  <span style={{ color: "rgb(255,204,0)" }}>{t.hero.line2}</span>
                  <br />
                  {t.hero.line3}
                </h1>
                <p
                  className="animate-fade-up delay-100"
                  style={{
                    color: "rgba(255,255,255,0.88)",
                    fontSize: "1.08rem",
                    maxWidth: "580px",
                    lineHeight: 1.7,
                    marginBottom: "2rem",
                  }}
                >
                  {t.hero.desc}
                </p>
                <div className="animate-fade-up delay-200" style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                  <Link href="/learn" className="btn btn-accent btn-lg animate-pulse-glow">
                    {t.hero.cta1}
                  </Link>
                  <Link
                    href="/toolkit"
                    className="btn btn-ghost btn-lg"
                    style={{
                      color: "white",
                      borderColor: "rgba(255,255,255,0.35)",
                      background: "rgba(255,255,255,0.08)",
                    }}
                  >
                    {t.hero.cta2}
                  </Link>
                </div>

                {/* Accurate Consortium Parameters (4 Countries · 5 Partners · 5 Languages · 24 Months) */}
                <div
                  className="animate-fade-up delay-300"
                  style={{ display: "flex", gap: "2rem", marginTop: "3rem", flexWrap: "wrap" }}
                >
                  {[
                    { icon: "🌍", val: String(PROJECT_SETTINGS.participatingCountriesCount), label: t.stats.countries },
                    { icon: "🏛️", val: String(PROJECT_SETTINGS.consortiumPartnersCount), label: t.footer.partners },
                    { icon: "🗣️", val: String(PROJECT_SETTINGS.supportedLanguagesCount), label: t.stats.languages },
                    { icon: "📅", val: String(PROJECT_SETTINGS.durationMonths), label: t.stats.months },
                  ].map((s, i) => (
                    <div key={i} style={{ textAlign: "center" }}>
                      <div
                        style={{
                          fontSize: "1.65rem",
                          fontWeight: 800,
                          color: "white",
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                        }}
                      >
                        <span aria-hidden="true">{s.icon}</span> {s.val}
                      </div>
                      <div
                        style={{
                          fontSize: "0.74rem",
                          color: "rgba(255,255,255,0.68)",
                          textTransform: "uppercase",
                          letterSpacing: "0.07em",
                        }}
                      >
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Side Large SpeakUP Logo Display (Preserved) */}
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", position: "relative" }}>
                <div
                  style={{
                    position: "absolute",
                    width: "110%",
                    height: "110%",
                    background:
                      "radial-gradient(circle, rgba(255,204,0,0.35) 0%, rgba(13,110,253,0.3) 50%, transparent 75%)",
                    filter: "blur(40px)",
                    pointerEvents: "none",
                    zIndex: 0,
                  }}
                />
                <div className="hero-logo-hover-card animate-float">
                  <img src="/speakup-hero-logo.png" alt="SpeakUP against Hate — Words Matter" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MP-03: Four Audience Pathways (Learn, Teach, Explore, Act) */}
        <section className="section">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <span className="badge badge-primary" style={{ marginBottom: "0.75rem" }}>
                {ext.pathways.badge}
              </span>
              <h2>{ext.pathways.title}</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", maxWidth: "600px", margin: "0.75rem auto 0" }}>
                {ext.pathways.sub}
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(255px, 1fr))", gap: "1.5rem" }}>
              {ext.pathways.items.map((item, i) => (
                <Link key={item.verb} href={item.href} style={{ textDecoration: "none" }}>
                  <div
                    className="card"
                    style={{
                      padding: "1.85rem",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      borderTop: `4px solid ${pathwayColors[i].accent}`,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                      <div
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: "14px",
                          background: pathwayColors[i].bg,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "1.45rem",
                        }}
                        aria-hidden="true"
                      >
                        {pathwayIcons[i]}
                      </div>
                      <span
                        style={{
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                          color: "rgb(var(--color-text-muted))",
                        }}
                      >
                        {item.role}
                      </span>
                    </div>
                    <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem", color: "rgb(var(--color-text))" }}>
                      {item.verb}
                    </h3>
                    <p style={{ fontSize: "0.88rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.6, flex: 1 }}>
                      {item.desc}
                    </p>
                    <div style={{ marginTop: "1.2rem", fontSize: "0.85rem", fontWeight: 700, color: pathwayColors[i].accent }}>
                      {item.cta}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* MP-02: Problem Context with Fully Cited Official European Statistics */}
        <section className="section" style={{ background: "rgb(var(--color-surface-2))" }}>
          <div className="container">
            <div className="grid-2col-responsive" style={{ alignItems: "center" }}>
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
                  {t.problem.badge}
                </span>
                <h2 style={{ marginBottom: "1rem" }}>{t.problem.title}</h2>
                <p style={{ color: "rgb(var(--color-text-muted))", marginBottom: "1.25rem", fontSize: "1rem", lineHeight: 1.7 }}>
                  {t.problem.p1}
                </p>
                <p style={{ color: "rgb(var(--color-text-muted))", marginBottom: "2rem", fontSize: "1rem", lineHeight: 1.7 }}>
                  {t.problem.p2}
                </p>
                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                  <Link href="/about" className="btn btn-outline">
                    {t.problem.learnMore}
                  </Link>
                  <Link href="/policy" className="btn btn-ghost">
                    ⚖️ {ext.nav8.resourcesSub.euRights}
                  </Link>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
                {VERIFIED_EU_CONTEXT_STATISTICS.map((stat) => (
                  <div key={stat.id} className="card" style={{ padding: "1.25rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.4rem" }}>
                        <span style={{ fontSize: "1.5rem" }} aria-hidden="true">{stat.icon}</span>
                        <span style={{ fontSize: "0.64rem", fontWeight: 700, color: "rgb(16,185,129)", background: "rgba(16,185,129,0.1)", padding: "0.15rem 0.5rem", borderRadius: "999px" }}>
                          ✓ {stat.publicationDate}
                        </span>
                      </div>
                      <div
                        style={{
                          fontSize: "1.45rem",
                          fontWeight: 800,
                          color: "rgb(var(--color-primary))",
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                          marginBottom: "0.35rem",
                        }}
                      >
                        {stat.value}
                      </div>
                      <p style={{ fontSize: "0.8rem", color: "rgb(var(--color-text))", lineHeight: 1.5, marginBottom: "0.75rem" }}>
                        {stat.label[locale]}
                      </p>
                    </div>
                    <div style={{ borderTop: "1px solid rgb(var(--color-border))", paddingTop: "0.55rem", fontSize: "0.68rem", color: "rgb(var(--color-text-muted))" }}>
                      <div style={{ fontWeight: 600, marginBottom: "0.15rem" }}>{stat.source}</div>
                      <div style={{ marginBottom: "0.25rem" }}>{stat.geographicScope}</div>
                      <a
                        href={stat.referenceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ fontWeight: 700, color: "rgb(var(--color-primary))", textDecoration: "underline" }}
                      >
                        {ext.common.viewSource}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Academy Curriculum Preview (Honest Module Statuses) */}
        <section className="section">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <span className="badge badge-accent" style={{ marginBottom: "0.75rem" }}>
                {t.moduleSection.badge}
              </span>
              <h2>{t.moduleSection.title}</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", maxWidth: "540px", margin: "0.75rem auto 0" }}>
                {t.moduleSection.sub}
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "1rem" }}>
              {moduleNums.map((num, i) => {
                const isAvailable = i < 2;
                return (
                  <Link key={num} href={`/learn/modules/${num}`} style={{ textDecoration: "none" }}>
                    <div
                      className="card"
                      style={{
                        padding: "1.25rem 1.5rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "1rem",
                        height: "100%",
                      }}
                    >
                      <div
                        style={{
                          width: 46,
                          height: 46,
                          borderRadius: "12px",
                          background: `linear-gradient(135deg, ${moduleColors[i]}25, ${moduleColors[i]}12)`,
                          border: `1.5px solid ${moduleColors[i]}35`,
                          color: moduleColors[i],
                          fontWeight: 800,
                          fontSize: "1.1rem",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                        aria-hidden="true"
                      >
                        {moduleIcons[i]}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: "0.92rem", color: "rgb(var(--color-text))" }}>
                          {num} · {titles[i]}
                        </div>
                        <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginTop: "0.35rem" }}>
                          <span
                            style={{
                              display: "inline-flex",
                              background: `${moduleColors[i]}15`,
                              color: moduleColors[i],
                              border: `1px solid ${moduleColors[i]}30`,
                              borderRadius: "999px",
                              padding: "0.12rem 0.55rem",
                              fontSize: "0.64rem",
                              fontWeight: 700,
                              textTransform: "uppercase",
                            }}
                          >
                            {tags[i]}
                          </span>
                          <span
                            style={{
                              display: "inline-flex",
                              background: isAvailable ? "rgba(16,185,129,0.12)" : "rgb(var(--color-surface-2))",
                              color: isAvailable ? "rgb(5,150,105)" : "rgb(var(--color-text-muted))",
                              border: "1px solid rgb(var(--color-border))",
                              borderRadius: "999px",
                              padding: "0.12rem 0.55rem",
                              fontSize: "0.64rem",
                              fontWeight: 700,
                            }}
                          >
                            {isAvailable ? "EN Preview" : ext.common.statusInPrep}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
            <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
              <Link href="/learn" className="btn btn-primary btn-lg">
                {t.moduleSection.cta}
              </Link>
            </div>
          </div>
        </section>

        {/* WP6 Media, Newsletter & Resources Strip (MP-03 Homepage Blocks) */}
        <section className="section-sm" style={{ background: "rgb(var(--color-surface-2))", borderTop: "1px solid rgb(var(--color-border))" }}>
          <div className="container">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
              <div className="card" style={{ padding: "1.75rem" }}>
                <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", color: "rgb(13,110,253)", marginBottom: "0.4rem" }}>
                  📰 {ext.nav8.media}
                </div>
                <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>{ext.mediaCentre.newsletterTitle}</h3>
                <p style={{ fontSize: "0.86rem", color: "rgb(var(--color-text-muted))", marginBottom: "1.1rem" }}>
                  {ext.mediaCentre.sub}
                </p>
                <Link href="/news" className="btn btn-outline btn-sm">
                  {ext.nav8.media} →
                </Link>
              </div>

              <div className="card" style={{ padding: "1.75rem" }}>
                <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", color: "rgb(16,185,129)", marginBottom: "0.4rem" }}>
                  📚 {ext.nav8.resources}
                </div>
                <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>{ext.resourcesHub.title}</h3>
                <p style={{ fontSize: "0.86rem", color: "rgb(var(--color-text-muted))", marginBottom: "1.1rem" }}>
                  {ext.resourcesHub.sub}
                </p>
                <Link href="/resources" className="btn btn-outline btn-sm">
                  {ext.nav8.resourcesSub.library} →
                </Link>
              </div>

              <div className="card" style={{ padding: "1.75rem" }}>
                <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", color: "rgb(139,92,246)", marginBottom: "0.4rem" }}>
                  🛡️ {ext.nav8.resourcesSub.helpCentre}
                </div>
                <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>{t.footer.legalLinks[3]}</h3>
                <p style={{ fontSize: "0.86rem", color: "rgb(var(--color-text-muted))", marginBottom: "1.1rem" }}>
                  {ext.common.emergencyBanner}
                </p>
                <Link href="/legal/safeguarding" className="btn btn-outline btn-sm">
                  {t.footer.legalLinks[3]} →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Anti-Hate Pact CTA (Fixed Route -> /community/pacts) */}
        <section
          className="section"
          style={{ background: "linear-gradient(135deg, rgb(10,15,35), rgb(0,51,153))", color: "white" }}
        >
          <div className="container" style={{ textAlign: "center" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }} aria-hidden="true">✊</div>
            <h2 style={{ color: "white", marginBottom: "1rem" }}>{t.pact.title}</h2>
            <p style={{ color: "rgba(255,255,255,0.8)", maxWidth: "540px", margin: "0 auto 2rem", fontSize: "1.05rem", lineHeight: 1.7 }}>
              {t.pact.sub}
            </p>
            <Link href="/community/pacts" className="btn btn-accent btn-lg">
              {t.pact.cta}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
