# WP6 Dissemination & Media Centre User Guide (`MP-08`)

## 1. Public Media Centre (`/news`)
- Organises **News**, **Newsletters**, **Expert Podcasts**, **Public Events**, and **EU Visibility / Press Kit** under unified channel filters.
- Displays live `Published` CMS newsletters, podcasts (with accessible expandable transcripts), and public events alongside honest `In Preparation` Issue #1 / Episode #1 slots—never fabricated back-issues.
- **GDPR Newsletter Workflow:** `POST /api/public/submit` (`newsletter_subscribe` / `newsletter_unsubscribe`) stores SHA-256 hashed + masked email records with explicit consent timestamps (`pending_double_opt_in`) and 1-click unsubscribe.

## 2. Private Consortium WP6 Evidence Workspace (`/admin`)
- Partners log dissemination activities (`Social Media`, `Newsletter`, `Podcast`, `Workshop`, `Webinar`, `Press/Media`, `Multiplier Event`, `Policy Briefing`) with reach, engagement, participant counts, URLs, and evidence filenames.
- Partner scoping ensures Partner Admins view/submit their own records while WP6 Managers, Quality Reviewers, and the Project Coordinator verify submissions (`Submitted` → `Verified` / `Returned`).
- Only `Verified` activities feed the KPI & Public Impact Observatory counters.
