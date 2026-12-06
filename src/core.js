/* =========================================================
   Funciones esenciales: atribución, medición, menú, acordeón,
   navegación activa, cabecera, galería y formulario.
   Funcionan igual con o sin animaciones.
   ========================================================= */
import { animate } from 'motion/mini';

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE = [0.23, 1, 0.32, 1];

export function initCore({ lenis, onMenu }) {
  const dataLayer = (window.dataLayer = window.dataLayer || []);

  /* ---------- 1. Atribución UTM / gclid ---------- */
  const ATTR_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'];
  const STORAGE_KEY = 'dv_attribution';
  let attribution = {};
  try { attribution = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}'); } catch (e) { attribution = {}; }
  const params = new URLSearchParams(window.location.search);
  const fresh = {};
  ATTR_KEYS.forEach((k) => { if (params.get(k)) fresh[k] = params.get(k); });
  if (Object.keys(fresh).length) {
    fresh.landing_page = window.location.href;
    attribution = fresh; // una campaña nueva reemplaza a la anterior en esta sesión
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attribution)); } catch (e) { /* modo privado */ }
  }
  const attributionParams = () => {
    const out = {};
    ATTR_KEYS.forEach((k) => { if (attribution[k]) out['attribution_' + k] = attribution[k]; });
    return out;
  };
  const track = (event, data) => {
    dataLayer.push(Object.assign({ event }, attributionParams(), data || {}));
    // Microsoft Clarity (cargado por GTM): evento personalizado + etiqueta de la sesión, para filtrar grabaciones
    // por whatsapp_click, contact_form_submit, cv_click u outbound_click. Si Clarity aún no cargó, se encola.
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    window.clarity('event', event);
    window.clarity('set', 'accion', event);
    if (data && data.cta_location) window.clarity('set', 'ubicacion', String(data.cta_location));
  };

  /* Mensaje de WhatsApp con el origen de campaña */
  const WA_TEXT = 'Hola Diego, vi tu web diegovizueta.com y quiero conversar sobre un proyecto.';
  $$('[data-wa]').forEach((link) => {
    let text = WA_TEXT;
    if (attribution.utm_source) text += ' [origen: ' + attribution.utm_source + (attribution.utm_campaign ? ' / ' + attribution.utm_campaign : '') + ']';
    const url = new URL(link.getAttribute('href'));
    url.searchParams.set('text', text);
    link.setAttribute('href', url.toString());
  });

  /* ---------- 2. Medición de clics ---------- */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-track]');
    if (!el) return;
    const type = el.getAttribute('data-track');
    const location = el.getAttribute('data-location') || 'desconocido';
    if (type === 'whatsapp') track('whatsapp_click', { cta_location: location });
    else if (type === 'cv') track('cv_click', { cta_location: location });
    else if (type === 'outbound') track('outbound_click', { cta_location: location, link_url: el.href });
  });

  /* ---------- 3. Enlaces internos con scroll suave ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    const target = id.length > 1 ? document.querySelector(id) : null;
    if (!target) return;
    e.preventDefault();
    setMenu(false);
    if (lenis) lenis.scrollTo(target, { offset: id === '#inicio' ? 0 : -72, duration: 1.4 });
    else target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    history.replaceState(null, '', id);
    // Accesibilidad: mueve el foco al destino sin volver a desplazar
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });

  /* ---------- 4. Menú móvil ---------- */
  const toggle = $('.menu-toggle');
  const nav = $('#menu-principal');
  const header = $('.site-header');
  function setMenu(open) {
    if (!toggle || !nav) return;
    if ((toggle.getAttribute('aria-expanded') === 'true') === open) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    nav.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (lenis) open ? lenis.stop() : lenis.start();
    onMenu && onMenu(open);
  }
  if (toggle && nav) {
    toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
    });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', (mq) => { if (mq.matches) setMenu(false); });
  }

  /* ---------- 5. Cabecera: se oculta al bajar y vuelve al subir ---------- */
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    if (!nav.classList.contains('is-open')) header.classList.toggle('is-hidden', y > lastY && y > 400);
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 6. Acordeón de servicios ---------- */
  $$('.svc-head').forEach((btn) => {
    const body = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      btn.parentElement.classList.toggle('is-open', open);
      document.dispatchEvent(new CustomEvent('svc:toggle', { detail: { row: btn.parentElement, open } }));
      if (reduceMotion) { body.hidden = !open; return; }
      if (open) {
        body.hidden = false;
        const h = body.scrollHeight;
        animate(body, { height: ['0px', h + 'px'], opacity: [0, 1] }, { duration: 0.6, ease: EASE }).then(() => { body.style.height = ''; });
        body.querySelectorAll('.tags li').forEach((li, i) => animate(li, { transform: ['translateY(14px)', 'translateY(0)'], opacity: [0, 1] }, { duration: 0.5, delay: 0.15 + i * 0.05, ease: EASE }));
      } else {
        animate(body, { height: [body.scrollHeight + 'px', '0px'], opacity: [1, 0] }, { duration: 0.45, ease: EASE }).then(() => { body.hidden = true; body.style.height = ''; });
      }
    });
  });

  /* ---------- 7. Galería de historias: arrastrar con el ratón + barra de progreso ---------- */
  const stories = $('.stories');
  const bar = $('.stories-bar span');
  if (stories) {
    const updateBar = () => {
      const max = stories.scrollWidth - stories.clientWidth;
      const visible = stories.clientWidth / stories.scrollWidth;
      const p = max > 0 ? visible + (1 - visible) * (stories.scrollLeft / max) : 1;
      bar && bar.style.setProperty('--p', p.toFixed(3));
    };
    stories.addEventListener('scroll', updateBar, { passive: true });
    window.addEventListener('resize', updateBar);
    updateBar();

    let down = false, startX = 0, startLeft = 0, moved = false;
    stories.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = false; startX = e.clientX; startLeft = stories.scrollLeft;
    });
    window.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) { moved = true; stories.classList.add('is-dragging'); }
      if (moved) stories.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!down) return;
      down = false;
      if (moved) {
        // Suelta y encaja en la tarjeta más cercana
        const card = stories.querySelector('.story');
        const step = card.getBoundingClientRect().width + 20;
        const target = Math.round(stories.scrollLeft / step) * step;
        stories.scrollTo({ left: target, behavior: reduceMotion ? 'auto' : 'smooth' });
        setTimeout(() => stories.classList.remove('is-dragging'), 400);
      }
    });
    stories.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const step = stories.querySelector('.story').getBoundingClientRect().width + 20;
      stories.scrollBy({ left: e.key === 'ArrowRight' ? step : -step, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- 8. Formulario de contacto ---------- */
  const form = $('#contact-form');
  if (form) {
    const status = $('.form-status', form);
    const submitBtn = $('button[type="submit"]', form);
    const submitLabel = $('span', submitBtn);

    ATTR_KEYS.concat('landing_page').forEach((k) => {
      const input = form.querySelector('input[name="' + k + '"]');
      if (input) input.value = attribution[k] || (k === 'landing_page' ? window.location.href : '');
    });

    const validateField = (input) => {
      const error = document.getElementById(input.id + '-error');
      const valid = input.checkValidity() && (!input.required || input.value.trim() !== '');
      input.setAttribute('aria-invalid', valid ? 'false' : 'true');
      if (error) {
        error.hidden = valid;
        if (valid) input.removeAttribute('aria-describedby');
        else input.setAttribute('aria-describedby', error.id);
      }
      return valid;
    };

    const fields = $$('.field input, .field textarea', form);
    fields.forEach((input) => {
      input.addEventListener('blur', () => { if (input.value) validateField(input); });
      input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') validateField(input); });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let firstInvalid = null;
      fields.forEach((input) => { if (!validateField(input) && !firstInvalid) firstInvalid = input; });
      if (firstInvalid) {
        status.textContent = 'Revisa los campos marcados.';
        status.className = 'form-status is-error';
        firstInvalid.focus();
        if (!reduceMotion) animate(form, { transform: ['translateX(0)', 'translateX(-10px)', 'translateX(10px)', 'translateX(-6px)', 'translateX(6px)', 'translateX(0)'] }, { duration: 0.45 });
        return;
      }

      submitBtn.disabled = true;
      submitLabel.textContent = 'Enviando…';
      status.textContent = '';
      status.className = 'form-status';

      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then((res) => { if (!res.ok) throw new Error('HTTP ' + res.status); return res.json().catch(() => ({})); })
        .then(() => {
          form.reset();
          fields.forEach((input) => input.removeAttribute('aria-invalid'));
          status.textContent = '¡Gracias! Tu mensaje se envió correctamente. Te responderé pronto.';
          status.className = 'form-status is-success';
          track('contact_form_submit', { form_id: 'contacto' });
        })
        .catch(() => {
          status.textContent = 'No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme por WhatsApp.';
          status.className = 'form-status is-error';
        })
        .finally(() => {
          submitBtn.disabled = false;
          submitLabel.textContent = 'Enviar mensaje';
        });
    });
  }

  /* ---------- 9. Enlace activo en el menú ---------- */
  const navLinks = $$('.main-nav a[href^="#"]');
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => {
          const on = a.getAttribute('href') === '#' + entry.target.id;
          a.classList.toggle('is-active', on);
          if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => io.observe(s));
  }

  /* ---------- 10. Botón flotante de WhatsApp ---------- */
  const waFloat = $('.wa-float');
  const hero = $('.hero');
  const contact = $('#contacto');
  if (waFloat && hero && 'IntersectionObserver' in window) {
    let heroVisible = true, contactVisible = false;
    const update = () => waFloat.classList.toggle('is-visible', !heroVisible && !contactVisible);
    new IntersectionObserver(([en]) => { heroVisible = en.isIntersecting; update(); }).observe(hero);
    if (contact) new IntersectionObserver(([en]) => { contactVisible = en.isIntersecting; update(); }).observe(contact);
  }

  /* ---------- 11. Mapa: el nombre de cada país aparece por turnos y al pasar el cursor ---------- */
  const map = $('.map');
  const tip = map && $('.map-tip', map);
  const pinsSvg = map && $('.map-pins', map);
  if (map && tip && pinsSvg) {
    const VB = { w: 81.5, h: 70.28 };
    const pins = $$('.pin', pinsSvg);
    const chips = $$('.countries li', map);
    const label = $('span', tip);
    let i = 0, timer = null, inView = false, hovering = false;
    const show = (pin) => {
      // GSAP puede reescribir translate(x y) como matrix(a,b,c,d,x,y): x e y son siempre los dos últimos
      const n = pin.getAttribute('transform').match(/-?[\d.]+/g).map(Number);
      const x = n[n.length - 2], y = n[n.length - 1];
      const r = pinsSvg.getBoundingClientRect();
      const f = map.getBoundingClientRect();
      tip.style.left = r.left - f.left + (x / VB.w) * r.width + 'px';
      tip.style.top = r.top - f.top + (y / VB.h) * r.height + 'px';
      label.textContent = pin.dataset.country;
      tip.classList.add('is-on');
      pins.forEach((p) => p.classList.toggle('is-active', p === pin));
      chips.forEach((c) => c.classList.toggle('is-active', c.textContent === pin.dataset.country));
    };
    const hide = () => {
      tip.classList.remove('is-on');
      pins.forEach((p) => p.classList.remove('is-active'));
      chips.forEach((c) => c.classList.remove('is-active'));
    };
    /* Recorrido automático: cada país se enciende y se apaga, uno tras otro */
    const step = () => {
      tip.classList.remove('is-on');
      setTimeout(() => { if (!hovering && inView) show(pins[i++ % pins.length]); }, 250);
    };
    const start = () => { if (reduceMotion || timer || hovering || !inView) return; step(); timer = setInterval(step, 1900); };
    const stop = () => { clearInterval(timer); timer = null; };
    pins.forEach((pin) => {
      pin.addEventListener('pointerenter', () => { hovering = true; stop(); show(pin); });
      pin.addEventListener('pointerleave', () => { hovering = false; hide(); setTimeout(start, 600); });
    });
    chips.forEach((chip) => {
      const pin = pins.find((p) => p.dataset.country === chip.textContent);
      if (!pin) return;
      chip.addEventListener('pointerenter', () => { hovering = true; stop(); show(pin); });
      chip.addEventListener('pointerleave', () => { hovering = false; hide(); setTimeout(start, 600); });
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([en]) => { inView = en.isIntersecting; if (inView) start(); else { stop(); hide(); } }, { threshold: 0.35 }).observe(map);
    }
  }

  /* =========================================================
     12. "tech": contador de visitas (abacus.jasoncameron.dev, gratis, sin cookies)
     Suma 1 por sesión del navegador; en localhost solo lee, para no inflar el número.
     Ver el total: https://abacus.jasoncameron.dev/get/diegovizueta-com/tech
     ========================================================= */
  const techOut = document.querySelector('[data-tech]');
  if (techOut) {
    const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
    let hit = false;
    try { hit = !local && !sessionStorage.getItem('dv-tech'); if (hit) sessionStorage.setItem('dv-tech', '1'); } catch (e) { /* sin sessionStorage: solo lee */ }
    fetch(`https://abacus.jasoncameron.dev/${hit ? 'hit' : 'get'}/diegovizueta-com/tech`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => {
        if (typeof d.value !== 'number') return;
        techOut.textContent = d.value.toLocaleString('es-EC');
        techOut.closest('.tech-stat').hidden = false;
      })
      .catch(() => {});
  }

  /* =========================================================
     13. Carrusel de fotos (#galeria): scroll nativo con snap + flechas, puntos y teclado
     ========================================================= */
  const gal = document.querySelector('[data-gallery]');
  if (gal) {
    const rail = $('.gal-track', gal);
    const slides = $$('.gal-slide', gal);
    const prev = $('[data-gal-prev]', gal);
    const next = $('[data-gal-next]', gal);
    const dotsBox = $('.gal-dots', gal);
    const count = $('.gal-count', gal);
    const dots = slides.map((s, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'gal-dot';
      b.setAttribute('aria-label', `Foto ${i + 1} de ${slides.length}`);
      b.addEventListener('click', () => go(i));
      dotsBox.appendChild(b);
      return b;
    });
    let cur = 0;
    const step = () => slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : rail.clientWidth;
    const go = (i) => {
      const n = Math.max(0, Math.min(slides.length - 1, i));
      rail.scrollTo({ left: slides[n].offsetLeft - slides[0].offsetLeft, behavior: reduceMotion ? 'auto' : 'smooth' });
    };
    const sync = () => {
      cur = Math.round(rail.scrollLeft / step());
      const end = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
      if (end) cur = slides.length - 1;
      dots.forEach((d, i) => d.setAttribute('aria-current', i === cur ? 'true' : 'false'));
      if (count) count.textContent = `${String(cur + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      prev.disabled = rail.scrollLeft <= 4;
      next.disabled = end;
    };
    prev.addEventListener('click', () => go(cur - 1));
    next.addEventListener('click', () => go(cur + 1));
    rail.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
    rail.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
    });
    addEventListener('resize', sync);
    sync();
  }

  return { track, setMenu };
}
