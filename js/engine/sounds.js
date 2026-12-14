/* ==========================================================================
   MATETIC - Motor de Sonidos Orgánicos por Tipo de Control (Web Audio API)
   Archivo: js/engine/sounds.js
   100% local sin archivos externos. Asigna un sonido propio y distinguible a
   cada familia de controles (menú, ajustes, reportar, Ko-fi, calculadora,
   pestañas, recorrido guiado, imprimir, tipografía, fondos, teclas, tema,
   interruptores, deslizables, aciertos, errores y logros) evitando ecos dobles.
   ========================================================================== */
window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  let ctx = null;
  let noiseBuf = null;
  let typewriterBuf = null;
  let typewriterLoadPromise = null;
  let typewriterTrim = { offsetSec: 0, durSec: 0.25, gain: 0.34 };
  let lastUiSoundAt = 0;
  let lastSlideAt = 0;
  let autoWired = false;

  const SOUNDS = {
    light: 'tactile-pop',
    secondary: 'low-pluck',
    select: 'crystal-pluck',
    confirm: 'marimba-tap',
    correct: 'warm-chime',
    incorrect: 'muted-wood',
    achievement: 'bell-fanfare',
    toggleOn: 'switch-up',
    toggleOff: 'switch-down',
    slide: 'slider-tick',
    nav: 'wood-marimba',
    menu: 'panel-whoosh',
    settings: 'gear-click',
    report: 'radar-drop',
    kofi: 'gift-sparkle',
    calcOpen: 'retro-beep',
    tab: 'paper-snap',
    back: 'step-back',
    tourNext: 'compass-step',
    tourPrev: 'compass-back',
    print: 'shutter-click',
    danger: 'low-warn',
    font: 'typewriter-key',
    bgPreset: 'ambient-chord',
    primary: 'primary-pulse',
    close: 'soft-dismiss',
    key: 'keypad-tap',
    expand: 'drawer-open',
    theme: 'celestial-bell',
    aiTypeTick: 'ai-type-tick',
    aiTypeTickReal: 'ai-type-tick-real'
  };

  // Solo los sonidos pedagógicos deben sonar sobre un clic reciente; confirm/light nunca duplican un clic de UI
  const PRIORITY_SOUNDS = new Set(['correct', 'incorrect', 'achievement']);

  function isEnabled() {
    try {
      const p = ns.Preferences && ns.Preferences.getPreferences ? ns.Preferences.getPreferences() : null;
      return !p || p.soundEnabled !== false;
    } catch (_) {
      return true;
    }
  }

  function getCtx() {
    if (ctx) return ctx;
    const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
    if (!AC) return null;
    try {
      ctx = new AC();
    } catch (_) {
      ctx = null;
    }
    return ctx;
  }

  function getNoiseBuffer(ac) {
    if (noiseBuf && noiseBuf.sampleRate === ac.sampleRate) return noiseBuf;
    const len = Math.floor(ac.sampleRate * 0.045);
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = Math.pow(1 - i / len, 2.6);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    noiseBuf = buf;
    return buf;
  }

  function loadTypewriterBuffer(ac) {
    if (typewriterBuf) return Promise.resolve(typewriterBuf);
    if (typewriterLoadPromise || typeof fetch !== 'function') {
      return typewriterLoadPromise || Promise.resolve(null);
    }
    typewriterLoadPromise = fetch('./assets/audio/typewriter-key.mp3')
      .then((res) => (res && res.ok ? res.arrayBuffer() : null))
      .then((ab) => (ab && ac && typeof ac.decodeAudioData === 'function' ? ac.decodeAudioData(ab) : null))
      .then((decoded) => {
        if (decoded) {
          typewriterBuf = decoded;
          try {
            const data = decoded.getChannelData(0);
            const sr = decoded.sampleRate || 44100;
            let startIdx = 0;
            let maxAmp = 0;
            let foundStart = false;
            for (let i = 0; i < data.length; i++) {
              const a = Math.abs(data[i]);
              if (a > maxAmp) maxAmp = a;
              if (!foundStart && a >= 0.015) {
                startIdx = Math.max(0, i - Math.floor(sr * 0.003));
                foundStart = true;
              }
            }
            const offsetSec = startIdx / sr;
            const durSec = Math.min(0.32, Math.max(0.08, decoded.duration - offsetSec));
            const gain = Math.min(0.48, Math.max(0.22, 0.28 / Math.max(0.12, maxAmp)));
            typewriterTrim = { offsetSec, durSec, gain };
          } catch (_) {}
        }
        return decoded;
      })
      .catch(() => null)
      .finally(() => { typewriterLoadPromise = null; });
    return typewriterLoadPromise;
  }

  function playTypewriterSample(ac) {
    if (!typewriterBuf || !ac) return false;
    const t0 = ac.currentTime;
    const src = ac.createBufferSource();
    src.buffer = typewriterBuf;
    src.playbackRate.value = 0.94 + Math.random() * 0.12;
    const gain = ac.createGain();
    const { offsetSec, durSec, gain: targetGain } = typewriterTrim;
    gain.gain.setValueAtTime(targetGain, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + Math.max(0.05, durSec - 0.01));
    src.connect(gain);
    gain.connect(ac.destination);
    src.start(t0, offsetSec, durSec);
    return true;
  }

  function playWarmNote(ac, {
    freq = 440,
    endFreq = null,
    start = 0,
    dur = 0.16,
    type = 'sine',
    vol = 0.1,
    cutoff = 2800,
    harmonic = 0,
    harmonicRatio = 2,
    attack = 0.007
  }) {
    const t0 = ac.currentTime + start;
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, t0);
    filter.Q.value = 0.7;

    const gain = ac.createGain();
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    const osc = ac.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq && endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + Math.min(dur * 0.8, 0.07));
    }
    osc.connect(filter);

    if (harmonic > 0) {
      const hOsc = ac.createOscillator();
      const hGain = ac.createGain();
      hOsc.type = 'sine';
      hOsc.frequency.setValueAtTime(freq * harmonicRatio, t0);
      hGain.gain.setValueAtTime(harmonic, t0);
      hOsc.connect(hGain);
      hGain.connect(filter);
      hOsc.start(t0);
      hOsc.stop(t0 + dur + 0.03);
    }

    filter.connect(gain);
    gain.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  function playSoftClickBurst(ac, { start = 0, centerFreq = 2100, vol = 0.03, dur = 0.012, q = 1.6 } = {}) {
    const t0 = ac.currentTime + start;
    const src = ac.createBufferSource();
    src.buffer = getNoiseBuffer(ac);

    const bp = ac.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(centerFreq, t0);
    bp.Q.value = q;

    const gain = ac.createGain();
    gain.gain.setValueAtTime(vol, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    src.connect(bp);
    bp.connect(gain);
    gain.connect(ac.destination);
    src.start(t0);
    src.stop(t0 + dur + 0.01);
  }

  function play(kind, nowOverride) {
    if (!SOUNDS[kind] || !isEnabled()) return false;
    const now = typeof nowOverride === 'number' ? nowOverride : Date.now();

    // Evitar sonido doble cuando el listener global ya tocó un sonido específico y luego haptic('light'|'confirm') dispara
    if ((kind === 'light' || kind === 'confirm') && now - lastUiSoundAt < 120) return false;
    if (kind === 'slide' && now - lastSlideAt < 55) return false;

    if (kind === 'slide') {
      lastSlideAt = now;
    } else if (!PRIORITY_SOUNDS.has(kind)) {
      lastUiSoundAt = now;
    }

    const ac = getCtx();
    if (!ac) return false;

    try {
      if (ac.state === 'suspended') ac.resume();
      const jitter = 0.975 + Math.random() * 0.05;

      switch (kind) {
        case 'light':
          // Pop táctil muy breve
          playWarmNote(ac, { freq: 500 * jitter, endFreq: 210 * jitter, dur: 0.04, vol: 0.058, cutoff: 1800, attack: 0.003 });
          playSoftClickBurst(ac, { centerFreq: 2100 * jitter, vol: 0.022, dur: 0.01 });
          break;

        case 'aiTypeTick':
          // Tic suave y discreto de máquina de escribir mientras responde MateTic AI
          playSoftClickBurst(ac, { centerFreq: 2150 * jitter, vol: 0.010, dur: 0.012, q: 1.8 });
          playWarmNote(ac, { freq: 560 * jitter, endFreq: 360 * jitter, dur: 0.015, vol: 0.007, cutoff: 1400, attack: 0.002 });
          break;

        case 'aiTypeTickReal':
          if (typewriterBuf) {
            playTypewriterSample(ac);
          } else {
            loadTypewriterBuffer(ac).then((buf) => {
              if (buf) playTypewriterSample(ac);
              else playSoftClickBurst(ac, { centerFreq: 2800 * jitter, vol: 0.045, dur: 0.018, q: 1.8 });
            });
          }
          break;

        case 'secondary':
          // Botones secundarios (outline/glass): pizzicato grave de cuerda
          playWarmNote(ac, { freq: 330 * jitter, endFreq: 295 * jitter, dur: 0.08, type: 'triangle', vol: 0.068, cutoff: 1450, attack: 0.004 });
          break;

        case 'toggleOn':
          // Interruptor activado: clic ascendente nítido
          playWarmNote(ac, { freq: 390, endFreq: 680, dur: 0.075, vol: 0.08, cutoff: 2600, harmonic: 0.2, attack: 0.004 });
          playSoftClickBurst(ac, { centerFreq: 2900, vol: 0.026, dur: 0.01 });
          break;

        case 'toggleOff':
          // Interruptor desactivado: clic descendente suave
          playWarmNote(ac, { freq: 540, endFreq: 290, dur: 0.075, vol: 0.07, cutoff: 1750, attack: 0.004 });
          playSoftClickBurst(ac, { centerFreq: 1550, vol: 0.02, dur: 0.01 });
          break;

        case 'slide':
          // Deslizable (slider/range): tic delicado tipo rueda de precisión
          playWarmNote(ac, { freq: 780 * jitter, endFreq: 490 * jitter, dur: 0.026, vol: 0.044, cutoff: 2400, attack: 0.002 });
          playSoftClickBurst(ac, { centerFreq: 3200 * jitter, vol: 0.018, dur: 0.008 });
          break;

        case 'nav':
          // Materias del menú lateral: marimba cálida hueca
          playWarmNote(ac, { freq: 415 * jitter, dur: 0.095, vol: 0.072, cutoff: 2100, harmonic: 0.24, harmonicRatio: 2, attack: 0.005 });
          break;

        case 'menu':
          // Botón hamburguesa (abrir menú lateral): soplo de aire + nota suave ascendente
          playSoftClickBurst(ac, { centerFreq: 1100, vol: 0.032, dur: 0.035, q: 0.9 });
          playWarmNote(ac, { freq: 310, endFreq: 465, start: 0.01, dur: 0.09, vol: 0.065, cutoff: 1900, attack: 0.008 });
          break;

        case 'settings':
          // Botón Ajustes: doble tic mecánico de engranaje preciso
          playSoftClickBurst(ac, { start: 0, centerFreq: 3400, vol: 0.03, dur: 0.009, q: 2.2 });
          playWarmNote(ac, { freq: 620, start: 0, dur: 0.032, type: 'triangle', vol: 0.052, cutoff: 2500, attack: 0.002 });
          playSoftClickBurst(ac, { start: 0.038, centerFreq: 2600, vol: 0.026, dur: 0.01, q: 2.0 });
          playWarmNote(ac, { freq: 520, start: 0.038, dur: 0.045, type: 'triangle', vol: 0.058, cutoff: 2200, attack: 0.002 });
          break;

        case 'report':
          // Botón Reportar un problema: gota/pulso de radar amigable
          playWarmNote(ac, { freq: 540, endFreq: 760, dur: 0.095, vol: 0.07, cutoff: 2800, harmonic: 0.16, harmonicRatio: 1.5, attack: 0.006 });
          break;

        case 'kofi':
          // Botón Ko-fi: destello brillante tipo moneda/regalo
          playWarmNote(ac, { freq: 987.77, start: 0, dur: 0.11, vol: 0.068, cutoff: 4200, harmonic: 0.25, attack: 0.004 });
          playWarmNote(ac, { freq: 1318.5, start: 0.055, dur: 0.19, vol: 0.062, cutoff: 4600, harmonic: 0.2, attack: 0.005 });
          break;

        case 'calcOpen':
          // Botón Calculadora rápida: pitido electrónico retro-suave
          playWarmNote(ac, { freq: 880, start: 0, dur: 0.048, type: 'square', vol: 0.032, cutoff: 1650, attack: 0.002 });
          playWarmNote(ac, { freq: 1174.66, start: 0.042, dur: 0.065, type: 'square', vol: 0.028, cutoff: 1850, attack: 0.002 });
          break;

        case 'tab':
          // Pestañas (Teoría / Práctica / Quiz / Teclado): chasquido limpio de carpeta
          playSoftClickBurst(ac, { centerFreq: 3600 * jitter, vol: 0.028, dur: 0.012, q: 1.3 });
          playWarmNote(ac, { freq: 720 * jitter, endFreq: 560 * jitter, dur: 0.048, vol: 0.055, cutoff: 2600, attack: 0.002 });
          break;

        case 'back':
          // Botón Volver: dos pasos descendentes cortos
          playWarmNote(ac, { freq: 493.88, start: 0, dur: 0.06, vol: 0.062, cutoff: 2000, attack: 0.004 });
          playWarmNote(ac, { freq: 369.99, start: 0.04, dur: 0.085, vol: 0.058, cutoff: 1700, attack: 0.004 });
          break;

        case 'tourNext':
          // Recorrido guiado (Siguiente): nota nítida de brújula hacia adelante (única, sin eco)
          playWarmNote(ac, { freq: 587.33, endFreq: 698.46, dur: 0.1, vol: 0.075, cutoff: 3000, harmonic: 0.2, attack: 0.005 });
          break;

        case 'tourPrev':
          // Recorrido guiado (Anterior): paso suave hacia atrás
          playWarmNote(ac, { freq: 493.88, endFreq: 392.0, dur: 0.09, vol: 0.065, cutoff: 2100, attack: 0.005 });
          break;

        case 'print':
          // Botones de impresión / cuaderno: doble clic tipo obturador suave
          playSoftClickBurst(ac, { start: 0, centerFreq: 2400, vol: 0.032, dur: 0.014, q: 1.1 });
          playSoftClickBurst(ac, { start: 0.055, centerFreq: 1700, vol: 0.028, dur: 0.018, q: 1.0 });
          playWarmNote(ac, { freq: 440, start: 0.05, dur: 0.06, type: 'triangle', vol: 0.048, cutoff: 1600, attack: 0.003 });
          break;

        case 'danger':
          // Acciones destructivas (Borrar todo): tono grave de precaución
          playWarmNote(ac, { freq: 246.94, endFreq: 196.0, dur: 0.14, type: 'triangle', vol: 0.082, cutoff: 900, attack: 0.006 });
          break;

        case 'font':
          // Selector de tipografía: tecla seca de máquina de escribir
          playSoftClickBurst(ac, { centerFreq: 4200 * jitter, vol: 0.036, dur: 0.008, q: 2.0 });
          playWarmNote(ac, { freq: 920 * jitter, endFreq: 420 * jitter, dur: 0.028, type: 'triangle', vol: 0.046, cutoff: 2900, attack: 0.0015 });
          break;

        case 'bgPreset':
          // Selector de fondo ambiental: acorde etéreo suave
          playWarmNote(ac, { freq: 392.0, start: 0, dur: 0.22, vol: 0.055, cutoff: 2200, attack: 0.018 });
          playWarmNote(ac, { freq: 587.33, start: 0.025, dur: 0.24, vol: 0.048, cutoff: 2600, attack: 0.022 });
          break;

        case 'primary':
          // Botón principal: pulso cálido de quinta musical
          playWarmNote(ac, { freq: 440, dur: 0.11, vol: 0.082, cutoff: 2700, harmonic: 0.2, attack: 0.005 });
          playWarmNote(ac, { freq: 659.25, start: 0.032, dur: 0.13, vol: 0.076, cutoff: 2900, harmonic: 0.16, attack: 0.005 });
          break;

        case 'close':
          // Cerrar / ocultar / cancelar: descenso grave de madera apagada
          playWarmNote(ac, { freq: 420, endFreq: 215, dur: 0.08, type: 'triangle', vol: 0.064, cutoff: 1400, attack: 0.004 });
          break;

        case 'key':
          // Tecla matemática o calculadora: pulsación mecánica corta
          playWarmNote(ac, { freq: 650 * jitter, endFreq: 310 * jitter, dur: 0.035, vol: 0.054, cutoff: 2300, attack: 0.002 });
          playSoftClickBurst(ac, { centerFreq: 2750 * jitter, vol: 0.028, dur: 0.009 });
          break;

        case 'select':
          // Píldoras, chips y opciones de examen: pizzicato cristalino agudo
          playWarmNote(ac, { freq: 659.25 * jitter, dur: 0.075, vol: 0.068, cutoff: 2800, harmonic: 0.24, harmonicRatio: 2, attack: 0.004 });
          break;

        case 'expand':
          // Desplegable / acordeón / select: apertura suave ascendente
          playWarmNote(ac, { freq: 370, endFreq: 523.25, dur: 0.09, vol: 0.066, cutoff: 2300, harmonic: 0.15, attack: 0.006 });
          break;

        case 'theme':
          // Cambio de tema claro/oscuro: campanilla celeste
          playWarmNote(ac, { freq: 783.99, dur: 0.18, vol: 0.075, cutoff: 3600, harmonic: 0.3, harmonicRatio: 2, attack: 0.006 });
          playWarmNote(ac, { freq: 1046.5, start: 0.045, dur: 0.22, vol: 0.055, cutoff: 3800, attack: 0.006 });
          break;

        case 'confirm':
          playWarmNote(ac, { freq: 523.25, dur: 0.095, vol: 0.078, cutoff: 2400, harmonic: 0.22, attack: 0.005 });
          playWarmNote(ac, { freq: 659.25, start: 0.045, dur: 0.12, vol: 0.072, cutoff: 2600, harmonic: 0.18, attack: 0.005 });
          break;

        case 'correct':
          playWarmNote(ac, { freq: 523.25, start: 0, dur: 0.16, vol: 0.1, cutoff: 3200, harmonic: 0.25, attack: 0.006 });
          playWarmNote(ac, { freq: 659.25, start: 0.075, dur: 0.18, vol: 0.105, cutoff: 3400, harmonic: 0.25, attack: 0.006 });
          playWarmNote(ac, { freq: 783.99, start: 0.15, dur: 0.32, vol: 0.115, cutoff: 3600, harmonic: 0.3, attack: 0.008 });
          break;

        case 'incorrect':
          playWarmNote(ac, { freq: 293.66, endFreq: 268, start: 0, dur: 0.14, type: 'triangle', vol: 0.095, cutoff: 820, attack: 0.007 });
          playWarmNote(ac, { freq: 220.0, endFreq: 196, start: 0.11, dur: 0.24, type: 'triangle', vol: 0.1, cutoff: 720, attack: 0.008 });
          break;

        case 'achievement': {
          const arp = [
            [523.25, 0.00, 0.18, 0.095],
            [659.25, 0.08, 0.18, 0.095],
            [783.99, 0.16, 0.20, 0.10],
            [1046.5, 0.25, 0.48, 0.115],
            [1174.66, 0.27, 0.42, 0.045]
          ];
          arp.forEach(([f, s, d, v]) => {
            playWarmNote(ac, { freq: f, start: s, dur: d, vol: v, cutoff: 3800, harmonic: 0.24, attack: 0.007 });
          });
          break;
        }
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  /**
   * Clasifica el elemento interactivo tocado para asignarle un sonido propio y distinguible.
   */
  function classifyControl(el) {
    if (!el || typeof el.matches !== 'function') return null;
    if (el.disabled || el.getAttribute('aria-disabled') === 'true') return null;
    if (el.hasAttribute('data-ai-sound-style')) return null;

    // Interruptor / switch
    if (el.getAttribute('role') === 'switch' || el.classList.contains('pref-switch-btn')) {
      const currentlyOn = el.getAttribute('aria-checked') === 'true' || el.classList.contains('is-on');
      return currentlyOn ? 'toggleOff' : 'toggleOn';
    }
    if (el.tagName === 'INPUT' && el.type === 'checkbox') {
      return el.checked ? 'toggleOn' : 'toggleOff';
    }
    if (el.tagName === 'INPUT' && el.type === 'range') {
      return 'slide';
    }

    // Recorrido guiado (paso adelante / atrás; evita doble sonido)
    if (el.classList.contains('wt-next-btn')) {
      const txt = (el.textContent || '').trim();
      // En el paso final welcome-tour dispara 'achievement', evitar superponer otro sonido
      if (/finalizar|empezar|terminar|¡listo/i.test(txt)) return null;
      return 'tourNext';
    }
    if (el.classList.contains('wt-prev-btn')) {
      return 'tourPrev';
    }

    // Botones específicos del menú lateral y barra superior
    if (el.id === 'btn-theme-toggle' || el.hasAttribute('data-theme-choice')) {
      return 'theme';
    }
    if (el.classList.contains('kofi-support-btn') || el.id === 'btn-kofi-support' || el.id === 'btn-numerus-kofi') {
      return 'kofi';
    }
    if (el.classList.contains('sidebar-settings-btn') || el.id === 'btn-open-settings') {
      return 'settings';
    }
    if (el.classList.contains('sidebar-report-btn') || el.id === 'btn-open-report') {
      return 'report';
    }
    if (el.classList.contains('quick-tool-btn') || el.id === 'btn-open-quick-calc' || el.id === 'btn-floating-open-quick-calc') {
      return 'calcOpen';
    }
    if (el.classList.contains('mobile-menu-btn') || el.id === 'btn-open-sidebar' || el.id === 'btn-floating-open-sidebar') {
      return 'menu';
    }
    if (el.classList.contains('header-back-btn') || el.id === 'btn-header-back') {
      return 'back';
    }

    // Acciones destructivas
    if (el.classList.contains('btn-danger') || el.classList.contains('btn-danger-outline') || el.id === 'btn-wipe-all-data') {
      return 'danger';
    }

    // Imprimir / cuadernos / PDF
    if (/print|imprim/i.test(el.id || '') || /imprimir|pdf/i.test((el.textContent || '').trim())) {
      return 'print';
    }

    // Cerrar / ocultar / cancelar
    if (
      el.hasAttribute('data-mvk-hide') ||
      el.classList.contains('sheet-close-btn') ||
      el.classList.contains('mvk-close-btn') ||
      el.classList.contains('sidebar-close-btn') ||
      /close|cancel|exit|ocultar|skip/i.test(el.id || '') ||
      /^(✕|×|cerrar|ocultar|cancelar|salir|omitir)/i.test((el.textContent || '').trim())
    ) {
      return 'close';
    }

    // Teclas de teclado matemático / calculadora
    if (
      el.classList.contains('mvk-key-btn') ||
      el.classList.contains('keypad-chip') ||
      el.classList.contains('calc-key') ||
      el.hasAttribute('data-mvk-key') ||
      el.hasAttribute('data-dp-sym-idx')
    ) {
      return 'key';
    }

    // Selectores de tipografía y fondos en Ajustes
    if (el.hasAttribute('data-font-choice')) {
      return 'font';
    }
    if (el.hasAttribute('data-bg-light-choice') || el.hasAttribute('data-bg-dark-choice')) {
      return 'bgPreset';
    }

    // Desplegables / acordeones
    if (el.tagName === 'SUMMARY' || el.tagName === 'SELECT') {
      return 'expand';
    }

    // Pestañas
    if (
      el.classList.contains('topic-tab-btn') ||
      el.classList.contains('learning-tab-btn') ||
      el.classList.contains('mvk-tab-btn') ||
      el.classList.contains('prepmat-mode-tab') ||
      el.classList.contains('calc-fn-tab') ||
      el.getAttribute('role') === 'tab'
    ) {
      return 'tab';
    }

    // Materias del menú lateral
    if (el.classList.contains('nav-item')) {
      return 'nav';
    }

    // Acciones primarias
    if (el.classList.contains('btn-primary')) {
      return 'primary';
    }

    // Píldoras, chips y opciones de examen
    if (
      el.classList.contains('diff-pill') ||
      el.classList.contains('ws-pill-btn') ||
      el.classList.contains('dp-preset-chip') ||
      el.classList.contains('dp-mode-card') ||
      el.classList.contains('quiz-option') ||
      el.classList.contains('method-chip') ||
      el.classList.contains('prepmat-option-btn') ||
      el.hasAttribute('data-quiz-q')
    ) {
      return 'select';
    }

    // Botones secundarios (outline / glass)
    if (el.classList.contains('btn-outline') || el.classList.contains('btn-glass')) {
      return 'secondary';
    }

    return 'light';
  }

  function initAutoUiSounds() {
    if (autoWired || typeof document === 'undefined') return;
    autoWired = true;

    document.addEventListener('pointerdown', () => {
      try {
        const p = ns.Preferences && ns.Preferences.getPreferences ? ns.Preferences.getPreferences() : null;
        if (p && p.aiTypewriterSoundStyle === 'mecanica') {
          const ac = getCtx();
          if (ac) loadTypewriterBuffer(ac);
        }
      } catch (_) {}
    }, { once: true, passive: true });

    document.addEventListener('click', (ev) => {
      const target = ev.target && typeof ev.target.closest === 'function'
        ? ev.target.closest('button, summary, a.btn, a.kofi-support-btn, [role="switch"], [role="tab"], input[type="checkbox"]')
        : null;
      if (!target) return;
      if (target.id === 'btn-toggle-sound') return;
      const kind = classifyControl(target);
      if (kind) play(kind);
    }, true);

    document.addEventListener('input', (ev) => {
      const target = ev.target;
      if (target && target.tagName === 'INPUT' && target.type === 'range') {
        play('slide');
      }
    }, true);

    document.addEventListener('change', (ev) => {
      const target = ev.target;
      if (target && target.tagName === 'SELECT') {
        play('expand');
      }
    }, true);
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initAutoUiSounds, { once: true });
    } else {
      initAutoUiSounds();
    }
  }

  ns.Sounds = { play, isEnabled, classifyControl, SOUNDS };
})(window.MatInteractiva);
