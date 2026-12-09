/* Chachalacas 52 mock-up: ubicacion.html (ANIM-SPEC-4.md, 5b). The seven advantage cards in a sideways rail, the names, dots and pin on
   the still map (positions from ubicacion-map.js, which make-map.py writes from OpenStreetMap coordinates), and the four groups of
   places. Content: LOCATION-CONTENT.md (Researcher, 9 Dec 2026), sections 3 and 6; the food and cafés group is left out (not
   verified). Every word is in i18n.js. Photos: Wikimedia Commons, resized only; credits from images/ubicacion/candidates/CREDITS.md. */
(function () {
  "use strict";
  var CC = "https://creativecommons.org/licenses/", WC = "https://commons.wikimedia.org/wiki/File:";
  /* a: the title and line (loc.<a>, loc.<a>.l); f, u, m: the figure, its unit and the line under the unit (loc.m.<m>); dot: its number on
     the map, if its place is in the picture; img: the photo with its focus, alt text, author, Commons page and licence. No img: the
     figure stands on a sage area instead. */
  var ADV = [
    { k: "polanco", a: "a1", f: 5, u: "min", m: "car", dot: 1,
      img: { src: "loc-polanco-2.jpg", pos: "50% 75%", alt: "loc.alt1" } },   /* no "by": sent by Aubin, source and licence not known yet (from-aubin/NOTES.md) */
    { k: "reforma", a: "a2", f: 4, u: "min", m: "car", dot: 2,
      img: { src: "loc-reforma-2.jpg", pos: "50% 45%", alt: "loc.alt2" } },
    { k: "chapultepec", a: "a3", f: 5, u: "min", m: "car", dot: 3,
      img: { src: "loc-chapultepec.jpg", pos: "50% 40%", alt: "loc.alt3", by: "Mike Peel", page: WC + "Museo_Nacional_de_Antropolog%C3%ADa_-_Wiki_takes_Antropolog%C3%ADa_095.jpg", lic: "CC BY-SA 4.0", deed: CC + "by-sa/4.0", crop: 1 } },
    { k: "diario", a: "a4", f: 1, u: "min", m: "park", img: { src: "loc-parque.jpg", pos: "50% 70%", alt: "loc.alt4" } },
    { k: "movilidad", a: "a5", f: 60, u: "m", m: "bike",
      img: { src: "loc-ecobici.jpg", pos: "50% 55%", alt: "loc.alt5", by: "Tbhotch", page: WC + "EcoBici_CE-060.jpg", lic: "CC BY-SA 4.0", deed: CC + "by-sa/4.0", crop: 1 } },
    { k: "salud", a: "a6", f: 5, u: "min", m: "car", dot: 6, img: { src: "loc-colegio.jpg", pos: "100% 50%", alt: "loc.alt6" } },
    { k: "aeropuerto", a: "a7", f: 17, u: "min", m: "car",
      img: { src: "loc-aeropuerto-2.jpg", pos: "50% 50%", alt: "loc.alt7" } }
  ];
  /* w: minutes on foot; c: minutes by car without traffic, where the content gives one */
  var GROUPS = [
    { h: "loc.transport", items: [{ p: "bike", k: "bike", w: 1 }, { p: "ejer", k: "ave", w: 2 }, { p: "marina", k: "ave", w: 5 }, { p: "normal", k: "metro", w: 20 }, { p: "polanco", k: "metro", w: 27, c: 5 }] },
    { h: "loc.parks", items: [{ p: "park", k: "park", w: 1 }, { p: "tamayo", k: "tamayo", w: 27, c: 5 }, { p: "mam", k: "mam", w: 27, c: 5 }, { p: "mna", k: "mna", w: 31, c: 5 }] },
    { h: "loc.daily", items: [{ p: "galeno", k: "galeno", w: 2 }, { p: "comer", k: "comer", w: 9 }, { p: "julia", k: "julia", w: 12 }, { p: "walmart", k: "walmart", w: 15 }] },
    { h: "loc.health", items: [{ p: "sabino", k: "sabino", w: 3 }, { p: "donde", k: "donde", w: 14 }, { p: "pasteur", k: "pasteur", w: 21, c: 4 }, { p: "angeles", k: "angeles", w: 32, c: 5 }] }
  ];
  var tr = window.t, $ = function (s) { return document.getElementById(s); };
  var rm = window.matchMedia("(prefers-reduced-motion:reduce)"), narrow = window.matchMedia("(max-width:999.98px)");
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var rail = $("l5-rail"), act = 0, counted = {}, quiet = 0, tab = 0;
  if (!rail) { return; }

  /* ---------- the still map: names, dots and pin, in % of the picture that shows (wide or phone) ---------- */
  var ov = $("sm-ov"), sm = $("sm");
  function placeMap() {
    var M = (window.BCH_MAP || {})[narrow.matches ? "phone" : "wide"], box = sm.getBoundingClientRect(), inn = ov.parentNode, ih, off;
    /* the picture covers its box; when its top and bottom are cut, it moves down (never past its own top) until the pin is 30% from the box's top */
    inn.style.width = Math.max(box.width, box.height * (M ? M.w / M.h : 2)) + "px";   /* cover, in px: the container units in styles.css do not follow a stretched height */
    inn.style.setProperty("--dy", "0px"); ih = inn.getBoundingClientRect().height; off = (box.height - ih) / 2;
    if (M) { inn.style.setProperty("--dy", Math.min(0, Math.max(off, 0.3 * box.height - M.pin[1] / 100 * ih)) - off + "px"); }
    Array.prototype.forEach.call(ov.children, function (el) {
      var p = M && M[el.getAttribute("data-p")], r;
      el.hidden = !p;
      if (!p) { return; }
      el.style.left = p[0] + "%"; el.style.top = p[1] + "%"; el.style.marginLeft = "";
      r = el.getBoundingClientRect();
      if (el.classList.contains("sm-nm")) {     /* a name that would be cut at the side moves in just enough to fit */
        el.style.marginLeft = Math.max(0, box.left + 8 - r.left) - Math.max(0, r.right - (box.right - 8)) + "px";
        r = el.getBoundingClientRect();
      }   /* the picture covers its box, so its edges can be cut: what doesn't fit whole is left out */
      el.hidden = r.left < box.left + 2 || r.right > box.right - 2 || r.top < box.top + 2 || r.bottom > box.bottom - 2;
    });
    (function (tag, mn) {   /* the pin's tag wins over the avenue name behind it */
      var a = tag.getBoundingClientRect(), b = mn.getBoundingClientRect();
      if (!mn.hidden && a.left < b.right + 4 && b.left < a.right + 4 && a.top < b.bottom + 4 && b.top < a.bottom + 4) { mn.hidden = true; }
    })(ov.querySelector(".sm-tag"), ov.querySelector('[data-p="marina"]'));
  }

  /* ---------- the cards ---------- */
  function figure(a, i) {
    return '<p class="adv-n"><span class="adv-f cnt"><span class="cnt-f" aria-hidden="true">' + a.f + '</span><span class="cnt-v" data-i="' + i + '">' + (counted[i] || rm.matches ? a.f : 0) + '</span></span>' +
      '<span class="adv-um"><span class="adv-u">' + a.u + '</span><span class="adv-m">' + esc(tr("loc.m." + a.m)) + "</span></span></p>";
  }
  /* each figure counts up once, the first time its card is at least 60% inside the rail: 700 ms, lands exactly */
  function count(i) {
    var t0 = performance.now(), n = ADV[i].f;
    if (counted[i]) { return; }
    counted[i] = true;
    if (rm.matches) { return; }
    (function f() {
      var q = (performance.now() - t0) / 700, el = rail.querySelector('.cnt-v[data-i="' + i + '"]');
      if (!el) { return; }
      if (q >= 1) { el.textContent = n; return; }
      el.textContent = Math.round(n * (1 - Math.pow(2, -10 * q)));
      requestAnimationFrame(f);
    })();
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { count(Array.prototype.indexOf.call(rail.children, e.target)); } });
  }, { root: rail, threshold: 0.6 });
  function drawCards() {
    io.disconnect();
    rail.innerHTML = ADV.map(function (a, i) {
      var g = a.img;
      return '<li class="adv" data-k="' + a.k + '"><figure class="adv-p">' +
        (g ? '<img src="images/ubicacion/' + g.src + '" alt="' + esc(tr(g.alt)) + '" width="1600" height="900" loading="' + (i < 5 ? "eager" : "lazy") + '" style="object-position:' + g.pos + '">' : figure(a, i)) +
        '</figure><div class="adv-b">' + (g ? figure(a, i) : "") +
        '<h3><button type="button" class="adv-go" data-i="' + i + '">' + esc(tr("loc." + a.a)) + "</button></h3>" +
        '<p class="adv-t">' + esc(tr("loc." + a.a + ".l")) + "</p>" +
        (g && !g.by ? '<p class="adv-c">' + esc(tr("loc.photo")) + ": " + esc(tr("loc.tbc")) + "</p>" : "") +
        (g && g.by ? '<p class="adv-c">' + esc(tr("loc.photo")) + ': <a href="' + g.page + '" target="_blank" rel="noopener">' + esc((g.ttl ? g.ttl + ", " : "") + g.by) + '</a>, <a href="' + g.deed + '" target="_blank" rel="noopener">' + g.lic + "</a>" + (g.crop ? ", " + esc(tr("loc.crop")) : "") + "</p>" : "") +
        "</div></li>";
    }).join("");
    Array.prototype.forEach.call(rail.children, function (li) { io.observe(li); });
    setAct(act);
  }
  function pad() { return parseFloat(getComputedStyle(rail).paddingLeft); }
  function near(li) {   /* how far the rail must move to show the whole card */
    var a = li.getBoundingClientRect(), b = rail.getBoundingClientRect(), p = pad();
    return a.left < b.left + p ? a.left - b.left - p : a.right > b.right - p ? a.right - b.right + p : 0;
  }
  /* the active card: green border, its place in the count, its dot on the map; the rail is one Tab stop */
  function setAct(i, move, focus) {
    var li;
    act = Math.max(0, Math.min(ADV.length - 1, i));
    Array.prototype.forEach.call(rail.children, function (el, j) {
      var b = el.querySelector(".adv-go");
      el.classList.toggle("on", j === act);
      b.setAttribute("aria-pressed", String(j === act)); b.tabIndex = j === act ? 0 : -1;
    });
    Array.prototype.forEach.call(ov.querySelectorAll(".sm-d"), function (d) { d.classList.toggle("on", Number(d.getAttribute("data-n")) === ADV[act].dot); });
    $("l5-pos").textContent = tr("loc.pos", { n: act + 1, t: ADV.length });
    $("l5-prev").setAttribute("aria-disabled", String(act === 0)); $("l5-next").setAttribute("aria-disabled", String(act === ADV.length - 1));
    li = rail.children[act];
    if (move) {
      quiet = Date.now() + 800;   /* this scroll is ours: when it rests, the active card stays the one chosen */
      rail.scrollTo({ left: move === "start" ? li.offsetLeft - rail.offsetLeft - pad() : rail.scrollLeft + near(li), behavior: rm.matches ? "auto" : "smooth" });
    }
    if (focus) { li.querySelector(".adv-go").focus({ preventScroll: true }); }
  }
  function edges() {
    rail.classList.toggle("more-l", rail.scrollLeft > 8);
    rail.classList.toggle("more-r", rail.scrollLeft < rail.scrollWidth - rail.clientWidth - 8);
  }
  var settle = 0;
  rail.addEventListener("scroll", function () {
    edges();
    clearTimeout(settle);
    settle = setTimeout(function () {   /* a swipe has come to rest: the card in first place becomes the active one */
      var best = 0, d = Infinity, x = rail.getBoundingClientRect().left + pad();
      if (Date.now() < quiet) { return; }
      Array.prototype.forEach.call(rail.children, function (li, j) { var e = Math.abs(li.getBoundingClientRect().left - x); if (e < d) { d = e; best = j; } });
      if (best !== act) { setAct(best); }
    }, 140);
  }, { passive: true });
  rail.addEventListener("click", function (e) { var b = e.target.closest(".adv-go"); if (b) { setAct(Number(b.getAttribute("data-i")), "near"); } });
  rail.addEventListener("focusin", function (e) { var b = e.target.closest(".adv-go"); if (b && Number(b.getAttribute("data-i")) !== act) { setAct(Number(b.getAttribute("data-i")), "near"); } });
  rail.parentNode.addEventListener("keydown", function (e) {   /* on a card (focus follows) or on an arrow button (focus stays) */
    var card = e.target.closest(".adv-go"), to = { ArrowRight: act + 1, ArrowLeft: act - 1, Home: 0, End: ADV.length - 1 }[e.key];
    if (to == null || e.altKey || e.ctrlKey || e.metaKey || !(card || e.target.closest(".l5-ar"))) { return; }
    e.preventDefault(); setAct(to, card ? "near" : "start", !!card);
  });
  $("l5-prev").addEventListener("click", function () { setAct(act - 1, "start"); });
  $("l5-next").addEventListener("click", function () { setAct(act + 1, "start"); });

  /* ---------- the four groups of places: side by side from 1000 px; below, four tabs and one panel ---------- */
  var tabs = $("l5-tabs"), ps = $("l5-ps");
  function setTab(i, focus) {
    tab = (i + GROUPS.length) % GROUPS.length;
    Array.prototype.forEach.call(tabs.children, function (b, j) { b.setAttribute("aria-selected", String(j === tab)); b.tabIndex = j === tab ? 0 : -1; });
    Array.prototype.forEach.call(ps.children, function (p, j) {
      p.hidden = narrow.matches && j !== tab;
      if (narrow.matches) { p.setAttribute("role", "tabpanel"); p.setAttribute("aria-labelledby", "l5-tab" + j); }
      else { p.removeAttribute("role"); p.setAttribute("aria-labelledby", "l5-ph" + j); }
    });
    if (focus) { tabs.children[tab].focus(); }
  }
  function drawGroups() {
    tabs.innerHTML = GROUPS.map(function (g, i) { return '<button type="button" role="tab" id="l5-tab' + i + '" aria-controls="l5-p' + i + '" data-i="' + i + '">' + esc(tr(g.h)) + "</button>"; }).join("");
    ps.innerHTML = GROUPS.map(function (g, i) {
      return '<section class="pl" id="l5-p' + i + '"><h3 id="l5-ph' + i + '">' + esc(tr(g.h)) + "</h3><ul>" + g.items.map(function (x) {
        return '<li><div><p class="pl-n">' + esc(tr("loc.p." + x.p)) + '</p><p class="pl-k">' + esc(tr("loc.k." + x.k)) + '</p></div><p class="pl-t"><span class="pl-f">' + x.w +
          '</span><span class="pl-u">' + esc(x.c ? tr("loc.walkcar", { n: x.c }) : tr("loc.walkonly")) + "</span></p></li>";
      }).join("") + "</ul></section>";
    }).join("");
    setTab(tab);
  }
  tabs.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { setTab(Number(b.getAttribute("data-i"))); } });
  tabs.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); setTab(tab + (e.key === "ArrowRight" ? 1 : -1), true); }
  });

  function draw() { drawCards(); drawGroups(); edges(); placeMap(); }
  window.addEventListener("langchange", draw);
  window.addEventListener("resize", function () { placeMap(); edges(); });
  narrow.addEventListener("change", function () { setTab(tab); placeMap(); });
  draw();
})();
