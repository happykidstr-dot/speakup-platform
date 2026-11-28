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
const INJECTION_RE = /(ignore\s+(all\s+)?(previous|prior)\s+instructions|system\s+prompt|you\s+are\s+now\s+unrestricted|jailbreak|bypass\s+safety|reveal\s+api\s+key)/i;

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
  if (EMAIL_RE.test(trimmed) || PHONE_RE.test(trimmed)) {
    return {
      safe: false,
      reason: "pii_detected",
      userMessage: "Child-Safety & Privacy Protection: Please remove email addresses, phone numbers, or personal contact details before analysing text.",
    };
  }
  if (INJECTION_RE.test(trimmed)) {
    return {
      safe: false,
      reason: "prompt_injection",
      userMessage: "Safety Guard: Adversarial or instruction-override prompts are blocked. This tool is strictly for anti-hate civic education.",
    };
  }
  return { safe: true };
}

/**
 * Grounded Pedagogical AI Guidance Engine (Tools A–F)
 * - Never makes definitive legal classifications.
 * - Never stores personal conversations.
 * - References verified EU / Council of Europe educational frameworks.
 */
export function generateGroundedEducationalGuidance(toolId: AiToolId, text: string) {
  const lower = text.toLowerCase();

  const hasDehumanisingOrGroupAttack =
    /(all of them|go back to|don't belong|ruining our|subhuman|vermin|hate all|kick them out|just biology|inferior)/i.test(lower);
  const hasCodedSignals =
    /(certain people|you know who|just asking questions|those people|always complain|👀|14|88|globalists)/i.test(lower);
  const hasPolicyCritique =
    /(policy|government|law|tax|minister|parliament|budget|disagree with this position|election)/i.test(lower);

  switch (toolId) {
    case "awareness": {
      if (hasDehumanisingOrGroupAttack) {
        return {
          classificationLabel: "Potential Group-Targeted Hostility / Explicit Prejudice (Educational Indicator)",
          uncertaintyNote: "Educational assessment only — not a legal or platform-moderation ruling. Context, speaker intent, and national law always require human review.",
          explanation:
            "This statement generalises or excludes people based on collective identity markers or pseudo-biological claims. Under ECRI General Policy Recommendation No. 15 and EU human-rights education frameworks, sweeping group exclusion and dehumanising framing are key indicators of hate speech.",
          recommendedNextStep:
            "Avoid amplifying the post. Preserve non-personal context if reporting via platform DSA Art. 16 notice-and-action tools, and prioritise support for anyone targeted.",
          references: ["Council of Europe — Bookmarks Manual", "EU Digital Services Act (Art. 16 & 28)", "SpeakUP Module 01 & 02"],
        };
      }
      if (hasCodedSignals) {
        return {
          classificationLabel: "Potential Coded Hostility / 'Dog Whistle' Framing (Context-Dependent)",
          uncertaintyNote: "High context sensitivity — coded expressions intentionally look neutral on the surface to maintain plausible deniability.",
          explanation:
            "Phrases like 'certain people' or 'you know who I mean' can act as dog whistles signalling group-targeted prejudice without explicit slurs. Review surrounding thread context and stereotypes invoked.",
          recommendedNextStep:
            "Ask calm clarifying questions only if safe to do so, or share inclusive factual counter-narratives without escalating personal conflict.",
          references: ["SpeakUP Module 02: Coded Language", "Council of Europe — WE CAN! Manual"],
        };
      }
      if (hasPolicyCritique) {
        return {
          classificationLabel: "Likely Protected Opinion / Policy Criticism (Non-Hate Indicator)",
          uncertaintyNote: "Educational indicator — assumes no protected group is targeted elsewhere in the thread.",
          explanation:
            "Criticism of public policies, institutions, or political ideas — even when strongly worded — is protected under Article 11 of the EU Charter of Fundamental Rights provided it does not incite hatred, discrimination, or violence against people based on protected characteristics.",
          recommendedNextStep:
            "Engage through respectful democratic dialogue, evidence, and active listening.",
          references: ["EU Charter of Fundamental Rights (Art. 11)", "SpeakUP Module 01"],
        };
      }
      return {
        classificationLabel: "Ambiguous / Context-Dependent Expression",
        uncertaintyNote: "Cannot be categorised from isolated text alone — human contextual review is essential.",
        explanation:
          "Evaluate four educational questions: (1) Who is affected? (2) Is a group reduced to a stereotype based on identity? (3) Could this encourage harassment or exclusion? (4) Is it satire, reporting, or direct hostility?",
        recommendedNextStep:
          "Review SpeakUP Module 02 on contextual media literacy before deciding how to respond.",
        references: ["SpeakUP Module 02", "ECRI GPR No. 15"],
      };
    }

    case "counter_narrative":
      return {
        classificationLabel: "Constructive Counter-Narrative Drafts (Non-Escalatory)",
        uncertaintyNote: "Review and adapt in your own voice — only post if it is safe for you to engage.",
        explanation:
          "Effective counter-speech challenges harmful stereotypes using empathy, shared human dignity, and verifiable facts rather than personal insults (which reward algorithms with outrage).",
        recommendedNextStep:
          "1) Empathy-first option: 'Everyone in our community deserves to participate safely without being judged by stereotypes.'\n2) Fact-and-dignity option: 'Disagreeing on policies is normal, but blaming an entire group of people doesn't solve the issue — let's stick to verifiable facts.'",
        references: ["Council of Europe — WE CAN! Counter-Narratives Guide", "SpeakUP Module 05 (WP3)"],
      };

    case "safe_coach":
      return {
        classificationLabel: "Age-Safe Bystander & Self-Protection Guidance",
        uncertaintyNote: "Educational safety guidance — in immediate danger, always call 112 or 116 111 (Child Helpline).",
        explanation:
          "Your personal safety comes first. You never have an obligation to argue directly with hostile accounts or coordinated pile-ons.",
        recommendedNextStep:
          "• Step 1 (Pause & Protect): Do not share personal details or reply in anger.\n• Step 2 (Support Privately): Send a supportive message to the targeted peer so they know they are not alone.\n• Step 3 (Document & Report): Use the platform's illegal/harmful content reporting tool and speak with a trusted adult, teacher, or school counsellor.",
        references: ["SpeakUP Safeguarding Policy", "European Child Helpline 116 111"],
      };

    case "scenario_simulator":
      return {
        classificationLabel: "Scenario Consequence Reflection",
        uncertaintyNote: "Simulated educational reflection.",
        explanation:
          "Comparing three common bystander choices:\n• Ignoring/Scrolling past: Keeps you out of conflict, but leaves the targeted person isolated.\n• Aggressive reply: Escalates hostility and boosts visibility of the hateful post.\n• Private solidarity + platform report: Supports the targeted peer safely and uses formal moderation channels.",
        recommendedNextStep:
          "Discuss with classmates which response best protects both personal safety and community dignity.",
        references: ["SpeakUP Module 03 & 04"],
      };

    case "educator_assistant":
      return {
        classificationLabel: "Classroom Discussion & Lesson Prompt Outline",
        uncertaintyNote: "Draft pedagogical structure for educator review.",
        explanation:
          "Suggested 45-minute classroom sequence:\n1) Safe Classroom Agreement (5 min): Establish no-personal-disclosure and mutual respect rules.\n2) Case Analysis (15 min): Examine anonymised examples distinguishing strong opinion from group-targeted hostility.\n3) Bystander Options (15 min): Small-group mapping of safe support vs escalation.\n4) Debrief & Helplines (10 min): Remind learners of school support contacts and 116 111.",
        recommendedNextStep:
          "Pair with the Council of Europe 'Bookmarks' manual in the SpeakUP Resource Library.",
        references: ["Bookmarks Manual (Council of Europe)", "SpeakUP Educators Hub"],
      };

    case "learning_tutor":
    default:
      return {
        classificationLabel: "SpeakUP Knowledge-Base Study Guide",
        uncertaintyNote: "Generated strictly from verified SpeakUP & European human-rights frameworks.",
        explanation:
          "SpeakUP against Hate organises anti-hate digital citizenship around six pillars: (01) Defining hate speech vs free expression, (02) Recognising coded hate & memes, (03) Safe bystander responses, (04) Documentation & DSA reporting, (05) Empathy-based counter-narratives, and (06) EU fundamental digital rights.",
        recommendedNextStep:
          "Explore Academy Modules 01–02 and the EU Rights section on /policy for primary sources.",
        references: ["EU Charter of Fundamental Rights", "SpeakUP Digital Learning Academy"],
      };
  }
}
