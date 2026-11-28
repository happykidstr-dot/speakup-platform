"use client";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Breadcrumbs from "../../../components/Breadcrumbs";
import Link from "next/link";
import { useLanguage } from "../../../contexts/LanguageContext";
import { PROJECT_SETTINGS } from "../../../lib/projectSettings";

export default function GdprNoticePage() {
  const { t, ext } = useLanguage();

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: t.footer.legalLinks[1] }]} />
      <main id="main-content" tabIndex={-1}>
        <section style={{ padding: "4rem 0 3rem", background: "linear-gradient(135deg, rgb(10,15,35), rgb(0,51,153))", color: "white" }}>
          <div className="container">
            <span style={{ display: "inline-block", background: "rgba(255,204,0,0.18)", color: "rgb(255,204,0)", borderRadius: "999px", padding: "0.25rem 0.85rem", fontSize: "0.72rem", fontWeight: 700, marginBottom: "0.85rem" }}>
              🇪🇺 Regulation (EU) 2016/679 · {ext.common.statusDraftLegal}
            </span>
            <h1 style={{ color: "white", marginBottom: "0.75rem" }}>{t.footer.legalLinks[1]}</h1>
            <p style={{ color: "rgba(255,255,255,0.84)", maxWidth: "660px", lineHeight: 1.7 }}>
              Transparency notice regarding data protection principles, data-subject rights, and consortium governance under the General Data Protection Regulation (GDPR).
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container-narrow" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>1. Consortium Coordination & Scope</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75, margin: 0 }}>
                <strong>{PROJECT_SETTINGS.officialTitle}</strong> (Project {PROJECT_SETTINGS.grantAgreementNumber} · {PROJECT_SETTINGS.callIdentifier}) is implemented by five partner organisations across Poland, Estonia, Czechia, and Romania, coordinated by <strong>{PROJECT_SETTINGS.partners[0].legalName}</strong> (PIC {PROJECT_SETTINGS.partners[0].pic}). Formal joint-controller / processor schedules are undergoing consortium DPO verification prior to enabling server-side user accounts or mailing lists.
              </p>
            </div>

            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>2. Your Rights Under GDPR (Articles 15–22)</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75, marginBottom: "0.85rem" }}>
                Where personal data is processed (for example, if you correspond with the project team via email), you have the right to:
              </p>
              <ul style={{ paddingLeft: "1.25rem", color: "rgb(var(--color-text))", lineHeight: 1.8 }}>
                <li>Request access to, rectification of, or erasure of your personal data;</li>
                <li>Restrict or object to processing and withdraw consent at any time without affecting prior lawful processing;</li>
                <li>Lodge a complaint with the competent national supervisory authority in your EU Member State (such as UODO in Poland, AKI in Estonia, ÚOOÚ in Czechia, or ANSPDCP in Romania).</li>
              </ul>
            </div>

            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>3. Data Protection Contact</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75, margin: 0 }}>
                For GDPR enquiries or data-subject requests, please contact <a href={`mailto:${PROJECT_SETTINGS.contacts.generalEmail}`} style={{ fontWeight: 700 }}>{PROJECT_SETTINGS.contacts.generalEmail}</a> with the subject line <code>[GDPR Request]</code>.
              </p>
            </div>

            <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
              <Link href="/legal/privacy" className="btn btn-outline">{t.footer.legalLinks[0]}</Link>
              <Link href="/legal/safeguarding" className="btn btn-outline">{t.footer.legalLinks[3]}</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
