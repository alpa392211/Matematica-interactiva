/* ==========================================================================
   MATETIC - Reportar un problema (Envío a Google Apps Script + Cola offline)
   Archivo: js/tools/report-problem.js
   Permite a los usuarios enviar reportes de errores o sugerencias desde un
   modal discreto sin exponer el correo personal del creador.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const ENDPOINT = 'https://script.google.com/macros/s/AKfycbyE8se3R0ykwPXZ_VaMSUtYSkDOXBcb3BkgHJ47gbn_YI62jFb3PXuBLtW2dwfqAwEjfQ/exec';
  const PENDING_STORAGE_KEY = 'matetic_reportes_pendientes_v1';
  const LAST_SENT_STORAGE_KEY = 'matetic_reporte_ultimo_ts_v1';

  const CATEGORIES = [
    'Error',
    'Sugerencia',
    'Contenido matemático incorrecto',
    'Otro'
  ];

  const MIN_LENGTH = 10;
  const MAX_LENGTH = 2000;
  const COOLDOWN_MS = 60 * 1000;
  const MAX_PENDING = 10;

  let flushing = false;

  function safeGetStorage(key) {
    try {
      return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
    } catch (_) {
      return null;
    }
  }

  function safeSetStorage(key, value) {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(key, value);
      }
    } catch (_) {
      // Ignorar errores de cuota o modo privado
    }
  }

  function safeRemoveStorage(key) {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(key);
      }
    } catch (_) {
      // Ignorar
    }
  }

  function validateReport(input) {
    const data = input || {};
    const categoria = String(data.categoria || '').trim();
    const mensaje = String(data.mensaje || '').trim();
    const website = String(data.website || '').trim();

    if (website !== '') {
      return { valid: true, honeypot: true, categoria, mensaje };
    }

    if (CATEGORIES.indexOf(categoria) === -1) {
      return { valid: false, error: 'Selecciona una categoría válida.' };
    }

    if (mensaje.length < MIN_LENGTH) {
      return {
        valid: false,
        error: `Describe el problema con al menos ${MIN_LENGTH} caracteres.`
      };
    }

    if (mensaje.length > MAX_LENGTH) {
      return {
        valid: false,
        error: `El mensaje no puede superar los ${MAX_LENGTH} caracteres.`
      };
    }

    return { valid: true, honeypot: false, categoria, mensaje };
  }

  function collectTechnicalContext(overrides) {
    const ov = overrides || {};
    const version = ov.version !== undefined
      ? String(ov.version)
      : (ns.Version && ns.Version.APP_VERSION ? `v${ns.Version.APP_VERSION}` : 'desconocida');

    let vista = '/';
    if (ov.vista !== undefined) {
      vista = String(ov.vista);
    } else if (typeof location !== 'undefined') {
      vista = location.hash || location.pathname || '/';
    }

    let pantalla = '';
    if (ov.pantalla !== undefined) {
      pantalla = String(ov.pantalla);
    } else if (typeof window !== 'undefined') {
      const w = window.innerWidth || (typeof screen !== 'undefined' ? screen.width : 0);
      const h = window.innerHeight || (typeof screen !== 'undefined' ? screen.height : 0);
      if (w && h) pantalla = `${w}x${h}`;
    }

    let navegador = '';
    if (ov.navegador !== undefined) {
      navegador = String(ov.navegador);
    } else if (typeof navigator !== 'undefined' && navigator.userAgent) {
      navegador = navigator.userAgent;
    }

    return {
      version: version.slice(0, 32),
      vista: vista.slice(0, 120),
      pantalla: pantalla.slice(0, 40),
      navegador: navegador.slice(0, 300)
    };
  }

  function buildPayload(input) {
    const data = input || {};
    const ctx = collectTechnicalContext(data);
    return {
      categoria: String(data.categoria || '').trim(),
      mensaje: String(data.mensaje || '').trim(),
      website: String(data.website || '').trim(),
      version: ctx.version,
      vista: ctx.vista,
      pantalla: ctx.pantalla,
      navegador: ctx.navegador
    };
  }

  function getCooldownRemainingMs(nowMs) {
    const now = typeof nowMs === 'number' ? nowMs : Date.now();
    const raw = safeGetStorage(LAST_SENT_STORAGE_KEY);
    const last = raw ? Number(raw) : 0;
    if (!Number.isFinite(last) || last <= 0) return 0;
    const diff = COOLDOWN_MS - (now - last);
    return diff > 0 ? diff : 0;
  }

  function markSentNow(nowMs) {
    const now = typeof nowMs === 'number' ? nowMs : Date.now();
    safeSetStorage(LAST_SENT_STORAGE_KEY, String(now));
  }

  function getPendingReports() {
    const raw = safeGetStorage(PENDING_STORAGE_KEY);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function savePendingReports(list) {
    if (!Array.isArray(list) || list.length === 0) {
      safeRemoveStorage(PENDING_STORAGE_KEY);
      return;
    }
    safeSetStorage(PENDING_STORAGE_KEY, JSON.stringify(list.slice(-MAX_PENDING)));
  }

  function enqueuePendingReport(payload) {
    const list = getPendingReports();
    list.push({
      payload,
      queuedAt: new Date().toISOString()
    });
    savePendingReports(list);
    return getPendingReports().length;
  }

  async function sendPayloadToEndpoint(payload, fetchImpl) {
    const fn = typeof fetchImpl === 'function'
      ? fetchImpl
      : (typeof fetch === 'function' ? fetch : null);
    if (!fn) {
      throw new Error('fetch no disponible');
    }
    await fn(ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
  }

  async function submitReport(input, options) {
    const opts = options || {};
    const check = validateReport(input);
    if (!check.valid) {
      return { ok: false, queued: false, error: check.error };
    }

    // Honeypot relleno: responder éxito silencioso sin enviar ni guardar
    if (check.honeypot) {
      return { ok: true, queued: false, honeypot: true, message: '¡Gracias! Tu reporte fue enviado.' };
    }

    const cooldownMs = getCooldownRemainingMs(opts.nowMs);
    if (cooldownMs > 0) {
      const secs = Math.ceil(cooldownMs / 1000);
      return {
        ok: false,
        queued: false,
        error: `Espera ${secs} s antes de enviar otro reporte.`
      };
    }

    const payload = buildPayload({
      categoria: check.categoria,
      mensaje: check.mensaje,
      website: '',
      version: input && input.version,
      vista: input && input.vista,
      pantalla: input && input.pantalla,
      navegador: input && input.navegador
    });

    const isOffline = opts.online === false ||
      (opts.online === undefined && typeof navigator !== 'undefined' && navigator.onLine === false);

    if (isOffline) {
      enqueuePendingReport(payload);
      markSentNow(opts.nowMs);
      return {
        ok: true,
        queued: true,
        message: 'Sin conexión. Tu reporte quedó guardado y se enviará automáticamente al volver a conectarte.'
      };
    }

    try {
      await sendPayloadToEndpoint(payload, opts.fetchImpl);
      markSentNow(opts.nowMs);
      return {
        ok: true,
        queued: false,
        message: '¡Enviado! Gracias por ayudarnos a mejorar MateTic.'
      };
    } catch (_) {
      enqueuePendingReport(payload);
      markSentNow(opts.nowMs);
      return {
        ok: true,
        queued: true,
        message: 'No se pudo conectar ahora. Tu reporte quedó guardado y se reenviará automáticamente cuando haya conexión.'
      };
    }
  }

  async function flushPendingReports(options) {
    const opts = options || {};
    if (flushing) return { sent: 0, remaining: getPendingReports().length };
    const isOffline = opts.online === false ||
      (opts.online === undefined && typeof navigator !== 'undefined' && navigator.onLine === false);
    if (isOffline) return { sent: 0, remaining: getPendingReports().length };

    const queue = getPendingReports();
    if (queue.length === 0) return { sent: 0, remaining: 0 };

    flushing = true;
    let sent = 0;
    const remaining = [];
    try {
      for (let i = 0; i < queue.length; i++) {
        const item = queue[i];
        if (!item || !item.payload) continue;
        try {
          await sendPayloadToEndpoint(item.payload, opts.fetchImpl);
          sent += 1;
        } catch (_) {
          // Mantener este y los siguientes en cola para el próximo intento
          remaining.push(item);
          for (let j = i + 1; j < queue.length; j++) {
            if (queue[j] && queue[j].payload) remaining.push(queue[j]);
          }
          break;
        }
      }
      savePendingReports(remaining);
    } finally {
      flushing = false;
    }

    return { sent, remaining: remaining.length };
  }

  function clearAllReportStorage() {
    safeRemoveStorage(PENDING_STORAGE_KEY);
    safeRemoveStorage(LAST_SENT_STORAGE_KEY);
  }

  function initUI(hooks) {
    const h = hooks || {};
    if (typeof document === 'undefined') return;
    const modal = document.getElementById('report-problem-modal');
    const btnOpen = document.getElementById('btn-open-report');
    const btnClose = document.getElementById('btn-close-report');
    const btnCancel = document.getElementById('btn-cancel-report');
    const form = document.getElementById('report-problem-form');
    const categoryEl = document.getElementById('report-category');
    const messageEl = document.getElementById('report-message');
    const websiteEl = document.getElementById('report-website');
    const counterEl = document.getElementById('report-char-counter');
    const feedbackEl = document.getElementById('report-feedback');
    const submitBtn = document.getElementById('btn-submit-report');

    if (!modal || !form) return;

    const triggerHaptic = typeof h.haptic === 'function' ? h.haptic : () => {};
    const openDialog = typeof h.openDialog === 'function'
      ? h.openDialog
      : (el) => { el.hidden = false; };
    const closeDialog = typeof h.closeDialog === 'function'
      ? h.closeDialog
      : (el) => { el.hidden = true; };
    const closeSidebar = typeof h.closeSidebar === 'function' ? h.closeSidebar : () => {};
    const getCurrentView = typeof h.getCurrentView === 'function' ? h.getCurrentView : () => '';

    function updateCounter() {
      if (!counterEl || !messageEl) return;
      counterEl.textContent = `${messageEl.value.length} / ${MAX_LENGTH}`;
    }

    function showFeedback(text, isSuccess) {
      if (!feedbackEl) return;
      feedbackEl.textContent = text;
      feedbackEl.hidden = false;
      feedbackEl.classList.toggle('is-success', Boolean(isSuccess));
      feedbackEl.classList.toggle('is-error', !isSuccess);
    }

    function resetFeedback() {
      if (!feedbackEl) return;
      feedbackEl.textContent = '';
      feedbackEl.hidden = true;
      feedbackEl.classList.remove('is-success', 'is-error');
    }

    function closeReportModal() {
      triggerHaptic('confirm');
      closeDialog(modal);
    }

    btnOpen?.addEventListener('click', () => {
      closeSidebar();
      const settingsModal = document.getElementById('settings-modal');
      if (settingsModal && !settingsModal.hidden) {
        closeDialog(settingsModal);
      }
      resetFeedback();
      updateCounter();
      triggerHaptic('confirm');
      openDialog(modal, { returnFocusEl: btnOpen });
    });

    btnClose?.addEventListener('click', closeReportModal);
    btnCancel?.addEventListener('click', closeReportModal);
    modal.addEventListener('click', (ev) => {
      if (ev.target === modal) closeReportModal();
    });

    messageEl?.addEventListener('input', () => {
      updateCounter();
      if (feedbackEl && !feedbackEl.hidden && feedbackEl.classList.contains('is-error')) {
        resetFeedback();
      }
    });

    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      if (!submitBtn || submitBtn.disabled) return;

      resetFeedback();
      const origLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';

      const viewName = getCurrentView();
      const hash = typeof location !== 'undefined' && location.hash ? location.hash : '';
      const vistaActual = viewName ? `${viewName}${hash ? ' ' + hash : ''}` : (hash || '/');

      try {
        const res = await submitReport({
          categoria: categoryEl ? categoryEl.value : 'Error',
          mensaje: messageEl ? messageEl.value : '',
          website: websiteEl ? websiteEl.value : '',
          vista: vistaActual
        });

        if (res.ok) {
          triggerHaptic('confirm');
          showFeedback(res.message || '¡Enviado! Gracias por tu reporte.', true);
          if (messageEl) messageEl.value = '';
          if (websiteEl) websiteEl.value = '';
          updateCounter();
        } else {
          triggerHaptic('warning');
          showFeedback(res.error || 'No se pudo enviar el reporte.', false);
        }
      } catch (_) {
        triggerHaptic('warning');
        showFeedback('Ocurrió un error inesperado al enviar el reporte.', false);
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = origLabel;
      }
    });

    const tryFlush = () => {
      flushPendingReports().catch(() => {});
    };
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('online', tryFlush);
    }
    tryFlush();
  }

  ns.ReportProblem = {
    ENDPOINT,
    PENDING_STORAGE_KEY,
    LAST_SENT_STORAGE_KEY,
    CATEGORIES,
    MIN_LENGTH,
    MAX_LENGTH,
    COOLDOWN_MS,
    validateReport,
    buildPayload,
    collectTechnicalContext,
    getCooldownRemainingMs,
    getPendingReports,
    enqueuePendingReport,
    submitReport,
    flushPendingReports,
    clearAllReportStorage,
    initUI
  };
})(window.MatInteractiva);
