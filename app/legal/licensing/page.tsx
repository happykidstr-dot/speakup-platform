"use client";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Breadcrumbs from "../../../components/Breadcrumbs";
import { useLanguage } from "../../../contexts/LanguageContext";
import { PROJECT_SETTINGS } from "../../../lib/projectSettings";
import { LEGAL_TRANSLATIONS } from "../../../lib/legalTranslations";

export default function OpenLicensingPage() {
  const { locale } = useLanguage();
  const copy = LEGAL_TRANSLATIONS[locale].licensing;

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: copy.title }]} />
      <main id="main-content" tabIndex={-1}>
        <section style={{ padding: "4rem 0 3rem", background: "linear-gradient(135deg, rgb(0,51,153), rgb(13,110,253))", color: "white" }}>
          <div className="container">
            <h1 style={{ color: "white", marginBottom: "0.75rem" }}>{copy.title}</h1>
            <p style={{ color: "rgba(255,255,255,0.88)", maxWidth: "680px", lineHeight: 1.7 }}>{copy.sub}</p>
          </div>
        </section>

        <section className="section">
          <div className="container-narrow" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>{copy.s1Title}</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75, marginBottom: "0.85rem" }}>{copy.s1Body}</p>
              <a href={PROJECT_SETTINGS.licensing.educationalOutputsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                CC BY-NC-SA 4.0 ↗
              </a>
            </div>

            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>{copy.s2Title}</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75 }}>{copy.s2Body}</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
