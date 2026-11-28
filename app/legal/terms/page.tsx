"use client";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Breadcrumbs from "../../../components/Breadcrumbs";
import Link from "next/link";
import { PROJECT_SETTINGS } from "../../../lib/projectSettings";

export default function TermsOfUsePage() {
  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: "Terms of Educational Use" }]} />
      <main id="main-content" tabIndex={-1}>
        <section style={{ padding: "4rem 0 3rem", background: "linear-gradient(135deg, rgb(10,15,35), rgb(0,51,153))", color: "white" }}>
          <div className="container">
            <h1 style={{ color: "white", marginBottom: "0.75rem" }}>Terms of Educational Use & Disclaimer</h1>
            <p style={{ color: "rgba(255,255,255,0.86)", maxWidth: "680px", lineHeight: 1.7 }}>
              Conditions governing use of the {PROJECT_SETTINGS.officialTitle} European digital learning hub (Grant Agreement {PROJECT_SETTINGS.grantAgreementNumber}).
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container-narrow" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>1. Educational Purpose & Non-Legal-Advice Notice</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75 }}>
                All learning modules, policy summaries, EU rights explainers, and interactive scenarios on this platform are provided strictly for civic and human-rights education. Nothing on this website constitutes formal legal advice, law-enforcement reporting, or clinical crisis support.
              </p>
            </div>

            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>2. Safe & Respectful Participation Rules</h2>
              <ul style={{ paddingLeft: "1.25rem", lineHeight: 1.85 }}>
                <li>Users must not submit personal data of minors, unlawful hate speech, harassment, or malicious payloads to any form or API endpoint.</li>
                <li>Automated scraping, denial-of-service probing, or attempts to bypass rate limits and safety filters are prohibited.</li>
                <li>External institutional websites (EUR-Lex, Council of Europe, FRA, national equality bodies) operate under their own terms and privacy policies.</li>
              </ul>
            </div>

            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>3. European Union Liability Disclaimer</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75, marginBottom: "1rem" }}>
                {PROJECT_SETTINGS.euVisibility.officialDisclaimer.en}
              </p>
              <Link href="/legal/licensing" className="btn btn-outline btn-sm">Open Licensing Policy →</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
