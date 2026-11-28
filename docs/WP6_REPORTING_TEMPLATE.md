# WP6 CERV Dissemination Reporting Template (`MP-08`)

Consortium partners can export live records directly from **SpeakUP Admin Studio** (`/api/admin/export?type=wp6_evidence`) using the standard CERV reporting columns below:

| Column | Required Format | Verification Rule |
|---|---|---|
| `Activity Code` | `WP6-<PARTNER>-<NNN>` | Auto-assigned by system |
| `Partner` | `feri` / `skill-empowerment` / `mission-reconnect` / `ulbs` / `ssn` | Authenticated session partner |
| `Country` | `PL`, `EE`, `CZ`, `RO`, or `EU` | ISO country code |
| `Date` | `YYYY-MM-DD` | Must fall within `2026-07-01` – `2028-06-30` |
| `Type` | Workshop / Webinar / Newsletter / Podcast / Social Media / Press / Multiplier Event | Standardised taxonomy |
| `WP Task` | e.g., `WP6.2`, `WP5.3` | Grant Agreement task reference |
| `Audience` | Youth / Educators / Schools / NGOs / Policymakers / General Public | Target group |
| `Channel` | Platform URL, institutional site, webinar host, or event venue | Verifiable channel |
| `Verified Reach` | Non-negative integer | Must match screenshot/analytics evidence; never estimated without proof |
| `Engagement` | Non-negative integer | Documented interactions |
| `Participants` | Non-negative integer | Signed/logged attendance count (aggregate only — no minor names!) |
| `Status` | `Draft` / `Submitted` / `Verified` / `Returned` | Only `Verified` counts in official reports |
