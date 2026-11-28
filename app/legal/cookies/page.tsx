"use client";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Breadcrumbs from "../../../components/Breadcrumbs";
import Link from "next/link";

export default function CookiePolicyPage() {
  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: "Cookie & Local Storage Policy" }]} />
      <main id="main-content" tabIndex={-1}>
        <section style={{ padding: "4rem 0 3rem", background: "linear-gradient(135deg, rgb(10,15,35), rgb(0,51,153))", color: "white" }}>
          <div className="container">
            <span style={{ display: "inline-block", background: "rgba(16,185,129,0.2)", color: "rgb(167,243,208)", borderRadius: "999px", padding: "0.25rem 0.85rem", fontSize: "0.72rem", fontWeight: 700, marginBottom: "0.85rem" }}>
              🍪 Zero Advertising or Profiling Cookies
            </span>
            <h1 style={{ color: "white", marginBottom: "0.75rem" }}>Cookie & Local Storage Policy</h1>
            <p style={{ color: "rgba(255,255,255,0.86)", maxWidth: "680px", lineHeight: 1.7 }}>
              SpeakUP against Hate operates on a strict Privacy-by-Design and Child-Safety-by-Design architecture (EU Digital Services Act Art. 28 & ePrivacy Directive Art. 5(3)).
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container-narrow" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>1. Strictly Necessary Browser Storage Only</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75 }}>
                We do <strong>not</strong> load third-party advertising pixels, cross-site trackers, behavioural analytics cookies, or social-media tracking beacons. Because no non-essential cookies are set for public learners, young people are never nudged into tracking consent banners.
              </p>
              <ul style={{ paddingLeft: "1.25rem", lineHeight: 1.85, color: "rgb(var(--color-text))" }}>
                <li><code>speakup_locale</code> (LocalStorage): Remembers your chosen UI language (<code>en</code>, <code>pl</code>, <code>ro</code>, <code>cs</code>, <code>et</code>).</li>
                <li><code>wk_a11y_v2</code> (LocalStorage): Stores your WCAG 2.2 accessibility preferences (font scale, contrast, dyslexia font, calm mode).</li>
                <li><code>speakup_academy_progress</code> (LocalStorage): Saves your anonymous module quiz progress strictly on your own device.</li>
                <li><code>speakup_studio_session</code> (HttpOnly Cookie — Admin Staff Only): Cryptographically signed session cookie set exclusively when authorised consortium staff sign in to <code>/admin</code>.</li>
              </ul>
            </div>

            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>2. Cookieless Aggregate Impact Measurement</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75, marginBottom: "1rem" }}>
                Platform usage indicators (such as aggregate module completions and resource views) increment daily non-personal counters without storing IP addresses, device fingerprints, or user identifiers.
              </p>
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
