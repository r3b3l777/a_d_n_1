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

    var evs = eventsFor(c.slug);
    if (evs.length) {
      h += '<section class="cs-section" aria-labelledby="cs-ev"><h3 id="cs-ev">' + ast() + 'Eventos</h3><ul class="cs-events">' +
        evs.map(function (k) {
          var e = eventos[k];
          var meta = [e.tipo, fmtFecha(e.fecha)].filter(Boolean).join(' · ');
          return '<li><a class="cs-event" href="#evento-' + esc(e.slug) + '" data-open-event="' + k + '" aria-haspopup="dialog">' +
            (meta ? '<span class="cs-event__meta">' + esc(meta) + '</span>' : '') +
            '<span class="cs-event__title">' + esc(e.titulo) + '</span>' + icon('i-arrow', 'cs-event__arrow') + '</a></li>';
        }).join('') + '</ul></section>';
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
      /* Al volver de un evento abierto desde el caso, el caso ya está en pantalla */
      if (i > -1) { if (!(modal.open && i === current)) openCase(i, {}); }
      else if (!/^#evento-/.test(location.hash)) finishClose();
    });
  }

  /* ── Eventos ────────────────────────────────────────────────────────── */
  /* Se arman con window.EVENTOS. Orden: fecha más reciente primero; sin fecha, al final. */
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  function fmtFecha(f) {
    var m = String(f || '').match(/^(\d{4})-(\d{2})(?:-(\d{2}))?$/);
    if (!m || +m[2] < 1 || +m[2] > 12) return '';
    var mes = MESES[+m[2] - 1];
    return m[3] ? (+m[3]) + ' de ' + mes + ' de ' + m[1] : mes.charAt(0).toUpperCase() + mes.slice(1) + ' de ' + m[1];
  }
  var eventos = (Array.isArray(window.EVENTOS) ? window.EVENTOS : [])
    .filter(function (e) { return e && e.slug && e.titulo; })
    .map(function (e, i) { e._i = i; e.fecha = fmtFecha(e.fecha) ? e.fecha : ''; return e; })
    .sort(function (a, b) {
      if (!a.fecha || !b.fecha) return (a.fecha ? -1 : b.fecha ? 1 : 0) || a._i - b._i;
      return a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : a._i - b._i;
    });

  function clientIdx(slug) {
    for (var i = 0; i < clientes.length; i++) if (clientes[i].slug === slug) return i;
    return -1;
  }
  function evClient(e) {
    var i = clientIdx(e.cliente);
    return i > -1 && themes[i] ? { c: clientes[i], t: themes[i], i: i } : { c: { nombre: '', slug: '' }, t: themeFor({}, 0), i: -1 };
  }
  /* Portada + fotos sin repetir; cada foto puede ser ruta o { src, alt } */
  function evPhotos(e) {
    var seen = {}, out = [];
    [e.portada].concat(e.fotos || []).forEach(function (f) {
      var src = typeof f === 'string' ? f : (f && f.src) || '';
      if (!src || seen[src]) return;
      seen[src] = true;
      out.push({ src: src, alt: (f && f.alt) || '' });
    });
    return out;
  }
  function eventsFor(slug) {
    var out = [];
    eventos.forEach(function (e, k) {
      if (e.cliente === slug || (e.aliados || []).indexOf(slug) > -1) out.push(k);
    });
    return out;
  }
  function fotosLabel(n) { return n + (n === 1 ? ' foto' : ' fotos'); }

  var evGrid = $('[data-events]');

  function evCardHTML(e, k) {
    var x = evClient(e), t = x.t;
    var ph = evPhotos(e);
    var fecha = fmtFecha(e.fecha);
    var bands = '<div class="ev__bands" aria-hidden="true">' + (t.colors.length ? t.colors : [t.body, t.acc]).map(function (h) { return '<span style="background:' + h + '"></span>'; }).join('') + '</div>';
    var media = ph.length
      ? '<img src="' + esc(ph[0].src) + '" alt="" loading="lazy" decoding="async" data-loading>'
      : posterHTML(x.c, t);
    return '<article class="ev reveal" data-slug="' + esc(e.slug) + '">' +
      '<a class="ev__link" href="#evento-' + esc(e.slug) + '" data-event="' + k + '" aria-haspopup="dialog">' +
        '<div class="ev__media" data-ev-media="' + k + '" style="--ev-bg:' + t.body + '">' + media +
          (ph.length > 1 ? '<span class="ev__count">' + fotosLabel(ph.length) + '</span>' : '') +
        '</div>' + bands +
        '<div class="ev__body">' +
          (e.tipo ? '<span class="ev__tipo">' + esc(e.tipo) + '</span>' : '') +
          '<div class="ev__brand">' + logoTileHTML(x.c, t, 'ev__logo') +
            (x.c.nombre ? '<p class="ev__client">' + esc(x.c.nombre) + '</p>' : '') + '</div>' +
          '<h3 class="ev__title">' + esc(e.titulo) + '</h3>' +
          ((fecha || e.lugar) ? '<p class="ev__meta">' + (fecha ? '<time datetime="' + esc(e.fecha) + '">' + fecha + '</time>' : '') + (fecha && e.lugar ? ' · ' : '') + esc(e.lugar || '') + '</p>' : '') +
          (e.resumen ? '<p class="ev__summary">' + esc(e.resumen) + '</p>' : '') +
          '<span class="case__cta ev__cta"><span>' + (ph.length ? 'Ver galería' : 'Ver evento') + '</span>' + ast() + '</span>' +
        '</div>' +
      '</a></article>';
  }

  /* Invitaciones verticales o piezas muy panorámicas se muestran completas
     sobre el color de la marca; las fotos llenan el cuadro. */
  function fitCover(img) {
    var box = img.parentNode.getBoundingClientRect();
    if (!img.naturalWidth || !box.width || !box.height) return;
    var rel = (img.naturalWidth / img.naturalHeight) / (box.width / box.height);
    img.classList.toggle('is-contain', rel < 0.8 || rel > 1.6);
  }

  function renderEvents() {
    if (!evGrid) return;
    var section = evGrid.closest('section');
    if (!eventos.length) {
      /* Sin datos no se muestra la sección ni su enlace */
      if (section) section.hidden = true;
      $$('a[href="#eventos"]').forEach(function (a) { a.parentNode.hidden = true; });
      return;
    }
    evGrid.innerHTML = eventos.map(evCardHTML).join('');
    $$('.ev__media > img', evGrid).forEach(function (img) {
      var media = img.parentNode;
      var k = +media.getAttribute('data-ev-media');
      function done() { img.removeAttribute('data-loading'); fitCover(img); }
      function fail() {
        var x = evClient(eventos[k]);
        img.remove();
        media.insertAdjacentHTML('afterbegin', posterHTML(x.c, x.t));
        wireLogos(media);
      }
      if (img.complete && img.naturalWidth) done();
      else if (img.complete) fail();
      else { img.addEventListener('load', done); img.addEventListener('error', fail); }
    });
    wireLogos(evGrid);
    var fitTimer;
    window.addEventListener('resize', function () {
      clearTimeout(fitTimer);
      fitTimer = setTimeout(function () { $$('.ev__media > img:not([data-loading])', evGrid).forEach(fitCover); }, 150);
    });
    evGrid.addEventListener('click', function (e) {
      var a = e.target.closest('[data-event]');
      if (!a) return;
      e.preventDefault();
      openEvent(+a.getAttribute('data-event'), { trigger: a, push: true });
    });
    observeReveals(evGrid);
  }

  /* Galería del evento (dialog). Mismo patrón que el caso de estudio. */
  var evModal = $('[data-ev-modal]');
  var evBody = $('[data-ev-body]');
  var evCount = $('[data-ev-count]');
  var evCurrent = -1;
  var evTrigger = null;

  function evHTML(e) {
    var x = evClient(e), c = x.c;
    var ph = evPhotos(e);
    var meta = [e.tipo, fmtFecha(e.fecha)].filter(Boolean).join(' · ');
    var links = '';
    if (x.i > -1) links += '<button type="button" class="cs-link" data-ev-case="' + x.i + '">Ver caso de ' + esc(c.nombre) + icon('i-arrow') + '</button>';
    (e.aliados || []).map(clientIdx).filter(function (i) { return i > -1 && i !== x.i; }).forEach(function (i) {
      links += '<button type="button" class="cs-link" data-ev-case="' + i + '">Con ' + esc(clientes[i].nombre) + icon('i-arrow') + '</button>';
    });

    var h = '<header class="cs-hero">' + ast('cs-hero__ast') +
      '<div class="cs-hero__inner">' +
        logoTileHTML(c, x.t, 'cs-logo', c.nombre ? 'Logotipo de ' + c.nombre : '') +
        (meta ? '<p class="cs-hero__meta">' + esc(meta) + '</p>' : '') +
        '<h2 class="cs-hero__name ev-hero__name" id="ev-title" tabindex="-1">' + esc(e.titulo) + '</h2>' +
        (e.resumen ? '<p class="cs-hero__summary">' + esc(e.resumen) + '</p>' : '') +
        (e.lugar ? '<p class="ev-place">' + icon('i-pin') + '<span><span class="sr-only">Lugar: </span>' + esc(e.lugar) + '</span></p>' : '') +
        (links ? '<div class="cs-hero__links">' + links + '</div>' : '') +
      '</div></header>';

    if (ph.length) {
      h += '<section class="cs-section" aria-labelledby="ev-gal"><h3 id="ev-gal">' + ast() + 'Galería <span class="ev-gal__n">' + fotosLabel(ph.length) + '</span></h3>' +
        '<div class="ev-gallery ev-gallery--n' + Math.min(ph.length, 3) + '" data-ev-gallery>' +
        ph.map(function (p, n) {
          var alt = p.alt || (e.titulo + ': ' + humanize(p.src).toLowerCase());
          return '<figure><img src="' + esc(p.src) + '" alt="' + esc(alt) + '" loading="' + (n < 2 ? 'eager' : 'lazy') + '" decoding="async"></figure>';
        }).join('') + '</div></section>';
    } else {
      h += '<div class="cs-cover">' + posterHTML(c, x.t) + '</div>' +
        '<p class="ev-empty">Las fotos de este evento están en camino.</p>';
    }

    h += '<div class="cs-cta"><p>¿Tienes una apertura en puerta? Hablemos.</p>' +
      '<a class="btn btn--yellow" href="' + esc(waLink('Hola ADN Creativo, vi el evento ' + e.titulo + ' y me gustaría platicar sobre uno para mi marca.')) + '" target="_blank" rel="noopener">' + icon('i-wa') + 'Escríbenos por WhatsApp</a></div>';
    return h;
  }

  function evGalleryCount(gal) {
    var n = gal.children.length;
    gal.className = 'ev-gallery ev-gallery--n' + Math.min(n, 3);
    var label = $('.ev-gal__n', evBody);
    if (label) label.textContent = fotosLabel(n);
  }

  function renderEvent(k) {
    evCurrent = (k + eventos.length) % eventos.length;
    var e = eventos[evCurrent];
    evModal.setAttribute('style', themeVars(evClient(e).t));
    evBody.innerHTML = evHTML(e);
    evBody.scrollTop = 0;
    evCount.textContent = 'Evento ' + pad(evCurrent + 1) + ' / ' + pad(eventos.length);
    var gal = $('[data-ev-gallery]', evBody);
    if (gal) $$('img', gal).forEach(function (img) {
      img.addEventListener('error', function () {
        img.closest('figure').remove();
        if (gal.children.length) return evGalleryCount(gal);
        var x = evClient(eventos[evCurrent]);
        gal.closest('.cs-section').outerHTML = '<div class="cs-cover">' + posterHTML(x.c, x.t) + '</div>' +
          '<p class="ev-empty">Las fotos de este evento están en camino.</p>';
        wireLogos(evBody);
      });
    });
    wireLogos(evBody);
  }

  function openEvent(k, opts) {
    opts = opts || {};
    if (!evModal || !eventos[k]) return;
    evTrigger = opts.trigger || evTrigger;
    renderEvent(k);
    if (opts.push) history.pushState({ evento: eventos[evCurrent].slug }, '', '#evento-' + eventos[evCurrent].slug);
    if (!evModal.open) {
      if (typeof evModal.showModal === 'function') evModal.showModal(); else evModal.setAttribute('open', '');
      root.style.overflow = 'hidden';
    }
    $('[data-ev-close]', evModal).focus();
  }

  function finishEventClose(restoreFocus) {
    if (!evModal.open) return;
    var done = function () {
      evModal.classList.remove('is-closing');
      if (typeof evModal.close === 'function') evModal.close(); else evModal.removeAttribute('open');
      if (!modal || !modal.open) root.style.overflow = '';
      var target = restoreFocus === false ? null : (evTrigger && evTrigger.isConnected ? evTrigger : $('[data-event="' + evCurrent + '"]'));
      if (target) target.focus({ preventScroll: true });
    };
    if (reduceMotion.matches) return done();
    evModal.classList.add('is-closing');
    setTimeout(done, 280);
  }

  function closeEvent() {
    if (history.state && history.state.evento) history.back();
    else {
      finishEventClose();
      if (/^#evento-/.test(location.hash)) {
        history.replaceState(null, '', modal && modal.open ? '#caso-' + clientes[current].slug : '#eventos');
      }
    }
  }

  function evStep(dir) {
    renderEvent(evCurrent + dir);
    history.replaceState(history.state && history.state.evento ? { evento: eventos[evCurrent].slug } : null, '', '#evento-' + eventos[evCurrent].slug);
    evTrigger = $('[data-event="' + evCurrent + '"]');
  }

  function eventFromHash() {
    var m = location.hash.match(/^#evento-(.+)$/);
    if (!m) return -1;
    var slug = decodeURIComponent(m[1]);
    for (var k = 0; k < eventos.length; k++) if (eventos[k].slug === slug) return k;
    return -1;
  }

  if (evModal && eventos.length) {
    $('[data-ev-close]', evModal).addEventListener('click', closeEvent);
    $('[data-ev-prev]', evModal).addEventListener('click', function () { evStep(-1); });
    $('[data-ev-next]', evModal).addEventListener('click', function () { evStep(1); });
    if (eventos.length < 2) $$('[data-ev-prev], [data-ev-next]', evModal).forEach(function (b) { b.hidden = true; });
    evModal.addEventListener('cancel', function (e) { e.preventDefault(); closeEvent(); });
    evModal.addEventListener('click', function (e) {
      if (e.target === evModal) return closeEvent();
      var b = e.target.closest('[data-ev-case]');
      if (!b) return;
      var i = +b.getAttribute('data-ev-case');
      /* Si el caso ya está abierto debajo, basta con cerrar el evento */
      if (modal.open && current === i) return closeEvent();
      if (history.state && history.state.evento) history.replaceState({ caso: clientes[i].slug }, '', '#caso-' + clientes[i].slug);
      else history.pushState({ caso: clientes[i].slug }, '', '#caso-' + clientes[i].slug);
      finishEventClose(false);
      openCase(i, { trigger: $('[data-case="' + i + '"]') });
    });
    evModal.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); closeEvent(); return; }
      if (e.key === 'Tab') trapFocus(e, $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', evModal));
      if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && eventos.length > 1) evStep(e.key === 'ArrowRight' ? 1 : -1);
    });
    window.addEventListener('popstate', function () {
      var k = eventFromHash();
      if (k > -1) openEvent(k, {});
      else finishEventClose();
    });
    /* Desde el caso de estudio: lista de eventos del cliente */
    if (mBody) mBody.addEventListener('click', function (e) {
      var a = e.target.closest('[data-open-event]');
      if (!a) return;
      e.preventDefault();
      openEvent(+a.getAttribute('data-open-event'), { trigger: a, push: true });
    });
  }

  renderPortfolio();
  renderEvents();
  var initial = slugFromHash();
  if (initial > -1) {
    lastTrigger = $('[data-case="' + initial + '"]');
    openCase(initial, {});
  }
  var initialEv = eventFromHash();
  if (initialEv > -1) {
    evTrigger = $('[data-event="' + initialEv + '"]');
    openEvent(initialEv, {});
  }

  /* ── Precios: paquetes contra servicios por separado ────────────────── */
  var PRECIOS = window.PRECIOS || {};
  var UNIDADES = { mes: 'al mes', proyecto: 'por proyecto', 'sesión': 'por sesión', evento: 'por evento', pieza: 'por pieza' };
  function money(n) { return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function slug(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  /* Todas las cifras son más IVA y eso ya se dice arriba; no lo repetimos en cada fila */
  function cleanNota(n) { return String(n || '').replace(/\s*Más IVA\.?\s*/g, ' ').trim(); }

  function renderPackagePrices() {
    var comp = Array.isArray(PRECIOS.comparativo) ? PRECIOS.comparativo : [];
    comp.forEach(function (pk) {
      var slot = $('[data-pk-compare="' + pk.paquete + '"]');
      if (!slot) return;
      var card = slot.closest('.pk');
      var amount = $('.pk__amount', card);
      if (amount && pk.precio) amount.textContent = money(pk.precio);
      $$('#f-paquete option').forEach(function (o) {
        if (o.textContent.indexOf('Paquete ' + pk.paquete + ' (') === 0) o.textContent = 'Paquete ' + pk.paquete + ' (' + money(pk.precio) + ' MXN al mes)';
      });
      if (pk.por_separado && pk.ahorro > 0) {
        slot.innerHTML =
          '<p class="pk__sep">Por separado <s><span class="sr-only">antes </span>' + money(pk.por_separado) + '</s> al mes</p>' +
          '<p class="pk__save">Ahorras ' + money(pk.ahorro) + ' al mes</p>';
      }

      var dslot = $('[data-pk-detail="' + pk.paquete + '"]');
      var items = Array.isArray(pk.incluye) ? pk.incluye : [];
      if (!dslot || !items.length) return;
      function row(it) {
        var val = it.precio_separado == null ? (it.nota || 'No se vende por separado') : money(it.precio_separado);
        /* "Nombre: detalle" → el detalle solo si es corto; la lista de arriba ya describe el paquete */
        var parts = String(it.servicio).split(': ');
        var extra = parts.length > 1 && parts[1].length <= 30 ? '<span class="pk__d-extra">' + esc(parts[1]) + '</span>' : '';
        return '<li><span class="pk__d-name">' + esc(parts[0]) + extra + '</span><span class="pk__d-val">' + esc(val) + '</span></li>';
      }
      var monthly = items.filter(function (it) { return !it.pago_unico && it.precio_separado != null; });
      var once = items.filter(function (it) { return it.pago_unico; });
      var none = items.filter(function (it) { return !it.pago_unico && it.precio_separado == null; });
      var html = '<details class="pk__detail"><summary>Ver desglose' + icon('i-arrow', 'pk__detail-ico') + '</summary><div class="pk__detail-body">';
      html += '<p class="pk__d-head">Cada mes</p><ul class="pk__d-list">' + monthly.map(row).join('') + '</ul>';
      html += '<p class="pk__d-total"><span>Por separado</span><span>' + money(pk.por_separado) + ' al mes</span></p>';
      if (once.length) {
        var onceSum = once.reduce(function (s, it) { return s + (it.precio_separado || 0); }, 0);
        html += '<p class="pk__d-head">Pago único que ya va incluido</p><ul class="pk__d-list">' + once.map(row).join('') + '</ul>';
        html += '<p class="pk__d-total"><span>Por separado</span><span>' + money(onceSum) + ' una sola vez</span></p>';
      }
      if (none.length) html += '<p class="pk__d-head">Además</p><ul class="pk__d-list">' + none.map(row).join('') + '</ul>';
      html += '<p class="pk__d-note">Cifras en pesos mexicanos, más IVA.</p></div></details>';
      dslot.innerHTML = html;
    });

    /* El cierre de la sección de servicios usa el paquete destacado */
    var silver = comp.filter(function (pk) { return pk.paquete === 'Silver'; })[0];
    var sub = $('[data-solo-cta-sub]');
    if (silver && sub) {
      sub.textContent = 'Todo lo que incluye Silver costaría ' + money(silver.por_separado) + ' al mes contratado por separado. En paquete pagas ' + money(silver.precio) + '.';
    }
  }

  function renderSolo() {
    var box = $('[data-solo]');
    var list = Array.isArray(PRECIOS.servicios) ? PRECIOS.servicios.filter(function (s) { return s && s.servicio; }) : [];
    if (!box || !list.length) return;
    var cats = [];
    var byCat = {};
    list.forEach(function (s) {
      var k = s.categoria || 'Otros';
      if (!byCat[k]) { byCat[k] = []; cats.push(k); }
      byCat[k].push(s);
    });
    box.innerHTML = cats.map(function (cat, ci) {
      var id = 'solo-' + slug(cat);
      var rows = byCat[cat].map(function (s) {
        var nota = cleanNota(s.nota);
        var unit = UNIDADES[s.unidad] || (s.unidad ? 'por ' + s.unidad : '');
        var msg = 'Hola ADN Creativo, quiero cotizar el servicio "' + s.servicio + '" (' + cat + ').';
        return '<li class="solo-row">' +
          '<div class="solo-row__main">' +
            '<h4 class="solo-row__name">' + esc(s.servicio) + '</h4>' +
            '<p class="solo-row__desc">' + esc(s.descripcion) + '</p>' +
            (nota ? '<p class="solo-row__nota">' + esc(nota) + '</p>' : '') +
          '</div>' +
          '<div class="solo-row__side">' +
            '<p class="solo-row__price">' + (s.desde ? '<span class="solo-row__desde">desde</span> ' : '') +
              '<span class="solo-row__amount">' + money(s.precio) + '</span> <span class="solo-row__unit">' + esc(unit) + '</span></p>' +
            '<a class="solo-row__cta" href="' + esc(waLink(msg)) + '" target="_blank" rel="noopener">' + icon('i-wa') + 'Cotizar<span class="sr-only"> ' + esc(s.servicio) + ' por WhatsApp</span></a>' +
          '</div>' +
        '</li>';
      }).join('');
      return '<details class="solo-cat reveal" id="' + id + '"' + (ci === 0 ? ' open data-first' : '') + '>' +
        '<summary class="solo-cat__head"><h3 class="solo-cat__title">' + esc(cat) + '</h3>' +
        '<span class="solo-cat__count">' + byCat[cat].length + (byCat[cat].length === 1 ? ' servicio' : ' servicios') + '</span>' +
        '<span class="solo-cat__icon" aria-hidden="true"></span></summary>' +
        '<ul class="solo-cat__rows">' + rows + '</ul></details>';
    }).join('');
    observeReveals(box);

    /* En escritorio todo queda abierto en columnas; en celular es acordeón */
    var desk = window.matchMedia('(min-width: 1024px)');
    var cards = $$('.solo-cat', box);
    function sync() {
      cards.forEach(function (d) {
        var sum = $('summary', d);
        if (desk.matches) { d.open = true; sum.setAttribute('tabindex', '-1'); }
        else { d.open = d.hasAttribute('data-first') || d.hasAttribute('data-user-open'); sum.removeAttribute('tabindex'); }
      });
    }
    cards.forEach(function (d) {
      $('summary', d).addEventListener('click', function (e) {
        if (desk.matches) { e.preventDefault(); return; }
        d.removeAttribute('data-first');
        if (d.open) d.removeAttribute('data-user-open'); else d.setAttribute('data-user-open', '');
      });
    });
    if (desk.addEventListener) desk.addEventListener('change', sync); else desk.addListener(sync);
    sync();
  }

  renderPackagePrices();
  renderSolo();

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
