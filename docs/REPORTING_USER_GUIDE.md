# Consortium Impact & CERV Reporting User Guide (`MP-12`)

## 1. Public Impact Observatory (`/impact`)
Displays real-time verified indicators computed from `GET /api/public/hub` alongside cited external EU baseline statistics (Eurostat, EU FRA, EUR-Lex).

## 2. Internal Consortium Exports (`/admin`)
Sign in to `/admin` with an authorised consortium role (`analytics_viewer`, `wp_manager`, `project_coordinator`, or `super_admin`) and use the top export buttons:
- **Export WP6 CSV (`/api/admin/export?type=wp6_evidence`)** — Partner-scoped dissemination log with reach, engagement, participants, URLs, and verification status.
- **Export KPI CSV (`/api/admin/export?type=kpis`)** — Live KPI actuals vs baseline and verification status.
- **Export Analytics CSV (`/api/admin/export?type=analytics`)** — Daily cookieless aggregate counters by language.

All CSV files include a UTF-8 BOM (`\uFEFF`) so Polish, Romanian, Czech, and Estonian characters open cleanly in Microsoft Excel and LibreOffice Calc.
