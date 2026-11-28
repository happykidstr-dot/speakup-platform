# WCAG 2.2 Level AA Accessibility Conformance Report (`MP-13`)

## 1. Implemented Accessibility Controls
- **Semantic Structure & Landmarks:** Single `<main id="main-content" tabIndex={-1}>` per page, Skip-to-Content link, `<nav aria-label="Main navigation">`, `<nav aria-label="Breadcrumb">`, and semantic `<fieldset>`/`<legend>` quiz groups.
- **WCAG 2.2 SC 2.5.7 (Dragging Movements):** Academy ordering activities (`sorting`) use explicit `↑` / `↓` keyboard-operable buttons with zero drag-only dependency.
- **WCAG 2.2 SC 3.1.1 & 3.1.2 (Language of Page & Parts):** Dynamic `<html lang="...">` synced to `en`, `pl`, `ro`, `cs`, `et`, plus `lang="en"` on English-source passages.
- **Embedded Assistive Toolbar (`Alt+A`):**
  - Font scaling (`16px` root baseline up to `130%`), line/letter spacing, Dyslexia-friendly typography, Reading Ruler, Calm/Reduced-Motion Mode, High Contrast & Dark Modes, and real SVG `<feColorMatrix>` colour-vision filters (`#protanopia-filter`, `#deuteranopia-filter`, `#tritanopia-filter`).
  - Browser Web Speech **Text-to-Speech (TTS)** and **Speech-to-Text (STT)** mapped cleanly to ISO `cs-CZ`, `pl-PL`, `ro-RO`, `et-EE`, `en-GB`.
- **CMS Accessibility Enforcement:** `register_media` mandates `altText`, and every dynamic block supports `a11yAlt` and `a11yAriaLabel`.
