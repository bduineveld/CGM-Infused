# zd-launch.ps1 (v4) - klikt een portaalknop (standaard 'Open ZorgDomein') in het
# Portalen-scherm aan via de IE-engine DOM (WM_HTML_GETOBJECT -> IHTMLDocument2 -> .click()).
# Portalen wordt normaal al door het Angular-script geopend (navigationBindingAsync.NavigateTo),
# dus we wachten daar op; lukt dat niet, dan een lichte fallback via het 'Portalen'-menu-item.
# Geen UIA, geen coordinaat-klik, geen patientdata door ons (Mira levert de context).
# Draait in de interactieve sessie (gestart door de brug, die Interactive draait).
param([string]$Cmd = 'cmdZorgDomein', [int]$CloseAfterMs = 0)   # 0 = Portalen open laten (ZorgDomein pakt toch de focus)
$ErrorActionPreference = 'Continue'
$log = Join-Path $env:LOCALAPPDATA 'CGMInfused\zd-launch.log'
function Log($s){ try { Add-Content -Path $log -Value ((Get-Date -Format 'HH:mm:ss.fff') + '  ' + [string]$s) } catch {} ; Write-Host $s }

$src = @"
using System;
using System.Text;
using System.Runtime.InteropServices;
public static class IeDom {
  public delegate bool EnumProc(IntPtr h, IntPtr p);
  [DllImport("user32.dll")] public static extern bool EnumWindows(EnumProc cb, IntPtr p);
  [DllImport("user32.dll")] public static extern bool EnumChildWindows(IntPtr parent, EnumProc cb, IntPtr p);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int GetClassName(IntPtr h, StringBuilder s, int max);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern uint RegisterWindowMessage(string s);
  [DllImport("user32.dll")] public static extern IntPtr SendMessageTimeout(IntPtr h, uint msg, IntPtr wp, IntPtr lp, uint flags, uint timeout, out IntPtr res);
  [DllImport("oleacc.dll")] public static extern int ObjectFromLresult(IntPtr lResult, [MarshalAs(UnmanagedType.LPStruct)] Guid iid, IntPtr wParam, [MarshalAs(UnmanagedType.IDispatch)] out object ppv);
}
"@

# IeDom-type laden. csc-compilatie (Add-Type -TypeDefinition) kost koud ~1-2 s; die deden we
# bij ELKE ZorgDomein-klik opnieuw -> vandaar de merkbare vertraging. Nu: eenmalig compileren
# naar een gecachte DLL in %LOCALAPPDATA%\CGMInfused en daarna alleen nog laden (snel).
# Gaat iets mis (geen schrijfrechten, DLL in gebruik, ...), dan val-terug op de oude in-memory
# compilatie -> gedrag nooit slechter dan voorheen.
$tLoad = [DateTime]::UtcNow
$asmDir = Join-Path $env:LOCALAPPDATA 'CGMInfused'
$asm = Join-Path $asmDir 'IeDom.dll'
$loaded = $false
if (Test-Path -LiteralPath $asm) {
  try { Add-Type -Path $asm -ErrorAction Stop; $loaded = $true } catch { $loaded = $false }
}
if (-not $loaded) {
  try {
    if (-not (Test-Path -LiteralPath $asmDir)) { New-Item -ItemType Directory -Path $asmDir -Force | Out-Null }
    Add-Type -TypeDefinition $src -OutputAssembly $asm -ErrorAction Stop
    Add-Type -Path $asm -ErrorAction Stop
    $loaded = $true
  } catch {
    try { Add-Type -TypeDefinition $src; $loaded = $true } catch {}
  }
}

$WM  = [IeDom]::RegisterWindowMessage("WM_HTML_GETOBJECT")
$IID = [Guid]"332C4425-26CB-11D0-B483-00C04FD90119"   # IHTMLDocument2

function Get-IeDocs {
  $tops = New-Object System.Collections.Generic.List[IntPtr]
  $cbTop = [IeDom+EnumProc]{ param($h,$p) $tops.Add($h) | Out-Null; return $true }
  [IeDom]::EnumWindows($cbTop, [IntPtr]::Zero) | Out-Null
  $ie = New-Object System.Collections.Generic.List[IntPtr]
  $cbIe = [IeDom+EnumProc]{
    param($h,$p)
    $sb = New-Object System.Text.StringBuilder 256
    [IeDom]::GetClassName($h,$sb,256) | Out-Null
    if ($sb.ToString() -eq 'Internet Explorer_Server') { $ie.Add($h) | Out-Null }
    return $true
  }
  foreach ($t in $tops) { [IeDom]::EnumChildWindows($t, $cbIe, [IntPtr]::Zero) | Out-Null }
  $out = @()
  foreach ($h in $ie) {
    $res = [IntPtr]::Zero
    [IeDom]::SendMessageTimeout($h, $WM, [IntPtr]::Zero, [IntPtr]::Zero, 0x2, 3000, [ref]$res) | Out-Null
    if ($res -eq [IntPtr]::Zero) { continue }
    $doc = $null
    $hr = [IeDom]::ObjectFromLresult($res, $IID, [IntPtr]::Zero, [ref]$doc)
    if ($hr -eq 0 -and $doc) { $out += ,$doc }
  }
  return $out
}

function Find-DocByUrl($part) {
  foreach ($d in (Get-IeDocs)) {
    $u = ''; try { $u = [string]$d.url } catch {}
    if ($u -match [regex]::Escape($part)) { return $d }
  }
  return $null
}

function Get-El($doc, $id) {
  $e = $null
  try { $e = $doc.getElementById($id) } catch {}
  if (-not $e) { try { $e = $doc.all.item($id) } catch {} }
  return $e
}

function Wait-Portalen($seconds) {
  $n = [int]($seconds * 1000 / 100); if ($n -lt 1) { $n = 1 }
  for ($i=0; $i -lt $n; $i++) {
    $p = Find-DocByUrl 'MP03Portalen.tn'
    if ($p) { return $p }
    Start-Sleep -Milliseconds 100
  }
  return $null
}

$msLoad = [int]([DateTime]::UtcNow - $tLoad).TotalMilliseconds
Log "=== zd-launch v4 start (Cmd=$Cmd) - type geladen in ${msLoad} ms (cache=$($loaded -and (Test-Path -LiteralPath $asm))) ==="

# 1) wacht tot Portalen open is (het Angular-script opent het via NavigateTo)
$portal = Wait-Portalen 8

# 2) fallback: open Portalen zelf via het 'Portalen'-menu-item (DOM-events / .click())
if (-not $portal) {
  Log "Portalen nog niet open -> fallback via 'Portalen'-menu-item"
  $pat = Find-DocByUrl 'MP01Patienten.tn'
  if ($pat) {
    $link = Get-El $pat 'treePortalsPage'
    if ($link) {
      try { $link.fireEvent('onmousedown') | Out-Null; $link.fireEvent('onmouseup') | Out-Null; $link.fireEvent('onclick') | Out-Null } catch {}
      $portal = Wait-Portalen 3
      if (-not $portal) { try { $link.click() } catch {}; $portal = Wait-Portalen 3 }
    } else { Log "fallback: 'treePortalsPage' niet gevonden" }
  } else { Log "fallback: Patientbeheer-scherm niet gevonden" }
}

if (-not $portal) { Log "FOUT: Portalen-scherm niet open gekomen"; exit 4 }
Log ("Portalen gevonden: " + ([string]$portal.url))

# 3) de portaalknop klikken
$btn = Get-El $portal $Cmd
if (-not $btn) { Log "FOUT: knop '$Cmd' niet gevonden in Portalen"; exit 5 }
$cls = ''; try { $cls = [string]$btn.className } catch {}
if ($cls -match 'Disabled') { Log "LET OP: '$Cmd' lijkt disabled (class=$cls) - toch proberen" }
try {
  $btn.click()
  Log "OK: '$Cmd' aangeklikt (class=$cls) -> launch zou nu moeten starten"
} catch {
  Log "FOUT bij klik '$Cmd': $($_.Exception.Message)"
  exit 6
}

# 4) Portalen weer sluiten (na een korte pauze zodat de launch zeker vertrokken is)
if ($CloseAfterMs -gt 0) {
  Start-Sleep -Milliseconds $CloseAfterMs
  $pClose = Find-DocByUrl 'MP03Portalen.tn'
  if ($pClose) {
    $sluit = Get-El $pClose 'cmdSluit'
    if ($sluit) {
      try { $sluit.click(); Log "Portalen gesloten (cmdSluit)" } catch { Log "sluiten fout: $($_.Exception.Message)" }
    } else { Log "cmdSluit niet gevonden (Portalen blijft open)" }
  } else { Log "Portalen al dicht/weg bij sluitpoging" }
}
exit 0
