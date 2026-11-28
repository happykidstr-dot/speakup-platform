"use client";
import { useEffect, useState } from "react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Breadcrumbs from "../../../components/Breadcrumbs";
import Link from "next/link";
import { useLanguage } from "../../../contexts/LanguageContext";
import { PROJECT_SETTINGS } from "../../../lib/projectSettings";

interface LocalProgressState {
  completedModules: string[];
  quizScores: Record<string, { score: number; total: number }>;
  lastVisitedModule?: string;
}

export default function MyLearningPage() {
  const { t, ext, locale } = useLanguage();
  const [progress, setProgress] = useState<LocalProgressState>({ completedModules: [], quizScores: {} });
  const [learnerNameForCert, setLearnerNameForCert] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("speakup_academy_progress");
      if (raw) setProgress(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  // MP-06 Section 5 & 6: Certificate strictly requires all 6 modules published AND completed!
  const allSixCompleted = ["01", "02", "03", "04", "05", "06"].every((m) => progress.completedModules.includes(m));

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: ext.nav8.academy, href: "/learn" }, { label: "My Learning & Certificates" }]} />
      <main id="main-content" tabIndex={-1}>
        <section style={{ padding: "4rem 0 3rem", background: "linear-gradient(135deg, rgb(0,51,153), rgb(13,110,253))", color: "white" }}>
          <div className="container">
            <span style={{ display: "inline-block", background: "rgba(255,204,0,0.18)", color: "rgb(255,204,0)", borderRadius: "999px", padding: "0.25rem 0.85rem", fontSize: "0.72rem", fontWeight: 700, marginBottom: "0.85rem" }}>
              🎓 Anonymous Local-Device Learning Tracker (Zero Account Required)
            </span>
            <h1 style={{ color: "white", marginBottom: "0.65rem" }}>My Learning Progress & Certificate</h1>
            <p style={{ color: "rgba(255,255,255,0.86)", maxWidth: "640px", lineHeight: 1.7 }}>
              Your learning progress is saved privately on your own browser with zero personal profiling or public leaderboards.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="grid-2col-responsive">
              {/* Module Completion Checklist */}
              <div className="card" style={{ padding: "2rem" }}>
                <h2 style={{ fontSize: "1.25rem", marginBottom: "1rem" }}>Module Progress ({progress.completedModules.length} / 6 Completed)</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {t.learnPage.moduleTitles.map((title, idx) => {
                    const num = String(idx + 1).padStart(2, "0");
                    const isReleased = true;
                    const done = progress.completedModules.includes(num);
                    const scoreObj = progress.quizScores[num];
                    return (
                      <div key={num} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.85rem 1rem", background: "rgb(var(--color-surface-2))", borderRadius: "10px", gap: "0.75rem", flexWrap: "wrap" }}>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{num} · {title}</div>
                          <div style={{ fontSize: "0.76rem", color: "rgb(var(--color-text-muted))" }}>
                            {!isReleased ? "0% — In WP3 Consortium Preparation" : done ? `✓ Completed (${scoreObj ? `${scoreObj.score}/${scoreObj.total}` : "Passed"})` : "Available — Not yet completed"}
                          </div>
                        </div>
                        <Link href={`/learn/modules/${num}`} className="btn btn-outline btn-sm">
                          {isReleased ? (done ? "Review" : "Start →") : "Status"}
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Multilingual Certificate Gate (MP-06 Section 6) */}
              <div className="card" style={{ padding: "2rem" }}>
                <div style={{ fontSize: "2.4rem", marginBottom: "0.75rem" }} aria-hidden="true">🏆</div>
                <h2 style={{ fontSize: "1.25rem", marginBottom: "0.65rem" }}>SpeakUP Digital Certificate of Participation</h2>
                <p style={{ fontSize: "0.88rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.7, marginBottom: "1.25rem" }}>
                  Certificates are generated strictly when all 6 official SpeakUP modules and their post-assessments have been published and passed. Note: This certificate recognises non-formal civic learning participation and is not a formally accredited qualification.
                </p>

                {!allSixCompleted ? (
                  <div style={{ padding: "1.25rem", background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: "10px", fontSize: "0.84rem" }}>
                    🔒 <strong>Certificate Locked ({progress.completedModules.length}/6 Modules Completed):</strong> Complete the post-assessment in all 6 published Academy modules (01–06) to unlock your printable multilingual Certificate of Participation!
                  </div>
                ) : (
                  <div>
                    <label htmlFor="cert-name" style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, marginBottom: "0.35rem" }}>
                      Optional Name for Printable Certificate (Stays on your device only)
                    </label>
                    <input
                      id="cert-name"
                      value={learnerNameForCert}
                      onChange={(e) => setLearnerNameForCert(e.target.value)}
                      placeholder="Your name"
                      style={{ width: "100%", padding: "0.6rem", border: "1px solid rgb(var(--color-border))", borderRadius: "8px", marginBottom: "1rem" }}
                    />
                    <div style={{ padding: "1.5rem", border: "3px double rgb(0,51,153)", borderRadius: "12px", textAlign: "center", marginBottom: "1rem" }}>
                      <div style={{ fontSize: "0.72rem", fontWeight: 800, color: "rgb(0,51,153)", textTransform: "uppercase" }}>
                        {PROJECT_SETTINGS.officialTitle} · {locale.toUpperCase()} Edition
                      </div>
                      <h3 style={{ margin: "0.5rem 0" }}>Certificate of Non-Formal Learning Participation</h3>
                      <p style={{ fontSize: "0.9rem" }}>Awarded to <strong>{learnerNameForCert || "SpeakUP Digital Citizen"}</strong> for completing all 6 modules.</p>
                    </div>
                    <button type="button" onClick={() => window.print()} className="btn btn-primary">
                      🖨️ Print / Save PDF Certificate
                    </button>
                  </div>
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
