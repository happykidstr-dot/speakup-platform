# Responsible AI Learning Lab — Technical Architecture (`MP-09`)

## 1. Overview
SpeakUP WP4 provides two strictly separated layers on `/toolkit`:
1. **Curated Offline Educational Walkthrough:** Zero-network interactive case-study cards demonstrating how human-rights educators distinguish explicit hate, dog whistles, cyberbullying, and protected speech.
2. **Guarded Educational AI Coaches (Tools A–F via `POST /api/ai/assist`):**
   - `awareness` — Tool A: Hate Speech Awareness Coach
   - `counter_narrative` — Tool B: Counter-Narrative Coach
   - `safe_coach` — Tool C: Safe Response Coach
   - `scenario_simulator` — Tool D: Scenario Consequence Reflection
   - `educator_assistant` — Tool E: Educator Lesson Prompt Assistant
   - `learning_tutor` — Tool F: SpeakUP Knowledge-Base Study Tutor

## 2. Defence-in-Depth Pipeline (`lib/server/aiSafety.ts` & `app/api/ai/assist/route.ts`)
1. **Sustainability Archive Check:** Returns `423 Locked` when post-project read-only archive mode is active.
2. **Server-Side Emergency Kill-Switch:** Every tool defaults to `enabled: false`. Returns `403 TOOL_DISABLED_BY_SAFETY_GATE` unless explicitly enabled by `project_coordinator` or `super_admin` in `/admin`.
3. **Sliding-Window Rate Limiter:** Per-tool, per-client hourly quota (`25–30 req/hr`, `429 Too Many Requests`).
4. **Input Validation & PII/Injection Blocking:** Enforces `maxInputChars` (`500–600`), rejects emails, phone numbers, `@handles`, prompt-injection overrides, and requests to generate slurs/harassment (`400 Bad Request`).
5. **Zero Prompt Retention:** Learner free-text inputs are never persisted to disk or logs; only anonymous aggregate `invocations` and `safetyBlocks` counters increment.
