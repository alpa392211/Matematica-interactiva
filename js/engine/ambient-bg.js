/* ==========================================================================
   MATETIC - Fondo Matemático Animado Ambiental
   Archivo: js/engine/ambient-bg.js
   Renderiza símbolos y fórmulas flotantes suaves en un canvas 2D fijo
   detrás del contenido. Se pausa cuando la pestaña está oculta, respeta
   prefers-reduced-motion y limita partículas según el ancho de pantalla.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const SYMBOLS = [
    'π', '∫', '∑', '√x', '∞', 'lím', "f'(x)", 'dy/dx',
    'eˣ', 'sen x', 'eⁱπ+1=0', 'x²', '∀ε>0', '∃δ>0', '∇×F', '∮',
    'det(A)', 'λ', '∂y/∂x', 'ℝⁿ', 'Δy/Δx', '∫f(x)dx'
  ];

  // Tres planos de profundidad para paralaje y constelación matemática
  const DEPTH_LAYERS = [
    { scale: 0.86, fontPx: 14, speedMin: 8, speedMax: 13, alphaMin: 0.06, alphaMax: 0.088 },
    { scale: 1.0,  fontPx: 19, speedMin: 13, speedMax: 20, alphaMin: 0.075, alphaMax: 0.11 },
    { scale: 1.18, fontPx: 25, speedMin: 18, speedMax: 27, alphaMin: 0.09, alphaMax: 0.132 }
  ];
  const LAYER_FONTS = DEPTH_LAYERS.map(
    (layer) => `600 ${layer.fontPx}px "Segoe UI", system-ui, -apple-system, sans-serif`
  );

  const MOBILE_MAX = 14;
  const DESKTOP_MAX = 28;

  const LIGHT_PALETTES = {
    cristal: ['#1e3a8a', '#3730a3', '#0f766e'],
    esmeralda: ['#047857', '#0284c7', '#0f766e'],
    aurora: ['#9d174d', '#b45309', '#4338ca']
  };
  const DARK_PALETTES = {
    cosmos: ['#93c5fd', '#a5b4fc', '#67e8f9'],
    abismo: ['#67e8f9', '#34d399', '#60a5fa'],
    nebulosa: ['#f0abfc', '#fda4af', '#a5b4fc']
  };

  function getTargetCount(width) {
    const lowMem = typeof navigator !== 'undefined' && typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 4;
    if (width <= 640) return lowMem ? 10 : MOBILE_MAX;
    return lowMem ? 16 : DESKTOP_MAX;
  }

  function getCurrentPreset(theme) {
    if (typeof document === 'undefined') {
      return theme === 'dark' ? 'cosmos' : 'cristal';
    }
    const attr = theme === 'dark'
      ? document.documentElement.getAttribute('data-bg-dark')
      : document.documentElement.getAttribute('data-bg-light');
    return attr || (theme === 'dark' ? 'cosmos' : 'cristal');
  }

  function getThemePalette(theme, presetOverride) {
    if (theme === 'dark') {
      const p = presetOverride || getCurrentPreset('dark');
      return DARK_PALETTES[p] || DARK_PALETTES.cosmos;
    }
    const p = presetOverride || getCurrentPreset('light');
    return LIGHT_PALETTES[p] || LIGHT_PALETTES.cristal;
  }

  let cachedReducedMotion = null;
  let reducedMotionListenerBound = false;

  function prefersReducedMotion() {
    if (reducedMotionListenerBound && cachedReducedMotion !== null) {
      return cachedReducedMotion;
    }
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    try {
      return Boolean(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (_) {
      return false;
    }
  }

  function getCurrentTheme() {
    if (typeof document === 'undefined') return 'light';
    const explicit = document.documentElement.getAttribute('data-theme');
    if (explicit === 'dark' || explicit === 'light') return explicit;
    try {
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch (_) {}
    return 'light';
  }

  function createParticles(width, height, rand = Math.random) {
    const safeW = Math.max(320, width || 390);
    const safeH = Math.max(400, height || 844);
    const count = getTargetCount(safeW);
    const particles = [];

    for (let i = 0; i < count; i++) {
      const layerIdx = i % DEPTH_LAYERS.length;
      const layer = DEPTH_LAYERS[layerIdx];
      const alpha = layer.alphaMin + rand() * (layer.alphaMax - layer.alphaMin);
      const speedY = -(layer.speedMin + rand() * (layer.speedMax - layer.speedMin));
      const driftAmp = 4 + rand() * 8;
      const driftFreq = 0.25 + rand() * 0.4;
      const phase = rand() * Math.PI * 2;
      const rotation = (rand() - 0.5) * 0.24;
      const rotSpeed = (rand() - 0.5) * 0.11;
      const pulsePhase = rand() * Math.PI * 2;
      const pulseSpeed = 0.6 + rand() * 0.8;

      const x = rand() * safeW;
      particles.push({
        text: SYMBOLS[i % SYMBOLS.length],
        layerIdx,
        colorIdx: i % 3,
        fontPx: layer.fontPx,
        alpha,
        x,
        renderX: x,
        y: rand() * safeH,
        speedY,
        driftAmp,
        driftFreq,
        phase,
        rotation,
        rotSpeed,
        pulsePhase,
        pulseSpeed
      });
    }
    // Agrupar por plano de profundidad para minimizar cambios de ctx.font (3 en vez de 28 por cuadro)
    particles.sort((a, b) => a.layerIdx - b.layerIdx);
    return particles;
  }

  function stepParticles(particles, width, height, dtSec) {
    const safeW = Math.max(320, width || 390);
    const safeH = Math.max(400, height || 844);
    const dt = Math.min(0.06, Math.max(0.001, dtSec || 0.016));

    for (const p of particles) {
      p.y += p.speedY * dt;
      p.phase += p.driftFreq * dt;
      p.rotation += (p.rotSpeed || 0) * dt;
      p.pulsePhase = (p.pulsePhase || 0) + (p.pulseSpeed || 0) * dt;
      if (p.y < -40) {
        p.y = safeH + 30;
        p.x = ((p.x + safeW * 0.27) % safeW);
      }
    }
  }

  let canvas = null;
  let ctx = null;
  let particles = [];
  let rafId = null;
  let lastTs = 0;
  let lastRenderTs = 0;
  let viewportW = 0;
  let viewportH = 0;
  let enabled = true;
  let isTabHidden = false;
  let resizeTimer = null;
  let cachedPalette = null;
  const TARGET_FPS = 24;
  const FRAME_INTERVAL_MS = 1000 / TARGET_FPS;

  function syncCachedPalette() {
    cachedPalette = getThemePalette(getCurrentTheme());
  }

  function isOverlayBlockingBackground() {
    if (typeof document === 'undefined' || !document.body) return false;
    return document.body.classList.contains('modal-open') || document.body.classList.contains('has-expanded-graph');
  }

  function drawFrame() {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, viewportW, viewportH);
    if (!enabled) return;

    const palette = cachedPalette || getThemePalette(getCurrentTheme());
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Actualizar posición renderizada en sitio (cero asignaciones por cuadro)
    const count = particles.length;
    for (let i = 0; i < count; i++) {
      const p = particles[i];
      p.renderX = p.x + Math.sin(p.phase) * p.driftAmp;
    }

    // Conexiones sutiles tipo constelación entre nodos cercanos del mismo plano
    const maxDistSq = 155 * 155;
    ctx.lineWidth = 0.9;
    for (let i = 0; i < count; i++) {
      const a = particles[i];
      for (let j = i + 1; j < count; j++) {
        const b = particles[j];
        if (a.layerIdx !== b.layerIdx) break;
        const dx = a.renderX - b.renderX;
        const dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < maxDistSq) {
          const factor = 1 - Math.sqrt(d2) / 155;
          ctx.strokeStyle = palette[a.colorIdx % palette.length];
          ctx.globalAlpha = 0.042 * factor;
          ctx.beginPath();
          ctx.moveTo(a.renderX, a.y);
          ctx.lineTo(b.renderX, b.y);
          ctx.stroke();
        }
      }
    }

    let lastLayerIdx = -1;
    for (let i = 0; i < count; i++) {
      const p = particles[i];
      const pulse = 1 + Math.sin(p.pulsePhase || 0) * 0.08;
      if (p.layerIdx !== lastLayerIdx) {
        ctx.font = LAYER_FONTS[p.layerIdx] || `600 ${p.fontPx}px "Segoe UI", system-ui, -apple-system, sans-serif`;
        lastLayerIdx = p.layerIdx;
      }
      ctx.save();
      ctx.translate(p.renderX, p.y);
      ctx.rotate(p.rotation);
      ctx.scale(pulse, pulse);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = palette[p.colorIdx % palette.length];
      ctx.fillText(p.text, 0, 0);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  function resizeCanvas(rebuildParticles = false) {
    if (!canvas || typeof window === 'undefined') return;
    const prevCount = particles.length;
    viewportW = Math.max(320, window.innerWidth || 1280);
    viewportH = Math.max(400, window.innerHeight || 800);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const nextW = Math.round(viewportW * dpr);
    const nextH = Math.round(viewportH * dpr);
    if (canvas.width !== nextW || canvas.height !== nextH) {
      canvas.width = nextW;
      canvas.height = nextH;
    }
    ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const expectedCount = getTargetCount(viewportW);
    if (rebuildParticles || prevCount !== expectedCount) {
      particles = createParticles(viewportW, viewportH);
    }
    syncCachedPalette();
    drawFrame();
  }

  function stopLoop() {
    if (rafId !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(rafId);
    }
    rafId = null;
    lastTs = 0;
    lastRenderTs = 0;
  }

  function loop(ts) {
    if (!enabled || isTabHidden || prefersReducedMotion()) {
      stopLoop();
      drawFrame();
      return;
    }
    if (!lastRenderTs || (ts - lastRenderTs) >= FRAME_INTERVAL_MS) {
      const overlayOpen = typeof document !== 'undefined' && document.documentElement && document.documentElement.classList.contains('has-open-overlay');
      if (overlayOpen || isOverlayBlockingBackground()) {
        stopLoop();
        return;
      }
      const dtSec = lastTs ? (ts - lastTs) / 1000 : (FRAME_INTERVAL_MS / 1000);
      lastTs = ts;
      lastRenderTs = ts;
      stepParticles(particles, viewportW, viewportH, dtSec);
      drawFrame();
    }
    rafId = requestAnimationFrame(loop);
  }

  function resumeIfNeeded() {
    if (!canvas || !enabled || isTabHidden || prefersReducedMotion()) return;
    if (typeof document !== 'undefined' && document.documentElement && document.documentElement.classList.contains('has-open-overlay')) return;
    if (isOverlayBlockingBackground()) return;
    if (rafId === null && typeof requestAnimationFrame === 'function') {
      lastTs = 0;
      lastRenderTs = 0;
      rafId = requestAnimationFrame(loop);
    }
  }

  function syncLoopState() {
    if (!canvas) return;
    if (!enabled) {
      stopLoop();
      drawFrame();
      return;
    }
    if (prefersReducedMotion() || isTabHidden) {
      stopLoop();
      drawFrame();
      return;
    }
    if (rafId === null && typeof requestAnimationFrame === 'function') {
      lastTs = 0;
      lastRenderTs = 0;
      rafId = requestAnimationFrame(loop);
    }
  }

  function setEnabled(nextEnabled) {
    enabled = Boolean(nextEnabled);
    if (canvas) {
      canvas.style.display = enabled ? 'block' : 'none';
    }
    syncLoopState();
  }

  function refreshTheme() {
    syncCachedPalette();
    drawFrame();
  }

  function init() {
    if (typeof document === 'undefined') return;
    canvas = document.getElementById('ambient-math-canvas');
    if (!canvas) return;

    if (typeof window.matchMedia === 'function') {
      try {
        const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (typeof reducedQuery.addEventListener === 'function') {
          cachedReducedMotion = Boolean(reducedQuery.matches);
          reducedMotionListenerBound = true;
          reducedQuery.addEventListener('change', (ev) => {
            cachedReducedMotion = Boolean(ev.matches);
            syncLoopState();
          });
        }
      } catch (_) {}
    }

    const prefs = (ns.Preferences && typeof ns.Preferences.getPreferences === 'function')
      ? ns.Preferences.getPreferences()
      : { ambientBgEnabled: true };
    enabled = prefs.ambientBgEnabled !== false;
    isTabHidden = Boolean(document.hidden);

    resizeCanvas(true);
    setEnabled(enabled);

    document.addEventListener('visibilitychange', () => {
      isTabHidden = Boolean(document.hidden);
      syncLoopState();
    });

    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resizeCanvas(false);
      }, 150);
    }, { passive: true });
  }

  ns.AmbientBackground = {
    SYMBOLS,
    MOBILE_MAX,
    DESKTOP_MAX,
    getTargetCount,
    getThemePalette,
    createParticles,
    stepParticles,
    init,
    setEnabled,
    refreshTheme,
    resumeIfNeeded,
    isRunning: () => rafId !== null,
    isPaused: () => isTabHidden || !enabled || prefersReducedMotion()
  };
})(window.MatInteractiva);
