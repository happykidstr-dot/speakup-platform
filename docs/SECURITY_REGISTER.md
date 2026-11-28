# SpeakUP V2.0 — Security & Privacy Control Register

See `docs/SECURITY_AUDIT_REPORT.md` and `docs/PRIVACY_DATA_REGISTER.md` for full audit details.

| Control | Implementation | Verified By |
|---|---|---|
| Signed `HttpOnly` Admin Cookie | `lib/server/auth.ts` (`HMAC-SHA256` + `timingSafeEqual`) | `verify-v2.mjs` (`[3/6]`) |
| 9-Role & Partner-Scoped RBAC | `app/api/admin/studio/route.ts` | `verify-v2.mjs` (`[3/6]`, `[4/6]`) |
| Executable Media Upload Block | `FORBIDDEN_UPLOAD_EXT` in `/api/admin/studio` | `verify-v2.mjs` (`[4/6]`) |
| AI Kill-Switch, PII & Injection Guard | `lib/server/aiSafety.ts` + `/api/ai/assist` | `verify-v2.mjs` (`[5/6]`) |
| Minor (<18) Zero-PII Pact Enforcement | `app/api/public/submit/route.ts` (`displayLabel = undefined`) | `verify-v2.mjs` (`[6/6]`) |
| CSP & HTTP Security Headers | `netlify.toml` | Configuration verified |
