# SpeakUP against Hate — Complete Platform Audit Report (`MP-01`)

**Project:** SpeakUP against Hate (EU CERV Programme)  
**Audited Production Reference:** https://speakup-platform.netlify.app/  
**Audited Codebase:** `speakup-platform` (`v0.1.0`)  
**Audit Date:** 2026-11-28  
**Methodology:** Exhaustive static code inspection, route/component dependency trace, translation dictionary verification (1,142 lines), WCAG 2.2 AA & GDPR/Child-Safety review across all 26 repository files.

---

## 1. Executive Summary

The existing **SpeakUP against Hate** platform provides a clean, visually coherent European civic-education frontend with strong brand identity (EU Blue `#003399`, Civic Primary `#0D6EFD`, EU Gold `#FFCC00`, Youth Accent `#FF6437`), 10 working public page templates, a 5-language client-side UI dictionary (`en`, `pl`, `ro`, `cz`, `et`), and an interactive client-side Accessibility Toolkit with Web Speech TTS/STT.

However, the platform is currently a **pure static prototype (`output: 'export'`) with zero backend infrastructure** and exhibits **critical functional, content-compliance, accessibility, and child-safeguarding issues** that must be resolved systematically in V2:
- **8 `P0 Critical` issues** (including a Next.js 16 `params` async bug on `/learn/modules/[id]`, false `100%` progress on empty modules `03–06`, **6 broken `404` internal routes**, non-functional PDF download buttons, unverified/fabricated demo content & statistics, country/date metadata conflicts, minor PII collection risk on the Pact form, and uninitialised local Git version control).
- **11 `P1 High` issues** (absence of CMS/database/auth/API layers, unused `@clerk/nextjs` and `next-intl` packages, non-ISO `cz` language code instead of `cs`, static `<html lang="en">`, hardcoded English pages `/news`, `/policy`, `ModulePageClient`, missing colour-blind SVG filters & `OpenDyslexic` font asset, duplicate `id="main-content"`, Google Fonts IP leakage, and missing HTTP security headers).
- **6 `P2 Medium` issues** (missing `sitemap.ts` / `robots.ts` / `hreflang`, desktop-only fixed 2-column inline grids breaking narrow mobile screens, non-ARIA accordions/tabs, duplicate `.hero-grid` CSS, `13px` default root font override, leftover root `update-*.js` scripts).
- **3 `P3 Low` issues** (unoptimised inline `<img>` usage, inline event hover styles instead of CSS classes, boilerplate `README.md`).

---

## 2. Domain-by-Domain Technical & Functional Audit

### 2.1 Public Pages & Navigation Links
- **Implemented Pages (10 route templates, 15 concrete URLs):** `/`, `/about`, `/learn`, `/learn/modules/01`..`06`, `/educators`, `/toolkit`, `/community`, `/news`, `/policy`, `/contact`, plus custom `not-found.tsx`.
- **Broken Internal Links (`404` — P0):**
  1. `/resources` — Linked from `Footer.tsx` ("Resource Library").
  2. `/community/pacts` — Linked from `app/page.tsx` ("Sign the Pact" CTA).
  3. `/legal/privacy` — Linked from `Footer.tsx` and `app/toolkit/page.tsx`.
  4. `/legal/gdpr` — Linked from `Footer.tsx`.
  5. `/accessibility` — Linked from `Footer.tsx`.
  6. `/legal/safeguarding` — Linked from `Footer.tsx` and `app/toolkit/page.tsx`.
- **Navigation UX Gaps:** `Navbar.tsx` has no active-route visual indicator (`usePathname`), no dropdown menus for sub-sections, no breadcrumbs, and no global search.

### 2.2 Frontend Architecture, Components & Layouts
- **Framework:** Next.js `16.2.2` (App Router) + React `19.2.4` + TypeScript `5`.
- **Critical Next.js 16 Bug (`P0`):** In Next.js 16, dynamic route `params` is a `Promise`. `app/learn/modules/[id]/page.tsx` declares `{ params }: { params: { id: string } }` and passes `params.id` synchronously to `<ModulePageClient id={params.id} />`, resulting in `id === undefined` (`Module undefined` fallback).
- **Component Structure:** Every page is marked `"use client"` at the top level and manually renders `<Navbar />` and `<Footer />` rather than sharing a public route-group layout (`app/(public)/layout.tsx`). This prevents per-page Server Metadata (`generateMetadata`) and duplicates layout wrappers.
- **Styling:** `app/globals.css` defines clean CSS variables and utility classes, alongside heavy inline `style={{...}}` objects in page components. Lines `281–293` and `339–351` of `globals.css` define `.hero-grid` twice with conflicting `grid-template-columns`.

### 2.3 Backend Services, Database, Auth, APIs & CMS
- **Backend / APIs:** None (`app/api/` does not exist; `output: 'export'` disables server handlers).
- **Database:** None. All content is hardcoded in TypeScript files (`lib/translations.ts`, `ModulePageClient.tsx`, `app/news/page.tsx`, `app/policy/page.tsx`, `app/community/page.tsx`).
- **Authentication & Authorisation:** None. `@clerk/nextjs` (`^7.0.11`) is listed in `package.json` but is never imported, configured, or wrapped in `layout.tsx`.
- **CMS:** None. Every text or media update currently requires editing TypeScript source files and redeploying.

### 2.4 Translation Architecture (`i18n`)
- **Current Mechanism:** `contexts/LanguageContext.tsx` stores `locale` in `localStorage` (`speakup-locale`) and reads from `lib/translations.ts` (1,142 lines covering `en`, `pl`, `ro`, `cz`, `et`). `next-intl` (`^4.9.0`) is installed in `package.json` but completely unused.
- **Identified Gaps (`P1`):**
  - Uses `"cz"` (country code shorthand) instead of ISO 639-1 `"cs"` (Czech language code mandated by `MP-00` & `MP-05`).
  - `<html lang="en">` in `app/layout.tsx` never updates when switching languages.
  - URLs are not localised (no `/en/...`, `/pl/...` or `hreflang` tags), preventing multilingual SEO indexing and language-specific link sharing.
  - **Untranslated Pages/Strings:** `app/news/page.tsx` (100% English), `app/policy/page.tsx` (100% English), `ModulePageClient.tsx` (Modules `01–02` lessons, quizzes, UI buttons 100% English), `app/not-found.tsx` (100% English), `Navbar.tsx` (`♿ Accessibility` button hardcoded English), `app/learn/page.tsx` hero stats (`Total learning time`, etc. hardcoded English), `app/contact/page.tsx` bottom SLA strip hardcoded English.

### 2.5 File Storage, Downloads & Form Submissions
- **Downloads (`P0`):** All 4 download buttons on `/toolkit#downloads` and all 6 download buttons on `/educators` are plain `<button>` elements without `onClick` handlers or file links; no PDFs exist in `public/`. All 3 download buttons on `/policy` link to `/contact`.
- **Forms (`P0/P1`):**
  - `/community` Anti-Hate Pact form appends only to in-memory `useState(signatories)` (lost on page refresh; never persisted or verified).
  - `/contact` form runs `await new Promise(r => setTimeout(r, 1200))` and shows `"Message Sent!"` without transmitting any message!
  - `/news` Newsletter `"Subscribe"` button has neither state nor form handler.

### 2.6 Learning Modules (`Academy`), AI Tools & Community
- **Learning Modules (`P0`):**
  - Only Modules `01` and `02` have English lesson text and quizzes (3 and 2 questions respectively).
  - Modules `03`, `04`, `05`, and `06` render a 1-section `"Coming Soon"` fallback whose progress bar displays **`Section 1 of 1 — 100%`** immediately upon opening.
  - Markdown bold syntax (`**Explicit hate**`) in Module `01` section 3 is rendered as raw asterisks because `content.split("\n")` renders plain `<p>` text without markdown parsing.
  - No persistent learner progress (`My Learning`) or certificate generation exists despite `/learn` advertising *"Complete all 6 modules and earn your certificate"*.
- **AI Tools (`P1`):** `/toolkit` renders 4 static pre-written text cards (`Explicit Hate Speech`, `Coded Hate`, `Strong Opinion`, `Pseudoscientific Hate`) with a badge saying `"● ACTIVE"`. There is no live AI analysis, counter-narrative tool, safe response coach, or backend safety proxy yet.
- **Community & Content Integrity (`P0`):**
  - `app/community/page.tsx` hardcodes 12 fictional/demo signatories (`Ana Kovács`, `Marek Wiśniewski`, etc.) and 3 unverified youth stories (including `"Kristiina, 17"`).
  - `app/news/page.tsx` hardcodes 6 fictional milestone articles (`March 2026 – August 2026`, including `"1,000 Signatories"`).
  - `app/policy/page.tsx` hardcodes 3 fictional policy briefs (`PB-2026-01..03`).
  - `app/page.tsx` hardcodes 4 uncited statistics (`70%`, `52%`, `4 in 5`, `89%`) and `"5 Countries"` (conflicting with `"4 Countries, 5 Partners"` on `/about`).

### 2.7 Mobile Responsiveness, Accessibility (WCAG 2.2 AA), SEO & Security
- **Mobile Responsiveness (`P2`):** Several sections use hardcoded inline `gridTemplateColumns: "1fr 1fr"` or `"240px 1fr"` or `"1fr 1.5fr"` without media-query collapse (`app/page.tsx` line 124, `app/about/page.tsx` line 56, `app/educators/page.tsx` line 96, `app/community/page.tsx` line 122, `app/contact/page.tsx` line 77, `ModulePageClient.tsx` line 176), causing horizontal squeeze on `<768px` mobile viewports!
- **Accessibility (`P1`):**
  - Duplicate `id="main-content"` on both `AccessibilityProvider.tsx` (`<div id="main-content">`) and every page's `<main id="main-content">`.
  - `useAccessibility.ts` sets `fontSize` state to `13` (`13px`) by default, shrinking body typography below `globals.css`'s `16px`.
  - `colorBlindMode` applies `filter: url(#protanopia-filter)` etc., but no `<svg><filter id="protanopia-filter">` exists in the DOM—making the feature a no-op/invisible filter risk.
  - `dyslexiaFont` sets `fontFamily: "'OpenDyslexic', sans-serif"`, but `OpenDyslexic` is never loaded via `@font-face` or `next/font`.
  - Tabs (`/community`) lack `role="tablist"`, `role="tab"`, `aria-selected`; FAQs (`/educators`) and partner accordions (`/contact`) lack `aria-expanded` and `aria-controls`.
- **SEO (`P2`):** No `sitemap.ts`, no `robots.ts`, no per-route `Metadata` (all pages are `"use client"` inheriting root title `"SpeakUP against Hate"`), no canonical URLs, no `hreflang` alternates.
- **Security & Privacy (`P0/P1`):** Missing HTTP security headers in `netlify.toml`; runtime Google Fonts CSS `@import` leaks visitor IPs; Pact form lacks minor (`12–18`) PII protection; Contact form fakes delivery silently (risking lost safeguarding disclosures!).

---

## 3. Summary of What Works, What Is Broken, What Is Missing & Consortium Approvals Needed

| Category | Evidence-Based Status |
| :--- | :--- |
| **What Works Well** | Brand identity & design tokens (`globals.css`); responsive sticky `Navbar` with mobile drawer; EU co-funding top bar & 5-language Footer disclaimer layout; 5-language client dictionary (`en/pl/ro/cz/et`) across Home, About, Learn list, Educators, Toolkit demo, Community UI, and Contact UI; Web Speech TTS (`en-GB` + partner voices) & STT error handling; static 4-scenario hate-speech recognition demo (`/toolkit`); Quiz state machine on Modules `01–02`. |
| **What Is Broken (`P0`)** | 1) Next.js 16 sync `params.id` bug on `/learn/modules/[id]`; 2) False `100%` progress bar on Coming Soon Modules `03–06`; 3) 6 broken `404` links (`/resources`, `/community/pacts`, `/legal/privacy`, `/legal/gdpr`, `/accessibility`, `/legal/safeguarding`); 4) 10 dead Download buttons + dead Subscribe/Action/Social buttons; 5) Silent fake Contact submission (`setTimeout`) & ephemeral Pact submission; 6) Country/date inconsistencies (`5` vs `4` countries; `2024–2026` vs `2026–2028`) and fabricated demo news/policy/signatories/stories; 7) Mobile layout overflow on inline `1fr 1fr` / `240px 1fr` grids; 8) Missing colour-blind SVG filters & `OpenDyslexic` font asset. |
| **What Is Missing for V2** | Git repository & `v2-dev` branch; Managed PostgreSQL + Blob Storage + Backend RBAC Auth; SpeakUP Admin Studio & 30-block builder (`MP-04`); ISO `cs` URL-based multilingual CMS (`MP-05`); Full 6-module × 5-language Academy & Certificates (`MP-06`); Real Resource Library & School Network (`MP-07`); WP6 Media Centre, Newsletter/Podcast & Partner Dissemination Evidence Register (`MP-08`); Backend-guarded AI Lab (`MP-09`); Research, Policy, EU Rights & Country Help Centres (`MP-11`); Impact & KPI Observatory (`MP-12`); Verified Legal/Safeguarding texts (`MP-13`); Automated QA suite (`MP-14`). |
| **Requires Consortium Approval** | 1) Official Grant Agreement metadata confirmation (`101292799`, `CERV-2025-CHAR-LITI`, `01.07.2026–30.06.2028`, WP list & WP6 targets); 2) Official high-res partner logos (replacing placeholder SVGs for FERI, Mission: Reconnect, ULBS, SSN) & verified partner contact emails; 3) Open licence choice for project outputs (e.g. `CC BY-NC-SA 4.0` or `CC BY 4.0`); 4) Managed DB/Auth/Email/AI provider selection & credentials; 5) DPO & Safeguarding Officer approval of legal/privacy/safeguarding texts before removing draft banners. |
