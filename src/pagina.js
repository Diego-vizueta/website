/* JS de las páginas interiores (servicios, casos, guías): mismas funciones esenciales que la portada, sin GSAP. */
import { initCore } from './core.js';

initCore({ lenis: null });

// La portada muestra el botón flotante al salir del hero; aquí, al empezar a leer.
const wa = document.querySelector('.wa-float');
const update = () => wa && wa.classList.toggle('is-visible', window.scrollY > 500);
window.addEventListener('scroll', update, { passive: true });
update();
