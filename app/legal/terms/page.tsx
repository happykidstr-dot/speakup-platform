"use client";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Breadcrumbs from "../../../components/Breadcrumbs";
import Link from "next/link";
import { useLanguage } from "../../../contexts/LanguageContext";
import { PROJECT_SETTINGS } from "../../../lib/projectSettings";
import { LEGAL_TRANSLATIONS } from "../../../lib/legalTranslations";

export default function TermsOfUsePage() {
  const { locale } = useLanguage();
  const copy = LEGAL_TRANSLATIONS[locale].terms;

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: copy.title }]} />
      <main id="main-content" tabIndex={-1}>
        <section style={{ padding: "4rem 0 3rem", background: "linear-gradient(135deg, rgb(10,15,35), rgb(0,51,153))", color: "white" }}>
          <div className="container">
            <h1 style={{ color: "white", marginBottom: "0.75rem" }}>{copy.title}</h1>
            <p style={{ color: "rgba(255,255,255,0.86)", maxWidth: "680px", lineHeight: 1.7 }}>{copy.sub}</p>
          </div>
        </section>

        <section className="section">
          <div className="container-narrow" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>{copy.s1Title}</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75 }}>{copy.s1Body}</p>
            </div>

            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>{copy.s2Title}</h2>
              <ul style={{ paddingLeft: "1.25rem", lineHeight: 1.85 }}>
                {copy.s2Bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>

            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>{copy.s3Title}</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75, marginBottom: "1rem" }}>
                {PROJECT_SETTINGS.euVisibility.officialDisclaimer[locale]}
              </p>
              <Link href="/legal/licensing" className="btn btn-outline btn-sm">Open Licensing →</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
