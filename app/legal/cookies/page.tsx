"use client";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Breadcrumbs from "../../../components/Breadcrumbs";
import Link from "next/link";
import { useLanguage } from "../../../contexts/LanguageContext";
import { LEGAL_TRANSLATIONS } from "../../../lib/legalTranslations";

export default function CookiePolicyPage() {
  const { locale } = useLanguage();
  const copy = LEGAL_TRANSLATIONS[locale].cookies;

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: copy.title }]} />
      <main id="main-content" tabIndex={-1}>
        <section style={{ padding: "4rem 0 3rem", background: "linear-gradient(135deg, rgb(10,15,35), rgb(0,51,153))", color: "white" }}>
          <div className="container">
            <span style={{ display: "inline-block", background: "rgba(16,185,129,0.2)", color: "rgb(167,243,208)", borderRadius: "999px", padding: "0.25rem 0.85rem", fontSize: "0.72rem", fontWeight: 700, marginBottom: "0.85rem" }}>
              {copy.badge}
            </span>
            <h1 style={{ color: "white", marginBottom: "0.75rem" }}>{copy.title}</h1>
            <p style={{ color: "rgba(255,255,255,0.86)", maxWidth: "680px", lineHeight: 1.7 }}>{copy.sub}</p>
          </div>
        </section>

        <section className="section">
          <div className="container-narrow" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>{copy.s1Title}</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75 }}>{copy.s1Body}</p>
              <ul style={{ paddingLeft: "1.25rem", lineHeight: 1.85, color: "rgb(var(--color-text))" }}>
                <li><code>speakup_locale</code> (LocalStorage): <code>en</code>, <code>pl</code>, <code>ro</code>, <code>cs</code>, <code>et</code></li>
                <li><code>wk_a11y_v2</code> (LocalStorage): WCAG 2.2 AA</li>
                <li><code>speakup_academy_progress</code> (LocalStorage): 01–06</li>
                <li><code>speakup_studio_session</code> (HttpOnly Cookie — <code>/admin</code>)</li>
              </ul>
            </div>

            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>{copy.s2Title}</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75, marginBottom: "1rem" }}>{copy.s2Body}</p>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <Link href="/legal/privacy" className="btn btn-primary btn-sm">Privacy Policy</Link>
                <Link href="/legal/gdpr" className="btn btn-outline btn-sm">GDPR Notice</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
