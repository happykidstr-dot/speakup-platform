"use client";
import Navbar from "../../../../components/Navbar";
import Footer from "../../../../components/Footer";
import Breadcrumbs from "../../../../components/Breadcrumbs";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "../../../../contexts/LanguageContext";
import type { AcademyActivity, AcademyLesson, AcademyModuleRecord } from "../../../../lib/server/types";
import { buildAllAcademyModules } from "../../../../lib/curriculumData";

const BUILTIN_CURRICULUM = buildAllAcademyModules();
function getBuiltinModule(num: string, locale: string): AcademyModuleRecord {
  return (
    BUILTIN_CURRICULUM.find((m) => m.num === num && m.locale === locale) ||
    BUILTIN_CURRICULUM.find((m) => m.num === num && m.locale === "en") ||
    BUILTIN_CURRICULUM[0]
  );
}

/** Safely render inline **bold** segments without dangerouslySetInnerHTML */
function renderFormattedLine(line: string) {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return <span key={idx}>{part}</span>;
  });
}

function InteractiveActivityBlock({ activity, accentColor }: { activity: AcademyActivity; accentColor: string }) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [sortItems, setSortItems] = useState<string[]>(() =>
    activity.correctOrder ? [...activity.correctOrder].reverse() : []
  );
  const [sortChecked, setSortChecked] = useState(false);
  const [reflectionNote, setReflectionNote] = useState("");
  const [reflectionSaved, setReflectionSaved] = useState(false);

  useEffect(() => {
    if (activity.type === "reflection") {
      try {
        const saved = localStorage.getItem(`speakup_ref_${activity.id}`);
        if (saved) setReflectionNote(saved);
      } catch {
        /* ignore */
      }
    }
  }, [activity.id, activity.type]);

  if (activity.type === "sorting" && activity.correctOrder) {
    const isCorrectOrder = sortItems.every((val, idx) => val === activity.correctOrder?.[idx]);
    const moveItem = (idx: number, dir: -1 | 1) => {
      const target = idx + dir;
      if (target < 0 || target >= sortItems.length) return;
      const copy = [...sortItems];
      const [removed] = copy.splice(idx, 1);
      copy.splice(target, 0, removed);
      setSortItems(copy);
      setSortChecked(false);
    };

    return (
      <div style={{ background: "rgb(var(--color-surface-2))", border: "1px solid rgb(var(--color-border))", borderRadius: "var(--radius-md)", padding: "1.25rem", marginTop: "1.25rem" }}>
        <div style={{ fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase", color: accentColor, marginBottom: "0.35rem" }}>
          🔢 Interactive Ordering Activity (Keyboard Accessible)
        </div>
        <p style={{ fontWeight: 700, fontSize: "0.94rem", marginBottom: "0.85rem" }}>{activity.prompt}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "0.85rem" }}>
          {sortItems.map((item, idx) => (
            <div
              key={item}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.75rem",
                background: "white",
                border: "1px solid rgb(var(--color-border))",
                borderRadius: "8px",
                padding: "0.65rem 0.9rem",
                fontSize: "0.88rem",
              }}
            >
              <span><strong>{idx + 1}.</strong> {item}</span>
              <div style={{ display: "flex", gap: "0.35rem", flexShrink: 0 }}>
                <button
                  type="button"
                  aria-label={`Move step ${idx + 1} up`}
                  disabled={idx === 0}
                  onClick={() => moveItem(idx, -1)}
                  style={{ padding: "0.25rem 0.55rem", borderRadius: "6px", border: "1px solid rgb(var(--color-border))", background: "rgb(var(--color-surface-2))", cursor: idx === 0 ? "not-allowed" : "pointer" }}
                >
                  ↑
                </button>
                <button
                  type="button"
                  aria-label={`Move step ${idx + 1} down`}
                  disabled={idx === sortItems.length - 1}
                  onClick={() => moveItem(idx, 1)}
                  style={{ padding: "0.25rem 0.55rem", borderRadius: "6px", border: "1px solid rgb(var(--color-border))", background: "rgb(var(--color-surface-2))", cursor: idx === sortItems.length - 1 ? "not-allowed" : "pointer" }}
                >
                  ↓
                </button>
              </div>
            </div>
          ))}
        </div>
        <button type="button" onClick={() => setSortChecked(true)} className="btn btn-outline btn-sm">
          Check Sequence
        </button>
        {sortChecked && (
          <div
            role="status"
            style={{
              marginTop: "0.85rem",
              padding: "0.75rem 1rem",
              borderRadius: "8px",
              background: isCorrectOrder ? "rgba(16,185,129,0.12)" : "rgba(245,158,11,0.12)",
              fontSize: "0.85rem",
            }}
          >
            <strong>{isCorrectOrder ? "✓ Correct sequence!" : "💡 Review suggested order:"}</strong> {activity.explanation}
          </div>
        )}
      </div>
    );
  }

  if (activity.type === "reflection") {
    return (
      <div style={{ background: "rgb(var(--color-surface-2))", border: "1px solid rgb(var(--color-border))", borderRadius: "var(--radius-md)", padding: "1.25rem", marginTop: "1.25rem" }}>
        <div style={{ fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase", color: accentColor, marginBottom: "0.35rem" }}>
          💭 Private On-Device Reflection
        </div>
        <label htmlFor={`ref-${activity.id}`} style={{ display: "block", fontWeight: 700, fontSize: "0.92rem", marginBottom: "0.5rem" }}>
          {activity.prompt}
        </label>
        <textarea
          id={`ref-${activity.id}`}
          rows={3}
          value={reflectionNote}
          onChange={(e) => {
            setReflectionNote(e.target.value);
            setReflectionSaved(false);
          }}
          placeholder="Write your reflection here (stored privately on your own browser — never include personal names)..."
          style={{ width: "100%", padding: "0.65rem", borderRadius: "8px", border: "1px solid rgb(var(--color-border))", fontSize: "0.88rem", marginBottom: "0.5rem" }}
        />
        <button
          type="button"
          onClick={() => {
            try {
              localStorage.setItem(`speakup_ref_${activity.id}`, reflectionNote.slice(0, 800));
              setReflectionSaved(true);
            } catch {
              /* ignore */
            }
          }}
          className="btn btn-outline btn-sm"
        >
          Save Note Locally
        </button>
        {reflectionSaved && (
          <p role="status" style={{ fontSize: "0.82rem", color: "rgb(5,150,105)", marginTop: "0.5rem", marginBottom: 0 }}>
            ✓ {activity.explanation}
          </p>
        )}
      </div>
    );
  }

  /* MCQ / True-False / Scenario Decision */
  const isCorrect = selectedIdx !== null && selectedIdx === activity.correctIndex;
  return (
    <fieldset style={{ background: "rgb(var(--color-surface-2))", border: "1px solid rgb(var(--color-border))", borderRadius: "var(--radius-md)", padding: "1.25rem", marginTop: "1.25rem" }}>
      <legend style={{ fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase", color: accentColor, padding: "0 0.35rem" }}>
        {activity.type === "scenario_decision" ? "🎭 Scenario Decision Check" : "✅ Lesson Practice Check"}
      </legend>
      <p style={{ fontWeight: 700, fontSize: "0.94rem", margin: "0.35rem 0 0.75rem" }}>{activity.prompt}</p>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
        {(activity.options || []).map((opt, oi) => {
          const picked = selectedIdx === oi;
          return (
            <button
              key={oi}
              type="button"
              aria-pressed={picked}
              onClick={() => setSelectedIdx(oi)}
              style={{
                textAlign: "left",
                padding: "0.65rem 0.9rem",
                borderRadius: "8px",
                border: `2px solid ${picked ? accentColor : "rgb(var(--color-border))"}`,
                background: picked ? accentColor + "12" : "white",
                fontWeight: picked ? 700 : 400,
                fontSize: "0.88rem",
                cursor: "pointer",
                color: "rgb(var(--color-text))",
              }}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {selectedIdx !== null && (
        <div
          role="status"
          style={{
            marginTop: "0.75rem",
            padding: "0.75rem 0.95rem",
            borderRadius: "8px",
            background: isCorrect ? "rgba(16,185,129,0.12)" : "rgba(245,158,11,0.14)",
            fontSize: "0.85rem",
          }}
        >
          <strong>{isCorrect ? "✓ Well spotted:" : "💡 Learning feedback:"}</strong> {activity.explanation}
        </div>
      )}
    </fieldset>
  );
}

export default function ModulePageClient({ id }: { id: string }) {
  const { t, ext, locale } = useLanguage();
  const normalizedId = ["01", "02", "03", "04", "05", "06"].includes(id) ? id : "01";
  const idx = Math.max(0, parseInt(normalizedId, 10) - 1);

  const [mod, setMod] = useState<AcademyModuleRecord>(() => getBuiltinModule(normalizedId, locale));
  const [viewStep, setViewStep] = useState<"pretest" | "lesson" | "posttest">("lesson");
  const [currentLessonIdx, setCurrentLessonIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizDone, setQuizDone] = useState(false);
  const [attemptsUsed, setAttemptsUsed] = useState(0);

  useEffect(() => {
    setMod(getBuiltinModule(normalizedId, locale));
    setViewStep("lesson");
    setCurrentLessonIdx(0);
    setQuizAnswers([]);
    setQuizDone(false);

    fetch("/api/public/hub")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.academyModules) {
          const allMods = data.academyModules as AcademyModuleRecord[];
          const exactLocale = allMods.find((m) => m.num === normalizedId && m.locale === locale && m.status === "Published");
          const enRecord = allMods.find((m) => m.num === normalizedId && m.locale === "en");
          const chosen = exactLocale || enRecord;
          if (chosen) setMod(chosen);
        }
      })
      .catch(() => {});
  }, [normalizedId, locale]);

  const allLessons: { unitTitle: string; lesson: AcademyLesson }[] = mod.units.flatMap((u) =>
    u.lessons.map((lesson) => ({ unitTitle: u.title, lesson }))
  );

  const isReleased = mod.status === "Published" && allLessons.length > 0;
  const localizedTitle = t.learnPage.moduleTitles[idx] || mod.title;
  const localizedTag = t.learnPage.moduleTags[idx] || mod.tag;
  const localizedDesc = t.learnPage.moduleDescs[idx] || mod.description;
  const localizedLevel = t.learnPage.levels[mod.level];
  const nextNum = idx < 5 ? String(idx + 2).padStart(2, "0") : null;

  const answeredAll = mod.postTest.length > 0 && mod.postTest.every((_, qi) => typeof quizAnswers[qi] === "number");
  const score = quizAnswers.filter((a, i) => a === mod.postTest[i]?.correctIndex).length;
  const scorePct = mod.postTest.length > 0 ? Math.round((score / mod.postTest.length) * 100) : 0;
  const passed = scorePct >= mod.passingScorePercent;

  const progressPercent = !isReleased
    ? 0
    : quizDone && passed
    ? 100
    : viewStep === "posttest"
    ? 85
    : viewStep === "pretest"
    ? 10
    : Math.round(((currentLessonIdx + 1) / (allLessons.length + (mod.postTest.length > 0 ? 1 : 0))) * 100);

  const handleCompleteQuiz = () => {
    setQuizDone(true);
    setAttemptsUsed((a) => a + 1);

    const earnedScore = quizAnswers.filter((a, i) => a === mod.postTest[i]?.correctIndex).length;
    const earnedPct = mod.postTest.length > 0 ? Math.round((earnedScore / mod.postTest.length) * 100) : 100;

    if (earnedPct >= mod.passingScorePercent) {
      try {
        const raw = localStorage.getItem("speakup_academy_progress");
        const prev = raw ? JSON.parse(raw) : { completedModules: [], quizScores: {} };
        const completedModules = Array.from(new Set([...(prev.completedModules || []), normalizedId]));
        const quizScores = { ...(prev.quizScores || {}), [normalizedId]: { score: earnedScore, total: mod.postTest.length } };
        localStorage.setItem(
          "speakup_academy_progress",
          JSON.stringify({ completedModules, quizScores, lastVisitedModule: normalizedId })
        );
      } catch {
        /* ignore */
      }
      fetch("/api/public/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "analytics_event", category: "module_completion", locale }),
      }).catch(() => {});
    }
  };

  return (
    <>
      <Navbar />
      <Breadcrumbs
        items={[
          { label: ext.nav8.academy, href: "/learn" },
          { label: `${ext.modulePlayer.moduleWord} ${mod.num}: ${localizedTitle}` },
        ]}
      />
      <main id="main-content" tabIndex={-1}>
        {/* Module Header */}
        <section
          style={{
            background: `linear-gradient(135deg, ${mod.tagColor}20, ${mod.tagColor}08)`,
            borderBottom: "1px solid rgb(var(--color-border))",
            padding: "2.5rem 0",
          }}
        >
          <div className="container">
            <div style={{ display: "flex", alignItems: "flex-start", gap: "1.5rem", flexWrap: "wrap" }}>
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: "18px",
                  flexShrink: 0,
                  background: `linear-gradient(135deg, ${mod.tagColor}20, ${mod.tagColor}10)`,
                  border: `2px solid ${mod.tagColor}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "2rem",
                }}
                aria-hidden="true"
              >
                {mod.icon}
              </div>
              <div style={{ flex: 1, minWidth: 240 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "0.45rem", flexWrap: "wrap" }}>
                  <span
                    style={{
                      background: mod.tagColor + "15",
                      color: mod.tagColor,
                      border: `1px solid ${mod.tagColor}30`,
                      borderRadius: "999px",
                      padding: "0.2rem 0.75rem",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {localizedTag}
                  </span>
                  <span style={{ fontSize: "0.82rem", color: "rgb(var(--color-text-muted))" }}>⏱ {mod.estimatedMinutes} min</span>
                  <span style={{ fontSize: "0.82rem", color: "rgb(var(--color-text-muted))" }}>· {localizedLevel}</span>
                  <span style={{ fontSize: "0.82rem", color: "rgb(var(--color-text-muted))" }}>· Ages {mod.ageGroup}</span>
                  {!isReleased && (
                    <span
                      style={{
                        background: "rgba(245,158,11,0.14)",
                        color: "rgb(180,83,9)",
                        border: "1px solid rgba(245,158,11,0.35)",
                        borderRadius: "999px",
                        padding: "0.2rem 0.75rem",
                        fontSize: "0.72rem",
                        fontWeight: 700,
                      }}
                    >
                      {ext.modulePlayer.inPrepBadge}
                    </span>
                  )}
                </div>
                <h1 style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", margin: 0 }}>
                  {mod.num} · {localizedTitle}
                </h1>
              </div>
              <Link href="/learn/my-learning" className="btn btn-outline btn-sm">
                🎓 My Learning Progress
              </Link>
            </div>
          </div>
        </section>

        {/* Honest Progress Bar (0% for unpublished modules — never false 100%) */}
        <div
          style={{
            background: "rgb(var(--color-surface-2))",
            borderBottom: "1px solid rgb(var(--color-border))",
            padding: "0.75rem 0",
          }}
        >
          <div className="container">
            <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
              <span style={{ fontSize: "0.78rem", color: "rgb(var(--color-text-muted))", whiteSpace: "nowrap" }}>
                {isReleased
                  ? viewStep === "posttest"
                    ? ext.modulePlayer.quizLabel
                    : viewStep === "pretest"
                    ? "Diagnostic Pre-Check"
                    : `${ext.modulePlayer.sectionOf} ${currentLessonIdx + 1} / ${allLessons.length}`
                  : ext.modulePlayer.inPrepZeroProgress}
              </span>
              <div
                role="progressbar"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                style={{ flex: 1, height: 6, background: "rgb(var(--color-border))", borderRadius: "999px", overflow: "hidden" }}
              >
                <div
                  style={{
                    height: "100%",
                    borderRadius: "999px",
                    background: isReleased ? mod.tagColor : "transparent",
                    width: `${progressPercent}%`,
                    transition: "width 0.35s ease",
                  }}
                />
              </div>
              <span style={{ fontSize: "0.78rem", color: isReleased ? mod.tagColor : "rgb(var(--color-text-muted))", fontWeight: 700 }}>
                {progressPercent}%
              </span>
            </div>
          </div>
        </div>

        {/* Unpublished Modules 03–06: Honest Curriculum Preparation View */}
        {!isReleased ? (
          <section className="section">
            <div className="container-narrow">
              <div className="card" style={{ padding: "2.5rem 2rem", borderTop: `4px solid ${mod.tagColor}` }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }} aria-hidden="true">🛠️</div>
                <span className="badge badge-primary" style={{ marginBottom: "0.85rem" }}>
                  {ext.modulePlayer.inPrepBadge}
                </span>
                <h2 style={{ fontSize: "1.4rem", marginBottom: "0.85rem" }}>{ext.modulePlayer.inPrepTitle}</h2>
                <p style={{ color: "rgb(var(--color-text-muted))", lineHeight: 1.75, marginBottom: "1.5rem" }}>
                  {ext.modulePlayer.inPrepDesc}
                </p>

                <div
                  style={{
                    background: "rgb(var(--color-surface-2))",
                    border: "1px solid rgb(var(--color-border))",
                    borderRadius: "var(--radius-md)",
                    padding: "1.25rem 1.5rem",
                    marginBottom: "2rem",
                  }}
                >
                  <div style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", color: mod.tagColor, marginBottom: "0.35rem" }}>
                    {ext.modulePlayer.moduleWord} {mod.num} — Planned Curriculum Scope
                  </div>
                  <p style={{ margin: 0, color: "rgb(var(--color-text))", lineHeight: 1.65 }}>{localizedDesc}</p>
                </div>

                <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
                  <Link href="/learn" className="btn btn-primary">
                    ← {ext.common.backToAllModules}
                  </Link>
                  <Link href="/learn/modules/01" className="btn btn-outline">
                    {ext.modulePlayer.moduleWord} 01 →
                  </Link>
                  <Link href="/learn/my-learning" className="btn btn-ghost">
                    🎓 My Learning Tracker
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ) : (
          /* Released Structured Academy Player (Units → Lessons → Activities → Post-Test) */
          <div className="container module-layout-responsive">
            {/* Sidebar Navigation */}
            <aside aria-label="Module curriculum outline">
              <div style={{ background: "white", border: "1px solid rgb(var(--color-border))", borderRadius: "var(--radius-md)", overflow: "hidden", marginBottom: "1rem" }}>
                {mod.preTest.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setViewStep("pretest")}
                    style={{
                      width: "100%",
                      padding: "0.8rem 1rem",
                      textAlign: "left",
                      background: viewStep === "pretest" ? "rgba(139,92,246,0.1)" : "transparent",
                      borderLeft: `3px solid ${viewStep === "pretest" ? "rgb(139,92,246)" : "transparent"}`,
                      borderTop: "none",
                      borderRight: "none",
                      borderBottom: "1px solid rgb(var(--color-border))",
                      cursor: "pointer",
                      fontSize: "0.83rem",
                      fontWeight: 700,
                      color: viewStep === "pretest" ? "rgb(109,40,217)" : "rgb(var(--color-text-muted))",
                    }}
                  >
                    🧭 Optional Pre-Check
                  </button>
                )}

                {allLessons.map((entry, i) => {
                  const isCurrent = viewStep === "lesson" && i === currentLessonIdx;
                  return (
                    <button
                      key={entry.lesson.id}
                      type="button"
                      onClick={() => {
                        setViewStep("lesson");
                        setCurrentLessonIdx(i);
                      }}
                      style={{
                        width: "100%",
                        padding: "0.85rem 1rem",
                        textAlign: "left",
                        background: isCurrent ? mod.tagColor + "10" : "transparent",
                        borderLeft: `3px solid ${isCurrent ? mod.tagColor : "transparent"}`,
                        borderTop: "none",
                        borderRight: "none",
                        borderBottom: "1px solid rgb(var(--color-border))",
                        cursor: "pointer",
                        fontSize: "0.84rem",
                        fontWeight: isCurrent ? 700 : 500,
                        color: isCurrent ? mod.tagColor : "rgb(var(--color-text))",
                      }}
                    >
                      <div style={{ fontSize: "0.68rem", color: "rgb(var(--color-text-muted))", textTransform: "uppercase" }}>
                        {entry.unitTitle}
                      </div>
                      {i + 1}. {entry.lesson.title}
                    </button>
                  );
                })}

                {mod.postTest.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setViewStep("posttest")}
                    style={{
                      width: "100%",
                      padding: "0.85rem 1rem",
                      textAlign: "left",
                      background: viewStep === "posttest" ? "rgba(16,185,129,0.1)" : "transparent",
                      borderLeft: `3px solid ${viewStep === "posttest" ? "rgb(16,185,129)" : "transparent"}`,
                      borderTop: "none",
                      borderRight: "none",
                      borderBottom: "none",
                      cursor: "pointer",
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      color: viewStep === "posttest" ? "rgb(5,150,105)" : "rgb(var(--color-text-muted))",
                    }}
                  >
                    ✅ Post-Assessment ({mod.postTest.length} {ext.modulePlayer.questionsWord})
                  </button>
                )}
              </div>

              {mod.learningObjectives.length > 0 && (
                <div style={{ background: "rgb(var(--color-surface-2))", border: "1px solid rgb(var(--color-border))", borderRadius: "var(--radius-md)", padding: "1rem", fontSize: "0.8rem" }}>
                  <div style={{ fontWeight: 800, marginBottom: "0.45rem", color: "rgb(var(--color-text))" }}>🎯 Learning Objectives</div>
                  <ul style={{ paddingLeft: "1.1rem", margin: 0, color: "rgb(var(--color-text-muted))", lineHeight: 1.55 }}>
                    {mod.learningObjectives.map((obj) => (
                      <li key={obj} style={{ marginBottom: "0.3rem" }}>{obj}</li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>

            {/* Main Content Column */}
            <div>
              {locale !== mod.locale && (
                <div
                  style={{
                    background: "rgba(13,110,253,0.06)",
                    border: "1px solid rgba(13,110,253,0.2)",
                    borderRadius: "var(--radius-md)",
                    padding: "0.85rem 1.15rem",
                    marginBottom: "1.5rem",
                    fontSize: "0.83rem",
                    color: "rgb(var(--color-text))",
                  }}
                >
                  🌐 {ext.modulePlayer.englishSourceNotice}
                </div>
              )}

              {viewStep === "pretest" ? (
                <div lang={mod.locale}>
                  <h2 style={{ marginBottom: "0.5rem" }}>🧭 Diagnostic Pre-Check (Optional & Ungraded)</h2>
                  <p style={{ color: "rgb(var(--color-text-muted))", fontSize: "0.9rem", marginBottom: "1rem" }}>
                    Check your starting familiarity before beginning Lesson 1.
                  </p>
                  {mod.preTest.map((act) => (
                    <InteractiveActivityBlock key={act.id} activity={act} accentColor="rgb(139,92,246)" />
                  ))}
                  <div style={{ marginTop: "1.5rem" }}>
                    <button type="button" onClick={() => setViewStep("lesson")} className="btn btn-primary">
                      Continue to Lesson 1 →
                    </button>
                  </div>
                </div>
              ) : viewStep === "lesson" ? (
                <div lang={mod.locale}>
                  {currentLessonIdx === 0 && (
                    <div
                      style={{
                        background: mod.tagColor + "08",
                        border: `1px solid ${mod.tagColor}20`,
                        borderRadius: "var(--radius-md)",
                        padding: "1.25rem 1.5rem",
                        marginBottom: "1.75rem",
                      }}
                    >
                      <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "rgb(var(--color-text))", margin: 0 }}>
                        {mod.description}
                      </p>
                    </div>
                  )}

                  <div style={{ fontSize: "0.75rem", fontWeight: 700, color: mod.tagColor, textTransform: "uppercase", marginBottom: "0.3rem" }}>
                    {allLessons[currentLessonIdx].unitTitle} · ⏱ {allLessons[currentLessonIdx].lesson.durationMinutes} min
                  </div>
                  <h2 style={{ marginBottom: "1.15rem" }}>{allLessons[currentLessonIdx].lesson.title}</h2>

                  <div style={{ lineHeight: 1.85, color: "rgb(var(--color-text))", fontSize: "1rem" }}>
                    {allLessons[currentLessonIdx].lesson.body.split("\n").map((line, i) =>
                      line.trim() === "" ? null : (
                        <p key={i} style={{ marginBottom: "1rem" }}>
                          {renderFormattedLine(line)}
                        </p>
                      )
                    )}
                  </div>

                  {allLessons[currentLessonIdx].lesson.caseStudy && (
                    <div
                      style={{
                        background: "rgba(13,110,253,0.05)",
                        borderLeft: `4px solid ${mod.tagColor}`,
                        borderRadius: "var(--radius-sm)",
                        padding: "1rem 1.25rem",
                        margin: "1.25rem 0",
                        fontSize: "0.9rem",
                      }}
                    >
                      <strong>📌 European Digital Scenario Case Study:</strong> {allLessons[currentLessonIdx].lesson.caseStudy}
                    </div>
                  )}

                  {/* Embedded Interactive Lesson Activities */}
                  {allLessons[currentLessonIdx].lesson.activities.map((act) => (
                    <InteractiveActivityBlock key={act.id} activity={act} accentColor={mod.tagColor} />
                  ))}

                  {/* References */}
                  {currentLessonIdx === allLessons.length - 1 && mod.references.length > 0 && (
                    <div style={{ marginTop: "1.75rem", padding: "1rem 1.25rem", background: "rgb(var(--color-surface-2))", borderRadius: "var(--radius-md)", fontSize: "0.83rem" }}>
                      <strong>📚 Further Official European References:</strong>
                      <ul style={{ margin: "0.4rem 0 0", paddingLeft: "1.2rem" }}>
                        {mod.references.map((ref) => (
                          <li key={ref.url}>
                            <a href={ref.url} target="_blank" rel="noopener noreferrer" style={{ color: "rgb(13,110,253)" }}>
                              {ref.label} ↗
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Lesson Navigation */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: "0.75rem",
                      marginTop: "2.5rem",
                      borderTop: "1px solid rgb(var(--color-border))",
                      paddingTop: "1.5rem",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setCurrentLessonIdx(Math.max(0, currentLessonIdx - 1))}
                      disabled={currentLessonIdx === 0}
                      style={{
                        background: "rgb(var(--color-surface-2))",
                        border: "1px solid rgb(var(--color-border))",
                        borderRadius: "999px",
                        padding: "0.65rem 1.5rem",
                        fontSize: "0.9rem",
                        fontWeight: 600,
                        cursor: currentLessonIdx === 0 ? "not-allowed" : "pointer",
                        opacity: currentLessonIdx === 0 ? 0.45 : 1,
                        color: "rgb(var(--color-text))",
                      }}
                    >
                      {ext.modulePlayer.previous}
                    </button>

                    {currentLessonIdx < allLessons.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => setCurrentLessonIdx(currentLessonIdx + 1)}
                        style={{
                          background: mod.tagColor,
                          color: "white",
                          border: "none",
                          borderRadius: "999px",
                          padding: "0.65rem 1.5rem",
                          fontSize: "0.9rem",
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        {ext.modulePlayer.nextSection}
                      </button>
                    ) : mod.postTest.length > 0 ? (
                      <button
                        type="button"
                        onClick={() => setViewStep("posttest")}
                        style={{
                          background: "rgb(16,185,129)",
                          color: "white",
                          border: "none",
                          borderRadius: "999px",
                          padding: "0.65rem 1.5rem",
                          fontSize: "0.9rem",
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        {ext.modulePlayer.takeQuiz}
                      </button>
                    ) : (
                      <Link href={nextNum ? `/learn/modules/${nextNum}` : "/learn"} className="btn btn-primary">
                        {nextNum ? ext.modulePlayer.nextModule : ext.common.backToAllModules}
                      </Link>
                    )}
                  </div>
                </div>
              ) : !quizDone ? (
                /* Post-Assessment */
                <div>
                  <h2 style={{ marginBottom: "0.4rem" }}>
                    {ext.modulePlayer.moduleWord} {mod.num} — Post-Assessment
                  </h2>
                  <p style={{ fontSize: "0.86rem", color: "rgb(var(--color-text-muted))", marginBottom: "1.5rem" }}>
                    Passing threshold: <strong>{mod.passingScorePercent}%</strong> · Attempts used this session: {attemptsUsed}/{mod.maxAssessmentAttempts}
                  </p>
                  {mod.postTest.map((q, qi) => (
                    <fieldset
                      key={q.id}
                      lang={mod.locale}
                      style={{
                        background: "white",
                        border: "1px solid rgb(var(--color-border))",
                        borderRadius: "var(--radius-md)",
                        padding: "1.5rem",
                        marginBottom: "1.25rem",
                      }}
                    >
                      <legend style={{ fontWeight: 700, padding: "0 0.35rem", fontSize: "1rem" }}>
                        Q{qi + 1}. {q.prompt}
                      </legend>
                      <div style={{ marginTop: "0.75rem" }}>
                        {(q.options || []).map((opt, oi) => {
                          const selected = quizAnswers[qi] === oi;
                          return (
                            <button
                              key={oi}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => {
                                const next = [...quizAnswers];
                                next[qi] = oi;
                                setQuizAnswers(next);
                              }}
                              style={{
                                display: "block",
                                width: "100%",
                                textAlign: "left",
                                padding: "0.75rem 1rem",
                                marginBottom: "0.5rem",
                                borderRadius: "var(--radius-sm)",
                                cursor: "pointer",
                                border: `2px solid ${selected ? mod.tagColor : "rgb(var(--color-border))"}`,
                                background: selected ? mod.tagColor + "10" : "rgb(var(--color-surface-2))",
                                fontSize: "0.9rem",
                                color: "rgb(var(--color-text))",
                                fontWeight: selected ? 600 : 400,
                              }}
                            >
                              {String.fromCharCode(65 + oi)}. {opt}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                  ))}
                  <button
                    type="button"
                    onClick={handleCompleteQuiz}
                    disabled={!answeredAll}
                    style={{
                      background: mod.tagColor,
                      color: "white",
                      border: "none",
                      borderRadius: "999px",
                      padding: "0.75rem 2rem",
                      fontSize: "0.95rem",
                      fontWeight: 700,
                      cursor: !answeredAll ? "not-allowed" : "pointer",
                      opacity: !answeredAll ? 0.5 : 1,
                    }}
                  >
                    {ext.modulePlayer.submitAnswers}
                  </button>
                </div>
              ) : (
                /* Assessment Feedback & Progress Saved */
                <div style={{ padding: "2rem 1rem" }}>
                  <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                    <div style={{ fontSize: "3.5rem", marginBottom: "0.75rem" }} aria-hidden="true">
                      {passed ? "🏆" : "📖"}
                    </div>
                    <h2 style={{ marginBottom: "0.45rem" }}>
                      {score} / {mod.postTest.length} {ext.modulePlayer.correctOf} ({scorePct}%)
                    </h2>
                    <p style={{ color: passed ? "rgb(5,150,105)" : "rgb(180,83,9)", fontWeight: 700, marginBottom: "0.5rem" }}>
                      {passed
                        ? "✓ Module Passed — Saved privately to your My Learning tracker on this device!"
                        : `Score below ${mod.passingScorePercent}% passing threshold — review the explanations below and retry.`}
                    </p>
                  </div>

                  {/* Explanatory Breakdown */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", marginBottom: "2rem" }}>
                    {mod.postTest.map((q, qi) => {
                      const right = quizAnswers[qi] === q.correctIndex;
                      return (
                        <div
                          key={q.id}
                          style={{
                            padding: "1rem 1.25rem",
                            borderRadius: "10px",
                            border: `1px solid ${right ? "rgba(16,185,129,0.35)" : "rgba(245,158,11,0.4)"}`,
                            background: right ? "rgba(16,185,129,0.06)" : "rgba(245,158,11,0.08)",
                            fontSize: "0.86rem",
                          }}
                        >
                          <div style={{ fontWeight: 700, marginBottom: "0.3rem" }}>
                            {right ? "✓" : "💡"} Q{qi + 1}: {q.prompt}
                          </div>
                          <div style={{ color: "rgb(var(--color-text-muted))" }}>{q.explanation}</div>
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ display: "flex", gap: "0.85rem", justifyContent: "center", flexWrap: "wrap" }}>
                    {attemptsUsed < mod.maxAssessmentAttempts && (!passed || score < mod.postTest.length) && (
                      <button
                        type="button"
                        onClick={() => {
                          setQuizDone(false);
                          setQuizAnswers([]);
                        }}
                        className="btn btn-outline"
                      >
                        {ext.modulePlayer.retryQuiz}
                      </button>
                    )}
                    <Link href="/learn/my-learning" className="btn btn-outline">
                      🎓 View My Learning & Certificate
                    </Link>
                    {nextNum ? (
                      <Link href={`/learn/modules/${nextNum}`} className="btn btn-primary">
                        {ext.modulePlayer.nextModule}
                      </Link>
                    ) : (
                      <Link href="/learn" className="btn btn-primary">
                        {ext.common.backToAllModules}
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
