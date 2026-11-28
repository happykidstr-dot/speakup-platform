# Impact Indicator Register (`MP-12`)

| Code | Indicator Title | WP | Baseline | Target | Data Source | Verification Rule |
|---|---|---|---|---|---|---|
| `KPI-01` | Published Digital Learning Modules | WP3 | `2` (EN Preview) | `6` | `db.academyModules` (`status === "Published"`) | Automated CMS counter |
| `KPI-02` | Published Open Educational Resources | WP3 / WP5 | `3` (EU Refs) | *Pending DoA Confirmation* | `db.resources` (`status === "Published"`) | Automated CMS counter |
| `KPI-03` | Verified Anti-Hate Pact Endorsements | WP5 / WP6 | `0` | *Pending DoA Confirmation* | `db.pactSignatures` (`status === "verified"`) | Moderator verification required |
| `KPI-04` | Approved School & Youth NGO Network Members | WP5 | `0` | *Pending DoA Confirmation* | `db.schoolNetwork` (`status === "approved"`) | Coordinator / WP5 approval required |
| `KPI-05` | Verified WP6 Dissemination Activities | WP6 | `0` | *Pending DoA Confirmation* | `db.wp6Evidence` (`verificationStatus === "Verified"`) | Evidence & reviewer sign-off required |

> **Data Integrity Rule (`MP-00` & `MP-12`):** Contractual targets not explicitly verified in repository documents are recorded as `null` (`Pending DoA Confirmation`) and are never fabricated.
