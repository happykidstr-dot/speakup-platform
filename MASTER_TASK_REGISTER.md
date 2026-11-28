# SpeakUP against Hate — Master Task Register (V2.0)

**Project:** SpeakUP against Hate (EU CERV Programme)  
**Live Production Reference:** https://speakup-platform.netlify.app/  
**Workspace:** `speakup-platform`  
**Governance Standard:** Master Prompt Set V2.0 (MP-00 to MP-16)  
**Last Updated:** 2026-11-28

> **Completion Rule (MP-00 & MP-16):** A task is only marked `PASSED` when it has been implemented, works as intended, enforces required permissions, satisfies WCAG 2.2 AA accessibility, addresses GDPR & child-safeguarding (ages 12–18) requirements, passes verification tests, and has up-to-date documentation.

---

## 1. Master Prompt Programme Overview (`2 / 17` Completed — `11.8%`)

| MP ID | Master Prompt Title | Priority | Dependencies | Implementation Status | Test Status | Primary Evidence / Deliverables | Outstanding Blockers / Approvals |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **MP-00** | Global Development Instructions | Mandatory | None | `PASSED` | `PASSED` | `MASTER_TASK_REGISTER.md`, `CHANGELOG.md`, `docs/DEVELOPMENT_LOG.md`, `docs/ARCHITECTURE.md`, `docs/QA_REPORT.md`, `docs/SECURITY_REGISTER.md`, `docs/CONTENT_REGISTER.md` | None — active governance baseline established. |
| **MP-01** | Platform Audit & Backup | Critical | MP-00 | `PASSED` | `PASSED` | `docs/PLATFORM_AUDIT_REPORT.md`, `docs/PAGE_INVENTORY.md`, `docs/FUNCTIONAL_TEST_REGISTER.md`, `docs/DATABASE_ARCHITECTURE.md`, `docs/BACKUP_AND_ROLLBACK_PLAN.md`, `docs/PRIORITISED_DEVELOPMENT_BACKLOG.md` | Local Git init & production Netlify snapshot verification prior to MP-02 code edits; Grant Agreement / DoA verification for project metadata. |
| **MP-02** | Project Compliance & Bug Fixes | Critical | MP-01 | `NOT STARTED` | `NOT TESTED` | Planned: `docs/PROJECT_COMPLIANCE_REPORT.md`, central Project Settings config, P0 route/module fixes | **Awaiting Approval:** Official Grant Agreement verification (`101292799`, `CERV-2025-CHAR-LITI`, `1 July 2026 – 30 June 2028`), official partner logos, licence choice (e.g. CC BY-NC-SA 4.0 vs CC BY 4.0). |
| **MP-03** | Navigation & User Experience | High | MP-02 | `NOT STARTED` | `NOT TESTED` | Planned: `docs/UX_IMPROVEMENT_REPORT.md`, 8-pillar dropdown navigation, breadcrumbs, global search, configurable homepage blocks | Depends on MP-02 route cleanup. |
| **MP-04** | Admin CMS & Dynamic Block Builder | Critical | MP-01, MP-02 | `NOT STARTED` | `NOT TESTED` | Planned: `docs/ADMIN_USER_GUIDE.md`, `docs/CMS_ARCHITECTURE.md`, SpeakUP Admin Studio, RBAC, 30-block builder, Media Library | **Architectural Decision Needed:** Managed DB + Auth + Blob Storage stack (see `docs/DATABASE_ARCHITECTURE.md`) & transition from static `output: 'export'` to Next.js hybrid runtime on Netlify. |
| **MP-05** | Multilingual Content Management | High | MP-02, MP-04 | `NOT STARTED` | `NOT TESTED` | Planned: `docs/TRANSLATION_MANAGEMENT_GUIDE.md`, `docs/MULTILINGUAL_QA_REPORT.md`, `en/pl/ro/cs/et` ISO routing, `hreflang`, side-by-side translation studio | Migrate legacy `cz` key to ISO 639-1 `cs` with backward-compatible redirect/localStorage migration. |
| **MP-06** | Digital Learning Academy | High | MP-04, MP-05 | `NOT STARTED` | `NOT TESTED` | Planned: `docs/ACADEMY_USER_GUIDE.md`, `docs/LEARNING_SYSTEM_QA_REPORT.md`, Academy → Module → Unit → Lesson → Activity → Assessment → Certificate | Official consortium curriculum content for Modules 01–06 across 5 languages. |
| **MP-07** | Educators & Resource Library | High | MP-04, MP-05 | `NOT STARTED` | `NOT TESTED` | Planned: `docs/RESOURCE_LIBRARY_GUIDE.md`, searchable Resource Library, School Network registration | Approved downloadable PDFs/worksheets from consortium partners. |
| **MP-08** | WP6 Dissemination & Media Centre | Critical | MP-04, MP-05 | `NOT STARTED` | `NOT TESTED` | Planned: `docs/WP6_DISSEMINATION_USER_GUIDE.md`, `docs/WP6_REPORTING_TEMPLATE.md`, Media Centre, Newsletter Issue 1 & Podcast 1 infrastructure, Partner Evidence Register, WP6 KPI Dashboard | Email delivery provider credentials (optional/gated); DoA WP6 targets verification. |
| **MP-09** | AI Tools & Safety | High | MP-04, MP-13 | `NOT STARTED` | `NOT TESTED` | Planned: `docs/AI_ARCHITECTURE.md`, `docs/AI_SAFETY_POLICY.md`, `docs/AI_TEST_REGISTER.md`, `docs/AI_COST_CONTROL.md`, Tools A–F with backend proxy & kill-switch | External LLM API key/gateway configuration & consortium child-safety sign-off before public activation. |
| **MP-10** | Community & Anti-Hate Pact | High | MP-04, MP-13 | `NOT STARTED` | `NOT TESTED` | Planned: `docs/COMMUNITY_MANAGEMENT_GUIDE.md`, `docs/COMMUNITY_SAFETY_REGISTER.md`, verified Pact system, Youth Ambassadors, Community Actions, Get Involved | Safeguarding & minor-anonymisation rules enforced prior to enabling public submissions. |
| **MP-11** | Research, Policy & EU Rights Centre | Medium | MP-04, MP-05 | `NOT STARTED` | `NOT TESTED` | Planned: `docs/RESEARCH_AND_POLICY_CONTENT_GUIDE.md`, Research Centre, Policy Centre, EU Rights Centre, Country Help Centre (PL/EE/CZ/RO), Good Practices Observatory | Verified national helpline/equality body contacts per partner country. |
| **MP-12** | Analytics & Impact Observatory | High | MP-04, MP-08, MP-10 | `NOT STARTED` | `NOT TESTED` | Planned: `docs/IMPACT_INDICATOR_REGISTER.md`, `docs/ANALYTICS_DATA_DICTIONARY.md`, `docs/REPORTING_USER_GUIDE.md`, Public Observatory, Private KPI & WP Monitoring, CSV/XLSX/PDF exports | Contractual KPI baseline & target values from approved DoA. |
| **MP-13** | Accessibility, GDPR & Safeguarding | Critical | MP-02..MP-12 | `NOT STARTED` | `NOT TESTED` | Planned: `docs/ACCESSIBILITY_REPORT.md`, `docs/PRIVACY_DATA_REGISTER.md`, `docs/SAFEGUARDING_IMPLEMENTATION_REPORT.md`, `docs/SECURITY_AUDIT_REPORT.md`, WCAG 2.2 AA, legal/trust pages | Legal controller details & consortium DPO/safeguarding officer sign-off on legal texts. |
| **MP-14** | Quality Assurance & Testing | Critical | MP-01..MP-13 | `NOT STARTED` | `NOT TESTED` | Planned: `docs/QA_MASTER_REPORT.md`, `docs/REGRESSION_TEST_REPORT.md`, `docs/RELEASE_READINESS_REPORT.md` | Full execution of functional, RBAC, i18n, WCAG, browser/device, performance, and security test suites. |
| **MP-15** | Deployment, Documentation & Sustainability | Critical | MP-14 | `NOT STARTED` | `NOT TESTED` | Planned: 14 operational handbooks, sustainability/archive mode, controlled production cutover checklist | **Explicit Production Deployment Approval Required.** |
| **MP-16** | Master Development Orchestrator | Mandatory | MP-00..MP-15 | `IN PROGRESS` | `NOT TESTED` | Continuous dependency enforcement, non-regression checks, and register maintenance across phases | Active throughout V2 lifecycle. |

---

## 2. Granular Task Register (Active & Next Phase)

| Task ID | MP | Priority | Description | Dependencies | Impl. Status | Test Status | Blockers / Required Approvals |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `T-00.1` | MP-00 | P0 | Establish V2 non-negotiable engineering, GDPR, child-safety (12–18), WCAG 2.2 AA, and 7-stage publication status governance | None | `PASSED` | `PASSED` | None |
| `T-00.2` | MP-00 | P0 | Initialise core living registers (`MASTER_TASK_REGISTER.md`, `CHANGELOG.md`, `DEVELOPMENT_LOG.md`, `ARCHITECTURE.md`, `QA_REPORT.md`, `SECURITY_REGISTER.md`, `CONTENT_REGISTER.md`) | `T-00.1` | `PASSED` | `PASSED` | None |
| `T-01.1` | MP-01 | P0 | Full static & functional audit of all routes, components, hooks, translations (`en/pl/ro/cz/et`), assets, dependencies, SEO, accessibility, and security | `T-00.2` | `PASSED` | `PASSED` | None |
| `T-01.2` | MP-01 | P0 | Produce `PLATFORM_AUDIT_REPORT.md`, `PAGE_INVENTORY.md`, `FUNCTIONAL_TEST_REGISTER.md`, `DATABASE_ARCHITECTURE.md`, `BACKUP_AND_ROLLBACK_PLAN.md`, `PRIORITISED_DEVELOPMENT_BACKLOG.md` | `T-01.1` | `PASSED` | `PASSED` | None |
| `T-01.3` | MP-01 | P0 | Execute local Git repository initialization, `v1.0.0-baseline` tag, and `v2-dev` isolated development branch + archive snapshot | `T-01.2` | `AWAITING APPROVAL` | `NOT TESTED` | Requires running Git init outside Google Drive sandbox restriction or developer shell execution (documented in `docs/BACKUP_AND_ROLLBACK_PLAN.md`). |
| `T-02.1` | MP-02 | P0 | Create central `lib/projectSettings.ts` with verified project metadata, work packages, consortium partners, EU emblem/disclaimer, and open licence config | `T-01.2` | `NOT STARTED` | `NOT TESTED` | Confirm Grant Agreement details (`101292799`, `CERV-2025-CHAR-LITI`, `01.07.2026–30.06.2028`) |
| `T-02.2` | MP-02 | P0 | Fix Next.js 16 async `params` bug in `app/learn/modules/[id]/page.tsx` and eliminate false `100%` progress on unpublished Modules `03–06` | `T-01.2` | `NOT STARTED` | `NOT TESTED` | None |
| `T-02.3` | MP-02 | P0 | Resolve all 6 broken `404` routes (`/resources`, `/community/pacts`, `/legal/privacy`, `/legal/gdpr`, `/accessibility`, `/legal/safeguarding`) and dead download/social buttons | `T-02.1` | `NOT STARTED` | `NOT TESTED` | Legal text review for draft status banners |
| `T-02.4` | MP-02 | P0 | Audit & quarantine/relabel all unverified statistics (`70%`, `52%`, `4 in 5`, `89%`), demo signatories, fictional youth stories, fabricated 2026 news items, and placeholder policy briefs | `T-02.1` | `NOT STARTED` | `NOT TESTED` | None — unverified claims will be removed or labelled clearly as educational/demo examples per MP-00/MP-02 |
