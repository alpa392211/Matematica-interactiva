/* ==========================================================================
   MATETIC - Efectos de sonido orgánicos (Web Audio API, 100% sin archivos)
   Archivo: js/engine/sounds.js
   Síntesis cálida con filtros paso-bajos, armónicos suaves, envolventes ADSR
   y micro-variación tonal para evitar sonido robótico. Se controla mediante
   la preferencia opcional soundEnabled (activada por defecto).
   ========================================================================== */
window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  let ctx = null;
  let noiseBuf = null;
  let lastLightAt = 0;

  // Catálogo descriptivo de perfiles de sonido (referencia y pruebas)
  const SOUNDS = {
    light: 'tactile-pop',
    select: 'soft-pluck',
    confirm: 'marimba-tap',
    correct: 'warm-chime',
    incorrect: 'muted-wood',
    achievement: 'bell-fanfare'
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
      // Decaimiento rápido para clic orgánico
      const env = Math.pow(1 - i / len, 2.6);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    noiseBuf = buf;
    return buf;
  }

  /**
   * Reproduce una nota cálida con filtro paso-bajos y armónico opcional.
   */
  function playWarmNote(ac, {
    freq = 440,
    endFreq = null,
    start = 0,
    dur = 0.16,
    type = 'sine',
    vol = 0.11,
    cutoff = 2800,
    harmonic = 0,
    harmonicRatio = 2,
    attack = 0.008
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
      osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + Math.min(dur * 0.75, 0.045));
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

  /**
   * Pequeño transitorio táctil filtrado (sensación de botón físico suave).
   */
  function playSoftClickBurst(ac, { start = 0, centerFreq = 2100, vol = 0.035, dur = 0.014 } = {}) {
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
    if (kind === 'light' && now - lastLightAt < 45) return false;
    if (kind === 'light') lastLightAt = now;

    const ac = getCtx();
    if (!ac) return false;

    try {
      if (ac.state === 'suspended') ac.resume();
      // Variación sutil ±2.5% para que los toques repetidos suenen naturales
      const jitter = 0.975 + Math.random() * 0.05;

      if (kind === 'light') {
        // Pop táctil suave (gota/madera ligera)
        playWarmNote(ac, {
          freq: 520 * jitter,
          endFreq: 210 * jitter,
          dur: 0.042,
          type: 'sine',
          vol: 0.065,
          cutoff: 1900,
          attack: 0.003
        });
        playSoftClickBurst(ac, { centerFreq: 2200 * jitter, vol: 0.028, dur: 0.012 });
      } else if (kind === 'select') {
        // Pulsación limpia para elegir opción en examen
        playWarmNote(ac, {
          freq: 620 * jitter,
          endFreq: 340 * jitter,
          dur: 0.055,
          type: 'sine',
          vol: 0.07,
          cutoff: 2200,
          harmonic: 0.18,
          attack: 0.004
        });
        playSoftClickBurst(ac, { centerFreq: 2500 * jitter, vol: 0.022, dur: 0.01 });
      } else if (kind === 'confirm') {
        // Doble toque cálido tipo marimba/cristal
        playWarmNote(ac, {
          freq: 523.25,
          dur: 0.095,
          type: 'sine',
          vol: 0.08,
          cutoff: 2400,
          harmonic: 0.22,
          attack: 0.005
        });
        playWarmNote(ac, {
          freq: 659.25,
          start: 0.045,
          dur: 0.12,
          type: 'sine',
          vol: 0.075,
          cutoff: 2600,
          harmonic: 0.18,
          attack: 0.005
        });
      } else if (kind === 'correct') {
        // Acorde ascendente cálido y alegre (C5 -> E5 -> G5 + brillo suave)
        playWarmNote(ac, {
          freq: 523.25,
          start: 0,
          dur: 0.16,
          type: 'sine',
          vol: 0.1,
          cutoff: 3200,
          harmonic: 0.25,
          attack: 0.006
        });
        playWarmNote(ac, {
          freq: 659.25,
          start: 0.075,
          dur: 0.18,
          type: 'sine',
          vol: 0.105,
          cutoff: 3400,
          harmonic: 0.25,
          attack: 0.006
        });
        playWarmNote(ac, {
          freq: 783.99,
          start: 0.15,
          dur: 0.32,
          type: 'sine',
          vol: 0.115,
          cutoff: 3600,
          harmonic: 0.3,
          attack: 0.008
        });
      } else if (kind === 'incorrect') {
        // Doble golpe suave de madera descendente (cálido, sin zumbido robótico)
        playWarmNote(ac, {
          freq: 293.66,
          endFreq: 268,
          start: 0,
          dur: 0.14,
          type: 'triangle',
          vol: 0.095,
          cutoff: 820,
          attack: 0.007
        });
        playWarmNote(ac, {
          freq: 220.0,
          endFreq: 196,
          start: 0.11,
          dur: 0.24,
          type: 'triangle',
          vol: 0.1,
          cutoff: 720,
          attack: 0.008
        });
      } else if (kind === 'achievement') {
        // Fanfarria cálida en arpegio + campana suave mayor 9ª
        const arp = [
          [523.25, 0.00, 0.18, 0.095],
          [659.25, 0.08, 0.18, 0.095],
          [783.99, 0.16, 0.20, 0.10],
          [1046.5, 0.25, 0.48, 0.115],
          [1174.66, 0.27, 0.42, 0.045] // 9ª suave para calidez
        ];
        arp.forEach(([f, s, d, v]) => {
          playWarmNote(ac, {
            freq: f,
            start: s,
            dur: d,
            type: 'sine',
            vol: v,
            cutoff: 3800,
            harmonic: 0.24,
            attack: 0.007
          });
        });
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  ns.Sounds = { play, isEnabled, SOUNDS };
})(window.MatInteractiva);
