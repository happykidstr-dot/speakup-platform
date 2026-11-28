"use client";
import Link from "next/link";
import { useLanguage } from "../contexts/LanguageContext";
import { PROJECT_SETTINGS } from "../lib/projectSettings";

const learnHrefs = ["/learn", "/educators", "/toolkit", "/resources"];
const communityHrefs = ["/community", "/news", "/policy", "/contact"];
const legalHrefs = ["/legal/privacy", "/legal/gdpr", "/accessibility", "/legal/safeguarding"];

export default function Footer() {
  const { t, locale } = useLanguage();

  return (
    <footer style={{ background: "rgb(10, 15, 35)", color: "rgba(255,255,255,0.82)", marginTop: "auto" }}>
      {/* Consortium Partner Strip (4 Countries · 5 Partners) */}
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", padding: "2rem 0" }}>
        <div className="container">
          <p
            style={{
              fontSize: "0.75rem",
              textAlign: "center",
              color: "rgba(255,255,255,0.45)",
              marginBottom: "1rem",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            {t.footer.partners} · {PROJECT_SETTINGS.participatingCountriesCount} {t.stats.countries} · {PROJECT_SETTINGS.consortiumPartnersCount} Partners
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1.75rem" }}>
            {PROJECT_SETTINGS.partners.map((p) => (
              <div key={p.id} style={{ textAlign: "center" }}>
                <span style={{ fontSize: "1.45rem" }} aria-hidden="true">{p.flag}</span>
                <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "rgba(255,255,255,0.8)", marginTop: "0.15rem" }}>
                  {p.shortName}
                </div>
                <div style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.45)" }}>
                  {p.countryName[locale]}
                </div>
                {p.role === "Coordinator" && (
                  <div style={{ fontSize: "0.64rem", color: "rgb(255,204,0)", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 700 }}>
                    {t.aboutPage.coordinatorLabel}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Navigation */}
      <div className="container" style={{ padding: "3rem 1.5rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(195px, 1fr))", gap: "2rem" }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.85rem" }}>
              <span style={{ fontSize: "1.5rem" }} aria-hidden="true">🗣️</span>
              <div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1.1rem", color: "white" }}>
                  {PROJECT_SETTINGS.acronym}
                </div>
                <div style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.45)", letterSpacing: "0.1em" }}>
                  AGAINST HATE
                </div>
              </div>
            </div>
            <p style={{ fontSize: "0.84rem", lineHeight: 1.6, color: "rgba(255,255,255,0.58)", marginBottom: "0.75rem" }}>
              {t.footer.tagline}
            </p>
            <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.48)", marginBottom: "0.75rem" }}>
              {PROJECT_SETTINGS.durationDisplay}
            </div>
            <Link href="/admin" style={{ fontSize: "0.76rem", color: "rgba(255,204,0,0.85)", textDecoration: "none", fontWeight: 600 }}>
              🔐 Consortium Admin Studio →
            </Link>
          </div>

          {/* Learn & Resources */}
          <div>
            <h4 style={{ color: "white", fontSize: "0.82rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.75rem" }}>
              {t.nav.learn}
            </h4>
            {t.footer.learnLinks.map((label, i) => (
              <Link
                key={learnHrefs[i]}
                href={learnHrefs[i]}
                style={{
                  display: "block",
                  color: "rgba(255,255,255,0.62)",
                  fontSize: "0.85rem",
                  marginBottom: "0.45rem",
                  textDecoration: "none",
                }}
              >
                {label}
              </Link>
            ))}
            <Link href="/learn/my-learning" style={{ display: "block", color: "rgba(255,255,255,0.62)", fontSize: "0.85rem", marginBottom: "0.45rem", textDecoration: "none" }}>
              My Learning & Certificates
            </Link>
            <Link href="/research" style={{ display: "block", color: "rgba(255,255,255,0.62)", fontSize: "0.85rem", marginBottom: "0.45rem", textDecoration: "none" }}>
              Research & Good Practices
            </Link>
          </div>

          {/* Community & Observatory */}
          <div>
            <h4 style={{ color: "white", fontSize: "0.82rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.75rem" }}>
              {t.nav.community}
            </h4>
            {t.footer.communityLinks.map((label, i) => (
              <Link
                key={communityHrefs[i]}
                href={communityHrefs[i]}
                style={{
                  display: "block",
                  color: "rgba(255,255,255,0.62)",
                  fontSize: "0.85rem",
                  marginBottom: "0.45rem",
                  textDecoration: "none",
                }}
              >
                {label}
              </Link>
            ))}
            <Link href="/impact" style={{ display: "block", color: "rgba(255,255,255,0.62)", fontSize: "0.85rem", marginBottom: "0.45rem", textDecoration: "none" }}>
              Impact Observatory
            </Link>
            <Link href="/help-centre" style={{ display: "block", color: "rgba(255,255,255,0.62)", fontSize: "0.85rem", marginBottom: "0.45rem", textDecoration: "none" }}>
              4-Country Help Centre
            </Link>
          </div>

          {/* Legal, Accessibility & Safeguarding */}
          <div>
            <h4 style={{ color: "white", fontSize: "0.82rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.75rem" }}>
              Legal & Trust Centre
            </h4>
            {t.footer.legalLinks.map((label, i) => (
              <Link
                key={legalHrefs[i]}
                href={legalHrefs[i]}
                style={{
                  display: "block",
                  color: "rgba(255,255,255,0.62)",
                  fontSize: "0.85rem",
                  marginBottom: "0.45rem",
                  textDecoration: "none",
                }}
              >
                {label}
              </Link>
            ))}
            <Link href="/legal/cookies" style={{ display: "block", color: "rgba(255,255,255,0.62)", fontSize: "0.85rem", marginBottom: "0.45rem", textDecoration: "none" }}>
              Cookie & Storage Policy
            </Link>
            <Link href="/legal/ai-transparency" style={{ display: "block", color: "rgba(255,255,255,0.62)", fontSize: "0.85rem", marginBottom: "0.45rem", textDecoration: "none" }}>
              AI Transparency Statement
            </Link>
            <Link href="/legal/terms" style={{ display: "block", color: "rgba(255,255,255,0.62)", fontSize: "0.85rem", marginBottom: "0.45rem", textDecoration: "none" }}>
              Terms of Use
            </Link>
            <Link href="/legal/licensing" style={{ display: "block", color: "rgba(255,255,255,0.62)", fontSize: "0.85rem", marginBottom: "0.45rem", textDecoration: "none" }}>
              Open Licensing (CC BY-NC-SA)
            </Link>
          </div>
        </div>

        {/* Official EU Co-funding Emblem & Unified EACEA Disclaimer */}
        <div
          style={{
            marginTop: "2.5rem",
            padding: "1.5rem",
            background: "rgba(0, 51, 153, 0.25)",
            border: "1px solid rgba(0, 51, 153, 0.55)",
            borderRadius: "var(--radius-lg)",
            display: "flex",
            gap: "1.5rem",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              flexShrink: 0,
              background: "white",
              padding: "0.5rem",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={PROJECT_SETTINGS.euVisibility.emblemPath}
              alt={PROJECT_SETTINGS.euVisibility.fundingStatement[locale]}
              style={{ width: "130px", height: "auto", display: "block" }}
            />
          </div>

          <div style={{ flex: 1, minWidth: 260 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.45rem", flexWrap: "wrap" }}>
              <span style={{ fontSize: "0.82rem", fontWeight: 800, color: "rgb(255,204,0)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                {PROJECT_SETTINGS.euVisibility.fundingStatement[locale]}
              </span>
              <span style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.75)", background: "rgba(255,255,255,0.1)", padding: "0.15rem 0.55rem", borderRadius: "999px" }}>
                {PROJECT_SETTINGS.euVisibility.programmeLine[locale]}
              </span>
            </div>
            <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.78)", lineHeight: 1.6, margin: "0 0 0.5rem 0" }}>
              {PROJECT_SETTINGS.euVisibility.officialDisclaimer[locale]}
            </p>
            <p style={{ fontSize: "0.73rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.5, margin: 0 }}>
              📄 {PROJECT_SETTINGS.licensing.distinctionNotice[locale]}
            </p>
          </div>
        </div>

        {/* Copyright & Licensing */}
        <div style={{ marginTop: "1.5rem", textAlign: "center" }}>
          <p style={{ fontSize: "0.76rem", color: "rgba(255,255,255,0.4)" }}>
            © {new Date().getFullYear()} {t.footer.copyright} · Educational outputs licensed under{" "}
            <a
              href={PROJECT_SETTINGS.licensing.educationalOutputsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "rgba(255,255,255,0.68)", textDecoration: "underline" }}
            >
              {PROJECT_SETTINGS.licensing.educationalOutputsLicence}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
