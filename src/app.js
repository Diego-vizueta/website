/* =========================================================
   diegovizueta.com · JS principal
   Fuente: src/app.js  →  npm run build  →  js/app.js (minificado)
   Librerías: GSAP (+ScrollTrigger, SplitText, DrawSVG), Motion y Lenis.
   ========================================================= */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import Lenis from 'lenis';
import { animate } from 'motion/mini';

import { initCore } from './core.js';

window.DV_READY = true;
gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const EASE = [0.23, 1, 0.32, 1];

/* ---------- Scroll suave ---------- */
let lenis = null;
if (!reduceMotion) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------- Intro (index.html #intro): el scroll y la entrada del hero esperan a que termine ---------- */
const introOn = () => root.classList.contains('is-intro') && !window.DV_INTRO_DONE;
const introDone = new Promise((resolve) => {
  if (!introOn()) return resolve();
  document.addEventListener('dv:intro', resolve, { once: true });
});
if (lenis && root.classList.contains('is-intro')) {
  lenis.stop();
  document.addEventListener('dv:intro-end', () => lenis.start(), { once: true });
  if (!document.getElementById('intro')) lenis.start();
}

/* Funciones esenciales (medición, formulario, menú, navegación activa) */
const core = initCore({ lenis, onMenu: animateMenu });

function animateMenu(open) {
  if (reduceMotion) return;
  const spans = $$('.main-nav li span');
  if (open && window.innerWidth < 1024) {
    spans.forEach((s, i) => animate(s, { transform: ['translateY(110%)', 'translateY(0)'], opacity: [0, 1] }, { delay: 0.25 + i * 0.06, duration: 0.8, ease: EASE }));
  }
}

/* ---------- Tamaño real de la caja de selección del hero ---------- */
const sel = $('.sel');
function updateSelSize() {
  if (!sel) return;
  const r = sel.getBoundingClientRect();
  $('.sel-size').dataset.size = `W ${Math.round(r.width)} × H ${Math.round(r.height)}`;
}
updateSelSize();
window.addEventListener('resize', updateSelSize);

/* ---------- Lienzo de puntos del hero ---------- */
initDots();

if (reduceMotion) {
  // Todo queda visible y quieto
  root.classList.remove('anim');
} else {
  const fontsReady = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 1200))]);
  Promise.all([fontsReady, introDone]).then(() => {
    updateSelSize();
    heroIntro();
    scrollScenes();
    if (finePointer) pointerFX();
    clickSparks();
    ScrollTrigger.refresh();
  });
}

/* =========================================================
   Entrada del hero
   ========================================================= */
function heroIntro() {
  const statement = $('.hero-statement');
  const split = SplitText.create(statement, { type: 'lines', mask: 'lines' });
  gsap.set(statement, { visibility: 'visible' });
  const hl = $('.hero-statement .hl');
  gsap.set(hl, { '--hl': 0 });
  gsap.set('.sel-box', { opacity: 0, scale: 1.08 });

  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.to('.hero-kicker', { opacity: 1, y: 0, duration: 1 }, 0.1)
    .from(split.lines, { yPercent: 115, rotate: 2, duration: 1.3, stagger: 0.09 }, 0.15)
    .add(() => split.revert())
    .to(hl, { '--hl': 1, duration: 0.9, ease: 'power3.inOut' }, '-=0.35')
    .to('.sel-box', { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' }, '-=0.6')
    .from('.sel-box i', { scale: 0, duration: 0.4, stagger: 0.05, ease: 'back.out(3)' }, '<0.1')
    .add(() => { sel.classList.add('show-size'); setTimeout(() => sel.classList.remove('show-size'), 2600); })
    .to('.hero-lead, .hero-actions', { opacity: 1, y: 0, duration: 1, stagger: 0.1 }, 0.7)
    .fromTo('.portrait', { opacity: 0, scale: 0.7, rotate: -8 }, { opacity: 1, scale: 1, rotate: 0, duration: 1.6 }, 0.35)
    .fromTo('.hero-visual .chip', { opacity: 0, scale: 0.6, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'back.out(1.8)' }, 0.9)
    .to('.hero-visual .mp-cursor', { opacity: 1, duration: 0.6, stagger: 0.15 }, 1.2)
    .to('.hero-foot', { opacity: 1, y: 0, duration: 1 }, 1.1)
    .add(cursorsLoop, 1.4);

  // Los cursores "multijugador" deambulan por el lienzo como en una sesión de Figma
  function cursorsLoop() {
    $$('.hero-visual .mp-cursor').forEach((c, i) => {
      const wander = () => gsap.to(c, {
        x: gsap.utils.random(-70, 70),
        y: gsap.utils.random(-50, 50),
        duration: gsap.utils.random(1.6, 2.8),
        ease: 'power2.inOut',
        delay: i * 0.2,
        onComplete: wander,
      });
      wander();
    });
  }

  // Salida del hero con el scroll: el lienzo se aleja
  gsap.to('.hero-visual', {
    yPercent: 18, scale: 0.92, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to('.hero-copy', {
    yPercent: -8, opacity: 0.2, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'center top+=30%', end: 'bottom top', scrub: true },
  });
}

/* =========================================================
   Escenas de scroll
   ========================================================= */
function scrollScenes() {
  /* Barra de progreso */
  gsap.to('.progress span', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  /* Títulos: las líneas suben desde una máscara */
  $$('[data-split]').forEach((el) => {
    if (el.classList.contains('hero-statement')) return;
    const isBig = el.classList.contains('contact-big');
    SplitText.create(el, {
      type: isBig ? 'lines,chars' : 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit(self) {
        return gsap.from(isBig ? self.chars : self.lines, {
          yPercent: 110,
          rotate: isBig ? 6 : 0,
          duration: isBig ? 1 : 1.2,
          ease: 'expo.out',
          stagger: isBig ? 0.025 : 0.1,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      },
    });
  });

  /* Banda: bucle infinito que acelera y cambia de sentido con el scroll */
  const track = $('.band-track');
  if (track) {
    track.innerHTML += track.innerHTML;
    const loop = gsap.to(track, { xPercent: -50, duration: 28, ease: 'none', repeat: -1 });
    let dir = 1;
    ScrollTrigger.create({
      trigger: '.band', start: 'top bottom', end: 'bottom top',
      onUpdate(self) {
        const v = self.getVelocity();
        if (self.direction !== dir) dir = self.direction;
        gsap.to(loop, { timeScale: dir * Math.min(1 + Math.abs(v) / 300, 6), duration: 0.2, overwrite: true });
        gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.2, ease: 'power2.out' });
      },
    });
  }

  /* Manifiesto: las palabras se encienden mientras lees */
  const manifesto = $('.manifesto-text');
  if (manifesto) {
    const words = SplitText.create(manifesto, { type: 'words' }).words;
    gsap.fromTo(words, { opacity: 0.14 }, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: manifesto, start: 'top 80%', end: 'bottom 45%', scrub: true },
    });
  }

  /* Método: scroll horizontal fijado en escritorio, vertical en móvil */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px) and (min-height: 640px)', () => {
    root.classList.add('has-hscroll');
    const trackEl = $('.method-track');
    const distance = () => trackEl.scrollWidth - window.innerWidth;
    const h = gsap.to(trackEl, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: '.method',
        pin: '.method-pin',
        start: 'top top',
        end: () => '+=' + distance(),
        scrub: 0.8,
        invalidateOnRefresh: true,
      },
    });
    gsap.to('.method-progress span', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.method', start: 'top top', end: () => '+=' + distance(), scrub: true } });
    $$('.step').forEach((step) => stepArt(step, { containerAnimation: h, trigger: step, start: 'left 70%' }));
    return () => root.classList.remove('has-hscroll');
  });
  mm.add('(max-width: 1023px), (max-height: 639px)', () => {
    $$('.step').forEach((step) => stepArt(step, { trigger: step, start: 'top 75%' }));
  });

  /* Sectores: cada tarjeta se hunde cuando llega la siguiente */
  const cards = $$('.stack-card');
  cards.forEach((card, i) => {
    const next = cards[i + 1];
    if (!next) return;
    gsap.to(card, {
      scale: 0.92 - (cards.length - i) * 0.01,
      filter: 'brightness(.75)',
      ease: 'none',
      scrollTrigger: { trigger: next, start: 'top 55%', end: 'top 15%', scrub: true },
    });
  });
  /* Servicios: las filas entran escalonadas y el número gigante del fondo cambia según el servicio */
  gsap.timeline({ scrollTrigger: { trigger: '.svc-list', start: 'top 82%', once: true } })
    .from('.svc', { y: 60, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08 })
    .fromTo('.svc-icon, .svc-plus', { scale: 0, rotation: -90 }, { scale: 1, rotation: 0, duration: 0.7, ease: 'back.out(2.2)', stagger: 0.05, clearProps: 'transform' }, 0.25);
  const ghost = $('.svc-ghost');
  if (ghost) {
    gsap.fromTo(ghost, { yPercent: 30 }, { yPercent: -30, ease: 'none', scrollTrigger: { trigger: '.services', start: 'top bottom', end: 'bottom top', scrub: true } });
    const setGhost = (row) => {
      const n = $('.svc-num', row).textContent;
      if (ghost.textContent === n) return;
      gsap.timeline()
        .to(ghost, { opacity: 0, rotate: -6, scale: 0.9, duration: 0.2, ease: 'power2.in' })
        .add(() => { ghost.textContent = n; })
        .to(ghost, { opacity: 1, rotate: 0, scale: 1, duration: 0.6, ease: 'back.out(2)' });
    };
    $$('.svc').forEach((row) => row.addEventListener('pointerenter', () => setGhost(row)));
    document.addEventListener('svc:toggle', (e) => { if (e.detail.open) setGhost(e.detail.row); });
  }

  /* Escenas motion graphics: entran dibujándose, solo se animan en pantalla y tienen profundidad */
  cards.forEach((card) => {
    const scene = $('.stack-scene', card);
    if (!scene) return;
    const layers = $$('[data-d]', scene);
    const live = (on) => {
      card.classList.toggle('is-live', on);
      if (scene.pauseAnimations) on ? scene.unpauseAnimations() : scene.pauseAnimations();
    };
    live(false);
    ScrollTrigger.create({ trigger: card, start: 'top 90%', end: 'bottom top', onToggle: (self) => live(self.isActive) });

    const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 72%', once: true } });
    tl.from(layers, { opacity: 0, scale: 0.6, transformOrigin: '50% 50%', duration: 1.1, ease: 'back.out(1.7)', stagger: 0.1 })
      .from($$('.draw', scene), { drawSVG: '0%', duration: 1.4, ease: 'power2.inOut', stagger: 0.04 }, 0);
    const title = $('h3', card);
    SplitText.create(title, {
      type: 'words,chars', mask: 'chars',
      onSplit: (self) => tl.from(self.chars, { yPercent: 110, rotate: 8, duration: 0.9, ease: 'expo.out', stagger: 0.018 }, 0.1),
    });

    /* Profundidad con el scroll: las capas cercanas se mueven más */
    layers.forEach((l) => gsap.fromTo(l, { yPercent: 10 * l.dataset.d }, {
      yPercent: -10 * l.dataset.d, ease: 'none',
      scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true },
    }));
  });

  /* Presencia: cifras que cuentan y rutas que se dibujan */
  $$('[data-count]').forEach((el) => {
    const end = +el.dataset.count;
    const pre = el.dataset.prefix || '';
    const obj = { v: 0 };
    el.textContent = pre + '0';
    gsap.to(obj, {
      v: end, duration: 1.8, ease: 'power3.out',
      onUpdate: () => { el.textContent = pre + Math.round(obj.v); },
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });
  const mapTl = gsap.timeline({ scrollTrigger: { trigger: '.map', start: 'top 75%', once: true } });
  mapTl.from('.map > img', { opacity: 0, scale: 0.96, duration: 1.2, ease: 'power2.out' })
    .from('.map-pins .pin', { scale: 0, transformOrigin: 'center', duration: 0.6, stagger: 0.08, ease: 'back.out(3)' }, 0.3)
    .from('.map-pins .arcs path', { drawSVG: 0, duration: 1.2, stagger: 0.1, ease: 'power2.inOut' }, 0.6)
    .from('.countries li', { opacity: 0, y: 12, duration: 0.5, stagger: 0.05 }, 0.8);

  /* Clientes: los logos entran por tandas */
  gsap.set('.logo-grid li', { opacity: 0, y: 40 });
  ScrollTrigger.batch('.logo-grid li', {
    start: 'top 92%',
    once: true,
    onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 0.9, stagger: 0.06, ease: 'expo.out' }),
  });

  /* Sobre mí: la línea de formación crece con el scroll */
  gsap.fromTo('.timeline', { '--tl': 0 }, { '--tl': 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 75%', end: 'bottom 55%', scrub: true } });
  gsap.from('.certs li', { opacity: 0, x: 30, duration: 0.8, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.certs', start: 'top 88%', once: true } });

  /* Novedades: las tarjetas llegan desde la derecha y la foto se revela */
  gsap.from('.story', {
    x: 120, opacity: 0, duration: 1.2, stagger: 0.08, ease: 'expo.out',
    scrollTrigger: { trigger: '.stories', start: 'top 85%', once: true },
  });
  gsap.from('.story-img img', {
    clipPath: 'inset(0 0 100% 0)', scale: 1.2, duration: 1.4, stagger: 0.08, ease: 'expo.out',
    scrollTrigger: { trigger: '.stories', start: 'top 80%', once: true },
  });

  /* Portafolio */
  gsap.from('.work-grid li', {
    opacity: 0, y: 40, duration: 0.9, stagger: 0.07, ease: 'expo.out',
    scrollTrigger: { trigger: '.work-grid', start: 'top 88%', once: true },
  });

  /* Contacto: el formulario sube y gira levemente */
  gsap.from('.contact-form', {
    y: 80, rotate: 2, opacity: 0, duration: 1.3, ease: 'expo.out',
    scrollTrigger: { trigger: '.contact-grid', start: 'top 85%', once: true },
  });

  /* Pie: el nombre gigante sube letra por letra */
  const word = $('.footer-word');
  if (word) {
    const chars = SplitText.create(word.children, { type: 'chars', charsClass: 'ch' }).chars;
    gsap.from(chars, {
      yPercent: 100, opacity: 0, duration: 1, stagger: 0.035, ease: 'expo.out',
      scrollTrigger: { trigger: word, start: 'top 95%', once: true },
    });
  }
}

/* Ilustraciones del método: se dibujan al entrar */
function stepArt(step, st) {
  const tl = gsap.timeline({ scrollTrigger: { ...st, once: true } });
  const art = $('.art', step);
  if (art.classList.contains('art-create')) {
    tl.from($$('.d', art), { drawSVG: 0, duration: 1.1, stagger: 0.06, ease: 'power2.inOut' })
      .from($$('.f', art), { scale: 0, transformOrigin: 'center', stagger: 0.08, ease: 'back.out(3)' }, 0.2)
      .fromTo($('.pen', art), { x: -80, y: -60, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 1, ease: 'expo.out' }, 0.4)
      .add(() => gsap.to($('.pen', art), { x: 160, y: -40, duration: 2.6, repeat: -1, yoyo: true, ease: 'sine.inOut' }));
  } else if (art.classList.contains('art-measure')) {
    tl.from($$('.d', art).filter((p) => !p.classList.contains('line')), { drawSVG: 0, duration: 0.8, stagger: 0.1 })
      .from($$('.bars rect', art), { scaleY: 0, transformOrigin: '50% 100%', duration: 0.9, stagger: 0.08, ease: 'expo.out' }, 0.2)
      .from($('.line', art), { drawSVG: 0, duration: 1.4, ease: 'power2.inOut' }, 0.5)
      .from($('.dot', art), { scale: 0, transformOrigin: 'center', ease: 'back.out(4)', duration: 0.5 }, '-=0.2')
      .add(() => gsap.to($('.dot', art), { scale: 1.5, transformOrigin: 'center', repeat: -1, yoyo: true, duration: 0.9, ease: 'sine.inOut' }));
  } else {
    tl.from($('.dash', art), { drawSVG: 0, duration: 1.2, ease: 'power2.inOut' })
      .from($$('.node', art), { scale: 0, transformOrigin: 'center', duration: 0.6, stagger: 0.15, ease: 'back.out(3)' }, 0.3)
      .from($$('.y-stroke, .arrowhead', art), { opacity: 0, duration: 0.4 }, 0.9)
      .add(() => {
        gsap.to($('.loop', art), { rotate: 360, duration: 9, repeat: -1, ease: 'none' });
        gsap.to($$('.node circle', art), { fill: '#ffc800', duration: 0.5, stagger: { each: 1, repeat: -1, repeatDelay: 2, yoyo: true } });
      });
  }
}

/* =========================================================
   Efectos de puntero (solo ratón / trackpad)
   ========================================================= */
function pointerFX() {
  root.classList.add('has-cursor');
  const cursor = $('.cursor');
  const label = $('.cursor-label');
  const cx = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3' });
  const cy = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3' });

  window.addEventListener('pointermove', (e) => { cx(e.clientX); cy(e.clientY); }, { passive: true });
  document.addEventListener('pointerleave', () => cursor.classList.add('is-hidden'));
  document.addEventListener('pointerenter', () => cursor.classList.remove('is-hidden'));

  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest('[data-cursor], a, button, input, textarea, label');
    cursor.classList.remove('is-link', 'is-label', 'is-hidden');
    if (!t) return;
    if (t.matches('input, textarea')) cursor.classList.add('is-hidden');
    else if (t.dataset.cursor) { label.textContent = t.dataset.cursor; cursor.classList.add('is-label'); }
    else cursor.classList.add('is-link');
  });

  /* Botones magnéticos */
  $$('[data-magnetic]').forEach((el) => {
    const mx = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
    const my = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      mx((e.clientX - r.left - r.width / 2) * 0.3);
      my((e.clientY - r.top - r.height / 2) * 0.4);
    });
    el.addEventListener('pointerleave', () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, .35)' }));
  });

  /* Profundidad del lienzo del hero según el puntero */
  const hero = $('.hero');
  const layers = $$('[data-depth]', hero).map((el) => ({
    d: +el.dataset.depth,
    x: gsap.quickTo(el, 'x', { duration: 1, ease: 'power3' }),
    y: gsap.quickTo(el, 'y', { duration: 1, ease: 'power3' }),
  }));
  hero.addEventListener('pointermove', (e) => {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    layers.forEach((l) => { l.x(nx * 40 * l.d); l.y(ny * 40 * l.d); });
  });

  /* Servicios: una tarjeta con la escena animada del servicio sigue al cursor y se inclina con la velocidad */
  const preview = $('.svc-preview');
  const OFF = 190;
  const px = gsap.quickTo(preview, 'x', { duration: 0.6, ease: 'power3' });
  const py = gsap.quickTo(preview, 'y', { duration: 0.6, ease: 'power3' });
  const pr = gsap.quickTo(preview, 'rotation', { duration: 0.8, ease: 'power3' });
  let lastX = 0;
  let current = null;
  const moveCard = (e) => {
    px(e.clientX + OFF); py(e.clientY);
    pr(gsap.utils.clamp(-14, 14, (e.clientX - lastX) * 0.8));
    lastX = e.clientX;
  };
  $$('.svc-head').forEach((head) => {
    const row = head.parentElement;
    const scene = $('.svc-scene', row);
    head.addEventListener('pointerenter', (e) => {
      lastX = e.clientX;
      if (current !== row && scene) {
        current = row;
        preview.replaceChildren(scene.cloneNode(true));
        gsap.fromTo(preview.firstElementChild, { rotate: -12, scale: 0.6 }, { rotate: 0, scale: 1, duration: 0.6, ease: 'back.out(2)' });
      }
      gsap.set(preview, { x: e.clientX + OFF, y: e.clientY });
      gsap.to(preview, { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(2)' });
    });
    head.addEventListener('pointermove', moveCard);
    head.addEventListener('pointerleave', () => { pr(0); gsap.to(preview, { scale: 0, opacity: 0, duration: 0.35 }); });
  });

  /* Sectores: las capas de cada escena siguen al cursor y un foco de luz ilumina la tarjeta */
  $$('.stack-card').forEach((card) => {
    const layers = $$('.stack-scene [data-d]', card).map((el) => ({
      d: +el.dataset.d,
      x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }),
      y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }),
    }));
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--mx', (nx + 0.5) * 100 + '%');
      card.style.setProperty('--my', (ny + 0.5) * 100 + '%');
      layers.forEach((l) => { l.x(nx * 36 * l.d); l.y(ny * 36 * l.d); });
    });
    card.addEventListener('pointerleave', () => layers.forEach((l) => { l.x(0); l.y(0); }));
  });

  /* Foco de luz que sigue al cursor en logos y mosaicos */
  $$('.logo-grid a, .tile').forEach((el) => {
    const set = (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
      el.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
    };
    el.addEventListener('pointerenter', set);
    el.addEventListener('pointermove', set);
  });
}

/* =========================================================
   Chispas de diseño al hacer clic (Motion)
   ========================================================= */
function clickSparks() {
  const shapes = ['s-circle', 's-square', 's-plus', 's-dot'];
  document.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || e.target.closest('input, textarea, select, .stories, label')) return;
    for (let i = 0; i < 8; i++) {
      const s = document.createElement('span');
      s.className = 'spark ' + shapes[i % shapes.length];
      s.style.left = e.clientX + 'px';
      s.style.top = e.clientY + 'px';
      document.body.appendChild(s);
      const angle = (i / 8) * Math.PI * 2 + Math.random() * 0.5;
      const dist = 40 + Math.random() * 50;
      const tx = Math.cos(angle) * dist, ty = Math.sin(angle) * dist, rot = Math.random() * 270 - 135;
      animate(s, {
        transform: ['translate(0,0) rotate(0deg) scale(.4)', 'translate(' + tx * 0.6 + 'px,' + ty * 0.6 + 'px) rotate(' + rot * 0.6 + 'deg) scale(1.2)', 'translate(' + tx + 'px,' + ty + 'px) rotate(' + rot + 'deg) scale(0)'],
        opacity: [1, 1, 0],
      }, { duration: 0.75, ease: EASE }).then(() => s.remove());
    }
  });
}

/* =========================================================
   Lienzo de puntos del hero (onda ambiental + reacción al puntero)
   ========================================================= */
function initDots() {
  const canvas = $('.hero-dots');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const hero = $('.hero');
  const GAP = 30;
  let w = 0, h = 0, dpr = 1, pts = [];
  const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
  let running = false, visible = true, t0 = performance.now();

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = hero.clientWidth; h = hero.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pts = [];
    for (let y = GAP / 2; y < h; y += GAP) for (let x = GAP / 2; x < w; x += GAP) pts.push(x, y);
    draw(performance.now());
  }

  function draw(now) {
    ctx.clearRect(0, 0, w, h);
    const t = (now - t0) / 1000;
    mouse.x += (mouse.tx - mouse.x) * 0.15;
    mouse.y += (mouse.ty - mouse.y) * 0.15;
    for (let i = 0; i < pts.length; i += 2) {
      const x = pts[i], y = pts[i + 1];
      const wave = reduceMotion ? 0 : (Math.sin(x * 0.012 + y * 0.008 - t * 1.4) + 1) / 2;
      const dx = x - mouse.x, dy = y - mouse.y;
      const near = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 160);
      const r = 0.9 + near * 2.4 + wave * 0.35;
      ctx.fillStyle = near > 0.05 ? `rgba(255,200,0,${0.25 + near * 0.75})` : `rgba(243,239,230,${0.07 + wave * 0.09})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 6.2832);
      ctx.fill();
    }
  }

  function loop(now) {
    if (!running) return;
    draw(now);
    requestAnimationFrame(loop);
  }
  function start() { if (!running && visible && !reduceMotion) { running = true; requestAnimationFrame(loop); } }
  function stop() { running = false; }

  resize();
  window.addEventListener('resize', resize);
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    mouse.tx = e.clientX - r.left; mouse.ty = e.clientY - r.top;
    if (mouse.x < -1000) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
  }, { passive: true });
  hero.addEventListener('pointerleave', () => { mouse.tx = mouse.ty = -9999; });
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? start() : stop(); }).observe(hero);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  start();
}

export { core };
