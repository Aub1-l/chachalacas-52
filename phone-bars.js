/* Chachalacas 52, phones (PHONE-SPEC.md, section 4): the top bar (logo, ES | EN, Sections), the bottom bar (Book a visit) and the
   sections sheet. movil.html, and galeria.html, ubicacion.html and nosotros.html under 900 px (their links then point to movil.html).
   Builds its own markup; at 900 px and wider it does nothing (phone.css hides it if the window grows). Words: i18n.js.
   The bottom bar hides while the booking band is on screen, while a field has focus and while a full-screen layer is open
   (html.m-modal, set by phone.js and here; html.lb-on, the gallery's photo). */
(function () {
  "use strict";
  var root = document.documentElement, home = !!document.getElementById("m-home");
  if (root.classList.contains("m-frame") || (!home && !window.matchMedia("(max-width:899.98px)").matches)) { return; }
  var tr = window.t, mqRm = window.matchMedia("(prefers-reduced-motion:reduce)"), pre = home ? "" : "movil.html";
  var ROWS = [["inicio", "nav.home"], ["edificio", "m.nav.bld"], ["departamentos", "nav.apts"], ["amenidades", "m.nav.am"], ["ubicacion", "nav.loc"], ["galeria", "nav.gal"], ["nosotros", "nav.about"]];
  function T(k) { return '<span data-i18n="' + k + '">' + tr(k) + "</span>"; }
  function add(html, first) {   /* first: right after the skip link, so the bar comes first in Tab order */
    var d = document.createElement("div"), skip = document.querySelector(".skip"), el;
    d.innerHTML = html; el = d.firstElementChild;
    if (first && skip) { skip.parentNode.insertBefore(el, skip.nextSibling); } else { document.body.appendChild(el); }
    return el;
  }
  root.classList.add("m-bars");

  var top = add('<header class="m-top' + (home ? " clear" : "") + '" id="m-top">' +
    '<a class="m-logo" href="' + (pre || "#inicio") + '" aria-label="' + tr("logo") + '" data-i18n-attr="aria-label:logo"><img src="images/lmb-capital-mark.svg" width="36" height="40" alt=""></a>' +
    '<span class="m-lang" role="group" aria-label="' + tr("lang.group") + '" data-i18n-attr="aria-label:lang.group">' +
    ["es", "en"].map(function (l) { return '<button type="button" data-lang="' + l + '" lang="' + l + '" aria-pressed="' + (window.I18N.lang() === l) + '">' + l.toUpperCase() + "</button>"; }).join('<span aria-hidden="true">|</span>') + "</span>" +
    '<button type="button" class="m-idx-b" id="m-idx-b" aria-expanded="false" aria-controls="m-idx"><span class="m-ic" aria-hidden="true"></span>' + T("m.idx") + "</button></header>", true);
  var act = add('<div class="m-act" id="m-act"><a class="btn pri" href="' + pre + '#contacto">' + T("nav.book") + "</a></div>");
  var sh = add('<div class="m-sh" id="m-idx" role="dialog" aria-modal="true" aria-labelledby="m-idx-h" hidden><div class="m-sh-in">' +
    '<div class="m-sh-top"><button type="button" class="m-sh-x" id="m-sh-x">' + T("close") + '</button><p id="m-idx-h">' + T("m.idx") + "</p></div><nav><ul>" +
    ROWS.map(function (r) { return '<li><a href="' + pre + "#" + r[0] + '" data-to="' + r[0] + '">' + T(r[1]) + "</a></li>"; }).join("") +
    '</ul></nav><a class="btn pri m-sh-b" href="' + pre + '#contacto" data-to="contacto">' + T("nav.book") + "</a></div></div>");
  var idxB = document.getElementById("m-idx-b");

  /* scrolling to a section of this page: smooth, instant with reduced motion; the address keeps no hash */
  function go(id) {
    var el = document.getElementById(id);
    if (!el) { return false; }
    el.scrollIntoView({ behavior: mqRm.matches ? "auto" : "smooth", block: "start" });
    return true;
  }
  window.BCH_GO = go;

  /* ---------- top bar: leaves on the way down (after 120 px), comes back on any scroll up of 8 px; clear only over the opening at rest:
     solid from the first pixel of scroll, so no text of the opening ever shows through it ---------- */
  var lastY = window.scrollY, upFrom = lastY;
  function onScroll() {
    var y = window.scrollY;
    if (y > lastY) { upFrom = y; if (y > 120) { top.classList.add("away"); } }
    else if (upFrom - y >= 8 || y <= 120) { top.classList.remove("away"); }
    top.classList.toggle("clear", home && y < 1);
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- bottom bar ---------- */
  var book = home && document.getElementById("contacto"), inBook = false, typing = false;
  function syncAct() { act.classList.toggle("off", inBook || typing); }
  if (book) { new IntersectionObserver(function (es) { inBook = es[0].isIntersecting; syncAct(); }).observe(book); }
  document.addEventListener("focusin", function (e) { typing = !!e.target.closest("input,select,textarea"); syncAct(); });
  document.addEventListener("focusout", function () { setTimeout(function () { var a = document.activeElement; typing = !!(a && a.closest && a.closest("input,select,textarea")); syncAct(); }, 0); });

  /* ---------- the sections sheet: from the bottom; a row closes it and scrolls; Escape, Back and the dimmed page close it ---------- */
  var shOpen = false, byPop = false, afterPop = null;
  function focusables() { return Array.prototype.filter.call(sh.querySelectorAll("a,button"), function (el) { return el.offsetParent; }); }
  function openSh() {
    if (shOpen) { return; }
    shOpen = true; sh.hidden = false; root.classList.add("m-modal", "m-lock"); idxB.setAttribute("aria-expanded", "true");
    history.pushState({ m: "idx" }, "");
    requestAnimationFrame(function () { sh.classList.add("on"); document.getElementById("m-sh-x").focus(); });
  }
  function closeSh(then) {
    if (!shOpen) { return; }
    var back = !byPop && history.state && history.state.m === "idx", done = then || function () { idxB.focus({ preventScroll: true }); };
    shOpen = false; byPop = false; sh.classList.remove("on"); sh.hidden = true; root.classList.remove("m-modal", "m-lock"); idxB.setAttribute("aria-expanded", "false");
    /* the Back step is taken first; what follows (a smooth scroll) waits for it, or the history change would stop the scroll */
    if (back) { afterPop = done; history.back(); } else { done(); }
  }
  window.addEventListener("popstate", function () {
    var f = afterPop;
    if (f) { afterPop = null; setTimeout(f, 0); return; }
    if (shOpen && !(history.state && history.state.m === "idx")) { byPop = true; closeSh(); }
  });
  idxB.addEventListener("click", openSh);
  document.getElementById("m-sh-x").addEventListener("click", function () { closeSh(); });
  sh.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-to]");
    if (e.target === sh) { closeSh(); return; }
    if (!a || !home) { return; }   /* other pages: the link goes to movil.html */
    e.preventDefault();
    closeSh(function () { go(a.getAttribute("data-to")); });
  });
  document.addEventListener("keydown", function (e) {
    var f, i;
    if (!shOpen) { return; }
    if (e.key === "Escape") { e.preventDefault(); closeSh(); }
    else if (e.key === "Tab") { f = focusables(); i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
  });
  /* the bar's button and the page's own anchors to its sections: a smooth scroll instead of a jump */
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!home || !a || sh.contains(a) || a.closest(".skip")) { return; }
    if (go(a.getAttribute("href").slice(1))) { e.preventDefault(); }
  });
})();
