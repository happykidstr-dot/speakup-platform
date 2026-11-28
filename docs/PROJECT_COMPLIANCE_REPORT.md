# SpeakUP against Hate — Project Compliance, Content Accuracy & Bug Fix Report (`MP-02`)

**Date:** 2026-11-28  
**Branch:** `v2-dev` (Baseline preserved at `v1.0.0-baseline` on `main`)  
**Master Prompt:** `MP-02` — Project Compliance, Content Accuracy and Bug Fixes

---

## 1. Before-and-After Evidence Matrix

| Compliance / Bug Area | Before (`v1.0.0-baseline`) | After (`MP-02` on `v2-dev`) | Verification Status |
| :--- | :--- | :--- | :--- |
| **Central Project Settings** | Scattered hardcoded strings; `5 Countries` on Home/News vs `4 Countries, 5 Partners` on About; `2024–2026` badge; unverified `Strand 2` claim. | Centralised in `lib/projectSettings.ts`: Project `101292799`, `CERV-2025-CHAR-LITI`, `1 July 2026 – 30 June 2028` (`24` months), `4` Countries (`PL, EE, CZ, RO`), `5` Partners, `5` ISO Languages (`en, pl, ro, cs, et`), `WP1–WP6`. | `Implemented` |
| **Module `undefined` Runtime Error** | `app/learn/modules/[id]/page.tsx` read `params.id` synchronously, breaking Next.js `16.2.2` async `params` contract. | Converted to `async function ModulePage` with `const { id } = await params;` + safe normalized ID guard in `ModulePageClient.tsx`. | `Implemented` |
| **False `100%` Progress on Coming Soon Modules** | Modules `03–06` had a 1-item fallback array causing progress bar to show `Section 1 of 1 — 100%` immediately. | Unpublished Modules `03–06` carry `released: false`, render `0% — Not Yet Released` progress bar, and display an honest WP3 Curriculum Preparation card. | `Implemented` |
| **Module Sidebar Quiz Lock Bug & Raw Markdown** | Clicking sidebar sections while in Quiz view failed to exit Quiz; `**Explicit hate**` showed raw asterisks. | Sidebar buttons reset `setQuizStarted(false)`; `renderFormattedLine()` safely renders `<strong>` elements without `dangerouslySetInnerHTML`. | `Implemented` |
| **6 Broken `404` Internal Routes** | `/resources`, `/community/pacts`, `/legal/privacy`, `/legal/gdpr`, `/accessibility`, and `/legal/safeguarding` all returned `404`. | All 6 routes created and linked cleanly (`app/resources/page.tsx`, `app/community/pacts/page.tsx`, `app/legal/privacy/page.tsx`, `app/legal/gdpr/page.tsx`, `app/accessibility/page.tsx`, `app/legal/safeguarding/page.tsx`). | `Implemented` |
| **Uncited Public Statistics** | Home page displayed `70%`, `52%`, `4 in 5`, `89%` with zero citations or URLs. | Replaced with `VERIFIED_EU_CONTEXT_STATISTICS` citing Eurostat (`isoc_ci_ifp_fu`, `isoc_cisci_ax`), EU FRA, and EU Digital Services Act (Reg. 2022/2065 Art. 28) with publication date, scope, methodology, and official EUR-Lex/Eurostat/FRA URLs. | `Implemented` |
| **Fabricated Demo Project Outputs** | 12 fake Pact signatories, 3 fictional youth stories (`Kristiina, 17`), 6 fabricated 2026 news posts (`1,000 Signatories`, `Sibiu TPM`), and 3 fake Policy Briefs (`PB-2026-01..03`). | All fabricated project outputs removed. Replaced with honest publication statuses (`Published`, `In Preparation`, `Scheduled`) + verified external EU/CoE instruments (`Bookmarks`, `WE CAN!`, `EU Charter`, `DSA`, `ECRI GPR 15`). | `Implemented` |
| **Dead Download Buttons & Silent Contact Loss** | 10 dead PDF Download buttons with fake file sizes (`4.2 MB`); `/contact` used `setTimeout(1200)` discarding messages silently (including Safeguarding!). | Fake file sizes & dead buttons replaced with transparent `WP3/WP5 In Preparation` badges; `/contact` & `/news` newsletter pre-registration use transparent pre-addressed `mailto:` dispatch + clipboard fallback + `112` / `116 111` emergency clarification. | `Implemented` |
| **Minor PII & Safeguarding (`12–18`)** | Pact form asked for full name, email, and city for `"under 25"` with public wall display. | Selecting `Under 18` activates Youth Privacy Protection: zero name/email/city inputs shown, on-device anonymous pledge only, zero minor names published. | `Implemented` |
| **ISO Language Code & Dynamic `<html lang>`** | Czech keyed as `"cz"`; `<html lang="en">` never updated. | Migrated to ISO 639-1 `"cs"` across all dictionaries, TTS/STT hooks, and toolbar (auto-migrating legacy `"cz"` in `localStorage`); `LanguageProvider` updates `document.documentElement.lang` dynamically. | `Implemented` |
| **EU Visibility & Open Licensing** | Footer and About used different disclaimers; no open-licence distinction notice. | Unified official EACEA disclaimer across all 5 languages + `CC BY-NC-SA 4.0` educational output licence notice clearly distinguished from EU emblems and partner trademarks. | `Implemented` |

---

## 2. Items Flagged for Formal Consortium Sign-Off
1. **Official Partner Vector/PNG Emblems:** `partner-feri.svg`, `partner-mission-reconnect.svg`, `partner-ulbs.svg`, and `partner-ssn.svg` remain clean typographic badges until each partner supplies its official high-resolution institutional logo file.
2. **DPO Legal Sign-Off:** `/legal/privacy`, `/legal/gdpr`, and `/legal/safeguarding` display an explicit `Draft Framework — Pending Consortium DPO & Legal Approval` banner until formally signed off by FERI & partner legal leads.
