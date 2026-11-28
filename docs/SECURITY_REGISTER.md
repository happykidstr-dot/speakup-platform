# SpeakUP against Hate — Security, Privacy & Child-Safeguarding Register

**Programme:** SpeakUP V2.0 (`MP-00` – `MP-16`)  
**Audience Sensitivity:** High — Youth aged **12–18**, educators, civil society, hate-speech targets & witnesses  
**Regulatory Frameworks:** EU GDPR (Reg. 2016/679), EU Digital Services Act (Art. 28 minor protection alignment), CERV Grant Safeguarding Rules, OWASP ASVS L2  
**Last Updated:** 2026-11-28

---

## 1. Active Security, Privacy & Safeguarding Risk Register (`MP-01` Audit Baseline)

| Risk ID | Severity | Category | Identified Vulnerability / Gap | Affected File(s) / Component | Mitigation Plan | Target MP | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `SEC-01` | **P0 Critical** | Child Safeguarding | `/legal/safeguarding`, `/legal/privacy`, and `/legal/gdpr` links return `404` despite being linked as safety resources from Footer and AI Toolkit. | `components/Footer.tsx`, `app/toolkit/page.tsx` | Create dedicated, accurate routes with clear emergency/helpline disclaimers (never claiming 24/7 emergency monitoring unless operationally staffed). | `MP-02` / `MP-13` | `OPEN` |
| `SEC-02` | **P0 Critical** | Child Privacy (GDPR Art. 8) | Anti-Hate Pact form collects `Full Name *`, `Email *`, `City *` and offers public signatory wall display with `"Young person (under 25)"` role option—no minor age gate (`<18`), parental consent check, or automatic anonymisation of minors. | `app/community/page.tsx` | Enforce data minimisation: never publish minor full names/cities; restrict public display to aggregate verified counts or adult-verified/institutional opt-ins only. | `MP-02` / `MP-10` / `MP-13` | `OPEN` |
| `SEC-03` | **P1 High** | HTTP Security | `netlify.toml` defines zero security headers (`Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`). | `netlify.toml` | Add hardened security headers & CSP compatible with Next.js, approved fonts, and self-hosted assets. | `MP-02` / `MP-13` | `OPEN` |
| `SEC-04` | **P1 High** | Dependency Hygiene | `@clerk/nextjs` (`^7.0.11`) and `next-intl` (`^4.9.0`) are installed in `package.json` without being used or configured, expanding supply-chain surface unnecessarily. | `package.json` | Audit and either properly configure or remove unused packages during architecture setup; run `npm audit`. | `MP-02` / `MP-04` | `OPEN` |
| `SEC-05` | **P1 High** | Form Abuse & PII Exposure | Contact form (`reason === 'safeguarding'` or `'story'`) accepts free-text incident disclosures on client without PII warning, encryption/access restriction, rate limiting, or real backend routing. | `app/contact/page.tsx` | Add explicit warning not to submit confidential/identifying emergency details; implement server-side rate-limited encrypted storage restricted strictly to authorised safeguarding officers. | `MP-04` / `MP-13` | `OPEN` |
| `SEC-06` | **P1 High** | Third-Party Font Tracking | `app/globals.css` uses `@import url('https://fonts.googleapis.com/...')` and `app/layout.tsx` preconnects to Google Fonts CDN, leaking visitor IP addresses to Google on page load without prior consent. | `app/globals.css`, `app/layout.tsx` | Self-host `Inter`, `Plus Jakarta Sans`, and `OpenDyslexic` via `next/font/local` or `next/font/google` build-time self-hosting (zero runtime requests to `googleapis.com`). | `MP-02` / `MP-13` | `OPEN` |
| `SEC-07` | **P1 High** | Future AI Safety | Future interactive AI tools (`MP-09`) risk API key exposure, prompt injection, unsafe advice to minors, or PII retention if not architected behind a strict backend proxy. | `app/toolkit/page.tsx` (currently static scenarios) | Keep live LLM tools disabled by default; enforce server-only API keys, input size caps, PII warning banner, zero conversation retention by default, output moderation, and per-tool kill switch. | `MP-09` | `PLANNED` |
| `SEC-08` | **P1 High** | Partner Evidence Confidentiality | Future WP6 Dissemination Evidence Register (`MP-08`) will store attendance sheets, screenshots, and partner reports that must never be publicly accessible. | Planned WP6 module | Separate private authenticated blob storage bucket from public media CDN; enforce RBAC on every download/read endpoint and audit-log access. | `MP-04` / `MP-08` | `PLANNED` |
| `SEC-09` | **P2 Medium** | Workspace Hygiene | 3 ad-hoc Node.js file-rewriting scripts (`update-disclaimer-trans.js`, `update-toolbar.js`, `update-trans.js`) with hardcoded local paths sit in project root. | Root `update-*.js` | Archive/remove after baseline Git commit so they cannot overwrite source files accidentally. | `MP-02` | `OPEN` |

---

## 2. Mandatory Security & Safeguarding Controls Checklist (Applied Across All Master Prompts)
- [ ] **No secrets in client bundles or docs:** All credentials managed strictly via `.env.local` (gitignored) and Netlify Environment Variables (marked secret).
- [ ] **Backend RBAC enforcement:** Every CMS, translation, WP6, and analytics mutation verifies session + role + partner scope server-side.
- [ ] **No unrestricted UGC:** Zero public unmoderated comments, forums, chatrooms, or peer-to-peer messaging (`MP-10`).
- [ ] **No minor profiling:** Zero behavioural tracking, fingerprinting, or public leaderboards (`MP-06`, `MP-12`, `MP-13`).
- [ ] **Safe upload validation:** MIME + magic-byte verification, file-size limits, filename sanitisation, and blocking of executable/HTML/SVG script uploads (`MP-04`, `MP-08`).
