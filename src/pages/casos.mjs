// Casos de estudio. Regla: solo hechos confirmados por Diego. Para añadir métricas, agrega
// resultados: [['+32 %', 'más compras completadas']] al caso y vuelve a generar las páginas.
export default [
  {
    tipo: 'caso', url: '/casos/banco-de-loja/', nombre: 'Banco de Loja', sector: 'Banca',
    title: 'Caso Banco de Loja: diseño UX de banca digital | Diego Vizueta',
    description: 'Cómo trabajé con el equipo de Banco de Loja en talleres de experiencia de cliente para diseñar una nueva banca digital. Caso de diseño UX en Ecuador.',
    h1: 'Banco de Loja: <em>una nueva banca digital</em>',
    lead: 'Talleres con el equipo del banco para entender a sus clientes y diseñar juntos una nueva etapa de transformación digital.',
    img: ['/assets/img/galeria/banco-de-loja-banca-digital.webp', 1200, 900, 'Edificio del Banco de Loja y Diego Vizueta junto a Lorena del Pozo, directora de Marketing y Experiencia del banco'],
    ficha: [['Sector', 'Banca'], ['País', 'Ecuador'], ['Mi rol', 'Diseño UX/UI y CX'], ['Junto a', 'Lorena del Pozo, directora de Marketing y Experiencia']],
    body: `
<h2>El reto</h2>
<p>Una banca digital no es solo una app: es la forma en que una persona confía su dinero a una pantalla. El reto era pensar esa experiencia desde el cliente y no desde los productos internos del banco.</p>
<h2>Qué hice</h2>
<ul>
  <li>Trabajé junto a Lorena del Pozo, directora de Marketing y Experiencia, y su equipo.</li>
  <li>Participé en talleres presenciales con pizarra y notas adhesivas, para poner en común lo que cada área sabe de sus clientes.</li>
  <li>Llevé esas conversaciones al diseño de la nueva experiencia de banca digital.</li>
</ul>
<figure><img src="/assets/img/novedades/banco-de-loja-960.webp" width="960" height="516" alt="Taller de trabajo con el equipo de Banco de Loja, con notas adhesivas sobre la mesa y una pizarra al fondo" loading="lazy" decoding="async"></figure>
<h2>Por qué empezar con un taller</h2>
<p>En un banco, marketing, operaciones, tecnología y atención al cliente ven partes distintas del mismo problema. Un taller las junta antes de dibujar la primera pantalla. Así se evita rediseñar después porque faltaba una regla o una excepción.</p>
<h2>Qué puede aprovechar otra entidad financiera</h2>
<ul>
  <li>Escribe las tareas con palabras del cliente: «pagar la luz», no «débitos recurrentes».</li>
  <li>Diseña primero los momentos de duda: un error, un saldo insuficiente, una clave olvidada.</li>
  <li>Incluye a quien atiende reclamos. Suele ser quien mejor conoce los problemas.</li>
</ul>`,
    externo: ['https://www.bancodeloja.fin.ec/', 'Conocer Banco de Loja'],
    rel: ['/casos/coop-chone/', '/cx-research-ux-testing/', '/guias/cuanto-cuesta-diseno-ux-ui-app-bancaria-ecuador/'],
  },
  {
    tipo: 'caso', url: '/casos/veris/', nombre: 'Veris', sector: 'Salud',
    title: 'Caso Veris: UX para comprar exámenes de laboratorio | Diego Vizueta',
    description: 'Prototipo UX/UI del flujo de compra de exámenes de laboratorio de Veris: menos pasos y decisiones claras. Caso de diseño UX en salud en Ecuador.',
    h1: 'Veris: <em>comprar un examen sin complicarse</em>',
    lead: 'Prototipé el flujo de compra de exámenes de laboratorio para que fuera tan fácil como la promesa de la marca: «Hacemos fácil cuidarte».',
    img: ['/assets/img/galeria/veris-equipo-y-ceo.webp', 1200, 900, 'Diego Vizueta con el equipo de UX/UI y transformación digital de Veris, y junto a Jorge Wills, CEO de la empresa'],
    ficha: [['Sector', 'Salud'], ['País', 'Ecuador'], ['Mi rol', 'Prototipado UX/UI'], ['Junto a', 'Jorge Wills, CEO, y el equipo de UX/UI y transformación digital']],
    body: `
<h2>El reto</h2>
<p>Comprar un examen de laboratorio tiene una dificultad particular: los nombres son técnicos y quien compra no siempre sabe qué necesita ni cómo debe prepararse. Además, suele hacerlo con algo de preocupación. Cada paso de más pesa el doble.</p>
<h2>Qué hice</h2>
<ul>
  <li>Prototipé el flujo de compra de exámenes de laboratorio de principio a fin.</li>
  <li>Reduje pasos y dejé una decisión clara por pantalla.</li>
  <li>Trabajé junto a Jorge Wills, CEO de Veris, y al equipo de UX/UI y transformación digital.</li>
</ul>
<h2>Los criterios detrás del diseño</h2>
<ul>
  <li><strong>UX que convierte:</strong> el paciente sabe siempre en qué paso está y qué falta.</li>
  <li><strong>UI que inspira confianza:</strong> información ordenada, sin ruido ni promociones que distraigan.</li>
  <li><strong>CX que acompaña:</strong> la experiencia se piensa desde que surge la necesidad hasta que se realiza el examen.</li>
</ul>
<h2>Qué puede aprovechar otra empresa de salud</h2>
<ul>
  <li>Permite buscar por el nombre común del examen, además del técnico.</li>
  <li>Muestra la preparación necesaria, como el ayuno, antes del pago y no después.</li>
  <li>Prueba el flujo con personas mayores y en celulares sencillos.</li>
</ul>`,
    externo: ['https://www.veris.com.ec/', 'Conocer Veris'],
    rel: ['/diseno-ux-ui/', '/casos/banco-de-loja/', '/cx-research-ux-testing/'],
  },
  {
    tipo: 'caso', url: '/casos/primicias/', nombre: 'Primicias', sector: 'Medios',
    title: 'Caso Primicias: dirección de diseño UX/UI en un medio | Diego Vizueta',
    description: 'Dirección del equipo de Diseño UX/UI de Primicias (Ecuador) junto a Hiberus (España). Caso de diseño UX en un medio digital de noticias.',
    h1: 'Primicias: <em>dirigir el diseño de un medio digital</em>',
    lead: 'Dirijo el equipo de Diseño UX/UI de Primicias y coordino el trabajo con el equipo de Hiberus, en España.',
    img: ['/assets/img/galeria/primicias-equipo-transformacion-digital.webp', 1200, 900, 'Diego Vizueta con el equipo de transformación digital de Primicias'],
    ficha: [['Sector', 'Medios digitales'], ['Países', 'Ecuador y España'], ['Mi rol', 'Director de Diseño UX/UI'], ['Junto a', 'Equipo de transformación digital y Hiberus']],
    body: `
<h2>El reto</h2>
<p>Un medio de noticias publica todo el día y su audiencia llega con prisa, casi siempre desde el celular. El diseño tiene que dar una lectura clara y rápida sin frenar a la redacción ni al equipo técnico, que está repartido en dos países.</p>
<h2>Qué hago</h2>
<ul>
  <li>Dirijo el equipo de Diseño UX/UI.</li>
  <li>Sincronizo diseño y desarrollo con el equipo tecnológico de Hiberus.</li>
  <li>Valido que cada solución responda a los objetivos de la institución.</li>
  <li>Planifico incrementos e iteraciones, en lugar de rediseños gigantes.</li>
</ul>
<figure><img src="/assets/img/galeria/hiberus-espana-primicias.webp" width="1200" height="900" alt="Sesión de trabajo remota entre Hiberus, en España, y Primicias, en Ecuador" loading="lazy" decoding="async"></figure>
<h2>Cómo se coordina diseño entre Ecuador y España</h2>
<ul>
  <li><strong>Una sola fuente de verdad:</strong> el diseño vigente vive en un solo lugar.</li>
  <li><strong>Validar temprano:</strong> es mejor revisar un avance que corregir algo terminado.</li>
  <li><strong>Decisiones escritas:</strong> con varias horas de diferencia, lo que no se escribe se pierde.</li>
</ul>
<h2>Qué puede aprovechar otro medio</h2>
<ul>
  <li>Mide la lectura, no solo las páginas vistas.</li>
  <li>Reserva el espacio de los anuncios para que el texto no salte mientras se lee.</li>
  <li>Diseña plantillas que la redacción pueda usar sin pedir ayuda.</li>
</ul>`,
    externo: ['https://www.primicias.ec/', 'Visitar Primicias'],
    rel: ['/consultoria-ux-ui-ecuador/', '/casos/aps/', '/diseno-ux-ui/'],
  },
  {
    tipo: 'caso', url: '/casos/coop-chone/', nombre: 'Coop Chone', sector: 'Banca móvil',
    title: 'Caso Coop Chone: diseño UX/UI de app de banca móvil | Diego Vizueta',
    description: 'Diseño UX/UI del ingreso a la app de banca móvil de la cooperativa Coop Chone, con usuario, PIN o huella. Caso de diseño fintech en Ecuador.',
    h1: 'Coop Chone: <em>entrar al banco desde el celular</em>',
    lead: 'Diseño del ingreso a la app de banca móvil de la cooperativa, desarrollado junto a Sifizsoft.',
    img: ['/assets/img/galeria/coop-chone-app-banca-movil.webp', 1200, 900, 'Tres pantallas de la app de Coop Chone: código de seguridad, bienvenida y acceso con usuario, PIN o huella'],
    ficha: [['Sector', 'Cooperativa de ahorro y crédito'], ['País', 'Ecuador'], ['Mi rol', 'Diseño UX e interacción'], ['Empresa', 'Sifizsoft S.A.']],
    body: `
<h2>El reto</h2>
<p>El ingreso es la pantalla que más se repite en una app bancaria. Tiene que ser segura sin sentirse como un obstáculo, y clara para socios con distinta experiencia digital.</p>
<h2>Qué diseñé</h2>
<ul>
  <li><strong>Bienvenida con dos caminos:</strong> «Acceder» para quien ya es socio y «Quiero ser socio» para quien llega por primera vez.</li>
  <li><strong>Tres formas de ingresar:</strong> usuario, PIN o huella, según lo que le resulte más cómodo a cada persona.</li>
  <li><strong>Código de seguridad:</strong> un teclado numérico propio, con teclas grandes.</li>
  <li><strong>Ayuda a la vista:</strong> contacto, ubicación y soporte disponibles antes de iniciar sesión.</li>
</ul>
<h2>Decisiones que cuidan la confianza</h2>
<p>La pantalla recuerda «Cuida tus contraseñas, no las compartas con nadie» justo donde se usan. Es un mensaje breve, en el momento correcto, y educa mejor que un aviso largo que nadie lee. El verde y el naranja de la cooperativa se reservan para la marca y las acciones principales.</p>
<h2>Qué puede aprovechar otra cooperativa</h2>
<ul>
  <li>No escondas la ayuda detrás del inicio de sesión: quien no puede entrar es quien más la necesita.</li>
  <li>Ofrece la huella, pero mantén siempre otra alternativa.</li>
  <li>Explica los errores con una salida concreta, no con un código.</li>
</ul>`,
    rel: ['/guias/cuanto-cuesta-diseno-ux-ui-app-bancaria-ecuador/', '/casos/banco-de-loja/', '/diseno-ux-ui/'],
  },
  {
    tipo: 'caso', url: '/casos/aps/', nombre: 'Advanced Post Solutions', sector: 'Software',
    title: 'Caso APS: prototipo UX de un sistema web para EE. UU. | Diego Vizueta',
    description: 'Flujo de usuario y prototipo interactivo de una aplicación web de gestión para Advanced Post Solutions (APS), en Estados Unidos. Caso de UX en software.',
    h1: 'APS: <em>un sistema completo en un prototipo</em>',
    lead: 'Flujo de usuario y prototipo interactivo de una aplicación web de gestión para un cliente de Estados Unidos.',
    img: ['/assets/img/galeria/aps-prototipado-sistema.webp', 1200, 900, 'Mapa del flujo de usuario y del prototipo de la aplicación web de Advanced Post Solutions'],
    ficha: [['Sector', 'Software de gestión'], ['País', 'Estados Unidos'], ['Mi rol', 'Diseño UX/UI y prototipado'], ['Producto', 'Aplicación web']],
    body: `
<h2>El reto</h2>
<p>Un sistema de gestión no tiene un solo camino: tiene decenas de pantallas que se conectan entre sí. Si esas conexiones no se ven antes de programar, los vacíos aparecen cuando corregirlos es caro.</p>
<h2>Qué hice</h2>
<p>Construí un prototipo navegable con las conexiones reales entre pantallas, organizado por módulos:</p>
<ul>
  <li><strong>Información del negocio:</strong> datos de la tienda, dispositivos, departamentos e impuestos.</li>
  <li><strong>Menú y productos:</strong> categorías y modificadores.</li>
  <li><strong>Empleados:</strong> puestos y control de tiempo.</li>
  <li><strong>Operaciones:</strong> tipos de orden, anulaciones, salidas de caja y propinas.</li>
  <li><strong>Marketing:</strong> clientes, segmentos, correo, encuestas y promociones.</li>
</ul>
<h2>Por qué prototipar el sistema entero</h2>
<ul>
  <li>El cliente recorre el producto antes de que exista.</li>
  <li>Desarrollo ve qué componentes se repiten y los construye una sola vez.</li>
  <li>Las preguntas difíciles surgen en la etapa de diseño.</li>
</ul>
<h2>Qué puede aprovechar otro equipo de software</h2>
<ul>
  <li>Agrupa los módulos por lo que hace el usuario, no por las tablas de la base de datos.</li>
  <li>Mantén un menú lateral estable: en sistemas grandes orienta más que cualquier ayuda.</li>
  <li>Empieza por las tareas diarias y deja la configuración para el final.</li>
</ul>`,
    rel: ['/diseno-ux-ui/', '/casos/primicias/', '/consultoria-ux-ui-ecuador/'],
  },
];
