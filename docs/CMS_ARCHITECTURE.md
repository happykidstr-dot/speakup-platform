# SpeakUP Admin Studio & Dynamic Block CMS Architecture (`MP-04`)

## 1. Architecture Summary
SpeakUP V2 introduces **SpeakUP Admin Studio** (`/admin`) backed by Next.js 16 Route Handlers (`/api/auth`, `/api/admin/studio`, `/api/admin/export`, `/api/public/hub`, `/api/public/submit`) and atomic structured persistence (`lib/server/store.ts` → `data/cms-db.json`, ready for zero-API-change swap to PostgreSQL / Netlify Database via the `CmsDatabaseSchema` repository interface in `lib/server/types.ts`).

## 2. 9-Role RBAC Matrix (`lib/server/auth.ts`)
| Role | Partner Scope | Key Permissions |
|---|---|---|
| `super_admin` | All 5 Partners | Full system, users, AI kill-switches, restricted safeguarding, archive mode |
| `project_coordinator` | All 5 Partners (FERI) | Approve/publish pages, verify WP6 evidence, toggle AI kill-switches, restricted safeguarding, exports |
| `partner_admin` | Own Partner | Edit pages, manage resources/media, submit WP6 evidence, moderate Pact, analytics |
| `wp_manager` | All Partners (WP scope) | Approve/publish pages, verify WP6 evidence, manage resources, analytics |
| `content_editor` | Own Partner | Create/edit Draft & Under Review pages/blocks, manage media & resources |
| `translator` | Assigned Locales | Edit multilingual page variants (`pl`, `ro`, `cs`, `et`) & glossary; cannot self-publish |
| `quality_reviewer` | All Partners | Review & approve/publish pages, translations, and WP6 evidence |
| `educator` | Own Partner | Manage educational resources and submit WP5/WP6 workshop evidence |
| `analytics_viewer` | All Partners | Read-only Impact Observatory, KPI register, and UTF-8 BOM CSV exports |

## 3. 30 Dynamic Content Blocks (`components/DynamicBlockRenderer.tsx`)
Supported block types: `hero_banner`, `rich_text`, `image`, `image_gallery`, `video`, `audio`, `podcast`, `pdf_viewer`, `downloadable_document`, `call_to_action`, `statistics`, `cards`, `accordion`, `faq`, `timeline`, `partner_logos`, `team_members`, `events`, `news_feed`, `newsletter`, `testimonials`, `quote`, `interactive_quiz`, `survey`, `contact_form`, `external_links`, `table`, `infographic`, `learning_module`, and `eu_funding_acknowledgement`.

## 4. Versioning, Workflow & Security
- **7 Publication Statuses:** `Draft`, `Under Review`, `Translation Required`, `Approved`, `Scheduled`, `Published`, `Archived`. Only `Published` items appear on `/api/public/hub` and `/p/[slug]`.
- **Immutable Revisions & Rollback:** Every `save_page` action stores a full `CmsRevision` snapshot (`restore_revision` supported in 1 click).
- **Upload Security:** `FORBIDDEN_UPLOAD_EXT` blocks `.exe`, `.bat`, `.cmd`, `.sh`, `.ps1`, `.php`, `.js`, `.html`, etc., and requires mandatory `altText`.
- **Audit Trail:** Every login, page edit, revision restore, WP6 verification, AI toggle, and archive-mode change appends an immutable `AuditLogEntry`.
