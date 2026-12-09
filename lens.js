/* Chachalacas 52 mock-up, index.html only: the menu bar's lens. Where the site controls what is behind the bar (the opening film and the
   chooser's building picture, in both lights) the bar's backdrop is drawn in WebGL from those same pictures, aligned to the window, and bent
   through the rounded rim (method: ~/.claude/skills/refract-liquid-glass; no dragging, the bar does not move). Everywhere else, with
   reduced transparency or more contrast, without WebGL, if a picture can't be read (file://) or the context is lost, the CSS glass in
   styles.css stays: this canvas only fades in over it. It draws only while something behind the bar changes.
   Pictures only: a film frame behind the bar keeps the CSS glass, because in the test browser the video's colours read back 2 to 3 % different
   from the page's own (see MEDIA.md). ?lens=video turns the lens on over the film too, to judge it on a real GPU.
   Add ?lens=id to the address to draw the pictures with no bend, blur or tint: the alignment test (the bar must then be invisible). */
(function () {
  "use strict";
  var tm = document.getElementById("tm"), STG = document.getElementById("stg");
  var mqRT = window.matchMedia("(prefers-reduced-transparency:reduce),(prefers-contrast:more)");
  var LQ = (new URLSearchParams(location.search).get("lens") || "").split(","), ID = LQ.indexOf("id") >= 0, VID = LQ.indexOf("video") >= 0;
  var why = "", flat = null, fg = null, cv, gl, prog, U = {}, tex = new Map(), live = false, dead = false, raf = 0, still = 0, sig = "", tintK = 0, t0 = 0, perf = { n: 0, ms: 0, max: 0 };
  if (!tm || !STG || !window.WebGL2RenderingContext) { return; }

  var VS = "#version 300 es\nvoid main(){vec2 c[3]=vec2[3](vec2(-1,-1),vec2(3,-1),vec2(-1,3));gl_Position=vec4(c[gl_VertexID],0,1);}";
  var FS = "#version 300 es\nprecision highp float;\n" +
    "uniform sampler2D tex;uniform vec2 half_,org,nat,rsz,rxy;uniform float R,rim,thick,dpr,lod,id,alpha,tint,last;uniform vec3 tcol;uniform vec2 buf;\n" +
    "out vec4 o;\n" +
    "float sd(vec2 p){vec2 q=abs(p)-half_+R;return min(max(q.x,q.y),0.)+length(max(q,0.))-R;}\n" +
    "vec3 src(vec2 q,float l){float sc=max(rsz.x/nat.x,rsz.y/nat.y);vec2 sz=nat*sc,off=(rsz-sz)*.5;return textureLod(tex,clamp((q-rxy-off)/sz,0.,1.),l).rgb;}\n" +
    "void main(){\n" +
    " vec2 p=vec2(gl_FragCoord.x,buf.y-gl_FragCoord.y)/dpr,pp=p-half_,q=org+p;\n" +
    " vec3 c;\n" +
    " if(id>.5){c=src(q,0.);}else{\n" +
    "  float d=sd(pp),depth=max(0.,-d),s=clamp(1.-depth/rim,0.,1.),tilt=.9*s*s*(3.-2.*s);\n" +
    "  vec2 nr=normalize(vec2(sd(pp+vec2(.5,0))-sd(pp-vec2(.5,0)),sd(pp+vec2(0,.5))-sd(pp-vec2(0,.5)))+vec2(1e-5));\n" +
    "  vec3 N=vec3(nr*tilt,sqrt(1.-tilt*tilt)),ray=refract(vec3(0,0,-1),N,1./1.46);\n" +
    "  vec2 b=q+thick*ray.xy/max(.15,-ray.z);\n" +
    "  c=src(b,lod);\n" +
    "  vec3 refl=src(q+nr*26.,lod+1.);\n" +
    "  c=mix(c,refl*1.08,.34*smoothstep(.15,.9,tilt));\n" +   /* the rim borrows the local colour and brightens toward grazing */
    "  c+=vec3(.10)*pow(tilt/.9,3.);\n" +
    "  float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.25)*1.04;\n" +
    "  c=mix(c,tcol,tint);\n" +
    " }\n" +
    " o=vec4(c,alpha);\n" +
    "}";

  function sh(type, s) { var x = gl.createShader(type); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) { throw new Error(gl.getShaderInfoLog(x)); } return x; }
  function init() {
    var n = ["tex", "half_", "org", "nat", "rsz", "rxy", "R", "rim", "thick", "dpr", "lod", "id", "alpha", "tint", "last", "tcol", "buf"];
    if (!cv) {
      cv = document.createElement("canvas"); cv.className = "tm-gl"; cv.setAttribute("aria-hidden", "true");
      tm.insertBefore(cv, tm.firstChild);
      cv.addEventListener("webglcontextlost", function (e) { e.preventDefault(); off(); live = false; tex.clear(); });
      cv.addEventListener("webglcontextrestored", function () { try { build(); } catch (x) { dead = true; } kick(); });
    }
    build();
  }
  function build() {
    var n = ["tex", "half_", "org", "nat", "rsz", "rxy", "R", "rim", "thick", "dpr", "lod", "id", "alpha", "tint", "last", "tcol", "buf"];
    gl = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) { throw new Error("no webgl2"); }
    prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { throw new Error(gl.getProgramInfoLog(prog)); }
    n.forEach(function (k) { U[k] = gl.getUniformLocation(prog, k); });
    gl.useProgram(prog); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    tex.clear(); live = true;
  }

  /* ----- what is behind the bar ----- */
  var BLOCK = ".open-ttl,.fact,.open-hint,#open-go,#open-skip,.lg,.lite,.pick,.finfo,.det,.spot,.back,.stg-tour,.stg-msg,.open-rm,.open-end";
  var PICS = ".open-still,.open-v,#open-last,#stg-still,#stg-hd,#bld>img,#stg-vid video";
  function eff(el, top) {   /* opacity of el with all its ancestors up to top; 0 if anything on the way is not shown */
    var o = 1, cs;
    for (; el && el !== top.parentNode; el = el.parentNode) {
      cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") { return 0; }
      o *= parseFloat(cs.opacity);
    }
    return o;
  }
  function hit(r, b) { return r.right > b.left && r.left < b.right && r.bottom > b.top && r.top < b.bottom; }
  function layers(b) {
    var stage = null, out = [], bad = false, video = false, zon = document.getElementById("stg-zones");
    Array.prototype.forEach.call(document.querySelectorAll(".open-stage:not(.gone),#stg"), function (s) {
      var r = s.getBoundingClientRect();
      if (r.left <= b.left && r.right >= b.right && r.top <= b.top && r.bottom >= b.bottom) { stage = s; }
    });
    if (!stage) { why = "no stage covers the bar"; return null; }
    if (stage === STG && STG.dataset.view !== "building") { why = "view " + STG.dataset.view; return null; }
    if (stage === STG && zon && parseFloat(getComputedStyle(zon.querySelector(".dim")).opacity) * eff(zon, STG) > 0.004) { why = "veil"; return null; }   /* a floor is lit: the veil is not drawn here */
    Array.prototype.forEach.call(stage.querySelectorAll(BLOCK), function (e) { if (!bad && hit(e.getBoundingClientRect(), b) && eff(e, stage) > 0.02) { bad = true; } });
    if (bad) { why = "overlay under the bar"; return null; }
    Array.prototype.forEach.call(stage.querySelectorAll("img,video"), function (e) {
      var r, o, w, h, c, sr = stage.getBoundingClientRect();
      if (!e.matches(PICS)) { return; }
      r = e.getBoundingClientRect(); o = eff(e, stage);
      if (o < 0.004 || !hit(r, b)) { return; }
      w = e.videoWidth || e.naturalWidth; h = e.videoHeight || e.naturalHeight;
      if (!w || !h || (e.tagName === "VIDEO" && e.readyState < 2) || (e.tagName === "IMG" && !e.complete)) { return; }
      if (e.tagName === "VIDEO" && !VID) { video = true; }
      out.push({ el: e, r: r, o: o, w: w, h: h });
    });
    if (video) { why = "a film frame is behind the bar (its colours did not match the page's in the test browser; ?lens=video turns the lens on there)"; return null; }
    if (!out.length || out[0].o < 0.99 || !covers(out[0].r, b, stage)) { why = "no picture covers the bar (" + out.length + " layers)"; return null; }
    why = "";
    return out;
  }
  function covers(r, b, stage) { var s = stage.getBoundingClientRect(); return r.left <= b.left && r.right >= b.right && r.top <= b.top && r.bottom >= b.bottom && s.top <= b.top; }

  function upload(L) {
    var e = L.el, t = tex.get(e), v = e.tagName === "VIDEO", key = v ? e.currentTime + "|" + e.videoWidth : e.currentSrc;
    if (!t) { t = { t: gl.createTexture(), k: null }; tex.set(e, t); }
    gl.bindTexture(gl.TEXTURE_2D, t.t);
    if (t.k !== key) {
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      /* a video goes through a 2D canvas first: the browser then converts its colours exactly as it does for the picture on the page
         (a direct video upload came out 2 to 3 % darker in the test browser) */
      if (v) {
        if (!flat) { flat = document.createElement("canvas"); fg = flat.getContext("2d", { alpha: false }); }
        if (flat.width !== e.videoWidth || flat.height !== e.videoHeight) { flat.width = e.videoWidth; flat.height = e.videoHeight; }
        fg.drawImage(e, 0, 0);
      }
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v ? flat : e);   /* throws if the picture is cross-origin (file://) */
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      t.k = key;
    }
  }

  /* ----- drawing ----- */
  function on() { if (!tm.classList.contains("gl-on")) { tm.classList.add("gl-on"); } }
  function off() { if (tm.classList.contains("gl-on")) { tm.classList.remove("gl-on"); } }
  function draw() {
    var b = tm.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(b.width * dpr), h = Math.round(b.height * dpr), L, s, R, dk, a, t1 = performance.now();
    raf = 0;
    if (dead || !live || mqRT.matches || document.hidden || !w || !h) { off(); return; }
    L = layers(b);
    if (!L) { off(); sig = ""; return; }
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    R = Math.min(parseFloat(getComputedStyle(tm).borderTopLeftRadius) || 22, b.height / 2);
    dk = tm.classList.contains("dk"); tintK += ((dk ? 1 : 0) - tintK) * 0.25; if (Math.abs(dk - tintK) < 0.01) { tintK = dk ? 1 : 0; }
    gl.uniform2f(U.half_, b.width / 2, b.height / 2); gl.uniform2f(U.org, b.left, b.top); gl.uniform2f(U.buf, w, h);
    gl.uniform1f(U.R, R); gl.uniform1f(U.rim, 12); gl.uniform1f(U.thick, 14); gl.uniform1f(U.dpr, dpr); gl.uniform1f(U.id, ID ? 1 : 0);
    gl.uniform3f(U.tcol, (245 + (10 - 245) * tintK) / 255, (240 + (12 - 240) * tintK) / 255, (232 + (10 - 232) * tintK) / 255);
    gl.uniform1f(U.tint, 0.3 + 0.05 * tintK);
    try {
      L.forEach(function (x) {
        upload(x);
        gl.uniform2f(U.nat, x.w, x.h); gl.uniform2f(U.rsz, x.r.width, x.r.height); gl.uniform2f(U.rxy, x.r.left, x.r.top);
        gl.uniform1f(U.lod, x.el.tagName === "VIDEO" ? 1.5 : 2.2); gl.uniform1f(U.alpha, x.o);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      });
    } catch (e) { dead = true; off(); return; }
    on();
    t1 = performance.now() - t1; perf.n++; perf.ms += t1; perf.max = Math.max(perf.max, t1); window.__lensPerf = perf;
    /* keep drawing while anything behind the bar moves: a signature of the layers; stop after four still frames */
    s = L.map(function (x) { return [x.r.left, x.r.top, x.r.width, x.o.toFixed(3), x.el.currentSrc, x.el.currentTime, tintK].join(","); }).join(";") + "|" + b.left + b.width;
    still = s === sig ? still + 1 : 0; sig = s;
    if (still < 4) { raf = requestAnimationFrame(draw); }
  }
  function kick() { still = 0; if (!raf && !dead) { raf = requestAnimationFrame(draw); } }

  try { init(); } catch (e) { dead = true; return; }
  window.__lens = { kick: kick, perf: perf, id: ID, why: function () { return why + (dead ? " dead" : ""); } };
  window.addEventListener("scroll", kick, { passive: true });
  window.addEventListener("resize", kick);
  window.addEventListener("langchange", kick);
  document.addEventListener("visibilitychange", kick);
  mqRT.addEventListener("change", kick);
  ["seeked", "seeking", "playing", "timeupdate", "loadeddata", "load", "transitionrun", "transitionend", "animationstart"].forEach(function (n) { document.addEventListener(n, kick, true); });
  new ResizeObserver(kick).observe(tm);
  new MutationObserver(kick).observe(document.querySelector("main"), { attributes: true, childList: true, subtree: true, attributeFilter: ["style", "class", "src", "hidden", "data-view"] });
  new MutationObserver(kick).observe(tm, { attributes: true, attributeFilter: ["class"] });
  kick();
})();
