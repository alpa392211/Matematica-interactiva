/* ==========================================================================
   MATETIC AI - Interfaz Minimalista Estilo ChatGPT / Gemini / Claude
   Archivo: js/tools/ai-assistant-ui.js
   Incluye chats guardados, botón Detener real, nombres amigables con nota !
   de modelo base, Visión de Imágenes offline, citas de matemáticos, +1,000
   sugerencias sin repetición semanal y teclado matemático fijo.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const CHATS_STORAGE_KEY = 'matetic_ai_chats_v1';
  const MAX_SAVED_CHATS = 40;

  let activeCleanup = null;
  let chatHistory = [];
  let activeChatId = null;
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

  /* ---------------- Historial Persistente de Chats ---------------- */
  function loadSavedChats() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem(CHATS_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) return parsed;
        }
      }
    } catch (_) {}
    return [];
  }

  function saveSavedChats(list) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(CHATS_STORAGE_KEY, JSON.stringify(list.slice(0, MAX_SAVED_CHATS)));
      }
    } catch (_) {}
  }

  function getChatsStorageKb() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem(CHATS_STORAGE_KEY) || '';
        return Math.max(1, Math.round((raw.length * 2) / 1024));
      }
    } catch (_) {}
    return 0;
  }

  function persistActiveChat() {
    if (!chatHistory.length) return;
    const list = loadSavedChats();
    if (!activeChatId) {
      activeChatId = `chat-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    }
    const firstUser = chatHistory.find((m) => m.role === 'user');
    const rawTitle = String((firstUser && (firstUser.displayText || firstUser.content)) || 'Conversación matemática')
      .replace(/^📷\s*Imagen:\s*/i, '')
      .replace(/\s+/g, ' ')
      .trim();
    const title = rawTitle.length > 44 ? rawTitle.slice(0, 43) + '…' : rawTitle;

    const cleanMessages = chatHistory.map((m) => ({
      role: m.role,
      blocked: Boolean(m.blocked),
      content: String(m.content || ''),
      displayText: m.displayText || '',
      ocrText: m.ocrText || '',
      steps: Array.isArray(m.steps) ? m.steps : [],
      toolSug: m.toolSug || '',
      topicLabel: m.topicLabel || '',
      graphExpr: m.graphExpr || null,
      sourceQuery: m.sourceQuery || '',
      cannotSolveDirectly: Boolean(m.cannotSolveDirectly)
    }));

    const existingIdx = list.findIndex((c) => c.id === activeChatId);
    const entry = { id: activeChatId, title, updatedAt: Date.now(), messages: cleanMessages };
    if (existingIdx >= 0) list.splice(existingIdx, 1);
    list.unshift(entry);
    saveSavedChats(list);
  }

  function deleteSavedChat(chatId) {
    const next = loadSavedChats().filter((c) => c.id !== chatId);
    saveSavedChats(next);
    if (activeChatId === chatId) {
      activeChatId = null;
      chatHistory = [];
    }
  }

  function clearAllSavedChats() {
    saveSavedChats([]);
    activeChatId = null;
    chatHistory = [];
  }

  function formatChatDate(ts) {
    try {
      const d = new Date(ts);
      return d.toLocaleDateString('es-MX', { day: '2-digit', month: 'short' });
    } catch (_) {
      return '';
    }
  }

  /* ---------------- Renderizado KaTeX Multilínea ---------------- */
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
    const freeTag = getPrefs().aiFreeModeUnlocked ? ' 🔓' : '';
    if (llm && typeof llm.isModelLoaded === 'function' && llm.isModelLoaded()) {
      const id = String(llm.getLoadedModelId?.() || '');
      if (id.includes('math')) return 'MateTic IA Cálculo' + freeTag;
      if (id.includes('deepseek')) return 'MateTic IA Razonamiento' + freeTag;
      if (id.includes('0.5b')) return 'MateTic IA Ligera' + freeTag;
      if (id.includes('1.5b')) return 'MateTic IA Media' + freeTag;
      if (id.includes('3b')) return 'MateTic IA Avanzada' + freeTag;
      return 'MateTic IA' + freeTag;
    }
    return 'MateTic IA Instantánea' + freeTag;
  }

  function getOptionsPillLabel() {
    const effMap = { rapido: '⚡ Rápido', equilibrado: '⚖️ Equilibrado', profundo: '🧠 Profundo' };
    const modeTag = currentMode === 'conceptual' ? ' · Conceptual' : '';
    return `${effMap[currentEffort] || '⚖️ Equilibrado'}${modeTag}`;
  }

  function getSuggestedPrompts() {
    if (ns.AIPromptsBank && typeof ns.AIPromptsBank.getSuggestions === 'function') {
      return ns.AIPromptsBank.getSuggestions(4);
    }
    return [
      'Derivada de x^5',
      'Hipótesis de Riemann',
      'Integral de 0 a 2 de x^2',
      'Teorema de incompletitud de Gödel'
    ];
  }

  function getWelcomeQuote() {
    if (ns.AIPromptsBank && typeof ns.AIPromptsBank.getRandomQuote === 'function') {
      return ns.AIPromptsBank.getRandomQuote();
    }
    return { quote: 'Pienso, luego existo; y en matemáticas, todo problema complejo se divide en partes simples.', author: 'René Descartes', area: 'Geometría Analítica' };
  }

  function buildStarLogoSvg(gradSuffix, size = 38) {
    return `
      <svg class="matetic-ai-star-svg" viewBox="0 0 40 40" width="${size}" height="${size}" fill="none" aria-hidden="true">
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

  function buildEmptyStateMarkup() {
    const suggestions = getSuggestedPrompts();
    const qObj = getWelcomeQuote();
    return `
      <div class="ai-chat-empty">
        <div class="ai-empty-star is-animated" aria-hidden="true">${buildStarLogoSvg('empty', 58)}</div>
        <strong>¿Qué resolvemos hoy?</strong>
        <p>Escribe tu duda, adjunta una foto con <strong>📷</strong> o arma fórmulas con <strong>∑</strong>.</p>
        ${qObj ? `
          <blockquote class="ai-welcome-quote">
            <span>«${escapeHtml(qObj.quote)}»</span>
            <footer>— ${escapeHtml(qObj.author)} · <em>${escapeHtml(qObj.area)}</em></footer>
          </blockquote>
        ` : ''}
        <div class="ai-suggestions-row" aria-label="Ejemplos de consulta rápida">
          ${suggestions.map((s) => `<button type="button" class="ai-suggestion-chip" data-ai-suggest="${escapeHtml(s)}">${escapeHtml(s)}</button>`).join('')}
        </div>
      </div>
    `;
  }

  function buildWelcomeGuideMarkup() {
    const unseen = !getPrefs().aiWelcomeSeen;
    if (!unseen) return '';
    return `
      <div class="ai-how-it-works-box ai-popover-sheet" id="ai-how-it-works-box">
        <div class="ai-how-it-works-head">
          <strong>✨ Bienvenido a MateTic AI</strong>
        </div>
        <div class="ai-how-it-works-body">
          <ul>
            <li><strong>100 % privado y en tu dispositivo:</strong> tus dudas, fotos y chats se procesan de forma local sin enviar datos a la nube.</li>
            <li><strong>Espacio en el teléfono:</strong> los modelos descargables y los chats guardados ocupan espacio en tu almacenamiento; puedes borrarlos cuando quieras desde <strong>Chats</strong> o el selector de modelo.</li>
            <li><strong>Guía completa:</strong> consulta cómo funciona cada modelo en <strong>Ajustes → Cómo funciona MateTic AI</strong>.</li>
          </ul>
          <div class="ai-how-it-works-links">
            <button type="button" class="btn btn-primary btn-sm" id="btn-ai-welcome-accept">Entendido</button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-ai-open-legal">⚖️ Aviso Legal</button>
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
      text = `<strong>${escapeHtml(getModelShortLabel())} activa:</strong> funcionando 100 % sin conexión.`;
    } else if (native && llmAvailable) {
      text = '<strong>Visión de Imágenes Activada</strong> y modelos locales listos para descargar o activar.';
    } else if (native) {
      text = '<strong>App instalada:</strong> MateTic IA Instantánea lista sin conexión.';
    } else if (isIos) {
      text = '<strong>Aviso iPhone/iPad:</strong> aquí funciona MateTic IA Instantánea sin conexión.';
    } else {
      text = '<strong>Versión web:</strong> aquí funciona MateTic IA Instantánea; los modelos descargables y Visión de Imágenes están en la app Android.';
    }
    return `<div class="ai-platform-notice" id="ai-platform-notice" role="note">ℹ️ ${text}</div>`;
  }

  function buildModelsPanelMarkup() {
    return `
      <section class="ai-models-panel ai-popover-sheet" id="ai-models-panel" aria-label="Selector e instalador de modelos locales" hidden>
        ${buildPlatformNoticeMarkup()}
        <div class="ai-models-panel-head">
          <div>
            <strong>🧠 Modelos de MateTic IA</strong>
            <span class="ai-models-hw-line" id="ai-models-hw-line">Detectando hardware del dispositivo…</span>
          </div>
          <button type="button" class="btn btn-glass btn-sm ai-icon-btn" id="btn-ai-models-close" aria-label="Cerrar panel de modelos">✕</button>
        </div>
        <div class="ai-models-list" id="ai-models-list"></div>
      </section>
    `;
  }

  function buildChatsPanelMarkup() {
    return `
      <section class="ai-chats-panel ai-popover-sheet" id="ai-chats-panel" aria-label="Historial de chats guardados" hidden>
        <div class="ai-models-panel-head">
          <div>
            <strong>💬 Chats guardados</strong>
            <span class="ai-models-hw-line" id="ai-chats-storage-line">Guardados en tu dispositivo</span>
          </div>
          <div class="ai-chats-head-btns">
            <button type="button" class="btn btn-primary btn-sm" id="btn-ai-new-chat">+ Nuevo</button>
            <button type="button" class="btn btn-glass btn-sm ai-icon-btn" id="btn-ai-chats-close" aria-label="Cerrar historial de chats">✕</button>
          </div>
        </div>
        <div class="ai-chats-list" id="ai-chats-list"></div>
        <div class="ai-chats-footer">
          <button type="button" class="btn btn-outline btn-sm" id="btn-ai-delete-all-chats">🗑️ Borrar todos los chats</button>
        </div>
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

  function buildChatBodyMarkup(initialQuery = '') {
    currentEffort = getSavedEffort();
    return `
      ${buildModelsPanelMarkup()}
      ${buildChatsPanelMarkup()}

      <div class="ai-activate-banner" id="ai-activate-banner" hidden>
        <span class="ai-activate-banner-text" id="ai-activate-banner-text">Modelo descargado (inactivo)</span>
        <div class="ai-activate-banner-actions">
          <button type="button" class="btn btn-primary btn-sm" id="btn-ai-quick-activate">▶ Activar</button>
          <button type="button" class="btn btn-glass btn-sm" id="btn-ai-dismiss-activate" aria-label="Ocultar aviso">✕</button>
        </div>
      </div>

      <div class="ai-chat-thread" id="ai-chat-thread" aria-live="polite">
        ${buildEmptyStateMarkup()}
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
          <div class="ai-math-sheet-sticky">
            <div class="ai-math-sheet-head">
              <div class="ai-math-kb-notice" id="ai-math-kb-notice">
                <strong>Editor visual:</strong> arma tu fórmula y toca <em>Usar en chat</em>.
              </div>
              <button type="button" class="btn btn-glass btn-sm ai-icon-btn" id="btn-ai-math-close" aria-label="Cerrar teclado matemático">✕</button>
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
    const sendBtn = root.querySelector('#btn-ai-send');
    const infoBox = root.querySelector('#ai-how-it-works-box');
    const modelsPanel = root.querySelector('#ai-models-panel');
    const modelsToggleBtn = root.querySelector('#btn-ai-toggle-models');
    const modelsListEl = root.querySelector('#ai-models-list');
    const modelsHwEl = root.querySelector('#ai-models-hw-line');
    const chatsPanel = root.querySelector('#ai-chats-panel');
    const chatsToggleBtn = root.querySelector('#btn-ai-toggle-chats');
    const chatsListEl = root.querySelector('#ai-chats-list');
    const chatsStorageLine = root.querySelector('#ai-chats-storage-line');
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
    let abortRequested = false;
    let activateCandidateId = null;
    let activateDismissed = false;
    let pendingImage = null;

    function autoSizeTextarea() {
      if (!inputEl) return;
      inputEl.style.height = 'auto';
      inputEl.style.height = `${Math.min(108, Math.max(36, inputEl.scrollHeight))}px`;
    }

    function setSendButtonState(stopping) {
      if (!sendBtn) return;
      sendBtn.classList.toggle('is-stopping', Boolean(stopping));
      if (stopping) {
        sendBtn.textContent = '■';
        sendBtn.title = 'Detener respuesta';
        sendBtn.setAttribute('aria-label', 'Detener respuesta');
      } else {
        sendBtn.textContent = '↑';
        sendBtn.title = 'Enviar consulta';
        sendBtn.setAttribute('aria-label', 'Enviar consulta');
      }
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
      { key: 'chats', panel: chatsPanel, trigger: chatsToggleBtn },
      { key: 'info', panel: infoBox, trigger: null },
      { key: 'options', panel: optionsPopover, trigger: optionsToggleBtn },
      { key: 'math', panel: mathPanel, trigger: mathToggleBtn }
    ];

    function closeAllPopovers(exceptKey = null) {
      for (const p of popovers) {
        if (p.key === exceptKey) continue;
        if (p.panel && !p.panel.hidden) {
          p.panel.hidden = true;
          if (p.key === 'info') {
            ns.Preferences?.setPreference?.('aiWelcomeSeen', true);
          }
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

    function bindEmptySuggestionChips() {
      if (!threadEl) return;
      threadEl.querySelectorAll('[data-ai-suggest]').forEach((chip) => {
        chip.addEventListener('click', () => {
          const q = chip.getAttribute('data-ai-suggest') || '';
          if (inputEl) inputEl.value = '';
          submitQuery(q);
        });
      });
    }

    function resetToFreshChat() {
      activeChatId = null;
      chatHistory = [];
      clearPendingImage();
      if (threadEl) {
        threadEl.innerHTML = buildEmptyStateMarkup();
        bindEmptySuggestionChips();
      }
    }

    function renderChatsPanel() {
      if (!chatsListEl) return;
      const list = loadSavedChats();
      const kb = getChatsStorageKb();
      if (chatsStorageLine) {
        chatsStorageLine.textContent = list.length
          ? `${list.length} ${list.length === 1 ? 'chat guardado' : 'chats guardados'} · ~${kb} KB en tu dispositivo`
          : 'Sin chats guardados (0 KB)';
      }
      if (!list.length) {
        chatsListEl.innerHTML = '<p class="ai-chats-empty">Aún no tienes chats guardados. Tus conversaciones aparecerán aquí.</p>';
        return;
      }
      chatsListEl.innerHTML = list.map((c) => {
        const isCurrent = c.id === activeChatId;
        const msgCount = Array.isArray(c.messages) ? c.messages.length : 0;
        return `
          <div class="ai-chat-item ${isCurrent ? 'is-current' : ''}">
            <button type="button" class="ai-chat-item-open" data-ai-open-chat="${escapeHtml(c.id)}">
              <strong class="ai-chat-item-title">${escapeHtml(c.title || 'Conversación')}</strong>
              <span class="ai-chat-item-meta">${escapeHtml(formatChatDate(c.updatedAt))} · ${msgCount} mensajes</span>
            </button>
            <button type="button" class="btn btn-glass btn-sm ai-icon-btn" data-ai-delete-chat="${escapeHtml(c.id)}" title="Borrar este chat" aria-label="Borrar este chat">🗑️</button>
          </div>
        `;
      }).join('');

      chatsListEl.querySelectorAll('[data-ai-open-chat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-ai-open-chat');
          const found = loadSavedChats().find((c) => c.id === id);
          if (!found || !threadEl) return;
          ns.Haptics?.light?.();
          activeChatId = found.id;
          chatHistory = Array.isArray(found.messages) ? found.messages.slice() : [];
          threadEl.innerHTML = '';
          if (!chatHistory.length) {
            threadEl.innerHTML = buildEmptyStateMarkup();
            bindEmptySuggestionChips();
          } else {
            chatHistory.forEach((item) => appendBubble(item));
          }
          closeAllPopovers();
        });
      });

      chatsListEl.querySelectorAll('[data-ai-delete-chat]').forEach((btn) => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const id = btn.getAttribute('data-ai-delete-chat');
          if (!id) return;
          ns.Haptics?.light?.();
          const wasActive = activeChatId === id;
          deleteSavedChat(id);
          if (wasActive) resetToFreshChat();
          renderChatsPanel();
        });
      });
    }

    root.querySelector('#btn-ai-new-chat')?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      resetToFreshChat();
      closeAllPopovers();
    });

    root.querySelector('#btn-ai-delete-all-chats')?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      clearAllSavedChats();
      resetToFreshChat();
      renderChatsPanel();
    });

    root.querySelector('#btn-ai-chats-close')?.addEventListener('click', () => closeAllPopovers());

    chatsToggleBtn?.addEventListener('click', () => {
      if (!chatsPanel) return;
      ns.Haptics?.light?.();
      const willOpen = chatsPanel.hidden;
      closeAllPopovers(willOpen ? 'chats' : null);
      chatsPanel.hidden = !willOpen;
      chatsToggleBtn.classList.toggle('is-active', willOpen);
      chatsToggleBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      if (willOpen) renderChatsPanel();
    });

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
          activateBannerText.textContent = `${meta.name || chosen.name} descargada (inactiva)`;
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

    function bindOriginButtons() {
      if (!modelsListEl) return;
      modelsListEl.querySelectorAll('[data-ai-model-origin]').forEach((btn) => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          ns.Haptics?.light?.();
          const key = btn.getAttribute('data-ai-model-origin');
          const noteEl = modelsListEl.querySelector(`[data-ai-origin-note="${key}"]`);
          if (!noteEl) return;
          const willOpen = noteEl.hidden;
          modelsListEl.querySelectorAll('[data-ai-origin-note]').forEach((el) => { el.hidden = true; });
          noteEl.hidden = !willOpen;
        });
      });
    }

    async function renderModelsPanel() {
      if (!modelsListEl || !modelsHwEl) return;
      const nativeLlm = ns.Native && ns.Native.LLM;
      const isNativeAvailable = Boolean(nativeLlm && typeof nativeLlm.isAvailable === 'function' && nativeLlm.isAvailable());
      const catalog = (orch && Array.isArray(orch.MODEL_CATALOG)) ? orch.MODEL_CATALOG : [];

      const motorCardHtml = `
        <article class="ai-model-card ${!(nativeLlm && nativeLlm.isModelLoaded?.()) ? 'is-loaded' : ''}">
          <div class="ai-model-card-head">
            <div class="ai-model-title-col">
              <strong>⚡ MateTic IA Instantánea (0 MB)</strong>
              <div class="ai-model-badges">
                <span class="ai-meta-pill">Incluida · 0 MB</span>
                ${!(nativeLlm && nativeLlm.isModelLoaded?.()) ? '<span class="ai-status-dot-pill"><span class="ai-live-dot"></span>Activa</span>' : ''}
              </div>
            </div>
          </div>
          <p class="ai-model-desc"><strong>Para qué sirve:</strong> cálculo simbólico exacto (derivadas, integrales, límites, álgebra) y enciclopedia al instante.</p>
          ${nativeLlm && nativeLlm.isModelLoaded?.() ? '<div class="ai-model-actions"><button type="button" class="btn btn-outline btn-sm" id="btn-ai-use-deterministic">▶ Usar MateTic IA Instantánea</button></div>' : ''}
        </article>
        <article class="ai-model-card ${isNativeAvailable ? 'is-loaded' : ''}">
          <div class="ai-model-card-head">
            <div class="ai-model-title-col">
              <strong>👁️ ${isNativeAvailable ? 'Visión de Imágenes Activada' : 'Visión de Imágenes'}</strong>
              <div class="ai-model-badges">
                <span class="ai-meta-pill">${isNativeAvailable ? 'Incluida sin internet' : 'Disponible en APK Android'}</span>
              </div>
            </div>
            <button type="button" class="ai-model-info-btn" data-ai-model-origin="vision" title="Información del motor de imágenes" aria-label="Información del motor de imágenes">!</button>
          </div>
          <p class="ai-model-origin-note" data-ai-origin-note="vision" hidden>La lectura de imágenes se basa en Google ML Kit sin conexión, adaptado por MateTic para reconocer ecuaciones y texto matemático.</p>
          <p class="ai-model-desc"><strong>Para qué sirve:</strong> analiza fotos de cuadernos, libros o capturas con <strong>📷</strong> para leer el problema y resolverlo.</p>
        </article>
      `;

      if (!isNativeAvailable) {
        modelsHwEl.textContent = 'Disponible en la app Android (todo sin conexión)';
        modelsListEl.innerHTML = motorCardHtml + catalog.map((m) => `
          <article class="ai-model-card">
            <div class="ai-model-card-head">
              <div class="ai-model-title-col">
                <strong>${escapeHtml(m.name)}</strong>
                <div class="ai-model-badges">
                  <span class="ai-meta-pill">${escapeHtml(m.specialty || m.tierLabel)}</span>
                  <span class="ai-meta-pill">${escapeHtml(m.approxSizeLabel)}</span>
                  <span class="ai-meta-pill">Mín. ${m.minRamGb} GB RAM</span>
                </div>
              </div>
              <button type="button" class="ai-model-info-btn" data-ai-model-origin="${escapeHtml(m.id)}" title="Información del modelo base" aria-label="Información del modelo base">!</button>
            </div>
            <p class="ai-model-origin-note" data-ai-origin-note="${escapeHtml(m.id)}" hidden>${escapeHtml(m.baseInfo || '')}</p>
            <p class="ai-model-desc"><strong>Para qué sirve:</strong> ${escapeHtml(m.bestFor || m.description)}</p>
          </article>
        `).join('');
        bindOriginButtons();
        return;
      }

      const caps = await nativeLlm.getCapabilities();
      const freeLabel = caps.freeStorageBytes ? ` · Libre: ${formatBytesLabel(caps.freeStorageBytes)}` : '';
      modelsHwEl.textContent = `RAM: ${caps.ramGb || '?'} GB · ${caps.cpuCores || '?'} núcleos${freeLabel}`;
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
              <div class="ai-model-title-col">
                <strong>${escapeHtml(meta.name || m.name)}</strong>
                <div class="ai-model-badges">
                  <span class="ai-meta-pill">${escapeHtml(meta.specialty || meta.tierLabel || m.tierLabel || '')}</span>
                  <span class="ai-meta-pill">${escapeHtml(sizeLbl)}</span>
                  ${m.recommended ? '<span class="ai-meta-pill is-profile">★ Recomendada</span>' : ''}
                  ${isLoaded ? '<span class="ai-status-dot-pill"><span class="ai-live-dot"></span>Activa</span>' : ''}
                </div>
              </div>
              <button type="button" class="ai-model-info-btn" data-ai-model-origin="${escapeHtml(m.id)}" title="Información del modelo base" aria-label="Información del modelo base">!</button>
            </div>
            <p class="ai-model-origin-note" data-ai-origin-note="${escapeHtml(m.id)}" hidden>${escapeHtml(meta.baseInfo || '')}</p>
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
                <button type="button" class="btn btn-primary btn-sm" data-ai-model-install="${escapeHtml(m.id)}">⬇️ Descargar (${escapeHtml(sizeLbl)})</button>
              `}
            </div>
          </article>
        `;
      }).join('');

      bindOriginButtons();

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

    root.querySelector('#btn-ai-models-close')?.addEventListener('click', () => closeAllPopovers());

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
      ns.Preferences?.setPreference?.('aiWelcomeSeen', true);
      closeAllPopovers();
      onClose();
      if (typeof ns.openTool === 'function') ns.openTool('legal');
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
                ? '📷 Visión de imágenes disponible en APK Android'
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
      abortRequested = false;
      setSendButtonState(true);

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
      let lastStreamText = '';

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
              if (abortRequested || !streamLiveEl || !partialText) return;
              lastStreamText = partialText;
              streamLiveEl.innerHTML = renderRichParagraphs(partialText);
              threadEl.scrollTop = threadEl.scrollHeight;
              ns.Haptics?.triggerAiTypeTick?.();
            }
          });
        } else {
          res = { ok: false, blocked: true, message: 'Orquestador MateTic AI no disponible en este momento.' };
        }
      } finally {
        isSubmitting = false;
        setSendButtonState(false);
      }

      if (abortRequested) {
        const stoppedText = (res && res.answerText) || lastStreamText || 'Respuesta detenida por el usuario.';
        const stoppedEntry = {
          role: 'assistant',
          blocked: false,
          content: stoppedText,
          steps: [],
          toolSug: null,
          topicLabel: 'MateTic AI (detenido)',
          graphExpr: null,
          sourceQuery: q,
          sourceImage: imgSnapshot,
          cannotSolveDirectly: false
        };
        chatHistory.push(userEntry, stoppedEntry);
        if (chatHistory.length > 16) chatHistory = chatHistory.slice(-16);
        persistActiveChat();
        populateAssistantBubble(thinkingBubble, stoppedEntry);
        threadEl.scrollTop = threadEl.scrollHeight;
        return;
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
      if (chatHistory.length > 16) chatHistory = chatHistory.slice(-16);
      persistActiveChat();
      if (!lastStreamText) ns.Haptics?.triggerAiTypeTick?.();
      populateAssistantBubble(thinkingBubble, aiEntry);
      threadEl.scrollTop = threadEl.scrollHeight;
    }

    bindEmptySuggestionChips();

    inputEl?.addEventListener('input', autoSizeTextarea);
    inputEl?.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' && !ev.shiftKey && window.innerWidth > 720) {
        ev.preventDefault();
        root.querySelector('#ai-assistant-form')?.dispatchEvent(new Event('submit', { cancelable: true }));
      }
    });

    root.querySelector('#ai-assistant-form')?.addEventListener('submit', (ev) => {
      ev.preventDefault();
      if (isSubmitting) {
        abortRequested = true;
        ns.Haptics?.light?.();
        ns.Native?.LLM?.stopGeneration?.();
        return;
      }
      if (!inputEl) return;
      const val = inputEl.value;
      inputEl.value = '';
      autoSizeTextarea();
      submitQuery(val);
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

    root.querySelector('#btn-ai-math-close')?.addEventListener('click', () => closeAllPopovers());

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
    activeChatId = null;
    chatHistory = [];

    const ctx = { view: 'matetic-ai', cleanChat: true };
    const previouslyFocused = document.activeElement || null;
    const savedScrollY = typeof window !== 'undefined' && typeof window.scrollY === 'number' ? window.scrollY : 0;
    const prevBodyTop = document.body.style ? document.body.style.top : '';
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
            <button type="button" class="btn btn-outline btn-sm ai-icon-btn" id="btn-ai-toggle-chats" aria-expanded="false" aria-controls="ai-chats-panel" title="Chats guardados" aria-label="Chats guardados">💬</button>
            <button type="button" class="ai-model-pill-btn" id="btn-ai-toggle-models" aria-expanded="false" aria-controls="ai-models-panel" title="Cambiar o descargar modelo">
              <span class="ai-live-dot" aria-hidden="true"></span>
              <span class="ai-topbar-brand" id="matetic-ai-assistant-title">MateTic IA</span>
              <span class="ai-topbar-sep" aria-hidden="true">·</span>
              <span id="ai-model-pill-label">${escapeHtml(getModelShortLabel())}</span>
              <span aria-hidden="true">▾</span>
            </button>
          </div>
          <div class="ai-header-actions">
            <button type="button" class="btn btn-glass btn-sm ai-icon-btn" id="btn-ai-assistant-close" aria-label="Cerrar MateTic AI">✕</button>
          </div>
        </div>

        ${buildWelcomeGuideMarkup()}
        ${buildChatBodyMarkup(initialQuery)}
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
    activeChatId = null;
    chatHistory = [];
    const ctx = { view: 'matetic-ai', cleanChat: true };
    const initialQuery = typeof presetExpr === 'string' ? presetExpr : '';

    container.innerHTML = `
      <section class="ai-studio-shell">
        <header class="ai-assistant-header ai-gemini-topbar">
          <div class="ai-assistant-title-wrap">
            <button type="button" class="btn btn-outline btn-sm ai-icon-btn" id="btn-ai-toggle-chats" aria-expanded="false" aria-controls="ai-chats-panel" title="Chats guardados" aria-label="Chats guardados">💬</button>
            <button type="button" class="ai-model-pill-btn" id="btn-ai-toggle-models" aria-expanded="false" aria-controls="ai-models-panel" title="Cambiar o descargar modelo">
              <span class="ai-live-dot" aria-hidden="true"></span>
              <span class="ai-topbar-brand">MateTic IA</span>
              <span class="ai-topbar-sep" aria-hidden="true">·</span>
              <span id="ai-model-pill-label">${escapeHtml(getModelShortLabel())}</span>
              <span aria-hidden="true">▾</span>
            </button>
          </div>
          <div class="ai-header-actions"></div>
        </header>
        ${buildWelcomeGuideMarkup()}
        <section class="ai-studio-workspace">
          ${buildChatBodyMarkup(initialQuery)}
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

  function syncAiSettingsUI() {
    if (typeof document === 'undefined') return;
    const prefs = getPrefs();
    const hapticsBtn = document.getElementById('btn-toggle-ai-type-haptics');
    if (hapticsBtn) {
      const on = prefs.aiTypewriterHaptics !== false;
      hapticsBtn.setAttribute('aria-checked', on ? 'true' : 'false');
      hapticsBtn.classList.toggle('is-on', on);
    }
    const soundBtn = document.getElementById('btn-toggle-ai-type-sound');
    if (soundBtn) {
      const on = prefs.aiTypewriterSound !== false;
      soundBtn.setAttribute('aria-checked', on ? 'true' : 'false');
      soundBtn.classList.toggle('is-on', on);
    }
    const freeRow = document.getElementById('settings-dev-ai-free-row');
    if (freeRow) {
      freeRow.hidden = !prefs.aiFreeModeUnlocked;
    }
    const pillLbl = document.getElementById('ai-model-pill-label');
    if (pillLbl) pillLbl.textContent = getModelShortLabel();
  }

  function bindAiSettingsControls() {
    if (typeof document === 'undefined' || document.__mtAiSettingsBound) return false;
    document.__mtAiSettingsBound = true;
    document.getElementById('btn-toggle-ai-type-haptics')?.addEventListener('click', () => {
      const next = getPrefs().aiTypewriterHaptics === false;
      ns.Preferences?.setPreference?.('aiTypewriterHaptics', next);
      ns.Haptics?.light?.();
      syncAiSettingsUI();
    });
    document.getElementById('btn-toggle-ai-type-sound')?.addEventListener('click', () => {
      const next = getPrefs().aiTypewriterSound === false;
      ns.Preferences?.setPreference?.('aiTypewriterSound', next);
      ns.Haptics?.light?.();
      syncAiSettingsUI();
    });
    document.getElementById('btn-lock-ai-free-mode')?.addEventListener('click', () => {
      ns.Preferences?.setPreference?.('aiFreeModeUnlocked', false);
      ns.Haptics?.confirm?.();
      syncAiSettingsUI();
      const fb = document.getElementById('settings-dev-feedback');
      if (fb) {
        fb.textContent = 'Modo IA Libre bloqueado. MateTic AI volvió a Solo Matemáticas.';
        fb.hidden = false;
        fb.classList.add('is-success');
        fb.classList.remove('is-error');
      }
    });
    syncAiSettingsUI();
    return true;
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindAiSettingsControls);
    else bindAiSettingsControls();
  }

  ns.AIAssistantUI = {
    open,
    close,
    renderAiStudioView,
    bindTriggers,
    syncAiSettingsUI,
    bindAiSettingsControls
  };
})(window.MatInteractiva);
