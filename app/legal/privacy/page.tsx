"use client";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Breadcrumbs from "../../../components/Breadcrumbs";
import Link from "next/link";
import { useLanguage } from "../../../contexts/LanguageContext";
import { PROJECT_SETTINGS } from "../../../lib/projectSettings";

export default function PrivacyPolicyPage() {
  const { t, ext } = useLanguage();

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: t.footer.legalLinks[0] }]} />
      <main id="main-content" tabIndex={-1}>
        <section style={{ padding: "4rem 0 3rem", background: "linear-gradient(135deg, rgb(10,15,35), rgb(0,51,153))", color: "white" }}>
          <div className="container">
            <span style={{ display: "inline-block", background: "rgba(255,204,0,0.18)", color: "rgb(255,204,0)", borderRadius: "999px", padding: "0.25rem 0.85rem", fontSize: "0.72rem", fontWeight: 700, marginBottom: "0.85rem" }}>
              🔒 {ext.common.statusDraftLegal}
            </span>
            <h1 style={{ color: "white", marginBottom: "0.75rem" }}>{t.footer.legalLinks[0]}</h1>
            <p style={{ color: "rgba(255,255,255,0.84)", maxWidth: "660px", lineHeight: 1.7 }}>
              Privacy-by-design and data-minimisation framework for the {PROJECT_SETTINGS.officialTitle} platform ({PROJECT_SETTINGS.callIdentifier} · Project {PROJECT_SETTINGS.grantAgreementNumber}).
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container-narrow" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "1.75rem", borderLeft: "4px solid rgb(245,158,11)" }}>
              <h2 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>Governance & Legal Verification Status</h2>
              <p style={{ fontSize: "0.9rem", color: "rgb(var(--color-text-muted))", margin: 0, lineHeight: 1.7 }}>
                This document reflects the actual technical data-handling behaviour of the SpeakUP platform today and serves as the structured privacy framework awaiting formal Data Protection Officer (DPO) sign-off by project coordinator <strong>{PROJECT_SETTINGS.partners[0].legalName}</strong> ({PROJECT_SETTINGS.partners[0].countryName.en}) and consortium partners.
              </p>
            </div>

            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.25rem", marginBottom: "0.75rem" }}>1. Privacy-by-Design & Zero Tracking of Minors</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75, marginBottom: "1rem" }}>
                SpeakUP against Hate is designed for young people (including learners aged 12–18), educators, and civil society. In its current release:
              </p>
              <ul style={{ paddingLeft: "1.25rem", color: "rgb(var(--color-text))", lineHeight: 1.8 }}>
                <li><strong>No advertising or behavioural cookies</strong> are set on your browser.</li>
                <li><strong>No registration account is required</strong> to read learning modules, explore the offline AI awareness demo, or browse resources.</li>
                <li><strong>Local-device preferences only:</strong> Language selection (<code>speakup-locale</code>) and Accessibility Toolkit settings (<code>wk_a11y_*</code>) are saved solely inside your own browser&apos;s <code>localStorage</code> and are never transmitted to a remote server.</li>
                <li><strong>Youth Anti-Hate Pact protection:</strong> Learners selecting <em>Under 18</em> are never asked for their name, email address, or city, and minor names are never published publicly.</li>
              </ul>
            </div>

            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.25rem", marginBottom: "0.75rem" }}>2. Voluntary Email Enquiries</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75, margin: 0 }}>
                When you choose to contact the consortium via email (<code>{PROJECT_SETTINGS.contacts.generalEmail}</code>, <code>{PROJECT_SETTINGS.contacts.mediaEmail}</code>, or <code>{PROJECT_SETTINGS.contacts.safeguardingEmail}</code>), your message is opened directly in your own email client so you remain in full control of what is sent. Information provided is processed solely to respond to your enquiry under GDPR Article 6(1)(a) / 6(1)(f).
              </p>
            </div>

            <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
              <Link href="/legal/gdpr" className="btn btn-primary">{t.footer.legalLinks[1]} →</Link>
              <Link href="/legal/safeguarding" className="btn btn-outline">{t.footer.legalLinks[3]} →</Link>
              <Link href="/contact" className="btn btn-ghost">{t.contactPage.title}</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
