// Genera las páginas interiores y el sitemap: npm run pages
// Contenido en src/pages/*.mjs. La cabecera y el pie se toman de index.html para que nunca se desalineen.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import servicios from './pages/servicios.mjs';
import casos from './pages/casos.mjs';
import guias from './pages/guias.mjs';

const ROOT = new URL('../', import.meta.url);
const SITE = 'https://diegovizueta.com';
const PUBLICADO = '2026-12-16';
const ACTUALIZADO = '2026-12-16'; // cambia esta fecha cuando edites contenido
const home = readFileSync(new URL('index.html', ROOT), 'utf8').replace(/\r\n/g, '\n');

const entre = (a, b) => {
  const i = home.indexOf(a), j = home.indexOf(b, i);
  if (i < 0 || j < 0) throw new Error('No encuentro en index.html: ' + a);
  return home.slice(i, j + b.length);
};
// Rutas absolutas y anclas hacia la portada
const abs = (h) => h
  .replace(/(href|src)="(assets|css|js)\//g, '$1="/$2/')
  .replace(/href="#inicio"/g, 'href="/"')
  .replace(/href="#([a-z-]+)"/g, 'href="/#$1"');
const header = abs(entre('<header class="site-header">', '</header>'));
const footer = abs(entre('<footer class="site-footer">', '</footer>')).replace(/<a class="to-top" href="\/"/, '<a class="to-top" href="#contenido"');
const gtm = entre("<script>\n    window.dataLayer", '</script>').trim();
const https = entre("<script>if(location.protocol", '</script>');
const fonts = entre('<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">');

const texto = (h) => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const esc = (s) => s.replace(/&(?!\w+;)/g, '&amp;').replace(/"/g, '&quot;');
const icon = (n) => `<svg class="icon" aria-hidden="true"><use href="/assets/img/icons.svg#${n}"/></svg>`;

const HUB = {
  servicio: { nombre: 'Servicios', url: '/servicios/' },
  caso: { nombre: 'Casos', url: '/casos/' },
  guia: { nombre: 'Guías', url: '/guias/' },
};
const hubs = [
  { tipo: 'hub', url: '/servicios/', nombre: 'Servicios', items: servicios,
    title: 'Servicios de diseño UX/UI, CX y web en Ecuador | Diego Vizueta',
    description: 'Servicios de diseño UX/UI, consultoría, CX Research, UX Testing y diseño web en Ecuador para banca, salud, medios y software.',
    h1: 'Servicios de diseño <em>UX/UI, CX y web</em>', lead: 'Elige según el momento de tu producto: crear, mejorar, investigar o publicar.' },
  { tipo: 'hub', url: '/casos/', nombre: 'Casos', items: casos,
    title: 'Casos de estudio de diseño UX/UI en Ecuador | Diego Vizueta',
    description: 'Casos de estudio de diseño UX/UI en banca, salud, medios y software: Banco de Loja, Veris, Primicias, Coop Chone y APS. El reto, el trabajo y lo aprendido.',
    h1: 'Casos de estudio <em>de diseño UX/UI</em>', lead: 'Qué problema había, qué hice y qué puede aprovechar tu equipo.' },
  { tipo: 'hub', url: '/guias/', nombre: 'Guías', items: guias,
    title: 'Guías prácticas de UX, UI y CX | Diego Vizueta',
    description: 'Guías prácticas sobre diseño UX/UI y experiencia de cliente: costos, auditorías y conceptos explicados con claridad y ejemplos.',
    h1: 'Guías prácticas <em>de UX, UI y CX</em>', lead: 'Respuestas directas a las preguntas que más se repiten antes de empezar un proyecto.' },
];
const paginas = [...hubs, ...servicios, ...casos, ...guias];
const porUrl = new Map(paginas.map((p) => [p.url, p]));
const etiqueta = { servicio: 'Servicio', caso: 'Caso de estudio', guia: 'Guía' };

const tarjeta = (p, h) => `<li><a class="pg-card" href="${p.url}">
  <span class="pg-tag">${p.tipo === 'caso' ? 'Caso · ' + p.sector : etiqueta[p.tipo]}</span>
  <${h}>${p.nombre}</${h}>
  <p>${p.description}</p>
  <span class="pg-go" aria-hidden="true">${icon('arrow-right')}</span>
</a></li>`;

function schema(p) {
  const url = SITE + p.url, diego = { '@id': SITE + '/#diego' };
  const migas = [['Inicio', '/']];
  if (HUB[p.tipo]) migas.push([HUB[p.tipo].nombre, HUB[p.tipo].url]);
  migas.push([p.nombre, p.url]);
  const g = [
    { '@type': p.tipo === 'hub' ? 'CollectionPage' : 'WebPage', '@id': url + '#pagina', url, name: p.title, description: p.description, inLanguage: 'es',
      isPartOf: { '@id': SITE + '/#web' }, breadcrumb: { '@id': url + '#migas' }, dateModified: ACTUALIZADO },
    { '@type': 'BreadcrumbList', '@id': url + '#migas', itemListElement: migas.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + u })) },
    { '@type': 'Person', '@id': SITE + '/#diego', name: 'Diego Vizueta', url: SITE + '/', jobTitle: 'Diseñador Senior UX/UI, CX y Diseño Digital', image: SITE + '/assets/img/diego-vizueta.webp' },
  ];
  if (p.tipo === 'hub') g[0].mainEntity = { '@type': 'ItemList', itemListElement: p.items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.nombre, url: SITE + x.url })) };
  if (p.tipo === 'servicio') g.push({ '@type': 'Service', '@id': url + '#servicio', name: texto(p.h1), serviceType: p.nombre, description: p.description, url,
    provider: { '@type': 'ProfessionalService', '@id': SITE + '/#servicio', name: 'Diego Vizueta UX/UI', url: SITE + '/', image: SITE + '/assets/img/og-diego-vizueta.jpg', telephone: '+593984649924', address: { '@type': 'PostalAddress', addressCountry: 'EC' } },
    areaServed: ['Ecuador', 'Colombia', 'Perú', 'México', 'Honduras', 'República Dominicana', 'Estados Unidos', 'España'].map((name) => ({ '@type': 'Country', name })) });
  if (p.tipo === 'caso' || p.tipo === 'guia') g.push({ '@type': 'Article', '@id': url + '#articulo', headline: texto(p.h1), description: p.description, inLanguage: 'es',
    image: SITE + (p.img ? p.img[0] : '/assets/img/og-diego-vizueta.jpg'), datePublished: PUBLICADO, dateModified: ACTUALIZADO, author: diego, publisher: diego, mainEntityOfPage: { '@id': url + '#pagina' } });
  if (p.faq) g.push({ '@type': 'FAQPage', '@id': url + '#preguntas', inLanguage: 'es', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': g });
}

function render(p) {
  const url = SITE + p.url, hub = HUB[p.tipo];
  const og = p.img ? [SITE + p.img[0], p.img[1], p.img[2], p.img[3]] : [SITE + '/assets/img/og-diego-vizueta.jpg', 1200, 630, 'Diego Vizueta, diseñador UX/UI en Ecuador'];
  const fecha = new Date(ACTUALIZADO + 'T12:00:00Z').toLocaleDateString('es-EC', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const cuerpo = p.tipo === 'hub'
    ? `<section class="pg-list"><div class="wrap"><ul class="pg-cards">${p.items.map((x) => tarjeta(x, 'h2')).join('\n')}</ul></div></section>`
    : `<div class="pg-main"><div class="wrap pg-grid">
      <article class="prose">
        ${p.img ? `<figure class="pg-cover"><img src="${p.img[0]}" width="${p.img[1]}" height="${p.img[2]}" alt="${esc(p.img[3])}" fetchpriority="high" decoding="async"></figure>` : ''}
        ${p.respuesta ? `<div class="pg-answer"><strong>Respuesta corta</strong><p>${p.respuesta}</p></div>` : ''}
        ${p.body.trim()}
        ${p.resultados ? `<h2>Resultados</h2><dl class="pg-res">${p.resultados.map(([n, t]) => `<div><dt>${t}</dt><dd>${n}</dd></div>`).join('')}</dl>` : ''}
        ${p.externo ? `<p><a class="link-arrow" href="${p.externo[0]}" data-track="outbound" data-location="caso" target="_blank" rel="noopener">${p.externo[1]} ${icon('arrow-right')}</a></p>` : ''}
      </article>
      <aside class="pg-side">
        ${p.ficha ? `<dl class="pg-ficha">${p.ficha.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}
        <div class="pg-author">
          <img src="/assets/img/diego-vizueta.webp" width="64" height="64" alt="" loading="lazy" decoding="async">
          <p><strong>Diego Vizueta</strong>Diseñador Senior UX/UI y CX. 10 años y +60 proyectos en producción.</p>
          <a class="link-arrow" href="/#sobre-mi">Conocer mi trayectoria ${icon('arrow-right')}</a>
        </div>
      </aside>
    </div></div>
    ${p.faq ? `<section class="faq" aria-labelledby="faq-t"><div class="wrap">
      <header class="section-head"><h2 id="faq-t">Preguntas <em>frecuentes</em></h2></header>
      <div class="faq-list">${p.faq.map(([q, a]) => `<details><summary><h3>${q}</h3></summary><p>${a}</p></details>`).join('\n')}</div>
    </div></section>` : ''}
    <section class="pg-rel" aria-labelledby="rel-t"><div class="wrap">
      <h2 id="rel-t">Sigue <em>por aquí</em></h2>
      <ul class="pg-cards">${p.rel.map((u) => { if (!porUrl.has(u)) throw new Error('Enlace roto en ' + p.url + ': ' + u); return tarjeta(porUrl.get(u), 'h3'); }).join('\n')}</ul>
    </div></section>`;

  return `<!DOCTYPE html>
<!-- Generado por src/build-pages.mjs. No editar a mano: cambia src/pages/ y ejecuta npm run pages -->
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  ${https}
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.description)}">
  <meta name="author" content="Diego Vizueta">
  <link rel="canonical" href="${url}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#0d0e11">
  <link rel="icon" href="/assets/ico-diegov.ico" sizes="any">
  <link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
  <meta property="og:type" content="${p.tipo === 'caso' || p.tipo === 'guia' ? 'article' : 'website'}">
  <meta property="og:locale" content="es_EC">
  <meta property="og:site_name" content="Diego Vizueta UX/UI">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(p.title)}">
  <meta property="og:description" content="${esc(p.description)}">
  <meta property="og:image" content="${og[0]}">
  <meta property="og:image:width" content="${og[1]}">
  <meta property="og:image:height" content="${og[2]}">
  <meta property="og:image:alt" content="${esc(og[3])}">
  <meta name="twitter:card" content="summary_large_image">
  ${fonts}
  <link rel="stylesheet" href="/css/main.css">
  <link rel="stylesheet" href="/css/paginas.css">
  <script>document.documentElement.classList.add('js')</script>
  ${gtm}
  <script type="application/ld+json">${schema(p)}</script>
</head>
<body class="pg">
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-K9PLTGG6" height="0" width="0" style="display:none;visibility:hidden" title="GTM"></iframe></noscript>
  <a class="skip-link" href="#contenido">Saltar al contenido</a>
  ${header}
  <main id="contenido">
    <header class="pg-hero"><div class="wrap">
      <nav class="pg-migas" aria-label="Ruta"><ol><li><a href="/">Inicio</a></li>${hub ? `<li><a href="${hub.url}">${hub.nombre}</a></li>` : ''}<li aria-current="page">${p.nombre}</li></ol></nav>
      <h1>${p.h1}</h1>
      ${p.lead ? `<p class="pg-lead">${p.lead}</p>` : ''}
      ${p.tipo === 'guia' ? `<p class="pg-meta">Por Diego Vizueta · Actualizado el <time datetime="${ACTUALIZADO}">${fecha}</time></p>` : ''}
      ${p.tipo === 'servicio' ? `<a class="btn btn-primary btn-lg" href="https://wa.me/593984649924" data-wa data-track="whatsapp" data-location="servicio-hero" target="_blank" rel="noopener">${icon('whatsapp')}<span>Hablemos de tu proyecto</span></a>` : ''}
    </div></header>
    ${cuerpo}
    <section class="pg-cta"><div class="wrap">
      <h2>¿Tienes un proyecto <em>en mente?</em></h2>
      <p>Cuéntame qué producto tienes y qué quieres lograr.</p>
      <div class="pg-actions">
        <a class="btn btn-dark btn-lg" href="https://wa.me/593984649924" data-wa data-track="whatsapp" data-location="cierre-pagina" target="_blank" rel="noopener">${icon('whatsapp')}<span>Escríbeme por WhatsApp</span></a>
        <a class="btn btn-line-dark btn-lg" href="/#contacto"><span>Ir al formulario</span></a>
      </div>
    </div></section>
  </main>
  ${footer}
  <a class="wa-float" href="https://wa.me/593984649924" data-wa data-track="whatsapp" data-location="flotante" target="_blank" rel="noopener" aria-label="Escríbeme por WhatsApp">${icon('whatsapp')}</a>
  <script src="/js/pagina.js" defer></script>
</body>
</html>
`.replace(/^\s*\n/gm, '');
}

for (const p of paginas) {
  const dir = new URL('.' + p.url, ROOT);
  mkdirSync(dir, { recursive: true });
  writeFileSync(new URL('index.html', dir), render(p));
  if (p.title.length > 70 || p.description.length > 165) console.log('Largo:', p.url, p.title.length, p.description.length);
}

const img = (u) => `\n    <image:image><image:loc>${SITE}${u}</image:loc></image:image>`;
const nodo = (u, imgs) => `  <url>\n    <loc>${SITE}${u}</loc>\n    <lastmod>${ACTUALIZADO}</lastmod>${imgs.map(img).join('')}\n  </url>`;
writeFileSync(new URL('sitemap.xml', ROOT), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[nodo('/', ['/assets/img/diego-vizueta.webp', '/assets/img/og-diego-vizueta.jpg']), ...paginas.map((p) => nodo(p.url, p.img ? [p.img[0]] : []))].join('\n')}
</urlset>
`);
console.log(paginas.length + ' páginas y sitemap generados');
