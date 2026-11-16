/* Mira Infused - Fase 2: "Overnemen uit Tandem" in het CGM-dossier.
 * Haalt het SOEP-verslag van de lokale brug (127.0.0.1:8765), toont een review-modal
 * en vult de 4 SOEP-velden (Subjectief/Objectief/Evaluatie/Plan) van het actieve deelcontact.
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
  function showReviewModal(soep) {
    closeModal();
    var ov = document.createElement("div");
    ov.id = "mira-tandem-modal";
    ov.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;font:13px/1.45 system-ui,sans-serif";
    var box = document.createElement("div");
    box.style.cssText = "background:#fff;max-width:640px;width:92%;max-height:86vh;overflow:auto;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.4)";
    var head = document.createElement("div");
    head.textContent = "Overnemen uit Tandem";
    head.style.cssText = "background:#123a5e;color:#eaf2fb;padding:10px 14px;border-radius:10px 10px 0 0;font-weight:600";
    box.appendChild(head);
    var body = document.createElement("div"); body.style.cssText = "padding:12px 14px";
    var inc = {};
    ["S", "O", "E", "P"].forEach(function (k) {
      var wrap = document.createElement("div"); wrap.style.cssText = "margin-bottom:10px";
      var lab = document.createElement("label"); lab.style.cssText = "display:flex;align-items:center;gap:8px;font-weight:600;color:#123a5e;margin-bottom:3px";
      var cb = document.createElement("input"); cb.type = "checkbox"; cb.checked = !!(soep[k] || "").trim(); inc[k] = cb;
      lab.appendChild(cb); lab.appendChild(document.createTextNode(LABELS[k]));
      var ta = document.createElement("textarea"); ta.value = soep[k] || ""; ta.setAttribute("data-k", k);
      ta.style.cssText = "width:100%;min-height:52px;box-sizing:border-box;border:1px solid #cdd8e3;border-radius:6px;padding:6px;font:inherit";
      wrap.appendChild(lab); wrap.appendChild(ta); body.appendChild(wrap);
    });
    var foot = document.createElement("div"); foot.style.cssText = "display:flex;justify-content:flex-end;gap:8px;margin-top:6px";
    var cancel = document.createElement("button"); cancel.type = "button"; cancel.textContent = "Annuleren";
    cancel.style.cssText = "padding:7px 12px;border:1px solid #cdd8e3;background:#f3f6f9;border-radius:6px;cursor:pointer";
    cancel.onclick = closeModal;
    var ok = document.createElement("button"); ok.type = "button"; ok.textContent = "Invullen";
    ok.style.cssText = "padding:7px 12px;border:0;background:#1c5285;color:#fff;border-radius:6px;cursor:pointer;font-weight:600";
    ok.onclick = function () {
      var edited = {}, included = {};
      box.querySelectorAll("textarea[data-k]").forEach(function (t) { edited[t.getAttribute("data-k")] = t.value; });
      ["S", "O", "E", "P"].forEach(function (k) { included[k] = inc[k].checked; });
      fillSoep(edited, included);
      closeModal();
    };
    foot.appendChild(cancel); foot.appendChild(ok); body.appendChild(foot);
    box.appendChild(body); ov.appendChild(box);
    ov.addEventListener("click", function (e) { if (e.target === ov) closeModal(); });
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

  // knop in het dossier (zelfherstellend), boven het SOEP-blok
  function addButton() {
    if (document.getElementById("mira-tandem-btn")) return;
    var f = soepFields();
    var anchor = f.S || f.O || f.E || f.P;
    if (!anchor) return;
    var host = anchor.closest(".encounter_middle_form_soep") || anchor.parentElement;
    if (!host || !host.parentElement) return;
    var btn = document.createElement("button");
    btn.id = "mira-tandem-btn"; btn.type = "button";
    btn.textContent = "⬇ Overnemen uit Tandem";
    btn.style.cssText = "margin:4px 0;padding:5px 10px;border:0;background:#123a5e;color:#eaf2fb;border-radius:6px;cursor:pointer;font:12px system-ui,sans-serif";
    btn.onclick = overnemen;
    host.parentElement.insertBefore(btn, host);
  }

  function run() { addButton(); }
  if (document.readyState !== "loading") run(); else document.addEventListener("DOMContentLoaded", run);
  new MutationObserver(function () { run(); }).observe(document.documentElement, { childList: true, subtree: true });
  window.MiraTandem = { overnemen: overnemen, fillSoep: fillSoep, fetchSoep: fetchSoep, soepFields: soepFields };
})();
