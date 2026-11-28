# Multilingual Content & Translation Management Guide (`MP-05`)

## 1. Supported ISO 639-1 Locales
- `en` — English (Consortium source language)
- `pl` — Polski (Poland — FERI & Smart Secure Networks)
- `ro` — Română (Romania — Universitatea Lucian Blaga din Sibiu)
- `cs` — Čeština (Czechia — Mission: Reconnect, z.s.; legacy `cz` auto-migrated in `LanguageContext.tsx`)
- `et` — Eesti (Estonia — Skill Empowerment Solutions OÜ)

## 2. Linked Content Groups & Outdated-Translation Detection
- Every multilingual page shares a `contentGroupId` across `en`, `pl`, `ro`, `cs`, and `et`.
- When the English (`en`) source page is updated in `/admin`, `sourceVersion` increments automatically and all non-English sibling records in the same `contentGroupId` are flagged `isOutdated = true` so partner linguists know a review is needed.

## 3. Honest Public Fallback Behaviour
- Dynamic CMS pages (`/p/[slug]`) query `/api/public/hub?slug=<slug>&locale=<locale>`.
- If the active locale has no `Published` translation yet, the platform serves the verified `en` edition with a prominent localized fallback banner (`isFallbackToEnglish: true`) rather than serving broken layouts, raw keys, or unreviewed machine translations.

## 4. Multilingual Glossary
- Managed in `/admin` (`Translations & Glossary` tab) to keep legal and pedagogical terms (`Hate speech`, `Counter-narrative`, `Child safeguarding`) consistent across all 5 languages.
