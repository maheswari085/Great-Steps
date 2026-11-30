# 👣 Great Steps

A colourful personal website and Excel tracker for a balanced daily life:

| Area | Daily focus |
|---|---|
| ❤️ Heart health | Lower **LDL** cholesterol: 30 min cardio + LDL-friendly diet |
| 🏋️ Body | Build **muscle strength**: 30 min strength training (A/B/C rotation) |
| 🧘 Mind | **Yoga** 20 min + hobbies **hiking** and **cooking** 30 min |
| 👨‍👩‍👧 Family | **3 hours** of quality time with the kids |
| 📚 Career | **3 hours** of study for a better career |

## Quick start

1. Open **`website/index.html`** in your browser (double-click it).
2. Every evening go to **Tracker ▾ → Daily Check-in**, fill your day and click **Save & see my score**.
   You get your % for the day, where you lacked, and how to improve tomorrow.
3. **Tracker ▾ → Weekly Report** shows Monday–Sunday. It opens by itself on Sunday from 5 PM if the site is open.
4. **Tracker ▾ → Targets & Data → Download for Excel (CSV)** saves your days for the Excel tracker.
5. Every Sunday at 5 PM `checker/weekly_report.ps1` copies the new days into
   `excel/GreatSteps_Tracker.xlsx` and opens a colourful weekly report from `reports/`.
   Turn this on once with `checker/register_weekly_task.ps1` (see `instructions/weekly-report-setup.md`).

## Folder map

```
GreatSteps/
├── README.md                  ← you are here
├── website/                   ← the Great Steps website (open index.html)
│   ├── index.html
│   ├── css/style.css
│   ├── js/content.js          ← all categories, drop-down items and their text
│   ├── js/app.js              ← check-in, scoring, progress, weekly report, export
│   └── images/hero.svg, logo.svg
├── excel/GreatSteps_Tracker.xlsx  ← Start Here · Daily Log · Weekly Summary · Targets
├── reports/                   ← weekly HTML reports appear here
├── context/                   ← who this is for and what to focus on (goals)
├── instructions/              ← how to use the site, Excel and the Sunday report
├── changelog/CHANGELOG.md     ← what changed and when
├── checker/                   ← scripts: checker, weekly report, scheduler, tracker builder, local server
└── notes/notes.md             ← your own notes, ideas and doctor results
```

## Scripts (PowerShell, in `checker/`)

| Script | What it does |
|---|---|
| `check_site.ps1` | Checks all files, links, ids, CSV ↔ Excel columns and weights. Run after any change. |
| `weekly_report.ps1` | Imports website CSV into Excel and writes the weekly report. |
| `register_weekly_task.ps1` | Schedules `weekly_report.ps1` every Sunday 17:00 in Windows Task Scheduler. |
| `build_tracker.ps1` | Rebuilds an **empty** Excel tracker (`-Force` erases data). |
| `serve.ps1` | Optional local web server at http://localhost:8765/. |

Run any of them like this:

```powershell
powershell -ExecutionPolicy Bypass -File checker\check_site.ps1
```

Needs: Windows, Microsoft Excel (for the scripts), any modern browser (for the website). No internet needed.

> ⚕️ General wellness guidance, not medical advice. Agree LDL targets, diet and exercise changes with your doctor.
