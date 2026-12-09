/* Chachalacas 52 mock-up, gallery page. One row of photos per group, drifting from right to left; a group's heading opens the group
   as a grid (its id is the page's hash, so it can be linked and Back works); any photo opens large in the lightbox.
   The pictures: media/gallery/<f>-720.jpg (tiles) and <f>-1600.jpg (lightbox), made by make-gallery.py. */
(function () {
  "use strict";
  /* speed: pixels per second; neighbours differ so the rows don't move in step */
  var GROUPS = [
    { id: "g-exterior", speed: 34 },
    { id: "g-101", speed: 28 },
    { id: "g-tipo", speed: 38 },
    { id: "g-comunes", speed: 36 },
    { id: "g-arriba", speed: 28 }
  ];
  /* every view once, in its latest version; the order within a group is the order in the lightbox */
  var PHOTOS = [
    { g: "g-exterior", f: "v5-chooser-dusk-v3" },
    { g: "g-exterior", f: "v5-chooser-day" },
    { g: "g-exterior", f: "entrance-dusk" },
    { g: "g-exterior", f: "e2-opening" },
    { g: "g-exterior", f: "v5-join-dusk-v2" },
    { g: "g-101", f: "101-living-v2" },
    { g: "g-101", f: "101-living-dining" },
    { g: "g-101", f: "101-living-toward-street" },
    { g: "g-101", f: "101-tv-wall" },
    { g: "g-101", f: "101-dining" },
    { g: "g-101", f: "101-kitchen-galley-v2" },
    { g: "g-101", f: "101-entrance" },
    { g: "g-101", f: "101-patio-day-v2" },
    { g: "g-101", f: "101-patio-from-living-v3" },
    { g: "g-101", f: "101-patio-toward-living" },
    { g: "g-101", f: "101-bedroom" },
    { g: "g-101", f: "101-bedroom-1-patio-v2" },
    { g: "g-101", f: "101-bedroom-2" },
    { g: "g-101", f: "101-bedroom-3" },
    { g: "g-101", f: "101-bathroom" },
    { g: "g-tipo", f: "201-living-day" },
    { g: "g-tipo", f: "201-living-dining-v2" },
    { g: "g-tipo", f: "201-sofa" },
    { g: "g-tipo", f: "201-tv-wall" },
    { g: "g-tipo", f: "201-living-from-balcony-door" },
    { g: "g-tipo", f: "201-dining-columns-v2" },
    { g: "g-tipo", f: "201-from-island" },
    { g: "g-tipo", f: "201-from-kitchen-to-balcony" },
    { g: "g-tipo", f: "201-kitchen-v3" },
    { g: "g-tipo", f: "201-counter" },
    { g: "g-tipo", f: "201-entrance" },
    { g: "g-tipo", f: "201-corridor" },
    { g: "g-tipo", f: "201-bookshelf" },
    { g: "g-tipo", f: "201-bedroom-1-v2" },
    { g: "g-tipo", f: "201-bedroom-1-wardrobe" },
    { g: "g-tipo", f: "201-bedroom-2-v2" },
    { g: "g-tipo", f: "201-bedroom-2-closet" },
    { g: "g-tipo", f: "201-bathroom-1-v2" },
    { g: "g-tipo", f: "201-bathroom-2-v2" },
    { g: "g-tipo", f: "201-balcony" },
    { g: "g-tipo", f: "201-balcony-toward-living" },
    { g: "g-tipo", f: "201-balcony-view" },
    { g: "g-tipo", f: "202-living-toward-street" },
    { g: "g-tipo", f: "202-living-from-balcony-door" },
    { g: "g-tipo", f: "202-bedroom-1" },
    { g: "g-comunes", f: "stairs" },
    { g: "g-comunes", f: "hallway-level-1" },
    { g: "g-comunes", f: "hallway-lift" },
    { g: "g-comunes", f: "carpark-from-rear" },
    { g: "g-comunes", f: "rear-yard" },
    { g: "g-arriba", f: "top-floor3-v7" },
    { g: "g-arriba", f: "top-floor2-v7" },
    { g: "g-arriba", f: "top-floor1-nolift" },
    { g: "g-arriba", f: "top-parking-v7" }
  ];
  var DIR = "media/gallery/", GAP = 12, tr = window.t;   /* tr: i18n.js */
  function gname(id) { return tr("g.n." + id); }
  function alt(p) { return tr("p." + p.f); }

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var mqRm = window.matchMedia("(prefers-reduced-motion:reduce)");
  var rows = $("#g-rows"), railsBox = $("#g-rails"), cat = $("#g-cat"), catH = $("#g-cat-h"), catG = $("#g-cat-g");
  var lb = $("#lb"), lbImg = $("#lb-img"), lbC = $("#lb-c"), lbP = $("#lb-p"), lbN = $("#lb-n"), lbX = $("#lb-x"), lbT = document.createElement("span"), lbK = document.createElement("span");
  lbT.className = "lb-t"; lbC.appendChild(lbT); lbC.appendChild(lbK);   /* the caption, then "3 / 25" */
  var RAILS = [], L = { on: false, list: [], i: 0, from: null }, viaClick = false, shown = "";

  function of(gid) { return PHOTOS.filter(function (p) { return p.g === gid; }); }
  function group(gid) { return GROUPS.filter(function (g) { return g.id === gid; })[0] || null; }
  function tile(p, i, lazy) {
    var b = document.createElement("button"), im = new Image(), c = document.createElement("span");
    b.type = "button"; b.className = "g-t"; b.dataset.g = p.g; b.dataset.i = i;
    im.alt = alt(p); im.width = 720; im.height = 402; im.loading = lazy ? "lazy" : "eager"; im.decoding = "async"; im.draggable = false; im.src = DIR + p.f + "-720.jpg";
    /* a request that fails (a busy server) is tried again, up to three times, so a tile never stays blank */
    im.onerror = function () { var n = (+im.dataset.try || 0) + 1; if (n <= 3) { im.dataset.try = n; setTimeout(function () { im.src = DIR + p.f + "-720.jpg?r=" + n; }, 400 * n); } };
    b.appendChild(im);
    c.className = "g-c"; c.setAttribute("aria-hidden", "true"); c.textContent = alt(p); b.appendChild(c);   /* the caption: shown on hover and focus (styles.css); the img's alt says the same */
    return b;
  }
  function set(list, copy, lazy) {   /* lazy: the row is below the first screen. The first four tiles of a row on the first screen load at once, the rest when they come near. */
    var d = document.createElement("div");
    d.className = "rail-set";
    list.forEach(function (p, i) { var t = tile(p, i, copy || lazy || i > 3); if (copy) { t.tabIndex = -1; } d.appendChild(t); });
    if (copy) { d.setAttribute("aria-hidden", "true"); }
    return d;
  }

  /* ---------- the rows ---------- */
  GROUPS.forEach(function (g) {
    var list = of(g.id), sec = document.createElement("section"), h = document.createElement("h2"), b = document.createElement("button"), n = document.createElement("span"), el = document.createElement("div");
    if (!list.length) { return; }
    sec.className = "g-row"; h.className = "g-h"; b.type = "button"; b.className = "g-open"; b.dataset.g = g.id;
    b.appendChild(document.createTextNode(gname(g.id))); n.textContent = tr("g.see", { n: list.length }); b.appendChild(n);
    h.appendChild(b); el.className = "rail"; el.appendChild(set(list, false, RAILS.length > 1));
    sec.appendChild(h); sec.appendChild(el); railsBox.appendChild(sec);
    RAILS.push({ el: el, list: list, speed: g.speed, head: b, copy: [], loop: false, period: 0, pos: 0, put: 0, hold: 0, drag: null, moved: false, tm: 0 });
  });
  /* a row loops when it has at least two photos (and motion is allowed). One loop is exactly one set of the photos with its gaps, and
     the set is repeated (aria-hidden, not focusable copies) as often as it takes to fill the row plus one set, so the band is
     continuous at any width: no hole where the last photo meets the first, and the wrap moves by exactly one set.
     A row with one photo stands still at the left. */
  function fit(r) {
    var first = $(".g-t", r.el), tw = first.offsetWidth + GAP, loop = !mqRm.matches && r.list.length >= 2, was = r.loop, need, c;
    r.loop = loop;
    r.el.classList.toggle("still", !loop);
    r.period = loop ? r.list.length * tw : 0;
    need = loop ? Math.ceil((r.el.clientWidth + 2) / r.period) : 0;   /* copies after the real set */
    r.copy = r.copy || [];
    while (r.copy.length < need) { c = set(r.list, true); r.copy.push(c); r.el.appendChild(c); }
    r.copy.forEach(function (c, i) { c.hidden = i >= need; });
    if (loop && !was) { r.pos = r.period - r.head.getBoundingClientRect().left; r.el.scrollLeft = r.pos; r.put = r.el.scrollLeft; }   /* starts with the first photo under the heading */
    if (!loop && was) { r.el.scrollLeft = 0; }
  }
  function fitAll() { if (!rows.hidden) { RAILS.forEach(fit); } }
  var last = 0;
  function tick(t) {
    var dt = Math.min((t - last) / 1000, 0.05);
    last = t;
    if (!rows.hidden) {
      RAILS.forEach(function (r) {
        var sl, w = 0;
        if (!r.loop) { return; }
        sl = r.el.scrollLeft;
        if (Math.abs(sl - r.put) > 1.5) { r.pos = sl; }                       /* the visitor moved it */
        if (!r.hold && !r.drag && !L.on) { r.pos += r.speed * dt; }
        if (r.pos >= r.period + 1) { w = -r.period; } else if (r.pos < 1) { w = r.period; }
        r.pos += w;
        if (r.drag) { r.drag.sl += w; }
        if (w || (!r.hold && !r.drag)) { r.el.scrollLeft = r.pos; }
        r.put = r.el.scrollLeft;
      });
    }
    requestAnimationFrame(tick);
  }
  RAILS.forEach(function (r) {
    var el = r.el;
    function hold(on) { clearTimeout(r.tm); r.hold = on ? 1 : 0; }
    el.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { hold(true); } });
    el.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse" && !r.drag) { hold(false); } });
    el.addEventListener("focusin", function () { hold(true); });
    el.addEventListener("focusout", function () { if (!el.matches(":hover")) { hold(false); } });
    /* touch: the row stops under the finger and goes on a moment after it lifts */
    el.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse") { hold(true); return; }
      if (e.button === 0) { r.drag = { x: e.clientX, sl: el.scrollLeft, id: e.pointerId }; r.moved = false; }
    });
    el.addEventListener("pointermove", function (e) {
      var d;
      if (!r.drag || e.pointerId !== r.drag.id) { return; }
      d = e.clientX - r.drag.x;
      if (!r.moved && Math.abs(d) > 4) { r.moved = true; el.classList.add("drag"); try { el.setPointerCapture(e.pointerId); } catch (x) { /* fine without */ } }
      if (r.moved) { el.scrollLeft = r.drag.sl - d; }
    });
    function up(e) {
      if (e.pointerType !== "mouse") { r.tm = setTimeout(function () { hold(false); }, 1500); return; }
      if (r.drag) { r.drag = null; el.classList.remove("drag"); if (!el.matches(":hover")) { hold(false); } }
    }
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    /* a drag is not a click on the photo under it */
    el.addEventListener("click", function (e) { if (r.moved) { r.moved = false; e.stopPropagation(); e.preventDefault(); } }, true);
    el.addEventListener("keydown", function (e) {
      var t = e.target.closest(".g-t"), to;
      if (!t || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) { return; }
      to = e.key === "ArrowRight" ? t.nextElementSibling : t.previousElementSibling;
      if (to) { e.preventDefault(); to.focus(); }
    });
  });

  /* ---------- one group as a grid (the hash names it) ---------- */
  function render() {
    var g = group(location.hash.slice(1)), was = shown, b;
    closeLb(true);
    shown = g ? g.id : "";
    if (g) {
      catH.textContent = gname(g.id);
      catG.textContent = "";
      of(g.id).forEach(function (p, i) { catG.appendChild(tile(p, i, true)); });
      rows.hidden = true; cat.hidden = false;
      window.scrollTo(0, 0);
      catH.focus({ preventScroll: true });
    } else {
      viaClick = false;
      cat.hidden = true; rows.hidden = false;
      fitAll();
      if (was) { b = $('.g-open[data-g="' + was + '"]'); if (b) { b.focus(); } }
    }
  }
  function toRows() {
    if (viaClick) { history.back(); return; }
    history.replaceState(null, "", location.pathname + location.search);
    render();
  }
  railsBox.addEventListener("click", function (e) {
    var b = e.target.closest(".g-open"), t = e.target.closest(".g-t");
    if (b) { viaClick = true; location.hash = b.dataset.g; }
    else if (t) { openLb(t.dataset.g, +t.dataset.i, $('.rail-set:not([aria-hidden]) .g-t[data-g="' + t.dataset.g + '"][data-i="' + t.dataset.i + '"]')); }
  });
  catG.addEventListener("click", function (e) { var t = e.target.closest(".g-t"); if (t) { openLb(t.dataset.g, +t.dataset.i, t); } });
  $("#g-back").addEventListener("click", toRows);
  window.addEventListener("hashchange", render);

  /* ---------- the lightbox: one photo large, arrows through its group ---------- */
  function showLb() {
    var p = L.list[L.i];
    lbImg.src = DIR + p.f + "-1600.jpg"; lbImg.alt = alt(p);
    lbT.textContent = alt(p); lbK.textContent = (L.i + 1) + " / " + L.list.length;
  }
  function openLb(gid, i, from) {
    L.list = of(gid); L.i = i; L.from = from; L.on = true;
    lbP.hidden = lbN.hidden = L.list.length < 2;
    showLb();
    lb.hidden = false;
    document.documentElement.classList.add("lb-on");
    lbX.focus();
  }
  function closeLb(quiet) {
    if (!L.on) { return; }
    L.on = false; lb.hidden = true; lbImg.removeAttribute("src");
    document.documentElement.classList.remove("lb-on");
    if (!quiet && L.from && document.contains(L.from)) { L.from.focus({ preventScroll: true }); }
  }
  function step(d) { var n = L.list.length; L.i = (L.i + d + n) % n; showLb(); }
  lbX.addEventListener("click", function () { closeLb(); });
  lbP.addEventListener("click", function () { step(-1); });
  lbN.addEventListener("click", function () { step(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.id === "lb-f") { closeLb(); } });   /* a click beside the photo */
  document.addEventListener("keydown", function (e) {
    var f, i;
    if (L.on) {
      if (e.key === "Escape") { e.preventDefault(); closeLb(); }
      else if (e.key === "ArrowLeft" && L.list.length > 1) { e.preventDefault(); step(-1); }
      else if (e.key === "ArrowRight" && L.list.length > 1) { e.preventDefault(); step(1); }
      else if (e.key === "Tab") {
        /* focus stays on the lightbox's own buttons */
        f = [lbX, lbP, lbN].filter(function (b) { return !b.hidden; }).concat($$(".tm-lang button").filter(function (b) { return b.offsetParent; }));
        i = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    } else if (e.key === "Escape" && shown) { toRows(); }
  });

  /* the language changed: names, counts and alt texts are written again; the rows keep their place */
  window.addEventListener("langchange", function () {
    var g = group(shown);
    $$(".g-open").forEach(function (b) { b.firstChild.nodeValue = gname(b.dataset.g); b.lastChild.textContent = tr("g.see", { n: of(b.dataset.g).length }); });
    $$(".g-t img").forEach(function (im) { var t = im.parentNode; im.alt = alt(of(t.dataset.g)[+t.dataset.i]); t.lastChild.textContent = im.alt; });
    if (g) { catH.textContent = gname(g.id); }
    if (L.on) { lbImg.alt = lbT.textContent = alt(L.list[L.i]); }
  });
  mqRm.addEventListener("change", fitAll);
  window.addEventListener("resize", fitAll);
  render();
  requestAnimationFrame(function (t) { last = t; tick(t); });
})();
