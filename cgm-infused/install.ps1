param([switch]$Uninstall,[switch]$NoLaunch,[switch]$Silent)
# CGM Infused - installer voor alle verbeteringen aan CGM (snelbalk + dossier-injector + brug).
# Geen adminrechten; installeert per gebruiker. Raakt geen CGM-programmabestanden aan.
# Interactief: een WinForms-wizard (uitleg/eigen risico -> bezig -> klaar).
# -Silent : geen wizard (headless installeren, of verwijderen vanuit 'Apps').
$ErrorActionPreference = 'Stop'
$appName = 'CGM Infused'
$appVersion = '1.4.19'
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

# --- uitleg (huisarts leest dit vóór installatie) ---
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

Vink hieronder aan dat je akkoord gaat en klik op 'Installeren op eigen risico'.
"@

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

# --- inlog-taken registreren (verborgen, geen adminrechten) ---
# Gewone 'powershell.exe -WindowStyle Hidden' (geen conhost --headless: dat patroon blokkeert Panda
# als verborgen PowerShell). Geen venster dankzij de ShowWindow-truc in de scripts.
function Register-LogonTask($name, $file) {
  $action    = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument ('-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "' + $file + '"')
  $trigger   = New-ScheduledTaskTrigger -AtLogOn -User $uid
  $principal = New-ScheduledTaskPrincipal -UserId $uid -LogonType Interactive -RunLevel Limited
  $settings  = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit ([TimeSpan]::Zero) -MultipleInstances IgnoreNew
  Register-ScheduledTask -TaskName $name -InputObject (New-ScheduledTask -Action $action -Trigger $trigger -Principal $principal -Settings $settings) -Force | Out-Null
}

# Samenvatting voor de klaar-pagina (en voor -Silent via Write-Host).
function Get-SummaryText([bool]$envChanged) {
  $nl = "`r`n"
  $t  = "$appName $appVersion is geinstalleerd.$nl$nl"
  $t += "- Snelbalk: start bij inloggen (zichtbaar bovenin). Per ongeluk gesloten?$nl"
  $t += "  Druk op de Windows-toets, typ 'CGM Infused balk' en Enter.$nl"
  $t += "- Dossier-iconen + ICPC + Woonverband: de injector draait bij inloggen.$nl"
  $t += "- Tandem-brug (127.0.0.1:8765): draait bij inloggen; samen met de Tandem$nl"
  $t += "  Infused-extensie verschijnen de Tandem-knoppen in de snelbalk.$nl"
  $t += "- Verwijderen kan via Windows -> Instellingen -> Apps (zoek 'CGM Infused').$nl"
  if ($envChanged) {
    $t += $nl + "BELANGRIJK: sluit Mira nu VOLLEDIG af en start opnieuw.$nl"
    $t += "Pas na die ene herstart verschijnen de dossier-iconen (de debug-poort wordt$nl"
    $t += "alleen bij het opstarten van Mira gelezen). Werkt het daarna nog niet: log$nl"
    $t += "een keer uit en weer in."
  } else {
    $t += $nl + "De debug-poort stond al aan; de dossier-iconen zijn actief na de$nl"
    $t += "eerstvolgende Mira-herstart."
  }
  return $t
}

# --- de eigenlijke installatie (UI-loos; de wizard of -Silent roept dit aan) ---
# $Status is een optionele scriptblock die een statusregel toont in de wizard.
function Invoke-Install {
  param([scriptblock]$Status = $null)
  function Report($m) { if ($Status) { try { & $Status $m } catch {} } }

  # opruimen van een eerdere losse installatie
  Report 'Oude installatie opruimen...'
  Unregister-ScheduledTask -TaskName 'MiraSnelbalk' -Confirm:$false -ErrorAction SilentlyContinue
  Remove-Item (Join-Path $env:LOCALAPPDATA 'MiraSnelbalk') -Recurse -Force -ErrorAction SilentlyContinue
  Remove-StartupLnk 'Mira Infused.lnk'
  Remove-StartupLnk 'Mira Snelbalk.lnk'

  # bestanden plaatsen
  Report 'Bestanden plaatsen...'
  New-Item -ItemType Directory -Force -Path $dst | Out-Null
  Copy-Item (Join-Path $PSScriptRoot 'snelbalk.ps1') $snelbalkPs1 -Force
  Copy-Item (Join-Path $PSScriptRoot 'mira-infused-injector.ps1') $injectorPs1 -Force
  Copy-Item (Join-Path $PSScriptRoot 'cgm-bridge.ps1') $bridgePs1 -Force
  Copy-Item (Join-Path $PSScriptRoot 'mira-infused-bundle.js') $bundlePath -Force
  # zd-launch.ps1: door de brug gestart (/portal) om 'Open ZorgDomein' e.d. in het Portalen-scherm te klikken
  $zdLaunchPs1 = Join-Path $dst 'zd-launch.ps1'
  if (Test-Path (Join-Path $PSScriptRoot 'zd-launch.ps1')) { Copy-Item (Join-Path $PSScriptRoot 'zd-launch.ps1') $zdLaunchPs1 -Force }
  # cgm-update.ps1: bijwerken via GitHub (de snelbalk toont een knopje als er een nieuwe versie is)
  if (Test-Path (Join-Path $PSScriptRoot 'cgm-update.ps1')) { Copy-Item (Join-Path $PSScriptRoot 'cgm-update.ps1') (Join-Path $dst 'cgm-update.ps1') -Force }
  # installer zelf meekopieren, zodat 'Verwijderen' vanuit Windows Apps dit script kan aanroepen
  $script:installedPs1 = Join-Path $dst 'install.ps1'
  try { Copy-Item -LiteralPath $PSCommandPath -Destination $script:installedPs1 -Force } catch {}

  # env-var (debug-poort) zetten
  Report 'Debug-poort instellen...'
  $cur = [Environment]::GetEnvironmentVariable($varName, 'User')
  $envChanged = $false
  if ([string]::IsNullOrWhiteSpace($cur)) { [Environment]::SetEnvironmentVariable($varName, $flag, 'User'); $envChanged = $true }
  elseif ($cur -notmatch 'remote-debugging-port') { [Environment]::SetEnvironmentVariable($varName, ($cur.Trim() + ' ' + $flag), 'User'); $envChanged = $true }
  # Mira is een ClickOnce-app en wordt gestart door dfsvc.exe. Een al draaiende dfsvc kent de
  # nieuwe env-var niet en geeft hem dus ook niet aan Mira door. Stoppen is onschuldig: ClickOnce
  # start dfsvc vanzelf opnieuw bij de volgende Mira-start (dan met de nieuwe omgeving).
  Stop-Process -Name dfsvc -Force -ErrorAction SilentlyContinue

  Restore-TerminalDefault

  # inlog-taken registreren
  Report 'Taken registreren...'
  Register-LogonTask $taskBar $snelbalkPs1
  Register-LogonTask $taskInj $injectorPs1
  Register-LogonTask $taskBrug $bridgePs1

  # Start-menu-snelkoppeling om de balk met een klik te heropenen als hij is afgesloten.
  New-BalkShortcut
  # Vermelding bij Windows 'Geinstalleerde apps' (met Verwijderen-knop).
  Report 'Vermelding bij Windows Apps...'
  try { Register-Arp -UninstallPs1 $script:installedPs1 } catch {}

  if (-not $NoLaunch) {
    Report 'Starten...'
    Stop-Proc '*snelbalk.ps1*'
    Stop-Proc '*mira-infused-injector*'
    Stop-Proc '*cgm-bridge*'
    Start-ScheduledTask -TaskName $taskBar
    Start-ScheduledTask -TaskName $taskInj
    Start-ScheduledTask -TaskName $taskBrug
  }
  return @{ EnvChanged = $envChanged }
}

# --- de installatie-wizard (uitleg/eigen risico -> bezig -> klaar) ---
function Show-Wizard {
  Add-Type -AssemblyName System.Windows.Forms
  Add-Type -AssemblyName System.Drawing
  [System.Windows.Forms.Application]::EnableVisualStyles()

  $F = New-Object System.Windows.Forms.Form
  $F.Text = 'CGM Infused installeren'
  $F.StartPosition = 'CenterScreen'
  $F.FormBorderStyle = 'FixedDialog'
  $F.MaximizeBox = $false; $F.MinimizeBox = $false
  $F.ClientSize = New-Object System.Drawing.Size(640, 580)
  $F.TopMost = $true
  $F.Font = New-Object System.Drawing.Font('Segoe UI', 9.75)

  # kop
  $hdr = New-Object System.Windows.Forms.Panel
  $hdr.Dock = 'Top'; $hdr.Height = 58; $hdr.BackColor = [System.Drawing.Color]::White
  $hTitle = New-Object System.Windows.Forms.Label
  $hTitle.Text = 'CGM Infused'; $hTitle.AutoSize = $true
  $hTitle.Font = New-Object System.Drawing.Font('Segoe UI', 14, [System.Drawing.FontStyle]::Bold)
  $hTitle.Location = New-Object System.Drawing.Point(16, 8)
  $hSub = New-Object System.Windows.Forms.Label
  $hSub.Text = "versie $appVersion"; $hSub.AutoSize = $true
  $hSub.ForeColor = [System.Drawing.Color]::Gray
  $hSub.Location = New-Object System.Drawing.Point(18, 36)
  $hdr.Controls.Add($hTitle); $hdr.Controls.Add($hSub)
  $sep = New-Object System.Windows.Forms.Label; $sep.Dock = 'Top'; $sep.Height = 2; $sep.BorderStyle = 'Fixed3D'

  # knoppenbalk
  $bar = New-Object System.Windows.Forms.Panel
  $bar.Dock = 'Bottom'; $bar.Height = 54
  $btnCancel = New-Object System.Windows.Forms.Button
  $btnCancel.Text = 'Annuleren'; $btnCancel.Size = New-Object System.Drawing.Size(110, 30)
  $btnCancel.Location = New-Object System.Drawing.Point(16, 12)
  $btnOk = New-Object System.Windows.Forms.Button
  $btnOk.Text = 'Installeren op eigen risico'; $btnOk.Size = New-Object System.Drawing.Size(212, 30)
  $btnOk.Location = New-Object System.Drawing.Point(412, 12); $btnOk.Enabled = $false
  $bar.Controls.Add($btnCancel); $bar.Controls.Add($btnOk)

  # pagina 1: uitleg + akkoord
  $p1 = New-Object System.Windows.Forms.Panel; $p1.Dock = 'Fill'
  $tb = New-Object System.Windows.Forms.TextBox
  $tb.Multiline = $true; $tb.ReadOnly = $true; $tb.WordWrap = $true; $tb.ScrollBars = 'Vertical'
  $tb.Dock = 'Fill'; $tb.BackColor = [System.Drawing.Color]::White
  $tb.Font = New-Object System.Drawing.Font('Segoe UI', 10)
  $tb.Text = ($infoText -replace "`r`n","`n" -replace "`n","`r`n"); $tb.Select(0, 0)
  $chkPanel = New-Object System.Windows.Forms.Panel; $chkPanel.Dock = 'Bottom'; $chkPanel.Height = 36
  $chk = New-Object System.Windows.Forms.CheckBox
  $chk.Text = 'Ik begrijp het en installeer op eigen risico'; $chk.AutoSize = $true
  $chk.Location = New-Object System.Drawing.Point(12, 8)
  $chkPanel.Controls.Add($chk)
  $p1.Controls.Add($tb); $p1.Controls.Add($chkPanel)

  # pagina 2: bezig
  $p2 = New-Object System.Windows.Forms.Panel; $p2.Dock = 'Fill'; $p2.Visible = $false
  $lblBusy = New-Object System.Windows.Forms.Label
  $lblBusy.Text = 'Bezig met installeren...'; $lblBusy.AutoSize = $true
  $lblBusy.Font = New-Object System.Drawing.Font('Segoe UI', 11)
  $lblBusy.Location = New-Object System.Drawing.Point(20, 40)
  $pb = New-Object System.Windows.Forms.ProgressBar
  $pb.Style = 'Marquee'; $pb.MarqueeAnimationSpeed = 30
  $pb.Location = New-Object System.Drawing.Point(20, 78); $pb.Size = New-Object System.Drawing.Size(600, 22)
  $lblStep = New-Object System.Windows.Forms.Label
  $lblStep.Text = ''; $lblStep.AutoSize = $true; $lblStep.ForeColor = [System.Drawing.Color]::Gray
  $lblStep.Location = New-Object System.Drawing.Point(20, 110)
  $p2.Controls.Add($lblBusy); $p2.Controls.Add($pb); $p2.Controls.Add($lblStep)

  # pagina 3: klaar
  $p3 = New-Object System.Windows.Forms.Panel; $p3.Dock = 'Fill'; $p3.Visible = $false
  $tbDone = New-Object System.Windows.Forms.TextBox
  $tbDone.Multiline = $true; $tbDone.ReadOnly = $true; $tbDone.WordWrap = $true; $tbDone.ScrollBars = 'Vertical'
  $tbDone.Dock = 'Fill'; $tbDone.BackColor = [System.Drawing.Color]::White
  $tbDone.Font = New-Object System.Drawing.Font('Segoe UI', 10)
  # klikbare link naar het 4e onderdeel (browserextensie); die plaatst de installer niet zelf
  $extUrl = 'https://microsoftedge.microsoft.com/addons/detail/mehfpjeblkfbobhimioegkflielbcemk'
  $linkPanel = New-Object System.Windows.Forms.Panel; $linkPanel.Dock = 'Bottom'; $linkPanel.Height = 38; $linkPanel.BackColor = [System.Drawing.Color]::White
  $lnkExt = New-Object System.Windows.Forms.LinkLabel
  $lnkExt.Text = "Nog doen: installeer de browserextensie 'Zorgdomein Infused' ->"
  $lnkExt.AutoSize = $true; $lnkExt.Location = New-Object System.Drawing.Point(12, 10)
  $lnkExt.Add_LinkClicked({ try { Start-Process $extUrl } catch {} })
  $linkPanel.Controls.Add($lnkExt)
  # Fill eerst, dan de gedokte onderrand (docking-volgorde).
  $p3.Controls.Add($tbDone); $p3.Controls.Add($linkPanel)

  # Fill-panels eerst, dan de gedokte randen (docking-volgorde): balk -> scheiding -> kop.
  $F.Controls.Add($p1); $F.Controls.Add($p2); $F.Controls.Add($p3)
  $F.Controls.Add($bar); $F.Controls.Add($sep); $F.Controls.Add($hdr)

  $chk.Add_CheckedChanged({ $btnOk.Enabled = $chk.Checked })
  $btnCancel.Add_Click({ $F.Close() })

  $script:wizResult = $false
  $btnOk.Add_Click({
    $p1.Visible = $false; $p3.Visible = $false; $p2.Visible = $true
    $btnOk.Enabled = $false; $btnCancel.Enabled = $false
    $hSub.Text = 'Bezig met installeren...'
    [System.Windows.Forms.Application]::DoEvents()
    $envChanged = $false; $err = $null
    try {
      $r = Invoke-Install -Status { param($m) $lblStep.Text = $m; [System.Windows.Forms.Application]::DoEvents() }
      $envChanged = [bool]$r.EnvChanged
      $script:wizResult = $true
    } catch { $err = $_.Exception.Message }
    $p2.Visible = $false; $p3.Visible = $true
    if ($err) {
      $tbDone.Text = "Er ging iets mis tijdens de installatie:`r`n`r`n$err`r`n`r`nProbeer het opnieuw, of laat het weten."
      $hSub.Text = 'Mislukt'
      $linkPanel.Visible = $false
    } else {
      $tbDone.Text = (Get-SummaryText $envChanged)
      $hSub.Text = 'Klaar'
    }
    $tbDone.Select(0, 0)
    $btnOk.Visible = $false
    $btnCancel.Text = 'Sluiten'; $btnCancel.Enabled = $true
    $btnCancel.Location = New-Object System.Drawing.Point(($F.ClientSize.Width - 126), 12)
  })

  $F.CancelButton = $btnCancel
  $F.Add_Shown({ $F.Activate(); $F.BringToFront() })
  [void]$F.ShowDialog()
  return $script:wizResult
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

# --- hoofdstroom: installeren ---
if ($Silent) {
  $r = Invoke-Install
  Write-Host ''
  Write-Host (Get-SummaryText ([bool]$r.EnvChanged))
  return
}

# interactief: wizard tonen. Geen GUI beschikbaar? dan toch headless installeren.
$guiOk = $true
try { Add-Type -AssemblyName System.Windows.Forms -ErrorAction Stop; Add-Type -AssemblyName System.Drawing -ErrorAction Stop } catch { $guiOk = $false }
if (-not $guiOk) {
  $r = Invoke-Install
  Write-Host (Get-SummaryText ([bool]$r.EnvChanged))
  return
}
[void](Show-Wizard)
