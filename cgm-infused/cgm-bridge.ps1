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
# Debug-logging: alleen als het via de snelbalk is aangezet. De extensie (sw.js/tandem-read.js)
# POST't regels naar /dbg; die komen hier met tijdstempel in debug.log, dat Bart kan opslaan.
$script:debug = $false
$script:dbgFile = Join-Path $PSScriptRoot 'debug.log'
function DBLog($src, $m) { if (-not $script:debug) { return }; try { ("{0}  [{1}] {2}" -f (Get-Date -Format 'HH:mm:ss.fff'), $src, $m) | Out-File -Append -Encoding UTF8 $script:dbgFile } catch {} }

$prefix = 'http://127.0.0.1:8765/'
$script:soep = '{"S":"","O":"","E":"","P":""}'
$script:ts = 0
# Tandem-toestand (gemeld door de extensie)
$script:tandemOpen = $false
$script:recording  = $false
$script:phase      = ''
$script:stateTs    = [DateTime]::MinValue
$script:hasSoepLive  = $false   # live uit Tandem (via extensie): staat er NU een samenvatting?
$script:splitPending = $false   # Tandem vraagt het verslag op te splitsen
$script:summarizing  = $false   # Tandem is bezig het verslag te schrijven (laad-feedback)
# commando-wachtrij (snelbalk -> extensie)
$script:cmds = New-Object System.Collections.ArrayList
# opsplits-relais (Tandem-extensie -> brug -> Mira-schermpje -> brug -> extensie)
$script:splitModel  = 'null'   # laatst gemelde opsplits-voorstel
$script:splitAction = 'null'   # keuze uit het Mira-schermpje (eenmalig door de extensie opgehaald)
# Instellingen-relais (Mira-instellingenpaneel <-> snelbalk):
$script:wie      = 'null'  # door de snelbalk gepushte uitloop-personen + huidige keuze (JSON)
$script:wieSet   = ''      # door het paneel gekozen persoon-id (eenmalig door de snelbalk opgehaald)
$script:updCheck = $false  # door het paneel gevraagde update-controle (eenmalig door de snelbalk opgehaald)
$script:updResult = 'null' # resultaat van de update-controle (door de snelbalk gezet, door het paneel gelezen)
# ZorgDomein-relais (Mira <-> Zorgdomein Infused-extensie): linklijst + pending form
$script:zdLinks = '[]'   # door de extensie gepushte keuzelijst (JSON-array)
$script:zdOpen  = ''     # door Mira gezette pending-form (eenmalig door de extensie opgehaald)
# De lijst leeft normaal alleen in het geheugen; de inlogtaak herstart de brug leeg, dus
# zou de dossier-flyout bij inloggen leeg zijn tot de browser één keer is geopend. We
# cachen daarom de laatst gepushte lijst naar schijf en laden die bij start terug; de
# extensie werkt 'm daarna bij (bij browser-start / wijziging / de minuut-hartslag).
$script:zdCacheFile = Join-Path $PSScriptRoot 'zd-links.json'
$script:zdEver = $false   # heeft de extensie op deze pc ooit een lijst gepusht? (voor de lege-lijst-hint)
try {
  if (Test-Path -LiteralPath $script:zdCacheFile) {
    $cached = (Get-Content -LiteralPath $script:zdCacheFile -Raw -Encoding UTF8).Trim()
    # Het cachebestand wordt alleen geschreven nadat de extensie heeft gepusht, dus het
    # bestaan ervan betekent: de extensie is hier geweest (ever = true), ook bij een lege lijst.
    if ($cached -and $cached.StartsWith('[')) { $script:zdLinks = $cached; $script:zdEver = $true; BLog "zd-links uit cache geladen" }
  }
} catch { BLog ("zd-cache laden FOUT: " + $_.Exception.Message) }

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
    $res.Headers.Add('Access-Control-Allow-Private-Network', 'true')   # https-site -> http-localhost (ZD Infused)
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
        $script:hasSoepLive  = [bool]$st.hasSoep
        $script:splitPending = [bool]$st.splitPending
        $script:summarizing  = [bool]$st.summarizing
        $script:stateTs    = [DateTime]::UtcNow
      } catch { BLog ("state parse FOUT: " + $_.Exception.Message) }
      Write-Body $res '{"ok":true}'
    }
    elseif ($path -eq '/status' -and $req.HttpMethod -eq 'GET') {
      $ageMs = if ($script:stateTs -eq [DateTime]::MinValue) { 999999 } else { [int]([DateTime]::UtcNow - $script:stateTs).TotalMilliseconds }
      # De service worker meldt tandemOpen:false meteen als het tabblad sluit, dus 'open'
      # volgt vooral $tandemOpen. De verouderingsgrens (90 s) is enkel een vangnet voor een
      # gecrashte worker; hij is ruim omdat het hartslag-alarm maar elke 30 s hoeft te vuren.
      $open = $script:tandemOpen -and ($ageMs -lt 90000)
      # hasSoep komt LIVE uit Tandem (via de extensie), niet uit het gecachete /soep: zo blijft
      # het overnemen-pijltje niet groen zodra je een nieuw gesprek start.
      $has = $script:hasSoepLive -and $open
      Write-Body $res ('{"hasSoep":' + (JBool $has) + ',"ts":' + $script:ts +
        ',"tandemOpen":' + (JBool $open) + ',"recording":' + (JBool ($script:recording -and $open)) +
        ',"splitPending":' + (JBool ($script:splitPending -and $open)) +
        ',"summarizing":' + (JBool ($script:summarizing -and $open)) +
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
      Write-Body $res ('{"cmd":"' + ($next -replace '"','') + '","debug":' + (JBool $script:debug) + '}')
    }
    # Zelfde als GET /cmd maar NIET-consumerend (peek): de extensie gebruikt dit om te zien of
    # er een commando wacht terwijl Tandem nog niet verbonden is, zonder het uit de wachtrij te
    # halen (dat gebeurt pas bij de echte GET /cmd zodra het tabblad weer is verbonden).
    elseif ($path -eq '/cmdpeek' -and $req.HttpMethod -eq 'GET') {
      $peek = ''
      if ($script:cmds.Count -gt 0) { $peek = [string]$script:cmds[0] }
      Write-Body $res ('{"cmd":"' + ($peek -replace '"','') + '","debug":' + (JBool $script:debug) + '}')
    }

    # Debug-schakelaar (snelbalk) + ontvangst van debug-regels uit de extensie.
    elseif ($path -eq '/debug' -and $req.HttpMethod -eq 'POST') {
      $body = (New-Object System.IO.StreamReader($req.InputStream, [Text.Encoding]::UTF8)).ReadToEnd()
      $on = $false
      try { $on = [bool]($body | ConvertFrom-Json).on } catch {}
      $script:debug = $on
      if ($on) { try { ("{0}  ===== debug-logging AAN =====" -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')) | Out-File -Append -Encoding UTF8 $script:dbgFile } catch {}; BLog 'debug AAN' } else { BLog 'debug UIT' }
      Write-Body $res '{"ok":true}'
    }
    elseif ($path -eq '/debug' -and $req.HttpMethod -eq 'GET') { Write-Body $res ('{"on":' + (JBool $script:debug) + '}') }
    elseif ($path -eq '/dbg' -and $req.HttpMethod -eq 'POST') {
      $body = (New-Object System.IO.StreamReader($req.InputStream, [Text.Encoding]::UTF8)).ReadToEnd()
      if ($script:debug) { try { $o = $body | ConvertFrom-Json; DBLog ([string]$o.src) ([string]$o.msg) } catch {} }
      Write-Body $res '{"ok":true}'
    }

    # Opsplits-relais. De extensie POST't het voorstel (/split); Mira GET't het voor het
    # nagebouwde schermpje. Mira POST't de keuze (/splitaction); de extensie GET't 'm eenmalig.
    elseif ($path -eq '/split' -and $req.HttpMethod -eq 'POST') {
      $script:splitModel = (New-Object System.IO.StreamReader($req.InputStream, [Text.Encoding]::UTF8)).ReadToEnd()
      Write-Body $res '{"ok":true}'
    }
    elseif ($path -eq '/split' -and $req.HttpMethod -eq 'GET') { Write-Body $res $script:splitModel }
    elseif ($path -eq '/splitaction' -and $req.HttpMethod -eq 'POST') {
      $script:splitAction = (New-Object System.IO.StreamReader($req.InputStream, [Text.Encoding]::UTF8)).ReadToEnd()
      BLog 'splitaction gezet'
      Write-Body $res '{"ok":true}'
    }
    elseif ($path -eq '/splitaction' -and $req.HttpMethod -eq 'GET') {
      $a = $script:splitAction; $script:splitAction = 'null'
      Write-Body $res $a
    }

    # Instellingen-relais. De snelbalk POST't de uitloop-personen + huidige keuze (/wie); het
    # instellingenpaneel GET't 'm, POST't de nieuwe keuze (/wie-set, eenmalig door de snelbalk
    # opgehaald) en kan een update-controle vragen (/checkupdate).
    elseif ($path -eq '/wie' -and $req.HttpMethod -eq 'POST') {
      $script:wie = (New-Object System.IO.StreamReader($req.InputStream, [Text.Encoding]::UTF8)).ReadToEnd()
      Write-Body $res '{"ok":true}'
    }
    elseif ($path -eq '/wie' -and $req.HttpMethod -eq 'GET') { Write-Body $res $script:wie }
    elseif ($path -eq '/wie-set' -and $req.HttpMethod -eq 'POST') {
      $script:wieSet = (New-Object System.IO.StreamReader($req.InputStream, [Text.Encoding]::UTF8)).ReadToEnd()
      BLog 'wie-set gezet'
      Write-Body $res '{"ok":true}'
    }
    elseif ($path -eq '/wie-set' -and $req.HttpMethod -eq 'GET') {
      $w = $script:wieSet; $script:wieSet = ''
      Write-Body $res $(if ($w) { $w } else { 'null' })
    }
    elseif ($path -eq '/checkupdate' -and $req.HttpMethod -eq 'POST') {
      $script:updCheck = $true; $script:updResult = 'null'; BLog 'update-controle gevraagd'
      Write-Body $res '{"ok":true}'
    }
    elseif ($path -eq '/checkupdate' -and $req.HttpMethod -eq 'GET') {
      $c = $script:updCheck; $script:updCheck = $false
      Write-Body $res ('{"check":' + (JBool $c) + '}')
    }
    elseif ($path -eq '/updresult' -and $req.HttpMethod -eq 'POST') {
      $script:updResult = (New-Object System.IO.StreamReader($req.InputStream, [Text.Encoding]::UTF8)).ReadToEnd()
      Write-Body $res '{"ok":true}'
    }
    elseif ($path -eq '/updresult' -and $req.HttpMethod -eq 'GET') { Write-Body $res $script:updResult }

    # Keuzelijst met ZorgDomein-formulieren. De extensie POST't 'm, Mira GET't 'm voor de flyout.
    elseif ($path -eq '/zd-links' -and $req.HttpMethod -eq 'POST') {
      $new = (New-Object System.IO.StreamReader($req.InputStream, [Text.Encoding]::UTF8)).ReadToEnd()
      $script:zdEver = $true   # de extensie leeft (ook een lege lijst telt als 'geweest')
      if ($new -ne $script:zdLinks) {
        $script:zdLinks = $new
        # naar schijf, zodat de lijst bij de volgende (lege) herstart meteen terug is.
        # Alleen bij wijziging, dus de minuut-hartslag met dezelfde lijst schrijft niet.
        try { [System.IO.File]::WriteAllText($script:zdCacheFile, [string]$new, (New-Object System.Text.UTF8Encoding($false))) } catch { BLog ("zd-cache schrijven FOUT: " + $_.Exception.Message) }
        BLog "zd-links gezet"
      }
      Write-Body $res '{"ok":true}'
    }
    elseif ($path -eq '/zd-links' -and $req.HttpMethod -eq 'GET') { Write-Body $res $script:zdLinks }

    # Meta voor de dossier-flyout: of de extensie ooit heeft gepusht, zodat Mira bij een lege
    # lijst 'extensie installeren' (nog nooit) vs 'snelkoppelingen toevoegen' (wel) kan tonen.
    elseif ($path -eq '/zd-meta' -and $req.HttpMethod -eq 'GET') {
      Write-Body $res ('{"ever":' + (JBool $script:zdEver) + '}')
    }
    # Opent de add-onpagina van Zorgdomein Infused in de standaardbrowser (vaste URL). De
    # WebView kan zelf lastig een extern venster openen; de brug doet het met Start-Process.
    elseif ($path -eq '/zd-ext' -and $req.HttpMethod -eq 'GET') {
      try {
        Start-Process 'https://microsoftedge.microsoft.com/addons/detail/mehfpjeblkfbobhimioegkflielbcemk' | Out-Null
        BLog "zd-ext geopend"
        Write-Body $res '{"ok":true}'
      } catch { BLog ("zd-ext FOUT: " + $_.Exception.Message); Write-Body $res '{"ok":false}' }
    }

    # Gekozen formulier. Mira POST't {"form":".."}; de extensie GET't het eenmalig op (en wist).
    elseif ($path -eq '/zd-open' -and $req.HttpMethod -eq 'POST') {
      $body = (New-Object System.IO.StreamReader($req.InputStream, [Text.Encoding]::UTF8)).ReadToEnd()
      $form = ''
      try { $form = [string]($body | ConvertFrom-Json).form } catch {}
      $script:zdOpen = $form
      BLog "zd-open gezet: $form"
      Write-Body $res '{"ok":true}'
    }
    elseif ($path -eq '/zd-open' -and $req.HttpMethod -eq 'GET') {
      $f = $script:zdOpen; $script:zdOpen = ''
      Write-Body $res ('{"form":"' + ($f -replace '"','') + '"}')
    }

    elseif ($path -eq '/portal' -and $req.HttpMethod -eq 'GET') {
      # Opent (via zd-launch.ps1, in deze interactieve sessie) een portaalknop in het
      # Portalen-scherm. Het Angular-script opent Portalen natively (NavigateTo); hier
      # klikken we 'Open ZorgDomein' e.d. zodra dat scherm er is. cmd wordt gewhitelist.
      $cmd = ''
      try { $cmd = [string]$req.QueryString['cmd'] } catch {}
      if ($cmd -notmatch '^cmd[A-Za-z]{2,40}$') { $cmd = 'cmdZorgDomein' }
      $zd = Join-Path $PSScriptRoot 'zd-launch.ps1'
      if (Test-Path -LiteralPath $zd) {
        try {
          Start-Process -FilePath 'powershell.exe' -WindowStyle Hidden `
            -ArgumentList @('-NoProfile','-ExecutionPolicy','Bypass','-File',$zd,$cmd) | Out-Null
          BLog "portal gestart: $cmd"
          Write-Body $res '{"ok":true}'
        } catch { BLog ("portal FOUT: " + $_.Exception.Message); Write-Body $res '{"ok":false,"err":"start"}' }
      } else {
        BLog "portal: zd-launch.ps1 ontbreekt"
        Write-Body $res '{"ok":false,"err":"missing"}'
      }
    }

    else { $res.StatusCode = 404 }
    BLog ("$($req.HttpMethod) $path -> $($res.StatusCode)")
  } catch { BLog ("handler FOUT: " + $_.Exception.Message) }
  try { $ctx.Response.Close() } catch {}
}
BLog "bridge gestopt"
