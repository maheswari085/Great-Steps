# Great Steps - weekly report (runs every Sunday 5 PM, or any time by hand).
#  1. Copies days from the website export (Downloads\GreatSteps_Data*.csv, newest file)
#     into excel\GreatSteps_Tracker.xlsx  (new days are added, edited days are updated).
#  2. Reads the week Monday-Sunday and writes reports\Weekly_Report_<date>.html, then opens it.
#
#   powershell -ExecutionPolicy Bypass -File checker\weekly_report.ps1
#   options:  -Csv "C:\path\GreatSteps_Data.csv"   -WeekOf 2026-12-06   -NoOpen   -SkipImport
param([string]$Csv, [string]$WeekOf, [switch]$NoOpen, [switch]$SkipImport, [string]$Tracker, [string]$ReportDir)
$ErrorActionPreference = "Stop"
$proj    = Split-Path $PSScriptRoot -Parent
$tracker = if ($Tracker) { $Tracker } else { Join-Path $proj "excel\GreatSteps_Tracker.xlsx" }
$repDir  = if ($ReportDir) { $ReportDir } else { Join-Path $proj "reports" }
New-Item -ItemType Directory -Force $repDir | Out-Null
if (-not (Test-Path $tracker)) { throw "Tracker not found: $tracker  (run checker\build_tracker.ps1 first)" }

# ---------- which week? (the Monday-Sunday week that ends on the latest Sunday <= day) ----------
$day = if ($WeekOf) { [datetime]::ParseExact($WeekOf, "yyyy-MM-dd", $null) } else { (Get-Date).Date }
$back = ([int]$day.DayOfWeek + 7) % 7          # days since last Sunday (0 if Sunday)
$wkEnd = $day.AddDays(-$back); $wkStart = $wkEnd.AddDays(-6)

# ---------- find the CSV ----------
if (-not $SkipImport -and -not $Csv) {
  $dl = Join-Path $env:USERPROFILE "Downloads"
  $f = Get-ChildItem $dl -Filter "GreatSteps_Data*.csv" -ErrorAction SilentlyContinue | Sort-Object LastWriteTime -Descending | Select-Object -First 1
  if ($f) { $Csv = $f.FullName }
}

$xl = New-Object -ComObject Excel.Application
$xl.Visible = $false; $xl.DisplayAlerts = $false
$imported = 0; $updated = 0; $rows = @()
try {
  $wb  = $xl.Workbooks.Open($tracker)
  $log = $wb.Worksheets.Item("Daily Log")

  # existing dates -> row number
  $last = $log.Cells.Item($log.Rows.Count, 1).End(-4162).Row     # xlUp
  $dateRow = @{}
  for ($r = 2; $r -le $last; $r++) {
    $v = $log.Cells.Item($r, 1).Value2
    if ($v -is [double]) { $dateRow[[datetime]::FromOADate($v).ToString("yyyy-MM-dd")] = $r }
  }

  # ---------- import ----------
  if (-not $SkipImport -and $Csv -and (Test-Path $Csv)) {
    $data = Import-Csv $Csv -Encoding UTF8
    $num  = @(2,4,6,7,8,9,10,11,13,14,15,17)   # numeric columns (1-based)
    $next = [Math]::Max($last + 1, 2)
    foreach ($row in $data) {
      $vals = @($row.PSObject.Properties | ForEach-Object { $_.Value })
      if ($vals.Count -lt 18 -or $vals[0] -notmatch '^\d{4}-\d{2}-\d{2}$') { continue }
      $key = $vals[0]
      if ($dateRow.ContainsKey($key)) { $r = $dateRow[$key]; $updated++ } else { $r = $next; $next++; $dateRow[$key] = $r; $imported++ }
      $log.Cells.Item($r, 1).Value2 = [double]([datetime]::ParseExact($key, "yyyy-MM-dd", $null).ToOADate())
      for ($c = 2; $c -le 18; $c++) {
        $s = [string]$vals[$c - 1]
        if ($num -contains $c) {
          $d = 0.0
          if ($s -ne "" -and [double]::TryParse($s, [Globalization.NumberStyles]::Float, [Globalization.CultureInfo]::InvariantCulture, [ref]$d)) { $log.Cells.Item($r, $c).Value2 = [double]$d }
          elseif ($c -eq 17) { $log.Cells.Item($r, $c).Value2 = "" }
          else { $log.Cells.Item($r, $c).Value2 = [double]0 }
        } else { $log.Cells.Item($r, $c).Value2 = $s }
      }
    }
    # keep Daily Log in date order
    $last = $log.Cells.Item($log.Rows.Count, 1).End(-4162).Row
    if ($last -gt 2) {
      [void]$log.Range("A2:R$last").Sort($log.Range("A2"), 1)
    }
  }
  $xl.CalculateFull()

  # ---------- read the week ----------
  $last = $log.Cells.Item($log.Rows.Count, 1).End(-4162).Row
  for ($r = 2; $r -le $last; $r++) {
    $v = $log.Cells.Item($r, 1).Value2
    if (-not ($v -is [double])) { continue }
    $d = [datetime]::FromOADate($v).Date
    if ($d -lt $wkStart -or $d -gt $wkEnd) { continue }
    $p = @(); for ($c = 19; $c -le 26; $c++) { $x = $log.Cells.Item($r, $c).Value2; $p += $(if ($x -is [double]) { $x } else { 0 }) }
    $rows += [pscustomobject]@{ Date = $d; Pcts = $p; Notes = [string]$log.Cells.Item($r, 18).Value2;
      Cardio = $log.Cells.Item($r,2).Value2; Strength = $log.Cells.Item($r,4).Value2; Yoga = $log.Cells.Item($r,11).Value2;
      Hobby = $log.Cells.Item($r,13).Value2; Kids = $log.Cells.Item($r,14).Value2; Study = $log.Cells.Item($r,15).Value2 }
  }
  $wb.Save(); $wb.Close($true)
} finally {
  $xl.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($xl); [GC]::Collect()
}

# ---------- build the report ----------
$goals = @(
  @{ n="Cardio (LDL)";      e="&#10084;&#65039;"; c="#ff006e"; tip="Take a 10-minute brisk walk after each meal; plan a family hike for the weekend." },
  @{ n="Strength";          e="&#127947;&#65039;"; c="#fb5607"; tip="Follow the A / B / C rotation right after cardio - even 15 minutes counts." },
  @{ n="LDL-friendly diet"; e="&#129367;"; c="#ffbe0b"; tip="Oats for breakfast, dal or beans at lunch, a handful of nuts, 8 glasses of water, no fried snacks." },
  @{ n="Yoga";              e="&#129496;"; c="#8338ec"; tip="20 minutes on the mat before you pick up your phone in the morning." },
  @{ n="Hobby (hike/cook)"; e="&#129406;"; c="#3a86ff"; tip="Cook one new healthy recipe this week and book a hike in your calendar." },
  @{ n="Kids time";         e="&#128106;"; c="#06d6a0"; tip="Block 5:30-8:30 PM phone-free: Play, Learn, Create, Talk." },
  @{ n="Study (career)";    e="&#128218;"; c="#118ab2"; tip="45 minutes at lunch + 2 hours 15 minutes in the evening, Pomodoro style." }
)
$enc = { param($s) [System.Net.WebUtility]::HtmlEncode([string]$s) }
$colr = { param($p) if ($p -ge 85) { "#06d6a0" } elseif ($p -ge 60) { "#ffbe0b" } elseif ($p -ge 35) { "#fb5607" } else { "#ff006e" } }
$daysLogged = $rows.Count
$goalPct = @(); for ($g = 0; $g -lt 7; $g++) { $s = 0; foreach ($x in $rows) { $s += $x.Pcts[$g] }; $goalPct += [math]::Round($s / 7 * 100) }
$daySum = 0; foreach ($x in $rows) { $daySum += $x.Pcts[7] }
$weekPct = [math]::Round($daySum / 7 * 100)
$avgLogged = if ($daysLogged) { [math]::Round($daySum / $daysLogged * 100) } else { 0 }
$best = $rows | Sort-Object { $_.Pcts[7] } -Descending | Select-Object -First 1
$order = 0..6 | Sort-Object { $goalPct[$_] }
$weak = @($order | Where-Object { $goalPct[$_] -lt 100 } | Select-Object -First 3)
$strong = @($order[6..0] | Where-Object { $goalPct[$_] -ge 70 } | Select-Object -First 3)
$verdict = if ($weekPct -ge 85) { "Outstanding week! &#127942;" } elseif ($weekPct -ge 65) { "Great week! &#127775;" } elseif ($weekPct -ge 45) { "Good effort - let's close the gaps &#128170;" } else { "New week, fresh start &#127793;" }

$dayBars = ""
for ($i = 0; $i -lt 7; $i++) {
  $d = $wkStart.AddDays($i); $x = $rows | Where-Object { $_.Date -eq $d } | Select-Object -First 1
  $p = if ($x) { [math]::Round($x.Pcts[7] * 100) } else { $null }
  $h = if ($p) { [math]::Max($p, 1) * 1.6 } else { 2 }
  $lab = if ($null -ne $p) { "$p%" } else { "-" }
  $col = if ($null -ne $p) { & $colr $p } else { "#e5e5e5" }
  $dayBars += "<div class='col'><b>$lab</b><div class='bar' style='height:${h}px;background:$col'></div><span>$($d.ToString('ddd dd'))</span></div>"
}
$goalRows = ""
for ($g = 0; $g -lt 7; $g++) {
  $p = $goalPct[$g]; $hit = @($rows | Where-Object { $_.Pcts[$g] -ge 1 }).Count
  $goalRows += "<div class='gb'><span>$($goals[$g].e) $($goals[$g].n)</span><div class='track'><div class='fill' style='width:$p%;background:$($goals[$g].c)'></div></div><b>$p%</b><small>target hit $hit/7 days</small></div>"
}
$weakHtml = if ($weak.Count) { ($weak | ForEach-Object { "<div class='gap' style='border-color:$($goals[$_].c)'><h4>$($goals[$_].e) $($goals[$_].n) - $($goalPct[$_])%</h4><p>$($goals[$_].tip)</p></div>" }) -join "" } else { "<div class='gap win'><h4>&#127881; Perfect week - nothing missing!</h4></div>" }
$strongHtml = if ($strong.Count) { ($strong | ForEach-Object { "$($goals[$_].e) $($goals[$_].n) ($($goalPct[$_])%)" }) -join "<br>" } else { "Keep checking in - strengths will show here." }
$focus = ($weak | ForEach-Object { "<li>Focus on <b>$($goals[$_].n)</b> - hit the daily target on at least 5 days.</li>" }) -join ""
$notes = ($rows | Where-Object { $_.Notes } | ForEach-Object { "<li><b>$($_.Date.ToString('ddd'))</b>: $(& $enc $_.Notes)</li>" }) -join ""

$html = @"
<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Great Steps - Weekly Report $($wkStart.ToString('dd MMM')) - $($wkEnd.ToString('dd MMM yyyy'))</title>
<style>
body{margin:0;font-family:"Segoe UI",system-ui,sans-serif;background:#fff8f0;color:#22223b}
header{background:linear-gradient(120deg,#3a1c71,#8338ec 45%,#ff006e);color:#fff;padding:34px 24px;text-align:center}
header h1{margin:0;font-size:2.4rem} header p{margin:6px 0 0;font-weight:600}
.wrap{max-width:1000px;margin:auto;padding:20px}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-top:-50px}
.stat{border-radius:18px;color:#fff;padding:16px;box-shadow:0 8px 24px rgba(58,28,113,.15)} .stat b{font-size:2.1rem;display:block}
.card{background:#fff;border-radius:18px;box-shadow:0 8px 24px rgba(58,28,113,.12);padding:18px 22px;margin:18px 0}
.chart{display:flex;align-items:flex-end;gap:10px;height:200px;border-bottom:2px solid #eee}
.col{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;font-size:.85rem}
.bar{width:100%;max-width:60px;border-radius:10px 10px 0 0}
.gb{display:grid;grid-template-columns:190px 1fr 50px 130px;gap:10px;align-items:center;margin:8px 0}
.track{background:#f0eafc;height:18px;border-radius:99px;overflow:hidden}.fill{height:100%;border-radius:99px}
small{color:#5c5f7a}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px}
.gap{border-left:6px solid #ff006e;background:#fff5f9;border-radius:12px;padding:8px 14px;margin:8px 0}.gap h4{margin:4px 0}.win{border-color:#06d6a0;background:#f0fff9}
footer{text-align:center;color:#5c5f7a;padding:20px;font-size:.9rem}
</style></head><body>
<header><h1>&#128099; Great Steps - Weekly Report</h1><p>$($wkStart.ToString('dddd dd MMM')) - $($wkEnd.ToString('dddd dd MMM yyyy'))</p><p style="font-size:1.3rem">$verdict</p></header>
<div class="wrap">
<div class="stats">
 <div class="stat" style="background:linear-gradient(135deg,#8338ec,#3a86ff)"><b>$weekPct%</b>Week completion (missed days = 0%)</div>
 <div class="stat" style="background:linear-gradient(135deg,#ff006e,#fb5607)"><b>$avgLogged%</b>Average on days you checked in</div>
 <div class="stat" style="background:linear-gradient(135deg,#06d6a0,#118ab2)"><b>$daysLogged/7</b>Days checked in</div>
 <div class="stat" style="background:linear-gradient(135deg,#ffbe0b,#fb5607)"><b>$(if ($best) { [math]::Round($best.Pcts[7]*100).ToString() + '%' } else { '-' })</b>Best day: $(if ($best) { $best.Date.ToString('dddd') } else { '-' })</div>
</div>
<div class="card"><h3>&#128197; Day by day</h3><div class="chart">$dayBars</div></div>
<div class="card"><h3>&#127919; Goals this week</h3>$goalRows</div>
<div class="grid">
 <div class="card"><h3>&#128269; Where you lacked</h3>$weakHtml</div>
 <div class="card"><h3>&#127775; Strengths</h3><div class="gap win">$strongHtml</div><h3>&#128640; Next week's focus</h3><ol>$focus<li>Check in every evening - aim for 7/7.</li></ol></div>
</div>
$(if ($notes) { "<div class='card'><h3>&#128221; Your notes</h3><ul>$notes</ul></div>" })
</div>
<footer>Generated $(Get-Date -Format 'dd MMM yyyy HH:mm') from excel\GreatSteps_Tracker.xlsx - wellness guidance only, not medical advice.</footer>
</body></html>
"@
$outFile = Join-Path $repDir ("Weekly_Report_" + $wkEnd.ToString("yyyy-MM-dd") + ".html")
[IO.File]::WriteAllText($outFile, $html, [Text.Encoding]::UTF8)
Write-Host "Imported $imported new day(s), updated $updated day(s) from: $(if ($Csv) { $Csv } else { '(no CSV found)' })"
Write-Host "Week $($wkStart.ToString('yyyy-MM-dd')) to $($wkEnd.ToString('yyyy-MM-dd')): $daysLogged day(s) logged, week completion $weekPct%"
Write-Host "Report: $outFile"
if (-not $NoOpen) { Start-Process $outFile }
