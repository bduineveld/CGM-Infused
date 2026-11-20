/* Mira Infused - instellingenpaneel in het dossier (Shadow DOM, CGM-CSS-vrij).
 * Geopend via window.MiraSettings.open() (de snelbalk roept dit via CDP aan als er een
 * dossier-browser open staat). Slaat op in localStorage 'miraSettings':
 *   { iconMode:'none'|'headers'|'all', favAlways:bool, phrases:{trigger:tekst} }
 * Menu-iconen worden meteen opnieuw toegepast via window.MiraInfused.decorate().
 */
(function () {
  "use strict";
  var KEY = "miraSettings";

  function readSettings() {
    var s = { iconMode: "none", favAlways: true, phrases: {} };
    try { var raw = localStorage.getItem(KEY); if (raw) { var o = JSON.parse(raw);
      if (o && typeof o === "object") {
        if (o.iconMode === "none" || o.iconMode === "headers" || o.iconMode === "all") s.iconMode = o.iconMode;
        if (typeof o.favAlways === "boolean") s.favAlways = o.favAlways;
        if (o.phrases && typeof o.phrases === "object") s.phrases = o.phrases;
      } } } catch (e) {}
    return s;
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var CSS =
    ":host{position:fixed !important;inset:0 !important;z-index:2147483647 !important}" +
    "*{box-sizing:border-box;font-family:'Segoe UI',system-ui,-apple-system,sans-serif}" +
    ".overlay{position:fixed;inset:0;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center}" +
    ".box{background:#fff;max-width:620px;width:94vw;max-height:88vh;overflow:auto;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.4)}" +
    ".head{background:#123a5e;color:#eaf2fb;padding:11px 16px;border-radius:10px 10px 0 0;font-weight:600;font-size:14px}" +
    ".body{padding:14px 16px}" +
    "h3{margin:0 0 8px;font-size:13px;color:#123a5e}" +
    ".sec{margin-bottom:18px}" +
    ".opt{display:flex;align-items:center;gap:8px;padding:4px 0;font-size:13px;color:#1b2733;cursor:pointer}" +
    ".opt input{width:16px;height:16px;margin:0;accent-color:#1c5285}" +
    ".hint{color:#5a6b7b;font-size:11px;margin:2px 0 0 24px}" +
    ".divider{height:1px;background:#e4ebf2;margin:14px 0}" +
    ".prow{display:flex;gap:8px;align-items:flex-start;margin-bottom:8px}" +
    ".prow .trig{width:92px;flex:none;font:13px 'Segoe UI';border:1px solid #cdd8e3;border-radius:6px;padding:6px 8px;color:#123a5e;font-weight:600}" +
    ".prow textarea{flex:1;min-height:40px;font:13px/1.4 'Segoe UI';border:1px solid #cdd8e3;border-radius:6px;padding:6px 8px;resize:vertical;color:#1b2733}" +
    ".prow .del{flex:none;border:1px solid #cdd8e3;background:#f6f8fb;border-radius:6px;width:30px;cursor:pointer;color:#7a2e3a;font-size:15px}" +
    ".prow .del:hover{background:#f0d7dc}" +
    "input:focus,textarea:focus{outline:none;border-color:#1c5285;box-shadow:0 0 0 2px rgba(28,82,133,.15)}" +
    ".addbtn{border:1px dashed #9bb0c6;background:#fff;color:#2c4868;border-radius:6px;padding:6px 12px;cursor:pointer;font:13px 'Segoe UI'}" +
    ".addbtn:hover{background:#eef3f8}" +
    ".foot{display:flex;justify-content:flex-end;gap:10px;margin-top:16px}" +
    ".btn{padding:8px 16px;border-radius:6px;cursor:pointer;font:13px 'Segoe UI';font-weight:600}" +
    ".cancel{background:#eef2f6;border:1.5px solid #9bb0c6;color:#2c4868}" +
    ".cancel:hover{background:#e0e7ef}" +
    ".ok{background:#1c5285;border:1.5px solid #1c5285;color:#fff}" +
    ".ok:hover{background:#17446e}";

  function close() { var m = document.getElementById("mira-settings-modal"); if (m) m.remove(); }

  function phraseRowHtml(trig, text) {
    return '<div class="prow"><input class="trig" placeholder="$trigger" value="' + esc(trig) + '">' +
      '<textarea>' + esc(text) + '</textarea>' +
      '<button class="del" title="Verwijderen" type="button">×</button></div>';
  }

  function open() {
    close();
    var st = readSettings();
    var curPhrases = {};
    try { if (window.MiraPhrases && window.MiraPhrases.list) curPhrases = window.MiraPhrases.list(); } catch (e) {}
    if (st.phrases && Object.keys(st.phrases).length) curPhrases = st.phrases;   // eigen set wint in de editor
    var rows = Object.keys(curPhrases).map(function (k) { return phraseRowHtml(k, curPhrases[k]); }).join("");

    var ov = document.createElement("div");
    ov.id = "mira-settings-modal";
    var sh = ov.attachShadow ? ov.attachShadow({ mode: "open" }) : ov;
    function chk(v) { return st.iconMode === v ? " checked" : ""; }
    sh.innerHTML = "<style>" + CSS + "</style>" +
      '<div class="overlay"><div class="box">' +
      '<div class="head">CGM Infused - instellingen</div>' +
      '<div class="body">' +
        '<div class="sec"><h3>Menu-iconen</h3>' +
          '<label class="opt"><input type="radio" name="im" value="none"' + chk("none") + '> Alleen favorieten</label>' +
          '<div class="hint">De items in de native Favorieten-sectie.</div>' +
          '<label class="opt"><input type="radio" name="im" value="headers"' + chk("headers") + '> Alleen hoofdmenu-items (koppen)</label>' +
          '<label class="opt"><input type="radio" name="im" value="all"' + chk("all") + '> Alle items (koppen + submenu)</label>' +
          '<label class="opt" style="margin-top:8px"><input type="checkbox" id="favchk"' + (st.favAlways ? " checked" : "") + '> Favorieten altijd met icoon</label>' +
        '</div>' +
        '<div class="divider"></div>' +
        '<div class="sec"><h3>Smart phrases</h3>' +
          '<div style="color:#5a6b7b;font-size:11px;margin:0 0 8px">Typ de trigger (bijv. $buik) + spatie/enter in een dossierveld; dat wordt de tekst.</div>' +
          '<div id="plist">' + rows + '</div>' +
          '<button class="addbtn" id="padd" type="button">+ Frase toevoegen</button>' +
        '</div>' +
        '<div class="foot"><button class="btn cancel" id="scancel" type="button">Annuleren</button>' +
        '<button class="btn ok" id="ssave" type="button">Opslaan</button></div>' +
      '</div></div></div>';

    var overlay = sh.querySelector(".overlay");
    if (overlay) overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
    sh.querySelector("#padd").addEventListener("click", function () {
      var d = document.createElement("div"); d.innerHTML = phraseRowHtml("", "");
      sh.querySelector("#plist").appendChild(d.firstChild);
    });
    sh.querySelector("#plist").addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest(".del"); if (b) b.closest(".prow").remove();
    });
    sh.querySelector("#scancel").addEventListener("click", close);
    sh.querySelector("#ssave").addEventListener("click", function () {
      var mode = "none"; var mr = sh.querySelector('input[name="im"]:checked'); if (mr) mode = mr.value;
      var favAlways = !!sh.querySelector("#favchk").checked;
      var phrases = {};
      sh.querySelectorAll(".prow").forEach(function (row) {
        var t = (row.querySelector(".trig").value || "").trim().toLowerCase().replace(/^\$/, "");
        var v = (row.querySelector("textarea").value || "").trim();
        if (t && v) phrases[t] = v;
      });
      try { localStorage.setItem(KEY, JSON.stringify({ iconMode: mode, favAlways: favAlways, phrases: phrases })); } catch (e) {}
      try { if (window.MiraInfused && window.MiraInfused.decorate) window.MiraInfused.decorate(document); } catch (e) {}
      close();
    });
    document.body.appendChild(ov);
  }

  window.MiraSettings = { open: open };
})();
