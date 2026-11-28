"use client";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import Link from "next/link";
import { useLanguage } from "../../contexts/LanguageContext";
import { PROJECT_SETTINGS } from "../../lib/projectSettings";

export default function AccessibilityStatementPage() {
  const { t } = useLanguage();

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: t.footer.legalLinks[2] }]} />
      <main id="main-content" tabIndex={-1}>
        <section style={{ padding: "4rem 0 3rem", background: "linear-gradient(135deg, rgb(0,51,153), rgb(13,110,253))", color: "white" }}>
          <div className="container">
            <span style={{ display: "inline-block", background: "rgba(255,204,0,0.18)", color: "rgb(255,204,0)", borderRadius: "999px", padding: "0.25rem 0.85rem", fontSize: "0.72rem", fontWeight: 700, marginBottom: "0.85rem" }}>
              ♿ Target Standard: WCAG 2.2 Level AA
            </span>
            <h1 style={{ color: "white", marginBottom: "0.75rem" }}>{t.footer.legalLinks[2]} Statement</h1>
            <p style={{ color: "rgba(255,255,255,0.86)", maxWidth: "660px", lineHeight: 1.7 }}>
              Commitment to inclusive, barrier-free digital anti-hate education across English, Polish, Romanian, Czech, and Estonian.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container-narrow" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.22rem", marginBottom: "0.75rem" }}>1. Conformance Target & Transparent Audit Status</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75, margin: 0 }}>
                The SpeakUP consortium targets conformance with the <strong>Web Content Accessibility Guidelines (WCAG) 2.2 Level AA</strong> and EU Web Accessibility Directive principles. We do not rely solely on visual overlays: core semantic landmarks, unique <code>#main-content</code> skip navigation, keyboard-accessible menus/accordions/tabs, dynamic <code>&lt;html lang&gt;</code> updates, reduced-motion media queries, and responsive reflow layouts are implemented directly in the platform code. Formal independent WCAG 2.2 AA verification is scheduled during V2 Quality Assurance (MP-13 / MP-14).
              </p>
            </div>

            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.22rem", marginBottom: "0.75rem" }}>2. Built-In Accessibility Support Toolkit & Shortcuts</h2>
              <ul style={{ paddingLeft: "1.25rem", color: "rgb(var(--color-text))", lineHeight: 1.85 }}>
                <li><strong>Keyboard Shortcuts:</strong> Press <code>Alt + A</code> to open/close the Accessibility Toolkit, <code>Ctrl + K</code> to open Global Search, and <code>Escape</code> to dismiss open dialogs or menus.</li>
                <li><strong>Typography & Reading Aids:</strong> Scalable font presets (16px–24px), adjustable line/letter/word spacing, reading guide line, hover text magnifier, and calm/reduced-motion mode.</li>
                <li><strong>Visual & Colour Filters:</strong> High-contrast toggle plus embedded SVG colour-vision deficiency matrices (Protanopia, Deuteranopia, Tritanopia).</li>
                <li><strong>Multilingual Speech Support:</strong> Browser-native Text-to-Speech (TTS) and Voice Input (STT) mapped to UK English (<code>en-GB</code>), Polish (<code>pl-PL</code>), Romanian (<code>ro-RO</code>), Czech (<code>cs-CZ</code>), and Estonian (<code>et-EE</code>).</li>
              </ul>
            </div>

            <div className="card" style={{ padding: "2rem" }}>
              <h2 style={{ fontSize: "1.22rem", marginBottom: "0.75rem" }}>3. Feedback & Barrier Reporting</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75, marginBottom: "1rem" }}>
                If you encounter any accessibility barrier or require educational content in an alternative format, please notify us so we can address it promptly:
              </p>
              <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
                <a href={`mailto:${PROJECT_SETTINGS.contacts.generalEmail}?subject=Accessibility%20Feedback`} className="btn btn-primary">
                  📧 Email Accessibility Feedback
                </a>
                <Link href="/contact" className="btn btn-outline">
                  Contact Form →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
