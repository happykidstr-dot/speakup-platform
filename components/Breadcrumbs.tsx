"use client";
import Link from "next/link";
import { useLanguage } from "../contexts/LanguageContext";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const { ext } = useLanguage();

  return (
    <nav
      aria-label="Breadcrumb"
      style={{
        background: "rgb(var(--color-surface-2))",
        borderBottom: "1px solid rgb(var(--color-border))",
        padding: "0.6rem 0",
        fontSize: "0.8rem",
      }}
    >
      <div className="container">
        <ol
          style={{
            listStyle: "none",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "0.45rem",
            margin: 0,
            padding: 0,
          }}
        >
          <li>
            <Link
              href="/"
              style={{
                color: "rgb(var(--color-text-muted))",
                fontWeight: 500,
                textDecoration: "none",
              }}
            >
              🏠 {ext.common.home}
            </Link>
          </li>
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={idx} style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
                <span aria-hidden="true" style={{ color: "rgb(var(--color-border))" }}>›</span>
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    style={{
                      color: "rgb(var(--color-text-muted))",
                      fontWeight: 500,
                      textDecoration: "none",
                    }}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    style={{
                      color: "rgb(var(--color-text))",
                      fontWeight: 700,
                    }}
                  >
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
