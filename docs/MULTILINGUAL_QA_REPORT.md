# Multilingual Quality Assurance Report (`MP-05`)

## 1. Verification Scope
- **UI Dictionary Parity:** `lib/translations.ts` + `lib/i18n-ext.ts` verified across all 5 ISO locales (`en`, `pl`, `ro`, `cs`, `et`).
- **Document Language Attribute:** `LanguageContext.tsx` dynamically updates `<html lang="...">` on every language switch for screen-reader pronunciation accuracy (`WCAG 2.2 SC 3.1.1`).
- **Passage Language Attribute:** English reference curriculum lessons and legal drafts wrap English-source text in `lang="en"` when viewed from non-English UI locales (`WCAG 2.2 SC 3.1.2`).
- **Diacritic & UTF-8 BOM Integrity:** Verified rendering and CSV export (`\uFEFF`) for Polish (`ą, ć, ę, ł, ń, ó, ś, ź, ż`), Romanian (`ă, â, î, ș, ț`), Czech (`č, ď, ě, ň, ř, š, ť, ů, ž`), and Estonian (`ä, ö, õ, ü, š, ž`).
- **Official EU Visibility Translations:** `lib/projectSettings.ts` provides verified 5-language EACEA funding statements and disclaimers across `Footer.tsx` and dynamic `eu_funding_acknowledgement` blocks.
