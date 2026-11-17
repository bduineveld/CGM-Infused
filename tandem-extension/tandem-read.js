/* Tandem Infused - Fase 3 (bediening)
 * Draait op app.tandemhealth.ai. Taken:
 *  1) leest het SOEP-verslag (S/O/E/P) uit Tandem;
 *  2) stuurt verslag + status naar de service worker (sw.js), die alles naar de brug
 *     (127.0.0.1:8765) POST't - ook als dit tabblad achter CGM zit en de timers hier
 *     door de browser worden geremd;
 *  3) ontvangt commando's (record/pause/summarize) van de service worker en bedient Tandem.
 * SOEP-extractie geport uit Bricks Infused (content_juvoly.js): contenteditable-rijen met
 * labels Subjectief/Objectief/Evaluatie/Plan, met textarea-fallback op de notes-pagina.
 * De knop-selectors voor opnemen/pauze/samenvatten zijn HEURISTISCH (tekst/aria) en
 * moeten live op Tandem bevestigd worden: draai in de console TandemInfused.debug().
 */
(function () {
  "use strict";

  function clean(s) { return String(s || "").replace(/­/g, "").replace(/\s+/g, " ").trim(); }
  var LABELS = { subjectief: "S", objectief: "O", evaluatie: "E", plan: "P" };
  function hasText(s) { return !!(s.S || s.O || s.E || s.P); }

  // ---------- SOEP lezen ----------
  function readFromRows() {
    var out = { S: "", O: "", E: "", P: "" };
    var rows = [].slice.call(document.querySelectorAll("li")).filter(function (li) {
      return li.querySelector(":scope > label") && li.querySelector(':scope > [class*="group/content"]');
    });
    rows.forEach(function (li) {
      var key = LABELS[clean(li.querySelector(":scope > label").textContent).toLowerCase()];
      if (!key || out[key]) return;
      var content = li.querySelector(':scope > [class*="group/content"]');
      var box = content.querySelector('[contenteditable="true"]') || content.querySelector(".w-full.grow") || content;
      out[key] = String(box.innerText || "").replace(/­/g, "").replace(/\r/g, "").replace(/\n\s*\n+/g, "\n").trim();
    });
    return out;
  }
  function readFromTextareas() {
    var labels = ["Subjectief", "Objectief", "Evaluatie", "Plan"], keys = ["S", "O", "E", "P"];
    var out = { S: "", O: "", E: "", P: "" };
    var rows = [].slice.call(document.querySelectorAll('li, [class*="note-entry"], [class*="group/row"]'));
    for (var i = 0; i < labels.length; i++) {
      var lab = labels[i];
      var row = rows.find(function (el) {
        return new RegExp("^" + lab, "i").test(clean(el.innerText)) && el.querySelector("textarea");
      });
      if (row) {
        var ta = row.querySelector('textarea.note-entry-row, textarea[aria-label="Invoerinhoud"], textarea');
        if (ta) out[keys[i]] = (ta.value || "").trim();
      }
    }
    if (!hasText(out)) {
      var tas = [].slice.call(document.querySelectorAll('textarea.note-entry-row, textarea[aria-label="Invoerinhoud"]'));
      if (tas.length >= 4) keys.forEach(function (k, j) { out[k] = (tas[j].value || "").trim(); });
    }
    return out;
  }
  function readSoep() {
    var r = readFromRows();
    if (hasText(r)) return r;
    return readFromTextareas();
  }

  // ---------- knoppen (heuristisch) ----------
  function allButtons() {
    return [].slice.call(document.querySelectorAll('button, [role="button"], a[role="button"]'));
  }
  function visible(el) {
    if (!el || el.offsetParent === null) return false;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }
  function label(b) {
    return ((b.getAttribute("aria-label") || "") + " " + (b.getAttribute("title") || "") + " " + (b.textContent || "")).toLowerCase();
  }
  var RE = {
    start:     /consult starten|start consult|nieuw consult|start(en)? opname|opname starten|start recording/i,
    record:    /hervat|resume|doorgaan|verder opnemen|opnemen|record|microfoon|microphone/i,
    pause:     /pauze|pause|pauzeer/i,
    summarize: /samenvat|genereer|generate|afrond|notitie|notes|rapport|summary|maak verslag/i
  };
  function findBtn(re) {
    var cands = allButtons().filter(visible).filter(function (b) { return re.test(label(b)); });
    return cands[0] || null;
  }

  // ---------- fase/opname afleiden ----------
  function detectState() {
    var soep = readSoep();
    var pauseB = findBtn(RE.pause);
    var startB = findBtn(RE.start);
    var recording = !!pauseB;                 // zichtbare pauzeknop => er loopt een opname
    var phase = "login";
    if (hasText(soep)) phase = "notes";
    else if (recording) phase = "recording";
    else if (startB) phase = "ready";
    else if (findBtn(RE.record)) phase = "paused";
    return { soep: soep, recording: recording, phase: phase, hasSoep: hasText(soep) };
  }

  // ---------- commando's uitvoeren ----------
  function run(cmd) {
    var b = null;
    if (cmd === "record") { b = findBtn(RE.start) || findBtn(RE.record); }
    else if (cmd === "pause") { b = findBtn(RE.pause); }
    else if (cmd === "summarize") { b = findBtn(RE.summarize); }
    if (b) { b.click(); console.log("[Tandem Infused] commando '" + cmd + "' -> klik op:", clean(label(b)) || b); return true; }
    console.warn("[Tandem Infused] commando '" + cmd + "': geen knop gevonden. TandemInfused.debug() toont kandidaten.");
    return false;
  }

  // ---------- verbinding met de service worker ----------
  // De service worker POST't naar de brug en levert commando's; zijn timers worden niet
  // door tab-zichtbaarheid geremd, dus de status blijft doorkomen als Tandem achter CGM zit.
  var port = null;
  function connect() {
    try {
      port = chrome.runtime.connect({ name: "tandem" });
      port.onMessage.addListener(function (msg) { if (msg && msg.type === "cmd") run(msg.cmd); });
      port.onDisconnect.addListener(function () { port = null; setTimeout(connect, 1500); });
    } catch (e) { port = null; }
  }
  function sendToSw(obj) {
    if (!port) connect();
    try { if (port) port.postMessage(obj); } catch (e) { port = null; }
  }

  // ---------- badge ----------
  var badge = null;
  function ensureBadge() {
    if (badge) return badge;
    badge = document.createElement("div");
    badge.id = "tandem-infused-badge";
    badge.style.cssText = "position:fixed;right:12px;bottom:12px;z-index:2147483647;max-width:360px;" +
      "font:12px/1.4 system-ui,sans-serif;background:#123a5e;color:#eaf2fb;padding:8px 10px;border-radius:8px;" +
      "box-shadow:0 4px 16px rgba(0,0,0,.3);white-space:pre-wrap;cursor:default;opacity:.95";
    document.documentElement.appendChild(badge);
    return badge;
  }
  function setBadge(txt) { ensureBadge().textContent = txt; }

  // ---------- lussen ----------
  function report() {
    try {
      var st = detectState();
      // Status + (gewijzigd) SOEP naar de service worker; die POST't en ontdubbelt.
      sendToSw({ type: "state", recording: st.recording, phase: st.phase, soep: st.soep });
      window.TandemInfused.laatste = st.soep;
      var lens = "S:" + st.soep.S.length + " O:" + st.soep.O.length + " E:" + st.soep.E.length + " P:" + st.soep.P.length;
      setBadge("Tandem Infused - " + st.phase + (st.hasSoep ? "\nSOEP " + lens : "\n(nog geen SOEP)"));
    } catch (e) {
      setBadge("Tandem Infused: fout - " + e.message);
      console.error("[Tandem Infused]", e);
    }
  }
  // Houdt de service worker wakker zonder een volledige DOM-uitlezing te doen.
  function ping() { sendToSw({ type: "ping" }); }

  window.TandemInfused = {
    readSoep: readSoep,
    detectState: detectState,
    run: run,
    debug: function () {
      var rows = allButtons().filter(visible).map(function (b) { return clean(label(b)).slice(0, 60); }).filter(Boolean);
      console.log("[Tandem Infused] zichtbare knoppen:", rows);
      console.log("[Tandem Infused] match start:", findBtn(RE.start), "record:", findBtn(RE.record),
        "pause:", findBtn(RE.pause), "summarize:", findBtn(RE.summarize));
      return rows;
    }
  };

  connect();
  setInterval(report, 1500);
  setInterval(ping, 15000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) report(); });
  report();
  console.log("[Tandem Infused] Fase 3 actief op", location.href, "- via service worker");
})();
