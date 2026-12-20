/* ==========================================================================
   MATETIC - Motor de Gamificación, XP Avanzado, Niveles, Misiones y Logros
   Archivo: js/engine/gamification.js
   100 % local y retrocompatible con matematica_interactiva_progreso_v1.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const DAILY_GOAL_OPTIONS = [
    { xp: 30, label: 'Casual', desc: '5 min/día · 30 XP' },
    { xp: 60, label: 'Constante', desc: '10 min/día · 60 XP' },
    { xp: 100, label: 'Dedicado', desc: '15 min/día · 100 XP' },
    { xp: 150, label: 'Intensivo', desc: '25 min/día · 150 XP' }
  ];

  const RANKS = [
    { minXp: 0,    title: 'Aprendiz Pitagórico',   badge: '🌱', tier: 1 },
    { minXp: 120,  title: 'Explorador Euclidiano', badge: '🧭', tier: 2 },
    { minXp: 320,  title: 'Analista Cartesiano',   badge: '📐', tier: 3 },
    { minXp: 650,  title: 'Calculista de Leibniz', badge: '∫',  tier: 4 },
    { minXp: 1150, title: 'Maestro Newtoniano',    badge: '🚀', tier: 5 },
    { minXp: 1850, title: 'Arquitecto de Gauss',   badge: '👑', tier: 6 },
    { minXp: 2800, title: 'Estratega de Euler',    badge: '⚡', tier: 7 },
    { minXp: 4200, title: 'Leyenda de Noether',    badge: '🏆', tier: 8 }
  ];

  const DAILY_GOAL_LOCK_DAYS = 7;
  const DAILY_GOAL_LOCK_MS = DAILY_GOAL_LOCK_DAYS * 24 * 60 * 60 * 1000;
  const MONTHS_ES_SHORT = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

  const BADGES_CATALOG = [
    { id: 'first-step',           icon: '🌱', title: 'Primer Paso',                 desc: 'Resuelve tu primer ejercicio matemático.', category: 'dominio' },
    { id: 'ten-solved',           icon: '✏️', title: 'Práctica Constante',          desc: 'Completa 10 ejercicios en cualquier materia.', category: 'dominio' },
    { id: 'fifty-solved',         icon: '📘', title: 'Resolución Sólida',           desc: 'Completa 50 ejercicios acumulados.', category: 'dominio' },
    { id: 'hundred-solved',       icon: '🏛️', title: 'Centurión Matemático',        desc: 'Completa 100 ejercicios acumulados.', category: 'dominio' },
    { id: 'combo-3',              icon: '🔥', title: 'En Racha ×3',                 desc: 'Encadena 3 respuestas correctas seguidas sin fallar.', category: 'practica-diaria' },
    { id: 'combo-5',              icon: '🎯', title: 'Foco Total ×5',               desc: 'Encadena 5 respuestas correctas seguidas sin fallar.', category: 'practica-diaria' },
    { id: 'combo-8',              icon: '⚡', title: 'Imparable ×8',                desc: 'Alcanza un combo de 8 respuestas correctas seguidas.', category: 'practica-diaria' },
    { id: 'streak-3',             icon: '📅', title: 'Hábito en Marcha',            desc: 'Mantén una racha de 3 días consecutivos.', category: 'constancia' },
    { id: 'streak-7',             icon: '🏅', title: 'Semana Perfecta',             desc: 'Mantén una racha de 7 días consecutivos.', category: 'constancia' },
    { id: 'streak-14',            icon: '📆', title: 'Quincena Matemática',         desc: 'Mantén una racha de 14 días consecutivos de estudio.', category: 'constancia' },
    { id: 'streak-30',            icon: '👑', title: 'Disciplina de Acero',         desc: 'Alcanza 30 días de racha matemática.', category: 'constancia' },
    { id: 'flawless-5',           icon: '💎', title: 'Mente Impecable',             desc: 'Resuelve 5 ejercicios sin usar ninguna pista.', category: 'dominio' },
    { id: 'daily-goal',           icon: '🎯', title: 'Meta Cumplida',               desc: 'Completa tu meta diaria de XP por primera vez.', category: 'constancia' },
    { id: 'daily-goal-5',         icon: '📌', title: 'Constancia de 5 Días',        desc: 'Alcanza tu meta diaria de XP en 5 días distintos.', category: 'constancia' },
    { id: 'daily-goal-week',      icon: '🗓️', title: 'Semana de Meta Completa',     desc: 'Cumple tu meta diaria de XP durante 7 días consecutivos.', category: 'constancia' },
    { id: 'quick-session',        icon: '🚀', title: 'Sesión Relámpago',            desc: 'Completa tu primera sesión de Práctica Diaria.', category: 'practica-diaria' },
    { id: 'quick-sessions-5',     icon: '🏃', title: 'Ritmo Diario (5)',            desc: 'Completa 5 sesiones de Práctica Diaria.', category: 'practica-diaria' },
    { id: 'quick-sessions-15',    icon: '🔥', title: 'Entrenamiento Firme (15)',    desc: 'Completa 15 sesiones de Práctica Diaria.', category: 'practica-diaria' },
    { id: 'quick-sessions-30',    icon: '🏆', title: 'Veterano de Práctica (30)',   desc: 'Completa 30 sesiones de Práctica Diaria.', category: 'practica-diaria' },
    { id: 'perfect-session',      icon: '✨', title: 'Sesión sin Errores',          desc: 'Termina una ronda de Práctica Diaria con 100 % de precisión.', category: 'practica-diaria' },
    { id: 'perfect-sessions-5',   icon: '💫', title: 'Precisión Quirúrgica',        desc: 'Completa 5 sesiones de Práctica Diaria sin ningún error.', category: 'practica-diaria' },
    { id: 'error-review-1',       icon: '🧠', title: 'Corrector Activo',            desc: 'Completa una sesión de Repaso de Errores en Práctica Diaria.', category: 'practica-diaria' },
    { id: 'error-review-clear',   icon: '🧹', title: 'Mente Despejada',             desc: 'Vacía por completo tu cola de errores tras un Repaso de Errores.', category: 'practica-diaria' },
    { id: 'xp-250',               icon: '🪙', title: 'Impulso Inicial (250 XP)',    desc: 'Acumula 250 XP totales en tu progreso.', category: 'constancia' },
    { id: 'xp-1000',              icon: '💰', title: 'Millar Matemático (1000 XP)', desc: 'Acumula 1000 XP totales estudiando y practicando.', category: 'constancia' },
    { id: 'xp-2500',              icon: '🌠', title: 'Élite Analítica (2500 XP)',   desc: 'Alcanza 2500 XP acumulados en la plataforma.', category: 'constancia' },
    { id: 'subjects-3',           icon: '🧭', title: 'Explorador Multidisciplinar', desc: 'Practica ejercicios en al menos 3 materias distintas.', category: 'practica-diaria' },
    { id: 'subjects-7',           icon: '🌍', title: 'Polímata en Formación',       desc: 'Practica ejercicios en al menos 7 materias diferentes.', category: 'practica-diaria' },
    { id: 'subjects-all',         icon: '🎓', title: 'Maestro de las 13 Ramas',     desc: 'Practica al menos un ejercicio en cada una de las 13 materias.', category: 'practica-diaria' },
    { id: 'quiz-ace',             icon: '📝', title: 'Evaluación de 100 %',         desc: 'Obtén 100 % en la evaluación de un tema.', category: 'dominio' },
    { id: 'notation-scholar',     icon: '∴',  title: 'Rigor Formal',                desc: 'Estudia el tema de Expresiones y Notación Matemática.', category: 'dominio' },
    { id: 'conics-explorer',      icon: '⊕',  title: 'Explorador de Cónicas',       desc: 'Estudia al menos 3 temas de Geometría Analítica y Cónicas.', category: 'dominio' },
    { id: 'level-10',             icon: '🌟', title: 'Nivel 10 Alcanzado',          desc: 'Sube hasta el Nivel 10 en el sistema avanzado de XP.', category: 'dominio' }
  ];

  const MISSION_TEMPLATES = [
    {
      id: 'solve-3',
      icon: '✏️',
      title: 'Resuelve 3 ejercicios hoy',
      target: 3,
      rewardXp: 15,
      metric: 'exercisesSolved'
    },
    {
      id: 'flawless-2',
      icon: '💎',
      title: 'Resuelve 2 ejercicios sin pistas',
      target: 2,
      rewardXp: 20,
      metric: 'flawlessCount'
    },
    {
      id: 'quick-1',
      icon: '🔥',
      title: 'Completa 1 sesión de Práctica Diaria',
      target: 1,
      rewardXp: 20,
      metric: 'quickSessions'
    },
    {
      id: 'combo-3-today',
      icon: '⚡',
      title: 'Alcanza un combo de ×3 aciertos seguidos',
      target: 3,
      rewardXp: 15,
      metric: 'bestComboToday'
    },
    {
      id: 'xp-goal-today',
      icon: '🎯',
      title: 'Alcanza tu meta diaria de XP',
      target: 1,
      rewardXp: 20,
      metric: 'dailyGoalReached'
    },
    {
      id: 'direct-2',
      icon: '∑',
      title: 'Resuelve 2 ejercicios puramente matemáticos',
      target: 2,
      rewardXp: 15,
      metric: 'directSolved'
    }
  ];

  function getTodayKey(dateObj = new Date()) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  /**
   * Curva de XP acumulado por nivel: XP(L) = 60*(L-1) + 25*(L-1)*(L-2)
   * Nivel 1: 0 XP, Nivel 2: 60 XP, Nivel 3: 170 XP, Nivel 4: 330 XP, ...
   */
  function xpRequiredForLevel(level) {
    const L = Math.max(1, Math.floor(Number(level) || 1));
    return 60 * (L - 1) + 25 * (L - 1) * (L - 2);
  }

  function getLevelInfo(totalXp) {
    const xp = Math.max(0, Math.floor(Number(totalXp) || 0));
    let level = 1;
    while (level < 100 && xp >= xpRequiredForLevel(level + 1)) {
      level++;
    }
    const floorXp = xpRequiredForLevel(level);
    const ceilXp = xpRequiredForLevel(level + 1);
    const span = Math.max(1, ceilXp - floorXp);
    const intoLevel = xp - floorXp;
    const progressPct = Math.min(100, Math.max(0, Math.round((intoLevel / span) * 100)));
    return {
      level,
      totalXp: xp,
      currentLevelXp: intoLevel,
      levelSpanXp: span,
      nextLevelTotalXp: ceilXp,
      xpToNext: Math.max(0, ceilXp - xp),
      progressPct
    };
  }

  function getStudentRank(totalXp) {
    const xp = Math.max(0, Number(totalXp) || 0);
    let current = RANKS[0];
    for (const r of RANKS) {
      if (xp >= r.minXp) current = r;
    }
    return { title: current.title, badge: current.badge, tier: current.tier };
  }

  function getComboMultiplier(comboCount) {
    const c = Math.max(0, Number(comboCount) || 0);
    if (c >= 8) return 2.0;
    if (c >= 5) return 1.5;
    if (c >= 3) return 1.25;
    return 1.0;
  }

  /**
   * Calcula XP detallado para un ejercicio resuelto.
   */
  function computeExerciseXpAward(params = {}) {
    const level = params.level || 'basico';
    const base = level === 'avanzado' ? 40 : level === 'intermedio' ? 25 : 15;
    const hintsUsed = Math.max(0, Number(params.hintsUsed) || 0);
    const attempts = Math.max(1, Number(params.attempts) || 1);
    const combo = Math.max(1, Number(params.combo) || 1);
    const streakDays = Math.max(1, Number(params.streakDays) || 1);
    const includeStreakDailyBonus = Boolean(params.includeStreakDailyBonus);
    const challengeHeartBonus = Boolean(params.challengeHeartBonus);

    const hintPenalty = Math.min(base - 5, hintsUsed * 3);
    const baseNet = Math.max(5, base - hintPenalty);
    const flawlessBonus = hintsUsed === 0 ? 5 : 0;
    const firstTryBonus = attempts === 1 ? 5 : 0;
    const streakBonus = includeStreakDailyBonus ? Math.min(20, 10 + Math.floor(streakDays / 5) * 2) : 0;

    const comboMultiplier = getComboMultiplier(combo);
    const challengeMult = challengeHeartBonus ? 1.25 : 1.0;
    const subtotal = baseNet + flawlessBonus + firstTryBonus;
    const multiplied = Math.round(subtotal * comboMultiplier * challengeMult);
    const totalXp = multiplied + streakBonus;

    const parts = [`Base ${baseNet}`];
    if (flawlessBonus) parts.push(`Sin pistas +${flawlessBonus}`);
    if (firstTryBonus) parts.push(`1.er intento +${firstTryBonus}`);
    if (comboMultiplier > 1) parts.push(`Combo ×${comboMultiplier}`);
    if (challengeHeartBonus) parts.push('Modo Reto ×1.25');
    if (streakBonus) parts.push(`Bono racha +${streakBonus}`);

    return {
      totalXp,
      baseNet,
      flawlessBonus,
      firstTryBonus,
      streakBonus,
      comboMultiplier,
      breakdownText: parts.join(' · ')
    };
  }

  /**
   * Genera 3 misiones diarias deterministas para la fecha dada.
   */
  function getDailyMissions(dateKey, progressState) {
    const key = dateKey || getTodayKey();
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
    }
    const dc = (progressState && progressState.dailyCounters && progressState.dailyCounters.date === key)
      ? progressState.dailyCounters
      : { exercisesSolved: 0, flawlessCount: 0, quickSessions: 0, bestComboToday: 0, directSolved: 0, missionsClaimed: [] };

    const xpToday = Number((progressState && progressState.xpByDate && progressState.xpByDate[key]) || 0);
    const goalXp = Number((progressState && progressState.dailyGoalXp) || 60);

    const metrics = {
      exercisesSolved: Number(dc.exercisesSolved) || 0,
      flawlessCount: Number(dc.flawlessCount) || 0,
      quickSessions: Number(dc.quickSessions) || 0,
      bestComboToday: Number(dc.bestComboToday) || 0,
      directSolved: Number(dc.directSolved) || 0,
      dailyGoalReached: xpToday >= goalXp ? 1 : 0
    };

    const claimedSet = new Set(Array.isArray(dc.missionsClaimed) ? dc.missionsClaimed : []);
    // Siempre incluimos 1 misión de resolución + 1 de práctica/combo + 1 rotativa
    const poolA = [MISSION_TEMPLATES[0], MISSION_TEMPLATES[5]];
    const poolB = [MISSION_TEMPLATES[2], MISSION_TEMPLATES[3]];
    const poolC = [MISSION_TEMPLATES[1], MISSION_TEMPLATES[4]];
    const chosen = [
      poolA[hash % poolA.length],
      poolB[(hash >> 2) % poolB.length],
      poolC[(hash >> 4) % poolC.length]
    ];

    return chosen.map((m) => {
      const current = Math.min(m.target, metrics[m.metric] || 0);
      const completed = current >= m.target;
      return {
        id: m.id,
        icon: m.icon,
        title: m.title,
        current,
        target: m.target,
        pct: Math.round((current / m.target) * 100),
        rewardXp: m.rewardXp,
        completed,
        claimed: claimedSet.has(m.id)
      };
    });
  }

  function parseDateKeyUtcMs(dateKey) {
    const parts = String(dateKey || '').split('-');
    if (parts.length !== 3) return NaN;
    const y = Number(parts[0]);
    const m = Number(parts[1]);
    const d = Number(parts[2]);
    if (!Number.isFinite(y) || !Number.isFinite(m) || !Number.isFinite(d)) return NaN;
    return Date.UTC(y, m - 1, d);
  }

  function computeLongestConsecutiveDays(dateKeys) {
    const msList = Array.from(new Set(
      (Array.isArray(dateKeys) ? dateKeys : [])
        .map(parseDateKeyUtcMs)
        .filter((ms) => Number.isFinite(ms))
    )).sort((a, b) => a - b);
    if (!msList.length) return 0;
    const DAY_MS = 24 * 60 * 60 * 1000;
    let best = 1;
    let run = 1;
    for (let i = 1; i < msList.length; i++) {
      if (Math.round((msList[i] - msList[i - 1]) / DAY_MS) === 1) {
        run += 1;
        if (run > best) best = run;
      } else {
        run = 1;
      }
    }
    return best;
  }

  function formatShortDateEs(timestampMs) {
    const d = new Date(timestampMs);
    if (Number.isNaN(d.getTime())) return '';
    return `${d.getDate()} ${MONTHS_ES_SHORT[d.getMonth()] || ''}`.trim();
  }

  function parseTimestampMs(raw) {
    if (typeof raw === 'number' && Number.isFinite(raw)) return raw > 0 ? raw : 0;
    if (typeof raw === 'string' && raw.trim()) {
      const asNum = Number(raw);
      if (Number.isFinite(asNum)) return asNum > 0 ? asNum : 0;
      const parsed = Date.parse(raw);
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    }
    return 0;
  }

  function getProgressStateRef(targetState) {
    if (targetState && typeof targetState === 'object') return targetState;
    if (ns.Storage && typeof ns.Storage.getState === 'function') {
      const st = ns.Storage.getState();
      if (st && typeof st === 'object') return st;
    }
    return {};
  }

  /**
   * Devuelve el estado del bloqueo semanal de la meta diaria.
   */
  function getDailyGoalLockStatus(now = Date.now(), targetState = null) {
    const st = getProgressStateRef(targetState);
    const nowMs = (typeof now === 'number' && Number.isFinite(now)) ? now : Date.now();
    const currentGoal = Number(st.dailyGoalXp) || 60;
    const lockedUntil = parseTimestampMs(st.dailyGoalLockedUntil);
    const setAt = parseTimestampMs(st.dailyGoalSetAt);
    const locked = lockedUntil > nowMs;
    const daysRemaining = locked
      ? Math.max(1, Math.ceil((lockedUntil - nowMs) / (24 * 60 * 60 * 1000)))
      : 0;
    const unlockDateLabel = locked ? formatShortDateEs(lockedUntil) : '';

    return {
      locked,
      currentGoal,
      lockedUntil: locked ? lockedUntil : 0,
      setAt,
      daysRemaining,
      unlockDateLabel
    };
  }

  /**
   * Fija la meta diaria de XP y la bloquea durante DAILY_GOAL_LOCK_DAYS (7 días).
   * Si ya está bloqueada y no se pasa { force: true }, rechaza el cambio.
   */
  function setDailyGoal(xp, opts = {}) {
    const options = (opts && typeof opts === 'object') ? opts : {};
    const nowMs = (typeof options.now === 'number' && Number.isFinite(options.now)) ? options.now : Date.now();
    const st = getProgressStateRef(options.state || null);
    const currentStatus = getDailyGoalLockStatus(nowMs, st);

    if (currentStatus.locked && !options.force) {
      return {
        ok: false,
        locked: true,
        currentGoal: currentStatus.currentGoal,
        lockedUntil: currentStatus.lockedUntil,
        setAt: currentStatus.setAt,
        daysRemaining: currentStatus.daysRemaining,
        unlockDateLabel: currentStatus.unlockDateLabel
      };
    }

    const parsedXp = Number(xp);
    const validXp = (Number.isFinite(parsedXp) && parsedXp > 0) ? Math.round(parsedXp) : 60;
    st.dailyGoalXp = validXp;
    st.dailyGoalSetAt = nowMs;
    st.dailyGoalLockedUntil = options.unlock ? 0 : (nowMs + DAILY_GOAL_LOCK_MS);

    if (!options.state && ns.Storage && typeof ns.Storage.saveState === 'function') {
      ns.Storage.saveState();
    }

    const nextStatus = getDailyGoalLockStatus(nowMs, st);
    return {
      ok: true,
      locked: nextStatus.locked,
      currentGoal: nextStatus.currentGoal,
      lockedUntil: nextStatus.lockedUntil,
      setAt: st.dailyGoalSetAt,
      daysRemaining: nextStatus.daysRemaining,
      unlockDateLabel: nextStatus.unlockDateLabel
    };
  }

  /**
   * Evalúa qué insignias/logros están desbloqueados a partir del estado actual.
   */
  function evaluateUnlockedBadges(progressState, stats) {
    const st = progressState || {};
    const solvedMap = st.solvedExercises || {};
    const solvedEntries = Object.values(solvedMap);
    const solvedCount = solvedEntries.length;
    const flawlessTotal = solvedEntries.filter((e) => Number(e.hintsUsed || 0) === 0).length;
    const bestCombo = Math.max(Number(st.bestCombo) || 0, Number(st.currentCombo) || 0);
    const streak = Number(st.streakDays) || 0;
    const quizzes = Object.values(st.quizScores || {});
    const studied = st.studiedTopics || {};
    const xpByDate = st.xpByDate || {};
    const totalXp = Math.max(0, Number(st.xp) || 0);
    const goalXp = Number(st.dailyGoalXp) || 60;
    const dailyGoalMetKeys = Object.keys(xpByDate).filter((k) => Number(xpByDate[k]) >= goalXp);
    const dailyGoalMetDays = dailyGoalMetKeys.length;
    const longestDailyGoalStreak = computeLongestConsecutiveDays(dailyGoalMetKeys);
    const levelInfo = getLevelInfo(totalXp);

    const totalQuickSessions = Number(st.totalQuickSessions || 0);
    const perfectSessions = Number(st.dpPerfectSessions || 0);
    const errorReviewSessions = Number(st.dpErrorReviewSessions || 0);
    const errorReviewCleared = Number(st.dpErrorReviewCleared || 0);

    const practicedSubjects = new Set(
      Array.isArray(st.dpPracticedSubjects)
        ? st.dpPracticedSubjects.filter((s) => s && s !== 'todos')
        : []
    );
    for (const entry of solvedEntries) {
      if (entry && entry.subjectId && entry.subjectId !== 'todos') {
        practicedSubjects.add(String(entry.subjectId));
      }
    }
    const practicedSubjectsCount = practicedSubjects.size;

    const gaStudiedCount = ['ga-1', 'ga-2', 'ga-3', 'ga-4', 'ga-5', 'ga-6', 'ga-7']
      .filter((id) => Boolean(studied[id])).length;

    const checks = {
      'first-step': solvedCount >= 1,
      'ten-solved': solvedCount >= 10,
      'fifty-solved': solvedCount >= 50,
      'hundred-solved': solvedCount >= 100,
      'combo-3': bestCombo >= 3,
      'combo-5': bestCombo >= 5,
      'combo-8': bestCombo >= 8,
      'streak-3': streak >= 3,
      'streak-7': streak >= 7,
      'streak-14': streak >= 14,
      'streak-30': streak >= 30,
      'flawless-5': flawlessTotal >= 5,
      'daily-goal': dailyGoalMetDays >= 1,
      'daily-goal-5': dailyGoalMetDays >= 5,
      'daily-goal-week': longestDailyGoalStreak >= 7,
      'quick-session': totalQuickSessions >= 1,
      'quick-sessions-5': totalQuickSessions >= 5,
      'quick-sessions-15': totalQuickSessions >= 15,
      'quick-sessions-30': totalQuickSessions >= 30,
      'perfect-session': perfectSessions >= 1,
      'perfect-sessions-5': perfectSessions >= 5,
      'error-review-1': errorReviewSessions >= 1,
      'error-review-clear': errorReviewCleared >= 1,
      'xp-250': totalXp >= 250,
      'xp-1000': totalXp >= 1000,
      'xp-2500': totalXp >= 2500,
      'subjects-3': practicedSubjectsCount >= 3,
      'subjects-7': practicedSubjectsCount >= 7,
      'subjects-all': practicedSubjectsCount >= 13,
      'quiz-ace': quizzes.some((q) => Number(q.percentage) >= 100),
      'notation-scholar': Boolean(studied['not-1']),
      'conics-explorer': gaStudiedCount >= 3,
      'level-10': levelInfo.level >= 10
    };

    const existing = st.unlockedBadges || {};
    const newlyUnlocked = [];
    const merged = Object.assign({}, existing);
    const nowIso = new Date().toISOString();

    for (const badge of BADGES_CATALOG) {
      if (checks[badge.id] && !merged[badge.id]) {
        merged[badge.id] = nowIso;
        newlyUnlocked.push(badge);
      }
    }

    return {
      unlockedMap: merged,
      newlyUnlocked,
      allBadges: BADGES_CATALOG.map((b) => Object.assign({}, b, {
        unlocked: Boolean(merged[b.id]),
        unlockedAt: merged[b.id] || null
      }))
    };
  }

  /**
   * Registra métricas adicionales de una sesión de Práctica Diaria (sesión perfecta,
   * repaso de errores completado/limpiado, cobertura de materias) dentro del estado
   * existente matematica_interactiva_progreso_v1 y evalúa logros nuevos.
   */
  function recordDailyPracticeSessionMeta(summary = {}, targetState = null) {
    const st = getProgressStateRef(targetState);
    if (!st || typeof st !== 'object') return { newlyUnlockedBadges: [], allBadges: [] };

    const total = Math.max(0, Number(summary.total) || 0);
    const correct = Math.max(0, Number(summary.correct) || 0);
    const mode = summary.mode || 'mixto';
    const survived = summary.survived !== false;
    const subjects = Array.isArray(summary.subjectIds) ? summary.subjectIds : [];

    if (survived && total > 0 && correct === total) {
      st.dpPerfectSessions = (Number(st.dpPerfectSessions) || 0) + 1;
    }

    if (mode === 'errores' && total > 0 && correct > 0) {
      st.dpErrorReviewSessions = (Number(st.dpErrorReviewSessions) || 0) + 1;
      const remainingMistakes = Array.isArray(st.mistakeQueue) ? st.mistakeQueue.length : 0;
      if (remainingMistakes === 0) {
        st.dpErrorReviewCleared = (Number(st.dpErrorReviewCleared) || 0) + 1;
      }
    }

    if (subjects.length) {
      const existingSubjs = new Set(Array.isArray(st.dpPracticedSubjects) ? st.dpPracticedSubjects : []);
      for (const sId of subjects) {
        if (sId && sId !== 'todos') existingSubjs.add(String(sId));
      }
      st.dpPracticedSubjects = Array.from(existingSubjs);
    }

    const badgeRes = evaluateUnlockedBadges(st);
    st.unlockedBadges = badgeRes.unlockedMap;

    if (!targetState && ns.Storage && typeof ns.Storage.saveState === 'function') {
      ns.Storage.saveState();
    }

    return {
      newlyUnlockedBadges: badgeRes.newlyUnlocked,
      allBadges: badgeRes.allBadges
    };
  }

  /**
   * Calcula las coronas (0..3) de dominio para un tema (estilo Duolingo).
   */
  function getTopicMastery(topic, progressState) {
    const st = progressState || {};
    const studied = Boolean(st.studiedTopics && st.studiedTopics[topic.id]);
    const exercises = Array.isArray(topic.exercises) ? topic.exercises : [];
    const solvedCount = exercises.filter((ex) => Boolean(st.solvedExercises && st.solvedExercises[ex.id])).length;
    const quiz = st.quizScores && st.quizScores[topic.id];
    const quizPct = quiz ? Number(quiz.percentage || 0) : 0;

    let crowns = 0;
    if (studied || solvedCount >= 1) crowns = 1;
    if (exercises.length > 0 && solvedCount >= Math.ceil(exercises.length * 0.5) && quizPct >= 60) crowns = 2;
    if (exercises.length > 0 && solvedCount >= exercises.length && quizPct >= 80) crowns = 3;

    return {
      crowns,
      studied,
      solvedCount,
      totalExercises: exercises.length,
      quizPct,
      status: crowns === 3 ? 'mastered' : crowns >= 1 ? 'in-progress' : 'ready'
    };
  }

  /**
   * Construye la cola inteligente de ejercicios para la Práctica Diaria Rápida.
   */
  function collectMatchingPracticeItems(curriculum, options = {}) {
    const list = Array.isArray(curriculum) ? curriculum : [];
    const subjectId = options.subjectId || 'todos';
    const topicId = options.topicId || 'todos';
    const difficulty = options.difficulty || 'todas'; // 'todas' | 'progresivo' | 'basico' | 'intermedio' | 'avanzado'
    const styleFilter = options.styleFilter || 'todos'; // 'todos' | 'directo' | 'aplicado'

    const items = [];
    for (const subj of list) {
      if (subjectId !== 'todos' && subj.id !== subjectId) continue;
      for (const topic of (subj.topics || [])) {
        if (topicId !== 'todos' && topic.id !== topicId) continue;
        for (const ex of (topic.exercises || [])) {
          if (difficulty !== 'todas' && difficulty !== 'progresivo' && ex.level !== difficulty) continue;
          const exStyle = ex.style === 'directo' ? 'directo' : 'aplicado';
          if (styleFilter !== 'todos' && exStyle !== styleFilter) continue;
          items.push({
            subjectId: subj.id,
            subjectName: subj.name,
            subjectSymbol: subj.symbol,
            topicId: topic.id,
            topicTitle: topic.title,
            exercise: ex
          });
        }
      }
    }
    return items;
  }

  function countMatchingPracticeExercises(curriculum, options = {}) {
    return collectMatchingPracticeItems(curriculum, options).length;
  }

  function buildDailyPracticeQueue(curriculum, progressState, options = {}) {
    const list = Array.isArray(curriculum) ? curriculum : [];
    const st = progressState || {};
    const mode = options.mode || 'mixto'; // 'mixto' | 'errores' | 'materia'
    const subjectId = options.subjectId || 'todos';
    const topicId = options.topicId || 'todos';
    const difficulty = options.difficulty || 'todas';
    const styleFilter = options.styleFilter || 'todos';
    const count = Math.max(3, Math.min(12, Number(options.count) || 6));

    let allItems = collectMatchingPracticeItems(list, {
      subjectId: mode === 'errores' ? 'todos' : subjectId,
      topicId: mode === 'errores' ? 'todos' : topicId,
      difficulty,
      styleFilter
    });

    if (!allItems.length && (difficulty !== 'todas' || styleFilter !== 'todos')) {
      allItems = collectMatchingPracticeItems(list, {
        subjectId: mode === 'errores' ? 'todos' : subjectId,
        topicId: mode === 'errores' ? 'todos' : topicId,
        difficulty: 'todas',
        styleFilter: 'todos'
      });
    }

    const mistakeIds = new Set(Array.isArray(st.mistakeQueue) ? st.mistakeQueue : []);
    const solvedMap = st.solvedExercises || {};

    let candidates = allItems;
    if (mode === 'errores') {
      const mistakes = allItems.filter((item) => mistakeIds.has(item.exercise.id));
      candidates = mistakes.length ? mistakes : allItems.filter((item) => !solvedMap[item.exercise.id]);
      if (!candidates.length) candidates = allItems;
    }

    // Priorizar: errores previos -> no resueltos directos -> no resueltos aplicados -> repaso de resueltos
    const scored = candidates.map((item, idx) => {
      let priority = 0;
      if (mistakeIds.has(item.exercise.id)) priority += 100;
      if (!solvedMap[item.exercise.id]) priority += 40;
      if (item.exercise.style === 'directo') priority += 18;
      if (item.exercise.level === 'basico') priority += 10;
      else if (item.exercise.level === 'intermedio') priority += 6;
      const jitter = ((idx * 2654435761 + Date.now()) >>> 0) % 25;
      return { item, score: priority + jitter };
    });

    scored.sort((a, b) => b.score - a.score);

    const picked = [];
    const usedTopics = new Set();
    const shouldDiversify = topicId === 'todos' && scored.length > count * 2;
    for (const entry of scored) {
      if (picked.length >= count) break;
      if (shouldDiversify && usedTopics.has(entry.item.topicId)) continue;
      picked.push(entry.item);
      usedTopics.add(entry.item.topicId);
    }
    if (picked.length < count) {
      const pickedIds = new Set(picked.map((p) => p.exercise.id));
      for (const entry of scored) {
        if (picked.length >= count) break;
        if (!pickedIds.has(entry.item.exercise.id)) {
          picked.push(entry.item);
          pickedIds.add(entry.item.exercise.id);
        }
      }
    }

    if (difficulty === 'progresivo') {
      const order = { basico: 0, intermedio: 1, avanzado: 2 };
      picked.sort((a, b) => (order[a.exercise.level] ?? 1) - (order[b.exercise.level] ?? 1));
    }

    return picked;
  }

  /**
   * Repaso Espaciado Inteligente (intervalos 3, 7, 14 y 30 días según dominio).
   * Detecta temas ya vistos que necesitan refrescarse antes de olvidarse.
   */
  function getSpacedRepetitionDue(curriculum, progressState, now = new Date()) {
    const list = Array.isArray(curriculum) ? curriculum : [];
    const st = progressState || {};
    const reviewedMap = (st.topicReviewedAt && typeof st.topicReviewedAt === 'object') ? st.topicReviewedAt : {};
    const solvedMap = (st.solvedExercises && typeof st.solvedExercises === 'object') ? st.solvedExercises : {};
    const quizMap = (st.quizScores && typeof st.quizScores === 'object') ? st.quizScores : {};
    const studiedMap = (st.studiedTopics && typeof st.studiedTopics === 'object') ? st.studiedTopics : {};
    const nowMs = (now instanceof Date ? now : new Date(now)).getTime();
    const DAY_MS = 24 * 60 * 60 * 1000;
    const due = [];

    for (const subj of list) {
      for (const topic of (subj.topics || [])) {
        const mastery = getTopicMastery(topic, st);
        if (!mastery.studied && mastery.solvedCount === 0 && !studiedMap[topic.id]) continue;

        let latestMs = 0;
        const revIso = reviewedMap[topic.id];
        if (revIso) {
          const t = Date.parse(revIso);
          if (Number.isFinite(t) && t > latestMs) latestMs = t;
        }
        const quizEntry = quizMap[topic.id];
        if (quizEntry && quizEntry.completedAt) {
          const t = Date.parse(quizEntry.completedAt);
          if (Number.isFinite(t) && t > latestMs) latestMs = t;
        }
        for (const ex of (topic.exercises || [])) {
          const sol = solvedMap[ex.id];
          if (sol && sol.solvedAt) {
            const t = Date.parse(sol.solvedAt);
            if (Number.isFinite(t) && t > latestMs) latestMs = t;
          }
        }
        if (!latestMs) continue;

        const daysAgo = Math.max(0, Math.floor((nowMs - latestMs) / DAY_MS));
        const intervalDays = mastery.crowns >= 3 ? 30 : mastery.crowns === 2 ? 14 : mastery.quizPct >= 50 ? 7 : 3;
        if (daysAgo < intervalDays) continue;

        const overdueRatio = daysAgo / intervalDays;
        due.push({
          subjectId: subj.id,
          subjectName: subj.name,
          topicId: topic.id,
          title: topic.title,
          daysAgo,
          intervalDays,
          crowns: mastery.crowns,
          overdueRatio,
          urgency: overdueRatio >= 1.5 ? 'alta' : 'media'
        });
      }
    }

    due.sort((a, b) => (b.overdueRatio - a.overdueRatio) || (b.daysAgo - a.daysAgo));
    return due;
  }

  ns.Gamification = {
    DAILY_GOAL_OPTIONS,
    DAILY_GOAL_LOCK_DAYS,
    RANKS,
    BADGES_CATALOG,
    MISSION_TEMPLATES,
    getTodayKey,
    xpRequiredForLevel,
    getLevelInfo,
    getStudentRank,
    getComboMultiplier,
    computeExerciseXpAward,
    getDailyMissions,
    getDailyGoalLockStatus,
    setDailyGoal,
    evaluateUnlockedBadges,
    recordDailyPracticeSessionMeta,
    getTopicMastery,
    getSpacedRepetitionDue,
    countMatchingPracticeExercises,
    buildDailyPracticeQueue
  };
})(window.MatInteractiva);
