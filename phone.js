/* Chachalacas 52, the phone page (movil.html; PHONE-SPEC.md, section 3, with Aubin's answers of 10 Dec 2026 in section 10).
   One page to scroll: the floor index, one block per floor, the amenities (amenities.js), the location (ubicacion.js, loaded when it
   comes near), the gallery, About and the booking form. No film, no clips, nothing to aim at: the only motion is a calm fade where
   information arrives, and none with reduced motion. Facts come from data.js, words from i18n.js; everything redraws on "langchange".
   Full-screen layers (one history entry each, so the phone's Back closes them): the photo viewer, the plan viewer and the 3D tour. */
(function () {
  "use strict";
  var root = document.documentElement;
  if (root.classList.contains("m-frame")) {   /* movil.html?tel=1 on a computer: the page itself, 430 px wide, in a frame */
    var fr = document.createElement("iframe");
    fr.className = "m-fr"; fr.title = "Chachalacas 52"; fr.src = "movil.html?tel=1" + location.hash;
    document.body.textContent = ""; document.body.appendChild(fr);
    return;
  }
  var D = window.BCH_DATA, tr = window.t, mqRm = window.matchMedia("(prefers-reduced-motion:reduce)");
  var $ = function (id) { return document.getElementById(id); };
  function rm() { return mqRm.matches; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function lang() { return window.I18N.lang() === "en" ? "en" : "es"; }
  function tourHref(stop) { return D.tour.url + "#lang=" + lang() + "&at=" + stop; }   /* no view= and no furnished=0: phone tours open furnished, wide */
  function lower(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  var GROUP = {};
  D.photos.forEach(function (p) { (GROUP[p.g] = GROUP[p.g] || []).push(p); });
  if (!rm()) { root.classList.add("m-fx"); }   /* the hidden state of the fades exists only with JS and motion */

  function parkT(n) { return n === 1 ? tr("park.1") : tr("park.n", { n: n }); }

  /* ---------- opening and the building index ---------- */
  function thumb(id, src) {   /* once; the two top cards load at once, the others with the lazy pictures */
    var el = document.querySelector('[data-th="' + id + '"]');
    if (!src || el.firstChild) { return; }
    el.innerHTML = "<img " + (id === 3 || id === 2 ? 'src="' : 'data-src="') + esc(src) + '" width="192" height="144" alt="" decoding="async">';
  }
  function drawFacts() {
    var areas;
    $("m-from").textContent = tr("fact.price.v", { n: D.from.toLocaleString("en-US") });   /* es-MX and en-US both write 6,375,000 */
    /* the building index cards: name, then flats, size (whole m²) and what else the floor has; no price here (it comes in the floor blocks).
       Each part keeps its words together, so a short screen breaks the line only between parts. */
    function line(id, parts) { document.querySelector('[data-line="' + id + '"]').textContent = parts.map(function (x) { return x.replace(/ /g, "\u00a0"); }).join("\u00a0· "); }   /* the dot stays at the end of a line */
    D.phone.floors.forEach(function (F) {
      areas = F.flats.map(function (k) { return Math.round(D.flats[k].area); });
      var lo = Math.min.apply(null, areas), hi = Math.max.apply(null, areas);
      line(F.n, [F.flats.length > 1 ? tr("apts2", { a: F.flats[0], b: F.flats[1] }) : tr("apt1", { k: F.flats[0] }), lo !== hi ? tr("m.area.range", { a: lo, b: hi }) : tr("m.area", { n: lo })].concat(F.n === 1 ? [lower(tr("patio"))] : []));
      thumb(F.n, F.thumb);
    });
    line("pk", [tr("m.pk.n", { n: Object.keys(D.flats).reduce(function (s, k) { return s + D.flats[k].park; }, 0) })]);
    thumb("pk", D.phone.pkThumb);
  }

  /* ---------- one block per floor ---------- */
  var seen = {};   /* fades that have run keep their end state when the language redraws the blocks */
  function tile(p, i) {
    return '<button type="button" class="m-ph" data-g="' + p.g + '" data-i="' + i + '"><img data-src="media/gallery/' + p.f + '-720.jpg" width="240" height="160" alt="' + esc(tr("p." + p.f)) + '" decoding="async"></button>';
  }
  /* one line per flat (number, size, price) with its balcony or patio under it, then what the flats share; anything they do not share
     goes on each flat's own lines */
  function facts(F) {
    var ks = F.flats, rest = ks.map(function (k) { var f = D.flats[k]; return [tr("beds", { n: f.beds }), tr(f.wc ? "baths.wc" : "baths", { n: f.baths }), parkT(f.park)].join(", "); }),
      same = rest.every(function (x) { return x === rest[0]; });
    return ks.map(function (k, i) { var f = D.flats[k]; return '<p class="m-l1">' + k + " · " + esc(tr("m.area", { n: f.area })) + " · " + esc(f.price) + "</p>" +
      (f.out ? '<p class="m-l3">' + esc(tr("out." + f.outKind, { n: f.out })) + "</p>" : "") + (same ? "" : '<p class="m-l2">' + esc(rest[i]) + "</p>"); }).join("") +
      (same ? '<p class="m-l2">' + esc(ks.length > 1 ? tr("m.each", { x: rest[0] }) : rest[0].charAt(0).toUpperCase() + rest[0].slice(1)) + "</p>" : "");
  }
  function floorHTML(F) {
    var ks = F.flats, list = GROUP[F.group] || [], two = ks.length > 1;
    return '<article class="m-fb" id="piso-' + F.n + '" aria-labelledby="m-f' + F.n + '">' +
      '<div class="m-col"><h3 id="m-f' + F.n + '">' + esc(tr("floor", { n: F.n })) + "</h3><p>" + esc(two ? tr("apts2", { a: ks[0], b: ks[1] }) : tr("apt1", { k: ks[0] })) + "</p></div>" +
      '<div class="m-pic"><img data-src="' + F.top + '" width="1000" height="750" alt="' + esc(tr("alt.top.floor", { k: F.n })) + '" decoding="async">' +
      ks.map(function (k) { var p = F.labels[k]; return p ? '<span class="m-fl" style="left:' + p[0] + "%;top:" + p[1] + '%" aria-hidden="true">' + k + "</span>" : ""; }).join("") +
      '<button type="button" class="m-plan-b" data-plan="' + F.plan + '" data-alt="alt.plan" data-n="' + F.n + '" aria-label="' + esc(tr("m.plan.aria", { n: F.n })) + '">' + esc(tr("m.plan")) + "</button></div>" +
      '<div class="m-col"><div class="m-dt m-fade' + (seen["f" + F.n] ? " in" : "") + '" data-fade="f' + F.n + '">' + facts(F) + "</div></div>" +
      '<div class="m-row">' + list.slice(F.photos[0], F.photos[1]).map(function (p) { return tile(p, list.indexOf(p)); }).join("") +
      '<button type="button" class="m-more" data-g="' + F.group + '" data-i="0">' + esc(tr("m.photos", { n: list.length })) + "</button></div>" +
      '<div class="m-col m-acts">' + ks.map(function (k) {
        return '<div class="m-ar"><span class="m-fk" aria-hidden="true">' + k + '</span><a class="btn pri m-tb" href="' + esc(tourHref(D.tour.stops[k])) + '" target="_blank" rel="noopener" data-tour="' + k + '" aria-label="' + esc(tr("m.tour", { k: k })) + '">' + esc(tr("m.tour.s")) + "</a>" +
          '<button type="button" class="btn m-ask" data-ask="' + k + '" aria-label="' + esc(tr("ask", { k: k })) + '">' + esc(tr("m.ask")) + "</button></div>";
      }).join("") + "</div></article>";
  }
  function drawFloors() { $("m-floors").innerHTML = D.phone.floors.map(floorHTML).join(""); watch(); }

  /* ---------- gallery: one row per group, moved only by the thumb ---------- */
  function drawGallery() {
    $("m-gal").innerHTML = D.groups.map(function (g) {
      var list = GROUP[g.id] || [], from = D.phone.floors.reduce(function (m, F) { return F.group === g.id ? Math.max(m, F.photos[1]) : m; }, 0);   /* the floor blocks show the first ones */
      return !list.length ? "" : '<div class="m-gr"><div class="m-col m-gh"><h3>' + esc(tr("g.n." + g.id)) + '</h3><button type="button" class="m-see" data-g="' + g.id + '" data-i="0">' + esc(tr("g.see", { n: list.length })) + "</button></div>" +
        '<div class="m-row">' + list.slice(from).map(function (p, i) { return tile(p, from + i); }).join("") + "</div></div>";
    }).join("");
  }

  /* ---------- pictures built here (and the phone amenities): fetched half a screen ahead, not by the browser's own lazy loading, whose
     margin (up to 2,500 px) would pull floor 1 and the map into the first screen's weight. A photo row fetches its other tiles at its
     first sideways scroll. A picture fetched once is drawn at once when the language redraws its block. ---------- */
  var got = {}, lz = "IntersectionObserver" in window && new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { load(e.target); } }); }, { rootMargin: "50% 0px" });
  function load(img) { var u = img.getAttribute("data-src"); if (!u) { return; } if (lz) { lz.unobserve(img); } img.src = u; img.removeAttribute("data-src"); got[u] = 1; }
  function lazy() { Array.prototype.forEach.call(document.querySelectorAll("img[data-src]"), function (img) { if (!lz || got[img.getAttribute("data-src")]) { load(img); } else { lz.observe(img); } }); }
  document.addEventListener("scroll", function (e) { var t = e.target; if (t.classList && t.classList.contains("m-row")) { Array.prototype.forEach.call(t.querySelectorAll("img[data-src]"), load); } }, true);

  /* ---------- fades: the index rows (once, from the right), each floor's facts, the amenity tiles ---------- */
  var io = "IntersectionObserver" in window && new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) { return; }
      e.target.classList.add("in"); seen[e.target.getAttribute("data-fade")] = 1; io.unobserve(e.target);
    });
  }, { threshold: [0.3] });
  function watch() {
    if (!io) { return; }
    Array.prototype.forEach.call(document.querySelectorAll(".m-fade:not(.in)"), function (el) { io.observe(el); });
  }
  if (io) {
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { $("m-index").classList.add("in"); o.disconnect(); } }, { rootMargin: "0px 0px -5% 0px" }).observe($("m-index"));
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { $("am-g").classList.add("in"); o.disconnect(); } }, { threshold: 0.25 }).observe($("am-g"));
  } else { $("m-index").classList.add("in"); $("am-g").classList.add("in"); }

  /* ---------- location: its two scripts load when the section is within one screen ---------- */
  function addScript(src, cb) { var s = document.createElement("script"); s.src = src; s.onload = cb; document.body.appendChild(s); }
  (function () {
    var done = false;
    function load() {
      if (done) { return; }
      done = true;
      addScript("ubicacion-map.js", function () { addScript("ubicacion.js", function () { $("m-near-n").textContent = tr("m.near.n", { n: document.querySelectorAll("#l5-ps li").length }); }); });
    }
    if (!io) { load(); return; }
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { o.disconnect(); load(); } }, { rootMargin: "100% 0px" }).observe($("ubicacion"));
  })();

  /* ---------- layers: one history entry each; Back, Escape and the layer's own close button close them ---------- */
  var main = $("contenido"), layer = null;   /* layer: { name, close(byPop) } */
  function lock(on) { root.classList.toggle("m-modal", on); root.classList.toggle("m-lock", on); main.inert = on; }
  function openLayer(name, close) {
    var nav = window.navigation, key = nav && nav.currentEntry ? nav.currentEntry.key : null;   /* the page's own entry, to come back to */
    layer = { name: name, close: close, key: key }; lock(true); history.pushState({ m: name }, "");
  }
  function shut(byPop) {   /* the layer's own close: the page first, then its history entry (the tour's only once its frame is gone,
                              so the step back cannot land inside the frame's own history) */
    var l = layer, back;
    if (!l) { return; }
    back = !byPop && history.state && history.state.m === l.name;
    /* the tour adds history entries of its own when the visitor jumps between stops: going back to the page's own entry (Navigation API)
       skips them; without that API, one step back */
    layer = null; lock(false);
    l.close(back ? function () {
      if (!(history.state && history.state.m === l.name)) { return; }
      if (l.key && window.navigation) { var r = window.navigation.traverseTo(l.key), ok = function () { /* entry gone: the page stays as it is */ }; r.committed.catch(ok); r.finished.catch(ok); }
      else { history.back(); }
    } : null);
  }
  window.addEventListener("popstate", function () { if (layer && !(history.state && history.state.m === layer.name)) { shut(true); } });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && layer) { e.preventDefault(); shut(); } });

  /* ---------- photo and plan viewer (the gallery's #lb markup and look) ---------- */
  var lb = $("lb"), lbImg = $("lb-img"), lbC = $("lb-c"), lbP = $("lb-p"), lbN = $("lb-n"), lbX = $("lb-x"), L = { list: [], i: 0, from: null, plan: null };
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  lbImg.draggable = false;
  function lbShow() {
    var p = L.list[L.i], n = L.list.length, nx;
    if (L.plan) {
      lbImg.src = L.plan.src; lbImg.alt = L.plan.alt;
      lbC.innerHTML = '<span class="lb-t">' + esc(L.plan.alt) + "</span>";
      return;
    }
    lbImg.src = "media/gallery/" + p.f + "-1600.jpg"; lbImg.alt = tr("p." + p.f);
    lbC.innerHTML = '<span class="lb-t">' + esc(tr("p." + p.f)) + "</span><span>" + (L.i + 1) + " / " + n + "</span>";
    if (!saveData && n > 1) { nx = new Image(); nx.src = "media/gallery/" + L.list[(L.i + 1) % n].f + "-1600.jpg"; }
  }
  function lbOpen(from, list, i, plan) {
    L.list = list || []; L.i = i || 0; L.from = from; L.plan = plan || null;
    lb.classList.toggle("plan", !!plan);
    lbP.hidden = lbN.hidden = !!plan || L.list.length < 2;
    lbShow();
    lb.hidden = false;
    openLayer("lb", function (then) { lb.hidden = true; lbImg.removeAttribute("src"); if (L.from && document.contains(L.from)) { L.from.focus({ preventScroll: true }); } if (then) { then(); } });
    lbX.focus();
  }
  function step(d) { var n = L.list.length; if (L.plan || n < 2) { return; } L.i = (L.i + d + n) % n; lbShow(); }
  lbX.addEventListener("click", function () { shut(); });
  lbP.addEventListener("click", function () { step(-1); });
  lbN.addEventListener("click", function () { step(1); });
  lb.addEventListener("click", function (e) { if (!L.plan && (e.target === lb || e.target.id === "lb-f")) { shut(); } });
  lb.addEventListener("keydown", function (e) {
    var f, i;
    if (e.key === "ArrowLeft") { step(-1); } else if (e.key === "ArrowRight") { step(1); }
    else if (e.key === "Tab") { f = [lbX, lbP, lbN].filter(function (b) { return !b.hidden; }); i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
  });
  (function () {   /* swipe: left for the next photo, right for the one before */
    var x0 = null, y0 = 0;
    $("lb-f").addEventListener("pointerdown", function (e) { x0 = e.clientX; y0 = e.clientY; });
    $("lb-f").addEventListener("pointerup", function (e) {
      var dx = x0 === null ? 0 : e.clientX - x0, dy = e.clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { step(dx < 0 ? 1 : -1); }
    });
    $("lb-f").addEventListener("pointercancel", function () { x0 = null; });
  })();

  /* ---------- the 3D tour: full screen over the page, through the site's cream (TOUR-HANDOFF.md) ---------- */
  var tl = $("m-tour"), tin = $("m-tour-in"), veil = $("m-veil"), tmsg = $("m-tmsg"), tx = $("m-tx"), TL = null, ORIGIN = D.tour.url ? new URL(D.tour.url).origin : "";
  function later(ms, fn) { var t = TL; TL.timers.push(setTimeout(function () { if (TL === t) { fn(); } }, ms)); }
  function say(html) { tmsg.innerHTML = ""; if (html) { setTimeout(function () { tmsg.innerHTML = html; }, 50); } }   /* empty first, so it is announced */
  function openLink() { return '<a class="btn on-pic" href="' + esc(tourHref(D.tour.stops[TL.k])) + '" target="_blank" rel="noopener">' + esc(tr("tour.open")) + "</a>"; }
  function mkFrame() {
    var f = document.createElement("iframe"), k = TL.k;
    TL.timers.forEach(clearTimeout); TL.timers = [];   /* a retry starts its own loading and slow messages */
    tin.textContent = "";
    TL.ready = false; TL.err = false;
    f.title = k === "pk" ? tr("tour.title.pk") : tr("tour.title", { k: k });
    f.setAttribute("allow", "fullscreen"); f.setAttribute("referrerpolicy", "origin");
    f.setAttribute("sandbox", "allow-scripts allow-same-origin allow-pointer-lock");
    f.src = tourHref(D.tour.stops[k]) + "&embed=1";
    TL.frame = f; tin.appendChild(f);
    veil.style.transition = "none"; veil.style.opacity = "1";
    later(600, function () { if (!TL.ready && !TL.err) { say("<p>" + esc(tr("tour.loading")) + "</p>"); } });
    later(D.tour.readyMs, function () { if (!TL.ready && !TL.err) { say("<p>" + esc(tr("tour.slow")) + "</p>" + openLink()); } });
  }
  var closing = false;   /* the layer is fading out: a new tour waits for it (the tap is taken, nothing opens) */
  function tourOpen(k, from) {
    if (closing) { return true; }
    if (!D.tour.url || layer) { return false; }
    TL = { k: k, from: from, y: window.scrollY, timers: [], frame: null, ready: false, err: false };
    tl.hidden = false; tl.style.transition = "none"; tl.style.opacity = "0"; void tl.offsetWidth;
    tl.style.transition = rm() ? "none" : "opacity .45s ease-out"; tl.style.opacity = "1";
    tl.setAttribute("aria-label", k === "pk" ? tr("tour.title.pk") : tr("tour.title", { k: k }));
    openLayer("tour", tourClose);
    mkFrame();
    tx.focus();
    return true;
  }
  function tourClose(then) {
    var t = TL, ms = rm() ? 0 : 320;
    if (!t) { return; }
    t.timers.forEach(clearTimeout); TL = null; say(""); closing = true;
    veil.style.transition = ms ? "opacity .32s ease-out" : "none"; veil.style.opacity = "1";   /* the cream rises over the tour */
    setTimeout(function () {
      tin.textContent = "";   /* the frame goes: frees the phone's memory */
      if (then) { then(); }
      tl.style.transition = rm() ? "none" : "opacity .45s ease-out"; tl.style.opacity = "0";
      setTimeout(function () { if (!TL) { tl.hidden = true; } closing = false; }, rm() ? 0 : 450);
    }, ms);
    window.scrollTo({ top: t.y, behavior: "instant" });
    if (t.from && document.contains(t.from)) { t.from.focus({ preventScroll: true }); }
  }
  tx.addEventListener("click", function () { shut(); });
  tmsg.addEventListener("click", function (e) { if (e.target.closest("[data-retry]") && TL) { say(""); mkFrame(); tx.focus(); } });   /* the retry button goes with its message */
  /* the tour's message: { source: "bch52-tour", type: "ready" | "error" }, only from the current frame and the tour's origin */
  window.addEventListener("message", function (e) {
    var d = e.data, a;
    if (!TL || !TL.frame || e.source !== TL.frame.contentWindow || e.origin !== ORIGIN || !d || d.source !== "bch52-tour") { return; }
    if (d.type === "ready" && !TL.ready) {
      TL.ready = true; TL.err = false; say("");
      veil.style.transition = rm() ? "none" : "opacity .32s ease-out"; veil.style.opacity = "0";
      later(rm() ? 0 : 340, function () { a = document.activeElement; if (a === tx || a === document.body || !a) { TL.frame.contentWindow.focus(); } });
    } else if (d.type === "error" && !TL.ready) {
      TL.err = true;
      say("<p>" + esc(tr("tour.fail")) + '</p><button type="button" class="btn on-pic" data-retry="1">' + esc(tr("tour.retry")) + "</button>" + openLink());
    }
  });

  /* ---------- taps on the page ---------- */
  var sel = $("f-depto");
  document.addEventListener("click", function (e) {
    var t = e.target, b;
    if ((b = t.closest("[data-tour]")) && !e.ctrlKey && !e.metaKey && !e.shiftKey) { if (tourOpen(b.getAttribute("data-tour"), b)) { e.preventDefault(); } return; }
    if ((b = t.closest("[data-ask]"))) { sel.value = b.getAttribute("data-ask"); window.BCH_GO("f"); return; }   /* to the form itself; the field is set, not focused: no keyboard */
    if ((b = t.closest("[data-plan]"))) { lbOpen(b, null, 0, { src: b.getAttribute("data-plan"), alt: tr(b.getAttribute("data-alt"), { n: b.getAttribute("data-n") }) }); return; }
    if ((b = t.closest(".m-ph,.m-more,.m-see"))) { lbOpen(b, GROUP[b.getAttribute("data-g")], +b.getAttribute("data-i")); }
  });

  /* the form itself: form.js (FormSubmit, shared with the computer page) */

  function draw() { drawFacts(); drawFloors(); drawGallery(); lazy(); if (layer && layer.name === "lb") { lbShow(); } }
  window.addEventListener("langchange", function () {
    draw();
    if (TL) { tl.setAttribute("aria-label", TL.k === "pk" ? tr("tour.title.pk") : tr("tour.title", { k: TL.k })); }
    if ($("l5-ps").children.length) { $("m-near-n").textContent = tr("m.near.n", { n: document.querySelectorAll("#l5-ps li").length }); }
  });
  draw();
  /* arriving with an anchor (index.html#contacto on a phone lands here with it): the blocks drawn above exist now */
  if (location.hash.length > 1 && $(location.hash.slice(1))) { $(location.hash.slice(1)).scrollIntoView(); }
  /* opening the link again (from WhatsApp, a new tab) starts at the top, not where Safari last left the page (Aubin, 11 Dec 2026) */
  else { if ("scrollRestoration" in history) { history.scrollRestoration = "manual"; } window.scrollTo(0, 0); }
})();
