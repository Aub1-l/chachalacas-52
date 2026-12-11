/* Chachalacas 52: the facts shared by the computer page (script.js), the phone page (phone.js, amenities.js) and the gallery
   (gallery.js, phone.js). Prices and sizes live here only: change a flat here and both versions follow. Words are in i18n.js.
   Loaded before those scripts; plain data, no logic beyond the "from" price. */
window.BCH_DATA = (function () {
  "use strict";
  /* a flat's facts; n = its floor. price is shown as written. out: the outdoor part of area, in m², and outKind its kind ("balcony" or
     "patio"), measured on the 3D model (vault page bch52: 5.36, 5.11 and 14.02 m²); shown in the flat cards of both versions. */
  var flats = {
    "101": { n: 1, area: 143.4, out: 14.0, outKind: "patio", beds: 3, baths: 3, wc: true, price: "MXN 9,915,000", park: 2 },
    "201": { n: 2, area: 83.4, out: 5.4, outKind: "balcony", beds: 2, baths: 2, price: "MXN 6,375,000", park: 1 },
    "202": { n: 2, area: 83.3, out: 5.1, outKind: "balcony", beds: 2, baths: 2, price: "MXN 6,375,000", park: 1 },
    "301": { n: 3, area: 83.4, out: 5.4, outKind: "balcony", beds: 2, baths: 2, price: "MXN 6,450,000", park: 1 },
    "302": { n: 3, area: 83.3, out: 5.1, outKind: "balcony", beds: 2, baths: 2, price: "MXN 6,450,000", park: 1 }
  };
  return {
    /* the Book a visit form (form.js): FormSubmit's AJAX address. After activation FormSubmit gives a coded alias
       (https://formsubmit.co/ajax/<random string>): put it here so the mail address is no longer in the page. */
    FORM_ENDPOINT: "https://formsubmit.co/ajax/info@lmb-capital.com",
    flats: flats,
    /* "Desde MXN …": the lowest price above, as a number */
    from: Math.min.apply(null, Object.keys(flats).map(function (k) { return +flats[k].price.replace(/\D/g, ""); })),
    /* the 3D tour (TOUR-HANDOFF.md): its address, the stop each flat and the car park open at, and how long to wait for "ready" */
    tour: {
      url: "https://aub1-l.github.io/bch52-recorrido/",   // "" = link pending
      stops: { "101": "101.entrada", "201": "201.sala", "202": "202.sala", "301": "301.sala", "302": "302.sala", pk: "comun.cajones" },
      readyMs: 12000
    },
    /* building amenities, both versions. status: "tbc" = shown with "Por confirmar", "yes" = shown, "off" = not drawn.
       title, line and note (a second small line) are i18n keys. pic: the phone's car park photo (the others are icon rows; the computer panel shows no photos). tour: a key of tour.stops (phone only). plan: opens in the phone viewer. */
    amenities: [
      { id: "pk", title: "am.pk", line: "am.pk.l", note: "am.pk.lift", pic: "media/gallery/carpark-from-rear-v3-720.jpg", status: "yes", tour: "pk", plan: "media/phone/plan-parking-1000.jpg" },
      { id: "lift", title: "am.lift", line: "am.lift.l", status: "yes" },   // passenger lift: listed (Aubin, 10 Dec 2026); an icon row, no photo (11 Dec)
      { id: "sec", title: "am.sec", line: "am.sec.l", status: "yes" },   // replaces the Ecobici tile (Aubin, 11 Dec 2026); an icon row, no photo
      { id: "roof", title: "am.roof", status: "off" },    // Aubin, 10 Dec 2026: out
      { id: "store", title: "am.store", status: "off" }   // Aubin, 10 Dec 2026: out
    ],
    /* the phone page's floor blocks, bottom to top. top: the view from above (labels: each flat's entry point in % of that picture,
       printed by make-phone-media.py); thumb: the building index card's picture (192 x 144, shown 96 x 72); plan: the floor plan;
       photos: the slice of the gallery group shown in the block's row. pkThumb: the car park card's picture. */
    phone: {
      floors: [
        { n: 1, flats: ["101"], top: "media/phone/top-f1-1000.jpg", thumb: "media/phone/thumb-f1-192.jpg", labels: { "101": [71.1, 67.5] }, plan: "media/phone/plan-ground-1000.jpg", group: "g-101", photos: [0, 6] },
        { n: 2, flats: ["201", "202"], top: "media/phone/top-f2-1000.jpg", thumb: "media/phone/thumb-f2-192.jpg", labels: { "201": [64.8, 77.0], "202": [82.8, 55.6] }, plan: "media/phone/plan-type-1000.jpg", group: "g-tipo", photos: [0, 6] },
        { n: 3, flats: ["301", "302"], top: "media/phone/top-f3-1000.jpg", thumb: "media/phone/thumb-f3-192.jpg", labels: { "301": [64.8, 77.0], "302": [82.8, 55.6] }, plan: "media/phone/plan-type-1000.jpg", group: "g-tipo", photos: [6, 12] }
      ],
      pkThumb: "media/phone/thumb-pk-192.jpg"
    },
    /* the gallery (galeria.html and the phone page). speed: drift in px per second (galeria.html at 900 px and wider). Every view once,
       in its latest version; the order within a group is the order in the lightbox. Files: media/gallery/<f>-720.jpg and -1600.jpg. */
    groups: [
      { id: "g-exterior", speed: 34 },
      { id: "g-101", speed: 28 },
      { id: "g-tipo", speed: 38 },
      { id: "g-comunes", speed: 36 },
      { id: "g-arriba", speed: 28 }
    ],
    photos: [
      { g: "g-exterior", f: "v5-chooser-dusk-v3" },
      { g: "g-exterior", f: "v5-chooser-day-v3" },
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
      { g: "g-101", f: "101-bathroom" },              // the master bathroom vanity: unchanged in the new layout (no tub in view)
      { g: "g-101", f: "101-bathroom-optA-entry" },   // the master bathroom without the tub (10 Dec 2026)
      { g: "g-101", f: "101-bathroom-optA-shower" },
      { g: "g-101", f: "101-bathroom-2" },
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
      { g: "g-tipo", f: "202-from-balcony-v2" },
      { g: "g-comunes", f: "stairs" },
      { g: "g-comunes", f: "hallway-level-1" },
      { g: "g-comunes", f: "hallway-lift" },
      { g: "g-comunes", f: "carpark-from-rear-v3" },
      { g: "g-comunes", f: "carpark-tandem-hall" },
      { g: "g-comunes", f: "rear-yard" },
      { g: "g-arriba", f: "top-floor3-v7" },
      { g: "g-arriba", f: "top-floor2-v7" },
      { g: "g-arriba", f: "top-floor1-optA" },
      { g: "g-arriba", f: "top-parking-v9" }
    ]
  };
})();
