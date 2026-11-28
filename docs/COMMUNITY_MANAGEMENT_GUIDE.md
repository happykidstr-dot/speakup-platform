# Community Hub & Anti-Hate Pact Management Guide (`MP-10`)

## 1. Participation Pathways (`/community` & `/community/pacts`)
- **Youth Learner (`under18` → `youth_anonymous`):** Strict zero-PII pathway. Collects only country + checkbox endorsement; server explicitly strips `displayLabel` to `undefined`.
- **Adult Individual (`adult`):** Optional first name/initials + country + consent.
- **School / University / NGO (`institution`):** Organisation name + country + consent.

## 2. Moderation & Anti-Inflation Controls
- Deduplication hash (`SHA-256` over normalised submission key) prevents duplicate spam inflation.
- All new pledges enter `status: "pending"` and **never** increment the public `Verified Pact Endorsements` counter until an authorised moderator (`partner_admin`, `project_coordinator`, or `super_admin`) verifies them in `/admin`.
- Fictional youth stories and fake signatory counters are permanently prohibited.
