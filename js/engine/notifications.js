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
    { type: 'motivacion', title: '☀️ Buenos días · MateTic', body: '«Las matemáticas son la reina de las ciencias» (Gauss). 10 minutos hoy consolidan tu mente.' },
    { type: 'reto',       title: '🧠 Micro-reto matutino',   body: '¿Cuánto vale $\\frac{d}{dx}(x^3 - 4x)$ en $x = 2$?', answer: '$f\'(x) = 3x^2 - 4 \\implies f\'(2) = 8$' },
    { type: 'motivacion', title: '🔥 Cuida tu racha hoy',    body: 'Un ejercicio resuelto a primera hora mantiene encendida tu racha matemática.' },
    { type: 'reto',       title: '🧠 Micro-reto de límites', body: '¿Cuánto vale $\\lim_{x \\to 0} \\frac{\\operatorname{sen}(5x)}{x}$?', answer: '$\\lim_{x\\to 0}\\frac{\\operatorname{sen}(5x)}{x} = 5$' },
    { type: 'motivacion', title: '☀️ Energía matemática',    body: '«Nada es tan práctico como una buena teoría». Empieza el día con 1 sesión rápida de 3 min.' },
    { type: 'reto',       title: '🧠 Micro-reto de integral', body: 'Evalúa mentalmente $\\int_0^2 3x^2\\,dx$.', answer: '$\\left[x^3\\right]_0^2 = 8 - 0 = 8$' },
    { type: 'motivacion', title: '📐 Precisión desde temprano', body: 'Emmy Noether revolucionó el álgebra con abstracción y constancia. Hoy es un gran día para avanzar un tema.' },
    { type: 'reto',       title: '🧠 Micro-reto de cónicas', body: '¿Cuál es el radio de la circunferencia $x^2 + y^2 = 49$?', answer: '$r^2 = 49 \\implies r = 7$' },
    { type: 'motivacion', title: '☀️ Nuevo día, nueva meta', body: 'La fluidez algebraica se entrena como un instrumento musical: un poco cada mañana hace la diferencia.' },
    { type: 'reto',       title: '🧠 Micro-reto de logaritmos', body: 'Calcula mentalmente $\\log_2(32)$.', answer: '$2^5 = 32 \\implies \\log_2(32) = 5$' },
    { type: 'motivacion', title: '🚀 Tu meta diaria te espera', body: 'Completa hoy una ronda rápida en MateTic y suma XP con multiplicador de combo.' },
    { type: 'reto',       title: '🧠 Micro-reto trigonométrico', body: '¿Cuánto vale $\\operatorname{sen}^2(37^\\circ) + \\cos^2(37^\\circ)$?', answer: 'Por identidad pitagórica: $\\therefore 1$' },
    { type: 'motivacion', title: '☀️ Inspiración de Euler',  body: 'Leonhard Euler escribió cientos de memorias resolviendo un problema a la vez. ¿Cuál resuelves hoy?' },
    { type: 'reto',       title: '🧠 Micro-reto de matrices', body: '¿Cuál es el determinante de $\\begin{pmatrix}4 & 2\\\\ 1 & 3\\end{pmatrix}$?', answer: '$4(3) - 2(1) = 10$' },
    { type: 'motivacion', title: '∴ Piensa con rigor hoy',   body: 'Recuerda usar $\\implies$ para deducir y $\\therefore$ para concluir. Tu claridad al escribir multiplica tu comprensión.' },
    { type: 'reto',       title: '🧠 Micro-reto algebraico', body: 'Factoriza mentalmente $x^2 - 25$.', answer: 'Diferencia de cuadrados: $(x - 5)(x + 5)$' },
    { type: 'motivacion', title: '☀️ Maryam Mirzakhani',     body: '«La belleza de las matemáticas solo se muestra a los seguidores más pacientes». Dedica hoy 5 minutos.' },
    { type: 'reto',       title: '🧠 Micro-reto de pendiente', body: '¿Cuál es la pendiente de la recta $y = -3x + 7$?', answer: 'Forma $y=mx+b \\implies m = -3$' },
    { type: 'motivacion', title: '🎯 Misiones del día listas', body: 'Tienes 3 nuevas misiones diarias en MateTic. ¡Ve por ese bono extra de XP!' },
    { type: 'reto',       title: '🧠 Micro-reto de derivadas', body: '¿Cuál es la derivada de $f(x) = e^{4x}$?', answer: 'Por regla de la cadena: $f\'(x) = 4e^{4x}$' },
    { type: 'motivacion', title: '☀️ Hipatia de Alejandría', body: '«Conserva tu derecho a pensar». Un par de problemas cada mañana afilan tu razonamiento.' },
    { type: 'reto',       title: '🧠 Micro-reto de series',  body: '¿Cuánto suma la serie geométrica $\\sum_{n=0}^{\\infty} (1/2)^n$?', answer: '$S = \\frac{1}{1 - 1/2} = 2$' },
    { type: 'motivacion', title: '🌟 Pequeños pasos, gran nivel', body: 'Cada ejercicio sin pistas te acerca al siguiente nivel y desbloquea nuevas insignias.' },
    { type: 'reto',       title: '🧠 Micro-reto de probabilidad', body: 'Al lanzar un dado justo, ¿cuál es la probabilidad de obtener un número par?', answer: '$P = \\frac{3}{6} = \\frac{1}{2}$' },
    { type: 'motivacion', title: '☀️ Sofía Kovalévskaya',    body: '«Es imposible ser matemático sin ser poeta en el alma». Disfruta descubrir patrones hoy.' },
    { type: 'reto',       title: '🧠 Micro-reto de vectores', body: 'Calcula el producto punto $\\langle 2, 3 \\rangle \\cdot \\langle 4, -1 \\rangle$.', answer: '$2(4) + 3(-1) = 8 - 3 = 5$' },
    { type: 'motivacion', title: '📐 Entrena tu intuición',  body: 'Abre el graficador o la práctica diaria 5 minutos esta mañana y observa las funciones cobrar vida.' },
    { type: 'reto',       title: '🧠 Micro-reto de radicales', body: '¿A qué equivale $\\sqrt{(-7)^2}$?', answer: '$\\sqrt{x^2} = |x| \\implies |-7| = 7$' },
    { type: 'motivacion', title: '☀️ Constancia > Velocidad', body: 'Resolver 3 ejercicios comprendiendo cada paso vale más que memorizar 30 fórmulas sin entender.' },
    { type: 'reto',       title: '🧠 Micro-reto de parábola', body: '¿Cuál es el vértice de $y = (x - 3)^2 + 5$?', answer: 'Forma canónica $\\implies V(3, 5)$' }
  ];

  // Extender a 60 mensajes combinando variantes de mañana y retos de cálculo/álgebra/geometría
  const EXTRA_MESSAGES = [
    { type: 'motivacion', title: '☀️ Buenos días · MateTic', body: 'Cada error revisado hoy es un acierto asegurado en tu próximo examen.' },
    { type: 'reto',       title: '🧠 Micro-reto de integrales', body: '¿Cuál es la antiderivada general de $\\frac{1}{x}$ para $x \\neq 0$?', answer: '$\\ln|x| + C$' },
    { type: 'motivacion', title: '🔥 Mantén el impulso',     body: 'Tu cerebro aprende mejor en sesiones breves diarias. ¡Vamos por la meta de hoy!' },
    { type: 'reto',       title: '🧠 Micro-reto de límites', body: 'Evalúa $\\lim_{x \\to \\infty} \\frac{6x^2 + 1}{2x^2 - 5}$.', answer: 'Cociente de líderes: $\\frac{6}{2} = 3$' },
    { type: 'motivacion', title: '☀️ Srinivasa Ramanujan',   body: 'La curiosidad diaria abre caminos insospechados. Explora hoy un método alternativo en MateTic.' },
    { type: 'reto',       title: '🧠 Micro-reto de ángulos', body: '¿Cuántos radianes equivalen a $180^\\circ$?', answer: '$180^\\circ = \\pi\\text{ rad}$' },
    { type: 'motivacion', title: '🎯 Reto de 3 minutos',     body: 'Antes de empezar tus actividades, completa una sesión rápida de 5 preguntas.' },
    { type: 'reto',       title: '🧠 Micro-reto de fracciones', body: 'Calcula mentalmente $\\frac{1}{2} + \\frac{1}{3}$.', answer: '$\\frac{3 + 2}{6} = \\frac{5}{6}$' },
    { type: 'motivacion', title: '☀️ Arquímedes',            body: '«Dadme un punto de apoyo y moveré el mundo». Tu punto de apoyo es la práctica diaria.' },
    { type: 'reto',       title: '🧠 Micro-reto de derivadas', body: '¿Cuánto vale $\\frac{d}{dx}(\\cos x)$?', answer: '$-\\operatorname{sen}(x)$' },
    { type: 'motivacion', title: '🛡️ Protege tu racha',     body: 'Completa tus misiones diarias y acumula protectores de racha para días ocupados.' },
    { type: 'reto',       title: '🧠 Micro-reto de elipse',  body: 'En $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$, ¿cuánto vale la distancia focal $c$?', answer: '$c = \\sqrt{25 - 9} = \\sqrt{16} = 4$' },
    { type: 'motivacion', title: '☀️ Claridad mental',       body: 'Una ecuación bien planteada ya está medio resuelta. ¡Excelente inicio de día!' },
    { type: 'reto',       title: '🧠 Micro-reto de potencias', body: '¿Cuánto vale $8^{2/3}$?', answer: '$(\\sqrt[3]{8})^2 = 2^2 = 4$' },
    { type: 'motivacion', title: '📚 Repaso inteligente',    body: '¿Tienes ejercicios pendientes en tu cola de repaso? Hoy es ideal para dominarlos.' },
    { type: 'reto',       title: '🧠 Micro-reto de tangente', body: '¿Cuál es la pendiente de la tangente a $y = x^2$ en $x = 3$?', answer: '$y\' = 2x \\implies y\'(3) = 6$' },
    { type: 'motivacion', title: '☀️ René Descartes',        body: 'Divide cada dificultad en tantas partes como sea posible y resuélvela paso a paso.' },
    { type: 'reto',       title: '🧠 Micro-reto de complejos', body: '¿Cuánto vale $i^2$?', answer: 'Por definición de unidad imaginaria: $i^2 = -1$' },
    { type: 'motivacion', title: '⚡ Busca el combo ×3',     body: 'Encadena 3 aciertos seguidos hoy para activar el multiplicador de XP.' },
    { type: 'reto',       title: '🧠 Micro-reto de Pitágoras', body: 'Si los catetos miden $5$ y $12$, ¿cuánto mide la hipotenusa?', answer: '$\\sqrt{25 + 144} = \\sqrt{169} = 13$' },
    { type: 'motivacion', title: '☀️ Katherine Johnson',     body: 'La precisión matemática llevó naves a la Luna. Cultiva tu rigor cada mañana.' },
    { type: 'reto',       title: '🧠 Micro-reto de notación', body: '¿Qué significa el símbolo $\\therefore$?', answer: '«Por lo tanto» (introduce la conclusión formal).' },
    { type: 'motivacion', title: '🏆 Sube de nivel hoy',     body: 'Estás a pocos ejercicios de avanzar en tu barra de nivel. ¡Tú puedes!' },
    { type: 'reto',       title: '🧠 Micro-reto de desigualdad', body: 'Si $-2x > 6$, ¿cuál es el conjunto solución para $x$?', answer: 'Dividir entre $-2$ invierte el signo: $x < -3$' },
    { type: 'motivacion', title: '☀️ Hábito ganador',        body: 'El secreto de quienes dominan el Cálculo es la práctica diaria sin presiones.' },
    { type: 'reto',       title: '🧠 Micro-reto de área',    body: '¿Cuál es el área bajo $f(x) = 4$ en el intervalo $[1, 5]$?', answer: '$\\int_1^5 4\\,dx = 4(5 - 1) = 16$' },
    { type: 'motivacion', title: '📐 Revisa tus fórmulas',   body: 'Prueba 2 minutos en el modo Flashcards de Formularios para refrescar tu memoria.' },
    { type: 'reto',       title: '🧠 Micro-reto de combinatoria', body: '¿Cuánto vale $\\binom{5}{2}$?', answer: '$\\frac{5 \\cdot 4}{2} = 10$' },
    { type: 'motivacion', title: '☀️ Paso a paso firme',     body: 'No te saltes pasos hoy: justifica cada transformación y verás cómo todo encaja.' },
    { type: 'reto',       title: '🧠 Micro-reto de inversa', body: 'Si $f(x) = 2x + 1$, ¿cuál es $f^{-1}(7)$?', answer: '$2x + 1 = 7 \\iff x = 3 \\implies f^{-1}(7) = 3$' }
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
    if (style === 'motivacion') {
      pool = ALL_MORNING_MESSAGES.filter((m) => m.type === 'motivacion');
    } else if (style === 'reto') {
      pool = ALL_MORNING_MESSAGES.filter((m) => m.type === 'reto');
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
    if (typeof window === 'undefined' || !('Notification' in window)) return false;
    if (window.Notification.permission !== 'granted') return false;
    const title = msgObj.title || '☀️ MateTic · Motivación Matemática';
    const body = stripLatexForSystemNotif(msgObj.body || '¡Dedica unos minutos hoy a fortalecer tu mente matemática!');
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
    const valid = ['mixto', 'motivacion', 'reto'].includes(style) ? style : 'mixto';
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
          <li class="matetic-ia-feature-item">🧠 Explicaciones claras y resolución guiada paso a paso adaptadas a tu ritmo en las 13 materias y 54 temas.</li>
          <li class="matetic-ia-feature-item">🎯 Refuerzo personalizado según tus errores frecuentes y tu plan de estudio.</li>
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
