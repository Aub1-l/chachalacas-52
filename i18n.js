/* Chachalacas 52 mock-up: the languages. One dictionary per language, keyed by string id; Spanish is the default and the fallback.
   Static text: data-i18n="id" (text; data-i18n-args="k=101,n=2" fills {k} and {n}), data-i18n-html="id" (trusted markup from this file), data-i18n-attr="alt:id;aria-label:id2" (attributes).
   Built text (script.js, menu.js, gallery.js): t("id", {n: 3}) fills {n}; those files redraw on the "langchange" event of window.
   First visit: navigator.language starting with "en" gives English, anything else Spanish. The visitor's choice is stored in localStorage
   and carries over the five pages. No reload, no language in the address. A third language is one more entry in D (and a button). */
(function () {
  "use strict";
  var KEY = "bch52-lang", cur = "es";
  var D = {
    es: {
      "skip": "Ir al contenido", "logo": "LMB Capital, inicio", "nav": "Principal", "menu": "Menú", "close": "Cerrar",
      "nav.home": "Inicio", "nav.apts": "Departamentos", "nav.gal": "Galería", "nav.loc": "Ubicación", "nav.about": "Nosotros", "nav.book": "Agenda una visita",
      "lang.group": "Idioma",
      "legal": "Las imágenes y videos son renders ilustrativos; el proyecto final puede variar. El mobiliario es ilustrativo; los departamentos se entregan sin amueblar. · <a href=\"privacidad.html\">Aviso de privacidad</a>",
      "title.index": "Chachalacas 52 | LMB Capital", "title.gal": "Galería · Chachalacas 52", "title.about": "Nosotros · Chachalacas 52",
      "desc.index": "Chachalacas 52: cinco departamentos en tres niveles y estacionamiento en medio sótano, en Verónica Anzures, Ciudad de México.",
      "desc.gal": "Galería de renders de Chachalacas 52: exteriores, departamentos y áreas comunes.",
      "desc.about": "LMB Capital es una empresa inmobiliaria con sede en México, fundada por ingenieros diplomados en Suiza.",
      /* index: opening and chooser */
      "facade": "Fachada de Chachalacas 52", "open.go": "Recorre el departamento", "open.hint": "Desliza", "open.skip": "Saltar",
      "fact.loc": "Ubicación", "fact.apts": "Departamentos", "fact.apts.v": "5 en 3 niveles", "fact.park": "Estacionamiento", "fact.park.v": "6 cajones", "fact.end": "Disponible", "fact.end.v": "A partir de junio de 2027", "fact.fin": "Acabados premium", "fact.fin.v": "Mármol, granito y madera",
      "light.group": "Luz del día", "light.dusk": "Atardecer", "light.day": "Día",
      "pick.h": "Elige un piso", "floor": "Piso {n}", "apts2": "Departamentos {a} y {b}", "apt1": "Departamento {k}", "apt": "Departamento {k}",
      "parking": "Estacionamiento", "parking.short": "Estac.", "parking.aria": "Estacionamiento, 6 cajones",
      "back.bld": "Volver al edificio", "back.floor": "Volver al piso", "back.apt": "Volver al departamento", "back.tour": "Salir del recorrido",
      "choose.apt": "Elige un departamento", "apts.group": "Departamentos", "each": "Cada uno:",
      
      "view.floor.as": "Vista del piso {k}, del mismo tipo.", "view.apt.as": "Vista del departamento {k}, del mismo tipo.",
      "see.k": "Ver el {k}", "patio": "Patio interior", "pk.soon": "Recorrido del estacionamiento: próximamente",
      "furn.group": "Muebles", "furn.on": "Con muebles", "furn.off": "Sin muebles",
      "enter.by": "Entrar por {w}", "w.101": "la entrada", "w.sala": "la sala", "l.101": "Entrada", "l.sala": "Sala", "w.pk": "el estacionamiento", "l.pk": "Entrar al estacionamiento", "tour.title.pk": "Recorrido 3D del estacionamiento",
      "spot.aria": "Entrar al recorrido por {w}", "ask": "Preguntar por el {k}", "photos": "Ver fotos",
      "alt.top.pk": "Vista desde arriba del estacionamiento", "alt.top.floor": "Vista desde arriba del piso {k}", "alt.in": "Interior del departamento {k}", "alt.top.apt": "Vista desde arriba del departamento {k}",
      "alt.plan": "Plano del piso {n}", "alt.plan.pk": "Plano del estacionamiento",
      "a.cada": "{ids}: {p} cada uno", "a.one": "{ids}: {p}", "and": " y ",
      "area": "aprox. {n} m²", "beds": "{n} recámaras", "baths": "{n} baños", "baths.wc": "{n} baños + WC", "park.1": "1 estacionamiento", "park.n": "{n} estacionamientos",
      "tour.title": "Recorrido 3D del departamento {k}", "tour.pending": "Recorrido 3D: enlace pendiente", "tour.loading": "Cargando el recorrido…", "tour.slow": "El recorrido tarda en cargar.", "tour.open": "Abrir recorrido",
      "tour.fail": "No se pudo cargar el recorrido.", "tour.retry": "Reintentar", "tour.exit": "Salir del recorrido",
      "book.h": "Agenda una visita", "book.p": "Cuéntanos qué departamento te interesa.", "book.p2": "<span>Tel.</span><a href=\"tel:+525548906499\">(55) 4890 6499</a><a href=\"tel:+525564355741\">(55) 6435 5741</a><span>Correo</span><a href=\"mailto:info@lmb-capital.com\">info@lmb-capital.com</a>",
      "f.name": "Nombre", "f.mail": "Correo electrónico", "f.tel": "Teléfono", "f.apt": "Departamento de interés", "f.pick": "Elige una opción", "f.opt": "{k}, Piso {n}", "f.msg": "Mensaje",
      "priv.link": "Aviso de privacidad", "f.priv": "LMB Capital, S.A. de C.V. (Río Guadalquivir 47, Col. Cuauhtémoc, CDMX) usa tu nombre, correo, teléfono y mensaje solo para responder tu solicitud y agendar tu visita. Puedes pedir que dejemos de usarlos escribiendo a <a href=\"mailto:info@lmb-capital.com\">info@lmb-capital.com</a>. <a href=\"privacidad.html\">Aviso de privacidad completo</a>", "title.priv": "Aviso de privacidad · Chachalacas 52", "desc.priv": "Aviso de privacidad de LMB Capital para Chachalacas 52.", "pv.h1": "Aviso de privacidad", "pv.date": "Última actualización: 11 de diciembre de 2026.", "pv.h.who": "Quién es responsable de tus datos", "pv.who": "LMB Capital, S.A. de C.V., con domicilio en Río Guadalquivir 47, Col. Cuauhtémoc, Alcaldía Cuauhtémoc, C.P. 06500, Ciudad de México. Contacto: <a href=\"mailto:info@lmb-capital.com\">info@lmb-capital.com</a>.", "pv.h.what": "Qué datos usamos", "pv.what": "Los que nos das en el formulario de visita: nombre, correo electrónico, teléfono, el departamento que te interesa y tu mensaje. No pedimos datos sensibles; te pedimos no incluirlos en el mensaje.", "pv.h.use": "Para qué los usamos", "pv.use": "Solo para responder tu solicitud, agendar la visita y enviarte la información de Chachalacas 52 que nos pidas. No los usamos para publicidad ni para otros fines, y no los vendemos.", "pv.h.share": "Con quién los compartimos", "pv.share": "No transferimos tus datos a terceros. El formulario se envía a nuestro correo a través de FormSubmit, un servicio que solo hace la entrega del mensaje por cuenta nuestra; nuestro correo está alojado con GoDaddy. Ninguno de los dos puede usar tus datos para sus propios fines.", "pv.h.keep": "Cuánto tiempo los guardamos", "pv.keep": "Mientras atendemos tu solicitud y, como máximo, hasta que termine la venta del edificio. Después los borramos.", "pv.h.rights": "Cómo limitar su uso y ejercer tus derechos", "pv.rights": "Puedes pedir acceder a tus datos, corregirlos, cancelarlos u oponerte a su uso (derechos ARCO), o pedir que dejemos de contactarte, escribiendo a <a href=\"mailto:info@lmb-capital.com\">info@lmb-capital.com</a> con tu nombre, lo que pides y un medio para responderte. Podemos pedirte una identificación para confirmar que eres tú. Te respondemos en un plazo máximo de 20 días hábiles.", "pv.h.ck": "Cookies", "pv.ck": "Este sitio no usa cookies propias ni herramientas de análisis o publicidad.", "pv.h.chg": "Cambios a este aviso", "pv.chg": "Si cambiamos este aviso, publicaremos la nueva versión en esta página con su fecha de actualización.",
      "f.sending": "Enviando…", "f.ok": "Gracias, te contactaremos pronto.", "f.err": "No pudimos enviar tu mensaje. Llámanos al <a href=\"tel:+525548906499\">(55) 4890 6499</a> o al <a href=\"tel:+525564355741\">(55) 6435 5741</a>.", "f.need.name": "Escribe tu nombre.", "f.need.contact": "Escribe un correo o un teléfono válido.", "f.hp": "No llenes este campo",
      /* gallery */
      "g.h": "Galería", "g.all": "Todas las categorías", "g.see": "Ver todas · {n}", "lb.aria": "Foto ampliada", "lb.prev": "Anterior", "lb.next": "Siguiente",
      "g.n.g-exterior": "Exteriores", "g.n.g-101": "Departamento 101", "g.n.g-tipo": "Departamentos de los pisos 2 y 3", "g.n.g-comunes": "Áreas comunes", "g.n.g-arriba": "El edificio desde arriba",
      /* gallery pictures: alt text and caption (hover, focus, lightbox) are the same string */
      "p.v5-chooser-dusk-v3": "Fachada al atardecer", "p.v5-chooser-day-v3": "Fachada de día", "p.entrance-dusk": "Acceso al atardecer", "p.e2-opening": "El edificio visto desde la calle", "p.v5-join-dusk-v2": "Balcón del departamento 201 al atardecer", "p.101-living-v2": "Departamento 101 · Sala", "p.101-living-dining": "Departamento 101 · Sala y comedor, con la cocina al fondo", "p.101-living-toward-street": "Departamento 101 · Sala vista desde el comedor", "p.101-tv-wall": "Departamento 101 · Muro de televisión junto al patio", "p.101-dining": "Departamento 101 · Comedor", "p.101-kitchen-galley-v2": "Departamento 101 · Cocina", "p.101-entrance": "Departamento 101 · Entrada, comedor y cocina", "p.101-patio-day-v2": "Departamento 101 · Patio interior", "p.101-patio-from-living-v3": "Departamento 101 · Patio visto desde la sala", "p.101-patio-toward-living": "Departamento 101 · Patio con vista hacia la sala", "p.101-bedroom": "Departamento 101 · Recámara con clóset", "p.101-bedroom-1-patio-v2": "Departamento 101 · Recámara con salida al patio", "p.101-bedroom-2": "Departamento 101 · Recámara con ventanal", "p.101-bedroom-3": "Departamento 101 · Otra recámara", "p.101-bathroom": "Departamento 101 · Baño principal", "p.101-bathroom-optA-entry": "Departamento 101 · Baño principal desde la puerta", "p.101-bathroom-optA-shower": "Departamento 101 · Regadera del baño principal", "p.101-bathroom-2": "Departamento 101 · Segundo baño", "p.201-living-day": "Departamentos 201 y 301 · Sala con balcón", "p.201-living-dining-v2": "Departamentos 201 y 301 · Sala y comedor", "p.201-sofa": "Departamentos 201 y 301 · Sala con salida al balcón", "p.201-tv-wall": "Departamentos 201 y 301 · Muro de televisión", "p.201-living-from-balcony-door": "Departamentos 201 y 301 · Comedor y cocina desde el balcón", "p.201-dining-columns-v2": "Departamentos 201 y 301 · Sala, comedor y cocina", "p.201-from-island": "Departamentos 201 y 301 · Comedor y sala desde la isla", "p.201-from-kitchen-to-balcony": "Departamentos 201 y 301 · Vista de la cocina al balcón", "p.201-kitchen-v3": "Departamentos 201 y 301 · Cocina con isla", "p.201-counter": "Departamentos 201 y 301 · Cubierta de la cocina", "p.201-entrance": "Departamentos 201 y 301 · Vista desde la entrada", "p.201-corridor": "Departamentos 201 y 301 · Pasillo a las recámaras", "p.201-bookshelf": "Departamentos 201 y 301 · Librero", "p.201-bedroom-1-v2": "Departamentos 201 y 301 · Recámara principal", "p.201-bedroom-1-wardrobe": "Departamentos 201 y 301 · Clóset de la recámara principal", "p.201-bedroom-2-v2": "Departamentos 201 y 301 · Segunda recámara", "p.201-bedroom-2-closet": "Departamentos 201 y 301 · Clóset de la segunda recámara", "p.201-bathroom-1-v2": "Departamentos 201 y 301 · Baño", "p.201-bathroom-2-v2": "Departamentos 201 y 301 · Segundo baño", "p.201-balcony": "Departamentos 201 y 301 · Balcón", "p.201-balcony-toward-living": "Departamentos 201 y 301 · Balcón con vista a la sala", "p.201-balcony-view": "Departamentos 201 y 301 · Vista a la calle desde el balcón", "p.202-living-toward-street": "Departamentos 202 y 302 · Sala hacia la calle", "p.202-living-from-balcony-door": "Departamentos 202 y 302 · Comedor y cocina", "p.202-bedroom-1": "Departamentos 202 y 302 · Recámara principal", "p.202-from-balcony-v2": "Departamentos 202 y 302 · La sala desde el balcón", "p.stairs": "Escalera", "p.hallway-level-1": "Vestíbulo del piso 1", "p.hallway-lift": "Vestíbulo con elevador", "p.carpark-from-rear-v3": "Estacionamiento", "p.carpark-tandem-hall": "Estacionamiento · Cajones frente al vestíbulo", "p.rear-yard": "Patio posterior", "p.top-floor3-v7": "Piso 3 visto desde arriba", "p.top-floor2-v7": "Piso 2 visto desde arriba", "p.top-floor1-optA": "Piso 1 visto desde arriba", "p.top-parking-v9": "Estacionamiento visto desde arriba",
      
      
      
      
      
      /* about */
      "a.h1": "Sobre LMB Capital", "a.img": "Fachada de Chachalacas 52 vista desde la calle.",
      "a.p1": "<span class=\"about-l\">LMB Capital es una empresa inmobiliaria con sede en México, fundada por ingenieros diplomados en Suiza.</span> Combinamos experiencia técnica, ejecución disciplinada e información local para desarrollar propiedades de alta calidad construidas para generar valor a largo plazo.",
      "a.p2": "Nuestra formación en ingeniería suiza nos permite aplicar los más altos estándares de precisión en cada aspecto del desarrollo, desde los cálculos estructurales hasta los más finos detalles de acabado.",
      "a.h2": "Los principios sobre los que construimos",
      "a.s": "Seguridad", "a.s.p": "La seguridad es el fundamento de todo lo que construimos. Nuestros proyectos son diseñados con rigurosos cálculos estructurales y estándares de diseño conservadores para garantizar una solidez excepcional y confiabilidad a largo plazo. Vamos más allá de los requisitos mínimos para que los futuros residentes puedan vivir con total tranquilidad.",
      "a.q": "Calidad y Precisión", "a.q.p": "Entregamos proyectos construidos con los más altos estándares, guiados por el rigor de los ingenieros diplomados en Suiza. Cada detalle se aborda con disciplina, experiencia técnica y artesanía duradera para crear espacios que sean funcionales, elegantes y hechos para durar.",
      "a.t": "Transparencia y Confianza", "a.t.p": "Creemos que el sector inmobiliario se construye sobre relaciones a largo plazo. Por eso priorizamos la honestidad, la comunicación clara y la integridad en cada decisión que tomamos. Nuestros clientes y socios pueden contar con total transparencia durante todo el proceso de desarrollo.",
      /* round 4: chooser steps, price, location page */
      "pick.step": "Paso 1 de 2", "pick.step2": "Paso 2 de 2", "pick.how": "En el edificio o en la lista.", "badge.pk": "E",
      "fact.price": "Precio", "fact.price.v": "Desde MXN {n}", "fact.price.tbc": "Por confirmar",
      "title.loc": "Ubicación · Chachalacas 52", "desc.loc": "Ubicación de Chachalacas 52 en Verónica Anzures, Ciudad de México: mapa y lugares cercanos.",
      "loc.lead": "A cinco minutos de Polanco, en una calle tranquila",
      "loc.intro": "Verónica Anzures te deja cerca de todo lo que importa en el poniente de la ciudad, con la calma de una calle residencial. Bahía de Chachalacas tiene un parque y una estación Ecobici a un minuto a pie. En coche y sin tráfico, Polanco queda a unos 5 minutos, Paseo de la Reforma a unos 4 y los museos de Chapultepec a unos 5. El supermercado, el mercado, la farmacia y las escuelas están a distancia de caminata.",
      "loc.adv": "Ventajas", "loc.transport": "Transporte", "loc.parks": "Parques y cultura", "loc.health": "Salud y escuelas",
      "loc.dir": "Cómo llegar",
      "loc.daily": "El día a día", "loc.pos": "{n} de {t}", "loc.prev": "Anterior", "loc.next": "Siguiente",
      "loc.approx": "Ubicación aproximada del edificio.", "loc.gmaps": "Abrir en Google Maps", "loc.nearby": "Lugares cercanos",
      "loc.map.alt": "Mapa de la zona con la ubicación aproximada de Chachalacas 52, cerca de Polanco y del Bosque de Chapultepec",
      "loc.walkonly": "min a pie", "loc.walkcar": "min a pie · {n} en coche, sin tráfico",
      "loc.note": "Tiempos a pie por rutas de OpenStreetMap; en coche, sin tráfico. Los tiempos reales son mayores.",
      "loc.m.car": "en coche, sin tráfico", "loc.m.park": "a pie, al parque", "loc.m.bike": "de la puerta a Ecobici",
      "loc.alt1": "El Museo Soumaya y Plaza Carso, en Polanco", "loc.alt2": "Paseo de la Reforma con el Ángel de la Independencia", "loc.alt4": "Sendero arbolado de un parque, con una banca", "loc.alt6": "Entrada del Conservatorio Nacional de Música",
      "loc.alt3": "Patio del Museo Nacional de Antropología, con su gran paraguas", "loc.alt5": "Estación Ecobici en la Ciudad de México",
      "loc.alt7": "Terminal 2 del aeropuerto de la Ciudad de México, con aviones y la torre de control", "loc.credits": "Fotos: ProtoplasmaKid (<a href=\"https://commons.wikimedia.org/wiki/File:Terminal_2_del_Aeropuerto_Internacional_de_la_Ciudad_de_M%C3%A9xico_-_2026_-_07.jpg\" target=\"_blank\" rel=\"noopener\">aeropuerto</a>, <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>; <a href=\"https://commons.wikimedia.org/wiki/File:Entrada_al_Conservatorio_Nacional_de_M%C3%BAsica_de_M%C3%A9xico.jpg\" target=\"_blank\" rel=\"noopener\">Conservatorio</a>, <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY-SA 4.0</a>), <a href=\"https://commons.wikimedia.org/wiki/File:Museo_Nacional_de_Antropolog%C3%ADa_-_Wiki_takes_Antropolog%C3%ADa_095.jpg\" target=\"_blank\" rel=\"noopener\">Mike Peel</a> (<a href=\"https://creativecommons.org/licenses/by-sa/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY-SA 4.0</a>), <a href=\"https://commons.wikimedia.org/wiki/File:EcoBici_CE-060.jpg\" target=\"_blank\" rel=\"noopener\">Tbhotch</a> (<a href=\"https://creativecommons.org/licenses/by-sa/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY-SA 4.0</a>), Wikimedia Commons; recortadas.",
      "loc.a1": "Polanco a 5 minutos", "loc.a1.l": "Sus restaurantes, tiendas y oficinas, a unos 5 minutos en coche sin tráfico (2.9 km).",
      "loc.a2": "Reforma a 4 minutos", "loc.a2.l": "El Ángel de la Independencia está a 2.4 km: unos 4 minutos en coche sin tráfico o 24 a pie.",
      "loc.a3": "Chapultepec y sus museos", "loc.a3.l": "Antropología, Tamayo y Arte Moderno, a unos 5 minutos en coche sin tráfico o media hora caminando.",
      "loc.a4": "El día a día, a pie", "loc.a4.l": "Parque a 1 minuto, farmacia a 2, La Comer a 9 y el Mercado de Santa Julia a 12.",
      "loc.a5": "Moverte sin coche", "loc.a5.l": "Ecobici a 60 metros de la puerta, Ejército Nacional a 2 minutos a pie y Metro Normal a 20.",
      "loc.a6": "Salud y escuelas cerca", "loc.a6.l": "Hospital Ángeles Santa Mónica, con urgencias las 24 horas, a unos 5 minutos en coche sin tráfico; Colegio Francés Pasteur a unos 4 y el Conservatorio Nacional de Música a unos 8.",
      "loc.a7": "Aeropuerto", "loc.a7.l": "Unos 17 minutos en coche sin tráfico (15.5 km); en hora pico el trayecto es más largo.",
      /* places: names are proper names; kinds in each language */
      "loc.p.bike": "Ecobici CE-471, Bahía de Chachalacas / Bahía de Santa Bárbara", "loc.k.bike": "Estación de bicicleta pública",
      "loc.p.ejer": "Avenida Ejército Nacional", "loc.k.ave": "Avenida principal con carril de autobús",
      "loc.p.marina": "Avenida Marina Nacional",
      "loc.p.normal": "Metro Normal, Línea 2", "loc.p.polanco": "Metro Polanco, Línea 7", "loc.k.metro": "Estación del Metro",
      "loc.p.park": "Parque Pedro Placencia Salinas", "loc.k.park": "Parque de barrio",
      "loc.p.tamayo": "Museo Rufino Tamayo", "loc.k.tamayo": "Museo público de arte contemporáneo, Bosque de Chapultepec",
      "loc.p.mam": "Museo de Arte Moderno", "loc.k.mam": "Arte mexicano desde los años treinta, Bosque de Chapultepec",
      "loc.p.mna": "Museo Nacional de Antropología", "loc.k.mna": "Museo de arqueología",
      "loc.p.galeno": "Farmacia Galeno", "loc.k.galeno": "Farmacia, Bahía de Santa Bárbara 99",
      "loc.p.comer": "La Comer", "loc.k.comer": "Supermercado, calle Lago Alberto",
      "loc.p.julia": "Mercado de Santa Julia", "loc.k.julia": "Mercado público",
      "loc.p.walmart": "Walmart Express (Río Balsas 23)", "loc.k.walmart": "Supermercado pequeño",
      "loc.p.sabino": "Escuela Primaria Sabino Rodríguez", "loc.k.sabino": "Escuela primaria",
      "loc.p.donde": "Escuela Secundaria Técnica No. 5 Rafael Dondé", "loc.k.donde": "Escuela secundaria, calle Lago Alberto 431",
      "loc.p.pasteur": "Colegio Francés Pasteur", "loc.k.pasteur": "Escuela privada, de preescolar a preparatoria, Polanco",
      "loc.p.angeles": "Hospital Ángeles Santa Mónica", "loc.k.angeles": "Hospital privado con urgencias las 24 horas, Polanco",
      /* phone page (movil.html, PHONE-SPEC.md) and the building amenities (both versions) */
      "m.f.apts": "5 departamentos en 3 niveles", "m.f.end": "Disponible a partir de junio de 2027", "m.f.fin": "Acabados premium: mármol,\u00a0granito\u00a0y\u00a0madera",
      "m.b.h": "El edificio", "m.b.l": "Tres niveles de departamentos sobre un estacionamiento de 6 cajones.",
      "m.area.range": "{a} a {b} m²", "m.area": "{n}\u00a0m²", "m.each": "Cada uno: {x}", "out.balcony": "Incluye balcón de {n}\u00a0m²", "out.patio": "Incluye patio interior de {n}\u00a0m²", "m.pk.n": "{n} cajones",
      "m.plan": "Plano", "m.plan.aria": "Ver el plano del piso {n}", "m.photos": "Ver las {n} fotos", "m.tour": "Recorrido 3D del {k}", "m.tour.s": "Recorrido 3D", "m.ask": "Preguntar",
      "m.idx": "Índice", "m.nav.bld": "El edificio", "m.nav.am": "Amenidades", "m.near.n": "{n} lugares",
      "m.addr": "Bahía de Chachalacas 52, Verónica Anzures, Miguel Hidalgo, Ciudad de México.", "m.more.about": "Más sobre LMB Capital",
      "am.h": "Amenidades del edificio", "am.pk": "Estacionamiento", "am.pk.lift": "Opcional: se pueden instalar elevadores de autos en 3 cajones.", "am.pk.l": "6 cajones: 2 para el 101 y 1 para cada uno de los demás departamentos.",
      "am.pk.plan": "Ver el plano del estacionamiento", "am.lift": "Elevador", "am.lift.l": "Del estacionamiento a los tres niveles.",
      "am.sec": "Vigilancia 24 horas", "am.sec.l": "Seguridad y vigilancia del edificio las 24 horas.", "am.roof": "Azotea con jardín", "am.store": "Bodegas",
      "a.lead": "LMB Capital es una empresa inmobiliaria con sede en México, fundada por ingenieros diplomados en Suiza.",
      "a.s.s": "La seguridad es el fundamento de todo lo que construimos.",
      "a.q.s": "Entregamos proyectos construidos con los más altos estándares, guiados por el rigor de los ingenieros diplomados en Suiza.",
      "a.t.s": "Creemos que el sector inmobiliario se construye sobre relaciones a largo plazo."
    },
    en: {
      "skip": "Skip to content", "logo": "LMB Capital, home", "nav": "Main", "menu": "Menu", "close": "Close",
      "nav.home": "Home", "nav.apts": "Apartments", "nav.gal": "Gallery", "nav.loc": "Location", "nav.about": "About us", "nav.book": "Book a visit",
      "lang.group": "Language",
      "legal": "Images and videos are illustrative renders; the finished project may vary. Furniture is shown for illustration; apartments are delivered unfurnished. · <a href=\"privacidad.html\">Privacy notice</a>",
      "title.index": "Chachalacas 52 | LMB Capital", "title.gal": "Gallery · Chachalacas 52", "title.about": "About us · Chachalacas 52",
      "desc.index": "Chachalacas 52: five apartments across three floors and half-basement parking, in Verónica Anzures, Ciudad de México.",
      "desc.gal": "Gallery of Chachalacas 52 renders: exteriors, apartments and common areas.",
      "desc.about": "LMB Capital is a real-estate company based in Mexico, founded by engineers who graduated in Switzerland.",
      "facade": "Facade of Chachalacas 52", "open.go": "Tour the apartment", "open.hint": "Scroll", "open.skip": "Skip",
      "fact.loc": "Location", "fact.apts": "Apartments", "fact.apts.v": "5 across 3 floors", "fact.park": "Parking", "fact.park.v": "6 spaces", "fact.end": "Available", "fact.end.v": "From June 2027", "fact.fin": "Premium finishes", "fact.fin.v": "Marble, granite and wood",
      "light.group": "Time of day", "light.dusk": "Dusk", "light.day": "Day",
      "pick.h": "Choose a floor", "floor": "Floor {n}", "apts2": "Apartments {a} and {b}", "apt1": "Apartment {k}", "apt": "Apartment {k}",
      "parking": "Parking", "parking.short": "Parking", "parking.aria": "Parking, 6 spaces",
      "back.bld": "Back to the building", "back.floor": "Back to the floor", "back.apt": "Back to the apartment", "back.tour": "Leave the tour",
      "choose.apt": "Choose an apartment", "apts.group": "Apartments", "each": "Each:",
      
      "view.floor.as": "View of floor {k}, same type.", "view.apt.as": "View of apartment {k}, same type.",
      "see.k": "View {k}", "patio": "Interior courtyard", "pk.soon": "Parking tour: coming soon",
      "furn.group": "Furniture", "furn.on": "Furnished", "furn.off": "Unfurnished",
      "enter.by": "Enter through {w}", "w.101": "the entrance", "w.sala": "the living room", "l.101": "Entrance", "l.sala": "Living room", "w.pk": "the car park", "l.pk": "Enter the car park", "tour.title.pk": "3D tour of the car park",
      "spot.aria": "Enter the tour through {w}", "ask": "Ask about {k}", "photos": "See photos",
      "alt.top.pk": "View of the parking from above", "alt.top.floor": "View of floor {k} from above", "alt.in": "Interior of apartment {k}", "alt.top.apt": "View of apartment {k} from above",
      "alt.plan": "Floor {n} plan", "alt.plan.pk": "Parking plan",
      "a.cada": "{ids}: {p} each", "a.one": "{ids}: {p}", "and": " and ",
      "area": "approx. {n} m²", "beds": "{n} bedrooms", "baths": "{n} bathrooms", "baths.wc": "{n} bathrooms + WC", "park.1": "1 parking space", "park.n": "{n} parking spaces",
      "tour.title": "3D tour of apartment {k}", "tour.pending": "3D tour: link pending", "tour.loading": "Loading the tour…", "tour.slow": "The tour is taking a while to load.", "tour.open": "Open tour",
      "tour.fail": "The tour could not be loaded.", "tour.retry": "Try again", "tour.exit": "Leave the tour",
      "book.h": "Book a visit", "book.p": "Tell us which apartment interests you.", "book.p2": "<span>Tel.</span><a href=\"tel:+525548906499\">+52 55 4890 6499</a><a href=\"tel:+525564355741\">+52 55 6435 5741</a><span>Email</span><a href=\"mailto:info@lmb-capital.com\">info@lmb-capital.com</a>",
      "f.name": "Name", "f.mail": "Email", "f.tel": "Phone", "f.apt": "Apartment of interest", "f.pick": "Choose an option", "f.opt": "{k}, Floor {n}", "f.msg": "Message",
      "priv.link": "Privacy notice", "f.priv": "LMB Capital, S.A. de C.V. (Río Guadalquivir 47, Col. Cuauhtémoc, Mexico City) uses your name, email, phone and message only to answer your request and arrange your visit. You can ask us to stop using them by writing to <a href=\"mailto:info@lmb-capital.com\">info@lmb-capital.com</a>. <a href=\"privacidad.html\">Full privacy notice</a>", "title.priv": "Privacy notice · Chachalacas 52", "desc.priv": "LMB Capital's privacy notice for Chachalacas 52.", "pv.h1": "Privacy notice", "pv.date": "Last updated: 11 December 2026.", "pv.h.who": "Who is responsible for your data", "pv.who": "LMB Capital, S.A. de C.V., Río Guadalquivir 47, Col. Cuauhtémoc, Alcaldía Cuauhtémoc, 06500, Mexico City. Contact: <a href=\"mailto:info@lmb-capital.com\">info@lmb-capital.com</a>.", "pv.h.what": "What data we use", "pv.what": "What you give us in the visit form: name, email, phone, the apartment you are interested in and your message. We do not ask for sensitive data; please do not include any in your message.", "pv.h.use": "What we use it for", "pv.use": "Only to answer your request, arrange your visit and send you the information about Chachalacas 52 that you ask for. We do not use it for advertising or any other purpose, and we do not sell it.", "pv.h.share": "Who we share it with", "pv.share": "We do not transfer your data to third parties. The form reaches our inbox through FormSubmit, a service that only delivers the message on our behalf; our email is hosted by GoDaddy. Neither may use your data for its own purposes.", "pv.h.keep": "How long we keep it", "pv.keep": "While we handle your request and, at most, until the sale of the building ends. Then we delete it.", "pv.h.rights": "How to limit its use and exercise your rights", "pv.rights": "You can ask to access, correct or delete your data, or object to its use (ARCO rights), or ask us to stop contacting you, by writing to <a href=\"mailto:info@lmb-capital.com\">info@lmb-capital.com</a> with your name, what you are asking for and how to reach you. We may ask for an ID to confirm it is you. We answer within 20 working days at most.", "pv.h.ck": "Cookies", "pv.ck": "This site sets no cookies of its own and uses no analytics or advertising tools.", "pv.h.chg": "Changes to this notice", "pv.chg": "If we change this notice, we will publish the new version on this page with its date.",
      "f.sending": "Sending…", "f.ok": "Thank you, we will be in touch soon.", "f.err": "We could not send your message. Please call us on <a href=\"tel:+525548906499\">+52 55 4890 6499</a> or <a href=\"tel:+525564355741\">+52 55 6435 5741</a>.", "f.need.name": "Please enter your name.", "f.need.contact": "Please enter a valid email or phone number.", "f.hp": "Leave this field empty",
      "g.h": "Gallery", "g.all": "All categories", "g.see": "See all · {n}", "lb.aria": "Enlarged photo", "lb.prev": "Previous", "lb.next": "Next",
      "g.n.g-exterior": "Exteriors", "g.n.g-101": "Apartment 101", "g.n.g-tipo": "Apartments on floors 2 and 3", "g.n.g-comunes": "Common areas", "g.n.g-arriba": "The building from above",
      "p.v5-chooser-dusk-v3": "Facade at dusk", "p.v5-chooser-day-v3": "Facade by day", "p.entrance-dusk": "Entrance at dusk", "p.e2-opening": "The building seen from the street", "p.v5-join-dusk-v2": "Balcony of apartment 201 at dusk", "p.101-living-v2": "Apartment 101 · Living room", "p.101-living-dining": "Apartment 101 · Living and dining room, kitchen at the far end", "p.101-living-toward-street": "Apartment 101 · Living room seen from the dining table", "p.101-tv-wall": "Apartment 101 · TV wall beside the courtyard", "p.101-dining": "Apartment 101 · Dining room", "p.101-kitchen-galley-v2": "Apartment 101 · Kitchen", "p.101-entrance": "Apartment 101 · Entrance, dining room and kitchen", "p.101-patio-day-v2": "Apartment 101 · Interior courtyard", "p.101-patio-from-living-v3": "Apartment 101 · Courtyard seen from the living room", "p.101-patio-toward-living": "Apartment 101 · Courtyard looking toward the living room", "p.101-bedroom": "Apartment 101 · Bedroom with wardrobe", "p.101-bedroom-1-patio-v2": "Apartment 101 · Bedroom opening onto the courtyard", "p.101-bedroom-2": "Apartment 101 · Bedroom with full-height window", "p.101-bedroom-3": "Apartment 101 · Another bedroom", "p.101-bathroom": "Apartment 101 · Master bathroom", "p.101-bathroom-optA-entry": "Apartment 101 · Master bathroom from the door", "p.101-bathroom-optA-shower": "Apartment 101 · Master bathroom shower", "p.101-bathroom-2": "Apartment 101 · Second bathroom", "p.201-living-day": "Apartments 201 and 301 · Living room with balcony", "p.201-living-dining-v2": "Apartments 201 and 301 · Living and dining room", "p.201-sofa": "Apartments 201 and 301 · Living room opening onto the balcony", "p.201-tv-wall": "Apartments 201 and 301 · TV wall", "p.201-living-from-balcony-door": "Apartments 201 and 301 · Dining room and kitchen from the balcony door", "p.201-dining-columns-v2": "Apartments 201 and 301 · Living room, dining room and kitchen", "p.201-from-island": "Apartments 201 and 301 · Dining and living room from the kitchen island", "p.201-from-kitchen-to-balcony": "Apartments 201 and 301 · View from the kitchen to the balcony", "p.201-kitchen-v3": "Apartments 201 and 301 · Kitchen with island", "p.201-counter": "Apartments 201 and 301 · Kitchen countertop", "p.201-entrance": "Apartments 201 and 301 · View from the entrance", "p.201-corridor": "Apartments 201 and 301 · Corridor to the bedrooms", "p.201-bookshelf": "Apartments 201 and 301 · Bookshelf", "p.201-bedroom-1-v2": "Apartments 201 and 301 · Main bedroom", "p.201-bedroom-1-wardrobe": "Apartments 201 and 301 · Main bedroom wardrobe", "p.201-bedroom-2-v2": "Apartments 201 and 301 · Second bedroom", "p.201-bedroom-2-closet": "Apartments 201 and 301 · Second bedroom wardrobe", "p.201-bathroom-1-v2": "Apartments 201 and 301 · Bathroom", "p.201-bathroom-2-v2": "Apartments 201 and 301 · Second bathroom", "p.201-balcony": "Apartments 201 and 301 · Balcony", "p.201-balcony-toward-living": "Apartments 201 and 301 · Balcony looking into the living room", "p.201-balcony-view": "Apartments 201 and 301 · Street view from the balcony", "p.202-living-toward-street": "Apartments 202 and 302 · Living room toward the street", "p.202-living-from-balcony-door": "Apartments 202 and 302 · Dining room and kitchen", "p.202-bedroom-1": "Apartments 202 and 302 · Main bedroom", "p.202-from-balcony-v2": "Apartments 202 and 302 · The living room from the balcony", "p.stairs": "Staircase", "p.hallway-level-1": "Floor 1 hallway", "p.hallway-lift": "Hallway with the lift", "p.carpark-from-rear-v3": "Car park", "p.carpark-tandem-hall": "Car park · Spaces facing the lift hall", "p.rear-yard": "Rear yard", "p.top-floor3-v7": "Floor 3 seen from above", "p.top-floor2-v7": "Floor 2 seen from above", "p.top-floor1-optA": "Floor 1 seen from above", "p.top-parking-v9": "Car park seen from above",
      
      
      
      
      
      "a.h1": "About LMB Capital", "a.img": "Facade of Chachalacas 52 seen from the street.",
      "a.p1": "<span class=\"about-l\">LMB Capital is a real-estate company based in Mexico, founded by engineers who graduated in Switzerland.</span> We combine technical expertise, disciplined execution and local knowledge to develop high-quality properties built to create long-term value.",
      "a.p2": "Our Swiss engineering training lets us apply the highest standards of precision to every aspect of development, from structural calculations to the finest finishing details.",
      "a.h2": "The principles we build on",
      "a.s": "Safety", "a.s.p": "Safety is the foundation of everything we build. Our projects are designed with rigorous structural calculations and conservative design standards to guarantee exceptional solidity and long-term reliability. We go beyond the minimum requirements so that future residents can live with complete peace of mind.",
      "a.q": "Quality and Precision", "a.q.p": "We deliver projects built to the highest standards, guided by the rigor of engineers who graduated in Switzerland. Every detail is approached with discipline, technical expertise and lasting craftsmanship to create spaces that are functional, elegant and made to last.",
      "a.t": "Transparency and Trust", "a.t.p": "We believe real estate is built on long-term relationships. That is why we put honesty, clear communication and integrity first in every decision we make. Our clients and partners can count on complete transparency throughout the development process.",
      "pick.step": "Step 1 of 2", "pick.step2": "Step 2 of 2", "pick.how": "On the building or in the list.", "badge.pk": "P",
      "fact.price": "Price", "fact.price.v": "From MXN {n}", "fact.price.tbc": "To be confirmed",
      "title.loc": "Location · Chachalacas 52", "desc.loc": "Where Chachalacas 52 is in Verónica Anzures, Mexico City: map and places nearby.",
      "loc.lead": "Five minutes from Polanco, on a quiet street",
      "loc.intro": "Verónica Anzures puts you close to everything that matters on the west side of the city, with the calm of a residential street. Bahía de Chachalacas has a park and an Ecobici bike station one minute away on foot. By car and without traffic, Polanco is about 5 minutes away, Paseo de la Reforma about 4 and the museums of Chapultepec about 5. The supermarket, the market, the pharmacy and schools are within walking distance.",
      "loc.adv": "Advantages", "loc.transport": "Getting around", "loc.parks": "Parks and culture", "loc.health": "Health and schools",
      "loc.dir": "Get directions",
      "loc.daily": "Daily life", "loc.pos": "{n} of {t}", "loc.prev": "Previous", "loc.next": "Next",
      "loc.approx": "Approximate position of the building.", "loc.gmaps": "Open in Google Maps", "loc.nearby": "Places nearby",
      "loc.map.alt": "Map of the area with the approximate position of Chachalacas 52, near Polanco and Chapultepec Park",
      "loc.walkonly": "min on foot", "loc.walkcar": "min on foot · {n} by car, without traffic",
      "loc.note": "Walking times by OpenStreetMap routes; car times without traffic. Real times are longer.",
      "loc.m.car": "by car, without traffic", "loc.m.park": "on foot, to the park", "loc.m.bike": "from the door to Ecobici",
      "loc.alt1": "Museo Soumaya and Plaza Carso, in Polanco", "loc.alt2": "Paseo de la Reforma with the Angel of Independence", "loc.alt4": "A tree-lined park path with a bench", "loc.alt6": "Entrance of the Conservatorio Nacional de Música",
      "loc.alt3": "Courtyard of the National Museum of Anthropology, with its great umbrella", "loc.alt5": "An Ecobici station in Mexico City",
      "loc.alt7": "Terminal 2 of Mexico City airport, with planes and the control tower", "loc.credits": "Photos: ProtoplasmaKid (<a href=\"https://commons.wikimedia.org/wiki/File:Terminal_2_del_Aeropuerto_Internacional_de_la_Ciudad_de_M%C3%A9xico_-_2026_-_07.jpg\" target=\"_blank\" rel=\"noopener\">airport</a>, <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>; <a href=\"https://commons.wikimedia.org/wiki/File:Entrada_al_Conservatorio_Nacional_de_M%C3%BAsica_de_M%C3%A9xico.jpg\" target=\"_blank\" rel=\"noopener\">Conservatorio</a>, <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY-SA 4.0</a>), <a href=\"https://commons.wikimedia.org/wiki/File:Museo_Nacional_de_Antropolog%C3%ADa_-_Wiki_takes_Antropolog%C3%ADa_095.jpg\" target=\"_blank\" rel=\"noopener\">Mike Peel</a> (<a href=\"https://creativecommons.org/licenses/by-sa/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY-SA 4.0</a>), <a href=\"https://commons.wikimedia.org/wiki/File:EcoBici_CE-060.jpg\" target=\"_blank\" rel=\"noopener\">Tbhotch</a> (<a href=\"https://creativecommons.org/licenses/by-sa/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY-SA 4.0</a>), Wikimedia Commons; cropped.",
      "loc.a1": "Polanco in 5 minutes", "loc.a1.l": "Its restaurants, shops and offices, about 5 minutes by car without traffic (2.9 km).",
      "loc.a2": "Reforma in 4 minutes", "loc.a2.l": "The Ángel de la Independencia is 2.4 km away: about 4 minutes by car without traffic, or 24 on foot.",
      "loc.a3": "Chapultepec and its museums", "loc.a3.l": "Anthropology, Tamayo and Modern Art, about 5 minutes by car without traffic or half an hour on foot.",
      "loc.a4": "Daily life on foot", "loc.a4.l": "A park 1 minute away, a pharmacy 2, La Comer 9 and the Santa Julia market 12.",
      "loc.a5": "Getting around without a car", "loc.a5.l": "Ecobici 60 metres from the door, Avenida Ejército Nacional 2 minutes on foot and Metro Normal 20.",
      "loc.a6": "Health and schools nearby", "loc.a6.l": "Hospital Ángeles Santa Mónica, with a 24-hour emergency room, about 5 minutes by car without traffic; Colegio Francés Pasteur about 4 and the Conservatorio Nacional de Música about 8.",
      "loc.a7": "Airport", "loc.a7.l": "About 17 minutes by car without traffic (15.5 km); longer at rush hour.",
      "loc.k.bike": "Public bike-share station", "loc.k.ave": "Main avenue with a bus lane",
      "loc.p.normal": "Metro Normal, Line 2", "loc.p.polanco": "Metro Polanco, Line 7", "loc.k.metro": "Metro station",
      "loc.k.park": "Neighbourhood park",
      "loc.k.tamayo": "Public contemporary art museum, Chapultepec Park", "loc.k.mam": "Mexican art from the 1930s on, Chapultepec Park", "loc.k.mna": "Archaeology museum",
      "loc.k.galeno": "Pharmacy, Bahía de Santa Bárbara 99", "loc.k.comer": "Supermarket, Calle Lago Alberto", "loc.k.julia": "Public market", "loc.k.walmart": "Small supermarket",
      "loc.k.sabino": "Primary school", "loc.k.donde": "Secondary school, Calle Lago Alberto 431",
      "loc.k.pasteur": "Private school, preschool to high school, Polanco", "loc.k.angeles": "Private hospital with a 24-hour emergency room, Polanco",
      /* phone page (movil.html, PHONE-SPEC.md) and the building amenities (both versions) */
      "m.f.apts": "5 apartments on 3 floors", "m.f.end": "Available from June 2027", "m.f.fin": "Premium finishes: marble,\u00a0granite\u00a0and\u00a0wood",
      "m.b.h": "The building", "m.b.l": "Three floors of apartments over a car park with 6 spaces.",
      "m.area.range": "{a} to {b} m²", "m.area": "{n}\u00a0m²", "m.each": "Each: {x}", "out.balcony": "Includes a {n}\u00a0m² balcony", "out.patio": "Includes a {n}\u00a0m² interior courtyard", "m.pk.n": "{n} spaces",
      "m.plan": "Plan", "m.plan.aria": "See the floor {n} plan", "m.photos": "See all {n} photos", "m.tour": "3D tour of {k}", "m.tour.s": "3D tour", "m.ask": "Ask",
      "m.idx": "Sections", "m.nav.bld": "The building", "m.nav.am": "Amenities", "m.near.n": "{n} places",
      "m.addr": "Bahía de Chachalacas 52, Verónica Anzures, Miguel Hidalgo, Ciudad de México.", "m.more.about": "More about LMB Capital",
      "am.h": "Building amenities", "am.pk": "Car park", "am.pk.lift": "Optional: car lifts can be added on 3 spaces.", "am.pk.l": "6 spaces: 2 for apartment 101 and 1 for each of the others.",
      "am.pk.plan": "See the car park plan", "am.lift": "Lift", "am.lift.l": "From the car park to all three floors.",
      "am.sec": "24-hour security", "am.sec.l": "Building security and surveillance around the clock.", "am.roof": "Roof garden", "am.store": "Storage rooms",
      "a.lead": "LMB Capital is a real-estate company based in Mexico, founded by engineers who graduated in Switzerland.",
      "a.s.s": "Safety is the foundation of everything we build.",
      "a.q.s": "We deliver projects built to the highest standards, guided by the rigor of engineers who graduated in Switzerland.",
      "a.t.s": "We believe real estate is built on long-term relationships."
    }
  };
  function t(id, v) {
    var s = D[cur][id];
    if (s == null) { s = D.es[id]; }
    if (s == null) { return id; }
    return v ? s.replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; }) : s;
  }
  function args(e) {   /* data-i18n-args="k=101,n=2" fills {k} and {n} */
    var a = e.getAttribute("data-i18n-args"), o = null;
    if (a) { o = {}; a.split(",").forEach(function (p) { var kv = p.split("="); o[kv[0]] = kv[1]; }); }
    return o;
  }
  function apply() {
    var q = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
    document.documentElement.lang = cur;
    q("[data-i18n]").forEach(function (e) { e.textContent = t(e.getAttribute("data-i18n"), args(e)); });
    q("[data-i18n-html]").forEach(function (e) { e.innerHTML = t(e.getAttribute("data-i18n-html")); });
    q("[data-i18n-attr]").forEach(function (e) {
      e.getAttribute("data-i18n-attr").split(";").forEach(function (p) { var a = p.split(":"); e.setAttribute(a[0], t(a[1])); });
    });
    q("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === cur)); });
    window.dispatchEvent(new Event("langchange"));
  }
  function set(l, store) {
    if (!D[l] || l === cur) { return; }
    cur = l;
    if (store) { try { localStorage.setItem(KEY, l); } catch (e) { /* private mode: it just doesn't carry over */ } }
    apply();
  }
  try { cur = localStorage.getItem(KEY); } catch (e) { cur = null; }
  if (!D[cur]) { cur = /^en/i.test(navigator.language || "") ? "en" : "es"; }
  window.t = t;
  window.I18N = { t: t, lang: function () { return cur; }, set: set, dict: D };
  document.addEventListener("click", function (e) { var b = e.target.closest("[data-lang]"); if (b) { set(b.getAttribute("data-lang"), true); } });
  if (cur !== "es") { apply(); } else { document.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === "es")); }); }
})();
