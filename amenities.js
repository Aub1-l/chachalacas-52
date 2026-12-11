/* Chachalacas 52: the building amenities (PHONE-SPEC.md, section 5), drawn from data.js into #am-g on both versions.
   data-mode="pc" (index.html, the first band of the Book a visit sheet): a row of tiles, no buttons.
   data-mode="phone" (movil.html): the car park full width with its 3D tour and plan (phone.js handles those taps), the others in halves.
   An item with status "off" is not drawn; "tbc" carries the "Por confirmar" chip. */
(function () {
  "use strict";
  var box = document.getElementById("am-g");
  if (!box) { return; }
  var D = window.BCH_DATA, tr = window.t, phone = box.getAttribute("data-mode") === "phone";
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function lang() { return window.I18N.lang() === "en" ? "en" : "es"; }
  function draw() {
    box.innerHTML = D.amenities.filter(function (a) { return a.status !== "off" && a.pic; }).map(function (a) {
      var big = phone && !!(a.tour || a.plan), stop = a.tour && D.tour.url && D.tour.stops[a.tour];
      return '<div class="am-t' + (big ? " am-big" : "") + '"' + (a.id === "pk" ? ' id="am-pk"' : "") + ">" +
        '<img ' + (phone ? "data-src" : 'loading="lazy" src') + '="' + esc(a.pic) + '" alt="" decoding="async">' +   /* phone: phone.js fetches it one screen ahead */
        "<h3>" + esc(tr(a.title)) + "</h3>" + (a.line ? "<p>" + esc(tr(a.line)) + "</p>" : "") +
        (a.status === "tbc" ? '<p class="am-tbc">' + esc(tr("fact.price.tbc")) + "</p>" : "") +
        (phone && stop ? '<a class="btn pri m-tb" href="' + esc(D.tour.url + "#lang=" + lang() + "&at=" + stop) + '" target="_blank" rel="noopener" data-tour="' + esc(a.tour) + '">' + esc(tr("tour.title.pk")) + "</a>" : "") +
        (phone && a.plan ? '<button type="button" class="txt m-pl" data-plan="' + esc(a.plan) + '" data-alt="alt.plan.pk">' + esc(tr("am.pk.plan")) + "</button>" : "") +
        "</div>";
    }).join("");
  }
  window.addEventListener("langchange", draw);
  draw();
})();
