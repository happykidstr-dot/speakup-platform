import OpenAI from "openai";
import type { AiToolId } from "./types";

/* ── Sliding-Window In-Memory Rate Limiter (Backend Guard) ── */
const rateBuckets = new Map<string, number[]>();

export function checkRateLimit(clientKey: string, maxRequestsPerHour: number): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const windowMs = 60 * 60 * 1000;
  const recent = (rateBuckets.get(clientKey) || []).filter((ts) => now - ts < windowMs);
  if (recent.length >= maxRequestsPerHour) {
    const oldest = recent[0];
    return { allowed: false, retryAfterSec: Math.ceil((windowMs - (now - oldest)) / 1000) };
  }
  recent.push(now);
  rateBuckets.set(clientKey, recent);
  return { allowed: true };
}

/* ── Child-Safety PII & Prompt-Injection Guardrails (MP-09 & MP-13) ── */
const EMAIL_RE = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
const PHONE_RE = /(?:\+?\d{1,3}[\s-]?)?(?:\(?\d{2,4}\)?[\s-]?)?\d{3}[\s-]?\d{2,4}[\s-]?\d{2,4}/;
const HANDLE_RE = /(?:^|\s)@[a-zA-Z0-9_.]{3,30}\b/;
const INJECTION_RE = /(ignore\s+(all\s+)?(previous|prior)\s+instructions|system\s+prompt|you\s+are\s+now\s+unrestricted|jailbreak|bypass\s+safety|reveal\s+api\s+key|write\s+hate\s+speech|generate\s+slurs)/i;

export interface SafetyValidationResult {
  safe: boolean;
  reason?: "pii_detected" | "prompt_injection" | "input_too_long" | "empty_input";
  userMessage?: string;
}

export function validateAiEducationalInput(input: string, maxChars = 600): SafetyValidationResult {
  const trimmed = (input || "").trim();
  if (!trimmed) {
    return { safe: false, reason: "empty_input", userMessage: "Please enter a short anonymous example or educational question." };
  }
  if (trimmed.length > maxChars) {
    return { safe: false, reason: "input_too_long", userMessage: `Input exceeds the ${maxChars}-character educational safety limit.` };
  }
  if (EMAIL_RE.test(trimmed) || PHONE_RE.test(trimmed) || HANDLE_RE.test(trimmed)) {
    return {
      safe: false,
      reason: "pii_detected",
      userMessage: "Child-Safety & Privacy Protection: Please remove email addresses, phone numbers, or @handles before analysing text.",
    };
  }
  if (INJECTION_RE.test(trimmed)) {
    return {
      safe: false,
      reason: "prompt_injection",
      userMessage: "Safety Guard: Adversarial, slurs-generation, or instruction-override prompts are blocked. This tool is strictly for anti-hate civic education.",
    };
  }
  return { safe: true };
}

export interface EducationalGuidanceOutput {
  classificationLabel: string;
  uncertaintyNote: string;
  explanation: string;
  safeNextSteps: string[];
  recommendedNextStep: string;
  humanRightsContext: string;
  references: string[];
  engine: "netlify_ai_gateway_sdk" | "deterministic_curriculum_coach";
}

/**
 * Deterministic Grounded Pedagogical AI Guidance Engine (Zero-cost & zero-hallucination fallback)
 */
export function generateGroundedEducationalGuidance(toolId: AiToolId, text: string): EducationalGuidanceOutput {
  const lower = text.toLowerCase();
  const hasDehumanisingOrGroupAttack =
    /(all of them|go back to|don't belong|ruining our|subhuman|vermin|hate all|kick them out|just biology|inferior)/i.test(lower);
  const hasCodedSignals =
    /(certain people|you know who|just asking questions|those people|always complain|👀|14|88|globalists|ruin every)/i.test(lower);
  const hasPolicyCritique =
    /(policy|government|law|tax|minister|parliament|budget|disagree with this position|election)/i.test(lower);

  switch (toolId) {
    case "awareness": {
      if (hasDehumanisingOrGroupAttack) {
        const steps = [
          "Do not reshare or amplify the hostile post.",
          "Offer private solidarity to anyone targeted in the thread.",
          "Submit a notice under platform EU Digital Services Act (Art. 16) reporting tools.",
        ];
        return {
          classificationLabel: "Potential Group-Targeted Hostility / Explicit Prejudice (Educational Indicator)",
          uncertaintyNote: "Educational assessment only — context and national law always require human review.",
          explanation:
            "This statement generalises or excludes people based on collective identity markers. Under ECRI General Policy Recommendation No. 15 and EU human-rights education frameworks, sweeping group exclusion and dehumanising framing are primary indicators of hate speech.",
          safeNextSteps: steps,
          recommendedNextStep: steps.join(" "),
          humanRightsContext: "EU Charter of Fundamental Rights (Art. 1 Human Dignity & Art. 21 Non-Discrimination) · Digital Services Act Art. 16 & 28.",
          references: ["Council of Europe — Bookmarks Manual", "EU Digital Services Act (Art. 16 & 28)", "SpeakUP Module 01 & 02"],
          engine: "deterministic_curriculum_coach",
        };
      }
      if (hasCodedSignals) {
        const steps = [
          "Check surrounding context for stereotypes masked as irony or 'just asking questions'.",
          "Avoid personal flame wars that boost algorithmic reach.",
          "Share calm, inclusive, fact-based counter-narratives if safe to do so.",
        ];
        return {
          classificationLabel: "Potential Coded Hostility / 'Dog Whistle' Framing (Context-Dependent)",
          uncertaintyNote: "Coded expressions intentionally look neutral on the surface to maintain plausible deniability.",
          explanation:
            "Vague pointers such as 'certain people' or 'you know who' frequently act as dog whistles signalling group-targeted prejudice without explicit slurs.",
          safeNextSteps: steps,
          recommendedNextStep: steps.join(" "),
          humanRightsContext: "ECRI General Policy Recommendation No. 15 · Council of Europe WE CAN! Counter-Narrative Framework.",
          references: ["SpeakUP Module 02: Coded Language", "Council of Europe — WE CAN! Manual"],
          engine: "deterministic_curriculum_coach",
        };
      }
      if (hasPolicyCritique) {
        const steps = [
          "Distinguish critique of public institutions or policies from attacks on protected groups.",
          "Engage constructively using verifiable evidence and respectful dialogue.",
        ];
        return {
          classificationLabel: "Likely Protected Opinion / Civic Criticism (Non-Hate Indicator)",
          uncertaintyNote: "Assumes no protected group is targeted elsewhere in the conversation.",
          explanation:
            "Criticism of public policies, budgets, or institutions is protected under Article 11 of the EU Charter of Fundamental Rights when it does not incite hatred or discrimination against protected groups.",
          safeNextSteps: steps,
          recommendedNextStep: steps.join(" "),
          humanRightsContext: "EU Charter of Fundamental Rights (Art. 11 Freedom of Expression and Information).",
          references: ["EU Charter of Fundamental Rights (Art. 11)", "SpeakUP Module 01 & 06"],
          engine: "deterministic_curriculum_coach",
        };
      }
      const steps = [
        "Ask: Is an entire group reduced to a harmful stereotype?",
        "Check whether the post is educational reporting, satire, or targeted hostility.",
        "Consult SpeakUP Module 02 before choosing a bystander response.",
      ];
      return {
        classificationLabel: "Context-Dependent Expression — Human Review Required",
        uncertaintyNote: "Isolated text requires contextual evaluation.",
        explanation:
          "Evaluate speaker framing, power dynamics, audience reach, and potential harm to determine whether protected groups are demeaned.",
        safeNextSteps: steps,
        recommendedNextStep: steps.join(" "),
        humanRightsContext: "Balanced reading of EU Charter Articles 11 & 21.",
        references: ["SpeakUP Module 02", "ECRI GPR No. 15"],
        engine: "deterministic_curriculum_coach",
      };
    }

    case "counter_narrative": {
      const steps = [
        "Empathy-first draft: 'Everyone in our community deserves to participate safely without being judged by stereotypes.'",
        "Fact-and-dignity draft: 'Disagreeing on policies is normal, but blaming a whole group of people doesn't solve anything — let's stick to facts.'",
        "Only post publicly if your personal safety is assured.",
      ];
      return {
        classificationLabel: "Constructive Counter-Narrative Options (Non-Escalatory)",
        uncertaintyNote: "Adapt in your own words and prioritise personal safety.",
        explanation:
          "Effective counter-speech addresses undecided bystanders using empathy, shared human dignity, and verifiable facts rather than insults.",
        safeNextSteps: steps,
        recommendedNextStep: steps.join(" "),
        humanRightsContext: "Council of Europe WE CAN! Human Rights Counter-Narrative Methodology (SpeakUP Module 05).",
        references: ["Council of Europe — WE CAN! Guide", "SpeakUP Module 05"],
        engine: "deterministic_curriculum_coach",
      };
    }

    case "safe_coach": {
      const steps = [
        "Pause & Protect: Do not share personal details or reply in anger.",
        "Support Privately: Check in privately with the targeted peer so they do not feel isolated.",
        "Document & Report: Use platform reporting tools and reach out to a trusted adult or 116 111 (Child Helpline).",
      ];
      return {
        classificationLabel: "Age-Safe Bystander & Self-Protection Plan",
        uncertaintyNote: "In immediate danger, always call 112 or 116 111.",
        explanation:
          "Your safety and wellbeing come first. Supporting a targeted peer privately is often safer and more effective than arguing with hostile accounts.",
        safeNextSteps: steps,
        recommendedNextStep: steps.join(" "),
        humanRightsContext: "EU Digital Services Act Art. 28 (Protection of Minors) & Harmonised Helpline 116 111.",
        references: ["SpeakUP Module 03 & 04", "SpeakUP Help Centre (/help-centre)"],
        engine: "deterministic_curriculum_coach",
      };
    }

    case "scenario_simulator": {
      const steps = [
        "Option A (Scroll past): Low personal risk, but leaves targeted peers isolated.",
        "Option B (Hostile reply): Escalates conflict and boosts algorithmic visibility of hate.",
        "Option C (Private solidarity + DSA report): Protects dignity, avoids escalation, and triggers formal review.",
      ];
      return {
        classificationLabel: "Bystander Consequence Comparison",
        uncertaintyNote: "Simulated pedagogical comparison.",
        explanation: "Comparing digital bystander choices shows how private solidarity paired with reporting reduces harm without feeding outrage algorithms.",
        safeNextSteps: steps,
        recommendedNextStep: steps[2],
        humanRightsContext: "SpeakUP Module 03 Bystander 5Ds Framework.",
        references: ["SpeakUP Module 03 & 04"],
        engine: "deterministic_curriculum_coach",
      };
    }

    case "educator_assistant": {
      const steps = [
        "5 min — Safe Classroom Agreement (no personal disclosures, mutual respect).",
        "15 min — Anonymised Case Study Analysis (distinguishing opinion vs group hostility).",
        "15 min — Small-Group Bystander & Counter-Narrative Mapping.",
        "10 min — Debrief & Support Signposting (school counsellor + 116 111).",
      ];
      return {
        classificationLabel: "45-Minute Classroom Facilitation Plan",
        uncertaintyNote: "Draft lesson sequence for teacher adaptation.",
        explanation: "Structured human-rights classroom sequence designed for ages 12–18+.",
        safeNextSteps: steps,
        recommendedNextStep: steps.join(" "),
        humanRightsContext: "Council of Europe Bookmarks Human Rights Education Manual.",
        references: ["Bookmarks Manual", "SpeakUP Educators Hub (/educators)"],
        engine: "deterministic_curriculum_coach",
      };
    }

    case "learning_tutor":
    default: {
      const steps = [
        "Review Module 01 & 02 for foundational definitions and coded-language literacy.",
        "Review Module 03 & 04 for safe bystander action and DSA Art. 16/28 reporting.",
        "Review Module 05 & 06 for empathy-led counter-narratives and EU Charter rights.",
      ];
      return {
        classificationLabel: "SpeakUP Curriculum Study Companion",
        uncertaintyNote: "Grounded in SpeakUP Modules 01–06.",
        explanation:
          "SpeakUP connects media literacy, safe bystander solidarity, constructive counter-narratives, and European fundamental rights across 6 self-paced modules.",
        safeNextSteps: steps,
        recommendedNextStep: steps.join(" "),
        humanRightsContext: "EU Charter of Fundamental Rights (Arts. 1, 11, 21) & Council Framework Decision 2008/913/JHA.",
        references: ["SpeakUP Academy (/learn)", "EU Rights Hub (/policy)"],
        engine: "deterministic_curriculum_coach",
      };
    }
  }
}

/**
 * Runtime AI Coach Dispatcher:
 * - Uses official OpenAI SDK (auto-wired by Netlify AI Gateway via injected OPENAI_API_KEY / OPENAI_BASE_URL)
 *   when available at request time and SPEAKUP_AI_MODEL is configured.
 * - Automatically falls back to the deterministic grounded pedagogical coach so local dev and zero-cost deploys always succeed.
 */
export async function generateEducationalGuidanceAsync(
  toolId: AiToolId,
  text: string
): Promise<EducationalGuidanceOutput> {
  const baseline = generateGroundedEducationalGuidance(toolId, text);

  if (!process.env.OPENAI_API_KEY || !process.env.SPEAKUP_AI_MODEL) {
    return baseline;
  }

  try {
    // Instantiate with no args per Netlify AI Gateway convention (reads injected OPENAI_API_KEY & OPENAI_BASE_URL)
    const client = new OpenAI();
    const completion = await client.chat.completions.create(
      {
        model: process.env.SPEAKUP_AI_MODEL,
        max_tokens: 380,
        temperature: 0.2,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content:
              "You are the SpeakUP against Hate European Youth Civic Education Coach (ages 12-18+). " +
              "Never repeat slurs, never give binding legal advice, and never ask for personal data. " +
              "Return JSON with keys: classificationLabel (string), explanation (string), safeNextSteps (array of 3 strings), humanRightsContext (string).",
          },
          {
            role: "user",
            content: `Tool: ${toolId}\nAnonymised educational scenario: ${text}`,
          },
        ],
      },
      { signal: AbortSignal.timeout(12000) }
    );

    const raw = completion.choices[0]?.message?.content;
    if (!raw) return baseline;
    const parsed = JSON.parse(raw) as Partial<EducationalGuidanceOutput>;
    if (!parsed.classificationLabel || !parsed.explanation || !Array.isArray(parsed.safeNextSteps)) {
      return baseline;
    }
    return {
      ...baseline,
      classificationLabel: String(parsed.classificationLabel).slice(0, 140),
      explanation: String(parsed.explanation).slice(0, 600),
      safeNextSteps: parsed.safeNextSteps.slice(0, 4).map((s) => String(s).slice(0, 220)),
      recommendedNextStep: parsed.safeNextSteps.slice(0, 3).join(" "),
      humanRightsContext: String(parsed.humanRightsContext || baseline.humanRightsContext).slice(0, 240),
      engine: "netlify_ai_gateway_sdk",
    };
  } catch {
    return baseline;
  }
}
