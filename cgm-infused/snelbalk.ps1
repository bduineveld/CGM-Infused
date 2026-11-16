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
      <Button x:Name="bClose"   Content="X" Background="#7A2E3A" Margin="8,0,0,0" Padding="8,5"/>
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

# actieve-CGM blijven volgen
$timer = New-Object System.Windows.Threading.DispatcherTimer
$timer.Interval = [TimeSpan]::FromMilliseconds(400)
$timer.Add_Tick({
  try {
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
