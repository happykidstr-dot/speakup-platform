# Community Safeguarding & Risk Register (`MP-10` & `MP-13`)

| Risk ID | Risk Description | Preventive Control Implemented | Status |
|---|---|---|---|
| `CS-01` | Public exposure of minor (<18) names, cities, or profiles | `youth_anonymous` Pact pathway hides name inputs in UI and strips `displayLabel` server-side in `/api/public/submit` | Active |
| `CS-02` | Peer-to-peer cyberbullying or stranger grooming | Zero open comment sections, zero public user profiles, zero direct messaging on platform | Active |
| `CS-03` | Unverified or abusive text appearing publicly | All Pact & School Network submissions enter `pending` / `pending_review` moderation queues | Active |
| `CS-04` | Bot/spam inflation of public Pact counters | Per-IP rate limiting (`45/hr`), SHA-256 deduplication, and moderator-only counter increment | Active |
| `CS-05` | Confusion between educational platform and crisis hotline | Prominent `112` / `116 111` emergency banners on `/help-centre` and `/legal/safeguarding` | Active |
