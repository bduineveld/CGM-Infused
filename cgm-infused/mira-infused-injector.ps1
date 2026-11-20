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
  Let op: Mira is een ClickOnce-app en wordt gestart door dfsvc.exe; die moet de env-var
  ook kennen (dfsvc stoppen of opnieuw inloggen na het zetten van de variabele).

  Log: %LOCALAPPDATA%\CGMInfused\injector.log (alleen statuswijzigingen en fouten).
#>
param([int]$Port = 9222)

$ErrorActionPreference = 'SilentlyContinue'
# Verberg het eigen console-venster (een door een geplande taak gestarte PowerShell negeert soms -WindowStyle Hidden).
try {
  $__hide = Add-Type -Name Hide -Namespace CgmInf -PassThru -MemberDefinition '
    [System.Runtime.InteropServices.DllImport("kernel32.dll")] public static extern System.IntPtr GetConsoleWindow();
    [System.Runtime.InteropServices.DllImport("user32.dll")] public static extern bool ShowWindow(System.IntPtr h, int n);'
  $__cw = $__hide::GetConsoleWindow()
  if ($__cw -ne [System.IntPtr]::Zero) { [void]$__hide::ShowWindow($__cw, 0) }
} catch {}
$scriptDir  = Split-Path -Parent $MyInvocation.MyCommand.Definition
$bundlePath = Join-Path $scriptDir 'mira-infused-bundle.js'
$logPath    = Join-Path $scriptDir 'injector.log'

function Write-Log([string]$m) {
  try {
    if ((Test-Path -LiteralPath $logPath) -and ((Get-Item -LiteralPath $logPath).Length -gt 1MB)) {
      Move-Item -LiteralPath $logPath -Destination ($logPath + '.old') -Force
    }
    Add-Content -LiteralPath $logPath -Value ("[{0:yyyy-MM-dd HH:mm:ss}] {1}" -f (Get-Date), $m) -Encoding UTF8
  } catch {}
}

# Stuurt Runtime.evaluate en geeft de teruggegeven waarde (string) terug, of een foutomschrijving.
function Invoke-Inject {
  param([string]$WsUrl, [string]$Expr)
  $ws = $null
  try {
    $ws = New-Object System.Net.WebSockets.ClientWebSocket
    $ct = [Threading.CancellationToken]::None
    if (-not $ws.ConnectAsync([Uri]$WsUrl, $ct).Wait(4000)) { return 'FOUT: timeout bij verbinden' }
    if ($ws.State -ne [System.Net.WebSockets.WebSocketState]::Open) { return "FOUT: websocket $($ws.State)" }

    $msg = @{
      id     = 1
      method = 'Runtime.evaluate'
      params = @{ expression = $Expr; awaitPromise = $false; returnByValue = $true }
    } | ConvertTo-Json -Compress -Depth 6

    $bytes = [Text.Encoding]::UTF8.GetBytes($msg)
    $seg   = New-Object System.ArraySegment[byte] -ArgumentList (,$bytes)
    if (-not $ws.SendAsync($seg, [System.Net.WebSockets.WebSocketMessageType]::Text, $true, $ct).Wait(4000)) {
      return 'FOUT: timeout bij verzenden'
    }

    # volledig antwoord lezen (kan uit meerdere frames bestaan)
    $buf = New-Object byte[] 65536
    $ms  = New-Object System.IO.MemoryStream
    do {
      $rseg = New-Object System.ArraySegment[byte] -ArgumentList (,$buf)
      $rt   = $ws.ReceiveAsync($rseg, $ct)
      if (-not $rt.Wait(10000)) { return 'FOUT: geen antwoord binnen 10 s' }
      $ms.Write($buf, 0, $rt.Result.Count)
    } while (-not $rt.Result.EndOfMessage)

    $r = [Text.Encoding]::UTF8.GetString($ms.ToArray()) | ConvertFrom-Json
    if ($r.error) { return "FOUT: CDP $($r.error.code) $($r.error.message)" }
    $ed = $r.result.exceptionDetails
    if ($ed) { return "FOUT: regel $($ed.lineNumber): $($ed.text) $($ed.exception.description)" }
    return [string]$r.result.result.value
  } catch {
    return ('FOUT: ' + $_.Exception.GetBaseException().Message)
  } finally {
    try {
      if ($ws -and $ws.State -eq [System.Net.WebSockets.WebSocketState]::Open) {
        [void]$ws.CloseAsync([System.Net.WebSockets.WebSocketCloseStatus]::NormalClosure, '', $ct).Wait(1500)
      }
    } catch {}
    if ($ws) { $ws.Dispose() }
  }
}

Write-Output ("[Mira Infused] injector gestart op poort {0} - {1}" -f $Port, (Get-Date))
Write-Log "injector gestart (poort $Port, bundel $bundlePath)"

$lastState = ''
function Set-State([string]$s) {
  if ($s -ne $script:lastState) { Write-Log $s; $script:lastState = $s }
}

while ($true) {
  try {
    if (-not (Test-Path -LiteralPath $bundlePath)) {
      Set-State "bundel niet gevonden: $bundlePath"
    } else {
      $bundle = Get-Content -LiteralPath $bundlePath -Raw -Encoding UTF8
      # Smart phrases uit smartphrases.json meesturen (buiten de guard, zodat bewerkingen
      # binnen enkele seconden doorkomen zonder het dossier te herladen). Her-serialiseren
      # garandeert geldige JSON; mislukt het, dan een lege set (de bundel heeft standaardfrases).
      $phrasesJson = '{}'
      try {
        $pf = Join-Path (Split-Path -Parent $bundlePath) 'smartphrases.json'
        if (Test-Path -LiteralPath $pf) {
          $obj = Get-Content -LiteralPath $pf -Raw -Encoding UTF8 | ConvertFrom-Json
          if ($obj) { $phrasesJson = ($obj | ConvertTo-Json -Compress -Depth 4) }
        }
      } catch { $phrasesJson = '{}' }
      $phrasesJs = "try{window.MIRA_PHRASES=$phrasesJson}catch(e){};"
      # guard: alleen uitvoeren als nog niet geladen; geeft 'OK' / 'AL' / 'FOUT: ...' terug
      $expr = "$phrasesJs`nif(window.__miraInfusedLoaded){'AL'}else{try{`n$bundle`n;`nwindow.__miraInfusedLoaded=true;'OK'}catch(e){console.error('[MiraInfused]',e);'FOUT: '+((e&&e.stack)||e)}}"

      # 127.0.0.1 i.p.v. localhost (WebView2 luistert alleen op IPv4) en GEEN systeemproxy
      $targets = $null
      try {
        $wc = New-Object Net.WebClient
        $wc.Proxy = $null
        $wc.Encoding = [Text.Encoding]::UTF8
        $targets = @($wc.DownloadString("http://127.0.0.1:$Port/json") | ConvertFrom-Json)
      } catch {
        Set-State ("debug-poort niet bereikbaar: " + $_.Exception.GetBaseException().Message)
      }

      if ($targets) {
        Set-State "debug-poort bereikbaar"
        foreach ($t in $targets) {
          if ($t.type -ne 'page') { continue }
          if (-not $t.webSocketDebuggerUrl) { continue }
          $res = Invoke-Inject -WsUrl $t.webSocketDebuggerUrl -Expr $expr
          if ($res -eq 'OK')            { Write-Log "geinjecteerd: $($t.url)" }
          elseif ($res -like 'FOUT*')   { Write-Log "$res  <- $($t.url)" }
        }
      }
    }
  } catch {
    Write-Log ('onverwachte fout: ' + $_.Exception.GetBaseException().Message)
  }
  Start-Sleep -Seconds 3
}
