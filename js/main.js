/* ADN Creativo · interacción del sitio
   Sin dependencias. Todo el movimiento usa transform/opacity y respeta
   prefers-reduced-motion. El portafolio se arma con window.CLIENTES. */
(function () {
  'use strict';

  var WA_NUMBER = '527221234567';
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ── Utilidades ─────────────────────────────────────────────────────── */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ast(cls) { return '<svg class="' + (cls || '') + '" aria-hidden="true" focusable="false"><use href="#ast"/></svg>'; }
  function icon(id, cls) { return '<svg class="' + (cls || '') + '" aria-hidden="true" focusable="false"><use href="#' + id + '"/></svg>'; }
  function waLink(text) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text); }

  /* Color: contraste WCAG para decidir texto negro o blanco sobre cada marca */
  function hexToRgb(hex) {
    var h = String(hex || '').trim().replace('#', '');
    if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(h)) return null;
    if (h.length === 3) h = h.replace(/./g, '$&$&');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function lum(rgb) {
    var c = rgb.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contrast(a, b) {
    var la = lum(hexToRgb(a)), lb = lum(hexToRgb(b));
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  }
  function textOn(bg) { return contrast(bg, '#0A0A0A') >= contrast(bg, '#FFFFFF') ? '#0A0A0A' : '#FFFFFF'; }
  function mix(fg, bg, a) {
    var f = hexToRgb(fg), b = hexToRgb(bg);
    return '#' + f.map(function (v, i) {
      var m = Math.round(v * a + b[i] * (1 - a));
      return (m < 16 ? '0' : '') + m.toString(16);
    }).join('');
  }
  /* Texto secundario: el más tenue que siga pasando 4.5:1 */
  function mutedOn(bg) {
    var t = textOn(bg);
    for (var a = 0.7; a < 1; a += 0.05) {
      var m = mix(t, bg, a);
      if (contrast(m, bg) >= 4.5) return m;
    }
    return t;
  }
  function normHex(h) {
    var rgb = hexToRgb(h);
    return rgb ? '#' + rgb.map(function (v) { return (v < 16 ? '0' : '') + v.toString(16); }).join('').toUpperCase() : null;
  }

  /* Paletas de respaldo para marcas sin colores documentados: las de ADN */
  var FALLBACKS = [
    { body: '#DCF1FE', poster: '#EFFF6D', acc: '#0A0A0A' },
    { body: '#FFFFFF', poster: '#B6C1AB', acc: '#EFFF6D' },
    { body: '#B6C1AB', poster: '#3A3A3A', acc: '#EFFF6D' },
    { body: '#EFFF6D', poster: '#FFFFFF', acc: '#0A0A0A' }
  ];

  function themeFor(c, fallbackIndex) {
    var colors = ((c.identidad && c.identidad.colores) || []).map(normHex).filter(Boolean);
    var t;
    if (colors.length) {
      var body = colors[0];
      var acc = null;
      for (var i = 1; i < colors.length; i++) { if (contrast(colors[i], body) >= 3) { acc = colors[i]; break; } }
      if (!acc) acc = colors[1] || textOn(body);
      var poster = acc;
      var posterAcc = body;
      t = { body: body, poster: poster, posterAcc: posterAcc, acc: acc, colors: colors, own: true };
    } else {
      var f = FALLBACKS[fallbackIndex % FALLBACKS.length];
      t = { body: f.body, poster: f.poster, posterAcc: f.acc, acc: f.acc, colors: [], own: false };
    }
    /* Fondos para el logotipo: el tono más claro y el más oscuro de la marca */
    var light = '#FFFFFF', dark = '#0A0A0A';
    t.colors.forEach(function (h) {
      var L = lum(hexToRgb(h));
      if (L > 0.75 && L < lum(hexToRgb(light)) + 1 && (light === '#FFFFFF' || L > lum(hexToRgb(light)))) light = h;
      if (contrast(h, '#FFFFFF') >= 7 && (dark === '#0A0A0A' || L < lum(hexToRgb(dark)))) dark = h;
    });
    t.tileLight = light; t.tileDark = dark;
    t.text = textOn(t.body);
    t.muted = mutedOn(t.body);
    t.posterText = textOn(t.poster);
    return t;
  }
  function themeVars(t) {
    return '--b1:' + t.body + ';--b2:' + t.acc + ';--bt:' + t.text + ';--bm:' + t.muted + ';';
  }

  /* Tipografías: "TAN St Canard (logotipo)" → nombre + rol */
  function parseFont(s) {
    var m = String(s || '').match(/^\s*([^()]+?)\s*(?:\(([^)]*)\))?\s*$/);
    return m ? { name: m[1], role: m[2] || '' } : null;
  }
  function genericFor(name) {
    if (/script|hand|brush/i.test(name)) return 'cursive';
    return /serif|garamond|canard|playfair|bodoni|didot|times|lora|cormorant|baskerville|caslon|libre|crimson/i.test(name) && !/sans/i.test(name) ? 'serif' : 'sans-serif';
  }
  var loadedFonts = {};
  function loadGoogleFont(name) {
    var clean = name.replace(/[^A-Za-z0-9 ]/g, '').trim();
    if (!clean || loadedFonts[clean] || /^montserrat$/i.test(clean)) return;
    loadedFonts[clean] = true;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=' + clean.replace(/ /g, '+') + '&display=swap';
    document.head.appendChild(l);
  }

  function igInfo(v) {
    if (!v) return null;
    v = String(v).trim();
    var handle = v.replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/^@/, '').replace(/[/?#].*$/, '');
    if (!handle) return null;
    return { url: 'https://www.instagram.com/' + handle, label: '@' + handle };
  }
  function webInfo(v) {
    if (!v) return null;
    var url = /^https?:\/\//i.test(v) ? v : 'https://' + v;
    var label = url.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
    return { url: url, label: label };
  }
  function humanize(path) {
    var f = String(path).split('/').pop().replace(/@\dx/, '').replace(/\.[a-z0-9]+$/i, '');
    f = f.replace(/[-_]+/g, ' ').trim();
    return f.charAt(0).toUpperCase() + f.slice(1);
  }

  /* ── Header, menú y navegación ──────────────────────────────────────── */
  var header = $('[data-header]');
  var menuBtn = $('[data-menu-btn]');
  var mobileMenu = $('[data-mobile-menu]');
  var waFloat = $('.wa-float');
  var menuOpen = false;

  function setMenu(open) {
    menuOpen = open;
    menuBtn.setAttribute('aria-expanded', String(open));
    $('.menu-btn__label', menuBtn).textContent = open ? 'Cerrar' : 'Menú';
    if (open) {
      mobileMenu.hidden = false;
      requestAnimationFrame(function () { mobileMenu.classList.add('is-open'); });
      root.style.overflow = 'hidden';
      header.classList.remove('is-hidden');
      header.classList.add('is-solid');
      var first = $('a', mobileMenu);
      if (first) first.focus();
    } else {
      mobileMenu.classList.remove('is-open');
      mobileMenu.hidden = true;
      root.style.overflow = '';
      onScroll();
    }
  }
  menuBtn.addEventListener('click', function () { setMenu(!menuOpen); });
  mobileMenu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (!menuOpen) return;
    if (e.key === 'Escape') { setMenu(false); menuBtn.focus(); }
    if (e.key === 'Tab') trapFocus(e, [menuBtn].concat($$('a', mobileMenu)));
  });
  window.addEventListener('resize', function () { if (menuOpen && window.innerWidth >= 1024) setMenu(false); });

  var lastY = window.scrollY;
  var ticking = false;
  var heroAst = $('[data-parallax]');
  var hero = $('.hero');
  function onScroll() {
    var y = window.scrollY;
    if (!menuOpen) {
      header.classList.toggle('is-solid', y > 24);
      if (y > 480 && y > lastY + 4) header.classList.add('is-hidden');
      else if (y < lastY - 4 || y < 480) header.classList.remove('is-hidden');
    }
    if (heroAst && !reduceMotion.matches && y < hero.offsetHeight) {
      heroAst.style.transform = 'translate3d(0,' + (y * 0.18).toFixed(1) + 'px,0)';
    }
    lastY = y;
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* Enlace activo del menú */
  var navLinks = $$('.nav__list a');
  if ('IntersectionObserver' in window) {
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.setAttribute('aria-current', a.getAttribute('href') === '#' + en.target.id ? 'true' : 'false');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { secObs.observe(s); });

    /* El botón flotante se esconde en el hero y en contacto */
    var hidingSections = $$('.hero, .contact, .site-footer');
    var visibleHiders = new Set();
    var waObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) visibleHiders.add(en.target); else visibleHiders.delete(en.target);
      });
      waFloat.classList.toggle('is-hidden', visibleHiders.size > 0);
    }, { threshold: 0.15 });
    hidingSections.forEach(function (s) { waObs.observe(s); });
  }

  /* ── Revelado ───────────────────────────────────────────────────────── */
  var revealObs = null;
  if ('IntersectionObserver' in window) {
    revealObs = new IntersectionObserver(function (entries) {
      var batch = entries.filter(function (en) { return en.isIntersecting; });
      batch.forEach(function (en, i) {
        en.target.style.setProperty('--d', Math.min(i * 0.08, 0.4) + 's');
        en.target.classList.add('is-in');
        revealObs.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  }
  function observeReveals(ctx) {
    $$('.reveal', ctx).forEach(function (el) {
      if (revealObs) revealObs.observe(el); else el.classList.add('is-in');
    });
  }
  observeReveals(document);

  function markLoaded() { root.classList.add('is-loaded'); }
  if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise(function (r) { setTimeout(r, 900); })]).then(function () {
      requestAnimationFrame(markLoaded);
    });
  } else { setTimeout(markLoaded, 100); }

  /* ── Focus trap genérico ────────────────────────────────────────────── */
  function trapFocus(e, list) {
    var items = list.filter(function (el) { return el && !el.disabled && el.offsetParent !== null; });
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    else if (items.indexOf(document.activeElement) === -1) { e.preventDefault(); first.focus(); }
  }

  /* ── Portafolio ─────────────────────────────────────────────────────── */
  var grid = $('[data-portfolio]');
  var clientes = Array.isArray(window.CLIENTES) ? window.CLIENTES.filter(function (c) { return c && c.nombre; }) : [];
  var SPANS = [7, 5, 5, 7, 4, 4, 4, 6, 6];
  var themes = [];

  function posterHTML(c, t, cls) {
    var bands = t.colors.length ? '<div class="poster__bands" aria-hidden="true">' + t.colors.map(function (h) { return '<span style="background:' + h + '"></span>'; }).join('') + '</div>' : '';
    return '<div class="poster ' + (cls || '') + '" style="--p-bg:' + t.poster + ';--p-fg:' + t.posterText + ';--p-acc:' + t.posterAcc + '">' +
      bands + ast('poster__ast') +
      (c.logo ? logoTileHTML(c, t, 'poster__logo') : '<span class="poster__mono" aria-hidden="true">' + esc(monogram(c.nombre)) + '</span>') + '</div>';
  }
  /* Inicial para la portada sin foto: "La Clásica" → C, "Dra. Joanna Maruri" → J */
  function monogram(name) {
    var n = String(name).replace(/^(dra?|dr|lic|arq|ing)\.?\s+/i, '').replace(/^(la|el|los|las|the)\s+/i, '');
    var m = n.match(/[A-Za-zÁÉÍÓÚÑáéíóúñ0-9]/);
    return m ? m[0].toUpperCase() : '';
  }

  /* Logotipo del cliente sobre una placa. El tono del archivo se mide al
     cargar: logos claros (ej. La Clásica) van sobre el color más oscuro de
     la marca; los oscuros, sobre el más claro. */
  function logoTileHTML(c, t, cls, alt) {
    if (!c.logo) return '';
    return '<span class="logo-tile ' + (cls || '') + '" style="--lt:' + t.tileLight + '" data-dark="' + t.tileDark + '" data-logo-tile>' +
      '<img src="' + esc(c.logo) + '" alt="' + esc(alt || '') + '" decoding="async"></span>';
  }
  var logoTone = {};
  function toneOf(img) {
    var src = img.currentSrc || img.src;
    if (logoTone[src]) return logoTone[src];
    var tone = 'dark';
    try {
      var w = 64, ratio = img.naturalWidth && img.naturalHeight ? img.naturalHeight / img.naturalWidth : 1;
      var h = Math.max(1, Math.round(w * ratio));
      var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      var ctx = cv.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      var d = ctx.getImageData(0, 0, w, h).data, sum = 0, n = 0;
      for (var i = 0; i < d.length; i += 4) {
        if (d[i + 3] > 140) { sum += lum([d[i], d[i + 1], d[i + 2]]); n++; }
      }
      if (n && sum / n > 0.5) tone = 'light';
    } catch (e) { /* SVG en algunos Safari ensucia el canvas: se asume logo oscuro */ }
    logoTone[src] = tone;
    return tone;
  }
  function wireLogos(ctx) {
    $$('[data-logo-tile] img', ctx).forEach(function (img) {
      var tile = img.parentNode;
      function ready() {
        if (toneOf(img) === 'light') tile.style.setProperty('--lt', tile.getAttribute('data-dark'));
        tile.classList.add('is-ready');
      }
      function fail() { tile.remove(); }
      if (img.complete) { if (img.naturalWidth || /\.svg(\?|$)/i.test(img.src)) ready(); else fail(); }
      else { img.addEventListener('load', ready); img.addEventListener('error', fail); }
    });
  }

  function coverOf(c) {
    if (c.portada) return c.portada;
    if (c.fotos && c.fotos.length) return c.fotos[0];
    return '';
  }

  function cardHTML(c, i) {
    var t = themes[i];
    var span = SPANS[i % SPANS.length];
    var cover = coverOf(c);
    var fonts = ((c.identidad && c.identidad.tipografias) || []).map(parseFont).filter(Boolean);
    var services = (c.servicios || []).filter(Boolean);
    var sw = t.own ? '<div class="case__swatches" aria-hidden="true">' + t.colors.slice(0, 6).map(function (h) { return '<span style="--c:' + h + '"></span>'; }).join('') + '</div>' : '';
    var meta = [c.sector, c.ciudad].filter(Boolean).join(' · ');
    var tags = services.slice(0, 3).join(' · ') + (services.length > 3 ? ' +' + (services.length - 3) : '');
    var media = cover
      ? '<img src="' + esc(cover) + '" alt="" loading="' + (i < 2 ? 'eager' : 'lazy') + '" decoding="async" data-loading>' + ''
      : posterHTML(c, t);
    var dark = contrast(t.body, '#0A0A0A') < 1.6 ? ' case--dark' : '';
    return '<article class="case reveal' + (span <= 4 ? ' case--s' : '') + dark + '" style="--span:' + span + ';' + themeVars(t) + '" data-slug="' + esc(c.slug) + '">' +
      '<a class="case__link" href="#caso-' + esc(c.slug) + '" data-case="' + i + '" aria-haspopup="dialog">' +
        '<div class="case__media"' + (cover ? ' data-poster-src="' + i + '"' : '') + '>' +
          '<span class="case__index" aria-hidden="true">' + pad(i + 1) + '</span>' + media +
        '</div>' +
        '<div class="case__body">' + sw + logoTileHTML(c, t, 'case__logo') +
          (meta ? '<p class="case__meta">' + esc(meta) + '</p>' : '') +
          '<h3 class="case__name">' + esc(c.nombre) + '</h3>' +
          (c.resumen ? '<p class="case__summary">' + esc(c.resumen) + '</p>' : '') +
          (fonts.length ? '<p class="case__type">Tipografía: <b>' + fonts.map(function (f) { return esc(f.name); }).join(' · ') + '</b></p>' : '') +
          '<div class="case__foot">' +
            '<p class="case__tags">' + esc(tags) + '</p>' +
            '<span class="case__cta"><span>Ver caso</span>' + ast() + '</span>' +
          '</div>' +
        '</div>' +
      '</a></article>';
  }

  function renderPortfolio() {
    if (!grid) return;
    if (!clientes.length) {
      grid.innerHTML = '<p class="work__noscript">Estamos preparando los casos. Mientras tanto, pídenos ejemplos por WhatsApp.</p>';
      return;
    }
    var fb = 0;
    themes = clientes.map(function (c) {
      var has = c.identidad && c.identidad.colores && c.identidad.colores.some(function (h) { return !!hexToRgb(h); });
      return themeFor(c, has ? 0 : fb++);
    });
    grid.innerHTML = clientes.map(cardHTML).join('');

    /* Imágenes: aparecen al cargar; si fallan, portada tipográfica con la paleta */
    $$('.case__media img', grid).forEach(function (img) {
      var media = img.parentNode;
      var idx = +media.getAttribute('data-poster-src');
      function done() {
        img.removeAttribute('data-loading');
        /* En teléfono la tarjeta toma la proporción real de la portada (1:1 a 1.9:1) */
        if (img.naturalWidth && img.naturalHeight) {
          var r = Math.min(1.9, Math.max(1, img.naturalWidth / img.naturalHeight));
          media.style.setProperty('--ar', r.toFixed(3));
        }
      }
      function fail() { img.remove(); media.insertAdjacentHTML('beforeend', posterHTML(clientes[idx], themes[idx])); wireLogos(media); }
      if (img.complete && img.naturalWidth) done();
      else if (img.complete) fail();
      else { img.addEventListener('load', done); img.addEventListener('error', fail); }
    });

    wireLogos(grid);

    grid.addEventListener('click', function (e) {
      var a = e.target.closest('[data-case]');
      if (!a) return;
      e.preventDefault();
      openCase(+a.getAttribute('data-case'), { trigger: a, push: true });
    });
    observeReveals(grid);
  }

  /* ── Caso de estudio (dialog) ───────────────────────────────────────── */
  var modal = $('[data-case-modal]');
  var mBody = $('[data-cm-body]');
  var mCount = $('[data-cm-count]');
  var current = -1;
  var lastTrigger = null;

  function caseHTML(c, i) {
    var t = themes[i];
    var id = c.identidad || {};
    var fonts = (id.tipografias || []).map(parseFont).filter(Boolean);
    var services = (c.servicios || []).filter(Boolean);
    var cover = coverOf(c);
    var ig = igInfo(c.instagram);
    var web = webInfo(c.web);
    var meta = [c.sector, c.ciudad].filter(Boolean).join(' · ');

    var seen = {};
    if (cover) seen[cover] = true;
    var gallery = (c.fotos || []).filter(function (f) {
      if (!f || seen[f]) return false;
      seen[f] = true; return true;
    });

    fonts.forEach(function (f) { loadGoogleFont(f.name); });

    var links = '';
    if (web) links += '<a class="cs-link" href="' + esc(web.url) + '" target="_blank" rel="noopener">' + esc(web.label) + icon('i-out') + '<span class="sr-only"> (se abre en otra pestaña)</span></a>';
    if (ig) links += '<a class="cs-link" href="' + esc(ig.url) + '" target="_blank" rel="noopener">' + icon('i-ig') + esc(ig.label) + '<span class="sr-only"> en Instagram (se abre en otra pestaña)</span></a>';

    var h = '';
    h += '<header class="cs-hero">' + ast('cs-hero__ast') +
      '<div class="cs-hero__inner">' +
        logoTileHTML(c, t, 'cs-logo', 'Logotipo de ' + c.nombre) +
        (meta ? '<p class="cs-hero__meta">' + esc(meta) + '</p>' : '') +
        '<h2 class="cs-hero__name" id="cm-title" tabindex="-1">' + esc(c.nombre) + '</h2>' +
        (c.resumen ? '<p class="cs-hero__summary">' + esc(c.resumen) + '</p>' : '') +
        (links ? '<div class="cs-hero__links">' + links + '</div>' : '') +
      '</div></header>';

    h += '<div class="cs-cover">' + (cover
      ? '<img src="' + esc(cover) + '" alt="' + esc(c.nombre) + ', imagen principal del caso" decoding="async" data-cs-cover>'
      : posterHTML(c, t)) + '</div>';

    if (c.reto || c.hicimos) {
      h += '<section class="cs-section" aria-label="Reto y solución"><div class="cs-story">' +
        (c.reto ? '<div><h3>' + ast() + 'El reto</h3><p>' + esc(c.reto) + '</p></div>' : '') +
        (c.hicimos ? '<div><h3>' + ast() + 'Lo que hicimos</h3><p>' + esc(c.hicimos) + '</p></div>' : '') +
        '</div></section>';
    }

    if (services.length) {
      h += '<section class="cs-section" aria-labelledby="cs-srv"><h3 id="cs-srv">' + ast() + 'Servicios</h3><ul class="cs-services">' +
        services.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></section>';
    }

    if (t.colors.length || fonts.length || id.estilo) {
      h += '<section class="cs-section" aria-labelledby="cs-id"><h3 id="cs-id">' + ast() + 'Identidad de ' + esc(c.nombre) + '</h3><div class="cs-identity">';
      h += '<div>';
      if (t.colors.length) {
        h += '<p class="sr-only">Paleta de color. Toca un color para copiar su código.</p><div class="cs-palette">' + t.colors.map(function (hex) {
          var rgb = hexToRgb(hex);
          return '<button type="button" class="swatch" data-hex="' + hex + '" style="--c:' + hex + ';--t:' + textOn(hex) + '" aria-label="Copiar color ' + hex + '">' +
            '<span>' + hex + '</span><small>RGB ' + rgb.join(' · ') + '</small></button>';
        }).join('') + '</div>';
      }
      if (id.estilo) h += '<p class="cs-style"><b>Estilo</b>' + esc(id.estilo) + '</p>';
      h += '</div>';
      if (fonts.length) {
        h += '<ul class="cs-type" aria-label="Tipografías">' + fonts.map(function (f) {
          return '<li><span class="cs-type__aa" aria-hidden="true" style="font-family:\'' + esc(f.name.replace(/'/g, '')) + '\',' + genericFor(f.name) + '">Aa</span>' +
            '<span><span class="cs-type__name">' + esc(f.name) + '</span>' + (f.role ? '<span class="cs-type__role">' + esc(f.role.charAt(0).toUpperCase() + f.role.slice(1)) + '</span>' : '') + '</span></li>';
        }).join('') + '</ul>';
      }
      h += '</div><p class="sr-only" aria-live="polite" data-copy-status></p></section>';
    }

    if (gallery.length) {
      h += '<section class="cs-section" aria-labelledby="cs-gal"><h3 id="cs-gal">' + ast() + 'Galería</h3><div class="cs-gallery" data-gallery>' +
        gallery.map(function (f) {
          return '<figure><img src="' + esc(f) + '" alt="' + esc(c.nombre + ': ' + humanize(f)) + '" loading="lazy" decoding="async"></figure>';
        }).join('') + '</div></section>';
    }

    h += '<div class="cs-cta"><p>¿Tu marca sigue? Cuéntanos de ella.</p>' +
      '<a class="btn btn--yellow" href="' + esc(waLink('Hola ADN Creativo, vi el caso de ' + c.nombre + ' y me gustaría platicar sobre mi marca.')) + '" target="_blank" rel="noopener">' + icon('i-wa') + 'Escríbenos por WhatsApp</a></div>';
    return h;
  }

  function wireCaseMedia() {
    var coverImg = $('[data-cs-cover]', mBody);
    if (coverImg) coverImg.addEventListener('error', function () {
      var holder = coverImg.parentNode;
      holder.innerHTML = posterHTML(clientes[current], themes[current]);
      wireLogos(holder);
    });
    var gal = $('[data-gallery]', mBody);
    if (gal) {
      layoutGallery(gal);
      $$('img', gal).forEach(function (img) {
        img.addEventListener('error', function () {
          img.closest('figure').remove();
          if (!gal.children.length) gal.closest('.cs-section').remove();
          else layoutGallery(gal);
        });
      });
    }
    $$('.swatch', mBody).forEach(function (b) {
      b.addEventListener('click', function () {
        var hex = b.getAttribute('data-hex');
        var status = $('[data-copy-status]', mBody);
        var ok = function () { if (status) status.textContent = 'Copiado ' + hex; b.querySelector('small').textContent = 'Copiado'; setTimeout(function () { var rgb = hexToRgb(hex); b.querySelector('small').textContent = 'RGB ' + rgb.join(' · '); }, 1400); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(hex).then(ok, function () {});
      });
    });
  }

  /* Retícula de galería que siempre llena filas completas, con 1 a n fotos */
  function layoutGallery(gal) {
    var figs = $$('figure', gal);
    var n = figs.length;
    gal.className = 'cs-gallery cs-gallery--n' + Math.min(n, 3);
    if (n === 2) gal.className = 'cs-gallery cs-gallery--n2';
    figs.forEach(function (f) { f.className = ''; });
    if (n < 3) return;
    if (n % 2 === 1) figs[0].classList.add('g-mfull');
    if (n % 3 === 0) figs[0].classList.add('g-big');
    else if (n % 3 === 2) figs[0].classList.add('g-wide');
    else figs[0].classList.add('g-full');
  }

  function renderCase(i) {
    current = (i + clientes.length) % clientes.length;
    var c = clientes[current];
    var t = themes[current];
    modal.setAttribute('style', themeVars(t));
    mBody.innerHTML = caseHTML(c, current);
    mBody.scrollTop = 0;
    mCount.textContent = 'Caso ' + pad(current + 1) + ' / ' + pad(clientes.length);
    wireCaseMedia();
    wireLogos(mBody);
  }

  function openCase(i, opts) {
    opts = opts || {};
    if (!modal || !clientes[i]) return;
    lastTrigger = opts.trigger || lastTrigger;
    renderCase(i);
    if (opts.push) history.pushState({ caso: clientes[current].slug }, '', '#caso-' + clientes[current].slug);
    if (!modal.open) {
      if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
      root.style.overflow = 'hidden';
    }
    var closeBtn = $('[data-cm-close]', modal);
    if (closeBtn) closeBtn.focus();
  }

  function finishClose() {
    if (!modal.open) return;
    var done = function () {
      modal.classList.remove('is-closing');
      if (typeof modal.close === 'function') modal.close(); else modal.removeAttribute('open');
      root.style.overflow = '';
      var target = lastTrigger || $('[data-case="' + current + '"]');
      if (target) target.focus({ preventScroll: true });
    };
    if (reduceMotion.matches) return done();
    modal.classList.add('is-closing');
    setTimeout(done, 280);
  }

  function closeCase() {
    if (history.state && history.state.caso) history.back();
    else {
      finishClose();
      if (/^#caso-/.test(location.hash)) history.replaceState(null, '', '#portafolio');
    }
  }

  function step(dir) {
    renderCase(current + dir);
    history.replaceState(history.state && history.state.caso ? { caso: clientes[current].slug } : null, '', '#caso-' + clientes[current].slug);
    lastTrigger = $('[data-case="' + current + '"]');
  }

  function slugFromHash() {
    var m = location.hash.match(/^#caso-(.+)$/);
    if (!m) return -1;
    var slug = decodeURIComponent(m[1]);
    for (var i = 0; i < clientes.length; i++) if (clientes[i].slug === slug) return i;
    return -1;
  }

  if (modal) {
    $('[data-cm-close]', modal).addEventListener('click', closeCase);
    $('[data-cm-prev]', modal).addEventListener('click', function () { step(-1); });
    $('[data-cm-next]', modal).addEventListener('click', function () { step(1); });
    modal.addEventListener('cancel', function (e) { e.preventDefault(); closeCase(); });
    modal.addEventListener('click', function (e) { if (e.target === modal) closeCase(); });
    modal.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); closeCase(); return; }
      if (e.key === 'Tab') trapFocus(e, $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', modal));
      if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
        if (document.activeElement && document.activeElement.classList.contains('swatch')) return;
        step(e.key === 'ArrowRight' ? 1 : -1);
      }
    });
    window.addEventListener('popstate', function () {
      var i = slugFromHash();
      if (i > -1) openCase(i, {});
      else finishClose();
    });
  }

  renderPortfolio();
  var initial = slugFromHash();
  if (initial > -1) {
    lastTrigger = $('[data-case="' + initial + '"]');
    openCase(initial, {});
  }

  /* ── Formulario → WhatsApp ──────────────────────────────────────────── */
  var form = $('[data-wa-form]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nombre = form.nombre.value.trim();
      var marca = form.marca.value.trim();
      var tel = form.tel.value.trim();
      var paquete = form.paquete.value;
      var msg = form.text.value.trim();
      var invalid = [];
      [[form.nombre, nombre, 'e-nombre'], [form.text, msg, 'e-msg']].forEach(function (f) {
        var err = document.getElementById(f[2]);
        var bad = !f[1];
        f[0].setAttribute('aria-invalid', bad ? 'true' : 'false');
        err.hidden = !bad;
        if (bad) invalid.push(f[0]);
      });
      if (invalid.length) { invalid[0].focus(); return; }

      var lines = ['Hola ADN Creativo, soy ' + nombre + (marca ? ' de ' + marca : '') + '.'];
      lines.push(paquete ? 'Me interesa: ' + paquete + '.' : 'Quiero orientación sobre qué me conviene.');
      lines.push('', msg);
      if (tel) lines.push('', 'Mi teléfono: ' + tel);
      var url = waLink(lines.join('\n'));
      var w = window.open(url, '_blank');
      if (w) w.opener = null; else location.href = url;
    });
    ['nombre', 'text'].forEach(function (n) {
      form[n].addEventListener('input', function () {
        if (form[n].getAttribute('aria-invalid') === 'true' && form[n].value.trim()) {
          form[n].setAttribute('aria-invalid', 'false');
          document.getElementById(n === 'nombre' ? 'e-nombre' : 'e-msg').hidden = true;
        }
      });
    });
  }
})();
