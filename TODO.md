# Mira infused

Opdracht voor Claude Code: CGM/Mira Infused (installer + snelbalk + dossier-injector voor CGM Mira).

## Stand van zaken (16-11-2026)

Werkend gemaakt op de praktijk-pc. In deze map staan de bijgewerkte `install.ps1` en `mira-infused-injector.ps1`. Twee problemen zijn opgelost:

1. **De debug-poort ging niet open.** Mira is een ClickOnce-app en wordt gestart door `dfsvc.exe`. Een dfsvc die al draaide kende de env-var `CGM__Mira__WebView2PageViewer__AdditionalBrowserArguments` niet. De installer stopt nu `dfsvc`.
2. **De injector bleef stil hangen.** `Invoke-RestMethod` naar `localhost` liep via de systeemproxy en kreeg een timeout. De injector gebruikt nu `127.0.0.1` met `WebClient` en zonder proxy.

De injector logt nu naar `%LOCALAPPDATA%\CGMInfused\injector.log`: statuswijzigingen, injecties en JavaScript-fouten met regelnummer.

## To-do's

### Installatie / opstarten
- [ ] De cmd-schermen moeten dicht kunnen of op de achtergrond draaien. Er blijven er nu 2 open staan.

### Snelbalk
- [ ] Als er een dossier open is, heeft de balk geen nut. Pas hem aan aan de Juvoly/Tandem-controls.
- [ ] Verberg de balk als een ander programma (bijv. Edge) op de voorgrond staat. Hij hoort alleen in het dossier zichtbaar te zijn, anders valt hij over de tabbladen heen.
- [ ] Juvoly-integratie in de balk, waarschijnlijk in combinatie met een browserplugin en injectie in het dossier.
- [ ] "Recepten fiatteren": een Rx-icoon in plaats van een vinkje.
- [ ] "Bekijken uitslagen": het icoon is te priegelig. Maak er één reageerbuisje van.
- [ ] Hernoem "Bekijken uitslagen" → **"Lab + meetwaarden"**.
- [ ] Hernoem "Berichten" → **"Brieven + uitslagen"**.
- [ ] Hernoem "NAW etiket eenvoudig" → **"Adresetiket"**, met tooltip: alleen naam en adres.
- [ ] Hernoem "NAW etiket uitgebreid" → **"Patiëntetiket"**, met tooltip: naam, adres, BSN, geboortedatum, verzekering.

### Tandem (overnemen)
- [ ] **Episode-kiezer bij 'overnemen'.** Nu neemt de overnemen-knop alleen de EERSTE episode over; bij meerdere episodes (opgesplitst consult) moet de rest nog handmatig. Wens: bij het overnemen een uitklapmenuutje/keuzelijst tonen waarin je aanvinkt welke episode(s) je overneemt. Vergt: (a) in tandem-read.js de meerdere SOEP-blokken per episode los uitlezen (nu pakt readSoep() alleen het eerste blok per S/O/E/P); (b) een kleine kiezer in de injector (zoals de opsplits-modal) die de gekozen episode(s) teruggeeft; (c) overnemenMet per gekozen episode. Eerst de meer-episodes-DOM live in Tandem bekijken (TandemInfused.debug + de notities-structuur) voordat we bouwen.

### Dossier (injectie)
- [ ] ICPC-codes: ook de .00-codes moeten in de lijst staan en kiesbaar zijn.
- [ ] Voeg links een snelkoppeling **"Brieven + gescand"** toe die F6 Documenten nabootst, zowel bij Favorieten als onder het tabblad "Dossier".
