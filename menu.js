/* Chachalacas 52 mock-up: the menu's toggle (below 1000 px only; from 1000 px the bar always shows its links and the button is not
   rendered), the green underline under the current item and the review bar's hide and show. Loaded by all five pages. */
(function () {
  "use strict";
  var root = document.documentElement, tm = document.getElementById("tm"), b = document.getElementById("tm-b"), y0 = 0;
  function isOpen() { return tm.classList.contains("open"); }
  function menuT() { b.querySelector(".tm-t").textContent = window.t(isOpen() ? "close" : "menu"); }   /* i18n.js */
  window.addEventListener("langchange", function () { menuT(); setTimeout(function () { put(null); }, 0); });   /* the links change width: the pill finds its link again */
  menuT();
  function set(open, focus) {
    tm.classList.toggle("open", open);
    b.setAttribute("aria-expanded", String(open));
    menuT();
    if (open) { y0 = window.scrollY; }
    setTimeout(function () { put(null); }, 240);   /* the list has opened or closed: the pill finds its link again */
    if (focus) { b.focus(); }
  }
  b.addEventListener("click", function () { set(!isOpen()); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && isOpen()) { set(false, true); } });
  document.addEventListener("pointerdown", function (e) { if (isOpen() && !tm.contains(e.target)) { set(false); } });
  tm.addEventListener("click", function (e) { if (e.target.closest("a")) { set(false); } });   /* closes, then the link acts */
  tm.addEventListener("focusout", function (e) { if (isOpen() && e.relatedTarget && !tm.contains(e.relatedTarget)) { set(false); } });   /* focus left the menu */
  window.addEventListener("scroll", function () { if (isOpen() && Math.abs(window.scrollY - y0) > 120) { set(false); } }, { passive: true });

  /* ---------- the glass ---------- */
  /* 1. what is under the bar decides the text: cream over a dark picture (class dk), dark green over anything light.
     Dark (smoked glass, cream text): the phone opening (dusk still), the chooser's floor and flat views, the green section.
     The Book a visit sheet (cream glass over the chooser) is light.
     Light (cream tint, dark green text): the Blender film of the opening (pale sky and facade), the chooser's building picture in both
     lights (its sky is bright behind the bar), the cream and white sections, the other pages. Measured, see MEDIA.md. */
  var stg = document.getElementById("stg"), sheet = document.querySelector(".c-sheet");
  function under() {
    var y = tm.getBoundingClientRect().top + 22, dark = false, sh;
    Array.prototype.forEach.call(document.querySelectorAll(".open-stage,.open-end,#stg,.green"), function (el) {
      var r = el.getBoundingClientRect();
      if (r.top > y || r.bottom <= y || !r.height) { return; }
      if (el.id === "stg") { dark = (el.dataset.view !== "building" || !!el.querySelector("#stg-zones.lit")) && !el.classList.contains("wash"); }   /* wash: the white hand-over to the tour */   /* a lit floor dims the picture */
      else if (el.classList.contains("open-stage")) { dark = dark || window.innerWidth < 900 || el.classList.contains("gone"); }
      else { dark = true; }
    });
    if (sheet) { sh = sheet.getBoundingClientRect(); if (sh.top <= y && sh.bottom > y) { dark = false; } }   /* the glass sheet over the chooser is light */
    tm.classList.toggle("dk", dark || root.classList.contains("lb-on"));   /* the open photo (gallery) is on a dark scrim */
  }
  new MutationObserver(under).observe(root, { attributes: true, attributeFilter: ["class"] });
  window.addEventListener("scroll", under, { passive: true });
  window.addEventListener("resize", under);
  if (stg) {
    new MutationObserver(under).observe(stg, { attributes: true, attributeFilter: ["data-light", "data-view", "class"] });
    if (document.getElementById("stg-zones")) { new MutationObserver(under).observe(document.getElementById("stg-zones"), { attributes: true, attributeFilter: ["class"] }); }
  }
  under();

  /* 2. the lens is lens.js (index.html only: a WebGL canvas over the clear glass, drawn from the pictures behind the bar). Here the glass stays clear CSS. */

  /* 3. one small glass pill slides and stretches to the link pointed at or focused, and rests on the current page's link */
  var box = tm.querySelector(".tm-in"), ind = document.createElement("span"), at = null;
  ind.className = "tm-ind"; ind.setAttribute("aria-hidden", "true"); box.insertBefore(ind, box.firstChild);
  function put(a) {
    var r, b0;
    at = a && !a.classList.contains("tm-c") ? a : box.querySelector("a[aria-current]:not(.tm-c)");
    if (!at) { ind.classList.remove("on"); return; }
    r = at.getBoundingClientRect(); b0 = box.getBoundingClientRect();
    if (!r.width) { ind.classList.remove("on"); return; }
    ind.style.width = r.width + "px"; ind.style.height = r.height + "px";
    ind.style.transform = "translate(" + (r.left - b0.left) + "px," + (r.top - b0.top) + "px)";
    ind.classList.add("on");
  }
  box.addEventListener("pointerover", function (e) { var a = e.target.closest("a"); if (a && e.pointerType !== "touch") { put(a); } });
  box.addEventListener("pointerleave", function () { put(box.contains(document.activeElement) && document.activeElement.matches("a:focus-visible") ? document.activeElement : null); });
  box.addEventListener("focusin", function (e) { if (e.target.matches("a:focus-visible")) { put(e.target); } });
  box.addEventListener("focusout", function () { put(null); });
  box.addEventListener("pointerdown", function (e) { if (e.target.closest("a")) { ind.classList.add("press"); } });
  ["pointerup", "pointercancel", "pointerleave"].forEach(function (n) { box.addEventListener(n, function () { ind.classList.remove("press"); }); });
  window.addEventListener("resize", function () { put(at); });
  if (document.fonts && document.fonts.ready) { document.fonts.ready.then(function () { put(null); }); }
  put(null);

  /* 4. the underline: a 2 px line inside each link (.tm-u), shown under the current item by CSS. Between pages the browser slides it
     (cross-document view transitions, styles.css); where no transition runs, the key of the link that was clicked carries over in
     sessionStorage and the line slides here after load. On the home page script.js writes the current section on the root (data-cur)
     and the line slides to it. Reduced motion: no slide. */
  var mqRm = window.matchMedia("(prefers-reduced-motion:reduce)"), FROM = "bch52-from";
  function line(k) {   /* the rendered line of item k (or of the current item) */
    var us = tm.querySelectorAll(k ? 'a[data-k="' + k + '"] .tm-u' : "a[aria-current] .tm-u");
    for (var i = 0; i < us.length; i++) { if (us[i].getBoundingClientRect().width) { return us[i]; } }
    return null;
  }
  function slide(el, r0) {
    var r1;
    if (!el || !r0 || !r0.width || mqRm.matches) { return; }
    r1 = el.getBoundingClientRect();
    if (!r1.width || (r0.left === r1.left && r0.width === r1.width)) { return; }
    el.style.transition = "none";
    el.style.transform = "translateX(" + (r0.left - r1.left) + "px) scaleX(" + (r0.width / r1.width) + ")";
    void el.offsetWidth;
    el.style.transition = "transform .32s cubic-bezier(.3,.7,.2,1)";
    el.style.transform = "none";
  }
  function setCur(k) {
    var old = line(null), r0 = old && old.getBoundingClientRect();
    Array.prototype.forEach.call(tm.querySelectorAll("a[data-k]"), function (a) {
      if (a.dataset.k === k) { a.setAttribute("aria-current", "true"); } else { a.removeAttribute("aria-current"); }
    });
    slide(line(null), r0);
    if (!box.contains(document.activeElement) && !box.matches(":hover")) { put(null); }
  }
  new MutationObserver(function () { if (root.dataset.cur) { setCur(root.dataset.cur); } }).observe(root, { attributes: true, attributeFilter: ["data-cur"] });
  function path(u) { return u.pathname.replace(/\/index\.html$/, "/"); }
  document.addEventListener("click", function (e) {   /* a menu link or the logo that leaves this page: remember where the line was */
    var a = e.target.closest(".tm a[data-k],a.lg"), cur = tm.querySelector("a[aria-current]");
    if (!a || !cur || e.button || e.ctrlKey || e.metaKey || e.shiftKey || a.target || path(new URL(a.href)) === path(location)) { return; }   /* a new tab or window: this page keeps its line */
    try { sessionStorage.setItem(FROM, cur.dataset.k); } catch (x) { /* storage off: no fallback slide */ }   /* the item the line leaves from */
  });
  (function () {
    var from = null, nav = performance.getEntriesByType ? performance.getEntriesByType("navigation")[0] : null;
    try { from = sessionStorage.getItem(FROM); sessionStorage.removeItem(FROM); } catch (x) { return; }
    function fb() {
      var cur = tm.querySelector("a[aria-current]"), old = line(from);
      if (!from || !cur || cur.dataset.k === from || (nav && nav.type !== "navigate") || !old) { return; }
      slide(line(null), old.getBoundingClientRect());
    }
    /* pagereveal may already have fired before this script ran (the page can paint while it loads): then the next frame decides,
       by whether the browser's own transition is running */
    var done = false;
    function quiet(e) {   /* a transition the browser gives up (a hidden tab, a second click) rejects its promises: no console error for that */
      var vt = e.viewTransition;
      if (vt) { [vt.ready, vt.finished, vt.updateCallbackDone].forEach(function (p) { if (p) { p.catch(function () {}); } }); }
    }
    window.addEventListener("pageswap", quiet);
    window.addEventListener("pagereveal", function (e) { quiet(e); if (!done) { done = true; if (!e.viewTransition) { fb(); } } }, { once: true });
    requestAnimationFrame(function () {
      if (done) { return; }
      done = true;
      if (!(document.getAnimations ? document.getAnimations() : []).some(function (an) { return /view-transition/.test((an.effect && an.effect.pseudoElement) || ""); })) { fb(); }
    });
  })();

  /* review bar: "Hide review" leaves the page as a visitor sees it. No storage; ?review=0 starts hidden. */
  var hide = document.getElementById("rv-hide"), show = document.getElementById("rv-show");
  if (!hide || !show) { return; }   /* the tour stub has no review bar */
  function review(on) {
    root.classList.toggle("rv-off", !on);
    window.dispatchEvent(new Event("resize"));   /* the stages are as high as the window less the bar */
    (on ? hide : show).focus();
  }
  hide.addEventListener("click", function () { review(false); });
  show.addEventListener("click", function () { review(true); });
  var rvQ = new URLSearchParams(location.search).get("review");
  if (rvQ === "0") { root.classList.add("rv-off"); }
  /* away from the Mac (any host but localhost) visitors get no review bar and no "Review" button; ?review=1 brings them back */
  if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && rvQ !== "1") { root.classList.add("rv-off", "rv-none"); }
})();
