# SpeakUP Admin Studio — User Guide (`MP-04`)

## 1. Accessing Admin Studio
1. Open `/admin` in your browser.
2. In production, sign in with your partner email and `SPEAKUP_ADMIN_PASSWORD` (configured via environment variables; session stored in `HttpOnly` signed cookie `speakup_admin_session`).
3. In local development (`NODE_ENV !== "production"`), role-testing quick profiles are available to test each of the **9 consortium roles**.

## 2. Building & Publishing Dynamic Pages
1. Open the **Pages & 30-Block Builder** tab.
2. Create a page or select an existing page (`slug`, `locale`, `status`).
3. Add any of the **30 supported block types**, reorder blocks (`↑` / `↓`), toggle visibility, and enter `a11yAlt` / `a11yAriaLabel` metadata.
4. Editors and Translators save as `Draft` or `Under Review`; Quality Reviewers, WP Managers, and the Project Coordinator set `Published` to make the page live at `/p/<slug>`.
5. Use the **Revisions** list to restore any prior version snapshot instantly.

## 3. Managing Media, Glossary, WP6 Evidence & Exports
- **Translations & Glossary:** Track 5-language completeness (`en`, `pl`, `ro`, `cs`, `et`) and maintain shared terminology.
- **WP6 Dissemination Workspace:** Submit private partner dissemination logs (`WP6-PARTNER-NNN`) and verify evidence before counting toward KPIs.
- **CSV Exports:** Download UTF-8 BOM CSV files (`WP6 Evidence`, `KPI Register`, `Cookieless Analytics`) directly from the top toolbar.
