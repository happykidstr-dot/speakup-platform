# Changelog — SpeakUP against Hate Platform

## [2.0.0-rc1] — 2026-11-28 (`v2-dev` Branch — Production Untouched)

### Added
- **SpeakUP Admin Studio (`/admin`) & API Layer (`MP-04`, `MP-05`, `MP-08`, `MP-12`):**
  - 9-role & partner-scoped RBAC (`lib/server/auth.ts`) with HMAC-SHA256 `HttpOnly` session cookies (`speakup_studio_session`).
  - Dynamic 30-block page builder (`components/DynamicBlockRenderer.tsx`, `/p/[slug]`), immutable page revision history with 1-click rollback, and immutable audit logs.
  - Multilingual content-group linking across `en`, `pl`, `ro`, `cs`, `et` with automatic `isOutdated` flagging when English source pages update and a shared glossary manager.
  - Private WP6 dissemination evidence workspace (`WP6-PARTNER-NNN`) with reviewer verification and UTF-8 BOM CSV exports (`/api/admin/export`).
- **Digital Learning Academy & Learner Tracker (`MP-06`):**
  - Structured `Unit → Lesson → Case Study → Interactive Activities` (`mcq`, `true_false`, `scenario_decision`, keyboard-accessible `sorting`, and local `reflection`) plus Pre-Check & Post-Assessment in `ModulePageClient.tsx`.
  - Anonymous on-device `My Learning & Certificates` hub (`/learn/my-learning`) locking certificates until all 6 modules are published and passed.
- **Educators, Resource Library, Research, Help & Impact Hubs (`MP-07` – `MP-12`):**
  - Institutional School & Youth NGO Network registration form (`/educators#join`) with zero student PII.
  - Multi-filter Resource Library (`/resources`) with cookieless interaction counters.
  - Guarded Responsible AI Learning Lab (`/toolkit`, `/api/ai/assist`) for Tools A–F with server-side Kill-Switch (disabled by default), rate limiting, PII & prompt-injection filters, and zero prompt retention.
  - Research & Good Practices Observatory (`/research`), 4-Country & EU Help Centre (`/help-centre`), and Public Impact & Transparency Observatory (`/impact`).
- **Accessibility, GDPR, Safeguarding & Sustainability (`MP-13` – `MP-15`):**
  - Restricted non-emergency Safeguarding Concern form (`/legal/safeguarding`) and full Legal Trust Centre (`/legal/privacy`, `/legal/gdpr`, `/legal/cookies`, `/legal/ai-transparency`, `/legal/terms`, `/legal/licensing`, `/accessibility`).
  - Post-Project 5-Year Sustainability Read-Only Archive Mode (`423 Locked` on dynamic submissions/AI) toggleable from `/admin`.
  - End-to-end automated verification suite (`scripts/verify-v2.mjs` — `53/53 PASSED`).

### Fixed & Removed
- Fixed Next.js 16 async `params` crash on `/learn/modules/[id]`, false `100%` progress on unpublished modules `03–06`, non-ISO `cz` language code (migrated to `cs`), broken SVG colour-vision filters, duplicate `#main-content` IDs, broken `404` legal/resource/pact links, and unverified placeholder metrics.
- Removed unused legacy root scripts (`update-disclaimer-trans.js`, `update-toolbar.js`, `update-trans.js`) on `v2-dev`.
