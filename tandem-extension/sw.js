/* Tandem Infused - service worker (achtergrond).
 * Lost het probleem op dat de content-script-timers worden "gethrottled" zodra het
 * Tandem-tabblad achter CGM zit: dan stopte de statusmelding en verdwenen de controls
 * in de snelbalk. Service-worker-timers worden NIET door tab-zichtbaarheid geremd.
 *
 * Taken:
 *  - houdt bij of er een Tandem-tabblad verbonden is (poort) => dat is "tandemOpen";
 *  - POST't elke seconde (en op een alarm van 30 s) de status naar de brug, zodat de
 *    snelbalk de controls toont;
 *  - haalt commando's op (GET /cmd) en stuurt ze over de poort naar het content-script;
 *  - POST't het SOEP-verslag door zodra het content-script een nieuwe versie meldt;
 *  - meldt direct tandemOpen:false als het tabblad sluit (poort valt weg).
 * Alle verkeer blijft op http://127.0.0.1:8765 (localhost). Geen patientdata verlaat de pc.
 */
const BRIDGE = "http://127.0.0.1:8765";

const ports = new Set();      // verbonden Tandem-content-scripts
let recording = false;
let phase = "login";
let hasSoep = false;
let splitPending = false;
let summarizing = false;
let lastSoepSig = "";
let splitModel = null;     // laatst gemelde opsplits-voorstel uit Tandem
let lastSplitSig = "";
let DEBUG = false;             // debug-logging naar de brug (aan/uit via de snelbalk)
const SW_BOOT = Date.now();    // start van DEZE service-worker-instantie (nieuwe regel = herstart = was in slaap)
let bootLogged = false;
let lastCsMsg = Date.now();    // laatste teken van leven van het content-script (ping/state/dbg); lang stil = tab bevroren/getthrottled

// Stuur een debug-regel naar de brug (alleen als debug aanstaat); die schrijft 'm met tijdstempel.
function dbg(src, msg) {
  if (!DEBUG) return;
  fetch(BRIDGE + "/dbg", { method: "POST", body: JSON.stringify({ src: src, msg: String(msg) }) }).catch(function () {});
}
function dbgBroadcast() {
  ports.forEach(function (p) { try { p.postMessage({ type: "dbg", on: DEBUG }); } catch (e) {} });
}
// Vlag wijzigen (uit de brug-respons); meld 'm ook aan de content-scripts zodat die meeschrijven.
function setDebug(on) {
  on = !!on;
  if (on === DEBUG) return;
  if (on) { DEBUG = true; dbg("sw", "debug-logging AAN"); } else { dbg("sw", "debug-logging UIT"); DEBUG = false; }
  dbgBroadcast();
}

function postJSON(path, body) {
  return fetch(BRIDGE + path, { method: "POST", body: JSON.stringify(body) }).catch(function () {});
}
function pushState() {
  const open = ports.size > 0;
  return postJSON("/state", { tandemOpen: open, recording: open && recording, phase: phase, hasSoep: open && hasSoep, splitPending: open && splitPending, summarizing: open && summarizing });
}
function forwardCmd(cmd) {
  ports.forEach(function (p) { try { p.postMessage({ type: "cmd", cmd: cmd }); } catch (e) {} });
}
// 'focus': breng het BESTAANDE Tandem-tabblad naar voren (i.p.v. een nieuw venster openen).
// We gebruiken de tab/venster-id van de verbonden poort (content-script = sender).
function focusTandem() {
  ports.forEach(function (p) {
    try {
      var t = p.sender && p.sender.tab;
      if (!t) return;
      if (t.windowId != null) chrome.windows.update(t.windowId, { focused: true }, function () { void chrome.runtime.lastError; });
      chrome.tabs.update(t.id, { active: true }, function () { void chrome.runtime.lastError; });
    } catch (e) {}
  });
}
// Poort-ONAFHANKELIJK het Tandem-tabblad naar voren halen (via tabs.query op de URL). Werkt ook
// als de service worker net is gewekt en nog geen poort heeft. Nodig als Tandem op de achtergrond
// door de browser is 'bevroren': naar voren halen ontdooit het tabblad, waarna het content-script
// zich meteen opnieuw verbindt en het wachtende commando alsnog wordt uitgevoerd.
function focusTandemTabs() {
  try {
    chrome.tabs.query({ url: "https://app.tandemhealth.ai/*" }, function (tabs) {
      if (chrome.runtime.lastError || !tabs) return;
      tabs.forEach(function (t) {
        if (t.windowId != null) chrome.windows.update(t.windowId, { focused: true }, function () { void chrome.runtime.lastError; });
        chrome.tabs.update(t.id, { active: true }, function () { void chrome.runtime.lastError; });
      });
    });
  } catch (e) {}
}

chrome.runtime.onConnect.addListener(function (port) {
  if (port.name !== "tandem") return;
  ports.add(port);
  pushState();
  dbg("sw", "tabblad verbonden (poorten=" + ports.size + ")");
  try { port.postMessage({ type: "dbg", on: DEBUG }); } catch (e) {}   // nieuw tabblad de huidige debug-stand geven
  port.onMessage.addListener(function (msg) {
    if (!msg) return;
    lastCsMsg = Date.now();   // elk bericht (ping/state/dbg) = tab leeft nog
    if (msg.type === "dbg") { dbg("cs", msg.line); return; }   // debug-regel uit het content-script doorgeven
    if (msg.type === "state") {
      if (typeof msg.recording === "boolean") recording = msg.recording;
      if (msg.phase) phase = msg.phase;
      if (typeof msg.hasSoep === "boolean") hasSoep = msg.hasSoep;
      if (typeof msg.splitPending === "boolean") splitPending = msg.splitPending;
      if (typeof msg.summarizing === "boolean") summarizing = msg.summarizing;
      // Opsplits-voorstel: alleen bij wijziging naar de brug (GET /split voedt het Mira-schermpje).
      if ("split" in msg) {
        splitModel = msg.split || null;
        const sig = JSON.stringify(splitModel);
        if (sig !== lastSplitSig) { lastSplitSig = sig; postJSON("/split", splitModel); }
      }
      if (msg.soep) {
        const s = msg.soep;
        const has = s.S || s.O || s.E || s.P;
        const sig = JSON.stringify(s);
        if (has && sig !== lastSoepSig) { lastSoepSig = sig; postJSON("/soep", s); }
      }
      pushState();
    }
    // type "ping": doet verder niets, houdt alleen de service worker wakker
  });
  port.onDisconnect.addListener(function () {
    ports.delete(port);
    dbg("sw", "tabblad weg (poorten=" + ports.size + ")");
    pushState();   // tabblad dicht of weg => controls verdwijnen meteen
  });
});

async function tick() {
  if (DEBUG && !bootLogged) { bootLogged = true; dbg("sw", "service worker actief (gestart " + new Date(SW_BOOT).toLocaleTimeString() + ")"); }
  if (ports.size === 0) {
    // Geen verbonden Tandem-tabblad, maar de worker leeft heel even (hartslag-alarm). Staat er
    // een commando klaar (bv. 'samenvatten' dat je net in de balk drukte), dan is Tandem
    // waarschijnlijk op de achtergrond bevroren: haal het naar voren zodat het ontdooit en zich
    // herverbindt. Het commando blijft in de wachtrij staan (peek, niet poppen) en wordt daarna
    // langs de normale weg afgeleverd. Zo doet 'samenvatten' niet pas iets nadat je zelf focust.
    try {
      const p = await fetch(BRIDGE + "/cmdpeek").then(function (r) { return r.json(); }).catch(function () { return null; });
      if (p) setDebug(p.debug);
      if (p && p.cmd) { dbg("sw", "wacht-cmd '" + p.cmd + "' maar geen poort -> Tandem naar voren halen (ontdooien)"); focusTandemTabs(); }
    } catch (e) {}
    return;
  }
  pushState();
  try {
    const j = await fetch(BRIDGE + "/cmd").then(function (r) { return r.json(); });
    if (j) setDebug(j.debug);
    if (j && j.cmd) {
      if (j.cmd === "focus") { dbg("sw", "cmd 'focus' -> tabblad naar voren"); focusTandem(); }
      else {
        // De poort is verbonden, maar bij een op de achtergrond BEVROREN/GETHROTTLED Edge-tab
        // verwerkt het content-script het doorgestuurde bericht pas als de tab weer naar voren komt
        // (debug-log liet 43 s vertraging zien tot 'tab zichtbaar'). Is het content-script lang stil
        // (geen ping/state), dan is de tab vermoedelijk bevroren: haal 'm naar voren om te ontdooien.
        // Het bericht blijft in de wachtrij staan en wordt dan alsnog meteen uitgevoerd.
        var stil = Date.now() - lastCsMsg;
        forwardCmd(j.cmd);
        if (stil > 10000) {
          dbg("sw", "cmd '" + j.cmd + "' doorgestuurd, maar content-script " + Math.round(stil / 1000) + "s stil (tab bevroren?) -> Tandem naar voren halen om te ontdooien");
          focusTandemTabs();
        } else {
          dbg("sw", "cmd '" + j.cmd + "' -> doorgestuurd naar Tandem");
        }
      }
    }
    // Opsplits-actie uit het Mira-schermpje (eenmalig): stuur als 'splitapply' naar Tandem.
    const sa = await fetch(BRIDGE + "/splitaction").then(function (r) { return r.json(); }).catch(function () { return null; });
    if (sa && sa.action) {
      var stil2 = Date.now() - lastCsMsg;
      ports.forEach(function (p) { try { p.postMessage({ type: "cmd", cmd: "splitapply", payload: sa }); } catch (e) {} });
      if (stil2 > 10000) { dbg("sw", "splitapply '" + sa.action + "' doorgestuurd, maar content-script " + Math.round(stil2 / 1000) + "s stil (tab bevroren?) -> Tandem naar voren halen"); focusTandemTabs(); }
      else { dbg("sw", "splitapply '" + sa.action + "' -> doorgestuurd naar Tandem"); }
    }
  } catch (e) {}
}

// Snelle lus terwijl de worker leeft (poort houdt hem wakker): commando's binnen ~1 s.
setInterval(tick, 1000);
// Alarm wekt de worker ook als hij in slaap is gevallen (max ~30 s), onafhankelijk van tabs.
chrome.alarms.create("tandem-hb", { periodInMinutes: 0.5 });
chrome.alarms.onAlarm.addListener(function (a) { if (a.name === "tandem-hb") { dbg("sw", "hartslag-alarm (worker gewekt)"); tick(); } });
