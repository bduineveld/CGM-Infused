/* Mira Infused - "Brieven & documenten"-snelkoppeling in het dossier-linkermenu.
 * Voegt in de secties Favorieten en Dossier een item toe dat de bestaande
 * knop "Brief aanmaken (F6)" aanklikt (betrouwbaarder dan een synthetisch F6-event).
 * Zelfherstellend: wordt opnieuw toegevoegd als Angular het menu herrendert. */
(function () {
  "use strict";
  function norm(s) { return (s || "").replace(/\s+/g, " ").trim().toLowerCase(); }

  function findF6Button() {
    var cands = [].slice.call(document.querySelectorAll("button, .dropdown-item"))
      .filter(function (b) { return /brief aanmaken|\(f6\)/i.test(b.textContent); });
    var vis = cands.filter(function (b) { return b.offsetParent !== null; });
    return vis[0] || cands[0] || null;
  }

  function makeItem() {
    var ul = document.createElement("ul");
    ul.className = "ng-star-inserted";
    ul.setAttribute("data-mira-brieven", "1");
    var li = document.createElement("li");
    var ICONS = (window.MiraInfused && window.MiraInfused.ICONS) || {};
    if (ICONS.documenten) {
      var img = document.createElement("img");
      img.src = ICONS.documenten; img.className = "mira-ico"; img.setAttribute("aria-hidden", "true");
      li.appendChild(img);
      li.setAttribute("data-mira-icon", "1");
    }
    li.appendChild(document.createTextNode("Brieven & documenten"));
    li.style.cursor = "pointer";
    li.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation();
      var b = findF6Button();
      if (b) b.click();
    });
    ul.appendChild(li);
    return ul;
  }

  function addTo(kop) {
    var groups = document.querySelectorAll("cgm-nl-navbargroup");
    for (var i = 0; i < groups.length; i++) {
      var head = groups[i].querySelector(".submenu");
      if (!head || norm(head.textContent) !== kop) continue;
      var list = groups[i].querySelector(".submenu-list");
      if (!list || list.querySelector("[data-mira-brieven]")) continue;
      var item = makeItem();
      // plaats direct na "Brieven + uitslagen" (logische plek bij de brieven); anders onderaan
      var ref = null, kids = [].slice.call(list.children).filter(function (c) { return c.tagName === "UL"; });
      for (var k = 0; k < kids.length; k++) {
        if (kids[k].hasAttribute("data-mira-brieven")) continue;
        var li = kids[k].querySelector("li");
        if (li && /brieven|correspond/i.test(li.textContent)) { ref = kids[k]; break; }
      }
      if (ref) ref.parentNode.insertBefore(item, ref.nextSibling); else list.appendChild(item);
    }
  }

  function run() { addTo("favorieten"); addTo("dossier"); }

  if (document.readyState !== "loading") run(); else document.addEventListener("DOMContentLoaded", run);
  new MutationObserver(function () { run(); }).observe(document.documentElement, { childList: true, subtree: true });
  window.MiraBrieven = { run: run, findF6Button: findF6Button };
})();
