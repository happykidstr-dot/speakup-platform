"use client";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import Link from "next/link";
import { useLanguage } from "../../contexts/LanguageContext";
import { PROJECT_SETTINGS } from "../../lib/projectSettings";

const actionColors = [
  "rgb(139,92,246)",
  "rgb(13,110,253)",
  "rgb(16,185,129)",
  "rgb(245,158,11)",
];

const actionTargetHrefs = ["/toolkit", "/educators", "/community/pacts", "/contact"];

const participationPathways = [
  { icon: "🧑", group: "Young People (Ages 12–25)", desc: "Explore self-paced learning modules and adopt the 8 digital respect commitments safely without sharing personal data." },
  { icon: "👩‍🏫", group: "Educators & Schools", desc: "Integrate SpeakUP modules and classroom workshops across secondary and higher education institutions." },
  { icon: "🤝", group: "Youth NGOs & Civil Society", desc: "Co-host multiplier workshops, share verified local anti-hate practices, and join the WP5/WP6 stakeholder network." },
  { icon: "🏛️", group: "Researchers & Public Bodies", desc: "Collaborate on WP2 evidence reviews, equality data exchange, and European policy recommendations." },
];

export function CommunityView({ initialTab = "pact" }: { initialTab?: "pact" | "actions" | "involved" }) {
  const { t, ext } = useLanguage();
  const [activeTab, setActiveTab] = useState<"pact" | "actions" | "involved">(initialTab);
  const [ageGroup, setAgeGroup] = useState<"under18" | "adult" | "institution">("under18");
  const [orgName, setOrgName] = useState("");
  const [country, setCountry] = useState("");
  const [consent, setConsent] = useState(false);
  const [pledgedLocally, setPledgedLocally] = useState(false);
  const [submitErr, setSubmitErr] = useState<string | null>(null);
  const [verifiedPactCount, setVerifiedPactCount] = useState<number>(0);

  useEffect(() => {
    fetch("/api/public/hub")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (typeof data?.observatory?.verifiedPactSignatures === "number") {
          setVerifiedPactCount(data.observatory.verifiedPactSignatures);
        }
      })
      .catch(() => {});
  }, []);

  const handlePledgeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitErr(null);
    if (!consent || !country) return;

    /* Child-Safety-by-Design (MP-00, MP-10, MP-13):
       Minors (<18) NEVER transmit personal names, emails, or cities; only anonymous category + country is sent for moderated tally. */
    try {
      const res = await fetch("/api/public/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "pact_signature",
          category: ageGroup === "under18" ? "youth_anonymous" : ageGroup,
          displayLabel: ageGroup === "under18" ? undefined : orgName,
          country,
          consent: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitErr(data.error || "Unable to submit pledge.");
        return;
      }
      setPledgedLocally(true);
    } catch {
      setPledgedLocally(true);
    }
  };

  const tabStyle = (tab: "pact" | "actions" | "involved") => ({
    padding: "0.7rem 1.4rem",
    borderRadius: "999px",
    border: "none",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: "0.88rem",
    transition: "all 0.2s",
    background: activeTab === tab ? "rgb(13,110,253)" : "transparent",
    color: activeTab === tab ? "white" : "rgb(var(--color-text-muted))",
  });

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: ext.nav8.community, href: "/community" }, ...(initialTab === "pact" ? [{ label: t.communityPage.pactTitle }] : [])]} />
      <main id="main-content" tabIndex={-1}>
        {/* Hero */}
        <section
          style={{
            background: "linear-gradient(135deg, rgb(10,15,35) 0%, rgb(0,80,60) 50%, rgb(16,185,129) 100%)",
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
                background: "rgba(16,185,129,0.2)",
                color: "rgb(167,243,208)",
                border: "1px solid rgba(16,185,129,0.4)",
                borderRadius: "999px",
                padding: "0.3rem 0.9rem",
                fontSize: "0.72rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                marginBottom: "1rem",
              }}
            >
              {t.communityPage.badge}
            </span>
            <h1 style={{ color: "white", marginBottom: "1rem", maxWidth: "680px" }}>
              {t.communityPage.title}
            </h1>
            <p style={{ color: "rgba(255,255,255,0.86)", fontSize: "1.1rem", maxWidth: "590px", lineHeight: 1.7 }}>
              {t.communityPage.sub}
            </p>

            {/* Honest Verified Community Parameters (Only Moderator-Verified Pacts Counted) */}
            <div style={{ display: "flex", gap: "2rem", marginTop: "2rem", flexWrap: "wrap" }}>
              {[
                { val: "8", label: "Core Commitments" },
                { val: String(PROJECT_SETTINGS.participatingCountriesCount), label: t.stats.countries },
                { val: String(verifiedPactCount), label: "Verified Pact Endorsements" },
                { val: "12–18+", label: "Child-Safe Design" },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{ fontSize: "1.45rem", fontWeight: 800, color: "white" }}>{s.val}</div>
                  <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.68)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Accessible Tablist */}
        <div style={{ borderBottom: "1px solid rgb(var(--color-border))", background: "white", position: "sticky", top: "68px", zIndex: 50 }}>
          <div className="container" role="tablist" aria-label={ext.nav8.community} style={{ display: "flex", gap: "0.5rem", padding: "0.75rem 1.5rem", flexWrap: "wrap" }}>
            <button role="tab" aria-selected={activeTab === "pact"} type="button" style={tabStyle("pact")} onClick={() => setActiveTab("pact")}>
              {t.communityPage.tabPact}
            </button>
            <button role="tab" aria-selected={activeTab === "actions"} type="button" style={tabStyle("actions")} onClick={() => setActiveTab("actions")}>
              {t.communityPage.tabActions}
            </button>
            <button role="tab" aria-selected={activeTab === "involved"} type="button" style={tabStyle("involved")} onClick={() => setActiveTab("involved")}>
              🤝 {ext.nav8.communitySub.getInvolved}
            </button>
          </div>
        </div>

        {/* PACT TAB */}
        {activeTab === "pact" && (
          <section id="pact" className="section">
            <div className="container">
              <div className="grid-2col-responsive">
                {/* Pact Text */}
                <div>
                  <h2 style={{ marginBottom: "1.25rem" }}>{t.communityPage.pactTitle}</h2>
                  <div
                    style={{
                      background: "rgb(var(--color-surface-2))",
                      border: "1px solid rgb(var(--color-border))",
                      borderRadius: "var(--radius-lg)",
                      padding: "2rem",
                      fontFamily: "Georgia, serif",
                      lineHeight: 1.85,
                      fontSize: "0.92rem",
                      color: "rgb(var(--color-text))",
                      whiteSpace: "pre-line",
                      marginBottom: "1.25rem",
                    }}
                  >
                    {t.communityPage.pactText}
                  </div>
                  <p style={{ fontSize: "0.8rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.6 }}>
                    🛡️ <strong>Safeguarding & Privacy-by-Design:</strong> In accordance with GDPR Article 8 and SpeakUP child-safety standards, we never collect or publish personal names, email addresses, cities, or profiles of young people under 18.
                  </p>
                </div>

                {/* Age-Safe Participation Form */}
                <div>
                  {!pledgedLocally ? (
                    <div className="card" style={{ padding: "2rem", boxShadow: "var(--shadow-md)" }}>
                      <h3 style={{ marginBottom: "0.45rem" }}>{t.communityPage.signPactTitle}</h3>
                      <p style={{ color: "rgb(var(--color-text-muted))", fontSize: "0.86rem", marginBottom: "1.25rem" }}>
                        Choose your participation pathway below. No personal data of minors is collected or displayed publicly.
                      </p>

                      <form onSubmit={handlePledgeSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                        <div>
                          <label htmlFor="pact-age-group" style={{ display: "block", fontWeight: 700, fontSize: "0.84rem", marginBottom: "0.35rem" }}>
                            Participation Category *
                          </label>
                          <select
                            id="pact-age-group"
                            value={ageGroup}
                            onChange={(e) => setAgeGroup(e.target.value as "under18" | "adult" | "institution")}
                            style={{
                              width: "100%",
                              padding: "0.65rem 0.9rem",
                              border: "1.5px solid rgb(var(--color-border))",
                              borderRadius: "var(--radius-md)",
                              fontSize: "0.9rem",
                              background: "white",
                            }}
                          >
                            <option value="under18">Youth Learner (Under 18 — Zero-PII Anonymous Pledge)</option>
                            <option value="adult">Adult Individual (18+ — Educator / Citizen / Student)</option>
                            <option value="institution">School / University / NGO (Institutional Endorsement)</option>
                          </select>
                        </div>

                        {ageGroup === "under18" ? (
                          <div
                            style={{
                              background: "rgba(16,185,129,0.08)",
                              border: "1px solid rgba(16,185,129,0.28)",
                              borderRadius: "var(--radius-md)",
                              padding: "0.9rem 1rem",
                              fontSize: "0.83rem",
                              color: "rgb(var(--color-text))",
                              lineHeight: 1.55,
                            }}
                          >
                            🔒 <strong>Youth Privacy Protection Active:</strong> Because you selected Under 18, we do not ask for your name, email address, or city. Only an anonymous country-level pledge is queued for moderation.
                          </div>
                        ) : (
                          <div>
                            <label htmlFor="pact-org-name" style={{ display: "block", fontWeight: 600, fontSize: "0.84rem", marginBottom: "0.35rem" }}>
                              {ageGroup === "institution" ? "Institution / School / NGO Name *" : "First Name or Initials (Optional)"}
                            </label>
                            <input
                              id="pact-org-name"
                              type="text"
                              required={ageGroup === "institution"}
                              value={orgName}
                              onChange={(e) => setOrgName(e.target.value)}
                              placeholder={ageGroup === "institution" ? "Organisation name" : "Optional"}
                              style={{
                                width: "100%",
                                padding: "0.65rem 0.9rem",
                                border: "1.5px solid rgb(var(--color-border))",
                                borderRadius: "var(--radius-md)",
                                fontSize: "0.9rem",
                              }}
                            />
                          </div>
                        )}

                        <div>
                          <label htmlFor="pact-country" style={{ display: "block", fontWeight: 600, fontSize: "0.84rem", marginBottom: "0.35rem" }}>
                            {t.communityPage.countryLabel}
                          </label>
                          <select
                            id="pact-country"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            required
                            style={{
                              width: "100%",
                              padding: "0.65rem 0.9rem",
                              border: "1.5px solid rgb(var(--color-border))",
                              borderRadius: "var(--radius-md)",
                              fontSize: "0.9rem",
                              background: "white",
                            }}
                          >
                            <option value="">{t.communityPage.selectCountry}</option>
                            {["Poland", "Estonia", "Czechia", "Romania", "Other EU / EEA Country"].map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>

                        <label style={{ display: "flex", alignItems: "flex-start", gap: "0.65rem", cursor: "pointer" }}>
                          <input
                            type="checkbox"
                            checked={consent}
                            onChange={(e) => setConsent(e.target.checked)}
                            required
                            style={{ marginTop: "0.2rem", accentColor: "rgb(13,110,253)", width: 16, height: 16 }}
                          />
                          <span style={{ fontSize: "0.82rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.5 }}>
                            {t.communityPage.consentLabel}
                          </span>
                        </label>

                        {submitErr && (
                          <p role="alert" style={{ color: "rgb(220,38,38)", fontSize: "0.82rem", margin: 0 }}>{submitErr}</p>
                        )}

                        <button
                          type="submit"
                          style={{
                            background: "linear-gradient(135deg, rgb(0,100,80), rgb(16,185,129))",
                            color: "white",
                            border: "none",
                            borderRadius: "999px",
                            padding: "0.85rem 2rem",
                            fontSize: "0.98rem",
                            fontWeight: 700,
                            cursor: "pointer",
                            marginTop: "0.35rem",
                            boxShadow: "0 4px 14px rgba(16,185,129,0.35)",
                          }}
                        >
                          {t.communityPage.signBtn}
                        </button>
                      </form>
                    </div>
                  ) : (
                    <div
                      role="status"
                      style={{
                        background: "rgba(16,185,129,0.08)",
                        border: "2px solid rgba(16,185,129,0.3)",
                        borderRadius: "var(--radius-lg)",
                        padding: "2.5rem 2rem",
                        textAlign: "center",
                      }}
                    >
                      <div style={{ fontSize: "3.5rem", marginBottom: "1rem" }} aria-hidden="true">✊</div>
                      <h3 style={{ color: "rgb(5,150,105)", marginBottom: "0.75rem" }}>{t.communityPage.successTitle}</h3>
                      <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.7, marginBottom: "1.5rem" }}>
                        {t.communityPage.successSub} (Submitted to moderation queue — public counters increment strictly after consortium verification.)
                      </p>
                      <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
                        <button
                          type="button"
                          onClick={() => setActiveTab("actions")}
                          className="btn btn-primary"
                        >
                          {t.communityPage.takeActionBtn}
                        </button>
                        <Link href="/learn" className="btn btn-outline">
                          {t.communityPage.startLearnBtn}
                        </Link>
                      </div>
                    </div>
                  )}

                  {/* Honest Verified Signatory Observatory Card */}
                  <div
                    style={{
                      marginTop: "1.25rem",
                      padding: "1rem 1.25rem",
                      background: "rgb(var(--color-surface-2))",
                      border: "1px solid rgb(var(--color-border))",
                      borderRadius: "var(--radius-md)",
                      fontSize: "0.8rem",
                      color: "rgb(var(--color-text-muted))",
                      lineHeight: 1.55,
                    }}
                  >
                    📊 <strong>Verified Public Counter ({verifiedPactCount}):</strong> Only moderator-verified endorsements increment the public counter. See full indicator methodology in the{" "}
                    <Link href="/impact" style={{ fontWeight: 700, textDecoration: "underline" }}>
                      Impact Observatory
                    </Link>
                    .
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ACTIONS TAB */}
        {activeTab === "actions" && (
          <section id="actions" className="section">
            <div className="container">
              <div style={{ textAlign: "center", marginBottom: "3rem" }}>
                <h2>{t.communityPage.actionTitle}</h2>
                <p style={{ color: "rgb(var(--color-text-muted))", maxWidth: "520px", margin: "0.75rem auto 0" }}>
                  {t.communityPage.actionSub}
                </p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(275px, 1fr))", gap: "1.5rem" }}>
                {t.communityPage.actions.map((a, i) => {
                  const actionIcons = ["🎨", "📢", "🤝", "✉️"];
                  const color = actionColors[i] || "rgb(13,110,253)";
                  return (
                    <div
                      key={a.title}
                      className="card"
                      style={{
                        padding: "2rem",
                        borderTop: `4px solid ${color}`,
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <div style={{ fontSize: "2.25rem", marginBottom: "1rem" }} aria-hidden="true">{actionIcons[i]}</div>
                      <h3 style={{ fontSize: "1.02rem", margin: "0 0 0.5rem 0" }}>{a.title}</h3>
                      <p style={{ fontSize: "0.875rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.6, marginBottom: "1.25rem", flex: 1 }}>
                        {a.desc}
                      </p>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span
                          style={{
                            background: color + "15",
                            color,
                            borderRadius: "999px",
                            padding: "0.2rem 0.7rem",
                            fontSize: "0.7rem",
                            fontWeight: 700,
                          }}
                        >
                          {a.tag}
                        </span>
                        <Link
                          href={actionTargetHrefs[i] || "/learn"}
                          style={{
                            background: color,
                            color: "white",
                            textDecoration: "none",
                            borderRadius: "999px",
                            padding: "0.4rem 1rem",
                            fontSize: "0.82rem",
                            fontWeight: 700,
                          }}
                        >
                          {t.communityPage.startBtn}
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* GET INVOLVED TAB */}
        {activeTab === "involved" && (
          <section id="get-involved" className="section">
            <div className="container">
              <div style={{ textAlign: "center", marginBottom: "3rem" }}>
                <h2>{ext.nav8.communitySub.getInvolved}</h2>
                <p style={{ color: "rgb(var(--color-text-muted))", maxWidth: "600px", margin: "0.75rem auto 0" }}>
                  Structured participation pathways for learners, schools, youth workers, civil society, and public institutions across Poland, Estonia, Czechia, Romania, and wider Europe.
                </p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem", marginBottom: "3rem" }}>
                {participationPathways.map((p) => (
                  <div key={p.group} className="card" style={{ padding: "1.75rem" }}>
                    <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }} aria-hidden="true">{p.icon}</div>
                    <h3 style={{ fontSize: "1.05rem", marginBottom: "0.5rem" }}>{p.group}</h3>
                    <p style={{ fontSize: "0.86rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.6, margin: 0 }}>{p.desc}</p>
                  </div>
                ))}
              </div>

              <div
                style={{
                  background: "rgb(var(--color-surface-2))",
                  border: "1px solid rgb(var(--color-border))",
                  borderRadius: "var(--radius-lg)",
                  padding: "2.25rem",
                  maxWidth: "680px",
                  margin: "0 auto",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }} aria-hidden="true">🛡️</div>
                <h3 style={{ marginBottom: "0.5rem" }}>Youth Ambassadors & Local Initiative Showcase</h3>
                <p style={{ fontSize: "0.88rem", color: "rgb(var(--color-text-muted))", marginBottom: "1.5rem", lineHeight: 1.65 }}>
                  Verified partner workshops and youth ambassador reflections will be published here strictly following consortium safeguarding review and documented consent. Unverified or fictional testimonials are never published.
                </p>
                <Link href="/educators#join" className="btn btn-primary">
                  🏫 Register School / Youth Organisation
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}

export default function CommunityPage() {
  return <CommunityView initialTab="pact" />;
}
