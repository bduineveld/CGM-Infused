<#
  Mira Infused - auto-injector
  --------------------------------
  Injecteert mira-infused-bundle.js in alle WebView2-vensters van Mira via de lokale
  debug-poort (standaard 9222). Draait als achtergrondlus: elke paar seconden worden
  alle paginavensters opnieuw gecontroleerd en - indien nog niet geladen - voorzien van
  de bundel. De bundel zet window.__miraInfusedLoaded = true, zodat her-injectie alleen
  gebeurt na een herlaadactie of in een nieuw venster.

  Vereist: de env-var CGM__Mira__WebView2PageViewer__AdditionalBrowserArguments moet
  '--remote-debugging-port=9222' bevatten en Mira moet DAARNA zijn (her)start.
#>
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
    if (-not $ws.ConnectAsync([Uri]$WsUrl, $ct).Wait(4000)) { return }
    if ($ws.State -ne [System.Net.WebSockets.WebSocketState]::Open) { return }

    $msg = @{
      id     = 1
      method = 'Runtime.evaluate'
      params = @{ expression = $Expr; awaitPromise = $false; returnByValue = $false }
    } | ConvertTo-Json -Compress -Depth 6

    $bytes = [Text.Encoding]::UTF8.GetBytes($msg)
    $seg   = New-Object System.ArraySegment[byte] -ArgumentList (,$bytes)
    [void]$ws.SendAsync($seg, [System.Net.WebSockets.WebSocketMessageType]::Text, $true, $ct).Wait(4000)

    # korte drain zodat het bericht verwerkt wordt
    $buf  = New-Object byte[] 16384
    $rseg = New-Object System.ArraySegment[byte] -ArgumentList (,$buf)
    [void]$ws.ReceiveAsync($rseg, $ct).Wait(1500)

    [void]$ws.CloseAsync([System.Net.WebSockets.WebSocketCloseStatus]::NormalClosure, '', $ct).Wait(1500)
  } catch {
  } finally {
    if ($ws) { $ws.Dispose() }
  }
}

Write-Output ("[Mira Infused] injector gestart op poort {0} - {1}" -f $Port, (Get-Date))

while ($true) {
  try {
    if (Test-Path -LiteralPath $bundlePath) {
      $bundle = Get-Content -LiteralPath $bundlePath -Raw -Encoding UTF8
      # guard: alleen uitvoeren als nog niet geladen in dit document
      $expr = "if(!window.__miraInfusedLoaded){try{`n$bundle`n`nwindow.__miraInfusedLoaded=true;}catch(e){console.error('[MiraInfused]',e);}}"

      $targets = Invoke-RestMethod -Uri ("http://localhost:{0}/json" -f $Port) -TimeoutSec 3
      foreach ($t in $targets) {
        if ($t.type -ne 'page') { continue }
        if (-not $t.webSocketDebuggerUrl) { continue }
        Invoke-Inject -WsUrl $t.webSocketDebuggerUrl -Expr $expr
      }
    }
  } catch {
  }
  Start-Sleep -Seconds 3
}
