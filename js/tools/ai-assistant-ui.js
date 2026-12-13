/* ==========================================================================
   MATETIC AI - Interfaz Universal del Asistente Matemático Local
   Archivo: js/tools/ai-assistant-ui.js
   Vista dedicada desde barra lateral y modal rápido flotante, conectados a
   ns.AIOrchestrator y ns.AIDomainGuard, sin botones repetitivos y con chat amplio.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const NOTICE_DISMISSED_KEY = 'matetic_ai_notice_seen_v1';
  let activeCleanup = null;
  let chatHistory = [];
  let currentMode = 'structured';

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderRich(text) {
    if (ns.MathRenderer && typeof ns.MathRenderer.formatRichText === 'function') {
      return ns.MathRenderer.formatRichText(String(text || ''));
    }
    return escapeHtml(text);
  }

  function markNoticeSeen(collapsed) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        if (collapsed) window.localStorage.setItem(NOTICE_DISMISSED_KEY, '1');
        else window.localStorage.removeItem(NOTICE_DISMISSED_KEY);
      }
    } catch (_) {}
  }

  function isExamLockdownActive() {
    return Boolean(typeof document !== 'undefined' && document.body && document.body.classList.contains('exam-lockdown-active'));
  }

  function resolveCurrentContext(overrides = {}) {
    const appState = (ns.App && typeof ns.App.getState === 'function' ? ns.App.getState() : null) || ns.__appState || {};
    const builder = ns.AIContextBuilder;
    if (builder && typeof builder.extractActiveContext === 'function') {
      return builder.extractActiveContext(appState, overrides);
    }
    return Object.assign({ view: 'dashboard', subjectName: '', topicTitle: '' }, overrides);
  }

  function getSuggestedPrompts(ctx) {
    if (ctx && ctx.topicTitle) {
      return [
        `Explícame la idea clave de ${ctx.topicTitle}`,
        `¿Cuáles son los errores más comunes en ${ctx.topicTitle}?`,
        'Calcula la derivada de x^3 + 2x paso a paso'
      ];
    }
    return [
      'Calcula la derivada de x^3 + 2x',
      'Factoriza x^2 - 9 paso a paso',
      'Evalúa (3^2 + 4^2)^(1/2)'
    ];
  }

  function buildHowItWorksMarkup(backendName) {
    return `
      <div class="ai-how-it-works-box" id="ai-how-it-works-box" hidden>
        <div class="ai-how-it-works-head">
          <strong>¿Cómo funciona MateTic AI? (Aviso importante)</strong>
        </div>
        <div class="ai-how-it-works-body">
          <ul>
            <li><strong>Qué puede resolver hoy:</strong> derivadas simbólicas paso a paso, factorizaciones, ecuaciones lineales y cuadráticas, cálculos numéricos y dudas conceptuales de los 54 temas.</li>
            <li><strong>Qué aún no resuelve directamente:</strong> integrales simbólicas complejas, ecuaciones diferenciales completas, matrices paso a paso ni problemas redactados abiertos (si lo pides, te lo dirá claramente y te sugerirá la herramienta ideal).</li>
            <li><strong>Motor local y privado:</strong> procesa todo en tu dispositivo (${escapeHtml(backendName)}) y entiende texto natural como “derivada de x a la 5”. Un modelo de IA generativa (Qwen) aún no está incluido.</li>
          </ul>
          <div class="ai-how-it-works-links">
            <button type="button" class="btn btn-outline btn-sm" id="btn-ai-open-legal">⚖️ Ver Aviso Legal</button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-ai-open-promo">☕ Apoyar MateTic AI</button>
          </div>
        </div>
      </div>
    `;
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

  function buildPlatformNoticeMarkup() {
    const native = Boolean(ns.Native && typeof ns.Native.isNative === 'function' && ns.Native.isNative());
    const llm = Boolean(ns.Native && ns.Native.LLM && typeof ns.Native.LLM.isAvailable === 'function' && ns.Native.LLM.isAvailable());
    const ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
    const isIos = /iphone|ipad|ipod/i.test(ua) || (ns.Native && typeof ns.Native.getPlatform === 'function' && ns.Native.getPlatform() === 'ios');
    if (native && llm) return '';
    let text;
    if (native) {
      text = '<strong>App instalada:</strong> el tutor matemático funciona 100 % sin conexión en tu dispositivo. El modelo de IA generativa (Qwen) todavía no viene incluido en esta versión.';
    } else if (isIos) {
      text = '<strong>Aviso para iPhone/iPad:</strong> la IA completa funciona instalando la app en el dispositivo y aún no existe versión de MateTic para iPhone. Aquí solo está disponible el tutor matemático básico (derivadas, factorización, ecuaciones y cálculo).';
    } else {
      text = '<strong>Versión web:</strong> la IA completa funciona instalando la app de MateTic en tu dispositivo (Android); una página web no puede ejecutar el modelo en tu equipo. Aquí solo está disponible el tutor matemático básico (derivadas, factorización, ecuaciones y cálculo).';
    }
    return `<div class="ai-platform-notice" id="ai-platform-notice" role="note">ℹ️ ${text}</div>`;
  }

  function buildChatBodyMarkup(suggestions, initialQuery = '') {
    return `
      ${buildPlatformNoticeMarkup()}
      <div class="ai-toolbar-row">
        <div class="ai-mode-switch" role="group" aria-label="Modo de respuesta de MateTic AI">
          <button type="button" class="settings-seg-btn ${currentMode === 'structured' ? 'is-active' : ''}" data-ai-mode="structured" aria-pressed="${currentMode === 'structured'}">📐 Paso a paso</button>
          <button type="button" class="settings-seg-btn ${currentMode === 'conceptual' ? 'is-active' : ''}" data-ai-mode="conceptual" aria-pressed="${currentMode === 'conceptual'}">💡 Conceptual</button>
        </div>
      </div>

      <div class="ai-chat-thread" id="ai-chat-thread" aria-live="polite">
        <div class="ai-chat-empty">
          <div class="ai-empty-icon" aria-hidden="true">∫π</div>
          <strong>¿Qué problema matemático resolvemos hoy?</strong>
          <p>Escribe tu duda abajo o toca <strong>∑</strong> para armar ecuaciones con vista previa.</p>
          <div class="ai-suggestions-row" aria-label="Ejemplos de consulta rápida">
            ${suggestions.map((s) => `<button type="button" class="ai-suggestion-chip" data-ai-suggest="${escapeHtml(s)}">${escapeHtml(s)}</button>`).join('')}
          </div>
        </div>
      </div>

      <section class="ai-math-composer-panel" id="ai-math-composer-panel" aria-label="Teclado matemático para MateTic AI" hidden>
        <div class="ai-math-kb-notice" id="ai-math-kb-notice">
          <strong>Vista previa visual:</strong> al pulsar <em>Usar en chat</em>, tu ecuación se convierte al texto claro que entiende MateTic AI.
        </div>
        <div class="ai-math-compose-row">
          <div class="ai-math-field-mount" id="ai-math-field-mount"></div>
          <div class="ai-math-inline-preview">
            <div class="ai-math-preview-visual" id="ai-math-preview-visual" hidden></div>
            <span class="ai-math-preview-label">Texto para IA:</span>
            <code class="ai-math-preview-text" id="ai-math-preview-text">—</code>
          </div>
          <div class="ai-math-compose-btns">
            <button type="button" class="btn btn-primary btn-sm" id="btn-ai-math-insert">Usar en chat</button>
            <button type="button" class="btn btn-glass btn-sm" id="btn-ai-math-clear" title="Limpiar ecuación" aria-label="Limpiar ecuación">⌫</button>
          </div>
        </div>
        <div class="ai-math-visual-kb" id="ai-math-visual-kb"></div>
      </section>

      <form class="ai-input-form" id="ai-assistant-form">
        <button type="button" class="btn btn-outline btn-sm ai-math-kb-toggle" id="btn-ai-toggle-math-kb" aria-expanded="false" aria-controls="ai-math-composer-panel" title="Abrir teclado matemático">
          ∑
        </button>
        <input
          type="text"
          id="ai-assistant-input"
          class="ws-input-control ai-assistant-input"
          value="${escapeHtml(initialQuery)}"
          placeholder="Ej. Calcula la derivada de x^3 + 2x..."
          autocomplete="off"
          aria-label="Escribe tu consulta matemática para MateTic AI" />
        <button type="submit" class="btn btn-primary ai-send-btn" id="btn-ai-send">Enviar →</button>
      </form>
    `;
  }

  function mountAiChatSurface(root, options = {}) {
    const ctx = options.ctx || resolveCurrentContext();
    const orch = ns.AIOrchestrator;
    const onClose = typeof options.onClose === 'function' ? options.onClose : () => {};

    const threadEl = root.querySelector('#ai-chat-thread');
    const inputEl = root.querySelector('#ai-assistant-input');
    const infoBox = root.querySelector('#ai-how-it-works-box');
    const infoToggleBtn = root.querySelector('#btn-ai-toggle-info');

    infoToggleBtn?.addEventListener('click', () => {
      if (!infoBox) return;
      ns.Haptics?.light?.();
      const willOpen = infoBox.hidden;
      infoBox.hidden = !willOpen;
      infoToggleBtn.classList.toggle('is-active', willOpen);
      infoToggleBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      markNoticeSeen(!willOpen);
    });

    root.querySelector('#btn-ai-open-legal')?.addEventListener('click', () => {
      onClose();
      if (typeof ns.openTool === 'function') ns.openTool('legal');
    });

    root.querySelector('#btn-ai-open-promo')?.addEventListener('click', () => {
      onClose();
      ns.MateticIaPromo?.openModal?.({ haptic: (k) => ns.Haptics?.[k]?.() });
    });

    root.querySelectorAll('[data-ai-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentMode = btn.getAttribute('data-ai-mode') || 'structured';
        root.querySelectorAll('[data-ai-mode]').forEach((b) => {
          const active = b.getAttribute('data-ai-mode') === currentMode;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      });
    });

    function appendBubble(entry) {
      if (!threadEl) return;
      const emptyEl = threadEl.querySelector('.ai-chat-empty');
      if (emptyEl) emptyEl.remove();

      const bubble = document.createElement('div');
      if (entry.role === 'user') {
        bubble.className = 'ai-chat-bubble is-user';
        bubble.textContent = entry.content;
      } else {
        bubble.className = `ai-chat-bubble is-assistant ${entry.blocked ? 'is-blocked' : ''}`;
        if (entry.blocked) {
          bubble.innerHTML = `
            <div class="ai-bubble-title">🛡️ Blindaje Solo-Matemáticas</div>
            <p class="ai-bubble-text">${escapeHtml(entry.content || 'Solo puedo responder consultas matemáticas.')}</p>
          `;
        } else {
          const steps = Array.isArray(entry.steps) ? entry.steps : [];
          const toolSug = entry.toolSug;
          const toolLabels = {
            graficador: '📈 Abrir Graficador',
            solucionador: '🧭 Abrir Solucionador',
            calculadora: '🧮 Abrir Calculadora',
            formularios: '📄 Abrir Formularios',
            'practica-diaria': '⚡ Abrir Práctica Diaria'
          };
          const heading = entry.cannotSolveDirectly
            ? `ℹ️ Alcance actual de MateTic AI · ${escapeHtml(entry.topicLabel || 'Matemáticas')}`
            : `✨ MateTic AI · ${escapeHtml(entry.topicLabel || 'Matemáticas')}`;
          bubble.innerHTML = `
            <div class="ai-bubble-title">${heading}</div>
            <div class="ai-bubble-text">${renderRich(entry.content || '')}</div>
            ${steps.length ? `<ol class="ai-bubble-steps">${steps.map((st) => `<li>${renderRich(st)}</li>`).join('')}</ol>` : ''}
            ${toolSug && toolLabels[toolSug] && typeof ns.openTool === 'function' ? `
              <button type="button" class="btn btn-outline btn-sm ai-tool-jump-btn" data-ai-jump-tool="${escapeHtml(toolSug)}">${toolLabels[toolSug]}</button>
            ` : ''}
          `;
          bubble.querySelector('[data-ai-jump-tool]')?.addEventListener('click', (ev) => {
            const tId = ev.currentTarget.getAttribute('data-ai-jump-tool');
            onClose();
            ns.openTool?.(tId);
          });
        }
      }
      threadEl.appendChild(bubble);
      threadEl.scrollTop = threadEl.scrollHeight;
    }

    if (chatHistory.length > 0) {
      chatHistory.forEach((item) => appendBubble(item));
    }

    async function submitQuery(rawQuery) {
      const q = String(rawQuery || '').trim();
      if (!q || !threadEl) return;

      const userEntry = { role: 'user', content: q };
      appendBubble(userEntry);

      let res;
      if (orch && typeof orch.ask === 'function') {
        res = await orch.ask({
          query: q,
          mode: currentMode,
          context: ctx,
          history: chatHistory.map((h) => ({ role: h.role, content: h.content }))
        });
      } else {
        res = { ok: false, blocked: true, message: 'Orquestador MateTic AI no disponible en este momento.' };
      }

      if (!res.ok || res.blocked) {
        appendBubble({
          role: 'assistant',
          blocked: true,
          content: res.message || 'Solo puedo responder consultas matemáticas.'
        });
        return;
      }

      const aiEntry = {
        role: 'assistant',
        blocked: false,
        content: res.answerText || '',
        steps: (res.structured && Array.isArray(res.structured.pasos)) ? res.structured.pasos : [],
        toolSug: res.structured && res.structured.sugerencia_herramienta,
        topicLabel: (res.structured && res.structured.tema_relacionado) || 'Matemáticas',
        cannotSolveDirectly: Boolean(res.cannotSolveDirectly)
      };
      chatHistory.push(userEntry, aiEntry);
      if (chatHistory.length > 8) chatHistory = chatHistory.slice(-8);
      appendBubble(aiEntry);
    }

    root.querySelectorAll('[data-ai-suggest]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const q = chip.getAttribute('data-ai-suggest') || '';
        if (inputEl) inputEl.value = '';
        submitQuery(q);
      });
    });

    root.querySelector('#ai-assistant-form')?.addEventListener('submit', (ev) => {
      ev.preventDefault();
      if (!inputEl) return;
      const val = inputEl.value;
      inputEl.value = '';
      submitQuery(val);
    });

    root.querySelector('#btn-ai-clear-chat')?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      chatHistory = [];
      if (threadEl) {
        threadEl.innerHTML = `
          <div class="ai-chat-empty">
            <div class="ai-empty-icon" aria-hidden="true">∫π</div>
            <strong>Conversación reiniciada</strong>
            <p>Escribe una nueva consulta matemática o abre el teclado <strong>∑</strong>.</p>
          </div>
        `;
      }
    });

    const mathToggleBtn = root.querySelector('#btn-ai-toggle-math-kb');
    const mathPanel = root.querySelector('#ai-math-composer-panel');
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

    root.querySelector('#btn-ai-math-insert')?.addEventListener('click', () => {
      const casVal = mathCtrl ? String(mathCtrl.getCasValue() || '').trim() : '';
      if (!casVal || !inputEl) return;
      ns.Haptics?.confirm?.();
      const cur = String(inputEl.value || '').trim();
      inputEl.value = cur ? `${cur} ${casVal}` : casVal;
      if (mathCtrl && typeof mathCtrl.clear === 'function') mathCtrl.clear();
      updateMathComposerPreview('');
      inputEl.focus();
    });

    root.querySelector('#btn-ai-math-clear')?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      if (mathCtrl && typeof mathCtrl.clear === 'function') mathCtrl.clear();
      updateMathComposerPreview('');
    });

    return { inputEl, submitQuery };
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

    const ctx = resolveCurrentContext(contextOverrides);
    const orch = ns.AIOrchestrator;
    const hwProfile = orch && typeof orch.detectHardwareProfile === 'function'
      ? orch.detectHardwareProfile()
      : { id: 'deterministic', label: 'Tutor Determinista' };
    const backendName = orch && typeof orch.getActiveBackendName === 'function'
      ? orch.getActiveBackendName()
      : 'deterministic-fallback';

    const previouslyFocused = document.activeElement || null;
    const savedScrollY = typeof window !== 'undefined' && typeof window.scrollY === 'number' ? window.scrollY : 0;
    const prevBodyTop = document.body.style ? document.body.style.top : '';
    const suggestions = getSuggestedPrompts(ctx);
    const initialQuery = typeof contextOverrides.initialQuery === 'string' ? contextOverrides.initialQuery : '';

    const ctxLabel = ctx.topicTitle
      ? `${ctx.subjectName ? ctx.subjectName + ' · ' : ''}${ctx.topicTitle}`
      : (ctx.view && ctx.view !== 'dashboard' ? `Herramienta: ${ctx.view}` : '13 Materias');

    const modal = document.createElement('div');
    modal.id = 'matetic-ai-assistant-modal';
    modal.className = 'matetic-ia-modal matetic-ai-assistant-modal no-print';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'matetic-ai-assistant-title');

    modal.innerHTML = `
      <div class="matetic-ia-window matetic-ai-assistant-window">
        <div class="ai-assistant-header">
          <div class="ai-assistant-title-wrap">
            <span class="ai-assistant-star-badge" aria-hidden="true">${buildStarLogoSvg('modal')}</span>
            <div class="ai-assistant-title-block">
              <div class="ai-title-status-row">
                <h2 class="matetic-ia-title" id="matetic-ai-assistant-title">MateTic AI</h2>
                <span class="ai-status-dot-pill"><span class="ai-live-dot" aria-hidden="true"></span>Local</span>
                <span class="ai-meta-pill is-profile">${escapeHtml(hwProfile.label)}</span>
              </div>
              <div class="ai-assistant-meta-row">
                <span class="ai-meta-pill">${escapeHtml(ctxLabel)}</span>
              </div>
            </div>
          </div>
          <div class="ai-header-actions">
            <button type="button" class="btn btn-outline btn-sm" id="btn-ai-toggle-info" aria-expanded="false" aria-controls="ai-how-it-works-box" title="¿Cómo funciona MateTic AI?">ℹ️</button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-ai-clear-chat" title="Limpiar conversación">🧹</button>
            <button type="button" class="btn btn-glass btn-sm" id="btn-ai-assistant-close" aria-label="Cerrar MateTic AI">✕</button>
          </div>
        </div>

        ${buildHowItWorksMarkup(backendName)}
        ${buildChatBodyMarkup(suggestions, initialQuery)}
      </div>
    `;

    document.body.appendChild(modal);
    document.documentElement?.classList?.add('has-open-overlay');
    document.body.classList?.add('tv-lightbox-open');
    if (document.body.style) document.body.style.top = `-${savedScrollY}px`;

    const onKeyDown = (ev) => {
      if (ev && ev.key === 'Escape') {
        ev.preventDefault?.();
        close();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    activeCleanup = () => {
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

    const { inputEl } = mountAiChatSurface(modal, { ctx, onClose: close });

    const winEl = modal.querySelector('.matetic-ai-assistant-window');
    if (winEl) winEl.scrollTop = 0;
    modal.scrollTop = 0;
    try { inputEl?.focus?.({ preventScroll: true }); } catch (_) {}
    return modal;
  }

  function renderAiStudioView(container, presetExpr = null) {
    if (!container) return;
    close();
    const ctx = resolveCurrentContext({ view: 'matetic-ai' });
    const orch = ns.AIOrchestrator;
    const hwProfile = orch && typeof orch.detectHardwareProfile === 'function'
      ? orch.detectHardwareProfile()
      : { id: 'deterministic', label: 'Tutor Determinista' };
    const backendName = orch && typeof orch.getActiveBackendName === 'function'
      ? orch.getActiveBackendName()
      : 'deterministic-fallback';
    const suggestions = getSuggestedPrompts(ctx);
    const initialQuery = typeof presetExpr === 'string' ? presetExpr : '';

    container.innerHTML = `
      <section class="ai-studio-shell">
        <header class="content-card ai-studio-hero">
          <div class="ai-assistant-header">
            <div class="ai-assistant-title-wrap">
              <span class="ai-assistant-star-badge is-studio" aria-hidden="true">${buildStarLogoSvg('studio')}</span>
              <div class="ai-assistant-title-block">
                <div class="ai-title-status-row">
                  <h1 class="ai-studio-title">MateTic AI</h1>
                  <span class="ai-status-dot-pill"><span class="ai-live-dot" aria-hidden="true"></span>Local · Activo</span>
                  <span class="ai-meta-pill is-profile">${escapeHtml(hwProfile.label)}</span>
                </div>
                <p class="ai-studio-subtitle">Espacio dedicado de tutoría matemática paso a paso y conceptos, sin conexión.</p>
              </div>
            </div>
            <div class="ai-header-actions">
              <button type="button" class="btn btn-outline btn-sm" id="btn-ai-toggle-info" aria-expanded="false" aria-controls="ai-how-it-works-box" title="¿Cómo funciona MateTic AI?">ℹ️</button>
              <button type="button" class="btn btn-outline btn-sm" id="btn-ai-clear-chat" title="Limpiar conversación">🧹</button>
              <button type="button" class="btn btn-outline btn-sm" id="btn-ai-studio-promo" title="Apoyar desarrollo de MateTic AI">☕ Apoyar</button>
            </div>
          </div>
          ${buildHowItWorksMarkup(backendName)}
        </header>

        <section class="content-card ai-studio-workspace">
          ${buildChatBodyMarkup(suggestions, initialQuery)}
        </section>
      </section>
    `;

    container.querySelector('#btn-ai-studio-promo')?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      ns.MateticIaPromo?.openModal?.({ haptic: (k) => ns.Haptics?.[k]?.() });
    });

    const { inputEl } = mountAiChatSurface(container, { ctx });
    try { inputEl?.focus?.({ preventScroll: true }); } catch (_) {}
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
      const overrides = {};
      const v = aiTrigger.getAttribute('data-ai-view');
      const s = aiTrigger.getAttribute('data-ai-subject');
      const t = aiTrigger.getAttribute('data-ai-topic');
      if (v) overrides.view = v;
      if (s) overrides.subjectId = s;
      if (t) overrides.topicId = t;
      open(overrides);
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
