"use client";
import React from "react";
import Link from "next/link";
import type { CmsBlock } from "../lib/server/types";
import { PROJECT_SETTINGS } from "../lib/projectSettings";

export function DynamicBlockRenderer({
  blocks,
  previewMode = false,
}: {
  blocks: CmsBlock[];
  previewMode?: boolean;
}) {
  const visibleBlocks = blocks
    .filter((b) => b.visible && (previewMode || b.status === "Published" || b.status === "Approved"))
    .sort((a, b) => a.order - b.order);

  if (visibleBlocks.length === 0) {
    return (
      <div style={{ padding: "2rem", textAlign: "center", color: "rgb(var(--color-text-muted))", border: "1px dashed rgb(var(--color-border))", borderRadius: "var(--radius-md)" }}>
        No published blocks to display yet.
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
      {visibleBlocks.map((b) => {
        switch (b.type) {
          case "hero_banner":
            return (
              <section
                key={b.id}
                aria-label={b.a11yAriaLabel || b.heading || "Hero section"}
                style={{
                  background: "linear-gradient(135deg, rgb(0,51,153), rgb(13,110,253))",
                  color: "white",
                  padding: "3rem 2rem",
                  borderRadius: "var(--radius-lg)",
                }}
              >
                {b.heading && <h2 style={{ color: "white", marginBottom: "0.75rem" }}>{b.heading}</h2>}
                {b.subheading && <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "1.05rem", maxWidth: "680px", marginBottom: b.ctaLabel ? "1.5rem" : 0 }}>{b.subheading}</p>}
                {b.ctaLabel && b.ctaHref && (
                  <Link href={b.ctaHref} className="btn btn-accent">
                    {b.ctaLabel}
                  </Link>
                )}
              </section>
            );

          case "quote":
          case "testimonials":
            return (
              <blockquote
                key={b.id}
                style={{
                  background: "rgb(var(--color-surface-2))",
                  borderLeft: "4px solid rgb(13,110,253)",
                  padding: "1.5rem 2rem",
                  borderRadius: "var(--radius-md)",
                  fontStyle: "italic",
                }}
              >
                {b.body && <p style={{ fontSize: "1.05rem", marginBottom: "0.5rem" }}>&ldquo;{b.body}&rdquo;</p>}
                {b.heading && <footer style={{ fontSize: "0.85rem", fontWeight: 700, fontStyle: "normal" }}>— {b.heading}</footer>}
              </blockquote>
            );

          case "call_to_action":
            return (
              <div
                key={b.id}
                className="card"
                style={{
                  padding: "2rem",
                  textAlign: "center",
                  background: "rgba(13,110,253,0.05)",
                  border: "1px solid rgba(13,110,253,0.2)",
                }}
              >
                {b.heading && <h3 style={{ marginBottom: "0.5rem" }}>{b.heading}</h3>}
                {b.body && <p style={{ color: "rgb(var(--color-text-muted))", marginBottom: "1.25rem" }}>{b.body}</p>}
                {b.ctaLabel && b.ctaHref && (
                  <Link href={b.ctaHref} className="btn btn-primary">
                    {b.ctaLabel}
                  </Link>
                )}
              </div>
            );

          case "image":
          case "infographic":
            return (
              <figure key={b.id} className="card" style={{ padding: "1.25rem" }}>
                {b.mediaUrl && (
                  <img
                    src={b.mediaUrl}
                    alt={b.a11yAlt || b.heading || "Educational illustration"}
                    style={{ maxWidth: "100%", height: "auto", borderRadius: "var(--radius-sm)", display: "block", margin: "0 auto" }}
                  />
                )}
                {(b.heading || b.body) && (
                  <figcaption style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "rgb(var(--color-text-muted))", textAlign: "center" }}>
                    <strong>{b.heading}</strong> {b.body}
                  </figcaption>
                )}
              </figure>
            );

          case "eu_funding_acknowledgement":
            return (
              <div
                key={b.id}
                style={{
                  padding: "1.35rem 1.5rem",
                  background: "rgba(0,51,153,0.06)",
                  border: "1px solid rgba(0,51,153,0.22)",
                  borderRadius: "var(--radius-md)",
                  display: "flex",
                  gap: "1.25rem",
                  alignItems: "center",
                  flexWrap: "wrap",
                }}
              >
                <img src={PROJECT_SETTINGS.euVisibility.emblemPath} alt="Co-funded by the European Union" style={{ width: 96, height: "auto" }} />
                <div style={{ flex: 1, minWidth: 220 }}>
                  <div style={{ fontWeight: 800, color: "rgb(0,51,153)", fontSize: "0.9rem" }}>{b.heading || "Co-funded by the European Union"}</div>
                  <p style={{ fontSize: "0.8rem", color: "rgb(var(--color-text-muted))", margin: "0.25rem 0 0 0" }}>
                    {b.body || PROJECT_SETTINGS.euVisibility.officialDisclaimer.en}
                  </p>
                </div>
              </div>
            );

          case "partner_logos":
            return (
              <div key={b.id} className="card" style={{ padding: "1.75rem" }}>
                {b.heading && <h3 style={{ textAlign: "center", marginBottom: "1.25rem" }}>{b.heading}</h3>}
                <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", justifyContent: "center" }}>
                  {PROJECT_SETTINGS.partners.map((p) => (
                    <div key={p.id} style={{ padding: "0.65rem 1rem", border: "1px solid rgb(var(--color-border))", borderRadius: "10px", textAlign: "center" }}>
                      <div style={{ fontWeight: 700, fontSize: "0.88rem" }}>{p.flag} {p.shortName}</div>
                      <div style={{ fontSize: "0.72rem", color: "rgb(var(--color-text-muted))" }}>{p.countryCode} · PIC {p.pic}</div>
                    </div>
                  ))}
                </div>
              </div>
            );

          default:
            return (
              <section key={b.id} className="card" style={{ padding: "2rem" }} aria-label={b.a11yAriaLabel || b.heading}>
                <div style={{ fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase", color: "rgb(13,110,253)", marginBottom: "0.35rem" }}>
                  {b.type.replace(/_/g, " ")}
                </div>
                {b.heading && <h3 style={{ marginBottom: "0.75rem" }}>{b.heading}</h3>}
                {b.subheading && <p style={{ fontWeight: 600, color: "rgb(var(--color-text-muted))", marginBottom: "0.65rem" }}>{b.subheading}</p>}
                {b.body && (
                  <div style={{ whiteSpace: "pre-line", lineHeight: 1.75, color: "rgb(var(--color-text))" }}>
                    {b.body}
                  </div>
                )}
                {b.mediaUrl && (
                  <div style={{ marginTop: "1rem" }}>
                    <a href={b.mediaUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                      Open Attached Resource ↗
                    </a>
                  </div>
                )}
                {b.ctaLabel && b.ctaHref && (
                  <div style={{ marginTop: "1.1rem" }}>
                    <Link href={b.ctaHref} className="btn btn-primary btn-sm">
                      {b.ctaLabel}
                    </Link>
                  </div>
                )}
              </section>
            );
        }
      })}
    </div>
  );
}
