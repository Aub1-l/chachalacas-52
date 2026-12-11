/* Chachalacas 52: the Book a visit form, the same on index.html and movil.html. Sends through FormSubmit's AJAX endpoint
   (BCH_DATA.FORM_ENDPOINT in data.js) with fetch, so the visitor stays on the page: validation first (a name, and a valid email or a
   phone), the button disabled while sending, then a thank-you or, on a failure or after 10 s, an error with the phone numbers.
   Spam: a honeypot field (_honey, hidden from people and screen readers); FormSubmit's own captcha is off (_captcha "false").
   Words: f.* in i18n.js. Loaded after i18n.js and data.js. */
(function () {
  "use strict";
  var f = document.getElementById("f");
  if (!f) { return; }
  var tr = window.t, $ = function (id) { return document.getElementById(id); };
  var btn = $("f-btn"), status = $("f-status"), name = $("f-nombre"), mail = $("f-mail"), tel = $("f-tel"), apt = $("f-depto"), msg = $("f-msg"), hp = $("f-hp");
  var busy = false, shown = "";
  function show(k) {   /* the status line goes in empty and gets its text a moment later, so screen readers announce it */
    shown = k; status.innerHTML = "";
    if (k) { setTimeout(function () { if (shown === k) { status.innerHTML = tr(k); } }, 50); }   /* f.* strings are this site's own (i18n.js) */
  }
  function okMail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }
  function okTel(v) { return (v.match(/\d/g) || []).length >= 8 && /^[\d\s()+.\-]+$/.test(v); }
  function mark(el, bad) { if (bad) { el.setAttribute("aria-invalid", "true"); } else { el.removeAttribute("aria-invalid"); } }
  function send(e) {
    if (e) { e.preventDefault(); }
    if (busy) { return; }
    var n = name.value.trim(), m = mail.value.trim(), p = tel.value.trim(), contact = okMail(m) || okTel(p);
    mark(name, !n); mark(mail, !contact && !!m); mark(tel, !contact && !!p);
    if (!n || !contact) {
      if (!contact) { mark(mail, true); }
      show(!n ? "f.need.name" : "f.need.contact");
      (!n ? name : m || !p ? mail : tel).focus();
      return;
    }
    if (hp && hp.value) { show("f.ok"); return; }
    var k = apt.value, ctl = window.AbortController ? new AbortController() : null, timer;
    busy = true; btn.disabled = true; btn.setAttribute("aria-busy", "true"); btn.textContent = tr("f.sending"); show("");
    timer = setTimeout(function () { if (ctl) { ctl.abort(); } }, 10000);
    fetch(window.BCH_DATA.FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        name: n, email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m) ? m : "", phone: p, apartment: k, message: msg.value.trim(), language: window.I18N.lang(),
        _subject: "Solicitud de visita · Chachalacas 52 · " + (k || "sin elegir"), _template: "table", _captcha: "false", _honey: hp ? hp.value : ""
      }),
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !(j.success === true || j.success === "true")) { throw new Error("not sent"); } });
    }).then(function () {
      f.reset(); [name, mail, tel].forEach(function (el) { mark(el, false); }); show("f.ok");
    }, function () { show("f.err"); }).then(function () {
      clearTimeout(timer); busy = false; btn.disabled = false; btn.removeAttribute("aria-busy"); btn.textContent = tr("nav.book");
    });
  }
  btn.addEventListener("click", send);
  f.addEventListener("submit", send);
  f.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.tagName === "INPUT") { send(e); } });
  window.addEventListener("langchange", function () { if (shown) { status.innerHTML = tr(shown); } if (busy) { btn.textContent = tr("f.sending"); } });
})();
