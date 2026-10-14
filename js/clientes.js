/* Portafolio de clientes de ADN Creativo.
   Paletas y tipografías salen del material real de cada marca (CSS de los
   sitios que hizo ADN, manuales y PDFs). Donde no hay fuente, el campo va
   vacío con un comentario FALTA. No hay métricas ni testimonios inventados.
   `logo`: archivo limpio del logotipo (SVG o PNG transparente). */

window.CLIENTES = [
  {
    slug: "dear-blanc",
    nombre: "Dear Blanc Dental Studio",
    sector: "Salud · Estética dental",
    ciudad: "Metepec",
    resumen: "Spa dental en Sanatorio Venecia que acompañamos desde antes de abrir sus puertas.",
    reto: "Abrir un consultorio nuevo en un corredor dental con mucha competencia. La marca ya existía, pero no tenía presencia digital ni pacientes esperando.",
    hicimos: "Hicimos el estudio de mercado de la zona y llevamos su manual de marca a perfiles, plantillas y sitio web. Montamos Instagram, Facebook, Google y Doctoralia, y planeamos la campaña de expectativa y la gran apertura, con todo y su invitación.",
    servicios: ["Estudio de mercado", "Estrategia digital", "Sitio web", "Social media", "Community management", "Fotografía", "Meta Ads", "Eventos y activaciones"],
    identidad: {
      colores: ["#FDF9F4", "#E8DAD4", "#D0C7BD", "#2F1116", "#000000"],
      tipografias: ["TAN St Canard (logotipo)", "CMU Serif", "Instrument Sans"],
      estilo: "Neutros cálidos, serif clásica, calma"
    },
    logo: "assets/clientes/dear-blanc/logo.svg",
    portada: "assets/clientes/dear-blanc/portada-ancha@2x.webp",
    fotos: [
      "assets/clientes/dear-blanc/portada-ancha@2x.webp",
      "assets/clientes/dear-blanc/dear-blanc-recepcion.webp",
      "assets/clientes/dear-blanc/dear-blanc-escaner-digital.webp",
      "assets/clientes/dear-blanc/dear-blanc-post-expectativa.webp",
      "assets/clientes/dear-blanc/dear-blanc-amenidades.webp",
      "assets/clientes/dear-blanc/dear-blanc-invitacion-gran-apertura.webp",
      "assets/clientes/dear-blanc/dear-blanc-manual-feed.webp",
      "assets/clientes/dear-blanc/filosofia-especialista@2x.webp"
    ],
    web: "https://dearblanc.mx",
    instagram: "dearblancdentalstudio"
  },
  {
    slug: "roller-shape",
    nombre: "Roller Shape Metepec",
    sector: "Bienestar · Estudio de rollerfit",
    ciudad: "Metepec",
    resumen: "Estudio de bienestar corporal con tecnología: The Roller, InfraBike, Vacuum y cama de infrarrojo.",
    reto: "Explicar equipos que casi nadie conocía y convertir la curiosidad en una primera sesión agendada.",
    hicimos: "Trabajamos su marca y armamos un sitio que presenta cada equipo, paquetes y reservas en línea. Diseñamos la invitación de su gran apertura y propuestas de merch, y sumamos campañas de captación enfocadas en la sesión de prueba.",
    servicios: ["Branding", "Sitio web", "Diseño gráfico", "Meta Ads", "Estrategia digital"],
    identidad: {
      colores: ["#0B0B0B", "#541B1A", "#C4954B", "#BDBDBD", "#F4F4F4"],
      tipografias: ["Cormorant Garamond", "DM Sans"],
      estilo: "Oscuro, vino y dorado, tecnológico"
    },
    // Versión en blanco para fondos oscuros: assets/clientes/roller-shape/logo-blanco.svg
    logo: "assets/clientes/roller-shape/logo.svg",
    portada: "assets/clientes/roller-shape/roller-shape-studio-2.webp",
    fotos: [
      "assets/clientes/roller-shape/roller-shape-studio-2.webp",
      "assets/clientes/roller-shape/the-vacuum-roller-shape-studio-metepec.webp",
      "assets/clientes/roller-shape/the-roller-roller-shape-studio-metepec.webp",
      "assets/clientes/roller-shape/cama-infrarrojo-roller-shape-studio-metepec.webp",
      "assets/clientes/roller-shape/infrabike-roller-shape-studio-metepec.webp",
      "assets/clientes/roller-shape/studio-privado-roller-shape.webp",
      "assets/clientes/roller-shape/roller-shape-invitacion-gran-apertura.webp",
      "assets/clientes/roller-shape/roller-shape-merch-negro.webp"
    ],
    // FALTA: dominio público del sitio (el proyecto está en Desktop/rollershape-web, sin URL canónica).
    web: "",
    instagram: "rollershapemetepec"
  },
  {
    slug: "relie-spa",
    nombre: "Relié Spa",
    sector: "Belleza · Spa y medicina estética",
    ciudad: "Metepec",
    resumen: "Spa de medicina estética y bienestar en Plaza Árbol de la Vida.",
    reto: "Mostrar un menú amplio de tratamientos faciales y corporales con la calma y el cuidado que se vive dentro del spa.",
    hicimos: "Construimos su identidad y una landing con el menú completo y reservas en línea. Durante la colaboración también gestionamos sus redes.",
    servicios: ["Branding", "Landing page", "Social media", "Community management"],
    identidad: {
      colores: ["#A8A27D", "#F3F4EF", "#C8A96E", "#161412", "#E8D5A3"],
      tipografias: ["Cormorant Garamond", "Jost"],
      estilo: "Oliva suave, crema y calma"
    },
    logo: "assets/clientes/relie-spa/logo.svg",
    portada: "assets/clientes/relie-spa/relie-spa-electroestimulacion.webp",
    fotos: [
      "assets/clientes/relie-spa/relie-spa-electroestimulacion.webp",
      "assets/clientes/relie-spa/relie-spa-corporales.webp",
      "assets/clientes/relie-spa/relie-spa-beneficios.webp",
      "assets/clientes/relie-spa/relie-spa-electroestimulacion-2.webp"
    ],
    // FALTA: dominio público (el correo es @reliespa.com; reservas en reliespa.setmore.com).
    web: "",
    // Por confirmar: la versión más reciente del landing enlaza @reliespametepec; una anterior usaba @relie.spa.metepec.
    instagram: "reliespametepec"
  },
  {
    slug: "plaza-arbol-de-la-vida",
    nombre: "Plaza Árbol de la Vida",
    sector: "Comercio · Plaza comercial",
    ciudad: "Metepec",
    resumen: "Plaza comercial sobre Adolfo López Mateos que reúne restaurantes, belleza, arte y servicios.",
    reto: "Darle a la plaza una voz propia y motivos para visitarla, más allá de los locales que la forman.",
    hicimos: "Llevamos su perfil de Google, Instagram y Facebook, y armamos la presentación comercial para rentar locales. Diseñamos un sitio con el directorio de inquilinos y planeamos un calendario de activaciones de temporada, como Día del Niño y Festival de Verano, junto con los negocios de la plaza.",
    servicios: ["Estrategia digital", "Social media", "Sitio web", "Diseño gráfico", "Eventos y activaciones"],
    identidad: {
      colores: ["#20252D", "#A85A3E", "#8F8989", "#C8A85B", "#FAFAF8"],
      tipografias: ["Cormorant Garamond", "Red Hat Display"],
      estilo: "Negro, tabique y piedra, arquitectónico"
    },
    logo: "assets/clientes/plaza-arbol-de-la-vida/logo.svg",
    portada: "assets/clientes/plaza-arbol-de-la-vida/plaza-arbol-de-la-vida-metepec.webp",
    fotos: [
      "assets/clientes/plaza-arbol-de-la-vida/plaza-arbol-de-la-vida-metepec.webp",
      "assets/clientes/plaza-arbol-de-la-vida/plaza-arbol-de-la-vida-jardin.webp",
      "assets/clientes/plaza-arbol-de-la-vida/plaza-arbol-de-la-vida-vestibulo.webp",
      "assets/clientes/plaza-arbol-de-la-vida/plaza-arbol-de-la-vida-fachada.webp",
      "assets/clientes/plaza-arbol-de-la-vida/plaza-arbol-de-la-vida-escalera.webp",
      "assets/clientes/plaza-arbol-de-la-vida/plaza-arbol-de-la-vida-locales.webp",
      "assets/clientes/plaza-arbol-de-la-vida/plaza-arbol-de-la-vida-presentacion-comercial.webp",
      "assets/clientes/plaza-arbol-de-la-vida/plaza-arbol-de-la-vida-inquilinos.webp"
    ],
    // FALTA: dominio público del sitio (el correo es @plazaarboldelavida.com, sin URL canónica en el HTML).
    web: "",
    instagram: "plzarboldelavidamet"
  },
  {
    slug: "froyoh",
    nombre: "FroYoh!",
    sector: "Alimentos · Yogurt helado",
    ciudad: "Metepec",
    resumen: "Yogurt helado en Plaza Árbol de la Vida que crece con contenido propio, campañas de temporada y activaciones.",
    reto: "Crecer su comunidad de forma orgánica y aprovechar fechas de alta venta como Hot Sale.",
    hicimos: "Llevamos su contenido para crecimiento orgánico y armamos campañas de temporada como Hot Sale. Diseñamos su menú digital, propuestas de merch y el Froyoh Pass, un vale ligado a una exposición de arte en Irma Aguilar Art Gallery. También hicimos su estudio de mercado y planeamos activaciones en la plaza, como la de Día del Niño.",
    servicios: ["Social media", "Estrategia digital", "Estudio de mercado", "Diseño gráfico", "Eventos y activaciones"],
    identidad: {
      colores: ["#A94D84", "#FDE7FC", "#CDA4C4", "#43281D", "#FFFFFF"],
      tipografias: ["Montserrat (menú digital)", "Carlson Script (menú digital)"],
      estilo: "Lila y rosa pastel, dulce, divertido"
    },
    logo: "assets/clientes/froyoh/logo.svg",
    portada: "assets/clientes/froyoh/froyoh-merch-propuesta-1.webp",
    fotos: [
      "assets/clientes/froyoh/froyoh-merch-propuesta-1.webp",
      "assets/clientes/froyoh/froyoh-menu-digital-waffles.webp",
      "assets/clientes/froyoh/froyoh-pass-exposicion-de-arte.webp",
      "assets/clientes/froyoh/froyoh-merch-propuesta-2.webp",
      "assets/clientes/froyoh/froyoh-merch-propuesta-3.webp"
    ],
    web: "",
    // FALTA: handle de Instagram.
    instagram: ""
  },
  {
    slug: "la-clasica",
    nombre: "La Clásica",
    sector: "Grooming · Barbería",
    ciudad: "Metepec",
    resumen: "Barbería de corte clásico en Plaza Árbol de la Vida, con identidad auténtica.",
    reto: "Destacar en una de las zonas con más barberías del Valle de Toluca, donde la decisión se toma en Google Maps e Instagram.",
    hicimos: "Hicimos un estudio de mercado de la zona y un plan de 90 días. Incluye identidad, contenido para Instagram y Facebook, sitio con reservas en línea, campaña en Meta y sesión de fotos en el local y de producto. También armamos una colaboración con el podcast Los Rookies.",
    servicios: ["Estudio de mercado", "Branding", "Social media", "Community management", "Sitio web", "Meta Ads", "Fotografía"],
    identidad: {
      colores: ["#0D0D0D", "#DEBB60", "#56624A", "#5B6066", "#F2EDE4"],
      tipografias: ["Medula One", "Pathway Gothic One", "Open Sans"],
      estilo: "Negro y dorado, barbería clásica"
    },
    // Logo en blanco y dorado, pensado para fondo oscuro.
    logo: "assets/clientes/la-clasica/logo.png",
    portada: "assets/clientes/la-clasica/la-clasica-herramientas.webp",
    fotos: [
      "assets/clientes/la-clasica/la-clasica-herramientas.webp",
      "assets/clientes/la-clasica/la-clasica-corte.webp",
      "assets/clientes/la-clasica/la-clasica-barberia-billar.webp",
      "assets/clientes/la-clasica/la-clasica-maquinas-doradas.webp",
      "assets/clientes/la-clasica/la-clasica-barba.webp",
      "assets/clientes/la-clasica/la-clasica-producto-rock-beard.webp",
      "assets/clientes/la-clasica/la-clasica-direccion-de-arte.webp",
      "assets/clientes/la-clasica/la-clasica-colaboracion-los-rookies.webp"
    ],
    // FALTA: dominio público del sitio (las reservas van por laclasica.booksy.com).
    web: "",
    instagram: "laclasicabarberiamx"
  },
  {
    slug: "fitz-fire",
    nombre: "Fitz Fire",
    sector: "Industria · Protección civil",
    ciudad: "Toluca",
    resumen: "Equipo contra incendios y protección civil para empresas del Valle de Toluca.",
    reto: "Hablarle a compradores de empresa con información técnica clara, en un sector donde la confianza pesa más que el precio.",
    hicimos: "Renovamos su presentación comercial y diseñamos su catálogo de productos y servicios, ordenado en cinco pilares: extintores, sistemas contra incendio, equipo de protección personal, señalética y protección civil. También construimos su presencia digital B2B con contenido técnico sobre sus equipos.",
    servicios: ["Estrategia digital", "Diseño editorial", "Social media"],
    identidad: {
      colores: ["#ED1C24", "#0C1519", "#B82528", "#E9E3DF", "#FFFFFF"],
      // FALTA: tipografías (los PDFs solo traen fuentes de sustitución).
      tipografias: [],
      estilo: "Rojo fuego sobre negro, técnico"
    },
    logo: "assets/clientes/fitz-fire/logo.png",
    portada: "assets/clientes/fitz-fire/fitz-fire-catalogo-portada.webp",
    fotos: [
      "assets/clientes/fitz-fire/fitz-fire-catalogo-portada.webp",
      "assets/clientes/fitz-fire/fitz-fire-protegemos-lo-que-mas-importa.webp",
      "assets/clientes/fitz-fire/fitz-fire-cinco-frentes.webp",
      "assets/clientes/fitz-fire/fitz-fire-equipo-de-proteccion.webp",
      "assets/clientes/fitz-fire/fitz-fire-catalogo-extintores.webp",
      "assets/clientes/fitz-fire/fitz-fire-catalogo-fichas.webp",
      "assets/clientes/fitz-fire/fitz-fire-instalacion-y-mantenimiento.webp",
      "assets/clientes/fitz-fire/fitz-fire-brigadas.webp"
    ],
    // Dominio tal como aparece en su presentación comercial.
    web: "https://fitzfire.com.mx",
    // FALTA: handle de Instagram.
    instagram: ""
  },
  {
    slug: "joanna-maruri",
    nombre: "Dra. Joanna Maruri",
    sector: "Salud · Odontología y marca personal",
    ciudad: "Metepec",
    resumen: "Marca personal de la Dra. Joanna Maruri, dentista, con una identidad propia e independiente de Dear Blanc.",
    reto: "Construir una voz propia en un giro lleno de dentistas en redes, sin repetir lo que ya comunica la cuenta de la clínica.",
    hicimos: "Desde julio de 2026 llevamos el contenido de su consultorio. Para su marca personal definimos su territorio, odontología sin miedo, con pilares de contenido, calendario mensual, una cadencia de producción realista y reglas de cumplimiento normativo.",
    servicios: ["Estrategia de marca personal", "Social media", "Community management", "Estrategia digital"],
    identidad: {
      // Paleta de la estrategia de marca personal que preparó ADN.
      colores: ["#2B2B2B", "#F2F1EC", "#7A7F73", "#FFFFFF"],
      tipografias: [],
      estilo: "Carbón, crema y salvia, editorial"
    },
    portada: "assets/clientes/joanna-maruri/joanna-maruri-posicionamiento.webp",
    fotos: [
      "assets/clientes/joanna-maruri/joanna-maruri-posicionamiento.webp",
      "assets/clientes/joanna-maruri/joanna-maruri-marca-personal.webp",
      "assets/clientes/joanna-maruri/joanna-maruri-dos-marcas-una-persona.webp",
      "assets/clientes/joanna-maruri/joanna-maruri-arquetipos.webp",
      "assets/clientes/joanna-maruri/joanna-maruri-ventajas.webp",
      "assets/clientes/joanna-maruri/joanna-maruri-confianza.webp"
    ],
    web: "",
    // FALTA: handle de Instagram.
    instagram: ""
  },
  {
    slug: "irma-aguilar",
    nombre: "Irma Aguilar Art Gallery",
    sector: "Arte · Galería",
    ciudad: "Metepec",
    resumen: "Galería de arte en Plaza Árbol de la Vida.",
    reto: "Darle a la galería una presencia digital a la altura de sus exposiciones, con más coherencia visual y más protagonismo para las obras y los artistas.",
    hicimos: "Creamos la dirección de arte de su Instagram con tres pilares, Art, Space y People. Definimos el nuevo feed, las portadas de historias destacadas y formatos de reels y stories para cada exposición. También la sumamos a colaboraciones dentro de la plaza, como el Froyoh Pass.",
    servicios: ["Dirección de arte", "Social media", "Estrategia de contenido"],
    identidad: {
      colores: ["#111111", "#F3F0E9", "#7B7260", "#352C25", "#916050"],
      // FALTA: tipografías de la marca (el logotipo es una serif sin nombre en el material).
      tipografias: [],
      estilo: "Blanco galería, serif editorial, sobrio"
    },
    logo: "assets/clientes/irma-aguilar/logo.png",
    portada: "assets/clientes/irma-aguilar/irma-aguilar-sala-principal.webp",
    fotos: [
      "assets/clientes/irma-aguilar/irma-aguilar-sala-principal.webp",
      "assets/clientes/irma-aguilar/irma-aguilar-art-space-people.webp",
      "assets/clientes/irma-aguilar/irma-aguilar-exposicion.webp",
      "assets/clientes/irma-aguilar/irma-aguilar-direccion-de-arte-instagram.webp",
      "assets/clientes/irma-aguilar/irma-aguilar-resonancias.webp",
      "assets/clientes/irma-aguilar/irma-aguilar-nuevo-feed.webp",
      "assets/clientes/irma-aguilar/irma-aguilar-objetivos-por-publicacion.webp",
      "assets/clientes/irma-aguilar/irma-aguilar-galeria-plaza-arbol-de-la-vida.webp"
    ],
    web: "",
    // FALTA: handle de Instagram.
    instagram: ""
  }
];
