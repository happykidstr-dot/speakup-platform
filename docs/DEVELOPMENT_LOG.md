# SpeakUP V2.0 — Development Log (`MP-00` – `MP-15`)

- **2026-11-28 (Phase 1 — Audit, Baseline & Compliance `MP-00`–`MP-03`):**
  - Snapshotted `main` at `v1.0.0-baseline` (`9c888ac`) and branched `v2-dev`.
  - Completed full route/codebase audit (`docs/PLATFORM_AUDIT_REPORT.md`), central project identity (`lib/projectSettings.ts`), ISO `cs` locale migration, WCAG 2.2 AA toolbar fixes, 8-pillar dropdown navigation, breadcrumbs, and `Ctrl+K` search.
- **2026-11-28 (Phase 2 — Admin CMS, Multilingual Engine & Backend APIs `MP-04`–`MP-05`):**
  - Transitioned `next.config.mjs` to Next.js 16 hybrid/server mode (`netlify.toml` `publish = ".next"`).
  - Implemented `lib/server/types.ts`, `lib/server/auth.ts`, `lib/server/aiSafety.ts`, `lib/server/store.ts`, `/api/auth`, `/api/admin/studio`, `/api/admin/export`, `/api/public/hub`, `/api/public/submit`, `/api/ai/assist`, `DynamicBlockRenderer.tsx` (30 block types), `/p/[slug]`, and `/admin`.
- **2026-11-28 (Phase 3 — Public Hubs, Safeguarding, QA & Sustainability `MP-06`–`MP-15`):**
  - Upgraded Academy player (`ModulePageClient.tsx` + `/learn/my-learning`), School Network form (`/educators#join`), multi-filter `/resources`, WP6 Media Centre (`/news`), Responsible AI Lab (`/toolkit`), Minor-Safe Pact (`/community`), `/research`, `/help-centre`, `/impact`, and Legal Trust Centre (`/legal/*`).
  - Removed legacy `update-*.js` scripts, verified `npm run build` (`40/40` routes, `0` TS errors), and passed `node scripts/verify-v2.mjs` (`53/53 PASSED`).
