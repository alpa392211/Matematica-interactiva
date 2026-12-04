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

  const BADGES_CATALOG = [
    { id: 'first-step',       icon: '🌱', title: 'Primer Paso',          desc: 'Resuelve tu primer ejercicio matemático.' },
    { id: 'ten-solved',       icon: '✏️', title: 'Práctica Constante',   desc: 'Completa 10 ejercicios en cualquier materia.' },
    { id: 'fifty-solved',     icon: '📘', title: 'Resolución Sólida',    desc: 'Completa 50 ejercicios acumulados.' },
    { id: 'hundred-solved',   icon: '🏛️', title: 'Centurión Matemático', desc: 'Completa 100 ejercicios acumulados.' },
    { id: 'combo-3',          icon: '🔥', title: 'En Racha ×3',          desc: 'Encadena 3 respuestas correctas seguidas sin fallar.' },
    { id: 'combo-8',          icon: '⚡', title: 'Imparable ×8',         desc: 'Alcanza un combo de 8 respuestas correctas seguidas.' },
    { id: 'streak-3',         icon: '📅', title: 'Hábito en Marcha',     desc: 'Mantén una racha de 3 días consecutivos.' },
    { id: 'streak-7',         icon: '🏅', title: 'Semana Perfecta',      desc: 'Mantén una racha de 7 días consecutivos.' },
    { id: 'streak-30',        icon: '👑', title: 'Disciplina de Acero',  desc: 'Alcanza 30 días de racha matemática.' },
    { id: 'flawless-5',       icon: '💎', title: 'Mente Impecable',      desc: 'Resuelve 5 ejercicios sin usar ninguna pista.' },
    { id: 'daily-goal',       icon: '🎯', title: 'Meta Cumplida',        desc: 'Completa tu meta diaria de XP por primera vez.' },
    { id: 'quick-session',    icon: '🚀', title: 'Sesión Relámpago',     desc: 'Completa una ronda de Práctica Diaria Rápida.' },
    { id: 'quiz-ace',         icon: '🎓', title: 'Evaluación de 100 %',  desc: 'Obtén 100 % en la evaluación de un tema.' },
    { id: 'notation-scholar', icon: '∴',  title: 'Rigor Formal',         desc: 'Estudia el tema de Expresiones y Notación Matemática.' },
    { id: 'conics-explorer',  icon: '⊕',  title: 'Explorador de Cónicas', desc: 'Estudia al menos 3 temas de Geometría Analítica y Cónicas.' },
    { id: 'level-10',         icon: '🌟', title: 'Nivel 10 Alcanzado',   desc: 'Sube hasta el Nivel 10 en el sistema avanzado de XP.' }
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
    const goalXp = Number(st.dailyGoalXp) || 60;
    const anyDailyGoalMet = Object.values(xpByDate).some((v) => Number(v) >= goalXp);
    const levelInfo = getLevelInfo(st.xp || 0);

    const gaStudiedCount = ['ga-1', 'ga-2', 'ga-3', 'ga-4', 'ga-5', 'ga-6', 'ga-7']
      .filter((id) => Boolean(studied[id])).length;

    const checks = {
      'first-step': solvedCount >= 1,
      'ten-solved': solvedCount >= 10,
      'fifty-solved': solvedCount >= 50,
      'hundred-solved': solvedCount >= 100,
      'combo-3': bestCombo >= 3,
      'combo-8': bestCombo >= 8,
      'streak-3': streak >= 3,
      'streak-7': streak >= 7,
      'streak-30': streak >= 30,
      'flawless-5': flawlessTotal >= 5,
      'daily-goal': anyDailyGoalMet,
      'quick-session': Number(st.totalQuickSessions || 0) >= 1,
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

  ns.Gamification = {
    DAILY_GOAL_OPTIONS,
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
    evaluateUnlockedBadges,
    getTopicMastery,
    countMatchingPracticeExercises,
    buildDailyPracticeQueue
  };
})(window.MatInteractiva);
