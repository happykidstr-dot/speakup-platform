"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "../contexts/LanguageContext";
import { Locale, localeNames } from "../lib/translations";
import GlobalSearchModal from "./GlobalSearchModal";

interface NavSubItem {
  href: string;
  label: string;
}

interface NavPillar {
  key: string;
  href: string;
  label: string;
  matchPrefixes: string[];
  items?: NavSubItem[];
}

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const { locale, setLocale, t, ext } = useLanguage();

  /* Ctrl+K or Cmd+K global search shortcut */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
      if (e.key === "Escape") {
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  /* Close dropdown on outside click */
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const pillars: NavPillar[] = [
    {
      key: "home",
      href: "/",
      label: ext.nav8.home,
      matchPrefixes: ["/"],
    },
    {
      key: "about",
      href: "/about",
      label: ext.nav8.about,
      matchPrefixes: ["/about", "/contact", "/impact"],
      items: [
        { href: "/about#overview", label: ext.nav8.aboutSub.overview },
        { href: "/about#work-packages", label: ext.nav8.aboutSub.workPackages },
        { href: "/about#timeline", label: ext.nav8.aboutSub.timeline },
        { href: "/about#consortium", label: ext.nav8.aboutSub.consortium },
        { href: "/impact", label: "📊 Impact Observatory" },
        { href: "/contact", label: t.contactPage.title },
      ],
    },
    {
      key: "academy",
      href: "/learn",
      label: ext.nav8.academy,
      matchPrefixes: ["/learn"],
      items: [
        { href: "/learn", label: ext.nav8.academySub.modules },
        { href: "/learn/modules/01", label: "01 · " + t.learnPage.moduleTitles[0] },
        { href: "/learn/modules/02", label: "02 · " + t.learnPage.moduleTitles[1] },
        { href: "/learn/my-learning", label: "🎓 My Learning & " + ext.nav8.academySub.certificates },
      ],
    },
    {
      key: "educators",
      href: "/educators",
      label: ext.nav8.educators,
      matchPrefixes: ["/educators"],
      items: [
        { href: "/educators#curriculum", label: ext.nav8.educatorsSub.teaching },
        { href: "/educators#resources", label: ext.nav8.educatorsSub.lessonPlans },
        { href: "/educators#faq", label: t.educatorsPage.faqTitle },
        { href: "/educators#join", label: ext.nav8.educatorsSub.schoolNetwork },
      ],
    },
    {
      key: "ai",
      href: "/toolkit",
      label: ext.nav8.aiTools,
      matchPrefixes: ["/toolkit"],
      items: [
        { href: "/toolkit#ai-tool", label: ext.nav8.aiSub.awareness },
        { href: "/toolkit#roadmap", label: "🛡️ Responsible AI Lab (A–F)" },
        { href: "/toolkit#downloads", label: t.toolkitPage.downloadsLabel },
        { href: "/legal/ai-transparency", label: "🤖 AI Transparency Policy" },
      ],
    },
    {
      key: "community",
      href: "/community",
      label: ext.nav8.community,
      matchPrefixes: ["/community"],
      items: [
        { href: "/community/pacts", label: ext.nav8.communitySub.pact },
        { href: "/community#actions", label: ext.nav8.communitySub.actions },
        { href: "/community#get-involved", label: ext.nav8.communitySub.getInvolved },
      ],
    },
    {
      key: "resources",
      href: "/resources",
      label: ext.nav8.resources,
      matchPrefixes: ["/resources", "/research", "/policy", "/help-centre", "/p", "/legal", "/accessibility"],
      items: [
        { href: "/resources", label: ext.nav8.resourcesSub.library },
        { href: "/research", label: ext.nav8.resourcesSub.research },
        {
          href: "/research#good-practices",
          label: { en: "Good Practices", pl: "Dobre praktyki", ro: "Bune practici", cs: "Dobrá praxe", et: "Head tavad" }[locale],
        },
        { href: "/policy", label: ext.nav8.resourcesSub.policy },
        { href: "/policy#eu-rights", label: ext.nav8.resourcesSub.euRights },
        { href: "/help-centre", label: ext.nav8.resourcesSub.helpCentre },
      ],
    },
    {
      key: "media",
      href: "/news",
      label: ext.nav8.media,
      matchPrefixes: ["/news"],
      items: [
        { href: "/news", label: ext.nav8.mediaSub.news },
        { href: "/news#newsletter", label: ext.nav8.mediaSub.newsletters },
        { href: "/news#podcast", label: ext.nav8.mediaSub.podcasts },
        { href: "/news#events", label: ext.nav8.mediaSub.events },
      ],
    },
  ];

  const isPillarActive = (p: NavPillar) => {
    if (p.key === "home") return pathname === "/";
    return p.matchPrefixes.some((prefix) => pathname === prefix || pathname.startsWith(prefix + "/"));
  };

  return (
    <>
      {/* EU Co-funding Banner */}
      <div
        style={{
          background: "rgb(0,51,153)",
          color: "white",
          fontSize: "0.76rem",
          textAlign: "center",
          padding: "0.38rem 1rem",
          fontWeight: 500,
          letterSpacing: "0.02em",
        }}
        role="region"
        aria-label="EU funding information"
      >
        🇪🇺 {t.euBar}
      </div>

      <header
        ref={navRef}
        style={{
          background: "rgba(255,255,255,0.98)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgb(var(--color-border))",
          position: "sticky",
          top: 0,
          zIndex: 100,
          boxShadow: "0 1px 8px rgba(0,0,0,0.05)",
        }}
      >
        <nav
          className="container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "68px",
            gap: "0.5rem",
          }}
          aria-label="Main navigation"
        >
          {/* Preserved SpeakUP Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", textDecoration: "none", flexShrink: 0 }}>
            <img
              src="/speakup-logo.svg"
              alt="SpeakUP against Hate"
              style={{ height: "40px", width: "auto", objectFit: "contain" }}
            />
          </Link>

          {/* Desktop 8-Pillar Navigation */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.1rem" }} className="desktop-nav">
            {pillars.map((p) => {
              const active = isPillarActive(p);
              const expanded = openDropdown === p.key;
              return (
                <div
                  key={p.key}
                  style={{ position: "relative" }}
                  onMouseEnter={() => p.items && setOpenDropdown(p.key)}
                  onMouseLeave={() => p.items && setOpenDropdown(null)}
                >
                  <div style={{ display: "inline-flex", alignItems: "center" }}>
                    <Link
                      href={p.href}
                      aria-current={active ? "page" : undefined}
                      style={{
                        padding: p.items ? "0.4rem 0.35rem 0.4rem 0.68rem" : "0.4rem 0.68rem",
                        borderRadius: p.items ? "999px 0 0 999px" : "999px",
                        fontSize: "0.82rem",
                        fontWeight: active ? 700 : 500,
                        color: active ? "rgb(13,110,253)" : "rgb(var(--color-text))",
                        background: active ? "rgba(13,110,253,0.08)" : "transparent",
                        textDecoration: "none",
                        whiteSpace: "nowrap",
                        transition: "all 0.15s",
                      }}
                    >
                      {p.label}
                    </Link>
                    {p.items && (
                      <button
                        type="button"
                        aria-label={`${p.label} submenu`}
                        aria-haspopup="true"
                        aria-expanded={expanded}
                        onClick={() => setOpenDropdown(expanded ? null : p.key)}
                        style={{
                          padding: "0.4rem 0.48rem 0.4rem 0.15rem",
                          borderRadius: "0 999px 999px 0",
                          border: "none",
                          background: active ? "rgba(13,110,253,0.08)" : "transparent",
                          color: active ? "rgb(13,110,253)" : "rgb(var(--color-text-muted))",
                          cursor: "pointer",
                          fontSize: "0.68rem",
                          lineHeight: 1,
                        }}
                      >
                        ▾
                      </button>
                    )}
                  </div>

                  {p.items && expanded && (
                    <div
                      role="menu"
                      style={{
                        position: "absolute",
                        top: "100%",
                        left: 0,
                        paddingTop: "0.35rem",
                        minWidth: "240px",
                        zIndex: 200,
                      }}
                    >
                      <div
                        style={{
                          background: "white",
                          border: "1px solid rgb(var(--color-border))",
                          borderRadius: "var(--radius-md)",
                          boxShadow: "var(--shadow-lg)",
                          padding: "0.4rem",
                          display: "flex",
                          flexDirection: "column",
                          gap: "0.15rem",
                        }}
                      >
                        {p.items.map((sub) => (
                          <Link
                            key={sub.href + sub.label}
                            href={sub.href}
                            role="menuitem"
                            onClick={() => setOpenDropdown(null)}
                            style={{
                              padding: "0.52rem 0.75rem",
                              borderRadius: "8px",
                              fontSize: "0.82rem",
                              fontWeight: 500,
                              color: "rgb(var(--color-text))",
                              textDecoration: "none",
                              transition: "background 0.15s, color 0.15s",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = "rgba(13,110,253,0.08)";
                              e.currentTarget.style.color = "rgb(13,110,253)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = "transparent";
                              e.currentTarget.style.color = "rgb(var(--color-text))";
                            }}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Controls: Search + Accessibility + ISO Language Selector */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", flexShrink: 0 }}>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={ext.nav8.searchBtn}
              title={`${ext.nav8.searchBtn} (Ctrl+K)`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.3rem",
                background: "rgb(var(--color-surface-2))",
                color: "rgb(var(--color-text))",
                border: "1px solid rgb(var(--color-border))",
                borderRadius: "999px",
                padding: "0.36rem 0.72rem",
                fontSize: "0.78rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              🔍 <span className="nav-utility-label">{ext.nav8.searchBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                const btn = document.querySelector(".wk-a11y-fab") as HTMLElement | null;
                if (btn) btn.click();
              }}
              aria-label={ext.nav8.accessibilityBtn}
              title={`${ext.nav8.accessibilityBtn} (Alt+A)`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.3rem",
                background: "rgba(13,110,253,0.08)",
                color: "rgb(13,110,253)",
                border: "1px solid rgba(13,110,253,0.25)",
                borderRadius: "999px",
                padding: "0.36rem 0.72rem",
                fontSize: "0.78rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              ♿ <span className="nav-utility-label">{ext.nav8.accessibilityBtn}</span>
            </button>

            <select
              aria-label="Select language"
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              style={{
                background: "rgb(var(--color-surface-2))",
                border: "1.5px solid rgb(var(--color-border))",
                borderRadius: "999px",
                padding: "0.36rem 0.65rem",
                fontSize: "0.78rem",
                fontWeight: 700,
                cursor: "pointer",
                color: "rgb(var(--color-text))",
              }}
            >
              {(Object.entries(localeNames) as [Locale, string][]).map(([code, name]) => (
                <option key={code} value={code}>
                  {name}
                </option>
              ))}
            </select>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              className="mobile-menu-btn"
              style={{
                display: "none",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "0.45rem",
                fontSize: "1.35rem",
                color: "rgb(var(--color-text))",
              }}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div
            style={{
              borderTop: "1px solid rgb(var(--color-border))",
              padding: "1rem 1.25rem 1.5rem",
              background: "white",
              maxHeight: "calc(100dvh - 100px)",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: "0.35rem",
            }}
          >
            {pillars.map((p) => {
              const active = isPillarActive(p);
              return (
                <div key={p.key} style={{ borderBottom: "1px solid rgba(226,232,240,0.6)", paddingBottom: "0.35rem" }}>
                  <Link
                    href={p.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    style={{
                      padding: "0.55rem 0.75rem",
                      borderRadius: "var(--radius-sm)",
                      fontWeight: 700,
                      fontSize: "0.95rem",
                      color: active ? "rgb(13,110,253)" : "rgb(var(--color-text))",
                      background: active ? "rgba(13,110,253,0.08)" : "transparent",
                      textDecoration: "none",
                      display: "block",
                    }}
                  >
                    {p.label}
                  </Link>
                  {p.items && (
                    <div style={{ paddingLeft: "1rem", display: "flex", flexDirection: "column", gap: "0.15rem", marginTop: "0.2rem" }}>
                      {p.items.map((sub) => (
                        <Link
                          key={sub.href + sub.label}
                          href={sub.href}
                          onClick={() => setMenuOpen(false)}
                          style={{
                            padding: "0.35rem 0.65rem",
                            fontSize: "0.83rem",
                            color: "rgb(var(--color-text-muted))",
                            textDecoration: "none",
                          }}
                        >
                          • {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", padding: "0.6rem 0.5rem" }}>
              {(Object.entries(localeNames) as [Locale, string][]).map(([code, name]) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  style={{
                    padding: "0.35rem 0.75rem",
                    borderRadius: "999px",
                    border: "1.5px solid",
                    borderColor: locale === code ? "rgb(13,110,253)" : "rgb(var(--color-border))",
                    background: locale === code ? "rgba(13,110,253,0.08)" : "transparent",
                    color: locale === code ? "rgb(13,110,253)" : "rgb(var(--color-text-muted))",
                    fontWeight: 700,
                    fontSize: "0.78rem",
                    cursor: "pointer",
                  }}
                >
                  {name}
                </button>
              ))}
            </div>

            <Link
              href="/learn"
              onClick={() => setMenuOpen(false)}
              className="btn btn-primary"
              style={{ marginTop: "0.25rem", justifyContent: "center" }}
            >
              {t.nav.startLearning}
            </Link>
          </div>
        )}

        <style>{`
          @media (max-width: 1120px) {
            .desktop-nav { display: none !important; }
            .mobile-menu-btn { display: block !important; }
          }
          @media (max-width: 640px) {
            .nav-utility-label { display: none !important; }
          }
        `}</style>
      </header>

      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
