// Guías: cada una responde una pregunta real de búsqueda, con la respuesta corta al inicio
// (es lo que citan los fragmentos destacados y los buscadores con IA).
export default [
  {
    tipo: 'guia', url: '/guias/cuanto-cuesta-diseno-ux-ui-app-bancaria-ecuador/', nombre: 'Cuánto cuesta el diseño UX/UI de una app bancaria en Ecuador',
    title: 'Cuánto cuesta el diseño UX/UI de una app bancaria en Ecuador',
    description: 'Qué define el costo del diseño UX/UI de una app bancaria en Ecuador, cómo comparar propuestas y qué pedir antes de contratar. Guía práctica.',
    h1: '¿Cuánto cuesta el diseño UX/UI <em>de una app bancaria en Ecuador?</em>',
    respuesta: 'No existe una tarifa única. El costo depende sobre todo de cuántos flujos hay que diseñar, cuánta investigación se necesita y cuántas áreas deben aprobar. Para comparar propuestas, pide que todas coticen los mismos flujos y los mismos entregables.',
    body: `
<h2>Qué hace subir o bajar el costo</h2>
<div class="tabla"><table>
<thead><tr><th>Factor</th><th>Costo menor</th><th>Costo mayor</th></tr></thead>
<tbody>
<tr><td>Alcance</td><td>Un flujo, como el ingreso</td><td>App completa: cuentas, pagos, transferencias, créditos</td></tr>
<tr><td>Investigación</td><td>Ya hay datos y entrevistas</td><td>Hay que empezar desde cero</td></tr>
<tr><td>Plataformas</td><td>Una sola</td><td>iOS, Android y web</td></tr>
<tr><td>Sistema de diseño</td><td>Existe y está al día</td><td>Hay que crearlo</td></tr>
<tr><td>Aprobaciones</td><td>Un responsable</td><td>Varias áreas, seguridad y cumplimiento</td></tr>
<tr><td>Pruebas con usuarios</td><td>Una ronda</td><td>Varias rondas y perfiles</td></tr>
</tbody></table></div>
<h2>Por qué una app bancaria exige más</h2>
<ul>
  <li><strong>Seguridad:</strong> cada flujo necesita verificación, límites y mensajes de alerta.</li>
  <li><strong>Regulación:</strong> los bancos responden ante la Superintendencia de Bancos y las cooperativas ante la SEPS. La Ley Orgánica de Protección de Datos Personales también influye en qué datos se piden y cómo se explica.</li>
  <li><strong>Errores y excepciones:</strong> una transferencia tiene muchas formas de fallar, y todas necesitan una pantalla.</li>
  <li><strong>Accesibilidad:</strong> la usan personas de todas las edades, con celulares muy distintos.</li>
</ul>
<h2>Cómo se calcula una propuesta</h2>
<ol>
  <li><strong>Lista los flujos.</strong> Ejemplo: ingreso, recuperación de clave, consulta de saldo, transferencia.</li>
  <li><strong>Cuenta las pantallas y sus estados.</strong> Vacío, cargando, error y éxito también se diseñan.</li>
  <li><strong>Suma la investigación y las pruebas.</strong></li>
  <li><strong>Añade reuniones, correcciones y entrega a desarrollo.</strong></li>
</ol>
<p>Con esa lista, cualquier profesional puede estimar horas y tú puedes comparar propuestas en igualdad de condiciones.</p>
<h2>Qué preguntar antes de contratar</h2>
<ul>
  <li>¿Qué flujos están incluidos y cuáles no?</li>
  <li>¿Cuántas rondas de cambios cubre el precio?</li>
  <li>¿Se probará con usuarios reales?</li>
  <li>¿Qué archivos se entregan y de quién son?</li>
  <li>¿Habrá acompañamiento mientras se desarrolla?</li>
</ul>
<h2>Cómo empezar con un presupuesto ajustado</h2>
<p>Elige el flujo que más llamadas genera a soporte y diseña solo ese, con una ronda de pruebas. Aprenderás cómo trabaja el equipo y tendrás un resultado concreto antes de invertir en toda la app. Puedes ver un ejemplo de un flujo acotado en el <a href="/casos/coop-chone/">caso de Coop Chone</a>.</p>`,
    rel: ['/casos/coop-chone/', '/casos/banco-de-loja/', '/diseno-ux-ui/'],
  },
  {
    tipo: 'guia', url: '/guias/como-auditar-ux-ecommerce/', nombre: 'Cómo auditar la experiencia de usuario de un e-commerce',
    title: 'Cómo auditar la experiencia de usuario de un e-commerce',
    description: 'Guía paso a paso para auditar la UX de una tienda en línea: qué revisar en búsqueda, producto, carrito y pago, y cómo priorizar los problemas.',
    h1: 'Cómo auditar la experiencia de usuario <em>de un e-commerce</em>',
    respuesta: 'Recorre la tienda como cliente, desde un celular, en cinco momentos: llegada, búsqueda, producto, carrito y pago. Anota cada duda, contrasta con tus datos de analítica, prueba con unas cinco personas y corrige primero lo que impide comprar.',
    body: `
<h2>Antes de empezar</h2>
<p>Define una tarea concreta, por ejemplo «comprar un regalo de cumpleaños y recibirlo en casa». Usa un celular con datos móviles, sin iniciar sesión y sin direcciones guardadas. Así verás lo mismo que un cliente nuevo.</p>
<h2>1. Llegada</h2>
<ul>
  <li>¿Se entiende qué vende la tienda sin desplazarse?</li>
  <li>¿Alguna ventana emergente tapa el contenido?</li>
  <li>¿Carga rápido? Google recomienda que el contenido principal aparezca en 2,5 segundos o menos.</li>
</ul>
<h2>2. Búsqueda y categorías</h2>
<ul>
  <li>¿El buscador entiende errores de escritura y sinónimos?</li>
  <li>¿Los filtros usan palabras del cliente?</li>
  <li>¿Qué pasa cuando no hay resultados?</li>
</ul>
<h2>3. Página de producto</h2>
<ul>
  <li>¿Están a la vista el precio, la disponibilidad y el botón de compra?</li>
  <li>¿Se conoce el costo y el plazo de envío antes de llegar al pago?</li>
  <li>¿Las fotos muestran escala y detalle?</li>
</ul>
<h2>4. Carrito</h2>
<ul>
  <li>¿Se puede cambiar la cantidad sin perder lo demás?</li>
  <li>¿El total incluye impuestos y envío?</li>
</ul>
<h2>5. Pago</h2>
<ul>
  <li>¿Se puede comprar sin crear una cuenta?</li>
  <li>¿Cada campo es realmente necesario?</li>
  <li>Si algo falla, ¿el mensaje explica cómo resolverlo y conserva los datos?</li>
</ul>
<h2>Contrasta con datos</h2>
<p>En Google Analytics, busca en qué paso se va la gente. Con Microsoft Clarity, que es gratuito, mira grabaciones de ese paso. Los datos dicen dónde está el problema; las grabaciones y las pruebas con usuarios ayudan a entender por qué.</p>
<h2>Cómo priorizar los hallazgos</h2>
<div class="tabla"><table>
<thead><tr><th>Gravedad</th><th>Significa</th><th>Cuándo corregir</th></tr></thead>
<tbody>
<tr><td>Crítica</td><td>Impide terminar la compra</td><td>De inmediato</td></tr>
<tr><td>Alta</td><td>Muchas personas dudan o se equivocan</td><td>En el siguiente ciclo</td></tr>
<tr><td>Media</td><td>Molesta, pero se supera</td><td>Planificar</td></tr>
<tr><td>Baja</td><td>Detalle visual o de redacción</td><td>Cuando se toque esa pantalla</td></tr>
</tbody></table></div>
<h2>Errores frecuentes al auditar</h2>
<ul>
  <li>Revisar solo en computadora.</li>
  <li>Opinar sobre colores antes de comprobar si se puede comprar.</li>
  <li>Entregar una lista de cien problemas sin prioridad.</li>
</ul>`,
    rel: ['/consultoria-ux-ui-ecuador/', '/cx-research-ux-testing/', '/diseno-web-ecuador/'],
  },
  {
    tipo: 'guia', url: '/guias/diferencia-ux-ui-cx/', nombre: 'Diferencia entre UX, UI y CX',
    title: 'Diferencia entre UX, UI y CX, con ejemplos sencillos',
    description: 'Qué significan UX, UI y CX, en qué se diferencian y cuál necesita tu empresa. Explicación con un ejemplo real y una tabla comparativa.',
    h1: 'Diferencia entre <em>UX, UI y CX</em>',
    respuesta: 'UI es lo que ves y tocas en una pantalla. UX es qué tan fácil y útil te resulta usar ese producto. CX es todo lo que vives con la marca, dentro y fuera de la pantalla. La UI es parte de la UX, y la UX es parte de la CX.',
    body: `
<h2>Un ejemplo: pedir una cita médica</h2>
<ul>
  <li><strong>UI:</strong> el botón «Agendar», el calendario, el tamaño de la letra.</li>
  <li><strong>UX:</strong> encontrar una hora libre en pocos pasos y entender qué sigue.</li>
  <li><strong>CX:</strong> lo anterior, más el recordatorio, la atención en recepción y la respuesta si tienes que cambiar la cita.</li>
</ul>
<p>Una app impecable no compensa una hora de espera, y una gran atención no compensa una app en la que nadie logra agendar.</p>
<h2>Tabla comparativa</h2>
<div class="tabla"><table>
<thead><tr><th></th><th>UI</th><th>UX</th><th>CX</th></tr></thead>
<tbody>
<tr><td>Significa</td><td>Interfaz de usuario</td><td>Experiencia de usuario</td><td>Experiencia de cliente</td></tr>
<tr><td>Se ocupa de</td><td>Pantallas y componentes</td><td>Tareas y flujos</td><td>Toda la relación con la marca</td></tr>
<tr><td>Pregunta clave</td><td>¿Se ve claro?</td><td>¿Logra lo que quería?</td><td>¿Volvería y nos recomendaría?</td></tr>
<tr><td>Cómo se mide</td><td>Consistencia, accesibilidad</td><td>Tareas completadas, errores, tiempo</td><td>Satisfacción, recomendación, permanencia</td></tr>
</tbody></table></div>
<h2>¿Cuál necesita tu empresa?</h2>
<ul>
  <li><strong>La gente dice que se ve antiguo o desordenado:</strong> empieza por UI.</li>
  <li><strong>La gente no termina las tareas:</strong> empieza por UX.</li>
  <li><strong>La gente compra una vez y no vuelve:</strong> empieza por CX.</li>
</ul>
<p>En la práctica se trabajan juntas. Lo importante es el orden: primero entender, luego estructurar y al final dar forma.</p>
<h2>¿Una misma persona puede hacer las tres?</h2>
<p>Puede conocerlas y conectarlas, sí. En equipos grandes se reparten entre varios especialistas. En empresas medianas suele funcionar un perfil sénior que dirige la experiencia completa y se apoya en otros cuando hace falta.</p>`,
    rel: ['/diseno-ux-ui/', '/cx-research-ux-testing/', '/casos/veris/'],
  },
];
