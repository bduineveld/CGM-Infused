/* Mira Infused — ICPC-autocomplete bij de Evaluatie (SOEP)
 * ---------------------------------------------------------
 * Typ in de Evaluatie-textarea een diagnose/term; kies uit de lijst → de officiële
 * diagnose komt in de Evaluatie EN de ICPC-code wordt in het veld ernaast gezet.
 *
 * Belangrijk: de ICPC-code wordt TEKEN-VOOR-TEKEN ingetypt met echte toetsenbord-events
 * (keydown/beforeinput/input/keyup + Enter + blur). Dat is de enige manier die het
 * Angular-model van Mira registreert (bulk-invullen valt terug → "ongeldige ICPC").
 * De codes komen uit de NHG-tabel (icpc-data.js); basiscodes met subtypes zijn weggelaten.
 *
 * Selectors afgestemd op de echte client:
 *   Evaluatie : .eval-icpc-group .evaluatie textarea
 *   ICPC-code : .eval-icpc-group .icpc input  (of input[placeholder="ICPC Code"])
 */
(function () {
  "use strict";

  var TITLE_SELECTORS = [
    ".eval-icpc-group .evaluatie textarea",  // echte Mira
    "[data-mira-episode-titel]",             // demo / expliciet veld
    ".episode-titel"
  ];

  var cfg = {
    minChars: 2,
    setEvaluatie: true,   // officiële diagnose-titel in de Evaluatie zetten bij keuze
    charDelay: 12         // ms per teken (natuurgetrouw typen)
  };

  function nativeSet(el, v) {
    var proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    var d = Object.getOwnPropertyDescriptor(proto, "value");
    if (d && d.set) d.set.call(el, v); else el.value = v;
  }

  // ICPC-exclusies, bv. "Hoofdpijn [ex. N02,N89,R09]" of "[ex. venerisch]".
  var EX_RE = /\s*\[ex\.[^\]]*\]/gi;
  // Diagnose-titel zonder de [ex. ...]-verwijzing (wat in de Evaluatie belandt).
  function cleanTitel(t) { return (t || "").replace(EX_RE, "").replace(/\s{2,}/g, " ").trim(); }
  // Zet de titel in een element met de [ex. ...]-delen lichtgrijs (voor de keuzelijst).
  function fillTitel(span, titel) {
    span.textContent = "";
    var s = titel || "", last = 0, m;
    EX_RE.lastIndex = 0;
    while ((m = EX_RE.exec(s))) {
      if (m.index > last) span.appendChild(document.createTextNode(s.slice(last, m.index)));
      var ex = document.createElement("span");
      ex.className = "mira-ac-ex";
      ex.textContent = m[0];  // incl. leidende spatie (grijze spatie is onzichtbaar)
      span.appendChild(ex);
      last = m.index + m[0].length;
    }
    if (last < s.length) span.appendChild(document.createTextNode(s.slice(last)));
  }

  // teken-voor-teken typen met echte events; commit=true voegt Enter+blur toe (nodig voor ICPC-veld)
  function typeReal(el, text, commit) {
    return new Promise(function (resolve) {
      el.focus();
      nativeSet(el, "");
      el.dispatchEvent(new Event("input", { bubbles: true }));
      var i = 0, acc = "";
      function step() {
        if (i < text.length) {
          var ch = text.charAt(i++);
          el.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, key: ch }));
          try { el.dispatchEvent(new InputEvent("beforeinput", { bubbles: true, inputType: "insertText", data: ch })); } catch (e) {}
          acc += ch; nativeSet(el, acc);
          el.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText", data: ch }));
          el.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true, key: ch }));
          setTimeout(step, cfg.charDelay);
        } else {
          if (commit) {
            el.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, key: "Enter", keyCode: 13, which: 13 }));
            el.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true, key: "Enter", keyCode: 13, which: 13 }));
          }
          el.dispatchEvent(new Event("change", { bubbles: true }));
          if (commit) { el.dispatchEvent(new FocusEvent("blur", { bubbles: true })); try { el.blur(); } catch (e) {} }
          resolve();
        }
      }
      step();
    });
  }

  function codeFieldFor(input) {
    var sel = input.getAttribute("data-mira-icpc-target");
    if (sel) { var t = document.querySelector(sel); if (t) return t; }
    var grp = input.closest(".eval-icpc-group");
    if (grp) { var ic = grp.querySelector(".icpc input, .soep-icpc input, input[placeholder='ICPC Code']"); if (ic) return ic; }
    var scope = input.closest("[data-mira-episode],tr,.episode-row,.form-row") || input.parentElement;
    if (scope) { var c = scope.querySelector("[data-mira-icpc],.episode-icpc"); if (c) return c; }
    return null;
  }

  function injectCss() {
    if (document.getElementById("mira-ac-css")) return;
    var s = document.createElement("style");
    s.id = "mira-ac-css";
    s.textContent =
      ".mira-ac{position:absolute;z-index:99999;background:#fff;border:1px solid #c7d2df;border-radius:8px;" +
      "box-shadow:0 8px 28px rgba(16,42,67,.18);max-height:340px;overflow:auto;min-width:340px;font:13px/1.35 'Segoe UI',system-ui,sans-serif}" +
      ".mira-ac-item{display:flex;align-items:center;gap:10px;padding:8px 12px;cursor:pointer;border-bottom:1px solid #eef2f6}" +
      ".mira-ac-item:last-child{border-bottom:0}" +
      ".mira-ac-item.sel,.mira-ac-item:hover{background:#dce8f4}" +
      ".mira-ac-code{flex:0 0 auto;font-weight:700;color:#0e3a66;background:#eaf1f8;border-radius:6px;padding:2px 8px;min-width:58px;text-align:center;font-variant-numeric:tabular-nums}" +
      ".mira-ac-titel{flex:1;color:#1b2733}" +
      ".mira-ac-ex{color:#9aa7b4;font-weight:400}" +
      ".mira-ac-empty{padding:10px 12px;color:#6b7b8c}" +
      ".mira-ac-foot{padding:6px 12px;color:#8aa0b4;font-size:11px;border-top:1px solid #eef2f6;background:#fafcfe}";
    document.head.appendChild(s);
  }

  function attach(input) {
    if (input.__miraAc) return;
    input.__miraAc = true;
    input.setAttribute("autocomplete", "off");

    var box = null, items = [], idx = -1, suppress = false;

    function close() { if (box) { box.remove(); box = null; } items = []; idx = -1; }

    function place() {
      if (!box) return;
      var r = input.getBoundingClientRect();
      box.style.left = (window.scrollX + r.left) + "px";
      box.style.top = (window.scrollY + r.bottom + 2) + "px";
      box.style.minWidth = Math.max(340, r.width) + "px";
    }

    function render(list) {
      close();
      box = document.createElement("div");
      box.className = "mira-ac";
      if (!list.length) {
        box.innerHTML = '<div class="mira-ac-empty">Geen ICPC-treffer</div>';
      } else {
        list.forEach(function (it, i) {
          var row = document.createElement("div");
          row.className = "mira-ac-item" + (i === 0 ? " sel" : "");
          row.innerHTML = '<span class="mira-ac-code"></span><span class="mira-ac-titel"></span>';
          row.querySelector(".mira-ac-code").textContent = it.code;
          fillTitel(row.querySelector(".mira-ac-titel"), it.titel);
          row.addEventListener("mousedown", function (e) { e.preventDefault(); choose(it); });
          box.appendChild(row);
        });
        idx = 0;
      }
      var foot = document.createElement("div");
      foot.className = "mira-ac-foot";
      foot.textContent = "ICPC — NHG-tabel 24 (v10)";
      box.appendChild(foot);
      document.body.appendChild(box);
      items = list;
      place();
    }

    function choose(it) {
      close();
      suppress = true;                       // voorkom heropenen tijdens programmatisch typen
      var cf = codeFieldFor(input);
      var chain = Promise.resolve();
      if (cfg.setEvaluatie) chain = chain.then(function () { return typeReal(input, cleanTitel(it.titel), false); });
      if (cf) chain = chain.then(function () { return typeReal(cf, it.code, true); });
      chain.then(function () {
        suppress = false;
        input.dispatchEvent(new CustomEvent("mira:icpc", { bubbles: true, detail: it }));
      });
    }

    function update() {
      if (suppress) return;
      var q = input.value;
      if (q.trim().length < cfg.minChars) { close(); return; }
      render(window.MiraICPC.search(q, 8));
    }

    function move(d) {
      if (!box || !items.length) return;
      var rows = box.querySelectorAll(".mira-ac-item");
      if (!rows.length) return;
      rows[idx] && rows[idx].classList.remove("sel");
      idx = (idx + d + rows.length) % rows.length;
      rows[idx].classList.add("sel");
      rows[idx].scrollIntoView({ block: "nearest" });
    }

    input.addEventListener("input", update);
    input.addEventListener("focus", update);
    input.addEventListener("keydown", function (e) {
      if (!box) return;
      if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
      else if (e.key === "Enter") { if (items[idx]) { e.preventDefault(); choose(items[idx]); } }
      else if (e.key === "Escape") { close(); }
    });
    input.addEventListener("blur", function () { setTimeout(close, 150); });
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
  }

  function scan(root) { (root || document).querySelectorAll(TITLE_SELECTORS.join(",")).forEach(attach); }

  function run() {
    injectCss();
    scan(document);
    new MutationObserver(function (muts) {
      muts.forEach(function (m) { m.addedNodes && m.addedNodes.forEach(function (n) { if (n.nodeType === 1) scan(n); }); });
    }).observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();

  window.MiraEpisodeICPC = { attach: attach, scan: scan, cfg: cfg };
})();
