/* Tandem Infused - Fase 0 (spike)
 * Leest het SOEP-verslag uit Tandem (app.tandemhealth.ai) en toont/logt het.
 * Extractie geport uit Bricks Infused (content_juvoly.js): contenteditable-rijen met
 * labels Subjectief/Objectief/Evaluatie/Plan, met textarea-fallback op de notes-pagina.
 */
(function () {
  "use strict";

  function clean(s) {
    return String(s || "").replace(/­/g, "").replace(/\s+/g, " ").trim();
  }
  var LABELS = { subjectief: "S", objectief: "O", evaluatie: "E", plan: "P" };
  function hasText(s) { return !!(s.S || s.O || s.E || s.P); }

  // Verslagpagina: <li> met <label> (Subjectief, ...) + [class*="group/content"] met contenteditable.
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

  // Notes-pagina met textareas.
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

  // ---------- poll ----------
  var last = "";
  function tick() {
    try {
      var soep = readSoep();
      var sig = JSON.stringify(soep);
      if (!hasText(soep)) { setBadge("Tandem Infused: nog geen SOEP-verslag"); return; }
      if (sig !== last) {
        last = sig;
        console.log("[Tandem Infused] SOEP gelezen:", soep);
        window.TandemInfused = { readSoep: readSoep, laatste: soep };
      }
      var lens = "S:" + soep.S.length + " O:" + soep.O.length + " E:" + soep.E.length + " P:" + soep.P.length;
      var preview = (soep.E || soep.S || "").split("\n")[0].slice(0, 60);
      setBadge("Tandem Infused - SOEP gelezen\n" + lens + (preview ? "\nE: " + preview : ""));
    } catch (e) {
      setBadge("Tandem Infused: fout - " + e.message);
      console.error("[Tandem Infused]", e);
    }
  }

  window.TandemInfused = { readSoep: readSoep };
  setInterval(tick, 2000);
  tick();
  console.log("[Tandem Infused] Fase 0 actief op", location.href);
})();
