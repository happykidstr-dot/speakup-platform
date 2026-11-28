"use client";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import Link from "next/link";
import { useLanguage } from "../../contexts/LanguageContext";

const moduleColors = [
  { tagColor: "rgb(13,110,253)", icon: "💬", num: "01", duration: "20 min", level: "beginner" as const, released: true },
  { tagColor: "rgb(245,158,11)", icon: "🔍", num: "02", duration: "25 min", level: "beginner" as const, released: true },
  { tagColor: "rgb(16,185,129)", icon: "🛡️", num: "03", duration: "30 min", level: "intermediate" as const, released: false },
  { tagColor: "rgb(239,68,68)", icon: "📣", num: "04", duration: "20 min", level: "intermediate" as const, released: false },
  { tagColor: "rgb(139,92,246)", icon: "✏️", num: "05", duration: "35 min", level: "intermediate" as const, released: false },
  { tagColor: "rgb(0,51,153)", icon: "⚖️", num: "06", duration: "25 min", level: "advanced" as const, released: false },
];

export default function LearnPage() {
  const { t, ext } = useLanguage();
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const [cmsPublishedNums, setCmsPublishedNums] = useState<string[]>(["01", "02"]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("speakup_academy_progress");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.completedModules)) {
          setCompletedModules(parsed.completedModules);
        }
      }
    } catch {
      /* ignore */
    }
    fetch("/api/public/hub")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.academyModules) {
          const pub = (data.academyModules as { num: string; status: string }[])
            .filter((m) => m.status === "Published")
            .map((m) => m.num);
          if (pub.length > 0) setCmsPublishedNums(Array.from(new Set(["01", "02", ...pub])));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: ext.nav8.academy }]} />
      <main id="main-content" tabIndex={-1}>
        {/* Hero */}
        <section
          style={{
            background: "linear-gradient(135deg, rgb(0,51,153) 0%, rgb(13,80,200) 60%, rgb(60,130,255) 100%)",
            padding: "4rem 0 3rem",
            color: "white",
          }}
        >
          <div className="container">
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
                marginBottom: "1rem",
              }}
            >
              {t.learnPage.badge}
            </span>
            <h1 style={{ color: "white", marginBottom: "1rem" }}>
              {t.learnPage.title.split("\n").map((line, i) => (
                <span key={i}>
                  {line}
                  {i === 0 && <br />}
                </span>
              ))}
            </h1>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1.1rem", maxWidth: "580px", lineHeight: 1.7, marginBottom: "1.5rem" }}>
              {t.learnPage.sub}
            </p>
            <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", marginBottom: "2rem" }}>
              <Link href="/learn/modules/01" className="btn btn-accent">
                {t.learnPage.beginBtn}
              </Link>
              <Link
                href="/learn/my-learning"
                className="btn btn-ghost"
                style={{ color: "white", borderColor: "rgba(255,255,255,0.35)", background: "rgba(255,255,255,0.12)" }}
              >
                🎓 My Learning & Certificates ({completedModules.length}/6)
              </Link>
            </div>
            <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
              {[
                { icon: "📚", val: "6", label: t.stats.modules },
                { icon: "🌍", val: "5", label: t.stats.languages },
                { icon: "✅", val: `${cmsPublishedNums.length}/6`, label: "Modules Published" },
                { icon: "♿", val: "WCAG 2.2 AA", label: ext.nav8.accessibilityBtn },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "white" }}>
                    <span aria-hidden="true">{s.icon}</span> {s.val}
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.68)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Learning Path Visual */}
        <div style={{ background: "rgb(var(--color-surface-2))", borderBottom: "1px solid rgb(var(--color-border))", padding: "1rem 0" }}>
          <div className="container" style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
            <span style={{ fontSize: "0.82rem", color: "rgb(var(--color-text-muted))", fontWeight: 600 }}>
              {t.learnPage.learningPath}
            </span>
            {moduleColors.map((m, i) => {
              const isReleased = cmsPublishedNums.includes(m.num);
              const isDone = completedModules.includes(m.num);
              return (
                <div key={m.num} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Link
                    href={`/learn/modules/${m.num}`}
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      background: isDone ? "rgb(16,185,129)" : isReleased ? m.tagColor + "20" : "white",
                      border: `2px solid ${isDone ? "rgb(16,185,129)" : isReleased ? m.tagColor : "rgb(var(--color-border))"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.68rem",
                      fontWeight: 800,
                      color: isDone ? "white" : isReleased ? m.tagColor : "rgb(var(--color-text-muted))",
                      textDecoration: "none",
                    }}
                    title={`${ext.modulePlayer.moduleWord} ${m.num}${isDone ? " (Completed)" : ""}`}
                  >
                    {isDone ? "✓" : m.num}
                  </Link>
                  {i < moduleColors.length - 1 && <div style={{ width: 18, height: 2, background: "rgb(var(--color-border))" }} />}
                </div>
              );
            })}
            <Link href="/learn/my-learning" style={{ fontSize: "0.8rem", color: "rgb(13,110,253)", fontWeight: 700, marginLeft: "0.5rem", textDecoration: "none" }}>
              → {t.learnPage.certLabel}
            </Link>
          </div>
        </div>

        {/* Module Cards */}
        <section className="section">
          <div className="container">
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {moduleColors.map((m, i) => {
                const isReleased = cmsPublishedNums.includes(m.num);
                const isDone = completedModules.includes(m.num);
                return (
                  <Link key={m.num} href={`/learn/modules/${m.num}`} style={{ textDecoration: "none" }}>
                    <div
                      className="card module-card-responsive"
                      style={{
                        padding: "1.85rem",
                        opacity: isReleased ? 1 : 0.92,
                      }}
                    >
                      <div
                        style={{
                          width: 64,
                          height: 64,
                          borderRadius: "16px",
                          background: `linear-gradient(135deg, ${m.tagColor}20, ${m.tagColor}10)`,
                          border: `2px solid ${m.tagColor}30`,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "2px",
                          flexShrink: 0,
                        }}
                        aria-hidden="true"
                      >
                        <div style={{ fontSize: "1.4rem" }}>{m.icon}</div>
                        <div style={{ fontSize: "0.65rem", fontWeight: 800, color: m.tagColor }}>{m.num}</div>
                      </div>

                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "0.45rem", flexWrap: "wrap" }}>
                          <h2 style={{ fontSize: "1.15rem", margin: 0, color: "rgb(var(--color-text))" }}>
                            {t.learnPage.moduleTitles[i]}
                          </h2>
                          <span
                            style={{
                              background: m.tagColor + "15",
                              color: m.tagColor,
                              border: `1px solid ${m.tagColor}30`,
                              borderRadius: "999px",
                              padding: "0.18rem 0.65rem",
                              fontSize: "0.68rem",
                              fontWeight: 700,
                              textTransform: "uppercase",
                              letterSpacing: "0.05em",
                            }}
                          >
                            {t.learnPage.moduleTags[i]}
                          </span>
                          <span
                            style={{
                              background: isDone
                                ? "rgba(16,185,129,0.16)"
                                : isReleased
                                ? "rgba(13,110,253,0.1)"
                                : "rgb(var(--color-surface-2))",
                              color: isDone
                                ? "rgb(5,150,105)"
                                : isReleased
                                ? "rgb(13,110,253)"
                                : "rgb(var(--color-text-muted))",
                              border: "1px solid rgb(var(--color-border))",
                              borderRadius: "999px",
                              padding: "0.18rem 0.65rem",
                              fontSize: "0.68rem",
                              fontWeight: 700,
                            }}
                          >
                            {isDone
                              ? "✓ Completed on This Device"
                              : isReleased
                              ? "Published · Interactive Lessons & Quiz"
                              : `0% · ${ext.common.statusInPrep} (WP3)`}
                          </span>
                        </div>
                        <p style={{ color: "rgb(var(--color-text-muted))", fontSize: "0.9rem", lineHeight: 1.6, margin: 0 }}>
                          {t.learnPage.moduleDescs[i]}
                        </p>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0.45rem", flexShrink: 0 }}>
                        <div style={{ fontSize: "0.8rem", color: "rgb(var(--color-text-muted))", fontWeight: 500 }}>
                          ⏱ {m.duration}
                        </div>
                        <div
                          style={{
                            fontSize: "0.74rem",
                            padding: "0.2rem 0.65rem",
                            borderRadius: "999px",
                            background:
                              m.level === "beginner"
                                ? "rgba(16,185,129,0.1)"
                                : m.level === "intermediate"
                                ? "rgba(245,158,11,0.1)"
                                : "rgba(139,92,246,0.1)",
                            color:
                              m.level === "beginner"
                                ? "rgb(5,150,105)"
                                : m.level === "intermediate"
                                ? "rgb(180,83,9)"
                                : "rgb(109,40,217)",
                            fontWeight: 700,
                          }}
                        >
                          {t.learnPage.levels[m.level]}
                        </div>
                        <div style={{ color: m.tagColor, fontWeight: 700, fontSize: "0.85rem", marginTop: "0.35rem" }}>
                          {isReleased ? (isDone ? "Review Module →" : t.learnPage.startBtn) : ext.common.statusInPrep + " →"}
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Certificate Information (Honest Non-Accredited Participation Notice) */}
        <section
          id="certificate"
          className="section-sm"
          style={{ background: "rgb(var(--color-surface-2))", borderTop: "1px solid rgb(var(--color-border))" }}
        >
          <div className="container" style={{ textAlign: "center" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }} aria-hidden="true">🏆</div>
            <h2 style={{ fontSize: "1.45rem", marginBottom: "0.5rem" }}>{t.learnPage.certTitle}</h2>
            <p style={{ color: "rgb(var(--color-text-muted))", maxWidth: "560px", margin: "0 auto 0.75rem" }}>
              {t.learnPage.certDesc}
            </p>
            <p style={{ fontSize: "0.78rem", color: "rgb(var(--color-text-muted))", maxWidth: "580px", margin: "0 auto 1.5rem" }}>
              ℹ️ Digital certificates of participation unlock strictly when all 6 WP3 modules and post-assessments are published and passed (non-formal civic learning recognition).
            </p>
            <div style={{ display: "flex", gap: "0.85rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/learn/my-learning" className="btn btn-primary btn-lg">
                🎓 Open My Learning & Certificate Status
              </Link>
              <Link href="/learn/modules/01" className="btn btn-outline btn-lg">
                {t.learnPage.beginBtn}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
