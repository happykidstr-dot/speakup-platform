"use client";
import Navbar from "../../../../components/Navbar";
import Footer from "../../../../components/Footer";
import Breadcrumbs from "../../../../components/Breadcrumbs";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "../../../../contexts/LanguageContext";
import type { AcademyActivity, AcademyLesson, AcademyModuleRecord } from "../../../../lib/server/types";

const FALLBACK_MODULES: Record<string, AcademyModuleRecord> = {
  "01": {
    id: "mod-01-en",
    contentGroupId: "cg-mod-01",
    locale: "en",
    num: "01",
    title: "What is Online Hate Speech?",
    description: "Understand the human-rights definition of hate speech, its forms online, and how European frameworks balance non-discrimination with freedom of expression.",
    targetAudience: "Youth & Educators",
    ageGroup: "12–25",
    estimatedMinutes: 20,
    level: "beginner",
    tag: "Foundation",
    tagColor: "rgb(13,110,253)",
    icon: "💬",
    learningObjectives: [
      "Distinguish group-targeted hate speech from protected political or civic criticism",
      "Identify explicit, coded, visual, and coordinated forms of online hostility",
      "Understand core protections in the EU Charter of Fundamental Rights and the Digital Services Act",
    ],
    prerequisites: [],
    status: "Published",
    passingScorePercent: 66,
    maxAssessmentAttempts: 5,
    certificateEligible: true,
    units: [
      {
        id: "u1-1",
        title: "Unit 1: Definitions & Fundamental Rights",
        lessons: [
          {
            id: "l1-1",
            title: "Defining Online Hate Speech vs. Free Expression",
            durationMinutes: 10,
            body: "Hate speech targets individuals or groups based on protected characteristics (such as ethnicity, religion, gender, sexual orientation, disability, or national origin) to promote hatred, discrimination, or violence.\n\nUnder **Article 11** and **Article 21** of the EU Charter of Fundamental Rights, democratic societies protect vigorous debate on policies and ideas while safeguarding human dignity and non-discrimination.",
            caseStudy: "A gaming server thread criticises a studio's pricing policy (protected opinion) versus replies blaming players of a specific nationality and calling for them to be banned from the community (group-targeted hostility).",
            activities: [
              {
                id: "act-1-tf",
                type: "true_false",
                prompt: "Strong criticism of a government ministry's education budget is considered hate speech under EU frameworks.",
                options: ["True", "False"],
                correctIndex: 1,
                explanation: "False — criticising public institutions or policies is protected political expression when it does not target people based on protected characteristics.",
                required: true,
              },
            ],
          },
          {
            id: "l1-2",
            title: "Forms of Online Hostility & Safe Civic Awareness",
            durationMinutes: 10,
            body: "Online hostility includes **explicit slurs**, **coded dog whistles**, **dehumanising memes**, and **coordinated pile-ons**.\n\nRecognising these forms early enables bystanders to support targeted peers privately and use platform notice-and-action mechanisms under the EU Digital Services Act (Article 16 & Article 28).",
            activities: [
              {
                id: "act-1-sort",
                type: "sorting",
                prompt: "Order these bystander steps from FIRST (1) to LAST (3) when encountering hostility online:",
                correctOrder: [
                  "Pause and check personal safety before reacting",
                  "Offer private support to the targeted peer",
                  "Document non-personal context and report via platform tools",
                ],
                explanation: "Safety comes first, followed by empathetic peer support and formal reporting.",
                required: true,
              },
              {
                id: "act-1-ref",
                type: "reflection",
                prompt: "Personal Reflection (saved only on your device): Why might young people hesitate to report hateful comments, and what makes a digital space feel welcoming?",
                explanation: "Thank you for reflecting. Remember never to include personal names in notes.",
                required: false,
              },
            ],
          },
        ],
      },
    ],
    preTest: [
      {
        id: "pre-1",
        type: "mcq",
        prompt: "Pre-Check: Which EU regulation requires online platforms to ensure a high level of privacy, safety, and security for minors?",
        options: ["Digital Services Act (Article 28)", "Schengen Border Code", "Common Agricultural Policy", "Erasmus+ Mobility Charter"],
        correctIndex: 0,
        explanation: "Article 28 of the EU Digital Services Act (Regulation (EU) 2022/2065) specifically protects minors online.",
        required: false,
      },
    ],
    postTest: [
      {
        id: "post-1",
        type: "mcq",
        prompt: "Which statement best characterises online hate speech?",
        options: [
          "Any disagreement about sports or music",
          "Communication targeting people based on protected characteristics to promote hatred, discrimination, or violence",
          "Constructive critique of a public law",
          "Asking a teacher for clarification",
        ],
        correctIndex: 1,
        explanation: "Hate speech targets people on the basis of protected characteristics to incite or promote hatred, discrimination, or violence.",
        required: true,
      },
      {
        id: "post-2",
        type: "mcq",
        prompt: "What is a 'dog whistle' in digital spaces?",
        options: [
          "An audio volume control",
          "Coded phrasing that looks neutral to general readers while signalling hostility to a specific audience",
          "An official EU verification badge",
          "A password manager",
        ],
        correctIndex: 1,
        explanation: "Dog whistles use coded expressions to evade moderation and claim plausible deniability.",
        required: true,
      },
      {
        id: "post-3",
        type: "scenario_decision",
        prompt: "Scenario: In a class group chat, an account posts a meme mocking a classmate's religion. What is the safest, most constructive response?",
        options: [
          "Reply with personal insults against the sender",
          "Reshare the meme so more people see how bad it is",
          "Check in privately with the targeted classmate, avoid amplifying the meme, and report it to a trusted teacher/platform tool",
          "Post the sender's home address",
        ],
        correctIndex: 2,
        explanation: "Private solidarity + non-amplification + reporting to trusted support protects dignity and safety without doxxing or escalating.",
        required: true,
      },
    ],
    references: [
      { label: "EU Charter of Fundamental Rights (EUR-Lex)", url: "https://eur-lex.europa.eu/eli/treaty/char_2012/oj" },
      { label: "Council of Europe — Bookmarks Manual", url: "https://www.coe.int/en/web/no-hate-campaign/bookmarks-connexions" },
    ],
    updatedAt: "2026-11-28T16:00:00.000Z",
  },
  "02": {
    id: "mod-02-en",
    contentGroupId: "cg-mod-02",
    locale: "en",
    num: "02",
    title: "Recognising Hate Online",
    description: "Build critical media literacy to identify coded language, ironic memes, scapegoating, and contextual cues across social platforms.",
    targetAudience: "Youth & Educators",
    ageGroup: "12–25",
    estimatedMinutes: 25,
    level: "beginner",
    tag: "Awareness",
    tagColor: "rgb(245,158,11)",
    icon: "🔍",
    learningObjectives: [
      "Recognise the spectrum from subtle stereotyping to explicit incitement",
      "Evaluate speaker context, satire, reporting, and plausible deniability",
      "Understand intersectional targeting across multiple identity dimensions",
    ],
    prerequisites: ["01"],
    status: "Published",
    passingScorePercent: 50,
    maxAssessmentAttempts: 5,
    certificateEligible: true,
    units: [
      {
        id: "u2-1",
        title: "Unit 1: Coded Language, Memes & Context",
        lessons: [
          {
            id: "l2-1",
            title: "Deconstructing Dog Whistles & Plausible Deniability",
            durationMinutes: 12,
            body: "Coded hostility relies on **plausible deniability** — using phrases like 'just asking questions' or ironic memes so the author can claim 'it was only a joke' if challenged.\n\nCritical readers ask: Does this content reduce an entire group to a threat or stereotype? Who is harmed if this narrative becomes normalised?",
            activities: [
              {
                id: "act-2-scn",
                type: "scenario_decision",
                prompt: "A post says: 'Why do \"certain people\" always ruin neighbourhoods? You know who I mean 👀'. How should you evaluate this?",
                options: [
                  "Treat it as harmless weather talk",
                  "Recognise it as a coded dog-whistle pattern inviting prejudiced assumptions without naming the group explicitly",
                  "Assume it is an official municipal notice",
                ],
                correctIndex: 1,
                explanation: "Vague group pointers paired with insinuating emojis are classic coded hostility cues.",
                required: true,
              },
            ],
          },
          {
            id: "l2-2",
            title: "Context & Intersectional Awareness",
            durationMinutes: 13,
            body: "Context determines whether a term is being cited in an educational news report, reclaimed by members of a community, or used to demean others.\n\n**Intersectionality** reminds us that individuals may experience overlapping prejudice — such as xenophobia combined with misogyny or ableism.",
            activities: [
              {
                id: "act-2-tf",
                type: "true_false",
                prompt: "Checking who is speaking, the surrounding thread, and whether the post is educational reporting helps prevent misclassifying content.",
                options: ["True", "False"],
                correctIndex: 0,
                explanation: "True — human contextual assessment is essential for fair, accurate media literacy.",
                required: true,
              },
            ],
          },
        ],
      },
    ],
    preTest: [],
    postTest: [
      {
        id: "post-2-1",
        type: "mcq",
        prompt: "Why do authors of hateful memes often use irony or humour?",
        options: [
          "To make academic citations easier",
          "To lower audience defences, increase sharing, and claim 'it was just a joke' when challenged",
          "To comply with WCAG accessibility",
          "Because platforms ban all images",
        ],
        correctIndex: 1,
        explanation: "Ironic framing is widely used to make exclusionary stereotypes more shareable while maintaining plausible deniability.",
        required: true,
      },
      {
        id: "post-2-2",
        type: "mcq",
        prompt: "What does an intersectional perspective highlight when analysing online harassment?",
        options: [
          "Only road traffic rules",
          "That people can be targeted across multiple overlapping aspects of their identity simultaneously",
          "That context never matters",
          "That only adults experience online hostility",
        ],
        correctIndex: 1,
        explanation: "Intersectional awareness recognises compound targeting across gender, ethnicity, religion, disability, or other characteristics.",
        required: true,
      },
    ],
    references: [
      { label: "ECRI General Policy Recommendation No. 15", url: "https://www.coe.int/en/web/european-commission-against-racism-and-intolerance/recommendation-no.15" },
    ],
    updatedAt: "2026-11-28T16:00:00.000Z",
  },
  "03": { id: "mod-03-en", contentGroupId: "cg-mod-03", locale: "en", num: "03", title: "Responding Safely", description: "Evidence-based bystander and self-care strategies for responding safely without escalating risk.", targetAudience: "Youth", ageGroup: "12–25", estimatedMinutes: 30, level: "intermediate", tag: "Skills", tagColor: "rgb(16,185,129)", icon: "🛡️", learningObjectives: [], prerequisites: ["01", "02"], status: "Draft", passingScorePercent: 70, maxAssessmentAttempts: 5, certificateEligible: true, units: [], preTest: [], postTest: [], references: [], updatedAt: "" },
  "04": { id: "mod-04-en", contentGroupId: "cg-mod-04", locale: "en", num: "04", title: "Reporting & Protecting Yourself", description: "Documenting illegal hate content safely and using DSA platform reporting and support channels.", targetAudience: "Youth", ageGroup: "12–25", estimatedMinutes: 20, level: "intermediate", tag: "Action", tagColor: "rgb(239,68,68)", icon: "📣", learningObjectives: [], prerequisites: ["01"], status: "Draft", passingScorePercent: 70, maxAssessmentAttempts: 5, certificateEligible: true, units: [], preTest: [], postTest: [], references: [], updatedAt: "" },
  "05": { id: "mod-05-en", contentGroupId: "cg-mod-05", locale: "en", num: "05", title: "Creating Counter-Narratives", description: "Designing constructive, empathy-led counter and alternative narratives inspired by Council of Europe methodologies.", targetAudience: "Youth & Educators", ageGroup: "12–25", estimatedMinutes: 35, level: "intermediate", tag: "Creative", tagColor: "rgb(139,92,246)", icon: "✏️", learningObjectives: [], prerequisites: ["01", "02"], status: "Draft", passingScorePercent: 70, maxAssessmentAttempts: 5, certificateEligible: true, units: [], preTest: [], postTest: [], references: [], updatedAt: "" },
  "06": { id: "mod-06-en", contentGroupId: "cg-mod-06", locale: "en", num: "06", title: "Digital Citizenship & Rights", description: "Practising ethical digital citizenship grounded in the EU Charter of Fundamental Rights.", targetAudience: "Youth & Educators", ageGroup: "12–25", estimatedMinutes: 25, level: "advanced", tag: "Rights", tagColor: "rgb(0,51,153)", icon: "⚖️", learningObjectives: [], prerequisites: ["01"], status: "Draft", passingScorePercent: 70, maxAssessmentAttempts: 5, certificateEligible: true, units: [], preTest: [], postTest: [], references: [], updatedAt: "" },
};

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

  const [mod, setMod] = useState<AcademyModuleRecord>(() => FALLBACK_MODULES[normalizedId]);
  const [viewStep, setViewStep] = useState<"pretest" | "lesson" | "posttest">("lesson");
  const [currentLessonIdx, setCurrentLessonIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizDone, setQuizDone] = useState(false);
  const [attemptsUsed, setAttemptsUsed] = useState(0);

  useEffect(() => {
    setMod(FALLBACK_MODULES[normalizedId]);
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
