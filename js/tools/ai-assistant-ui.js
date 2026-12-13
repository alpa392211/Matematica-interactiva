/* ==========================================================================
   MATETIC AI - Interfaz Minimalista Estilo ChatGPT / Gemini / Claude
   Archivo: js/tools/ai-assistant-ui.js
   Incluye popovers con cierre al tocar fuera, renderizado KaTeX multilínea,
   análisis offline de imágenes con ML Kit OCR, catálogo especializado de 5
   modelos, banner de activación y preguntas de usuario copiables/repetibles.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  let activeCleanup = null;
  let chatHistory = [];
  let currentMode = 'structured';

  function getPrefs() {
    return (ns.Preferences && typeof ns.Preferences.getPreferences === 'function')
      ? ns.Preferences.getPreferences()
      : { aiEffort: 'equilibrado', aiWelcomeSeen: false };
  }

  function getSavedEffort() {
    const eff = getPrefs().aiEffort;
    return (eff === 'rapido' || eff === 'profundo' || eff === 'equilibrado') ? eff : 'equilibrado';
  }

  let currentEffort = getSavedEffort();

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normalizeDisplayMathForUi(text) {
    return String(text || '')
      .replace(/```(?:latex|tex|math)\s*([\s\S]*?)```/gi, (_, inner) => {
        const oneLine = String(inner || '').replace(/\s*\n\s*/g, ' ').trim();
        return oneLine ? `\n\n$$${oneLine}$$\n\n` : '';
      })
      .replace(/\\\[([\s\S]*?)\\\]/g, (_, inner) => {
        const oneLine = String(inner || '').replace(/\s*\n\s*/g, ' ').trim();
        return oneLine ? `\n\n$$${oneLine}$$\n\n` : '';
      })
      .replace(/\$\$\s*([\s\S]*?)\s*\$\$/g, (_, inner) => {
        const oneLine = String(inner || '').replace(/\s*\n\s*/g, ' ').trim();
        return oneLine ? `\n\n$$${oneLine}$$\n\n` : '';
      })
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  function renderRich(text) {
    const str = String(text || '');
    if (ns.MathRenderer && typeof ns.MathRenderer.formatRichText === 'function') {
      return ns.MathRenderer.formatRichText(str);
    }
    return escapeHtml(str);
  }

  function renderRichParagraphs(text) {
    const normalized = normalizeDisplayMathForUi(text);
    const blocks = normalized.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
    if (!blocks.length) return '';
    return blocks.map((blk) => {
      if (/^\$\$[\s\S]+\$\$$/.test(blk) && blk.indexOf('$$', 2) === blk.length - 2) {
        const inner = blk.slice(2, -2).trim();
        const html = (ns.MathRenderer && typeof ns.MathRenderer.renderMath === 'function')
          ? ns.MathRenderer.renderMath(inner, true)
          : escapeHtml(inner);
        return `<div class="math-block ai-math-display">${html}</div>`;
      }
      const lines = blk.split('\n').map((l) => l.trim()).filter(Boolean);
      const isList = lines.length > 1 && lines.every((l) => /^(\d+[.)]|[-•*])\s+/.test(l));
      if (isList) {
        return `<ul class="ai-rich-list">${lines.map((l) => `<li>${renderRich(l.replace(/^(\d+[.)]|[-•*])\s+/, ''))}</li>`).join('')}</ul>`;
      }
      return `<p class="ai-rich-p">${lines.map((l) => renderRich(l)).join('<br>')}</p>`;
    }).join('');
  }

  function isExamLockdownActive() {
    return Boolean(typeof document !== 'undefined' && document.body && document.body.classList.contains('exam-lockdown-active'));
  }

  function formatBytesLabel(bytes) {
    const n = Number(bytes || 0);
    if (n >= 1024 * 1024 * 1024) return `${(n / (1024 * 1024 * 1024)).toFixed(2)} GB`;
    if (n >= 1024 * 1024) return `${Math.round(n / (1024 * 1024))} MB`;
    return `${n} B`;
  }

  function getModelShortLabel() {
    const llm = ns.Native && ns.Native.LLM;
    if (llm && typeof llm.isModelLoaded === 'function' && llm.isModelLoaded()) {
      const id = String(llm.getLoadedModelId?.() || '');
      if (id.includes('math')) return 'Qwen2.5-Math';
      if (id.includes('deepseek')) return 'DeepSeek-R1';
      if (id.includes('0.5b')) return 'Qwen2.5 0.5B';
      if (id.includes('1.5b')) return 'Qwen2.5 1.5B';
      if (id.includes('3b')) return 'Qwen2.5 3B';
      if (id.startsWith('custom-')) return id.replace('custom-', '').slice(0, 14);
      return 'Modelo IA';
    }
    return 'Motor Local';
  }

  function getOptionsPillLabel() {
    const effMap = { rapido: '⚡ Rápido', equilibrado: '⚖️ Equilibrado', profundo: '🧠 Profundo' };
    const modeTag = currentMode === 'conceptual' ? ' · Conceptual' : '';
    return `${effMap[currentEffort] || '⚖️ Equilibrado'}${modeTag}`;
  }

  function getSuggestedPrompts() {
    return [
      'Derivada de x^5',
      'Hipótesis de Riemann',
      'Integral de 0 a 2 de x^2',
      'Teorema de incompletitud de Gödel'
    ];
  }

  function buildStarLogoSvg(gradSuffix) {
    return `
      <svg class="matetic-ai-star-svg" viewBox="0 0 40 40" width="38" height="38" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="matetic-ai-bg-${gradSuffix}" x1="3" y1="3" x2="37" y2="37" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#2563eb" />
            <stop offset="52%" stop-color="#4f46e5" />
            <stop offset="100%" stop-color="#06b6d4" />
          </linearGradient>
          <linearGradient id="matetic-ai-star-${gradSuffix}" x1="12" y1="8" x2="29" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="60%" stop-color="#e0f2fe" />
            <stop offset="100%" stop-color="#bae6fd" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="36" height="36" rx="11" fill="url(#matetic-ai-bg-${gradSuffix})" />
        <rect x="2.75" y="2.75" width="34.5" height="34.5" rx="10.25" stroke="rgba(255,255,255,0.28)" stroke-width="1" />
        <ellipse cx="20" cy="20" rx="14.5" ry="6.2" transform="rotate(-32 20 20)" stroke="rgba(186,230,253,0.48)" stroke-width="1.35" />
        <path d="M20 7.5C21.1 14.2 25.8 18.9 32.5 20C25.8 21.1 21.1 25.8 20 32.5C18.9 25.8 14.2 21.1 7.5 20C14.2 18.9 18.9 14.2 20 7.5Z" fill="url(#matetic-ai-star-${gradSuffix})" />
      </svg>
    `;
  }

  function buildWelcomeGuideMarkup(forceShow = false) {
    const unseen = !getPrefs().aiWelcomeSeen;
    const show = forceShow || unseen;
    return `
      <div class="ai-how-it-works-box ai-popover-sheet" id="ai-how-it-works-box" ${show ? '' : 'hidden'}>
        <div class="ai-how-it-works-head">
          <strong>✨ Bienvenido a MateTic AI · Cómo funciona</strong>
        </div>
        <div class="ai-how-it-works-body">
          <ul>
            <li><strong>Motor Local (0 MB):</strong> resuelve derivadas, integrales, álgebra y teoremas al instante sin descargar nada.</li>
            <li><strong>Modelos IA + Visión OCR:</strong> elige arriba un modelo especializado o adjunta una foto con <strong>📷</strong> para leer ecuaciones.</li>
            <li><strong>Ajustes rápidos:</strong> cambia el estilo y pensamiento abajo, o arma fórmulas visuales con <strong>∑</strong>.</li>
          </ul>
          <div class="ai-how-it-works-links">
            <button type="button" class="btn btn-primary btn-sm" id="btn-ai-welcome-accept">Entendido</button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-ai-open-legal">⚖️ Aviso Legal</button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-ai-open-promo">☕ Apoyar</button>
          </div>
        </div>
      </div>
    `;
  }

  function buildPlatformNoticeMarkup() {
    const native = Boolean(ns.Native && typeof ns.Native.isNative === 'function' && ns.Native.isNative());
    const llmAvailable = Boolean(ns.Native && ns.Native.LLM && typeof ns.Native.LLM.isAvailable === 'function' && ns.Native.LLM.isAvailable());
    const llmLoaded = Boolean(ns.Native && ns.Native.LLM && typeof ns.Native.LLM.isModelLoaded === 'function' && ns.Native.LLM.isModelLoaded());
    const ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
    const isIos = /iphone|ipad|ipod/i.test(ua) || (ns.Native && typeof ns.Native.getPlatform === 'function' && ns.Native.getPlatform() === 'ios');

    let text;
    if (native && llmLoaded) {
      text = `<strong>${escapeHtml(getModelShortLabel())} activo:</strong> 100 % sin conexión en tu dispositivo.`;
    } else if (native && llmAvailable) {
      text = '<strong>Motor llama.cpp + Visión OCR listos:</strong> instala o activa el modelo que prefieras.';
    } else if (native) {
      text = '<strong>App instalada:</strong> motor matemático local listo sin conexión.';
    } else if (isIos) {
      text = '<strong>Aviso iPhone/iPad:</strong> en iOS funciona el motor matemático local ampliado.';
    } else {
      text = '<strong>Versión web:</strong> los modelos Qwen/DeepSeek y Visión OCR funcionan al instalar el APK Android; aquí opera el motor local ampliado.';
    }
    return `<div class="ai-platform-notice" id="ai-platform-notice" role="note">ℹ️ ${text}</div>`;
  }

  function buildModelsPanelMarkup() {
    return `
      <section class="ai-models-panel ai-popover-sheet" id="ai-models-panel" aria-label="Selector e instalador de modelos locales" hidden>
        ${buildPlatformNoticeMarkup()}
        <div class="ai-models-panel-head">
          <div>
            <strong>🧠 Modelos y Visión IA</strong>
            <span class="ai-models-hw-line" id="ai-models-hw-line">Detectando hardware del dispositivo…</span>
          </div>
          <button type="button" class="btn btn-glass btn-sm" id="btn-ai-models-close" aria-label="Cerrar panel de modelos">✕</button>
        </div>
        <div class="ai-models-list" id="ai-models-list"></div>
        <details class="ai-advanced-gguf">
          <summary>⚙️ Opciones avanzadas (cargar modelo .gguf propio)</summary>
          <p class="ai-advanced-gguf-note">Solo para usuarios avanzados: permite cargar un archivo de modelo IA (<code>.gguf</code>) que ya hayas descargado en tu teléfono.</p>
          <button type="button" class="btn btn-outline btn-sm" id="btn-ai-import-gguf" hidden>📁 Elegir archivo .gguf</button>
        </details>
      </section>
    `;
  }

  function drawInlineGraph(canvas, expr) {
    if (!canvas || !expr || !ns.MathParser || typeof ns.MathParser.evaluate !== 'function') return false;
    const ctx2d = canvas.getContext && canvas.getContext('2d');
    if (!ctx2d) return false;
    const w = canvas.width || 320;
    const h = canvas.height || 132;
    ctx2d.clearRect(0, 0, w, h);

    const xMin = -6;
    const xMax = 6;
    const pts = [];
    let yMin = Infinity;
    let yMax = -Infinity;
    for (let i = 0; i <= 140; i++) {
      const x = xMin + (i / 140) * (xMax - xMin);
      let y = NaN;
      try { y = ns.MathParser.evaluate(expr, { x }); } catch (_) {}
      if (Number.isFinite(y) && Math.abs(y) < 1e4) {
        pts.push({ x, y });
        if (y < yMin) yMin = y;
        if (y > yMax) yMax = y;
      } else {
        pts.push(null);
      }
    }
    if (!pts.some(Boolean)) return false;
    if (!Number.isFinite(yMin) || !Number.isFinite(yMax) || yMax - yMin < 1e-4) {
      yMin = (yMin || 0) - 2;
      yMax = (yMax || 0) + 2;
    } else {
      const pad = (yMax - yMin) * 0.16;
      yMin -= pad;
      yMax += pad;
    }
    const toPx = (x) => ((x - xMin) / (xMax - xMin)) * w;
    const toPy = (y) => h - ((y - yMin) / (yMax - yMin)) * h;

    ctx2d.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx2d.lineWidth = 1;
    if (yMin <= 0 && yMax >= 0) {
      const y0 = toPy(0);
      ctx2d.beginPath(); ctx2d.moveTo(0, y0); ctx2d.lineTo(w, y0); ctx2d.stroke();
    }
    if (xMin <= 0 && xMax >= 0) {
      const x0 = toPx(0);
      ctx2d.beginPath(); ctx2d.moveTo(x0, 0); ctx2d.lineTo(x0, h); ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#60a5fa';
    ctx2d.lineWidth = 2.2;
    ctx2d.beginPath();
    let drawing = false;
    for (const p of pts) {
      if (!p) { drawing = false; continue; }
      const px = toPx(p.x);
      const py = toPy(p.y);
      if (!drawing) { ctx2d.moveTo(px, py); drawing = true; }
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    return true;
  }

  function buildChatBodyMarkup(suggestions, initialQuery = '') {
    currentEffort = getSavedEffort();
    return `
      ${buildModelsPanelMarkup()}

      <div class="ai-activate-banner" id="ai-activate-banner" hidden>
        <span class="ai-activate-banner-text" id="ai-activate-banner-text">Modelo descargado (inactivo)</span>
        <div class="ai-activate-banner-actions">
          <button type="button" class="btn btn-primary btn-sm" id="btn-ai-quick-activate">▶ Activar</button>
          <button type="button" class="btn btn-glass btn-sm" id="btn-ai-dismiss-activate" aria-label="Ocultar aviso">✕</button>
        </div>
      </div>

      <div class="ai-chat-thread" id="ai-chat-thread" aria-live="polite">
        <div class="ai-chat-empty">
          <div class="ai-empty-star" aria-hidden="true">${buildStarLogoSvg('empty')}</div>
          <strong>¿Qué resolvemos hoy?</strong>
          <p>Escribe tu duda, adjunta una foto con <strong>📷</strong> o arma fórmulas con <strong>∑</strong>.</p>
          <div class="ai-suggestions-row" aria-label="Ejemplos de consulta rápida">
            ${suggestions.map((s) => `<button type="button" class="ai-suggestion-chip" data-ai-suggest="${escapeHtml(s)}">${escapeHtml(s)}</button>`).join('')}
          </div>
        </div>
      </div>

      <div class="ai-gemini-dock">
        <div class="ai-options-popover ai-popover-sheet" id="ai-options-popover" role="dialog" aria-label="Opciones de estilo y pensamiento" hidden>
          <div class="ai-opt-group">
            <span class="ai-opt-label">Estilo de respuesta</span>
            <div class="ai-mode-switch" role="group" aria-label="Modo de respuesta de MateTic AI">
              <button type="button" class="settings-seg-btn ${currentMode === 'structured' ? 'is-active' : ''}" data-ai-mode="structured" aria-pressed="${currentMode === 'structured'}">📐 Paso a paso</button>
              <button type="button" class="settings-seg-btn ${currentMode === 'conceptual' ? 'is-active' : ''}" data-ai-mode="conceptual" aria-pressed="${currentMode === 'conceptual'}">💡 Conceptual</button>
            </div>
          </div>
          <div class="ai-opt-group">
            <span class="ai-opt-label">Nivel de pensamiento</span>
            <div class="ai-effort-switch" role="group" aria-label="Nivel de pensamiento de MateTic AI">
              <button type="button" class="settings-seg-btn ${currentEffort === 'rapido' ? 'is-active' : ''}" data-ai-effort="rapido" aria-pressed="${currentEffort === 'rapido'}">⚡ Rápido</button>
              <button type="button" class="settings-seg-btn ${currentEffort === 'equilibrado' ? 'is-active' : ''}" data-ai-effort="equilibrado" aria-pressed="${currentEffort === 'equilibrado'}">⚖️ Equilibrado</button>
              <button type="button" class="settings-seg-btn ${currentEffort === 'profundo' ? 'is-active' : ''}" data-ai-effort="profundo" aria-pressed="${currentEffort === 'profundo'}">🧠 Profundo</button>
            </div>
          </div>
        </div>

        <section class="ai-math-composer-panel ai-math-sheet ai-popover-sheet" id="ai-math-composer-panel" aria-label="Teclado matemático para MateTic AI" hidden>
          <div class="ai-math-sheet-head">
            <div class="ai-math-kb-notice" id="ai-math-kb-notice">
              <strong>Editor visual:</strong> arma tu fórmula y toca <em>Usar en chat</em>.
            </div>
            <button type="button" class="btn btn-glass btn-sm" id="btn-ai-math-close" aria-label="Cerrar teclado matemático">✕</button>
          </div>
          <div class="ai-math-compose-row">
            <div class="ai-math-field-mount" id="ai-math-field-mount"></div>
            <div class="ai-math-inline-preview">
              <div class="ai-math-preview-visual" id="ai-math-preview-visual" hidden></div>
              <span class="ai-math-preview-label">Texto:</span>
              <code class="ai-math-preview-text" id="ai-math-preview-text">—</code>
            </div>
            <div class="ai-math-compose-btns">
              <button type="button" class="btn btn-primary btn-sm" id="btn-ai-math-insert">Usar en chat</button>
              <button type="button" class="btn btn-glass btn-sm" id="btn-ai-math-clear" title="Limpiar ecuación" aria-label="Limpiar ecuación">⌫</button>
            </div>
          </div>
          <div class="ai-math-visual-kb" id="ai-math-visual-kb"></div>
        </section>

        <form class="ai-composer-card" id="ai-assistant-form">
          <input type="file" id="ai-image-file-input" accept="image/*" hidden />
          <div class="ai-image-preview-chip" id="ai-image-preview-chip" hidden>
            <img id="ai-image-preview-thumb" alt="Vista previa adjunta" />
            <span class="ai-image-preview-status" id="ai-image-preview-status">🔍 Leyendo imagen…</span>
            <button type="button" class="btn btn-glass btn-sm" id="btn-ai-remove-image" aria-label="Quitar imagen">✕</button>
          </div>
          <textarea
            id="ai-assistant-input"
            rows="1"
            class="ws-input-control ai-assistant-input"
            placeholder="Pregunta a MateTic AI..."
            autocomplete="off"
            aria-label="Escribe tu consulta matemática para MateTic AI">${escapeHtml(initialQuery)}</textarea>
          <div class="ai-composer-bar">
            <div class="ai-composer-left">
              <button type="button" class="btn btn-outline btn-sm ai-math-kb-toggle" id="btn-ai-toggle-math-kb" aria-expanded="false" aria-controls="ai-math-composer-panel" title="Teclado matemático">
                ∑
              </button>
              <button type="button" class="btn btn-outline btn-sm ai-attach-img-btn" id="btn-ai-attach-image" title="Analizar imagen o foto" aria-label="Analizar imagen o foto">
                📷
              </button>
              <button type="button" class="ai-options-pill-btn" id="btn-ai-toggle-options" aria-expanded="false" aria-controls="ai-options-popover" title="Estilo y nivel de pensamiento">
                <span id="ai-options-pill-label">${escapeHtml(getOptionsPillLabel())}</span>
                <span aria-hidden="true">▾</span>
              </button>
            </div>
            <button type="submit" class="btn btn-primary ai-send-btn" id="btn-ai-send" title="Enviar consulta" aria-label="Enviar consulta">↑</button>
          </div>
        </form>
      </div>
    `;
  }

  function mountAiChatSurface(root, options = {}) {
    const ctx = options.ctx || { view: 'matetic-ai', cleanChat: true };
    const orch = ns.AIOrchestrator;
    const onClose = typeof options.onClose === 'function' ? options.onClose : () => {};

    const threadEl = root.querySelector('#ai-chat-thread');
    const inputEl = root.querySelector('#ai-assistant-input');
    const infoBox = root.querySelector('#ai-how-it-works-box');
    const infoToggleBtn = root.querySelector('#btn-ai-toggle-info');
    const modelsPanel = root.querySelector('#ai-models-panel');
    const modelsToggleBtn = root.querySelector('#btn-ai-toggle-models');
    const modelsListEl = root.querySelector('#ai-models-list');
    const modelsHwEl = root.querySelector('#ai-models-hw-line');
    const importGgufBtn = root.querySelector('#btn-ai-import-gguf');
    const platformNoticeHost = root.querySelector('#ai-platform-notice');
    const optionsPopover = root.querySelector('#ai-options-popover');
    const optionsToggleBtn = root.querySelector('#btn-ai-toggle-options');
    const optionsPillLabel = root.querySelector('#ai-options-pill-label');
    const mathToggleBtn = root.querySelector('#btn-ai-toggle-math-kb');
    const mathPanel = root.querySelector('#ai-math-composer-panel');
    const activateBanner = root.querySelector('#ai-activate-banner');
    const activateBannerText = root.querySelector('#ai-activate-banner-text');
    const quickActivateBtn = root.querySelector('#btn-ai-quick-activate');
    const dismissActivateBtn = root.querySelector('#btn-ai-dismiss-activate');
    const fileInput = root.querySelector('#ai-image-file-input');
    const attachImgBtn = root.querySelector('#btn-ai-attach-image');
    const imgChip = root.querySelector('#ai-image-preview-chip');
    const imgThumb = root.querySelector('#ai-image-preview-thumb');
    const imgStatus = root.querySelector('#ai-image-preview-status');
    const removeImgBtn = root.querySelector('#btn-ai-remove-image');

    let downloadState = { modelId: null, percent: 0, status: 'idle', downloadedBytes: 0, totalBytes: 0 };
    let unsubProgress = () => {};
    let isSubmitting = false;
    let activateCandidateId = null;
    let activateDismissed = false;
    let pendingImage = null; // { dataUrl, ocrText, ocrOk, analyzing }

    function autoSizeTextarea() {
      if (!inputEl) return;
      inputEl.style.height = 'auto';
      inputEl.style.height = `${Math.min(108, Math.max(36, inputEl.scrollHeight))}px`;
    }

    function syncModelPillLabel() {
      const lbl = root.querySelector('#ai-model-pill-label');
      if (lbl) lbl.textContent = getModelShortLabel();
    }

    function syncOptionsPillLabel() {
      if (optionsPillLabel) optionsPillLabel.textContent = getOptionsPillLabel();
    }

    function refreshPlatformNotice() {
      syncModelPillLabel();
      if (!platformNoticeHost) return;
      const tmp = document.createElement('div');
      tmp.innerHTML = buildPlatformNoticeMarkup();
      const next = tmp.firstElementChild;
      if (next) platformNoticeHost.innerHTML = next.innerHTML;
    }

    const popovers = [
      { key: 'models', panel: modelsPanel, trigger: modelsToggleBtn },
      { key: 'info', panel: infoBox, trigger: infoToggleBtn },
      { key: 'options', panel: optionsPopover, trigger: optionsToggleBtn },
      { key: 'math', panel: mathPanel, trigger: mathToggleBtn }
    ];

    function closeAllPopovers(exceptKey = null) {
      for (const p of popovers) {
        if (p.key === exceptKey) continue;
        if (p.panel && !p.panel.hidden) {
          p.panel.hidden = true;
          if (p.key === 'math') {
            try { ns.MathInput?.hideVirtualKeyboard?.(); } catch (_) {}
          }
        }
        p.trigger?.classList?.remove('is-active');
        p.trigger?.setAttribute?.('aria-expanded', 'false');
      }
    }

    function hasOpenPopover() {
      return popovers.some((p) => p.panel && !p.panel.hidden);
    }

    const onOutsidePointerDown = (ev) => {
      if (!hasOpenPopover()) return;
      const target = ev.target;
      if (!target) return;
      // No cerrar si el toque ocurre dentro de un teclado virtual MathLive flotante
      if (typeof target.closest === 'function' && target.closest('.ML__keyboard, .mat-mlk-toolbar')) return;
      for (const p of popovers) {
        if (!p.panel || p.panel.hidden) continue;
        if (p.panel.contains(target) || (p.trigger && p.trigger.contains(target))) {
          return;
        }
      }
      closeAllPopovers();
    };
    document.addEventListener('pointerdown', onOutsidePointerDown, true);

    async function refreshActivateBanner() {
      if (!activateBanner) return;
      const nativeLlm = ns.Native && ns.Native.LLM;
      const isNativeAvailable = Boolean(nativeLlm && typeof nativeLlm.isAvailable === 'function' && nativeLlm.isAvailable());
      if (!isNativeAvailable || activateDismissed || nativeLlm.isModelLoaded?.()) {
        activateBanner.hidden = true;
        return;
      }
      try {
        const caps = await nativeLlm.getCapabilities();
        if (caps.loadedModelId) {
          activateBanner.hidden = true;
          syncModelPillLabel();
          return;
        }
        const installedModels = Array.isArray(caps.models) ? caps.models.filter((m) => m.installed) : [];
        if (!installedModels.length) {
          activateBanner.hidden = true;
          return;
        }
        const prefId = getPrefs().aiPreferredModelId;
        const chosen = installedModels.find((m) => m.id === prefId) || installedModels[0];
        activateCandidateId = chosen.id;
        const catalog = (orch && Array.isArray(orch.MODEL_CATALOG)) ? orch.MODEL_CATALOG : [];
        const meta = catalog.find((c) => c.id === chosen.id) || chosen;
        if (activateBannerText) {
          activateBannerText.textContent = `${meta.name || chosen.name} descargado (inactivo)`;
        }
        activateBanner.hidden = false;
      } catch (_) {
        activateBanner.hidden = true;
      }
    }

    quickActivateBtn?.addEventListener('click', async () => {
      const nativeLlm = ns.Native && ns.Native.LLM;
      if (!nativeLlm || !activateCandidateId) return;
      ns.Haptics?.confirm?.();
      quickActivateBtn.disabled = true;
      quickActivateBtn.textContent = 'Cargando…';
      const effProfile = orch?.resolveEffortProfile ? orch.resolveEffortProfile(currentEffort) : { ctxSize: 2048, threads: 4 };
      const res = await nativeLlm.loadModel(activateCandidateId, { ctxSize: effProfile.ctxSize, threads: effProfile.threads });
      quickActivateBtn.disabled = false;
      quickActivateBtn.textContent = '▶ Activar';
      if (res && res.ok) {
        ns.Preferences?.setPreference?.('aiPreferredModelId', activateCandidateId);
        activateBanner.hidden = true;
        refreshPlatformNotice();
      }
    });

    dismissActivateBtn?.addEventListener('click', () => {
      activateDismissed = true;
      if (activateBanner) activateBanner.hidden = true;
    });

    async function renderModelsPanel() {
      if (!modelsListEl || !modelsHwEl) return;
      const nativeLlm = ns.Native && ns.Native.LLM;
      const isNativeAvailable = Boolean(nativeLlm && typeof nativeLlm.isAvailable === 'function' && nativeLlm.isAvailable());
      const catalog = (orch && Array.isArray(orch.MODEL_CATALOG)) ? orch.MODEL_CATALOG : [];

      if (importGgufBtn) importGgufBtn.hidden = !isNativeAvailable;
      const motorCardHtml = `
        <article class="ai-model-card ${!(nativeLlm && nativeLlm.isModelLoaded?.()) ? 'is-loaded' : ''}">
          <div class="ai-model-card-head">
            <div>
              <strong>⚡ Motor Matemático Instantáneo (0 MB)</strong>
              <div class="ai-model-badges">
                <span class="ai-meta-pill">Incluido · 0 MB</span>
                ${!(nativeLlm && nativeLlm.isModelLoaded?.()) ? '<span class="ai-status-dot-pill"><span class="ai-live-dot"></span>Activo</span>' : ''}
              </div>
            </div>
          </div>
          <p class="ai-model-desc"><strong>Para qué sirve:</strong> cálculo simbólico exacto (derivadas, integrales, límites, álgebra) y enciclopedia al instante.</p>
          ${nativeLlm && nativeLlm.isModelLoaded?.() ? '<div class="ai-model-actions"><button type="button" class="btn btn-outline btn-sm" id="btn-ai-use-deterministic">▶ Usar solo Motor Local</button></div>' : ''}
        </article>
        <article class="ai-model-card ${isNativeAvailable ? 'is-loaded' : ''}">
          <div class="ai-model-card-head">
            <div>
              <strong>👁️ Visión OCR MateTic (ML Kit Offline)</strong>
              <div class="ai-model-badges">
                <span class="ai-meta-pill">${isNativeAvailable ? 'Incluido en APK' : 'Solo APK Android'}</span>
              </div>
            </div>
          </div>
          <p class="ai-model-desc"><strong>Para qué sirve:</strong> analiza fotos de cuadernos, libros o capturas con <strong>📷</strong> para extraer ecuaciones y resolverlas sin internet.</p>
        </article>
      `;

      if (!isNativeAvailable) {
        modelsHwEl.textContent = 'Disponible en el APK Android (llama.cpp + ML Kit)';
        modelsListEl.innerHTML = motorCardHtml + catalog.map((m) => `
          <article class="ai-model-card">
            <div class="ai-model-card-head">
              <strong>${escapeHtml(m.name)}</strong>
              <span class="ai-meta-pill">${escapeHtml(m.approxSizeLabel)}</span>
            </div>
            <p class="ai-model-desc"><strong>Para qué sirve:</strong> ${escapeHtml(m.bestFor || m.description)}</p>
            <div class="ai-model-badges">
              <span class="ai-meta-pill">${escapeHtml(m.specialty || m.tierLabel)}</span>
              <span class="ai-meta-pill">Mín. ${m.minRamGb} GB RAM</span>
            </div>
          </article>
        `).join('');
        return;
      }

      const caps = await nativeLlm.getCapabilities();
      const freeLabel = caps.freeStorageBytes ? ` · Libre: ${formatBytesLabel(caps.freeStorageBytes)}` : '';
      modelsHwEl.textContent = `${caps.hardwareAccel || 'llama.cpp'} · RAM: ${caps.ramGb || '?'} GB · ${caps.cpuCores || '?'} núcleos${freeLabel}`;
      refreshPlatformNotice();

      const models = Array.isArray(caps.models) && caps.models.length ? caps.models : catalog;
      modelsListEl.innerHTML = motorCardHtml + models.map((m) => {
        const meta = catalog.find((c) => c.id === m.id) || m;
        const isDownloading = downloadState.modelId === m.id && downloadState.status === 'downloading';
        const isLoaded = Boolean(m.loaded || (caps.loadedModelId && caps.loadedModelId === m.id));
        const isInstalled = Boolean(m.installed);
        const sizeLbl = m.sizeBytes ? formatBytesLabel(m.sizeBytes) : (meta.approxSizeLabel || formatBytesLabel(m.expectedBytes));

        return `
          <article class="ai-model-card ${isLoaded ? 'is-loaded' : ''}">
            <div class="ai-model-card-head">
              <div>
                <strong>${escapeHtml(meta.name || m.name)}</strong>
                <div class="ai-model-badges">
                  <span class="ai-meta-pill">${escapeHtml(meta.specialty || meta.tierLabel || m.tierLabel || '')}</span>
                  <span class="ai-meta-pill">${escapeHtml(sizeLbl)}</span>
                  ${m.recommended ? '<span class="ai-meta-pill is-profile">★ Recomendado</span>' : ''}
                  ${isLoaded ? '<span class="ai-status-dot-pill"><span class="ai-live-dot"></span>Activo</span>' : ''}
                </div>
              </div>
            </div>
            <p class="ai-model-desc"><strong>Para qué sirve:</strong> ${escapeHtml(meta.bestFor || meta.description || '')}</p>
            ${isDownloading ? `
              <div class="ai-model-progress">
                <div class="progress-track"><div class="progress-fill" style="width:${downloadState.percent}%"></div></div>
                <span>Descargando ${downloadState.percent}% (${formatBytesLabel(downloadState.downloadedBytes)} / ${formatBytesLabel(downloadState.totalBytes)})</span>
              </div>
            ` : ''}
            <div class="ai-model-actions">
              ${isDownloading ? `
                <button type="button" class="btn btn-outline btn-sm" data-ai-model-cancel="${escapeHtml(m.id)}">✕ Cancelar</button>
              ` : isInstalled ? `
                ${isLoaded
                  ? `<button type="button" class="btn btn-outline btn-sm" data-ai-model-unload="${escapeHtml(m.id)}">⏹ Liberar RAM</button>`
                  : `<button type="button" class="btn btn-primary btn-sm" data-ai-model-load="${escapeHtml(m.id)}">▶ Activar</button>`
                }
                <button type="button" class="btn btn-glass btn-sm" data-ai-model-delete="${escapeHtml(m.id)}">🗑️ Borrar</button>
              ` : `
                <button type="button" class="btn btn-primary btn-sm" data-ai-model-install="${escapeHtml(m.id)}">⬇️ Instalar (${escapeHtml(sizeLbl)})</button>
              `}
            </div>
          </article>
        `;
      }).join('');

      modelsListEl.querySelector('#btn-ai-use-deterministic')?.addEventListener('click', async () => {
        ns.Haptics?.light?.();
        await nativeLlm.unloadModel();
        renderModelsPanel();
        refreshActivateBanner();
      });

      modelsListEl.querySelectorAll('[data-ai-model-install]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-ai-model-install');
          if (!id) return;
          ns.Haptics?.confirm?.();
          downloadState = { modelId: id, percent: 0, status: 'downloading', downloadedBytes: 0, totalBytes: 0 };
          renderModelsPanel();
          unsubProgress();
          unsubProgress = nativeLlm.onDownloadProgress((ev) => {
            if (!ev || ev.modelId !== id) return;
            downloadState = {
              modelId: id,
              percent: Number(ev.percent || 0),
              status: ev.status || 'downloading',
              downloadedBytes: Number(ev.downloadedBytes || 0),
              totalBytes: Number(ev.totalBytes || 0)
            };
            const fill = modelsListEl.querySelector('.ai-model-progress .progress-fill');
            const lbl = modelsListEl.querySelector('.ai-model-progress span');
            if (fill) fill.style.width = `${downloadState.percent}%`;
            if (lbl) lbl.textContent = `Descargando ${downloadState.percent}% (${formatBytesLabel(downloadState.downloadedBytes)} / ${formatBytesLabel(downloadState.totalBytes)})`;
          });
          const res = await nativeLlm.downloadModel(id);
          unsubProgress();
          downloadState = { modelId: null, percent: 0, status: 'idle', downloadedBytes: 0, totalBytes: 0 };
          if (res && res.ok) {
            const effProfile = orch?.resolveEffortProfile ? orch.resolveEffortProfile(currentEffort) : { ctxSize: 2048, threads: 4 };
            await nativeLlm.loadModel(id, { ctxSize: effProfile.ctxSize, threads: effProfile.threads });
            ns.Preferences?.setPreference?.('aiPreferredModelId', id);
          }
          renderModelsPanel();
          refreshActivateBanner();
        });
      });

      modelsListEl.querySelectorAll('[data-ai-model-cancel]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          ns.Haptics?.light?.();
          await nativeLlm.cancelDownload();
          downloadState = { modelId: null, percent: 0, status: 'idle', downloadedBytes: 0, totalBytes: 0 };
          renderModelsPanel();
        });
      });

      modelsListEl.querySelectorAll('[data-ai-model-load]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-ai-model-load');
          if (!id) return;
          btn.disabled = true;
          btn.textContent = 'Cargando…';
          ns.Haptics?.confirm?.();
          const effProfile = orch?.resolveEffortProfile ? orch.resolveEffortProfile(currentEffort) : { ctxSize: 2048, threads: 4 };
          await nativeLlm.loadModel(id, { ctxSize: effProfile.ctxSize, threads: effProfile.threads });
          ns.Preferences?.setPreference?.('aiPreferredModelId', id);
          renderModelsPanel();
          refreshActivateBanner();
        });
      });

      modelsListEl.querySelectorAll('[data-ai-model-unload]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          ns.Haptics?.light?.();
          await nativeLlm.unloadModel();
          activateDismissed = false;
          renderModelsPanel();
          refreshActivateBanner();
        });
      });

      modelsListEl.querySelectorAll('[data-ai-model-delete]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-ai-model-delete');
          if (!id) return;
          ns.Haptics?.light?.();
          await nativeLlm.deleteModel(id);
          renderModelsPanel();
          refreshActivateBanner();
        });
      });
    }

    importGgufBtn?.addEventListener('click', async () => {
      const nativeLlm = ns.Native && ns.Native.LLM;
      if (!nativeLlm || typeof nativeLlm.importLocalModel !== 'function') return;
      ns.Haptics?.confirm?.();
      importGgufBtn.disabled = true;
      importGgufBtn.textContent = 'Importando…';
      const res = await nativeLlm.importLocalModel();
      importGgufBtn.disabled = false;
      importGgufBtn.textContent = '📁 Elegir archivo .gguf';
      if (res && res.ok && res.modelId) {
        const effProfile = orch?.resolveEffortProfile ? orch.resolveEffortProfile(currentEffort) : { ctxSize: 2048, threads: 4 };
        await nativeLlm.loadModel(res.modelId, { ctxSize: effProfile.ctxSize, threads: effProfile.threads });
      }
      renderModelsPanel();
      refreshActivateBanner();
    });

    infoToggleBtn?.addEventListener('click', () => {
      if (!infoBox) return;
      ns.Haptics?.light?.();
      const willOpen = infoBox.hidden;
      closeAllPopovers(willOpen ? 'info' : null);
      infoBox.hidden = !willOpen;
      infoToggleBtn.classList.toggle('is-active', willOpen);
      infoToggleBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    root.querySelector('#btn-ai-welcome-accept')?.addEventListener('click', () => {
      ns.Haptics?.confirm?.();
      ns.Preferences?.setPreference?.('aiWelcomeSeen', true);
      closeAllPopovers();
    });

    modelsToggleBtn?.addEventListener('click', () => {
      if (!modelsPanel) return;
      ns.Haptics?.light?.();
      const willOpen = modelsPanel.hidden;
      closeAllPopovers(willOpen ? 'models' : null);
      modelsPanel.hidden = !willOpen;
      modelsToggleBtn.classList.toggle('is-active', willOpen);
      modelsToggleBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      if (willOpen) renderModelsPanel();
    });

    root.querySelector('#btn-ai-models-close')?.addEventListener('click', () => {
      closeAllPopovers();
    });

    optionsToggleBtn?.addEventListener('click', () => {
      if (!optionsPopover) return;
      ns.Haptics?.light?.();
      const willOpen = optionsPopover.hidden;
      closeAllPopovers(willOpen ? 'options' : null);
      optionsPopover.hidden = !willOpen;
      optionsToggleBtn.classList.toggle('is-active', willOpen);
      optionsToggleBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    root.querySelector('#btn-ai-open-legal')?.addEventListener('click', () => {
      closeAllPopovers();
      onClose();
      if (typeof ns.openTool === 'function') ns.openTool('legal');
    });

    root.querySelector('#btn-ai-open-promo')?.addEventListener('click', () => {
      closeAllPopovers();
      onClose();
      ns.MateticIaPromo?.openModal?.({ haptic: (k) => ns.Haptics?.[k]?.() });
    });

    root.querySelectorAll('[data-ai-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ns.Haptics?.light?.();
        currentMode = btn.getAttribute('data-ai-mode') || 'structured';
        root.querySelectorAll('[data-ai-mode]').forEach((b) => {
          const active = b.getAttribute('data-ai-mode') === currentMode;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        syncOptionsPillLabel();
      });
    });

    const syncEffortButtons = () => {
      root.querySelectorAll('[data-ai-effort]').forEach((b) => {
        const active = b.getAttribute('data-ai-effort') === currentEffort;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      syncOptionsPillLabel();
    };

    root.querySelectorAll('[data-ai-effort]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ns.Haptics?.light?.();
        currentEffort = btn.getAttribute('data-ai-effort') || 'equilibrado';
        ns.Preferences?.setPreference?.('aiEffort', currentEffort);
        syncEffortButtons();
      });
    });

    function clearPendingImage() {
      pendingImage = null;
      if (imgChip) imgChip.hidden = true;
      if (imgThumb) imgThumb.removeAttribute('src');
      if (fileInput) fileInput.value = '';
    }

    attachImgBtn?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      closeAllPopovers();
      fileInput?.click();
    });

    removeImgBtn?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      clearPendingImage();
    });

    fileInput?.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        const dataUrl = String(reader.result || '');
        if (!dataUrl) return;
        pendingImage = { dataUrl, ocrText: '', ocrOk: false, analyzing: true };
        if (imgThumb) imgThumb.src = dataUrl;
        if (imgStatus) imgStatus.textContent = '🔍 Leyendo imagen…';
        if (imgChip) imgChip.hidden = false;

        const nativeLlm = ns.Native && ns.Native.LLM;
        if (nativeLlm && typeof nativeLlm.analyzeImage === 'function') {
          const ocr = await nativeLlm.analyzeImage(dataUrl);
          if (!pendingImage || pendingImage.dataUrl !== dataUrl) return;
          pendingImage.analyzing = false;
          if (ocr && ocr.ok && ocr.extractedText) {
            pendingImage.ocrText = String(ocr.extractedText).trim();
            pendingImage.ocrOk = true;
            if (imgStatus) imgStatus.textContent = '✓ Ecuación/texto detectado';
          } else {
            pendingImage.ocrOk = false;
            if (imgStatus) {
              imgStatus.textContent = (ocr && ocr.reason === 'native-only')
                ? '📷 OCR offline disponible en APK Android'
                : 'Imagen adjunta (sin texto claro)';
            }
          }
        } else {
          pendingImage.analyzing = false;
          if (imgStatus) imgStatus.textContent = '📷 Imagen lista';
        }
      };
      reader.readAsDataURL(file);
    });

    function populateAssistantBubble(bubble, entry) {
      if (entry.blocked) {
        bubble.className = 'ai-chat-bubble is-assistant is-blocked';
        bubble.innerHTML = `
          <div class="ai-bubble-title">🛡️ Blindaje Solo-Matemáticas</div>
          <p class="ai-bubble-text">${escapeHtml(entry.content || 'Solo puedo responder consultas matemáticas.')}</p>
        `;
        return;
      }
      bubble.className = 'ai-chat-bubble is-assistant';
      const steps = Array.isArray(entry.steps) ? entry.steps : [];
      const toolSug = entry.toolSug;
      const toolLabels = {
        graficador: '📈 Graficador',
        solucionador: '🧭 Solucionador',
        calculadora: '🧮 Calculadora',
        formularios: '📄 Formularios',
        'practica-diaria': '⚡ Práctica Diaria'
      };
      const heading = entry.cannotSolveDirectly
        ? `ℹ️ Alcance · ${escapeHtml(entry.topicLabel || 'Matemáticas')}`
        : `✨ ${escapeHtml(entry.topicLabel || 'MateTic AI')}`;
      bubble.innerHTML = `
        <div class="ai-bubble-title">${heading}</div>
        <div class="ai-bubble-text">${renderRichParagraphs(entry.content || '')}</div>
        ${steps.length ? `<ol class="ai-bubble-steps">${steps.map((st) => `<li>${renderRich(st)}</li>`).join('')}</ol>` : ''}
        ${entry.graphExpr ? `
          <div class="ai-inline-graph-box">
            <canvas class="ai-inline-graph" width="320" height="132" aria-label="Gráfica de ${escapeHtml(entry.graphExpr)}"></canvas>
            <span class="ai-inline-graph-cap">📈 Vista previa: <code>${escapeHtml(entry.graphExpr)}</code></span>
          </div>
        ` : ''}
        <div class="ai-bubble-actions">
          <button type="button" class="ai-msg-action-btn" data-ai-copy-msg="true">📋 Copiar</button>
          ${entry.sourceQuery ? '<button type="button" class="ai-msg-action-btn" data-ai-deepen-msg="true">🧠 Profundizar</button>' : ''}
          ${toolSug && toolLabels[toolSug] && typeof ns.openTool === 'function' ? `
            <button type="button" class="ai-msg-action-btn" data-ai-jump-tool="${escapeHtml(toolSug)}">${toolLabels[toolSug]}</button>
          ` : ''}
        </div>
      `;

      if (entry.graphExpr) {
        const cvs = bubble.querySelector('.ai-inline-graph');
        if (!drawInlineGraph(cvs, entry.graphExpr)) {
          bubble.querySelector('.ai-inline-graph-box')?.remove();
        }
      }

      bubble.querySelector('[data-ai-copy-msg]')?.addEventListener('click', (ev) => {
        const btn = ev.currentTarget;
        const plain = [entry.content, ...steps].filter(Boolean).join('\n');
        try { navigator.clipboard?.writeText?.(plain); } catch (_) {}
        ns.Haptics?.light?.();
        btn.textContent = '✓ Copiado';
        setTimeout(() => { btn.textContent = '📋 Copiar'; }, 1600);
      });

      bubble.querySelector('[data-ai-deepen-msg]')?.addEventListener('click', () => {
        if (!entry.sourceQuery || isSubmitting) return;
        currentEffort = 'profundo';
        ns.Preferences?.setPreference?.('aiEffort', 'profundo');
        syncEffortButtons();
        submitQuery(entry.sourceQuery, { overrideEffort: 'profundo', repeatImage: entry.sourceImage || null });
      });

      bubble.querySelector('[data-ai-jump-tool]')?.addEventListener('click', (ev) => {
        const tId = ev.currentTarget.getAttribute('data-ai-jump-tool');
        onClose();
        ns.openTool?.(tId, entry.graphExpr || null);
      });
    }

    function appendBubble(entry) {
      if (!threadEl) return null;
      const emptyEl = threadEl.querySelector('.ai-chat-empty');
      if (emptyEl) emptyEl.remove();

      if (entry.role === 'user') {
        const wrap = document.createElement('div');
        wrap.className = 'ai-user-msg-wrap';
        const displayLabel = entry.displayText || entry.content;
        wrap.innerHTML = `
          ${entry.imageDataUrl ? `<img class="ai-user-msg-img" src="${entry.imageDataUrl}" alt="Imagen enviada" />` : ''}
          <div class="ai-chat-bubble is-user">${escapeHtml(displayLabel)}</div>
          <div class="ai-user-actions">
            <button type="button" class="ai-user-action-btn" data-ai-copy-user="true">📋 Copiar</button>
            <button type="button" class="ai-user-action-btn" data-ai-repeat-user="true">↻ Repetir</button>
            <button type="button" class="ai-user-action-btn" data-ai-edit-user="true">✎ Editar</button>
          </div>
        `;
        wrap.querySelector('[data-ai-copy-user]')?.addEventListener('click', (ev) => {
          const btn = ev.currentTarget;
          try { navigator.clipboard?.writeText?.(displayLabel); } catch (_) {}
          ns.Haptics?.light?.();
          btn.textContent = '✓ Copiado';
          setTimeout(() => { btn.textContent = '📋 Copiar'; }, 1500);
        });
        wrap.querySelector('[data-ai-repeat-user]')?.addEventListener('click', () => {
          if (isSubmitting) return;
          ns.Haptics?.confirm?.();
          submitQuery(entry.content, { repeatImage: entry.imageDataUrl ? { dataUrl: entry.imageDataUrl, ocrText: entry.ocrText || '' } : null, displayText: displayLabel });
        });
        wrap.querySelector('[data-ai-edit-user]')?.addEventListener('click', () => {
          if (!inputEl) return;
          ns.Haptics?.light?.();
          inputEl.value = displayLabel;
          autoSizeTextarea();
          inputEl.focus();
        });
        threadEl.appendChild(wrap);
        threadEl.scrollTop = threadEl.scrollHeight;
        return wrap;
      }

      const bubble = document.createElement('div');
      populateAssistantBubble(bubble, entry);
      threadEl.appendChild(bubble);
      threadEl.scrollTop = threadEl.scrollHeight;
      return bubble;
    }

    if (chatHistory.length > 0) {
      chatHistory.forEach((item) => appendBubble(item));
    }

    async function submitQuery(rawQuery, opts = {}) {
      if (!threadEl || isSubmitting) return;
      closeAllPopovers();

      const imgSnapshot = opts.repeatImage || (pendingImage ? {
        dataUrl: pendingImage.dataUrl,
        ocrText: pendingImage.ocrText || '',
        ocrOk: pendingImage.ocrOk
      } : null);

      const userTyped = String(rawQuery || '').trim();
      let effectiveQuery = userTyped;
      let displayText = opts.displayText || userTyped;

      if (imgSnapshot) {
        if (imgSnapshot.ocrText) {
          effectiveQuery = userTyped
            ? `${userTyped}\n\nContenido extraído de la imagen:\n${imgSnapshot.ocrText}`
            : `Analiza y resuelve el problema matemático de esta imagen:\n${imgSnapshot.ocrText}`;
          if (!displayText) displayText = `📷 Imagen: ${imgSnapshot.ocrText}`;
        } else if (!userTyped) {
          appendBubble({
            role: 'assistant',
            blocked: true,
            content: 'No se pudo extraer texto legible de la imagen (asegúrate de usar el APK Android con buena iluminación o escribe la ecuación usando ∑).'
          });
          clearPendingImage();
          return;
        }
      }

      const q = String(effectiveQuery || '').trim();
      if (!q) return;

      clearPendingImage();
      autoSizeTextarea();
      isSubmitting = true;

      const userEntry = {
        role: 'user',
        content: q,
        displayText: displayText || q,
        imageDataUrl: imgSnapshot ? imgSnapshot.dataUrl : null,
        ocrText: imgSnapshot ? imgSnapshot.ocrText : ''
      };
      appendBubble(userEntry);

      const thinkingBubble = document.createElement('div');
      thinkingBubble.className = 'ai-chat-bubble is-assistant is-thinking';
      thinkingBubble.innerHTML = `
        <div class="ai-thinking-row">
          <span class="ai-thinking-dots" aria-hidden="true"><span></span><span></span><span></span></span>
          <span>Pensando (${escapeHtml(opts.overrideEffort || currentEffort)})…</span>
        </div>
        <div class="ai-bubble-text ai-stream-live"></div>
      `;
      threadEl.appendChild(thinkingBubble);
      threadEl.scrollTop = threadEl.scrollHeight;
      const streamLiveEl = thinkingBubble.querySelector('.ai-stream-live');

      let res;
      try {
        if (orch && typeof orch.ask === 'function') {
          res = await orch.ask({
            query: q,
            mode: currentMode,
            effort: opts.overrideEffort || currentEffort,
            context: ctx,
            history: chatHistory.map((h) => ({ role: h.role, content: h.content })),
            onStreamChunk: (partialText) => {
              if (!streamLiveEl || !partialText) return;
              streamLiveEl.innerHTML = renderRichParagraphs(partialText);
              threadEl.scrollTop = threadEl.scrollHeight;
            }
          });
        } else {
          res = { ok: false, blocked: true, message: 'Orquestador MateTic AI no disponible en este momento.' };
        }
      } finally {
        isSubmitting = false;
      }

      if (!res || !res.ok || res.blocked) {
        populateAssistantBubble(thinkingBubble, {
          role: 'assistant',
          blocked: true,
          content: (res && res.message) || 'Solo puedo responder consultas matemáticas.'
        });
        threadEl.scrollTop = threadEl.scrollHeight;
        return;
      }

      const aiEntry = {
        role: 'assistant',
        blocked: false,
        content: res.answerText || '',
        steps: (res.structured && Array.isArray(res.structured.pasos)) ? res.structured.pasos : [],
        toolSug: res.structured && res.structured.sugerencia_herramienta,
        topicLabel: (res.structured && res.structured.tema_relacionado) || 'Matemáticas',
        graphExpr: res.graphExpr || null,
        sourceQuery: q,
        sourceImage: imgSnapshot,
        cannotSolveDirectly: Boolean(res.cannotSolveDirectly)
      };
      chatHistory.push(userEntry, aiEntry);
      if (chatHistory.length > 8) chatHistory = chatHistory.slice(-8);
      populateAssistantBubble(thinkingBubble, aiEntry);
      threadEl.scrollTop = threadEl.scrollHeight;
    }

    root.querySelectorAll('[data-ai-suggest]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const q = chip.getAttribute('data-ai-suggest') || '';
        if (inputEl) inputEl.value = '';
        submitQuery(q);
      });
    });

    inputEl?.addEventListener('input', autoSizeTextarea);
    inputEl?.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' && !ev.shiftKey && window.innerWidth > 720) {
        ev.preventDefault();
        root.querySelector('#ai-assistant-form')?.dispatchEvent(new Event('submit', { cancelable: true }));
      }
    });

    root.querySelector('#ai-assistant-form')?.addEventListener('submit', (ev) => {
      ev.preventDefault();
      if (!inputEl) return;
      const val = inputEl.value;
      inputEl.value = '';
      autoSizeTextarea();
      submitQuery(val);
    });

    root.querySelector('#btn-ai-clear-chat')?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      closeAllPopovers();
      chatHistory = [];
      clearPendingImage();
      if (threadEl) {
        threadEl.innerHTML = `
          <div class="ai-chat-empty">
            <div class="ai-empty-star" aria-hidden="true">${buildStarLogoSvg('empty')}</div>
            <strong>Conversación reiniciada</strong>
            <p>Escribe una nueva duda, adjunta una imagen con <strong>📷</strong> o toca <strong>∑</strong>.</p>
          </div>
        `;
      }
    });

    const mathMount = root.querySelector('#ai-math-field-mount');
    const mathPreviewVisual = root.querySelector('#ai-math-preview-visual');
    const mathPreviewText = root.querySelector('#ai-math-preview-text');
    const mathKbContainer = root.querySelector('#ai-math-visual-kb');
    let mathCtrl = null;
    let mathPanelInitialized = false;

    function updateMathComposerPreview(casVal, meta = {}) {
      const cleanCas = String(casVal || '').trim();
      if (mathPreviewText) mathPreviewText.textContent = cleanCas || '—';
      if (mathPreviewVisual) {
        if (!cleanCas) {
          mathPreviewVisual.innerHTML = '';
        } else {
          const tex = meta.latex || (ns.MathInput?.casStringToLatex ? ns.MathInput.casStringToLatex(cleanCas) : cleanCas);
          mathPreviewVisual.innerHTML = ns.MathRenderer?.renderMath ? ns.MathRenderer.renderMath(tex, false) : tex;
        }
      }
    }

    function ensureMathComposerReady() {
      if (mathPanelInitialized) return;
      mathPanelInitialized = true;
      if (mathMount && ns.MathInput && typeof ns.MathInput.createMathFieldController === 'function') {
        mathCtrl = ns.MathInput.createMathFieldController(mathMount, {
          placeholder: 'Ej. x^3 + 2x',
          ariaLabel: 'Editor visual de ecuaciones para MateTic AI',
          onChange: (casVal, meta) => updateMathComposerPreview(casVal, meta),
          onEnter: () => root.querySelector('#btn-ai-math-insert')?.click()
        });
      }
      if (mathKbContainer && ns.MathInput && typeof ns.MathInput.renderVisualKeyboard === 'function') {
        ns.MathInput.renderVisualKeyboard(mathKbContainer, () => mathCtrl, { compact: true });
      }
    }

    mathToggleBtn?.addEventListener('click', () => {
      if (!mathPanel) return;
      ns.Haptics?.light?.();
      const willOpen = mathPanel.hidden;
      closeAllPopovers(willOpen ? 'math' : null);
      mathPanel.hidden = !willOpen;
      mathToggleBtn.classList.toggle('is-active', willOpen);
      mathToggleBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      if (willOpen) {
        ensureMathComposerReady();
        setTimeout(() => { try { mathCtrl?.focus?.(); } catch (_) {} }, 30);
      } else {
        try { ns.MathInput?.hideVirtualKeyboard?.(); } catch (_) {}
      }
    });

    root.querySelector('#btn-ai-math-close')?.addEventListener('click', () => {
      closeAllPopovers();
    });

    root.querySelector('#btn-ai-math-insert')?.addEventListener('click', () => {
      const casVal = mathCtrl ? String(mathCtrl.getCasValue() || '').trim() : '';
      if (!casVal || !inputEl) return;
      ns.Haptics?.confirm?.();
      const cur = String(inputEl.value || '').trim();
      inputEl.value = cur ? `${cur} ${casVal}` : casVal;
      autoSizeTextarea();
      if (mathCtrl && typeof mathCtrl.clear === 'function') mathCtrl.clear();
      updateMathComposerPreview('');
      closeAllPopovers();
      inputEl.focus();
    });

    root.querySelector('#btn-ai-math-clear')?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      if (mathCtrl && typeof mathCtrl.clear === 'function') mathCtrl.clear();
      updateMathComposerPreview('');
    });

    refreshActivateBanner();

    return {
      inputEl,
      submitQuery,
      hasOpenPopover,
      closeAllPopovers,
      cleanup: () => {
        unsubProgress();
        document.removeEventListener('pointerdown', onOutsidePointerDown, true);
      }
    };
  }

  function close() {
    if (typeof activeCleanup === 'function') {
      const fn = activeCleanup;
      activeCleanup = null;
      fn();
    }
  }

  function open(contextOverrides = {}) {
    if (typeof document === 'undefined' || !document.body) return null;
    if (isExamLockdownActive()) return null;
    close();
    chatHistory = [];

    const ctx = { view: 'matetic-ai', cleanChat: true };
    const previouslyFocused = document.activeElement || null;
    const savedScrollY = typeof window !== 'undefined' && typeof window.scrollY === 'number' ? window.scrollY : 0;
    const prevBodyTop = document.body.style ? document.body.style.top : '';
    const suggestions = getSuggestedPrompts();
    const initialQuery = typeof contextOverrides.initialQuery === 'string' ? contextOverrides.initialQuery : '';

    const modal = document.createElement('div');
    modal.id = 'matetic-ai-assistant-modal';
    modal.className = 'matetic-ia-modal matetic-ai-assistant-modal no-print';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'matetic-ai-assistant-title');

    modal.innerHTML = `
      <div class="matetic-ia-window matetic-ai-assistant-window">
        <div class="ai-assistant-header ai-gemini-topbar">
          <div class="ai-assistant-title-wrap">
            <span class="ai-assistant-star-badge" aria-hidden="true">${buildStarLogoSvg('modal')}</span>
            <button type="button" class="ai-model-pill-btn" id="btn-ai-toggle-models" aria-expanded="false" aria-controls="ai-models-panel" title="Cambiar o instalar modelo">
              <span class="ai-live-dot" aria-hidden="true"></span>
              <span class="ai-topbar-brand" id="matetic-ai-assistant-title">MateTic AI</span>
              <span class="ai-topbar-sep" aria-hidden="true">·</span>
              <span id="ai-model-pill-label">${escapeHtml(getModelShortLabel())}</span>
              <span aria-hidden="true">▾</span>
            </button>
          </div>
          <div class="ai-header-actions">
            <button type="button" class="btn btn-outline btn-sm ai-icon-btn" id="btn-ai-clear-chat" title="Nuevo chat limpio" aria-label="Nuevo chat limpio">✎</button>
            <button type="button" class="btn btn-outline btn-sm ai-icon-btn" id="btn-ai-toggle-info" aria-expanded="${!getPrefs().aiWelcomeSeen ? 'true' : 'false'}" aria-controls="ai-how-it-works-box" title="Cómo funciona MateTic AI">ℹ️</button>
            <button type="button" class="btn btn-glass btn-sm ai-icon-btn" id="btn-ai-assistant-close" aria-label="Cerrar MateTic AI">✕</button>
          </div>
        </div>

        ${buildWelcomeGuideMarkup()}
        ${buildChatBodyMarkup(suggestions, initialQuery)}
      </div>
    `;

    document.body.appendChild(modal);
    document.documentElement?.classList?.add('has-open-overlay');
    document.body.classList?.add('tv-lightbox-open');
    if (document.body.style) document.body.style.top = `-${savedScrollY}px`;

    const surface = mountAiChatSurface(modal, { ctx, onClose: close });

    const onKeyDown = (ev) => {
      if (ev && ev.key === 'Escape') {
        ev.preventDefault?.();
        if (surface.hasOpenPopover?.()) {
          surface.closeAllPopovers?.();
        } else {
          close();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);

    activeCleanup = () => {
      surface.cleanup?.();
      document.removeEventListener('keydown', onKeyDown);
      try { ns.MathInput?.hideVirtualKeyboard?.(); } catch (_) {}
      modal.remove();
      document.documentElement?.classList?.remove('has-open-overlay');
      document.body.classList?.remove('tv-lightbox-open');
      if (document.body.style) document.body.style.top = prevBodyTop || '';
      if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
        try { window.scrollTo({ top: savedScrollY, behavior: 'auto' }); } catch (_) { window.scrollTo(0, savedScrollY); }
      }
      try { previouslyFocused?.focus?.(); } catch (_) {}
    };

    modal.addEventListener('click', (ev) => {
      if (ev.target === modal) {
        ns.Haptics?.light?.();
        close();
      }
    });
    modal.querySelector('#btn-ai-assistant-close')?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      close();
    });

    const winEl = modal.querySelector('.matetic-ai-assistant-window');
    if (winEl) winEl.scrollTop = 0;
    modal.scrollTop = 0;
    return modal;
  }

  function renderAiStudioView(container, presetExpr = null) {
    if (!container) return;
    close();
    chatHistory = [];
    const ctx = { view: 'matetic-ai', cleanChat: true };
    const suggestions = getSuggestedPrompts();
    const initialQuery = typeof presetExpr === 'string' ? presetExpr : '';

    container.innerHTML = `
      <section class="ai-studio-shell">
        <header class="ai-assistant-header ai-gemini-topbar">
          <div class="ai-assistant-title-wrap">
            <span class="ai-assistant-star-badge is-studio" aria-hidden="true">${buildStarLogoSvg('studio')}</span>
            <button type="button" class="ai-model-pill-btn" id="btn-ai-toggle-models" aria-expanded="false" aria-controls="ai-models-panel" title="Cambiar o instalar modelo">
              <span class="ai-live-dot" aria-hidden="true"></span>
              <span class="ai-topbar-brand">MateTic AI</span>
              <span class="ai-topbar-sep" aria-hidden="true">·</span>
              <span id="ai-model-pill-label">${escapeHtml(getModelShortLabel())}</span>
              <span aria-hidden="true">▾</span>
            </button>
          </div>
          <div class="ai-header-actions">
            <button type="button" class="btn btn-outline btn-sm ai-icon-btn" id="btn-ai-clear-chat" title="Nuevo chat limpio" aria-label="Nuevo chat limpio">✎</button>
            <button type="button" class="btn btn-outline btn-sm ai-icon-btn" id="btn-ai-toggle-info" aria-expanded="${!getPrefs().aiWelcomeSeen ? 'true' : 'false'}" aria-controls="ai-how-it-works-box" title="Cómo funciona MateTic AI">ℹ️</button>
          </div>
        </header>
        ${buildWelcomeGuideMarkup()}
        <section class="ai-studio-workspace">
          ${buildChatBodyMarkup(suggestions, initialQuery)}
        </section>
      </section>
    `;

    const surface = mountAiChatSurface(container, { ctx });
    activeCleanup = () => {
      surface.cleanup?.();
    };
  }

  function bindTriggers() {
    if (typeof document === 'undefined' || document.__mtAiUiBound) return false;
    document.__mtAiUiBound = true;
    document.addEventListener('click', (ev) => {
      const aiTrigger = ev.target && typeof ev.target.closest === 'function'
        ? ev.target.closest('[data-open-matetic-ai]')
        : null;
      if (!aiTrigger) return;
      if (isExamLockdownActive()) return;
      ns.Haptics?.confirm?.();
      open({});
    });
    return true;
  }

  ns.AIAssistantUI = {
    open,
    close,
    renderAiStudioView,
    bindTriggers
  };
})(window.MatInteractiva);
