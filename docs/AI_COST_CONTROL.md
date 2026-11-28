# Responsible AI Cost & Quota Control Policy (`MP-09`)

## 1. Built-In Cost & Abuse Protections
1. **Default-Off Kill-Switch:** Zero external API spend occurs while tools are in their default disabled state (`enabled: false`).
2. **Grounded Rule-Based Pedagogical Engine:** Default guidance generation in `lib/server/aiSafety.ts` runs locally on deterministic curriculum templates with zero per-token external billing risk.
3. **Strict Character Caps:** Every tool enforces `maxInputChars` (`500–600` characters) on both client and server (`app/api/ai/assist/route.ts`).
4. **Per-Hour Sliding Window Quotas:** `checkRateLimit` caps invocations at `25–30` requests/hour per client key (`429` returned on excess).
5. **Post-Project Archive Lock:** Enabling `sustainabilityArchiveMode` in `/admin` disables all dynamic AI endpoints permanently (`423`) for zero-maintenance 5-year hosting.
