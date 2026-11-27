# CGM Infused installeren op de nieuwe werk-pc

Volledige stap-voor-stap. Geen adminrechten nodig; alles wordt **alleen voor jouw
gebruiker** geïnstalleerd (in `%LOCALAPPDATA%\CGMInfused` + drie inlog-taken).
Er worden **geen CGM-bestanden gewijzigd** en geen patiëntgegevens aangeraakt.

## Wat er geïnstalleerd wordt

- **Snelbalk** — zwevend balkje met snelkoppelingen (Agenda, Postverwerking, Recepten
  fiatteren/herhalen, Patiënt zoeken) + Tandem-knoppen + uitloop-knop. Bedient CGM's eigen menu.
- **Injector** — dossier-verbeteringen (allergie-iconen, reageerbuisje bij lab, ICPC-
  autoaanvulling, Woonverband). Werkt via CGM's WebView2 debug-poort (localhost 9222).
- **Tandem-brug** — localhost:8765, voor de Tandem Infused-browserextensie.
- **Debug-poort** — zet de User-omgevingsvariabele
  `CGM__Mira__WebView2PageViewer__AdditionalBrowserArguments=--remote-debugging-port=9222`.
  (Deze poort hebben we óók nodig voor het ZorgDomein-onderzoek, zie stap 6.)

---

## Stap 0 — zip naar de werk-pc

Zet **`CGM-Infused-installer.zip`** op de werk-pc (USB-stick, mail naar jezelf, of een
gedeelde map). Leg 'm bijvoorbeeld op het **Bureaublad**.

> ⚠️ **Versie-let-op:** de huidige zip is v1.4.2 (20 nov) en bevat de ICPC-data van toen,
> dus **zonder** de net toegevoegde synoniemen *testikel / cystitis / blwi*. Wil je die er
> wel in, zeg het even — dan ververs ik de zip (1 min) vóór je 'm overzet. Voor de rest
> (snelbalk, injector, debug-poort, ZorgDomein-onderzoek) maakt het niets uit.

## Stap 1 — uitpakken

Rechtsklik de zip → **Alles uitpakken** (of pak uit naar een mapje op het Bureaublad).
Je krijgt o.a. `Installeer CGM Infused.cmd`, `install.ps1` en de payload-bestanden.

## Stap 2 — installeren

Dubbelklik **`Installeer CGM Infused.cmd`**.
- Er verschijnt kort een venster; het script kopieert de bestanden, zet de debug-poort,
  registreert drie inlog-taken en start ze.
- De **snelbalk verschijnt meteen** bovenin.
- Sluit het venster met een toets als het "pause" toont.

## Stap 3 — Mira één keer volledig herstarten (belangrijk, eenmalig)

Sluit **Mira helemaal af** en start opnieuw (via de gewone snelkoppeling).
Pas na deze ene herstart leest Mira de debug-poort → **dan verschijnen de dossier-iconen**
en staat poort 9222 open. (Werkt het daarna nog niet: één keer uit- en weer inloggen.)

> Dit is eenmalig. Daarna werkt alles vanzelf, ook na CGM-updates.

## Stap 4 — controleren dat het draait

- **Snelbalk** zichtbaar bovenin? (Per ongeluk gesloten? Druk Windows-toets, typ
  **"CGM Infused balk"**, Enter — snelkoppeling in het Start-menu.)
- **Dossier-iconen**: open een (test)patiënt → iconen bij allergieën, reageerbuisje bij lab.
- **Logs** bij twijfel: `%LOCALAPPDATA%\CGMInfused\injector.log` en `...\snelbalk.log`.

---

## Stap 5 — (optioneel) Tandem

Als je Tandem gebruikt: installeer/activeer de **Tandem Infused-browserextensie** in
Edge/Chrome. De brug draait al; de Tandem-knoppen verschijnen in de snelbalk zodra Tandem
openstaat.

## Stap 6 — meteen nuttig: ZorgDomein-debug-check

Hiervoor hebben we de install eigenlijk nú al nodig. Zodra poort 9222 open is:

1. Open een **testpatiënt** en ga naar **Portalen → het Verwijsportalen-scherm**
   (waar "Open ZorgDomein" staat). Laat ook een gewoon **dossier** open staan.
2. Open een **Opdrachtprompt** (Windows-toets → `cmd` → Enter) en voer uit:
   ```
   curl.exe --noproxy "*" http://127.0.0.1:9222/json
   ```
3. **Plak de uitvoer hier in de chat.**

Wat ik eruit lees:
- Verschijnt er (naast het dossier-target `cgm.mira.web-app/…encounter`) **ook een target
  voor het Verwijsportalen/Portalen-scherm** → dan is dat scherm WebView2 en kan ik
  "Open ZorgDomein" **direct via JS/CDP** aanklikken (schoonste route voor je knop).
- Zie je **alleen** het dossier-target → dan is Verwijsportalen klassiek MSHTML en bouwen we
  de knop via de **UIA-route** (snelbalk-helper klikt de knop native).

Zo bepaalt deze ene check hoe we je "ZorgDomein"-knop in het dossier-linkermenu bouwen.

---

## Als het dubbelklikken niet mag (beleid/GPO op de werk-pc)

Sommige werkplekken blokkeren scripts of geplande taken. Merk je dat de install faalt
(foutmelding, niets verschijnt), laat het weten met de exacte melding — dan maak ik een
variant die binnen het beleid draait. Alleen de **debug-poort** kun je desnoods los zetten
(zonder de rest), dan kunnen we tenminste stap 6 doen:

1. Windows-toets → typ **"omgevingsvariabelen voor uw account bewerken"** → Enter.
2. Onder **Gebruikersvariabelen**: **Nieuw…**
   - Naam: `CGM__Mira__WebView2PageViewer__AdditionalBrowserArguments`
   - Waarde: `--remote-debugging-port=9222`
3. OK → **Mira volledig herstarten** (en zo nodig uit-/inloggen).

## Verwijderen

Dubbelklik **`Verwijder CGM Infused.cmd`**. Dit haalt de taken, de bestanden en de
debug-poort-instelling weg. Herstart Mira daarna om de poort echt uit te zetten.
CGM zelf blijft ongewijzigd.
