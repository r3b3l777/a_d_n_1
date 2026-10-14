/* Eventos, inauguraciones, activaciones y colaboraciones de ADN Creativo.
   El sitio se arma solo con estos datos: el orden en pantalla es por fecha,
   del más reciente al más antiguo, y los que no tienen fecha van al final.

   Campos:
   - slug: identificador único (se usa en la URL #evento-slug).
   - titulo, resumen: texto visible. Sin cifras inventadas.
   - cliente: slug de window.CLIENTES. Toma su logotipo y colores.
   - aliados (opcional): otros slugs de CLIENTES que participaron. El evento
     también aparece en el caso de cada aliado.
   - tipo: "Inauguración" | "Activación" | "Evento" | "Colaboración".
   - fecha: "AAAA-MM-DD", "AAAA-MM" o "" si no está confirmada.
   - lugar: texto libre, puede ir vacío.
   - portada: imagen principal (si falta, se usa la primera de fotos; si no
     hay ninguna, una portada con los colores de la marca).
   - fotos: rutas en orden. También acepta { src, alt } por foto. */

window.EVENTOS = [
  {
    slug: "gran-apertura-dear-blanc",
    titulo: "Gran apertura de Dear Blanc Dental Studio",
    cliente: "dear-blanc",
    tipo: "Inauguración",
    // Fecha de la invitación final. Los planes previos manejaban el 16 y luego el 28 de agosto.
    fecha: "2026-09-11",
    lugar: "Sanatorio Venecia, Av. Tecnológico, Metepec",
    resumen: "Planeamos la campaña de expectativa de la apertura y diseñamos la invitación a la gran inauguración, con una versión personalizada para cada invitado y otra para redes.",
    portada: "assets/eventos/gran-apertura-dear-blanc/invitacion-redes.webp",
    fotos: [
      "assets/eventos/gran-apertura-dear-blanc/invitacion-redes.webp",
      "assets/clientes/dear-blanc/dear-blanc-invitacion-gran-apertura.webp",
      "assets/eventos/gran-apertura-dear-blanc/invitacion-personalizada-vino.webp",
      "assets/clientes/dear-blanc/dear-blanc-post-expectativa.webp"
    ]
  },
  {
    slug: "froyoh-pass-exposicion-de-arte",
    titulo: "Froyoh Pass para la exposición de arte",
    cliente: "froyoh",
    aliados: ["irma-aguilar"],
    tipo: "Colaboración",
    fecha: "2026-05-07",
    lugar: "Irma Aguilar Art Gallery, Plaza Árbol de la Vida",
    resumen: "Diseñamos el Froyoh Pass, un vale con descuento en un helado para quienes visitaron la exposición de Irma Aguilar Art Gallery. Dos negocios de la misma plaza se mandan visitas entre sí.",
    portada: "assets/clientes/froyoh/froyoh-pass-exposicion-de-arte.webp",
    fotos: [
      "assets/clientes/froyoh/froyoh-pass-exposicion-de-arte.webp"
    ]
  },
  {
    slug: "dia-del-nino-froyoh",
    titulo: "Día del Niño con Froyoh",
    cliente: "froyoh",
    aliados: ["plaza-arbol-de-la-vida"],
    tipo: "Activación",
    fecha: "2026-04-30",
    lugar: "Plaza Árbol de la Vida, Metepec",
    resumen: "Con el patrocinio de Grupo Tollocan, Froyoh regaló helados a los niños en el Día del Niño de la plaza. Diseñamos el voucher y la campaña en Instagram de la semana previa, y cubrimos el día con fotografía.",
    // FALTA: fotos del día (el levantamiento fotográfico no está en el material local).
    portada: "",
    fotos: []
  },
  {
    slug: "los-rookies-la-clasica",
    titulo: "Los Rookies en La Clásica",
    cliente: "la-clasica",
    tipo: "Colaboración",
    // FALTA: fecha de grabación (el plan es de junio de 2026, sin día confirmado).
    fecha: "",
    lugar: "La Clásica Barbería, Plaza Árbol de la Vida",
    resumen: "Planeamos con el podcast Los Rookies una grabación dentro de la barbería, promociones cruzadas entre las dos comunidades y una rifa digital. Nosotros hicimos las portadas y los materiales para redes.",
    portada: "assets/clientes/la-clasica/la-clasica-colaboracion-los-rookies.webp",
    fotos: [
      "assets/clientes/la-clasica/la-clasica-colaboracion-los-rookies.webp"
    ]
  },
  {
    slug: "cumpleanos-roller-shape",
    titulo: "Cumpleaños privado en Roller Shape Studio",
    cliente: "roller-shape",
    tipo: "Evento",
    // FALTA: fecha del evento (las fotos no traen una fecha confiable).
    fecha: "",
    lugar: "Roller Shape Studio, Metepec",
    resumen: "Fotografiamos un cumpleaños privado dentro del estudio: el montaje en rosa, la mesa de bocadillos y el pastel con la marca. Esas fotos hoy presentan sus eventos privados en el sitio web.",
    portada: "assets/eventos/cumpleanos-roller-shape/pastel.webp",
    fotos: [
      "assets/eventos/cumpleanos-roller-shape/pastel.webp",
      "assets/eventos/cumpleanos-roller-shape/montaje.webp",
      "assets/eventos/cumpleanos-roller-shape/letrero.webp",
      "assets/eventos/cumpleanos-roller-shape/bocadillos.webp",
      "assets/eventos/cumpleanos-roller-shape/mesa-de-postres.webp"
    ]
  },
  {
    slug: "gran-apertura-roller-shape",
    titulo: "Gran apertura de Roller Shape Studio",
    cliente: "roller-shape",
    tipo: "Inauguración",
    fecha: "2025-07-25",
    lugar: "Plaza Árbol de la Vida, Metepec",
    resumen: "Diseñamos la invitación a la gran apertura del estudio en dos versiones: una para amigos y familia en la mañana y otra para el público al mediodía, con código de vestimenta deportivo.",
    portada: "assets/clientes/roller-shape/roller-shape-invitacion-gran-apertura.webp",
    fotos: [
      "assets/clientes/roller-shape/roller-shape-invitacion-gran-apertura.webp",
      "assets/eventos/gran-apertura-roller-shape/invitacion-family-and-friends.webp"
    ]
  },
  {
    slug: "inauguracion-plaza-arbol-de-la-vida",
    titulo: "Inauguración de Plaza Árbol de la Vida",
    cliente: "plaza-arbol-de-la-vida",
    aliados: ["irma-aguilar"],
    tipo: "Inauguración",
    fecha: "2025-03-19",
    lugar: "Calle Adolfo López Mateos 2330, Metepec",
    resumen: "Organizamos la inauguración de la plaza: corte de listón, recorrido por los locales, cóctel en la planta alta y la exposición Resonancias en la galería de Irma Aguilar. También diseñamos la invitación y llevamos la cobertura en redes.",
    portada: "assets/eventos/inauguracion-plaza-arbol-de-la-vida/corte-de-liston.webp",
    fotos: [
      "assets/eventos/inauguracion-plaza-arbol-de-la-vida/corte-de-liston.webp",
      "assets/eventos/inauguracion-plaza-arbol-de-la-vida/invitacion.webp",
      "assets/eventos/inauguracion-plaza-arbol-de-la-vida/vestibulo-invitados.webp",
      "assets/eventos/inauguracion-plaza-arbol-de-la-vida/palabras-de-bienvenida.webp",
      "assets/eventos/inauguracion-plaza-arbol-de-la-vida/coctel-planta-alta.webp",
      "assets/eventos/inauguracion-plaza-arbol-de-la-vida/galeria-resonancias.webp",
      "assets/eventos/inauguracion-plaza-arbol-de-la-vida/obra-en-galeria.webp",
      "assets/eventos/inauguracion-plaza-arbol-de-la-vida/recorrido-galeria.webp",
      "assets/eventos/inauguracion-plaza-arbol-de-la-vida/terraza-de-noche.webp",
      "assets/eventos/inauguracion-plaza-arbol-de-la-vida/dj-y-proyeccion.webp"
    ]
  }
];
