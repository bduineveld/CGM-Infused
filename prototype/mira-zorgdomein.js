/* Mira Infused — ZorgDomein als uitklap-menu in het dossier
 * ---------------------------------------------------------
 * Voegt 'ZorgDomein' toe aan de dossier-navbar (secties Portalen + Favorieten), met icoon.
 * Hover (zonder klik) → submenu rechts met formulier-snelkoppelingen.
 *
 * - Klik op 'ZorgDomein' zelf  → gewoon ZorgDomein openen.
 * - Klik op een formulier (Lab/Kweek/Echo/Röntgen/…) → ZorgDomein openen én de gekozen
 *   form klaarzetten op de CGM-brug (POST /zd-open). De aparte browserextensie
 *   'Zorgdomein Infused' haalt dat op (GET /zd-open) en navigeert na SSO naar het formulier.
 *
 * De keuzelijst komt uit Zorgdomein Infused (die POST't zijn links naar de brug → /zd-links);
 * zolang dat er niet is, tonen we de standaard-testkopjes hieronder. De brug dient als
 * tijdelijke opslag/relais tussen Mira (desktop) en de browserextensie — net als bij Tandem.
 * Mira zelf opent Portalen via Mira's host-object NavigateTo; de knop 'Open ZorgDomein' in dat
 * (klassieke IE-)scherm wordt door de brug aangeklikt. Geen patiëntdata verlaat de pc.
 */
(function () {
  "use strict";

  var cfg = {
    pageName: "MP03Portalen.tn",
    portalCmd: "cmdZorgDomein",
    label: "ZorgDomein",
    bridgeBase: "http://127.0.0.1:8765",
    sections: ["Portalen", "Favorieten"],
    navbarSelector: ".cgm-navbar",
    groupSelector: "cgm-nl-navbargroup",
    headerSelector: ".submenu",
    listSelector: ".submenu-list",
    // testkopjes zolang Zorgdomein Infused nog geen links naar de brug pusht (zonder inhoud)
    defaultItems: [
      { id: "lab",     label: "Lab" },
      { id: "kweek",   label: "Kweek" },
      { id: "echo",    label: "Echo" },
      { id: "rontgen", label: "Röntgen" }
    ]
  };

  // ZorgDomein-icoon (eigen asset van Bart, 1:1 voor nette uitlijning), inline met
  // fill:currentColor zodat het exact de kleur van de andere menu-icoontjes aanneemt.
  var ICON = '<svg class="mira-zd-icsvg" viewBox="0 0 20.427001 20.427001" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<g transform="translate(-193.675,-118.00417)" fill="currentColor">' +
    '<path d="m 202.3331,118.00417 c -2.8231,0 -5.11183,2.28645 -5.11183,5.10718 0,2.82046 2.28873,5.10615 5.11183,5.10615 2.8231,0 5.11184,-2.28569 5.11184,-5.10615 0,-2.82046 -2.289,-5.10718 -5.11184,-5.10718 z m 0,1.12345 c 2.20186,0 3.98736,1.78372 3.98736,3.98373 0,2.20001 -1.7855,3.98322 -3.98736,3.98322 -2.20213,0 -3.98735,-1.78321 -3.98735,-3.98322 0,-2.20001 1.78522,-3.98373 3.98735,-3.98373 z m 1.99368,12.56254 c -1.86346,0 -3.37395,1.50951 -3.37395,3.37085 0,1.86134 1.51049,3.36982 3.37395,3.36982 1.86293,0 3.37344,-1.50848 3.37344,-3.36982 0,-1.86134 -1.51051,-3.37085 -3.37344,-3.37085 z m 0,1.11672 c 1.24381,0 2.25258,1.00776 2.25258,2.25051 0,1.24275 -1.00877,2.24999 -2.25258,2.24999 -1.24434,0 -2.25258,-1.00724 -2.25258,-2.24999 0,-1.24275 1.00824,-2.25051 2.25258,-2.25051 z"/>' +
    '<path d="m 207.48843,131.39447 c -1.07262,0 -1.94257,-0.86889 -1.94257,-1.94072 0,-1.07156 0.86995,-1.94046 1.94257,-1.94046 1.07262,0 1.94283,0.86863 1.94283,1.94046 0,1.07156 -0.87021,1.94072 -1.94283,1.94072 z m 0,-5.00513 c -1.69413,0 -3.06732,1.37187 -3.06732,3.06388 0,1.69227 1.37319,3.0644 3.06732,3.0644 1.69412,0 3.06731,-1.37213 3.06731,-3.06414 0,-1.69227 -1.37319,-3.06387 -3.06731,-3.06387 z"/>' +
    '</g></svg>';

  function getBridge() {
    try {
      return (window.chrome && window.chrome.webview && window.chrome.webview.hostObjects &&
              window.chrome.webview.hostObjects.navigationBindingAsync) || null;
    } catch (e) { return null; }
  }

  // ZorgDomein openen; met formId wordt die form klaargezet voor Zorgdomein Infused.
  async function launchZorgDomein(formId) {
    if (formId) {
      try {
        fetch(cfg.bridgeBase + "/zd-open", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ form: formId })
        }).catch(function () {});
      } catch (_) {}
    }
    // brug klikt 'Open ZorgDomein' zodra Portalen open is
    try { fetch(cfg.bridgeBase + "/portal?cmd=" + encodeURIComponent(cfg.portalCmd)).catch(function () {}); } catch (_) {}
    // Portalen natively openen met patiëntcontext
    var bridge = getBridge();
    if (bridge && typeof bridge.NavigateTo === "function") {
      try {
        var data = "{}";
        try { data = await bridge.GetNavParams(); } catch (_) {}
        await bridge.NavigateTo(cfg.pageName, data);
      } catch (err) { console.error("[MiraInfused] ZorgDomein NavigateTo mislukt:", err); }
    } else {
      console.log("[MiraInfused] ZorgDomein: geen host-object (demo/omgeving zonder Mira)");
    }
  }

  // ---- flyout (één gedeeld element, fixed gepositioneerd zodat de navbar het niet afknipt) ----
  var flyout = null, hideTimer = null;
  var items = cfg.defaultItems.slice();

  function ensureFlyout() {
    if (flyout) return flyout;
    flyout = document.createElement("div");
    flyout.className = "mira-zd-flyout";
    flyout.addEventListener("mouseenter", function () { if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; } });
    flyout.addEventListener("mouseleave", scheduleHide);
    document.body.appendChild(flyout);
    return flyout;
  }
  function renderItems() {
    var f = ensureFlyout(); f.innerHTML = "";
    items.forEach(function (it) {
      var row = document.createElement("div");
      row.className = "mira-zd-item";
      row.textContent = it.label;
      row.addEventListener("click", function (e) {
        e.preventDefault(); e.stopPropagation(); hideFlyout(); launchZorgDomein(it.id);
      });
      f.appendChild(row);
    });
  }
  function showFlyoutAt(li) {
    renderItems();
    var r = li.getBoundingClientRect();
    flyout.style.left = (r.right - 2) + "px";
    flyout.style.top = r.top + "px";
    flyout.classList.add("open");
  }
  function scheduleHide() { if (hideTimer) clearTimeout(hideTimer); hideTimer = setTimeout(hideFlyout, 200); }
  function hideFlyout() { if (flyout) flyout.classList.remove("open"); if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; } }

  // keuzelijst uit Zorgdomein Infused (via de brug) ophalen; anders standaard-testkopjes
  function loadLinks() {
    try {
      fetch(cfg.bridgeBase + "/zd-links").then(function (r) { return r.json(); }).then(function (list) {
        if (Array.isArray(list) && list.length) {
          // Zorgdomein Infused pusht links als {name, link (ZD-pad), episodelijstNodig}.
          // id = het pad (dat posten we naar /zd-open), label = de naam.
          items = list.map(function (x) {
            return { id: (x.link || x.id || ""), label: (x.name || x.label || String(x)) };
          });
        }
      }).catch(function () {});
    } catch (_) {}
  }

  function injectCss() {
    if (document.getElementById("mira-zd-css")) return;
    var s = document.createElement("style");
    s.id = "mira-zd-css";
    s.textContent =
      "li[data-mira-zorgdomein]{cursor:pointer;display:flex;align-items:center;gap:7px}" +
      "li[data-mira-zorgdomein] .mira-zd-ic{display:inline-flex;flex:0 0 auto}" +
      "li[data-mira-zorgdomein] .mira-zd-icsvg{height:16px;width:16px;display:block}" +
      "li[data-mira-zorgdomein] .mira-zd-lbl{flex:1 1 auto}" +
      "li[data-mira-zorgdomein] .mira-zd-arrow{flex:0 0 auto;opacity:.55;font-size:11px}" +
      ".mira-zd-flyout{position:fixed;display:none;z-index:100001;min-width:170px;background:#fff;" +
      "border:1px solid #d6e0ea;border-radius:8px;box-shadow:0 14px 40px rgba(10,24,40,.22);" +
      "padding:5px 0;font:13px 'Segoe UI',system-ui,sans-serif;color:#15314c}" +
      ".mira-zd-flyout.open{display:block}" +
      ".mira-zd-flyout .mira-zd-item{padding:7px 14px;cursor:pointer;white-space:nowrap}" +
      ".mira-zd-flyout .mira-zd-item:hover{background:#eaf5f3;color:#06645b}";
    document.head.appendChild(s);
  }

  function findGroup(section) {
    var navs = document.querySelectorAll(cfg.navbarSelector + " " + cfg.groupSelector);
    for (var i = 0; i < navs.length; i++) {
      var head = navs[i].querySelector(cfg.headerSelector);
      if (head && head.textContent.trim().toLowerCase().indexOf(section.toLowerCase()) !== -1) return navs[i];
    }
    return null;
  }

  function makeLi() {
    var li = document.createElement("li");
    li.setAttribute("data-mira-zorgdomein", "1");
    li.innerHTML = '<span class="mira-zd-ic">' + ICON + '</span>' +
                   '<span class="mira-zd-lbl">' + cfg.label + '</span>' +
                   '<span class="mira-zd-arrow">▸</span>';
    li.addEventListener("mouseenter", function () {
      if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
      showFlyoutAt(li);
    });
    li.addEventListener("mouseleave", scheduleHide);
    li.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation(); hideFlyout(); launchZorgDomein("");
    });
    return li;
  }

  function addToSection(section) {
    var group = findGroup(section);
    if (!group) return;
    if (group.querySelector("li[data-mira-zorgdomein]")) return;  // al in deze sectie
    var list = group.querySelector(cfg.listSelector);
    if (!list) return;
    var ul = document.createElement("ul");
    ul.className = "ng-star-inserted mira-zd-ul";
    ul.appendChild(makeLi());
    list.appendChild(ul);
  }

  function ensureItem() { cfg.sections.forEach(addToSection); }

  function run() {
    injectCss();
    loadLinks();
    ensureItem();
    new MutationObserver(function () { ensureItem(); })
      .observe(document.documentElement, { childList: true, subtree: true });
    // verberg de flyout bij scrollen/klik elders
    window.addEventListener("scroll", hideFlyout, true);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();

  window.MiraZorgDomein = { cfg: cfg, ensureItem: ensureItem, launch: launchZorgDomein };
})();
