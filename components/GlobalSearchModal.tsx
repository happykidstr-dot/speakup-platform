"use client";
import { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { useLanguage } from "../contexts/LanguageContext";

interface SearchEntry {
  title: string;
  desc: string;
  href: string;
  category: string;
  keywords: string;
}

export default function GlobalSearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t, ext } = useLanguage();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const index: SearchEntry[] = useMemo(() => {
    const moduleEntries = t.learnPage.moduleTitles.map((title, idx) => {
      const num = String(idx + 1).padStart(2, "0");
      return {
        title: `${ext.modulePlayer.moduleWord} ${num}: ${title}`,
        desc: t.learnPage.moduleDescs[idx] || "",
        href: `/learn/modules/${num}`,
        category: ext.nav8.academy,
        keywords: `${title} ${t.learnPage.moduleTags[idx]} module ${num} hate speech`,
      };
    });

    const corePages: SearchEntry[] = [
      { title: t.aboutPage.title, desc: t.aboutPage.sub, href: "/about", category: ext.nav8.about, keywords: "CERV 101292799 FERI ULBS consortium partners work packages WP1 WP6" },
      { title: t.learnPage.badge, desc: t.learnPage.sub, href: "/learn", category: ext.nav8.academy, keywords: "academy learning modules youth curriculum quiz" },
      { title: "My Learning Progress & Certificate", desc: "Private local-device progress tracker and non-formal certificate gate", href: "/learn/my-learning", category: ext.nav8.academy, keywords: "certificate progress my learning score" },
      { title: t.educatorsPage.title, desc: t.educatorsPage.sub, href: "/educators", category: ext.nav8.educators, keywords: "teachers lesson plans workshops classroom CPD FAQ school network" },
      { title: t.toolkitPage.title, desc: t.toolkitPage.sub, href: "/toolkit", category: ext.nav8.aiTools, keywords: "AI awareness demo dog whistle explicit hate scenarios kill-switch" },
      { title: t.communityPage.pactTitle, desc: t.communityPage.sub, href: "/community", category: ext.nav8.community, keywords: "anti-hate pact pledge community actions youth" },
      { title: ext.resourcesHub.title, desc: ext.resourcesHub.sub, href: "/resources", category: ext.nav8.resources, keywords: "resource library DSA ECRI FRA bookmarks CoE guides" },
      { title: "Research Centre & Good Practices", desc: "WP2 empirical research scope, FRA/ECRI studies, and European good practices", href: "/research", category: ext.nav8.resources, keywords: "research WP2 ULBS FRA ECRI good practices" },
      { title: "4-Country Support & Help Centre", desc: "Verified equality bodies and 112 / 116 111 helplines in PL, EE, CZ, RO & EU", href: "/help-centre", category: ext.nav8.resources, keywords: "help centre 112 116 111 Poland Estonia Czechia Romania RPO CNCD" },
      { title: "Public Impact & Transparency Observatory", desc: "Live verified aggregate indicators and European context statistics", href: "/impact", category: ext.nav8.about, keywords: "impact observatory KPI statistics metrics verified" },
      { title: ext.policyHub.title, desc: ext.policyHub.sub, href: "/policy", category: ext.nav8.resources, keywords: "policy briefs EU Charter Digital Services Act Article 28" },
      { title: ext.mediaCentre.title, desc: ext.mediaCentre.sub, href: "/news", category: ext.nav8.media, keywords: "news newsletter podcast events WP6 dissemination press" },
      { title: "Standing Up for Digital Respect (CMS Guide)", desc: "Dynamic CMS block-built multilingual reference page", href: "/p/digital-respect-guide", category: ext.nav8.resources, keywords: "CMS block builder guide digital respect" },
      { title: "SpeakUP Admin Studio", desc: "Role-based consortium CMS, 30-block builder, translations, WP6 & AI gates", href: "/admin", category: "Consortium", keywords: "admin CMS RBAC translations WP6 export" },
      { title: t.contactPage.title, desc: t.contactPage.sub, href: "/contact", category: ext.nav8.about, keywords: "contact email partner safeguarding media" },
      { title: t.footer.legalLinks[0], desc: "GDPR & privacy-by-design information", href: "/legal/privacy", category: "Legal & Trust", keywords: "privacy policy personal data" },
      { title: t.footer.legalLinks[1], desc: "EU Regulation 2016/679 transparency notice", href: "/legal/gdpr", category: "Legal & Trust", keywords: "GDPR data subject rights" },
      { title: "Cookie & Local Storage Policy", desc: "Zero advertising/tracking cookies; strictly necessary browser storage only", href: "/legal/cookies", category: "Legal & Trust", keywords: "cookies localStorage tracking ePrivacy" },
      { title: "AI Transparency Statement", desc: "WP4 Responsible AI guardrails, kill-switch, and zero prompt retention", href: "/legal/ai-transparency", category: "Legal & Trust", keywords: "AI transparency EU AI Act kill switch PII" },
      { title: "Terms of Educational Use", desc: "Platform conditions and non-legal-advice notice", href: "/legal/terms", category: "Legal & Trust", keywords: "terms disclaimer conditions" },
      { title: "Open Educational Licensing", desc: "CC BY-NC-SA 4.0 open educational access & third-party distinction", href: "/legal/licensing", category: "Legal & Trust", keywords: "CC BY-NC-SA Creative Commons open access licence" },
      { title: t.footer.legalLinks[2], desc: "WCAG 2.2 AA accessibility features & statement", href: "/accessibility", category: "Legal & Trust", keywords: "accessibility WCAG TTS dyslexia contrast" },
      { title: t.footer.legalLinks[3], desc: "Youth & child safety (ages 12–18) & 112 / 116 111 helplines", href: "/legal/safeguarding", category: "Legal & Trust", keywords: "safeguarding child protection 116 111 emergency" },
    ];

    return [...moduleEntries, ...corePages];
  }, [t, ext]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 8);
    return index.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [index, query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ext.nav8.searchBtn}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(10, 15, 35, 0.65)",
        backdropFilter: "blur(4px)",
        zIndex: 10000,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "5rem 1rem 2rem",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "660px",
          background: "white",
          borderRadius: "var(--radius-lg)",
          boxShadow: "var(--shadow-xl)",
          border: "1px solid rgb(var(--color-border))",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            padding: "1rem 1.25rem",
            borderBottom: "1px solid rgb(var(--color-border))",
          }}
        >
          <span aria-hidden="true" style={{ fontSize: "1.15rem" }}>🔍</span>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={ext.nav8.searchPlaceholder}
            aria-label={ext.nav8.searchPlaceholder}
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              fontSize: "1rem",
              color: "rgb(var(--color-text))",
              fontFamily: "Inter, sans-serif",
            }}
          />
          <button
            type="button"
            onClick={onClose}
            style={{
              background: "rgb(var(--color-surface-2))",
              border: "1px solid rgb(var(--color-border))",
              borderRadius: "8px",
              padding: "0.3rem 0.65rem",
              fontSize: "0.75rem",
              fontWeight: 700,
              cursor: "pointer",
              color: "rgb(var(--color-text-muted))",
            }}
          >
            ESC · {ext.common.close}
          </button>
        </div>

        <div style={{ maxHeight: "62vh", overflowY: "auto", padding: "0.75rem" }}>
          {results.length === 0 ? (
            <div style={{ padding: "2.5rem 1rem", textAlign: "center", color: "rgb(var(--color-text-muted))", fontSize: "0.9rem" }}>
              {ext.common.noResults}
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
              {results.map((item) => (
                <Link
                  key={item.href + item.title}
                  href={item.href}
                  onClick={onClose}
                  style={{
                    display: "block",
                    padding: "0.75rem 1rem",
                    borderRadius: "var(--radius-md)",
                    textDecoration: "none",
                    border: "1px solid transparent",
                    transition: "all 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgb(var(--color-surface-2))";
                    e.currentTarget.style.borderColor = "rgb(var(--color-border))";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.borderColor = "transparent";
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.2rem" }}>
                    <span style={{ fontWeight: 700, fontSize: "0.92rem", color: "rgb(var(--color-text))" }}>{item.title}</span>
                    <span style={{
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      padding: "0.15rem 0.55rem",
                      borderRadius: "999px",
                      background: "rgba(13,110,253,0.08)",
                      color: "rgb(13,110,253)",
                      flexShrink: 0,
                    }}>
                      {item.category}
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: "0.8rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.45 }}>
                    {item.desc}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
