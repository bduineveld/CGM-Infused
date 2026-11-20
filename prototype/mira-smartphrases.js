/* Mira Infused - Smart phrases: typ een trigger (bv. $buik) + spatie/enter/tab in een
 * dossier-tekstveld -> wordt vervangen door de volledige tekst.
 * Standaardfrases staan hieronder; de injector kan ze overschrijven/uitbreiden via
 * window.MIRA_PHRASES (uit smartphrases.json). Triggerteken: $.
 */
(function () {
  "use strict";

  var DEFAULTS = {
    buik: "abd soepel, normale peristaltiek, wisselende tympanie, geen abnormale weerstanden",
    cor: "S1, S2, geen souffle",
    longen: "pulm VAG zonder bijgeluiden",
    ono: "isocore pupillen, LR+/+ OCM gb, symmetrisch gelaat, sensibiliteit symmetrisch intact, barré gb, romberg gb, koorddansersgang ongestoord, hakken/tenen gb, BPR+/+ KPR+/+ APR+/+ VZR plantairflexie bdz"
  };

  function phrases() {
    var out = {}, k;
    for (k in DEFAULTS) if (DEFAULTS.hasOwnProperty(k)) out[k.toLowerCase()] = DEFAULTS[k];
    var ext = window.MIRA_PHRASES;
    if (ext && typeof ext === "object") {
      for (k in ext) if (ext.hasOwnProperty(k) && typeof ext[k] === "string") out[String(k).toLowerCase().replace(/^\$/, "")] = ext[k];
    }
    return out;
  }

  // waarde zetten zodat Angular/React de wijziging oppikt
  function nativeSet(el, v) {
    var proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    var d = Object.getOwnPropertyDescriptor(proto, "value");
    if (d && d.set) d.set.call(el, v); else el.value = v;
  }

  function isTextField(el) {
    if (!el) return false;
    if (el.tagName === "TEXTAREA") return true;
    if (el.tagName === "INPUT") return /^(text|search|)$/i.test(el.type || "");
    return false;
  }

  var TRIGGER = /\$([A-Za-z0-9]+)$/;

  function onKeydown(e) {
    if (e.key !== " " && e.key !== "Enter" && e.key !== "Tab") return;
    var el = e.target;
    if (!isTextField(el)) return;
    var pos = el.selectionStart;
    if (pos == null || pos !== el.selectionEnd) return;      // alleen bij een enkele cursor
    var before = el.value.slice(0, pos);
    var m = before.match(TRIGGER);
    if (!m) return;
    var key = m[1].toLowerCase();
    var map = phrases();
    if (!map.hasOwnProperty(key)) return;                    // onbekende trigger: normaal typen
    e.preventDefault();
    var start = pos - m[0].length;
    var tail = (e.key === " ") ? " " : "";                   // spatie bewaren zodat je door kunt typen
    var repl = map[key] + tail;
    var after = el.value.slice(pos);
    nativeSet(el, el.value.slice(0, start) + repl + after);
    var caret = start + repl.length;
    try { el.setSelectionRange(caret, caret); } catch (_) {}
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }

  if (!window.__miraPhrasesBound) {
    document.addEventListener("keydown", onKeydown, true);   // capture: vóór de app
    window.__miraPhrasesBound = true;
  }
  window.MiraPhrases = { list: phrases, expand: function (k) { return phrases()[String(k).toLowerCase().replace(/^\$/, "")]; } };
})();
