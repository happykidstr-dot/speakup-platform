# Regression Test Report — V1 Baseline vs V2.0 (`MP-14`)

| Area | V1 Baseline (`v1.0.0-baseline`) | V2.0 (`v2-dev`) | Status |
|---|---|---|---|
| Brand Identity & Logos | `/speakup-logo.svg`, `/eu-cofunded-logo.svg`, royal blue & gold palette | Preserved intact | **No Regression** |
| Original Working URLs | `/`, `/about`, `/learn`, `/educators`, `/toolkit`, `/community`, `/news`, `/policy`, `/contact` | All preserved & returning `200 OK` | **No Regression** |
| Previously Broken Routes (`MP-01` P0) | `/learn/modules/01` (`Module undefined`), `/resources` (`404`), `/community/pacts` (`404`), `/legal/*` (`404`) | All resolved (`200 OK`) | **Fixed & Verified** |
| Accessibility Toolbar | Non-ISO `cz`, broken colour-blind CSS URLs, duplicate `#main-content` | ISO `cs` with auto-migration, inline SVG colour matrices, single `<main id="main-content">` | **Upgraded & Verified** |
| Production Safety | Live on `origin/main` | Untouched (`v2-dev` isolated locally) | **Protected** |
