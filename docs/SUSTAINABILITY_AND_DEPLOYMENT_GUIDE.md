# Deployment, Operations & 5-Year Sustainability Guide (`MP-15`)

## 1. Environment Variables (Production / Preview)
Configure the following in Netlify Environment Variables (never commit values to Git):
- `SPEAKUP_SESSION_SECRET` — Minimum 32-byte random hex secret for HMAC-SHA256 admin session signing.
- `SPEAKUP_ADMIN_PASSWORD` — Strong consortium password for production `/admin` sign-in (`allowLocalDemoLogin` automatically disables when `NODE_ENV=production`).

## 2. Branch & Safe Deployment Workflow (`MP-00` & `MP-15`)
- **Production Baseline Tag:** `v1.0.0-baseline` (`9c888ac`) on `main`.
- **Active Development Branch:** `v2-dev` (all V2 work isolated here; `origin/main` untouched until explicit consortium/user approval).
- **Build & QA Gate:**
  ```bash
  npm run build
  node scripts/verify-v2.mjs http://localhost:3005
  ```
- **Preview Deploy:** Push `v2-dev` to open a Netlify Deploy Preview URL for consortium sign-off before merging to `main`.

## 3. 5-Year Post-Project Sustainability & Read-Only Archive Mode
To keep all SpeakUP educational modules, multilingual resources, and research outputs openly accessible for **5+ years** after `30 June 2028` at near-zero maintenance cost:
1. Sign in to `/admin` as `project_coordinator` or `super_admin`.
2. Toggle **Post-Project Sustainability Read-Only Archive Mode** (`sustainabilityArchiveMode = true`).
3. Effect:
   - All public learning modules (`01–06`), Resource Library links, Research & Policy centres, and published CMS pages remain 100% online under `CC BY-NC-SA 4.0`.
   - Public form submissions (`/api/public/submit`), interactive AI endpoints (`/api/ai/assist`), and CMS mutations return `423 Locked`, eliminating moderation overhead, spam risk, and recurring API costs.
