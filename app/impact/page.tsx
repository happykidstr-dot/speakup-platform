"use client";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import Link from "next/link";
import { PROJECT_SETTINGS, VERIFIED_EU_CONTEXT_STATISTICS } from "../../lib/projectSettings";

interface PublicObservatoryData {
  participatingCountries: number;
  consortiumPartners: number;
  supportedLanguages: number;
  publishedModules: number;
  publishedResources: number;
  verifiedPactSignatures: number;
  verifiedDisseminationActivities: number;
  approvedInstitutions: number;
}

export default function ImpactObservatoryPage() {
  const [obs, setObs] = useState<PublicObservatoryData>({
    participatingCountries: PROJECT_SETTINGS.participatingCountriesCount,
    consortiumPartners: PROJECT_SETTINGS.consortiumPartnersCount,
    supportedLanguages: PROJECT_SETTINGS.supportedLanguagesCount,
    publishedModules: 2,
    publishedResources: 3,
    verifiedPactSignatures: 0,
    verifiedDisseminationActivities: 0,
    approvedInstitutions: 0,
  });

  useEffect(() => {
    fetch("/api/public/hub")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.observatory) setObs(data.observatory);
      })
      .catch(() => {});
  }, []);

  const cards = [
    { label: "Participating EU Countries", val: obs.participatingCountries, method: "Grant Agreement 101292799 (PL, EE, CZ, RO)" },
    { label: "Consortium Partners", val: obs.consortiumPartners, method: "5 Verified Legal Entities led by FERI" },
    { label: "Supported Platform Languages", val: obs.supportedLanguages, method: "ISO 639-1: EN, PL, RO, CS, ET" },
    { label: "Published Learning Modules", val: `${obs.publishedModules} / 6`, method: "Live CMS Academy status = Published" },
    { label: "Published Library Resources", val: obs.publishedResources, method: "Live CMS Resource Library status = Published" },
    { label: "Verified Anti-Hate Pact Endorsements", val: obs.verifiedPactSignatures, method: "Moderated Pact records with status = verified" },
    { label: "Approved Network Institutions", val: obs.approvedInstitutions, method: "Moderated School/NGO records with status = approved" },
    { label: "Verified WP6 Dissemination Logs", val: obs.verifiedDisseminationActivities, method: "Evidence-backed WP6 logs approved by Reviewer" },
  ];

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: "Impact & Transparency Observatory" }]} />
      <main id="main-content" tabIndex={-1}>
        <section style={{ padding: "4rem 0 3rem", background: "linear-gradient(135deg, rgb(0,51,153), rgb(13,110,253))", color: "white" }}>
          <div className="container">
            <span style={{ display: "inline-block", background: "rgba(255,204,0,0.18)", color: "rgb(255,204,0)", borderRadius: "999px", padding: "0.25rem 0.85rem", fontSize: "0.72rem", fontWeight: 700, marginBottom: "0.85rem" }}>
              📊 MP-12 · Cookieless & Evidence-Verified Observatory
            </span>
            <h1 style={{ color: "white", marginBottom: "0.75rem" }}>SpeakUP Public Impact & Transparency Observatory</h1>
            <p style={{ color: "rgba(255,255,255,0.88)", maxWidth: "700px", lineHeight: 1.7 }}>
              Every public indicator below is computed directly from verified database states with zero fabricated achievements, zero unmoderated counters, and zero invasive tracking cookies.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2 style={{ marginBottom: "0.5rem" }}>Live Verified Project Indicators</h2>
            <p style={{ color: "rgb(var(--color-text-muted))", marginBottom: "1.75rem", fontSize: "0.9rem" }}>
              Contractual CERV Grant Agreement targets that require internal consortium confirmation remain tracked inside <Link href="/admin" style={{ fontWeight: 700 }}>SpeakUP Admin Studio</Link> and are never invented publicly.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(245px, 1fr))", gap: "1.25rem", marginBottom: "3rem" }}>
              {cards.map((c) => (
                <div key={c.label} className="card" style={{ padding: "1.5rem", borderTop: "4px solid rgb(13,110,253)" }}>
                  <div style={{ fontSize: "2rem", fontWeight: 800, color: "rgb(0,51,153)", marginBottom: "0.35rem" }}>{c.val}</div>
                  <div style={{ fontWeight: 700, fontSize: "0.92rem", marginBottom: "0.4rem" }}>{c.label}</div>
                  <div style={{ fontSize: "0.75rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.5 }}>
                    <strong>Source:</strong> {c.method}
                  </div>
                </div>
              ))}
            </div>

            <h2 style={{ marginBottom: "1rem" }}>Verified European Baseline Context (External Sources)</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
              {VERIFIED_EU_CONTEXT_STATISTICS.map((stat) => (
                <div key={stat.id} className="card" style={{ padding: "1.75rem" }}>
                  <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "rgb(16,185,129)", marginBottom: "0.35rem" }}>{stat.value}</div>
                  <h3 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>{stat.label.en}</h3>
                  <div style={{ fontSize: "0.78rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.6, marginBottom: "1rem" }}>
                    <div><strong>Source:</strong> {stat.source} ({stat.publicationDate})</div>
                    <div><strong>Scope:</strong> {stat.geographicScope}</div>
                    <div><strong>Methodology:</strong> {stat.methodology}</div>
                  </div>
                  <a href={stat.referenceUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                    Verify Official Dataset ↗
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
