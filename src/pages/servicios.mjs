// Páginas de servicio. Cada una apunta a una búsqueda distinta para que no compitan entre sí.
export default [
  {
    tipo: 'servicio', url: '/diseno-ux-ui/', nombre: 'Diseño UX/UI',
    title: 'Diseño UX/UI en Ecuador para apps y sitios web | Diego Vizueta',
    description: 'Servicio de diseño UX/UI en Ecuador: flujos, wireframes, prototipos e interfaces para apps y sitios web de banca, salud, medios y software.',
    eyebrow: 'Servicio', h1: 'Diseño UX/UI <em>en Ecuador</em>',
    lead: 'Diseño apps y sitios web que las personas entienden a la primera. Trabajo desde Ecuador con equipos de Latinoamérica, Estados Unidos y España.',
    body: `
<h2>Qué incluye el servicio de diseño UX/UI</h2>
<p>El diseño UX define cómo funciona un producto digital; el diseño UI, cómo se ve y cómo responde. Los trabajo juntos, porque una pantalla bonita que nadie entiende no ayuda a tu negocio.</p>
<ul>
  <li><strong>Flujos de usuario:</strong> el camino completo de cada tarea, con sus errores y casos límite.</li>
  <li><strong>Wireframes:</strong> la estructura de cada pantalla antes de decidir colores.</li>
  <li><strong>Prototipos interactivos:</strong> una versión que tu equipo puede tocar y probar con usuarios.</li>
  <li><strong>Interfaz final:</strong> pantallas, componentes y estados listos para desarrollo.</li>
</ul>
<h2>Cómo trabajo: crear, medir y aprender</h2>
<ol>
  <li><strong>Crear.</strong> Convierto la idea en flujos y prototipos para discutir sobre algo concreto, no sobre suposiciones.</li>
  <li><strong>Medir.</strong> Pongo el prototipo frente a usuarios reales para ver qué funciona, qué confunde y qué sobra.</li>
  <li><strong>Aprender.</strong> Cada hallazgo vuelve al diseño, junto al equipo de desarrollo.</li>
</ol>
<h2>Para quién es</h2>
<p>Para empresas que van a lanzar una app o un sitio, o que ya tienen uno y notan que los usuarios abandonan, llaman a soporte o no terminan lo que empezaron. Tengo experiencia en <a href="/casos/coop-chone/">banca móvil</a>, <a href="/casos/veris/">salud</a>, <a href="/casos/primicias/">medios digitales</a> y <a href="/casos/aps/">software de gestión</a>.</p>`,
    faq: [
      ['¿Entregas solo el diseño o también el desarrollo?', 'Las dos opciones son posibles. Puedo entregar el diseño listo para tu equipo de desarrollo o encargarme también del sitio web, porque además de diseñador soy tecnólogo en desarrollo de software.'],
      ['¿Necesito tener todo definido para empezar?', 'No. Basta con saber qué problema quieres resolver y para quién. Definir el alcance es parte del trabajo.'],
      ['¿Trabajas con equipos que ya tienen diseñadores?', 'Sí. Hoy dirijo el equipo de Diseño UX/UI en Primicias, así que estoy acostumbrado a sumarme a equipos, ordenar el proceso y coordinar con desarrollo.'],
    ],
    rel: ['/consultoria-ux-ui-ecuador/', '/cx-research-ux-testing/', '/guias/diferencia-ux-ui-cx/'],
  },
  {
    tipo: 'servicio', url: '/consultoria-ux-ui-ecuador/', nombre: 'Consultoría UX/UI',
    title: 'Consultoría UX/UI en Ecuador | Diego Vizueta',
    description: 'Consultoría UX/UI en Ecuador: auditoría de experiencia, prioridades claras y acompañamiento a equipos de producto de banca, salud, medios y software.',
    eyebrow: 'Servicio', h1: 'Consultoría UX/UI <em>en Ecuador</em>',
    lead: 'Para equipos que ya tienen un producto digital y necesitan saber qué mejorar primero, por qué y cómo hacerlo.',
    body: `
<h2>Cuándo conviene una consultoría UX/UI</h2>
<ul>
  <li>Tu app o sitio funciona, pero las personas abandonan a mitad de una tarea.</li>
  <li>Vas a rediseñar y quieres decidir con evidencia, no por gustos.</li>
  <li>Tu equipo de desarrollo avanza sin un criterio común de diseño.</li>
  <li>Trabajas con un proveedor externo y necesitas a alguien que cuide la experiencia.</li>
</ul>
<h2>Qué recibes</h2>
<ul>
  <li><strong>Auditoría de experiencia:</strong> revisión de los flujos principales, con cada problema explicado y ubicado.</li>
  <li><strong>Prioridades:</strong> qué corregir primero según su impacto en el usuario y el esfuerzo de desarrollo.</li>
  <li><strong>Propuesta de solución:</strong> wireframes o prototipos de los puntos críticos.</li>
  <li><strong>Acompañamiento:</strong> sesiones con diseño, desarrollo y negocio para que las decisiones se mantengan.</li>
</ul>
<h2>Experiencia coordinando equipos</h2>
<p>En <a href="/casos/primicias/">Primicias</a> dirijo el equipo de Diseño UX/UI y valido soluciones junto al equipo de Hiberus, en España. Con <a href="/casos/banco-de-loja/">Banco de Loja</a> trabajé en talleres con su equipo para entender a sus clientes. En ambos casos la clave fue la misma: sentar a negocio, diseño y tecnología en la misma mesa.</p>
<p>Si quieres hacer una primera revisión por tu cuenta, empieza con mi guía para <a href="/guias/como-auditar-ux-ecommerce/">auditar la experiencia de usuario de un e-commerce</a>.</p>`,
    faq: [
      ['¿Qué diferencia hay entre consultoría y diseño UX/UI?', 'En la consultoría el foco es diagnosticar, priorizar y guiar a tu equipo. En el servicio de diseño me encargo de producir las pantallas y prototipos completos. Se pueden combinar.'],
      ['¿La consultoría puede ser remota?', 'Sí. Trabajo de forma remota desde Ecuador con equipos de varios países, con videollamadas y pizarras compartidas.'],
      ['¿Qué necesitas para empezar?', 'Acceso al producto, una idea de tus objetivos y, si existen, datos de uso o quejas frecuentes de tus clientes.'],
    ],
    rel: ['/diseno-ux-ui/', '/cx-research-ux-testing/', '/guias/como-auditar-ux-ecommerce/'],
  },
  {
    tipo: 'servicio', url: '/cx-research-ux-testing/', nombre: 'CX Research y UX Testing',
    title: 'CX Research y UX Testing: pruebas con usuarios | Diego Vizueta',
    description: 'Investigación de experiencia de cliente (CX) y pruebas de usabilidad en Ecuador y Latinoamérica para validar decisiones antes de invertir en desarrollo.',
    eyebrow: 'Servicio', h1: 'CX Research <em>y UX Testing</em>',
    lead: 'Hablo con tus clientes y observo cómo usan tu producto, para que decidas con evidencia antes de invertir en desarrollo.',
    body: `
<h2>Dos preguntas distintas</h2>
<p><strong>CX Research</strong> responde qué vive tu cliente en toda su relación con la marca: la app, la web, la agencia, la llamada. <strong>UX Testing</strong> responde si una persona logra completar una tarea concreta en una pantalla o un prototipo.</p>
<h2>Métodos que uso</h2>
<ul>
  <li><strong>Entrevistas:</strong> para entender motivos, miedos y el lenguaje real de tus clientes.</li>
  <li><strong>Pruebas de usabilidad:</strong> la persona intenta una tarea y yo observo dónde duda.</li>
  <li><strong>Talleres con tu equipo:</strong> para reunir lo que ventas, soporte y operaciones ya saben.</li>
  <li><strong>Datos de uso:</strong> mapas de calor, grabaciones y analítica para ver qué pasa a escala.</li>
</ul>
<h2>Cómo es una prueba de usabilidad</h2>
<ol>
  <li>Definimos qué decisión depende del resultado.</li>
  <li>Elegimos las tareas y el perfil de las personas.</li>
  <li>Realizo las sesiones, en persona o a distancia.</li>
  <li>Entrego hallazgos ordenados por gravedad, con una propuesta para cada uno.</li>
</ol>
<p>Se puede probar un boceto, un prototipo o un producto publicado. Cuanto antes, más barato es corregir. Un ejemplo de trabajo conjunto es el taller con <a href="/casos/banco-de-loja/">Banco de Loja</a>.</p>`,
    faq: [
      ['¿Con cuántas personas se hace una prueba de usabilidad?', 'Para encontrar los problemas más frecuentes suele bastar con unas cinco personas por perfil de usuario. Si necesitas cifras estadísticas, se usa otro método con una muestra mayor.'],
      ['¿Se puede probar antes de programar?', 'Sí, y es lo más recomendable. Un prototipo interactivo permite detectar problemas antes de escribir código.'],
      ['¿Qué formación tienes en investigación?', 'Soy especialista en CX Research y UX Testing (PLA, Colombia) y especialista UX/UI (UBA, Argentina).'],
    ],
    rel: ['/diseno-ux-ui/', '/guias/diferencia-ux-ui-cx/', '/guias/como-auditar-ux-ecommerce/'],
  },
  {
    tipo: 'servicio', url: '/diseno-web-ecuador/', nombre: 'Diseño web',
    title: 'Diseño web en Ecuador: sitios claros y rápidos | Diego Vizueta',
    description: 'Diseño y desarrollo web en Ecuador: sitios rápidos, claros y preparados para Google, con experiencia de usuario, medición y base técnica en software.',
    eyebrow: 'Servicio', h1: 'Diseño web <em>en Ecuador</em>',
    lead: 'Sitios web que explican bien lo que haces, cargan rápido y convierten visitas en conversaciones.',
    body: `
<h2>Qué incluye</h2>
<ul>
  <li><strong>Estructura y contenido:</strong> qué decir, en qué orden y con qué palabras te buscan.</li>
  <li><strong>Diseño UX/UI:</strong> una interfaz propia, pensada primero para el celular.</li>
  <li><strong>Desarrollo front-end:</strong> código ligero, accesible y fácil de mantener.</li>
  <li><strong>SEO técnico:</strong> títulos, datos estructurados, sitemap y velocidad de carga.</li>
  <li><strong>Medición:</strong> Google Analytics, Tag Manager y Microsoft Clarity para saber qué funciona.</li>
</ul>
<h2>Diseño y código en la misma persona</h2>
<p>Soy ingeniero en Diseño Gráfico y tecnólogo en Desarrollo de Software. Por eso lo que ves en el diseño es lo que termina publicado. El sitio que estás leyendo es un ejemplo: lo diseñé como una muestra de mi forma de trabajar.</p>
<h2>Qué hace que un sitio web funcione</h2>
<ul>
  <li>En pocos segundos se entiende qué ofreces y para quién.</li>
  <li>Cada página responde una sola búsqueda.</li>
  <li>El contacto está siempre a un toque.</li>
  <li>Carga rápido incluso con datos móviles.</li>
</ul>`,
    faq: [
      ['¿Haces tiendas en línea?', 'Puedo diseñar la experiencia de compra y la interfaz de una tienda. La plataforma y las integraciones se definen según tu catálogo, tus medios de pago y tu equipo.'],
      ['¿Rediseñas sitios que ya existen?', 'Sí. Primero reviso qué contenido y qué páginas ya reciben visitas, para no perder lo que funciona.'],
      ['¿El sitio quedará en el primer lugar de Google?', 'Nadie puede garantizar una posición. Lo que sí puedo hacer es entregar un sitio técnicamente correcto, rápido y con contenido útil, que es la base para posicionarse.'],
    ],
    rel: ['/diseno-ux-ui/', '/consultoria-ux-ui-ecuador/', '/guias/como-auditar-ux-ecommerce/'],
  },
];
