"use client";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import Link from "next/link";
import { useLanguage } from "../../contexts/LanguageContext";
import type { CountryHelpRecord } from "../../lib/server/types";

const VERIFIED_CONTACTS: CountryHelpRecord[] = [
  {
    id: "help-eu-112",
    countryCode: "EU",
    countryName: "European Union (All Member States)",
    organisationName: "European Emergency Number (112) & Harmonised Child Helpline (116 111)",
    serviceType: "Emergency",
    phoneOrShortcode: "112 / 116 111",
    officialUrl: "https://digital-strategy.ec.europa.eu/en/policies/112",
    lastVerifiedDate: "2026-11-28",
    status: "Published",
  },
  {
    id: "help-pl-rpo",
    countryCode: "PL",
    countryName: "Poland",
    organisationName: "Biuro Rzecznika Praw Obywatelskich (Commissioner for Human Rights — National Equality Body)",
    serviceType: "Equality Body",
    phoneOrShortcode: "800 676 676",
    officialUrl: "https://bip.brpo.gov.pl/en",
    lastVerifiedDate: "2026-11-28",
    status: "Published",
  },
  {
    id: "help-pl-dyzurnet",
    countryCode: "PL",
    countryName: "Poland",
    organisationName: "Dyżurnet.pl (NASK Safer Internet Hotline) & Child Helpline 116 111",
    serviceType: "Online Safety / Reporting",
    phoneOrShortcode: "116 111",
    officialUrl: "https://dyzurnet.pl/",
    lastVerifiedDate: "2026-11-28",
    status: "Published",
  },
  {
    id: "help-ee-volinik",
    countryCode: "EE",
    countryName: "Estonia",
    organisationName: "Võrdõigusvolinik (Gender Equality and Equal Treatment Commissioner) & Lasteabi 116 111",
    serviceType: "Equality Body",
    phoneOrShortcode: "116 111 (Lasteabi)",
    officialUrl: "https://volinik.ee/en/",
    lastVerifiedDate: "2026-11-28",
    status: "Published",
  },
  {
    id: "help-cz-ochrance",
    countryCode: "CZ",
    countryName: "Czechia",
    organisationName: "Veřejný ochránce práv (Public Defender of Rights — Ombudsman) & Linka bezpečí 116 111",
    serviceType: "Equality Body",
    phoneOrShortcode: "116 111 (Linka bezpečí)",
    officialUrl: "https://www.ochrance.cz/en/",
    lastVerifiedDate: "2026-11-28",
    status: "Published",
  },
  {
    id: "help-ro-cncd",
    countryCode: "RO",
    countryName: "Romania",
    organisationName: "Consiliul Național pentru Combaterea Discriminării (CNCD) & Telefonul Copilului 116 111",
    serviceType: "Equality Body",
    phoneOrShortcode: "116 111 (Telefonul Copilului)",
    officialUrl: "https://www.cncd.ro/",
    lastVerifiedDate: "2026-11-28",
    status: "Published",
  },
];

export default function HelpCentrePage() {
  const { ext } = useLanguage();
  const [contacts, setContacts] = useState<CountryHelpRecord[]>(VERIFIED_CONTACTS);
  const [countryTab, setCountryTab] = useState<"ALL" | "EU" | "PL" | "EE" | "CZ" | "RO">("ALL");

  useEffect(() => {
    fetch("/api/public/hub")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data?.countryHelpContacts) && data.countryHelpContacts.length > 0) {
          const map = new Map<string, CountryHelpRecord>();
          for (const item of VERIFIED_CONTACTS) map.set(item.id, item);
          for (const live of data.countryHelpContacts as CountryHelpRecord[]) map.set(live.id, live);
          setContacts(Array.from(map.values()));
        }
      })
      .catch(() => {});
  }, []);

  const visible = countryTab === "ALL" ? contacts : contacts.filter((c) => c.countryCode === countryTab);

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: ext.nav8.resources, href: "/resources" }, { label: ext.nav8.resourcesSub.helpCentre }]} />
      <main id="main-content" tabIndex={-1}>
        <section style={{ padding: "4rem 0 3rem", background: "linear-gradient(135deg, rgb(10,15,35), rgb(0,80,60))", color: "white" }}>
          <div className="container">
            <span style={{ display: "inline-block", background: "rgba(255,204,0,0.18)", color: "rgb(255,204,0)", borderRadius: "999px", padding: "0.25rem 0.85rem", fontSize: "0.72rem", fontWeight: 700, marginBottom: "0.85rem" }}>
              🆘 Verified Support Directory · EU, PL, EE, CZ, RO
            </span>
            <h1 style={{ color: "white", marginBottom: "0.75rem" }}>Support, Equality Bodies & Youth Help Centre</h1>
            <p style={{ color: "rgba(255,255,255,0.86)", maxWidth: "680px", lineHeight: 1.7 }}>
              Verified national equality bodies, safer-internet hotlines, and harmonised child helplines across SpeakUP consortium countries. SpeakUP provides educational signposting and is not an emergency service or legal counsel.
            </p>
          </div>
        </section>

        {/* Immediate 112 / 116 111 Emergency Strip */}
        <div style={{ background: "rgba(239,68,68,0.1)", borderBottom: "2px solid rgba(239,68,68,0.3)", padding: "1rem 0" }}>
          <div className="container" style={{ fontSize: "0.9rem", fontWeight: 600 }}>
            🚨 <strong>Immediate Danger?</strong> Call <strong>112</strong> (Free EU Emergency Number) or <strong>116 111</strong> (Free Confidential Child & Youth Helpline across EU Member States).
          </div>
        </div>

        {/* Country Filter */}
        <section className="section-sm" style={{ background: "rgb(var(--color-surface-2))", borderBottom: "1px solid rgb(var(--color-border))" }}>
          <div className="container" style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {[
              { code: "ALL" as const, label: "All Countries" },
              { code: "EU" as const, label: "🇪🇺 Pan-European" },
              { code: "PL" as const, label: "🇵🇱 Poland" },
              { code: "EE" as const, label: "🇪🇪 Estonia" },
              { code: "CZ" as const, label: "🇨🇿 Czechia" },
              { code: "RO" as const, label: "🇷🇴 Romania" },
            ].map((tab) => (
              <button
                key={tab.code}
                type="button"
                aria-pressed={countryTab === tab.code}
                onClick={() => setCountryTab(tab.code)}
                className={countryTab === tab.code ? "btn btn-primary btn-sm" : "btn btn-outline btn-sm"}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {/* Directory Cards */}
        <section className="section">
          <div className="container">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))", gap: "1.5rem" }}>
              {visible.map((c) => (
                <div key={c.id} className="card" style={{ padding: "1.75rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.65rem", flexWrap: "wrap" }}>
                      <span className="badge badge-primary">{c.countryName}</span>
                      <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "rgb(5,150,105)" }}>{c.serviceType}</span>
                    </div>
                    <h2 style={{ fontSize: "1.06rem", marginBottom: "0.65rem", lineHeight: 1.4 }}>{c.organisationName}</h2>
                    {c.phoneOrShortcode && (
                      <div style={{ fontSize: "0.95rem", fontWeight: 800, color: "rgb(0,51,153)", marginBottom: "0.5rem" }}>
                        📞 {c.phoneOrShortcode}
                      </div>
                    )}
                    <div style={{ fontSize: "0.75rem", color: "rgb(var(--color-text-muted))", marginBottom: "1.15rem" }}>
                      ✓ Verified link · Last checked: {c.lastVerifiedDate}
                    </div>
                  </div>
                  <a href={c.officialUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm" style={{ alignSelf: "flex-start" }}>
                    Visit Official Institution ↗
                  </a>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "2.5rem", textAlign: "center" }}>
              <Link href="/legal/safeguarding" className="btn btn-primary">
                🛡️ Open SpeakUP Safeguarding Policy & Non-Emergency Reporting
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
