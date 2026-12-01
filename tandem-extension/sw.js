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
  port.onMessage.addListener(function (msg) {
    if (!msg) return;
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
    pushState();   // tabblad dicht of weg => controls verdwijnen meteen
  });
});

async function tick() {
  if (ports.size === 0) {
    // Geen verbonden Tandem-tabblad, maar de worker leeft heel even (hartslag-alarm). Staat er
    // een commando klaar (bv. 'samenvatten' dat je net in de balk drukte), dan is Tandem
    // waarschijnlijk op de achtergrond bevroren: haal het naar voren zodat het ontdooit en zich
    // herverbindt. Het commando blijft in de wachtrij staan (peek, niet poppen) en wordt daarna
    // langs de normale weg afgeleverd. Zo doet 'samenvatten' niet pas iets nadat je zelf focust.
    try {
      const p = await fetch(BRIDGE + "/cmdpeek").then(function (r) { return r.json(); }).catch(function () { return null; });
      if (p && p.cmd) focusTandemTabs();
    } catch (e) {}
    return;
  }
  pushState();
  try {
    const j = await fetch(BRIDGE + "/cmd").then(function (r) { return r.json(); });
    if (j && j.cmd) { if (j.cmd === "focus") focusTandem(); else forwardCmd(j.cmd); }
    // Opsplits-actie uit het Mira-schermpje (eenmalig): stuur als 'splitapply' naar Tandem.
    const sa = await fetch(BRIDGE + "/splitaction").then(function (r) { return r.json(); }).catch(function () { return null; });
    if (sa && sa.action) ports.forEach(function (p) { try { p.postMessage({ type: "cmd", cmd: "splitapply", payload: sa }); } catch (e) {} });
  } catch (e) {}
}

// Snelle lus terwijl de worker leeft (poort houdt hem wakker): commando's binnen ~1 s.
setInterval(tick, 1000);
// Alarm wekt de worker ook als hij in slaap is gevallen (max ~30 s), onafhankelijk van tabs.
chrome.alarms.create("tandem-hb", { periodInMinutes: 0.5 });
chrome.alarms.onAlarm.addListener(function (a) { if (a.name === "tandem-hb") tick(); });
