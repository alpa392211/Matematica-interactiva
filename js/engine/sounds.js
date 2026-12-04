/* ==========================================================================
   MATETIC - Efectos de sonido (sintetizados con Web Audio, sin archivos)
   Archivo: js/engine/sounds.js
   Sonidos breves de clic, acierto, error y logro. Se activan/desactivan con
   la preferencia opcional soundEnabled (por defecto activada).
   ========================================================================== */
window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  let ctx = null;
  let lastAt = 0;

  // Cada nota: [frecuencia Hz, inicio s, duración s, tipo, volumen]
  const SOUNDS = {
    light: [[1200, 0, 0.035, 'triangle', 0.05]],
    confirm: [[760, 0, 0.06, 'triangle', 0.07]],
    correct: [[660, 0, 0.11, 'sine', 0.12], [880, 0.1, 0.16, 'sine', 0.12]],
    incorrect: [[220, 0, 0.14, 'sawtooth', 0.07], [165, 0.13, 0.22, 'sawtooth', 0.07]],
    achievement: [[523, 0, 0.12, 'sine', 0.12], [659, 0.11, 0.12, 'sine', 0.12], [784, 0.22, 0.12, 'sine', 0.12], [1047, 0.33, 0.28, 'sine', 0.12]]
  };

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
    try { ctx = new AC(); } catch (_) { ctx = null; }
    return ctx;
  }

  function play(kind) {
    const notes = SOUNDS[kind];
    if (!notes || !isEnabled()) return false;
    const now = Date.now();
    if (kind === 'light' && now - lastAt < 40) return false;
    lastAt = now;
    const ac = getCtx();
    if (!ac) return false;
    try {
      if (ac.state === 'suspended') ac.resume();
      const t0 = ac.currentTime;
      notes.forEach(([freq, start, dur, type, vol]) => {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, t0 + start);
        gain.gain.exponentialRampToValueAtTime(vol, t0 + start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + start + dur);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(t0 + start);
        osc.stop(t0 + start + dur + 0.02);
      });
      return true;
    } catch (_) {
      return false;
    }
  }

  ns.Sounds = { play, isEnabled, SOUNDS };
})(window.MatInteractiva);
