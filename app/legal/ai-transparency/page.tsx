"use client";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Breadcrumbs from "../../../components/Breadcrumbs";
import Link from "next/link";

export default function AiTransparencyPage() {
  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: "AI Transparency & Safety Statement" }]} />
      <main id="main-content" tabIndex={-1}>
        <section style={{ padding: "4rem 0 3rem", background: "linear-gradient(135deg, rgb(20,10,40), rgb(100,40,200))", color: "white" }}>
          <div className="container">
            <span style={{ display: "inline-block", background: "rgba(255,204,0,0.18)", color: "rgb(255,204,0)", borderRadius: "999px", padding: "0.25rem 0.85rem", fontSize: "0.72rem", fontWeight: 700, marginBottom: "0.85rem" }}>
              🤖 EU AI Act Transparency & Youth Safety Gate
            </span>
            <h1 style={{ color: "white", marginBottom: "0.75rem" }}>Responsible AI Transparency Statement</h1>
            <p style={{ color: "rgba(255,255,255,0.88)", maxWidth: "680px", lineHeight: 1.7 }}>
              How SpeakUP against Hate governs educational AI tools (WP4) to protect young learners aged 12–18, prevent harmful content generation, and uphold human oversight.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container-narrow" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>1. Default Kill-Switch & Human Governance</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75 }}>
                All six interactive educational coaches (Tools A–F on <Link href="/toolkit">/toolkit</Link>) are <strong>disabled by default</strong> behind a server-side Consortium Kill-Switch. Only an authenticated Project Coordinator or Super Admin can activate or immediately suspend individual tools in SpeakUP Admin Studio.
              </p>
            </div>

            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>2. Zero Learner Prompt Storage & PII Blocking</h2>
              <ul style={{ paddingLeft: "1.25rem", lineHeight: 1.85 }}>
                <li><strong>No prompt retention:</strong> Free-text educational scenarios submitted to <code>/api/ai/assist</code> are processed in memory only and are never saved to any database or training dataset.</li>
                <li><strong>Automatic PII & Abuse Rejection:</strong> Server-side guardrails block email addresses, phone numbers, social handles, prompt-injection commands, and requests to generate slurs or harassment.</li>
                <li><strong>Limitations:</strong> Automated educational feedback can make mistakes, cannot judge full real-world legal context, and never replaces qualified teachers, legal professionals, or safeguarding services.</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
