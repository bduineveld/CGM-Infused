/* Mira Infused — Afspraken (agenda) als menu-item in de dossier-favorieten
 * ------------------------------------------------------------------------
 * Het afspraken-/agenda-scherm van Mira is pagina MP01DagAgenda.tn. In de hoofd-client
 * opent de snelbalk dit al via UI Automation (knop 'Agenda'). Dit script zet dezelfde
 * bestemming als klikbaar item in de dossier-navbar, standaard in de sectie 'Favorieten',
 * zodat je vanuit een open dossier met één klik de agenda opent.
 *
 * MECHANISME (zelfde host-bridge als Woonverband, zie mira-woonverband.js):
 *   elke WebView2-pagina heeft host-object navigationBindingAsync (NavigationProxy) met
 *   NavigateTo(pageName, dataJson) + GetNavParams(). De bestaande navbar-items (Journaal,
 *   Episodes, ...) lopen via precies deze bridge; wij hergebruiken hem met de agenda-pagina.
 *     const d = await bridge.GetNavParams();
 *     await bridge.NavigateTo("MP01DagAgenda.tn", d);
 *   Geen wijziging aan ondertekende assemblies.
 *
 * NOG TE BEVESTIGEN op de echte client: de agenda is (anders dan Woonverband) geen modale
 * popup maar een volwaardige pagina. Of NavigateTo hem net zo opent als de Agenda-knop in
 * de snelbalk, moet één keer live getest worden. Zonder host-bridge valt het terug op demo.
 */
(function () {
  "use strict";

  var cfg = {
    pageName: "MP01DagAgenda.tn",
    label: "Afspraken",
    sections: ["Favorieten"],              // sectie(s) waarin het item komt (kop-tekst, hoofdletterongevoelig)
    navbarSelector: ".cgm-navbar",
    groupSelector: "cgm-nl-navbargroup",
    headerSelector: ".submenu",
    listSelector: ".submenu-list"
  };

  function getBridge() {
    try {
      return (window.chrome && window.chrome.webview && window.chrome.webview.hostObjects &&
              window.chrome.webview.hostObjects.navigationBindingAsync) || null;
    } catch (e) { return null; }
  }

  async function openReal(bridge) {
    var data = "{}";
    try { data = await bridge.GetNavParams(); } catch (e) {}
    return await bridge.NavigateTo(cfg.pageName, data);
  }

  function openDemo() {
    if (document.querySelector(".mira-afs-overlay")) return;
    var ov = document.createElement("div");
    ov.className = "mira-afs-overlay";
    ov.innerHTML =
      '<div class="mira-afs-modal">' +
      '  <div class="mira-afs-head"><span class="ic">📅</span> Afspraken — agenda' +
      '    <button class="mira-afs-x" title="Sluiten">&times;</button></div>' +
      '  <div class="mira-afs-sub">Demo — in de echte client opent hier <code>MP01Dag' +
      'Agenda.tn</code> (dezelfde pagina als de Agenda-knop in de snelbalk).</div>' +
      '</div>';
    function close() { ov.remove(); }
    ov.addEventListener("mousedown", function (e) { if (e.target === ov) close(); });
    ov.querySelector(".mira-afs-x").addEventListener("click", close);
    document.body.appendChild(ov);
  }

  async function onClick(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    var bridge = getBridge();
    if (bridge && typeof bridge.NavigateTo === "function") {
      try { await openReal(bridge); }
      catch (err) { console.error("[MiraInfused] afspraken-aanroep mislukt:", err); }
    } else {
      openDemo();
    }
  }

  function injectCss() {
    if (document.getElementById("mira-afs-css")) return;
    var s = document.createElement("style");
    s.id = "mira-afs-css";
    s.textContent =
      "li[data-mira-afspraken]{cursor:pointer}" +
      ".mira-afs-overlay{position:fixed;inset:0;background:rgba(10,24,40,.38);z-index:100000;display:grid;place-items:center}" +
      ".mira-afs-modal{width:min(460px,92vw);background:#fff;border-radius:10px;box-shadow:0 24px 70px rgba(0,0,0,.35);overflow:hidden;font:14px 'Segoe UI',system-ui,sans-serif}" +
      ".mira-afs-head{display:flex;align-items:center;gap:8px;background:#123a5e;color:#fff;padding:12px 16px;font-weight:600}" +
      ".mira-afs-head .mira-afs-x{margin-left:auto;background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}" +
      ".mira-afs-sub{padding:12px 16px;color:#5b6b7b;font-size:12px;background:#f3f8fc}";
    document.head.appendChild(s);
  }

  // zoek de navbar-groep met de gewenste sectiekop
  function findGroup(section) {
    var navs = document.querySelectorAll(cfg.navbarSelector + " " + cfg.groupSelector);
    for (var i = 0; i < navs.length; i++) {
      var head = navs[i].querySelector(cfg.headerSelector);
      if (head && head.textContent.trim().toLowerCase().indexOf(section.toLowerCase()) !== -1) return navs[i];
    }
    return null;
  }

  function addToSection(section) {
    var group = findGroup(section);
    if (!group) return;
    if (group.querySelector("li[data-mira-afspraken]")) return;  // al in deze sectie
    var list = group.querySelector(cfg.listSelector);
    if (!list) return;
    var ul = document.createElement("ul");
    ul.className = "ng-star-inserted mira-afs-ul";
    var li = document.createElement("li");
    li.textContent = cfg.label;
    li.setAttribute("data-mira-afspraken", "1");
    li.addEventListener("click", onClick);
    ul.appendChild(li);
    list.appendChild(ul);
  }

  function ensureItem() {
    cfg.sections.forEach(addToSection);
  }

  function run() {
    injectCss();
    ensureItem();
    // de Angular-navbar wordt herrenderd bij patiëntwissel → opnieuw invoegen
    new MutationObserver(function () { ensureItem(); })
      .observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();

  window.MiraAfspraken = { cfg: cfg, ensureItem: ensureItem, openDemo: openDemo };
})();
