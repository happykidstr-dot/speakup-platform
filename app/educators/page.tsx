"use client";
import { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import Link from "next/link";
import { useLanguage } from "../../contexts/LanguageContext";

const resourceMeta = [
  { icon: "📝", level: "Secondary", wp: "WP5", color: "rgb(13,110,253)" },
  { icon: "📝", level: "Secondary/Higher", wp: "WP5", color: "rgb(13,110,253)" },
  { icon: "🎪", level: "All levels", wp: "WP5", color: "rgb(16,185,129)" },
  { icon: "🃏", level: "Secondary+", wp: "WP3/WP5", color: "rgb(245,158,11)" },
  { icon: "🎓", level: "Educator CPD", wp: "WP5", color: "rgb(139,92,246)" },
  { icon: "📊", level: "Evaluation", wp: "WP2/WP5", color: "rgb(239,68,68)" },
];

const moduleIcons = ["💬", "🔍", "🛡️", "📣", "✏️", "⚖️"];
const moduleColors = [
  "rgb(13,110,253)", "rgb(245,158,11)", "rgb(16,185,129)",
  "rgb(239,68,68)", "rgb(139,92,246)", "rgb(0,51,153)",
];
const audienceIcons = ["🏫", "🎓", "🌱", "🏛️"];

export default function EducatorsPage() {
  const { t, ext } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [filterIdx, setFilterIdx] = useState<number | null>(null);

  /* MP-07: School & Institutional Network Participation Form (Zero Student PII) */
  const [instName, setInstName] = useState("");
  const [instType, setInstType] = useState<"Secondary School" | "University" | "Youth NGO" | "Public Body">("Secondary School");
  const [instCountry, setInstCountry] = useState("Poland");
  const [eduRole, setEduRole] = useState("");
  const [instEmail, setInstEmail] = useState("");
  const [instNotes, setInstNotes] = useState("");
  const [schoolSubStatus, setSchoolSubStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [schoolSubErr, setSchoolSubErr] = useState("");

  const handleSchoolNetworkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSchoolSubStatus("submitting");
    setSchoolSubErr("");
    try {
      const res = await fetch("/api/public/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "school_network",
          institutionName: instName,
          institutionType: instType,
          country: instCountry,
          educatorRole: eduRole,
          contactEmail: instEmail,
          notes: instNotes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSchoolSubErr(data.error || "Unable to submit institutional request.");
        setSchoolSubStatus("error");
        return;
      }
      setSchoolSubStatus("done");
    } catch {
      setSchoolSubErr("Network error while submitting request.");
      setSchoolSubStatus("error");
    }
  };

  const filtered =
    filterIdx === null
      ? t.educatorsPage.resources
      : t.educatorsPage.resources.filter((r) => r.type === t.educatorsPage.filterLabels[filterIdx]);

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: ext.nav8.educators }]} />
      <main id="main-content" tabIndex={-1}>
        {/* Hero */}
        <section
          style={{
            background: "linear-gradient(135deg, rgb(10,15,35) 0%, rgb(13,60,160) 50%, rgb(13,110,253) 100%)",
            padding: "4.5rem 0 3.75rem",
            color: "white",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div className="container" style={{ position: "relative", zIndex: 1 }}>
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
              {t.educatorsPage.badge}
            </span>
            <h1 style={{ color: "white", marginBottom: "1rem", maxWidth: "700px" }}>
              {t.educatorsPage.title}
            </h1>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1.1rem", maxWidth: "580px", lineHeight: 1.7, marginBottom: "2rem" }}>
              {t.educatorsPage.sub}
            </p>
            <div style={{ display: "flex", gap: "1.75rem", flexWrap: "wrap" }}>
              {[
                { val: "6", label: t.stats.modules },
                { val: "5", label: t.stats.languages },
                { val: "WP5", label: ext.common.statusInPrep },
                { val: "CC BY-NC-SA", label: "Open Access" },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{ fontSize: "1.35rem", fontWeight: 800, color: "white" }}>{s.val}</div>
                  <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.65)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Target Audiences */}
        <section className="section-sm" style={{ background: "rgb(var(--color-surface-2))", borderBottom: "1px solid rgb(var(--color-border))" }}>
          <div className="container">
            <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center" }}>
              {t.educatorsPage.audience.map((a, i) => (
                <div
                  key={a.label}
                  style={{
                    background: "white",
                    border: "1px solid rgb(var(--color-border))",
                    borderRadius: "var(--radius-md)",
                    padding: "1.15rem 1.4rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    minWidth: 230,
                    flex: "1 1 230px",
                  }}
                >
                  <span style={{ fontSize: "1.5rem" }} aria-hidden="true">{audienceIcons[i]}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{a.label}</div>
                    <div style={{ fontSize: "0.78rem", color: "rgb(var(--color-text-muted))" }}>{a.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Curriculum Structure */}
        <section id="curriculum" className="section">
          <div className="container">
            <div className="grid-2col-responsive" style={{ alignItems: "center" }}>
              <div>
                <span className="badge badge-primary" style={{ marginBottom: "1rem" }}>
                  {t.educatorsPage.curriculumLabel}
                </span>
                <h2 style={{ marginBottom: "1rem" }}>{t.educatorsPage.curriculumTitle}</h2>
                <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.7, marginBottom: "1.25rem" }}>
                  {t.educatorsPage.curriculumDesc1}
                </p>
                <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.7, marginBottom: "1.5rem" }}>
                  {t.educatorsPage.curriculumDesc2}
                </p>
                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                  <Link href="/learn" className="btn btn-primary">
                    {t.educatorsPage.previewBtn}
                  </Link>
                  <Link href="/resources" className="btn btn-outline">
                    📚 {ext.nav8.resourcesSub.library}
                  </Link>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {t.educatorsPage.moduleTitles.map((topic, i) => {
                  const num = String(i + 1).padStart(2, "0");
                  const color = moduleColors[i];
                  const icon = moduleIcons[i];
                  return (
                    <Link key={num} href={`/learn/modules/${num}`} style={{ textDecoration: "none" }}>
                      <div
                        className="card"
                        style={{
                          padding: "0.875rem 1.25rem",
                          display: "flex",
                          alignItems: "center",
                          gap: "1rem",
                        }}
                      >
                        <div
                          style={{
                            width: 40,
                            height: 40,
                            borderRadius: "10px",
                            flexShrink: 0,
                            background: color + "15",
                            border: `1.5px solid ${color}30`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "1.1rem",
                          }}
                          aria-hidden="true"
                        >
                          {icon}
                        </div>
                        <div style={{ flex: 1 }}>
                          <span style={{ fontSize: "0.7rem", fontWeight: 700, color, textTransform: "uppercase" }}>
                            {t.educatorsPage.moduleLabel} {num} · {i < 2 ? "EN Preview" : ext.common.statusInPrep}
                          </span>
                          <div style={{ fontWeight: 600, fontSize: "0.88rem", color: "rgb(var(--color-text))" }}>{topic}</div>
                        </div>
                        <span style={{ color, fontSize: "0.85rem", fontWeight: 700 }} aria-hidden="true">→</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Planned Educator Resource Packs (Honest WP5 Preparation Status — Zero Fake PDF Buttons) */}
        <section id="resources" className="section" style={{ background: "rgb(var(--color-surface-2))" }}>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "2rem" }}>
              <span className="badge badge-primary" style={{ marginBottom: "0.75rem" }}>
                {t.educatorsPage.resourceLibLabel}
              </span>
              <h2>{t.educatorsPage.resourceLibTitle}</h2>
              <p style={{ fontSize: "0.88rem", color: "rgb(var(--color-text-muted))", maxWidth: "620px", margin: "0.65rem auto 0" }}>
                ℹ️ Planned WP5 educator packs are displayed below with their transparent preparation status. For verified official European reference manuals available right now, visit the{" "}
                <Link href="/resources" style={{ fontWeight: 700, textDecoration: "underline" }}>
                  {ext.nav8.resourcesSub.library}
                </Link>
                .
              </p>
            </div>

            {/* Category Filter */}
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "2rem" }}>
              <button
                type="button"
                aria-pressed={filterIdx === null}
                onClick={() => setFilterIdx(null)}
                style={{
                  padding: "0.4rem 1rem",
                  borderRadius: "999px",
                  border: "1.5px solid",
                  borderColor: filterIdx === null ? "rgb(13,110,253)" : "rgb(var(--color-border))",
                  background: filterIdx === null ? "rgba(13,110,253,0.08)" : "white",
                  color: filterIdx === null ? "rgb(13,110,253)" : "rgb(var(--color-text-muted))",
                  fontWeight: 600,
                  fontSize: "0.82rem",
                  cursor: "pointer",
                }}
              >
                {t.educatorsPage.filterAll}
              </button>
              {t.educatorsPage.filterLabels.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={filterIdx === i}
                  onClick={() => setFilterIdx(i)}
                  style={{
                    padding: "0.4rem 1rem",
                    borderRadius: "999px",
                    border: "1.5px solid",
                    borderColor: filterIdx === i ? "rgb(13,110,253)" : "rgb(var(--color-border))",
                    background: filterIdx === i ? "rgba(13,110,253,0.08)" : "white",
                    color: filterIdx === i ? "rgb(13,110,253)" : "rgb(var(--color-text-muted))",
                    fontWeight: 600,
                    fontSize: "0.82rem",
                    cursor: "pointer",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
              {filtered.map((r) => {
                const originalIdx = t.educatorsPage.resources.indexOf(r);
                const meta = resourceMeta[originalIdx] || resourceMeta[0];
                return (
                  <div
                    key={r.title}
                    style={{
                      background: "white",
                      border: "1px solid rgb(var(--color-border))",
                      borderRadius: "var(--radius-lg)",
                      padding: "1.75rem",
                      borderTop: `4px solid ${meta.color}`,
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                      <span style={{ fontSize: "1.9rem" }} aria-hidden="true">{meta.icon}</span>
                      <span
                        style={{
                          background: "rgba(245,158,11,0.12)",
                          color: "rgb(180,83,9)",
                          border: "1px solid rgba(245,158,11,0.3)",
                          borderRadius: "999px",
                          padding: "0.18rem 0.65rem",
                          fontSize: "0.68rem",
                          fontWeight: 700,
                        }}
                      >
                        {meta.wp} · {ext.common.statusInPrep}
                      </span>
                    </div>
                    <div style={{ marginBottom: "0.35rem" }}>
                      <span
                        style={{
                          background: meta.color + "15",
                          color: meta.color,
                          borderRadius: "999px",
                          padding: "0.15rem 0.65rem",
                          fontSize: "0.68rem",
                          fontWeight: 700,
                          textTransform: "uppercase",
                        }}
                      >
                        {r.type}
                      </span>
                    </div>
                    <h3 style={{ fontSize: "0.98rem", margin: "0.5rem 0" }}>{r.title}</h3>
                    <p style={{ fontSize: "0.84rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.6, flex: 1, marginBottom: "1rem" }}>
                      {r.desc}
                    </p>
                    <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "1rem" }}>
                      {r.tags.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            background: "rgb(var(--color-surface-2))",
                            border: "1px solid rgb(var(--color-border))",
                            borderRadius: "999px",
                            padding: "0.15rem 0.55rem",
                            fontSize: "0.68rem",
                            color: "rgb(var(--color-text-muted))",
                            fontWeight: 500,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgb(var(--color-border))", paddingTop: "0.85rem" }}>
                      <span style={{ fontSize: "0.72rem", color: "rgb(var(--color-text-muted))", fontWeight: 600 }}>
                        {meta.level} · EN/PL/RO/CS/ET
                      </span>
                      <a
                        href="#join"
                        style={{
                          background: "rgb(var(--color-surface-2))",
                          color: "rgb(var(--color-primary))",
                          border: "1px solid rgba(13,110,253,0.25)",
                          borderRadius: "999px",
                          padding: "0.38rem 0.9rem",
                          fontSize: "0.78rem",
                          fontWeight: 700,
                          textDecoration: "none",
                        }}
                      >
                        🏫 {t.educatorsPage.requestAccessBtn}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Accessible FAQ Accordion */}
        <section id="faq" className="section">
          <div className="container-narrow">
            <div style={{ textAlign: "center", marginBottom: "2.75rem" }}>
              <h2>{t.educatorsPage.faqTitle}</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {t.educatorsPage.faqs.map((faq, i) => {
                const expanded = openFaq === i;
                const panelId = `educator-faq-panel-${i}`;
                return (
                  <div
                    key={i}
                    style={{
                      background: "white",
                      border: "1px solid rgb(var(--color-border))",
                      borderRadius: "var(--radius-md)",
                      overflow: "hidden",
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(expanded ? null : i)}
                      style={{
                        width: "100%",
                        padding: "1.2rem 1.5rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        fontWeight: 600,
                        fontSize: "0.92rem",
                        textAlign: "left",
                        color: "rgb(var(--color-text))",
                      }}
                    >
                      <span>{faq.q}</span>
                      <span
                        aria-hidden="true"
                        style={{
                          fontSize: "1.2rem",
                          color: "rgb(13,110,253)",
                          transform: expanded ? "rotate(45deg)" : "none",
                          transition: "transform 0.2s",
                          flexShrink: 0,
                          marginLeft: "1rem",
                        }}
                      >
                        +
                      </span>
                    </button>
                    {expanded && (
                      <div
                        id={panelId}
                        role="region"
                        style={{
                          padding: "1rem 1.5rem 1.25rem",
                          fontSize: "0.88rem",
                          color: "rgb(var(--color-text-muted))",
                          lineHeight: 1.7,
                          borderTop: "1px solid rgb(var(--color-border))",
                        }}
                      >
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* MP-07: School & Institutional Network Participation Registration (Zero Student PII) */}
        <section
          id="join"
          className="section"
          style={{
            background: "linear-gradient(135deg, rgb(0,51,153), rgb(13,110,253))",
            color: "white",
          }}
        >
          <div className="container">
            <div className="grid-2col-responsive" style={{ alignItems: "center" }}>
              <div>
                <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }} aria-hidden="true">🏫</div>
                <span style={{ display: "inline-block", background: "rgba(255,204,0,0.2)", color: "rgb(255,204,0)", borderRadius: "999px", padding: "0.2rem 0.75rem", fontSize: "0.72rem", fontWeight: 700, marginBottom: "0.75rem" }}>
                  WP5 · SpeakUP School & Educator Network
                </span>
                <h2 style={{ color: "white", marginBottom: "0.75rem" }}>{t.educatorsPage.joinTitle}</h2>
                <p style={{ color: "rgba(255,255,255,0.88)", lineHeight: 1.7, marginBottom: "1rem" }}>
                  {t.educatorsPage.joinSub}
                </p>
                <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.75)", lineHeight: 1.6 }}>
                  🔒 <strong>Data Minimisation Notice:</strong> Register institutional educator contacts only. Never enter individual student names, class rosters, or minor personal data.
                </p>
              </div>

              <div className="card" style={{ padding: "2rem", color: "rgb(var(--color-text))" }}>
                {schoolSubStatus === "done" ? (
                  <div role="status" style={{ textAlign: "center", padding: "1.5rem 0.5rem" }}>
                    <div style={{ fontSize: "2.5rem", marginBottom: "0.65rem" }} aria-hidden="true">✅</div>
                    <h3 style={{ color: "rgb(5,150,105)", marginBottom: "0.5rem" }}>Institutional Interest Recorded</h3>
                    <p style={{ fontSize: "0.88rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.6 }}>
                      Thank you! Your institution has been queued for WP5 consortium review. Approved partner schools and youth organisations receive early access to workshop toolkits.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSchoolNetworkSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                    <h3 style={{ margin: "0 0 0.25rem", fontSize: "1.1rem" }}>Join the SpeakUP School & NGO Network</h3>
                    <div>
                      <label htmlFor="sch-name" style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.25rem" }}>
                        Institution / School / Youth NGO Name *
                      </label>
                      <input
                        id="sch-name"
                        required
                        value={instName}
                        onChange={(e) => setInstName(e.target.value)}
                        placeholder="e.g., Liceum Ogólnokształcące / Youth Centre"
                        style={{ width: "100%", padding: "0.6rem 0.85rem", borderRadius: "8px", border: "1.5px solid rgb(var(--color-border))", fontSize: "0.88rem" }}
                      />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                      <div>
                        <label htmlFor="sch-type" style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.25rem" }}>
                          Institution Type
                        </label>
                        <select
                          id="sch-type"
                          value={instType}
                          onChange={(e) => setInstType(e.target.value as typeof instType)}
                          style={{ width: "100%", padding: "0.6rem", borderRadius: "8px", border: "1.5px solid rgb(var(--color-border))", fontSize: "0.86rem", background: "white" }}
                        >
                          <option value="Secondary School">Secondary School</option>
                          <option value="University">University / Higher Ed</option>
                          <option value="Youth NGO">Youth NGO / Civil Society</option>
                          <option value="Public Body">Public / Educational Body</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="sch-country" style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.25rem" }}>
                          Country *
                        </label>
                        <select
                          id="sch-country"
                          value={instCountry}
                          onChange={(e) => setInstCountry(e.target.value)}
                          style={{ width: "100%", padding: "0.6rem", borderRadius: "8px", border: "1.5px solid rgb(var(--color-border))", fontSize: "0.86rem", background: "white" }}
                        >
                          {["Poland", "Estonia", "Czechia", "Romania", "Other EU / EEA Country"].map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                      <div>
                        <label htmlFor="sch-role" style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.25rem" }}>
                          Educator Role
                        </label>
                        <input
                          id="sch-role"
                          value={eduRole}
                          onChange={(e) => setEduRole(e.target.value)}
                          placeholder="Teacher / Youth Worker"
                          style={{ width: "100%", padding: "0.6rem 0.85rem", borderRadius: "8px", border: "1.5px solid rgb(var(--color-border))", fontSize: "0.86rem" }}
                        />
                      </div>
                      <div>
                        <label htmlFor="sch-email" style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.25rem" }}>
                          Official Institutional Email *
                        </label>
                        <input
                          id="sch-email"
                          type="email"
                          required
                          value={instEmail}
                          onChange={(e) => setInstEmail(e.target.value)}
                          placeholder="educator@school.eu"
                          style={{ width: "100%", padding: "0.6rem 0.85rem", borderRadius: "8px", border: "1.5px solid rgb(var(--color-border))", fontSize: "0.86rem" }}
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="sch-notes" style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.25rem" }}>
                        Workshop Interest (No student personal data)
                      </label>
                      <textarea
                        id="sch-notes"
                        rows={2}
                        value={instNotes}
                        onChange={(e) => setInstNotes(e.target.value)}
                        placeholder="Optional: preferred language (EN/PL/RO/CS/ET) or educator training interest"
                        style={{ width: "100%", padding: "0.6rem 0.85rem", borderRadius: "8px", border: "1.5px solid rgb(var(--color-border))", fontSize: "0.86rem" }}
                      />
                    </div>
                    {schoolSubErr && (
                      <p role="alert" style={{ color: "rgb(220,38,38)", fontSize: "0.82rem", margin: 0 }}>{schoolSubErr}</p>
                    )}
                    <button type="submit" disabled={schoolSubStatus === "submitting"} className="btn btn-primary">
                      {schoolSubStatus === "submitting" ? "Submitting..." : "Register Institutional Interest →"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
