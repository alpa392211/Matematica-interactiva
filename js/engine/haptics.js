/* ==========================================================================
   MATETIC - Sistema Háptico y Preferencias de Experiencia
   Archivo: js/engine/haptics.js
   Gestiona vibración táctil opcional mediante navigator.vibrate y guarda las
   preferencias nuevas (vibración y fondo animado) en una clave separada de
   localStorage, sin alterar progreso ni tema.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const PREFS_STORAGE_KEY = 'matematica_interactiva_preferencias_v1';

  const DEFAULT_PREFS = {
    hapticsEnabled: true,
    soundEnabled: true,
    ambientBgEnabled: true,
    showThemeButton: true,
    lastSeenVersion: '',
    graphGestureHintSeen: false,
    lightBgPreset: 'cristal',
    darkBgPreset: 'cosmos',
    fontFamily: 'moderna',
    welcomeTourCompleted: false,
    methodByTopic: {},
    levelByTopic: {},
    // Campos opcionales (Notificaciones matutinas + Favoritos de formularios)
    morningNotifEnabled: false,
    morningNotifTime: '08:00',
    morningNotifStyle: 'mixto',
    morningNotifLastDate: '',
    favoriteFormulas: [],
    muteUpdateNotices: false,
    kofiReminderEnabled: true,
    kofiReminderLastDate: '',
    compactButtons: false,
    floatingAiButton: true,
    mobileBottomNavEnabled: true,
    diagnosticPromptSeen: false,
    studyPlan: 'avanzado',
    studyPlanChosen: false,
    indexMode: 'path',
    aiEffort: 'equilibrado',
    aiPreferredModelId: '',
    aiWelcomeSeen: false,
    aiTypewriterHaptics: true,
    aiTypewriterSound: true,
    aiTypewriterSoundStyle: 'suave',
    aiResponseLength: 'media',
    aiFreeModeUnlocked: false
  };

  const VALID_LIGHT_BGS = new Set(['cristal', 'esmeralda', 'aurora']);
  const VALID_DARK_BGS = new Set(['cosmos', 'abismo', 'nebulosa']);
  const VALID_FONTS = new Set(['moderna', 'academica', 'tecnica', 'lectura']);
  const VALID_LEVELS = new Set(['todos', 'basico', 'intermedio', 'avanzado']);
  const VALID_NOTIF_STYLES = new Set(['mixto', 'celebre', 'ingeniosa', 'motivacion']);
  const VALID_STUDY_PLANS = new Set(['basico', 'medio', 'avanzado']);
  const VALID_INDEX_MODES = new Set(['path', 'modules', 'tree', 'compact']);
  const VALID_AI_EFFORTS = new Set(['rapido', 'equilibrado', 'profundo']);
  const VALID_AI_LENGTHS = new Set(['corta', 'media', 'larga']);
  const VALID_AI_SOUND_STYLES = new Set(['suave', 'mecanica']);

  /**
   * Patrones hápticos diferenciados (en milisegundos).
   * - light: toque sutil en teclas, pestañas o cambio de tema.
   * - confirm: apertura/cierre de paneles y avance de pasos.
   * - correct: doble pulso corto de validación correcta.
   * - incorrect: pulso más largo y distinto ante error.
   * - achievement: secuencia celebratoria al completar tema o evaluación.
   */
  const HAPTIC_PATTERNS = {
    light: 8,
    confirm: 20,
    correct: [14, 45, 22],
    incorrect: [45, 65, 85],
    achievement: [18, 40, 18, 40, 60],
    aiTick: 4
  };

  let memoryPrefs = { ...DEFAULT_PREFS, methodByTopic: {}, levelByTopic: {}, favoriteFormulas: [] };

  function normalizeStringMap(rawMap, allowedSet = null) {
    const out = {};
    if (!rawMap || typeof rawMap !== 'object' || Array.isArray(rawMap)) return out;
    for (const [k, v] of Object.entries(rawMap)) {
      if (typeof k !== 'string' || !k.trim() || typeof v !== 'string') continue;
      const val = v.trim();
      if (!val) continue;
      if (allowedSet && !allowedSet.has(val)) continue;
      out[k.trim()] = val;
    }
    return out;
  }

  function normalizeStringArray(rawArr) {
    if (!Array.isArray(rawArr)) return [];
    const seen = new Set();
    const out = [];
    for (const item of rawArr) {
      if (typeof item !== 'string') continue;
      const s = item.trim();
      if (!s || seen.has(s)) continue;
      seen.add(s);
      out.push(s);
    }
    return out;
  }

  function normalizeMorningTime(raw) {
    const m = /^(\d{2}):(\d{2})$/.exec(String(raw || ''));
    if (!m) return '08:00';
    const hh = Math.max(5, Math.min(11, Number(m[1])));
    const mm = Math.max(0, Math.min(59, Number(m[2])));
    return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  }

  function normalizePrefs(raw) {
    if (!raw || typeof raw !== 'object') {
      return { ...DEFAULT_PREFS, methodByTopic: {}, levelByTopic: {}, favoriteFormulas: [] };
    }
    return {
      hapticsEnabled: raw.hapticsEnabled !== false,
      soundEnabled: raw.soundEnabled !== false,
      ambientBgEnabled: raw.ambientBgEnabled !== false,
      showThemeButton: raw.showThemeButton !== false,
      lastSeenVersion: typeof raw.lastSeenVersion === 'string' ? raw.lastSeenVersion.trim() : '',
      graphGestureHintSeen: Boolean(raw.graphGestureHintSeen),
      lightBgPreset: VALID_LIGHT_BGS.has(raw.lightBgPreset) ? raw.lightBgPreset : 'cristal',
      darkBgPreset: VALID_DARK_BGS.has(raw.darkBgPreset) ? raw.darkBgPreset : 'cosmos',
      fontFamily: VALID_FONTS.has(raw.fontFamily) ? raw.fontFamily : 'moderna',
      welcomeTourCompleted: Boolean(raw.welcomeTourCompleted),
      methodByTopic: normalizeStringMap(raw.methodByTopic),
      levelByTopic: normalizeStringMap(raw.levelByTopic, VALID_LEVELS),
      morningNotifEnabled: Boolean(raw.morningNotifEnabled),
      morningNotifTime: normalizeMorningTime(raw.morningNotifTime),
      morningNotifStyle: VALID_NOTIF_STYLES.has(raw.morningNotifStyle) ? raw.morningNotifStyle : 'mixto',
      morningNotifLastDate: typeof raw.morningNotifLastDate === 'string' ? raw.morningNotifLastDate.trim() : '',
      favoriteFormulas: normalizeStringArray(raw.favoriteFormulas),
      muteUpdateNotices: Boolean(raw.muteUpdateNotices),
      kofiReminderEnabled: raw.kofiReminderEnabled !== false,
      kofiReminderLastDate: typeof raw.kofiReminderLastDate === 'string' ? raw.kofiReminderLastDate.trim() : '',
      compactButtons: Boolean(raw.compactButtons),
      floatingAiButton: raw.floatingAiButton !== false,
      mobileBottomNavEnabled: raw.mobileBottomNavEnabled !== false,
      diagnosticPromptSeen: Boolean(raw.diagnosticPromptSeen),
      studyPlan: VALID_STUDY_PLANS.has(raw.studyPlan) ? raw.studyPlan : 'avanzado',
      studyPlanChosen: Boolean(raw.studyPlanChosen),
      indexMode: VALID_INDEX_MODES.has(raw.indexMode) ? raw.indexMode : 'path',
      aiEffort: VALID_AI_EFFORTS.has(raw.aiEffort) ? raw.aiEffort : 'equilibrado',
      aiPreferredModelId: typeof raw.aiPreferredModelId === 'string' ? raw.aiPreferredModelId.trim() : '',
      aiWelcomeSeen: Boolean(raw.aiWelcomeSeen),
      aiTypewriterHaptics: raw.aiTypewriterHaptics !== false,
      aiTypewriterSound: raw.aiTypewriterSound !== false,
      aiTypewriterSoundStyle: VALID_AI_SOUND_STYLES.has(raw.aiTypewriterSoundStyle) ? raw.aiTypewriterSoundStyle : 'suave',
      aiResponseLength: VALID_AI_LENGTHS.has(raw.aiResponseLength) ? raw.aiResponseLength : 'media',
      aiFreeModeUnlocked: Boolean(raw.aiFreeModeUnlocked)
    };
  }

  function clonePrefs(p) {
    return {
      ...p,
      methodByTopic: { ...p.methodByTopic },
      levelByTopic: { ...p.levelByTopic },
      favoriteFormulas: p.favoriteFormulas.slice()
    };
  }

  function loadPreferences() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const stored = window.localStorage.getItem(PREFS_STORAGE_KEY);
        if (stored) {
          memoryPrefs = normalizePrefs(JSON.parse(stored));
          return clonePrefs(memoryPrefs);
        }
      }
    } catch (_) {
      // Modo privado o almacenamiento no disponible: usar respaldo en memoria
    }
    return clonePrefs(memoryPrefs);
  }

  function savePreferences(nextPrefs) {
    memoryPrefs = normalizePrefs(nextPrefs);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(memoryPrefs));
      }
    } catch (_) {
      // Ignorar fallos de escritura en localStorage
    }
    return clonePrefs(memoryPrefs);
  }

  function applyCompactButtons(enabled) {
    const active = Boolean(enabled);
    if (typeof document !== 'undefined' && document.documentElement && document.documentElement.classList) {
      document.documentElement.classList.toggle('compact-buttons', active);
    }
    return active;
  }

  function setPreference(key, value) {
    const current = loadPreferences();
    if (
      key === 'hapticsEnabled' ||
      key === 'soundEnabled' ||
      key === 'ambientBgEnabled' ||
      key === 'showThemeButton' ||
      key === 'graphGestureHintSeen' ||
      key === 'welcomeTourCompleted' ||
      key === 'morningNotifEnabled' ||
      key === 'muteUpdateNotices' ||
      key === 'kofiReminderEnabled' ||
      key === 'compactButtons' ||
      key === 'floatingAiButton' ||
      key === 'mobileBottomNavEnabled' ||
      key === 'diagnosticPromptSeen' ||
      key === 'studyPlanChosen' ||
      key === 'aiWelcomeSeen' ||
      key === 'aiTypewriterHaptics' ||
      key === 'aiTypewriterSound' ||
      key === 'aiFreeModeUnlocked'
    ) {
      current[key] = Boolean(value);
    } else if (
      key === 'lastSeenVersion' ||
      key === 'morningNotifLastDate' ||
      key === 'kofiReminderLastDate' ||
      key === 'aiPreferredModelId'
    ) {
      current[key] = typeof value === 'string' ? value.trim() : '';
    } else if (key === 'aiEffort') {
      current.aiEffort = VALID_AI_EFFORTS.has(value) ? value : 'equilibrado';
    } else if (key === 'aiResponseLength') {
      current.aiResponseLength = VALID_AI_LENGTHS.has(value) ? value : 'media';
    } else if (key === 'aiTypewriterSoundStyle') {
      current.aiTypewriterSoundStyle = VALID_AI_SOUND_STYLES.has(value) ? value : 'suave';
    } else if (key === 'morningNotifTime') {
      current.morningNotifTime = normalizeMorningTime(value);
    } else if (key === 'morningNotifStyle') {
      current.morningNotifStyle = VALID_NOTIF_STYLES.has(value) ? value : 'mixto';
    } else if (key === 'favoriteFormulas') {
      current.favoriteFormulas = normalizeStringArray(value);
    } else if (key === 'lightBgPreset') {
      current.lightBgPreset = VALID_LIGHT_BGS.has(value) ? value : 'cristal';
    } else if (key === 'darkBgPreset') {
      current.darkBgPreset = VALID_DARK_BGS.has(value) ? value : 'cosmos';
    } else if (key === 'fontFamily') {
      current.fontFamily = VALID_FONTS.has(value) ? value : 'moderna';
    } else if (key === 'studyPlan') {
      current.studyPlan = VALID_STUDY_PLANS.has(value) ? value : 'avanzado';
    } else if (key === 'indexMode') {
      current.indexMode = VALID_INDEX_MODES.has(value) ? value : 'path';
    } else if (key === 'methodByTopic') {
      current.methodByTopic = normalizeStringMap(value);
    } else if (key === 'levelByTopic') {
      current.levelByTopic = normalizeStringMap(value, VALID_LEVELS);
    }
    const saved = savePreferences(current);
    if (key === 'compactButtons') {
      applyCompactButtons(saved.compactButtons);
    }
    return saved;
  }

  function getFavoriteFormulas() {
    return loadPreferences().favoriteFormulas;
  }

  function toggleFavoriteFormula(code) {
    const c = String(code || '').trim();
    if (!c) return getFavoriteFormulas();
    const current = loadPreferences();
    const idx = current.favoriteFormulas.indexOf(c);
    if (idx >= 0) {
      current.favoriteFormulas.splice(idx, 1);
    } else {
      current.favoriteFormulas.push(c);
    }
    return savePreferences(current).favoriteFormulas;
  }

  function getTopicMethod(topicId) {
    if (!topicId) return 'todos';
    const prefs = loadPreferences();
    return prefs.methodByTopic[topicId] || 'todos';
  }

  function setTopicMethod(topicId, methodId) {
    if (!topicId) return loadPreferences();
    const current = loadPreferences();
    if (!methodId || methodId === 'todos') {
      delete current.methodByTopic[topicId];
    } else {
      current.methodByTopic[topicId] = String(methodId).trim();
    }
    return savePreferences(current);
  }

  function getTopicLevel(topicId) {
    if (!topicId) return 'todos';
    const prefs = loadPreferences();
    return prefs.levelByTopic[topicId] || 'todos';
  }

  function setTopicLevel(topicId, level) {
    if (!topicId) return loadPreferences();
    const current = loadPreferences();
    if (!level || level === 'todos' || !VALID_LEVELS.has(level)) {
      delete current.levelByTopic[topicId];
    } else {
      current.levelByTopic[topicId] = level;
    }
    return savePreferences(current);
  }

  function resetPreferences(opts = {}) {
    const current = loadPreferences();
    const next = Object.assign({}, DEFAULT_PREFS, {
      methodByTopic: {},
      levelByTopic: {},
      favoriteFormulas: current.favoriteFormulas,
      lastSeenVersion: opts.includeUpdateNotice ? '' : current.lastSeenVersion,
      kofiReminderLastDate: opts.includeUpdateNotice ? '' : current.kofiReminderLastDate,
      welcomeTourCompleted: opts.includeWelcomeTour ? false : current.welcomeTourCompleted,
      studyPlan: opts.includeStudyPlan ? 'avanzado' : current.studyPlan,
      studyPlanChosen: opts.includeStudyPlan ? false : current.studyPlanChosen
    });
    const saved = savePreferences(next);
    applyCompactButtons(saved.compactButtons);
    return saved;
  }

  function isSupported() {
    return typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';
  }

  function isCoarsePointer() {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    try {
      return Boolean(window.matchMedia('(pointer: coarse)').matches);
    } catch (_) {
      return false;
    }
  }

  function prefersReducedMotion() {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    try {
      return Boolean(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (_) {
      return false;
    }
  }

  function canVibrate() {
    const prefs = loadPreferences();
    return Boolean(
      prefs.hapticsEnabled &&
      isSupported() &&
      isCoarsePointer() &&
      !prefersReducedMotion()
    );
  }

  let lastTriggeredAt = 0;

  function trigger(patternName) {
    if (ns.Sounds && typeof ns.Sounds.play === 'function') ns.Sounds.play(patternName);
    if (!canVibrate()) return false;
    if (
      typeof navigator !== 'undefined' &&
      navigator.userActivation &&
      !navigator.userActivation.hasBeenActive
    ) {
      return false;
    }
    const pattern = HAPTIC_PATTERNS[patternName];
    if (pattern === undefined) return false;
    // APK: preferir @capacitor/haptics si está instalado (no requiere permiso VIBRATE)
    if (ns.Native && typeof ns.Native.nativeVibrate === 'function' && ns.Native.isNative()) {
      const ms = Array.isArray(pattern) ? pattern[0] : pattern;
      if (ns.Native.nativeVibrate(Number(ms) || 15)) {
        lastTriggeredAt = typeof Date === 'function' ? Date.now() : 0;
        return true;
      }
    }
    try {
      const invoked = navigator.vibrate(pattern);
      if (invoked !== false) {
        lastTriggeredAt = typeof Date === 'function' ? Date.now() : 0;
      }
      return invoked !== false;
    } catch (_) {
      return false;
    }
  }

  let lastAiTickAt = 0;

  function triggerAiTypeTick() {
    const now = typeof Date === 'function' ? Date.now() : 0;
    if (now - lastAiTickAt < 120) return false;
    lastAiTickAt = now;
    const prefs = loadPreferences();
    if (prefs.aiTypewriterSound !== false && ns.Sounds && typeof ns.Sounds.play === 'function') {
      const soundKind = prefs.aiTypewriterSoundStyle === 'mecanica' ? 'aiTypeTickReal' : 'aiTypeTick';
      ns.Sounds.play(soundKind);
    }
    if (prefs.aiTypewriterHaptics === false || !canVibrate()) return false;
    if (ns.Native && typeof ns.Native.nativeVibrate === 'function' && ns.Native.isNative()) {
      return Boolean(ns.Native.nativeVibrate(4));
    }
    try {
      return navigator.vibrate(4) !== false;
    } catch (_) {
      return false;
    }
  }

  function wasRecentlyTriggered(windowMs = 110) {
    if (!lastTriggeredAt || typeof Date !== 'function') return false;
    return (Date.now() - lastTriggeredAt) <= windowMs;
  }

  // Inicializar estado desde localStorage al cargar el módulo
  loadPreferences();
  applyCompactButtons(memoryPrefs.compactButtons);

  ns.Preferences = {
    STORAGE_KEY: PREFS_STORAGE_KEY,
    DEFAULT_PREFS,
    getPreferences: loadPreferences,
    setPreference,
    applyCompactButtons,
    getTopicMethod,
    setTopicMethod,
    getTopicLevel,
    setTopicLevel,
    getFavoriteFormulas,
    toggleFavoriteFormula,
    resetPreferences
  };

  ns.Haptics = {
    PREFS_KEY: PREFS_STORAGE_KEY,
    PATTERNS: HAPTIC_PATTERNS,
    isSupported,
    isCoarsePointer,
    prefersReducedMotion,
    canVibrate,
    trigger,
    triggerAiTypeTick,
    wasRecentlyTriggered,
    light: () => trigger('light'),
    confirm: () => trigger('confirm'),
    correct: () => trigger('correct'),
    incorrect: () => trigger('incorrect'),
    achievement: () => trigger('achievement')
  };
})(window.MatInteractiva);
