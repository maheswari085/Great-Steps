# Weekly report – every Sunday at 5 PM

## One-time setup
1. Put the `GreatSteps` folder where it will stay (for example `Documents\GreatSteps`).
2. Open PowerShell in that folder and run:

   ```powershell
   powershell -ExecutionPolicy Bypass -File checker\register_weekly_task.ps1
   ```

3. Done. Windows Task Scheduler now runs `checker\weekly_report.ps1` every **Sunday at 17:00**.
   If the PC is off at 17:00, it runs as soon as you switch it on.

## What happens on Sunday
1. The newest `Downloads\GreatSteps_Data*.csv` (from the website) is imported into `excel\GreatSteps_Tracker.xlsx`
   – new days are added, changed days are updated, rows are kept in date order.
2. A colourful report for Monday–Sunday is saved as `reports\Weekly_Report_YYYY-MM-DD.html` and opens in your browser:
   week completion %, days checked in, best day, % per goal, where you lacked, strengths, next week's focus and your notes.

**Remember:** click *Download for Excel (CSV)* on the website before 5 PM on Sunday, so the report has the whole week.
Excel must be closed when the script runs (it can't update a workbook you have open).

## Run it by hand
```powershell
powershell -ExecutionPolicy Bypass -File checker\weekly_report.ps1
```
Options: `-WeekOf 2026-12-06` (report for the week ending that Sunday), `-Csv "C:\path\file.csv"`, `-SkipImport`, `-NoOpen`.

## Change the time or remove it
```powershell
powershell -ExecutionPolicy Bypass -File checker\register_weekly_task.ps1 -Time 18:30
```
```powershell
Unregister-ScheduledTask -TaskName "Great Steps Weekly Report" -Confirm:$false
```
