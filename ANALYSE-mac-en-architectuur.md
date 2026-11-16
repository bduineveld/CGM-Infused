# CGM Mira — architectuur & Mac-haalbaarheid

Onderzoek 2026-11-13. Alles op basis van decompilatie (ILSpy) van de ClickOnce-client
v2026.8.41779.0; niets gebouwd, niets op de server aangeroepen. Client is **niet geobfusceerd**.

## Wat de starter doet
`CGM Mira06.exe` (94 KB, PS2EXE) start alleen een ClickOnce-app:
```
rundll32 dfshim.dll,ShOpenVerbApplication http://mira06.ezorg.nl/Framework.UI/CGM.Mira.Framework.UI.application
```
Werkt alleen met de **Ivanti Secure Access VPN** verbonden (`mira06.ezorg.nl` → intern 10.255.7.173/174).

## Download-/cachelocatie (in de VM)
- Tijdens download: `%LOCALAPPDATA%\Temp\Deployment\...`
- Draaimap: `%LOCALAPPDATA%\Apps\2.0\<rnd>\<rnd>\cgm...tion_af8a2d3eecca655d_...`
- ±222 MB, 975 bestanden. .NET Framework 4.7.2, x86, WPF + DevExpress 23.2, embedded
  Chromium (CefSharp + WebView2), SQL-client, kaartlezer-middleware (`aetpkss1.dll`).

## Serverprotocollen (beide plat HTTP; beveiliging komt van de VPN)
### 1. Legacy "Terranova" — hier loopt de login
HTTP-POST van een XML-"RecordSet" (`WebClient.UploadString`) naar `baseUrl + <naam>.tn`.
Login = POST naar `.../TNAuthentication.tn`:
```
mode=logon  username=<...>  password=<...>  computername  ipaddress
logInWithZorgId=False  clientname  tnsid(leeg)
```
Antwoord XML: `resulttype=ok`, `tnsid` (sessie-id), `mustchangepassword`.
→ **Gebruikersnaam + wachtwoord is voldoende**; ZorgID/UZI is optioneel.
RecordSet-XML: documentelement `<data>`, records `<r>`. Veel van de klinische kern
(EPD, receptuur, tabellen) loopt via ditzelfde `.tn`-mechanisme.
Code: `CGM.Terranova.Client.TNAuthenticationClient` / `TNWebServiceClient`.

### 2. Moderne WCF/SOAP
`…/Services/<module>/<naam>.svc`, `BasicHttpBinding`, `TransferMode=Streamed`,
security `None` bij http (Transport bij https). Endpoint = `ActiveServerUri` + relatief pad.
Modules: Scheduling, Finance, OpenIdConnect, ICPC, ZorgId, AccessLog, Reporting, …
Code: `CGM.Mira.Shared.Client.ServiceClientFactory` + `ClientBase<T>` per service.

## Versie-match + auto-update (beslissend voor Mac)
- `appsettings`: `ClientAndServerVersionsMustMatch = True`.
- Bij start: `MainWindow.VerifyServerApplicationVersion` → `UpdatePolicy.VerifyServerVersion`.
- Bij mismatch update ClickOnce de client en herstart via `dfshim`
  (`ClickOnceApplication.Start`).
→ Een **serverupdate dwingt een clientupdate af**.

## Oordeel Mac-versie
**A. Native Mac-client tegen de protocollen** — technisch bereikbaar en volledig
gedocumenteerd (login werkt gegarandeerd), maar:
- Enorme oppervlakte (tientallen services + hele EPD/receptuur/agenda-UI).
- Versie-match ⇒ breekt bij elke serverupdate tot je opnieuw decompileert/aanpast
  (permanente tredmolen; precies wat "pull de update en draai" NIET oplost, want wat je
  binnenhaalt zijn Windows-WPF-assemblies + native DLL's).
- Gecertificeerd medisch systeem op productie: eigen client = juridisch/risico geen product.

**B. Echte client op Mac draaien (realistisch)** — dan werkt de zelf-update gewoon:
- Windows-VM (UTM/Parallels/VMware Fusion) of RDP — werkt nu al, meest betrouwbaar.
- Wine/CrossOver — fragiel (WPF + WebView2/CefSharp + kaartlezer-middleware).

**C. Zelf-update-launcher** — ClickOnce-update = HTTP-GET's van ondertekende XML +
`.deploy`-bestanden (handmatig aangetoond). Cross-platform na te bouwen, maar wat het start
blijft Windows-code → nog steeds Windows/Wine eronder nodig. Alleen nuttig om B te stroomlijnen.

**Conclusie:** nagebouwde native Mac-CGM is geen houdbaar product; haalbare weg is de echte
client in een VM/compat-laag die zichzelf update.

## Tweede spoor: kleine aanpassingen ("Mira Infused")
De dossierpagina's renderen in een **ingebouwde browser** (`WebView2PageViewer` /
`ChromeBrowserUC` = CefSharp) → waarschijnlijk HTML, dus CSS/JS-injectie mogelijk
(bijv. medische iconen bij het dossiermenu). Wordt verder uitgezocht.
