/* Mira Infused — Woonverband als menu-item in het dossier
 * -------------------------------------------------------
 * Woonverband is een BESTAANDE Mira-functie (medebewoners op het adres), nu alleen
 * via de agenda te openen. Dit script voegt 'Woonverband' toe als item in de dossier-
 * navbar (Angular) en opent bij klik dezelfde popup als de agenda.
 *
 * ECHTE DOM (afgelezen 2026-11-13):
 *   .cgm-navbar > cgm-nl-navbargroup > (.submenu  +  .submenu-list > ul.ng-star-inserted > li)
 *   De sectiekop staat in .submenu; elk menu-item is een <li> in een eigen <ul>.
 *
 * ECHTE AANROEP (uit decompilatie): elke WebView2-pagina heeft host-object
 *   navigationBindingAsync (NavigationProxy) met NavigateTo(pageName,dataJson) + GetNavParams().
 *   → klik doet:  const d = await bridge.GetNavParams();
 *                 await bridge.NavigateTo("MP01Woonverband.tn", d);
 *   Dat is exact wat de agenda doet (ShowPatientHousing → NavigateToModalPopup). Geen
 *   wijziging aan ondertekende assemblies.
 *
 * Nog te bevestigen op de echte client: of MP01Woonverband extra velden in data wil
 * (de agenda zet een SelectOnly-vlag) bovenop de huidige patiëntcontext.
 */
(function () {
  "use strict";

  var cfg = {
    pageName: "MP01Woonverband.tn",
    label: "Woonverband",
    sections: ["Favorieten", "Dossier"],   // secties waarin het item komt (kop-tekst, hoofdletterongevoelig)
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
    if (document.querySelector(".mira-wvb-overlay")) return;
    var ov = document.createElement("div");
    ov.className = "mira-wvb-overlay";
    ov.innerHTML =
      '<div class="mira-wvb-modal">' +
      '  <div class="mira-wvb-head"><span class="ic">🏠</span> Woonverband — medebewoners op dit adres' +
      '    <button class="mira-wvb-x" title="Sluiten">&times;</button></div>' +
      '  <div class="mira-wvb-sub">Demo — in de echte client opent hier <code>MP01Woonverband.tn</code> (dezelfde popup als de agenda).</div>' +
      '  <ul class="mira-wvb-list">' +
      '    <li><b>Jansen, Jan de</b> — 01-01-1970 (M) <span class="tag">patiënt</span></li>' +
      '    <li><b>Jansen-Bakker, Marie</b> — 14-03-1972 (V) <span class="tag">partner</span></li>' +
      '    <li><b>Jansen, Tim</b> — 09-08-2008 (M) <span class="tag">kind</span></li>' +
      '  </ul>' +
      '  <div class="mira-wvb-foot">Straat 1, 1234 AB — tel. 010-1234567</div>' +
      '</div>';
    function close() { ov.remove(); }
    ov.addEventListener("mousedown", function (e) { if (e.target === ov) close(); });
    ov.querySelector(".mira-wvb-x").addEventListener("click", close);
    document.body.appendChild(ov);
  }

  async function onClick(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    var bridge = getBridge();
    if (bridge && typeof bridge.NavigateTo === "function") {
      try { await openReal(bridge); }
      catch (err) { console.error("[MiraInfused] woonverband-aanroep mislukt:", err); }
    } else {
      openDemo();
    }
  }

  function injectCss() {
    if (document.getElementById("mira-wvb-css")) return;
    var s = document.createElement("style");
    s.id = "mira-wvb-css";
    s.textContent =
      "li[data-mira-woonverband]{cursor:pointer}" +
      ".mira-wvb-overlay{position:fixed;inset:0;background:rgba(10,24,40,.38);z-index:100000;display:grid;place-items:center}" +
      ".mira-wvb-modal{width:min(460px,92vw);background:#fff;border-radius:10px;box-shadow:0 24px 70px rgba(0,0,0,.35);overflow:hidden;font:14px 'Segoe UI',system-ui,sans-serif}" +
      ".mira-wvb-head{display:flex;align-items:center;gap:8px;background:#123a5e;color:#fff;padding:12px 16px;font-weight:600}" +
      ".mira-wvb-head .mira-wvb-x{margin-left:auto;background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}" +
      ".mira-wvb-sub{padding:10px 16px;color:#5b6b7b;font-size:12px;background:#f3f8fc;border-bottom:1px solid #e3ecf4}" +
      ".mira-wvb-list{list-style:none;margin:0;padding:6px 0}" +
      ".mira-wvb-list li{padding:9px 16px;border-bottom:1px solid #eef2f6}" +
      ".mira-wvb-list li:last-child{border-bottom:0}" +
      ".mira-wvb-list .tag{float:right;font-size:11px;color:#0e3a66;background:#eaf1f8;border-radius:10px;padding:1px 9px}" +
      ".mira-wvb-foot{padding:10px 16px;color:#44566a;font-size:12px;background:#fafcfe;border-top:1px solid #eef2f6}";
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
    if (group.querySelector("li[data-mira-woonverband]")) return;  // al in deze sectie
    var list = group.querySelector(cfg.listSelector);
    if (!list) return;
    var ul = document.createElement("ul");
    ul.className = "ng-star-inserted mira-wvb-ul";
    var li = document.createElement("li");
    li.textContent = cfg.label;
    li.setAttribute("data-mira-woonverband", "1");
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

  window.MiraWoonverband = { cfg: cfg, ensureItem: ensureItem, openDemo: openDemo };
})();
