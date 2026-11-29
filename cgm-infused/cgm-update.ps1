param([switch]$Silent,[switch]$CheckOnly)
# CGM Infused - bijwerken via GitHub.
# Haalt de laatste versie (raw VERSION) op, vergelijkt met de geinstalleerde versie en werkt
# -met bevestiging- bij door de nieuwste installer-zip te downloaden en install.ps1 -Silent te draaien.
# De snelbalk roept dit aan (knopje 'Bijwerken' dat alleen verschijnt als er een nieuwe versie is).
#   (geen schakelaar) : interactief - vraagt om bevestiging, meldt resultaat (MessageBox).
#   -Silent           : zonder vensters bijwerken als er een nieuwe versie is (voor evt. automatische check).
#   -CheckOnly        : alleen kijken; print de versies en sluit af met code 10 (nieuwer beschikbaar) / 0 (up-to-date) / 1 (fout).
$ErrorActionPreference = 'Stop'

$repoRaw = 'https://raw.githubusercontent.com/bduineveld/CGM-Infused/main'
$verUrl  = $repoRaw + '/VERSION'
$zipUrl  = $repoRaw + '/cgm-infused/CGM-Infused-installer.zip'
$dst     = Join-Path $env:LOCALAPPDATA 'CGMInfused'
$installedPs1 = Join-Path $dst 'install.ps1'
$logFile = Join-Path $dst 'update.log'

function ULog($m) { try { ("{0}  {1}" -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $m) | Out-File -Append -Encoding UTF8 $logFile } catch {} }

try { [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12 } catch {}

# Een webclient die (net als de browser) via de systeemproxy gaat; een praktijknetwerk zit vaak
# achter een proxy, dus Proxy=$null zou de call laten vastlopen.
function New-Web {
  $wc = New-Object System.Net.WebClient
  $wc.Encoding = [System.Text.Encoding]::UTF8
  try { $wc.Proxy = [System.Net.WebRequest]::GetSystemWebProxy(); $wc.Proxy.Credentials = [System.Net.CredentialCache]::DefaultCredentials } catch {}
  $wc.Headers.Add('User-Agent', 'CGMInfused-Updater')
  $wc.Headers.Add('Cache-Control', 'no-cache')
  return $wc
}

function Parse-Ver([string]$s) {
  if (-not $s) { return $null }
  $s = $s.Trim()
  $m = [regex]::Match($s, '^\d+(\.\d+){1,3}')
  if (-not $m.Success) { return $null }
  try { return [version]$m.Value } catch { return $null }
}

function Get-InstalledVersion {
  try {
    $m = Select-String -Path $installedPs1 -Pattern "appVersion\s*=\s*'([^']+)'" | Select-Object -First 1
    if ($m) { return $m.Matches[0].Groups[1].Value.Trim() }
  } catch {}
  return $null
}

function Get-RemoteVersion {
  $wc = New-Web
  # cache-buster: raw.githubusercontent zit achter een CDN die even kan nahangen
  $u = $verUrl + '?t=' + [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
  return ($wc.DownloadString($u)).Trim()
}

# ---------- bepalen ----------
$installedStr = Get-InstalledVersion
$installed = Parse-Ver $installedStr
if (-not $installed) {
  ULog "geinstalleerde versie onbekend (install.ps1 niet gevonden?) - afbreken"
  if ($CheckOnly) { Write-Output 'ERR: geinstalleerde versie onbekend'; exit 1 }
  if (-not $Silent) { Add-Type -AssemblyName System.Windows.Forms; [void][System.Windows.Forms.MessageBox]::Show("Kon de geinstalleerde versie niet bepalen.`nInstalleer CGM Infused opnieuw via de gewone installer.", 'CGM Infused bijwerken', 'OK', 'Warning') }
  exit 1
}

$remoteStr = $null; $remote = $null
try { $remoteStr = Get-RemoteVersion; $remote = Parse-Ver $remoteStr } catch { ULog ("versie ophalen FOUT: " + $_.Exception.Message) }
if (-not $remote) {
  ULog "kon de nieuwste versie niet ophalen"
  if ($CheckOnly) { Write-Output 'ERR: online versie onbekend'; exit 1 }
  if (-not $Silent) { Add-Type -AssemblyName System.Windows.Forms; [void][System.Windows.Forms.MessageBox]::Show("Kon de nieuwste versie niet ophalen (geen internet of GitHub onbereikbaar).`nProbeer het later nog eens.", 'CGM Infused bijwerken', 'OK', 'Warning') }
  exit 1
}

ULog ("check: geinstalleerd=$installedStr online=$remoteStr")

if ($remote -le $installed) {
  if ($CheckOnly) { Write-Output ("UPTODATE $installedStr (online $remoteStr)"); exit 0 }
  if (-not $Silent) { Add-Type -AssemblyName System.Windows.Forms; [void][System.Windows.Forms.MessageBox]::Show("Je hebt al de nieuwste versie ($installedStr).", 'CGM Infused bijwerken', 'OK', 'Information') }
  exit 0
}

# ---------- nieuwer beschikbaar ----------
if ($CheckOnly) { Write-Output ("UPDATE $remoteStr (geinstalleerd $installedStr)"); exit 10 }

if (-not $Silent) {
  Add-Type -AssemblyName System.Windows.Forms
  $ans = [System.Windows.Forms.MessageBox]::Show(
    "Er is een nieuwe versie van CGM Infused beschikbaar.`n`n    Geinstalleerd:  $installedStr`n    Nieuw:          $remoteStr`n`nNu bijwerken? De snelbalk, injector en brug starten daarna opnieuw op; Mira zelf wordt niet afgesloten.",
    'CGM Infused bijwerken', 'YesNo', 'Question')
  if ($ans -ne [System.Windows.Forms.DialogResult]::Yes) { ULog "gebruiker koos niet-bijwerken"; exit 0 }
}

# ---------- downloaden + installeren ----------
$tmp = Join-Path $env:TEMP ('cgm-update-' + [Guid]::NewGuid().ToString('N'))
try {
  New-Item -ItemType Directory -Force -Path $tmp | Out-Null
  $zipPath = Join-Path $tmp 'pkg.zip'
  $pkgDir  = Join-Path $tmp 'pkg'
  ULog ("downloaden: " + $zipUrl)
  (New-Web).DownloadFile($zipUrl, $zipPath)
  if (-not (Test-Path $zipPath) -or (Get-Item $zipPath).Length -lt 1000) { throw 'download leeg of mislukt' }
  Expand-Archive -LiteralPath $zipPath -DestinationPath $pkgDir -Force
  $newInstall = Join-Path $pkgDir 'install.ps1'
  if (-not (Test-Path $newInstall)) { throw 'install.ps1 niet in het pakket' }

  # controle: zit de verwachte versie echt in de gedownloade installer?
  $pkgVer = $null
  try { $pm = Select-String -Path $newInstall -Pattern "appVersion\s*=\s*'([^']+)'" | Select-Object -First 1; if ($pm) { $pkgVer = $pm.Matches[0].Groups[1].Value.Trim() } } catch {}
  ULog ("pakketversie: " + $pkgVer)

  # de nieuwe installer draaien (-Silent): die kopieert de bestanden en herstart de taken (idempotent).
  ULog "installeren (-Silent)..."
  $p = Start-Process powershell.exe -WindowStyle Hidden -Wait -PassThru -ArgumentList @(
    '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', ('"' + $newInstall + '"'), '-Silent')
  ULog ("installer exitcode: " + $p.ExitCode)
  if ($p.ExitCode -ne 0) { throw ('installer gaf foutcode ' + $p.ExitCode) }

  $nowStr = Get-InstalledVersion
  ULog ("klaar - nu geinstalleerd: " + $nowStr)
  if (-not $Silent) {
    Add-Type -AssemblyName System.Windows.Forms
    [void][System.Windows.Forms.MessageBox]::Show("CGM Infused is bijgewerkt naar $nowStr.`n`nDe snelbalk is opnieuw gestart. Voor de dossier-verbeteringen: start Mira een keer opnieuw.", 'CGM Infused bijwerken', 'OK', 'Information')
  }
  exit 0
} catch {
  ULog ("bijwerken FOUT: " + $_.Exception.Message)
  if (-not $Silent) {
    Add-Type -AssemblyName System.Windows.Forms
    [void][System.Windows.Forms.MessageBox]::Show("Bijwerken lukte niet:`n`n" + $_.Exception.Message + "`n`nJe kunt handmatig bijwerken via de nieuwste installer op GitHub.", 'CGM Infused bijwerken', 'OK', 'Error')
  }
  exit 1
} finally {
  try { Remove-Item -LiteralPath $tmp -Recurse -Force -ErrorAction SilentlyContinue } catch {}
}
