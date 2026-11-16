param([switch]$Uninstall,[switch]$NoLaunch)
# Installer voor de Mira Snelbalk. Geen adminrechten nodig; installeert per gebruiker.
# Mechanisme: kopieert de balk naar %LOCALAPPDATA%\MiraSnelbalk en maakt een
# geplande taak die bij inloggen start (verborgen, geen console-venster).
$ErrorActionPreference = 'Stop'
$appName  = 'Mira Snelbalk'
$taskName = 'MiraSnelbalk'
$dst = Join-Path $env:LOCALAPPDATA 'MiraSnelbalk'
$ps1 = Join-Path $dst 'snelbalk.ps1'
$uid = [System.Security.Principal.WindowsIdentity]::GetCurrent().Name

function Stop-Bar {
  Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" -ErrorAction SilentlyContinue |
    Where-Object { $_.CommandLine -like '*snelbalk.ps1*' } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
}

if ($Uninstall) {
  Stop-Bar
  Unregister-ScheduledTask -TaskName $taskName -Confirm:$false -ErrorAction SilentlyContinue
  Remove-Item $dst -Recurse -Force -ErrorAction SilentlyContinue
  Write-Host "$appName is verwijderd (taak en bestanden weg; CGM blijft ongewijzigd)."
  return
}

New-Item -ItemType Directory -Force -Path $dst | Out-Null
Copy-Item (Join-Path $PSScriptRoot 'snelbalk.ps1') $ps1 -Force

$action    = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument ('-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "' + $ps1 + '"')
$trigger   = New-ScheduledTaskTrigger -AtLogOn -User $uid
$principal = New-ScheduledTaskPrincipal -UserId $uid -LogonType Interactive -RunLevel Limited
$settings  = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit ([TimeSpan]::Zero) -MultipleInstances IgnoreNew
$task = New-ScheduledTask -Action $action -Trigger $trigger -Principal $principal -Settings $settings
Register-ScheduledTask -TaskName $taskName -InputObject $task -Force | Out-Null

if (-not $NoLaunch) {
  Stop-Bar
  Start-ScheduledTask -TaskName $taskName
}

Write-Host ""
Write-Host "$appName is geinstalleerd."
Write-Host "- Start voortaan automatisch bij inloggen."
Write-Host "- Verschijnt bovenin het scherm; versleep met het ::-handvat."
if (-not $NoLaunch) { Write-Host "- Is nu gestart." }
Write-Host ""
