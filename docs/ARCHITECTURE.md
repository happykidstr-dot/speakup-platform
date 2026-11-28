# SpeakUP V2.0 — System Architecture (`MP-00` – `MP-15`)

```
speakup-platform/
├── app/
│   ├── page.tsx, about/, learn/ (+ my-learning/, modules/[id]/), educators/, toolkit/
│   ├── community/ (+ pacts/), resources/, research/, help-centre/, impact/, news/, policy/, contact/
│   ├── accessibility/, legal/ (privacy, gdpr, cookies, ai-transparency, terms, licensing, safeguarding)
│   ├── p/[slug]/               # Dynamic 30-block CMS public page renderer + EN fallback banner
│   ├── admin/                  # SpeakUP Admin Studio (9-role RBAC CMS, WP6, AI gates, KPIs)
│   └── api/                    # Next.js 16 Route Handlers (auth, admin/studio, admin/export, public/hub, public/submit, ai/assist)
├── components/                 # Navbar, Footer, Breadcrumbs, GlobalSearchModal, DynamicBlockRenderer, Accessibility*
├── contexts/ & hooks/          # LanguageContext (en, pl, ro, cs, et), useAccessibility, useTTS, useSTT
├── lib/
│   ├── projectSettings.ts      # Single source of truth for Grant 101292799, 5 partners, WP1-WP6, EU disclaimers
│   ├── translations.ts & i18n-ext.ts
│   └── server/                 # types.ts, auth.ts (HMAC-SHA256 RBAC), aiSafety.ts, store.ts
└── scripts/verify-v2.mjs       # 53-point automated QA, RBAC, AI safety & child-privacy verification suite
```
