# Mira Snelbalk - zwevend balkje dat de actieve CGM aanstuurt.
# Per knop: eerst echt menu-pad (Top -> Child), met titel-check; faalt dat -> fallback "CGM -> Naar pagina" + paginacode.
$ErrorActionPreference = 'Continue'
# Verberg het eigen console-venster (een door een geplande taak gestarte PowerShell negeert soms -WindowStyle Hidden).
try {
  $__hide = Add-Type -Name Hide -Namespace CgmInf -PassThru -MemberDefinition '
    [System.Runtime.InteropServices.DllImport("kernel32.dll")] public static extern System.IntPtr GetConsoleWindow();
    [System.Runtime.InteropServices.DllImport("user32.dll")] public static extern bool ShowWindow(System.IntPtr h, int n);'
  $__cw = $__hide::GetConsoleWindow()
  if ($__cw -ne [System.IntPtr]::Zero) { [void]$__hide::ShowWindow($__cw, 0) }
} catch {}
Add-Type -AssemblyName UIAutomationClient
Add-Type -AssemblyName UIAutomationTypes
Add-Type -AssemblyName PresentationFramework
Add-Type -AssemblyName PresentationCore
Add-Type -AssemblyName WindowsBase
Add-Type @"
using System;
using System.Runtime.InteropServices;
public class Native {
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint pid);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hWnd);
  [DllImport("user32.dll")] public static extern int GetWindowLong(IntPtr hWnd, int nIndex);
  [DllImport("user32.dll")] public static extern int SetWindowLong(IntPtr hWnd, int nIndex, int dwNewLong);
}
"@

# ---------- bestemmingen ----------
$DESTS = @{
  postvak  = @{ Top='(?i)^pati';      Child='(?i)^postvak$';          Page='MP05Postvak.tn'   }
  patient  = @{ Top='(?i)^pati';      Child='(?i)ntbeheer';           Page='MP01Patienten.tn' }
  fiat     = @{ Top='(?i)^receptuur'; Child='(?i)^fiatteren';         Page='MP02Fiatteren.tn' }
  recept   = @{ Top='(?i)^receptuur'; Child='(?i)^receptverwerking';  Page='MP02Invrec.tn'    }
  agenda   = @{ Top='(?i)^agenda';    Child='(?i)^agenda''?s?$';      Page='MP01DagAgenda.tn' }
}

# ---------- logging ----------
$script:BaseDir = if ($PSScriptRoot) { $PSScriptRoot } elseif ($env:LOCALAPPDATA) { Join-Path $env:LOCALAPPDATA 'MiraSnelbalk' } else { $env:TEMP }
$script:LogFile = Join-Path $script:BaseDir 'snelbalk.log'
$script:PosFile = Join-Path $script:BaseDir 'pos.txt'
function Log($m){ try { ("{0}  {1}" -f (Get-Date -Format HH:mm:ss), $m) | Out-File -Append -Encoding UTF8 $script:LogFile } catch {} }

function Save-Pos {
  try { if ($win) { Set-Content -Path $script:PosFile -Value ("{0},{1}" -f [int]$win.Left, [int]$win.Top) -Encoding ASCII } } catch {}
}
function Load-Pos {
  try {
    if (-not (Test-Path $script:PosFile)) { return }
    $parts = ((Get-Content $script:PosFile -First 1) -split ',')
    if ($parts.Count -ne 2) { return }
    $l = [double]$parts[0]; $t = [double]$parts[1]
    $vl = [System.Windows.SystemParameters]::VirtualScreenLeft
    $vt = [System.Windows.SystemParameters]::VirtualScreenTop
    $vw = [System.Windows.SystemParameters]::VirtualScreenWidth
    $vh = [System.Windows.SystemParameters]::VirtualScreenHeight
    if ($l -ge $vl -and $l -le ($vl + $vw - 40) -and $t -ge $vt -and $t -le ($vt + $vh - 20)) {
      $win.Left = $l; $win.Top = $t
    }
  } catch {}
}

# ---------- UIA helpers ----------
$AE   = [System.Windows.Automation.AutomationElement]
$CT   = [System.Windows.Automation.ControlType]
$TS_D = [System.Windows.Automation.TreeScope]::Descendants
$TS_C = [System.Windows.Automation.TreeScope]::Children
function PC($p,$v){ New-Object System.Windows.Automation.PropertyCondition($p,$v) }
function AndC($a,$b){ [System.Windows.Automation.AndCondition]::new($a,$b) }
$MiType = PC ([System.Windows.Automation.AutomationElement]::ControlTypeProperty) $CT::MenuItem

# ---------- actieve-CGM tracking (multi-instance) ----------
$script:LastCgmPid = 0
$cgmName = 'CGM.Mira.Framework.UI'
function Update-LastCgm {
  $h = [Native]::GetForegroundWindow()
  if ($h -ne [IntPtr]::Zero) {
    $p = 0; [void][Native]::GetWindowThreadProcessId($h, [ref]$p)
    $pr = Get-Process -Id $p -ErrorAction SilentlyContinue
    if ($pr -and $pr.ProcessName -eq $cgmName) { $script:LastCgmPid = $p }
  }
}
function Get-TargetCgmWindow {
  $procs = @(Get-Process -Name $cgmName -ErrorAction SilentlyContinue)
  if ($procs.Count -eq 0) { return $null }
  $proc = $procs | Where-Object { $_.Id -eq $script:LastCgmPid } | Select-Object -First 1
  if (-not $proc) { $proc = $procs | Select-Object -First 1 }
  $hwnd = $proc.MainWindowHandle
  if ($hwnd -eq [IntPtr]::Zero) { return $null }
  try { return @{ El = [System.Windows.Automation.AutomationElement]::FromHandle($hwnd); Hwnd = $hwnd } } catch { return $null }
}
function Focus-Cgm($hwnd){ try { [void][Native]::SetForegroundWindow($hwnd) } catch {} }
function WinTitle($el){ try { return [string]$el.GetCurrentPropertyValue([System.Windows.Automation.AutomationElement]::NameProperty) } catch { return '' } }

# ---------- navigatie via echt menu ----------
function Navigate-ViaMenu($win, $topRe, $childRe){
  try {
    $menu = $win.FindFirst($TS_D, (PC ([System.Windows.Automation.AutomationElement]::ControlTypeProperty) $CT::Menu))
    $tops = if ($menu) { $menu.FindAll($TS_C, $MiType) } else { $win.FindAll($TS_C, $MiType) }
    $top = $null; foreach($t in $tops){ if($t.Current.Name -match $topRe){ $top=$t; break } }
    if (-not $top) { Log "  menu: top '$topRe' niet gevonden"; return $false }
    $ec = $top.GetCurrentPattern([System.Windows.Automation.ExpandCollapsePattern]::Pattern)
    if ($ec) { $ec.Expand() }
    Start-Sleep -Milliseconds 350
    $child = $null; foreach($k in $top.FindAll($TS_D, $MiType)){ if($k.Current.Name -match $childRe){ $child=$k; break } }
    if (-not $child) { Log "  menu: child '$childRe' niet gevonden"; if($ec){$ec.Collapse()}; return $false }
    $child.GetCurrentPattern([System.Windows.Automation.InvokePattern]::Pattern).Invoke()
    Log "  menu: '$($top.Current.Name)' -> '$($child.Current.Name)' geklikt"
    return $true
  } catch { Log ("  menu EXC: "+$_.Exception.Message); return $false }
}

# ---------- navigatie via CGM -> Naar pagina (fallback) ----------
function Navigate-ViaNaarPagina($win, $page){
  try {
    $cgm = $null; foreach($m in $win.FindAll($TS_D,$MiType)){ if($m.Current.Name -eq 'CGM'){ $cgm=$m; break } }
    if (-not $cgm) { Log "  fallback: CGM-menu niet gevonden"; return $false }
    $ec = $cgm.GetCurrentPattern([System.Windows.Automation.ExpandCollapsePattern]::Pattern)
    if ($ec) { $ec.Expand() }
    Start-Sleep -Milliseconds 300
    $naar = $null; foreach($m in $win.FindAll($TS_D,$MiType)){ if($m.Current.Name -match '(?i)pagina'){ $naar=$m; break } }
    if (-not $naar) { Log "  fallback: 'Naar pagina' niet gevonden"; if($ec){$ec.Collapse()}; return $false }
    $naar.GetCurrentPattern([System.Windows.Automation.InvokePattern]::Pattern).Invoke()
    Start-Sleep -Milliseconds 550
    $root = [System.Windows.Automation.AutomationElement]::RootElement
    $pidCond = PC ([System.Windows.Automation.AutomationElement]::ProcessIdProperty) ([int]$win.Current.ProcessId)
    $tb = $root.FindFirst($TS_D, (AndC $pidCond (PC ([System.Windows.Automation.AutomationElement]::AutomationIdProperty) 'pageNameHolder')))
    if (-not $tb) { Log "  fallback: pageNameHolder niet gevonden"; return $false }
    $tb.GetCurrentPattern([System.Windows.Automation.ValuePattern]::Pattern).SetValue($page)
    $qb = $root.FindFirst($TS_D, (AndC $pidCond (PC ([System.Windows.Automation.AutomationElement]::AutomationIdProperty) 'queryStringHolder')))
    if ($qb) { try { $qb.GetCurrentPattern([System.Windows.Automation.ValuePattern]::Pattern).SetValue('') } catch {} }
    $walker = [System.Windows.Automation.TreeWalker]::ControlViewWalker
    $dlg = $tb; while ($dlg -ne $null -and $dlg.Current.ControlType -ne $CT::Window) { $dlg = $walker.GetParent($dlg) }
    $go = $null
    foreach($b in $dlg.FindAll($TS_D, (PC ([System.Windows.Automation.AutomationElement]::ControlTypeProperty) $CT::Button))){ if($b.Current.Name -notmatch '(?i)annul|cancel|sluit'){ $go=$b; break } }
    if (-not $go) { Log "  fallback: Ga-knop niet gevonden"; return $false }
    $go.GetCurrentPattern([System.Windows.Automation.InvokePattern]::Pattern).Invoke()
    Log "  fallback: Naar pagina '$page' -> Ga"
    return $true
  } catch { Log ("  fallback EXC: "+$_.Exception.Message); return $false }
}

# ---------- orchestratie met fallback ----------
function Navigate($key){
  $d = $DESTS[$key]
  if (-not $d) { return }
  $t = Get-TargetCgmWindow
  if (-not $t) { Log "[$key] geen CGM-venster"; return }
  $win = $t.El
  $before = WinTitle $win
  Log "[$key] start (titel: '$before')"
  $opened = $false
  if (Navigate-ViaMenu $win $d.Top $d.Child) {
    for ($i=0; $i -lt 6; $i++) { Start-Sleep -Milliseconds 250; if ((WinTitle $win) -ne $before) { $opened=$true; break } }
    if ($opened) { Log "[$key] via menu geopend"; Focus-Cgm $t.Hwnd; return }
    Log "[$key] menu klik maar titel onveranderd -> fallback"
  }
  $ok = Navigate-ViaNaarPagina $win $d.Page
  Log "[$key] fallback resultaat: $ok"
  Focus-Cgm $t.Hwnd
}

# ---------- Tandem-brug (localhost:8765) ----------
$script:BridgeBase = 'http://127.0.0.1:8765'
function Bridge-Get($path) {
  try {
    $req = [System.Net.HttpWebRequest]::Create($script:BridgeBase + $path)
    $req.Proxy = $null; $req.Timeout = 500; $req.Method = 'GET'
    $resp = $req.GetResponse()
    $sr = New-Object System.IO.StreamReader($resp.GetResponseStream())
    $txt = $sr.ReadToEnd(); $sr.Close(); $resp.Close()
    return $txt
  } catch { return $null }
}
function Bridge-PostCmd($cmd) {
  try {
    $wc = New-Object Net.WebClient; $wc.Proxy = $null; $wc.Encoding = [Text.Encoding]::UTF8
    [void]$wc.UploadString(($script:BridgeBase + '/cmd'), 'POST', ('{"cmd":"' + $cmd + '"}'))
    Log "tandem-cmd: $cmd"
  } catch { Log ("tandem-cmd fout ($cmd): " + $_.Exception.Message) }
}
# Debug-logging aan/uit zetten op de brug (die vertelt het de extensie via /cmd).
function Bridge-PostDebug($on) {
  try {
    $wc = New-Object Net.WebClient; $wc.Proxy = $null; $wc.Encoding = [Text.Encoding]::UTF8
    [void]$wc.UploadString(($script:BridgeBase + '/debug'), 'POST', ('{"on":' + $(if ($on) { 'true' } else { 'false' }) + '}'))
  } catch { Log ("debug-schakelaar fout: " + $_.Exception.Message) }
}
# Generieke POST naar de brug (JSON-body).
function Bridge-Post($path, $json) {
  try {
    $wc = New-Object Net.WebClient; $wc.Proxy = $null; $wc.Encoding = [Text.Encoding]::UTF8
    [void]$wc.UploadString(($script:BridgeBase + $path), 'POST', $json)
  } catch { Log ("bridge-post fout (" + $path + "): " + $_.Exception.Message) }
}
# Stuur de uitloop-personen + de huidige keuze naar de brug, zodat het instellingenpaneel
# (in het dossier) een 'wie ben ik'-keuzelijst kan tonen.
function Push-Wie {
  try {
    if (-not $script:UitMensen -or $script:UitMensen.Count -eq 0) { return }
    $arr = ($script:UitMensen | ForEach-Object { '{"id":"' + ($_.id -replace '"', '') + '","label":"' + ($_.label -replace '"', '') + '"}' }) -join ','
    Bridge-Post '/wie' ('{"personen":[' + $arr + '],"huidig":"' + ($script:UitPersoon -replace '"', '') + '"}')
  } catch {}
}
# Pas een 'wie ben ik'-keuze uit het instellingenpaneel toe (zelfde effect als de bWie-knop).
function Apply-WiePersoon($id) {
  if (-not $id -or -not $script:UitMensen) { return }
  $m = $script:UitMensen | Where-Object { $_.id -eq $id } | Select-Object -First 1
  if (-not $m) { return }
  $script:UitPersoon = $m.id; $script:UitPersoonLabel = $m.label
  Save-UitPersoon; Update-WieLabel; RefreshUitAsync; Push-Wie
  Log ("wie-ben-ik via instellingen: " + $m.id)
}
# Bundel alle logbestanden tot één tekstbestand op het bureaublad en toon het in Verkenner,
# zodat Bart het kan opsturen. Bevat debug.log (extensie + brug), bridge.log, snelbalk.log, injector.log.
function Save-DebugLog {
  try {
    $desktop = [Environment]::GetFolderPath('Desktop'); if (-not $desktop) { $desktop = $script:BaseDir }
    $stamp = Get-Date -Format 'yyyyMMdd-HHmm'
    $out = Join-Path $desktop ("CGM-Infused-debug-$stamp.txt")
    $sb = New-Object System.Text.StringBuilder
    [void]$sb.AppendLine("CGM Infused debug-export $stamp")
    foreach ($p in @('debug.log', 'bridge.log', 'snelbalk.log', 'injector.log', 'zd-launch.log')) {
      $fp = Join-Path $script:BaseDir $p
      [void]$sb.AppendLine(''); [void]$sb.AppendLine("===== $p =====")
      if (Test-Path -LiteralPath $fp) { try { [void]$sb.AppendLine((Get-Content -LiteralPath $fp -Raw -Encoding UTF8)) } catch { [void]$sb.AppendLine('(lezen mislukt: ' + $_.Exception.Message + ')') } }
      else { [void]$sb.AppendLine('(niet aanwezig)') }
    }
    [System.IO.File]::WriteAllText($out, $sb.ToString(), (New-Object System.Text.UTF8Encoding($false)))
    try { Start-Process explorer.exe ('/select,"' + $out + '"') } catch {}
    Log ("debug-log opgeslagen: " + $out)
  } catch { Log ("debug-log opslaan fout: " + $_.Exception.Message) }
}

# ---------- CDP naar het dossier (poort 9222) voor 'Overnemen' ----------
function Find-DossierWs {
  try {
    $wc = New-Object Net.WebClient; $wc.Proxy = $null; $wc.Encoding = [Text.Encoding]::UTF8
    $targets = @($wc.DownloadString('http://127.0.0.1:9222/json') | ConvertFrom-Json)
    foreach ($t in $targets) {
      if ($t.type -ne 'page' -or -not $t.webSocketDebuggerUrl) { continue }
      if ($t.url -match 'cgm\.mira\.web-app|deelcontact|encounter') { return $t.webSocketDebuggerUrl }
    }
    foreach ($t in $targets) { if ($t.type -eq 'page' -and $t.webSocketDebuggerUrl) { return $t.webSocketDebuggerUrl } }
  } catch {}
  return $null
}
# Runtime.evaluate op een WebView2-target; geeft de teruggegeven waarde (string) of een foutomschrijving.
function Invoke-Inject {
  param([string]$WsUrl, [string]$Expr)
  $ws = $null
  try {
    $ws = New-Object System.Net.WebSockets.ClientWebSocket
    $ct = [Threading.CancellationToken]::None
    if (-not $ws.ConnectAsync([Uri]$WsUrl, $ct).Wait(4000)) { return 'FOUT: timeout bij verbinden' }
    if ($ws.State -ne [System.Net.WebSockets.WebSocketState]::Open) { return "FOUT: websocket $($ws.State)" }
    $msg = @{ id = 1; method = 'Runtime.evaluate'; params = @{ expression = $Expr; awaitPromise = $false; returnByValue = $true } } | ConvertTo-Json -Compress -Depth 6
    $bytes = [Text.Encoding]::UTF8.GetBytes($msg)
    $seg   = New-Object System.ArraySegment[byte] -ArgumentList (,$bytes)
    if (-not $ws.SendAsync($seg, [System.Net.WebSockets.WebSocketMessageType]::Text, $true, $ct).Wait(4000)) { return 'FOUT: timeout bij verzenden' }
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
    if ($ed) { return "FOUT: $($ed.text) $($ed.exception.description)" }
    return [string]$r.result.result.value
  } catch { return ('FOUT: ' + $_.Exception.GetBaseException().Message) }
  finally {
    try { if ($ws -and $ws.State -eq [System.Net.WebSockets.WebSocketState]::Open) { [void]$ws.CloseAsync([System.Net.WebSockets.WebSocketCloseStatus]::NormalClosure, '', $ct).Wait(1500) } } catch {}
    if ($ws) { $ws.Dispose() }
  }
}
# Staat het dossier (WebView2 'cgm.mira.web-app' / Deelcontacten) op de voorgrond-view?
# Snelle, korte CDP-check; faalt hij, dan $false (knoppen blijven dan gewoon zichtbaar).
function Test-DossierOpen {
  try {
    $req = [System.Net.HttpWebRequest]::Create('http://127.0.0.1:9222/json')
    $req.Proxy = $null; $req.Timeout = 400; $req.Method = 'GET'
    $resp = $req.GetResponse()
    $sr = New-Object System.IO.StreamReader($resp.GetResponseStream())
    $txt = $sr.ReadToEnd(); $sr.Close(); $resp.Close()
    foreach ($t in @($txt | ConvertFrom-Json)) {
      if ($t.type -eq 'page' -and $t.url -match 'cgm\.mira\.web-app|deelcontact|encounter') { return $true }
    }
  } catch {}
  return $false
}
function Tandem-Overnemen {
  # Veiligheid: alleen overnemen als er NU een verse samenvatting klaarstaat (pijltje zichtbaar/groen).
  # Zo neem je nooit het vorige consult over doordat de knop nog van een eerdere patient 'aan' stond.
  if (-not $script:tHasSoep) { Log 'overnemen: geen verse samenvatting - genegeerd'; return }
  $soep = Bridge-Get '/soep'
  if (-not $soep) { Log 'overnemen: brug onbereikbaar'; return }
  $ws = Find-DossierWs
  if (-not $ws) { Log 'overnemen: geen dossier-target op 9222'; return }
  $expr = "(function(){try{if(window.MiraTandem&&window.MiraTandem.overnemenMet){window.MiraTandem.overnemenMet($soep);return 'OK'}return 'NO_API'}catch(e){return 'ERR:'+e.message}})()"
  $r = Invoke-Inject -WsUrl $ws -Expr $expr
  Log ("overnemen -> " + $r)
}
# Opsplits-'?': toont het nagebouwde opsplits-schermpje IN de SOEP (de injector haalt zelf
# /split op en speelt de keuze terug via /splitaction). Lukt dat niet (geen dossier-target of
# geen injector), val dan terug op het bestaande Tandem-tabblad naar voren brengen.
function Tandem-Split {
  $ws = Find-DossierWs
  if ($ws) {
    $expr = "(function(){try{if(window.MiraTandem&&window.MiraTandem.showSplitModal){window.MiraTandem.showSplitModal();return 'OK'}return 'NO_API'}catch(e){return 'ERR:'+e.message}})()"
    $r = Invoke-Inject -WsUrl $ws -Expr $expr
    Log ("split -> " + $r)
    if ($r -match '^OK') { return }
  } else { Log 'split: geen dossier-target' }
  if ($script:tOpen) { Bridge-PostCmd 'focus' } else { try { Start-Process 'https://app.tandemhealth.ai' } catch { Log ('tandem openen fout: ' + $_.Exception.Message) } }
}

# ---------- Wachtkamer / uitloop (wachtkamer.dokterbart.nl) ----------
# Zet je eigen uitloop op het wachtkamerscherm. Werkt zonder inloggen vanaf het praktijk-IP
# (anders 401/403). API: POST /api/uitloop {"id":..,"waarde":0..3}; waarde = index in
# ['op tijd','10-20 min','20-30 min','30+ min']. Namen uit publieke GET /api/content (team met uitloopbalk).
try { [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12 } catch {}
$script:WkBase = 'https://wachtkamer.dokterbart.nl'
$script:UitPersoon = 'duineveld'
$script:UitPersoonLabel = 'Duineveld'
$script:UitMensen = $null           # lijst @{id;label}, lui geladen bij eerste opening
$script:UitPendingDone = $null      # vervolg-actie na het laden (buiten closure, dus echte scope)
$script:UitW = 0                    # huidige stand (0..3) voor de gekozen persoon
$script:UitFile = Join-Path $script:BaseDir 'uitloop.txt'
$script:UitBrush = @(
  (New-Object System.Windows.Media.SolidColorBrush ([System.Windows.Media.ColorConverter]::ConvertFromString('#2E6DA8'))),
  (New-Object System.Windows.Media.SolidColorBrush ([System.Windows.Media.ColorConverter]::ConvertFromString('#C9A227'))),
  (New-Object System.Windows.Media.SolidColorBrush ([System.Windows.Media.ColorConverter]::ConvertFromString('#D2691E'))),
  (New-Object System.Windows.Media.SolidColorBrush ([System.Windows.Media.ColorConverter]::ConvertFromString('#C0392B')))
)
# Klokje: wit (normaal) bij 'op tijd'; alleen kleur bij echte uitloop (10-20/20-30/30+).
$script:brWhite = New-Object System.Windows.Media.SolidColorBrush ([System.Windows.Media.ColorConverter]::ConvertFromString('#EAF2FB'))
function Pretty-Id($id) { if (-not $id) { return '' }; return ($id.Substring(0,1).ToUpper() + $id.Substring(1)) }
# De wachtkamer-calls lopen ASYNCHROON op een achtergrond-runspace (anders bevriest de hele
# snelbalk ~10s tijdens een trage/mislukte call) en via de SYSTEEM-PROXY (zoals de browser;
# een praktijknetwerk gaat vaak via een proxy, dus 'Proxy=$null' liet de calls vastlopen).
# Het resultaat komt op de UI-thread terug via een korte DispatcherTimer die de voltooiing pollt.
function Wk-GetAsync([string]$path, [scriptblock]$done) {
  $url = $script:WkBase + $path
  $ps = [PowerShell]::Create()
  [void]$ps.AddScript({
    param($u)
    try {
      [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
      $req = [System.Net.HttpWebRequest]::Create($u); $req.Timeout = 8000; $req.UserAgent = 'CGMInfused-Snelbalk'
      $req.Proxy = [System.Net.WebRequest]::GetSystemWebProxy(); $req.Proxy.Credentials = [System.Net.CredentialCache]::DefaultCredentials
      $resp = $req.GetResponse(); $sr = New-Object System.IO.StreamReader($resp.GetResponseStream(), [Text.Encoding]::UTF8)
      $x = $sr.ReadToEnd(); $sr.Close(); $resp.Close(); return $x
    } catch { return ('ERR:' + $_.Exception.Message) }
  }).AddArgument($url)
  $async = $ps.BeginInvoke()
  $timer = New-Object System.Windows.Threading.DispatcherTimer
  $timer.Interval = [TimeSpan]::FromMilliseconds(120)
  $timer.Add_Tick({
    if (-not $async.IsCompleted) { return }
    $timer.Stop()
    $txt = $null; try { $r = $ps.EndInvoke($async); if ($r -and $r.Count -ge 1) { $txt = [string]$r[$r.Count - 1] } } catch {}
    try { $ps.Dispose() } catch {}
    try { & $done $txt } catch { Log ('wk async-done fout: ' + $_.Exception.Message) }
  }.GetNewClosure())
  $timer.Start()
}
function Wk-PostAsync([string]$path, [string]$body, [scriptblock]$done) {
  $url = $script:WkBase + $path
  $ps = [PowerShell]::Create()
  [void]$ps.AddScript({
    param($u, $b)
    try {
      [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
      $req = [System.Net.HttpWebRequest]::Create($u); $req.Method = 'POST'; $req.ContentType = 'application/json'; $req.Timeout = 8000; $req.UserAgent = 'CGMInfused-Snelbalk'
      $req.Proxy = [System.Net.WebRequest]::GetSystemWebProxy(); $req.Proxy.Credentials = [System.Net.CredentialCache]::DefaultCredentials
      $by = [Text.Encoding]::UTF8.GetBytes($b); $req.ContentLength = $by.Length
      $s = $req.GetRequestStream(); $s.Write($by, 0, $by.Length); $s.Close()
      $resp = $req.GetResponse(); $code = [int]$resp.StatusCode; $resp.Close(); return ('OK:' + $code)
    } catch [System.Net.WebException] { $c = 0; try { $c = [int]$_.Exception.Response.StatusCode } catch {}; return ('ERR:' + $c) }
    catch { return 'ERR:0' }
  }).AddArgument($url).AddArgument($body)
  $async = $ps.BeginInvoke()
  $timer = New-Object System.Windows.Threading.DispatcherTimer
  $timer.Interval = [TimeSpan]::FromMilliseconds(120)
  $timer.Add_Tick({
    if (-not $async.IsCompleted) { return }
    $timer.Stop()
    $txt = $null; try { $r = $ps.EndInvoke($async); if ($r -and $r.Count -ge 1) { $txt = [string]$r[$r.Count - 1] } } catch {}
    try { $ps.Dispose() } catch {}
    try { & $done $txt } catch { Log ('wk async-post-done fout: ' + $_.Exception.Message) }
  }.GetNewClosure())
  $timer.Start()
}
function Load-UitPersoon {
  try { if (Test-Path $script:UitFile) { $v = (Get-Content $script:UitFile -First 1).Trim(); if ($v) { $script:UitPersoon = $v } } } catch {}
  $script:UitPersoonLabel = Pretty-Id $script:UitPersoon
}
function Save-UitPersoon { try { Set-Content -Path $script:UitFile -Value $script:UitPersoon -Encoding ASCII } catch {} }
# Namenlijst asynchroon laden uit de publieke /api/content (team met uitloopbalk). Alleen cachen
# als het echt lukte, zodat een mislukte poging later opnieuw geprobeerd wordt. Daarna $done().
# LET OP: geen GetNewClosure op de callback - dat zou een eigen modulescope maken waarin een
# $script:-schrijfactie NIET op de echte scriptscope landt (UitMensen bleef dan null). Daarom
# is de callback een gewone scriptblock en gaat de vervolg-actie via $script:UitPendingDone.
function Load-UitMensenAsync([scriptblock]$done) {
  $script:UitPendingDone = $done
  Wk-GetAsync '/api/content' {
    param($c)
    if ($c -and $c -notlike 'ERR:*') {
      $lijst = New-Object System.Collections.ArrayList
      try { foreach ($p in @(($c | ConvertFrom-Json).team)) { if ($p.uitloopbalk) { [void]$lijst.Add(@{ id = [string]$p.id; label = (Pretty-Id ([string]$p.id)) }) } } } catch {}
      if ($lijst.Count -gt 0) { $script:UitMensen = $lijst }
    }
    if ($script:UitPendingDone) { & $script:UitPendingDone }
  }
}
function Set-UitActive($w) {
  $script:UitW = [int]$w
  for ($i = 0; $i -lt 4; $i++) { $b = $win.FindName('bU' + $i); if ($b) { $b.Background = $(if ($i -eq $script:UitW) { $script:UitBrush[$script:UitW] } else { $script:brNorm }) } }
  $k = $win.FindName('uitKlok'); if ($k) { $k.Foreground = $(if ($script:UitW -eq 0) { $script:brWhite } else { $script:UitBrush[$script:UitW] }) }
}
# Huidige stand van de gekozen persoon asynchroon ophalen en de knoppen/klok bijwerken.
function RefreshUitAsync {
  Wk-GetAsync '/api/uitloop' {
    param($u); $w = 0
    if ($u -and $u -notlike 'ERR:*') { try { $v = ($u | ConvertFrom-Json).waarden.$($script:UitPersoon); if ($v -ne $null -and $v -ge 0 -and $v -lt 4) { $w = [int]$v } } catch {} }
    Set-UitActive $w
  }
}
function Update-WieLabel { $b = $win.FindName('bWie'); if ($b) { $b.Content = $script:UitPersoonLabel } }

# ---------- Instellingen (tandwiel) -> browserpaneel in het dossier ----------
# De instellingen (menu-iconen + smart phrases) zitten in het dossier zelf (window.MiraSettings,
# netter + meer mogelijkheden dan een PowerShell-venster). Dit knopje opent dat paneel via CDP;
# het is alleen ingeschakeld als er een dossier-browser open staat (zie de timer: IsEnabled).
function Open-SettingsInDossier {
  $ws = Find-DossierWs
  if (-not $ws) { Log 'instellingen: geen dossier-target op 9222'; return }
  $expr = "(function(){try{if(window.MiraSettings&&window.MiraSettings.open){window.MiraSettings.open();return 'OK'}return 'NO_API'}catch(e){return 'ERR:'+e.message}})()"
  Log ("instellingen openen -> " + (Invoke-Inject -WsUrl $ws -Expr $expr))
}

# ---------- Updatecontrole (GitHub) ----------
# Lichte achtergrond-check: haal de online VERSION op; staat er een nieuwere dan de geinstalleerde,
# toon dan het 'Bijwerken'-knopje. De eigenlijke update draait cgm-update.ps1 (download + install -Silent).
$script:UpdVerUrl       = 'https://raw.githubusercontent.com/bduineveld/CGM-Infused/main/VERSION'
$script:UpdInstalledPs1 = Join-Path $script:BaseDir 'install.ps1'
$script:UpdScript       = Join-Path $script:BaseDir 'cgm-update.ps1'
function Get-InstalledVer {
  try {
    $m = Select-String -Path $script:UpdInstalledPs1 -Pattern "appVersion\s*=\s*'([^']+)'" | Select-Object -First 1
    if ($m) { return $m.Matches[0].Groups[1].Value.Trim() }
  } catch {}
  return $null
}
function Parse-Ver2([string]$s) {
  if (-not $s) { return $null }
  $mm = [regex]::Match($s.Trim(), '^\d+(\.\d+){1,3}')
  if (-not $mm.Success) { return $null }
  try { return [version]$mm.Value } catch { return $null }
}
function Check-UpdateAsync {
  $instStr = Get-InstalledVer
  $inst = Parse-Ver2 $instStr
  if (-not $inst) { return }
  $url = $script:UpdVerUrl + '?t=' + [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
  $ps = [PowerShell]::Create()
  [void]$ps.AddScript({
    param($u)
    try {
      [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
      $wc = New-Object Net.WebClient; $wc.Encoding = [Text.Encoding]::UTF8
      try { $wc.Proxy = [Net.WebRequest]::GetSystemWebProxy(); $wc.Proxy.Credentials = [Net.CredentialCache]::DefaultCredentials } catch {}
      $wc.Headers.Add('User-Agent', 'CGMInfused-Snelbalk'); $wc.Headers.Add('Cache-Control', 'no-cache')
      return $wc.DownloadString($u)
    } catch { return ('ERR:' + $_.Exception.Message) }
  }).AddArgument($url)
  $async = $ps.BeginInvoke()
  $timer2 = New-Object System.Windows.Threading.DispatcherTimer
  $timer2.Interval = [TimeSpan]::FromMilliseconds(150)
  $timer2.Add_Tick({
    if (-not $async.IsCompleted) { return }
    $timer2.Stop()
    $txt = $null; try { $r = $ps.EndInvoke($async); if ($r -and $r.Count -ge 1) { $txt = [string]$r[$r.Count - 1] } } catch {}
    try { $ps.Dispose() } catch {}
    if ($txt -and $txt -notlike 'ERR:*') {
      $rem = Parse-Ver2 $txt
      if ($rem -and $rem -gt $inst) {
        $b = $win.FindName('bUpdate')
        if ($b) {
          $t = $win.FindName('updText'); if ($t) { $t.Text = ('Bijwerken ' + $rem.ToString()) }
          $b.ToolTip = ('Nieuwe versie ' + $rem.ToString() + ' beschikbaar (je hebt ' + $instStr + ') - klik om bij te werken')
          $b.Visibility = [System.Windows.Visibility]::Visible
        }
        Log ("update beschikbaar: online " + $rem.ToString() + " > geinstalleerd " + $instStr)
        try { Bridge-Post '/updresult' ('{"state":"available","online":"' + $rem.ToString() + '","installed":"' + $instStr + '"}') } catch {}
      } else { Log ("update-check: up-to-date (" + $instStr + ")"); try { Bridge-Post '/updresult' ('{"state":"current","installed":"' + $instStr + '"}') } catch {} }
    } else { Log ("update-check mislukt: " + $txt); try { Bridge-Post '/updresult' '{"state":"error"}' } catch {} }
  }.GetNewClosure())
  $timer2.Start()
}

# ---------- UI ----------
[xml]$xaml = @'
<Window xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
        Title="Mira Snelbalk" WindowStyle="None" AllowsTransparency="True" Background="Transparent"
        Topmost="True" ShowInTaskbar="False" SizeToContent="WidthAndHeight" ResizeMode="NoResize"
        Left="640" Top="4" ShowActivated="False">
  <Window.Resources>
    <Style TargetType="Button">
      <Setter Property="Foreground" Value="#EAF2FB"/>
      <Setter Property="Background" Value="#1C5285"/>
      <Setter Property="BorderThickness" Value="0"/>
      <Setter Property="Margin" Value="3,0,0,0"/>
      <Setter Property="Padding" Value="10,5"/>
      <Setter Property="FontSize" Value="12"/>
      <Setter Property="Cursor" Value="Hand"/>
      <Setter Property="Template">
        <Setter.Value>
          <ControlTemplate TargetType="Button">
            <Border x:Name="bd" CornerRadius="6" Background="{TemplateBinding Background}" Padding="{TemplateBinding Padding}">
              <ContentPresenter HorizontalAlignment="Center" VerticalAlignment="Center"/>
            </Border>
            <ControlTemplate.Triggers>
              <Trigger Property="IsMouseOver" Value="True">
                <Setter TargetName="bd" Property="Background" Value="#2E6DA8"/>
              </Trigger>
            </ControlTemplate.Triggers>
          </ControlTemplate>
        </Setter.Value>
      </Setter>
    </Style>
  </Window.Resources>
  <Border CornerRadius="10" Background="#123A5E" Padding="5">
    <StackPanel Orientation="Horizontal">
      <TextBlock x:Name="drag" Text="::" Foreground="#8FA7C0" FontSize="15" FontWeight="Bold" Margin="4,0,4,0" VerticalAlignment="Center" Cursor="SizeAll"/>
      <Button x:Name="bAgenda">
        <StackPanel Orientation="Horizontal">
          <TextBlock FontFamily="Segoe MDL2 Assets" Text="&#xE787;" FontSize="13" Margin="0,0,6,0" VerticalAlignment="Center"/>
          <TextBlock Text="Agenda" VerticalAlignment="Center"/>
        </StackPanel>
      </Button>
      <Button x:Name="bPostvak">
        <StackPanel Orientation="Horizontal">
          <TextBlock FontFamily="Segoe MDL2 Assets" Text="&#xE715;" FontSize="13" Margin="0,0,6,0" VerticalAlignment="Center"/>
          <TextBlock Text="Postverwerking" VerticalAlignment="Center"/>
        </StackPanel>
      </Button>
      <Button x:Name="bFiat">
        <StackPanel Orientation="Horizontal">
          <TextBlock FontFamily="Segoe UI Symbol" Text="&#x211E;" FontSize="15" FontWeight="Bold" Margin="0,0,6,0" VerticalAlignment="Center"/>
          <TextBlock Text="Recepten fiatteren" VerticalAlignment="Center"/>
        </StackPanel>
      </Button>
      <Button x:Name="bRecept">
        <StackPanel Orientation="Horizontal">
          <TextBlock FontFamily="Segoe MDL2 Assets" Text="&#xE8EE;" FontSize="13" Margin="0,0,6,0" VerticalAlignment="Center"/>
          <TextBlock Text="Recepten herhalen" VerticalAlignment="Center"/>
        </StackPanel>
      </Button>
      <Button x:Name="bPatient">
        <StackPanel Orientation="Horizontal">
          <TextBlock FontFamily="Segoe MDL2 Assets" Text="&#xE721;" FontSize="13" Margin="0,0,6,0" VerticalAlignment="Center"/>
          <TextBlock Text="Pati&#xEB;nt zoeken" VerticalAlignment="Center"/>
        </StackPanel>
      </Button>
      <!-- Tandem: icoon altijd zichtbaar; controls verschijnen als er een Tandem-venster open staat -->
      <Border Width="1" Background="#2E4A6B" Margin="8,2,4,2"/>
      <Button x:Name="bTandem" ToolTip="Tandem openen / consult">
        <Viewbox Width="19" Height="11" VerticalAlignment="Center">
          <Canvas Width="35.115" Height="20.556">
            <Path Fill="#EAF2FB" Data="M 18.328,4.83 L 14.249,18.667 C 12.883,19.349 11.378,19.702 9.851,19.7 4.41,19.7 0,15.29 0,9.851 0,4.411 4.41,0 9.851,0 c 3.607,0 6.761,1.938 8.477,4.829 z"/>
            <Path Fill="#EAF2FB" Data="m 35.115,10.536 c 0,5.525 -4.512,10.02 -10.056,10.02 -1.774,0.002 -3.516,-0.465 -5.052,-1.353 -1.484,-0.861 -2.724,-2.086 -3.603,-3.559 l -0.046,-0.076 0.901,-3.043 0.207,0.595 c 1.112,3.173 4.109,5.296 7.471,5.294 1.967,0.002 3.864,-0.729 5.321,-2.051 1.854,-1.675 2.799,-4.133 2.546,-6.619 C 32.609,7.808 31.702,6.013 30.258,4.709 28.802,3.386 26.905,2.655 24.938,2.657 23.172,2.65 21.455,3.239 20.066,4.33 L 19.567,4.719 20.489,1.606 20.568,1.567 C 21.962,0.87 23.5,0.51 25.058,0.515 c 5.545,0 10.057,4.495 10.057,10.021 z"/>
          </Canvas>
        </Viewbox>
      </Button>
      <StackPanel x:Name="tandemControls" Orientation="Horizontal" Visibility="Collapsed">
        <Button x:Name="bRec" ToolTip="Opnemen / pauze" Padding="8,5" MinWidth="36"><TextBlock x:Name="recText" FontFamily="Segoe UI Symbol" Text="&#x25CF;" FontSize="14" TextAlignment="Center" VerticalAlignment="Center"/></Button>
        <Button x:Name="bSum" ToolTip="Samenvatten" Padding="8,5" MinWidth="36"><TextBlock x:Name="sumText" FontFamily="Segoe UI Symbol" Text="&#x2630;" FontSize="14" TextAlignment="Center" VerticalAlignment="Center"/></Button>
        <Button x:Name="bOver" ToolTip="Overnemen in dossier" Padding="8,5" MinWidth="36"><TextBlock FontFamily="Segoe MDL2 Assets" Text="&#xE896;" FontSize="14" TextAlignment="Center" VerticalAlignment="Center"/></Button>
      </StackPanel>
      <!-- Uitloop (wachtkamer): klokje toont de stand; klik klapt de keuzes uit -->
      <Border Width="1" Background="#2E4A6B" Margin="8,2,4,2"/>
      <Button x:Name="bUitloop" ToolTip="Uitloop melden" Padding="8,5">
        <TextBlock x:Name="uitKlok" FontFamily="Segoe UI Symbol" Text="&#x23F1;" FontSize="15" VerticalAlignment="Center"/>
      </Button>
      <StackPanel x:Name="uitloopControls" Orientation="Horizontal" Visibility="Collapsed">
        <Button x:Name="bWie" ToolTip="Wie ben ik? (klik om te wisselen)" Content="&#x2026;" FontWeight="Bold"/>
        <Button x:Name="bU0" Content="op tijd"/>
        <Button x:Name="bU1" Content="10-20"/>
        <Button x:Name="bU2" Content="20-30"/>
        <Button x:Name="bU3" Content="30+"/>
      </StackPanel>
      <!-- Bijwerken: alleen zichtbaar als er een nieuwere versie op GitHub staat -->
      <Button x:Name="bUpdate" ToolTip="Nieuwe versie beschikbaar - klik om bij te werken" Background="#2E7D32" Margin="8,0,0,0" Padding="8,5" Visibility="Collapsed">
        <StackPanel Orientation="Horizontal">
          <TextBlock FontFamily="Segoe MDL2 Assets" Text="&#xE896;" FontSize="13" Margin="0,0,5,0" VerticalAlignment="Center"/>
          <TextBlock x:Name="updText" Text="Bijwerken" VerticalAlignment="Center"/>
        </StackPanel>
      </Button>
      <Button x:Name="bSettings" ToolTip="Instellingen" Visibility="Collapsed" Margin="8,0,0,0" Padding="8,5"><TextBlock FontFamily="Segoe MDL2 Assets" Text="&#xE713;" FontSize="14" VerticalAlignment="Center"/></Button>
      <Button x:Name="bClose"   Content="X" Background="#7A2E3A" Margin="3,0,0,0" Padding="8,5"/>
    </StackPanel>
  </Border>
</Window>
'@

$reader = New-Object System.Xml.XmlNodeReader $xaml
$win = [System.Windows.Markup.XamlReader]::Load($reader)

# niet-activerend + tool-window (steelt geen focus van CGM, uit alt-tab)
$win.Add_SourceInitialized({
  try {
    $h = (New-Object System.Windows.Interop.WindowInteropHelper($win)).Handle
    $GWL_EXSTYLE = -20; $WS_EX_NOACTIVATE = 0x08000000; $WS_EX_TOOLWINDOW = 0x00000080
    $ex = [Native]::GetWindowLong($h, $GWL_EXSTYLE)
    [void][Native]::SetWindowLong($h, $GWL_EXSTYLE, ($ex -bor $WS_EX_NOACTIVATE -bor $WS_EX_TOOLWINDOW))
  } catch {}
})

$win.FindName('drag').Add_MouseLeftButtonDown({ try { $win.DragMove(); Save-Pos } catch {} })
$win.FindName('bClose').Add_Click({ $win.Close() })
$win.FindName('bPostvak').Add_Click({ Navigate 'postvak' })
$win.FindName('bPatient').Add_Click({ Navigate 'patient' })
$win.FindName('bFiat').Add_Click({    Navigate 'fiat' })
$win.FindName('bRecept').Add_Click({  Navigate 'recept' })
$win.FindName('bAgenda').Add_Click({  Navigate 'agenda' })

# ---------- Tandem-knoppen ----------
$script:tOpen = $false; $script:tRecording = $false; $script:tTick = 0; $script:tDossier = $null; $script:updTick = 0; $script:tSplit = $false; $script:tHasSoep = $false
# Directe feedback: welk commando je zojuist indrukte (record/pause/summarize) + wanneer. Zo
# kan de knop meteen 'Verstuurd' tonen (amber) en pas 'Bezig' zodra Tandem echt reageert.
$script:pendCmd = ''; $script:pendAt = [DateTime]::UtcNow
$script:brRec  = New-Object System.Windows.Media.SolidColorBrush ([System.Windows.Media.ColorConverter]::ConvertFromString('#7A2E3A'))
$script:brNorm = New-Object System.Windows.Media.SolidColorBrush ([System.Windows.Media.ColorConverter]::ConvertFromString('#1C5285'))
$script:brGreen = New-Object System.Windows.Media.SolidColorBrush ([System.Windows.Media.ColorConverter]::ConvertFromString('#2E7D32'))
# ---------- laad-spinner op de samenvat-knop (tijdens 'bezig met samenvatten') ----------
$script:ffSym  = New-Object System.Windows.Media.FontFamily('Segoe UI Symbol')
$script:ffMdl  = New-Object System.Windows.Media.FontFamily('Segoe MDL2 Assets')
$script:brBusy = New-Object System.Windows.Media.SolidColorBrush ([System.Windows.Media.ColorConverter]::ConvertFromString('#2E4A6B'))
# 'Verstuurd'-kleur (amber): de balk heeft je klik gehoord en stuurt het door naar Tandem.
$script:brSent = New-Object System.Windows.Media.SolidColorBrush ([System.Windows.Media.ColorConverter]::ConvertFromString('#B5651D'))
$script:spinRot = New-Object System.Windows.Media.RotateTransform
$script:spinAnim = New-Object System.Windows.Media.Animation.DoubleAnimation
$script:spinAnim.From = 0.0; $script:spinAnim.To = 360.0
$script:spinAnim.Duration = New-Object System.Windows.Duration ([TimeSpan]::FromMilliseconds(900))
$script:spinAnim.RepeatBehavior = [System.Windows.Media.Animation.RepeatBehavior]::Forever
$script:spinOn = $false
$__sumEl = $win.FindName('sumText')
if ($__sumEl) { $__sumEl.RenderTransformOrigin = New-Object System.Windows.Point(0.5, 0.5); $__sumEl.RenderTransform = $script:spinRot }
function Start-Spin { if (-not $script:spinOn) { $script:spinOn = $true; try { $script:spinRot.BeginAnimation([System.Windows.Media.RotateTransform]::AngleProperty, $script:spinAnim) } catch {} } }
function Stop-Spin  { if ($script:spinOn) { $script:spinOn = $false; try { $script:spinRot.BeginAnimation([System.Windows.Media.RotateTransform]::AngleProperty, $null); $script:spinRot.Angle = 0 } catch {} } }
# Teken de samenvat-knop in één van vier standen; zowel meteen in de klik als elke status-tick,
# zodat instant-feedback en echte status altijd dezelfde weergave gebruiken.
#   split  = rood '?' (Tandem wil opsplitsen)   busy = spinner (Tandem vat NU samen)
#   sent   = amber zandloper (zojuist verstuurd) normal = het gewone samenvat-icoon
function Render-Sum($mode) {
  $stx = $win.FindName('sumText'); $bsm = $win.FindName('bSum'); if (-not ($stx -and $bsm)) { return }
  if ($mode -eq 'split') { Stop-Spin; $stx.FontFamily = $script:ffSym; $stx.Text = '?'; $stx.FontWeight = 'Bold'; $bsm.Background = $script:brRec; $bsm.IsEnabled = $true; $bsm.ToolTip = 'Tandem vraagt op te splitsen - klik om te kiezen' }
  elseif ($mode -eq 'busy') { $stx.FontFamily = $script:ffMdl; $stx.Text = ([string][char]0xE117); $stx.FontWeight = 'Normal'; $bsm.Background = $script:brBusy; $bsm.IsEnabled = $false; $bsm.ToolTip = 'Bezig met samenvatten...'; Start-Spin }
  elseif ($mode -eq 'sent') { Stop-Spin; $stx.FontFamily = $script:ffSym; $stx.Text = ([string][char]0x231B); $stx.FontWeight = 'Normal'; $bsm.Background = $script:brSent; $bsm.IsEnabled = $true; $bsm.ToolTip = 'Verstuurd - Tandem wordt gewekt...' }
  else { Stop-Spin; $stx.FontFamily = $script:ffSym; $stx.Text = ([string][char]0x2630); $stx.FontWeight = 'Normal'; $bsm.Background = $script:brNorm; $bsm.IsEnabled = $true; $bsm.ToolTip = 'Samenvatten' }
}
# Teken de opnemen/pauze-knop: echte stand uit Tandem, met korte amber 'Verstuurd'-tint zolang
# de echte stand nog niet is bijgetrokken na je klik (max 8 s).
function Render-Rec {
  $rt = $win.FindName('recText'); $rb = $win.FindName('bRec'); if (-not ($rt -and $rb)) { return }
  $rec = $script:tRecording; $recWant = $rec; $recPend = $false
  $age = ([DateTime]::UtcNow - $script:pendAt).TotalMilliseconds
  if ($script:pendCmd -eq 'record' -and $age -lt 8000) { if (-not $rec) { $recWant = $true; $recPend = $true } else { $script:pendCmd = '' } }
  elseif ($script:pendCmd -eq 'pause' -and $age -lt 8000) { if ($rec) { $recWant = $false; $recPend = $true } else { $script:pendCmd = '' } }
  if ($recWant) { $rt.Text = ([char]0x275A + [string][char]0x275A); $rb.Background = $(if ($recPend) { $script:brSent } else { $script:brRec }) }
  else { $rt.Text = ([string][char]0x25CF); $rb.Background = $(if ($recPend) { $script:brSent } else { $script:brNorm }) }
}
$win.FindName('bTandem').Add_Click({ if ($script:tOpen) { Bridge-PostCmd 'focus' } else { try { Start-Process 'https://app.tandemhealth.ai' } catch { Log ("tandem openen fout: " + $_.Exception.Message) } } })
$win.FindName('bRec').Add_Click({
  $cmd = if ($script:tRecording) { 'pause' } else { 'record' }
  $script:pendCmd = $cmd; $script:pendAt = [DateTime]::UtcNow
  Render-Rec                 # directe feedback (amber tint) nog voor de round-trip
  Bridge-PostCmd $cmd
})
$win.FindName('bSum').Add_Click({
  if ($script:tSplit) { Tandem-Split; return }
  $script:pendCmd = 'summarize'; $script:pendAt = [DateTime]::UtcNow
  Render-Sum 'sent'          # meteen 'Verstuurd', nog voor Tandem reageert
  Bridge-PostCmd 'summarize'
})
$win.FindName('bOver').Add_Click({ Tandem-Overnemen })

# Rechtsklik-menu op de balk: debug-logging aan/uit + logbestand opslaan (voor probleemopsporing).
$script:miDbg = New-Object System.Windows.Controls.MenuItem
$script:miDbg.Header = 'Debug-logging (voor probleemopsporing)'
$script:miDbg.IsCheckable = $true
$script:miDbg.Add_Click({
  $on = [bool]$script:miDbg.IsChecked
  Bridge-PostDebug $on
  Log ("debug-logging " + $(if ($on) { 'aan' } else { 'uit' }))
})
$script:miSave = New-Object System.Windows.Controls.MenuItem
$script:miSave.Header = 'Logbestand opslaan op bureaublad...'
$script:miSave.Add_Click({ Save-DebugLog })
$script:barMenu = New-Object System.Windows.Controls.ContextMenu
[void]$script:barMenu.Items.Add($script:miDbg)
[void]$script:barMenu.Items.Add($script:miSave)
$win.ContextMenu = $script:barMenu

# ---------- Uitloop-knoppen (niet-blokkerend) ----------
Load-UitPersoon
# Zet de juiste persoon + ververs de stand; roept zichzelf aan zodra de namenlijst er is.
$script:UitKiesEnVervers = {
  if ($script:UitMensen -and $script:UitMensen.Count -gt 0) {
    $m = $script:UitMensen | Where-Object { $_.id -eq $script:UitPersoon } | Select-Object -First 1
    if (-not $m) { $m = $script:UitMensen[0]; $script:UitPersoon = $m.id }
    $script:UitPersoonLabel = $m.label
  }
  Update-WieLabel
  RefreshUitAsync
}
# Namenlijst alvast laden + naar de brug pushen, zodat het instellingenpaneel 'wie ben ik' kan tonen.
Load-UitMensenAsync { & $script:UitKiesEnVervers; Push-Wie }
$win.FindName('bUitloop').Add_Click({
  $p = $win.FindName('uitloopControls')
  if ($p.Visibility -eq [System.Windows.Visibility]::Visible) { $p.Visibility = [System.Windows.Visibility]::Collapsed; return }
  $p.Visibility = [System.Windows.Visibility]::Visible    # meteen open, niets blokkeert
  if ($script:UitMensen) { & $script:UitKiesEnVervers } else { Load-UitMensenAsync $script:UitKiesEnVervers }
})
$win.FindName('bWie').Add_Click({
  if (-not $script:UitMensen -or $script:UitMensen.Count -eq 0) { return }
  $idx = 0; for ($i = 0; $i -lt $script:UitMensen.Count; $i++) { if ($script:UitMensen[$i].id -eq $script:UitPersoon) { $idx = $i; break } }
  $m = $script:UitMensen[(($idx + 1) % $script:UitMensen.Count)]
  $script:UitPersoon = $m.id; $script:UitPersoonLabel = $m.label
  Save-UitPersoon; Update-WieLabel; RefreshUitAsync; Push-Wie
})
# Zetten: meteen visueel bevestigen (optimistisch), dan asynchroon POST'en; faalt het, dan loggen.
$win.FindName('bU0').Add_Click({ Set-UitActive 0; Wk-PostAsync '/api/uitloop' ('{"id":"' + $script:UitPersoon + '","waarde":0}') { param($r) if (-not $r -or $r -like 'ERR:*') { Log ("uitloop niet gezet (" + $r + ") - praktijk-IP/proxy?") } } })
$win.FindName('bU1').Add_Click({ Set-UitActive 1; Wk-PostAsync '/api/uitloop' ('{"id":"' + $script:UitPersoon + '","waarde":1}') { param($r) if (-not $r -or $r -like 'ERR:*') { Log ("uitloop niet gezet (" + $r + ") - praktijk-IP/proxy?") } } })
$win.FindName('bU2').Add_Click({ Set-UitActive 2; Wk-PostAsync '/api/uitloop' ('{"id":"' + $script:UitPersoon + '","waarde":2}') { param($r) if (-not $r -or $r -like 'ERR:*') { Log ("uitloop niet gezet (" + $r + ") - praktijk-IP/proxy?") } } })
$win.FindName('bU3').Add_Click({ Set-UitActive 3; Wk-PostAsync '/api/uitloop' ('{"id":"' + $script:UitPersoon + '","waarde":3}') { param($r) if (-not $r -or $r -like 'ERR:*') { Log ("uitloop niet gezet (" + $r + ") - praktijk-IP/proxy?") } } })
$win.FindName('bSettings').Add_Click({ Open-SettingsInDossier })
# Bijwerken: start de updater (vraagt zelf om bevestiging en meldt het resultaat).
$win.FindName('bUpdate').Add_Click({
  try {
    if (Test-Path $script:UpdScript) {
      Start-Process powershell.exe -WindowStyle Hidden -ArgumentList @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', ('"' + $script:UpdScript + '"'))
      Log 'updater gestart'
    } else { Log ('updater niet gevonden: ' + $script:UpdScript) }
  } catch { Log ('update starten fout: ' + $_.Exception.Message) }
})

# actieve-CGM blijven volgen
$timer = New-Object System.Windows.Threading.DispatcherTimer
$timer.Interval = [TimeSpan]::FromMilliseconds(400)
$timer.Add_Tick({
  try {
    # updatecontrole: ~5 s na start en daarna elke ~4 uur (los van of CGM op de voorgrond staat)
    $script:updTick++
    if ($script:updTick -eq 12 -or ($script:updTick % 36000 -eq 0)) { try { Check-UpdateAsync } catch {} }
    # bepaal of CGM op de voorgrond staat; zo niet, verberg de balk (valt anders over Edge/tabbladen)
    $h = [Native]::GetForegroundWindow()
    $isCgm = $false; $fgName = '(geen)'
    if ($h -ne [IntPtr]::Zero) {
      $fp = 0; [void][Native]::GetWindowThreadProcessId($h, [ref]$fp)
      $pr = Get-Process -Id $fp -ErrorAction SilentlyContinue
      if ($pr) { $fgName = $pr.ProcessName }
      if ($pr -and $pr.ProcessName -eq $cgmName) { $script:LastCgmPid = $fp; $isCgm = $true }
    }
    $vis = if ($isCgm) { [System.Windows.Visibility]::Visible } else { [System.Windows.Visibility]::Hidden }
    if ($win.Visibility -ne $vis) {
      $win.Visibility = $vis
      Log ("voorgrond=$fgName -> " + $(if ($isCgm) { 'zichtbaar' } else { 'verborgen' }))
    }
    # Tandem-status + dossier-view pollen (alleen als de balk zichtbaar is), ~elke 1,6 s
    $script:tTick++
    if ($isCgm -and ($script:tTick % 4 -eq 0)) {
      $open = $false; $rec = $false; $hasSoep = $false; $split = $false; $summ = $false
      $js = Bridge-Get '/status'
      if ($js) { try { $s = $js | ConvertFrom-Json; $open = [bool]$s.tandemOpen; $rec = [bool]$s.recording; $hasSoep = [bool]$s.hasSoep; $split = [bool]$s.splitPending; $summ = [bool]$s.summarizing } catch {} }
      $script:tOpen = $open; $script:tRecording = $rec
      $ctrls = $win.FindName('tandemControls')
      $cv = if ($open) { [System.Windows.Visibility]::Visible } else { [System.Windows.Visibility]::Collapsed }
      if ($ctrls.Visibility -ne $cv) { $ctrls.Visibility = $cv; Log ("tandem controls -> " + $(if ($open) { 'zichtbaar' } else { 'verborgen' })) }
      Render-Rec
      # Overnemen-pijltje: VERDWIJNT zolang er geen verse samenvatting staat en verschijnt (groen)
      # pas als Tandem er klaar voor is. Zo kun je nooit per ongeluk het vorige consult overnemen.
      $script:tHasSoep = $hasSoep
      $ov = $win.FindName('bOver')
      if ($ov) {
        $ov.Visibility = $(if ($hasSoep) { [System.Windows.Visibility]::Visible } else { [System.Windows.Visibility]::Collapsed })
        if ($hasSoep) { $ov.Background = $script:brGreen }
      }
      # Samenvat-knop: twee-traps feedback. '?' = opsplits-vraag; 'busy' (spinner) = Tandem vat NU
      # samen; 'sent' (amber) = zojuist verstuurd en nog aan het wekken; anders normaal.
      $script:tSplit = $split
      $sumAge = ([DateTime]::UtcNow - $script:pendAt).TotalMilliseconds
      if ($split) { $script:pendCmd = ''; Render-Sum 'split' }
      elseif ($summ) { $script:pendCmd = ''; Render-Sum 'busy' }
      elseif ($script:pendCmd -eq 'summarize' -and $sumAge -lt 35000 -and -not $hasSoep) { Render-Sum 'sent' }
      else { if ($script:pendCmd -eq 'summarize') { $script:pendCmd = '' }; Render-Sum 'normal' }

      # Staat het dossier-web open? Dan doen de CGM-navigatieknoppen toch niets -> verbergen.
      $dossier = Test-DossierOpen
      if ($dossier -ne $script:tDossier) {
        $script:tDossier = $dossier
        $navVis = if ($dossier) { [System.Windows.Visibility]::Collapsed } else { [System.Windows.Visibility]::Visible }
        foreach ($n in 'bAgenda','bPostvak','bFiat','bRecept','bPatient') {
          $el = $win.FindName($n); if ($el) { $el.Visibility = $navVis }
        }
        $sb = $win.FindName('bSettings'); if ($sb) { $sb.Visibility = $(if ($dossier) { [System.Windows.Visibility]::Visible } else { [System.Windows.Visibility]::Collapsed }) }   # instellingen-knop alleen tonen bij open dossier (werkt anders toch niet)
        Log ("dossier-web " + $(if ($dossier) { 'open -> navigatieknoppen verborgen' } else { 'dicht -> navigatieknoppen zichtbaar' }))
      }
      # Instellingenpaneel (dossier): nieuwe 'wie ben ik'-keuze of gevraagde update-controle.
      $wset = Bridge-Get '/wie-set'
      if ($wset -and $wset.Trim() -ne 'null' -and $wset.Trim() -ne '') { try { $wo = $wset | ConvertFrom-Json; if ($wo -and $wo.id) { Apply-WiePersoon ([string]$wo.id) } } catch {} }
      $uc = Bridge-Get '/checkupdate'
      if ($uc) { try { if (($uc | ConvertFrom-Json).check) { Log 'update-controle via instellingen'; Check-UpdateAsync } } catch {} }
    }
  } catch { Log ("tick-fout: " + $_.Exception.Message) }
})
$timer.Start()

$win.WindowStartupLocation = 'Manual'
Load-Pos
$win.Add_Closing({ Save-Pos })
$win.Add_Closed({ try { $win.Dispatcher.InvokeShutdown() } catch {} })
Log ("=== snelbalk gestart (positie {0},{1}) ===" -f [int]$win.Left, [int]$win.Top)
# Show() (niet-modaal) i.p.v. ShowDialog, zodat verbergen/tonen veilig is; eigen dispatcher-lus houdt het script levend.
$win.Show()
[System.Windows.Threading.Dispatcher]::Run()
Log "=== snelbalk gesloten ==="
