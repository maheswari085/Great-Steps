# Great Steps - checker. Verifies the project is complete and consistent.
#   powershell -ExecutionPolicy Bypass -File checker\check_site.ps1
# Prints PASS / FAIL for each check and exits 1 if anything failed.
$proj = Split-Path $PSScriptRoot -Parent
$fail = 0
function Test-Check([string]$name, [bool]$ok, [string]$detail = "") {
  if ($ok) { Write-Host "PASS  $name" -ForegroundColor Green }
  else { Write-Host "FAIL  $name  $detail" -ForegroundColor Red; $script:fail++ }
}

# 1. required files
$required = "README.md","website\index.html","website\css\style.css","website\js\app.js","website\js\content.js",
  "website\images\hero.svg","website\images\logo.svg","excel\GreatSteps_Tracker.xlsx",
  "context\goals.md","context\project-context.md","instructions\how-to-use.md","instructions\weekly-report-setup.md",
  "changelog\CHANGELOG.md","notes\notes.md","checker\weekly_report.ps1","checker\build_tracker.ps1","checker\register_weekly_task.ps1"
foreach ($r in $required) { Test-Check "file exists: $r" (Test-Path (Join-Path $proj $r)) }

# 2. every local src/href in index.html points to a real file
$html = Get-Content (Join-Path $proj "website\index.html") -Raw -Encoding UTF8
$refs = [regex]::Matches($html, '(?:src|href)="([^"#:]+)"') | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique
foreach ($ref in $refs) { Test-Check "link in index.html: $ref" (Test-Path (Join-Path $proj "website\$ref")) }

# 3. every element id used by app.js exists in index.html
$js = Get-Content (Join-Path $proj "website\js\app.js") -Raw -Encoding UTF8
$ids = [regex]::Matches($js, '\$\("([A-Za-z_]+)"\)') | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique
$formIds = [regex]::Matches($js, '"f_"\s*\+') ; # dynamic ids checked below
$missing = $ids | Where-Object { $html -notmatch "id=`"$_`"" }
Test-Check "all $($ids.Count) element ids used by app.js exist" (-not $missing) ($missing -join ", ")
foreach ($k in "cardio","cardioType","strength","strengthFocus","yoga","hobbyType","hobby","mood","kids","study","studyTopic","notes","fiber","fruitveg","lowsatfat","nuts","water","date") {
  if ($html -notmatch "id=`"f_$k`"") { Test-Check "form field f_$k" $false "missing in index.html" }
}

# 4. category ids unique and every menu item has content or an app view
$content = Get-Content (Join-Path $proj "website\js\content.js") -Raw -Encoding UTF8
$catIds = [regex]::Matches($content, '\{\s*id:\s*"([a-z]+)",\s*name:') | ForEach-Object { $_.Groups[1].Value }
Test-Check "6 categories in the menu ($($catIds -join ', '))" ($catIds.Count -eq 6)
$itemIds = [regex]::Matches($content, '\{\s*id:\s*"([a-z]+)",\s*title:') | ForEach-Object { $_.Groups[1].Value }
Test-Check "drop-down item ids are unique ($($itemIds.Count) items)" (($itemIds | Sort-Object -Unique).Count -eq $itemIds.Count)
foreach ($v in "checkin","progress","weekly","settings") { Test-Check "app view exists: view-$v" ($html -match "id=`"view-$v`"") }

# 5. PowerShell scripts parse without syntax errors
Get-ChildItem $PSScriptRoot -Filter *.ps1 | ForEach-Object {
  $errs = $null; [void][System.Management.Automation.Language.Parser]::ParseFile($_.FullName, [ref]$null, [ref]$errs)
  Test-Check "script parses: $($_.Name)" (-not $errs) ($errs | Select-Object -First 1)
}

# 6. CSV columns from the website match the Excel Daily Log columns
$csvHead = [regex]::Match($js, 'CSV_HEAD = \[([^\]]+)\]').Groups[1].Value -replace '\s+', ' '
$csvCols = [regex]::Matches($csvHead, '"([^"]+)"') | ForEach-Object { $_.Groups[1].Value }
$xlsx = Join-Path $proj "excel\GreatSteps_Tracker.xlsx"
if (Test-Path $xlsx) {
  try {
    $xl = New-Object -ComObject Excel.Application; $xl.DisplayAlerts = $false
    $wb = $xl.Workbooks.Open($xlsx, 0, $true)
    $sheets = @(); foreach ($s in $wb.Worksheets) { $sheets += $s.Name }
    Test-Check "tracker sheets ($($sheets -join ', '))" ((@("Start Here","Daily Log","Weekly Summary","Targets") | Where-Object { $sheets -notcontains $_ }).Count -eq 0)
    $log = $wb.Worksheets.Item("Daily Log")
    $xlCols = 1..18 | ForEach-Object { [string]$log.Cells.Item(1, $_).Value2 }
    Test-Check "website CSV columns = Excel columns A-R" ((Compare-Object $csvCols $xlCols -SyncWindow 0).Count -eq 0) "web: $($csvCols -join '|')  excel: $($xlCols -join '|')"
    $tg = $wb.Worksheets.Item("Targets")
    Test-Check "Excel target weights add up to 100" ([double]$tg.Range("D9").Value2 -eq 100) "sum = $($tg.Range('D9').Value2)"
    $wb.Close($false)
  } catch { Test-Check "open Excel tracker" $false $_.Exception.Message }
  finally { if ($xl) { $xl.Quit() } }
}

# 7. website default weights add up to 100
$w = [regex]::Matches($js, 'weight:\s*(\d+),\s*link:') | ForEach-Object { [int]$_.Groups[1].Value }
Test-Check "website default weights add up to 100" (($w | Measure-Object -Sum).Sum -eq 100) "sum = $(($w | Measure-Object -Sum).Sum)"

Write-Host ""
if ($fail) { Write-Host "$fail check(s) FAILED" -ForegroundColor Red; exit 1 } else { Write-Host "All checks passed" -ForegroundColor Green }
