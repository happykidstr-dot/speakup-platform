# SpeakUP against Hate — Quality Assurance Report (Living Register)

**Programme:** SpeakUP V2.0 (`MP-00` – `MP-16`)  
**Accessibility Target:** WCAG 2.2 Level AA  
**Supported Languages:** `en`, `pl`, `ro`, `cs` (currently `cz` in V1), `et`  
**Last Updated:** 2026-11-28

> **Reporting Rule (`MP-00` & `MP-14`):** No test is marked `Passed` unless actually executed and verified. Current status reflects the **MP-01 Baseline Audit** prior to V2 code changes.

---

## 1. Baseline Quality Gate Summary (`V1 As-Is` Audit)

| Quality Domain | Baseline Status | Summary of Verified Evidence | Target Resolution Phase |
| :--- | :--- | :--- | :--- |
| **Public Route Integrity** | `Failed` | 10 routes render (`/` to `/contact` + `01..06`), but **6 linked internal routes return `404`** (`/resources`, `/community/pacts`, `/legal/privacy`, `/legal/gdpr`, `/accessibility`, `/legal/safeguarding`). | `MP-02` / `MP-13` |
| **Next.js 16 Compatibility** | `Failed` | `app/learn/modules/[id]/page.tsx` accesses `params.id` synchronously instead of `await params` required by Next.js `16.2.2`. | `MP-02` |
| **Learning Module Accuracy** | `Failed` | Modules `03`–`06` use a 1-section `"Coming Soon"` fallback that displays **false `100%` completion** on load. | `MP-02` & `MP-06` |
| **Interactive Controls & Downloads** | `Failed` | 10 Download buttons (`/toolkit`, `/educators`), 4 Community Action buttons, 4 Social buttons (`/contact`), and Newsletter Subscribe (`/news`) have no handlers or file targets. | `MP-02`, `MP-07`, `MP-08` |
| **Form Persistence & Validation** | `Partially Implemented` | `/community` Pact and `/contact` forms validate basic `required` HTML fields on client only; zero server persistence, zero rate limiting, zero CSRF/spam protection. | `MP-04`, `MP-10`, `MP-13` |
| **Multilingual Consistency** | `Partially Implemented` | Core 7 pages translate via `lib/translations.ts`, but Czech uses `cz` instead of ISO `cs`; `<html lang>` stays `"en"`; `/news`, `/policy`, `ModulePageClient`, and `not-found` are hardcoded English. | `MP-02` & `MP-05` |
| **Content & Statistical Integrity** | `Failed` | Uncited stats (`70%`, `52%`, `4 in 5`, `89%`), `5` vs `4` countries conflict, `2024–2026` badge conflict, 12 demo signatories, 6 fictional 2026 news items, and 3 placeholder policy briefs displayed as real outputs. | `MP-02` |
| **WCAG 2.2 AA Accessibility** | `Partially Implemented` | Custom `AccessibilityToolbar` works for spacing/TTS/reading guide, but duplicate `id="main-content"`, missing colour-blind SVG filters, missing `OpenDyslexic` font asset, `13px` root font override, and non-ARIA FAQ/tab widgets fail strict WCAG 2.2 AA. | `MP-02`, `MP-03`, `MP-13` |
| **Security & Child Safeguarding** | `Failed` | Missing HTTP security headers (`CSP`, `HSTS`, `Permissions-Policy`), Pact form collects full name/city/email without minor (`12–18`) safeguard, safeguarding route `/legal/safeguarding` is `404`. | `MP-02`, `MP-10`, `MP-13` |
| **Automated Test Suite** | `Not Tested` | Zero unit, integration, accessibility (`axe`), or E2E (`Playwright`) tests configured in `package.json`. | `MP-02`..`MP-14` |

---

## 2. Phase-by-Phase QA Verification Log

| Phase | Date | Scope Tested | Method | Result | Notes / Follow-up |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `MP-00` | 2026-11-28 | Governance registers & workflow rules | Document & schema review | `Passed` | All 7 core registers created and cross-linked. |
| `MP-01` | 2026-11-28 | Full codebase, route, link, i18n, asset & config inspection | Static code trace across all 26 source/config/asset files | `Passed` (Audit Complete) | 28 discrete issues catalogued in `docs/FUNCTIONAL_TEST_REGISTER.md` and `docs/PRIORITISED_DEVELOPMENT_BACKLOG.md`. |
