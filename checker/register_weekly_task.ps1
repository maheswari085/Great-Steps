# Great Steps - registers a Windows scheduled task that runs the weekly report
# every Sunday at 5:00 PM (17:00) for the current user.
# Run this ONCE, after the GreatSteps folder is in its permanent place:
#   powershell -ExecutionPolicy Bypass -File checker\register_weekly_task.ps1
# Remove it later with:
#   Unregister-ScheduledTask -TaskName "Great Steps Weekly Report" -Confirm:$false
param([string]$Time = "17:00")
$script = Join-Path $PSScriptRoot "weekly_report.ps1"
if (-not (Test-Path $script)) { throw "weekly_report.ps1 not found next to this script." }
$action  = New-ScheduledTaskAction -Execute "powershell.exe" -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$script`""
$trigger = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Sunday -At $Time
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
Register-ScheduledTask -TaskName "Great Steps Weekly Report" -Action $action -Trigger $trigger -Settings $settings `
  -Description "Imports the Great Steps website export into the Excel tracker and opens the weekly report." -Force | Out-Null
Write-Host "Scheduled: every Sunday at $Time -> $script"
Write-Host "If the computer is off at 5 PM, the report runs as soon as it is switched on."
