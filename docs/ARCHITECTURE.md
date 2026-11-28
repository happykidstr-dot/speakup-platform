# SpeakUP against Hate — Platform Architecture (`V1 As-Is` → `V2 Target`)

## 1. Executive Architectural Summary
The current **SpeakUP against Hate** platform (`v0.1.0`) is a purely client-rendered, statically exported Next.js `16.2.2` application (`output: 'export'`) deployed to Netlify (`https://speakup-platform.netlify.app/`). It has **no backend server, no database, no API endpoints, no authentication enforcement, and no CMS**.

To fulfil **Master Prompts 00–15** while **preserving the existing brand identity, UI components, working URLs, and accessibility toolbar**, V2 evolves the repository in place from a static brochure into a modular Next.js 16 App Router full-stack application backed by managed PostgreSQL, object/media storage, role-based authentication, a 7-stage editorial workflow, and a server-guarded AI gateway.

---

## 2. Current Architecture (`V1 As-Is`)

```mermaid
flowchart TD
  Visitor["Browser Visitor"] --> NetlifyCDN["Netlify Static CDN (publish: out/)"]
  NetlifyCDN --> StaticHTML["Next.js 16.2.2 Static Export (output: 'export')"]
  StaticHTML --> Providers["LanguageProvider + AccessibilityProvider"]
  Providers --> Pages["Client Pages ('use client' + inline styles + globals.css)"]
  Providers --> LocalStorage["Browser localStorage (speakup-locale, wk_a11y_*)"]
  Providers --> WebSpeech["Browser Web Speech API (useTTS / useSTT)"]
  Pages --> StaticTS["Hardcoded TS Objects (lib/translations.ts + page constants)"]
```

### Key Characteristics of `V1 As-Is`
| Layer | Current Implementation | Audit Assessment |
| :--- | :--- | :--- |
| **Framework** | Next.js `16.2.2` (App Router), React `19.2.4`, TypeScript `5` | Modern core; note Next.js 16 breaking changes (`async params`, `proxy.ts` convention). |
| **Styling** | `app/globals.css` custom CSS variables/utilities + extensive React inline `style={{...}}`; `@tailwindcss/postcss` v4 installed | Preserved in V2; design tokens in `globals.css` will be systematised into reusable UI primitives without altering visual identity. |
| **Rendering / Hosting** | `output: 'export'` in `next.config.mjs` → `out/` folder on Netlify (`NODE_VERSION = 20`) | Cannot execute Route Handlers, Server Actions, RBAC, or AI proxies until switched to Netlify Next.js hybrid runtime. |
| **Internationalisation** | Custom `LanguageContext` (`localStorage` key `speakup-locale`) reading monolithic `lib/translations.ts` (`en`, `pl`, `ro`, `cz`, `et`); `next-intl` installed but unused | Uses non-ISO `cz` instead of `cs`; lacks language URLs (`/en/...`, `/pl/...`), dynamic `<html lang>`, and `hreflang` metadata. |
| **Authentication** | `@clerk/nextjs` (`^7.0.11`) installed in `package.json` but completely unused | Zero active auth or RBAC. Needs clean consolidation in MP-04. |
| **Data & Forms** | No database; `/community` Pact form mutates ephemeral React state; `/contact` uses `setTimeout(1200)` simulation | Requires real persistence, validation, rate limiting, and minor-safe data minimisation. |
| **Accessibility** | Custom `AccessibilityToolbar` (`WCAG` helper controls, Web Speech TTS/STT) | Useful user-aid widget, but underlying DOM needs WCAG 2.2 AA fixes (unique landmarks, SVG colour-blind filters, dynamic `lang`, keyboard dropdowns). |

---

## 3. Target Architecture (`V2.0 Sustainable European Hub`)

```mermaid
flowchart TB
  subgraph Public["Public Multilingual Experience (en, pl, ro, cs, et)"]
    UI["Preserved SpeakUP Brand UI + WCAG 2.2 AA Components"]
    Nav["8-Pillar Navigation + Global Search + Breadcrumbs"]
    Academy["Digital Learning Academy (Modules → Units → Lessons → Activities → Certs)"]
    Hubs["Educators Hub · Resource Library · Media Centre · Community & Pact · Research & EU Rights · Impact Observatory"]
    SafeAI["AI Learning Lab (Tools A–F · Age-Safe · Kill-Switch)"]
  end

  subgraph Admin["SpeakUP Admin Studio (RBAC Enforced)"]
    Studio["25-Module Dashboard & 30-Block Dynamic Page Builder"]
    Workflow["7-Stage Editorial & Side-by-Side Translation Studio"]
    WP6["WP6 Dissemination Evidence Register & KPI Monitoring"]
  end

  subgraph Backend["Next.js 16 Server Layer (Netlify Hybrid Runtime)"]
    Proxy["Locale & Auth Route Protection (proxy.ts / Server Guards)"]
    API["Validated Server Actions & Route Handlers (Rate-Limited, Sanitised)"]
    AIGateway["Responsible AI Proxy (Provider Abstraction, Quota, Injection & Output Filters)"]
  end

  subgraph Data["Persistence & Storage Layer"]
    PG[("Managed PostgreSQL (Drizzle ORM)\nCMS · i18n · Academy · Resources · WP6 · KPIs · Audit Logs")]
    Blobs[("Secure Media & Document Storage\nPublic Approved Assets vs Private Partner Evidence")]
  end

  Public --> Proxy
  Admin --> Proxy
  Proxy --> API
  SafeAI --> AIGateway
  API --> PG
  API --> Blobs
  AIGateway --> PG
```

---

## 4. Core Architectural Standards (`MP-00` Non-Negotiables)

1. **In-Place Evolution & URL Preservation:** Existing working paths (`/`, `/about`, `/learn`, `/learn/modules/01..06`, `/educators`, `/toolkit`, `/community`, `/news`, `/policy`, `/contact`) remain valid or receive clean `301/308` locale-aware routing without breaking bookmarks.
2. **ISO 639-1 Language Architecture (`en`, `pl`, `ro`, `cs`, `et`):**
   - Separate **UI Interface Dictionaries** (version-controlled JSON/TS) from **Dynamic Editorial Content** (database-backed translation groups linked via `content_group_id` + `source_version`).
   - Legacy `cz` preferences in `localStorage` or query strings automatically normalise to `cs`.
3. **7-Stage Content Integrity State Machine:**
   - Every editorial, learning, resource, media, policy, and dissemination record enforces:
     `draft` → `under_review` → `translation_required` → `approved` → `scheduled` → `published` → `archived`.
   - Public queries strictly filter `publication_status = 'published'` and `verified = true`.
4. **9-Role Backend RBAC:**
   - `super_admin`, `project_coordinator`, `partner_admin`, `wp_manager`, `content_editor`, `translator`, `quality_reviewer`, `educator`, `analytics_viewer`.
   - Partner-scoped tenancy (`organisation_id` / country scope) enforced in server handlers and database queries—never frontend-only.
5. **Privacy-by-Design & Child-Safety-by-Design (Ages 12–18):**
   - Anonymous local-device learning progress (`localStorage` / non-identifying session) supported by default for youth learners (`MP-06`).
   - Zero public exposure of minor names/profiles on Anti-Hate Pact or Youth Ambassadors (`MP-10`, `MP-13`).
   - No fingerprinting or invasive third-party trackers; aggregated, privacy-preserving analytics (`MP-12`).
   - External AI calls (`MP-09`) run strictly server-side with PII scrubbing warnings, prompt-injection defences, rate/cost caps, and per-tool emergency disable switches (kept `disabled` by default until safety sign-off).
6. **Post-Project Sustainability Mode (`June 2028+`):**
   - Built-in static/read-only archive export capability and zero-vendor-lock-in PostgreSQL + open media export so the consortium can sustain the hub at minimal recurring cost after CERV grant completion (`MP-15`).
