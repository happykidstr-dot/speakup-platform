"use client";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Breadcrumbs from "../../../components/Breadcrumbs";
import { PROJECT_SETTINGS } from "../../../lib/projectSettings";

export default function OpenLicensingPage() {
  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: "Open Educational Licensing Policy" }]} />
      <main id="main-content" tabIndex={-1}>
        <section style={{ padding: "4rem 0 3rem", background: "linear-gradient(135deg, rgb(0,51,153), rgb(13,110,253))", color: "white" }}>
          <div className="container">
            <h1 style={{ color: "white", marginBottom: "0.75rem" }}>Open Educational Licensing & Intellectual Property</h1>
            <p style={{ color: "rgba(255,255,255,0.88)", maxWidth: "680px", lineHeight: 1.7 }}>
              Ensuring 5+ year post-project open access for European schools, youth organisations, and educators under CERV sustainability principles.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container-narrow" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>1. SpeakUP Educational Outputs ({PROJECT_SETTINGS.licensing.educationalOutputsLicence})</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75 }}>
                Unless otherwise stated on a specific file or page, original educational materials produced by the SpeakUP against Hate consortium are shared under{" "}
                <a href={PROJECT_SETTINGS.licensing.educationalOutputsUrl} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 700 }}>
                  Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International ({PROJECT_SETTINGS.licensing.educationalOutputsLicence}) ↗
                </a>. Educators and NGOs may freely adapt and redistribute materials for non-commercial educational purposes with attribution to the SpeakUP consortium and the European Union co-funding acknowledgement.
              </p>
            </div>

            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>2. Third-Party Institutional Materials & Trademarks</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75 }}>
                External reference publications linked in our Resource Library (such as Council of Europe manuals, EU Agency for Fundamental Rights reports, and EUR-Lex legislation), partner institutional emblems, and the European Union flag remain governed by their respective copyright and emblem rules.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
