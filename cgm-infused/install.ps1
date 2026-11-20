param([switch]$Uninstall,[switch]$NoLaunch)
# CGM Infused - installer voor alle verbeteringen aan CGM (snelbalk + dossier-injector).
# Geen adminrechten; installeert per gebruiker. Raakt geen CGM-programmabestanden aan.
$ErrorActionPreference = 'Stop'
$appName = 'CGM Infused'
$dst = Join-Path $env:LOCALAPPDATA 'CGMInfused'
$snelbalkPs1 = Join-Path $dst 'snelbalk.ps1'
$injectorPs1 = Join-Path $dst 'mira-infused-injector.ps1'
$bridgePs1   = Join-Path $dst 'cgm-bridge.ps1'
$bundlePath  = Join-Path $dst 'mira-infused-bundle.js'
$taskBar = 'CGMInfused-Snelbalk'
$taskInj = 'CGMInfused-Injector'
$taskBrug = 'CGMInfused-Brug'
$uid = [System.Security.Principal.WindowsIdentity]::GetCurrent().Name
$varName = 'CGM__Mira__WebView2PageViewer__AdditionalBrowserArguments'
$flag = '--remote-debugging-port=9222'

function Stop-Proc($match) {
  Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" -ErrorAction SilentlyContinue |
    Where-Object { $_.CommandLine -like $match } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
}
function Remove-StartupLnk($name) {
  try { $w = New-Object -ComObject WScript.Shell; Remove-Item (Join-Path ($w.SpecialFolders('Startup')) $name) -ErrorAction SilentlyContinue } catch {}
}

if ($Uninstall) {
  Stop-Proc '*snelbalk.ps1*'
  Stop-Proc '*mira-infused-injector*'
  Stop-Proc '*cgm-bridge*'
  foreach ($t in $taskBar, $taskInj, $taskBrug, 'MiraSnelbalk') { Unregister-ScheduledTask -TaskName $t -Confirm:$false -ErrorAction SilentlyContinue }
  Remove-StartupLnk 'Mira Infused.lnk'
  Remove-StartupLnk 'Mira Snelbalk.lnk'
  # env-var (debug-poort) terugdraaien
  $cur = [Environment]::GetEnvironmentVariable($varName, 'User')
  if ($cur) {
    if ($cur.Trim() -eq $flag) { [Environment]::SetEnvironmentVariable($varName, $null, 'User') }
    else { $new = (($cur -replace [regex]::Escape($flag), '') -replace '\s+', ' ').Trim(); [Environment]::SetEnvironmentVariable($varName, $new, 'User') }
  }
  Remove-Item $dst -Recurse -Force -ErrorAction SilentlyContinue
  Write-Host "$appName is verwijderd. Herstart Mira om de debug-poort uit te zetten. CGM blijft ongewijzigd."
  return
}

# --- opruimen van een eerdere losse installatie ---
Unregister-ScheduledTask -TaskName 'MiraSnelbalk' -Confirm:$false -ErrorAction SilentlyContinue
Remove-Item (Join-Path $env:LOCALAPPDATA 'MiraSnelbalk') -Recurse -Force -ErrorAction SilentlyContinue
Remove-StartupLnk 'Mira Infused.lnk'
Remove-StartupLnk 'Mira Snelbalk.lnk'

# --- bestanden plaatsen ---
New-Item -ItemType Directory -Force -Path $dst | Out-Null
Copy-Item (Join-Path $PSScriptRoot 'snelbalk.ps1') $snelbalkPs1 -Force
Copy-Item (Join-Path $PSScriptRoot 'mira-infused-injector.ps1') $injectorPs1 -Force
Copy-Item (Join-Path $PSScriptRoot 'cgm-bridge.ps1') $bridgePs1 -Force
Copy-Item (Join-Path $PSScriptRoot 'mira-infused-bundle.js') $bundlePath -Force

# --- env-var (debug-poort) zetten ---
$cur = [Environment]::GetEnvironmentVariable($varName, 'User')
$envChanged = $false
if ([string]::IsNullOrWhiteSpace($cur)) { [Environment]::SetEnvironmentVariable($varName, $flag, 'User'); $envChanged = $true }
elseif ($cur -notmatch 'remote-debugging-port') { [Environment]::SetEnvironmentVariable($varName, ($cur.Trim() + ' ' + $flag), 'User'); $envChanged = $true }
# Mira is een ClickOnce-app en wordt gestart door dfsvc.exe. Een al draaiende dfsvc kent de
# nieuwe env-var niet en geeft hem dus ook niet aan Mira door. Stoppen is onschuldig: ClickOnce
# start dfsvc vanzelf opnieuw bij de volgende Mira-start (dan met de nieuwe omgeving).
Stop-Process -Name dfsvc -Force -ErrorAction SilentlyContinue

# --- inlog-taken registreren (verborgen, geen adminrechten) ---
# Starten via 'conhost.exe --headless' i.p.v. direct powershell.exe: op pc's waar Windows
# Terminal de standaard-terminal is, verbergt de in-script ShowWindow-truc het venster niet
# (Terminal host de console in een eigen venster). conhost --headless omzeilt die overdracht
# volledig -> geen zichtbaar venster, terwijl de WPF-snelbalk gewoon op het bureaublad verschijnt.
$conhost = Join-Path $env:SystemRoot 'System32\conhost.exe'
# Belangrijk: twee 'conhost --headless' die exact tegelijk starten kunnen op elkaar botsen
# (een faalt dan met resultaat 0xFFFFFFFF). Daarom krijgt elke taak een eigen opstart-
# vertraging op de inlog-trigger, zodat ze netjes na elkaar starten.
function Register-LogonTask($name, $file, $delay) {
  $psArgs    = '--headless powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "' + $file + '"'
  $action    = New-ScheduledTaskAction -Execute $conhost -Argument $psArgs
  $trigger   = New-ScheduledTaskTrigger -AtLogOn -User $uid
  if ($delay) { try { $trigger.Delay = $delay } catch {} }
  $principal = New-ScheduledTaskPrincipal -UserId $uid -LogonType Interactive -RunLevel Limited
  $settings  = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit ([TimeSpan]::Zero) -MultipleInstances IgnoreNew
  Register-ScheduledTask -TaskName $name -InputObject (New-ScheduledTask -Action $action -Trigger $trigger -Principal $principal -Settings $settings) -Force | Out-Null
}
Register-LogonTask $taskBrug $bridgePs1   'PT2S'   # brug eerst (snelbalk pollt 'm)
Register-LogonTask $taskBar  $snelbalkPs1 'PT4S'
Register-LogonTask $taskInj  $injectorPs1 'PT6S'

if (-not $NoLaunch) {
  Stop-Proc '*snelbalk.ps1*'
  Stop-Proc '*mira-infused-injector*'
  Stop-Proc '*cgm-bridge*'
  Start-Sleep -Milliseconds 800
  # Gespreid starten: twee 'conhost --headless' tegelijk kunnen botsen (zie Register-LogonTask).
  Start-ScheduledTask -TaskName $taskBrug; Start-Sleep -Milliseconds 1500
  Start-ScheduledTask -TaskName $taskBar;  Start-Sleep -Milliseconds 1500
  Start-ScheduledTask -TaskName $taskInj
}

Write-Host ""
Write-Host "$appName is geinstalleerd."
Write-Host "- Snelbalk: start bij inloggen (nu zichtbaar bovenin)."
Write-Host "- Dossier-iconen + ICPC + Woonverband: injector draait bij inloggen."
Write-Host "- Tandem-brug (localhost:8765): draait bij inloggen; samen met de Tandem Infused-"
Write-Host "  browserextensie verschijnen de Tandem-knoppen in de snelbalk zodra Tandem open staat."
if ($envChanged) {
  Write-Host ""
  Write-Host ">> BELANGRIJK: sluit Mira nu VOLLEDIG af en start opnieuw via de snelkoppeling. <<"
  Write-Host "   Pas na die ene herstart verschijnen de dossier-iconen"
  Write-Host "   (de debug-poort wordt alleen bij het opstarten van Mira gelezen)."
  Write-Host "   Werkt het daarna nog niet: log een keer uit en weer in."
}
else {
  Write-Host "- De debug-poort stond al aan; de dossier-iconen zijn actief na de eerstvolgende Mira-herstart."
  Write-Host "  Log bij problemen: $dst\injector.log"
}
Write-Host ""
