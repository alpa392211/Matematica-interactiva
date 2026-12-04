/* ==========================================================================
   MATETIC - Motor de Sonidos Orgánicos por Tipo de Control (Web Audio API)
   Archivo: js/engine/sounds.js
   100% local sin archivos externos. Asigna un sonido distinto y cálido a cada
   tipo de control (deslizables, interruptores, teclas, navegación, botones
   principales, cerrar, pestañas, tema, aciertos, errores y logros).
   ========================================================================== */
window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  let ctx = null;
  let noiseBuf = null;
  let lastUiSoundAt = 0;
  let lastSlideAt = 0;
  let autoWired = false;

  const SOUNDS = {
    light: 'tactile-pop',
    select: 'soft-pluck',
    confirm: 'marimba-tap',
    correct: 'warm-chime',
    incorrect: 'muted-wood',
    achievement: 'bell-fanfare',
    toggleOn: 'switch-up',
    toggleOff: 'switch-down',
    slide: 'slider-tick',
    nav: 'glass-nav',
    primary: 'primary-pulse',
    close: 'soft-dismiss',
    key: 'keypad-tap',
    expand: 'drawer-open',
    theme: 'celestial-bell'
  };

  const PRIORITY_SOUNDS = new Set(['correct', 'incorrect', 'achievement', 'confirm']);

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
    const len = Math.floor(ac.sampleRate * 0.04);
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = Math.pow(1 - i / len, 2.6);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    noiseBuf = buf;
    return buf;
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
      osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + Math.min(dur * 0.8, 0.06));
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

  function playSoftClickBurst(ac, { start = 0, centerFreq = 2100, vol = 0.03, dur = 0.012 } = {}) {
    const t0 = ac.currentTime + start;
    const src = ac.createBufferSource();
    src.buffer = getNoiseBuffer(ac);

    const bp = ac.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(centerFreq, t0);
    bp.Q.value = 1.6;

    const gain = ac.createGain();
    gain.gain.setValueAtTime(vol, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    src.connect(bp);
    bp.connect(gain);
    gain.connect(ac.destination);
    src.start(t0);
    src.stop(t0 + dur + 0.01);
  }

  function play(kind) {
    if (!SOUNDS[kind] || !isEnabled()) return false;
    const now = Date.now();
    // Evitar doble sonido cuando el listener global ya tocó un sonido específico y luego haptic('light') dispara
    if (kind === 'light' && now - lastUiSoundAt < 75) return false;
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
          playWarmNote(ac, { freq: 520 * jitter, endFreq: 210 * jitter, dur: 0.042, vol: 0.06, cutoff: 1900, attack: 0.003 });
          playSoftClickBurst(ac, { centerFreq: 2200 * jitter, vol: 0.025, dur: 0.011 });
          break;

        case 'toggleOn':
          // Interruptor activado: clic ascendente nítido
          playWarmNote(ac, { freq: 390, endFreq: 660, dur: 0.075, vol: 0.08, cutoff: 2600, harmonic: 0.2, attack: 0.004 });
          playSoftClickBurst(ac, { centerFreq: 2800, vol: 0.026, dur: 0.01 });
          break;

        case 'toggleOff':
          // Interruptor desactivado: clic descendente suave
          playWarmNote(ac, { freq: 540, endFreq: 300, dur: 0.075, vol: 0.07, cutoff: 1800, attack: 0.004 });
          playSoftClickBurst(ac, { centerFreq: 1600, vol: 0.02, dur: 0.01 });
          break;

        case 'slide':
          // Deslizable (slider/range): tic delicado tipo rueda de precisión
          playWarmNote(ac, { freq: 760 * jitter, endFreq: 480 * jitter, dur: 0.028, vol: 0.045, cutoff: 2400, attack: 0.002 });
          playSoftClickBurst(ac, { centerFreq: 3100 * jitter, vol: 0.02, dur: 0.008 });
          break;

        case 'nav':
          // Navegación / menú / pestañas: toque cristalino de madera
          playWarmNote(ac, { freq: 440 * jitter, dur: 0.085, vol: 0.07, cutoff: 2300, harmonic: 0.22, harmonicRatio: 2, attack: 0.005 });
          break;

        case 'primary':
          // Botón principal: pulso cálido de quinta musical
          playWarmNote(ac, { freq: 440, dur: 0.11, vol: 0.085, cutoff: 2700, harmonic: 0.2, attack: 0.005 });
          playWarmNote(ac, { freq: 659.25, start: 0.032, dur: 0.13, vol: 0.08, cutoff: 2900, harmonic: 0.16, attack: 0.005 });
          break;

        case 'close':
          // Cerrar / ocultar / volver: descenso suave
          playWarmNote(ac, { freq: 460, endFreq: 245, dur: 0.075, vol: 0.065, cutoff: 1700, attack: 0.004 });
          break;

        case 'key':
          // Tecla matemática o calculadora: pulsación mecánica suave
          playWarmNote(ac, { freq: 650 * jitter, endFreq: 310 * jitter, dur: 0.036, vol: 0.055, cutoff: 2300, attack: 0.002 });
          playSoftClickBurst(ac, { centerFreq: 2700 * jitter, vol: 0.03, dur: 0.009 });
          break;

        case 'select':
          // Píldoras, chips y opciones: pizzicato cálido
          playWarmNote(ac, { freq: 587.33 * jitter, dur: 0.075, vol: 0.072, cutoff: 2500, harmonic: 0.22, attack: 0.004 });
          break;

        case 'expand':
          // Desplegable / acordeón / select: apertura suave ascendente
          playWarmNote(ac, { freq: 392, endFreq: 523.25, dur: 0.085, vol: 0.068, cutoff: 2400, harmonic: 0.15, attack: 0.005 });
          break;

        case 'theme':
          // Cambio de tema claro/oscuro: campanilla celeste
          playWarmNote(ac, { freq: 783.99, dur: 0.18, vol: 0.075, cutoff: 3600, harmonic: 0.3, harmonicRatio: 2, attack: 0.006 });
          playWarmNote(ac, { freq: 1046.5, start: 0.045, dur: 0.22, vol: 0.055, cutoff: 3800, attack: 0.006 });
          break;

        case 'confirm':
          playWarmNote(ac, { freq: 523.25, dur: 0.095, vol: 0.08, cutoff: 2400, harmonic: 0.22, attack: 0.005 });
          playWarmNote(ac, { freq: 659.25, start: 0.045, dur: 0.12, vol: 0.075, cutoff: 2600, harmonic: 0.18, attack: 0.005 });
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
   * Clasifica el elemento interactivo tocado para asignarle su sonido específico.
   */
  function classifyControl(el) {
    if (!el || typeof el.matches !== 'function') return null;
    if (el.disabled || el.getAttribute('aria-disabled') === 'true') return null;

    // Interruptor / switch
    if (el.getAttribute('role') === 'switch' || el.classList.contains('pref-switch-btn')) {
      // Captura antes del toggle: el estado actual se invertirá
      const currentlyOn = el.getAttribute('aria-checked') === 'true' || el.classList.contains('is-on');
      return currentlyOn ? 'toggleOff' : 'toggleOn';
    }
    if (el.tagName === 'INPUT' && el.type === 'checkbox') {
      return el.checked ? 'toggleOn' : 'toggleOff';
    }
    if (el.tagName === 'INPUT' && el.type === 'range') {
      return 'slide';
    }
    // Botón de tema
    if (el.id === 'btn-theme-toggle' || el.hasAttribute('data-theme-choice')) {
      return 'theme';
    }
    // Cerrar / ocultar / volver
    if (
      el.hasAttribute('data-mvk-hide') ||
      el.classList.contains('sheet-close-btn') ||
      el.classList.contains('mvk-close-btn') ||
      el.classList.contains('header-back-btn') ||
      /close|cancel|exit|ocultar/i.test(el.id || '') ||
      /^(✕|×|cerrar|ocultar|cancelar|salir|volver)/i.test((el.textContent || '').trim())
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
    // Desplegables / acordeones
    if (el.tagName === 'SUMMARY' || el.tagName === 'SELECT') {
      return 'expand';
    }
    // Navegación / menú / pestañas
    if (
      el.classList.contains('mobile-menu-btn') ||
      el.classList.contains('nav-item') ||
      el.classList.contains('topic-tab-btn') ||
      el.classList.contains('mvk-tab-btn') ||
      el.classList.contains('sidebar-settings-btn') ||
      el.classList.contains('quick-tool-btn') ||
      el.getAttribute('role') === 'tab'
    ) {
      return 'nav';
    }
    // Acciones primarias
    if (el.classList.contains('btn-primary') || el.classList.contains('kofi-support-btn')) {
      return 'primary';
    }
    // Píldoras, chips, opciones de examen y tarjetas de selección
    if (
      el.classList.contains('diff-pill') ||
      el.classList.contains('ws-pill-btn') ||
      el.classList.contains('dp-preset-chip') ||
      el.classList.contains('dp-mode-card') ||
      el.classList.contains('quiz-option') ||
      el.classList.contains('method-chip') ||
      el.hasAttribute('data-quiz-q') ||
      el.hasAttribute('data-bg-light-choice') ||
      el.hasAttribute('data-bg-dark-choice') ||
      el.hasAttribute('data-font-choice')
    ) {
      return 'select';
    }
    return 'light';
  }

  function initAutoUiSounds() {
    if (autoWired || typeof document === 'undefined') return;
    autoWired = true;

    document.addEventListener('click', (ev) => {
      const target = ev.target && typeof ev.target.closest === 'function'
        ? ev.target.closest('button, summary, a.btn, a.kofi-support-btn, [role="switch"], [role="tab"], input[type="checkbox"]')
        : null;
      if (!target) return;
      // Si el usuario está activando/desactivando el propio interruptor de sonidos, dejar que app.js suene solo al activar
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
