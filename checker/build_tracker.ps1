# Great Steps - builds a fresh, empty excel\GreatSteps_Tracker.xlsx (needs Microsoft Excel).
# WARNING: overwrites the tracker. Use -Force to replace an existing file.
#   powershell -ExecutionPolicy Bypass -File checker\build_tracker.ps1 [-Force]
param([switch]$Force)
$ErrorActionPreference = "Stop"
$proj = Split-Path $PSScriptRoot -Parent
$out  = Join-Path $proj "excel\GreatSteps_Tracker.xlsx"
if ((Test-Path $out) -and -not $Force) { Write-Host "Tracker already exists: $out  (use -Force to rebuild - this erases your data)"; exit 1 }
New-Item -ItemType Directory -Force (Split-Path $out) | Out-Null

$xl = New-Object -ComObject Excel.Application
$xl.Visible = $false; $xl.DisplayAlerts = $false
try {
  $wb = $xl.Workbooks.Add()
  while ($wb.Worksheets.Count -lt 4) { [void]$wb.Worksheets.Add([Type]::Missing, $wb.Worksheets.Item($wb.Worksheets.Count)) }
  $start = $wb.Worksheets.Item(1); $start.Name = "Start Here"
  $log   = $wb.Worksheets.Item(2); $log.Name   = "Daily Log"
  $week  = $wb.Worksheets.Item(3); $week.Name  = "Weekly Summary"
  $tg    = $wb.Worksheets.Item(4); $tg.Name    = "Targets"

  function Set-Head($ws, $range, [int]$color) {
    $r = $ws.Range($range); $r.Font.Bold = $true; $r.Font.Color = 0xFFFFFF; $r.Interior.Color = $color
    $r.WrapText = $true; $r.VerticalAlignment = -4108; $r.HorizontalAlignment = -4108
  }
  # Excel colours are BGR integers
  $PURPLE = 0xEC3883; $PINK = 0x6E00FF; $GREEN = 0xA0D606; $BLUE = 0xFF863A; $ORANGE = 0x0756FB

  # ---------------- Targets ----------------
  $tgData = @(
    @("Goal","Daily target","Unit","Weight (%)"),
    @("Cardio (LDL)",30,"min",15), @("Strength",30,"min",15), @("LDL-friendly diet",5,"checks",20),
    @("Yoga",20,"min",10), @("Hobby (hike/cook)",30,"min",10), @("Kids time",3,"hours",15), @("Study (career)",3,"hours",15))
  for ($i=0; $i -lt $tgData.Count; $i++) { for ($j=0; $j -lt 4; $j++) { $val = $tgData[$i][$j]; if ($val -is [int]) { $tg.Cells.Item($i+1,$j+1).Value2 = [double]$val } else { $tg.Cells.Item($i+1,$j+1).Value2 = [string]$val } } }
  $tg.Range("A9").Value2 = "Total weight"; $tg.Range("D9").Formula = "=SUM(D2:D8)"; $tg.Range("A9:D9").Font.Bold = $true
  $tg.Range("A11").Value2 = "Change targets / weights in yellow cells. Keep the weights adding up to 100. Match them to the website (Tracker > Targets & Data)."
  $tg.Range("B2:B8,D2:D8").Interior.Color = 0xCCF4FF
  Set-Head $tg "A1:D1" $PURPLE
  $tg.Columns.Item(1).ColumnWidth = 22; $tg.Range("B:D").ColumnWidth = 14

  # ---------------- Daily Log ----------------
  $heads = "Date","Cardio (min)","Cardio Type","Strength (min)","Strength Focus","Fibre (1/0)","Fruit & Veg (1/0)","Low Sat-Fat (1/0)",
           "Nuts/Omega-3 (1/0)","Water 8 (1/0)","Yoga (min)","Hobby Type","Hobby (min)","Kids (hrs)","Study (hrs)","Study Topic","Mood (1-5)","Notes",
           "Cardio %","Strength %","Diet %","Yoga %","Hobby %","Kids %","Study %","DAY SCORE %","Where I lacked most"
  for ($c=0; $c -lt $heads.Count; $c++) { $log.Cells.Item(1,$c+1).Value2 = [string]$heads[$c] }
  Set-Head $log "A1:R1" $PURPLE
  Set-Head $log "S1:Y1" $BLUE
  Set-Head $log "Z1:AA1" $PINK
  $log.Rows.Item(1).RowHeight = 34
  $N = 1001
  $log.Range("S2:S$N").Formula  = '=IF($A2="","",MIN(1,N($B2)/Targets!$B$2))'
  $log.Range("T2:T$N").Formula  = '=IF($A2="","",MIN(1,N($D2)/Targets!$B$3))'
  $log.Range("U2:U$N").Formula  = '=IF($A2="","",MIN(1,SUM($F2:$J2)/Targets!$B$4))'
  $log.Range("V2:V$N").Formula  = '=IF($A2="","",MIN(1,N($K2)/Targets!$B$5))'
  $log.Range("W2:W$N").Formula  = '=IF($A2="","",MIN(1,N($M2)/Targets!$B$6))'
  $log.Range("X2:X$N").Formula  = '=IF($A2="","",MIN(1,N($N2)/Targets!$B$7))'
  $log.Range("Y2:Y$N").Formula  = '=IF($A2="","",MIN(1,N($O2)/Targets!$B$8))'
  $log.Range("Z2:Z$N").Formula  = '=IF($A2="","",(S2*Targets!$D$2+T2*Targets!$D$3+U2*Targets!$D$4+V2*Targets!$D$5+W2*Targets!$D$6+X2*Targets!$D$7+Y2*Targets!$D$8)/Targets!$D$9)'
  $log.Range("AA2:AA$N").Formula = '=IF($A2="","",IF(MIN(S2:Y2)>=1,"All done!",SUBSTITUTE(INDEX($S$1:$Y$1,MATCH(MIN(S2:Y2),S2:Y2,0))," %","")))'
  $log.Range("A2:A$N").NumberFormat = "yyyy-mm-dd ddd"
  $log.Range("S2:Z$N").NumberFormat = "0%"
  $log.Range("Z2:Z$N").Font.Bold = $true
  # 3-colour scale on percentages (red -> yellow -> green)
  $cs = $log.Range("S2:Z$N").FormatConditions.AddColorScale(3)
  $cs.ColorScaleCriteria.Item(1).Type = 0; $cs.ColorScaleCriteria.Item(1).Value = 0;   $cs.ColorScaleCriteria.Item(1).FormatColor.Color = 0x7B6BF8
  $cs.ColorScaleCriteria.Item(2).Type = 0; $cs.ColorScaleCriteria.Item(2).Value = 0.5; $cs.ColorScaleCriteria.Item(2).FormatColor.Color = 0x84EBFF
  $cs.ColorScaleCriteria.Item(3).Type = 0; $cs.ColorScaleCriteria.Item(3).Value = 1;   $cs.ColorScaleCriteria.Item(3).FormatColor.Color = 0x7BBE63
  # 0/1 validation for diet ticks, 1-5 for mood
  $v = $log.Range("F2:J$N").Validation; $v.Delete(); $v.Add(1, 1, 1, "0", "1") ; $v.ErrorMessage = "Type 1 for yes or 0 for no"
  $v = $log.Range("Q2:Q$N").Validation; $v.Delete(); $v.Add(1, 1, 1, "1", "5")
  $log.Range("B2:B$N,D2:D$N,K2:K$N,M2:O$N").Interior.Color = 0xF7F0FF
  $log.Columns.Item(1).ColumnWidth = 15
  $log.Range("B:Q").ColumnWidth = 11; $log.Range("P:P").ColumnWidth = 22; $log.Range("R:R").ColumnWidth = 30
  $log.Range("S:Y").ColumnWidth = 9; $log.Range("Z:Z").ColumnWidth = 11; $log.Range("AA:AA").ColumnWidth = 20
  $log.Activate(); $xl.ActiveWindow.SplitRow = 1; $xl.ActiveWindow.SplitColumn = 1; $xl.ActiveWindow.FreezePanes = $true

  # ---------------- Weekly Summary ----------------
  $wh = "Week start (Mon)","Week end (Sun)","Days logged","Cardio %","Strength %","Diet %","Yoga %","Hobby %","Kids %","Study %","Avg score (logged days)","WEEK COMPLETION %","Weakest area","Status"
  for ($c=0; $c -lt $wh.Count; $c++) { $week.Cells.Item(1,$c+1).Value2 = [string]$wh[$c] }
  Set-Head $week "A1:N1" $GREEN
  $week.Rows.Item(1).RowHeight = 34
  $W = 105   # 104 weeks = 2 years
  $week.Range("A2").Formula = '=DATE(2026,11,23)'
  $week.Range("A3:A$W").Formula = '=A2+7'
  $week.Range("B2:B$W").Formula = '=A2+6'
  $week.Range("C2:C$W").Formula = "=COUNTIFS('Daily Log'!`$A:`$A,"">=""&`$A2,'Daily Log'!`$A:`$A,""<=""&`$B2)"
  $cols = "S","T","U","V","W","X","Y"
  for ($k=0; $k -lt 7; $k++) {
    $dst = [char](68 + $k)   # D..J
    # weekly % per goal: missed days count as 0  (sum of daily % / 7)
    $week.Range("${dst}2:${dst}$W").Formula = "=IF(`$C2=0,"""",SUMIFS('Daily Log'!`$$($cols[$k]):`$$($cols[$k]),'Daily Log'!`$A:`$A,"">=""&`$A2,'Daily Log'!`$A:`$A,""<=""&`$B2)/7)"
  }
  $week.Range("K2:K$W").Formula = "=IF(`$C2=0,"""",AVERAGEIFS('Daily Log'!`$Z:`$Z,'Daily Log'!`$A:`$A,"">=""&`$A2,'Daily Log'!`$A:`$A,""<=""&`$B2))"
  $week.Range("L2:L$W").Formula = "=IF(`$C2=0,"""",SUMIFS('Daily Log'!`$Z:`$Z,'Daily Log'!`$A:`$A,"">=""&`$A2,'Daily Log'!`$A:`$A,""<=""&`$B2)/7)"
  $week.Range("M2:M$W").Formula = '=IF($C2=0,"",SUBSTITUTE(INDEX($D$1:$J$1,MATCH(MIN(D2:J2),D2:J2,0))," %",""))'
  $week.Range("N2:N$W").Formula = '=IF($C2=0,"",IF(L2>=0.85,"Outstanding",IF(L2>=0.65,"Great",IF(L2>=0.45,"Good - close the gaps","Needs focus"))))'
  $week.Range("A2:B$W").NumberFormat = "dd-mmm-yyyy"
  $week.Range("D2:L$W").NumberFormat = "0%"
  $week.Range("L2:L$W").Font.Bold = $true
  $cs2 = $week.Range("D2:L$W").FormatConditions.AddColorScale(3)
  $cs2.ColorScaleCriteria.Item(1).Type = 0; $cs2.ColorScaleCriteria.Item(1).Value = 0;   $cs2.ColorScaleCriteria.Item(1).FormatColor.Color = 0x7B6BF8
  $cs2.ColorScaleCriteria.Item(2).Type = 0; $cs2.ColorScaleCriteria.Item(2).Value = 0.5; $cs2.ColorScaleCriteria.Item(2).FormatColor.Color = 0x84EBFF
  $cs2.ColorScaleCriteria.Item(3).Type = 0; $cs2.ColorScaleCriteria.Item(3).Value = 1;   $cs2.ColorScaleCriteria.Item(3).FormatColor.Color = 0x7BBE63
  $week.Range("A:B").ColumnWidth = 14; $week.Range("C:L").ColumnWidth = 10; $week.Range("K:L").ColumnWidth = 14
  $week.Range("M:M").ColumnWidth = 18; $week.Range("N:N").ColumnWidth = 22
  $week.Activate(); $xl.ActiveWindow.SplitRow = 1; $xl.ActiveWindow.FreezePanes = $true

  # ---------------- Start Here ----------------
  $lines = @(
    "GREAT STEPS - Daily Tracker",
    "",
    "Your daily focus: lower LDL (cardio + diet), build muscle strength, yoga, hobbies (hiking & cooking), 3 hours with kids, 3 hours of study.",
    "",
    "HOW TO USE",
    "1. Each evening fill the Great Steps website check-in (or type a row directly in 'Daily Log').",
    "2. Website > Tracker > Targets & Data > 'Download for Excel (CSV)' saves GreatSteps_Data.csv to Downloads.",
    "3. Every Sunday at 5 PM checker\weekly_report.ps1 copies new days from that CSV into 'Daily Log' and writes your weekly report.",
    "   (Or copy rows from the CSV and paste them under the last row in 'Daily Log', columns A to R.)",
    "4. Columns S to AA calculate automatically: % per goal, DAY SCORE % and where you lacked most.",
    "5. 'Weekly Summary' shows every week (Monday-Sunday). Missed days count as 0% in WEEK COMPLETION.",
    "6. 'Targets' holds daily targets and weights - keep them the same as on the website.",
    "",
    "Diet columns: type 1 = yes, 0 = no.   Mood: 1 (bad) to 5 (great).",
    "Wellness guidance only - check LDL goals and exercise changes with your doctor."
  )
  for ($i=0; $i -lt $lines.Count; $i++) { $start.Cells.Item($i+2,2).Value2 = [string]$lines[$i] }
  $start.Range("B2").Font.Size = 24; $start.Range("B2").Font.Bold = $true; $start.Range("B2").Font.Color = $PINK
  $start.Range("B6").Font.Bold = $true; $start.Range("B6").Font.Color = $PURPLE; $start.Range("B6").Font.Size = 14
  $start.Columns.Item(1).ColumnWidth = 3; $start.Columns.Item(2).ColumnWidth = 120
  $start.Range("A1:C20").Interior.Color = 0xF0F8FF
  $start.Tab.Color = $PINK; $log.Tab.Color = $PURPLE; $week.Tab.Color = $GREEN; $tg.Tab.Color = $ORANGE

  # chart of weekly completion
  $ch = $week.ChartObjects().Add(1010, 40, 520, 280)
  $ch.Chart.ChartType = 51   # clustered column
  $ch.Chart.SetSourceData($week.Range("L1:L27"))
  $ch.Chart.SeriesCollection(1).XValues = $week.Range("A2:A27")
  $ch.Chart.HasTitle = $true; $ch.Chart.ChartTitle.Text = "Week completion % (first 26 weeks)"
  $ch.Chart.HasLegend = $false
  $ch.Chart.SeriesCollection(1).Format.Fill.ForeColor.RGB = $PURPLE

  $start.Activate()
  $wb.SaveAs($out, 51)
  $wb.Close($false)
  Write-Host "Created $out"
} finally {
  $xl.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($xl)
}
