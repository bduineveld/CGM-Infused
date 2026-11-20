/* Mira Infused - Fase 2: Tandem-overname-engine (zonder eigen knop).
 * Haalt het SOEP-verslag van de lokale brug (127.0.0.1:8765), toont een review-modal
 * en vult de 4 SOEP-velden (Subjectief/Objectief/Evaluatie/Plan) van het actieve deelcontact.
 * Wordt aangeroepen via window.MiraTandem.overnemen(); de UI komt later in een
 * aparte Tandem-controlbalk.
 */
(function () {
  "use strict";
  var BRIDGE = "http://127.0.0.1:8765";
  var LABELS = { S: "Subjectief", O: "Objectief", E: "Evaluatie", P: "Plan" };

  function nativeSet(el, v) {
    var proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    var d = Object.getOwnPropertyDescriptor(proto, "value");
    if (d && d.set) d.set.call(el, v); else el.value = v;
  }
  function setField(ta, text) {
    ta.focus(); nativeSet(ta, text);
    ta.dispatchEvent(new Event("input", { bubbles: true }));
    ta.dispatchEvent(new Event("change", { bubbles: true }));
    ta.blur(); ta.dispatchEvent(new Event("blur", { bubbles: true }));
  }
  function soepFields() {
    var tas = [].slice.call(document.querySelectorAll("textarea"));
    function byPh(re) { return tas.find(function (t) { return re.test(t.getAttribute("placeholder") || ""); }); }
    return { S: byPh(/klacht|hulpvraag/i), O: byPh(/observatie|bevinding/i), E: byPh(/evaluatie/i), P: byPh(/plan/i) };
  }
  function fetchSoep() { return fetch(BRIDGE + "/soep").then(function (r) { return r.json(); }); }
  function hasText(s) { return !!(s && (s.S || s.O || s.E || s.P)); }

  // Tandem toont het plan als opsomming, maar bij kopieren vallen de streepjes weg.
  // Heeft het plan meerdere regels, zet dan voor elke regel weer een "- ".
  function bulletLines(t) {
    var lines = String(t || "").replace(/\r/g, "").split("\n");
    var nonEmpty = lines.filter(function (l) { return l.trim() !== ""; });
    if (nonEmpty.length < 2) return String(t || "");
    return nonEmpty.map(function (l) { return "- " + l.trim().replace(/^[-*•]\s+/, ""); }).join("\n");
  }

  function fillSoep(soep, inc) {
    inc = inc || { S: true, O: true, E: true, P: true };
    var f = soepFields(), done = [];
    ["S", "O", "E", "P"].forEach(function (k) {
      if (!inc[k]) return;
      var ta = f[k], txt = (soep[k] || "").trim();
      if (ta && txt) {
        var cur = (ta.value || "").trim();
        setField(ta, cur ? (cur + "\n" + txt) : txt);
        done.push(k);
      }
    });
    return done;
  }

  function closeModal() { var m = document.getElementById("mira-tandem-modal"); if (m) m.remove(); }

  // Alles in een Shadow DOM zodat CGM's eigen CSS de modal niet beinvloedt
  // (anders werden labels hoofdletters/rechts uitgelijnd, zweefde het vinkje en werd de
  // Annuleren-knop wit). Per onderdeel: naam links, aanvink-toggle rechts; hele kop klikbaar.
  var MODAL_CSS =
    ":host{position:fixed !important;inset:0 !important;z-index:2147483647 !important}" +
    "*{box-sizing:border-box;font-family:system-ui,-apple-system,Segoe UI,sans-serif}" +
    ".overlay{position:fixed;inset:0;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center}" +
    ".box{background:#fff;max-width:640px;width:92vw;max-height:86vh;overflow:auto;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.4)}" +
    ".head{background:#123a5e;color:#eaf2fb;padding:11px 16px;border-radius:10px 10px 0 0;font-weight:600;font-size:14px;display:flex;align-items:center;gap:9px}" +
    ".head .logo{flex:none;display:block}" +
    ".body{padding:12px 16px}" +
    ".intro{color:#5a6b7b;font-size:12px;margin:0 2px 12px}" +
    ".field{margin-bottom:12px}" +
    ".fhead{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px;cursor:pointer;user-select:none}" +
    ".fhead .name{font-weight:600;color:#123a5e;font-size:13px}" +
    ".fhead .tog{display:inline-flex;align-items:center;gap:6px;color:#5a6b7b;font-size:12px}" +
    ".fhead input{width:17px;height:17px;margin:0;cursor:pointer;accent-color:#1c5285}" +
    "textarea{display:block;width:100%;min-height:54px;border:1px solid #cdd8e3;border-radius:6px;padding:7px 9px;font:13px/1.45 system-ui,sans-serif;color:#1b2733;resize:vertical}" +
    "textarea:focus{outline:none;border-color:#1c5285;box-shadow:0 0 0 2px rgba(28,82,133,.18)}" +
    ".field.uit textarea{background:#f4f6f9;color:#8a97a5}" +
    ".foot{display:flex;justify-content:flex-end;gap:10px;margin-top:14px}" +
    ".btn{padding:8px 16px;border-radius:6px;cursor:pointer;font:13px system-ui,sans-serif;font-weight:600}" +
    ".cancel{background:#eef2f6;border:1.5px solid #9bb0c6;color:#2c4868}" +
    ".cancel:hover{background:#e0e7ef}" +
    ".ok{background:#1c5285;border:1.5px solid #1c5285;color:#fff}" +
    ".ok:hover{background:#17446e}";

  function showReviewModal(soep) {
    closeModal();
    soep = { S: (soep && soep.S) || "", O: (soep && soep.O) || "", E: (soep && soep.E) || "", P: bulletLines((soep && soep.P) || "") };
    var order = ["S", "O", "E", "P"];
    var ov = document.createElement("div");
    ov.id = "mira-tandem-modal";
    var sh = ov.attachShadow ? ov.attachShadow({ mode: "open" }) : null;
    var root = sh || ov;   // fallback zonder Shadow DOM (zou normaal niet voorkomen)
    var fields = order.map(function (k) {
      return '<div class="field" data-field="' + k + '">' +
        '<label class="fhead"><span class="name">' + LABELS[k] + '</span>' +
        '<span class="tog"><span>overnemen</span><input type="checkbox" data-k="' + k + '"></span></label>' +
        '<textarea data-k="' + k + '"></textarea></div>';
    }).join("");
    root.innerHTML = (sh ? "<style>" + MODAL_CSS + "</style>" : "") +
      '<div class="overlay"><div class="box">' +
      '<div class="head"><svg class="logo" viewBox="0 0 35.115 20.556" width="22" height="13" aria-hidden="true">' +
      '<path fill="#eaf2fb" d="M 18.328,4.83 L 14.249,18.667 C 12.883,19.349 11.378,19.702 9.851,19.7 4.41,19.7 0,15.29 0,9.851 0,4.411 4.41,0 9.851,0 c 3.607,0 6.761,1.938 8.477,4.829 z"/>' +
      '<path fill="#eaf2fb" d="m 35.115,10.536 c 0,5.525 -4.512,10.02 -10.056,10.02 -1.774,0.002 -3.516,-0.465 -5.052,-1.353 -1.484,-0.861 -2.724,-2.086 -3.603,-3.559 l -0.046,-0.076 0.901,-3.043 0.207,0.595 c 1.112,3.173 4.109,5.296 7.471,5.294 1.967,0.002 3.864,-0.729 5.321,-2.051 1.854,-1.675 2.799,-4.133 2.546,-6.619 C 32.609,7.808 31.702,6.013 30.258,4.709 28.802,3.386 26.905,2.655 24.938,2.657 23.172,2.65 21.455,3.239 20.066,4.33 L 19.567,4.719 20.489,1.606 20.568,1.567 C 21.962,0.87 23.5,0.51 25.058,0.515 c 5.545,0 10.057,4.495 10.057,10.021 z"/></svg>' +
      'Overnemen uit Tandem</div>' +
      '<div class="body"><p class="intro">Vink aan welke onderdelen je overneemt; de tekst kun je nog aanpassen.</p>' +
      fields +
      '<div class="foot"><button type="button" class="btn cancel">Annuleren</button>' +
      '<button type="button" class="btn ok">Invullen</button></div></div></div></div>';
    // waarden + vinkjes invullen en de "uit"-stijl volgen
    order.forEach(function (k) {
      var ta = root.querySelector('textarea[data-k="' + k + '"]');
      if (ta) ta.value = soep[k] || "";
      var cb = root.querySelector('input[data-k="' + k + '"]');
      var fld = root.querySelector('.field[data-field="' + k + '"]');
      if (cb) {
        cb.checked = !!(soep[k] || "").trim();
        var sync = function () { if (fld) fld.classList.toggle("uit", !cb.checked); };
        sync(); cb.addEventListener("change", sync);
      }
    });
    var overlay = root.querySelector(".overlay");
    if (overlay) overlay.addEventListener("click", function (e) { if (e.target === overlay) closeModal(); });
    root.querySelector(".cancel").onclick = closeModal;
    root.querySelector(".ok").onclick = function () {
      var edited = {}, included = {};
      order.forEach(function (k) {
        var ta = root.querySelector('textarea[data-k="' + k + '"]'); edited[k] = ta ? ta.value : "";
        var cb = root.querySelector('input[data-k="' + k + '"]'); included[k] = cb ? cb.checked : false;
      });
      fillSoep(edited, included);
      closeModal();
    };
    document.body.appendChild(ov);
  }

  function overnemen() {
    fetchSoep().then(function (soep) {
      if (!hasText(soep)) { alert("Geen Tandem-verslag beschikbaar.\nStart/rond eerst een consult af in Tandem."); return; }
      showReviewModal(soep);
    }).catch(function (e) {
      alert("Kan de Tandem-brug niet bereiken (" + (e && e.message || e) + ").\nDraait CGM Infused?");
    });
  }

  // Zelfde review-modal, maar met een reeds opgehaald SOEP-object. De snelbalk haalt het
  // verslag native bij de brug op (geen https->http mixed-content vanuit het dossier) en
  // roept dit via CDP aan: window.MiraTandem.overnemenMet(<soep>).
  function overnemenMet(soep) {
    if (!hasText(soep)) { alert("Geen Tandem-verslag beschikbaar.\nStart/rond eerst een consult af in Tandem."); return; }
    showReviewModal(soep);
  }

  // De losse "⬇ Overnemen uit Tandem"-knop in het dossier is verwijderd.
  // De overneem-logica blijft beschikbaar via window.MiraTandem, zodat een
  // toekomstige minimalistische Tandem-controlbalk (eerst een tandem-icoon,
  // daarna start/record/pauze/samenvat/overneem - zoals Bricks Infused) hem
  // kan aanroepen met window.MiraTandem.overnemen().
  window.MiraTandem = { overnemen: overnemen, overnemenMet: overnemenMet, fillSoep: fillSoep, fetchSoep: fetchSoep, soepFields: soepFields };
})();
