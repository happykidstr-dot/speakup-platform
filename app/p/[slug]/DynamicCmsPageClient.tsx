"use client";
import { useEffect, useState } from "react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import Breadcrumbs from "../../../components/Breadcrumbs";
import { DynamicBlockRenderer } from "../../../components/DynamicBlockRenderer";
import { useLanguage } from "../../../contexts/LanguageContext";
import type { CmsPageRecord } from "../../../lib/server/types";
import Link from "next/link";

export default function DynamicCmsPageClient({ slug }: { slug: string }) {
  const { locale, ext } = useLanguage();
  const [page, setPage] = useState<CmsPageRecord | null>(null);
  const [isFallback, setIsFallback] = useState(false);
  const [availableLocales, setAvailableLocales] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`/api/public/hub/?slug=${encodeURIComponent(slug)}&locale=${encodeURIComponent(locale)}`)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        setPage(data.page || null);
        setIsFallback(Boolean(data.isFallbackToEnglish));
        setAvailableLocales(data.availableLocales || []);
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug, locale]);

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: page?.title || slug }]} />
      <main id="main-content" tabIndex={-1} className="section">
        <div className="container">
          {loading ? (
            <div style={{ padding: "3rem", textAlign: "center", color: "rgb(var(--color-text-muted))" }}>
              Loading verified page content...
            </div>
          ) : !page ? (
            <div className="card" style={{ padding: "3rem 2rem", textAlign: "center" }}>
              <h1 style={{ fontSize: "1.8rem", marginBottom: "0.75rem" }}>Unpublished or Unknown Page</h1>
              <p style={{ color: "rgb(var(--color-text-muted))", marginBottom: "1.5rem" }}>
                Only verified pages with <strong>Published</strong> status are publicly visible on SpeakUP against Hate.
              </p>
              <Link href="/" className="btn btn-primary">
                🏠 {ext.common.home}
              </Link>
            </div>
          ) : (
            <>
              {/* MP-05 Section 4: Explicit English Fallback Banner — Never Silently Mix Languages */}
              {isFallback && locale !== "en" && (
                <div
                  role="status"
                  style={{
                    background: "rgba(245,158,11,0.12)",
                    border: "1px solid rgba(245,158,11,0.35)",
                    borderRadius: "var(--radius-md)",
                    padding: "0.9rem 1.25rem",
                    marginBottom: "1.5rem",
                    fontSize: "0.86rem",
                  }}
                >
                  🌐 <strong>Language Availability Notice:</strong> A verified <code>{locale.toUpperCase()}</code> translation of this page is not yet published (available published editions: {availableLocales.map((l) => l.toUpperCase()).join(", ")}). Showing the approved <strong>English (EN)</strong> reference edition.
                </div>
              )}

              <div lang={page.locale}>
                <div style={{ marginBottom: "2rem" }}>
                  <h1 style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", marginBottom: "0.5rem" }}>{page.title}</h1>
                  {page.summary && <p style={{ color: "rgb(var(--color-text-muted))", fontSize: "1.05rem" }}>{page.summary}</p>}
                </div>
                <DynamicBlockRenderer blocks={page.blocks} />
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
