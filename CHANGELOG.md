# Changelog — SpeakUP against Hate Platform

All notable changes to the **SpeakUP against Hate** platform are documented in this file.  
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and tracks the SpeakUP V2.0 Master Prompt programme (`MP-00` – `MP-16`).

---

## [Unreleased — V2.0 Programme Initialisation] - 2026-11-28

### Added (`MP-00` & `MP-01`)
- **Governance & Programme Registers (`MP-00`):**
  - `MASTER_TASK_REGISTER.md` — Central orchestrator tracking all 17 Master Prompts (`MP-00`–`MP-16`) and granular tasks with strict acceptance gates.
  - `docs/DEVELOPMENT_LOG.md` — Chronological engineering log, architectural decisions, and phase checkpoints.
  - `docs/ARCHITECTURE.md` — As-is V1 static export analysis and target V2 modular architecture (Next.js 16 App Router, RBAC CMS, Multilingual `en/pl/ro/cs/et`, WP6 Dissemination, Safe AI Proxy, WCAG 2.2 AA).
  - `docs/QA_REPORT.md` — Living quality assurance baseline and test execution tracker.
  - `docs/SECURITY_REGISTER.md` — Security, GDPR privacy-by-design, and child-safeguarding (`12–18`) risk register.
  - `docs/CONTENT_REGISTER.md` — Inventory of all platform content items mapped to the 7-stage publication lifecycle (`Draft`, `Under Review`, `Translation Required`, `Approved`, `Scheduled`, `Published`, `Archived`) and verification status.
- **Complete Platform Audit & Backup Deliverables (`MP-01`):**
  - `docs/PLATFORM_AUDIT_REPORT.md` — Full technical, functional, UX, i18n, accessibility, SEO, and compliance audit (`P0`–`P3` findings).
  - `docs/PAGE_INVENTORY.md` — Complete route-by-route inventory covering existing pages, dynamic segments, and 6 missing `404` targets.
  - `docs/FUNCTIONAL_TEST_REGISTER.md` — Verification results for every route, navigation link, button, form, quiz, download trigger, language switch, and accessibility control.
  - `docs/DATABASE_ARCHITECTURE.md` — Current storage audit (`localStorage` + static TS files) and target V2 relational + blob schema supporting CMS blocks, translations, Academy, Resources, WP6 Dissemination Evidence, Pact, AI safety logs, and KPI Observatory.
  - `docs/BACKUP_AND_ROLLBACK_PLAN.md` — Source code, Netlify production deployment reference, database/media backup procedures, and zero-downtime rollback runbook.
  - `docs/PRIORITISED_DEVELOPMENT_BACKLOG.md` — Dependency-ordered `P0`–`P3` engineering backlog mapped across `MP-02` through `MP-15`.

### Changed
- **Zero production or functional code changes made during `MP-00` / `MP-01`**, strictly preserving the live baseline (`https://speakup-platform.netlify.app/`) prior to `MP-02` execution.

---

## [0.1.0 — V1 Baseline Audited State] - Prior to V2 Programme
- Initial Next.js `16.2.2` (`output: 'export'`) static multi-page frontend deployed to Netlify (`out/`).
- Client-side 5-language dictionary (`lib/translations.ts` using `en`, `pl`, `ro`, `cz`, `et`) via `LanguageContext` + `localStorage`.
- Pages implemented: `/` (Home), `/about`, `/learn`, `/learn/modules/[id]` (`01`–`02` populated, `03`–`06` fallback), `/educators`, `/toolkit`, `/community`, `/news`, `/policy`, `/contact`, and `not-found.tsx`.
- Client-side Accessibility Toolkit (`AccessibilityToolbar.tsx`, `useAccessibility.ts`, `useTTS.ts`, `useSTT.ts`) and EU CERV footer disclaimer card (`Footer.tsx`).
