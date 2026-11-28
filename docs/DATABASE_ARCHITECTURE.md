# SpeakUP against Hate — Database & Storage Architecture (`MP-01` Audit & `V2` Blueprint)

**Audit Date:** 2026-11-28  
**Current V1 Persistence:** **None** (Zero database, zero server storage; static TypeScript files + browser `localStorage` keys `speakup-locale` and `wk_a11y_*`).

---

## 1. Current Storage Audit (`V1 As-Is`)

| Data Domain | Current Storage Location | Persistence & Integrity | Audit Finding |
| :--- | :--- | :--- | :--- |
| UI Translations (`en, pl, ro, cz, et`) | `lib/translations.ts` (static bundle, ~97 KB) | Read-only at runtime | Monolithic; mixes UI labels with editorial content, fake resources, and demo stories. |
| Learning Modules (`01–06`) | `app/learn/modules/[id]/ModulePageClient.tsx` | Read-only at runtime; quiz state lost on refresh | English-only; Modules `03–06` empty; no learner progress storage. |
| Pact Signatories & Stories | `app/community/page.tsx` (`useState`) | Lost on page reload | 12 hardcoded demo names; zero server persistence or duplicate/minor checks. |
| News & Policy Briefs | `app/news/page.tsx`, `app/policy/page.tsx` | Read-only at runtime | Hardcoded fabricated demo arrays in component files. |
| Contact Enquiries | `app/contact/page.tsx` (`setTimeout`) | **Discarded immediately** | Critical defect: displays success message without saving or emailing data. |
| User Preferences | Browser `localStorage` (`speakup-locale`, `wk_a11y_*`) | Client device only | Privacy-friendly (no cookies required for basic a11y/lang preferences) — **keep for anonymous UX in V2**. |

---

## 2. Recommended V2 Database & Storage Stack (Netlify-Native, Zero Lock-In)

Because the platform is hosted on **Netlify** (`https://speakup-platform.netlify.app/`), V2 should adopt a clean, portable, GDPR-compliant EU-region architecture with minimal third-party dependencies:

1. **Relational Database:** **PostgreSQL 16+ (EU Region — e.g. Frankfurt `eu-central-1`)** via **Netlify Database (Neon Postgres)** or **Supabase Postgres**, accessed through **Drizzle ORM** (lightweight, TypeScript-strict, SQL migration files versioned in `db/migrations/`).
2. **Object / Media Storage:** **Netlify Blobs** (or S3-compatible EU bucket) split into two strict security zones:
   - `public-media`: Approved public PDFs, toolkits, campaign graphics, podcast audio, verified partner logos.
   - `private-evidence`: Partner WP6 dissemination evidence uploads, safeguarding logs, internal deliverable drafts (accessible **only** via authenticated RBAC server stream).
3. **Authentication & Session Security:** Consolidate onto **Auth.js / custom HttpOnly session + Argon2id + TOTP MFA** stored in PostgreSQL (removing unused `@clerk/nextjs` unless consortium explicitly prefers Clerk EU instance), ensuring zero external per-MAU lock-in after June 2028.

---

## 3. V2 Core Relational Schema Blueprint (Supporting `MP-02` – `MP-15`)

```mermaid
erDiagram
  ORGANISATIONS ||--o{ USERS : employs
  USERS ||--o{ USER_ROLES : assigned
  USERS ||--o{ AUDIT_LOGS : generates

  CONTENT_ITEMS ||--o{ CONTENT_TRANSLATIONS : localizes
  CONTENT_TRANSLATIONS ||--o{ CONTENT_BLOCKS : composes
  CONTENT_TRANSLATIONS ||--o{ CONTENT_REVISIONS : versions

  ACADEMY_MODULES ||--o{ ACADEMY_UNITS : contains
  ACADEMY_UNITS ||--o{ ACADEMY_LESSONS : contains
  ACADEMY_LESSONS ||--o{ ACADEMY_ACTIVITIES : includes

  RESOURCES }o--|| ORGANISATIONS : authored_by
  WP6_EVIDENCE_RECORDS }o--|| ORGANISATIONS : reported_by
  KPI_DEFINITIONS ||--o{ KPI_MEASUREMENTS : tracks
```

### Domain Table Groups (Planned Migrations)

| Schema Group | Core Tables | Key Columns & Integrity Rules | Master Prompt |
| :--- | :--- | :--- | :--- |
| **1. Governance, Identity & RBAC** | `project_settings`, `organisations`, `work_packages`, `users`, `roles`, `user_roles`, `sessions`, `audit_logs` | Enforces 9 roles (`super_admin`, `project_coordinator`, `partner_admin`, `wp_manager`, `content_editor`, `translator`, `quality_reviewer`, `educator`, `analytics_viewer`) + `organisation_id` partner scoping + immutable `audit_logs`. | `MP-02`, `MP-04`, `MP-13` |
| **2. Multilingual CMS & Block Builder** | `content_items`, `content_translations`, `content_blocks`, `content_revisions`, `glossary_terms`, `ui_messages` | `content_items.id` links all 5 locales (`en`, `pl`, `ro`, `cs`, `et`); `publication_status` enum (`draft`, `under_review`, `translation_required`, `approved`, `scheduled`, `published`, `archived`); `source_version` auto-flags outdated translations; JSONB typed payload for 30 block types. | `MP-04`, `MP-05` |
| **3. Media Repository** | `media_assets`, `media_usages` | Stores `visibility` (`public` vs `private_wp6`), `mime_type`, `byte_size`, `sha256_hash`, localized `alt_text`, `copyright_holder`, `licence_code` (e.g. `CC-BY-NC-SA-4.0`), `approval_status`. | `MP-04`, `MP-07`, `MP-08` |
| **4. Digital Learning Academy** | `academy_modules`, `academy_units`, `academy_lessons`, `academy_activities`, `academy_assessments`, `certificate_templates`, `issued_certificates` | Supports 6 official modules × 5 languages (30 tracks); anonymous device progress via client storage + optional privacy-minimal verified completion hash for certificates; never marks empty modules complete. | `MP-06` |
| **5. Educators, Resource Library & School Network** | `resources`, `resource_translations`, `school_network_submissions` | Rich metadata (`resource_type`, `target_audience`, `age_group`, `topic`, `wp_code`, `version`, `licence`, `accessibility_notes`); aggregated privacy-safe view/download counters; zero student PII in `school_network_submissions`. | `MP-07` |
| **6. WP6 Dissemination & Media Centre** | `news_posts`, `newsletters`, `newsletter_subscribers`, `podcast_episodes`, `events`, `event_registrations`, `campaign_assets`, `wp6_dissemination_evidence` | Double opt-in & consent timestamp on `newsletter_subscribers`; multilingual transcripts on `podcast_episodes`; `public` vs `consortium_private` flag on `events`; private partner evidence register with `verified_reach` & reviewer sign-off. | `MP-08` |
| **7. Responsible AI Lab** | `ai_tool_configs`, `ai_knowledge_sources`, `ai_safety_events`, `ai_usage_quotas` | Per-tool `enabled` kill-switch (default `false`), model/rate/token caps, zero default retention of user prompts, anonymised safety-violation & cost counters. | `MP-09` |
| **8. Community, Pact & Safeguarding** | `pact_signatures`, `youth_ambassador_programmes`, `community_actions`, `participation_requests`, `safeguarding_reports` | Deduplicated email hash + minor-safe rule (`is_minor` → never display name publicly); restricted encrypted access to `safeguarding_reports` (`super_admin` / designated safeguarding officer only). | `MP-10`, `MP-13` |
| **9. Research, Policy, EU Rights & Help Centre** | `research_entries`, `policy_publications`, `eu_rights_topics`, `country_help_contacts`, `good_practices` | Mandatory `source_url`, `publication_date`, `last_verified_at` (periodic verification alerts for national helplines), distinction between SpeakUP outputs and external research. | `MP-11` |
| **10. Analytics & Impact Observatory** | `analytics_daily_aggregates`, `kpi_definitions`, `kpi_measurements`, `wp_deliverables`, `wp_milestones` | Cookieless/non-fingerprinting daily aggregates (`country`, `locale`, `category`, `metric_type`) with k-anonymity small-group suppression (`count < 5`); traceable `calculation_method` and `contractual_source` on every KPI. | `MP-12` |

---

## 4. Migration & Data Integrity Rules
1. **Forward-only numbered SQL migrations** (`db/migrations/0001_initial_core.sql`, etc.) committed to Git and tested on preview branches before any production apply.
2. **Seed separation:** `db/seeds/verified-baseline.ts` (approved project metadata & UI strings only) strictly separated from `db/seeds/dev-fixtures.ts` (never executed in production).
3. **Soft-delete & Archive:** Editorial records transition to `archived` rather than hard-deleting audit history; personal data honours GDPR erasure (`DELETE` / cryptographic anonymisation) within retention schedules.
