# SpeakUP against Hate — Navigation, User Experience & Homepage Optimisation Report (`MP-03`)

**Date:** 2026-11-28  
**Branch:** `v2-dev`  
**Master Prompt:** `MP-03` — Navigation, User Experience and Homepage Optimisation

---

## 1. Summary of Implemented UX & Navigation Enhancements

### 1.1 Eight-Pillar Accessible Primary Navigation (`components/Navbar.tsx`)
Preserving the SpeakUP logo, EU top bar, and brand palette, the top navigation has been upgraded to the 8-pillar European hub structure across all 5 languages (`en`, `pl`, `ro`, `cs`, `et`):
1. **Home** (`/`)
2. **About** (`/about` — Overview, Work Packages `WP1–WP6`, Timeline, Consortium, Contact)
3. **Academy** (`/learn` — Modules `01–06`, Preview Modules `01–02`, Certificates Info)
4. **Educators** (`/educators` — Teaching Overview, Lesson Plans, FAQ, Educator Community)
5. **AI & Tools** (`/toolkit` — Offline Hate Speech Awareness Demo, WP4 AI Lab Roadmap, Toolkit Packs, Ethical Use)
6. **Community** (`/community` — Anti-Hate Pact `/community/pacts`, Community Actions, Get Involved)
7. **Resources** (`/resources` — Searchable Resource Library, Policy Briefs `/policy`, EU Rights & DSA, Safeguarding & Help)
8. **Media Centre** (`/news` — Project Updates, Newsletters, Podcasts, Events, Press & EU Visibility)

**Accessibility & Keyboard Features:**
- `aria-current="page"` and visual active state via `usePathname()`.
- Split link + submenu toggle (`aria-haspopup="true"`, `aria-expanded`) supporting mouse hover, click, `Escape` key dismissal, and outside-click dismissal.
- Responsive mobile drawer (`<1120px`) with nested sub-links, 5-language pills, and automatic drawer close on navigation.

### 1.2 Breadcrumbs & Instant Global Search (`components/Breadcrumbs.tsx`, `components/GlobalSearchModal.tsx`)
- **Semantic Breadcrumbs:** Added `<nav aria-label="Breadcrumb">` across all inner pages (`/about`, `/learn`, `/learn/modules/[id]`, `/educators`, `/toolkit`, `/community`, `/resources`, `/news`, `/policy`, `/contact`, `/accessibility`, `/legal/*`).
- **Global Search (`Ctrl+K` / `Cmd+K`):** Modal search indexing all 6 Academy modules, core hub pages, EU legal references (`DSA`, `ECRI`, `FRA`, `Bookmarks`), and safeguarding/legal pages in the active language—compatible with Accessibility Voice Input (STT).

### 1.3 User-Oriented Homepage Blocks (`app/page.tsx`)
- **Hero + SpeakUP Floating Emblem Card:** Preserved intact with accurate consortium counters (`4` Countries · `5` Partners · `5` Languages · `24` Months).
- **Four Audience Pathways (`Learn`, `Teach`, `Explore`, `Act`):** Clear entry cards tailored to Young People, Teachers & Youth Workers, Digital Explorers, and Civic Organisers.
- **Verified European Context Indicators:** 4 cards with official Eurostat, EU FRA, and EUR-Lex DSA citations and source links.
- **Curriculum Preview with Honest Statuses:** Distinguishes live English Reference Previews (`01–02`) from `In Preparation` modules (`03–06`).
- **WP6 Media, Resource Library & Safeguarding Strip:** Direct pathways to Newsletter Issue #1 pre-registration, the searchable Resource Library, and Child Safeguarding (`112` / `116 111`).

### 1.4 Responsive Reflow & WCAG 2.2 AA Token Improvements (`app/globals.css`, `AccessibilityProvider.tsx`)
- Deduplicated `.hero-grid` and replaced rigid inline `1fr 1fr` / `240px 1fr` / `1fr 1.5fr` layouts with responsive CSS classes (`.grid-2col-responsive`, `.grid-contact-responsive`, `.module-layout-responsive`, `.module-card-responsive`) preventing horizontal overflow on `360px–768px` mobile screens.
- Added `@media (prefers-reduced-motion: reduce)` support.
- Fixed default root font size from `13px` back to `16px` (`100%`), removed duplicate `#main-content` ID collision, embedded hidden SVG colour-vision deficiency filters (`#protanopia-filter`, `#deuteranopia-filter`, `#tritanopia-filter`), and wired STT voice dictation into focused inputs.
- Added static-export-compatible `app/sitemap.ts` and `app/robots.ts`.
