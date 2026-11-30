# How to use Great Steps

## Open the website
Double-click `website/index.html`. Bookmark it, or pin the tab, so it's always one click away.
(If something doesn't load, run `checker/serve.ps1` and open http://localhost:8765/.)

## Find information – drop-down menus
The top bar has six drop-downs. Each opens connected topics:

| Menu | Items |
|---|---|
| 🏃 Physical Activity | Cardio for Lower LDL · Muscle Strength Training · My Daily Timetable |
| 🥗 Diet | LDL-Lowering Foods · Foods to Limit · Sample Meal Plan · Daily Diet Checklist |
| 🧘 Mind & Hobbies | Yoga Routine · Hiking · Healthy Cooking |
| 👨‍👩‍👧 Family Time | 3-Hour Kids Plan · Activity Ideas |
| 📚 Career & Study | 3-Hour Study Plan · Focus & Career Tips |
| 📊 Tracker | Daily Check-in · My Progress · Weekly Report · Targets & Data / Excel |

On the home page, **Explore a Category** has two linked drop-downs: pick a category, then a topic, then **View**.

## Every evening (1 minute)
1. **Tracker ▾ → Daily Check-in**. The date is today (change it to fill a missed day).
2. Enter minutes / hours and tick the 5 diet checks.
3. **Save & see my score** shows:
   - your **% for the day** and a verdict,
   - a bar for each goal,
   - **Where you lacked today** – what was missing and tips,
   - **How to improve tomorrow** – your 3 most important actions.
4. Saving the same date again updates it.

## Progress
**Tracker ▾ → My Progress**: last 14 days chart, average, best day, streak and full history (click *Edit* to change a day).

## Weekly report (Sunday 5 PM)
- On the website: **Tracker ▾ → Weekly Report** (◀ ▶ to change week, 🖨️ to save as PDF). It opens by itself when the site is open on Sunday after 5 PM. Click **Allow notifications** in *Targets & Data* for a pop-up.
- From Excel: see `weekly-report-setup.md`.

## Excel tracker
1. **Tracker ▾ → Targets & Data → Download for Excel (CSV)** – saves `GreatSteps_Data.csv` in Downloads. Do it on Sunday before 5 PM (or every evening).
2. The Sunday script imports it into `excel/GreatSteps_Tracker.xlsx` automatically.
   You can also paste CSV rows into the **Daily Log** sheet (columns A–R) or type directly there.
3. Sheets: **Start Here** (help), **Daily Log** (one row per day, % calculated), **Weekly Summary** (every Mon–Sun week + chart), **Targets** (targets & weights).
4. Changed a target on the website? Change it in the **Targets** sheet too.

## Keep your data safe
Data lives in this browser only. Click **Backup (JSON)** every few weeks; **Restore backup** brings it back (for example on a new computer). Clearing browser data deletes it.
