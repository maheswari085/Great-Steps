# Project context – Great Steps

**Purpose:** a personal, colourful website + Excel tracker that keeps one person focused on a balanced daily routine (health, mind, family, career), scores each day in %, explains the gaps and sends a weekly report every Sunday at 5 PM.

**User:** a parent who wants to lower LDL cholesterol, build muscle strength, protect mental health through yoga, hiking and cooking, spend 3 hours a day with their kids and study 3 hours a day for career growth. See `goals.md`.

## Design decisions
| Decision | Why |
|---|---|
| Plain HTML/CSS/JS, no frameworks, no internet | Opens by double-click, works offline, nothing to install. |
| Data saved in the browser (localStorage) | Private – stays on this computer. Backup/restore as JSON from *Targets & Data*. |
| Categories live in `website/js/content.js` | One place to add a category or drop-down item; menu, home cards and Explore selectors are generated from it. |
| Pictures are SVG drawings + emoji | Colourful, sharp at any size, no downloads or copyright issues. |
| Excel built with Excel itself (PowerShell COM) | Real formulas, colour scales and a chart; no Python needed. |
| Website → CSV → Excel | Browsers cannot write into an .xlsx; the Sunday script imports the CSV automatically. |
| Sunday 5 PM report two ways | (1) site auto-opens the weekly report when open on Sunday ≥ 17:00; (2) Windows Task Scheduler runs `weekly_report.ps1`. |

## Data contract (must stay identical in website and Excel)
CSV / Daily Log columns A–R:
`Date, Cardio (min), Cardio Type, Strength (min), Strength Focus, Fibre (1/0), Fruit & Veg (1/0), Low Sat-Fat (1/0), Nuts/Omega-3 (1/0), Water 8 (1/0), Yoga (min), Hobby Type, Hobby (min), Kids (hrs), Study (hrs), Study Topic, Mood (1-5), Notes`

Excel columns S–AA are formulas (per-goal %, DAY SCORE %, where I lacked most).
`checker/check_site.ps1` verifies the two stay in sync.

## Scoring
goal % = min(actual ÷ target, 1); day % = Σ(goal % × weight) ÷ Σ weights.
Week completion = Σ day % ÷ 7 (missed days count 0). "Average on logged days" is also shown.
