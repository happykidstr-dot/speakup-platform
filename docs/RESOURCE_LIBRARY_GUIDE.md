# Educators Hub & Resource Library Guide (`MP-07`)

## 1. Searchable Multi-Filter Resource Library (`/resources`)
- Supports instant keyword search plus filters by **Origin** (`Official EU Reference` vs `SpeakUP Project Output`), **Target Audience**, **Age Group** (`12–15`, `15–18`, `18–25`, `Educators/Adults`), and **Resource Type**.
- Displays full provenance metadata: Author/Partner, Publication Date, Version, Open Licence (`CC BY-NC-SA 4.0` vs External Reuse Policy), Format, and Accessibility notes.
- Only `Published` resources are returned by `/api/public/hub`. Unverified or placeholder PDF downloads are strictly prohibited.

## 2. SpeakUP School & NGO Network Registration (`/educators#join`)
- Institutional educators can register interest via `POST /api/public/submit` (`type: "school_network"`).
- **Zero Student PII Rule:** Collects only institutional name, type, country, educator role, and official educator email. Entries remain `pending_review` until verified in `/admin`.
