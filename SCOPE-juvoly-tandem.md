# Scope — Juvoly/Tandem-integratie in CGM Infused

*Opgesteld 2026-11-16. Status: scope/voorstel, nog niet gebouwd.*

## 1. Wat is Juvoly/Tandem

**Juvoly = Tandem Health** (`app.tandemhealth.ai`): een AI-scribe die het consult
meeluistert en een **SOEP-verslag** genereert. Fasen (uit Bricks' `content_juvoly.js`):
login → *ready* ("Consult starten") → *recording* → *paused* → *notes* (SOEP S/O/E/P).

## 2. Hoe Bricks Infused het doet (referentie)

Bricks draait op **Bricks Huisarts** (`brickshuisarts.nl`), een web-SPA in een Chrome-tab.
Als Chrome-extensie heeft Bricks content-scripts op **twee** tabs:

- `content_juvoly.js` op **Tandem**: leest de fase, haalt de SOEP-blokken op
  (uit `<li>` met label + contenteditable), bedient de knoppen (Consult starten, opname-orb, pauze).
- `content_juvoly_bricks.js` op **de His**: toont een SOEP-toolbar
  `[Juvoly] [Opnemen|Pauze] [Samenvatten] [Overnemen]`. "Overnemen" toont een
  review-modal (per S/O/E/P aan/uit) en vult de SOEP-velden (`.intelli-editor[data-soep]`) + ICPC.

De twee tabs praten via `chrome.runtime.sendMessage` → `background.js` (service worker).
Beide zijn Chrome-tabs, dus dat werkt out-of-the-box.

## 3. Waarom CGM anders (en lastiger) is

CGM Mira draait in **WebView2**, niet in een Chrome-tab. Gevolg:

- Een Chrome-extensie kan **niet** in CGM injecteren. De "His-kant" (toolbar + Overnemen +
  SOEP invullen) moet dus via **onze bestaande CGM Infused-injector** (CDP in het dossier),
  niet via een extensie-content-script.
- Tandem draait **wel** in Chrome → daarvoor een **nieuwe, kleine Chrome-extensie**
  (equivalent van `content_juvoly.js`).
- Er is dus een **brug** nodig tussen de Chrome-extensie (Tandem) en de CGM Infused-injector (WebView2).

## 4. Voorgestelde architectuur

Drie componenten:

1. **Tandem Infused (Chrome-extensie, nieuw)** — content-script op `app.tandemhealth.ai`:
   - rapporteert status (fase, heeft-SOEP);
   - haalt het SOEP-verslag op;
   - bedient Tandem (opnemen/pauze/samenvatten);
   - praat met de lokale brug (stuurt status+verslag; haalt commando's op).

2. **Lokale brug** — een klein localhost-HTTP-eindpunt dat de toestand vasthoudt
   (laatste verslag + openstaande commando's). Kan in de **CGM Infused-injector** draaien
   (die draait al lokaal en praat al met CDP), of als los hulpprocesje.
   - CGM-kant → Tandem: snelbalk stuurt "opnemen/pauze/overnemen" → brug → extensie haalt op.
   - Tandem → CGM-kant: extensie POST't het SOEP-verslag → brug → injector.

3. **CGM Infused (WebView2-kant), uitbreiding van de injector/bundle**:
   - **Tandem-knoppen in de snelbalk**: `[Opnemen|Pauze] [Samenvatten] [Overnemen]`
     (verschijnen als een Tandem-tab actief is).
   - **Overnemen**: haalt het verslag van de brug, toont een review-modal in het dossier
     (per S/O/E/P aan/uit, net als Bricks), en vult de SOEP-velden van het **actieve** deelcontact.
   - **Patiënt-/contactcontext**: het verslag moet naar het dossier dat nú open staat
     (geen verkeerd deelcontact).

## 5. Flow (beoogd)

1. Arts opent Tandem in een Chrome-venster en start het consult (opname).
2. Tandem genereert het SOEP-verslag.
3. In CGM klikt de arts in de snelbalk op **Overnemen** → review-modal → SOEP + ICPC in het
   actieve deelcontact. Opnemen/pauze kan ook vanuit de snelbalk.

## 6. Open vragen / beslissingen

1. **Bevestig de flow**: Tandem in Chrome + bediening/overname vanaf de CGM-kant (snelbalk +
   review-modal in het dossier)? Of wil je de knoppen liever ín het dossier-SOEP-gebied i.p.v. de snelbalk?
2. **SOEP-velden in CGM**: heeft het CGM-deelcontact losse S/O/E/P-velden of één Evaluatie-veld?
   (We kennen alleen het Evaluatie-veld uit het ICPC-werk: `.eval-icpc-group .evaluatie textarea`.)
   → moet ik nog live uitzoeken; bepaalt hoe "Overnemen" de 4 blokken verdeelt.
3. **Brug**: is een lokaal HTTP-eindpunt (localhost) akkoord? (De injector draait toch al lokaal.)
4. **ICPC**: moet Tandem's voorgestelde ICPC automatisch mee (via onze bestaande ICPC-autofill)?
5. **Privacy**: het verslag (patiëntdata) gaat over localhost tussen Chrome en de injector —
   lokaal op de machine, verlaat de pc niet. Akkoord als principe?

## 7. Fasering + inschatting

Dit is een **groot, meerdelig** traject (nieuwe extensie + brug + WebView2-modal + snelbalk).
Voorstel in fasen, elk apart testbaar:

- **Fase 0 — spike**: Chrome-extensie leest de SOEP uit Tandem en logt 'm. (bewijst de Tandem-kant)
- **Fase 1 — brug**: localhost-brug; extensie POST't verslag; injector leest het.
- **Fase 2 — Overnemen**: review-modal + SOEP/ICPC invullen in het actieve CGM-deelcontact.
- **Fase 3 — bediening**: Tandem-knoppen in de snelbalk (opnemen/pauze/samenvatten).
- **Fase 4 — afronden**: statusindicatie, foutafhandeling, meerdere dossiers, edge cases.

## 8. Aanbeveling

Zelfstandig, gefaseerd oppakken (eigen sessie), te beginnen met Fase 0 (spike) om de
Tandem-kant te bewijzen voordat we de brug + WebView2-modal bouwen. Eerst de open vragen (§6)
beantwoorden, met name de flow (§6.1) en de CGM-SOEP-velden (§6.2).
