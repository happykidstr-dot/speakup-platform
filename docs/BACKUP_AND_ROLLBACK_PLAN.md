# SpeakUP against Hate — Backup, Environment Isolation & Rollback Plan (`MP-01`)

**Production Reference URL:** https://speakup-platform.netlify.app/  
**Workspace Path:** `g:\Drive'ım\YEDEK1404-Project Factory AI Workspace\pfai-workspace\speakup-platform`  
**Audit Date:** 2026-11-28

> **Security Rule (`MP-00` & `MP-01`):** Zero secrets, tokens, or private keys are stored in this document or in Git.

---

## 1. Current Backup & Version Control Status (`MP-01` Verification)

| Asset Category | Current State Found | Risk Level | Immediate Required Action |
| :--- | :--- | :--- | :--- |
| **Local Source Code (`.git`)** | **No `.git` repository initialized** in `speakup-platform` (resides on Google Drive `G:\Drive'ım\...`) | **P0 Critical** | Initialise Git repository, commit untouched V1 state as `v1.0.0-baseline`, and create isolated `v2-dev` branch before `MP-02` edits. |
| **Live Production Deployment** | Hosted on Netlify (`https://speakup-platform.netlify.app/`), built from `out/` (`netlify.toml`) | **High** | Lock/pin current published deploy in Netlify Deploys UI as immutable rollback point (`v1-production-locked`) before connecting any V2 branch. |
| **Database** | None in V1 | N/A (V1) | In V2 (`MP-04`), enable automated daily point-in-time recovery (PITR) + pre-migration logical `pg_dump` snapshots. |
| **Uploaded Media** | Static assets in `public/` (`speakup-logo.svg`, `speakup-hero-logo.png`, `eu-cofunded-logo.svg`, `partner-*`) | Low (V1) | Preserved in Git `v1.0.0-baseline`; V2 Blob storage (`public-media` & `private-evidence`) will run scheduled encrypted bucket backups. |
| **Deployment Configuration** | `netlify.toml`, `next.config.mjs`, `package.json`, `package-lock.json` present locally | Low | Captured in baseline commit; environment variable template will be tracked in `.env.example` (keys only, never values). |

---

## 2. Step-by-Step Baseline Backup & Branch Isolation Procedure (Pre-`MP-02`)

Execute the following commands in a local terminal inside `speakup-platform` **before** applying `MP-02` changes:

```powershell
# 1. Create an immutable timestamped ZIP archive of source + public assets (excluding node_modules & .next)
Compress-Archive -Path app, components, contexts, hooks, lib, public, docs, package.json, package-lock.json, tsconfig.json, next.config.mjs, netlify.toml, postcss.config.mjs, eslint.config.mjs, AGENTS.md, README.md, MASTER_TASK_REGISTER.md, CHANGELOG.md -DestinationPath ..\speakup-platform-v1-backup-20261128.zip -Force

# 2. Initialise Git version control and tag the untouched V1 baseline
git init -b main
git add .
git commit -m "chore(baseline): snapshot V1 platform state + MP-00/MP-01 audit registers"
git tag -a v1.0.0-baseline -m "Untouched V1 production baseline prior to SpeakUP V2 transformation"

# 3. Switch to isolated V2 development branch
git checkout -b v2-dev
```

---

## 3. Netlify Preview & Production Protection Strategy

1. **Auto-Publishing Lock:** In Netlify Dashboard → *Site configuration → Build & deploy → Deploys*, click **"Lock to stop auto publishing"** on the currently live V1 deploy (`https://speakup-platform.netlify.app/`).
2. **Isolated Branch Deploys:** Configure `v2-dev` to deploy exclusively to a preview subdomain (`https://v2-dev--speakup-platform.netlify.app/`) with `X-Robots-Tag: noindex, nofollow` headers so search engines never index work-in-progress V2 previews.
3. **Environment Variable Separation:** Scope database, storage, email, and AI secrets separately between `Branch: v2-dev` / `Deploy Previews` (staging database & sandbox buckets) and `Production` (production database & buckets).

---

## 4. Safe Rollback Runbook

### Scenario A — Frontend / Application Regression
1. **Netlify Instant Rollback (< 30 seconds):** Open Netlify Deploys → select the pinned `v1.0.0-baseline` (or previous verified release) deploy → click **"Publish deploy"**. Netlify atomically switches CDN traffic back with zero rebuild delay.
2. **Git Revert:** On `v2-dev` / `main`, run `git revert <commit-sha>` (preserving audit history rather than force-pushing).

### Scenario B — V2 Database Migration Issue (`MP-04`+)
1. All V2 migrations must follow the **Expand → Migrate → Contract** pattern (additive columns/tables first; never drop or rename active production columns in the same release).
2. Before running `npm run db:migrate:prod`, trigger an automated logical snapshot (`pg_dump --format=custom`) + Neon/Supabase branch checkpoint.
3. If post-deploy health checks fail:
   - Atomically republish the previous Netlify deploy, **and**
   - Restore the pre-migration database checkpoint (if additive-only migration was used, previous code remains immediately compatible without data loss).

### Scenario C — AI Tool or Safeguarding Incident (`MP-09` / `MP-13`)
1. Toggle the database/Admin Studio **Emergency Tool Kill-Switch** (`ai_tool_configs.enabled = false`) or set `SPEAKUP_DISABLE_ALL_AI=true` in Netlify Environment Variables to immediately halt AI endpoints without taking down educational content.
