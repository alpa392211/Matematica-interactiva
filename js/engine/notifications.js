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
    { type: 'ingeniosa', title: '💡 Constante de Estudio',   body: 'Quince minutos diarios vencen a cinco horas de madrugada antes del examen. La constancia es tu mejor multiplicador.' }
  ];

  const ALL_MORNING_MESSAGES = MORNING_MESSAGES.concat(EXTRA_MESSAGES);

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

  /** APK: programa la notificación diaria con @capacitor/local-notifications (si existe). */
  function syncNativeDailyNotification() {
    if (!ns.Native || typeof ns.Native.scheduleDailyNotification !== 'function') return Promise.resolve(false);
    if (!ns.Native.hasNativeNotifications()) return Promise.resolve(false);
    const cfg = getSettings();
    if (!cfg.enabled) return Promise.resolve(false);
    const { hour, minute } = parseMorningTime(cfg.time);
    const msg = getDailyMessage();
    return ns.Native.scheduleDailyNotification({ hour, minute, title: msg && msg.title, body: msg && String(msg.body || '').replace(/\$/g, '') });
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
      syncNativeDailyNotification();
      scheduleNextMorningCheck();
    } else {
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
    syncNativeDailyNotification();
    scheduleNextMorningCheck();
    return normalized;
  }

  function setStyle(style) {
    const normalized = style === 'motivacion' ? 'celebre' : style;
    const valid = ['mixto', 'celebre', 'ingeniosa'].includes(normalized) ? normalized : 'mixto';
    if (ns.Preferences && typeof ns.Preferences.setPreference === 'function') {
      ns.Preferences.setPreference('morningNotifStyle', valid);
    }
    return valid;
  }

  async function sendTestNotification() {
    const cfg = getSettings();
    const msg = getDailyMessage(getTodayKey(), cfg.style);
    if (getPermissionStatus() === 'default' && typeof window !== 'undefined' && 'Notification' in window) {
      try { await window.Notification.requestPermission(); } catch (_) {}
    }
    const sentNative = await showSystemNotification(msg);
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
    if (shouldShowMorningBannerToday(now)) {
      const msg = getDailyMessage(getTodayKey(now), cfg.style);
      showSystemNotification(msg);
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
    scheduleNextMorningCheck(onBannerDue);
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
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
    markKofiShownToday(now);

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

    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => toast.classList.add('is-visible'));
    } else {
      toast.classList.add('is-visible');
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
      if (showKofiToast(opts)) {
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
