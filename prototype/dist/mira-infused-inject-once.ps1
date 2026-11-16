param([int]$Port = 9222)
$ErrorActionPreference = 'SilentlyContinue'
$scriptDir  = Split-Path -Parent $MyInvocation.MyCommand.Definition
$bundlePath = Join-Path $scriptDir 'mira-infused-bundle.js'

function Invoke-Inject {
  param([string]$WsUrl, [string]$Expr)
  $ws = $null
  try {
    $ws = New-Object System.Net.WebSockets.ClientWebSocket
    $ct = [Threading.CancellationToken]::None
    if (-not $ws.ConnectAsync([Uri]$WsUrl, $ct).Wait(4000)) { return $false }
    if ($ws.State -ne [System.Net.WebSockets.WebSocketState]::Open) { return $false }
    $msg = @{ id=1; method='Runtime.evaluate'; params=@{ expression=$Expr; awaitPromise=$false; returnByValue=$false } } | ConvertTo-Json -Compress -Depth 6
    $bytes = [Text.Encoding]::UTF8.GetBytes($msg)
    $seg = New-Object System.ArraySegment[byte] -ArgumentList (,$bytes)
    [void]$ws.SendAsync($seg, [System.Net.WebSockets.WebSocketMessageType]::Text, $true, $ct).Wait(4000)
    $buf = New-Object byte[] 16384
    $rseg = New-Object System.ArraySegment[byte] -ArgumentList (,$buf)
    [void]$ws.ReceiveAsync($rseg, $ct).Wait(1500)
    [void]$ws.CloseAsync([System.Net.WebSockets.WebSocketCloseStatus]::NormalClosure, '', $ct).Wait(1500)
    return $true
  } catch { return $false } finally { if ($ws) { $ws.Dispose() } }
}

$bundle = Get-Content -LiteralPath $bundlePath -Raw -Encoding UTF8
$expr = "if(!window.__miraInfusedLoaded){try{`n$bundle`n`nwindow.__miraInfusedLoaded=true;}catch(e){console.error('[MiraInfused]',e);}}"
try { $targets = Invoke-RestMethod -Uri ("http://localhost:{0}/json" -f $Port) -TimeoutSec 4 }
catch { Write-Output ("GEEN DEBUG-POORT op {0} - is Mira NA het zetten van de env-var herstart?" -f $Port); return }
Write-Output ("targets gevonden: {0}" -f ($targets.Count))
foreach ($t in $targets) {
  Write-Output (" - [{0}] {1}" -f $t.type, $t.url)
  if ($t.type -ne 'page') { continue }
  if (-not $t.webSocketDebuggerUrl) { continue }
  $ok = Invoke-Inject -WsUrl $t.webSocketDebuggerUrl -Expr $expr
  $res = if ($ok) { 'OK' } else { 'mislukt' }
  Write-Output ("   -> injectie: {0}" -f $res)
}
