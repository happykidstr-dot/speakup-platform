"use client";
import { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import { useLanguage } from "../../contexts/LanguageContext";
import { PROJECT_SETTINGS } from "../../lib/projectSettings";

const contactReasonIcons = ["💬", "👩‍🏫", "🤝", "📰", "✍️", "🔧", "🛡️"];
const contactReasonValues = ["general", "educator", "partner", "media", "story", "technical", "safeguarding"];

export default function ContactPage() {
  const { t, locale } = useLanguage();
  const [form, setForm] = useState({
    name: "",
    email: "",
    organisation: "",
    country: "",
    reason: "general",
    message: "",
    consent: false,
  });
  const [dispatched, setDispatched] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activePartner, setActivePartner] = useState<number | null>(null);

  const targetEmail =
    form.reason === "safeguarding"
      ? PROJECT_SETTINGS.contacts.safeguardingEmail
      : form.reason === "media"
      ? PROJECT_SETTINGS.contacts.mediaEmail
      : PROJECT_SETTINGS.contacts.generalEmail;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const composePlainTextBody = () =>
    `Reason: ${form.reason}\n` +
    `Name: ${form.name}\n` +
    `Email: ${form.email}\n` +
    (form.organisation ? `Organisation: ${form.organisation}\n` : "") +
    (form.country ? `Country: ${form.country}\n` : "") +
    `\nMessage:\n${form.message}\n`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.reason || !form.message || !form.consent) return;
    const subject = encodeURIComponent(`[SpeakUP Contact — ${form.reason.toUpperCase()}] ${form.name}`);
    const body = encodeURIComponent(composePlainTextBody());
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
    setDispatched(true);
  };

  const handleCopyFallback = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${targetEmail}\n${composePlainTextBody()}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      /* ignore */
    }
  };

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: t.contactPage.title }]} />
      <main id="main-content" tabIndex={-1}>
        {/* Hero */}
        <section
          style={{
            background: "linear-gradient(135deg, rgb(10,15,35) 0%, rgb(0,51,153) 60%, rgb(13,110,253) 100%)",
            padding: "4.5rem 0 3.75rem",
            color: "white",
          }}
        >
          <div className="container">
            <span
              style={{
                display: "inline-flex",
                background: "rgba(255,204,0,0.15)",
                color: "rgb(255,204,0)",
                border: "1px solid rgba(255,204,0,0.3)",
                borderRadius: "999px",
                padding: "0.3rem 0.9rem",
                fontSize: "0.72rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                marginBottom: "1rem",
              }}
            >
              {t.contactPage.badge}
            </span>
            <h1 style={{ color: "white", marginBottom: "1rem" }}>{t.contactPage.title}</h1>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1.1rem", maxWidth: "540px", lineHeight: 1.7 }}>
              {t.contactPage.sub}
            </p>
          </div>
        </section>

        {/* Emergency / Safeguarding Non-Emergency Clarification Banner */}
        <div style={{ background: "rgba(239,68,68,0.08)", borderBottom: "1px solid rgba(239,68,68,0.2)", padding: "0.85rem 0" }}>
          <div className="container" style={{ fontSize: "0.83rem", color: "rgb(var(--color-text))" }}>
            🛡️ <strong>{PROJECT_SETTINGS.contacts.emergencyNotice}</strong>
          </div>
        </div>

        {/* Main Grid */}
        <section className="section">
          <div className="container">
            <div className="grid-contact-responsive">
              {/* Left Column — Direct Contact Channels & Consortium */}
              <div>
                <h2 style={{ fontSize: "1.25rem", marginBottom: "1.25rem" }}>{t.contactPage.quickContact}</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "2.5rem" }}>
                  {[
                    { icon: "📧", label: t.contactPage.general, value: PROJECT_SETTINGS.contacts.generalEmail, href: `mailto:${PROJECT_SETTINGS.contacts.generalEmail}` },
                    { icon: "📰", label: t.contactPage.mediaPress, value: PROJECT_SETTINGS.contacts.mediaEmail, href: `mailto:${PROJECT_SETTINGS.contacts.mediaEmail}` },
                    { icon: "🛡️", label: t.contactPage.safeguardingLabel, value: PROJECT_SETTINGS.contacts.safeguardingEmail, href: `mailto:${PROJECT_SETTINGS.contacts.safeguardingEmail}` },
                  ].map((c) => (
                    <a
                      key={c.label}
                      href={c.href}
                      className="card"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1rem",
                        padding: "1rem 1.25rem",
                        textDecoration: "none",
                        color: "rgb(var(--color-text))",
                      }}
                    >
                      <span style={{ fontSize: "1.45rem" }} aria-hidden="true">{c.icon}</span>
                      <div>
                        <div style={{ fontSize: "0.72rem", color: "rgb(var(--color-text-muted))", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                          {c.label}
                        </div>
                        <div style={{ fontWeight: 600, fontSize: "0.88rem", color: "rgb(13,110,253)", wordBreak: "break-all" }}>
                          {c.value}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Partner Contacts Accordion */}
                <h3 style={{ marginBottom: "0.75rem", fontSize: "1rem" }}>{t.contactPage.contactPartner}</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {PROJECT_SETTINGS.partners.map((p, i) => {
                    const expanded = activePartner === i;
                    return (
                      <div key={p.id}>
                        <button
                          type="button"
                          aria-expanded={expanded}
                          onClick={() => setActivePartner(expanded ? null : i)}
                          style={{
                            width: "100%",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            padding: "0.75rem 1rem",
                            borderRadius: "var(--radius-md)",
                            background: expanded ? "rgba(13,110,253,0.06)" : "rgb(var(--color-surface-2))",
                            border: `1px solid ${expanded ? "rgba(13,110,253,0.3)" : "rgb(var(--color-border))"}`,
                            cursor: "pointer",
                          }}
                        >
                          <div style={{ textAlign: "left" }}>
                            <div style={{ fontWeight: 700, fontSize: "0.85rem", color: "rgb(var(--color-text))" }}>
                              {p.shortName} {p.role === "Coordinator" ? `(${t.aboutPage.coordinatorLabel})` : ""}
                            </div>
                            <div style={{ fontSize: "0.72rem", color: "rgb(var(--color-text-muted))" }}>
                              {p.countryName[locale]} {p.flag} · PIC {p.pic}
                            </div>
                          </div>
                          <span
                            aria-hidden="true"
                            style={{
                              color: "rgb(13,110,253)",
                              fontSize: "1rem",
                              transform: expanded ? "rotate(45deg)" : "none",
                              transition: "transform 0.2s",
                            }}
                          >
                            +
                          </span>
                        </button>
                        {expanded && (
                          <div
                            style={{
                              padding: "0.75rem 1rem",
                              background: "rgba(13,110,253,0.04)",
                              border: "1px solid rgba(13,110,253,0.15)",
                              borderTop: "none",
                              borderRadius: "0 0 var(--radius-md) var(--radius-md)",
                            }}
                          >
                            <a href={`mailto:${p.contactEmail}`} style={{ fontSize: "0.83rem", color: "rgb(13,110,253)", fontWeight: 600 }}>
                              📧 {p.contactEmail}
                            </a>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column — Transparent Direct Email Composer (Zero Silent Message Loss) */}
              <div>
                {dispatched ? (
                  <div
                    style={{
                      background: "rgba(16,185,129,0.06)",
                      border: "2px solid rgba(16,185,129,0.28)",
                      borderRadius: "var(--radius-xl)",
                      padding: "3rem 2rem",
                      textAlign: "center",
                    }}
                  >
                    <div style={{ fontSize: "3.5rem", marginBottom: "0.85rem" }} aria-hidden="true">📨</div>
                    <h2 style={{ color: "rgb(5,150,105)", marginBottom: "0.65rem" }}>Email Client Opened</h2>
                    <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.7, marginBottom: "1.25rem", fontSize: "0.92rem" }}>
                      Your pre-addressed message to <strong>{targetEmail}</strong> has been prepared in your email app. Please click <strong>Send</strong> in your email client to complete delivery, or copy the message below if you use webmail.
                    </p>
                    <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
                      <button type="button" onClick={handleCopyFallback} className="btn btn-outline">
                        {copied ? "✓ Copied to Clipboard" : "📋 Copy Message & Recipient"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDispatched(false)}
                        className="btn btn-primary"
                      >
                        Edit Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    style={{
                      background: "white",
                      border: "1px solid rgb(var(--color-border))",
                      borderRadius: "var(--radius-xl)",
                      padding: "2.25rem",
                      boxShadow: "var(--shadow-md)",
                    }}
                  >
                    <h2 style={{ marginBottom: "0.4rem" }}>{t.contactPage.sendMessage}</h2>
                    <p style={{ color: "rgb(var(--color-text-muted))", fontSize: "0.85rem", marginBottom: "1.5rem" }}>
                      {t.contactPage.formRequired} Do not include sensitive personal details of minors or third parties.
                    </p>

                    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                      <div className="grid-2col-responsive" style={{ gap: "1rem" }}>
                        <div>
                          <label htmlFor="contact-name" style={{ display: "block", fontWeight: 600, fontSize: "0.82rem", marginBottom: "0.35rem" }}>
                            {t.contactPage.nameLabel}
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            name="name"
                            placeholder={t.contactPage.namePlaceholder}
                            value={form.name}
                            onChange={handleChange}
                            required
                            style={{
                              width: "100%",
                              padding: "0.65rem 0.9rem",
                              border: "1.5px solid rgb(var(--color-border))",
                              borderRadius: "var(--radius-md)",
                              fontSize: "0.88rem",
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="contact-email" style={{ display: "block", fontWeight: 600, fontSize: "0.82rem", marginBottom: "0.35rem" }}>
                            {t.contactPage.emailLabel}
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            name="email"
                            placeholder="you@example.eu"
                            value={form.email}
                            onChange={handleChange}
                            required
                            style={{
                              width: "100%",
                              padding: "0.65rem 0.9rem",
                              border: "1.5px solid rgb(var(--color-border))",
                              borderRadius: "var(--radius-md)",
                              fontSize: "0.88rem",
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid-2col-responsive" style={{ gap: "1rem" }}>
                        <div>
                          <label htmlFor="contact-org" style={{ display: "block", fontWeight: 600, fontSize: "0.82rem", marginBottom: "0.35rem" }}>
                            {t.contactPage.orgLabel}
                          </label>
                          <input
                            id="contact-org"
                            type="text"
                            name="organisation"
                            placeholder={t.contactPage.orgPlaceholder}
                            value={form.organisation}
                            onChange={handleChange}
                            style={{
                              width: "100%",
                              padding: "0.65rem 0.9rem",
                              border: "1.5px solid rgb(var(--color-border))",
                              borderRadius: "var(--radius-md)",
                              fontSize: "0.88rem",
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="contact-country" style={{ display: "block", fontWeight: 600, fontSize: "0.82rem", marginBottom: "0.35rem" }}>
                            {t.contactPage.countryLabel}
                          </label>
                          <select
                            id="contact-country"
                            name="country"
                            value={form.country}
                            onChange={handleChange}
                            style={{
                              width: "100%",
                              padding: "0.65rem 0.9rem",
                              border: "1.5px solid rgb(var(--color-border))",
                              borderRadius: "var(--radius-md)",
                              fontSize: "0.88rem",
                              background: "white",
                            }}
                          >
                            <option value="">{t.contactPage.selectCountry}</option>
                            {["Poland", "Estonia", "Czechia", "Romania", "Other EU / EEA Country"].map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <div style={{ fontWeight: 600, fontSize: "0.82rem", marginBottom: "0.5rem" }}>{t.contactPage.reasonLabel}</div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                          {contactReasonValues.map((val, i) => (
                            <button
                              key={val}
                              type="button"
                              aria-pressed={form.reason === val}
                              onClick={() => setForm((p) => ({ ...p, reason: val }))}
                              style={{
                                padding: "0.45rem 0.9rem",
                                borderRadius: "999px",
                                border: "1.5px solid",
                                borderColor: form.reason === val ? "rgb(13,110,253)" : "rgb(var(--color-border))",
                                background: form.reason === val ? "rgba(13,110,253,0.08)" : "white",
                                color: form.reason === val ? "rgb(13,110,253)" : "rgb(var(--color-text-muted))",
                                fontWeight: 600,
                                fontSize: "0.78rem",
                                cursor: "pointer",
                              }}
                            >
                              {contactReasonIcons[i]} {t.contactPage.reasons[i]}
                            </button>
                          ))}
                        </div>
                      </div>

                      {form.reason === "safeguarding" && (
                        <div
                          style={{
                            background: "rgba(239,68,68,0.06)",
                            border: "1px solid rgba(239,68,68,0.25)",
                            borderRadius: "var(--radius-md)",
                            padding: "1rem",
                            fontSize: "0.82rem",
                            color: "rgb(var(--color-text))",
                            lineHeight: 1.6,
                          }}
                        >
                          {t.contactPage.safeguardingNote} (EU Emergency: <strong>112</strong> · Child Helpline: <strong>116 111</strong>)
                        </div>
                      )}

                      <div>
                        <label htmlFor="contact-message" style={{ display: "block", fontWeight: 600, fontSize: "0.82rem", marginBottom: "0.35rem" }}>
                          {t.contactPage.messageLabel}
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          placeholder={t.contactPage.msgPlaceholder}
                          value={form.message}
                          onChange={handleChange}
                          required
                          rows={5}
                          style={{
                            width: "100%",
                            padding: "0.75rem 0.9rem",
                            border: "1.5px solid rgb(var(--color-border))",
                            borderRadius: "var(--radius-md)",
                            fontSize: "0.88rem",
                            resize: "vertical",
                            lineHeight: 1.6,
                          }}
                        />
                      </div>

                      <label style={{ display: "flex", alignItems: "flex-start", gap: "0.65rem", cursor: "pointer" }}>
                        <input
                          type="checkbox"
                          name="consent"
                          checked={form.consent}
                          onChange={handleChange}
                          required
                          style={{ marginTop: "0.2rem", accentColor: "rgb(13,110,253)", width: 16, height: 16, flexShrink: 0 }}
                        />
                        <span style={{ fontSize: "0.78rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.6 }}>
                          {t.contactPage.consentLabel}
                        </span>
                      </label>

                      <button
                        type="submit"
                        disabled={!form.consent}
                        style={{
                          background: "linear-gradient(135deg, rgb(0,51,153), rgb(13,110,253))",
                          color: "white",
                          border: "none",
                          borderRadius: "999px",
                          padding: "0.9rem 2rem",
                          fontSize: "0.98rem",
                          fontWeight: 700,
                          cursor: !form.consent ? "not-allowed" : "pointer",
                          opacity: !form.consent ? 0.6 : 1,
                        }}
                      >
                        {t.contactPage.send} ({targetEmail})
                      </button>

                      <p style={{ fontSize: "0.75rem", color: "rgb(var(--color-text-muted))", textAlign: "center", margin: 0 }}>
                        {t.contactPage.gdprNote}
                      </p>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
