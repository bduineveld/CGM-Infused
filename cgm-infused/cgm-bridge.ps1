# CGM Infused - lokale brug tussen de Tandem-extensie (Chrome) en het CGM-dossier (WebView2).
# Houdt het laatste SOEP-verslag vast op http://127.0.0.1:8765/.
#   POST /soep   {"S":..,"O":..,"E":..,"P":..}   <- Tandem-extensie zet het verslag
#   GET  /soep                                   -> CGM-dossier haalt het op (met CORS)
#   GET  /status                                 -> {"hasSoep":bool,"ts":...}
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

function Write-Body($res, $text) {
  $bytes = [Text.Encoding]::UTF8.GetBytes([string]$text)
  $res.ContentType = 'application/json'
  $res.ContentLength64 = $bytes.Length
  $res.OutputStream.Write($bytes, 0, $bytes.Length)
}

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
    elseif ($path -eq '/status' -and $req.HttpMethod -eq 'GET') {
      $has = if ($script:soep -match '"[SOEP]":"[^"]') { 'true' } else { 'false' }
      Write-Body $res ('{"hasSoep":' + $has + ',"ts":' + $script:ts + '}')
    }
    else { $res.StatusCode = 404 }
    BLog ("$($req.HttpMethod) $path -> $($res.StatusCode)")
  } catch { BLog ("handler FOUT: " + $_.Exception.Message) }
  try { $ctx.Response.Close() } catch {}
}
BLog "bridge gestopt"
