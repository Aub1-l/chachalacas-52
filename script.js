/* Chachalacas 52 mock-up, version 3, round 4. One FLATS object feeds the chooser's details and the form; one MEDIA object holds every clip and still.
   Order of this file: data, helpers, picture placing, review dock, opening film (two parts, ends on the chooser), chooser in two steps
   (floor, then flat), tour hand-over, review panel, links. The menu and the review bar's hide and show are in menu.js. */
(function () {
  "use strict";
  /* a flat's facts as numbers (data.js, shared with the phone page); the words come from i18n.js through fx(k) */
  var DATA = window.BCH_DATA, FLATS = DATA.flats;
  function parkT(n) { return n === 1 ? tr("park.1") : tr("park.n", { n: n }); }
  function fx(k) {
    var f = FLATS[k];
    return { floor: tr("floor", { n: f.n }), area: tr("area", { n: f.area }), beds: tr("beds", { n: f.beds }), baths: tr(f.wc ? "baths.wc" : "baths", { n: f.baths }), price: f.price, park: parkT(f.park) };
  }
  /* the building: what the opening says, as small cards (a label over a value) that arrive one by one. Nothing about a single flat here. */
  var BUILDING = {
    name: "Chachalacas 52",
    facts: [
      { l: "fact.loc", v: "Verónica Anzures, Ciudad de México" },
      { l: "fact.apts", v: "fact.apts.v", id: 1 },
      { l: "fact.park", v: "fact.park.v", id: 1 },
      { l: "fact.end", v: "fact.end.v", id: 1 },
      { l: "fact.price", price: DATA.from, id: 1 },   /* "Desde MXN 6,375,000" (the lowest price in data.js), counted up once (cnt*) */
      { l: "fact.fin", v: "fact.fin.v", id: 1 }       /* "Acabados premium: mármol, granito y madera" (Aubin, 10 Dec 2026); last, so the price keeps index 4 */
    ]
  };
  /* step 1 of the chooser: what each choice on the building leads to. to: the step in MEDIA.to that flies there (one clip per floor). */
  var FLOORS = {
    n2: { n: 3, flats: ["301", "302"], to: "f3" },
    n1: { n: 2, flats: ["201", "202"], to: "f2" },
    pb: { n: 1, flats: ["101"], to: "f1" },
    pk: { flats: [], to: "pk" }
  };
  function nm(fk) { return fk === "pk" ? tr("parking") : tr("floor", { n: FLOORS[fk].n }); }
  /* THE CLIP SET comes from media-set.js (window.BCH_SET), which make-media.py writes from the 3D session's index.json (set_v6) and
     zones file: every fly-in and "into" clip with its reversed copy and last frame, the opening's two parts, the Blender frame the
     clips start on, each flat's shape and entry point, and the part of each floor view that must stay in view. When the set changes,
     run make-media.py; nothing in this file changes. What stays here: the AI and old versions, the chooser's two realistic stills,
     the furniture stills and the tour.
     Steps are named by what they do: to.f1, to.f2, to.f3, to.pk fly from the chooser to a floor's view from above (one clip and one
     still per floor), into.<flat> goes from that view into the flat.
     cues = seconds into part 1 (film time, which follows the scroll both ways) at which the title leaves (title), each fact arrives (f). The facts stay until the return (the zoom-out, clip 9) starts, then leave together. Clip 1 v5: balcony at 7.46 s, door plane at 8.375 s. */
  var tr = window.t;   /* i18n.js: tr("id", {k: v}); named tr because t is a local name all over this file */
  var SET = window.BCH_SET;
  function fly(n, name, key, ai) { var v = { blender: SET.to[key] }; if (ai) { v.ai = ai; } return { n: n, name: name, def: "blender", v: v, top: SET.to[key].top }; }
  /* a furniture still fits one clip only: it is used while the set still has that clip (on = the clip's source name) */
  function onlyFor(part, key, from, val) { return SET[part][key].from === from ? val : null; }
  function inn(n, k, empty) { var x = SET.into[k]; return { n: n, name: "Into " + k, src: x.src, rev: x.rev, dur: x.dur, eye: x.eye, eyeEmpty: empty || null }; }
  var MEDIA = {
    open: { ready: true,                                          // false = no Blender opening: AI clip by default, crossfade stand-in for the return
      rest: true,   // realistic version: at rest the sharp facade (index.html, media/01-opening-rest-*.jpg) shows, the film dissolves in at the first scroll; false = the film's own first frame at rest, as before 10 Dec 2026
      ret: { n: 9, name: "Opening return to chooser", src: SET.ret.src, dur: SET.ret.dur },
      v: {
        /* the realistic dusk pair (MAGI-2, approved 9 Dec 2026): same path as the Blender clip, so the same cues; it has its own return (ret) */
        real:    { tag: "Realistic dusk (MAGI-2)", name: "Opening, front approach", src: "media/01-opening-magi2.mp4", dur: 10.0,
                   first: "media/01-opening-magi2-first.jpg", last: "media/01-opening-magi2-last.jpg",
                   ret: { n: 9, name: "Opening return to chooser", tag: "Realistic dusk (MAGI-2)", src: "media/09-opening-return-magi2.mp4", dur: 4.042 },
                   ttl: "left", cues: { title: 2.3, f: [2.9, 4.25, 5.6, 6.95, 8.3, 9.65] } },
        blender: { tag: "Blender preview", name: "Opening, front approach", src: SET.open.src, dur: SET.open.dur, first: SET.chooserClip, last: SET.open.last,
                   ttl: "left", cues: { title: 2.3, f: [2.9, 4.25, 5.6, 6.95, 8.3, 9.65] } },
        ai:      { tag: "AI clip", name: "Opening", note: "not connected at the balcony door, to be redone", src: "media/ai-opening.mp4", dur: 10.417,
                   first: "media/ai-opening-first.jpg", last: "media/ai-opening-last.jpg", bridge: true,
                   ttl: "left", cues: { title: 2.3, f: [2.9, 4.1, 5.3, 6.5, 7.7, 8.9] } },
        old:     { tag: "Blender preview, old path", name: "Opening, street walk", src: "media/clip1-opening.mp4", dur: 10.0, first: "media/opening-first.jpg", last: "media/eye-201.jpg",
                   ttl: "right", cues: { title: 2.5, f: [3.1, 4.45, 5.8, 7.15, 8.5, 9.85] } } } },
    /* phones (under 900 px): the computer's opening picture, cut at the sides by styles.css, and over it the same film on the 960 px
       encodes, cut to the phone frame. film: false = the still only, as before. path: where the phone's window sits on the frame, as a
       share of its width, by clip time (the building's middle, then 201's balcony left of centre, then the room); measured on the clip's
       frames every 0.25 to 0.5 s. zoom: by then the picture has grown from the still's fit (178vw, blurred sky above) to fill the stage. */
    openPhone: { still: "media/01-opening-rest-1920.jpg", film: true, src: "media/01-opening-magi2-960.mp4", ret: "media/09-opening-return-magi2-960.mp4",
                 path: [[0, 0.5], [3.5, 0.5], [5, 0.42], [9.5, 0.5]], zoom: 3 },
    /* the chooser still in two lights (the realistic pair, 2880 x 1620, same shot as the Blender frame). clip: the Blender frame every
       fly-in starts on and the opening's return ends on; a 300 ms crossfade joins it to the still that shows. */
    chooser: { def: "dusk", pkClip: "clip" /* "clip" = the realistic car park clip (real.pk below), "fade" = a 500 ms crossfade to the realistic view from above (media/top-parking-v9.jpg), "blender" = the Blender clip 5 and its still */, pkDay: true /* with "clip": Day plays it too, toned like the floors; false = Day crossfades */, dayReal: true /* Day plays the realistic floor clips too (toned to daylight over their dusk frames); false = Day goes back to the Blender set */, clip: SET.chooserClip, v: { dusk: "media/chooser-dusk-v4.jpg", day: "media/chooser-day-v4.jpg" } },   /* v4: the 4K dusk and the new day facade laid on chooser-dusk-v3.jpg (make-stills.py) */
    backRate: 2,                                                  // every reversed clip plays this many times faster
    to: {                                                         // chooser to a floor's view from above; top = the clip's last frame
      f1: fly(2, "Building to floor 1", "f1"),
      f2: fly(3, "Building to floor 2", "f2", { src: "media/ai-to-201.mp4", rev: "media/ai-to-201-rev.mp4", dur: 5.042, first: "media/ai-to-201-first.jpg", last: "media/ai-to-201-last.jpg", bridge: true }),
      f3: fly(4, "Building to floor 3", "f3"),
      pk: fly(5, "Building to car park", "pk")
    },
    /* the realistic dusk fly-ins (MAGI-2, approved 9 Dec 2026), on the v7 cameras. They start on the dusk chooser picture, so they are
       used only when "Atardecer" is chosen; "Día" keeps the Blender clips and stills. top: the still after the clip (its own last frame;
       floor 2 has a sharper picture that coincides with it). out: each flat's shape and entry point on that still (the v6 zones; floor 3's
       clip ends 17 px left and 15 px above the Blender frame, so its zones are moved by that). focus: the part that must stay in view.
       nudge: how far the clip's first frame sits from the chooser picture, in 1920 x 1080 px (measured): the clip is drawn moved back by
       that much at its chooser end and eases to its own place over 0.7 s, inside the camera's move, so the dissolve shows no double image.
       empty: the same view without furniture ("Unfurnished"), drawn over top. For now the Blender HD empty views, aligned onto top and
       baked into the file (MEDIA.md); realistic ones replace them as files of the same name. */
    real: {
      f1: { src: "media/02-floor1-magi2.mp4", rev: "media/02-floor1-magi2-rev.mp4", dur: 5.0, first: "media/02-floor1-magi2-first.jpg", top: "media/02-floor1-top.jpg", nudge: [0, 6],
            empty: "media/02-floor1-empty.jpg", focus: [452, 1310, 184, 952, 1],
            out: { "101": { d: "M452 372L1158 952L1310 810L1045 620L1163 530L1048 455L1139 392L800 184Z", x: 1114, y: 713 } } },
      f2: { src: "media/03-floor2-magi2.mp4", rev: "media/03-floor2-magi2-rev.mp4", dur: 5.0, first: "media/03-floor2-magi2-first.jpg", top: "media/03-floor2-magi2-top.jpg", empty: "media/03-floor2-empty.jpg" },
      f3: { src: "media/04-floor3-magi2.mp4", rev: "media/04-floor3-magi2-rev.mp4", dur: 5.0, first: "media/04-floor3-magi2-first.jpg", top: "media/04-floor3-magi2-last.jpg", nudge: [16, 14], empty: "media/04-floor3-empty.jpg",
            focus: [435, 1536, 169, 975, 1],
            out: { "301": { d: "M435 357L1189 975L1341 829L1026 604L1057 580L1024 557L1035 549L955 494L874 550L745 455L826 404L616 259Z", x: 1161, y: 813 },
                   "302": { d: "M616 259L826 404L903 355L1032 440L955 494L1035 549L1046 540L1080 563L1104 544L1417 755L1536 640L783 169Z", x: 1375, y: 622 } } }
    },
    into: {                                                       // a floor's view from above to eye level in a flat; eye = the clip's last frame
      "101": inn(6, "101", onlyFor("into", "101", "06-into-101-v2", "media/hd-eye-101-empty.jpg")),
      "201": inn(7, "201"), "202": inn(8, "202"), "301": inn(10, "301"), "302": inn(11, "302")
    },
    /* furniture pair for a flat's view from above. A flat without one has no "Con muebles / Sin muebles" switch. 101's pair was
       rendered on the v5 floor 1 view and goes away by itself when that view is replaced. The 201 and 202 pairs (hd-top-201*,
       hd-top-202*) were rendered on the old flat views and don't fit the v6 floor views, so they are out. */
    unfurnished: true,   /* the Furnished / Unfurnished switch on floors 1, 2 and 3 (real.*.empty; the 101 pair below on the Blender frame). false = no switch, the tour always opens furnished */
    hd: {
      "101": onlyFor("to", "f1", "02-building-to-101-v5", { on: "media/hd-top-101.jpg", off: "media/hd-top-101-empty.jpg" })
    },
    tour: {
      url: DATA.tour.url,      // data.js ("" = link pending)
      embed: true,             // true = mode B (embed=1, the clip's camera in view= and a ready message). false = mode A (the tour's own start screen).
      stops: DATA.tour.stops,   // data.js. pk: by the lift core at the front of the car park, looking to the back
      /* the camera of each clip's last frame: x,y,z,yaw,pitch,fov (TOUR-HANDOFF.md, section 3). The tour takes the clip's lens itself
         and fits it like object-fit:cover, so its frame has the clip's box and is not scaled. */
      view: { "101": "16.64,3.4,3.19,180,-5.049,53.702", "201": "18.95,2.35,6.19,180,-5.049,53.702", "202": "18.95,8.165,6.19,180,-5.049,53.702",
              "301": "18.95,2.35,9.19,180,-5.049,53.702", "302": "18.95,8.165,9.19,180,-5.049,53.702",
              pk: "15.7,2.7,0.31,158,-7,66" },   // the car park's arrival view (tested on the live tour, 9 Dec 2026): bay lines, rear bays, columns, the door to the lift hall
      clips: false,
      fade: "white",   /* how the picture hands over to the tour and back: "white" = through the site's off-white, "cross" = a plain cross-fade */            // false = a flat is entered by a plain fade from its view from above (Aubin, 9 Dec 2026: "for now"). true = the "into" clips 06, 07, 08, 10, 11 play first, as before; the clips and their code are kept.
      readyMs: DATA.tour.readyMs   // data.js: 12 s until the tour's faster build is live (one wait was 9.5 s)
    }
  };
  /* the car park's realistic clip, v9 (MAGI-2, Aubin 10 Dec 2026: "Use this film"): from the dusk chooser picture (0.5 px) to the new
     view from above, 5 s, not trimmed (the camera eases in until its last frame). top-parking-v9.jpg, the still after it, is laid on
     its last frame (0.2 px). No nudge. The AI Studio clip (05-parking-aistudio*, on top-parking-v7.jpg) stays in media/, unused. */
  if (MEDIA.chooser.pkClip === "clip") {
    MEDIA.real.pk = { src: "media/05-parking-v9.mp4", rev: "media/05-parking-v9-rev.mp4", dur: 5.0, first: "media/05-parking-v9-first.jpg", top: "media/top-parking-v9.jpg" };
  }
  /* each flat's shape and the point that leads inside, in the 1920 x 1080 frame of its floor's view from above (from the set). The
     shape is the hit area in the floor view and the hole in the veil once the flat is chosen. */
  var OUT = {};
  Object.keys(SET.out).forEach(function (k) {
    var o = SET.out[k];
    OUT[k] = { d: o.d, x: o.x, y: o.y, l: k === "101" ? "Entrance" : "Living room", w: k === "101" ? "101" : "sala" };   /* l: for the review panel; the visitor's words are w.* and l.* in i18n.js */
  });
  /* the car park's point: the tour's stop comun.cajones, tour (15.7, 2.7), on the floor (z -1.29) in bay 10, beside the lift core's
     south wall and its door to the lift hall, about 5 m in from the street. Calculated 11 Dec 2026 with the clip's camera (CAMERA-PATHS.md:
     from (24.85, -11.75, 22.75) to (7.85, 5.25, -1.29), 35 mm): on top-parking-v9.jpg the floor is one level (v7 showed a raised
     surface there, so the point stood at 1212, 820, straight above the stop); the two cistern lids land within 2.2 px and bay 07's
     painted outline on its projection. (no shape, no clip)
     side "l": its label stands left of the point, which on phones sits too far right for the label to fit after it */
  OUT.pk = { x: 1203, y: 877, l: "Enter the car park", w: "pk", side: "l" };
  /* the part of each picture that must stay in view, in picture units: left, right, top, bottom, and which end gives way (0 top, 1 bottom).
     building: the facade on the chooser picture (columns 668 to 1252, rooftop plant tips 184, pavement edge 896). to-*: from the set. */
  var FOCUS = { building: [668, 1252, 184, 896, 0.5], eye: [0, 1920, 0, 1080, 0.5] };
  Object.keys(SET.focus).forEach(function (k) { FOCUS[k] = SET.focus[k]; });
  Object.keys(MEDIA.real).forEach(function (sk) { var r = MEDIA.real[sk]; FOCUS["to-" + sk + "-real"] = r.focus || FOCUS["to-" + sk]; Object.keys(r.out || {}).forEach(function (k) { r.out[k].l = OUT[k].l; r.out[k].w = OUT[k].w; }); });
  /* step 1: the four floor zones on the chooser picture (1920 x 1080 units). Each runs from the middle of the slab above it to the
     middle of the slab below it, and from the outer edge of the left marble fin to the outer edge of the right one. Measured on
     media/chooser-dusk.jpg (the day still gives the same lines); re-measure here when the picture changes. split: the centre of the
     mesh column, for flat halves if they are wanted again. */
  var ZONES = { x: [665, 1254], split: 965, rows: { n2: [253, 439], n1: [439, 622], pb: [622, 739], pk: [739, 885] } };
  var TAG = { ai: "AI clip", blender: "Blender preview", real: "Realistic dusk (MAGI-2)" };
  if (MEDIA.chooser.pkClip !== "blender") { MEDIA.to.pk.top = "media/top-parking-v9.jpg"; }
  Object.keys(MEDIA.real).forEach(function (sk) { var r = MEDIA.real[sk]; r.soft = true; MEDIA.to[sk].v.real = r; MEDIA.to[sk].def = "real"; });

  /* read-only address options, for tests; the script never writes the address */
  var Q = new URLSearchParams(location.search), TOUR = MEDIA.tour, RDY = MEDIA.open.ready, RET = MEDIA.open.ret;
  var STUB = { stub: "ready", "stub-slow": "slow", "stub-fail": "fail", "stub-a": "a" };
  if (Q.get("tour") === "none") { TOUR.url = ""; }
  else if (Object.prototype.hasOwnProperty.call(STUB, Q.get("tour"))) { TOUR.url = "tour-stub.html?m=" + STUB[Q.get("tour")]; TOUR.embed = Q.get("tour") !== "stub-a"; }
  function openOk(key) { return key === "ai" || key === "old" || ((key === "blender" || key === "real") && RDY); }
  var VAR = { open: openOk(Q.get("open")) ? Q.get("open") : RDY ? "real" : "ai", c3: Q.get("c3") === "ai" ? "ai" : MEDIA.to.f2.def, light: MEDIA.chooser.def };
  function chooser() { return MEDIA.chooser.v[VAR.light]; }

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var sec = $("#departamentos"), sel = $("#f-depto"), nombre = $("#f-nombre");
  var mq = window.matchMedia("(min-width:900px)"), mqRm = window.matchMedia("(prefers-reduced-motion:reduce)"), mqTouch = window.matchMedia("(hover:none)");
  function wide() { return mq.matches; }
  function rm() { return mqRm.matches; }
  function clamp(x, a, b) { return Math.min(b, Math.max(a, x)); }
  function smooth(q) { q = clamp(q, 0, 1); return q * q * (3 - 2 * q); }
  function dockPx() { return $("#rv").offsetHeight; }
  function jump(el) { el.scrollIntoView({ behavior: "auto", block: "start" }); }
  /* focus el and move the page only as far as needed to keep it between the window top and the dock */
  function focusV(el) {
    if (!el) { return; }
    el.focus({ preventScroll: true });
    var r = el.getBoundingClientRect(), b = window.innerHeight - dockPx();
    if (r.bottom > b) { window.scrollBy(0, r.bottom - b + 8); } else if (r.top < 0) { window.scrollBy(0, r.top - 8); }
  }
  function goSec(el) { var h = $("h1,h2", el) || el; h.tabIndex = -1; jump(el); h.focus({ preventScroll: true }); }

  /* a 16:9 picture that always covers a window W x H: how big it is and where it sits, so that the part named in FOCUS stays in view.
     The chooser and the end of the opening film both use it, which is why the film can stop on the chooser's picture with no jump. */
  function place(key, W, H) {
    var f = FOCUS[key], s = Math.max(W / 1920, H / 1080), vis = H / s, h = f[3] - f[2];
    var tx = -clamp((f[0] + f[1]) / 2 * s - W / 2, 0, 1920 * s - W);
    var top = vis >= h ? (f[2] + f[3]) / 2 * s - H / 2 : (f[2] + (h - vis) * f[4]) * s;
    return { s: s, tx: tx, ty: -clamp(top, 0, 1080 * s - H) };
  }
  function putBox(el, a, b, t) {
    el.style.setProperty("--s", a.s);
    el.style.setProperty("--tx", a.tx + (b ? (b.tx - a.tx) * t : 0) + "px");
    el.style.setProperty("--ty", a.ty + (b ? (b.ty - a.ty) * t : 0) + "px");
  }

  /* clips: fetched whole and played from a blob address, because the test server can't answer range requests and Chrome then can't seek.
     Opened from a file, fetch fails and the plain path is used. One request per clip. */
  var blobs = new Map();
  function load(src) {
    if (!blobs.has(src)) {
      blobs.set(src, fetch(src).then(function (r) { if (!r.ok) { throw new Error(r.status); } return r.blob(); })
        .then(function (b) { return URL.createObjectURL(b); }).catch(function () { return src; }));
    }
    return blobs.get(src);
  }
  function mkVideo() {
    var v = document.createElement("video");
    v.muted = true; v.playsInline = true; v.preload = "auto"; v.disablePictureInPicture = true; v.tabIndex = -1;
    v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true");
    return v;
  }

  /* form */
  /* Book a visit is a glass sheet that slides over the pinned chooser with the scroll (styles.css). Arriving by a button shows the same
     rise: the film is first put on its end (toChooser), the page jumps to where the sheet's top is at the window's bottom edge, then
     scrolls by script to the sheet's resting place in 900 ms (its top at half the stage; higher, down to 18%, only when the form needs the room: fit()). Any wheel, touch or key stops it where it is. Stacked layout (phones):
     no pin, a plain jump. Reduced motion: an instant jump to the end. */
  var con = $("#contacto"), sheet = $(".c-sheet"), RISE = { raf: 0, cut: false };
  /* how much of the stage the sheet takes when it rests (--rise, wide layout): half, or as much as its content needs, at most 82% */
  function fit() {
    var S = window.innerHeight - dockPx(), r, rest = $(".c-rest"), lg = $(".c-sheet .legal"), lo = $(".c-in .c-logo"), a, b;
    /* the sheet rests (RISE.rest, set on .c-rest as --rest, and --rise) as high as its content, measured at no minimum height */
    if ($("#stg").getAttribute("data-lay") !== "wide") {
      root.style.setProperty("--rise", ""); root.style.setProperty("--rest", "");
      RISE.h = RISE.rest = 0;
    } else {
      sheet.style.minHeight = rest.style.minHeight = "0px";
      r = sheet.offsetHeight;
      sheet.style.minHeight = rest.style.minHeight = "";
      RISE.rest = RISE.h = Math.round(Math.max(0.5 * S, Math.min(r, 0.82 * S)));
      root.style.setProperty("--rest", RISE.rest + "px"); root.style.setProperty("--rise", RISE.h + "px");
    }
    /* the legal line (five lines since the furniture sentence) stands beside the logo only where it would otherwise touch it */
    if (lg && lo) {
      lg.classList.remove("by-logo"); a = lg.getBoundingClientRect(); b = lo.getBoundingClientRect();
      if (a.width && b.height && a.top < b.bottom + 12 && a.bottom > b.top && a.left < b.right) { lg.classList.add("by-logo"); }
    }
  }
  function riseY() {   /* a: the sheet's top at the bottom edge; b: at rest (the page's end, unless the form is taller than 82% of the stage) */
    var S = window.innerHeight - dockPx(), top = window.scrollY + con.getBoundingClientRect().top, max = document.documentElement.scrollHeight - window.innerHeight;
    return { a: Math.min(top - S, max), b: Math.min(top - (S - (RISE.rest || 0.82 * S)), max) };
  }
  /* stacked layout: the sheet's top at the top of the window, or the page's end */
  function stackRest() {
    var y = window.scrollY + con.getBoundingClientRect().top - (parseFloat(getComputedStyle(con).scrollMarginTop) || 0);
    window.scrollTo(0, Math.max(0, Math.min(y, document.documentElement.scrollHeight - window.innerHeight)));
  }
  function riseStop() { if (RISE.raf) { cancelAnimationFrame(RISE.raf); RISE.raf = 0; RISE.cut = true; } }
  ["wheel", "touchmove", "keydown", "pointerdown"].forEach(function (n) { window.addEventListener(n, riseStop, { passive: true }); });
  function enquire(n) {
    var f = n ? sel : nombre, y, y0, t0;
    riseStop(); RISE.cut = false;
    if (n) { sel.value = n; }
    if (film() && !O.gone) { toChooser(); }
    if ($("#stg").getAttribute("data-lay") !== "wide") { stackRest(); f.focus({ preventScroll: true }); return; }
    y = riseY();
    if (rm()) { window.scrollTo(0, y.b); f.focus({ preventScroll: true }); return; }
    if (window.scrollY < y.a) { window.scrollTo(0, y.a); }
    y0 = window.scrollY; t0 = performance.now();
    (function step() {
      var q = (performance.now() - t0) / 900;
      if (q >= 1 || Math.abs(y.b - y0) < 2) { RISE.raf = 0; window.scrollTo(0, y.b); f.focus({ preventScroll: true }); return; }
      window.scrollTo(0, y0 + (y.b - y0) * (1 - Math.pow(2, -10 * q)));   /* 1 - 2^(-10q) is the curve of cubic-bezier(.16,1,.3,1) */
      RISE.raf = requestAnimationFrame(step);
    })();
  }
  /* the chooser and the glass: whatever the sheet covers or cuts fades out and is out of reach (.cut in styles.css, and inert), each
     control on the same test; what stands whole above the sheet stays in use. The arrival sweep stops as soon as the sheet enters, and
     a lit floor goes dark when the sheet reaches it. Read from the layout, so scrolling back undoes it. */
  var CUTS = ".pick,.amp,.finfo-w,.det,.back,.lite,.flr span,.zn,.fl,.spot,#stg-tour,#stg-ui>*";
  function underSheet() {
    var st = $("#stg"), S = window.innerHeight - dockPx(), top = sheet.getBoundingClientRect().top, wd = st.getAttribute("data-lay") === "wide", z;
    if (!(wd && top < S - 1) && !st.querySelector(".cut")) { return; }   // sheet down and nothing cut: no per-control layout reads (fly-in clips call this every frame)
    $$(CUTS, st).forEach(function (el) {
      var r = el.getBoundingClientRect(), cut = wd && top < S - 1 && r.height > 0 && r.bottom > top;
      if (el.classList.contains("cut") !== cut) { el.classList.toggle("cut", cut); if (el instanceof HTMLElement) { el.toggleAttribute("inert", cut); } }
    });
    if (wd && top < S - 1) {
      if (SW.arm) { clearTimeout(SW.arm); SW.arm = 0; }
      if (C.sweep) { over = null; stopSweep(); }
      z = C.view === "building" && C.shown && $('.zn[data-band="' + C.shown + '"]', st);
      if (z && z.classList.contains("cut")) { over = null; show(null); }
    }
  }
  window.addEventListener("scroll", underSheet, { passive: true });
  window.addEventListener("resize", underSheet);
  /* the chooser also changes while the sheet rests (a floor lit from the list, a fly-in, a panel that opens): test again then */
  (function () {
    var st = $("#stg"), due = 0;
    function again() { if (!due) { due = requestAnimationFrame(function () { due = 0; underSheet(); }); } }
    new MutationObserver(again).observe(st, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "style", "hidden", "data-view"] });
    st.addEventListener("transitionend", again);
  })();
  /* the pointer's light on the sheet: --mx and --my trail the pointer with a 120 ms time constant; the layer fades in and out (styles.css).
     Not on touch, with reduced motion, reduced transparency or more contrast. */
  (function () {
    var p = null, t = null, raf = 0, last = 0;
    if (mqTouch.matches || rm() || window.matchMedia("(prefers-reduced-transparency:reduce),(prefers-contrast:more)").matches) { return; }
    function f(now) {
      var k = 1 - Math.exp(-(now - last) / 120);
      last = now;
      p.x += (t.x - p.x) * k; p.y += (t.y - p.y) * k;
      sheet.style.setProperty("--mx", p.x.toFixed(1) + "px"); sheet.style.setProperty("--my", p.y.toFixed(1) + "px");
      raf = Math.abs(t.x - p.x) + Math.abs(t.y - p.y) > 0.5 ? requestAnimationFrame(f) : 0;
    }
    sheet.addEventListener("pointermove", function (e) {
      var r = sheet.getBoundingClientRect();
      if (e.pointerType === "touch") { return; }
      t = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (!sheet.classList.contains("lit")) { p = { x: t.x, y: t.y }; sheet.classList.add("lit"); }
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(f); }
    });
    sheet.addEventListener("pointerleave", function () { sheet.classList.remove("lit"); });
  })();
  /* the form itself: form.js (FormSubmit, shared with the phone page) */

  /* ---------- review dock (English, not part of the site) ---------- */
  var rvNow = $("#rv-now"), rvTime = $("#rv-time"), rvReplay = $("#rv-replay"), rvAll = $("#rv-all"), rvPanel = $("#rv-panel");
  var now = { text: "", replay: null, slot: null };   // slot: "open" (three versions), "c3" (two), "b" (Blender only) or null (a still)
  var COV = null;                                     // which stage the dock is showing: "open" or "exp"
  function syncVar() {
    $$("[data-var]").forEach(function (b) {
      var key = b.getAttribute("data-var"), slot = b.getAttribute("data-slot") || now.slot;
      var has = slot === "open" ? openOk(key) && !(ph() && key !== "real") : slot === "c3" ? key !== "old" : slot === "b" && key === (now.text.indexOf(TAG.real) > -1 ? "real" : "blender");   /* a slot with one version: the one that is playing */
      b.disabled = !has;
      if (has) { b.removeAttribute("title"); } else { b.title = slot === "open" && key === "blender" ? "Switched off (MEDIA.open.ready)" : "No such version yet"; }
      b.setAttribute("aria-pressed", String(has && (slot === "b" || VAR[slot] === key)));
    });
  }
  function setNow(text, replay, slot) {
    now.text = text; now.replay = replay || null; now.slot = slot || null;
    rvNow.textContent = text;
    rvReplay.disabled = !replay;
    if (!replay) { rvTime.textContent = ""; }
    syncVar();
  }
  /* the chooser keeps its own label and time (C.lab, C.time) and writes them to the dock only while the chooser is what the dock shows */
  function cNow(text, replay, slot) {
    C.lab = [text, replay || null, slot || null]; C.time = "";
    if (COV !== "open") { COV = "exp"; setNow(text, replay, slot); }
  }
  function hold() { C.lab[0] += " · holding last frame"; if (COV === "exp") { now.text = rvNow.textContent = C.lab[0]; } }
  function time(t, d) { rvTime.textContent = "t " + t.toFixed(1) + " / " + d.toFixed(1) + " s"; }
  function cTime(t, d) { C.time = "t " + t.toFixed(1) + " / " + d.toFixed(1) + " s"; if (COV === "exp") { rvTime.textContent = C.time; } }
  function lab(n, name, reuse, vk, dur, back, extra) {
    return "Clip " + n + (back ? " back" : "") + " · " + name + (reuse ? ", " + reuse : "") + " · " + TAG[vk] + (back ? ", reversed, " + MEDIA.backRate + "x" : "") +
      " · " + (back ? String(+(dur / MEDIA.backRate).toFixed(2)) : dur.toFixed(1)) + " s" + (extra || "");
  }
  function closePanel(focus) {
    if (rvPanel.hidden) { return; }
    rvPanel.hidden = true; rvAll.setAttribute("aria-expanded", "false");
    if (focus) { rvAll.focus(); }
  }
  rvAll.addEventListener("click", function () {
    if (!rvPanel.hidden) { closePanel(true); return; }
    rvPanel.hidden = false; rvAll.setAttribute("aria-expanded", "true");
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !rvPanel.hidden) { closePanel(true); } });
  rvReplay.addEventListener("click", function () { if (now.replay) { now.replay(); } });
  $("#rv-hide").addEventListener("click", function () { closePanel(); });   /* menu.js hides the bar itself */
  function setVar(slot, key) {
    if (slot === "open") { if (openOk(key) && !(ph() && key !== "real")) { oSetVar(key); replayOpen(); } }   /* the phone film exists for the realistic version only */
    else if (slot === "c3" && key !== "old") { VAR.c3 = key; rvPlay("floor", "n1"); }
  }
  $("#rv-var").addEventListener("click", function (e) {
    var b = e.target.closest("[data-var]");
    if (b && !b.disabled) { setVar(now.slot, b.getAttribute("data-var")); }
  });
  /* "Panels 1 · 2 · 3": the three text styles of the information panels, to compare in place. ?panel=2 or 3 starts on that one. */
  function setPan(n) {
    if (n === "1") { root.removeAttribute("data-panel"); } else { root.setAttribute("data-panel", n); }
    $$("[data-pan]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-pan") === n)); });
  }
  $("#rv-pan").addEventListener("click", function (e) { var b = e.target.closest("[data-pan]"); if (b) { setPan(b.getAttribute("data-pan")); } });
  if (Q.get("panel") === "2" || Q.get("panel") === "3") { setPan(Q.get("panel")); }

  /* ---------- opening: the film follows the scroll (from 900 px, without reduced motion) ----------
     One clock, cur, in seconds: part 1 (the way in) from 0 to d1, then the return from d1 to d1 + d9. The return is clip 9 when
     open.ready is true, and until then a crossfade to the chooser picture over the same stretch of scroll. */
  var oSec = $("#apertura"), track = $(".open-track"), oStage = $(".open-stage"), oStill = $(".open-still");
  var v1 = $('.open-v[data-part="1"]'), v9 = $('.open-v[data-part="9"]'), oBox = $("#open-box"), oLast = $("#open-last");
  var ttl = $(".open-ttl"), oiB = $("#oi-b"), oiL = [], GO_STAY = 1.5, oGo = $("#open-go"), oSkip = $("#open-skip"), oHint = $(".open-hint"), oEnd = null;
  /* src: clip asked for; has: clip v1 holds; has9: v9 holds clip 9; ph: part playing in a replay; on1, on9: that part is really playing;
     seg: part the label names; gone: the film has ended at the bottom of its track and the chooser under it shows */
  var O = { cur: 0, want: 0, shown: -1, shown9: -1, raf: 0, last: 0, play: false, ph: 1, on1: false, on9: false, vis: false, src: "", has: "", has9: false, rid: 0, seg: 1, gone: false, dir: 0, pp: 0, rel: -1e9 };   /* rel: when the film last left rest (MEDIA.open.rest) */
  function ov() { return MEDIA.open.v[VAR.open]; }
  var oSrc1 = $(".open-stage source"), SHARP = [oSrc1.srcset, oStill.srcset, oStill.getAttribute("src")];   /* index.html: the sharp facade */
  function sharp() { return MEDIA.open.rest && VAR.open === "real"; }   /* the sharp facade is the still and the film waits for the first scroll */
  function oPic() {   /* srcset wins over src, so all three are set; unchanged ones are left alone so the picture does not load again */
    var s = sharp(), f = ov().first;
    [[oSrc1, "srcset", s ? SHARP[0] : f], [oStill, "srcset", s ? SHARP[1] : f], [oStill, "src", s ? SHARP[2] : f]].forEach(function (x) { if (x[0].getAttribute(x[1]) !== x[2]) { x[0].setAttribute(x[1], x[2]); } });
  }
  var OFF = false;   /* true once the visitor has gone past the chooser's first step: the opening then takes no room above the chooser */
  function film() { return (wide() || PF) && !rm() && !OFF; }
  /* ---- the phone film: armed once its two clips are loaded and seek, and only if the visitor is still at the top (the track then adds
     five screens below a page nobody has moved); otherwise the page stays as it was, the still with its timed cards ---- */
  var OP = MEDIA.openPhone, PF = false, pM = "";
  function ph() { return PF && !wide(); }   /* the phone film is the one on screen */
  function oSrc() { return ph() ? OP.src : ov().src; }
  function rSrc() { return ph() ? OP.ret : ret().src; }
  function phoneOk() { var c = navigator.connection; return !!OP.film && !wide() && !rm() && VAR.open === "real" && !(c && c.saveData) && oStage.offsetHeight <= window.innerHeight - dockPx() + 1; }   /* a stage held at its 480 px minimum (a phone on its side) would not sit on the chooser at the hand-over: the still stays */
  function phoneArm() {
    function ready(v, src) {   /* fetched whole (load()), then a seek that must land: what scrubbing needs, with no play() and no autoplay */
      return load(src).then(function (u) {
        return new Promise(function (res, rej) {
          v.addEventListener("error", rej, { once: true });
          v.addEventListener("loadedmetadata", function () { v.addEventListener("seeked", res, { once: true }); v.currentTime = 0.001; }, { once: true });
          v.src = u; v.load();
        });
      });
    }
    if (!phoneOk()) { return; }
    O.src = OP.src; O.has = ""; O.has9 = OP.ret;   /* oLoad leaves these two alone */
    Promise.all([ready(v1, OP.src), ready(v9, OP.ret)]).then(function () {
      if (!phoneOk() || window.scrollY > 4 || OFF || O.play || C.view !== "building") { return; }   /* moved on: the still stays */
      O.has = OP.src; O.shown = O.shown9 = -1; O.cur = O.want = 0; O.pp = 0;
      PF = true; root.classList.add("pfilm");   /* styles.css: the track, the pinned stage, the cards by cue (any card the timed run showed leaves, and comes back by its cue) */
      CNT.done = false; cntStop();
      oPanels(0, 0); kick();
    }, function () { if (!PF) { O.src = O.has = ""; O.has9 = false; } });   /* not loaded or not seekable: the still stays */
  }
  /* where part 1's frame sits on the phone at clip time t (x, y: its top left in the stage, h: its height): at 0 exactly the still (178vw
     fit, bottom edge, centred), at the clip's end centred cover, which is where the return's box starts (place("eye")) */
  function pathX(t) {
    var P = OP.path, i;
    for (i = 1; i < P.length; i++) { if (t <= P[i][0]) { return P[i - 1][1] + (P[i][1] - P[i - 1][1]) * smooth((t - P[i - 1][0]) / (P[i][0] - P[i - 1][0])); } }
    return P[P.length - 1][1];
  }
  function pRect(t, W, H) {
    var bh = Math.min(H, 1.78 * window.innerWidth), h0 =   /* 178vw as styles.css has it: vw counts a classic scrollbar, the stage's width does not */ Math.max(bh, W * 9 / 16), h1 = Math.max(H, W * 9 / 16), z = smooth(t / OP.zoom), h = h0 + (h1 - h0) * z, fw = h * 16 / 9;
    return { x: clamp(W / 2 - pathX(t) * fw, W - fw, 0), y: (H - h) * (1 - z / 2), h: h, z: z, bh: bh, h1: h1 };
  }
  function pPlace(cur, q, W, H) {
    var a = d1(), r = pRect(Math.min(cur, a), W, H), b, e, m, st = cur > a + 1e-3;
    v1.style.width = r.h1 * 16 / 9 + "px"; v1.style.height = r.h1 + "px";
    v1.style.transform = "translate(" + r.x.toFixed(1) + "px," + r.y.toFixed(1) + "px) scale(" + (r.h / r.h1).toFixed(5) + ")";
    /* the still's top edge fades into the blurred sky; the film's does too at first, and less as the picture grows to fill the stage */
    m = (H - r.bh - r.y) / (r.h / r.h1);
    m = r.z < 1 ? "linear-gradient(to bottom,rgb(0 0 0 / " + r.z.toFixed(3) + ") " + m.toFixed(1) + "px,#000 " + (m + 0.12 * r.bh / (r.h / r.h1)).toFixed(1) + "px)" : "none";
    if (pM !== m) { pM = m; v1.style.maskImage = v1.style.webkitMaskImage = m; }
    /* the return: its box goes from that centred cover to the chooser's picture in the stacked layout (a 3:4 window at the stage's top);
       under it the stage's green, where the chooser's floor list will be. It stays full screen while the camera is still in the flat
       (the first third of clip 9) */
    q = smooth((q - 0.35) / 0.65);
    r = pRect(a, W, H); b = place("building", win.clientWidth, win.clientHeight);
    e = { x: b.tx, y: b.ty + win.offsetTop, h: 1080 * b.s };
    oBox.style.setProperty("--s", (r.h + (e.h - r.h) * q) / 1080);
    oBox.style.setProperty("--tx", r.x + (e.x - r.x) * q + "px");
    oBox.style.setProperty("--ty", r.y + (e.y - r.y) * q + "px");
    oStage.classList.toggle("ret", st);
  }
  /* take the opening out of the page (styles.css: html.open-off) and put the scroll where the chooser stays exactly where it was.
     From then on the chooser is the top of the page, so scrolling up stops there; Replay brings the opening back. */
  function dropOpen() {
    var y;
    if (OFF || !film()) { return; }
    y = sec.getBoundingClientRect().top;
    OFF = true; root.classList.add("open-off");
    window.scrollBy(0, sec.getBoundingClientRect().top - y);
    kick();
  }
  function d1() { return ov().dur; }
  function ret() { return ov().ret || RET; }   /* the return of the version that plays: its own, else the Blender one */
  function d9() { return ret().dur; }
  function tot() { return d1() + d9(); }
  function pOf(cur) { var a = d1(); return cur < a ? 0.05 + 0.65 * cur / a : 0.80 + 0.14 * (cur - a) / d9(); }   /* scroll progress that shows film time cur */
  function oLabel() {
    var v = ov();
    O.seg = O.cur > d1() + 1e-3 ? 9 : 1; COV = "open";
    setNow(O.seg === 1 ? "Clip 1 · " + v.name + " · " + v.tag + " · " + v.dur.toFixed(1) + " s · follows scroll" + (v.note ? " · " + v.note : "")
      : RDY ? "Clip 9 · " + ret().name + " · " + (ret().tag || "Blender preview") + " · " + ret().dur.toFixed(1) + " s · follows scroll"
      : "Clip 9 · " + RET.name + " · switched off · crossfade stand-in", replayOpen, "open");
  }
  function oSpan() { return track.offsetHeight - oStage.offsetHeight; }
  function oProg() { var d = oSpan(); return d > 0 ? clamp(-track.getBoundingClientRect().top / d, 0, 1) : 0; }
  function oStart() { return window.scrollY + track.getBoundingClientRect().top; }
  function oMoved() { return Math.abs(window.scrollY - oStart()) >= 4; }   /* the page is no longer at the opening's start */
  function oLoad() {
    var s1 = oSrc(), s9 = rSrc();
    if (RDY && O.has9 !== s9) { O.has9 = s9; O.shown9 = -1; load(s9).then(function (u) { if (O.has9 === s9) { v9.src = u; v9.load(); } }); }
    if (O.src === s1) { return; }
    O.src = s1; O.has = ""; O.shown = -1; v1.classList.remove("rdy");
    load(s1).then(function (u) { if (O.src === s1) { v1.src = u; v1.load(); O.has = s1; } });
  }
  /* the clips' real lengths replace the placeholders in the manifest */
  v1.addEventListener("loadedmetadata", function () { if (O.has === ov().src && !ph() && isFinite(v1.duration) && v1.duration > 0) { ov().dur = v1.duration; if (COV === "open") { oLabel(); } } });
  v9.addEventListener("loadedmetadata", function () { if (isFinite(v9.duration) && v9.duration > 0) { ret().dur = v9.duration; } });
  function oApply() {
    var v = ov();
    oStage.setAttribute("data-ttl", v.ttl);
    if (oEnd) { oEnd.src = v.last; }
  }
  function oSetVar(key) {
    VAR.open = key;
    oPic();
    oApply();
    if (film()) { oLoad(); }
    if (COV === "open") { oLabel(); }
    syncVar(); kick();
  }
  /* what shows when, by film time cur (seconds) and scroll progress p */
  function oPanels(cur, p) {
    var c = ov().cues, a = d1(), q = clamp((cur - a) / d9(), 0, 1), end = cur >= tot() - 1e-3, ret = cur > a + 1e-3, back = cur > a + GO_STAY,   /* ret: the return has started; back: the panel and its button have left, GO_STAY seconds into it */ W = oStage.clientWidth, H = oStage.clientHeight, gone;
    var rest = sharp() && !O.play && p <= 0 && cur === 0;   /* the film hidden over the sharp facade until the page moves, and again once it is back on frame 0 */
    if (!rest && oStage.classList.contains("rest")) { O.rel = performance.now(); }
    oStage.classList.toggle("rest", rest);
    ttl.classList.toggle("out", cur >= c.title);
    oiL.forEach(function (el, i) {
      var was = el.classList.contains("on"), on = cur >= c.f[i] && !ret;
      el.classList.toggle("on", on);
      if (el === oiL[4] && on !== was) { if (on) { cntRun(); } else { cntStop(); } }   /* the price counts once; leaving stops it on the final value */
    });   /* the facts: one after the other; out together when the zoom-out starts */
    $("#oi-l").classList.toggle("lit", cur >= c.f[0] && !ret);
    oiB.classList.toggle("on", p >= 0.70 - 1e-6 && !back);                          /* the button's place */
    oGo.classList.toggle("on", p >= 0.70 - 1e-6 && !back);
    oSkip.classList.toggle("on", p > 0.02 && p < 0.94);
    oHint.classList.toggle("off", p >= 0.02);
    /* the return: clip 9 in a box that moves from the film's centred frame to the chooser's own placing; without clip 9, the chooser
       picture fades in over the same stretch. The AI clip doesn't end on clip 9's first frame, so that join is a short fade too. */
    if (W && H && ph()) { pPlace(cur, RDY ? q : 1, W, H); }
    else if (W && H) { if (PF && v1.style.transform) { v1.removeAttribute("style"); pM = ""; oStage.classList.remove("ret"); } putBox(oBox, place("eye", W, H), place("building", W, H), RDY ? q : 1); }   /* PF: the phone's placing is dropped when the window grows past 900 px */
    /* clip 9 ends on the Blender frame; the chooser's own still fades in over it while the camera brakes (the last 15%) */
    if (RDY) { oBox.style.opacity = cur >= a ? 1 : ov().bridge ? smooth((p - 0.76) / 0.04) : 0; oLast.style.opacity = end ? 1 : smooth((q - 0.85) / 0.15); }
    else { oBox.style.opacity = smooth(q); oLast.style.opacity = 1; }
    if ((ret ? 9 : 1) !== O.seg && COV === "open") { oLabel(); }
    /* the take-over: as soon as the film has really ended on the chooser's picture. If the page is still short of the track's end
       (the last 6% is a hold on that picture), it is put there at once: the film's last screen and the chooser show the same still
       in the same place, so nothing moves, and the floor panel no longer waits for more scrolling. Scrolling back up (dir < 0)
       gives the film its screen back without being pulled down again. */
    gone = film() && !O.play && end && (p >= 1 || (!ph() && p >= 0.94 - 1e-6 && O.dir >= 0));   /* phones: no jump to the track's end, which would stop a touch fling; the visitor scrolls on to it */
    if (gone && p < 1) { window.scrollTo(0, Math.ceil(oStart() + oSpan())); }
    if (gone !== O.gone) { O.gone = gone; oStage.classList.toggle("gone", gone); spy(); if (gone) { armSweep(); } }
    sec.classList.toggle("wait", film() && !gone);
  }
  /* seek the part that cur is in to the frame cur names; says whether a seek is still owed */
  function oSeek() {
    var a = d1(), p9 = RDY && O.cur >= a, v = p9 ? v9 : v1, key = p9 ? "shown9" : "shown", f = Math.round((p9 ? O.cur - a : Math.min(O.cur, a)) * 24);
    if (f === O[key] || (p9 ? !O.has9 : O.has !== oSrc()) || v.readyState < 1) { return false; }
    if (!v.seeking) { v.currentTime = Math.min(f / 24 + 0.001, (p9 ? d9() : a) - 0.02); O[key] = f; }
    return true;
  }
  function tick(t) {
    var a = d1(), dt = Math.min(t - O.last, 50), p, owed = false;
    O.raf = 0; O.last = t;
    if (O.play) {
      /* a replay: the clock is the playing clip's own time (or real time for the stand-in) */
      if (O.ph === 1) { O.cur = Math.min(v1.currentTime, a); }
      else if (RDY) { if (O.on9) { O.cur = a + Math.min(v9.currentTime, d9()); } }
      else { O.cur = Math.min(O.cur + dt / 1000, tot()); if (O.cur >= tot()) { stopReplay(1); return; } }
      p = pOf(O.cur);
    } else {
      p = oProg();
      if (p !== O.pp) { O.dir = p - O.pp; O.pp = p; }   /* which way the page last moved */
      O.want = p < 0.80 ? a * clamp((p - 0.05) / 0.65, 0, 1) : a + d9() * clamp((p - 0.80) / 0.14, 0, 1);
      if (sharp() && O.cur === 0 && (oStage.classList.contains("rest") || t - O.rel < 350)) { O.want = 0; }   /* leaving rest: frame 0 holds while the film dissolves in (400 ms), even after a fast flick */
      O.cur += (O.want - O.cur) * (1 - Math.exp(-dt / (O.cur < a ? 120 : 80)));   /* eased chase: 120 ms on the way in, 80 ms on the return */
      if (Math.abs(O.want - O.cur) < 1 / 48) { O.cur = O.want; }
      owed = oSeek();
    }
    oPanels(O.cur, p);
    cover();
    if (COV === "open") { time(O.cur, tot()); }
    if (O.play || (O.vis && film() && (O.cur !== O.want || owed || t - O.rel < 400))) { O.raf = requestAnimationFrame(tick); }
  }
  /* the dock's label follows what is on screen: the stage that covers at least half of the window */
  function half(el) { var r = el.getBoundingClientRect(); return Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0) >= window.innerHeight / 2; }
  function cover() {
    var c = (film() || O.play) && !O.gone && half(oStage) ? "open" : half(stg) ? "exp" : null;
    if (!c || c === COV) { return; }
    if (c === "open") { oLabel(); }
    else { COV = "exp"; setNow.apply(null, C.lab); rvTime.textContent = C.lab[1] ? C.time : ""; }
  }
  function kick() {
    $("#oi-l").classList.toggle("all", !film() && !O.play);   /* no film: every fact card shows at once */
    if (!film() && !O.play) {
      /* no film: the chooser is an ordinary section and nothing waits for the film */
      oHint.classList.toggle("off", window.scrollY > 24 || !!(CNT && CNT.done));   /* also once the price card has arrived (phones): it ends just above the hint */
      if (O.gone) { O.gone = false; oStage.classList.remove("gone"); }
      sec.classList.remove("wait");
    }
    cover(); spy();
    if (O.raf || !(O.play || (O.vis && film()))) { return; }
    O.last = performance.now(); O.raf = requestAnimationFrame(tick);
  }
  v1.addEventListener("loadeddata", function () { O.shown = -1; kick(); });
  v1.addEventListener("seeked", function () { v1.classList.add("rdy"); });
  v9.addEventListener("loadeddata", function () { O.shown9 = -1; kick(); });
  window.addEventListener("scroll", kick, { passive: true });
  /* the logo shows on the opening and the chooser and goes once the page is scrolled down past the chooser's top; styles.css fades it
     and takes it out of reach (visibility) while it is gone */
  function logo() { $(".lg").classList.toggle("off", $("#stg").getBoundingClientRect().top < -8); }   /* the stage, not the section: the stage stays put while the chooser is held */
  window.addEventListener("scroll", logo, { passive: true });
  window.addEventListener("resize", logo);
  logo();
  new IntersectionObserver(function (es) { O.vis = es[es.length - 1].isIntersecting; kick(); }).observe(oStage);
  mq.addEventListener("change", function () { if (film()) { oLoad(); } kick(); });   /* the film loads when the window grows past 900 px */

  /* "Replay": part 1 and then the return, once, at speed 1, the lines following the film's own time. Any wheel, touch move or scroll key
     stops it and the scroll position is set to match the frame shown. If the visitor has left the opening meanwhile, the page is left
     where it is. */
  function stopReplay(p) {
    O.rid++;
    if (!O.play) { return; }
    O.play = false; v1.pause(); v9.pause(); O.shown = O.shown9 = -1;
    if (p === 1) { O.cur = O.want = tot(); }
    if (film() && !oMoved()) { window.scrollTo(0, Math.ceil(oStart() + (p || pOf(O.cur)) * oSpan())); }   /* rounded up, so a hold is reached */
    else if (!film()) { v1.classList.remove("rdy"); O.cur = 0; oPanels(0, 0); }
    kick();
    if (C && C.view !== "building") { dropOpen(); }   /* a replay over an open floor or flat: the opening leaves again */
  }
  function replayOpen() {
    closePanel(); stopReplay();
    if (!wide() && !PF) { setNow("Clip 1 · Opening, phone · the phone film did not start (not loaded yet, save-data or reduced motion, or the page had moved): the still"); return; }
    var my = ++O.rid, t0 = performance.now();
    if (OFF) { OFF = false; root.classList.remove("open-off"); }
    CNT.done = false;   /* the price counts again */
    window.scrollTo(0, oStart());
    O.cur = O.want = 0; oPanels(0, 0);
    oLabel(); oLoad();
    (function go() {
      var pr;
      if (my !== O.rid || oMoved()) { return; }   /* scrolled away while the film was loading: give up */
      if (O.has !== oSrc()) { if (performance.now() - t0 < 3000) { setTimeout(go, 100); } return; }
      /* play() is called as soon as the source is set (iPadOS may never report enough data); "playing" marks it as started */
      O.play = true; O.ph = 1; O.on1 = O.on9 = false; v1.currentTime = 0;
      pr = v1.play();
      if (pr) { pr.catch(function () { if (my === O.rid) { stopReplay(); } }); }
      setTimeout(function () { if (my === O.rid && O.play && O.ph === 1 && !O.on1) { stopReplay(); } }, 3000);
      kick();
    })();
  }
  v1.addEventListener("playing", function () { if (O.play) { O.on1 = true; v1.classList.add("rdy"); } });
  v9.addEventListener("playing", function () { if (O.play) { O.on9 = true; } });
  v1.addEventListener("ended", function () {
    var my = O.rid, pr;
    if (!O.play) { return; }
    O.ph = 9; O.cur = d1();
    if (!RDY) { return; }                          /* the stand-in runs on the clock in tick() */
    v9.currentTime = 0;
    pr = v9.play();
    if (pr) { pr.catch(function () { if (my === O.rid) { stopReplay(1); } }); }
    setTimeout(function () { if (my === O.rid && O.play && !O.on9) { stopReplay(1); } }, 3000);
  });
  v9.addEventListener("ended", function () { if (O.play) { stopReplay(1); } });
  ["wheel", "touchmove"].forEach(function (n) { window.addEventListener(n, function () { if (O.play) { stopReplay(); } }, { passive: true }); });
  window.addEventListener("keydown", function (e) {
    if (O.play && [" ", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].indexOf(e.key) >= 0) { stopReplay(); }
  });
  function setLen(n) { oSec.style.setProperty("--len", n); window.scrollTo(0, oStart()); kick(); }

  /* go to the chooser. With the film, that is the end of its track: the film is first put on its last frame, so the jump never lands on
     a half-played return, and the take-over happens at once. */
  function toChooser() {
    stopReplay();
    if (!film()) { jump(sec); return; }
    O.cur = O.want = tot(); O.shown = O.shown9 = -1;
    window.scrollTo(0, Math.ceil(oStart() + oSpan()));
    oPanels(O.cur, oProg()); cover(); kick();
  }
  function goChooser() { toChooser(); focusV(C.view === "building" ? $("#h-dep") : $("h3", det) || back); armSweep(); }
  oSkip.addEventListener("click", goChooser);
  oGo.addEventListener("click", function () { toChooser(); directTop("201", "opening"); });

  /* ---------- chooser ---------- */
  var stg = $("#stg"), win = $("#stg-win"), bld = $("#bld"), still = $("#stg-still"), vids = $("#stg-vid"), hd = $("#stg-hd");
  var outS = $("#stg-out"), zonS = $("#stg-zones"), fls = $$(".fl", outS), holes = $$(".hole", outS), spot = $("#stg-spot"), tourBox = $("#stg-tour"), ui = $("#stg-ui");
  var pick = $("#pick"), fin = $("#finfo"), det = $("#det"), back = $("#stg-back");
  /* view: building (step 1), to, floor (step 2), top (a flat is chosen, or the car park), into, eye, tour, back.
     fl: the floor chosen (n2, n1, pb, pk). k: the flat chosen, or "pk". shown: the floor lit on the facade, or the flat lit in the floor view.
     empty: "Sin muebles" chosen. compact: the panel uses the short fact lines. frame, tour: the tour's iframe and its state.
     lab, time: the chooser's own dock label and time. */
  var C = { view: "building", fl: null, k: null, shown: null, empty: false, busy: false, compact: false, frame: null, tour: null,
            lab: ["Still · chooser picture · dusk · realistic still", null, null], time: "" };
  var seq = 0;   /* every new move raises seq; timers and clips of an older move then do nothing */
  function cut() { seq++; }
  function T(ms, fn) { var my = seq; setTimeout(function () { if (my === seq) { fn(); } }, ms); }
  function stack() { return stg.getAttribute("data-lay") === "stack"; }
  function floorOf(k) { return k === "pk" ? "pk" : k === "101" ? "pb" : k.charAt(0) === "3" ? "n2" : "n1"; }
  function slotOf(fk) { return MEDIA.to[FLOORS[fk].to]; }
  function realOf(fk) { var sk = FLOORS[fk] && FLOORS[fk].to; return sk && toVar(sk) === "real" ? MEDIA.to[sk].v.real : null; }   /* the realistic set, when it is the one in use */
  function topF(fk) { var r = realOf(fk); return r ? r.top : slotOf(fk).top; }                                                   /* the floor's still */
  function hdOf(k) { return realOf(floorOf(k)) ? null : MEDIA.hd[k]; }       /* the Blender furniture stills never go over a realistic still */
  function emptyOf(fk) { var r = MEDIA.unfurnished && realOf(fk); return (r && r.empty) || null; }   /* the floor's unfurnished view, over the realistic still only */
  function furAvail(fk, k) { return !!(emptyOf(fk) || (MEDIA.unfurnished && k && hdOf(k))); }       /* the floor (or flat k) has the Furnished / Unfurnished switch */
  function fkey(fk) { return "to-" + FLOORS[fk].to + (realOf(fk) ? "-real" : ""); }   /* a floor's FOCUS entry */
  /* a flat whose "into" clip still starts from a still of its own (a stand-in): choosing it crossfades from the floor's still to that one */
  function own(k) { var I = MEDIA.into[k]; return !!(I && I.top); }
  function topOf(k) { return own(k) ? MEDIA.into[k].top : topF(floorOf(k)); }
  function pkey(k) { return own(k) ? "own-" + k : fkey(floorOf(k)); }      /* a chosen flat's FOCUS entry */
  function geo(k) { var r = k !== "pk" && realOf(floorOf(k)), o = k === "pk" && !TOUR.url ? null : r && r.out && r.out[k] ? r.out[k] : OUT[k]; return o && own(k) ? o.own : o; }      /* its shape and point in the still that shows */
  function asOf(k) { var I = MEDIA.into[k]; return I && I.as ? I.as : null; }
  function stillLab(k) { return "Still · " + (k === "pk" ? "car park" : k) + " from above" + (asOf(k) ? ", stand-in: " + asOf(k) + "'s picture" : "") + " · Blender frame"; }
  function floorLab(fk) { var s = slotOf(fk); return "Still · floor " + FLOORS[fk].n + " from above" + (s.wait ? ", stand-in: 201's frame, waiting for v6" : "") + " · Blender frame"; }
  /* the way back: its text says where it leads; hidden on the building and while a clip plays */
  function setBack() {
    var v = C.view, x = v === "floor" ? "back.bld" : v === "top" ? (C.k === "101" || C.k === "pk" ? "back.bld" : "back.floor") :
      v === "eye" ? (C.k === "pk" || !TOUR.clips ? "back.tour" : "back.apt") : v === "tour" ? "back.tour" : "";
    back.hidden = !x;
    if (x) { $(".back-t", back).textContent = tr(x); }
  }
  /* the still's text alternative follows what it shows */
  function setAlt() {
    var v = C.view, k = C.k, s = C.fl ? slotOf(C.fl) : null;
    still.alt = v === "building" || !s ? tr("facade") : k === "pk" ? tr("alt.top.pk") :
      !k ? tr("alt.top.floor", { k: s.as || FLOORS[C.fl].n }) : (v === "eye" && TOUR.clips) || v === "tour" || v === "into" ? tr("alt.in", { k: asOf(k) || k }) :
      tr("alt.top.apt", { k: asOf(k) || k });
  }
  function setView(v) {
    C.view = v; C.busy = v === "to" || v === "into" || v === "back";
    if (v !== "building" && !O.play) { dropOpen(); }
    stg.setAttribute("data-view", v); stg.setAttribute("aria-busy", String(C.busy));
    sec.setAttribute("data-st", v === "building" ? 1 : 4);
    setBack(); setAlt(); lay();
  }

  /* the picture's position. During a clip, or a crossfade between two frames, it is the straight mix of the two ends (P.a to P.b by P.t). */
  var P = { a: "building", b: null, t: 0 };
  function placeNow() {
    var W = win.clientWidth, H = win.clientHeight;
    if (!W || !H) { return; }
    putBox(bld, place(P.a, W, H), P.b ? place(P.b, W, H) : null, P.t);
    bld.classList.add("placed");
  }
  function setP(a, b) { P.a = a; P.b = b || null; P.t = 0; placeNow(); }
  function follow(ms) { var t0 = performance.now(); (function f() { placeNow(); if (performance.now() - t0 < ms) { requestAnimationFrame(f); } })(); }
  /* move the picture from one placing to another in ms (used with a crossfade, where no clip exists) */
  function slide(a, b, ms) {
    var my = seq, t0 = performance.now();
    if (rm() || !ms) { setP(b); return; }
    setP(a, b);
    (function f() {
      if (my !== seq) { return; }
      var t = clamp((performance.now() - t0) / ms, 0, 1);
      if (t < 1) { P.t = smooth(t); placeNow(); requestAnimationFrame(f); } else { setP(b); }
    })();
  }
  function compactNow() { return !stack() && win.clientHeight < 700; }
  /* stacked layout: under 900 px wide, in a window narrower than 1.2, and for every view but the building on a stage under 1200 px wide */
  function lay() {
    var W = window.innerWidth, H = window.innerHeight - dockPx(), sw = Math.min(W, 2.4 * H), p = place("building", sw, H), w, c;
    var s = W < 900 || W / H < 1.2 || (C.view !== "building" && sw < 1200) || (C.view === "building" && sw - (1254 * p.s + p.tx) - 64 < 240);   /* no room for the floor card beside the facade */
    stg.setAttribute("data-lay", s ? "stack" : "wide");
    /* the gutter follows the stage, which is narrower than the window on very wide screens */
    w = stg.clientWidth; stg.style.setProperty("--gut", Math.max(16, w * 0.04, (w - 1440) / 2) + "px");
    placeNow(); placeCard();
    c = compactNow();
    if (c !== C.compact) { C.compact = c; if (C.view === "top") { fillTop(); } }   /* refilled only when the short lines come or go, so focus stays */
    ampFit();
  }
  window.addEventListener("resize", function () { lay(); if (film()) { oPanels(O.cur, oProg()); } kick(); });

  function bringStage() {
    var r = stg.getBoundingClientRect();
    if (r.top < 0 || r.top > 0 && r.bottom > window.innerHeight - dockPx()) { window.scrollBy(0, r.top); }
  }
  function toVar(sk) {   /* the realistic clips start on the dusk picture: with "Día" the Blender set plays */
    var k = sk === "f2" ? VAR.c3 : MEDIA.to[sk].def;
    return k === "real" && ((VAR.light !== "dusk" && !MEDIA.chooser.dayReal) || !MEDIA.to[sk].v.real) ? "blender" : k;
  }
  function pkFade() { var m = MEDIA.chooser.pkClip; return m === "fade" || (m === "clip" && VAR.light !== "dusk" && !MEDIA.chooser.pkDay); }   /* the car park opens by a crossfade, no clip */
  function fade(el, to, ms) { el.style.transition = "opacity " + ms + "ms ease-out"; el.style.opacity = to; }
  function unfade(el) { el.style.transition = el.style.opacity = ""; }
  /* crossfade img to src in ms: a copy of the old picture stays under it while the new one fades in */
  function xfade(img, src, ms, cb) {
    var my = seq, pre = new Image();
    if (rm()) { ms = 0; }
    pre.onload = pre.onerror = function () {
      var ghost = null;
      if (my !== seq) { return; }
      if (!ms) { img.src = src; img.hidden = false; unfade(img); if (cb) { cb(); } return; }
      if (!img.hidden) { ghost = img.cloneNode(false); ghost.removeAttribute("id"); ghost.alt = ""; img.parentNode.insertBefore(ghost, img); }
      img.style.transition = "none"; img.style.opacity = 0; img.src = src; img.hidden = false;
      void img.offsetWidth;
      fade(img, 1, ms);
      setTimeout(function () { if (ghost) { ghost.remove(); } if (my === seq) { unfade(img); if (cb) { cb(); } } }, ms + 30);
    };
    pre.src = src;
  }
  /* set the still under a video, and go on once it is decoded, so removing the video never shows a gap */
  function setStill(src, cb) {
    var my = seq;
    function run() { if (my === seq) { cb(); } }
    still.src = src;
    (still.decode ? still.decode() : Promise.resolve()).then(run, run);
  }

  /* "Atardecer" / "Día": the chooser still in two lights, crossfaded in 400 ms (at once with reduced motion). Only on the building. */
  var lite = $("#lite");
  function setLight(key) {
    if (key === VAR.light || !MEDIA.chooser.v[key] || C.view !== "building" || C.busy) { return; }
    VAR.light = key; stg.setAttribute("data-light", key);
    $$("[data-lite]", lite).forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lite") === key)); });
    oLast.src = chooser();
    xfade(still, chooser(), 400);
    cNow("Still · chooser picture · " + key + " · realistic still · crossfade 400 ms");
  }
  lite.addEventListener("click", function (e) { var b = e.target.closest("[data-lite]"); if (b) { setLight(b.getAttribute("data-lite")); } });
  new Image().src = MEDIA.chooser.v.day;

  /* ----- what the panel says ----- */
  function ln(t, hi) { return '<p class="d-ln' + (hi ? " hi" : "") + '">' + t + "</p>"; }
  function parkN() { return tr("m.pk.n", { n: Object.keys(FLATS).reduce(function (s, n) { return s + FLATS[n].park; }, 0) }); }   /* "6 cajones" */
  function parkLines() {
    var by = {};
    Object.keys(FLATS).forEach(function (n) { (by["p" + FLATS[n].park] = by["p" + FLATS[n].park] || []).push(n); });   /* "p" keeps insertion order: integer keys would sort 101 after 201 */
    return Object.keys(by).map(function (p) {
      var ids = by[p], list = ids.slice(0, -1).join(", ") + (ids.length > 1 ? tr("and") : "") + ids[ids.length - 1];
      return tr(ids.length > 1 ? "a.cada" : "a.one", { ids: list, p: parkT(+p.slice(1)) });
    });
  }
  /* a flat's balcony or patio, from data.js (out, outKind): "Incluye balcón de 5.4 m²" */
  function outT(k) { var f = FLATS[k]; return f.out ? tr("out." + f.outKind, { n: f.out }) : ""; }
  /* a flat's facts: five lines (surface and price are the important ones), or three short lines on a low stage */
  function facts(k, compact) {
    var f = fx(k), o = outT(k);
    if (compact) { return '<div class="dt c">' + ln("<b>" + f.area + "</b> · " + f.beds + " · " + f.baths) + (o ? ln(o) : "") + ln(f.park + " · <b>" + f.price + "</b>") + "</div>"; }
    return '<div class="dt">' + ln(f.area, true) + (o ? ln(o) : "") + ln(f.beds + " · " + f.baths) + ln(f.park) + ln(f.price, true) + "</div>";
  }
  /* step 2, the floor: two buttons, and under them the details of the flat pointed at (empty until then) */
  function floorHTML(fk) {
    var F = FLOORS[fk];
    return '<p class="d-st">' + tr("pick.step2") + '</p><p class="d-fl">' + nm(fk) + '</p><h3 tabindex="-1">' + tr("choose.apt") + '</h3><div class="fb" role="group" aria-label="' + tr("apts.group") + '">' +
      F.flats.map(function (k) { return '<button type="button" data-f="' + k + '" aria-label="' + tr("apt", { k: k }) + '">' + k + "</button>"; }).join("") +
      "</div>" + furHTML(fk, null) + '<div class="d-info" id="d-info" aria-live="polite"></div>';
  }
  /* Furnished / Unfurnished: one choice for the whole visit (C.empty), on the floor card (floors 2 and 3) and the flat card (101, and a flat after the tour) */
  function furHTML(fk, k) {
    return !furAvail(fk, k) ? "" : '<div class="sw" role="group" aria-label="' + tr("furn.group") + '"><button type="button" data-fur="1" aria-pressed="' + !C.empty + '">' + tr("furn.on") + "</button>" +
      '<button type="button" data-fur="0" aria-pressed="' + C.empty + '">' + tr("furn.off") + "</button></div>";
  }
  function infoHTML(k) {
    return '<p class="d-nm">' + tr("apt", { k: k }) + "</p>" + facts(k, false) +
      (slotOf(floorOf(k)).as && slotOf(floorOf(k)).as !== String(FLOORS[floorOf(k)].n) ? '<p class="d-pc">' + tr("view.floor.as", { k: slotOf(floorOf(k)).as }) + "</p>" : "") +
      (mqTouch.matches ? '<button type="button" class="btn on-pic" data-go="' + k + '">' + tr("see.k", { k: k }) + "</button>" : "");
  }
  /* a flat is chosen, or the car park */
  function topHTML(k) {
    var f = FLATS[k], as = asOf(k), h;
    if (!f) {
      return '<p class="d-fl">' + parkN() + '</p><h3 tabindex="-1">' + tr("parking") + '</h3><div class="dt">' + parkLines().map(function (x) { return ln(x); }).join("") + ln(tr("am.pk.lift")) +
        "</div>" + (TOUR.url ? '<button type="button" class="btn on-pic" data-act="enter">' + tr("l.pk") + "</button>" : '<p class="soon">' + tr("pk.soon") + "</p>");
    }
    h = '<p class="d-fl">' + fx(k).floor + '</p><h3 tabindex="-1">' + tr("apt", { k: k }) + "</h3>" + facts(k, C.compact) +
      (as ? '<p class="d-pc">' + tr("view.apt.as", { k: as }) + "</p>" : "");
    h += furHTML(floorOf(k), k) +
      '<button type="button" class="btn on-pic" data-act="enter">' + tr("enter.by", { w: tr("w." + OUT[k].w) }) + "</button>";
    return h + '<p class="b-links"><a href="#contacto" data-flat="' + k + '">' + tr("ask", { k: k }) + '</a><a href="galeria.html#' + (k === "101" ? "g-101" : "g-tipo") + '">' + tr("photos") + "</a></p>";
  }
  function fillTop() { det.innerHTML = topHTML(C.k); }

  /* ----- what is lit ----- */
  $$("[data-band]", zonS).forEach(function (el) { var r = ZONES.rows[el.dataset.band]; el.setAttribute("d", "M" + ZONES.x[0] + " " + r[0] + "H" + ZONES.x[1] + "V" + r[1] + "H" + ZONES.x[0] + "Z"); });
  /* step 1: one floor shown at a time (fk or null): the picture dims around its zone, the zone gets its outline and its button inverts */
  function show(fk) {
    C.shown = fk || null;
    zonS.classList.toggle("lit", !!fk);
    $$("[data-band]", bld).forEach(function (el) { el.classList.toggle("on", el.dataset.band === fk); });
    $$("[data-k]", pick).forEach(function (b) { b.classList.toggle("on", b.dataset.k === fk); });
    /* the floor's facts and plan, beside the building; the last floor's content stays while the panel fades out, so nothing blinks.
       Not during the arrival sweep, which only lights the floors. */
    if (C.sweep) { return; }
    if (fk && fin.dataset.k !== fk) { fin.innerHTML = floorInfo(fk); fin.dataset.k = fk; }
    fin.classList.toggle("on", !!fk);
    if (fk) { placeCard(); }
  }
  /* the floor card: 40 px right of the facade's right fin (ZONES.x[1]), its middle on the lit floor's middle, kept between the menu
     (72) and 16 px above the Dusk/Day switch; the notch (--nt) points at the floor even when the card is held higher or lower */
  var finW = $(".finfo-w");
  function placeCard() {
    var W = win.clientWidth, H = win.clientHeight, p, left, fk = C.shown || fin.dataset.k, row, mid, h, top;
    if (stack() || !W || !H) { finW.style.left = finW.style.top = finW.style.width = ""; return; }
    p = place("building", W, H); left = 1254 * p.s + p.tx + 40;
    finW.style.left = left + "px"; finW.style.width = Math.min(320, W - left - 24) + "px";
    if (!fk || !ZONES.rows[fk]) { return; }
    row = ZONES.rows[fk]; mid = (row[0] + row[1]) / 2 * p.s + p.ty; h = fin.offsetHeight;
    top = Math.max(72, Math.min(mid - h / 2, H - 84 - h));
    finW.style.top = top + "px";
    fin.style.setProperty("--nt", clamp(mid - top, 24, h - 24) + "px");
  }
  /* what the chooser says about a floor before it is opened: from FLOORS and FLATS only, no price */
  function floorInfo(fk) {
    var F = FLOORS[fk], k = F.flats[0], f = k && fx(k), h;
    if (!k) { return '<p class="d-fl">' + parkN() + "</p><h3>" + tr("parking") + '</h3><div class="dt">' + parkLines().map(function (x) { return ln(x); }).join("") + ln(tr("am.pk.lift")) + "</div>" +
      '<img class="fi-plan fi-pk" src="media/plan-parking-520.png" width="520" height="1329" alt="' + tr("alt.plan.pk") + '">'; }   /* the car park runs 6.1 m further back than the floors: a taller plan */
    h = F.flats.length > 1 ? "<h3>" + nm(fk) + '</h3><p class="d-ln hi">' + tr("apts2", { a: F.flats[0], b: F.flats[1] }) + '</p><p class="d-fl fi-e">' + tr("each") + "</p>" : '<p class="d-fl">' + nm(fk) + "</p><h3>" + tr("apt", { k: k }) + "</h3>";
    return h + '<div class="dt">' + ln(f.area, true) + (F.flats.length === 1 && outT(k) ? ln(outT(k)) : "") + ln(f.beds + " · " + f.baths) + ln(f.park) + "</div>" +
      '<img class="fi-plan" src="media/plan-' + (fk === "pb" ? "ground" : "type") + '-520.png" width="520" height="1011" alt="' + tr("alt.plan", { n: F.n }) + '">';
  }
  /* the flats of a floor as shapes (and as holes in the veil); light(k): the picture dims around flat k, which gets its outline */
  function shapes(flats) {
    fls.concat(holes).forEach(function (p, i) { var k = flats[i % 2]; p.setAttribute("d", k ? geo(k).d : ""); p.dataset.f = k || ""; p.classList.remove("on"); });
  }
  function light(k) {
    fls.concat(holes).forEach(function (p) { p.classList.toggle("on", !!k && p.dataset.f === k); });
    outS.classList.toggle("lit", !!k);
  }
  /* step 2: one flat shown at a time (k or null): it is lit, its button inverts, its details show on the panel */
  function showFlat(k) {
    var info = $("#d-info", det);
    C.shown = k || null;
    light(k);
    $$("[data-f]", det).forEach(function (b) { b.classList.toggle("on", b.dataset.f === k); });
    if (info) { info.innerHTML = k ? infoHTML(k) : ""; }
    spotFor(TOUR.url ? k : null);
  }
  /* the floor view: the shown flat's entry point and its label, with no click first; it fades in at its place (never slides from the
     other flat's) and fades out when no flat is shown. Pressing it, or the flat, enters (enterFlat). */
  function spotFor(k) {
    var o = k && geo(k);
    if (!o) { spot.classList.remove("on"); return; }
    spot.style.transition = "none"; spot.classList.remove("on");
    spot.style.left = o.x / 19.2 + "%"; spot.style.top = o.y / 10.8 + "%"; spotText(k); spot.hidden = false;
    void spot.offsetWidth; spot.style.transition = "";
    spot.classList.add("on");
  }
  function flOff() { light(null); }
  function topOff() { spot.classList.remove("on"); light(null); }   /* the veil, the outline and the point */
  /* entering a flat or the car park: the view from above moves in a little toward the entry point while it fades to the tour
     (styles.css: .stg.zoom). It starts at the press and holds if the tour is slow; leaving brings it back while the picture fades in. */
  var zPic = $(".stg-pic"), zAt = 0, zTm = 0, WHITE = TOUR.fade === "white", wash = document.createElement("div");
  wash.className = "stg-wash"; tourBox.parentNode.insertBefore(wash, tourBox.nextSibling);
  function zoomIn(k) {
    var o = geo(k);
    if (rm() || !o) { return; }
    clearTimeout(zTm);
    zPic.style.setProperty("--zx", (o.x / 19.2).toFixed(2) + "%"); zPic.style.setProperty("--zy", (o.y / 10.8).toFixed(2) + "%");
    zAt = Date.now(); stg.classList.add("zoom");
    if (WHITE) { stg.classList.add("wash"); }   /* the picture brightens to off-white as it moves in; tryB takes the white away over the tour */
  }
  function zoomOut() {
    stg.classList.remove("wash");
    if (!stg.classList.contains("zoom")) { return; }
    stg.classList.remove("zoom"); zAt = 0;
    clearTimeout(zTm);
    zTm = setTimeout(function () { zPic.style.removeProperty("--zx"); zPic.style.removeProperty("--zy"); }, 700);   /* once it is back at 1 */
  }
  function dropTour() {
    zoomOut();
    if (C.frame) { C.frame.remove(); }
    C.frame = C.tour = null;
    tourBox.hidden = true; tourBox.className = "stg-tour"; tourBox.style.transition = ""; tourBox.inert = false;   /* the class reset drops "cut": drop its inert too, or the next tour is dead */
    root.classList.remove("tour-full"); stg.classList.remove("picout");
  }
  /* take everything off the still, at once */
  function clearStage() {
    dropTour(); vids.textContent = ""; ui.textContent = ""; hdTok++;
    $$("img:not([id])", bld).forEach(function (g) { g.remove(); });
    hd.hidden = true; unfade(hd); unfade(still);
    topOff(); flOff(); det.classList.remove("on"); spot.hidden = true;
  }
  /* the panel, the veil, the point and any fill fade out (150 ms); an HD still fades out too (200 ms), so the preview frame is back
     before a clip starts */
  function hideTop(cb) {
    var w = rm() ? 0 : 150;
    dropTour(); topOff(); flOff(); det.classList.remove("on"); hdTok++;
    if (!hd.hidden && w) { fade(hd, 0, 300); w = 320; }   /* an empty view goes back to the realistic still before any clip starts */
    T(w, function () { spot.hidden = true; hd.hidden = true; unfade(hd); cb(); });
  }
  /* play one clip above whatever the stage shows. o.wait: ms before it may start; o.rate: speed (reversed clips: MEDIA.backRate);
     o.pa, o.pb: picture positions at its two ends; o.start, o.end, o.skip: callbacks. play() is called without waiting for the data
     (iOS ignores preload) and the clip shows once it is really playing. If that takes more than 1500 ms, on any video error, or if
     "ended" never comes, it is skipped (o.skip). */
  function playClip(src, dur, o) {
    var my = seq, v = mkVideo(), t0 = performance.now(), rate = o.rate || 1, has = false, on = false, done = false, gone = false;
    v.style.opacity = 0; vids.appendChild(v);
    load(src).then(function (u) { if (my === seq && !gone) { v.src = u; v.defaultPlaybackRate = rate; v.load(); v.playbackRate = rate; has = true; } });
    function skip() {
      if (gone || done || my !== seq) { return; }
      gone = true; v.remove();
      cNow("Clip skipped · not loaded · " + C.lab[0].replace(" · holding last frame", ""), C.lab[1], C.lab[2]);
      o.skip();
    }
    function nudge() {   /* o.nudge: [x, y, "start" | "end"]: the clip's chooser end is drawn moved onto the picture, easing over 0.7 s of screen time */
      var n = o.nudge, w = 0.7 * rate, q, e;
      if (!n) { return; }
      q = n[2] === "end" ? clamp((v.currentTime - (dur - w)) / w, 0, 1) : 1 - clamp(v.currentTime / w, 0, 1);
      e = q * q * (3 - 2 * q);
      v.style.translate = (n[0] * e / 19.2).toFixed(3) + "% " + (n[1] * e / 10.8).toFixed(3) + "%";
    }
    /* o.tone ("start" | "end", Day only): the clip's dusk end is drawn pale (low saturation, a little brighter) so it reads as daylight, easing
       to the clip's own colours between 1.6 and 2.8 s of clip time, where its light has turned neutral. o.early: once, 0.8 s before the end. */
    function tone() {
      var t, q;
      if (!o.tone) { return; }
      t = o.tone === "end" ? dur - v.currentTime : v.currentTime; q = 1 - clamp((t - 1.6) / 1.2, 0, 1); q = q * q * (3 - 2 * q);
      v.style.filter = q ? "saturate(" + (1 - 0.7 * q).toFixed(3) + ") brightness(" + (1 + 0.1 * q).toFixed(3) + ")" : "";
      if (o.early && (dur - v.currentTime) / rate <= 0.8) { o.early(v); o.early = null; }
    }
    function tm() {
      if (my !== seq || gone || done) { return; }
      nudge(); tone();
      cTime(v.currentTime / rate, dur / rate);
      if (o.pb) { P.t = clamp(v.currentTime / dur, 0, 1); placeNow(); }
      requestAnimationFrame(tm);
    }
    function go() {
      var pr;
      if (gone || my !== seq) { return; }
      if (!has) { if (performance.now() - t0 > o.wait + 1500) { skip(); } else { setTimeout(go, 100); } return; }
      v.playbackRate = rate;
      pr = v.play();
      if (pr) { pr.catch(skip); }
      setTimeout(function () { if (!on) { skip(); } }, 1500);
    }
    v.addEventListener("playing", function () {
      if (my !== seq || gone || on) { return; }
      on = true;
      nudge(); tone();
      if (o.soft && !rm()) { v.style.transition = "opacity " + o.soft + "ms ease-out"; void v.offsetWidth; }   /* a clip that is not pixel-true to the picture under it dissolves in over its first frames */
      v.style.opacity = 1;
      if (o.pb) { setP(o.pa, o.pb); }
      if (o.start) { o.start(); }
      $$("video", vids).forEach(function (x) { if (x !== v) { x.remove(); } });
      tm();
      setTimeout(skip, dur * 1000 / rate + 2000);   /* watchdog: the chooser never stays busy */
    });
    v.addEventListener("ended", function () {
      if (my !== seq || gone || done) { return; }
      done = true; nudge(); cTime(dur / rate, dur / rate); hold();
      if (o.pb) { setP(o.pb); }
      o.end(v);
    });
    v.addEventListener("error", skip);
    setTimeout(go, o.wait);
  }

  /* ----- arriving ----- */
  /* how the picture gets there. "clip": a clip has just ended on this frame. "direct": one 300 ms crossfade from anywhere.
     "keep": the picture is already right. "instant": no fade at all. */
  function picture(src, mode) {   /* the still only; #stg-hd follows with syncHd */
    if (mode === "clip" || mode === "keep") { return; }
    vids.textContent = "";
    if (mode === "direct") { xfade(still, src, C.fl === "pk" && !rm() ? 500 : 300); }   /* the car park has no clip: a slower fade */
    else { still.src = src; }
  }
  /* #stg-hd, the picture over the still: the floor's empty view while "Unfurnished" is chosen (it stays through the zoom into the tour
     and is there again on leaving it), or 101's Blender pair on the Blender frame. Every view change that keeps a floor in view calls
     syncHd; hideTop and clearStage take it away (hdTok cancels a fade still waiting for its picture). */
  var hdTok = 0;
  function hdWant() {
    var v = C.view, h = C.k && hdOf(C.k);
    if (!C.empty || !C.fl || !(v === "floor" || v === "top" || (!TOUR.clips && (v === "eye" || v === "tour")))) { return null; }
    return emptyOf(C.fl) || (h && v !== "floor" ? h.off : null);
  }
  function syncHd(ms) {
    var src = hdWant(), my = ++hdTok, pre;
    if (rm()) { ms = 0; }
    if (!src) {
      if (hd.hidden) { return; }
      if (!ms) { hd.hidden = true; unfade(hd); return; }
      fade(hd, 0, ms); setTimeout(function () { if (my === hdTok) { hd.hidden = true; unfade(hd); } }, ms + 20);
      return;
    }
    if (!hd.hidden && hd.getAttribute("src") === src && !hd.style.opacity) { return; }   /* already there */
    pre = new Image();
    pre.onload = pre.onerror = function () {   /* its own fade (not xfade): a later call, a quick second press included, takes over cleanly */
      if (my !== hdTok || hdWant() !== src) { return; }
      if (hd.hidden || hd.getAttribute("src") !== src) { hd.style.transition = "none"; hd.style.opacity = 0; hd.src = src; hd.hidden = false; void hd.offsetWidth; }
      if (!ms) { unfade(hd); return; }
      fade(hd, 1, ms); setTimeout(function () { if (my === hdTok) { unfade(hd); } }, ms + 20);
    };
    pre.src = src;
  }
  function stageOn() {
    var small = stg.classList.contains("small");
    stg.classList.add("zoff", "small"); sec.classList.add("cout");
    return !small;
  }
  /* step 2: the floor from above, both flats in view. foc: the flat whose button gets focus (after "Volver al piso"). */
  function enterFloor(fk, mode, foc) {
    var F = FLOORS[fk], grew = stageOn();
    C.fl = fk; C.k = null; C.shown = null; over = null;
    setView("floor");
    if (grew && stack()) { follow(rm() ? 0 : 450); }
    setP(fkey(fk)); topOff(); spot.hidden = true;
    shapes(F.flats);
    det.innerHTML = floorHTML(fk);
    picture(topF(fk), mode); hdIn(mode);
    det.classList.add("on");
    if (!rm()) { load(slotOf(fk).v[toVar(F.to)].rev); }
    if (mode !== "clip") { bringStage(); }
    focusV(foc ? $('[data-f="' + foc + '"]', det) : $("h3", det));
  }
  /* a flat is chosen (or the car park): its own frame, the veil outside it, the point, the panel with the switch and the way in */
  function enterTop(k, mode, foc) {
    var fk = floorOf(k), o = geo(k), slot = slotOf(fk), I = MEDIA.into[k], h = hdOf(k), grew = stageOn();
    C.k = k; C.fl = fk; C.shown = null; over = null;
    setView("top");
    if (grew && stack()) { follow(rm() ? 0 : 450); }
    setP(pkey(k)); shapes(FLOORS[fk].flats);
    spot.hidden = !o;
    if (o) {
      spot.style.left = o.x / 19.2 + "%"; spot.style.top = o.y / 10.8 + "%";
      spotText(k);
    }
    C.compact = compactNow(); fillTop();
    picture(topOf(k), mode); hdIn(mode);
    if (!rm()) { if (!(k === "pk" && pkFade())) { load(slot.v[toVar(FLOORS[fk].to)].rev); } if (I && TOUR.clips) { load(I.src); } }
    if (h) { new Image().src = h.on; new Image().src = h.off; }
    void det.offsetWidth;
    det.classList.add("on");
    if (o) { if (o.d) { light(k); } T(mode === "clip" && !rm() ? 200 : 0, function () { spot.classList.add("on"); }); }
    if (mode !== "clip") { bringStage(); }
    focusV(foc === "enter" ? $('[data-act="enter"]', det) : $("h3", det));
  }
  /* on arriving at a floor: its empty view is fetched now (never before the floor is open); with "Unfurnished" chosen it fades in once
     the clip has gone (the clip always ends on the realistic still), at once after an instant move, else with the still */
  function hdIn(mode) {
    if (emptyOf(C.fl)) { new Image().src = emptyOf(C.fl); }
    if (mode === "clip" && !rm()) { T(120, function () { syncHd(300); }); } else { syncHd(mode === "instant" ? 0 : 300); }
  }
  function spotText(k) { spot.classList.toggle("spot-lft", OUT[k].side === "l"); $(".spot-l", spot).textContent = tr("l." + OUT[k].w); spot.setAttribute("aria-label", tr("spot.aria", { w: tr("w." + OUT[k].w) })); }
  function arrive(fk, mode) {
    if (fk === "pb") { enterTop("101", mode); } else if (fk === "pk") { enterTop("pk", mode); } else { enterFloor(fk, mode); }
  }
  /* without a clip: from the opening's button, with reduced motion, and from the review panel */
  function directTop(k, from) {
    cut();
    cNow("No clip · " + from + " to " + k + " from above" + (asOf(k) ? ", stand-in: " + asOf(k) + "'s picture" : "") + " · crossfade 300 ms");
    if (FLATS[k]) { sel.value = k; }
    ui.textContent = ""; dropTour();
    enterTop(k, rm() ? "instant" : "direct");
  }
  function directFloor(fk) {
    cut();
    cNow("No clip · building to " + (fk === "pb" ? "101" : fk === "pk" ? "car park" : "floor " + FLOORS[fk].n) + " from above" + (rm() ? "" : " · crossfade 300 ms"));
    arrive(fk, rm() ? "instant" : "direct");
  }
  /* back to step 1: the building, its zones, the floor panel */
  function toBuilding(fk) {
    var small = stg.classList.contains("small") && stack();
    clearStage(); C.k = C.fl = null;
    setView("building"); show(null); over = null;
    void sec.offsetWidth;
    sec.classList.remove("cout"); stg.classList.remove("zoff", "small");
    setP("building");
    if (small) { follow(rm() ? 0 : 450); }
    if (fk) { focusV($('[data-k="' + fk + '"]', pick)); }
  }

  /* ----- the moves ----- */
  /* step 1, a floor is chosen: its fill stands alone for a beat, then the clip plays from the picture, then the floor (or 101, or the car park) */
  function clipFloor(fk) {
    var F = FLOORS[fk], sk = F.to, slot = MEDIA.to[sk], vk = toVar(sk), v = slot.v[vk], st, start, day = !!v.soft && VAR.light !== "dusk";
    var from = v.soft ? null : v.bridge ? v.first : chooser() !== MEDIA.chooser.clip ? MEDIA.chooser.clip : null;   /* the clip's own first frame, when the still isn't it. A realistic clip starts on the picture itself and dissolves in. */
    cut();
    C.fl = fk; C.k = fk === "pb" ? "101" : fk === "pk" ? "pk" : null; over = null; show(fk);
    if (C.empty && emptyOf(fk)) { new Image().src = emptyOf(fk); }   /* needed as soon as the clip has landed */
    bringStage();
    sec.classList.add("cout");   /* the floor panel fades out in 200 ms */
    setView("to");
    st = stack(); start = st ? 750 : 350;
    cNow(lab(slot.n, slot.name, slot.wait && vk === "blender" ? "stand-in: old clip 3, waiting for v6" : "", vk, v.dur, false, v.bridge ? " · joins covered by crossfades" : ""), function () { rvPlay("floor", fk); }, sk === "f2" ? "c3" : "b");
    if (st) { T(350, function () { stg.classList.add("small"); follow(450); }); }   /* stacked: the picture's window shrinks first */
    if (from) { T(start, function () { stg.classList.add("zoff"); xfade(still, from, 300); }); }
    if (v.soft) { T(start, function () { stg.classList.add("zoff"); }); }   /* the floor's outline and the discs are gone before the picture starts to move */
    playClip(v.src, v.dur, {
      wait: start + (from ? 330 : v.soft ? 220 : 0), pa: "building", pb: fkey(fk), soft: v.soft ? (day ? 700 : 280) : 0, tone: day ? "start" : "", nudge: v.nudge ? [v.nudge[0], v.nudge[1], "start"] : null,
      start: function () { stg.classList.add("zoff"); },
      end: function (vid) {
        if (v.soft) {   /* hold the last frame, put the still under it, dissolve the video away, then bring the panel and shapes */
          setStill(v.top, function () { fade(vid, 0, 320); T(340, function () { vid.remove(); arrive(fk, "clip"); }); });
          return;
        }
        still.src = slot.top;
        if (!v.bridge) { T(150, function () { arrive(fk, "clip"); }); return; }
        T(600, function () { fade(vid, 0, 400); T(430, function () { vid.remove(); arrive(fk, "clip"); }); });
      },
      skip: function () { vids.textContent = ""; arrive(fk, rm() ? "instant" : "direct"); }
    });
  }
  /* "Volver al edificio": the reversed clip, faster, then step 1 with focus on the floor just left */
  function backBuilding(force) {
    var fk = C.fl, F = FLOORS[fk], sk = F.to, slot = MEDIA.to[sk], vk = toVar(sk), v = slot.v[vk], day = !!v.soft && VAR.light !== "dusk";
    function fin() { toBuilding(fk); }
    function soft() { vids.textContent = ""; setP("building"); xfade(still, chooser(), 300, fin); }
    cut();
    if (rm() && !force) { clearStage(); still.src = chooser(); fin(); return; }
    setView("back");
    if (fk === "pk" && pkFade()) {   /* no clip: the view from above fades back to the building */
      cNow("No clip · car park to building · crossfade 500 ms");
      hideTop(function () { vids.textContent = ""; setP("building"); xfade(still, chooser(), 500, fin); });
      return;
    }
    cNow(lab(slot.n, (fk === "pk" ? "car park" : "floor " + F.n) + " to building", slot.wait && vk === "blender" ? "stand-in: old clip 3, waiting for v6" : "", vk, v.dur, true, v.bridge ? " · joins covered by crossfades" : ""),
      function () { rvPlay("floorBack", fk); }, sk === "f2" ? "c3" : "b");
    hideTop(function () {
      function go() {
        playClip(v.rev, v.dur, { wait: 0, rate: MEDIA.backRate, pa: fkey(fk), pb: "building", skip: soft, soft: v.soft ? 280 : 0, nudge: v.nudge ? [v.nudge[0], v.nudge[1], "end"] : null, tone: day ? "end" : "",
          early: day ? function (vid) { setStill(chooser(), function () { fade(vid, 0, 700); }); } : null,   /* Day: the day picture comes up under the clip's last, dusk-lit frames */
          end: function (vid) {
            if (v.soft) { setStill(chooser(), function () { fade(vid, 0, 320); T(340, function () { vid.remove(); fin(); }); }); return; } if (v.bridge) { setStill(v.first, soft); } else if (chooser() !== MEDIA.chooser.clip) { setStill(MEDIA.chooser.clip, soft); } else { setStill(chooser(), fin); } } });
      }
      if (v.bridge) { vids.textContent = ""; xfade(still, v.last, 300, go); } else { go(); }
    });
  }
  /* step 2, a flat is chosen: the floor's frame stays, the veil and the point come. Only a flat whose "into" clip still starts from a
     still of its own (a stand-in until v6) crossfades to that still while the picture slides to its placing. */
  function chooseFlat(k) {
    var gap = "Gap · no floor-to-flat move for " + k + " until its v6 clip · crossfade 400 ms";
    function replay() { rvPlay("gap", k); }
    cut(); clearTimeout(clr); over = null; flOff();
    sel.value = k;
    if (!own(k)) { cNow(stillLab(k)); enterTop(k, "keep"); return; }
    C.k = k;
    setView("to");
    cNow(gap, replay);
    T(rm() ? 0 : 150, function () {
      vids.textContent = "";   /* a clip's last frame may still lie over the still */
      slide(fkey(C.fl), pkey(k), 400);
      xfade(still, topOf(k), 400, function () { enterTop(k, "keep"); T(1500, function () { cNow(stillLab(k)); }); });
    });
  }
  /* "Volver al piso": the veil and the point go out; a flat shown on a still of its own crossfades back to the floor's frame */
  function backFloor() {
    var k = C.k, mine = own(k), fk = C.fl, w = rm() ? 0 : 150;
    function land() { cNow(floorLab(fk)); enterFloor(fk, "keep", k); }
    cut(); topOff();
    if (mine) { setView("back"); cNow("Gap · no flat-to-floor move for " + k + " until its v6 clip · crossfade 400 ms"); hdTok++; if (!hd.hidden && w) { fade(hd, 0, w); } }
    T(w, function () {
      vids.textContent = "";
      if (!mine) { land(); return; }   /* same still: the empty view, if any, simply stays (syncHd in enterFloor) */
      hd.hidden = true; unfade(hd);
      slide(pkey(k), fkey(fk), 400);
      xfade(still, topF(fk), 400, land);
    });
  }
  /* the choice holds for the visit: other floors, the tour (furnished=0) and the way back from it */
  function setFur(empty) {
    var v = C.view, e = emptyOf(C.fl);
    if (empty === C.empty || !(v === "floor" || v === "top") || !furAvail(C.fl, v === "top" ? C.k : null)) { return; }
    C.empty = empty;
    $$("[data-fur]", det).forEach(function (b) { b.setAttribute("aria-pressed", String((b.getAttribute("data-fur") === "0") === empty)); });
    syncHd(300);
    cNow("Still · " + (C.k || "floor " + FLOORS[C.fl].n) + " from above, " + (!empty ? "furnished" : e ? "unfurnished: Blender HD empty view (stand-in)" : "unfurnished: HD Blender") +
      " · crossfade 300 ms · the tour opens " + (empty ? "unfurnished" : "furnished"));
  }

  /* ---------- into the flat, and the hand-over to the 3D tour ---------- */
  function tourState() { return !TOUR.url ? "link pending" : TOUR.embed ? "mode B, embedded" : "mode A, tour's own start screen"; }
  /* a message on the stage. The status element goes in empty and gets its text a moment later, so screen readers announce it. */
  var msgF = null;   /* what the message says, as a function, so it can be redrawn in another language */
  function msg(f) {
    var o = $(".stg-msg", ui), n;
    if (o) { o.remove(); }
    msgF = f || null;
    if (!f) { return; }
    n = document.createElement("div"); n.className = "stg-msg gp"; n.setAttribute("role", "status");
    ui.appendChild(n);
    setTimeout(function () { if (n.isConnected) { n.innerHTML = f(); } }, 50);
  }
  /* a new frame for every entry; never reused. Only the language, the stop, the furniture flag, the embed flag and the clip's camera go
     into the link. referrerpolicy "origin": the tour learns from it which page to send "ready" to (with no-referrer it sends nothing). */
  function mkFrame() {
    var k = C.k, f = document.createElement("iframe");
    dropTour();
    f.title = k === "pk" ? tr("tour.title.pk") : tr("tour.title", { k: k });
    f.setAttribute("allow", "fullscreen"); f.setAttribute("referrerpolicy", "origin");
    f.setAttribute("sandbox", "allow-scripts allow-same-origin allow-pointer-lock");
    f.src = TOUR.url + "#lang=" + (window.I18N.lang() === "en" ? "en" : "es") + "&at=" + TOUR.stops[k] + (C.empty && FLATS[k] && furAvail(floorOf(k), k) ? "&furnished=0" : "") +
      (TOUR.embed ? "&embed=1" + (TOUR.view[k] ? "&view=" + TOUR.view[k] : "") : "");
    C.frame = f; C.tour = { ready: false, ended: false, done: false, err: false };
    tourBox.hidden = false; tourBox.classList.toggle("under", TOUR.embed);
    tourBox.appendChild(f);
  }
  function full() { if (!wide()) { root.classList.add("tour-full"); } }   /* phones: the tour fills the window */
  function showTour(ms) {
    tourBox.style.transition = "opacity " + ms + "ms ease-out";
    void tourBox.offsetWidth;
    tourBox.classList.add("show"); setView("tour"); full();
    stg.classList.remove("wash");   /* mode A: the white goes as the tour comes */
  }
  /* mode B: when the clip has ended and the tour says "ready" (or the visitor presses "Abrir recorrido"), the held frame fades out
     over the tour, which waits drawn underneath at the same camera. Reduced motion: a direct swap. */
  function tryB(open) {
    var t = C.tour;
    if (!t || t.done || !t.ended || !(t.ready || open)) { return; }
    t.done = true; msg();
    if (WHITE && zAt && !rm()) {   /* through white: once the white is full and has stood about 100 ms, the picture goes under it and the white fades off the tour */
      stg.style.setProperty("--po", "0s"); stg.style.setProperty("--pd", "0ms");
      setTimeout(function () {   /* not T(): only leaving this tour may cancel it, or the white would stay */
        if (C.tour !== t) { return; }
        stg.classList.add("picout"); setView("tour"); tourBox.classList.add("show"); full(); stg.classList.remove("wash"); tourKeys(t, 380);
      }, Math.max(0, 540 - (Date.now() - zAt)));
      return;
    }
    var po = rm() ? 0 : open ? 300 : C.k === "pk" || !TOUR.clips ? 400 : 500, pd = zAt && !rm() ? Math.max(0, 400 - (Date.now() - zAt)) : 0;
    stg.style.setProperty("--po", po / 1000 + "s");
    stg.style.setProperty("--pd", pd + "ms");   /* the fade waits for the move to be under way, then ends with it */
    stg.classList.add("picout"); setView("tour");
    tourBox.classList.add("show"); full(); tourKeys(t, po + pd);
  }
  /* once the tour has faded in, the keyboard goes to it (arrow keys look around at once), but only if focus is still where entering
     left it (the Back control) or nowhere: a visitor who has tabbed elsewhere keeps their place. The tour never takes focus itself. */
  function tourKeys(t, ms) {
    setTimeout(function () {
      var a = document.activeElement;
      if (C.tour === t && C.frame && C.view === "tour" && (a === back || a === document.body || !a)) { C.frame.contentWindow.focus(); }
    }, ms);
  }
  function waitB() {
    var t = C.tour;
    T(TOUR.readyMs, function () {
      if (C.tour === t && !t.done && !t.ready) { msg(function () { return "<p>" + tr("tour.slow") + '</p><button type="button" class="btn on-pic" data-act="open">' + tr("tour.open") + "</button>"; }); }
    });
  }
  function failB() {
    C.tour.done = true;
    msg(function () { return "<p>" + tr("tour.fail") + '</p><button type="button" class="btn on-pic" data-act="retry">' + tr("tour.retry") + '</button><button type="button" class="txt" data-act="exit">' + tr("tour.exit") + "</button>"; });
  }
  function handover() {
    var k = C.k;
    if (!TOUR.url && C.empty) { cNow("Still · " + (asOf(k) || k) + " at eye level, unfurnished · HD Blender · hand-over " + TOUR.stops[k] + ", link pending"); }
    else { cNow("Hand-over · " + TOUR.stops[k] + " · " + tourState()); }
    if (!TOUR.url) { msg(function () { return "<p>" + tr("tour.pending") + "</p>"; }); return; }
    if (!C.frame) { mkFrame(); }
    C.tour.ended = true;
    if (!TOUR.embed) { T(rm() ? 0 : 300, function () { showTour(rm() ? 0 : 400); }); }
    else if (C.tour.err) { failB(); }
    else { tryB(); waitB(); }
  }
  /* the tour's message: { source: "bch52-tour", type: "ready" | "error" } (the older field name "event" is read too), only from our own frame */
  window.addEventListener("message", function (e) {
    var d = e.data, t = C.tour, ty;
    if (!t || !C.frame || !TOUR.embed || e.source !== C.frame.contentWindow || e.origin !== new URL(TOUR.url, location.href).origin || !d || d.source !== "bch52-tour" || t.done) { return; }
    ty = d.type || d.event;
    if (ty === "ready") { t.ready = true; tryB(); }
    else if (ty === "error") { t.err = true; if (t.ended) { failB(); } }
  });
  function atEye(k) {
    var I = MEDIA.into[k];
    setView("eye"); setP("eye");
    if (C.empty && I.eyeEmpty) { xfade(hd, I.eyeEmpty, 300); }
    load(I.rev);
    focusV(back);
    handover();
  }
  /* the point, or "Entrar por la sala": the "into" clip from the flat's frame, then eye level; the tour starts loading at the press */
  function enter(force) {
    var k = C.k, I = MEDIA.into[k];
    if (TOUR.url && (k === "pk" || (!TOUR.clips && !force))) {   /* force: the review panel's replay still plays the clip */   /* no clip (the car park always; the flats while tour.clips is off): the tour loads under the view from above, which fades out when it is ready */
      cut(); topOff(); det.classList.remove("on"); spot.hidden = true;
      mkFrame(); zoomIn(k); setView("eye"); focusV(back); handover();
      T(600, function () {   /* the loading line only if the wait is long enough to notice */
        if (TOUR.embed && C.k === k && C.tour && !C.tour.done && !C.tour.err && !$(".stg-msg", ui)) { msg(function () { return "<p>" + tr("tour.loading") + "</p>"; }); }
      });
      return;
    }
    if (!I) { return; }
    cut();
    if (rm() && !force) {
      topOff(); det.classList.remove("on"); spot.hidden = true; hd.hidden = true; unfade(hd); vids.textContent = "";
      still.src = I.eye;
      if (TOUR.url) { mkFrame(); }
      atEye(k); return;
    }
    setView("into");
    cNow(lab(I.n, I.name, I.wait ? "stand-in: old clip" + (I.as ? " of " + I.as : "") + ", waiting for v6" : "", "blender", I.dur), function () { rvPlay("into", k); }, "b");
    hideTop(function () {
      if (TOUR.url) { mkFrame(); }
      playClip(I.src, I.dur, { wait: 0, pa: pkey(k), pb: "eye",
        end: function () { still.src = I.eye; atEye(k); },
        skip: function () { vids.textContent = ""; setP("eye"); xfade(still, I.eye, 300, function () { atEye(k); }); } });
    });
  }
  /* the way back from inside. From eye level: the reversed clip, faster. From the tour: its place no longer matches a clip, so it fades
     to the flat's view from above. */
  function exitTour(force) {
    var k = C.k, I = MEDIA.into[k], top = topOf(k), inTour = C.view === "tour", f = C.frame;
    function land() { enterTop(k, "keep", "enter"); }
    cut(); ui.textContent = "";
    if (inTour && WHITE && !rm()) {   /* through white: the white rises over the tour, the picture comes back under it, slightly moved in, and settles as the white goes */
      stg.classList.add("wash");
      cNow("No clip · tour to " + k + " from above · through white");
      T(540, function () {
        stg.classList.add("snap"); vids.textContent = ""; if (!hdWant()) { hd.hidden = true; unfade(hd); } still.src = top;   /* an empty view stays: same picture, same choice */
        root.classList.remove("tour-full"); stg.classList.remove("picout"); void zPic.offsetWidth; stg.classList.remove("snap");
        dropTour(); land();
      });
      return;
    }
    if (inTour || k === "pk" || (!TOUR.clips && !force) || (rm() && !force)) {
      vids.textContent = ""; if (!hdWant()) { hd.hidden = true; unfade(hd); } still.src = top;
      root.classList.remove("tour-full"); stg.classList.remove("picout"); zoomOut();
      cNow("No clip · " + (inTour ? "tour" : "eye level") + " to " + k + " from above" + (asOf(k) ? ", stand-in: " + asOf(k) + "'s picture" : "") + (rm() ? "" : " · fade 400 ms"));
      if (!inTour || rm()) { dropTour(); enterTop(k, "instant", "enter"); return; }
      tourBox.style.transition = "opacity .4s ease-out"; tourBox.classList.remove("show");
      setTimeout(function () { if (C.frame === f) { dropTour(); } }, 430);
      land(); return;
    }
    dropTour();
    setView("back");
    cNow(lab(I.n, k + " eye level to top view", I.wait ? "stand-in: old clip" + (I.as ? " of " + I.as : "") + ", waiting for v6" : "", "blender", I.dur, true), function () { rvPlay("intoBack", k); }, "b");
    T(hd.hidden ? 0 : 220, function () {
      hd.hidden = true; unfade(hd);
      playClip(I.rev, I.dur, { wait: 0, rate: MEDIA.backRate, pa: "eye", pb: pkey(k),
        end: function () { still.src = top; land(); },
        skip: function () { vids.textContent = ""; xfade(still, top, 300, land); } });
    });
    if (!hd.hidden) { fade(hd, 0, 200); }
  }
  /* the back button: where it leads depends on the view */
  function goBack() {
    var v = C.view;
    if (v === "tour" || v === "eye") { exitTour(); }
    else if (v === "floor" || (v === "top" && (C.k === "101" || C.k === "pk"))) { backBuilding(); }
    else if (v === "top") { backFloor(); }
  }

  /* ----- pointing and pressing ----- */
  /* from the floor straight into a flat's tour: the flat's view is set up (same still, no move), then the zoom and fade */
  function enterFlat(k) {
    if (!k || !FLATS[k]) { return; }
    clearTimeout(clr); sel.value = k;
    enterTop(k, "keep"); enter();
  }
  function chooseFloor(fk) { stopSweep(); if (C.view === "building" && !rm() && !(fk === "pk" && pkFade())) { clipFloor(fk); } else { directFloor(fk); } }
  sec.addEventListener("click", function (e) {
    var t = e.target.closest("[data-k],[data-f],[data-go],[data-act],[data-fur],path[data-band],.flr span,#stg-spot,#stg-back"), d, a;
    if (!t || C.busy) { return; }   /* while a clip plays the chooser ignores clicks */
    d = t.dataset; a = d.act;
    if (t === back || a === "exit") { goBack(); }
    else if (t === spot && C.view === "floor") { enterFlat(C.shown); }   /* the point shown by hover, focus or the first tap */
    else if (t === spot || a === "enter") { enter(); }
    else if (a === "open") { tryB(true); }
    else if (a === "retry") { msg(""); mkFrame(); zoomIn(C.k); C.tour.ended = true; waitB(); focusV(back); }
    else if (d.fur) { setFur(d.fur === "0"); }
    else if (d.go && C.view === "floor") { chooseFlat(d.go); }
    else if ((d.k || d.band) && C.view === "building") { chooseFloor(d.k || d.band); }   /* a floor: one press or one tap chooses */
    else if (d.f && C.view === "floor") {
      /* a flat. Touch: the first tap shows its details and its point, the second (or the point) enters. Mouse and keyboard: hover or focus shows the point, one press enters. */
      if (mqTouch.matches && C.shown !== d.f) { showFlat(d.f); } else if (TOUR.url) { enterFlat(d.f); } else { chooseFlat(d.f); }
    }
  });
  /* mouse or pen (never touch). Step 1: pointing at a zone or a floor button shows that floor. Step 2: pointing at a flat's shape or its
     button fills it and shows its details; leaving clears them after 150 ms unless the pointer is on the panel. A button that has
     keyboard focus, if any, then comes back. */
  var over = null, clr = 0, clrB = 0;
  function kb(key) { var a = document.activeElement; return a && sec.contains(a) && a.matches("[data-" + key + "]:focus-visible") ? a.dataset[key] : null; }   /* sec: the menu's links carry data-k too */
  function pre(fk) {
    var sk = FLOORS[fk] && FLOORS[fk].to;
    if (fk === "pk" && pkFade()) { new Image().src = MEDIA.to.pk.top; return; }
    if (sk && !rm()) { load(MEDIA.to[sk].v[toVar(sk)].src); }
  }
  /* the realistic fly-ins and their stills are fetched as soon as the chooser comes near the window, so a click never waits for them */
  if (window.IntersectionObserver && !rm()) {
    new IntersectionObserver(function (es, io) {
      if (!es.some(function (e) { return e.isIntersecting; })) { return; }
      io.disconnect();
      if (!(wide() && (VAR.light === "dusk" || MEDIA.chooser.dayReal))) { return; }   /* phones never play these up front: a tap fetches the one clip needed */
      Object.keys(MEDIA.real).forEach(function (sk) { var r = MEDIA.real[sk]; load(r.src); new Image().src = r.top; });
      new Image().src = MEDIA.to.pk.top;
    }, { rootMargin: "600px" }).observe(stg);
  }
  function point(e) {
    var inn = e.type === "pointerover", f, k;
    if (e.pointerType === "touch") { return; }
    if (C.view === "building") {
      /* on the floor's own panel: the floor stays lit */
      if (inn && e.target.closest("#finfo")) { clearTimeout(clrB); over = C.shown; return; }
      f = inn && e.target.closest("[data-k],path[data-band],.flr span"); k = f ? f.dataset.k || f.dataset.band : null;
      if (k) { pre(k); }
      if (k !== over) {
        over = k; clearTimeout(clrB);
        if (k) { show(k); }
        else { clrB = setTimeout(function () { if (C.view === "building" && !over) { show(kb("k")); } }, 250); }   /* time to reach the panel across the picture */
      }
    } else if (C.view === "floor") {
      f = inn && e.target.closest("[data-f]"); k = f ? f.dataset.f : null;
      if (!k && inn && e.target.closest("#det,#stg-spot")) { clearTimeout(clr); return; }   /* on the panel or the point: the flat stays shown */
      clearTimeout(clr);
      if (k) { over = k; if (C.shown !== k) { showFlat(k); } }
      else { over = null; clr = setTimeout(function () { if (C.view === "floor" && !over) { showFlat(kb("f")); } }, 150); }
    }
  }
  sec.addEventListener("pointerover", point);
  sec.addEventListener("pointerleave", point);
  sec.addEventListener("pointerdown", function (e) { var f = e.target.closest("[data-k],path[data-band],.flr span"); if (f && C.view === "building") { pre(f.dataset.k || f.dataset.band); } });   /* a tap starts the clip's download */
  sec.addEventListener("focusin", function () {
    var k;
    if (C.view === "building" && (k = kb("k"))) { show(k); pre(k); }
    else if (C.view === "floor" && (k = kb("f")) && C.shown !== k) { showFlat(k); }
  });
  sec.addEventListener("focusout", function (e) {
    if (mqTouch.matches) { return; }
    if (C.view === "building" && e.target.matches("[data-k]")) { show(over); }
    else if (C.view === "floor" && e.target.matches("[data-f]") && !(e.relatedTarget && det.contains(e.relatedTarget))) { showFlat(over); }
  });

  /* the arrival sweep: the first time the building is in front of the visitor, the floors light one at a time, top to bottom (with their
     disc and list row), then all go off. Once per page load; any pointer movement over the stage, key or focus in the list stops it. */
  var SW = { done: false, arm: 0, t: [] };
  function armSweep() { if (!SW.done && !SW.arm) { SW.arm = setTimeout(sweep, 400); } }
  function sweep() {
    SW.arm = 0;
    if (SW.done || rm() || C.view !== "building" || C.busy || sec.classList.contains("wait") || O.play || C.shown) { return; }
    SW.done = true; C.sweep = true;
    ["n2", "n1", "pb", "pk"].forEach(function (fk, i) { SW.t.push(setTimeout(function () { if (C.view === "building" && !C.busy) { show(fk); } else { stopSweep(); } }, i * 350)); });
    SW.t.push(setTimeout(stopSweep, 1400));
    stg.addEventListener("pointermove", stopSweep); document.addEventListener("keydown", stopSweep); pick.addEventListener("focusin", stopSweep);
  }
  function stopSweep() {
    if (!C.sweep) { return; }
    SW.t.forEach(clearTimeout); SW.t = []; C.sweep = false;
    stg.removeEventListener("pointermove", stopSweep); document.removeEventListener("keydown", stopSweep); pick.removeEventListener("focusin", stopSweep);
    show(C.view === "building" ? over || kb("k") : null);   /* the floor the visitor points at or focuses, if any, stays lit */
  }
  new IntersectionObserver(function (es) {   /* without the film: the stage first 60% in the window */
    if (!film() && es.some(function (x) { return x.isIntersecting; })) { armSweep(); }
  }, { threshold: 0.6 }).observe(stg);

  /* ---------- review: "All animations" ---------- */
  /* put the chooser in a clip's start state at once: the building, a floor, a chosen flat, or eye level */
  function stageNow(st, k) {
    cut(); clearStage();
    if (st === "building") { still.src = chooser(); toBuilding(null); }
    else if (st === "floor") { enterFloor(k, "instant"); }
    else {
      enterTop(k, "instant");
      if (st === "eye") { topOff(); det.classList.remove("on"); spot.hidden = true; still.src = MEDIA.into[k].eye; setView("eye"); setP("eye"); }
    }
    toChooser();
  }
  /* "Play", "Back" and "Replay": the start state at once, 400 ms, then the same code as the visitor's click. These are presses on a play
     button, so they also play with reduced motion. */
  function rvPlay(kind, k) {
    var b = $("#tm-b");
    closePanel(); stopReplay();
    if (kind !== "open" && kind !== "old" && kind !== "menu") { SW.done = true; stopSweep(); }   /* no sweep in the dock's Play runs */
    if (kind === "open") { replayOpen(); return; }
    if (kind === "old") { oSetVar("old"); replayOpen(); return; }
    if (kind === "menu") {
      if (!b.offsetParent) { setNow("Menu · open and close · phones only: from 1000 px wide the menu is always open"); return; }
      if (b.getAttribute("aria-expanded") !== "true") { b.click(); }
      setTimeout(function () { if (b.getAttribute("aria-expanded") === "true") { b.click(); } }, 1400); return;
    }
    if (kind === "floor") { stageNow("building"); }
    else if (kind === "floorBack") { if (k === "pb" || k === "pk") { stageNow("top", k === "pb" ? "101" : "pk"); } else { stageNow("floor", k); } }
    else if (kind === "gap") { stageNow("floor", floorOf(k)); }
    else { stageNow(kind === "intoBack" ? "eye" : "top", k); }
    if (kind === "fur") { T(600, function () { setFur(true); }); T(2000, function () { setFur(false); }); return; }
    T(400, function () {
      if (kind === "floor") { clipFloor(k); } else if (kind === "floorBack") { backBuilding(true); } else if (kind === "gap") { chooseFlat(k); }
      else if (kind === "into") { enter(true); } else { exitTour(true); }
    });
  }
  (function () {
    var t = MEDIA.to, i = MEDIA.into, V = MEDIA.open.v, h = "<ul>";
    function vt(slot) {
      var ks = Object.keys(slot.v);
      return ks.map(function (key) { return TAG[key] + (ks.length > 1 && key === slot.def ? " (default)" : "") + " " + slot.v[key].dur.toFixed(1) + " s"; }).join(" · ");
    }
    function vb(slot) { return '<span class="rv-m"><button type="button" data-var="blender" data-slot="' + slot + '">Blender</button><button type="button" data-var="ai" data-slot="' + slot + '">AI</button></span>'; }
    function pb(kind, k) { return '<button type="button" data-rv="' + kind + ":" + k + '">Play</button><button type="button" data-rv="' + kind + "Back:" + k + '">Back</button>'; }
    function one(kind, k) { return '<button type="button" data-rv="' + kind + ":" + k + '">Play</button>'; }
    function w(x) { return x.wait ? ["!waiting for v6: " + x.wait + ". Stand-in plays until then" + (x.as && x.top ? ", from its own still (400 ms crossfade from the floor view)" : "")] : []; }
    function toRow(id, fk, extra, btn) { var x = t[FLOORS[fk].to]; return [id, x.n + " · " + x.name + " · " + SET.to[FLOORS[fk].to].from + " · " + vt(x), w(x).concat(extra), pb("floor", fk) + (btn || "")]; }
    function inRow(id, k) { var x = i[k]; return [id, x.n + " · " + x.name + ", " + OUT[k].l + " · " + SET.into[k].from + " · " + TAG.blender + " " + x.dur.toFixed(1) + " s", w(x).concat(x.wait ? [] : ["!AI version; unfurnished version"]), pb("into", k)]; }
    /* id, text, gaps ("!" marks something missing), buttons */
    var rows = [
      ["menu", "Menu · open and close · 220 ms · phones only", [], one("menu", "")],
      ["open", "Clip 1 · " + SET.open.from + " · " + V.blender.name + " · " + V.blender.tag + (RDY ? " · " + V.blender.dur.toFixed(1) + " s · follows scroll" : ""),
        RDY ? ["balcony at 7.5 s, door plane at 8.4 s; the name shows 5.0 to 7.4 s, the facts from 8.5 s"] : ["!switched off (MEDIA.open.ready); the AI clip is the default"],
        (RDY ? one("open", "") : "") + '<label>Length: <select id="rv-len"><option value="5">5</option><option value="6" selected>6</option><option value="7">7</option></select> screens</label>'],
      ["c9", "Clip 9 · " + SET.ret.from + " · " + RET.name + " · Blender preview" + (RDY ? " · " + RET.dur.toFixed(1) + " s · follows scroll, lands on the chooser picture" : ""),
        RDY ? [] : ["!switched off. Stand-in: scroll crossfade to the chooser picture"], ""],
      ["open-real", "Clips 1 and 9 · 01-opening-magi2, 09-opening-return-magi2 · " + V.real.tag + " · default · " + V.real.dur.toFixed(1) + " s + " + V.real.ret.dur.toFixed(1) + " s · follows scroll",
        ["the Blender cues are reused (same path); the return ends about 3% smaller than the chooser still, joined by the last 15% crossfade"], '<button type="button" data-var="real" data-slot="open">Play</button>'],
      ["open-ai", "AI opening · " + V.ai.dur.toFixed(1) + " s · not connected at the balcony door, to be redone", ["shows the dusk building whose facade is wrong (black mesh column), with cars and people"], '<button type="button" data-var="ai" data-slot="open">Play</button>'],
      ["open-old", "Clip 1 v2 · Opening, street walk · old path · " + V.old.dur.toFixed(1) + " s", ["kept for comparison, never the default (?open=old)"], one("old", "")],
      ["open-m", "Clips 1 and 9, phone · " + (OP.film ? "the same film on the 960 px encodes, cut to the phone frame (the window pans to 201's balcony between 3.5 and 9.5 s), follows scroll; until it has loaded, or with save-data or reduced motion: the still" : "switched off (MEDIA.openPhone.film): the still"), [], ""],
      ["pic", "Chooser picture · realistic pair (22 m) · dusk (default) and day switch · crossfade 400 ms", ["the clips are Blender previews: a 300 ms crossfade joins the still to each fly-in's first frame, and the opening's return fades into the still over its last 15%"], ""],
      toRow("c2", "pb", ["!AI version"]),
      toRow("c3", "n1", ["AI clip starts on the dusk building and ends on its own frame; crossfades cover both joins"], vb("c3")),
      toRow("c4", "n2", []),
      toRow("c5", "pk", ["!AI version"]),
      ["zones", "Flat shapes in the floor view · from " + SET.made_from, ["coarse outlines; 101 includes its patio"], ""],
      inRow("c6", "101"), inRow("c7", "201"), inRow("c8", "202"), inRow("c10", "301"), inRow("c11", "302"),
      ["back", "Returns · every reversed clip plays at " + MEDIA.backRate + "x", ["!return clips of their own"], ""],
      ["fur", "Furnished / Unfurnished · floors 1, 2 and 3 · " + (MEDIA.unfurnished ? "the Blender HD empty view over the realistic still, crossfade 300 ms; the tour opens with furnished=0" : "switched off (MEDIA.unfurnished)"), ["!realistic unfurnished views from above (the Blender ones stand in)", "!unfurnished car park"], MEDIA.unfurnished ? one("fur", "101") : ""],
      ["tour", "Hand-over to the 3D tour · " + tourState(), ["!embedded start and ready message", TOUR.clips ? "the tour starts at the clip's camera (view=)" : "flats and car park are entered by a 400 ms fade; the into clips are switched off (MEDIA.tour.clips)"].concat(TOUR.url && !TOUR.embed ? ["mode A: poster and a second button between the clip and the tour"] : []), one("into", "201")]
    ];
    rows.forEach(function (r) {
      var g = r[2].map(function (x) { return x.charAt(0) === "!" ? "<b>missing</b>: " + x.slice(1) : x; }).join(". ");
      h += '<li data-row="' + r[0] + '"><p>' + r[1] + "." + (g ? " " + g + "." : "") + '</p><span class="rv-btns">' + r[3] + "</span></li>";
    });
    rvPanel.innerHTML = h + "</ul>";
    rvPanel.addEventListener("click", function (e) {
      var b = e.target.closest("button"), a;
      if (!b) { return; }
      if (b.hasAttribute("data-var")) { closePanel(); setVar(b.getAttribute("data-slot"), b.getAttribute("data-var")); return; }
      a = b.getAttribute("data-rv").split(":");
      rvPlay(a[0], a[1]);
    });
    $("#rv-len").addEventListener("change", function (e) { setLen(e.target.value); });
    if (["5", "6", "7"].indexOf(Q.get("len")) >= 0) { $("#rv-len").value = Q.get("len"); oSec.style.setProperty("--len", Q.get("len")); }
  })();

  /* links. In-page ones jump without smooth scrolling and without touching the address bar, and focus the section's heading. The logo
     goes to the top of this page. On phones the tour covers the window, so any link first leaves the tour. */
  function path(u) { return u.pathname.replace(/\/index\.html$/, "/"); }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a"), u, id, el;
    if (!a || e.defaultPrevented || !a.href) { return; }
    u = new URL(a.href);
    if (u.origin !== location.origin || path(u) !== path(location) || a.target) { return; }   /* another page: a normal link */
    if (a.classList.contains("lg") || (a.dataset.k === "home" && !u.hash)) { e.preventDefault(); goHome(); return; }
    if (!u.hash) { return; }
    id = decodeURIComponent(u.hash.slice(1)); el = document.getElementById(id);
    if (!el) { return; }
    e.preventDefault();
    stopReplay();
    if (C.view === "tour" && !C.busy) { exitTour(); }
    if (id === "contacto") { enquire(a.getAttribute("data-flat")); }   /* the caller has left the tour */
    else if (id === "contenido") { el.focus(); }
    else if (id === "departamentos") { goChooser(); }
    else { goSec(el); }
  });

  /* "Inicio" and the logo on this page: the opening's first frame, whatever state the page is in. Out of a replay and the tour, the
     chooser back on the building without a clip, the opening back in the page, the top of the page, focus on its title. */
  function goHome() {
    stopReplay(); stopSweep();
    if (C.view !== "building" || C.fl) { cut(); clearStage(); still.src = chooser(); toBuilding(null); }
    if (OFF) { OFF = false; root.classList.remove("open-off"); }
    O.cur = O.want = 0; O.shown = O.shown9 = -1;
    window.scrollTo(0, 0);
    if (film()) { oPanels(0, oProg()); }
    kick();
    $("#h-open").focus({ preventScroll: true });
  }
  /* the menu's current section, for the underline (menu.js): read at 40% of the window above the dock; the first rule that holds wins */
  var conSec = $(".contact");
  function spy() {
    var y = (window.innerHeight - dockPx()) * 0.4, k;
    function at(el) { var r = el && el.getBoundingClientRect(); return !!r && r.height > 0 && r.top <= y && r.bottom > y; }
    /* the sheet (wide layout): "book" once it rests, since its top may never cross the reading line; stacked: the section at the line */
    if (RISE.h ? window.scrollY >= riseY().b - 2 : at(conSec) || window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) { k = "book"; }
    else if (film() ? !O.gone && at(track) : at(oSec)) { k = "home"; }
    else if (at(sec)) { k = "apts"; }
    else { k = "home"; }
    if (root.dataset.cur !== k) { root.dataset.cur = k; }
  }

  /* ---------- start ---------- */
  BUILDING.facts.forEach(function (f) {
    var c = document.createElement("div"), l = document.createElement("p"), v = document.createElement("p"), li = document.createElement("li"), n;
    c.className = "fact"; l.className = "fact-l"; v.className = "fact-v";
    c.appendChild(l); c.appendChild(v); $("#oi-l").appendChild(c); $("#open-sr").appendChild(li); oiL.push(c);
    if (f.price) { c.classList.add("fact-pr"); }
  });
  /* the price: "Desde MXN {n}" with {n} a counter. es-MX and en-US both write 6,375,000 (es or es-ES would write 6.375.000). */
  var PRICE = BUILDING.facts[4].price, CNT = { done: false, raf: 0 };
  function money(x) { return new Intl.NumberFormat(window.I18N.lang() === "en" ? "en-US" : "es-MX", { maximumFractionDigits: 0 }).format(x); }
  function cntSet(x) { var v = $(".cnt-v", oiL[4]); if (v) { v.textContent = money(x); } }
  function cntRun() {   /* 1200 ms, easing out, steps of 10,000, lands exactly on the price; once per page load (Replay resets it) */
    var t0 = performance.now();
    if (CNT.done || rm()) { return; }
    CNT.done = true;
    (function f() {
      var q = (performance.now() - t0) / 1200;
      if (q >= 1) { CNT.raf = 0; cntSet(PRICE); return; }
      cntSet(Math.round(PRICE * (1 - Math.pow(2, -10 * q)) / 10000) * 10000);
      CNT.raf = requestAnimationFrame(f);
    })();
  }
  function cntStop() { if (CNT.raf) { cancelAnimationFrame(CNT.raf); CNT.raf = 0; } cntSet(PRICE); }
  /* the amenities panel (amenities.js fills it): under the floor list, as wide, 16 px below it. On a stage too short for both: the
     three titles only (.short); shorter still, a slim bar of icons and titles on two lines (.bar); if even that does not fit, kept for
     screen readers only (.none). The lines are visually hidden, not removed, in every shorter mode. Stacked layout: in the flow (CSS). */
  function ampFit() {
    var a = $("#amp"), p = $("#pick"), top, room;
    if (!a) { return; }
    a.classList.remove("short", "bar", "none"); a.style.top = a.style.width = "";
    if (stg.getAttribute("data-lay") !== "wide") { return; }
    top = p.offsetTop + p.offsetHeight + 16; room = stg.clientHeight - 24 - top;
    a.style.top = top + "px"; a.style.width = p.offsetWidth + "px";
    ["short", "bar", "none"].some(function (k) { if (a.offsetHeight <= room) { return true; } a.classList.remove("short", "bar"); a.classList.add(k); return false; });
  }
  /* the sixth fact (the finishes) stands at the right between "Disponible" (fourth) and "Saltar": where it would touch either, it is left out */
  function fit6() {
    var c = oiL[5], a, b, s;
    c.classList.remove("fact-x");
    if (!wide()) { return; }
    a = oiL[3].getBoundingClientRect(); b = c.getBoundingClientRect(); s = oSkip.getBoundingClientRect();
    if (b.height && (b.top < a.bottom + 12 || (s.height && b.bottom > s.top - 12))) { c.classList.add("fact-x"); }
  }
  oiL[4].addEventListener("animationstart", function () { if (!wide()) { cntRun(); oHint.classList.add("off"); } });   /* phones: the card's own arrival; "Desliza" under it leaves */
  function facts4() {
    BUILDING.facts.forEach(function (f, i) {
      var l = tr(f.l), v = f.price ? tr("fact.price.v", { n: money(f.price) }) : f.id ? tr(f.v) : f.v, parts, w, c;
      oiL[i].children[0].textContent = l;
      if (f.price) {
        parts = tr("fact.price.v").split("{n}"); w = document.createElement("span"); c = document.createElement("span");
        w.className = "cnt-w"; c.className = "cnt";
        c.innerHTML = '<span class="cnt-f" aria-hidden="true"></span><span class="cnt-v"></span>';
        c.children[0].textContent = c.children[1].textContent = money(f.price);
        w.appendChild(document.createTextNode(parts[0])); w.appendChild(c); w.appendChild(document.createTextNode(parts[1] || ""));
        oiL[i].children[1].textContent = ""; oiL[i].children[1].appendChild(w);
        $("#open-sr").children[i].textContent = l + ": " + v;
      } else { oiL[i].children[1].textContent = v; $("#open-sr").children[i].textContent = l + ": " + v; }
    });
  }
  facts4();
  oPic();
  /* phones: the film's clips are fetched only once the still is on screen */
  if (oStill.decode) { oStill.decode().then(function () { requestAnimationFrame(phoneArm); }, function () {}); } else { oStill.addEventListener("load", phoneArm); }
  if (wide() && rm()) {
    /* reduced motion: no film on scroll. The fact cards all show on the first screen; a second block shows part 1's last still with
       the button. */
    var end = document.createElement("div"), box = document.createElement("div");
    end.className = "open-end"; box.className = "open-rm";
    oEnd = new Image(); oEnd.alt = "";
    box.appendChild(oiB); end.appendChild(oEnd); end.appendChild(box);
    oSec.insertBefore(end, $("#open-sr"));
  }
  oApply();
  if (film()) { sec.classList.add("wait"); }
  lay();
  /* what loads when: the opening's clips right after load; the floor clip when the chooser comes within one window height (not on phones) */
  if (film()) { if (document.readyState === "complete") { oLoad(); } else { window.addEventListener("load", oLoad); } }
  new IntersectionObserver(function (es, io) {
    if (es.some(function (x) { return x.isIntersecting; })) { io.disconnect(); if (wide()) { pre("n1"); } }
  }, { rootMargin: "100% 0px" }).observe(sec);
  /* the language changed: every built text is drawn again from the current state (no reload, nothing else moves) */
  window.addEventListener("langchange", function () {
    var v = C.view, sh = C.shown, n = $(".stg-msg", ui);
    cntStop(); facts4(); setBack(); setAlt();
    if (fin.dataset.k) { fin.innerHTML = floorInfo(fin.dataset.k); }
    if (v === "floor" && C.fl) { det.innerHTML = floorHTML(C.fl); showFlat(sh); }
    else if (C.k && (v === "top" || v === "eye" || v === "tour" || v === "into")) { fillTop(); }
    if (!spot.hidden && C.k && OUT[C.k]) { spotText(C.k); }
    if (C.frame) { C.frame.title = tr("tour.title", { k: C.k }); }
    if (n && msgF) { n.innerHTML = msgF(); }
  });
  syncVar(); kick(); fit(); underSheet(); spy();
  /* the sheet's resting height follows the window, the language and late fonts */
  ["resize", "load", "langchange"].forEach(function (n) { window.addEventListener(n, function () { fit(); ampFit(); underSheet(); spy(); fit6(); }); });
  if (document.fonts && document.fonts.ready) { document.fonts.ready.then(function () { fit(); ampFit(); underSheet(); fit6(); }); }
  fit6(); ampFit();
  /* arriving with a fragment from another page. #contacto: the chooser, then the sheet rises (and once more to its end after load, in
     case the browser's own fragment scroll or late pictures moved the page). #departamentos: the chooser itself, not the middle of the
     film's return that lies over it. */
  if (location.hash === "#contacto") {
    enquire();
    window.addEventListener("load", function () {
      if (RISE.raf || RISE.cut) { return; }
      if ($("#stg").getAttribute("data-lay") === "wide") { window.scrollTo(0, riseY().b); }
      else { stackRest(); Promise.all(win.getAnimations().map(function (x) { return x.finished; })).then(function () { if (!RISE.raf && !RISE.cut) { stackRest(); } }, function () {}); }   /* stacked: the picture's height eases in on the first layout (400 ms) and pushes the sheet down; settle again after it */
    });
  } else if (location.hash === "#departamentos") {
    goChooser();
    window.addEventListener("load", function () { if (film() && !O.gone) { goChooser(); } else if (document.activeElement === document.body && C.view === "building") { $("#h-dep").focus({ preventScroll: true }); } });   /* the browser's own fragment scroll drops the focus */
  }
})();
