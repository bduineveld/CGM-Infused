param([switch]$Uninstall,[switch]$NoLaunch,[switch]$Silent)
# CGM Infused - installer voor alle verbeteringen aan CGM (snelbalk + dossier-injector + brug).
# Geen adminrechten; installeert per gebruiker. Raakt geen CGM-programmabestanden aan.
# -Silent : sla het uitleg/eigen-risico-venster over (bv. verwijderen vanuit 'Apps').
$ErrorActionPreference = 'Stop'
$appName = 'CGM Infused'
$appVersion = '1.4.4'
$dst = Join-Path $env:LOCALAPPDATA 'CGMInfused'
$snelbalkPs1 = Join-Path $dst 'snelbalk.ps1'
$injectorPs1 = Join-Path $dst 'mira-infused-injector.ps1'
$bridgePs1   = Join-Path $dst 'cgm-bridge.ps1'
$bundlePath  = Join-Path $dst 'mira-infused-bundle.js'
$taskBar = 'CGMInfused-Snelbalk'
$taskInj = 'CGMInfused-Injector'
$taskBrug = 'CGMInfused-Brug'
$arpKey = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\CGMInfused'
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

# Start-menu-snelkoppeling om de snelbalk met een klik te heropenen (Win -> "CGM Infused").
# Start de bestaande inlogtaak; die heeft MultipleInstances=IgnoreNew, dus er komt geen
# tweede balk bij als er al een open staat.
$lnkName = 'CGM Infused balk.lnk'
function New-BalkShortcut {
  try {
    $w = New-Object -ComObject WScript.Shell
    $lnk = $w.CreateShortcut((Join-Path ($w.SpecialFolders('Programs')) $lnkName))
    $lnk.TargetPath   = (Join-Path $env:WINDIR 'System32\schtasks.exe')
    $lnk.Arguments    = '/run /tn ' + $taskBar
    $lnk.Description   = 'Open de CGM Infused-snelbalk opnieuw'
    $lnk.WindowStyle   = 7   # geminimaliseerd (beperkt de korte schtasks-flits)
    $lnk.Save()
  } catch {}
}
function Remove-BalkShortcut {
  try { $w = New-Object -ComObject WScript.Shell; Remove-Item (Join-Path ($w.SpecialFolders('Programs')) $lnkName) -ErrorAction SilentlyContinue } catch {}
}

# --- standaard-terminal op "Windows Console Host" ---
# De scripts verbergen hun eigen console met ShowWindow(GetConsoleWindow()). Dat werkt alleen als
# de standaard-terminal Console Host is; staat Windows Terminal ingesteld, dan host die de console
# in een eigen venster dat zich zo niet laat verbergen -> dan komen snelbalk/injector/brug als
# zichtbare schermpjes op. We starten powershell daarom gewoon (geen conhost --headless; dat patroon
# blokkeert Panda als "verborgen PowerShell") en zetten in plaats daarvan de terminal-voorkeur goed.
$terminalPrevFile = Join-Path $dst 'terminal-prev.txt'
$CONHOST_GUID = '{B23D10C0-E52E-411E-9D5B-C09FDF709C7D}'
function Set-ConsoleHostDefault {
  try {
    if (-not (Test-Path 'HKCU:\Console')) { New-Item -Path 'HKCU:\Console' -Force | Out-Null }
    $curC = (Get-ItemProperty -Path 'HKCU:\Console' -Name 'DelegationConsole' -ErrorAction SilentlyContinue).DelegationConsole
    $curT = (Get-ItemProperty -Path 'HKCU:\Console' -Name 'DelegationTerminal' -ErrorAction SilentlyContinue).DelegationTerminal
    if (-not (Test-Path $terminalPrevFile) -and $curC -ne $CONHOST_GUID) {
      New-Item -ItemType Directory -Force -Path $dst | Out-Null
      Set-Content -Path $terminalPrevFile -Value (([string]$curC) + "`n" + ([string]$curT)) -Encoding ASCII
    }
    New-ItemProperty -Path 'HKCU:\Console' -Name 'DelegationConsole'  -Value $CONHOST_GUID -PropertyType String -Force | Out-Null
    New-ItemProperty -Path 'HKCU:\Console' -Name 'DelegationTerminal' -Value $CONHOST_GUID -PropertyType String -Force | Out-Null
    return $true
  } catch { return $false }
}
function Restore-TerminalDefault {
  try {
    if (Test-Path $terminalPrevFile) {
      $lines = @(Get-Content $terminalPrevFile)
      $pc = if ($lines.Count -ge 1) { $lines[0].Trim() } else { '' }
      $pt = if ($lines.Count -ge 2) { $lines[1].Trim() } else { '' }
      if ($pc) { New-ItemProperty -Path 'HKCU:\Console' -Name 'DelegationConsole' -Value $pc -PropertyType String -Force | Out-Null }
      else { Remove-ItemProperty -Path 'HKCU:\Console' -Name 'DelegationConsole' -ErrorAction SilentlyContinue }
      if ($pt) { New-ItemProperty -Path 'HKCU:\Console' -Name 'DelegationTerminal' -Value $pt -PropertyType String -Force | Out-Null }
      else { Remove-ItemProperty -Path 'HKCU:\Console' -Name 'DelegationTerminal' -ErrorAction SilentlyContinue }
    } else {
      Remove-ItemProperty -Path 'HKCU:\Console' -Name 'DelegationConsole' -ErrorAction SilentlyContinue
      Remove-ItemProperty -Path 'HKCU:\Console' -Name 'DelegationTerminal' -ErrorAction SilentlyContinue
    }
  } catch {}
}

# --- uitleg + eigen-risico-venster (huisarts leest dit vóór installatie) ---
$infoText = @"
CGM Infused - wat installeer je, en op wiens risico?

CGM Infused voegt verbeteringen toe aan CGM / Mira. Het is gratis en
ONOFFICIEEL: het is GEEN product van CGM en wordt niet door CGM ondersteund.
Je gebruikt het op EIGEN RISICO. Het wijzigt geen CGM-programmabestanden en
slaat geen patientgegevens op of verstuurt die; alles blijft op deze pc.

Het bestaat uit 4 onderdelen. Deze installer plaatst de eerste drie lokaal;
het vierde (de browserextensie) zet je er zelf apart bij.

1) SNELBALK
   Een klein zwevend balkje bovenin met snelkoppelingen (agenda, post,
   recepten fiatteren/herhalen, patient zoeken) en de Tandem- en uitloop-
   knoppen. Het bedient CGM's eigen menu, net zoals jij dat met de muis doet.

2) DOSSIER-VERBETERINGEN
   In het patientdossier: medicijn- en allergie-iconen, een reageerbuisje bij
   lab/uitslagen, ICPC-autoaanvulling, het Woonverband-item en de ZorgDomein-
   knop. Dit leest het dossier mee via een lokale 'debug-poort' van CGM's
   ingebouwde browser (alleen op deze pc, 127.0.0.1). Hiervoor wordt eenmalig
   een omgevingsvariabele gezet; daarna moet Mira een keer opnieuw starten.

3) LOKALE BRUG
   Een klein hulpprogramma op 127.0.0.1:8765 dat CGM koppelt aan je
   browserextensies: het geeft het Tandem-gespreksverslag door en opent het
   juiste ZorgDomein-formulier. Niets verlaat deze pc.

4) BROWSEREXTENSIE
   'Zorgdomein Infused' (en eventueel 'Tandem Infused') in je browser. Die
   voeg je er apart bij; deze installer plaatst die niet zelf.

Zo wordt het geinstalleerd:
- Alleen voor jouw Windows-gebruiker, ZONDER adminrechten.
- In %LOCALAPPDATA%\CGMInfused, met 3 taken die bij het inloggen starten.
- CGM Infused komt bij Windows -> Instellingen -> Apps te staan; daar kun je
  het later ook weer verwijderen.

Klik op 'Installeren op eigen risico' om door te gaan, of op 'Annuleren'.
"@

function Show-RiskDialog {
  try {
    Add-Type -AssemblyName System.Windows.Forms -ErrorAction Stop
    Add-Type -AssemblyName System.Drawing -ErrorAction Stop
  } catch { return $true }   # geen GUI beschikbaar -> niet blokkeren
  $f = New-Object System.Windows.Forms.Form
  $f.Text = 'CGM Infused installeren'
  $f.StartPosition = 'CenterScreen'
  $f.Size = New-Object System.Drawing.Size(660, 580)
  $f.MinimumSize = New-Object System.Drawing.Size(520, 420)
  $f.TopMost = $true
  $tb = New-Object System.Windows.Forms.TextBox
  $tb.Multiline = $true; $tb.ReadOnly = $true; $tb.WordWrap = $true
  $tb.ScrollBars = 'Vertical'; $tb.Dock = 'Fill'
  $tb.BackColor = [System.Drawing.Color]::White
  $tb.Font = New-Object System.Drawing.Font('Segoe UI', 10)
  $tb.Text = ($infoText -replace "`r`n","`n" -replace "`n","`r`n")
  $tb.Select(0,0)
  $bar = New-Object System.Windows.Forms.FlowLayoutPanel
  $bar.Dock = 'Bottom'; $bar.Height = 54; $bar.FlowDirection = 'RightToLeft'; $bar.Padding = '10,10,10,10'
  $ok = New-Object System.Windows.Forms.Button
  $ok.Text = 'Installeren op eigen risico'; $ok.AutoSize = $true; $ok.Height = 30; $ok.Padding = '8,4,8,4'
  $ok.DialogResult = [System.Windows.Forms.DialogResult]::OK
  $cancel = New-Object System.Windows.Forms.Button
  $cancel.Text = 'Annuleren'; $cancel.AutoSize = $true; $cancel.Height = 30; $cancel.Padding = '8,4,8,4'
  $cancel.DialogResult = [System.Windows.Forms.DialogResult]::Cancel
  $bar.Controls.Add($ok); $bar.Controls.Add($cancel)
  # Fill eerst toevoegen, dan de onderbalk: zo dokt de balk eerst (onderaan) en vult de tekst de rest.
  $f.Controls.Add($tb); $f.Controls.Add($bar)
  $f.AcceptButton = $ok; $f.CancelButton = $cancel
  $res = $f.ShowDialog()
  return ($res -eq [System.Windows.Forms.DialogResult]::OK)
}

# --- vermelding bij Windows 'Geinstalleerde apps' (HKCU, dus geen admin nodig) ---
function Register-Arp {
  param([string]$UninstallPs1)
  $sizeKB = 0
  try { $sizeKB = [int](((Get-ChildItem -LiteralPath $dst -Recurse -File -ErrorAction SilentlyContinue) | Measure-Object -Property Length -Sum).Sum / 1024) } catch {}
  $uninst = 'powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "' + $UninstallPs1 + '" -Uninstall -Silent'
  New-Item -Path $arpKey -Force | Out-Null
  Set-ItemProperty -Path $arpKey -Name 'DisplayName'          -Value $appName
  Set-ItemProperty -Path $arpKey -Name 'DisplayVersion'       -Value $appVersion
  Set-ItemProperty -Path $arpKey -Name 'Publisher'            -Value 'Dokter Bart'
  Set-ItemProperty -Path $arpKey -Name 'InstallLocation'      -Value $dst
  Set-ItemProperty -Path $arpKey -Name 'UninstallString'      -Value $uninst
  Set-ItemProperty -Path $arpKey -Name 'QuietUninstallString' -Value $uninst
  Set-ItemProperty -Path $arpKey -Name 'DisplayIcon'          -Value ((Join-Path $env:WINDIR 'System32\SHELL32.dll') + ',13')
  Set-ItemProperty -Path $arpKey -Name 'URLInfoAbout'         -Value 'https://github.com/bduineveld/CGM-Infused'
  Set-ItemProperty -Path $arpKey -Name 'NoModify'             -Value 1 -Type DWord
  Set-ItemProperty -Path $arpKey -Name 'NoRepair'             -Value 1 -Type DWord
  if ($sizeKB -gt 0) { Set-ItemProperty -Path $arpKey -Name 'EstimatedSize' -Value $sizeKB -Type DWord }
}

if ($Uninstall) {
  Stop-Proc '*snelbalk.ps1*'
  Stop-Proc '*mira-infused-injector*'
  Stop-Proc '*cgm-bridge*'
  Remove-Item -Path $arpKey -Recurse -Force -ErrorAction SilentlyContinue
  foreach ($t in $taskBar, $taskInj, $taskBrug, 'MiraSnelbalk') { Unregister-ScheduledTask -TaskName $t -Confirm:$false -ErrorAction SilentlyContinue }
  Remove-StartupLnk 'Mira Infused.lnk'
  Remove-StartupLnk 'Mira Snelbalk.lnk'
  Remove-BalkShortcut
  # env-var (debug-poort) terugdraaien
  $cur = [Environment]::GetEnvironmentVariable($varName, 'User')
  if ($cur) {
    if ($cur.Trim() -eq $flag) { [Environment]::SetEnvironmentVariable($varName, $null, 'User') }
    else { $new = (($cur -replace [regex]::Escape($flag), '') -replace '\s+', ' ').Trim(); [Environment]::SetEnvironmentVariable($varName, $new, 'User') }
  }
  Restore-TerminalDefault   # standaard-terminal terugzetten zoals hij was (vóór Remove-Item $dst)
  Remove-Item $dst -Recurse -Force -ErrorAction SilentlyContinue
  Write-Host "$appName is verwijderd. Herstart Mira om de debug-poort uit te zetten. CGM blijft ongewijzigd."
  return
}

# --- eerst uitleg tonen en akkoord vragen (tenzij -Silent) ---
if (-not $Silent) {
  if (-not (Show-RiskDialog)) {
    Write-Host "Installatie geannuleerd. Er is niets gewijzigd."
    return
  }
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
# zd-launch.ps1: door de brug gestart (/portal) om 'Open ZorgDomein' e.d. in het Portalen-scherm te klikken
$zdLaunchPs1 = Join-Path $dst 'zd-launch.ps1'
if (Test-Path (Join-Path $PSScriptRoot 'zd-launch.ps1')) { Copy-Item (Join-Path $PSScriptRoot 'zd-launch.ps1') $zdLaunchPs1 -Force }
# installer zelf meekopieren, zodat 'Verwijderen' vanuit Windows Apps dit script kan aanroepen
$installedPs1 = Join-Path $dst 'install.ps1'
try { Copy-Item -LiteralPath $PSCommandPath -Destination $installedPs1 -Force } catch {}

# --- env-var (debug-poort) zetten ---
$cur = [Environment]::GetEnvironmentVariable($varName, 'User')
$envChanged = $false
if ([string]::IsNullOrWhiteSpace($cur)) { [Environment]::SetEnvironmentVariable($varName, $flag, 'User'); $envChanged = $true }
elseif ($cur -notmatch 'remote-debugging-port') { [Environment]::SetEnvironmentVariable($varName, ($cur.Trim() + ' ' + $flag), 'User'); $envChanged = $true }
# Mira is een ClickOnce-app en wordt gestart door dfsvc.exe. Een al draaiende dfsvc kent de
# nieuwe env-var niet en geeft hem dus ook niet aan Mira door. Stoppen is onschuldig: ClickOnce
# start dfsvc vanzelf opnieuw bij de volgende Mira-start (dan met de nieuwe omgeving).
Stop-Process -Name dfsvc -Force -ErrorAction SilentlyContinue

# --- standaard-terminal NIET meer wijzigen (op verzoek teruggedraaid) ---
# De register-truc (standaard-terminal = Console Host) is teruggedraaid. Gevolg: onder Windows
# Terminal kunnen de drie console-vensters zichtbaar zijn; dat is bewust geaccepteerd. De
# uninstaller zet een eventueel eerder gezette waarde netjes terug (Restore-TerminalDefault).
$termGezet = $false
Restore-TerminalDefault

# --- inlog-taken registreren (verborgen, geen adminrechten) ---
# Gewone 'powershell.exe -WindowStyle Hidden' (geen conhost --headless: dat patroon blokkeert Panda
# als verborgen PowerShell). Geen venster dankzij Console Host + de ShowWindow-truc in de scripts.
function Register-LogonTask($name, $file) {
  $action    = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument ('-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "' + $file + '"')
  $trigger   = New-ScheduledTaskTrigger -AtLogOn -User $uid
  $principal = New-ScheduledTaskPrincipal -UserId $uid -LogonType Interactive -RunLevel Limited
  $settings  = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit ([TimeSpan]::Zero) -MultipleInstances IgnoreNew
  Register-ScheduledTask -TaskName $name -InputObject (New-ScheduledTask -Action $action -Trigger $trigger -Principal $principal -Settings $settings) -Force | Out-Null
}
Register-LogonTask $taskBar $snelbalkPs1
Register-LogonTask $taskInj $injectorPs1
Register-LogonTask $taskBrug $bridgePs1

# Start-menu-snelkoppeling om de balk met een klik te heropenen als hij is afgesloten.
New-BalkShortcut

# Vermelding bij Windows 'Geinstalleerde apps' (met Verwijderen-knop).
try { Register-Arp -UninstallPs1 $installedPs1 } catch {}

if (-not $NoLaunch) {
  Stop-Proc '*snelbalk.ps1*'
  Stop-Proc '*mira-infused-injector*'
  Stop-Proc '*cgm-bridge*'
  Start-ScheduledTask -TaskName $taskBar
  Start-ScheduledTask -TaskName $taskInj
  Start-ScheduledTask -TaskName $taskBrug
}

Write-Host ""
Write-Host "$appName $appVersion is geinstalleerd."
Write-Host "- Snelbalk: start bij inloggen (nu zichtbaar bovenin)."
Write-Host "  Per ongeluk gesloten? Win -> 'CGM Infused balk' (snelkoppeling in het Start-menu)."
Write-Host "- Dossier-iconen + ICPC + Woonverband: injector draait bij inloggen."
Write-Host "- Tandem-brug (localhost:8765): draait bij inloggen; samen met de Tandem Infused-"
Write-Host "  browserextensie verschijnen de Tandem-knoppen in de snelbalk zodra Tandem open staat."
Write-Host "- Verwijderen kan via Windows -> Instellingen -> Apps (zoek 'CGM Infused')."
if ($termGezet) {
  Write-Host "- Standaard-terminal op 'Windows Console Host' gezet, zodat de scripts verborgen"
  Write-Host "  draaien (geen cmd/powershell-schermpjes). Verwijderen zet dit weer terug."
}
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
