# SpeakUP against Hate — Complete Page & Route Inventory (`MP-01`)

**Audit Date:** 2026-11-28  
**Build Mode:** Next.js `16.2.2` (`output: 'export'`, `trailingSlash: true`)

---

## 1. Existing Implemented Routes (`app/`)

| Route Pattern | Source File | Render Type | Nav / Footer Linked? | Translations (`en/pl/ro/cz/et`) | Audit Status | Key Findings |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/` | `app/page.tsx` | Client (`"use client"`) | Yes (Logo) | 5 languages (`t.*` + local `moduleTitles`/`moduleTags`) | `PARTIAL (Has P0 Issues)` | Hero says `5 Countries` (should be `4`); uncited stats (`70%`, `52%`, `4 in 5`, `89%`); bottom CTA links to broken `/community/pacts`; inline `1fr 1fr` problem grid breaks on mobile. |
| `/about/` | `app/about/page.tsx` | Client (`"use client"`) | Yes (Navbar) | 5 languages (`t.aboutPage`) | `PARTIAL (Has P0/P1 Issues)` | Badge says `2024–2026`; `cervDesc` cites `Strand 2` instead of verified call; 4 of 5 partner logos are placeholder SVGs; inline `1fr 1fr` grid breaks on mobile. |
| `/learn/` | `app/learn/page.tsx` | Client (`"use client"`) | Yes (Navbar & Footer) | Partial (`t.learnPage`, hero stats hardcoded `en`) | `PARTIAL (Has P1/P2 Issues)` | Hero stat labels (`Total learning time`, `WCAG AA`, etc.) hardcoded English; promises certificate not yet implemented; `gridTemplateColumns: "auto 1fr auto"` tight on `<480px`. |
| `/learn/modules/[id]/` (`01`–`06`) | `app/learn/modules/[id]/page.tsx` + `ModulePageClient.tsx` | Server wrapper (`generateStaticParams`) + Client | Yes (from `/` & `/learn` & `/educators`) | **Hardcoded `en` only** | `BROKEN (P0)` | **P0:** Sync `params.id` breaks Next.js 16 async `params` contract (`Module undefined`); Modules `03–06` are `"Coming Soon"` but show **`100%` progress**; raw `**markdown**` asterisks shown in Mod `01`; fixed `240px 1fr` sidebar breaks mobile. |
| `/educators/` | `app/educators/page.tsx` | Client (`"use client"`) | Yes (Navbar & Footer) | 5 languages (`t.educatorsPage`) | `PARTIAL (Has P0/P1 Issues)` | All 6 resource `Download` buttons are non-functional (`<button>` with no handler/file); FAQ accordion lacks `aria-expanded`; inline `1fr 1fr` curriculum grid breaks mobile. |
| `/toolkit/` | `app/toolkit/page.tsx` | Client (`"use client"`) | Yes (Navbar & Footer) | 5 languages (`t.toolkitPage`) | `PARTIAL (Has P0 Issues)` | 4 scenario demo cards work well, but header badge says `● ACTIVE` AI; all 4 PDF `Download` buttons are dead; bottom buttons link to `404` `/legal/safeguarding` and `/legal/privacy`. |
| `/community/` | `app/community/page.tsx` | Client (`"use client"`) | Yes (Navbar & Footer) | 5 languages (`t.communityPage`) | `PARTIAL (Has P0 Issues)` | Hardcoded 12 demo signatories & 3 fictional youth stories (incl. minor age 17); Pact form only mutates local React state & lacks minor PII safeguards; 4 `Start →` action buttons are dead; inline `1fr 1fr` grid breaks mobile. |
| `/news/` | `app/news/page.tsx` | Client (`"use client"`) | Yes (Navbar & Footer) | **Hardcoded `en` only** (`t` imported but unused) | `PARTIAL (Has P0/P1 Issues)` | Contains 6 fabricated 2026 news items (`1,000 Signatories`, `Sibiu TPM`, etc.); `Read More` links all point to `/contact`; `Subscribe` button is completely dead; untranslated. |
| `/policy/` | `app/policy/page.tsx` | Client (`"use client"`) | Yes (Footer) | **Hardcoded `en` only** (`t` imported but unused) | `PARTIAL (Has P0/P1 Issues)` | Contains 3 fabricated Policy Briefs (`PB-2026-01..03`); `Download PDF` buttons point to `/contact`; untranslated. |
| `/contact/` | `app/contact/page.tsx` | Client (`"use client"`) | Yes (Footer & CTAs) | Partial (`t.contactPage`, bottom SLA strip hardcoded `en`) | `PARTIAL (Has P0/P1 Issues)` | Form simulates `setTimeout(1200)` and falsely reports `"Message Sent!"` without sending/storing data (critical risk for `Safeguarding Concern` submissions!); 4 social buttons are dead; partner emails require consortium verification; inline `1fr 1.5fr` grid breaks mobile. |
| `404 Fallback` | `app/not-found.tsx` | Client (`"use client"`) | System 404 | **Hardcoded `en` only** | `WORKING (Needs i18n)` | Clean fallback UI with links to `/`, `/learn`, `/toolkit`; needs 5-language translation in `MP-03`/`MP-05`. |

---

## 2. Linked But Missing Routes (`404 Broken Routes — P0 Critical`)

| Missing Route | Linked From | Link Label (`EN`) | Severity | Target Resolution |
| :--- | :--- | :--- | :--- | :--- |
| `/resources` | `components/Footer.tsx` (line 13) | `Resource Library` | **P0 Critical** | Create `/resources` route in `MP-02` (honest library shell) → full searchable Digital Resource Library in `MP-07`. |
| `/community/pacts` | `app/page.tsx` (line 210) | `🤝 Sign the Pact` | **P0 Critical** | Point CTA to `/community#pact` (or create `/community/pacts` route/redirect) in `MP-02` → full Anti-Hate Pact hub in `MP-10`. |
| `/legal/privacy` | `components/Footer.tsx` (line 15), `app/toolkit/page.tsx` (line 300) | `Privacy Policy` / `🔒 Privacy Policy` | **P0 Critical** | Create `/legal/privacy` route with structured GDPR framework & legal review status banner in `MP-02` → CMS-managed legal doc in `MP-13`. |
| `/legal/gdpr` | `components/Footer.tsx` (line 15) | `GDPR Notice` | **P0 Critical** | Create `/legal/gdpr` route with transparent processing summary & review status in `MP-02` → full register alignment in `MP-13`. |
| `/accessibility` | `components/Footer.tsx` (line 15) | `Accessibility` | **P0 Critical** | Create `/accessibility` Accessibility Statement route based on actual audit status + toolkit guide in `MP-02` → WCAG 2.2 AA verified statement in `MP-13`. |
| `/legal/safeguarding` | `components/Footer.tsx` (line 15), `app/toolkit/page.tsx` (line 299) | `Safeguarding` / `🛡️ Safeguarding Policy` | **P0 Critical** | Create `/legal/safeguarding` Youth & Child Safeguarding page with clear non-emergency notice & verified national helplines placeholder in `MP-02` → full `MP-13` safeguarding workflow. |

---

## 3. Planned V2 Navigation & Route Expansion Map (`MP-03` – `MP-15`)

All future routes will support locale prefixes (`/en/...`, `/pl/...`, `/ro/...`, `/cs/...`, `/et/...`) while preserving backward-compatible redirects from legacy unprefixed paths:
- **About (`/about`):** Overview, Consortium, Objectives, Work Packages, Timeline
- **Academy (`/academy` + alias `/learn`):** Modules (`01–06`), Activities, Quizzes, My Learning Progress, Certificates
- **Educators (`/educators`):** Handbook, Lesson Plans, Workshop Toolkit, Training Materials, School Network
- **AI & Tools (`/toolkit` / `/ai-tools`):** Hate Speech Awareness, Counter-Narrative Tool, Safe Response Coach, Scenario Simulator, Educator Assistant, AI Tutor (all gated behind `MP-09` safety controls)
- **Community (`/community`):** Anti-Hate Pact, Youth Ambassadors, Community Actions, Get Involved
- **Resources (`/resources`):** Resource Library, Research Centre, Policy Briefs (`/policy`), EU Rights Centre, Good Practices, Country Help Centre
- **Media Centre (`/media` + aliases `/news`):** News, Newsletters, Podcasts, Videos, Events, Campaigns, Press Kit
- **Trust & Legal (`/legal/*`, `/accessibility`):** Privacy, GDPR, Cookies, Terms, Accessibility Statement, Safeguarding, AI Transparency, Licensing
- **SpeakUP Admin Studio (`/admin/*`):** Protected RBAC dashboard, Dynamic Block Builder, Translation Studio, WP6 Dissemination Evidence Register, KPI & WP Monitoring
