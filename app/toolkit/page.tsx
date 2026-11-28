"use client";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import Link from "next/link";
import { useLanguage } from "../../contexts/LanguageContext";
import type { AiToolId } from "../../lib/server/types";

const downloadIcons = ["📘", "🏫", "🏢", "🎮"];
const scenarioColors = [
  "rgb(239,68,68)", "rgb(245,158,11)", "rgb(16,185,129)", "rgb(139,92,246)",
];

interface PublicAiToolInfo {
  id: AiToolId;
  code: string;
  name: string;
  desc: string;
  enabled: boolean;
  maxInputChars: number;
}

const DEFAULT_AI_TOOLS: PublicAiToolInfo[] = [
  { id: "awareness", code: "Tool A", name: "Hate Speech Awareness Coach", desc: "Educational breakdown distinguishing hate speech, coded dog whistles, harassment, and protected expression.", enabled: false, maxInputChars: 500 },
  { id: "counter_narrative", code: "Tool B", name: "Counter-Narrative Coach", desc: "Guided educational prompts helping learners craft respectful, human-rights-based counter-speech.", enabled: false, maxInputChars: 500 },
  { id: "safe_coach", code: "Tool C", name: "Safe Response Coach", desc: "Age-appropriate bystander safety guidance, documentation tips, and trusted support pathways.", enabled: false, maxInputChars: 500 },
  { id: "scenario_simulator", code: "Tool D", name: "Scenario Consequence Reflection", desc: "Controlled educational analysis exploring consequences of different online bystander choices.", enabled: false, maxInputChars: 500 },
  { id: "educator_assistant", code: "Tool E", name: "Educator Lesson Prompt Assistant", desc: "Structured 45-minute classroom discussion prompts and safeguarding checklists for teachers.", enabled: false, maxInputChars: 600 },
  { id: "learning_tutor", code: "Tool F", name: "SpeakUP Knowledge-Base Study Tutor", desc: "Grounded study companion referencing SpeakUP curriculum definitions and EU fundamental rights.", enabled: false, maxInputChars: 500 },
];

export default function ToolkitPage() {
  const { t, ext } = useLanguage();
  const [demoStep, setDemoStep] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const [aiTools, setAiTools] = useState<PublicAiToolInfo[]>(DEFAULT_AI_TOOLS);
  const [selectedToolId, setSelectedToolId] = useState<AiToolId>("awareness");
  const [aiInput, setAiInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiResponse, setAiResponse] = useState<{
    aiTransparencyNotice: string;
    guidance: { classificationLabel: string; explanation: string; safeNextSteps: string[]; humanRightsContext: string };
  } | null>(null);

  useEffect(() => {
    fetch("/api/public/hub")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data?.aiToolsPublicStatus)) {
          setAiTools((prev) =>
            prev.map((item) => {
              const live = data.aiToolsPublicStatus.find((x: { id: AiToolId }) => x.id === item.id);
              return live ? { ...item, enabled: live.enabled, maxInputChars: live.maxInputChars } : item;
            })
          );
        }
      })
      .catch(() => {});
  }, []);

  const selectedTool = aiTools.find((x) => x.id === selectedToolId) || aiTools[0];
  const currentScenario = t.toolkitPage.scenarios[demoStep];
  const currentColor = scenarioColors[demoStep];

  const handleRunAiCoach = async (e: React.FormEvent) => {
    e.preventDefault();
    setAiLoading(true);
    setAiError(null);
    setAiResponse(null);
    try {
      const res = await fetch("/api/ai/assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ toolId: selectedToolId, input: aiInput }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAiError(data.error || "Safety gate blocked this request.");
      } else {
        setAiResponse(data);
      }
    } catch {
      setAiError("Network error while contacting the Responsible AI gateway.");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <Breadcrumbs items={[{ label: ext.nav8.aiTools }]} />
      <main id="main-content" tabIndex={-1}>
        {/* Hero */}
        <section
          style={{
            background: "linear-gradient(135deg, rgb(20,10,40) 0%, rgb(60,20,120) 50%, rgb(100,40,200) 100%)",
            padding: "4.5rem 0 3.75rem",
            color: "white",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div className="container" style={{ position: "relative", zIndex: 1 }}>
            <span
              style={{
                display: "inline-flex",
                background: "rgba(139,92,246,0.2)",
                color: "rgb(216,180,254)",
                border: "1px solid rgba(139,92,246,0.45)",
                borderRadius: "999px",
                padding: "0.3rem 0.9rem",
                fontSize: "0.72rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                marginBottom: "1rem",
              }}
            >
              {t.toolkitPage.badge}
            </span>
            <h1 style={{ color: "white", marginBottom: "1rem", maxWidth: "680px" }}>
              {t.toolkitPage.title}
            </h1>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1.1rem", maxWidth: "590px", lineHeight: 1.7, marginBottom: "2rem" }}>
              {t.toolkitPage.sub}
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a
                href="#ai-tool"
                className="btn btn-lg"
                style={{
                  background: "rgba(139,92,246,0.95)",
                  color: "white",
                  border: "1px solid rgba(216,180,254,0.4)",
                }}
              >
                {t.toolkitPage.tryAIBtn}
              </a>
              <a
                href="#roadmap"
                className="btn btn-lg"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  color: "white",
                  border: "1px solid rgba(255,255,255,0.28)",
                }}
              >
                🛡️ Responsible AI Lab (Tools A–F)
              </a>
            </div>
          </div>
        </section>

        {/* Ethical & AI Transparency Notice */}
        <div
          style={{
            background: "rgba(245,158,11,0.08)",
            borderBottom: "1px solid rgba(245,158,11,0.25)",
            padding: "1rem 0",
          }}
        >
          <div className="container">
            <div style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", flexWrap: "wrap", justifyContent: "space-between" }}>
              <p style={{ fontSize: "0.85rem", color: "rgb(var(--color-text))", margin: 0, lineHeight: 1.6, maxWidth: "780px" }}>
                ⚠️ <strong>{t.toolkitPage.ethicalDisclaimer}</strong> Never enter real names, email addresses, phone numbers, or confidential incident details. Free-text AI tools remain disabled by default behind the Consortium Kill-Switch until coordinator activation.
              </p>
              <Link href="/legal/ai-transparency" style={{ fontSize: "0.82rem", fontWeight: 700, color: "rgb(109,40,217)" }}>
                AI Transparency Statement →
              </Link>
            </div>
          </div>
        </div>

        {/* Interactive Curated Educational Scenario Walkthrough (Always Safe & Offline) */}
        <section className="section" id="ai-tool">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "2.75rem" }}>
              <span
                style={{
                  display: "inline-flex",
                  background: "rgba(139,92,246,0.08)",
                  color: "rgb(109,40,217)",
                  border: "1px solid rgba(139,92,246,0.25)",
                  borderRadius: "999px",
                  padding: "0.3rem 0.9rem",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  marginBottom: "0.75rem",
                }}
              >
                {t.toolkitPage.demoLabel}
              </span>
              <h2>{t.toolkitPage.demoTitle}</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", maxWidth: "540px", margin: "0.75rem auto 0" }}>
                {t.toolkitPage.demoSub}
              </p>
            </div>

            <div style={{ maxWidth: "700px", margin: "0 auto" }}>
              <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem", justifyContent: "center" }}>
                {t.toolkitPage.scenarios.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`${t.toolkitPage.exampleOf} ${i + 1}`}
                    aria-pressed={i === demoStep}
                    onClick={() => {
                      setDemoStep(i);
                      setRevealed(false);
                    }}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      border: "2px solid",
                      borderColor: i === demoStep ? "rgb(139,92,246)" : "rgb(var(--color-border))",
                      background: i === demoStep ? "rgb(139,92,246)" : "white",
                      color: i === demoStep ? "white" : "rgb(var(--color-text-muted))",
                      fontWeight: 700,
                      fontSize: "0.85rem",
                      cursor: "pointer",
                    }}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <div
                style={{
                  background: "white",
                  border: "1px solid rgb(var(--color-border))",
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-md)",
                }}
              >
                <div
                  style={{
                    background: "linear-gradient(135deg, rgb(20,10,40), rgb(60,20,120))",
                    padding: "1rem 1.5rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    flexWrap: "wrap",
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "10px",
                      background: "rgba(139,92,246,0.3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.1rem",
                    }}
                    aria-hidden="true"
                  >
                    🤖
                  </div>
                  <div>
                    <div style={{ color: "white", fontWeight: 700, fontSize: "0.9rem" }}>{t.toolkitPage.aiToolHeader}</div>
                    <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.72rem" }}>{t.toolkitPage.aiToolSub}</div>
                  </div>
                  <div
                    style={{
                      marginLeft: "auto",
                      background: "rgba(255,204,0,0.18)",
                      color: "rgb(255,204,0)",
                      border: "1px solid rgba(255,204,0,0.35)",
                      borderRadius: "999px",
                      padding: "0.2rem 0.65rem",
                      fontSize: "0.68rem",
                      fontWeight: 700,
                    }}
                  >
                    ● CURATED WALKTHROUGH
                  </div>
                </div>

                <div style={{ padding: "2rem" }}>
                  <div
                    style={{
                      background: "rgb(var(--color-surface-2))",
                      borderRadius: "var(--radius-md)",
                      padding: "1.25rem",
                      marginBottom: "1.5rem",
                      borderLeft: "4px solid rgb(var(--color-border))",
                    }}
                  >
                    <div style={{ fontSize: "0.72rem", color: "rgb(var(--color-text-muted))", fontWeight: 700, marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      {t.toolkitPage.exampleOf} {demoStep + 1} / {t.toolkitPage.scenarios.length} (Educational Sample)
                    </div>
                    <p style={{ fontSize: "1rem", lineHeight: 1.6, color: "rgb(var(--color-text))", margin: 0, fontStyle: "italic" }}>
                      &quot;{currentScenario.text}&quot;
                    </p>
                  </div>

                  {!revealed ? (
                    <div style={{ textAlign: "center" }}>
                      <p style={{ color: "rgb(var(--color-text-muted))", fontSize: "0.88rem", marginBottom: "1rem" }}>
                        {t.toolkitPage.howCategorise}
                      </p>
                      <button
                        type="button"
                        onClick={() => setRevealed(true)}
                        style={{
                          background: "linear-gradient(135deg, rgb(60,20,120), rgb(139,92,246))",
                          color: "white",
                          border: "none",
                          borderRadius: "999px",
                          padding: "0.75rem 2rem",
                          fontSize: "0.95rem",
                          fontWeight: 700,
                          cursor: "pointer",
                          boxShadow: "0 4px 14px rgba(139,92,246,0.35)",
                        }}
                      >
                        {t.toolkitPage.revealBtn}
                      </button>
                    </div>
                  ) : (
                    <div>
                      <div
                        style={{
                          background: currentColor + "10",
                          border: `2px solid ${currentColor}35`,
                          borderRadius: "var(--radius-md)",
                          padding: "1.25rem",
                          marginBottom: "1rem",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.65rem" }}>
                          <div style={{ width: 10, height: 10, borderRadius: "50%", background: currentColor }} />
                          <span style={{ fontWeight: 800, fontSize: "0.95rem", color: currentColor }}>
                            {currentScenario.label}
                          </span>
                        </div>
                        <p style={{ fontSize: "0.88rem", color: "rgb(var(--color-text))", lineHeight: 1.7, margin: 0 }}>
                          {currentScenario.explanation}
                        </p>
                      </div>

                      <div
                        style={{
                          background: "rgba(13,110,253,0.05)",
                          border: "1px solid rgba(13,110,253,0.18)",
                          borderRadius: "var(--radius-md)",
                          padding: "1rem",
                          marginBottom: "1.25rem",
                        }}
                      >
                        <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "rgb(13,110,253)", marginBottom: "0.35rem" }}>
                          {t.toolkitPage.whatCanYouDo}
                        </div>
                        <p style={{ fontSize: "0.84rem", color: "rgb(var(--color-text-muted))", margin: 0, lineHeight: 1.6 }}>
                          {currentScenario.advice}
                        </p>
                      </div>

                      <div style={{ display: "flex", gap: "0.75rem", justifyContent: "space-between", flexWrap: "wrap" }}>
                        <button
                          type="button"
                          onClick={() => {
                            setDemoStep(Math.max(0, demoStep - 1));
                            setRevealed(false);
                          }}
                          disabled={demoStep === 0}
                          style={{
                            background: "rgb(var(--color-surface-2))",
                            border: "1px solid rgb(var(--color-border))",
                            borderRadius: "999px",
                            padding: "0.5rem 1.25rem",
                            fontSize: "0.85rem",
                            fontWeight: 600,
                            cursor: demoStep === 0 ? "not-allowed" : "pointer",
                            opacity: demoStep === 0 ? 0.45 : 1,
                            color: "rgb(var(--color-text))",
                          }}
                        >
                          {t.toolkitPage.prevBtn}
                        </button>
                        {demoStep < t.toolkitPage.scenarios.length - 1 ? (
                          <button
                            type="button"
                            onClick={() => {
                              setDemoStep(demoStep + 1);
                              setRevealed(false);
                            }}
                            style={{
                              background: "rgb(139,92,246)",
                              color: "white",
                              border: "none",
                              borderRadius: "999px",
                              padding: "0.5rem 1.25rem",
                              fontSize: "0.85rem",
                              fontWeight: 700,
                              cursor: "pointer",
                            }}
                          >
                            {t.toolkitPage.nextBtn}
                          </button>
                        ) : (
                          <Link href="/learn" className="btn btn-primary" style={{ padding: "0.5rem 1.25rem", fontSize: "0.85rem" }}>
                            {t.toolkitPage.startModulesBtn}
                          </Link>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MP-09: WP4 Responsible AI Learning Lab (6 Tools + Backend Safety Gate & Kill-Switch) */}
        <section id="roadmap" className="section" style={{ background: "rgb(var(--color-surface-2))", borderTop: "1px solid rgb(var(--color-border))" }}>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "2.25rem" }}>
              <span className="badge badge-primary" style={{ marginBottom: "0.75rem" }}>
                WP4 · Responsible AI Learning Lab
              </span>
              <h2>Guarded Educational AI Tools (Tools A–F)</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", maxWidth: "650px", margin: "0.65rem auto 0" }}>
                Every AI tool runs behind a server-side Kill-Switch, hourly rate-limiter, PII blocker, and prompt-injection filter with zero storage of learner text.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(255px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
              {aiTools.map((tool) => {
                const active = tool.id === selectedToolId;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedToolId(tool.id);
                      setAiError(null);
                      setAiResponse(null);
                    }}
                    className="card"
                    style={{
                      padding: "1.35rem",
                      textAlign: "left",
                      cursor: "pointer",
                      border: active ? "2px solid rgb(109,40,217)" : "1px solid rgb(var(--color-border))",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem", gap: "0.5rem" }}>
                      <span style={{ fontWeight: 800, fontSize: "0.74rem", color: "rgb(109,40,217)" }}>{tool.code}</span>
                      <span
                        style={{
                          fontSize: "0.66rem",
                          fontWeight: 700,
                          background: tool.enabled ? "rgba(16,185,129,0.14)" : "rgba(245,158,11,0.15)",
                          color: tool.enabled ? "rgb(5,150,105)" : "rgb(180,83,9)",
                          padding: "0.15rem 0.55rem",
                          borderRadius: "999px",
                        }}
                      >
                        {tool.enabled ? "● Active (Guarded)" : "🔒 Disabled by Safety Gate"}
                      </span>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: "0.96rem", marginBottom: "0.35rem", color: "rgb(var(--color-text))" }}>
                      {tool.name}
                    </div>
                    <p style={{ fontSize: "0.82rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.55, margin: 0 }}>
                      {tool.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Guarded Interactive Coach Console */}
            <div className="card" style={{ maxWidth: "760px", margin: "0 auto", padding: "2rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", marginBottom: "0.75rem" }}>
                <h3 style={{ margin: 0, fontSize: "1.1rem" }}>
                  {selectedTool.code}: {selectedTool.name}
                </h3>
                <span style={{ fontSize: "0.74rem", fontWeight: 700, color: selectedTool.enabled ? "rgb(5,150,105)" : "rgb(180,83,9)" }}>
                  {selectedTool.enabled ? "✓ Consortium Kill-Switch: Enabled" : "🔒 Kill-Switch: Disabled by Default"}
                </span>
              </div>

              <p style={{ fontSize: "0.83rem", color: "rgb(var(--color-text-muted))", marginBottom: "1rem", lineHeight: 1.6 }}>
                🛡️ <strong>Child & Privacy Guardrails:</strong> Emails, phone numbers, social `@handles`, slurs-generation requests, and prompt-injection attempts are automatically rejected. Prompts are never stored.
              </p>

              <form onSubmit={handleRunAiCoach}>
                <label htmlFor="ai-lab-input" style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, marginBottom: "0.35rem" }}>
                  Hypothetical Educational Scenario or Topic (Max {selectedTool.maxInputChars} chars — No Personal Data)
                </label>
                <textarea
                  id="ai-lab-input"
                  rows={3}
                  maxLength={selectedTool.maxInputChars}
                  required
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder="Describe an anonymised classroom or digital scenario (e.g., 'An anonymous gaming forum post uses coded stereotypes to exclude newcomers...')"
                  style={{ width: "100%", padding: "0.75rem", borderRadius: "10px", border: "1.5px solid rgb(var(--color-border))", fontSize: "0.9rem", marginBottom: "0.75rem" }}
                />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "0.75rem", color: "rgb(var(--color-text-muted))" }}>
                    {aiInput.length} / {selectedTool.maxInputChars} characters
                  </span>
                  <button type="submit" disabled={aiLoading} className="btn btn-primary">
                    {aiLoading ? "Checking Safety Gate..." : "Run Educational Guidance Check →"}
                  </button>
                </div>
              </form>

              {aiError && (
                <div role="alert" style={{ marginTop: "1rem", padding: "0.9rem 1rem", borderRadius: "8px", background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.35)", fontSize: "0.85rem" }}>
                  🔒 <strong>Safety Gate Notice:</strong> {aiError}
                </div>
              )}

              {aiResponse && (
                <div role="region" aria-label="Educational AI Coach Output" style={{ marginTop: "1.25rem", padding: "1.25rem", borderRadius: "10px", background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.25)" }}>
                  <div style={{ fontSize: "0.72rem", fontWeight: 800, color: "rgb(109,40,217)", textTransform: "uppercase", marginBottom: "0.35rem" }}>
                    🤖 {aiResponse.guidance.classificationLabel}
                  </div>
                  <p style={{ fontSize: "0.9rem", lineHeight: 1.65, marginBottom: "0.85rem" }}>{aiResponse.guidance.explanation}</p>
                  <div style={{ fontSize: "0.85rem", marginBottom: "0.85rem" }}>
                    <strong>Recommended Safe Steps:</strong>
                    <ul style={{ margin: "0.35rem 0 0", paddingLeft: "1.2rem", lineHeight: 1.6 }}>
                      {aiResponse.guidance.safeNextSteps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ul>
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "rgb(var(--color-text-muted))", borderTop: "1px solid rgba(139,92,246,0.2)", paddingTop: "0.65rem" }}>
                    ⚖️ {aiResponse.guidance.humanRightsContext}
                    <br />
                    <em>ℹ️ {aiResponse.aiTransparencyNotice}</em>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Planned Toolkit Downloads (Honest WP3/WP5 Preparation Status — Zero Fake File Sizes) */}
        <section className="section" id="downloads">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "2.75rem" }}>
              <span className="badge badge-primary" style={{ marginBottom: "0.75rem" }}>
                {t.toolkitPage.downloadsLabel}
              </span>
              <h2>{t.toolkitPage.downloadsTitle}</h2>
              <p style={{ color: "rgb(var(--color-text-muted))", maxWidth: "560px", margin: "0.75rem auto 0" }}>
                {t.toolkitPage.downloadsSub}
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(275px, 1fr))", gap: "1.25rem" }}>
              {t.toolkitPage.downloads.map((item, i) => (
                <div
                  key={item.title}
                  className="card"
                  style={{
                    padding: "1.6rem",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                    <span style={{ fontSize: "2rem" }} aria-hidden="true">{downloadIcons[i]}</span>
                    <span
                      style={{
                        background: "rgba(245,158,11,0.12)",
                        color: "rgb(180,83,9)",
                        border: "1px solid rgba(245,158,11,0.3)",
                        borderRadius: "999px",
                        padding: "0.18rem 0.65rem",
                        fontSize: "0.68rem",
                        fontWeight: 700,
                      }}
                    >
                      WP3/WP5 · {ext.common.statusInPrep}
                    </span>
                  </div>
                  <h3 style={{ margin: "0 0 0.45rem 0", fontSize: "1rem" }}>{item.title}</h3>
                  <p style={{ fontSize: "0.85rem", color: "rgb(var(--color-text-muted))", lineHeight: 1.6, marginBottom: "1.25rem", flex: 1 }}>
                    {item.desc}
                  </p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
                    <span
                      style={{
                        background: "rgba(13,110,253,0.08)",
                        color: "rgb(13,110,253)",
                        borderRadius: "999px",
                        padding: "0.18rem 0.65rem",
                        fontSize: "0.68rem",
                        fontWeight: 600,
                      }}
                    >
                      {item.tag}
                    </span>
                    <Link href="/resources" className="btn btn-outline btn-sm">
                      📚 {ext.nav8.resourcesSub.library}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ethical & Safeguarding Links */}
        <section id="ethics" className="section" style={{ background: "rgb(var(--color-surface-2))", borderTop: "1px solid rgb(var(--color-border))" }}>
          <div className="container-narrow" style={{ textAlign: "center" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }} aria-hidden="true">🔐</div>
            <h2 style={{ marginBottom: "1rem" }}>{t.toolkitPage.ethicalLabel}</h2>
            <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.8, marginBottom: "2rem" }}>
              {t.toolkitPage.ethicalDesc}
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/legal/ai-transparency" className="btn btn-primary">
                🤖 AI Transparency Notice
              </Link>
              <Link href="/legal/safeguarding" className="btn btn-outline">
                {t.toolkitPage.safeguardingBtn}
              </Link>
              <Link href="/legal/privacy" className="btn btn-ghost">
                {t.toolkitPage.privacyBtn}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
