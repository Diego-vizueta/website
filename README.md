# diegovizueta.com

Sitio personal de Diego Vizueta, diseñador UX/UI y CX. Se publica con GitHub Pages (dominio en `CNAME`).

## Estructura

- `index.html`: la página completa (SEO, JSON-LD, GTM `GTM-K9PLTGG6`).
- `css/main.css`: sistema visual y estilos.
- `src/`: código JavaScript fuente (GSAP, Motion, Lenis).
- `js/app.js`: el JavaScript compilado que carga la página. Se sube al repositorio.
- `assets/img/`: imágenes optimizadas (WebP), sprite de iconos y mapa.
- `gtm/contenedor-eventos.json`: activadores y etiquetas GA4 para importar en Google Tag Manager.

## Editar el JavaScript

```bash
npm install
npm run build   # genera js/app.js
```
