"use client";
import { useState } from "react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Breadcrumbs from "../../../components/Breadcrumbs";
import Link from "next/link";
import { useLanguage } from "../../../contexts/LanguageContext";
import { PROJECT_SETTINGS } from "../../../lib/projectSettings";

export default function SafeguardingPolicyPage() {
  const { t, ext } = useLanguage();
  const [category, setCategory] = useState<"platform_content" | "workshop_safety" | "accessibility_barrier" | "general_safeguarding">("platform_content");
  const [country, setCountry] = useState("Poland");
  const [summary, setSummary] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    try {
      const res = await fetch("/api/public/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "safeguarding_concern",
          category,
          country,
          summary,
          contactEmailOptional: contactEmail || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErr(data.error || "Unable to submit concern.");
        return;
      }
      setSent(true);
      setSummary("");
      setContactEmail("");
    } catch {
      setErr("Network error — please use the direct safeguarding email link below.");
    }
  };

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: t.footer.legalLinks[3] }]} />
      <main id="main-content" tabIndex={-1}>
        <section style={{ padding: "4rem 0 3rem", background: "linear-gradient(135deg, rgb(10,15,35), rgb(0,80,60))", color: "white" }}>
          <div className="container">
            <span style={{ display: "inline-block", background: "rgba(255,204,0,0.18)", color: "rgb(255,204,0)", borderRadius: "999px", padding: "0.25rem 0.85rem", fontSize: "0.72rem", fontWeight: 700, marginBottom: "0.85rem" }}>
              🛡️ Child & Youth Safety-by-Design (Ages 12–18+)
            </span>
            <h1 style={{ color: "white", marginBottom: "0.75rem" }}>{t.footer.legalLinks[3]}</h1>
            <p style={{ color: "rgba(255,255,255,0.86)", maxWidth: "660px", lineHeight: 1.7 }}>
              Safeguarding principles, immediate EU-harmonised emergency numbers, and safe online participation rules for young learners and educators.
            </p>
          </div>
        </section>

        {/* Critical Non-Emergency Clarification */}
        <div style={{ background: "rgba(239,68,68,0.1)", borderBottom: "2px solid rgba(239,68,68,0.3)", padding: "1.1rem 0" }}>
          <div className="container" style={{ fontSize: "0.9rem", color: "rgb(var(--color-text))", lineHeight: 1.6 }}>
            🚨 <strong>Immediate Safety Notice:</strong> SpeakUP against Hate is an educational platform and is <strong>not</strong> a 24/7 monitored emergency or crisis intervention service. If you or someone you know is in immediate danger:
            <div style={{ marginTop: "0.5rem", display: "flex", gap: "1rem", flexWrap: "wrap", fontWeight: 800 }}>
              <span>📞 Call <strong>112</strong> (Free Pan-European Emergency Number)</span>
              <span>📞 Call <strong>116 111</strong> (Free Harmonised European Child Helpline)</span>
              <Link href="/help-centre" style={{ color: "rgb(0,51,153)", textDecoration: "underline" }}>
                Open 4-Country Help Directory →
              </Link>
            </div>
          </div>
        </div>

        <section className="section">
          <div className="container-narrow" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.22rem", marginBottom: "0.75rem" }}>1. Core Youth Safeguarding Principles</h2>
              <ul style={{ paddingLeft: "1.25rem", color: "rgb(var(--color-text))", lineHeight: 1.85 }}>
                <li><strong>No public minor profiles:</strong> SpeakUP never publishes personal names, home/school addresses, or unconsented photographs of minors.</li>
                <li><strong>No unmoderated chat or stranger messaging:</strong> To prevent cyberbullying or grooming risks, the platform provides structured, moderated learning tools rather than open public forums or peer-to-peer DMs.</li>
                <li><strong>No competitive shaming:</strong> Learning checks are private to your device with zero public leaderboards.</li>
                <li><strong>AI & Form Safety:</strong> Do not enter real names of minors, confidential incident details, or personal contact data into educational tools.</li>
              </ul>
            </div>

            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.22rem", marginBottom: "0.65rem" }}>2. Non-Emergency Platform or Workshop Concern Form</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", fontSize: "0.88rem", lineHeight: 1.7, marginBottom: "1.25rem" }}>
                Submissions are restricted strictly to the Consortium Project Coordinator and Safeguarding Officer ({ext.common.statusDraftLegal}). Do not include names of minors or emergency reports.
              </p>

              {sent ? (
                <div role="status" style={{ padding: "1.25rem", borderRadius: "10px", background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", fontSize: "0.9rem" }}>
                  ✅ <strong>Concern Logged in Restricted Safeguarding Queue:</strong> Thank you. An authorised Safeguarding Officer / Project Coordinator will review your report. For urgent danger, always call <strong>112</strong> or <strong>116 111</strong>.
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                    <div>
                      <label htmlFor="sfg-cat" style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, marginBottom: "0.3rem" }}>Concern Category</label>
                      <select id="sfg-cat" value={category} onChange={(e) => setCategory(e.target.value as typeof category)} style={{ width: "100%", padding: "0.6rem", borderRadius: "8px", border: "1.5px solid rgb(var(--color-border))", background: "white" }}>
                        <option value="platform_content">Platform Content / Translation Issue</option>
                        <option value="workshop_safety">Partner Workshop Safeguarding Feedback</option>
                        <option value="accessibility_barrier">Accessibility Barrier</option>
                        <option value="general_safeguarding">General Safeguarding Question</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="sfg-country" style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, marginBottom: "0.3rem" }}>Country</label>
                      <select id="sfg-country" value={country} onChange={(e) => setCountry(e.target.value)} style={{ width: "100%", padding: "0.6rem", borderRadius: "8px", border: "1.5px solid rgb(var(--color-border))", background: "white" }}>
                        {["Poland", "Estonia", "Czechia", "Romania", "Other EU / EEA"].map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="sfg-summary" style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, marginBottom: "0.3rem" }}>Description of Concern * (Do not include minor names)</label>
                    <textarea id="sfg-summary" rows={3} required value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="Describe the page URL, resource, or workshop concern..." style={{ width: "100%", padding: "0.65rem", borderRadius: "8px", border: "1.5px solid rgb(var(--color-border))" }} />
                  </div>
                  <div>
                    <label htmlFor="sfg-email" style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, marginBottom: "0.3rem" }}>Adult Contact Email (Optional — leave blank if under 18)</label>
                    <input id="sfg-email" type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} placeholder="Optional adult educator/parent contact" style={{ width: "100%", padding: "0.65rem", borderRadius: "8px", border: "1.5px solid rgb(var(--color-border))" }} />
                  </div>
                  {err && <p role="alert" style={{ color: "rgb(220,38,38)", fontSize: "0.84rem", margin: 0 }}>{err}</p>}
                  <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", alignItems: "center" }}>
                    <button type="submit" className="btn btn-primary">Submit Restricted Safeguarding Notice</button>
                    <a href={`mailto:${PROJECT_SETTINGS.contacts.safeguardingEmail}`} className="btn btn-outline">
                      ✉️ {PROJECT_SETTINGS.contacts.safeguardingEmail}
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
