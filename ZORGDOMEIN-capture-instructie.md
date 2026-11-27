# ZorgDomein-launch vastleggen — capture-instructie

**Doel:** achterhalen hóe Mira nu ZorgDomein opent, zodat we een directe "ZorgDomein"-knop
in het dossier-linkermenu kunnen bouwen. We hoeven (nog) niets te wijzigen — alleen meekijken
welke request afgaat als jij ZorgDomein start.

**Uitkomst beslist het ontwerp:**
- **Geparametriseerde deeplink** (vaste URL met patiënt-parameters) → directe knop is triviaal.
- **Kortlevend SSO-token** (eenmalige, verlopende link) → geen statische link mogelijk; onze knop
  moet Mira's eigen launch-flow aanroepen.

---

## ⚠️ Vooraf — altijd met de TESTPATIËNT

Doe dit **met de testpatiënt**, nooit met een echte patiënt. Een ZorgDomein-launch draagt
patiëntcontext mee (BSN, naam). Met de testpatiënt zit daar geen echte PHI in, en dan mag je
de capture gewoon in de chat plakken zodat ik 'm kan ontleden.

- Navigeren/klikken = onschuldig. We bevragen de server niet met echte patiëntdata.
- Plak **nooit** een launch-URL of body van een echte patiënt.

---

## Stap 0 — waar zit ZorgDomein nu?

Open de testpatiënt en zoek de bestaande ZorgDomein-ingang (meestal onder Verwijzen /
Correspondentie, of een ZorgDomein-knop/menu-item). **Noteer waar je 'm vindt** en of het:
- **binnen het dossier** zit (het Angular-scherm dat wij ook met iconen aanpassen), of
- in het **bovenmenu / een native venster** (de WPF-balk bovenin).

Dat bepaalt welke captureroute werkt (zie A vs. C).

---

## Route A — ZorgDomein start BINNEN het dossier (WebView2) — voorkeur

1. Klik met de **rechtermuisknop** ergens in het dossier → **Inspecteren**.
   - Werkt dit niet? Dan staan de DevTools uit → ga naar **Route C** (of zie "DevTools aanzetten" onderaan).
2. Ga naar tabblad **Network** (Netwerk).
3. Zet bovenin **"Preserve log"** (Logboek behouden) aan en filter op **Fetch/XHR**.
4. Klik het **🚫 wis-icoon** om de lijst leeg te maken.
5. Start nu de ZorgDomein-launch (zoals je 'm normaal doet, testpatiënt).
6. Kijk welke requests verschijnen. De interessante is er één naar een endpoint met `zorgdomein`,
   `zd`, `referral`, `verwijs`, `sso` of iets dat een URL/token teruggeeft.
7. Per relevante request, **rechtsklik → Copy**:
   - **Copy as cURL** (bevat URL + method + headers + body), en
   - **Copy response** (de teruggegeven inhoud — hier zit vaak de ZorgDomein-URL of het token in).

> Plak die twee in de chat. (Testpatiënt-waarden mogen blijven staan.)

---

## Route B — ZorgDomein opent in een los browservenster

Soms opent Mira ZorgDomein gewoon in Chrome/Edge met een lange URL.

- Opent er een browservenster naar `zorgdomein.nl` (of `*.zorgdomein.nl`) met een lange URL?
  **Kopieer de volledige URL uit de adresbalk** en plak die in de chat.
- Die URL is vaak dé launch-link. Als er een `token=`, `saml`, `sso` of lange hash in zit → SSO-token.
  Zit de patiëntcontext er als leesbare parameters in → waarschijnlijk een deeplink.

---

## Route C — ZorgDomein zit in het NATIVE menu (geen Inspecteren)

Als de launch niet in de WebView2 gebeurt, zien de DevTools er niets van. Dan is een
onderschepproxy de enige manier om mee te lezen:

- **Fiddler Classic** (makkelijkst op Windows) of **mitmproxy**/**Burp** als systeemproxy.
- Dit is de enige plek waar een proxy écht nodig is — en alleen om te **lezen**, niets te wijzigen.
- Weer: **testpatiënt**, dan geen echte PHI in de vastgelegde requests.
- Filter op host `zorgdomein` en kopieer de launch-request (URL + method + body) + response.

> Laat het me weten als het hierop neerkomt; dan schrijf ik een korte Fiddler-opzet uit
> (HTTPS-decrypt aanzetten, filteren op zorgdomein, en achteraf de capture wissen i.v.m. PHI).

---

## Wat ik uit de capture nodig heb (plak in de chat)

1. **Waar** de ZorgDomein-knop in Mira zit (dossier of native menu).
2. De **launch-request**: volledige URL + method (`GET`/`POST`) + body (testpatiënt-waarden mogen).
3. De **response** / de uiteindelijke **ZorgDomein-URL** die opent.
4. Of het **binnen het dossier (WebView2)** of **native** gebeurt.

Met die vier weet ik meteen of een directe knop een simpele deeplink-wrapper is, of dat we
Mira's eigen launch-flow moeten aanroepen — en dan bouwen we de knop in het linkermenu.

---

## Bijlage — DevTools aanzetten (als "Inspecteren" niets doet)

Op de praktijk-pc staat de remote-debug-poort 9222 al open (voor de CGM Infused-injector), maar
rechtsklik→Inspecteren vereist een aparte instelling. Zet als User-omgevingsvariabele:

```
Webview2__Environment__Options__AreDevToolsEnabled = true
```

en **herstart Mira volledig** (ClickOnce; eventueel uit/inloggen zodat de nieuwe omgeving geldt).
Daarna werkt rechtermuisknop → Inspecteren in het dossier.

> Alternatief zonder DevTools-UI: omdat poort 9222 al luistert, kan ik de launch-request ook via
> CDP meelezen terwijl jíj klikt. Zeg het als Inspecteren geblokkeerd blijft, dan regelen we dat.
