# Security Audit & Hardening Report (`MP-13`)

## 1. Security Controls Implemented
- **HTTP Security Headers & CSP (`netlify.toml`):** Enforces `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, and restrictive `Permissions-Policy`.
- **Cryptographic Session Auth (`lib/server/auth.ts`):** HMAC-SHA256 signed session tokens with constant-time `crypto.timingSafeEqual` verification, stored in `HttpOnly`, `SameSite=Lax`, `Secure` (in production) cookies.
- **9-Role & Partner-Scoped RBAC (`app/api/admin/studio/route.ts`):** Server-side permission enforcement on every read/write action; private WP6 evidence is scoped per partner and safeguarding reports are restricted to Coordinator/Super Admin.
- **XSS Prevention:** Zero `dangerouslySetInnerHTML` on user/CMS text; inline bold formatting in lessons uses safe React element splitting (`renderFormattedLine`).
- **Upload Allowlist / Denylist:** Rejects executable and active content extensions (`.exe`, `.bat`, `.cmd`, `.sh`, `.ps1`, `.php`, `.js`, `.html`, etc.).
- **Rate Limiting:** Sliding-window rate limiting active on `/api/public/submit` (`45/hr`) and `/api/ai/assist` (`25–30/hr`).
- **Secret Hygiene:** Zero hardcoded secrets in repository; `SPEAKUP_SESSION_SECRET` and `SPEAKUP_ADMIN_PASSWORD` read from environment variables.
