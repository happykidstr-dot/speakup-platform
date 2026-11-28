"use client";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Breadcrumbs from "../../../components/Breadcrumbs";
import Link from "next/link";
import { useLanguage } from "../../../contexts/LanguageContext";
import { PROJECT_SETTINGS } from "../../../lib/projectSettings";
import { LEGAL_TRANSLATIONS } from "../../../lib/legalTranslations";

export default function PrivacyPolicyPage() {
  const { locale } = useLanguage();
  const copy = LEGAL_TRANSLATIONS[locale].privacySummary;

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: copy.title }]} />
      <main id="main-content" tabIndex={-1}>
        <section style={{ padding: "4rem 0 3rem", background: "linear-gradient(135deg, rgb(10,15,35), rgb(0,51,153))", color: "white" }}>
          <div className="container">
            <span style={{ display: "inline-block", background: "rgba(255,204,0,0.18)", color: "rgb(255,204,0)", borderRadius: "999px", padding: "0.25rem 0.85rem", fontSize: "0.72rem", fontWeight: 700, marginBottom: "0.85rem" }}>
              {copy.badge}
            </span>
            <h1 style={{ color: "white", marginBottom: "0.75rem" }}>{copy.title}</h1>
            <p style={{ color: "rgba(255,255,255,0.86)", maxWidth: "680px", lineHeight: 1.7 }}>{copy.sub}</p>
          </div>
        </section>

        <section className="section">
          <div className="container-narrow" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>
                Data Controller: {PROJECT_SETTINGS.partners[0].legalName} ({PROJECT_SETTINGS.partners[0].countryName[locale]})
              </h2>
              <ul style={{ paddingLeft: "1.25rem", lineHeight: 1.85 }}>
                {copy.principles.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <div style={{ marginTop: "1.25rem", display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <a href={`mailto:${PROJECT_SETTINGS.contacts.generalEmail}`} className="btn btn-primary btn-sm">
                  ✉️ {PROJECT_SETTINGS.contacts.generalEmail}
                </a>
                <Link href="/legal/gdpr" className="btn btn-outline btn-sm">GDPR Rights Notice</Link>
                <Link href="/legal/cookies" className="btn btn-outline btn-sm">Cookie Policy</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
