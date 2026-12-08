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

  // ---------- knoppen (één-op-één uit Bricks Infused content_juvoly.js, bewezen werkend) ----------
  function allButtons() {
    return [].slice.call(document.querySelectorAll('button, [role="button"], a'));
  }
  function visible(el) {
    if (!el) return false;
    var r = el.getBoundingClientRect();
    return r.width >= 1 || r.height >= 1;
  }
  function label(b) {
    return ((b.getAttribute("aria-label") || "") + " " + (b.getAttribute("title") || "") + " " + (b.textContent || "")).toLowerCase();
  }
  // Tekst én aria-label LOS testen: Tandem zet er verschillende teksten in, samengeplakt matcht ^…$ nooit.
  function btnByText(re, visibleOnly) {
    if (visibleOnly === undefined) visibleOnly = true;
    return allButtons().find(function (b) {
      if (!re.test(clean(b.innerText)) && !re.test(clean(b.getAttribute("aria-label")))) return false;
      if (visibleOnly && b.offsetParent === null && getComputedStyle(b).display === "none") return false;
      if (visibleOnly) { var r = b.getBoundingClientRect(); if (r.width < 1 && r.height < 1) return false; }
      return true;
    }) || null;
  }
  function btnByAria(re, visibleOnly) {
    return allButtons().find(function (b) {
      var t = clean(b.getAttribute("aria-label") || b.innerText);
      if (!re.test(t)) return false;
      if (visibleOnly) { var r = b.getBoundingClientRect(); if (r.width < 1 && r.height < 1) return false; }
      return true;
    }) || null;
  }
  function startButton() {
    return btnByText(/^(Consult starten|Een nieuw consult starten)$/i)
      || btnByText(/^Nieuw consult$/i) || btnByText(/^Nieuw starten$/i);
  }
  function pauseButton() { return btnByAria(/^Pauze$/i, true); }
  function resumeButton() {
    var byLabel = allButtons().find(function (b) {
      if (!visible(b)) return false;
      var t = [b.innerText, b.getAttribute("aria-label"), b.getAttribute("title")].map(clean).join(" ");
      return /hervat|resume|doorgaan/i.test(t) && !/pauze/i.test(t);
    });
    if (byLabel) return byLabel;
    if (pauseButton()) return null;
    var stop = document.querySelector('stop[stop-color*="--recording-blur-color"]');
    var orb = stop && stop.closest('button, [role="button"]');
    return visible(orb) ? orb : null;
  }
  function summarizeButton() {
    // "Beëindigen en verslag maken" staat er OOK tijdens opnemen/pauze (bevestigd door Bart).
    // Zoek op tekst EN aria-label/title (icoon-knop kan de tekst alleen in aria-label hebben),
    // NFC-genormaliseerd zodat de ë altijd matcht, en met [eë] voor beide schrijfwijzen.
    return btnByText(/^Samenvatting maken$/i)
      || allButtons().find(function (b) {
           if (!visible(b)) return false;
           var t = clean(label(b)).normalize("NFC");
           return /be[eë]indigen en verslag/i.test(t);
         })
      || null;
  }
  function isRecording() {
    if (pauseButton()) return true;
    return /\/encounter\/?$/i.test(location.pathname)
      && /Luisteren/i.test(document.body ? document.body.innerText : "")
      && !resumeButton();
  }
  function isPaused() {
    if (pauseButton()) return false;
    if (resumeButton()) return true;
    return /\/encounter\/?$/i.test(location.pathname)
      && /gepauzeerd|pauze/i.test(document.body ? document.body.innerText : "");
  }

  // Tandem "Dit verslag opsplitsen"-dialoog (meerdere onderwerpen in één consult).
  function splitDialog() {
    // role kan 'dialog' of 'alertdialog' zijn (base-ui); kop in h1/h2/h3, anders de hele dialoogtekst.
    return [].slice.call(document.querySelectorAll('[role="dialog"], [role="alertdialog"]')).find(function (d) {
      if (!visible(d)) return false;
      var heads = [].slice.call(d.querySelectorAll("h1, h2, h3"));
      if (heads.some(function (h) { return /opsplitsen/i.test(clean(h.textContent)); })) return true;
      // vangnet: geen aparte kop, maar de dialoog gaat wel over opsplitsen
      return /opsplits/i.test(clean(d.textContent));
    }) || null;
  }

  // ---------- opsplits-dialoog lezen & toepassen (fase 2: schermpje nagebouwd in Mira) ----------
  // Elke rij in het "Tot"-blok: een <input id="split-note-{uuid}"> met de episode-titel, en
  // (bij 3+ episodes) een <button aria-label="Verwijderen"> (prullenbak) in dezelfde rij.
  function splitRows(dlg) {
    if (!dlg) return [];
    return [].slice.call(dlg.querySelectorAll('input[id^="split-note-"]')).map(function (inp) {
      var row = inp.closest(".items-end") || inp.parentElement;
      var del = row ? row.querySelector('button[aria-label="Verwijderen"]') : null;
      var lab = dlg.querySelector('label[for="' + inp.id + '"]');
      return { id: inp.id, input: inp, del: del, verslag: lab ? clean(lab.textContent) : "" };
    });
  }
  function readSplitModel(dlg) {
    dlg = dlg || splitDialog();
    if (!dlg) return null;
    var rows = splitRows(dlg);
    if (!rows.length) return null;
    return { items: rows.map(function (r) { return { id: r.id, label: r.input.value || "", verslag: r.verslag }; }) };
  }
  // React-gestuurde input: via de native value-setter zodat de wijziging wordt opgepikt.
  function setInputValue(el, v) {
    try {
      var d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
      if (d && d.set) d.set.call(el, v); else el.value = v;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    } catch (e) {}
  }
  // payload = { action:"confirm"|"nosplit", items:[{id,label}] }. Verwijder eerst de rijen die
  // niet behouden worden (klik hun prullenbak), zet daarna de titels, klik dan de actieknop.
  function applySplit(payload) {
    try {
      if (!payload) { dbg("splitapply: geen payload"); return; }
      var action = payload.action, items = payload.items || [], keep = {};
      items.forEach(function (it) { keep[it.id] = (it.label != null ? it.label : ""); });
      var dlg = splitDialog();
      if (!dlg) { dbg("splitapply (" + action + "): geen opsplits-dialoog gevonden"); console.warn("[Tandem Infused] splitapply: geen opsplits-dialoog"); return; }
      dbg("splitapply start: action=" + action + ", behouden=" + Object.keys(keep).length + " van " + splitRows(dlg).length);
      splitRows(dlg).forEach(function (r) { if (!(r.id in keep) && r.del) { try { r.del.click(); } catch (e) {} } });
      setTimeout(function () {
        var d2 = splitDialog(); if (!d2) { dbg("splitapply: dialoog weg na verwijderen"); return; }
        splitRows(d2).forEach(function (r) { if (r.id in keep) setInputValue(r.input, keep[r.id]); });
        setTimeout(function () {
          var d3 = splitDialog(); if (!d3) { dbg("splitapply: dialoog weg voor actieknop"); return; }
          var btns = [].slice.call(d3.querySelectorAll('button, [role="button"]')).filter(visible);
          // Veilige, onderscheidende match (substring, niet geankerd): 'bevestig' voor opsplitsen,
          // 'zonder splitsen' voor niet-splitsen. Botst niet met Annuleren. Tekst EN aria-label.
          var re = action === "nosplit" ? /zonder splitsen/i : /bevestig/i;
          var btn = btns.find(function (b) { return re.test(clean(b.innerText)) || re.test(clean(b.getAttribute("aria-label"))); });
          if (btn) { try { btn.click(); } catch (e) {} dbg("splitapply -> klik '" + (clean(label(btn)) || "knop") + "' (" + action + ")"); console.log("[Tandem Infused] splitapply ->", action); }
          else { dbg("splitapply: ACTIEKNOP NIET GEVONDEN (" + action + "). Zichtbare knoppen: [" + btns.map(function (b) { return clean(label(b)).slice(0, 40); }).filter(Boolean).join(" | ") + "]"); console.warn("[Tandem Infused] splitapply: actieknop niet gevonden (" + action + ")"); }
        }, 250);
      }, 250);
    } catch (e) { dbg("splitapply fout: " + e.message); console.error("[Tandem Infused] splitapply fout", e); }
  }

  var summarizeClickedAt = 0;  // moment van de laatste summarize-klik (voor de laad-feedback)
  var SUM_MAX = 120000;        // na zoveel ms zonder verslag de 'bezig'-stand toch loslaten (fail-safe)
  var armed = false;           // opname bezig/geweest: 'overnemen' onderdrukken tot er een VERSE samenvatting staat
  var baselineSoepSig = "";    // SOEP-signatuur toen de opname begon = de 'oude' inhoud die NIET overgenomen mag worden
  var DEBUG = false;           // debug-logging (aan/uit gestuurd door de service worker vanuit de snelbalk)
  // Stuur een debug-regel via de service worker naar de brug (alleen als debug aanstaat).
  function dbg(m) { try { if (DEBUG) sendToSw({ type: "dbg", line: m }); } catch (e) {} }

  // ---------- fase/opname afleiden ----------
  function detectState() {
    var soep = readSoep();
    var has = hasText(soep);
    var rec = isRecording();
    var paused = isPaused();
    var phase = "login";
    if (has) phase = "notes";
    else if (rec) phase = "recording";
    else if (paused) phase = "paused";
    else if (startButton()) phase = "ready";
    var sd = splitDialog();
    // 'bezig met samenvatten' is strikt gekoppeld aan JOUW klik op Samenvatten: zodra het
    // verslag er is (has), de opsplits-vraag komt (sd), of je weer opneemt, is het klaar; en
    // na SUM_MAX laten we het sowieso los. GEEN brede aria-busy-scan meer (die hield de balk
    // continu op 'bezig' omdat Tandem ook buiten het samenvatten een knop op aria-busy zet).
    if (has || sd) summarizeClickedAt = 0;
    var summarizing = summarizeClickedAt > 0 && (Date.now() - summarizeClickedAt < SUM_MAX) && !has && !sd;
    // --- overnemen-veiligheid ---
    // Zodra je opneemt (of pauzeert) is elke zichtbare SOEP nog van het VORIGE consult (Tandem laat
    // die staan tot het nieuwe verslag klaar is). Leg die 'oude' inhoud vast en onderdruk 'overnemen'.
    // Pas weer vrijgeven als er een samenvatting staat die AFWIJKT van de oude EN je niet meer opneemt.
    // Zo kun je nooit per ongeluk het vorige consult in het nieuwe dossier overnemen ('te snel drukken').
    var sig = JSON.stringify(soep);
    if ((rec || paused) && !armed) { armed = true; baselineSoepSig = sig; }
    if (armed && has && !rec && sig !== baselineSoepSig) armed = false;
    var exposeHas = (!armed) && has && !rec;
    return { soep: soep, recording: rec, phase: phase, hasSoep: exposeHas, splitPending: !!sd, summarizing: summarizing, split: sd ? readSplitModel(sd) : null };
  }

  // Na 'summarize' toont Tandem soms een "Blijf opnemen voor een betere samenvatting"-venster
  // (de opname liep op de achtergrond kort). Bart wil dan altijd dóór: klik 'Stoppen en
  // samenvatting genereren'. We zoeken het alertdialog op kop-tekst en klikken de tertiaire knop.
  function shortSummaryDialog() {
    return [].slice.call(document.querySelectorAll('[role="alertdialog"]')).find(function (d) {
      return /Blijf opnemen voor een betere samenvatting/i.test(clean(d.textContent));
    }) || null;
  }
  function confirmShortSummary() {
    var dlg = shortSummaryDialog();
    if (!dlg) return false;
    var btn = [].slice.call(dlg.querySelectorAll('button, [role="button"]')).find(function (b) {
      return /^Stoppen en samenvatting genereren$/i.test(clean(b.innerText))
        || /^Stoppen en samenvatting genereren$/i.test(clean(b.getAttribute("aria-label")));
    });
    if (!btn) return false;
    try { btn.click(); } catch (e) {}
    console.log("[Tandem Infused] korte-opname-venster -> 'Stoppen en samenvatting genereren'");
    return true;
  }
  // Het venster kan iets later verschijnen (achtergrond-tab): ~9 s pollen en dan klikken.
  function watchShortSummary() {
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      if (confirmShortSummary() || tries >= 30) clearInterval(iv);
    }, 300);
  }

  // ---------- commando's uitvoeren (Bricks-selectors) ----------
  function run(cmd) {
    var b = null;
    if (cmd === "record") { summarizeClickedAt = 0; armed = true; baselineSoepSig = JSON.stringify(readSoep()); b = startButton() || resumeButton(); }
    else if (cmd === "pause") { b = pauseButton(); }
    else if (cmd === "summarize") { b = summarizeButton(); }
    if (b) { try { b.click(); } catch (e) {} if (cmd === "summarize") { summarizeClickedAt = Date.now(); watchShortSummary(); } console.log("[Tandem Infused] '" + cmd + "' -> klik:", clean(label(b)) || b); dbg("cmd '" + cmd + "' -> klik op '" + (clean(label(b)) || "knop") + "'"); return true; }
    console.warn("[Tandem Infused] '" + cmd + "': knop niet gevonden (juiste fase? TandemInfused.debug()).");
    dbg("cmd '" + cmd + "' -> KNOP NIET GEVONDEN (fase=" + detectState().phase + ")");
    return false;
  }

  // ---------- verbinding met de service worker ----------
  // De service worker POST't naar de brug en levert commando's; zijn timers worden niet
  // door tab-zichtbaarheid geremd, dus de status blijft doorkomen als Tandem achter CGM zit.
  var port = null;
  function connect() {
    try {
      port = chrome.runtime.connect({ name: "tandem" });
      port.onMessage.addListener(function (msg) { if (!msg) return; if (msg.type === "dbg") { DEBUG = !!msg.on; return; } if (msg.type !== "cmd") return; if (msg.cmd === "splitapply") applySplit(msg.payload); else run(msg.cmd); });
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
      sendToSw({ type: "state", recording: st.recording, phase: st.phase, soep: st.soep, hasSoep: st.hasSoep, splitPending: st.splitPending, summarizing: st.summarizing, split: st.split });
      window.TandemInfused.laatste = st.soep;
      var lens = "S:" + st.soep.S.length + " O:" + st.soep.O.length + " E:" + st.soep.E.length + " P:" + st.soep.P.length;
      setBadge("Tandem Infused - " + st.phase + (st.hasSoep ? "\nSOEP " + lens : "\n(nog geen SOEP)"));
    } catch (e) {
      setBadge("Tandem Infused: fout - " + e.message);
      console.error("[Tandem Infused]", e);
    }
  }
  // Houdt de service worker wakker zonder een volledige DOM-uitlezing te doen.
  function ping() { sendToSw({ type: "ping" }); dbg("alive"); }

  // ---------- tabblad wakker HOUDEN ----------
  // Edge/Chrome laten een achtergrond-tab 'sluimeren'/bevriezen (dan verwerkt dit script geen
  // doorgestuurde commando's meer tot je de tab weer naar voren haalt). Een tab die AUDIO speelt
  // wordt niet gesluimerd. We spelen daarom een continu ONHOORBAAR toontje (Web Audio, extreem lage
  // gain) zodat de tab 'audible' blijft en wakker blijft - werkt per definitie op elke pc, zonder
  // dat de gebruiker in Edge iets hoeft in te stellen. Autoplay-beleid vereist een gebruikersgebaar:
  // we starten/hervatten daarom ook bij de eerste klik/toets en periodiek.
  var audioCtx = null, awakeOn = false;
  function keepAwake() {
    try {
      if (!audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        gain.gain.value = 0.0015;              // onhoorbaar, maar genoeg om als 'audio' te tellen
        osc.frequency.value = 1;               // 1 Hz, ver onder het hoorbare
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start();
      }
      if (audioCtx.state === "suspended") audioCtx.resume().then(function () { if (!awakeOn) { awakeOn = true; dbg("wakker-houden actief (stil audio)"); } }).catch(function () {});
      else if (audioCtx.state === "running" && !awakeOn) { awakeOn = true; dbg("wakker-houden actief (stil audio)"); }
    } catch (e) {}
  }
  ["click", "keydown", "pointerdown", "visibilitychange"].forEach(function (ev) { document.addEventListener(ev, keepAwake, true); });
  setInterval(keepAwake, 10000);
  keepAwake();

  window.TandemInfused = {
    readSoep: readSoep,
    detectState: detectState,
    run: run,
    confirmShortSummary: confirmShortSummary,
    debug: function () {
      var rows = allButtons().filter(visible).map(function (b) { return clean(label(b)).slice(0, 60); }).filter(Boolean);
      console.log("[Tandem Infused] zichtbare knoppen:", rows);
      console.log("[Tandem Infused] start:", startButton(), "pause:", pauseButton(), "resume:", resumeButton(),
        "summarize:", summarizeButton(), "recording:", isRecording());
      return rows;
    }
  };

  connect();
  setInterval(report, 1500);
  setInterval(ping, 8000);   // 8s i.p.v. 15s: kleiner blind venster voor de sw om een slapende tab te detecteren
  document.addEventListener("visibilitychange", function () { dbg(document.hidden ? "tab verborgen (browser kan nu gaan throttlen)" : "tab zichtbaar"); if (!document.hidden) report(); });
  report();
  console.log("[Tandem Infused] Fase 3 actief op", location.href, "- via service worker");
})();
