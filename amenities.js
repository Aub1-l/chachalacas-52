/* Chachalacas 52: the building amenities (PHONE-SPEC.md, section 5), drawn from data.js.
   index.html: #amp-l, the green panel under the floor list (script.js ampFit() places it): one row each, a line icon in a disc like
   the floor numbers, the title and its line, no photos, no buttons.
   movil.html: #am-g, the car park full width with its photo, 3D tour and plan (phone.js handles those taps), then the others as icon
   rows like the computer panel's (Aubin, 11 Dec 2026: no photos for the lift and the security).
   An item with status "off" is not drawn; "tbc" carries the "Por confirmar" chip. */
(function () {
  "use strict";
  var D = window.BCH_DATA, tr = window.t, box = document.getElementById("am-g"), list = document.getElementById("amp-l"), phone = !!box && box.getAttribute("data-mode") === "phone";
  /* 16 px line icons, stroked in currentColor: car park, lift, security */
  var ICON = {
    pk: '<path d="M2.5 11.5V8.2L4 4.5h8l1.5 3.7v3.3zM2.5 8.2h11"/><circle cx="5" cy="11.5" r="1.2"/><circle cx="11" cy="11.5" r="1.2"/>',
    lift: '<path d="M8 2.5 11 6H5zM8 13.5 11 10H5z"/>',
    sec: '<path d="M8 1.8 13 3.8V8c0 3-2.2 5.2-5 6.2C5.2 13.2 3 11 3 8V3.8z"/><path d="m5.7 8 1.6 1.6 3-3.2"/>'
  };
  if (list) {
    var drawList = function () {
      list.innerHTML = D.amenities.filter(function (a) { return a.status !== "off"; }).map(function (a) {
        return '<li><span class="pk-n" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false">' + (ICON[a.id] || "") + "</svg></span>" +
          '<span class="amp-t">' + esc(tr(a.title)) + "</span>" + (a.line ? "<small>" + esc(tr(a.line)) + "</small>" : "") + (a.note ? "<small>" + esc(tr(a.note)) + "</small>" : "") + "</li>";
      }).join("");
    };
    window.addEventListener("langchange", drawList);
    drawList();
  }
  if (!box) { return; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function lang() { return window.I18N.lang() === "en" ? "en" : "es"; }
  function draw() {
    box.innerHTML = D.amenities.filter(function (a) { return a.status !== "off"; }).map(function (a) {
      var big = phone && !!(a.tour || a.plan) && a.pic, stop = a.tour && D.tour.url && D.tour.stops[a.tour];
      if (!big) {   /* lift, security: an icon row like the computer panel's */
        return '<div class="am-t am-row"><span class="pk-n" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false">' + (ICON[a.id] || "") + "</svg></span>" +
          "<h3>" + esc(tr(a.title)) + "</h3>" + (a.line ? "<p>" + esc(tr(a.line)) + "</p>" : "") + (a.note ? "<p>" + esc(tr(a.note)) + "</p>" : "") + "</div>";
      }
      return '<div class="am-t am-big"' + (a.id === "pk" ? ' id="am-pk"' : "") + ">" +
        '<img data-src="' + esc(a.pic) + '" alt="" decoding="async">' +   /* phone.js fetches it one screen ahead */
        "<h3>" + esc(tr(a.title)) + "</h3>" + (a.line ? "<p>" + esc(tr(a.line)) + "</p>" : "") + (a.note ? "<p>" + esc(tr(a.note)) + "</p>" : "") +
        (a.status === "tbc" ? '<p class="am-tbc">' + esc(tr("fact.price.tbc")) + "</p>" : "") +
        (stop ? '<a class="btn pri m-tb" href="' + esc(D.tour.url + "#lang=" + lang() + "&at=" + stop) + '" target="_blank" rel="noopener" data-tour="' + esc(a.tour) + '">' + esc(tr("tour.title.pk")) + "</a>" : "") +
        (a.plan ? '<button type="button" class="txt m-pl" data-plan="' + esc(a.plan) + '" data-alt="alt.plan.pk">' + esc(tr("am.pk.plan")) + "</button>" : "") +
        "</div>";
    }).join("");
  }
  window.addEventListener("langchange", draw);
  draw();
})();
