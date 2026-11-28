"use client";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import Link from "next/link";
import { useLanguage } from "../../contexts/LanguageContext";
import { PROJECT_SETTINGS } from "../../lib/projectSettings";
import type { EventRecord, NewsletterRecord, PodcastRecord } from "../../lib/server/types";

type MediaChannel = "all" | "news" | "newsletters" | "podcasts" | "events" | "press";

interface MediaEntry {
  id: string;
  channel: Exclude<MediaChannel, "all">;
  wp: string;
  statusKey: "statusPublished" | "statusInPrep" | "statusScheduled";
  tagColor: string;
  title: string;
  desc: string;
  ctaHref: string;
  ctaLabel: string;
  transcript?: string;
}

export default function NewsPage() {
  const { ext, locale } = useLanguage();
  const [selectedChannel, setSelectedChannel] = useState<MediaChannel>("all");
  const [subEmail, setSubEmail] = useState("");
  const [subConsent, setSubConsent] = useState(false);
  const [subMode, setSubMode] = useState<"subscribe" | "unsubscribe">("subscribe");
  const [subResult, setSubResult] = useState<string | null>(null);
  const [openTranscriptId, setOpenTranscriptId] = useState<string | null>(null);

  const [liveNewsletters, setLiveNewsletters] = useState<NewsletterRecord[]>([]);
  const [livePodcasts, setLivePodcasts] = useState<PodcastRecord[]>([]);
  const [liveEvents, setLiveEvents] = useState<EventRecord[]>([]);

  useEffect(() => {
    fetch("/api/public/hub")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        if (Array.isArray(data.publishedNewsletters)) setLiveNewsletters(data.publishedNewsletters);
        if (Array.isArray(data.publishedPodcasts)) setLivePodcasts(data.publishedPodcasts);
        if (Array.isArray(data.publicEvents)) setLiveEvents(data.publicEvents);
      })
      .catch(() => {});
  }, []);

  const baseMediaItems: MediaEntry[] = [
    {
      id: "wp1-digital-hub-architecture",
      channel: "news",
      wp: "WP1 / WP6",
      statusKey: "statusPublished",
      tagColor: "rgb(13,110,253)",
      title: "SpeakUP Digital Platform & Multilingual Hub Architecture Established",
      desc: "Official project web presence configured across English, Polish, Romanian, Czech, and Estonian for the CERV-funded SpeakUP against Hate consortium (4 partner countries, 5 partners).",
      ctaHref: "/about",
      ctaLabel: "Project Overview →",
    },
    ...(liveNewsletters.length === 0
      ? [
          {
            id: "wp6-newsletter-issue-1",
            channel: "newsletters" as const,
            wp: "WP6",
            statusKey: "statusInPrep" as const,
            tagColor: "rgb(16,185,129)",
            title: "SpeakUP Newsletter — Issue #1 (Editorial & Multilingual Template Ready)",
            desc: "The inaugural SpeakUP consortium briefing covering project objectives, WP2 baseline research scope, and partner introductions is in preparation. No fabricated back-issues are displayed.",
            ctaHref: "#newsletter",
            ctaLabel: "Pre-Register for Issue #1 →",
          },
        ]
      : liveNewsletters.map((nl) => ({
          id: nl.id,
          channel: "newsletters" as const,
          wp: `WP6 · Issue #${nl.issueNumber}`,
          statusKey: "statusPublished" as const,
          tagColor: "rgb(16,185,129)",
          title: nl.title,
          desc: nl.summary,
          ctaHref: nl.pdfUrl || "#newsletter",
          ctaLabel: nl.pdfUrl ? "Download Issue PDF →" : "Subscribe for Updates →",
        }))),
    ...(livePodcasts.length === 0
      ? [
          {
            id: "wp6-podcast-episode-1",
            channel: "podcasts" as const,
            wp: "WP6",
            statusKey: "statusInPrep" as const,
            tagColor: "rgb(139,92,246)",
            title: "SpeakUP Expert Video & Audio Podcast — Episode #1 Infrastructure",
            desc: "Dedicated accessible podcast slot prepared with multilingual transcript and caption support for our first expert dialogue on countering online hate speech among European youth.",
            ctaHref: "/contact",
            ctaLabel: "Media & Speaker Enquiries →",
          },
        ]
      : livePodcasts.map((pod) => ({
          id: pod.id,
          channel: "podcasts" as const,
          wp: `WP6 · Episode #${pod.episodeNumber}`,
          statusKey: "statusPublished" as const,
          tagColor: "rgb(139,92,246)",
          title: `${pod.title} (${pod.durationLabel})`,
          desc: `${pod.description} — Guest: ${pod.guest}`,
          ctaHref: pod.mediaUrl || "#podcast",
          ctaLabel: pod.mediaUrl ? "Listen / Watch Episode →" : "Episode Details",
          transcript: pod.transcript,
        }))),
    ...(liveEvents.length === 0
      ? [
          {
            id: "wp5-wp6-events-calendar",
            channel: "events" as const,
            wp: "WP5 / WP6",
            statusKey: "statusScheduled" as const,
            tagColor: "rgb(245,158,11)",
            title: "Upcoming Dissemination Activities, Webinars & Educator Workshops",
            desc: "Confirmed public webinars, local youth workshops, and multiplier events across Poland, Estonia, Czechia, and Romania will be listed here with verified registration links and accessibility details.",
            ctaHref: "/educators#join",
            ctaLabel: "Join School & Educator Network →",
          },
        ]
      : liveEvents.map((ev) => ({
          id: ev.id,
          channel: "events" as const,
          wp: `${ev.eventType} · ${ev.country}`,
          statusKey: ev.status === "Published" ? ("statusPublished" as const) : ("statusScheduled" as const),
          tagColor: "rgb(245,158,11)",
          title: `${ev.title} (${ev.startDate})`,
          desc: `${ev.description} · Accessibility: ${ev.accessibilityInfo}`,
          ctaHref: ev.registrationUrl || "/contact",
          ctaLabel: ev.registrationUrl ? "Register for Event →" : "Event Enquiries →",
        }))),
    {
      id: "wp6-press-visibility-kit",
      channel: "press",
      wp: "WP6",
      statusKey: "statusPublished",
      tagColor: "rgb(0,51,153)",
      title: "EU CERV Visibility Guidelines, Official Disclaimer & Brand Identity",
      desc: `Official European Union co-funding acknowledgement (${PROJECT_SETTINGS.callIdentifier} · ${PROJECT_SETTINGS.grantAgreementNumber}), EACEA disclaimer across 5 languages, and open-licensing terms (${PROJECT_SETTINGS.licensing.educationalOutputsLicence}).`,
      ctaHref: "/about#consortium",
      ctaLabel: "View Consortium & EU Context →",
    },
  ];

  const filteredItems =
    selectedChannel === "all"
      ? baseMediaItems
      : baseMediaItems.filter((item) => item.channel === selectedChannel);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubResult(null);
    if (!subEmail) return;
    if (subMode === "subscribe" && !subConsent) return;

    try {
      const res = await fetch("/api/public/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: subMode === "subscribe" ? "newsletter_subscribe" : "newsletter_unsubscribe",
          email: subEmail,
          consent: subConsent,
          locale,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubResult(data.error || "Unable to process request.");
        return;
      }
      setSubResult(
        subMode === "subscribe"
          ? "✓ Subscription consent recorded (pending double opt-in confirmation when Issue #1 dispatches)."
          : "✓ Unsubscribe request processed — your address is marked unsubscribed."
      );
      setSubEmail("");
      setSubConsent(false);
    } catch {
      setSubResult("Network error — please try again.");
    }
  };

  const channels: { key: MediaChannel; label: string }[] = [
    { key: "all", label: ext.mediaCentre.tabs.all },
    { key: "news", label: ext.mediaCentre.tabs.news },
    { key: "newsletters", label: ext.mediaCentre.tabs.newsletters },
    { key: "podcasts", label: ext.mediaCentre.tabs.podcasts },
    { key: "events", label: ext.mediaCentre.tabs.events },
    { key: "press", label: ext.mediaCentre.tabs.press },
  ];

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: ext.nav8.media }]} />
      <main id="main-content" tabIndex={-1}>
        {/* Hero */}
        <section
          style={{
            padding: "4.5rem 0 3.5rem",
            background: "linear-gradient(135deg, rgb(0,51,153) 0%, rgb(13,80,200) 60%, rgb(60,130,255) 100%)",
            color: "white",
          }}
        >
          <div className="container">
            <span
              style={{
                display: "inline-block",
                background: "rgba(255,204,0,0.15)",
                color: "rgb(255,204,0)",
                border: "1px solid rgba(255,204,0,0.3)",
                borderRadius: "999px",
                padding: "0.3rem 0.9rem",
                fontSize: "0.75rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                marginBottom: "1rem",
              }}
            >
              {ext.mediaCentre.badge}
            </span>
            <h1 style={{ color: "white", fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "1rem" }}>
              {ext.mediaCentre.title}
            </h1>
            <p style={{ color: "rgba(255,255,255,0.86)", fontSize: "1.08rem", maxWidth: "650px", lineHeight: 1.7 }}>
              {ext.mediaCentre.sub}
            </p>
          </div>
        </section>

        {/* Content Integrity Notice */}
        <div style={{ background: "rgb(var(--color-surface-2))", borderBottom: "1px solid rgb(var(--color-border))", padding: "0.85rem 0" }}>
          <div className="container" style={{ fontSize: "0.82rem", color: "rgb(var(--color-text-muted))" }}>
            ℹ️ {ext.mediaCentre.honestNotice}
          </div>
        </div>

        {/* Channel Filter Tabs */}
        <section className="section" style={{ paddingBottom: "1.5rem" }}>
          <div className="container">
            <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", alignItems: "center" }}>
              <span style={{ fontWeight: 700, fontSize: "0.85rem", color: "rgb(var(--color-text-muted))", marginRight: "0.35rem" }}>
                {ext.mediaCentre.filterLabel}
              </span>
              {channels.map((ch) => {
                const isActive = selectedChannel === ch.key;
                return (
                  <button
                    key={ch.key}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedChannel(ch.key)}
                    style={{
                      padding: "0.48rem 1.15rem",
                      borderRadius: "999px",
                      fontSize: "0.84rem",
                      fontWeight: isActive ? 700 : 500,
                      cursor: "pointer",
                      border: isActive ? "2px solid rgb(13,110,253)" : "1px solid rgb(var(--color-border))",
                      background: isActive ? "rgba(13,110,253,0.1)" : "white",
                      color: isActive ? "rgb(13,110,253)" : "rgb(var(--color-text))",
                    }}
                  >
                    {ch.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Media Centre Cards */}
        <section id="podcast" className="section" style={{ paddingTop: "1rem" }}>
          <div id="events" className="container">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))", gap: "1.75rem" }}>
              {filteredItems.map((item) => {
                const isPublished = item.statusKey === "statusPublished";
                return (
                  <div
                    key={item.id}
                    className="card"
                    style={{ padding: "2rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
                  >
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", marginBottom: "1rem", flexWrap: "wrap" }}>
                        <span
                          style={{
                            background: item.tagColor + "15",
                            color: item.tagColor,
                            border: `1px solid ${item.tagColor}30`,
                            borderRadius: "999px",
                            padding: "0.2rem 0.75rem",
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            textTransform: "uppercase",
                          }}
                        >
                          {item.wp}
                        </span>
                        <span
                          style={{
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            padding: "0.18rem 0.65rem",
                            borderRadius: "999px",
                            background: isPublished ? "rgba(16,185,129,0.12)" : "rgba(245,158,11,0.14)",
                            color: isPublished ? "rgb(5,150,105)" : "rgb(180,83,9)",
                          }}
                        >
                          {ext.common[item.statusKey]}
                        </span>
                      </div>
                      <h2 style={{ fontSize: "1.15rem", marginBottom: "0.75rem", lineHeight: 1.4 }}>
                        {item.title}
                      </h2>
                      <p style={{ color: "rgb(var(--color-text-muted))", fontSize: "0.9rem", lineHeight: 1.65, marginBottom: "1.25rem" }}>
                        {item.desc}
                      </p>
                      {item.transcript && (
                        <div style={{ marginBottom: "1rem" }}>
                          <button
                            type="button"
                            onClick={() => setOpenTranscriptId(openTranscriptId === item.id ? null : item.id)}
                            className="btn btn-outline btn-sm"
                          >
                            📝 {openTranscriptId === item.id ? "Hide Transcript" : "Read Accessible Transcript"}
                          </button>
                          {openTranscriptId === item.id && (
                            <div style={{ marginTop: "0.65rem", padding: "0.85rem", background: "rgb(var(--color-surface-2))", borderRadius: "8px", fontSize: "0.82rem", lineHeight: 1.6 }}>
                              {item.transcript}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    <Link
                      href={item.ctaHref}
                      style={{
                        color: item.tagColor,
                        fontWeight: 700,
                        fontSize: "0.88rem",
                        textDecoration: "none",
                      }}
                    >
                      {item.ctaLabel}
                    </Link>
                  </div>
                );
              })}
            </div>

            {/* GDPR-Compliant Newsletter Pre-Registration & One-Click Unsubscribe */}
            <div
              id="newsletter"
              className="card"
              style={{
                marginTop: "3.5rem",
                padding: "2.75rem 2rem",
                background: "linear-gradient(135deg, rgba(13,110,253,0.06), rgba(255,204,0,0.08))",
                border: "1px solid rgba(13,110,253,0.18)",
                borderRadius: "var(--radius-lg)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
              }}
            >
              <span style={{ fontSize: "2.4rem", marginBottom: "0.75rem" }} aria-hidden="true">📩</span>
              <h2 style={{ fontSize: "1.45rem", marginBottom: "0.65rem" }}>{ext.mediaCentre.newsletterTitle}</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", maxWidth: "560px", marginBottom: "1.25rem", fontSize: "0.92rem" }}>
                {ext.mediaCentre.newsletterSub}
              </p>

              <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
                <button
                  type="button"
                  aria-pressed={subMode === "subscribe"}
                  onClick={() => { setSubMode("subscribe"); setSubResult(null); }}
                  className={subMode === "subscribe" ? "btn btn-primary btn-sm" : "btn btn-outline btn-sm"}
                >
                  Subscribe
                </button>
                <button
                  type="button"
                  aria-pressed={subMode === "unsubscribe"}
                  onClick={() => { setSubMode("unsubscribe"); setSubResult(null); }}
                  className={subMode === "unsubscribe" ? "btn btn-primary btn-sm" : "btn btn-outline btn-sm"}
                >
                  Unsubscribe
                </button>
              </div>

              <form
                onSubmit={handleNewsletterSubmit}
                style={{ display: "flex", flexDirection: "column", gap: "0.85rem", maxWidth: "480px", width: "100%" }}
              >
                <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap", justifyContent: "center" }}>
                  <input
                    type="email"
                    required
                    value={subEmail}
                    onChange={(e) => setSubEmail(e.target.value)}
                    placeholder={ext.mediaCentre.newsletterPlaceholder}
                    aria-label={ext.mediaCentre.newsletterPlaceholder}
                    style={{
                      flex: 1,
                      padding: "0.75rem 1.15rem",
                      borderRadius: "999px",
                      border: "1.5px solid rgb(var(--color-border))",
                      background: "white",
                      minWidth: "230px",
                      fontSize: "0.9rem",
                    }}
                  />
                  <button type="submit" className="btn btn-primary" style={{ padding: "0.75rem 1.4rem" }}>
                    {subMode === "subscribe" ? ext.mediaCentre.newsletterBtn : "Unsubscribe"}
                  </button>
                </div>

                {subMode === "subscribe" && (
                  <label style={{ display: "flex", alignItems: "flex-start", gap: "0.55rem", textAlign: "left", fontSize: "0.78rem", color: "rgb(var(--color-text-muted))", cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      required
                      checked={subConsent}
                      onChange={(e) => setSubConsent(e.target.checked)}
                      style={{ marginTop: "0.2rem", accentColor: "rgb(13,110,253)" }}
                    />
                    <span>{ext.mediaCentre.newsletterConsent}</span>
                  </label>
                )}

                {subResult && (
                  <p role="status" style={{ fontSize: "0.84rem", fontWeight: 600, color: "rgb(5,150,105)", margin: 0 }}>
                    {subResult}
                  </p>
                )}

                <p style={{ fontSize: "0.74rem", color: "rgb(var(--color-text-muted))", margin: 0 }}>
                  🔒 {ext.mediaCentre.newsletterPendingNote}
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
