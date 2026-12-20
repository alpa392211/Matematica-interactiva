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
  const MAX_SAVED_CHATS = 100;

  let activeCleanup = null;
  let chatHistory = [];
  let activeChatId = null;
  let currentMode = 'structured';
  let activeGeneration = null;
  let mountedSurface = null;
  let lastStreamSaveAt = 0;

  function getPrefs() {
    return (ns.Preferences && typeof ns.Preferences.getPreferences === 'function')
      ? ns.Preferences.getPreferences()
      : { aiEffort: 'equilibrado', aiResponseLength: 'media', aiWelcomeSeen: false };
  }

  function getSavedEffort() {
    const eff = getPrefs().aiEffort;
    return (eff === 'rapido' || eff === 'profundo' || eff === 'equilibrado') ? eff : 'equilibrado';
  }

  function getSavedLength() {
    const len = getPrefs().aiResponseLength;
    return (len === 'corta' || len === 'larga' || len === 'media') ? len : 'media';
  }

  let currentEffort = getSavedEffort();
  let currentLength = getSavedLength();

  function getDepthPrecisionNotice(effort, responseLength) {
    const eff = effort || 'equilibrado';
    const len = responseLength || 'media';
    if (eff === 'rapido' && len === 'corta') {
      return 'Modo rápido y corto: prioriza la velocidad sobre el razonamiento profundo, con mayor margen de error. Usa Profundo y Larga para tareas complejas.';
    }
    if (eff === 'rapido') {
      return 'Menos pensamiento equivale a respuestas más rápidas, pero con mayor margen de error. Usa Profundo para problemas complejos.';
    }
    if (len === 'corta') {
      return 'A menor longitud y tiempo de análisis, mayor probabilidad de error. Usa el modo Larga para tareas complejas.';
    }
    if (eff === 'profundo') {
      return 'Modo profundo: dedica mayor análisis para máxima precisión en ejercicios complejos.';
    }
    return 'Modo equilibrado: balancea velocidad y precisión. Para tareas complejas, elige Profundo y Larga.';
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---------------- Historial Persistente de Chats y Fotos ---------------- */
  let cachedChatsList = [];

  function buildChatTitleFromMessages(msgs) {
    const firstUser = (msgs || []).find((m) => m && m.role === 'user');
    const rawTitle = String((firstUser && (firstUser.displayText || firstUser.content)) || 'Conversación matemática')
      .replace(/^📷\s*Imagen:\s*/i, '')
      .replace(/\s+/g, ' ')
      .trim();
    return rawTitle.length > 44 ? rawTitle.slice(0, 43) + '…' : rawTitle;
  }

  function sanitizeMessagesForStore(msgs) {
    return (msgs || []).map((m) => ({
      role: m.role,
      blocked: Boolean(m.blocked),
      pending: Boolean(m.pending),
      effort: m.effort || '',
      responseLength: m.responseLength || '',
      content: String(m.content || ''),
      displayText: m.displayText || '',
      imageId: m.imageId || null,
      imageDataUrl: m.imageDataUrl || null,
      imageWidth: m.imageWidth || null,
      imageHeight: m.imageHeight || null,
      ocrText: m.ocrText || '',
      steps: Array.isArray(m.steps) ? m.steps : [],
      toolSug: m.toolSug || '',
      topicLabel: m.topicLabel || '',
      graphExpr: m.graphExpr || null,
      topicJump: m.topicJump || null,
      sourceQuery: m.sourceQuery || '',
      cannotSolveDirectly: Boolean(m.cannotSolveDirectly)
    }));
  }

  async function persistChatRecord(chatId, msgs, customTitle = null) {
    if (!chatId || !Array.isArray(msgs) || !msgs.length) return;
    const existing = cachedChatsList.find((c) => c.id === chatId);
    const title = customTitle || (existing && existing.customTitle ? existing.title : buildChatTitleFromMessages(msgs));
    const entry = {
      id: chatId,
      title,
      customTitle: Boolean(customTitle || (existing && existing.customTitle)),
      updatedAt: Date.now(),
      messages: sanitizeMessagesForStore(msgs)
    };
    if (ns.AIChatStore && typeof ns.AIChatStore.saveChat === 'function') {
      await ns.AIChatStore.saveChat(entry);
      cachedChatsList = await ns.AIChatStore.listChats();
      return;
    }
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem(CHATS_STORAGE_KEY);
        const list = raw ? JSON.parse(raw) : [];
        const safeList = Array.isArray(list) ? list : [];
        const existingIdx = safeList.findIndex((c) => c.id === chatId);
        if (existingIdx >= 0) safeList.splice(existingIdx, 1);
        safeList.unshift(entry);
        window.localStorage.setItem(CHATS_STORAGE_KEY, JSON.stringify(safeList.slice(0, MAX_SAVED_CHATS)));
        cachedChatsList = safeList;
      }
    } catch (_) {}
  }

  function persistActiveChat() {
    if (!chatHistory.length) return Promise.resolve();
    if (!activeChatId) {
      activeChatId = `chat-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    }
    return persistChatRecord(activeChatId, chatHistory);
  }

  async function loadSavedChatsAsync() {
    if (ns.AIChatStore && typeof ns.AIChatStore.listChats === 'function') {
      cachedChatsList = await ns.AIChatStore.listChats();
      return cachedChatsList;
    }
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem(CHATS_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            cachedChatsList = parsed;
            return parsed;
          }
        }
      }
    } catch (_) {}
    return [];
  }

  async function loadFullChatAsync(chatId) {
    if (ns.AIChatStore && typeof ns.AIChatStore.getChatWithImages === 'function') {
      return ns.AIChatStore.getChatWithImages(chatId);
    }
    const list = await loadSavedChatsAsync();
    return list.find((c) => c.id === chatId) || null;
  }

  async function renameSavedChat(chatId, newTitle) {
    const clean = String(newTitle || '').replace(/\s+/g, ' ').trim();
    if (!chatId || !clean) return false;
    const full = await loadFullChatAsync(chatId);
    if (!full) return false;
    const entry = Object.assign({}, full, { title: clean.slice(0, 60), customTitle: true, updatedAt: Date.now() });
    if (ns.AIChatStore && typeof ns.AIChatStore.saveChat === 'function') {
      await ns.AIChatStore.saveChat(entry);
      cachedChatsList = await ns.AIChatStore.listChats();
      return true;
    }
    try {
      const list = await loadSavedChatsAsync();
      const idx = list.findIndex((c) => c.id === chatId);
      if (idx >= 0) {
        list[idx] = entry;
        window.localStorage?.setItem?.(CHATS_STORAGE_KEY, JSON.stringify(list));
        cachedChatsList = list;
        return true;
      }
    } catch (_) {}
    return false;
  }

  async function deleteSavedChat(chatId) {
    if (ns.AIChatStore && typeof ns.AIChatStore.deleteChat === 'function') {
      await ns.AIChatStore.deleteChat(chatId);
    } else {
      try {
        const list = (await loadSavedChatsAsync()).filter((c) => c.id !== chatId);
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem(CHATS_STORAGE_KEY, JSON.stringify(list));
        }
      } catch (_) {}
    }
    if (activeChatId === chatId) {
      activeChatId = null;
      chatHistory = [];
    }
  }

  async function clearAllSavedChats() {
    if (ns.AIChatStore && typeof ns.AIChatStore.clearAllChats === 'function') {
      await ns.AIChatStore.clearAllChats();
    } else {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.removeItem(CHATS_STORAGE_KEY);
        }
      } catch (_) {}
    }
    cachedChatsList = [];
    activeChatId = null;
    chatHistory = [];
  }

  async function getChatsStorageStats() {
    if (ns.AIChatStore && typeof ns.AIChatStore.getStorageStats === 'function') {
      return ns.AIChatStore.getStorageStats();
    }
    const list = await loadSavedChatsAsync();
    return { count: list.length, imageCount: 0, totalKb: list.length ? 4 : 0 };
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
      if (id.includes('abliterated')) return 'MateTic IA Libre' + freeTag;
      if (id.includes('math')) return 'MateTic IA Cálculo' + freeTag;
      if (id.includes('deepseek')) return 'MateTic IA Razonamiento' + freeTag;
      if (id.includes('0.5b')) return 'MateTic IA Ligera' + freeTag;
      if (id.includes('1.5b')) return 'MateTic IA Media' + freeTag;
      if (id.includes('3b')) return 'MateTic IA Avanzada' + freeTag;
      return 'MateTic IA' + freeTag;
    }
    return 'MateTic IA Instantánea' + freeTag;
  }

  function getModelCompactLabel() {
    const llm = ns.Native && ns.Native.LLM;
    const freeTag = getPrefs().aiFreeModeUnlocked ? ' 🔓' : '';
    if (llm && typeof llm.isModelLoaded === 'function' && llm.isModelLoaded()) {
      const id = String(llm.getLoadedModelId?.() || '');
      if (id.includes('abliterated')) return 'Libre' + freeTag;
      if (id.includes('math')) return 'Cálculo' + freeTag;
      if (id.includes('deepseek')) return 'Razonamiento' + freeTag;
      if (id.includes('0.5b')) return 'Ligera' + freeTag;
      if (id.includes('1.5b')) return 'Media' + freeTag;
      if (id.includes('3b')) return 'Avanzada' + freeTag;
      return 'Local' + freeTag;
    }
    return 'Instantánea' + freeTag;
  }

  function getOptionsPillLabel() {
    return 'Ajustes';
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

  function buildAiStarImg(size = 28, extraClass = '') {
    const px = Math.max(16, Math.round(Number(size) || 28));
    const cls = extraClass ? `ai-star-img ${extraClass}` : 'ai-star-img';
    return `<img src="icons/matetic-ai-star.png" alt="" class="${cls}" width="${px}" height="${px}" decoding="async" />`;
  }

  function getAiConnectionStatus(downloadState) {
    if (downloadState && downloadState.status === 'downloading') {
      return { stateClass: 'is-downloading', label: `Descargando ${downloadState.percent || 0}%` };
    }
    if (activeGeneration) {
      return { stateClass: 'is-loading', label: 'Respondiendo…' };
    }
    const llm = ns.Native && ns.Native.LLM;
    if (llm && typeof llm.isModelLoaded === 'function' && llm.isModelLoaded()) {
      return { stateClass: 'is-ready', label: 'Modelo activo' };
    }
    if (ns.AIOrchestrator && typeof ns.AIOrchestrator.ask === 'function') {
      return { stateClass: 'is-ready', label: 'Listo' };
    }
    return { stateClass: 'is-error', label: 'No disponible' };
  }

  const CHATS_DRAWER_ICON_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6A2.5 2.5 0 0 1 16.5 15H11l-4 3.5V15H7.5A2.5 2.5 0 0 1 5 12.5z"/><line x1="9" y1="8.2" x2="15" y2="8.2"/><line x1="9" y1="11.2" x2="13" y2="11.2"/></svg>';
  const MATH_SIGMA_SVG = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 5H7l6.5 7L7 19h11"/></svg>';
  const CAMERA_ICON_SVG = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h2l1.4-2h4.2l1.4 2h2A2.5 2.5 0 0 1 20 8.5v9A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.2"/></svg>';
  const COPY_ICON_SVG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.2"/><path d="M5 15H4.5A2.5 2.5 0 0 1 2 12.5v-8A2.5 2.5 0 0 1 4.5 2h8A2.5 2.5 0 0 1 15 4.5V5"/></svg>';
  const CHECK_ICON_SVG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
  const REPEAT_ICON_SVG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>';
  const EDIT_ICON_SVG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4z"/></svg>';

  function toLatexFragment(expr) {
    let s = String(expr || '').trim();
    s = s.replace(/\*\*/g, '^')
      .replace(/sqrt\(([^)]+)\)/gi, '\\sqrt{$1}')
      .replace(/\bsin\(/gi, '\\sin(')
      .replace(/\bcos\(/gi, '\\cos(')
      .replace(/\btan\(/gi, '\\tan(')
      .replace(/\bln\(/gi, '\\ln(')
      .replace(/\bpi\b/gi, '\\pi')
      .replace(/<=/g, '\\le ')
      .replace(/>=/g, '\\ge ')
      .replace(/\s*\*\s*/g, '\\cdot ');
    s = s.replace(/\^\(([^)]+)\)/g, '^{$1}');
    return s;
  }

  function formatSuggestionChipHtml(promptText) {
    const raw = String(promptText || '').trim();
    if (!raw) return '';
    let rich = raw;
    const matM = raw.match(/^\[\[\s*([^,\]]+)\s*,\s*([^\]]+)\s*\]\s*,\s*\[\s*([^,\]]+)\s*,\s*([^\]]+)\s*\]\]$/);
    if (/Determinante de \[\[/.test(raw)) {
      const m = raw.match(/Determinante de \[\[\s*([^,\]]+)\s*,\s*([^\]]+)\s*\]\s*,\s*\[\s*([^,\]]+)\s*,\s*([^\]]+)\s*\]\]/i);
      if (m) rich = `Determinante $\\begin{pmatrix}${m[1]} & ${m[2]} \\\\ ${m[3]} & ${m[4]}\\end{pmatrix}$`;
    } else if (/^Integral de ([^\s]+) a ([^\s]+) de (.+)$/i.test(raw)) {
      const m = raw.match(/^Integral de ([^\s]+) a ([^\s]+) de (.+)$/i);
      const a = m[1].toLowerCase() === 'pi' ? '\\pi' : m[1];
      const b = m[2].toLowerCase() === 'pi' ? '\\pi' : m[2];
      rich = `$\\int_{${a}}^{${b}} (${toLatexFragment(m[3])})\\,dx$`;
    } else if (/^Integral de (.+)$/i.test(raw)) {
      const m = raw.match(/^Integral de (.+)$/i);
      rich = `$\\int (${toLatexFragment(m[1])})\\,dx$`;
    } else if (/^L[ií]mite cuando x tiende a ([^\s]+) de (.+)$/i.test(raw)) {
      const m = raw.match(/^L[ií]mite cuando x tiende a ([^\s]+) de (.+)$/i);
      const t = /infinito/i.test(m[1]) ? '\\infty' : m[1];
      rich = `$\\lim_{x \\to ${t}} ${toLatexFragment(m[2])}$`;
    } else if (/^Combinaciones de (\d+) en (\d+)$/i.test(raw)) {
      const m = raw.match(/^Combinaciones de (\d+) en (\d+)$/i);
      rich = `Combinaciones $\\binom{${m[1]}}{${m[2]}}$`;
    } else if (/^Simplifica ra[ií]z de (\d+)$/i.test(raw)) {
      const m = raw.match(/^Simplifica ra[ií]z de (\d+)$/i);
      rich = `Simplifica $\\sqrt{${m[1]}}$`;
    } else if (/^(Segunda |Tercera )?Derivada de (.+)$/i.test(raw)) {
      const m = raw.match(/^(Segunda |Tercera )?Derivada de (.+)$/i);
      const ord = /segunda/i.test(m[1] || '') ? '^2' : (/tercera/i.test(m[1] || '') ? '^3' : '');
      const cleanExpr = m[2].replace(/\s+paso a paso$/i, '');
      rich = `$\\frac{d${ord}}{dx${ord}}(${toLatexFragment(cleanExpr)})$`;
    } else if (/^Recta tangente a (.+?) en x\s*=\s*([^\s?]+)$/i.test(raw)) {
      const m = raw.match(/^Recta tangente a (.+?) en x\s*=\s*([^\s?]+)$/i);
      rich = `Recta tangente a $${toLatexFragment(m[1])}$ en $x = ${m[2]}$`;
    } else if (/^Sistema (.+?) y (.+)$/i.test(raw)) {
      const m = raw.match(/^Sistema (.+?) y (.+)$/i);
      rich = `Sistema $${toLatexFragment(m[1])}$ y $${toLatexFragment(m[2])}$`;
    } else if (/^(Distancia|Pendiente|Punto medio) entre (\([^)]+\)) y (\([^)]+\))$/i.test(raw)) {
      const m = raw.match(/^(Distancia|Pendiente|Punto medio) entre (\([^)]+\)) y (\([^)]+\))$/i);
      rich = `${m[1]} entre $${m[2]}$ y $${m[3]}$`;
    } else if (/^(Resuelve|Factoriza|Inecuaci[oó]n|Racionaliza|Completa el cuadrado de) (.+)$/i.test(raw)) {
      const m = raw.match(/^(Resuelve|Factoriza|Inecuaci[oó]n|Racionaliza|Completa el cuadrado de) (.+)$/i);
      rich = `${m[1]} $${toLatexFragment(m[2])}$`;
    } else if (/^¿Cu[aá]nto vale ([^?]+)\?$/i.test(raw)) {
      const m = raw.match(/^¿Cu[aá]nto vale ([^?]+)\?$/i);
      rich = `¿Cuánto vale $${toLatexFragment(m[1])}$?`;
    } else if (!matM && /\S+\^[0-9({]/.test(raw)) {
      rich = raw.replace(/\b[a-zA-Z0-9()]+\^[0-9({][a-zA-Z0-9()+\-*/^{}]*/g, (seg) => `$${toLatexFragment(seg)}$`);
    }
    return renderRich(rich);
  }

  function buildEmptyStateMarkup() {
    const suggestions = getSuggestedPrompts();
    const qObj = getWelcomeQuote();
    return `
      <div class="ai-chat-empty ai-v5-welcome">
        <div class="ai-empty-star" aria-hidden="true">${buildAiStarImg(44, 'ai-welcome-star')}</div>
        <strong>¿Qué vamos a resolver hoy?</strong>
        <p>Escribe tu duda matemática, adjunta una foto o arma fórmulas con el editor.</p>
        ${qObj ? `
          <blockquote class="ai-welcome-quote">
            <span>«${escapeHtml(qObj.quote)}»</span>
            <footer>— ${escapeHtml(qObj.author)} · <em>${escapeHtml(qObj.area)}</em></footer>
          </blockquote>
        ` : ''}
        <div class="ai-suggestions-row ai-v5-suggestions-grid" aria-label="Ejemplos de consulta rápida">
          ${suggestions.map((s) => `<button type="button" class="ai-suggestion-chip" data-ai-suggest="${escapeHtml(s)}">${formatSuggestionChipHtml(s)}</button>`).join('')}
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
      text = '<strong>MateTic IA Instantánea</strong> activa y modelos locales listos para descargar.';
    } else if (native) {
      text = '<strong>App instalada:</strong> MateTic IA Instantánea lista sin conexión.';
    } else if (isIos) {
      text = '<strong>Aviso iPhone/iPad:</strong> aquí funciona MateTic IA Instantánea sin conexión.';
    } else {
      text = '<strong>Versión web:</strong> aquí funciona MateTic IA Instantánea; los modelos descargables están en la app Android.';
    }
    return `<div class="ai-platform-notice" id="ai-platform-notice" role="note">ℹ️ ${text}</div>`;
  }

  function buildModelsPanelMarkup() {
    return `
      <section class="ai-models-panel ai-popover-sheet" id="ai-models-panel" aria-label="Selector e instalador de modelos locales" hidden>
        ${buildPlatformNoticeMarkup()}
        <div class="ai-models-panel-head">
          <div>
            <strong>Modelos de IA</strong>
            <span class="ai-models-hw-line" id="ai-models-hw-line">Detectando hardware del dispositivo…</span>
          </div>
        </div>
        <div class="ai-models-toolbar">
          <input type="search" id="ai-models-search" class="ws-input-control ai-panel-search" placeholder="Buscar modelo…" aria-label="Buscar modelo de IA" />
          <div class="ai-models-filters" id="ai-models-filters" role="group" aria-label="Filtrar modelos">
            <button type="button" class="ai-filter-chip is-active" data-ai-model-filter="todos">Todos</button>
            <button type="button" class="ai-filter-chip" data-ai-model-filter="incluidos">Incluidos</button>
            <button type="button" class="ai-filter-chip" data-ai-model-filter="descargables">Descargables</button>
          </div>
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
            <strong>💬 Tus conversaciones</strong>
            <span class="ai-models-hw-line" id="ai-chats-storage-line">Guardados en tu dispositivo</span>
          </div>
          <div class="ai-chats-head-btns">
            <button type="button" class="btn btn-primary btn-sm" id="btn-ai-new-chat">+ Nuevo</button>
            <button type="button" class="btn btn-glass btn-sm ai-icon-btn" id="btn-ai-chats-close" aria-label="Cerrar historial de chats">✕</button>
          </div>
        </div>
        <div class="ai-chats-search-wrap" id="ai-chats-search-wrap" hidden>
          <input type="search" id="ai-chats-search" class="ws-input-control ai-panel-search" placeholder="Buscar conversación…" aria-label="Buscar en tus conversaciones" />
        </div>
        <div class="ai-chats-list" id="ai-chats-list"></div>
        <div class="ai-chats-footer">
          <button type="button" class="btn btn-outline btn-sm ai-delete-all-subtle" id="btn-ai-delete-all-chats">🗑️ Borrar todos los chats</button>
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
    currentLength = getSavedLength();
    return `
      ${buildModelsPanelMarkup()}

      <div class="ai-v5-studio-grid">
        <div class="ai-chats-scrim" id="ai-chats-scrim" hidden></div>
        ${buildChatsPanelMarkup()}

        <div class="ai-v5-main-col" id="ai-v5-main-col">
          <div class="ai-activate-banner" id="ai-activate-banner" hidden>
            <span class="ai-activate-banner-text" id="ai-activate-banner-text">Modelo descargado (inactivo)</span>
            <div class="ai-activate-banner-actions">
              <button type="button" class="btn btn-primary btn-sm" id="btn-ai-quick-activate">▶ Activar</button>
              <button type="button" class="btn btn-glass btn-sm" id="btn-ai-dismiss-activate" aria-label="Ocultar aviso">✕</button>
            </div>
          </div>

          <div class="ai-bg-generation-banner" id="ai-bg-generation-banner" role="status" aria-live="polite" hidden>
            <span class="ai-bg-gen-text" id="ai-bg-gen-text">✍️ Otro chat sigue escribiendo…</span>
            <div class="ai-bg-gen-actions">
              <button type="button" class="btn btn-primary btn-sm" id="btn-ai-bg-view">Ver chat</button>
              <button type="button" class="btn btn-outline btn-sm" id="btn-ai-bg-stop">■ Detener</button>
              <button type="button" class="btn btn-glass btn-sm" id="btn-ai-bg-dismiss" aria-label="Ocultar aviso" hidden>✕</button>
            </div>
          </div>

          <div class="ai-chat-thread" id="ai-chat-thread" aria-live="polite">
            ${buildEmptyStateMarkup()}
          </div>

          <div class="ai-gemini-dock" id="ai-gemini-dock">
            <div class="ai-options-popover ai-popover-sheet" id="ai-options-popover" role="dialog" aria-label="Opciones de estilo, pensamiento y longitud" hidden>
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
              <div class="ai-opt-group">
                <span class="ai-opt-label">Longitud de respuesta</span>
                <div class="ai-length-switch" role="group" aria-label="Longitud de respuesta de MateTic AI">
                  <button type="button" class="settings-seg-btn ${currentLength === 'corta' ? 'is-active' : ''}" data-ai-length="corta" aria-pressed="${currentLength === 'corta'}">✂️ Corta</button>
                  <button type="button" class="settings-seg-btn ${currentLength === 'media' ? 'is-active' : ''}" data-ai-length="media" aria-pressed="${currentLength === 'media'}">📄 Media</button>
                  <button type="button" class="settings-seg-btn ${currentLength === 'larga' ? 'is-active' : ''}" data-ai-length="larga" aria-pressed="${currentLength === 'larga'}">📚 Larga</button>
                </div>
              </div>
              <div class="ai-options-precision-note ${currentEffort === 'rapido' || currentLength === 'corta' ? 'is-caution' : ''}" id="ai-options-precision-note" role="status" aria-live="polite">
                ${escapeHtml(getDepthPrecisionNotice(currentEffort, currentLength))}
              </div>
            </div>

            <div class="ai-photo-source-popover ai-popover-sheet" id="ai-photo-source-popover" role="dialog" aria-label="Elegir origen de la foto" hidden>
              <button type="button" class="ai-photo-source-btn" id="btn-ai-photo-camera">📸 Tomar foto con cámara</button>
              <button type="button" class="ai-photo-source-btn" id="btn-ai-photo-gallery">🖼️ Subir desde galería / archivos</button>
            </div>

            <section class="ai-math-composer-panel ai-math-sheet ai-popover-sheet" id="ai-math-composer-panel" aria-label="Teclado matemático para MateTic AI" hidden>
              <div class="ai-math-sheet-sticky">
                <div class="ai-math-sheet-head">
                  <div class="ai-math-kb-notice" id="ai-math-kb-notice">
                    <strong>Editor matemático:</strong> arma tu fórmula y toca <em>Usar en chat</em>.
                  </div>
                  <div class="ai-math-sheet-actions">
                    <button type="button" class="btn btn-outline btn-sm ai-math-expand-btn" id="btn-ai-math-expand" aria-pressed="false" title="Ampliar editor matemático">⛶ Ampliar</button>
                    <button type="button" class="btn btn-glass btn-sm ai-icon-btn" id="btn-ai-math-close" aria-label="Cerrar teclado matemático">✕</button>
                  </div>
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
              <input type="file" id="ai-image-camera-input" accept="image/*" capture="environment" hidden />
              <div class="ai-image-preview-chip" id="ai-image-preview-chip" hidden>
                <img id="ai-image-preview-thumb" alt="Vista previa adjunta (toca para inspeccionar)" title="Toca para inspeccionar imagen" />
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
                  <button type="button" class="btn btn-outline btn-sm ai-math-kb-toggle" id="btn-ai-toggle-math-kb" aria-expanded="false" aria-controls="ai-math-composer-panel" title="Editor de expresiones matemáticas" aria-label="Editor de expresiones matemáticas">
                    ${MATH_SIGMA_SVG}
                  </button>
                  <button type="button" class="btn btn-outline btn-sm ai-attach-img-btn" id="btn-ai-attach-image" aria-expanded="false" aria-controls="ai-photo-source-popover" title="Tomar foto o subir imagen" aria-label="Tomar foto o subir imagen">
                    ${CAMERA_ICON_SVG}
                  </button>
                  <button type="button" class="ai-options-pill-btn" id="btn-ai-toggle-options" aria-expanded="false" aria-controls="ai-options-popover" title="Ajustes de respuesta de MateTic AI">
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/>
                      <line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/>
                      <line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/>
                      <line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>
                    </svg>
                    <span id="ai-options-pill-label">Ajustes</span>
                  </button>
                </div>
                <button type="submit" class="btn btn-primary ai-send-btn" id="btn-ai-send" title="Enviar consulta" aria-label="Enviar consulta">↑</button>
              </div>
            </form>
          </div>
        </div>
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
    const chatsScrim = root.querySelector('#ai-chats-scrim');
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

    const photoSourcePopover = root.querySelector('#ai-photo-source-popover');
    const cameraInput = root.querySelector('#ai-image-camera-input');
    const photoCamBtn = root.querySelector('#btn-ai-photo-camera');
    const photoGalleryBtn = root.querySelector('#btn-ai-photo-gallery');

    let downloadState = { modelId: null, percent: 0, status: 'idle', downloadedBytes: 0, totalBytes: 0 };
    let unsubProgress = () => {};
    let activateCandidateId = null;
    let activateDismissed = false;
    let pendingImage = null;

    const bgBannerEl = root.querySelector('#ai-bg-generation-banner');
    const bgBannerTextEl = root.querySelector('#ai-bg-gen-text');
    const bgBannerViewBtn = root.querySelector('#btn-ai-bg-view');
    const bgBannerStopBtn = root.querySelector('#btn-ai-bg-stop');
    const bgBannerDismissBtn = root.querySelector('#btn-ai-bg-dismiss');
    let completedBgNotice = null;

    function syncBackgroundGenBanner() {
      if (!bgBannerEl || !bgBannerTextEl) return;
      if (activeGeneration && activeGeneration.chatId !== activeChatId) {
        completedBgNotice = null;
        const label = activeGeneration.chatTitle || 'Chat anterior';
        bgBannerTextEl.textContent = activeGeneration.partialText
          ? `✍️ «${label}» sigue escribiendo…`
          : `⏳ «${label}» está pensando…`;
        bgBannerEl.classList.remove('is-done');
        bgBannerEl.hidden = false;
        if (bgBannerStopBtn) bgBannerStopBtn.hidden = false;
        if (bgBannerDismissBtn) bgBannerDismissBtn.hidden = true;
        return;
      }
      if (completedBgNotice && completedBgNotice.chatId !== activeChatId) {
        bgBannerTextEl.textContent = `✓ «${completedBgNotice.chatTitle || 'Chat anterior'}» terminó de responder`;
        bgBannerEl.classList.add('is-done');
        bgBannerEl.hidden = false;
        if (bgBannerStopBtn) bgBannerStopBtn.hidden = true;
        if (bgBannerDismissBtn) bgBannerDismissBtn.hidden = false;
        return;
      }
      bgBannerEl.hidden = true;
      bgBannerEl.classList.remove('is-done');
    }

    function finalizeStoppedGeneration(gen) {
      if (!gen || gen.finalized) return;
      gen.finalized = true;
      gen.abortRequested = true;
      try { ns.Native?.LLM?.stopGeneration?.(); } catch (_) {}
      const stoppedText = gen.partialText || 'Respuesta detenida por el usuario.';
      const finalEntry = {
        role: 'assistant',
        blocked: false,
        effort: gen.effort,
        responseLength: gen.responseLength,
        content: stoppedText,
        steps: [],
        toolSug: null,
        topicLabel: 'MateTic AI (detenido)',
        graphExpr: null,
        sourceQuery: gen.query,
        sourceImage: gen.imageSnapshot || null,
        cannotSolveDirectly: false
      };
      if (Array.isArray(gen.targetMessages)) {
        const idx = gen.targetMessages.indexOf(gen.pendingEntry);
        if (idx >= 0) gen.targetMessages[idx] = finalEntry;
        else gen.targetMessages.push(finalEntry);
        persistChatRecord(gen.chatId, gen.targetMessages);
      }
      if (activeGeneration === gen) {
        activeGeneration = null;
      }
      if (mountedSurface && mountedSurface.chatId === gen.chatId) {
        chatHistory = gen.targetMessages || chatHistory;
        mountedSurface.setSendButtonState?.(false);
        if (mountedSurface.thinkingBubble) {
          mountedSurface.thinkingBubble.closest?.('.ai-assistant-msg-row')?.classList?.remove('is-thinking');
          mountedSurface.populateAssistantBubble?.(mountedSurface.thinkingBubble, finalEntry);
          mountedSurface.thinkingBubble = null;
          mountedSurface.streamLiveEl = null;
        } else {
          mountedSurface.appendBubble?.(finalEntry);
        }
      }
      syncBackgroundGenBanner();
      renderChatsPanel?.();
    }

    bgBannerViewBtn?.addEventListener('click', async () => {
      const targetId = (activeGeneration && activeGeneration.chatId) || (completedBgNotice && completedBgNotice.chatId);
      if (!targetId) return;
      completedBgNotice = null;
      ns.Haptics?.light?.();
      if (activeGeneration && activeGeneration.chatId === targetId) {
        activeChatId = targetId;
        chatHistory = Array.isArray(activeGeneration.targetMessages) ? activeGeneration.targetMessages.slice() : chatHistory;
        renderThreadFromHistory(chatHistory);
        syncBackgroundGenBanner();
        return;
      }
      const found = await loadFullChatAsync(targetId);
      if (found) {
        activeChatId = found.id;
        chatHistory = Array.isArray(found.messages) ? found.messages.slice() : [];
        renderThreadFromHistory(chatHistory);
        syncBackgroundGenBanner();
      }
    });

    bgBannerStopBtn?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      if (activeGeneration) finalizeStoppedGeneration(activeGeneration);
    });

    bgBannerDismissBtn?.addEventListener('click', () => {
      completedBgNotice = null;
      syncBackgroundGenBanner();
    });

    function autoSizeTextarea() {
      if (!inputEl) return;
      inputEl.style.height = 'auto';
      inputEl.style.height = `${Math.min(108, Math.max(36, inputEl.scrollHeight))}px`;
    }

    function bindThinkingStopBtn(bubbleEl, genRef = null) {
      bubbleEl?.querySelector('[data-ai-stop-thinking]')?.addEventListener('click', () => {
        ns.Haptics?.light?.();
        const target = genRef || activeGeneration;
        if (target) finalizeStoppedGeneration(target);
      });
    }

    function setSendButtonState(stopping) {
      if (!sendBtn) return;
      const isThisStopping = Boolean(stopping);
      sendBtn.classList.toggle('is-stopping', isThisStopping);
      if (isThisStopping) {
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
      if (lbl) lbl.textContent = getModelCompactLabel();
      const dot = root.querySelector('#ai-topbar-status-dot');
      if (dot) {
        const st = getAiConnectionStatus(downloadState);
        dot.className = `ai-live-dot ${st.stateClass}`;
        dot.title = st.label;
      }
      const dlBadge = root.querySelector('#ai-topbar-download-badge');
      if (dlBadge) {
        if (downloadState && downloadState.status === 'downloading') {
          dlBadge.textContent = `⬇️ ${downloadState.percent || 0}%`;
          dlBadge.hidden = false;
        } else {
          dlBadge.hidden = true;
        }
      }
    }

    function scrollThreadIfNearBottom(force = false) {
      if (!threadEl) return;
      const dist = threadEl.scrollHeight - threadEl.scrollTop - threadEl.clientHeight;
      if (force || dist < 96) {
        threadEl.scrollTop = threadEl.scrollHeight;
      }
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
      { key: 'photo', panel: photoSourcePopover, trigger: attachImgBtn },
      { key: 'math', panel: mathPanel, trigger: mathToggleBtn }
    ];

    const syncTopbarNewChatVisibility = () => {
      const topNewBtn = root.querySelector('#btn-ai-topbar-new-chat');
      if (topNewBtn) topNewBtn.hidden = false;
    };

    function setChatsDrawerOpen(open) {
      if (!chatsPanel) return;
      if (open) {
        chatsPanel.hidden = false;
        if (chatsScrim) chatsScrim.hidden = false;
        requestAnimationFrame(() => chatsPanel.classList.add('is-open'));
        chatsToggleBtn?.classList?.add('is-active');
        chatsToggleBtn?.setAttribute('aria-expanded', 'true');
        renderChatsPanel();
      } else {
        chatsPanel.classList.remove('is-open');
        chatsPanel.hidden = true;
        if (chatsScrim) chatsScrim.hidden = true;
        chatsToggleBtn?.classList?.remove('is-active');
        chatsToggleBtn?.setAttribute('aria-expanded', 'false');
      }
      syncTopbarNewChatVisibility();
    }

    function closeAllPopovers(exceptKey = null) {
      for (const p of popovers) {
        if (p.key === exceptKey) continue;
        if (p.key === 'chats') {
          setChatsDrawerOpen(false);
          continue;
        }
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
      threadEl.querySelector('[data-ai-open-catalog]')?.addEventListener('click', () => {
        modelsToggleBtn?.click();
      });
    }

    function openImageLightbox(dataUrl, ocrText = '') {
      if (!dataUrl || typeof document === 'undefined' || !document.body) return;
      document.getElementById('ai-image-lightbox')?.remove();
      let zoom = 1;
      const box = document.createElement('div');
      box.id = 'ai-image-lightbox';
      box.className = 'ai-image-lightbox no-print';
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true');
      box.setAttribute('aria-label', 'Inspeccionar imagen');
      box.innerHTML = `
        <div class="ai-lightbox-topbar">
          <strong class="ai-lightbox-title">🔍 Inspección de imagen</strong>
          <div class="ai-lightbox-controls">
            <button type="button" class="btn btn-glass btn-sm" id="btn-ai-lb-zoom-out" aria-label="Alejar">−</button>
            <span class="ai-lightbox-zoom-label" id="ai-lb-zoom-lbl">100%</span>
            <button type="button" class="btn btn-glass btn-sm" id="btn-ai-lb-zoom-in" aria-label="Acercar">+</button>
            <button type="button" class="btn btn-glass btn-sm" id="btn-ai-lb-close" aria-label="Cerrar visor">✕</button>
          </div>
        </div>
        <div class="ai-lightbox-stage" id="ai-lb-stage">
          <img id="ai-lb-img" src="${dataUrl}" alt="Imagen adjunta ampliada" />
        </div>
        ${ocrText ? `<div class="ai-lightbox-ocr"><strong>Texto detectado:</strong> <span>${escapeHtml(ocrText)}</span></div>` : ''}
      `;
      document.body.appendChild(box);
      const imgEl = box.querySelector('#ai-lb-img');
      const zoomLbl = box.querySelector('#ai-lb-zoom-lbl');
      const applyZoom = (next) => {
        zoom = Math.max(0.75, Math.min(3.5, Number(next.toFixed(2))));
        if (imgEl) imgEl.style.transform = `scale(${zoom})`;
        if (zoomLbl) zoomLbl.textContent = `${Math.round(zoom * 100)}%`;
      };
      box.querySelector('#btn-ai-lb-zoom-in')?.addEventListener('click', () => { ns.Haptics?.light?.(); applyZoom(zoom + 0.4); });
      box.querySelector('#btn-ai-lb-zoom-out')?.addEventListener('click', () => { ns.Haptics?.light?.(); applyZoom(zoom - 0.4); });
      imgEl?.addEventListener('dblclick', () => { ns.Haptics?.light?.(); applyZoom(zoom > 1.2 ? 1 : 2.2); });
      const closeBox = () => {
        document.removeEventListener('keydown', onLbKey);
        box.remove();
      };
      const onLbKey = (ev) => {
        if (ev.key === 'Escape') { ev.stopPropagation(); closeBox(); }
      };
      document.addEventListener('keydown', onLbKey);
      box.querySelector('#btn-ai-lb-close')?.addEventListener('click', closeBox);
      box.addEventListener('click', (ev) => {
        if (ev.target === box || ev.target.id === 'ai-lb-stage') closeBox();
      });
    }

    function showAiDeleteConfirm({ title, message, confirmLabel = 'Eliminar permanentemente', icon = '⚠️', neutral = false, onConfirm }) {
      if (typeof document === 'undefined' || !document.body) return;
      document.getElementById('ai-delete-confirm-overlay')?.remove();
      const overlay = document.createElement('div');
      overlay.id = 'ai-delete-confirm-overlay';
      overlay.className = 'ai-confirm-overlay no-print';
      overlay.setAttribute('role', 'alertdialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.innerHTML = `
        <div class="ai-confirm-card">
          <h3>${icon ? `${escapeHtml(icon)} ` : ''}${escapeHtml(title)}</h3>
          <p>${escapeHtml(message)}</p>
          <div class="ai-confirm-actions">
            <button type="button" class="btn btn-outline btn-sm" id="btn-ai-confirm-cancel">Cancelar</button>
            <button type="button" class="btn ${neutral ? 'btn-primary' : 'btn-danger-outline'} btn-sm" id="btn-ai-confirm-ok">${escapeHtml(confirmLabel)}</button>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);
      const closeConfirm = () => overlay.remove();
      overlay.querySelector('#btn-ai-confirm-cancel')?.addEventListener('click', () => { ns.Haptics?.light?.(); closeConfirm(); });
      overlay.querySelector('#btn-ai-confirm-ok')?.addEventListener('click', async () => {
        ns.Haptics?.confirm?.();
        closeConfirm();
        if (typeof onConfirm === 'function') await onConfirm();
      });
      overlay.addEventListener('click', (ev) => { if (ev.target === overlay) closeConfirm(); });
    }

    function resetToFreshChat() {
      activeChatId = null;
      chatHistory = [];
      clearPendingImage();
      if (mountedSurface) mountedSurface.chatId = null;
      if (threadEl) {
        threadEl.innerHTML = buildEmptyStateMarkup();
        bindEmptySuggestionChips();
      }
      setSendButtonState(false);
    }

    function renderThreadFromHistory(msgs) {
      if (!threadEl) return;
      threadEl.innerHTML = '';
      if (!msgs || !msgs.length) {
        threadEl.innerHTML = buildEmptyStateMarkup();
        bindEmptySuggestionChips();
        if (mountedSurface) {
          mountedSurface.thinkingBubble = null;
          mountedSurface.streamLiveEl = null;
        }
        setSendButtonState(false);
        return;
      }
      let liveBubble = null;
      let liveStreamEl = null;
      msgs.forEach((item) => {
        if (item && item.pending) {
          const row = document.createElement('div');
          row.className = 'ai-assistant-msg-row is-thinking';
          row.setAttribute('data-ai-role', 'assistant');
          const avatar = document.createElement('div');
          avatar.className = 'ai-msg-avatar';
          avatar.setAttribute('aria-hidden', 'true');
          avatar.innerHTML = buildAiStarImg(28, 'ai-star-spin');
          const thinkingBubble = document.createElement('div');
          thinkingBubble.className = 'ai-chat-bubble is-assistant is-thinking';
          const liveText = (activeGeneration && activeGeneration.chatId === activeChatId && activeGeneration.partialText)
            ? activeGeneration.partialText
            : (item.content || '');
          thinkingBubble.innerHTML = `
            <div class="ai-thinking-row">
              <span class="ai-thinking-dots" aria-hidden="true"><span></span><span></span><span></span></span>
              <span>Pensando (${escapeHtml(item.effort || currentEffort)})…</span>
              <button type="button" class="ai-inline-stop-btn" data-ai-stop-thinking>■ Detener</button>
            </div>
            <div class="ai-bubble-text ai-stream-live">${liveText ? renderRichParagraphs(liveText) : ''}</div>
          `;
          bindThinkingStopBtn(thinkingBubble, activeGeneration);
          row.appendChild(avatar);
          row.appendChild(thinkingBubble);
          threadEl.appendChild(row);
          liveBubble = thinkingBubble;
          liveStreamEl = thinkingBubble.querySelector('.ai-stream-live');
        } else {
          appendBubble(item);
        }
      });
      if (mountedSurface) {
        mountedSurface.chatId = activeChatId;
        mountedSurface.thinkingBubble = liveBubble;
        mountedSurface.streamLiveEl = liveStreamEl;
      }
      const isGeneratingThis = Boolean(activeGeneration && activeGeneration.chatId === activeChatId);
      setSendButtonState(isGeneratingThis);
      syncBackgroundGenBanner();
      threadEl.scrollTop = threadEl.scrollHeight;
    }

    const chatsSearchWrap = root.querySelector('#ai-chats-search-wrap');
    const chatsSearchInput = root.querySelector('#ai-chats-search');
    let chatsSearchQuery = '';
    let modelsSearchQuery = '';
    let modelsFilterMode = 'todos';

    async function renderChatsPanel() {
      if (!chatsListEl) return;
      const list = await loadSavedChatsAsync();
      const stats = await getChatsStorageStats();
      if (chatsStorageLine) {
        chatsStorageLine.textContent = list.length
          ? `${stats.count} ${stats.count === 1 ? 'chat' : 'chats'}${stats.imageCount ? ` · ${stats.imageCount} fotos` : ''} · ~${stats.totalKb} KB en tu dispositivo`
          : 'Sin chats guardados (0 KB)';
      }
      if (chatsSearchWrap) {
        chatsSearchWrap.hidden = list.length < 3;
      }
      if (!list.length) {
        chatsListEl.innerHTML = '<p class="ai-chats-empty">Aún no tienes chats guardados. Tus conversaciones y fotos aparecerán aquí.</p>';
        return;
      }
      const qLower = chatsSearchQuery.trim().toLowerCase();
      const filtered = qLower
        ? list.filter((c) => {
            const title = String(c.title || '').toLowerCase();
            const lastMsg = Array.isArray(c.messages) && c.messages.length ? String(c.messages[c.messages.length - 1]?.content || '').toLowerCase() : '';
            return title.includes(qLower) || lastMsg.includes(qLower);
          })
        : list;
      if (!filtered.length) {
        chatsListEl.innerHTML = '<p class="ai-chats-empty">Ninguna conversación coincide con tu búsqueda.</p>';
        return;
      }
      chatsListEl.innerHTML = filtered.map((c) => {
        const isCurrent = c.id === activeChatId;
        const isLive = Boolean(activeGeneration && activeGeneration.chatId === c.id);
        const msgs = Array.isArray(c.messages) ? c.messages : [];
        const msgCount = msgs.length;
        const imgCount = msgs.filter((m) => m && (m.imageId || m.imageDataUrl)).length;
        const lastRaw = msgs.length ? String(msgs[msgs.length - 1]?.displayText || msgs[msgs.length - 1]?.content || '').replace(/\s+/g, ' ').trim() : '';
        const preview = lastRaw.length > 68 ? lastRaw.slice(0, 67) + '…' : lastRaw;
        return `
          <div class="ai-chat-item ${isCurrent ? 'is-current' : ''}">
            <button type="button" class="ai-chat-item-open" data-ai-open-chat="${escapeHtml(c.id)}">
              <strong class="ai-chat-item-title">${escapeHtml(c.title || 'Conversación')}${isLive ? ' <span class="ai-chat-item-live-badge">⏳ Respondiendo…</span>' : ''}</strong>
              ${preview ? `<span class="ai-chat-item-preview">${escapeHtml(preview)}</span>` : ''}
              <span class="ai-chat-item-meta">${escapeHtml(formatChatDate(c.updatedAt))} · ${msgCount} mensajes${imgCount ? ` · 📷 ${imgCount}` : ''}</span>
            </button>
            <div class="ai-chat-item-actions">
              <button type="button" class="btn btn-glass btn-sm ai-icon-btn" data-ai-rename-chat="${escapeHtml(c.id)}" title="Renombrar chat" aria-label="Renombrar chat">✎</button>
              <button type="button" class="btn btn-glass btn-sm ai-icon-btn" data-ai-delete-chat="${escapeHtml(c.id)}" title="Borrar este chat" aria-label="Borrar este chat">🗑️</button>
            </div>
          </div>
        `;
      }).join('');

      chatsListEl.querySelectorAll('[data-ai-open-chat]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-ai-open-chat');
          const found = await loadFullChatAsync(id);
          if (!found || !threadEl) return;
          ns.Haptics?.light?.();
          if (activeGeneration && activeGeneration.chatId === id && Array.isArray(activeGeneration.targetMessages)) {
            activeChatId = id;
            chatHistory = activeGeneration.targetMessages.slice();
          } else {
            activeChatId = found.id;
            chatHistory = Array.isArray(found.messages) ? found.messages.slice() : [];
          }
          renderThreadFromHistory(chatHistory);
          closeAllPopovers();
        });
      });

      chatsListEl.querySelectorAll('[data-ai-rename-chat]').forEach((btn) => {
        btn.addEventListener('click', async (ev) => {
          ev.stopPropagation();
          const id = btn.getAttribute('data-ai-rename-chat');
          const item = list.find((c) => c.id === id);
          if (!id || !item) return;
          ns.Haptics?.light?.();
          const nextTitle = typeof window !== 'undefined' && typeof window.prompt === 'function'
            ? window.prompt('Nuevo título para la conversación:', item.title || '')
            : null;
          if (nextTitle && nextTitle.trim()) {
            await renameSavedChat(id, nextTitle);
            renderChatsPanel();
          }
        });
      });

      chatsListEl.querySelectorAll('[data-ai-delete-chat]').forEach((btn) => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const id = btn.getAttribute('data-ai-delete-chat');
          if (!id) return;
          ns.Haptics?.light?.();
          showAiDeleteConfirm({
            title: 'Borrar conversación',
            message: 'Este chat y todas sus fotos adjuntas se eliminarán permanentemente del dispositivo y no se podrán recuperar.',
            confirmLabel: 'Sí, borrar chat',
            onConfirm: async () => {
              const wasActive = activeChatId === id;
              await deleteSavedChat(id);
              if (wasActive) resetToFreshChat();
              renderChatsPanel();
            }
          });
        });
      });
    }

    chatsSearchInput?.addEventListener('input', () => {
      chatsSearchQuery = chatsSearchInput.value || '';
      renderChatsPanel();
    });

    function requestFreshChat() {
      if (!chatHistory || !chatHistory.length) {
        resetToFreshChat();
        closeAllPopovers();
        return;
      }
      showAiDeleteConfirm({
        title: '¿Quieres reiniciar este chat?',
        message: 'Se abrirá una conversación nueva. Tu conversación actual quedará guardada en tus chats anteriores.',
        confirmLabel: 'Sí, reiniciar chat',
        icon: '💬',
        neutral: true,
        onConfirm: () => {
          resetToFreshChat();
          closeAllPopovers();
        }
      });
    }

    root.querySelector('#btn-ai-new-chat')?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      requestFreshChat();
    });

    root.querySelector('#btn-ai-delete-all-chats')?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      showAiDeleteConfirm({
        title: 'Borrar todos los chats',
        message: 'Se eliminarán permanentemente todas tus conversaciones guardadas y sus fotos adjuntas. Esta acción no se puede deshacer.',
        confirmLabel: 'Sí, borrar todo',
        onConfirm: async () => {
          await clearAllSavedChats();
          resetToFreshChat();
          renderChatsPanel();
        }
      });
    });

    root.querySelector('#btn-ai-chats-close')?.addEventListener('click', () => setChatsDrawerOpen(false));
    chatsScrim?.addEventListener('click', () => setChatsDrawerOpen(false));

    chatsToggleBtn?.addEventListener('click', () => {
      if (!chatsPanel) return;
      ns.Haptics?.light?.();
      const willOpen = chatsPanel.hidden;
      closeAllPopovers(willOpen ? 'chats' : null);
      setChatsDrawerOpen(willOpen);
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
      const freeUnlocked = Boolean(getPrefs().aiFreeModeUnlocked);
      const visibleCatalog = catalog.filter((m) => !m.devOnly || freeUnlocked);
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

    const modelsSearchInput = root.querySelector('#ai-models-search');
    const modelsFilterBtns = root.querySelectorAll('[data-ai-model-filter]');

    modelsSearchInput?.addEventListener('input', () => {
      modelsSearchQuery = modelsSearchInput.value || '';
      renderModelsPanel();
    });
    modelsFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        modelsFilterMode = btn.getAttribute('data-ai-model-filter') || 'todos';
        modelsFilterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        ns.Haptics?.light?.();
        renderModelsPanel();
      });
    });

    async function renderModelsPanel() {
      if (!modelsListEl || !modelsHwEl) return;
      const nativeLlm = ns.Native && ns.Native.LLM;
      const isNativeAvailable = Boolean(nativeLlm && typeof nativeLlm.isAvailable === 'function' && nativeLlm.isAvailable());
      const catalog = (orch && Array.isArray(orch.MODEL_CATALOG)) ? orch.MODEL_CATALOG : [];
      const freeUnlocked = Boolean(getPrefs().aiFreeModeUnlocked);
      const visibleCatalog = catalog.filter((m) => !m.devOnly || freeUnlocked);
      const searchQ = modelsSearchQuery.trim().toLowerCase();
      const matchesFilter = (name, desc, isBuiltin) => {
        if (modelsFilterMode === 'incluidos' && !isBuiltin) return false;
        if (modelsFilterMode === 'descargables' && isBuiltin) return false;
        if (!searchQ) return true;
        return `${name} ${desc}`.toLowerCase().includes(searchQ);
      };

      const motorCardHtml = matchesFilter('MateTic IA Instantánea', 'cálculo simbólico exacto derivadas integrales límites álgebra enciclopedia predeterminado', true) ? `
        <article class="ai-model-card ${!(nativeLlm && nativeLlm.isModelLoaded?.()) ? 'is-loaded' : ''}">
          <div class="ai-model-card-head">
            <div class="ai-model-title-col">
              <strong>⚡ MateTic IA Instantánea</strong>
              <div class="ai-model-badges">
                <span class="ai-meta-pill">Modelo predeterminado · 0 MB</span>
                ${!(nativeLlm && nativeLlm.isModelLoaded?.()) ? '<span class="ai-status-dot-pill"><span class="ai-live-dot"></span>Activa</span>' : ''}
              </div>
            </div>
          </div>
          <p class="ai-model-desc">Cálculo simbólico exacto (derivadas, integrales, límites, álgebra) y enciclopedia al instante.</p>
          ${nativeLlm && nativeLlm.isModelLoaded?.() ? '<div class="ai-model-actions"><button type="button" class="btn btn-outline btn-sm" id="btn-ai-use-deterministic">▶ Usar MateTic IA Instantánea</button></div>' : ''}
        </article>
      ` : '';
      const builtinHtml = motorCardHtml;

      const builtinSection = builtinHtml ? `<div class="ai-models-section-title">Incluidos (sin descarga)</div>${builtinHtml}` : '';
      const fastCatalog = visibleCatalog.filter((m) => String(m.id || '').includes('0.5b') || String(m.id || '').includes('1.5b'));
      const specCatalog = visibleCatalog.filter((m) => !fastCatalog.includes(m));
      const renderWebCard = (m) => `
          <article class="ai-model-card">
            <div class="ai-model-card-head">
              <div class="ai-model-title-col">
                <strong>${escapeHtml(m.name)}</strong>
                <div class="ai-model-badges">
                  ${m.devOnly ? '<span class="ai-meta-pill is-profile">🔓 Libre</span>' : ''}
                  <span class="ai-meta-pill">${escapeHtml(m.approxSizeLabel)}</span>
                </div>
              </div>
              <button type="button" class="ai-model-info-btn" data-ai-model-origin="${escapeHtml(m.id)}" title="Detalles técnicos" aria-label="Detalles técnicos">!</button>
            </div>
            <p class="ai-model-desc">${escapeHtml(m.bestFor || m.description)}</p>
            <p class="ai-model-origin-note" data-ai-origin-note="${escapeHtml(m.id)}" hidden>${escapeHtml(m.baseInfo || '')}${m.minRamGb ? ` · RAM mín.: ${m.minRamGb} GB` : ''}</p>
          </article>
      `;

      if (!isNativeAvailable) {
        modelsHwEl.textContent = 'Disponible en la app Android (todo sin conexión)';
        const fastWeb = fastCatalog.filter((m) => matchesFilter(m.name, `${m.specialty || ''} ${m.bestFor || ''} ${m.description || ''}`, false));
        const specWeb = specCatalog.filter((m) => matchesFilter(m.name, `${m.specialty || ''} ${m.bestFor || ''} ${m.description || ''}`, false));
        const fastHtml = fastWeb.length ? `<div class="ai-models-section-title">Rápidos y recomendados</div>${fastWeb.map(renderWebCard).join('')}` : '';
        const specHtml = specWeb.length ? `<div class="ai-models-section-title">Especializados</div>${specWeb.map(renderWebCard).join('')}` : '';
        modelsListEl.innerHTML = builtinSection + fastHtml + specHtml;
        if (!modelsListEl.innerHTML.trim()) {
          modelsListEl.innerHTML = '<p class="ai-chats-empty">Ningún modelo coincide con tu búsqueda o filtro.</p>';
        }
        bindOriginButtons();
        return;
      }

      const caps = await nativeLlm.getCapabilities();
      const freeLabel = caps.freeStorageBytes ? ` · Libre: ${formatBytesLabel(caps.freeStorageBytes)}` : '';
      modelsHwEl.textContent = `RAM: ${caps.ramGb || '?'} GB · ${caps.cpuCores || '?'} núcleos${freeLabel}`;
      refreshPlatformNotice();

      const rawModels = Array.isArray(caps.models) && caps.models.length ? caps.models : catalog;
      const models = rawModels.filter((m) => {
        const meta = catalog.find((c) => c.id === m.id) || m;
        if (!((!m.devOnly && !meta.devOnly) || freeUnlocked)) return false;
        return matchesFilter(meta.name || m.name, `${meta.specialty || ''} ${meta.bestFor || ''} ${meta.description || ''}`, false);
      });
      modelsListEl.innerHTML = builtinHtml + models.map((m) => {
        const meta = catalog.find((c) => c.id === m.id) || m;
        const isDownloading = downloadState.modelId === m.id && downloadState.status === 'downloading';
        const isLoaded = Boolean(m.loaded || (caps.loadedModelId && caps.loadedModelId === m.id));
        const isInstalled = Boolean(m.installed);
        const sizeLbl = m.sizeBytes ? formatBytesLabel(m.sizeBytes) : (meta.approxSizeLabel || formatBytesLabel(m.expectedBytes));
        const statusLabel = isDownloading ? 'Descargando…' : isLoaded ? 'Activa' : isInstalled ? 'Descargado' : 'Disponible';

        return `
          <article class="ai-model-card ${isLoaded ? 'is-loaded' : ''}">
            <div class="ai-model-card-head">
              <div class="ai-model-title-col">
                <strong>${escapeHtml(meta.name || m.name)}</strong>
                <div class="ai-model-badges">
                  ${(m.devOnly || meta.devOnly) ? '<span class="ai-meta-pill is-profile">🔓 Modo Libre</span>' : ''}
                  ${isLoaded
                    ? '<span class="ai-status-dot-pill"><span class="ai-live-dot"></span>Activa</span>'
                    : `<span class="ai-meta-pill">${escapeHtml(statusLabel)}</span>`
                  }
                  ${m.recommended ? '<span class="ai-meta-pill is-profile">★ Recomendada</span>' : ''}
                </div>
              </div>
              <button type="button" class="ai-model-info-btn" data-ai-model-origin="${escapeHtml(m.id)}" title="Información del modelo base" aria-label="Información del modelo base">!</button>
            </div>
            <p class="ai-model-desc">${escapeHtml(meta.bestFor || meta.description || '')}</p>
            <details class="ai-model-tech-details">
              <summary>Detalles técnicos (${escapeHtml(sizeLbl)})</summary>
              <div class="ai-model-tech-body">
                <span><strong>Especialidad:</strong> ${escapeHtml(meta.specialty || meta.tierLabel || m.tierLabel || '')}</span>
                <span><strong>Tamaño:</strong> ${escapeHtml(sizeLbl)}${meta.minRamGb ? ` · <strong>RAM mín.:</strong> ${meta.minRamGb} GB` : ''}</span>
                ${meta.baseInfo ? `<span>${escapeHtml(meta.baseInfo)}</span>` : ''}
              </div>
            </details>
            <p class="ai-model-origin-note" data-ai-origin-note="${escapeHtml(m.id)}" hidden>${escapeHtml(meta.baseInfo || '')}</p>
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
                <button type="button" class="btn btn-primary btn-sm" data-ai-model-install="${escapeHtml(m.id)}" ${downloadState.status === 'downloading' ? 'disabled' : ''}>⬇️ Descargar (${escapeHtml(sizeLbl)})</button>
              `}
            </div>
          </article>
        `;
      }).join('');
      if (!modelsListEl.innerHTML.trim()) {
        modelsListEl.innerHTML = '<p class="ai-chats-empty">Ningún modelo coincide con tu búsqueda o filtro.</p>';
      }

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
          if (!id || downloadState.status === 'downloading') return;
          btn.disabled = true;
          ns.Haptics?.confirm?.();
          downloadState = { modelId: id, percent: 0, status: 'downloading', downloadedBytes: 0, totalBytes: 0 };
          syncModelPillLabel();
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
          if (res && res.ok) {
            const fill = modelsListEl.querySelector('.ai-model-progress .progress-fill');
            const lbl = modelsListEl.querySelector('.ai-model-progress span');
            if (fill) fill.style.width = '100%';
            if (lbl) lbl.textContent = '🧠 Descarga completa. Cargando modelo en memoria…';
            downloadState = { modelId: null, percent: 0, status: 'idle', downloadedBytes: 0, totalBytes: 0 };
            const effProfile = orch?.resolveEffortProfile ? orch.resolveEffortProfile(currentEffort) : { ctxSize: 2048, threads: 4 };
            await nativeLlm.loadModel(id, { ctxSize: effProfile.ctxSize, threads: effProfile.threads });
            ns.Preferences?.setPreference?.('aiPreferredModelId', id);
          } else {
            downloadState = { modelId: null, percent: 0, status: 'idle', downloadedBytes: 0, totalBytes: 0 };
            if (res && res.reason && res.reason !== 'cancelled' && modelsHwEl) {
              modelsHwEl.textContent = `No se pudo completar la descarga (${res.reason}). Intenta de nuevo.`;
            }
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
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-ai-model-delete');
          if (!id) return;
          ns.Haptics?.light?.();
          showAiDeleteConfirm({
            title: 'Eliminar modelo local',
            message: 'Se eliminará este modelo de tu dispositivo para liberar espacio. Podrás volver a descargarlo cuando lo necesites.',
            confirmLabel: 'Sí, eliminar modelo',
            onConfirm: async () => {
              await nativeLlm.deleteModel(id);
              renderModelsPanel();
              refreshActivateBanner();
            }
          });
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

    const syncPrecisionNotice = () => {
      const noteEl = root.querySelector('#ai-options-precision-note');
      if (!noteEl) return;
      noteEl.textContent = getDepthPrecisionNotice(currentEffort, currentLength);
      noteEl.classList.toggle('is-caution', currentEffort === 'rapido' || currentLength === 'corta');
    };

    const syncEffortButtons = () => {
      root.querySelectorAll('[data-ai-effort]').forEach((b) => {
        const active = b.getAttribute('data-ai-effort') === currentEffort;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      syncOptionsPillLabel();
      syncPrecisionNotice();
    };

    root.querySelectorAll('[data-ai-effort]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ns.Haptics?.light?.();
        currentEffort = btn.getAttribute('data-ai-effort') || 'equilibrado';
        ns.Preferences?.setPreference?.('aiEffort', currentEffort);
        syncEffortButtons();
      });
    });

    const syncLengthButtons = () => {
      root.querySelectorAll('[data-ai-length]').forEach((b) => {
        const active = b.getAttribute('data-ai-length') === currentLength;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      syncOptionsPillLabel();
      syncPrecisionNotice();
    };

    root.querySelectorAll('[data-ai-length]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ns.Haptics?.light?.();
        currentLength = btn.getAttribute('data-ai-length') || 'media';
        ns.Preferences?.setPreference?.('aiResponseLength', currentLength);
        syncLengthButtons();
      });
    });

    function clearPendingImage() {
      pendingImage = null;
      if (imgChip) imgChip.hidden = true;
      if (imgThumb) imgThumb.removeAttribute('src');
      if (fileInput) fileInput.value = '';
      if (cameraInput) cameraInput.value = '';
    }

    async function handleSelectedImageDataUrl(rawDataUrl) {
      if (!rawDataUrl) return;
      let normalized = { dataUrl: rawDataUrl, width: null, height: null };
      if (ns.AIChatStore && typeof ns.AIChatStore.normalizeImageForAi === 'function') {
        normalized = await ns.AIChatStore.normalizeImageForAi(rawDataUrl, { maxDim: 2048, quality: 0.88 });
      }
      const finalUrl = normalized.dataUrl || rawDataUrl;
      pendingImage = {
        dataUrl: finalUrl,
        width: normalized.width || null,
        height: normalized.height || null,
        ocrText: '',
        ocrOk: false,
        analyzing: true
      };
      if (imgThumb) imgThumb.src = finalUrl;
      if (imgStatus) imgStatus.textContent = '🔍 Leyendo imagen…';
      if (imgChip) imgChip.hidden = false;

      const nativeLlm = ns.Native && ns.Native.LLM;
      if (nativeLlm && typeof nativeLlm.analyzeImage === 'function') {
        const ocr = await nativeLlm.analyzeImage(finalUrl);
        if (!pendingImage || pendingImage.dataUrl !== finalUrl) return;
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
              : 'Imagen adjunta (toca para inspeccionar)';
          }
        }
      } else {
        pendingImage.analyzing = false;
        if (imgStatus) imgStatus.textContent = '📷 Imagen lista (toca para inspeccionar)';
      }
    }

    function readSelectedFile(file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = String(reader.result || '');
        if (dataUrl) handleSelectedImageDataUrl(dataUrl);
      };
      reader.readAsDataURL(file);
    }

    attachImgBtn?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      if (!photoSourcePopover) {
        closeAllPopovers();
        fileInput?.click();
        return;
      }
      const willOpen = photoSourcePopover.hidden;
      closeAllPopovers(willOpen ? 'photo' : null);
      photoSourcePopover.hidden = !willOpen;
      attachImgBtn.classList.toggle('is-active', willOpen);
      attachImgBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    photoCamBtn?.addEventListener('click', async () => {
      ns.Haptics?.light?.();
      closeAllPopovers();
      const nativeLlm = ns.Native && ns.Native.LLM;
      if (nativeLlm && typeof nativeLlm.captureCameraPhoto === 'function' && ns.Native?.isNative?.()) {
        const capRes = await nativeLlm.captureCameraPhoto();
        if (capRes && capRes.ok && capRes.dataUrl) {
          await handleSelectedImageDataUrl(capRes.dataUrl);
        }
        return;
      }
      cameraInput?.click();
    });

    photoGalleryBtn?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      closeAllPopovers();
      fileInput?.click();
    });

    imgThumb?.addEventListener('click', () => {
      if (!pendingImage || !pendingImage.dataUrl) return;
      ns.Haptics?.light?.();
      openImageLightbox(pendingImage.dataUrl, pendingImage.ocrText || '');
    });

    removeImgBtn?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      clearPendingImage();
    });

    fileInput?.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      readSelectedFile(file);
    });

    cameraInput?.addEventListener('change', () => {
      const file = cameraInput.files && cameraInput.files[0];
      readSelectedFile(file);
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
          <button type="button" class="ai-msg-action-btn ai-msg-icon-btn" data-ai-copy-msg="true" title="Copiar respuesta" aria-label="Copiar respuesta">${COPY_ICON_SVG}</button>
          ${entry.sourceQuery ? '<button type="button" class="ai-msg-action-btn" data-ai-deepen-msg="true">🧠 Profundizar</button>' : ''}
          ${toolSug && toolLabels[toolSug] && typeof ns.openTool === 'function' ? `
            <button type="button" class="ai-msg-action-btn" data-ai-jump-tool="${escapeHtml(toolSug)}">${toolLabels[toolSug]}</button>
          ` : ''}
          ${entry.topicJump && entry.topicJump.subjectId && entry.topicJump.topicId && ns.App && typeof ns.App.openSubject === 'function' ? `
            <button type="button" class="ai-msg-action-btn" data-ai-jump-topic="true">📖 Ir a: ${escapeHtml(entry.topicJump.title || 'Tema')}</button>
          ` : ''}
        </div>
        <div class="ai-response-disclaimer" role="note">
          <span class="ai-disclaimer-general">La inteligencia artificial puede cometer errores, verifica la información importante.</span>
          <span class="ai-disclaimer-dynamic">${escapeHtml(getDepthPrecisionNotice(entry.effort || currentEffort, entry.responseLength || currentLength))}</span>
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
        btn.innerHTML = CHECK_ICON_SVG;
        btn.classList.add('is-copied');
        setTimeout(() => { btn.innerHTML = COPY_ICON_SVG; btn.classList.remove('is-copied'); }, 1600);
      });

      bubble.querySelector('[data-ai-deepen-msg]')?.addEventListener('click', () => {
        if (!entry.sourceQuery || activeGeneration) return;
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

      bubble.querySelector('[data-ai-jump-topic]')?.addEventListener('click', () => {
        if (!entry.topicJump) return;
        onClose();
        ns.App?.openSubject?.(entry.topicJump.subjectId, entry.topicJump.topicId, 'teoria');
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
          ${entry.imageDataUrl ? `<img class="ai-user-msg-img" src="${entry.imageDataUrl}" alt="Imagen enviada (toca para inspeccionar)" title="Toca para inspeccionar imagen" />` : ''}
          <div class="ai-chat-bubble is-user">${escapeHtml(displayLabel)}</div>
          <div class="ai-user-actions">
            <button type="button" class="ai-user-action-btn ai-msg-icon-btn" data-ai-copy-user="true" title="Copiar mensaje" aria-label="Copiar mensaje">${COPY_ICON_SVG}</button>
            <button type="button" class="ai-user-action-btn ai-msg-icon-btn" data-ai-repeat-user="true" title="Repetir consulta" aria-label="Repetir consulta">${REPEAT_ICON_SVG}</button>
            <button type="button" class="ai-user-action-btn ai-msg-icon-btn" data-ai-edit-user="true" title="Editar mensaje" aria-label="Editar mensaje">${EDIT_ICON_SVG}</button>
          </div>
        `;
        wrap.querySelector('.ai-user-msg-img')?.addEventListener('click', () => {
          ns.Haptics?.light?.();
          openImageLightbox(entry.imageDataUrl, entry.ocrText || '');
        });
        wrap.querySelector('[data-ai-copy-user]')?.addEventListener('click', (ev) => {
          const btn = ev.currentTarget;
          try { navigator.clipboard?.writeText?.(displayLabel); } catch (_) {}
          ns.Haptics?.light?.();
          btn.innerHTML = CHECK_ICON_SVG;
          btn.classList.add('is-copied');
          setTimeout(() => { btn.innerHTML = COPY_ICON_SVG; btn.classList.remove('is-copied'); }, 1500);
        });
        wrap.querySelector('[data-ai-repeat-user]')?.addEventListener('click', () => {
          if (activeGeneration) return;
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

      const row = document.createElement('div');
      row.className = 'ai-assistant-msg-row';
      row.setAttribute('data-ai-role', 'assistant');
      const avatar = document.createElement('div');
      avatar.className = 'ai-msg-avatar';
      avatar.setAttribute('aria-hidden', 'true');
      avatar.innerHTML = buildAiStarImg(28, 'ai-star-spin');
      const bubble = document.createElement('div');
      populateAssistantBubble(bubble, entry);
      row.appendChild(avatar);
      row.appendChild(bubble);
      threadEl.appendChild(row);
      scrollThreadIfNearBottom(true);
      return bubble;
    }

    async function submitQuery(rawQuery, opts = {}) {
      if (!threadEl) return;
      if (activeGeneration) {
        syncBackgroundGenBanner();
        return;
      }
      closeAllPopovers();

      const imgSnapshot = opts.repeatImage || (pendingImage ? {
        dataUrl: pendingImage.dataUrl,
        width: pendingImage.width || null,
        height: pendingImage.height || null,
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

      if (!activeChatId) {
        activeChatId = `chat-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      }
      const targetChatId = activeChatId;
      const usedEffort = opts.overrideEffort || currentEffort;
      const usedLength = opts.overrideLength || currentLength;

      const userEntry = {
        role: 'user',
        content: q,
        displayText: displayText || q,
        imageDataUrl: imgSnapshot ? imgSnapshot.dataUrl : null,
        imageWidth: imgSnapshot ? imgSnapshot.width || null : null,
        imageHeight: imgSnapshot ? imgSnapshot.height || null : null,
        ocrText: imgSnapshot ? imgSnapshot.ocrText : ''
      };
      const pendingEntry = {
        role: 'assistant',
        pending: true,
        effort: usedEffort,
        responseLength: usedLength,
        content: '',
        steps: [],
        topicLabel: 'MateTic AI'
      };

      const targetMessages = chatHistory.slice();
      const historyForPrompt = targetMessages.filter((h) => !h.pending).slice(-4).map((h) => ({ role: h.role, content: h.content }));
      targetMessages.push(userEntry, pendingEntry);
      chatHistory = targetMessages;

      appendBubble(userEntry);
      const row = document.createElement('div');
      row.className = 'ai-assistant-msg-row is-thinking';
      row.setAttribute('data-ai-role', 'assistant');
      const avatar = document.createElement('div');
      avatar.className = 'ai-msg-avatar';
      avatar.setAttribute('aria-hidden', 'true');
      avatar.innerHTML = buildAiStarImg(28, 'ai-star-spin');
      const thinkingBubble = document.createElement('div');
      thinkingBubble.className = 'ai-chat-bubble is-assistant is-thinking';
      thinkingBubble.innerHTML = `
        <div class="ai-thinking-row">
          <span class="ai-thinking-dots" aria-hidden="true"><span></span><span></span><span></span></span>
          <span>Pensando (${escapeHtml(usedEffort)})…</span>
          <button type="button" class="ai-inline-stop-btn" data-ai-stop-thinking>■ Detener</button>
        </div>
        <div class="ai-bubble-text ai-stream-live"></div>
      `;
      row.appendChild(avatar);
      row.appendChild(thinkingBubble);
      threadEl.appendChild(row);
      scrollThreadIfNearBottom(true);
      const streamLiveEl = thinkingBubble.querySelector('.ai-stream-live');

      let streamRafId = null;
      let pendingStreamRender = null;
      const flushStreamRender = () => {
        streamRafId = null;
        if (!pendingStreamRender) return;
        const textToRender = pendingStreamRender;
        pendingStreamRender = null;
        if (mountedSurface && mountedSurface.chatId === targetChatId && mountedSurface.streamLiveEl) {
          mountedSurface.streamLiveEl.innerHTML = renderRichParagraphs(textToRender);
          scrollThreadIfNearBottom(false);
          ns.Haptics?.triggerAiTypeTick?.();
        }
      };

      const genChatTitle = (displayText || q).replace(/\s+/g, ' ').trim().slice(0, 36) || 'Chat anterior';
      const thisGen = {
        chatId: targetChatId,
        chatTitle: genChatTitle,
        abortRequested: false,
        finalized: false,
        partialText: '',
        effort: usedEffort,
        responseLength: usedLength,
        startedAt: Date.now(),
        query: q,
        imageSnapshot: imgSnapshot,
        targetMessages,
        pendingEntry
      };
      activeGeneration = thisGen;
      bindThinkingStopBtn(thinkingBubble, thisGen);
      if (mountedSurface) {
        mountedSurface.chatId = targetChatId;
        mountedSurface.thinkingBubble = thinkingBubble;
        mountedSurface.streamLiveEl = streamLiveEl;
      }
      setSendButtonState(true);
      syncBackgroundGenBanner();
      await persistChatRecord(targetChatId, targetMessages);

      let res;
      try {
        if (orch && typeof orch.ask === 'function') {
          res = await orch.ask({
            query: q,
            mode: currentMode,
            effort: usedEffort,
            responseLength: usedLength,
            context: ctx,
            history: historyForPrompt,
            isAborted: () => Boolean(thisGen.abortRequested),
            onStreamChunk: (partialText) => {
              if (thisGen.abortRequested || thisGen.finalized || !partialText) return;
              thisGen.partialText = partialText;
              pendingEntry.content = partialText;
              const nowMs = Date.now();
              if (nowMs - lastStreamSaveAt > 1500) {
                lastStreamSaveAt = nowMs;
                persistChatRecord(targetChatId, targetMessages);
              }
              if (activeGeneration && activeGeneration.chatId !== activeChatId) {
                syncBackgroundGenBanner();
              }
              pendingStreamRender = partialText;
              if (typeof requestAnimationFrame === 'function') {
                if (!streamRafId) streamRafId = requestAnimationFrame(flushStreamRender);
              } else {
                flushStreamRender();
              }
            }
          });
        } else {
          res = { ok: false, blocked: true, message: 'Orquestador MateTic AI no disponible en este momento.' };
        }
      } finally {
        // El estado se resuelve abajo si aún no se finalizó por cancelación inmediata
      }

      if (thisGen.finalized) {
        if (streamRafId && typeof cancelAnimationFrame === 'function') {
          cancelAnimationFrame(streamRafId);
          streamRafId = null;
        }
        return;
      }

      const wasAborted = Boolean(thisGen.abortRequested || (res && res.stopped));
      const lastStreamText = thisGen.partialText || '';
      thisGen.finalized = true;
      if (activeGeneration === thisGen) activeGeneration = null;

      let finalEntry;
      if (wasAborted) {
        const stoppedText = (res && res.answerText) || lastStreamText || 'Respuesta detenida por el usuario.';
        finalEntry = {
          role: 'assistant',
          blocked: false,
          effort: usedEffort,
          responseLength: usedLength,
          content: stoppedText,
          steps: [],
          toolSug: null,
          topicLabel: 'MateTic AI (detenido)',
          graphExpr: null,
          sourceQuery: q,
          sourceImage: imgSnapshot,
          cannotSolveDirectly: false
        };
      } else if (!res || !res.ok || res.blocked) {
        finalEntry = {
          role: 'assistant',
          blocked: true,
          content: (res && res.message) || 'Solo puedo responder consultas matemáticas.'
        };
      } else {
        finalEntry = {
          role: 'assistant',
          blocked: false,
          effort: usedEffort,
          responseLength: usedLength,
          content: res.answerText || '',
          steps: (res.structured && Array.isArray(res.structured.pasos)) ? res.structured.pasos : [],
          toolSug: res.structured && res.structured.sugerencia_herramienta,
          topicLabel: (res.structured && res.structured.tema_relacionado) || 'Matemáticas',
          graphExpr: res.graphExpr || null,
          topicJump: res.topicJump || null,
          sourceQuery: q,
          sourceImage: imgSnapshot,
          cannotSolveDirectly: Boolean(res.cannotSolveDirectly)
        };
      }

      const pendingIdx = targetMessages.indexOf(pendingEntry);
      if (pendingIdx >= 0) targetMessages[pendingIdx] = finalEntry;
      else targetMessages.push(finalEntry);

      await persistChatRecord(targetChatId, targetMessages);

      if (streamRafId && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(streamRafId);
        streamRafId = null;
      }
      if (mountedSurface && mountedSurface.chatId === targetChatId) {
        chatHistory = targetMessages;
        mountedSurface.setSendButtonState?.(false);
        syncModelPillLabel();
        if (!lastStreamText && !wasAborted && !finalEntry.blocked) {
          ns.Haptics?.triggerAiTypeTick?.();
        }
        if (mountedSurface.thinkingBubble) {
          mountedSurface.thinkingBubble.closest?.('.ai-assistant-msg-row')?.classList?.remove('is-thinking');
          mountedSurface.populateAssistantBubble?.(mountedSurface.thinkingBubble, finalEntry);
          mountedSurface.thinkingBubble = null;
          mountedSurface.streamLiveEl = null;
        } else {
          mountedSurface.appendBubble?.(finalEntry);
        }
        scrollThreadIfNearBottom(false);
      } else if (!wasAborted) {
        completedBgNotice = { chatId: targetChatId, chatTitle: thisGen.chatTitle };
      }
      syncBackgroundGenBanner();
      renderChatsPanel?.();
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
      if (activeGeneration && activeGeneration.chatId === activeChatId) {
        ns.Haptics?.light?.();
        finalizeStoppedGeneration(activeGeneration);
        return;
      }
      if (activeGeneration && activeGeneration.chatId !== activeChatId) {
        ns.Haptics?.light?.();
        syncBackgroundGenBanner();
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
          mathPreviewVisual.hidden = true;
        } else {
          const tex = meta.latex || (ns.MathInput?.casStringToLatex ? ns.MathInput.casStringToLatex(cleanCas) : cleanCas);
          mathPreviewVisual.innerHTML = ns.MathRenderer?.renderMath ? ns.MathRenderer.renderMath(tex, false) : tex;
          mathPreviewVisual.hidden = false;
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

    const mathExpandBtn = root.querySelector('#btn-ai-math-expand');
    const setMathExpanded = (expanded) => {
      if (!mathPanel) return;
      mathPanel.classList.toggle('is-expanded', Boolean(expanded));
      if (mathExpandBtn) {
        mathExpandBtn.setAttribute('aria-pressed', expanded ? 'true' : 'false');
        mathExpandBtn.textContent = expanded ? '⤡ Reducir' : '⛶ Ampliar';
      }
    };

    mathExpandBtn?.addEventListener('click', () => {
      if (!mathPanel) return;
      ns.Haptics?.light?.();
      setMathExpanded(!mathPanel.classList.contains('is-expanded'));
    });

    mathToggleBtn?.addEventListener('click', () => {
      if (!mathPanel) return;
      ns.Haptics?.light?.();
      const willOpen = mathPanel.hidden;
      closeAllPopovers(willOpen ? 'math' : null);
      mathPanel.hidden = !willOpen;
      if (!willOpen) setMathExpanded(false);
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
      setMathExpanded(false);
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

    mountedSurface = {
      chatId: activeChatId,
      threadEl,
      thinkingBubble: null,
      streamLiveEl: null,
      setSendButtonState,
      populateAssistantBubble,
      appendBubble,
      renderThreadFromHistory
    };

    refreshActivateBanner();
    loadSavedChatsAsync();
    syncTopbarNewChatVisibility();

    root.querySelector('#btn-ai-topbar-new-chat')?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      requestFreshChat();
    });
    bindEmptySuggestionChips();

    const onVisualViewportResize = () => {
      if (!window.visualViewport) return;
      const kb = Math.max(0, Math.round(window.innerHeight - window.visualViewport.height - window.visualViewport.offsetTop));
      root.style.setProperty('--v5-kb-offset', `${kb}px`);
    };
    window.visualViewport?.addEventListener?.('resize', onVisualViewportResize);

    return {
      inputEl,
      submitQuery,
      renderThreadFromHistory,
      hasOpenPopover,
      closeAllPopovers,
      cleanup: () => {
        if (mountedSurface && mountedSurface.threadEl === threadEl) {
          mountedSurface = null;
        }
        unsubProgress();
        document.removeEventListener('pointerdown', onOutsidePointerDown, true);
        window.visualViewport?.removeEventListener?.('resize', onVisualViewportResize);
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
    const initialQuery = typeof contextOverrides.initialQuery === 'string' ? contextOverrides.initialQuery : '';
    const shouldResumeLive = Boolean(activeGeneration && !contextOverrides.forceNewChat && !initialQuery);
    if (!shouldResumeLive) {
      activeChatId = null;
      chatHistory = [];
    }

    const ctx = { view: 'matetic-ai', cleanChat: true };
    const previouslyFocused = document.activeElement || null;
    const savedScrollY = typeof window !== 'undefined' && typeof window.scrollY === 'number' ? window.scrollY : 0;
    const prevBodyTop = document.body.style ? document.body.style.top : '';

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
            <button type="button" class="btn btn-outline btn-sm ai-icon-btn v5-ai-chats-btn" id="btn-ai-toggle-chats" aria-expanded="false" aria-controls="ai-chats-panel" title="Tus conversaciones" aria-label="Tus conversaciones">
              ${CHATS_DRAWER_ICON_SVG}
            </button>
            <button type="button" class="ai-model-pill-btn" id="btn-ai-toggle-models" aria-expanded="false" aria-controls="ai-models-panel" title="Cambiar o descargar modelo">
              <span class="ai-live-dot ${escapeHtml(getAiConnectionStatus().stateClass)}" id="ai-topbar-status-dot" aria-hidden="true" title="${escapeHtml(getAiConnectionStatus().label)}"></span>
              <span class="ai-topbar-brand" id="matetic-ai-assistant-title">AI</span>
              <span class="ai-topbar-sep" aria-hidden="true">·</span>
              <span id="ai-model-pill-label">${escapeHtml(getModelCompactLabel())}</span>
              <span aria-hidden="true">▾</span>
            </button>
          </div>
          <div class="ai-header-actions">
            <span class="ai-topbar-download-badge" id="ai-topbar-download-badge" hidden>⬇️ 0%</span>
            <button type="button" class="btn btn-outline btn-sm" id="btn-ai-topbar-new-chat" title="Iniciar nuevo chat">+ Nuevo</button>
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
    if (shouldResumeLive && activeGeneration) {
      loadFullChatAsync(activeGeneration.chatId).then((liveChat) => {
        if (liveChat && mountedSurface && mountedSurface.threadEl === modal.querySelector('#ai-chat-thread')) {
          activeChatId = liveChat.id;
          chatHistory = Array.isArray(liveChat.messages) ? liveChat.messages.slice() : [];
          surface.renderThreadFromHistory(chatHistory);
        }
      });
    }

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
    const initialQuery = typeof presetExpr === 'string' ? presetExpr : '';
    const shouldResumeLive = Boolean(activeGeneration && !initialQuery);
    if (!shouldResumeLive) {
      activeChatId = null;
      chatHistory = [];
    }
    const ctx = { view: 'matetic-ai', cleanChat: true };

    container.innerHTML = `
      <section class="ai-studio-shell">
        <header class="ai-assistant-header ai-gemini-topbar">
          <div class="ai-assistant-title-wrap">
            <button type="button" class="btn btn-outline btn-sm ai-icon-btn v5-ai-chats-btn" id="btn-ai-toggle-chats" aria-expanded="false" aria-controls="ai-chats-panel" title="Tus conversaciones" aria-label="Tus conversaciones">
              ${CHATS_DRAWER_ICON_SVG}
            </button>
            <button type="button" class="ai-model-pill-btn" id="btn-ai-toggle-models" aria-expanded="false" aria-controls="ai-models-panel" title="Cambiar o descargar modelo">
              <span class="ai-live-dot ${escapeHtml(getAiConnectionStatus().stateClass)}" id="ai-topbar-status-dot" aria-hidden="true" title="${escapeHtml(getAiConnectionStatus().label)}"></span>
              <span class="ai-topbar-brand">AI</span>
              <span class="ai-topbar-sep" aria-hidden="true">·</span>
              <span id="ai-model-pill-label">${escapeHtml(getModelCompactLabel())}</span>
              <span aria-hidden="true">▾</span>
            </button>
          </div>
          <div class="ai-header-actions">
            <span class="ai-topbar-download-badge" id="ai-topbar-download-badge" hidden>⬇️ 0%</span>
            <button type="button" class="btn btn-outline btn-sm" id="btn-ai-topbar-new-chat" title="Iniciar nuevo chat">+ Nuevo</button>
          </div>
        </header>
        ${buildWelcomeGuideMarkup()}
        <section class="ai-studio-workspace">
          ${buildChatBodyMarkup(initialQuery)}
        </section>
      </section>
    `;

    const surface = mountAiChatSurface(container, { ctx });
    if (shouldResumeLive && activeGeneration) {
      loadFullChatAsync(activeGeneration.chatId).then((liveChat) => {
        if (liveChat && mountedSurface && mountedSurface.threadEl === container.querySelector('#ai-chat-thread')) {
          activeChatId = liveChat.id;
          chatHistory = Array.isArray(liveChat.messages) ? liveChat.messages.slice() : [];
          surface.renderThreadFromHistory(chatHistory);
        }
      });
    }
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
    const soundStyle = prefs.aiTypewriterSoundStyle === 'mecanica' ? 'mecanica' : 'suave';
    document.querySelectorAll('[data-ai-sound-style]').forEach((b) => {
      const active = b.getAttribute('data-ai-sound-style') === soundStyle;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    const freeRow = document.getElementById('settings-dev-ai-free-row');
    if (freeRow) {
      freeRow.hidden = !prefs.aiFreeModeUnlocked;
    }
    const pillLbl = document.getElementById('ai-model-pill-label');
    if (pillLbl) pillLbl.textContent = getModelCompactLabel();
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
    document.querySelectorAll('[data-ai-sound-style]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const style = btn.getAttribute('data-ai-sound-style') === 'mecanica' ? 'mecanica' : 'suave';
        ns.Preferences?.setPreference?.('aiTypewriterSoundStyle', style);
        syncAiSettingsUI();
        ns.Sounds?.play?.(style === 'mecanica' ? 'aiTypeTickReal' : 'aiTypeTick');
      });
    });
    document.getElementById('btn-lock-ai-free-mode')?.addEventListener('click', async () => {
      ns.Preferences?.setPreference?.('aiFreeModeUnlocked', false);
      const loadedId = String(ns.Native?.LLM?.getLoadedModelId?.() || '');
      if (loadedId.includes('abliterated')) {
        try { await ns.Native?.LLM?.unloadModel?.(); } catch (_) {}
      }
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
