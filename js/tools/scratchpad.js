/**
 * MateTic - Pizarrón / Bloc de Notas Rápido (v4)
 * Diseño minimalista Liquid Glass con borrador por bloques/trazos completos,
 * papel punteado, soporte táctil/stylus y deshacer/rehacer por snapshots.
 */
(function (ns) {
  'use strict';

  const ERASER_RADIUS = 22;

  const ICONS = {
    pen: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    eraser: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/></svg>',
    undo: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>',
    redo: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13"/></svg>',
    clear: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'
  };

  const state = {
    isOpen: false,
    strokes: [],
    undoStack: [],
    redoStack: [],
    currentStroke: null,
    preEraseSnapshot: null,
    erasedInGesture: false,
    eraserCursor: null,
    color: 'auto',
    size: 2.5,
    tool: 'pen',
    overlayEl: null,
    canvasEl: null,
    ctx: null,
    lastTouchPointer: false,
    activePointerId: null
  };

  function isDarkMode() {
    if (typeof document === 'undefined') return false;
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function resolveStrokeColor(color) {
    if (color === 'auto' || !color) {
      return isDarkMode() ? '#f1f5f9' : '#0f172a';
    }
    return color;
  }

  function distToSegmentSq(px, py, ax, ay, bx, by) {
    const dx = bx - ax;
    const dy = by - ay;
    const lenSq = dx * dx + dy * dy;
    if (lenSq === 0) {
      const ex = px - ax;
      const ey = py - ay;
      return ex * ex + ey * ey;
    }
    let t = ((px - ax) * dx + (py - ay) * dy) / lenSq;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
    const projX = ax + t * dx;
    const projY = ay + t * dy;
    const ex = px - projX;
    const ey = py - projY;
    return ex * ex + ey * ey;
  }

  function strokeHitsPoint(stroke, px, py, radius) {
    const pts = stroke && stroke.points;
    if (!pts || !pts.length) return false;
    const r = radius + (stroke.size || 2.5) * 0.5;
    const rSq = r * r;
    if (pts.length === 1) {
      const dx = px - pts[0].x;
      const dy = py - pts[0].y;
      return (dx * dx + dy * dy) <= rSq;
    }
    for (let i = 1; i < pts.length; i += 1) {
      if (distToSegmentSq(px, py, pts[i - 1].x, pts[i - 1].y, pts[i].x, pts[i].y) <= rSq) {
        return true;
      }
    }
    return false;
  }

  function eraseAtPoint(px, py) {
    const before = state.strokes.length;
    if (!before) return false;
    const remaining = state.strokes.filter((s) => !strokeHitsPoint(s, px, py, ERASER_RADIUS));
    if (remaining.length !== before) {
      state.strokes = remaining;
      state.erasedInGesture = true;
      return true;
    }
    return false;
  }

  function drawStroke(ctx, stroke) {
    if (!stroke || !stroke.points || stroke.points.length === 0) return;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = stroke.size || 2.5;
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = resolveStrokeColor(stroke.color);
    ctx.fillStyle = resolveStrokeColor(stroke.color);

    const pts = stroke.points;
    if (pts.length === 1) {
      ctx.beginPath();
      ctx.arc(pts[0].x, pts[0].y, (stroke.size || 2.5) / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length - 1; i++) {
      const midX = (pts[i].x + pts[i + 1].x) / 2;
      const midY = (pts[i].y + pts[i + 1].y) / 2;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
    }
    const last = pts[pts.length - 1];
    ctx.lineTo(last.x, last.y);
    ctx.stroke();
    ctx.restore();
  }

  function redraw() {
    if (!state.ctx || !state.canvasEl) return;
    const ctx = state.ctx;
    const rect = state.canvasEl.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width || state.canvasEl.width, rect.height || state.canvasEl.height);
    for (let i = 0; i < state.strokes.length; i++) {
      drawStroke(ctx, state.strokes[i]);
    }
    if (state.currentStroke) {
      drawStroke(ctx, state.currentStroke);
    }
    if (state.tool === 'eraser' && state.eraserCursor) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(state.eraserCursor.x, state.eraserCursor.y, ERASER_RADIUS, 0, Math.PI * 2);
      ctx.strokeStyle = isDarkMode() ? 'rgba(248, 250, 252, 0.45)' : 'rgba(15, 23, 42, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.restore();
    }
  }

  function resizeCanvas() {
    if (!state.canvasEl || !state.ctx) return;
    const rect = state.canvasEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.canvasEl.width = Math.round(rect.width * dpr);
    state.canvasEl.height = Math.round(rect.height * dpr);
    state.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redraw();
  }

  function undo() {
    if (state.undoStack.length > 0) {
      state.redoStack.push(state.strokes.slice());
      state.strokes = state.undoStack.pop();
    } else if (state.strokes.length > 0) {
      const removed = state.strokes.pop();
      state.redoStack.push(state.strokes.concat([removed]));
    } else {
      return false;
    }
    redraw();
    syncToolbarState();
    return true;
  }

  function redo() {
    if (state.redoStack.length === 0) return false;
    state.undoStack.push(state.strokes.slice());
    state.strokes = state.redoStack.pop();
    redraw();
    syncToolbarState();
    return true;
  }

  function clear() {
    if (state.strokes.length === 0) return false;
    state.undoStack.push(state.strokes.slice());
    state.strokes = [];
    state.redoStack = [];
    redraw();
    syncToolbarState();
    return true;
  }

  function syncToolbarState() {
    if (!state.overlayEl) return;
    const undoBtn = state.overlayEl.querySelector('[data-sp-action="undo"]');
    const redoBtn = state.overlayEl.querySelector('[data-sp-action="redo"]');
    const clearBtn = state.overlayEl.querySelector('[data-sp-action="clear"]');
    if (undoBtn) undoBtn.disabled = state.strokes.length === 0 && state.undoStack.length === 0;
    if (redoBtn) redoBtn.disabled = state.redoStack.length === 0;
    if (clearBtn) clearBtn.disabled = state.strokes.length === 0;

    state.overlayEl.querySelectorAll('[data-sp-tool]').forEach((btn) => {
      const active = btn.getAttribute('data-sp-tool') === state.tool;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    state.overlayEl.querySelectorAll('[data-sp-color]').forEach((btn) => {
      const active = state.tool === 'pen' && btn.getAttribute('data-sp-color') === state.color;
      btn.classList.toggle('active', active);
    });
    state.overlayEl.querySelectorAll('[data-sp-size]').forEach((btn) => {
      const active = Number(btn.getAttribute('data-sp-size')) === state.size;
      btn.classList.toggle('active', active);
    });
    if (state.canvasEl) {
      state.canvasEl.classList.toggle('is-eraser', state.tool === 'eraser');
    }
  }

  function getPoint(e) {
    const rect = state.canvasEl.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  function buildOverlay() {
    if (typeof document === 'undefined') return null;
    const existing = document.getElementById('matetic-scratchpad-overlay');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'matetic-scratchpad-overlay';
    overlay.className = 'scratchpad-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Pizarrón rápido');

    overlay.innerHTML = `
      <div class="sp-pill sp-pill--top">
        <span class="sp-title">Pizarrón</span>
        <div class="sp-divider" aria-hidden="true"></div>
        <button type="button" class="sp-icon-btn" data-sp-action="undo" title="Deshacer" aria-label="Deshacer">${ICONS.undo}</button>
        <button type="button" class="sp-icon-btn" data-sp-action="redo" title="Rehacer" aria-label="Rehacer">${ICONS.redo}</button>
        <button type="button" class="sp-icon-btn sp-icon-btn--danger" data-sp-action="clear" title="Limpiar todo" aria-label="Limpiar todo">${ICONS.clear}</button>
        <div class="sp-divider" aria-hidden="true"></div>
        <button type="button" class="sp-icon-btn sp-icon-btn--close" data-sp-action="close" title="Cerrar" aria-label="Cerrar pizarrón">${ICONS.close}</button>
      </div>

      <canvas class="sp-canvas" id="sp-canvas"></canvas>

      <div class="sp-pill sp-pill--bottom">
        <div class="sp-seg-group" role="group" aria-label="Herramienta">
          <button type="button" class="sp-icon-btn active" data-sp-tool="pen" title="Lápiz" aria-label="Lápiz" aria-pressed="true">${ICONS.pen}</button>
          <button type="button" class="sp-icon-btn" data-sp-tool="eraser" title="Borrador por bloques" aria-label="Borrador por bloques" aria-pressed="false">${ICONS.eraser}</button>
        </div>
        <div class="sp-divider" aria-hidden="true"></div>
        <div class="sp-colors-group" role="group" aria-label="Color de tinta">
          <button type="button" class="sp-color-dot active" data-sp-color="auto" title="Tinta principal" aria-label="Tinta principal" style="--dot-color: currentColor;"></button>
          <button type="button" class="sp-color-dot" data-sp-color="#2563eb" title="Azul" aria-label="Azul" style="--dot-color: #2563eb;"></button>
          <button type="button" class="sp-color-dot" data-sp-color="#dc2626" title="Rojo" aria-label="Rojo" style="--dot-color: #dc2626;"></button>
          <button type="button" class="sp-color-dot" data-sp-color="#059669" title="Verde" aria-label="Verde" style="--dot-color: #059669;"></button>
        </div>
        <div class="sp-divider" aria-hidden="true"></div>
        <div class="sp-sizes-group" role="group" aria-label="Grosor">
          <button type="button" class="sp-size-btn active" data-sp-size="2.5" title="Trazo fino" aria-label="Trazo fino"><span class="sp-size-dot sp-size-dot--sm"></span></button>
          <button type="button" class="sp-size-btn" data-sp-size="5" title="Trazo grueso" aria-label="Trazo grueso"><span class="sp-size-dot sp-size-dot--lg"></span></button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    state.overlayEl = overlay;
    state.canvasEl = overlay.querySelector('#sp-canvas');
    state.ctx = state.canvasEl ? state.canvasEl.getContext('2d') : null;

    const canvas = state.canvasEl;
    if (canvas) {
      canvas.addEventListener('pointerdown', (e) => {
        if (state.activePointerId !== null) return;
        e.preventDefault();
        state.activePointerId = e.pointerId;
        state.lastTouchPointer = (e.pointerType === 'touch');
        if (canvas.setPointerCapture) {
          try { canvas.setPointerCapture(e.pointerId); } catch (_) { /* noop */ }
        }
        const pt = getPoint(e);
        if (state.tool === 'eraser') {
          state.preEraseSnapshot = state.strokes.slice();
          state.erasedInGesture = false;
          state.eraserCursor = pt;
          eraseAtPoint(pt.x, pt.y);
          redraw();
          syncToolbarState();
        } else {
          state.currentStroke = {
            mode: 'pen',
            color: state.color,
            size: state.lastTouchPointer ? Math.max(state.size, 3) : state.size,
            points: [pt]
          };
          redraw();
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        if (state.activePointerId !== e.pointerId) return;
        e.preventDefault();
        const pt = getPoint(e);
        if (state.tool === 'eraser') {
          state.eraserCursor = pt;
          eraseAtPoint(pt.x, pt.y);
          redraw();
          syncToolbarState();
        } else if (state.currentStroke) {
          state.currentStroke.points.push(pt);
          redraw();
        }
      });

      const endGesture = (e) => {
        if (state.activePointerId !== e.pointerId) return;
        state.activePointerId = null;
        if (state.tool === 'eraser') {
          if (state.erasedInGesture && state.preEraseSnapshot) {
            state.undoStack.push(state.preEraseSnapshot);
            state.redoStack = [];
          }
          state.preEraseSnapshot = null;
          state.erasedInGesture = false;
          state.eraserCursor = null;
          redraw();
          syncToolbarState();
        } else if (state.currentStroke) {
          state.undoStack.push(state.strokes.slice());
          state.strokes.push(state.currentStroke);
          state.currentStroke = null;
          state.redoStack = [];
          redraw();
          syncToolbarState();
        }
      };
      canvas.addEventListener('pointerup', endGesture);
      canvas.addEventListener('pointercancel', endGesture);
    }

    overlay.addEventListener('click', (e) => {
      const actionBtn = e.target.closest('[data-sp-action]');
      if (actionBtn) {
        const act = actionBtn.getAttribute('data-sp-action');
        if (act === 'close') close();
        else if (act === 'undo') undo();
        else if (act === 'redo') redo();
        else if (act === 'clear') clear();
        return;
      }
      const toolBtn = e.target.closest('[data-sp-tool]');
      if (toolBtn) {
        state.tool = toolBtn.getAttribute('data-sp-tool') || 'pen';
        state.eraserCursor = null;
        redraw();
        syncToolbarState();
        return;
      }
      const colorBtn = e.target.closest('[data-sp-color]');
      if (colorBtn) {
        state.color = colorBtn.getAttribute('data-sp-color') || 'auto';
        state.tool = 'pen';
        state.eraserCursor = null;
        redraw();
        syncToolbarState();
        return;
      }
      const sizeBtn = e.target.closest('[data-sp-size]');
      if (sizeBtn) {
        state.size = Number(sizeBtn.getAttribute('data-sp-size')) || 2.5;
        syncToolbarState();
      }
    });

    return overlay;
  }

  function open() {
    if (typeof document === 'undefined') {
      state.isOpen = true;
      return true;
    }
    if (!state.overlayEl || !document.body.contains(state.overlayEl)) {
      buildOverlay();
    }
    state.isOpen = true;
    state.overlayEl.hidden = false;
    state.overlayEl.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', resizeCanvas);
      window.addEventListener('resize', resizeCanvas, { passive: true });
    }
    requestAnimationFrame(() => {
      resizeCanvas();
      syncToolbarState();
    });
    return true;
  }

  function close() {
    state.isOpen = false;
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', resizeCanvas);
    }
    if (state.overlayEl) {
      state.overlayEl.classList.remove('open');
      state.overlayEl.hidden = true;
    }
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
    return true;
  }

  function isOpen() {
    return state.isOpen;
  }

  function getStrokeCount() {
    return state.strokes.length;
  }

  function getState() {
    return {
      isOpen: state.isOpen,
      strokeCount: state.strokes.length,
      redoCount: state.redoStack.length,
      color: state.color,
      size: state.size,
      tool: state.tool,
      strokes: state.strokes
    };
  }

  ns.Scratchpad = {
    open,
    close,
    undo,
    redo,
    clear,
    isOpen,
    getStrokeCount,
    getState
  };
})(window.MatInteractiva = window.MatInteractiva || {});
