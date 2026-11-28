# GDPR Article 30 Privacy & Data Processing Register (`MP-13`)

| Processing Activity | Data Categories | Minors (<18) Rule | Legal Basis (GDPR) | Retention & Storage |
|---|---|---|---|---|
| Self-Paced Academy Learning | Local quiz progress & reflection notes | Stored on learner's browser `localStorage` only; **never transmitted** | Zero server personal data | User device until cleared |
| Anti-Hate Pact (`youth_anonymous`) | Country + timestamp + transient dedup hash | **Zero PII** (`displayLabel` stripped server-side) | Public interest / Anonymous tally | Aggregate record |
| Anti-Hate Pact (`adult` / `institution`) | Optional adult first name or institution name + country | Adult / institutional endorsement only | Art. 6(1)(a) Explicit Consent | Until project archive + 5 yrs |
| School Network Registration | Institution name, type, country, official educator email | Institutional adult staff only; student PII prohibited | Art. 6(1)(a)/(e) Consortium outreach | Duration of CERV grant |
| WP6 Newsletter Subscription | Masked email + SHA-256 hash + locale + consent timestamp | Double opt-in & 1-click unsubscribe | Art. 6(1)(a) Explicit Consent | Until unsubscribe or project end |
| Safeguarding Concern Form | Category, country, description, optional adult email | Restricted to `project_coordinator` & `super_admin` | Art. 6(1)(c)/(f) Safeguarding duty | Restricted review queue |
| Responsible AI Coach (`/api/ai/assist`) | Transient scenario text (PII blocked) | **Zero prompt storage**; emails/phones/handles rejected | Transient processing | `0 seconds` (in-memory only) |
| Consortium Admin Studio (`/admin`) | Staff email, role, partner scope, audit log | Authorised consortium staff only | Art. 6(1)(b)/(f) Grant governance | `HttpOnly` 12h session cookie |
