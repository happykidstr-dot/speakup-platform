# Release Readiness & Consortium Sign-Off Checklist (`MP-14` & `MP-15`)

## 1. Technical Readiness: **READY FOR PREVIEW DEPLOYMENT**
- [x] Isolated `v2-dev` Git branch created from tagged baseline `v1.0.0-baseline` (`9c888ac`).
- [x] Production `origin/main` (`https://speakup-platform.netlify.app/`) untouched.
- [x] Next.js `16.2.2` production build passes with `0` TypeScript errors (`40/40` targets).
- [x] Automated end-to-end QA suite (`scripts/verify-v2.mjs`) passes `53/53` checks.
- [x] Unused legacy root helper scripts (`update-*.js`) removed on `v2-dev`.
- [x] `netlify.toml` configured with `publish = ".next"`, CSP, and security headers.

## 2. Consortium Editorial Items Required Before Final Public Cutover
1. **Partner Emblems & Contacts:** Replace placeholder partner SVGs and confirm official partner contact emails in `lib/projectSettings.ts`.
2. **Contractual DoA Targets:** Enter verified numerical DoA KPI targets in SpeakUP Admin Studio (`/admin`) where currently marked `Pending DoA Confirmation`.
3. **Environment Secrets on Netlify:** Set `SPEAKUP_SESSION_SECRET` and `SPEAKUP_ADMIN_PASSWORD` in Netlify Site Settings before merging `v2-dev` to `main`.
4. **WP3 Modules `03–06` & Multilingual Translations:** Author and approve remaining curriculum modules and non-English page variants via `/admin`.
