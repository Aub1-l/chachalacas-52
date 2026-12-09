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
      "legal": "Las imágenes y videos son renders ilustrativos; el proyecto final puede variar. · Aviso de privacidad: pendiente de revisión legal", "legal.priv": "Aviso de privacidad: pendiente de revisión legal",
      "title.index": "Chachalacas 52, maqueta privada", "title.gal": "Galería · Chachalacas 52", "title.about": "Nosotros · Chachalacas 52",
      "desc.index": "Chachalacas 52: cinco departamentos en tres niveles y estacionamiento en medio sótano, en Verónica Anzures, Ciudad de México.",
      "desc.gal": "Galería de renders de Chachalacas 52: exteriores, departamentos y áreas comunes.",
      "desc.about": "LMB Capital es una empresa inmobiliaria con sede en México, fundada por ingenieros diplomados en Suiza.",
      /* index: opening and chooser */
      "facade": "Fachada de Chachalacas 52", "open.go": "Recorre el departamento", "open.hint": "Desliza", "open.skip": "Saltar",
      "fact.loc": "Ubicación", "fact.apts": "Departamentos", "fact.apts.v": "5 en 3 niveles", "fact.park": "Estacionamiento", "fact.park.v": "Medio sótano", "fact.end": "Entrega", "fact.end.v": "Junio de 2027",
      "light.group": "Luz del día", "light.dusk": "Atardecer", "light.day": "Día",
      "pick.h": "Elige un piso", "floor": "Piso {n}", "apts2": "Departamentos {a} y {b}", "apt1": "Departamento {k}", "apt": "Departamento {k}",
      "parking": "Estacionamiento", "parking.short": "Estac.", "parking.aria": "Estacionamiento, medio sótano", "halfbase": "Medio sótano",
      "back.bld": "Volver al edificio", "back.floor": "Volver al piso", "back.apt": "Volver al departamento", "back.tour": "Salir del recorrido",
      "choose.apt": "Elige un departamento", "apts.group": "Departamentos", "each": "Cada uno:",
      "tbc": "Por confirmar.", "dpc": "Superficie, distribución y precio de trabajo: por confirmar.",
      "view.floor.as": "Vista del piso {k}, del mismo tipo, por confirmar.", "view.apt.as": "Vista del departamento {k}, del mismo tipo, por confirmar.",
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
      "f.line": "Maqueta: este formulario no envía nada",
      /* gallery */
      "g.h": "Galería", "g.all": "Todas las categorías", "g.see": "Ver todas · {n}", "lb.aria": "Foto ampliada", "lb.prev": "Anterior", "lb.next": "Siguiente",
      "g.n.g-exterior": "Exteriores", "g.n.g-101": "Departamento 101", "g.n.g-tipo": "Departamentos de los pisos 2 y 3", "g.n.g-comunes": "Áreas comunes", "g.n.g-arriba": "El edificio desde arriba",
      /* gallery pictures: alt text and caption (hover, focus, lightbox) are the same string */
      "p.v5-chooser-dusk-v3": "Fachada al atardecer", "p.v5-chooser-day": "Fachada de día", "p.entrance-dusk": "Acceso al atardecer", "p.e2-opening": "El edificio visto desde la calle", "p.v5-join-dusk-v2": "Balcón del departamento 201 al atardecer", "p.101-living-v2": "Departamento 101 · Sala", "p.101-living-dining": "Departamento 101 · Sala y comedor, con la cocina al fondo", "p.101-living-toward-street": "Departamento 101 · Sala vista desde el comedor", "p.101-tv-wall": "Departamento 101 · Muro de televisión junto al patio", "p.101-dining": "Departamento 101 · Comedor", "p.101-kitchen-galley-v2": "Departamento 101 · Cocina", "p.101-entrance": "Departamento 101 · Entrada, comedor y cocina", "p.101-patio-day-v2": "Departamento 101 · Patio interior", "p.101-patio-from-living-v3": "Departamento 101 · Patio visto desde la sala", "p.101-patio-toward-living": "Departamento 101 · Patio con vista hacia la sala", "p.101-bedroom": "Departamento 101 · Recámara con clóset", "p.101-bedroom-1-patio-v2": "Departamento 101 · Recámara con salida al patio", "p.101-bedroom-2": "Departamento 101 · Recámara con ventanal", "p.101-bedroom-3": "Departamento 101 · Otra recámara", "p.101-bathroom": "Departamento 101 · Baño principal", "p.201-living-day": "Departamentos 201 y 301 · Sala con balcón", "p.201-living-dining-v2": "Departamentos 201 y 301 · Sala y comedor", "p.201-sofa": "Departamentos 201 y 301 · Sala con salida al balcón", "p.201-tv-wall": "Departamentos 201 y 301 · Muro de televisión", "p.201-living-from-balcony-door": "Departamentos 201 y 301 · Comedor y cocina desde el balcón", "p.201-dining-columns-v2": "Departamentos 201 y 301 · Sala, comedor y cocina", "p.201-from-island": "Departamentos 201 y 301 · Comedor y sala desde la isla", "p.201-from-kitchen-to-balcony": "Departamentos 201 y 301 · Vista de la cocina al balcón", "p.201-kitchen-v3": "Departamentos 201 y 301 · Cocina con isla", "p.201-counter": "Departamentos 201 y 301 · Cubierta de la cocina", "p.201-entrance": "Departamentos 201 y 301 · Vista desde la entrada", "p.201-corridor": "Departamentos 201 y 301 · Pasillo a las recámaras", "p.201-bookshelf": "Departamentos 201 y 301 · Librero", "p.201-bedroom-1-v2": "Departamentos 201 y 301 · Recámara principal", "p.201-bedroom-1-wardrobe": "Departamentos 201 y 301 · Clóset de la recámara principal", "p.201-bedroom-2-v2": "Departamentos 201 y 301 · Segunda recámara", "p.201-bedroom-2-closet": "Departamentos 201 y 301 · Clóset de la segunda recámara", "p.201-bathroom-1-v2": "Departamentos 201 y 301 · Baño", "p.201-bathroom-2-v2": "Departamentos 201 y 301 · Segundo baño", "p.201-balcony": "Departamentos 201 y 301 · Balcón", "p.201-balcony-toward-living": "Departamentos 201 y 301 · Balcón con vista a la sala", "p.201-balcony-view": "Departamentos 201 y 301 · Vista a la calle desde el balcón", "p.202-living-toward-street": "Departamentos 202 y 302 · Sala hacia la calle", "p.202-living-from-balcony-door": "Departamentos 202 y 302 · Comedor y cocina", "p.202-bedroom-1": "Departamentos 202 y 302 · Recámara principal", "p.stairs": "Escalera", "p.hallway-level-1": "Vestíbulo del piso 1", "p.hallway-lift": "Vestíbulo con elevador", "p.carpark-from-rear": "Estacionamiento", "p.rear-yard": "Patio posterior", "p.top-floor3-v7": "Piso 3 visto desde arriba", "p.top-floor2-v7": "Piso 2 visto desde arriba", "p.top-floor1-nolift": "Piso 1 visto desde arriba", "p.top-parking-v7": "Estacionamiento visto desde arriba",
      
      
      
      
      
      /* about */
      "a.h1": "Sobre LMB Capital", "a.img": "Fachada de Chachalacas 52 vista desde la calle.",
      "a.p1": "<span class=\"about-l\">LMB Capital es una empresa inmobiliaria con sede en México, fundada por ingenieros diplomados en Suiza.</span> Combinamos experiencia técnica, ejecución disciplinada e información local para desarrollar propiedades de alta calidad construidas para generar valor a largo plazo.",
      "a.p2": "Nuestra formación en ingeniería suiza nos permite aplicar los más altos estándares de precisión en cada aspecto del desarrollo, desde los cálculos estructurales hasta los más finos detalles de acabado.",
      "a.h2": "Los principios sobre los que construimos",
      "a.s": "Seguridad", "a.s.p": "La seguridad es el fundamento de todo lo que construimos. Nuestros proyectos son diseñados con rigurosos cálculos estructurales y estándares de diseño conservadores para garantizar una solidez excepcional y confiabilidad a largo plazo. Vamos más allá de los requisitos mínimos para que los futuros residentes puedan vivir con total tranquilidad.",
      "a.q": "Calidad y Precisión", "a.q.p": "Entregamos proyectos construidos con los más altos estándares, guiados por el rigor de los ingenieros diplomados en Suiza. Cada detalle se aborda con disciplina, experiencia técnica y artesanía duradera para crear espacios que sean funcionales, elegantes y hechos para durar.",
      "a.t": "Transparencia y Confianza", "a.t.p": "Creemos que el sector inmobiliario se construye sobre relaciones a largo plazo. Por eso priorizamos la honestidad, la comunicación clara y la integridad en cada decisión que tomamos. Nuestros clientes y socios pueden contar con total transparencia durante todo el proceso de desarrollo.",
      "a.info": "Información por confirmar",
      /* round 4: chooser steps, price, location page */
      "pick.step": "Paso 1 de 2", "pick.step2": "Paso 2 de 2", "pick.how": "En el edificio o en la lista.", "badge.pk": "E",
      "fact.price": "Precio", "fact.price.v": "Desde MXN {n}", "fact.price.tbc": "Por confirmar",
      "title.loc": "Ubicación · Chachalacas 52", "desc.loc": "Ubicación de Chachalacas 52 en Verónica Anzures, Ciudad de México: mapa y lugares cercanos.",
      "loc.lead": "A cinco minutos de Polanco, en una calle tranquila",
      "loc.intro": "Verónica Anzures te deja cerca de todo lo que importa en el poniente de la ciudad, con la calma de una calle residencial. Bahía de Chachalacas tiene un parque y una estación Ecobici a un minuto a pie. En coche y sin tráfico, Polanco queda a unos 5 minutos, Paseo de la Reforma a unos 4 y los museos de Chapultepec a unos 5. El supermercado, el mercado, la farmacia y las escuelas están a distancia de caminata.",
      "loc.adv": "Ventajas", "loc.transport": "Transporte", "loc.parks": "Parques y cultura", "loc.health": "Salud y escuelas",
      "loc.dir": "Cómo llegar", "loc.crop": "recortada",
      "loc.daily": "El día a día", "loc.pos": "{n} de {t}", "loc.prev": "Anterior", "loc.next": "Siguiente",
      "loc.approx": "Ubicación aproximada del edificio.", "loc.gmaps": "Abrir en Google Maps", "loc.nearby": "Lugares cercanos",
      "loc.map.alt": "Mapa de la zona con la ubicación aproximada de Chachalacas 52, cerca de Polanco y del Bosque de Chapultepec",
      "loc.walkonly": "min a pie", "loc.walkcar": "min a pie · {n} en coche, sin tráfico",
      "loc.note": "Tiempos a pie por rutas de OpenStreetMap; en coche, sin tráfico. Los tiempos reales son mayores.",
      "loc.m.car": "en coche, sin tráfico", "loc.m.park": "a pie, al parque", "loc.m.bike": "de la puerta a Ecobici", "loc.photo": "Foto",
      "loc.alt1": "El Museo Soumaya y Plaza Carso, en Polanco", "loc.alt2": "Paseo de la Reforma con el Ángel de la Independencia", "loc.alt4": "Sendero arbolado de un parque, con una banca", "loc.alt6": "Fachada del Colegio Francés Pasteur", "loc.tbc": "fuente por confirmar",
      "loc.alt3": "Patio del Museo Nacional de Antropología, con su gran paraguas", "loc.alt5": "Estación Ecobici en la Ciudad de México",
      "loc.alt7": "Vista aérea del aeropuerto de la Ciudad de México",
      "loc.a1": "Polanco a 5 minutos", "loc.a1.l": "Sus restaurantes, tiendas y oficinas, a unos 5 minutos en coche sin tráfico (2.9 km).",
      "loc.a2": "Reforma a 4 minutos", "loc.a2.l": "El Ángel de la Independencia está a 2.4 km: unos 4 minutos en coche sin tráfico o 24 a pie.",
      "loc.a3": "Chapultepec y sus museos", "loc.a3.l": "Antropología, Tamayo y Arte Moderno, a unos 5 minutos en coche sin tráfico o media hora caminando.",
      "loc.a4": "El día a día, a pie", "loc.a4.l": "Parque a 1 minuto, farmacia a 2, La Comer a 9 y el Mercado de Santa Julia a 12.",
      "loc.a5": "Moverte sin coche", "loc.a5.l": "Ecobici a 60 metros de la puerta, Ejército Nacional a 2 minutos a pie y Metro Normal a 20.",
      "loc.a6": "Salud y escuelas cerca", "loc.a6.l": "Hospital Ángeles Santa Mónica, con urgencias las 24 horas, a unos 5 minutos en coche sin tráfico; Colegio Francés Pasteur a unos 4.",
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
      "loc.p.angeles": "Hospital Ángeles Santa Mónica", "loc.k.angeles": "Hospital privado con urgencias las 24 horas, Polanco"
    },
    en: {
      "skip": "Skip to content", "logo": "LMB Capital, home", "nav": "Main", "menu": "Menu", "close": "Close",
      "nav.home": "Home", "nav.apts": "Apartments", "nav.gal": "Gallery", "nav.loc": "Location", "nav.about": "About us", "nav.book": "Book a visit",
      "lang.group": "Language",
      "legal": "Images and videos are illustrative renders; the finished project may vary. · Privacy notice: pending legal review", "legal.priv": "Privacy notice: pending legal review",
      "title.index": "Chachalacas 52, private mock-up", "title.gal": "Gallery · Chachalacas 52", "title.about": "About us · Chachalacas 52",
      "desc.index": "Chachalacas 52: five apartments across three floors and half-basement parking, in Verónica Anzures, Ciudad de México.",
      "desc.gal": "Gallery of Chachalacas 52 renders: exteriors, apartments and common areas.",
      "desc.about": "LMB Capital is a real-estate company based in Mexico, founded by engineers who graduated in Switzerland.",
      "facade": "Facade of Chachalacas 52", "open.go": "Tour the apartment", "open.hint": "Scroll", "open.skip": "Skip",
      "fact.loc": "Location", "fact.apts": "Apartments", "fact.apts.v": "5 across 3 floors", "fact.park": "Parking", "fact.park.v": "Half-basement", "fact.end": "Completion", "fact.end.v": "June 2027",
      "light.group": "Time of day", "light.dusk": "Dusk", "light.day": "Day",
      "pick.h": "Choose a floor", "floor": "Floor {n}", "apts2": "Apartments {a} and {b}", "apt1": "Apartment {k}", "apt": "Apartment {k}",
      "parking": "Parking", "parking.short": "Parking", "parking.aria": "Parking, half-basement", "halfbase": "Half-basement",
      "back.bld": "Back to the building", "back.floor": "Back to the floor", "back.apt": "Back to the apartment", "back.tour": "Leave the tour",
      "choose.apt": "Choose an apartment", "apts.group": "Apartments", "each": "Each:",
      "tbc": "To be confirmed.", "dpc": "Area, layout and working price: to be confirmed.",
      "view.floor.as": "View of floor {k}, same type, to be confirmed.", "view.apt.as": "View of apartment {k}, same type, to be confirmed.",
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
      "f.line": "Mock-up: this form sends nothing",
      "g.h": "Gallery", "g.all": "All categories", "g.see": "See all · {n}", "lb.aria": "Enlarged photo", "lb.prev": "Previous", "lb.next": "Next",
      "g.n.g-exterior": "Exteriors", "g.n.g-101": "Apartment 101", "g.n.g-tipo": "Apartments on floors 2 and 3", "g.n.g-comunes": "Common areas", "g.n.g-arriba": "The building from above",
      "p.v5-chooser-dusk-v3": "Facade at dusk", "p.v5-chooser-day": "Facade by day", "p.entrance-dusk": "Entrance at dusk", "p.e2-opening": "The building seen from the street", "p.v5-join-dusk-v2": "Balcony of apartment 201 at dusk", "p.101-living-v2": "Apartment 101 · Living room", "p.101-living-dining": "Apartment 101 · Living and dining room, kitchen at the far end", "p.101-living-toward-street": "Apartment 101 · Living room seen from the dining table", "p.101-tv-wall": "Apartment 101 · TV wall beside the courtyard", "p.101-dining": "Apartment 101 · Dining room", "p.101-kitchen-galley-v2": "Apartment 101 · Kitchen", "p.101-entrance": "Apartment 101 · Entrance, dining room and kitchen", "p.101-patio-day-v2": "Apartment 101 · Interior courtyard", "p.101-patio-from-living-v3": "Apartment 101 · Courtyard seen from the living room", "p.101-patio-toward-living": "Apartment 101 · Courtyard looking toward the living room", "p.101-bedroom": "Apartment 101 · Bedroom with wardrobe", "p.101-bedroom-1-patio-v2": "Apartment 101 · Bedroom opening onto the courtyard", "p.101-bedroom-2": "Apartment 101 · Bedroom with full-height window", "p.101-bedroom-3": "Apartment 101 · Another bedroom", "p.101-bathroom": "Apartment 101 · Master bathroom", "p.201-living-day": "Apartments 201 and 301 · Living room with balcony", "p.201-living-dining-v2": "Apartments 201 and 301 · Living and dining room", "p.201-sofa": "Apartments 201 and 301 · Living room opening onto the balcony", "p.201-tv-wall": "Apartments 201 and 301 · TV wall", "p.201-living-from-balcony-door": "Apartments 201 and 301 · Dining room and kitchen from the balcony door", "p.201-dining-columns-v2": "Apartments 201 and 301 · Living room, dining room and kitchen", "p.201-from-island": "Apartments 201 and 301 · Dining and living room from the kitchen island", "p.201-from-kitchen-to-balcony": "Apartments 201 and 301 · View from the kitchen to the balcony", "p.201-kitchen-v3": "Apartments 201 and 301 · Kitchen with island", "p.201-counter": "Apartments 201 and 301 · Kitchen countertop", "p.201-entrance": "Apartments 201 and 301 · View from the entrance", "p.201-corridor": "Apartments 201 and 301 · Corridor to the bedrooms", "p.201-bookshelf": "Apartments 201 and 301 · Bookshelf", "p.201-bedroom-1-v2": "Apartments 201 and 301 · Main bedroom", "p.201-bedroom-1-wardrobe": "Apartments 201 and 301 · Main bedroom wardrobe", "p.201-bedroom-2-v2": "Apartments 201 and 301 · Second bedroom", "p.201-bedroom-2-closet": "Apartments 201 and 301 · Second bedroom wardrobe", "p.201-bathroom-1-v2": "Apartments 201 and 301 · Bathroom", "p.201-bathroom-2-v2": "Apartments 201 and 301 · Second bathroom", "p.201-balcony": "Apartments 201 and 301 · Balcony", "p.201-balcony-toward-living": "Apartments 201 and 301 · Balcony looking into the living room", "p.201-balcony-view": "Apartments 201 and 301 · Street view from the balcony", "p.202-living-toward-street": "Apartments 202 and 302 · Living room toward the street", "p.202-living-from-balcony-door": "Apartments 202 and 302 · Dining room and kitchen", "p.202-bedroom-1": "Apartments 202 and 302 · Main bedroom", "p.stairs": "Staircase", "p.hallway-level-1": "Floor 1 hallway", "p.hallway-lift": "Hallway with the lift", "p.carpark-from-rear": "Car park", "p.rear-yard": "Rear yard", "p.top-floor3-v7": "Floor 3 seen from above", "p.top-floor2-v7": "Floor 2 seen from above", "p.top-floor1-nolift": "Floor 1 seen from above", "p.top-parking-v7": "Car park seen from above",
      
      
      
      
      
      "a.h1": "About LMB Capital", "a.img": "Facade of Chachalacas 52 seen from the street.",
      "a.p1": "<span class=\"about-l\">LMB Capital is a real-estate company based in Mexico, founded by engineers who graduated in Switzerland.</span> We combine technical expertise, disciplined execution and local knowledge to develop high-quality properties built to create long-term value.",
      "a.p2": "Our Swiss engineering training lets us apply the highest standards of precision to every aspect of development, from structural calculations to the finest finishing details.",
      "a.h2": "The principles we build on",
      "a.s": "Safety", "a.s.p": "Safety is the foundation of everything we build. Our projects are designed with rigorous structural calculations and conservative design standards to guarantee exceptional solidity and long-term reliability. We go beyond the minimum requirements so that future residents can live with complete peace of mind.",
      "a.q": "Quality and Precision", "a.q.p": "We deliver projects built to the highest standards, guided by the rigor of engineers who graduated in Switzerland. Every detail is approached with discipline, technical expertise and lasting craftsmanship to create spaces that are functional, elegant and made to last.",
      "a.t": "Transparency and Trust", "a.t.p": "We believe real estate is built on long-term relationships. That is why we put honesty, clear communication and integrity first in every decision we make. Our clients and partners can count on complete transparency throughout the development process.",
      "a.info": "Information to be confirmed",
      "pick.step": "Step 1 of 2", "pick.step2": "Step 2 of 2", "pick.how": "On the building or in the list.", "badge.pk": "P",
      "fact.price": "Price", "fact.price.v": "From MXN {n}", "fact.price.tbc": "To be confirmed",
      "title.loc": "Location · Chachalacas 52", "desc.loc": "Where Chachalacas 52 is in Verónica Anzures, Mexico City: map and places nearby.",
      "loc.lead": "Five minutes from Polanco, on a quiet street",
      "loc.intro": "Verónica Anzures puts you close to everything that matters on the west side of the city, with the calm of a residential street. Bahía de Chachalacas has a park and an Ecobici bike station one minute away on foot. By car and without traffic, Polanco is about 5 minutes away, Paseo de la Reforma about 4 and the museums of Chapultepec about 5. The supermarket, the market, the pharmacy and schools are within walking distance.",
      "loc.adv": "Advantages", "loc.transport": "Getting around", "loc.parks": "Parks and culture", "loc.health": "Health and schools",
      "loc.dir": "Get directions", "loc.crop": "cropped",
      "loc.daily": "Daily life", "loc.pos": "{n} of {t}", "loc.prev": "Previous", "loc.next": "Next",
      "loc.approx": "Approximate position of the building.", "loc.gmaps": "Open in Google Maps", "loc.nearby": "Places nearby",
      "loc.map.alt": "Map of the area with the approximate position of Chachalacas 52, near Polanco and Chapultepec Park",
      "loc.walkonly": "min on foot", "loc.walkcar": "min on foot · {n} by car, without traffic",
      "loc.note": "Walking times by OpenStreetMap routes; car times without traffic. Real times are longer.",
      "loc.m.car": "by car, without traffic", "loc.m.park": "on foot, to the park", "loc.m.bike": "from the door to Ecobici", "loc.photo": "Photo",
      "loc.alt1": "Museo Soumaya and Plaza Carso, in Polanco", "loc.alt2": "Paseo de la Reforma with the Angel of Independence", "loc.alt4": "A tree-lined park path with a bench", "loc.alt6": "Facade of Colegio Francés Pasteur", "loc.tbc": "source to be confirmed",
      "loc.alt3": "Courtyard of the National Museum of Anthropology, with its great umbrella", "loc.alt5": "An Ecobici station in Mexico City",
      "loc.alt7": "Aerial view of Mexico City airport",
      "loc.a1": "Polanco in 5 minutes", "loc.a1.l": "Its restaurants, shops and offices, about 5 minutes by car without traffic (2.9 km).",
      "loc.a2": "Reforma in 4 minutes", "loc.a2.l": "The Ángel de la Independencia is 2.4 km away: about 4 minutes by car without traffic, or 24 on foot.",
      "loc.a3": "Chapultepec and its museums", "loc.a3.l": "Anthropology, Tamayo and Modern Art, about 5 minutes by car without traffic or half an hour on foot.",
      "loc.a4": "Daily life on foot", "loc.a4.l": "A park 1 minute away, a pharmacy 2, La Comer 9 and the Santa Julia market 12.",
      "loc.a5": "Getting around without a car", "loc.a5.l": "Ecobici 60 metres from the door, Avenida Ejército Nacional 2 minutes on foot and Metro Normal 20.",
      "loc.a6": "Health and schools nearby", "loc.a6.l": "Hospital Ángeles Santa Mónica, with a 24-hour emergency room, about 5 minutes by car without traffic; Colegio Francés Pasteur about 4.",
      "loc.a7": "Airport", "loc.a7.l": "About 17 minutes by car without traffic (15.5 km); longer at rush hour.",
      "loc.k.bike": "Public bike-share station", "loc.k.ave": "Main avenue with a bus lane",
      "loc.p.normal": "Metro Normal, Line 2", "loc.p.polanco": "Metro Polanco, Line 7", "loc.k.metro": "Metro station",
      "loc.k.park": "Neighbourhood park",
      "loc.k.tamayo": "Public contemporary art museum, Chapultepec Park", "loc.k.mam": "Mexican art from the 1930s on, Chapultepec Park", "loc.k.mna": "Archaeology museum",
      "loc.k.galeno": "Pharmacy, Bahía de Santa Bárbara 99", "loc.k.comer": "Supermarket, Calle Lago Alberto", "loc.k.julia": "Public market", "loc.k.walmart": "Small supermarket",
      "loc.k.sabino": "Primary school", "loc.k.donde": "Secondary school, Calle Lago Alberto 431",
      "loc.k.pasteur": "Private school, preschool to high school, Polanco", "loc.k.angeles": "Private hospital with a 24-hour emergency room, Polanco"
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
