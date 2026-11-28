# Child & Youth Safeguarding Implementation Report (`MP-13`)

## 1. Preventive Safeguarding-by-Design (Ages 12–18)
1. **Zero Public Minor Profiles or Peer Messaging:** Eliminates grooming, doxxing, and peer harassment vectors on the platform.
2. **Zero Minor Data Collection in Pact:** Selecting *Under 18* removes name inputs in the UI and enforces `displayLabel = undefined` in `/api/public/submit`.
3. **Zero Competitive Shaming:** Progress and assessments are private to the learner's device (`/learn/my-learning`).
4. **AI PII & Harm Guardrails:** `/api/ai/assist` blocks personal identifiers and slurs/harassment generation requests and remains disabled by default behind the Consortium Kill-Switch.
5. **Clear Emergency Escalation Signposting:** `/legal/safeguarding` and `/help-centre` prominently clarify that SpeakUP is an educational hub (not a 24/7 crisis hotline) and highlight **`112`** (EU Emergency) and **`116 111`** (European Child Helpline) plus verified national bodies across PL, EE, CZ, and RO.
6. **Restricted Safeguarding Queue:** Non-emergency platform/workshop concerns submitted via `/legal/safeguarding` are visible strictly to `project_coordinator` and `super_admin` (`safeguarding:view_restricted`).
