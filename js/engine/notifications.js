/* ==========================================================================
   MATETIC - Sistema Local de Notificaciones Matutinas de Motivación Matemática
   Archivo: js/engine/notifications.js
   100 % local y desactivable (sin servidores externos ni rastreadores).
   Usa Notification API + ServiceWorkerRegistration.showNotification +
   Periodic Background Sync (cuando el navegador lo soporta) y respaldo
   garantizado mediante banner matutino dentro de la app.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const MORNING_MESSAGES = [
    { type: 'celebre',   title: '☀️ Carl Friedrich Gauss',    body: '«Las matemáticas son la reina de las ciencias y la aritmética la reina de las matemáticas». 10 minutos hoy afilan tu mente.' },
    { type: 'celebre',   title: '📐 Albert Einstein',        body: '«Las matemáticas puras son, a su manera, la poesía de las ideas lógicas». Disfruta descubrir un patrón hoy.' },
    { type: 'ingeniosa', title: '💡 Humor Matemático',       body: 'No te olvides de la constante $+C$ al integrar: es como las llaves de casa, solo notas que falta cuando ya saliste del examen.' },
    { type: 'celebre',   title: '☀️ Emmy Noether',            body: '«Mis métodos son métodos de trabajo y pensamiento; por eso han penetrado en todas partes». Hoy es gran día para pensar con estructura.' },
    { type: 'celebre',   title: '🔭 Galileo Galilei',        body: '«El universo está escrito en lenguaje matemático, y sus caracteres son triángulos, círculos y figuras geométricas».' },
    { type: 'ingeniosa', title: '💡 Frase Ingeniosa',        body: 'En $0/0$ no hay un callejón sin salida: suele haber un factor escondido esperando a que lo simplifiques con elegancia.' },
    { type: 'celebre',   title: '☀️ Leonhard Euler',         body: '«Lee a Euler, lee a Euler, él es el maestro de todos nosotros» (Laplace). Un problema a la vez construye maestría.' },
    { type: 'celebre',   title: '⚛️ Richard Feynman',        body: '«Si quieres aprender sobre la naturaleza, debes apreciar el lenguaje que habla: las matemáticas».' },
    { type: 'celebre',   title: '☀️ Maryam Mirzakhani',      body: '«La belleza de las matemáticas solo se muestra a los seguidores más pacientes». Dedica hoy 5 minutos con calma.' },
    { type: 'ingeniosa', title: '💡 Chiste de Vectores',     body: 'Un escalar entra a una clase buscando rumbo y un vector le dice: «Tranquilo, yo te doy dirección y sentido».' },
    { type: 'celebre',   title: '☀️ Hipatia de Alejandría',  body: '«Conserva tu derecho a pensar, porque incluso pensar de manera errónea es mejor que no pensar».' },
    { type: 'celebre',   title: '🍎 Isaac Newton',           body: '«Si he visto más lejos es porque estoy sentado sobre los hombros de gigantes». Hoy apoyas tu mente en siglos de ciencia.' },
    { type: 'celebre',   title: '☀️ Sofía Kovalévskaya',     body: '«Es imposible ser matemático sin ser poeta en el alma». Disfruta descubrir patrones hoy.' },
    { type: 'ingeniosa', title: '💡 Pi y el Infinito',       body: 'Sé como $\\pi$: irracional si hace falta, pero siempre constante y sin repetirte.' },
    { type: 'celebre',   title: '🧪 Marie Curie',            body: '«Nada en la vida debe ser temido, solamente comprendido». Hoy es buen momento para dominar ese tema pendiente.' },
    { type: 'celebre',   title: '☀️ Henri Poincaré',         body: '«Las matemáticas son el arte de dar el mismo nombre a cosas diferentes». Observa qué tienen en común tus ejercicios.' },
    { type: 'ingeniosa', title: '💡 Cuidado con el Cero',     body: 'Dividir entre cero es el único truco capaz de hacer llorar tanto a una calculadora científica como a un profesor.' },
    { type: 'celebre',   title: '☀️ Srinivasa Ramanujan',    body: '«Una ecuación no significa nada para mí a menos que exprese un pensamiento». Busca siempre el porqué de cada fórmula.' },
    { type: 'celebre',   title: '⚡ James Clerk Maxwell',    body: '«La verdadera lógica de este mundo está en el cálculo de probabilidades». Afinar tu criterio hoy rinde frutos.' },
    { type: 'celebre',   title: '☀️ Arquímedes',             body: '«Dadme un punto de apoyo y moveré el mundo». Tu punto de apoyo es comprender los fundamentos.' },
    { type: 'ingeniosa', title: '💡 Identidad de Euler',     body: '$e^{i\\pi} + 1 = 0$ reúne a cinco celebridades matemáticas en una sola ecuación; ni en una alfombra roja hay tanta armonía.' },
    { type: 'celebre',   title: '☀️ Ada Lovelace',           body: '«La ciencia matemática muestra lo que es; es el lenguaje de las relaciones invisibles entre las cosas».' },
    { type: 'celebre',   title: '🌌 Stephen Hawking',        body: '«Mira hacia las estrellas y no hacia tus pies; intenta dar sentido a lo que ves». La curiosidad mueve al conocimiento.' },
    { type: 'celebre',   title: '☀️ René Descartes',         body: '«Divide cada dificultad en tantas partes como sea posible para resolverla mejor». El secreto del álgebra paso a paso.' },
    { type: 'ingeniosa', title: '💡 Regla de Oro',           body: 'En matemáticas, si algo parece demasiado fácil, revisa el signo menos que dejaste olvidado en el segundo renglón.' },
    { type: 'celebre',   title: '☀️ Katherine Johnson',      body: '«Me encantaba la geometría y las cuentas exactas». La precisión matemática llevó naves humanas más allá de la atmósfera.' },
    { type: 'celebre',   title: '📐 David Hilbert',          body: '«Debemos saber, sabremos». No hay problema complejo que resista a una mente ordenada y constante.' },
    { type: 'celebre',   title: '⚡ Nikola Tesla',           body: '«Si quieres entender los secretos del universo, piensa en términos de energía, frecuencia y vibración».' },
    { type: 'ingeniosa', title: '💡 Asíntota Paciencia',     body: 'Sé constante como una función exponencial positiva: al principio parece avanzar lento, luego el progreso se dispara.' },
    { type: 'celebre',   title: '☀️ Sophie Germain',         body: '«El álgebra no es más que geometría escrita, y la geometría no es más que álgebra figurada».' },
    { type: 'celebre',   title: '💻 Alan Turing',            body: '«A veces son las personas que nadie imagina las que hacen las cosas que nadie puede imaginar».' },
    { type: 'celebre',   title: '🔭 Johannes Kepler',        body: '«La geometría tiene dos grandes tesoros: uno es el teorema de Pitágoras y el otro la división de un segmento en razón extrema y media».' },
    { type: 'ingeniosa', title: '💡 Derivada Inmortal',      body: '¿Sabes por qué $e^x$ nunca se estresa cuando la derivan ni cuando la integran? Porque pase lo que pase, sigue siendo ella misma.' },
    { type: 'celebre',   title: '⚛️ Niels Bohr',             body: '«Un experto es una persona que ha cometido todos los errores posibles en un campo muy reducido». No temas equivocarte al practicar.' },
    { type: 'celebre',   title: '☀️ Blaise Pascal',          body: '«El corazón tiene razones que la razón no conoce», pero la probabilidad ayuda a tomar mejores decisiones cada día.' },
    { type: 'celebre',   title: '📐 Euclides de Alejandría', body: '«No hay camino real hacia la geometría». Cada demostración que entiendes construye tu propio camino.' },
    { type: 'ingeniosa', title: '💡 Épsilon y Delta',        body: 'Si alguien te dice que no puedes acercarte lo suficiente a tu meta, respóndele con un límite: «dame un $\\varepsilon > 0$ y encuentro tu $\\delta$».' },
    { type: 'celebre',   title: '⚛️ Max Planck',             body: '«Cuando cambias la forma de ver las cosas, las cosas que ves cambian». Cada método nuevo amplía tu mirada.' },
    { type: 'celebre',   title: '☀️ Évariste Galois',        body: '«Salté directamente al fondo de las cosas». Comprender la estructura importa más que memorizar pasos mecánicos.' },
    { type: 'celebre',   title: '🔭 Carl Sagan',             body: '«En algún lugar, algo increíble está esperando ser descubierto». Hoy puede ser ese teorema que por fin hace clic.' },
    { type: 'ingeniosa', title: '💡 Triángulo Rectángulo',   body: 'El teorema de Pitágoras lleva más de 2,500 años funcionando sin pedir actualizaciones ni reiniciar el sistema.' },
    { type: 'celebre',   title: '☀️ Pierre-Simon Laplace',   body: '«Lo que sabemos es una gota de agua; lo que ignoramos es el océano». Cada ejercicio suma una gota valiosa.' },
    { type: 'celebre',   title: '⚛️ Paul Dirac',             body: '«Es más importante tener belleza en las ecuaciones que hacerlas encajar en un experimento preliminar».' },
    { type: 'celebre',   title: '☀️ Bernhard Riemann',       body: '«Si solo tuviera los teoremas, luego encontraría las demostraciones con facilidad». La intuición guía al rigor.' },
    { type: 'ingeniosa', title: '💡 Paréntesis Traicioneros', body: 'Un par de paréntesis bien puestos pueden salvar un cálculo entero… o cambiar por completo el destino de tu ecuación.' }
  ];

  // Extender a >= 90 mensajes con citas célebres y frases ingeniosas
  const EXTRA_MESSAGES = [
    { type: 'celebre',   title: '☀️ Georg Cantor',           body: '«La esencia de las matemáticas reside en su libertad». Atrévete a probar más de un método para un mismo problema.' },
    { type: 'ingeniosa', title: '💡 Logaritmos en Acción',   body: 'Los logaritmos fueron inventados para convertir multiplicaciones gigantes en sumas amables; úsalos como atajo mental.' },
    { type: 'celebre',   title: '⚛️ Werner Heisenberg',      body: '«Lo que observamos no es la naturaleza en sí misma, sino la naturaleza expuesta a nuestro método de interrogación».' },
    { type: 'celebre',   title: '☀️ Joseph-Louis Lagrange',  body: '«Mientras el álgebra y la geometría han caminado por separado, su progreso ha sido lento; juntas avanzan con fuerza».' },
    { type: 'celebre',   title: '📐 Pitágoras de Samos',     body: '«Los números gobiernan el universo». Hoy descubre la armonía detrás de tus ecuaciones.' },
    { type: 'ingeniosa', title: '💡 Signo Negativo',         body: 'El signo menos frente a un paréntesis es como un filtro mágico: cambia el ánimo de todos los términos que viven adentro.' },
    { type: 'celebre',   title: '☀️ Al-Juarismi',            body: 'El padre del álgebra nos enseñó a equilibrar ecuaciones paso a paso: lo que haces de un lado, hazlo del otro.' },
    { type: 'celebre',   title: '⚛️ Erwin Schrödinger',      body: '«La tarea no es tanto ver lo que nadie ha visto aún, sino pensar lo que nadie ha pensado sobre lo que todo el mundo ve».' },
    { type: 'celebre',   title: '☀️ Gottfried W. Leibniz',   body: '«Es indigno de personas excelentes perder horas como esclavos en el cálculo cuando podría delegarse con método».' },
    { type: 'ingeniosa', title: '💡 Pendiente Cero',         body: 'Si tu gráfica tiene pendiente cero hoy, no te preocupes: a veces descansar en un máximo local prepara el siguiente salto.' },
    { type: 'celebre',   title: '☀️ Pierre de Fermat',       body: '«He descubierto una demostración verdaderamente maravillosa…» — por suerte, en MateTic sí tenemos espacio en el margen.' },
    { type: 'celebre',   title: '🔭 Vera Rubin',             body: '«La ciencia avanza mejor cuando observamos con honestidad aquello que no encaja con lo esperado».' },
    { type: 'ingeniosa', title: '💡 Factor Común',           body: 'Antes de aplicar fórmulas gigantes, mira si todos tus términos comparten un factor común; casi siempre está ahí saludando.' },
    { type: 'celebre',   title: '☀️ Augustin-Louis Cauchy',  body: '«Los teoremas bien demostrados permanecen firmes como pilares de mármol». Un paso lógico a la vez.' },
    { type: 'celebre',   title: '💻 Claude Shannon',         body: '«La información es la resolución de la incertidumbre». Cada tema comprendido reduce dudas futuras.' },
    { type: 'ingeniosa', title: '💡 Valor Absoluto',         body: 'Sé como $|x|$: convierte cualquier tropiezo negativo en distancia positiva hacia tu objetivo.' },
    { type: 'celebre',   title: '☀️ Paul Erdős',             body: '«Un matemático es una máquina para transformar café en teoremas». Hidrátate, respira y resuelve un reto hoy.' },
    { type: 'celebre',   title: '⚛️ Lise Meitner',           body: '«La ciencia hace que las personas alcancen desinteresadamente la verdad y la objetividad; enseña a aceptar la realidad con asombro».' },
    { type: 'celebre',   title: '☀️ Terence Tao',            body: '«No hace falta ser un genio para hacer matemáticas; hacen falta trabajo duro, paciencia y amor por entender».' },
    { type: 'ingeniosa', title: '💡 Matrices en Orden',      body: 'Multiplicar matrices no es conmutativo: el orden de los factores sí altera el producto, igual que ponerse calcetines y zapatos.' },
    { type: 'celebre',   title: '💻 Grace Hopper',           body: '«La frase más peligrosa del idioma es: siempre se ha hecho así». Explora nuevos caminos en tu aprendizaje.' },
    { type: 'celebre',   title: '☀️ John von Neumann',       body: '«En matemáticas no entiendes las cosas, simplemente te acostumbras a ellas» — y practicar todos los días acelera ese momento.' },
    { type: 'ingeniosa', title: '💡 Integrales Definidas',   body: 'Una integral definida es como sumar infinitas rebanadas finísimas de pan para medir exactamente el tamaño de tu progreso.' },
    { type: 'celebre',   title: '📐 Benoît Mandelbrot',      body: '«Las nubes no son esferas, las montañas no son conos»: la geometría fractal revela orden incluso en lo complejo.' },
    { type: 'celebre',   title: '☀️ Joseph Fourier',         body: '«El estudio profundo de la naturaleza es la fuente más fértil de descubrimientos matemáticos».' },
    { type: 'ingeniosa', title: '💡 Regla de la Cadena',     body: 'Derivar con regla de la cadena es como abrir muñecas rusas: derivas primero la caja exterior y multiplicas por lo que hay dentro.' },
    { type: 'celebre',   title: '🌌 Roger Penrose',          body: '«La comprensión matemática no es un truco mecánico; es el despertar de la intuición ante la verdad».' },
    { type: 'celebre',   title: '☀️ Leonardo Fibonacci',     body: 'De $1, 1, 2, 3, 5, 8\\dots$ nace la espiral de las galaxias y las flores. Cada paso se apoya en los dos anteriores.' },
    { type: 'ingeniosa', title: '💡 Inducción Matemática',   body: 'La inducción matemática es el arte del dominó: demuestra el primer paso y asegúrate de que cada ficha empuje a la siguiente.' },
    { type: 'celebre',   title: '⚛️ Michael Faraday',        body: '«Nada es demasiado maravilloso para ser cierto si obedece a las leyes de la naturaleza».' },
    { type: 'ingeniosa', title: '💡 Infinito Contable',      body: 'Hay infinitos más grandes que otros, pero ningún examen es infinito cuando lo divides en bloques de 10 minutos.' },
    { type: 'celebre',   title: '☀️ Kurt Gödel',             body: 'Incluso en los sistemas más formales siempre habrá verdades nuevas por descubrir con curiosidad y rigor.' },
    { type: 'ingeniosa', title: '💡 Graficar Funciones',     body: 'Cuando una ecuación parezca un acertijo imposible, dibuja su gráfica: ver la curva suele revelar la respuesta al instante.' },
    { type: 'celebre',   title: '🔭 Henrietta Swan Leavitt', body: 'Con paciencia y cálculo de períodos estelares, midió la escala del universo. Tu constancia también mide grandes metas.' },
    { type: 'ingeniosa', title: '💡 Dominio y Rango',        body: 'Recuerda revisar el denominador antes de celebrar una solución: dividir entre cero siempre te devuelve a la casilla de salida.' },
    { type: 'celebre',   title: '☀️ Émilie du Châtelet',     body: '«Estudiar matemáticas fortalece el juicio y ordena el espíritu». Diez minutos hoy construyen claridad para todo el día.' },
    { type: 'ingeniosa', title: '💡 Probabilidad Real',      body: 'La probabilidad de aprobar sin practicar es baja, pero cada ejercicio resuelto aumenta drásticamente tu esperanza matemática.' },
    { type: 'celebre',   title: '⚛️ Richard Feynman',        body: '«Lo que no puedo crear, no lo entiendo». Resuelve un ejercicio con tus propias manos hoy para hacerlo tuyo.' },
    { type: 'ingeniosa', title: '💡 Ecuación Cuadrática',    body: 'La fórmula general nunca falla, pero factorizar a ojo cuando se puede se siente como encontrar un atajo secreto.' },
    { type: 'celebre',   title: '☀️ Carl Friedrich Gauss',   body: '«No es el conocimiento, sino el acto de aprender, el que brinda el mayor disfrute».' },
    { type: 'ingeniosa', title: '💡 Límite Lateral',         body: 'Para que exista el límite, izquierda y derecha tienen que ponerse de acuerdo en el mismo punto. ¡Igual que un buen equipo!' },
    { type: 'celebre',   title: '📐 Galileo Galilei',        body: '«Mide lo que se pueda medir, y haz medible lo que no lo sea». El espíritu científico empieza en tu cuaderno.' },
    { type: 'ingeniosa', title: '💡 Trigonometría Viva',     body: 'No memorices 30 identidades sueltas: recuerda $\\operatorname{sen}^2 x + \\cos^2 x = 1$ y casi todas las demás nacen de ahí.' },
    { type: 'celebre',   title: '☀️ Leonhard Euler',         body: '«Nada ocurre en el mundo sin que aparezca alguna propiedad de máximo o mínimo». El cálculo explica el equilibrio.' },
    { type: 'ingeniosa', title: '💡 Constante de Estudio',   body: 'Quince minutos diarios vencen a cinco horas de madrugada antes del examen. La constancia es tu mejor multiplicador.' },
    { type: 'celebre',   title: '☀️ Euclid / Euclides',      body: '«Lo que se afirma sin pruebas puede negarse sin pruebas». Cada paso que justificas te hace más fuerte.' },
    { type: 'celebre',   title: '⚛️ Richard Feynman',        body: '«La física es para las matemáticas lo que el mundo real es para el mapa». Conecta fórmulas con intuición.' },
    { type: 'celebre',   title: '☀️ Carl Friedrich Gauss',   body: '«Cuando un edificio está terminado, se retira el andamio». Tu práctica diaria es el andamio de tu maestría.' },
    { type: 'celebre',   title: '📐 Pitágoras',              body: '«Educad a los niños y no será necesario castigar a los hombres». Aprender con rigor ordena el pensamiento.' },
    { type: 'celebre',   title: '☀️ Ada Lovelace',           body: '«La imaginación es la facultad descubridora por excelencia; las matemáticas le dan alas exactas».' },
    { type: 'celebre',   title: '⚛️ Marie Curie',            body: '«Soy de los que piensan que la ciencia tiene una gran belleza». Encuentra esa belleza en cada problema hoy.' },
    { type: 'celebre',   title: '☀️ Emmy Noether',            body: 'Cada simetría esconde una ley de conservación. Observa qué permanece invariante al transformar una ecuación.' },
    { type: 'celebre',   title: '🔭 Johannes Kepler',        body: '«La geometría existía antes de la creación; es coeterna con la mente de Dios». Explora las curvas con asombro.' },
    { type: 'celebre',   title: '☀️ Henri Poincaré',         body: '«Se hace ciencia con hechos, como se hace una casa con piedras; pero una acumulación de hechos no es ciencia».' },
    { type: 'celebre',   title: '💻 Alan Turing',            body: '«La ciencia es una ecuación diferencial; la religión es una condición de frontera». Hoy toca resolver con método.' },
    { type: 'celebre',   title: '☀️ Srinivasa Ramanujan',    body: '«Un número entero tiene personalidad propia si lo miras con atención». Descubre patrones ocultos hoy.' },
    { type: 'celebre',   title: '⚛️ Niels Bohr',             body: '«Nunca te expreses más claramente de lo que piensas». Escribir cada paso en limpio aclara tu mente.' },
    { type: 'celebre',   title: '☀️ Blaise Pascal',          body: '«La última cosa que uno sabe al escribir una obra es qué poner primero». Ordena tus datos antes de despejar.' },
    { type: 'celebre',   title: '📐 René Descartes',         body: '«No basta tener buen ingenio; lo principal es aplicarlo bien». Un buen método supera a la prisa.' },
    { type: 'celebre',   title: '☀️ Gottfried W. Leibniz',   body: '«Quien comprende a Arquímedes y a Apolonio admirará menos los logros de los hombres modernos».' },
    { type: 'celebre',   title: '⚛️ Paul Dirac',             body: '«El creador del universo parece ser un matemático de muy alto orden». Cada ecuación revela orden natural.' },
    { type: 'celebre',   title: '☀️ Bernhard Riemann',       body: 'La geometría no es un plano rígido: puede curvarse para explicar la gravedad y el espacio mismo.' },
    { type: 'celebre',   title: '🔭 Carl Sagan',             body: '«El cosmos está dentro de nosotros; estamos hechos de materia estelar». Y las matemáticas son su brújula.' },
    { type: 'celebre',   title: '☀️ Maryam Mirzakhani',      body: '«Cuanto más tiempo dedico a las matemáticas, más emocionante se vuelve». Disfruta el proceso, no solo la nota.' },
    { type: 'celebre',   title: '📐 David Hilbert',          body: '«Las matemáticas no conocen razas ni fronteras geográficas; para ellas, el mundo cultural es un solo país».' },
    { type: 'celebre',   title: '⚛️ Albert Einstein',        body: '«No tengo talentos especiales, solo soy apasionadamente curioso». La curiosidad vale más que memorizar.' },
    { type: 'celebre',   title: '☀️ Isaac Newton',           body: '«Puedo calcular el movimiento de los cuerpos celestes, pero no la locura de la gente». Quédate con la exactitud.' },
    { type: 'celebre',   title: '🔭 Galileo Galilei',        body: '«Todas las verdades son fáciles de entender una vez descubiertas; la clave está en descubrirlas».' },
    { type: 'celebre',   title: '☀️ Sofía Kovalévskaya',     body: '«Di lo que sabes, haz lo que debes y que suceda lo que tenga que suceder». Da tu mejor esfuerzo hoy.' },
    { type: 'celebre',   title: '💻 Grace Hopper',           body: '«Un barco en el puerto está seguro, pero no es para eso para lo que se construyen los barcos». Atrévete con retos nuevos.' },
    { type: 'celebre',   title: '☀️ Georg Cantor',           body: '«En matemáticas, el arte de formular una pregunta vale más que resolverla». Pregunta siempre el porqué.' },
    { type: 'celebre',   title: '⚛️ Max Planck',             body: '«La ciencia avanza funeral a funeral» — pero las ideas matemáticas bien demostradas viven para siempre.' },
    { type: 'celebre',   title: '☀️ Évariste Galois',        body: '«No tengo tiempo, no tengo tiempo» — pero tú sí tienes 10 minutos hoy para comprender la simetría del álgebra.' },
    { type: 'celebre',   title: '📐 G. H. Hardy',            body: '«Los patrones de un matemático, como los de un pintor o un poeta, deben ser bellos». Busca elegancia al simplificar.' },
    { type: 'celebre',   title: '☀️ George Pólya',           body: '«Si no puedes resolver un problema, entonces hay un problema más sencillo que sí puedes resolver: encuéntralo».' },
    { type: 'celebre',   title: '⚛️ Erwin Schrödinger',      body: '«La conciencia no puede explicarse en términos físicos sin antes entender las leyes que describen la materia».' },
    { type: 'celebre',   title: '☀️ John von Neumann',       body: '«Si la gente no cree que las matemáticas son simples, es solo porque no se da cuenta de lo complicada que es la vida».' },
    { type: 'celebre',   title: '🔭 Katherine Johnson',      body: '«Cuenta todo. Si está mal, lo sabrás enseguida». La verificación numérica te salva de cualquier descuido.' },
    { type: 'celebre',   title: '☀️ Sophie Germain',         body: 'A pesar de todos los obstáculos, su pasión por la teoría de números iluminó la elasticidad y los primos.' },
    { type: 'celebre',   title: '⚛️ James Clerk Maxwell',    body: 'Cuatro ecuaciones elegantes bastaron para unificar electricidad, magnetismo y luz.' },
    { type: 'celebre',   title: '☀️ Pierre-Simon Laplace',   body: '«Lo que sabemos es poco; lo que ignoramos es inmenso». Cada tema nuevo abre una ventana fascinante.' },
    { type: 'celebre',   title: '📐 Kurt Gödel',             body: 'Ningún sistema mecánico reemplaza a la intuición humana que comprende el significado detrás de los símbolos.' },
    { type: 'celebre',   title: '☀️ Terence Tao',            body: '«No hay que apresurarse: entender profundamente un concepto elemental vale por diez trucos memorizados».' },
    { type: 'celebre',   title: '⚛️ Stephen Hawking',        body: '«La inteligencia es la capacidad de adaptarse al cambio». Aprende distintos métodos para un mismo problema.' },
    { type: 'celebre',   title: '☀️ Arquímedes',             body: '«¡Eureka!» llega después de pensar con paciencia en el problema incluso cuando parece imposible.' },
    { type: 'celebre',   title: '📐 Bertrand Russell',       body: '«Las matemáticas poseen no solo verdad, sino suprema belleza: fría y austera como una escultura».' },
    { type: 'celebre',   title: '☀️ Joseph-Louis Lagrange',  body: '«He terminado mi obra sin una sola figura geométrica»: el poder de la notación analítica bien llevada.' },
    { type: 'celebre',   title: '⚛️ Werner Heisenberg',      body: '«Lo que observamos depende del método con el que interrogamos a la naturaleza».' },
    { type: 'celebre',   title: '☀️ Al-Juarismi',            body: 'De su tratado sobre restauración y reducción nació la palabra «álgebra» y el concepto mismo de algoritmo.' },
    { type: 'celebre',   title: '💻 Claude Shannon',         body: 'Un bit de claridad lógica puede ordenar sistemas gigantescos. Simplifica tu problema hoy.' },
    { type: 'celebre',   title: '☀️ Augustin-Louis Cauchy',  body: 'El rigor en los límites convirtió al cálculo infinitesimal en una ciencia indestructible.' },
    { type: 'celebre',   title: '📐 Benoît Mandelbrot',      body: '«La geometría fractal no es un capricho: describe costas, nubes, árboles y latidos del corazón».' },
    { type: 'celebre',   title: '☀️ Paul Erdős',             body: '«El Libro» contiene las demostraciones más bellas de cada teorema. Hoy puedes descubrir una página nueva.' },
    { type: 'celebre',   title: '⚛️ Michael Faraday',        body: '«Nada es demasiado maravilloso para ser cierto si obedece a las leyes de la naturaleza».' },
    { type: 'celebre',   title: '☀️ Émilie du Châtelet',     body: 'Tradujo y comentó los Principia de Newton con lucidez extraordinaria: el rigor no tiene barreras.' },
    { type: 'celebre',   title: '🔭 Vera Rubin',             body: 'Observando curvas de rotación galáctica descubrió que el universo guarda más misterios de los visibles.' },
    { type: 'celebre',   title: '☀️ Hipatia de Alejandría',  body: 'Enseñó astronomía, cónicas y álgebra defendiendo siempre la razón y el pensamiento libre.' },
    { type: 'celebre',   title: '⚛️ Lise Meitner',           body: '«La vida no necesita ser fácil, siempre que no esté vacía». Cada desafío superado deja huella.' },
    { type: 'celebre',   title: '☀️ Joseph Fourier',         body: 'Cualquier onda compleja puede descomponerse en senos y cosenos simples: divide y vencerás.' },
    { type: 'celebre',   title: '🌌 Roger Penrose',          body: '«La comprensión matemática despierta la intuición ante la verdad».' },
    { type: 'celebre',   title: '☀️ Leonardo Fibonacci',     body: 'Introdujo la numeración indoarábiga en Europa porque facilitaba cualquier cálculo cotidiano.' },
    { type: 'celebre',   title: '🔭 Henrietta Swan Leavitt', body: 'Con datos simples y paciencia matemática encontró la regla para medir distancias cósmicas.' },
    { type: 'celebre',   title: '☀️ André Weil',             body: '«La lógica es la higiene del matemático: mantiene saludables las demostraciones».' },
    { type: 'celebre',   title: '📐 Paul Halmos',            body: '«La mejor manera de aprender matemáticas es hacer matemáticas». Resuelve un ejercicio ahora.' },
    { type: 'celebre',   title: '☀️ James Joseph Sylvester', body: '«¿No pueden llamarse las matemáticas la música de la razón?». Siente el ritmo de tus demostraciones.' },
    { type: 'celebre',   title: '⚛️ Nikola Tesla',           body: '«El presente es suyo; el futuro, por el que realmente trabajé, es mío». Construye tu futuro hoy.' },
    { type: 'celebre',   title: '☀️ Pierre de Fermat',       body: 'Cada conjetura que planteas despierta siglos de ingenio matemático.' },
    { type: 'celebre',   title: '📐 Jean le Rond d’Alembert', body: '«Avanza y la fe vendrá» — cuando te atoras en álgebra, sigue simplificando con cuidado y verás el camino.' },
    { type: 'celebre',   title: '☀️ Roger Bacon',            body: '«Las matemáticas son la puerta y la llave de todas las ciencias».' },
    { type: 'celebre',   title: '⚛️ Enrico Fermi',           body: 'Antes de calcular con 10 decimales, estima el orden de magnitud mentalmente: te evitará errores absurdos.' },
    { type: 'celebre',   title: '☀️ John Wallis',            body: 'Nos legó el símbolo $\\infty$ para recordarnos que siempre hay más por explorar.' },
    { type: 'celebre',   title: '📐 René Thom',              body: 'Un pequeño cambio en un parámetro puede transformar por completo la forma de una curva.' },
    { type: 'celebre',   title: '☀️ Jakob Bernoulli',        body: 'La ley de los grandes números muestra que la constancia termina imponiéndose al azar.' },
    { type: 'celebre',   title: '⚛️ Hendrik Lorentz',        body: 'Las transformaciones matemáticas prepararon el terreno para la relatividad del espacio y el tiempo.' },
    { type: 'celebre',   title: '☀️ Daniel Bernoulli',       body: 'Los fluidos, la probabilidad y las series llevan su huella: la matemática aplicada transforma el mundo.' },
    { type: 'celebre',   title: '📐 Felix Klein',            body: 'Toda geometría puede entenderse estudiando qué propiedades sobreviven a sus transformaciones.' },
    { type: 'celebre',   title: '☀️ Karl Weierstrass',       body: '«Un matemático que no es algo poeta nunca será un matemático completo».' },
    { type: 'celebre',   title: '⚛️ Ludwig Boltzmann',       body: '«Nada hay más práctico que una buena teoría». Comprender la base ahorra horas de memoria.' },
    { type: 'celebre',   title: '☀️ Émile Borel',            body: 'Incluso en el caos aparente de la probabilidad hay leyes precisas esperando ser descubiertas.' },
    { type: 'celebre',   title: '📐 Stefan Banach',          body: '«Un buen matemático ve analogías entre teoremas; uno grande ve analogías entre analogías».' },
    { type: 'celebre',   title: '☀️ Godfrey H. Hardy',       body: 'Los números primos son la materia prima con la que se construye toda la aritmética.' },
    { type: 'celebre',   title: '⚛️ Wolfgang Pauli',         body: 'La simetría y el rigor matemático guían incluso los secretos más profundos de la física cuántica.' },
    { type: 'celebre',   title: '☀️ Alonzo Church',          body: 'El cálculo lambda mostró que toda computación nace de funciones puras bien definidas.' },
    { type: 'celebre',   title: '📐 John Nash',              body: 'El equilibrio surge cuando cada estrategia responde de forma óptima a las demás.' },
    { type: 'celebre',   title: '☀️ Grigori Perelman',       body: 'La paciencia silenciosa durante años puede resolver problemas centenarios.' },
    { type: 'celebre',   title: '⚛️ Kip Thorne',             body: 'Las ecuaciones de Einstein predijeron ondas gravitacionales un siglo antes de poder escucharlas.' },
    { type: 'celebre',   title: '☀️ Andrew Wiles',           body: 'Dedicar años a un gran reto enseña más que resolver mil ejercicios fáciles.' },
    { type: 'celebre',   title: '📐 René Descartes',         body: 'Al unir coordenadas $(x,y)$ con ecuaciones, el álgebra ganó ojos y la geometría ganó voz.' },
    { type: 'ingeniosa', title: '💡 Regla de L’Hôpital',     body: 'Cuando un límite te mire feo con $0/0$ o $\\infty/\\infty$, deriva arriba y abajo por separado (¡nunca como cociente!).' },
    { type: 'ingeniosa', title: '💡 Producto Notable',       body: '$(a+b)^2$ no es $a^2+b^2$: olvidar el doble producto $2ab$ rompe corazones matemáticos desde hace siglos.' },
    { type: 'ingeniosa', title: '💡 Cambio de Variable',     body: 'Si una integral parece un monstruo, prueba $u = \\text{lo de adentro}$: casi siempre se vuelve dócil.' },
    { type: 'ingeniosa', title: '💡 Pendiente Infinita',     body: 'Una recta vertical no tiene miedo: simplemente su pendiente decidió irse al infinito.' },
    { type: 'ingeniosa', title: '💡 Ceros del Denominador',  body: 'Antes de cancelar $(x-2)/(x-2)$, recuerda que en $x=2$ había un pequeño hueco en la gráfica.' },
    { type: 'ingeniosa', title: '💡 Logaritmo de 1',         body: '$\\ln(1) = 0$ siempre, sin importar qué tan complicado se vea el argumento antes de simplificarlo.' },
    { type: 'ingeniosa', title: '💡 Número Primo 2',         body: 'El $2$ es el único primo par: el rebelde oficial de la teoría de números.' },
    { type: 'ingeniosa', title: '💡 Factorial de Cero',      body: '$0! = 1$ porque solo hay exactamente una manera de ordenar absolutamente nada.' },
    { type: 'ingeniosa', title: '💡 Teorema del Sándwich',   body: 'Si quedas atrapado entre dos funciones que van al mismo límite, no te queda otra que ir allí también.' },
    { type: 'ingeniosa', title: '💡 Vector Nulo',            body: 'El vector cero tiene longitud $0$ y todas las direcciones posibles al mismo tiempo.' },
    { type: 'ingeniosa', title: '💡 Radicales y Cuadrados',  body: '$\\sqrt{x^2}$ no siempre es $x$: si $x$ puede ser negativo, el valor correcto es $|x|$.' },
    { type: 'ingeniosa', title: '💡 Suma de Gauss',          body: 'Sumar del $1$ al $100$ toma dos segundos si emparejas $1+100, 2+99\\dots$: $50 \\times 101 = 5050$.' },
    { type: 'ingeniosa', title: '💡 Ángulos en Radianes',    body: 'En cálculo, derivar $\\operatorname{sen}(x)$ da $\\cos(x)$ limpio solo si $x$ está en radianes.' },
    { type: 'ingeniosa', title: '💡 Exponente Negativo',     body: '$x^{-n}$ no hace negativo al número; simplemente lo muda al piso de abajo como $1/x^n$.' },
    { type: 'ingeniosa', title: '💡 Simetría Par e Impar',   body: 'Integrar una función impar de $-a$ a $a$ da $0$ gratis: aprovecha la simetría antes de hacer cuentas.' },
    { type: 'ingeniosa', title: '💡 Discriminante $\\Delta$', body: 'Con solo mirar $b^2-4ac$ sabes al instante si una parábola cruza el eje $x$ dos veces, una o ninguna.' },
    { type: 'ingeniosa', title: '💡 Orden de Operaciones',   body: 'Paréntesis, potencias, multiplicación/división y suma/resta: respetar el orden evita el 80 % de errores.' },
    { type: 'ingeniosa', title: '💡 Recta Normal',           body: 'Si la tangente tiene pendiente $m$, la normal gira $90^\\circ$ con pendiente $-1/m$.' },
    { type: 'ingeniosa', title: '💡 Series Infinitas',       body: 'Sumar infinitos términos puede dar un resultado finito, como $1 + 1/2 + 1/4 + 1/8 + \\dots = 2$.' },
    { type: 'ingeniosa', title: '💡 Potencia Cero',          body: 'Todo número distinto de cero elevado a la $0$ vale $1$: el punto de partida neutro de la multiplicación.' },
    { type: 'ingeniosa', title: '💡 Comprueba Sustituyendo', body: 'Al terminar una ecuación, mete tu respuesta en la original: 5 segundos de prueba valen oro en un examen.' },
    { type: 'ingeniosa', title: '💡 Razón Áurea $\\varphi$', body: '$\\varphi = (1+\\sqrt{5})/2 \\approx 1.618$ cumple la curiosa propiedad $\\varphi^2 = \\varphi + 1$.' },
    { type: 'ingeniosa', title: '💡 Derivada de Constante',  body: 'Lo que no cambia tiene derivada $0$: el cálculo mide únicamente el ritmo del cambio.' },
    { type: 'ingeniosa', title: '💡 Dominio de Logaritmos',  body: 'En los reales, $\\ln(u)$ exige $u > 0$: ni cero ni negativos pueden entrar ahí.' },
    { type: 'ingeniosa', title: '💡 Desigualdad Triangular', body: 'Ir directo siempre es más corto o igual que dar un rodeo: $|a+b| \\le |a| + |b|$.' },
    { type: 'ingeniosa', title: '💡 Determinante Nulo',      body: 'Si $\\det(A) = 0$, tu matriz aplasta el espacio y no tiene inversa.' },
    { type: 'ingeniosa', title: '💡 Teorema de Rolle',       body: 'Si subes y vuelves a la misma altura de forma suave, en algún punto tu pendiente fue exactamente $0$.' },
    { type: 'ingeniosa', title: '💡 Descomposición Prima',   body: 'Todo número entero mayor que $1$ tiene su propio ADN único de números primos.' }
  ];

  const ALL_MORNING_MESSAGES = MORNING_MESSAGES.concat(EXTRA_MESSAGES);
  const SEEN_NOTIF_KEY = 'matetic_notif_seen_v1';

  let scheduledTimer = null;

  function getTodayKey(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function stripLatexForSystemNotif(text) {
    return String(text || '')
      .replace(/\$\$/g, '')
      .replace(/\$/g, '')
      .replace(/\\operatorname\{([^}]+)\}/g, '$1')
      .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)')
      .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
      .replace(/\\lim_\{([^}]+)\}/g, 'lím($1)')
      .replace(/\\int_([^ ]+) /g, '∫ ')
      .replace(/\\implies/g, '⇒')
      .replace(/\\iff/g, '⇔')
      .replace(/\\therefore/g, '∴')
      .replace(/\\to/g, '→')
      .replace(/\\infty/g, '∞')
      .replace(/\\pi/g, 'π')
      .replace(/\\cdot/g, '·')
      .replace(/\\,/g, ' ')
      .replace(/\\[a-zA-Z]+/g, '')
      .replace(/[{}]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getDailyMessage(dateKey, style = 'mixto') {
    const key = dateKey || getTodayKey();
    let pool = ALL_MORNING_MESSAGES;
    if (style === 'celebre' || style === 'motivacion') {
      const filtered = ALL_MORNING_MESSAGES.filter((m) => m.type === 'celebre');
      if (filtered.length) pool = filtered;
    } else if (style === 'ingeniosa') {
      const filtered = ALL_MORNING_MESSAGES.filter((m) => m.type === 'ingeniosa');
      if (filtered.length) pool = filtered;
    }
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash = (hash * 37 + key.charCodeAt(i)) >>> 0;
    }
    return pool[hash % pool.length];
  }

  function parseMorningTime(timeStr) {
    const m = /^(\d{2}):(\d{2})$/.exec(String(timeStr || '08:00'));
    if (!m) return { hour: 8, minute: 0 };
    const hour = Math.max(5, Math.min(11, Number(m[1])));
    const minute = Math.max(0, Math.min(59, Number(m[2])));
    return { hour, minute };
  }

  function getPermissionStatus() {
    if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
    return window.Notification.permission || 'default';
  }

  function getSettings() {
    const prefs = (ns.Preferences && typeof ns.Preferences.getPreferences === 'function')
      ? ns.Preferences.getPreferences()
      : {};
    return {
      enabled: Boolean(prefs.morningNotifEnabled),
      time: typeof prefs.morningNotifTime === 'string' ? prefs.morningNotifTime : '08:00',
      style: typeof prefs.morningNotifStyle === 'string' ? prefs.morningNotifStyle : 'mixto',
      lastDate: typeof prefs.morningNotifLastDate === 'string' ? prefs.morningNotifLastDate : ''
    };
  }

  function shouldShowMorningBannerToday(now = new Date()) {
    const cfg = getSettings();
    if (!cfg.enabled) return false;
    const today = getTodayKey(now);
    if (cfg.lastDate === today) return false;
    const { hour, minute } = parseMorningTime(cfg.time);
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    const targetMinutes = hour * 60 + minute;
    return nowMinutes >= targetMinutes;
  }

  function markDeliveredToday(dateOrKey) {
    const key = (dateOrKey instanceof Date)
      ? getTodayKey(dateOrKey)
      : (typeof dateOrKey === 'string' && dateOrKey.trim() ? dateOrKey.trim() : getTodayKey());
    if (ns.Preferences && typeof ns.Preferences.setPreference === 'function') {
      ns.Preferences.setPreference('morningNotifLastDate', key);
    }
  }

  async function showSystemNotification(msgObj) {
    const title = (msgObj && msgObj.title) || '☀️ MateTic · Motivación Matemática';
    const body = stripLatexForSystemNotif((msgObj && msgObj.body) || '¡Dedica unos minutos hoy a fortalecer tu mente matemática!');
    if (ns.Native && typeof ns.Native.hasNativeNotifications === 'function' && ns.Native.hasNativeNotifications() && typeof ns.Native.sendImmediateNotification === 'function') {
      const sentNative = await ns.Native.sendImmediateNotification({ title, body });
      if (sentNative) return true;
    }
    if (typeof window === 'undefined' || !('Notification' in window)) return false;
    if (window.Notification.permission !== 'granted') return false;
    const options = {
      body,
      icon: 'icons/icon-192.png',
      badge: 'icons/icon-192.png',
      tag: 'matetic-morning-motivation',
      renotify: false,
      data: { url: './' }
    };
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.ready) {
        const reg = await navigator.serviceWorker.ready;
        if (reg && typeof reg.showNotification === 'function') {
          await reg.showNotification(title, options);
          return true;
        }
      }
      // Fallback directo de Notification API
      new window.Notification(title, options);
      return true;
    } catch (_) {
      return false;
    }
  }

  async function registerPeriodicSyncIfAvailable() {
    try {
      if (typeof navigator === 'undefined' || !navigator.serviceWorker) return false;
      const reg = await navigator.serviceWorker.ready;
      if (reg && 'periodicSync' in reg && typeof reg.periodicSync.register === 'function') {
        await reg.periodicSync.register('matetic-morning-motivation', { minInterval: 12 * 60 * 60 * 1000 });
        return true;
      }
    } catch (_) {
      // No soportado o sin permiso de periodic-background-sync: el respaldo in-app cubrirá la entrega
    }
    return false;
  }

  let lastNativeSyncSignature = '';

  /** APK: programa la notificación diaria con @capacitor/local-notifications (si existe). */
  function syncNativeDailyNotification(force = false) {
    if (!ns.Native || typeof ns.Native.scheduleDailyNotification !== 'function') return Promise.resolve(false);
    if (!ns.Native.hasNativeNotifications()) return Promise.resolve(false);
    const cfg = getSettings();
    if (!cfg.enabled) {
      lastNativeSyncSignature = '';
      return Promise.resolve(false);
    }
    const todayKey = getTodayKey(new Date());
    const sig = `${todayKey}|${cfg.time}|${cfg.style}|${cfg.enabled}`;
    if (!force && lastNativeSyncSignature === sig) {
      return Promise.resolve(true);
    }
    const { hour, minute } = parseMorningTime(cfg.time);
    const msg = getDailyMessage(todayKey, cfg.style);
    const queue = [];
    for (let i = 0; i < 14; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      const m = getDailyMessage(getTodayKey(d), cfg.style);
      queue.push({ title: m && m.title, body: stripLatexForSystemNotif((m && m.body) || '') });
    }
    return ns.Native.scheduleDailyNotification({
      hour,
      minute,
      title: msg && msg.title,
      body: stripLatexForSystemNotif((msg && msg.body) || ''),
      queue
    }).then((ok) => {
      if (ok) lastNativeSyncSignature = sig;
      return ok;
    });
  }

  async function setEnabled(enabled) {
    const nextVal = Boolean(enabled);
    let permission = getPermissionStatus();
    if (nextVal && permission === 'default' && typeof window !== 'undefined' && 'Notification' in window) {
      try {
        permission = await window.Notification.requestPermission();
      } catch (_) {
        permission = getPermissionStatus();
      }
    }
    if (ns.Preferences && typeof ns.Preferences.setPreference === 'function') {
      ns.Preferences.setPreference('morningNotifEnabled', nextVal);
    }
    if (nextVal) {
      registerPeriodicSyncIfAvailable();
      await syncNativeDailyNotification(true).catch(() => false);
      scheduleNextMorningCheck();
    } else {
      lastNativeSyncSignature = '';
      if (scheduledTimer) {
        clearTimeout(scheduledTimer);
        scheduledTimer = null;
      }
      if (ns.Native && typeof ns.Native.cancelDailyNotification === 'function') {
        ns.Native.cancelDailyNotification();
      }
    }
    if (ns.Native && ns.Native.hasNativeNotifications && ns.Native.hasNativeNotifications()) {
      permission = 'native';
    }
    return { enabled: nextVal, permission };
  }

  function setTime(timeStr) {
    const { hour, minute } = parseMorningTime(timeStr);
    const normalized = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
    if (ns.Preferences && typeof ns.Preferences.setPreference === 'function') {
      ns.Preferences.setPreference('morningNotifTime', normalized);
    }
    syncNativeDailyNotification(true);
    scheduleNextMorningCheck();
    return normalized;
  }

  function setStyle(style) {
    const normalized = style === 'motivacion' ? 'celebre' : style;
    const valid = ['mixto', 'celebre', 'ingeniosa'].includes(normalized) ? normalized : 'mixto';
    if (ns.Preferences && typeof ns.Preferences.setPreference === 'function') {
      ns.Preferences.setPreference('morningNotifStyle', valid);
    }
    syncNativeDailyNotification(true);
    return valid;
  }

  function getNextNonRepeatingMessage() {
    let seen = [];
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem(SEEN_NOTIF_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) seen = parsed;
        }
      }
    } catch (_) {}
    const seenSet = new Set(seen);
    let available = [];
    for (let i = 0; i < ALL_MORNING_MESSAGES.length; i++) {
      if (!seenSet.has(i)) available.push(i);
    }
    if (!available.length) {
      seen = seen.slice(-10);
      const keep = new Set(seen);
      for (let i = 0; i < ALL_MORNING_MESSAGES.length; i++) {
        if (!keep.has(i)) available.push(i);
      }
      if (!available.length) available = [0];
    }
    const chosenIdx = available[Math.floor(Math.random() * available.length)];
    seen.push(chosenIdx);
    if (seen.length > ALL_MORNING_MESSAGES.length) seen = seen.slice(-ALL_MORNING_MESSAGES.length);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(SEEN_NOTIF_KEY, JSON.stringify(seen));
      }
    } catch (_) {}
    return ALL_MORNING_MESSAGES[chosenIdx];
  }

  let instantToastTimer = null;

  function showInstantNotificationToast(msgObj) {
    if (typeof document === 'undefined' || !document.body) return false;
    document.getElementById('matetic-instant-notif-toast')?.remove();
    if (instantToastTimer) {
      clearTimeout(instantToastTimer);
      instantToastTimer = null;
    }
    const title = (msgObj && msgObj.title) || '☀️ MateTic · Motivación';
    const body = stripLatexForSystemNotif((msgObj && msgObj.body) || '');
    const toast = document.createElement('div');
    toast.id = 'matetic-instant-notif-toast';
    toast.className = 'matetic-instant-notif-toast no-print';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.innerHTML = `
      <div class="matetic-instant-notif-head">
        <strong>${String(title).replace(/</g, '&lt;')}</strong>
        <button type="button" class="btn btn-glass btn-sm" id="btn-close-instant-notif" aria-label="Cerrar notificación">✕</button>
      </div>
      <p class="matetic-instant-notif-body">${String(body).replace(/</g, '&lt;')}</p>
    `;
    document.body.appendChild(toast);
    toast.querySelector('#btn-close-instant-notif')?.addEventListener('click', () => toast.remove());
    instantToastTimer = setTimeout(() => { toast.remove(); }, 6500);
    return true;
  }

  async function sendTestNotification() {
    const msg = getNextNonRepeatingMessage();
    if (getPermissionStatus() === 'default' && typeof window !== 'undefined' && 'Notification' in window) {
      try { await window.Notification.requestPermission(); } catch (_) {}
    }
    const sentNative = await showSystemNotification(msg);
    if (!sentNative) {
      showInstantNotificationToast(msg);
    }
    return { sentNative, message: msg, permission: getPermissionStatus() };
  }

  function scheduleNextMorningCheck(onBannerDue) {
    if (scheduledTimer) {
      clearTimeout(scheduledTimer);
      scheduledTimer = null;
    }
    const cfg = getSettings();
    if (!cfg.enabled || typeof window === 'undefined') return;

    const now = new Date();
    const isNativeApp = Boolean(ns.Native && typeof ns.Native.hasNativeNotifications === 'function' && ns.Native.hasNativeNotifications());
    if (shouldShowMorningBannerToday(now)) {
      const msg = getDailyMessage(getTodayKey(now), cfg.style);
      // En APK nativo la alarma de Android ya entrega la notificación del sistema;
      // aquí no la volvemos a disparar al usar la app para evitar duplicados.
      if (!isNativeApp) {
        showSystemNotification(msg);
      }
      try { markDeliveredToday(now); } catch (_) {}
      if (typeof onBannerDue === 'function') onBannerDue(msg);
      return;
    }

    const { hour, minute } = parseMorningTime(cfg.time);
    const next = new Date(now);
    next.setHours(hour, minute, 0, 0);
    if (next <= now) {
      next.setDate(next.getDate() + 1);
    }
    const delayMs = Math.min(next.getTime() - now.getTime(), 6 * 60 * 60 * 1000);
    scheduledTimer = setTimeout(() => {
      scheduleNextMorningCheck(onBannerDue);
    }, Math.max(5000, delayMs));
  }

  function initMorningScheduler(onBannerDue) {
    syncNativeDailyNotification().catch(() => false);
    scheduleNextMorningCheck(onBannerDue);
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          syncNativeDailyNotification().catch(() => false);
          scheduleNextMorningCheck(onBannerDue);
        }
      });
    }
  }

  /* ==========================================================================
     Recordatorio Diario de Apoyo Voluntario (Ko-fi) — 1 mensaje por día de la
     semana, mostrado como máximo 1 vez por día calendario y 100 % desactivable.
     No incluye URLs externas fijas: lee el href de #btn-kofi-support en vivo.
     ========================================================================== */
  const WEEKLY_KOFI_MESSAGES = [
    {
      dayIndex: 0,
      dayName: 'Domingo',
      title: '☕ Domingo de café y mates',
      body: 'MateTic es 100 % gratis y sin anuncios. Si te ayuda en tus estudios, invítanos un café en Ko-fi.',
      ctaLabel: '☕ Apoyar en Ko-fi'
    },
    {
      dayIndex: 1,
      dayName: 'Lunes',
      title: '☕ Arranca la semana con MateTic',
      body: 'Cada pequeño aporte en Ko-fi nos ayuda a crear más ejercicios, gráficas y herramientas sin conexión.',
      ctaLabel: '☕ Apoyar en Ko-fi'
    },
    {
      dayIndex: 2,
      dayName: 'Martes',
      title: '☕ ¿Te está sirviendo MateTic hoy?',
      body: 'Todo el contenido es gratuito y hecho con cariño por ALPA Studio. Apoya el proyecto en Ko-fi.',
      ctaLabel: '☕ Invitar un café'
    },
    {
      dayIndex: 3,
      dayName: 'Miércoles',
      title: '☕ Mitad de semana sin anuncios',
      body: 'Mantener MateTic libre de publicidad depende de la comunidad. Un café en Ko-fi hace la diferencia.',
      ctaLabel: '☕ Apoyar en Ko-fi'
    },
    {
      dayIndex: 4,
      dayName: 'Jueves',
      title: '☕ Impulsa nuevas herramientas',
      body: 'Seguimos creando más temas, gráficas explicativas y NUMERUS CAS. Tu apoyo en Ko-fi lo hace posible.',
      ctaLabel: '☕ Apoyar en Ko-fi'
    },
    {
      dayIndex: 5,
      dayName: 'Viernes',
      title: '☕ Viernes de progreso matemático',
      body: 'Si MateTic te ayudó esta semana, considera apoyar con un cafecito voluntario en Ko-fi.',
      ctaLabel: '☕ Invitar un café'
    },
    {
      dayIndex: 6,
      dayName: 'Sábado',
      title: '☕ Sábado de repaso libre',
      body: 'MateTic funciona 100 % sin conexión y gratis para todos. Si puedes, apóyanos en Ko-fi.',
      ctaLabel: '☕ Apoyar en Ko-fi'
    }
  ];

  let kofiScheduleTimer = null;
  let kofiAutoHideTimer = null;
  let kofiToastEl = null;
  let kofiPendingOpts = null;

  function getKofiMessageForDate(dateObj = new Date()) {
    const d = dateObj instanceof Date && !Number.isNaN(dateObj.getTime()) ? dateObj : new Date();
    const idx = d.getDay();
    return WEEKLY_KOFI_MESSAGES[idx] || WEEKLY_KOFI_MESSAGES[0];
  }

  function getKofiSettings() {
    const prefs = (ns.Preferences && typeof ns.Preferences.getPreferences === 'function')
      ? ns.Preferences.getPreferences()
      : {};
    return {
      enabled: prefs.kofiReminderEnabled !== false,
      lastDate: typeof prefs.kofiReminderLastDate === 'string' ? prefs.kofiReminderLastDate : ''
    };
  }

  function shouldShowKofiToday(now = new Date()) {
    const cfg = getKofiSettings();
    if (!cfg.enabled) return false;
    const today = getTodayKey(now);
    return cfg.lastDate !== today;
  }

  function markKofiShownToday(dateOrKey) {
    const key = (dateOrKey instanceof Date)
      ? getTodayKey(dateOrKey)
      : (typeof dateOrKey === 'string' && dateOrKey.trim() ? dateOrKey.trim() : getTodayKey());
    if (ns.Preferences && typeof ns.Preferences.setPreference === 'function') {
      ns.Preferences.setPreference('kofiReminderLastDate', key);
    }
    return key;
  }

  function setKofiEnabled(enabled) {
    const nextVal = Boolean(enabled);
    if (ns.Preferences && typeof ns.Preferences.setPreference === 'function') {
      ns.Preferences.setPreference('kofiReminderEnabled', nextVal);
    }
    if (!nextVal) {
      if (kofiScheduleTimer) {
        clearTimeout(kofiScheduleTimer);
        kofiScheduleTimer = null;
      }
      dismissKofiToast();
    }
    return nextVal;
  }

  function getKofiSupportHref() {
    if (typeof document === 'undefined' || typeof document.getElementById !== 'function') return '';
    const link = document.getElementById('btn-kofi-support');
    return (link && typeof link.getAttribute === 'function' && link.getAttribute('href')) || '';
  }

  function dismissKofiToast() {
    if (kofiAutoHideTimer) {
      clearTimeout(kofiAutoHideTimer);
      kofiAutoHideTimer = null;
    }
    const el = kofiToastEl || (typeof document !== 'undefined' && typeof document.getElementById === 'function'
      ? document.getElementById('kofi-daily-toast')
      : null);
    kofiToastEl = null;
    if (!el) return;
    if (el.classList && typeof el.classList.remove === 'function') el.classList.remove('is-visible');
    const reduced = typeof window !== 'undefined' && typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof setTimeout !== 'function') {
      if (typeof el.remove === 'function') el.remove();
    } else {
      setTimeout(() => {
        if (typeof el.remove === 'function') el.remove();
      }, 260);
    }
  }

  function showKofiToast(opts = {}) {
    if (typeof document === 'undefined' || !document.body || typeof document.createElement !== 'function') return false;
    const now = opts.now instanceof Date ? opts.now : new Date();
    if (!shouldShowKofiToday(now)) return false;
    if (typeof opts.canShow === 'function' && !opts.canShow()) {
      kofiPendingOpts = opts;
      return false;
    }

    const href = getKofiSupportHref();
    if (!href) return false;

    const existing = typeof document.getElementById === 'function' ? document.getElementById('kofi-daily-toast') : null;
    if (existing && typeof existing.remove === 'function') existing.remove();

    const msg = getKofiMessageForDate(now);

    const toast = document.createElement('aside');
    toast.id = 'kofi-daily-toast';
    toast.className = 'kofi-daily-toast no-print';
    toast.setAttribute('role', 'region');
    toast.setAttribute('aria-label', 'Apoyo voluntario en Ko-fi');
    toast.setAttribute('aria-live', 'polite');

    toast.innerHTML = `
      <div class="kofi-toast-header">
        <strong class="kofi-toast-title">${msg.title}</strong>
        <button type="button" class="kofi-toast-close" id="btn-kofi-toast-close" aria-label="Cerrar aviso">✕</button>
      </div>
      <p class="kofi-toast-body">${msg.body}</p>
      <div class="kofi-toast-actions">
        <a id="btn-kofi-toast-donate" class="kofi-support-btn kofi-toast-cta" target="_blank" rel="noopener noreferrer">${msg.ctaLabel}</a>
        <button type="button" class="kofi-toast-secondary-btn" id="btn-kofi-toast-dismiss">Hoy no</button>
        <button type="button" class="kofi-toast-mute-btn" id="btn-kofi-toast-mute">No mostrar</button>
      </div>
    `;

    const donateLink = toast.querySelector('#btn-kofi-toast-donate');
    if (donateLink) donateLink.setAttribute('href', href);

    const triggerHaptic = (kind) => {
      if (typeof opts.haptic === 'function') opts.haptic(kind);
    };
    const autoHideMs = typeof opts.autoHideMs === 'number' && opts.autoHideMs > 0 ? opts.autoHideMs : 18000;
    const armAutoHide = () => {
      if (kofiAutoHideTimer) clearTimeout(kofiAutoHideTimer);
      kofiAutoHideTimer = setTimeout(() => dismissKofiToast(), autoHideMs);
    };
    const pauseAutoHide = () => {
      if (kofiAutoHideTimer) {
        clearTimeout(kofiAutoHideTimer);
        kofiAutoHideTimer = null;
      }
    };

    toast.addEventListener('pointerenter', pauseAutoHide);
    toast.addEventListener('focusin', pauseAutoHide);
    toast.addEventListener('pointerleave', armAutoHide);
    toast.addEventListener('focusout', armAutoHide);

    toast.querySelector('#btn-kofi-toast-close')?.addEventListener('click', () => {
      triggerHaptic('light');
      markKofiShownToday(now);
      dismissKofiToast();
    });
    toast.querySelector('#btn-kofi-toast-dismiss')?.addEventListener('click', () => {
      triggerHaptic('light');
      markKofiShownToday(now);
      dismissKofiToast();
    });
    donateLink?.addEventListener('click', () => {
      markKofiShownToday(now);
      dismissKofiToast();
    });
    toast.querySelector('#btn-kofi-toast-mute')?.addEventListener('click', () => {
      triggerHaptic('light');
      setKofiEnabled(false);
      markKofiShownToday(now);
      syncKofiSettingsUI();
      if (typeof opts.onPrefsChanged === 'function') opts.onPrefsChanged();
    });

    document.body.appendChild(toast);
    kofiToastEl = toast;

    const reveal = () => {
      toast.classList.add('is-visible');
      let visible = true;
      try {
        const cs = window.getComputedStyle(toast);
        visible = cs.display !== 'none' && cs.visibility !== 'hidden';
      } catch (_) {}
      if (visible) {
        markKofiShownToday(now);
      } else {
        toast.remove();
        if (kofiToastEl === toast) kofiToastEl = null;
        kofiPendingOpts = opts;
      }
    };
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => requestAnimationFrame(reveal));
    } else {
      reveal();
    }

    armAutoHide();
    return true;
  }

  function scheduleKofiToast(opts = {}) {
    if (kofiScheduleTimer) {
      clearTimeout(kofiScheduleTimer);
      kofiScheduleTimer = null;
    }
    kofiPendingOpts = opts;
    if (!shouldShowKofiToday(opts.now)) return false;
    const delayMs = typeof opts.delayMs === 'number' && opts.delayMs >= 0 ? opts.delayMs : 4500;
    kofiScheduleTimer = setTimeout(() => {
      kofiScheduleTimer = null;
      if (showKofiToast({ ...opts, now: new Date() })) {
        kofiPendingOpts = null;
      }
    }, delayMs);
    return true;
  }

  function resumePendingToast(delayMs = 2500) {
    if (!kofiPendingOpts || kofiScheduleTimer || kofiToastEl) return false;
    if (!shouldShowKofiToday()) return false;
    return scheduleKofiToast({ ...kofiPendingOpts, delayMs });
  }

  function syncKofiSettingsUI() {
    if (typeof document === 'undefined' || typeof document.getElementById !== 'function') return;
    const cfg = getKofiSettings();
    const btn = document.getElementById('btn-toggle-kofi-reminder');
    if (btn) {
      btn.setAttribute('aria-checked', cfg.enabled ? 'true' : 'false');
      btn.classList.toggle('is-on', cfg.enabled);
    }
    const note = document.getElementById('settings-kofi-reminder-note');
    if (note) {
      note.textContent = cfg.enabled
        ? 'Activo · Aviso breve una vez al día con enlace voluntario a Ko-fi'
        : 'Desactivado · No se mostrará el recordatorio diario (siempre puedes apoyar desde el menú)';
    }
  }

  function bindKofiSettingsToggle(opts = {}) {
    if (typeof document === 'undefined' || typeof document.getElementById !== 'function') return;
    const btn = document.getElementById('btn-toggle-kofi-reminder');
    if (!btn || btn.__mtKofiToggleBound) return;
    btn.__mtKofiToggleBound = true;
    btn.addEventListener('click', () => {
      const next = !getKofiSettings().enabled;
      setKofiEnabled(next);
      syncKofiSettingsUI();
      if (typeof opts.onPrefsChanged === 'function') opts.onPrefsChanged();
      if (typeof opts.haptic === 'function') opts.haptic('light');
    });
  }

  /* ==========================================================================
     MateTic AI · Modal Informativo e Incentivo de Donación Voluntaria
     No incluye URLs externas fijas: copia el href de #btn-kofi-support en vivo.
     ========================================================================== */
  let activeIaModalCleanup = null;

  function closeMateticIaModal() {
    if (typeof activeIaModalCleanup === 'function') {
      const fn = activeIaModalCleanup;
      activeIaModalCleanup = null;
      fn();
    }
  }

  function openMateticIaModal(opts = {}) {
    if (typeof document === 'undefined' || !document.body || typeof document.createElement !== 'function') {
      return null;
    }

    closeMateticIaModal();
    if (typeof opts.closeSidebar === 'function') {
      opts.closeSidebar();
    }

    const existing = typeof document.getElementById === 'function'
      ? document.getElementById('matetic-ia-modal')
      : null;
    if (existing && typeof existing.remove === 'function') {
      existing.remove();
    }

    const triggerHaptic = (kind) => {
      if (typeof opts.haptic === 'function') {
        opts.haptic(kind);
      } else {
        ns.Haptics?.[kind]?.();
      }
    };
    triggerHaptic('light');

    const previouslyFocused = document.activeElement || null;
    const savedScrollY = (typeof window !== 'undefined' && typeof window.scrollY === 'number')
      ? window.scrollY
      : 0;
    const prevBodyTop = (document.body.style && document.body.style.top) || '';

    const modal = document.createElement('div');
    modal.id = 'matetic-ia-modal';
    modal.className = 'matetic-ia-modal no-print';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'matetic-ia-modal-title');

    modal.innerHTML = `
      <div class="matetic-ia-window">
        <div class="matetic-ia-hero">
          <div class="matetic-ia-hero-logo" aria-hidden="true">
            <svg class="matetic-ai-star-svg" viewBox="0 0 40 40" width="56" height="56" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="matetic-ai-bg-modal" x1="3" y1="3" x2="37" y2="37" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#2563eb" />
                  <stop offset="52%" stop-color="#4f46e5" />
                  <stop offset="100%" stop-color="#06b6d4" />
                </linearGradient>
                <linearGradient id="matetic-ai-star-modal" x1="12" y1="8" x2="29" y2="32" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#ffffff" />
                  <stop offset="60%" stop-color="#e0f2fe" />
                  <stop offset="100%" stop-color="#bae6fd" />
                </linearGradient>
                <linearGradient id="matetic-ai-orbit-modal" x1="8" y1="30" x2="33" y2="10" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#67e8f9" stop-opacity="0.35" />
                  <stop offset="50%" stop-color="#ffffff" stop-opacity="0.95" />
                  <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.9" />
                </linearGradient>
              </defs>
              <rect x="2" y="2" width="36" height="36" rx="11" fill="url(#matetic-ai-bg-modal)" />
              <rect x="2.75" y="2.75" width="34.5" height="34.5" rx="10.25" stroke="rgba(255,255,255,0.28)" stroke-width="1" />
              <ellipse cx="20" cy="20" rx="14.5" ry="6.2" transform="rotate(-32 20 20)" stroke="rgba(186,230,253,0.48)" stroke-width="1.35" />
              <path d="M20 7.5C21.1 14.2 25.8 18.9 32.5 20C25.8 21.1 21.1 25.8 20 32.5C18.9 25.8 14.2 21.1 7.5 20C14.2 18.9 18.9 14.2 20 7.5Z" fill="url(#matetic-ai-star-modal)" />
              <path d="M8.5 29.5C13.8 24.4 24.5 15.8 32.5 10.5" stroke="url(#matetic-ai-orbit-modal)" stroke-width="2.2" stroke-linecap="round" />
              <path d="M30.2 8.8L31 11L33.2 11.8L31 12.6L30.2 14.8L29.4 12.6L27.2 11.8L29.4 11L30.2 8.8Z" fill="#e0f2fe" />
            </svg>
          </div>
          <span class="matetic-ia-badge">✨ INTELIGENCIA ARTIFICIAL LOCAL · PRÓXIMAMENTE</span>
        </div>
        <h2 class="matetic-ia-title" id="matetic-ia-modal-title">MateTic AI · Tu Tutor Inteligente Local</h2>
        <p class="matetic-ia-lead">Estamos desarrollando <strong>MateTic AI</strong>, una <strong>Inteligencia Artificial</strong> educativa que se instalará y ejecutará <strong>100 % de manera local en tu propio dispositivo</strong>, sin depender de conexión a internet, para acompañarte en las 13 materias y 54 temas.</p>
        <ul class="matetic-ia-features">
          <li class="matetic-ia-feature-item">📱 Ejecución 100 % local y privada en tu dispositivo: funciona sin internet y tus datos nunca salen de tu equipo.</li>
          <li class="matetic-ia-feature-item">🧠 Explicaciones claras y resolución guiada paso a paso adaptadas a tu ritmo en las 13 materias y 54 temas (solo matemáticas).</li>
          <li class="matetic-ia-feature-item">⚙️ Cómo funciona: ya incluye el Motor Tutor Determinista local y, al empaquetar en dispositivo móvil, conectará un modelo neuronal local opcional bajo demanda.</li>
        </ul>
        <div class="matetic-ia-incentive">Diseñar, entrenar y optimizar una Inteligencia Artificial gratuita, ligera y sin anuncios que corra de forma local en teléfonos y computadoras requiere mucho trabajo de ingeniería y desarrollo continuo. Tu apoyo voluntario en Ko-fi financia directamente a <strong>MateTic AI</strong> para llevarla a todos los estudiantes.</div>
        <div class="matetic-ia-actions">
          <a id="btn-matetic-ia-donate" class="kofi-support-btn matetic-ia-donate-btn" target="_blank" rel="noopener noreferrer">☕ Impulsar MateTic AI en Ko-fi</a>
          <button type="button" id="btn-matetic-ia-close" class="btn btn-outline matetic-ia-close-btn">Cerrar</button>
        </div>
      </div>
    `;

    const kofiHref = getKofiSupportHref();
    const donateLink = typeof modal.querySelector === 'function'
      ? modal.querySelector('#btn-matetic-ia-donate')
      : null;
    if (donateLink && kofiHref && typeof donateLink.setAttribute === 'function') {
      donateLink.setAttribute('href', kofiHref);
    }

    document.body.appendChild(modal);

    if (document.documentElement && document.documentElement.classList) {
      document.documentElement.classList.add('has-open-overlay');
    }
    if (document.body.classList) {
      document.body.classList.add('tv-lightbox-open');
    }
    if (document.body.style) {
      document.body.style.top = `-${savedScrollY}px`;
    }

    const onKeyDown = (ev) => {
      if (ev && ev.key === 'Escape') {
        if (typeof ev.preventDefault === 'function') ev.preventDefault();
        closeMateticIaModal();
      }
    };

    const cleanup = () => {
      if (typeof document.removeEventListener === 'function') {
        document.removeEventListener('keydown', onKeyDown);
      }
      if (typeof modal.remove === 'function') {
        modal.remove();
      }
      if (document.documentElement && document.documentElement.classList) {
        document.documentElement.classList.remove('has-open-overlay');
      }
      if (document.body.classList) {
        document.body.classList.remove('tv-lightbox-open');
      }
      if (document.body.style) {
        document.body.style.top = prevBodyTop || '';
      }
      if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
        try {
          window.scrollTo({ top: savedScrollY, behavior: 'auto' });
        } catch (_) {
          window.scrollTo(0, savedScrollY);
        }
      }
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        try { previouslyFocused.focus(); } catch (_) {}
      }
      if (typeof opts.onClose === 'function') opts.onClose();
    };

    activeIaModalCleanup = cleanup;
    if (typeof document.addEventListener === 'function') {
      document.addEventListener('keydown', onKeyDown);
    }

    if (typeof modal.addEventListener === 'function') {
      modal.addEventListener('click', (ev) => {
        if (ev && ev.target === modal) {
          triggerHaptic('light');
          closeMateticIaModal();
        }
      });
    }

    const closeBtn = typeof modal.querySelector === 'function'
      ? modal.querySelector('#btn-matetic-ia-close')
      : null;
    if (closeBtn && typeof closeBtn.addEventListener === 'function') {
      closeBtn.addEventListener('click', () => {
        triggerHaptic('light');
        closeMateticIaModal();
      });
    }

    if (closeBtn && typeof closeBtn.focus === 'function') {
      try { closeBtn.focus(); } catch (_) {}
    }

    return modal;
  }

  function bindMateticIaTrigger(opts = {}) {
    if (typeof document === 'undefined' || typeof document.getElementById !== 'function') return false;
    const btn = document.getElementById('btn-sidebar-matetic-ia');
    if (!btn || btn.__mtIaPromoBound) return false;
    btn.__mtIaPromoBound = true;
    btn.addEventListener('click', () => {
      openMateticIaModal(opts);
    });
    return true;
  }

  ns.MorningNotifications = {
    syncNativeDailyNotification,
    ALL_MORNING_MESSAGES,
    getDailyMessage,
    parseMorningTime,
    getPermissionStatus,
    getSettings,
    shouldShowMorningBannerToday,
    markDeliveredToday,
    showSystemNotification,
    setEnabled,
    setTime,
    setStyle,
    sendTestNotification,
    scheduleNextMorningCheck,
    initMorningScheduler,
    stripLatexForSystemNotif
  };

  ns.KofiReminder = {
    WEEKLY_MESSAGES: WEEKLY_KOFI_MESSAGES,
    getMessageForDate: getKofiMessageForDate,
    getSettings: getKofiSettings,
    shouldShowToday: shouldShowKofiToday,
    markShownToday: markKofiShownToday,
    setEnabled: setKofiEnabled,
    showToast: showKofiToast,
    dismissToast: dismissKofiToast,
    scheduleToast: scheduleKofiToast,
    resumePendingToast,
    syncSettingsUI: syncKofiSettingsUI,
    bindSettingsToggle: bindKofiSettingsToggle
  };

  ns.MateticIaPromo = {
    openModal: openMateticIaModal,
    closeModal: closeMateticIaModal,
    bindTrigger: bindMateticIaTrigger
  };
})(window.MatInteractiva);
