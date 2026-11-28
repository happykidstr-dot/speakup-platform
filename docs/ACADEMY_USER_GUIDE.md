# SpeakUP Digital Learning Academy — User & Educator Guide (`MP-06`)

## 1. Curriculum Structure
Each module (`01` through `06`) follows a structured pedagogical hierarchy (`AcademyModuleRecord` in `lib/server/types.ts`):
`Module → Learning Objectives → Optional Diagnostic Pre-Check → Units → Lessons + Case Studies → Embedded Interactive Activities → Post-Assessment → Official References`.

## 2. Supported Accessible Activity Types (`ModulePageClient.tsx`)
- **Multiple Choice (`mcq`) & True/False (`true_false`)**: Semantic `<fieldset>` + `<legend>` with `aria-pressed` states and immediate formative explanations.
- **Scenario Decision (`scenario_decision`)**: Realistic youth bystander & digital-rights dilemmas.
- **Keyboard-Accessible Ordering (`sorting`)**: Explicit `↑` / `↓` step reorder buttons (satisfying **WCAG 2.2 SC 2.5.7 Dragging Movements** without requiring mouse drag-and-drop).
- **Private Reflection (`reflection`)**: Saved strictly to the learner's own browser (`localStorage`) with reminders never to enter personal names.

## 3. Anonymous Progress & Certificate Gate (`/learn/my-learning`)
- Zero student accounts, zero personal profiling, and zero competitive public leaderboards.
- Unpublished modules (`03–06` while in WP3 preparation) display an honest **`0% — In Preparation`** indicator.
- Printable non-formal **Digital Certificate of Participation** unlocks strictly when all 6 modules are published and passed.
