# CGM Infused - lokale brug tussen de Tandem-extensie (Chrome) en CGM (WebView2 + snelbalk).
# Houdt het laatste SOEP-verslag + Tandem-status vast en geeft commando's door. Alles op http://127.0.0.1:8765/.
#   POST /soep    {"S":..,"O":..,"E":..,"P":..}      <- Tandem-extensie zet het verslag
#   GET  /soep                                       -> CGM-dossier/snelbalk haalt het op (met CORS)
#   POST /state   {"tandemOpen":b,"recording":b,"phase":".."}  <- Tandem-extensie meldt zijn toestand
#   GET  /status                                     -> {"hasSoep":b,"ts":n,"tandemOpen":b,"recording":b,"phase":"..","stateAgeMs":n}
#   POST /cmd     {"cmd":"record|pause|summarize"}   <- snelbalk zet een commando klaar
#   GET  /cmd                                        -> {"cmd":".."} (eenmalig; leeg = {"cmd":""})  <- extensie haalt op
# Geen patientdata verlaat de pc; alles blijft op localhost.
$ErrorActionPreference = 'Continue'
# verberg eigen console-venster
try {
  $__hide = Add-Type -Name Hide -Namespace CgmInf -PassThru -MemberDefinition '
    [System.Runtime.InteropServices.DllImport("kernel32.dll")] public static extern System.IntPtr GetConsoleWindow();
    [System.Runtime.InteropServices.DllImport("user32.dll")] public static extern bool ShowWindow(System.IntPtr h, int n);'
  $__cw = $__hide::GetConsoleWindow()
  if ($__cw -ne [System.IntPtr]::Zero) { [void]$__hide::ShowWindow($__cw, 0) }
} catch {}

$script:logFile = Join-Path $PSScriptRoot 'bridge.log'
function BLog($m) { try { ("{0}  {1}" -f (Get-Date -Format HH:mm:ss), $m) | Out-File -Append -Encoding UTF8 $script:logFile } catch {} }

$prefix = 'http://127.0.0.1:8765/'
$script:soep = '{"S":"","O":"","E":"","P":""}'
$script:ts = 0
# Tandem-toestand (gemeld door de extensie)
$script:tandemOpen = $false
$script:recording  = $false
$script:phase      = ''
$script:stateTs    = [DateTime]::MinValue
# commando-wachtrij (snelbalk -> extensie)
$script:cmds = New-Object System.Collections.ArrayList

function Write-Body($res, $text) {
  $bytes = [Text.Encoding]::UTF8.GetBytes([string]$text)
  $res.ContentType = 'application/json'
  $res.ContentLength64 = $bytes.Length
  $res.OutputStream.Write($bytes, 0, $bytes.Length)
}
function JBool($b) { if ($b) { 'true' } else { 'false' } }

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)
try { $listener.Start(); BLog "luistert op $prefix" } catch { BLog ("START FOUT: " + $_.Exception.Message); return }

while ($true) {
  $ctx = $null
  try { $ctx = $listener.GetContext() } catch { BLog ("GetContext FOUT: " + $_.Exception.Message); break }
  try {
    $req = $ctx.Request; $res = $ctx.Response
    $res.Headers.Add('Access-Control-Allow-Origin', '*')
    $res.Headers.Add('Access-Control-Allow-Methods', 'GET,POST,OPTIONS')
    $res.Headers.Add('Access-Control-Allow-Headers', 'Content-Type')
    $path = $req.Url.AbsolutePath
    if ($req.HttpMethod -eq 'OPTIONS') { $res.StatusCode = 204 }

    elseif ($path -eq '/soep' -and $req.HttpMethod -eq 'POST') {
      $body = (New-Object System.IO.StreamReader($req.InputStream, [Text.Encoding]::UTF8)).ReadToEnd()
      $script:soep = $body; $script:ts = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
      Write-Body $res '{"ok":true}'
    }
    elseif ($path -eq '/soep' -and $req.HttpMethod -eq 'GET') { Write-Body $res $script:soep }

    elseif ($path -eq '/state' -and $req.HttpMethod -eq 'POST') {
      $body = (New-Object System.IO.StreamReader($req.InputStream, [Text.Encoding]::UTF8)).ReadToEnd()
      try {
        $st = $body | ConvertFrom-Json
        $script:tandemOpen = [bool]$st.tandemOpen
        $script:recording  = [bool]$st.recording
        $script:phase      = [string]$st.phase
        $script:stateTs    = [DateTime]::UtcNow
      } catch { BLog ("state parse FOUT: " + $_.Exception.Message) }
      Write-Body $res '{"ok":true}'
    }
    elseif ($path -eq '/status' -and $req.HttpMethod -eq 'GET') {
      $has = if ($script:soep -match '"[SOEP]":"[^"]') { $true } else { $false }
      $ageMs = if ($script:stateTs -eq [DateTime]::MinValue) { 999999 } else { [int]([DateTime]::UtcNow - $script:stateTs).TotalMilliseconds }
      # De service worker meldt tandemOpen:false meteen als het tabblad sluit, dus 'open'
      # volgt vooral $tandemOpen. De verouderingsgrens (90 s) is enkel een vangnet voor een
      # gecrashte worker; hij is ruim omdat het hartslag-alarm maar elke 30 s hoeft te vuren.
      $open = $script:tandemOpen -and ($ageMs -lt 90000)
      Write-Body $res ('{"hasSoep":' + (JBool $has) + ',"ts":' + $script:ts +
        ',"tandemOpen":' + (JBool $open) + ',"recording":' + (JBool ($script:recording -and $open)) +
        ',"phase":"' + ($script:phase -replace '"','') + '","stateAgeMs":' + $ageMs + '}')
    }

    elseif ($path -eq '/cmd' -and $req.HttpMethod -eq 'POST') {
      $body = (New-Object System.IO.StreamReader($req.InputStream, [Text.Encoding]::UTF8)).ReadToEnd()
      $cmd = ''
      try { $cmd = [string]($body | ConvertFrom-Json).cmd } catch {}
      if ($cmd) { [void]$script:cmds.Add($cmd); BLog "cmd klaargezet: $cmd" }
      Write-Body $res '{"ok":true}'
    }
    elseif ($path -eq '/cmd' -and $req.HttpMethod -eq 'GET') {
      $next = ''
      if ($script:cmds.Count -gt 0) { $next = [string]$script:cmds[0]; $script:cmds.RemoveAt(0) }
      Write-Body $res ('{"cmd":"' + ($next -replace '"','') + '"}')
    }

    else { $res.StatusCode = 404 }
    BLog ("$($req.HttpMethod) $path -> $($res.StatusCode)")
  } catch { BLog ("handler FOUT: " + $_.Exception.Message) }
  try { $ctx.Response.Close() } catch {}
}
BLog "bridge gestopt"
