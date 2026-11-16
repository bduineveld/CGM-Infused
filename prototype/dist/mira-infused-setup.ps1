<#
  Mira Infused - eenmalige installatie
  ------------------------------------
  1) Zet de env-var zodat Mira's WebView2 een lokale debug-poort opent.
  2) Maakt een opstart-snelkoppeling zodat de injector bij inloggen meestart.
  Geen wijziging aan Mira-programmabestanden; overleeft Mira-updates.
#>
$ErrorActionPreference = 'Stop'
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$injector  = Join-Path $scriptDir 'mira-infused-injector.ps1'

Write-Host ''
Write-Host '== Mira Infused - installatie ==' -ForegroundColor Cyan

# 1) env-var voor remote-debugging (User-scope)
$varName = 'CGM__Mira__WebView2PageViewer__AdditionalBrowserArguments'
$flag    = '--remote-debugging-port=9222'
$cur = [Environment]::GetEnvironmentVariable($varName, 'User')
if ([string]::IsNullOrWhiteSpace($cur)) {
  [Environment]::SetEnvironmentVariable($varName, $flag, 'User')
  Write-Host "  [v] env-var gezet: $flag" -ForegroundColor Green
}
elseif ($cur -notmatch 'remote-debugging-port') {
  [Environment]::SetEnvironmentVariable($varName, ($cur.Trim() + ' ' + $flag), 'User')
  Write-Host "  [v] env-var aangevuld met: $flag" -ForegroundColor Green
}
else {
  Write-Host "  [=] env-var bevat al remote-debugging-port - ongewijzigd" -ForegroundColor Yellow
}

# 2) opstart-snelkoppeling (verborgen venster) naar de injector
$startup = [Environment]::GetFolderPath('Startup')
$lnkPath = Join-Path $startup 'Mira Infused.lnk'
$wsh = New-Object -ComObject WScript.Shell
$lnk = $wsh.CreateShortcut($lnkPath)
$lnk.TargetPath       = (Join-Path $env:SystemRoot 'System32\WindowsPowerShell\v1.0\powershell.exe')
$lnk.Arguments        = "-NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File `"$injector`""
$lnk.WorkingDirectory = $scriptDir
$lnk.WindowStyle      = 7
$lnk.Description       = 'Mira Infused auto-injector'
$lnk.Save()
Write-Host "  [v] opstart-snelkoppeling: $lnkPath" -ForegroundColor Green

Write-Host ''
Write-Host 'Klaar. Nog twee stappen:' -ForegroundColor Cyan
Write-Host '  1) Sluit Mira VOLLEDIG af en start opnieuw (de debug-poort wordt bij opstart gelezen).'
Write-Host '  2) Start de injector nu met:  mira-infused-start.cmd  (dubbelklik)'
Write-Host '     Of log uit/in: dan start hij vanzelf.'
Write-Host ''
