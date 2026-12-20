/* ==========================================================================
   MATETIC - Sistema de Progreso y Almacenamiento Local
   Archivo: js/engine/storage.js
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const STORAGE_KEY = 'matematica_interactiva_progreso_v1';

  function getTodayKey(dateObj = new Date()) {
    if (ns.Gamification && typeof ns.Gamification.getTodayKey === 'function') {
      return ns.Gamification.getTodayKey(dateObj);
    }
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getDefaultDailyCounters(today) {
    return {
      date: today,
      exercisesSolved: 0,
      flawlessCount: 0,
      directSolved: 0,
      quickSessions: 0,
      bestComboToday: 0,
      streakBonusClaimed: false,
      dailyGoalBonusClaimed: false,
      missionsClaimed: []
    };
  }

  function getDefaultState() {
    const today = getTodayKey();
    return {
      xp: 0,
      streakDays: 1,
      lastActiveDate: today,
      lastVisited: {
        subjectId: 'limites',
        topicId: 'lim-1',
        tab: 'teoria'
      },
      solvedExercises: {},     // { [exerciseId]: { solvedAt, attempts, hintsUsed, level, subjectId, topicId } }
      exerciseAttempts: {},    // { [exerciseId]: { attempts: 0, hintsRevealed: 0 } }
      studiedTopics: {},       // { [topicId]: true }
      quizScores: {},          // { [topicId]: { score, total, percentage, completedAt } }
      recentActivity: [],      // [{ title, type, xp, date }]
      calcHistory: [],         // [{ expr, result }]
      // Campos avanzados de gamificación (100 % opcionales y retrocompatibles)
      xpByDate: {},            // { ['YYYY-MM-DD']: number }
      dailyGoalXp: 60,         // 30 | 60 | 100 | 150
      streakFreezes: 1,        // 0..2 protectores de racha
      currentCombo: 0,
      bestCombo: 0,
      totalQuickSessions: 0,
      dailyCounters: getDefaultDailyCounters(today),
      unlockedBadges: {},      // { [badgeId]: isoDate }
      mistakeQueue: [],        // [exerciseId, ...]
      topicReviewedAt: {},     // { [topicId]: isoDate }
      recentTopics: [],        // [{ subjectId, topicId, title, visitedAt }]
      bookmarks: []            // [{ id, kind, subjectId, topicId, title, subtitle, savedAt }]
    };
  }

  let state = loadState();

  function ensureDailyCounters(st) {
    const today = getTodayKey();
    if (!st.dailyCounters || st.dailyCounters.date !== today) {
      st.dailyCounters = getDefaultDailyCounters(today);
    }
    if (!st.xpByDate || typeof st.xpByDate !== 'object') st.xpByDate = {};
    if (!st.unlockedBadges || typeof st.unlockedBadges !== 'object') st.unlockedBadges = {};
    if (!Array.isArray(st.mistakeQueue)) st.mistakeQueue = [];
    if (!st.topicReviewedAt || typeof st.topicReviewedAt !== 'object') st.topicReviewedAt = {};
    if (!Array.isArray(st.recentTopics)) st.recentTopics = [];
    if (!Array.isArray(st.bookmarks)) st.bookmarks = [];
    if (typeof st.streakFreezes !== 'number' || !Number.isFinite(st.streakFreezes)) st.streakFreezes = 1;
    if (typeof st.dailyGoalXp !== 'number' || ![30, 60, 100, 150].includes(st.dailyGoalXp)) st.dailyGoalXp = 60;
    return st.dailyCounters;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const parsed = JSON.parse(raw);
      const merged = Object.assign(getDefaultState(), parsed);
      ensureDailyCounters(merged);
      updateStreak(merged);
      return merged;
    } catch (e) {
      return getDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignorar si el navegador bloquea localStorage en modo privado estricto
    }
  }

  function updateStreak(st) {
    const today = getTodayKey();
    if (st.lastActiveDate === today) return;

    const last = new Date(st.lastActiveDate + 'T00:00:00');
    const now = new Date(today + 'T00:00:00');
    const diffDays = Math.round((now - last) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      st.streakDays = (st.streakDays || 1) + 1;
      if (st.streakDays % 5 === 0 && (st.streakFreezes || 0) < 2) {
        st.streakFreezes = Math.min(2, (st.streakFreezes || 0) + 1);
      }
    } else if (diffDays === 2 && (st.streakFreezes || 0) > 0) {
      // Protector de Racha automático (estilo Duolingo Streak Freeze)
      st.streakFreezes = Math.max(0, st.streakFreezes - 1);
      st.streakDays = Math.max(1, st.streakDays || 1);
      if (Array.isArray(st.recentActivity)) {
        st.recentActivity.unshift({
          title: '🛡️ Protector de racha aplicado automáticamente',
          type: 'achievement',
          xp: 0,
          date: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
        });
      }
    } else if (diffDays > 1) {
      st.streakDays = 1;
    }
    st.lastActiveDate = today;
  }

  function addActivity(title, type, xpGained = 0) {
    state.recentActivity.unshift({
      title,
      type,
      xp: xpGained,
      date: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
    });
    if (state.recentActivity.length > 25) {
      state.recentActivity.length = 25;
    }
  }

  function creditDailyXp(amount) {
    const gain = Math.max(0, Math.round(Number(amount) || 0));
    if (!gain) return 0;
    const today = getTodayKey();
    ensureDailyCounters(state);
    state.xp += gain;
    state.xpByDate[today] = (Number(state.xpByDate[today]) || 0) + gain;
    return gain;
  }

  function syncMissionsAndGoalBonuses() {
    const today = getTodayKey();
    const dc = ensureDailyCounters(state);
    let extraXp = 0;

    // Bono por alcanzar la meta diaria por primera vez hoy
    const xpToday = Number(state.xpByDate[today] || 0);
    if (!dc.dailyGoalBonusClaimed && xpToday >= state.dailyGoalXp) {
      dc.dailyGoalBonusClaimed = true;
      extraXp += 20;
      creditDailyXp(20);
      addActivity(`🎯 Meta diaria alcanzada (${state.dailyGoalXp} XP)`, 'achievement', 20);
    }

    // Recompensa automática de misiones diarias completadas
    if (ns.Gamification && typeof ns.Gamification.getDailyMissions === 'function') {
      const missions = ns.Gamification.getDailyMissions(today, state);
      let allCompleted = true;
      for (const m of missions) {
        if (m.completed && !m.claimed) {
          dc.missionsClaimed.push(m.id);
          extraXp += m.rewardXp;
          creditDailyXp(m.rewardXp);
          addActivity(`${m.icon} Misión completada: ${m.title}`, 'achievement', m.rewardXp);
        }
        if (!m.completed) allCompleted = false;
      }
      if (allCompleted && missions.length >= 3 && !dc.allMissionsFreezeGranted) {
        dc.allMissionsFreezeGranted = true;
        if (state.streakFreezes < 2) {
          state.streakFreezes = Math.min(2, state.streakFreezes + 1);
          addActivity('🛡️ +1 Protector de racha por completar las 3 misiones', 'achievement', 0);
        }
      }
    }

    // Evaluación de logros/insignias
    let newlyUnlockedBadges = [];
    if (ns.Gamification && typeof ns.Gamification.evaluateUnlockedBadges === 'function') {
      const badgeRes = ns.Gamification.evaluateUnlockedBadges(state);
      state.unlockedBadges = badgeRes.unlockedMap;
      newlyUnlockedBadges = badgeRes.newlyUnlocked;
      for (const b of newlyUnlockedBadges) {
        addActivity(`🏅 Logro desbloqueado: ${b.title}`, 'achievement', 0);
      }
    }

    return { extraXp, newlyUnlockedBadges };
  }

  function touchTopicReview(subjectId, topicId, topicTitle) {
    if (!topicId) return;
    ensureDailyCounters(state);
    const nowIso = new Date().toISOString();
    state.topicReviewedAt[topicId] = nowIso;
    if (subjectId) {
      const cleanTitle = String(topicTitle || topicId);
      const filtered = state.recentTopics.filter((item) => item && item.topicId !== topicId);
      filtered.unshift({
        subjectId: String(subjectId),
        topicId: String(topicId),
        title: cleanTitle,
        visitedAt: nowIso
      });
      if (filtered.length > 8) filtered.length = 8;
      state.recentTopics = filtered;
    }
  }

  function getRecentTopics() {
    ensureDailyCounters(state);
    return state.recentTopics.slice();
  }

  function getBookmarks() {
    ensureDailyCounters(state);
    return state.bookmarks.slice();
  }

  function isBookmarked(id) {
    if (!id) return false;
    ensureDailyCounters(state);
    return state.bookmarks.some((b) => b && b.id === id);
  }

  function toggleBookmark(item) {
    if (!item || !item.id) return { saved: false, list: getBookmarks() };
    ensureDailyCounters(state);
    const idx = state.bookmarks.findIndex((b) => b && b.id === item.id);
    let saved = false;
    if (idx >= 0) {
      state.bookmarks.splice(idx, 1);
    } else {
      state.bookmarks.unshift({
        id: String(item.id),
        kind: item.kind === 'formula' ? 'formula' : 'topic',
        subjectId: item.subjectId ? String(item.subjectId) : '',
        topicId: item.topicId ? String(item.topicId) : '',
        title: String(item.title || item.id),
        subtitle: String(item.subtitle || ''),
        savedAt: new Date().toISOString()
      });
      if (state.bookmarks.length > 40) state.bookmarks.length = 40;
      saved = true;
    }
    saveState();
    return { saved, list: state.bookmarks.slice() };
  }

  function getTopicReviewedMap() {
    ensureDailyCounters(state);
    return Object.assign({}, state.topicReviewedAt);
  }

  function refreshDayState() {
    const prevDate = state.lastActiveDate;
    ensureDailyCounters(state);
    updateStreak(state);
    if (state.lastActiveDate !== prevDate) {
      saveState();
      return true;
    }
    return false;
  }

  function markTopicStudied(subjectId, topicId, topicTitle) {
    state.lastVisited = { subjectId, topicId, tab: 'teoria' };
    touchTopicReview(subjectId, topicId, topicTitle);
    if (!state.studiedTopics[topicId]) {
      state.studiedTopics[topicId] = true;
      creditDailyXp(15);
      addActivity(`Tema estudiado: ${topicTitle}`, 'theory', 15);
      syncMissionsAndGoalBonuses();
    }
    saveState();
  }

  function getExerciseAttemptState(exerciseId) {
    if (!state.exerciseAttempts[exerciseId]) {
      state.exerciseAttempts[exerciseId] = { attempts: 0, hintsRevealed: 0 };
    }
    return state.exerciseAttempts[exerciseId];
  }

  function recordHintUsed(exerciseId, maxHints) {
    const att = getExerciseAttemptState(exerciseId);
    if (att.hintsRevealed < maxHints) {
      att.hintsRevealed += 1;
      saveState();
    }
    return att.hintsRevealed;
  }

  function recordFailedAttempt(exerciseId) {
    const att = getExerciseAttemptState(exerciseId);
    att.attempts += 1;
    state.currentCombo = 0;
    ensureDailyCounters(state);
    if (exerciseId && !state.mistakeQueue.includes(exerciseId)) {
      state.mistakeQueue.unshift(exerciseId);
      if (state.mistakeQueue.length > 40) state.mistakeQueue.length = 40;
    }
    saveState();
    return att.attempts;
  }

  function recordExerciseSolved(exerciseId, meta) {
    const att = getExerciseAttemptState(exerciseId);
    att.attempts += 1;
    const dc = ensureDailyCounters(state);

    const alreadySolved = Boolean(state.solvedExercises[exerciseId]);
    let xpEarned = 0;
    let breakdownText = '';
    let comboMultiplier = 1;
    let newlyUnlockedBadges = [];

    // Quitar de cola de errores si lo resolvió bien
    state.mistakeQueue = state.mistakeQueue.filter((id) => id !== exerciseId);
    state.currentCombo = (Number(state.currentCombo) || 0) + 1;
    state.bestCombo = Math.max(Number(state.bestCombo) || 0, state.currentCombo);
    dc.bestComboToday = Math.max(Number(dc.bestComboToday) || 0, state.currentCombo);

    if (!alreadySolved) {
      const includeStreakBonus = !dc.streakBonusClaimed;
      if (ns.Gamification && typeof ns.Gamification.computeExerciseXpAward === 'function') {
        const award = ns.Gamification.computeExerciseXpAward({
          level: meta.level,
          hintsUsed: att.hintsRevealed,
          attempts: att.attempts,
          combo: state.currentCombo,
          streakDays: state.streakDays,
          includeStreakDailyBonus: includeStreakBonus
        });
        xpEarned = award.totalXp;
        breakdownText = award.breakdownText;
        comboMultiplier = award.comboMultiplier;
        if (includeStreakBonus) dc.streakBonusClaimed = true;
      } else {
        const baseXP = meta.level === 'avanzado' ? 40 : meta.level === 'intermedio' ? 25 : 15;
        const hintPenalty = Math.min(baseXP - 5, att.hintsRevealed * 3);
        xpEarned = Math.max(5, baseXP - hintPenalty);
      }

      creditDailyXp(xpEarned);
      dc.exercisesSolved += 1;
      if (att.hintsRevealed === 0) dc.flawlessCount += 1;
      if (meta && meta.style === 'directo') dc.directSolved += 1;

      state.solvedExercises[exerciseId] = {
        solvedAt: new Date().toISOString(),
        attempts: att.attempts,
        hintsUsed: att.hintsRevealed,
        level: meta.level,
        subjectId: meta.subjectId,
        topicId: meta.topicId
      };
      if (meta && meta.topicId) {
        touchTopicReview(meta.subjectId, meta.topicId, meta.topicTitle);
      }

      addActivity(`Ejercicio resuelto (${meta.level}): ${meta.topicTitle}`, 'exercise', xpEarned);
      const bonusRes = syncMissionsAndGoalBonuses();
      newlyUnlockedBadges = bonusRes.newlyUnlockedBadges;
    }

    saveState();
    return {
      alreadySolved,
      xpEarned,
      breakdownText,
      combo: state.currentCombo,
      comboMultiplier,
      newlyUnlockedBadges,
      attempts: att.attempts,
      hintsUsed: att.hintsRevealed
    };
  }

  function recordQuickPracticeAnswer(params = {}) {
    const dc = ensureDailyCounters(state);
    if (!params.isCorrect) {
      state.currentCombo = 0;
      if (params.exerciseId && !state.mistakeQueue.includes(params.exerciseId)) {
        state.mistakeQueue.unshift(params.exerciseId);
        if (state.mistakeQueue.length > 40) state.mistakeQueue.length = 40;
      }
      saveState();
      return { xpEarned: 0, combo: 0, breakdownText: '', newlyUnlockedBadges: [] };
    }

    state.currentCombo = (Number(state.currentCombo) || 0) + 1;
    state.bestCombo = Math.max(Number(state.bestCombo) || 0, state.currentCombo);
    dc.bestComboToday = Math.max(Number(dc.bestComboToday) || 0, state.currentCombo);
    dc.exercisesSolved += 1;
    dc.flawlessCount += 1;
    if (params.style === 'directo') dc.directSolved += 1;

    if (params.exerciseId) {
      state.mistakeQueue = state.mistakeQueue.filter((id) => id !== params.exerciseId);
      if (!state.solvedExercises[params.exerciseId]) {
        state.solvedExercises[params.exerciseId] = {
          solvedAt: new Date().toISOString(),
          attempts: 1,
          hintsUsed: 0,
          level: params.level || 'basico',
          subjectId: params.subjectId || '',
          topicId: params.topicId || ''
        };
      }
    }

    const includeStreakBonus = !dc.streakBonusClaimed;
    const award = (ns.Gamification && typeof ns.Gamification.computeExerciseXpAward === 'function')
      ? ns.Gamification.computeExerciseXpAward({
          level: params.level || 'basico',
          hintsUsed: 0,
          attempts: 1,
          combo: state.currentCombo,
          streakDays: state.streakDays,
          includeStreakDailyBonus: includeStreakBonus,
          challengeHeartBonus: Boolean(params.challengeHeartBonus)
        })
      : { totalXp: 15, breakdownText: 'Acierto en práctica diaria' };

    if (includeStreakBonus) dc.streakBonusClaimed = true;
    creditDailyXp(award.totalXp);
    const bonusRes = syncMissionsAndGoalBonuses();
    saveState();

    return {
      xpEarned: award.totalXp,
      combo: state.currentCombo,
      breakdownText: award.breakdownText,
      newlyUnlockedBadges: bonusRes.newlyUnlockedBadges
    };
  }

  function recordQuickSessionCompleted(summary = {}) {
    const dc = ensureDailyCounters(state);
    dc.quickSessions += 1;
    state.totalQuickSessions = (Number(state.totalQuickSessions) || 0) + 1;
    const acc = summary.total ? (summary.correct / summary.total) : 0;
    const bonusXp = summary.survived ? (acc >= 0.8 ? 25 : 15) : 5;
    creditDailyXp(bonusXp);
    addActivity(`🔥 Práctica Diaria completada (${summary.correct || 0}/${summary.total || 0})`, 'achievement', bonusXp);
    const bonusRes = syncMissionsAndGoalBonuses();
    saveState();
    return { bonusXp: bonusXp + bonusRes.extraXp, newlyUnlockedBadges: bonusRes.newlyUnlockedBadges };
  }

  function setDailyGoalXp(goalXp) {
    const val = [30, 60, 100, 150].includes(Number(goalXp)) ? Number(goalXp) : 60;
    state.dailyGoalXp = val;
    saveState();
    return val;
  }

  function getWeeklyXpSeries(days = 7) {
    const out = [];
    const now = new Date();
    const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const key = getTodayKey(d);
      out.push({
        dateKey: key,
        label: dayNames[d.getDay()],
        xp: Number((state.xpByDate && state.xpByDate[key]) || 0),
        isToday: i === 0
      });
    }
    return out;
  }

  function recordQuizCompleted(topicId, topicTitle, score, total) {
    const percentage = Math.round((score / total) * 100);
    const prev = state.quizScores[topicId];
    let xpEarned = 0;

    if (!prev || percentage > prev.percentage) {
      xpEarned = score * 20 + (percentage === 100 ? 25 : 0);
      creditDailyXp(xpEarned);
      state.quizScores[topicId] = {
        score,
        total,
        percentage,
        completedAt: new Date().toISOString()
      };
      addActivity(`Evaluación superada (${percentage}%): ${topicTitle}`, 'quiz', xpEarned);
      syncMissionsAndGoalBonuses();
      saveState();
    }
    return { percentage, xpEarned };
  }

  function getStudentRank(xp) {
    if (ns.Gamification && typeof ns.Gamification.getStudentRank === 'function') {
      return ns.Gamification.getStudentRank(xp);
    }
    if (xp >= 800) return { title: 'Arquitecto de Gauss', badge: '👑' };
    if (xp >= 450) return { title: 'Maestro Newtoniano', badge: '🚀' };
    if (xp >= 220) return { title: 'Analista Cartesiano', badge: '📐' };
    if (xp >= 80)  return { title: 'Explorador Euclidiano', badge: '🧭' };
    return { title: 'Aprendiz Pitagórico', badge: '🌱' };
  }

  /**
   * Calcula estadísticas globales y por materia cruzando con el currículo
   */
  function computeProgressStats(curriculum) {
    let totalExercises = 0;
    let totalSolved = 0;
    let totalTopics = 0;
    let studiedTopicsCount = 0;
    let totalQuizzesDone = 0;
    const bySubject = {};
    const byLevel = { basico: 0, intermedio: 0, avanzado: 0 };
    const pendingTopics = [];
    const quizResultsList = [];

    for (const subj of curriculum) {
      let subjExTotal = 0;
      let subjExSolved = 0;
      let subjQuizzes = 0;
      let subjTopicsStudied = 0;

      for (const topic of subj.topics) {
        totalTopics++;
        const isStudied = Boolean(state.studiedTopics[topic.id]);
        if (isStudied) {
          studiedTopicsCount++;
          subjTopicsStudied++;
        }

        const qScore = state.quizScores[topic.id];
        if (qScore) {
          totalQuizzesDone++;
          subjQuizzes++;
          quizResultsList.push({
            subjectId: subj.id,
            subjectName: subj.name,
            topicId: topic.id,
            topicTitle: topic.title,
            score: qScore.score,
            total: qScore.total,
            percentage: qScore.percentage
          });
        }

        let topicSolvedCount = 0;
        for (const ex of topic.exercises) {
          totalExercises++;
          subjExTotal++;
          if (state.solvedExercises[ex.id]) {
            totalSolved++;
            subjExSolved++;
            topicSolvedCount++;
            if (byLevel[ex.level] !== undefined) byLevel[ex.level]++;
          }
        }

        // Un tema se considera pendiente si aún no tiene todos sus ejercicios resueltos o evaluación completada
        if (topicSolvedCount < topic.exercises.length || !qScore) {
          pendingTopics.push({
            subjectId: subj.id,
            subjectName: subj.name,
            topicId: topic.id,
            topicTitle: topic.title,
            studied: isStudied,
            exDone: topicSolvedCount,
            exTotal: topic.exercises.length,
            quizDone: Boolean(qScore)
          });
        }
      }

      const topicsLen = Array.isArray(subj.topics) ? subj.topics.length : 0;
      const subjTotalItems = subjExTotal + topicsLen * 2;
      const subjDoneItems = subjExSolved + subjQuizzes + subjTopicsStudied;
      const pct = subjTotalItems > 0 ? Math.round((subjDoneItems / subjTotalItems) * 100) : 0;

      bySubject[subj.id] = {
        exercisesTotal: subjExTotal,
        exercisesSolved: subjExSolved,
        quizzesDone: subjQuizzes,
        topicsStudied: subjTopicsStudied,
        topicsTotal: topicsLen,
        topicsCount: topicsLen,
        percentage: pct
      };
    }

    const globalTotalItems = totalExercises + totalTopics * 2;
    const globalDoneItems = totalSolved + totalQuizzesDone + studiedTopicsCount;
    const globalPercentage = globalTotalItems > 0 ? Math.round((globalDoneItems / globalTotalItems) * 100) : 0;

    const today = getTodayKey();
    ensureDailyCounters(state);
    const levelInfo = (ns.Gamification && typeof ns.Gamification.getLevelInfo === 'function')
      ? ns.Gamification.getLevelInfo(state.xp)
      : { level: 1, progressPct: 0, xpToNext: 60 };
    const dailyMissions = (ns.Gamification && typeof ns.Gamification.getDailyMissions === 'function')
      ? ns.Gamification.getDailyMissions(today, state)
      : [];
    const badgesInfo = (ns.Gamification && typeof ns.Gamification.evaluateUnlockedBadges === 'function')
      ? ns.Gamification.evaluateUnlockedBadges(state)
      : { allBadges: [] };

    return {
      xp: state.xp,
      xpToday: Number(state.xpByDate[today] || 0),
      dailyGoalXp: state.dailyGoalXp,
      streakDays: state.streakDays,
      streakFreezes: state.streakFreezes,
      currentCombo: state.currentCombo || 0,
      bestCombo: state.bestCombo || 0,
      levelInfo,
      weeklyXp: getWeeklyXpSeries(7),
      dailyMissions,
      badges: badgesInfo.allBadges,
      rank: getStudentRank(state.xp),
      totalExercises,
      totalSolved,
      totalTopics,
      studiedTopicsCount,
      pendingTopicsCount: pendingTopics.length,
      pendingTopics,
      totalQuizzesDone,
      quizResultsList,
      globalPercentage,
      bySubject,
      byLevel,
      recentActivity: state.recentActivity,
      lastVisited: state.lastVisited
    };
  }

  function addCalcHistory(expr, result) {
    state.calcHistory.unshift({ expr, result });
    if (state.calcHistory.length > 25) state.calcHistory.length = 25;
    saveState();
  }

  function clearCalcHistory() {
    state.calcHistory = [];
    saveState();
  }

  function resetAllProgress() {
    state = getDefaultState();
    saveState();
    return state;
  }

  function applyDeveloperBoost(curriculum) {
    const today = new Date().toISOString().slice(0, 10);
    const currentXp = Number(state.xp) || 0;
    const xpGain = Math.floor(Math.random() * 2151) + 350; // +350 .. +2500 XP
    state.xp = currentXp + xpGain;

    const currentStreak = Math.max(1, Number(state.streakDays) || 1);
    const minStreak = currentStreak < 47 ? Math.min(47, currentStreak + 1) : 20;
    const maxStreak = 47;
    state.streakDays = Math.floor(Math.random() * (maxStreak - minStreak + 1)) + minStreak;
    state.lastActiveDate = today;

    const currList = Array.isArray(curriculum)
      ? curriculum
      : (Array.isArray(ns.Curriculum) ? ns.Curriculum : []);

    let globalPercentage = 0;
    if (currList.length > 0) {
      const doneItems = [];
      const todoItems = [];

      for (const subj of currList) {
        const topics = Array.isArray(subj.topics) ? subj.topics : [];
        for (const topic of topics) {
          if (state.studiedTopics[topic.id]) {
            doneItems.push({ kind: 'topic', id: topic.id });
          } else {
            todoItems.push({ kind: 'topic', id: topic.id });
          }

          if (state.quizScores[topic.id]) {
            doneItems.push({ kind: 'quiz', id: topic.id, total: Math.max(1, (topic.quiz && topic.quiz.length) || 5) });
          } else {
            todoItems.push({ kind: 'quiz', id: topic.id, total: Math.max(1, (topic.quiz && topic.quiz.length) || 5) });
          }

          const exercises = Array.isArray(topic.exercises) ? topic.exercises : [];
          for (const ex of exercises) {
            if (state.solvedExercises[ex.id]) {
              doneItems.push({ kind: 'ex', id: ex.id, level: ex.level || 'basico', subjectId: subj.id, topicId: topic.id });
            } else {
              todoItems.push({ kind: 'ex', id: ex.id, level: ex.level || 'basico', subjectId: subj.id, topicId: topic.id });
            }
          }
        }
      }

      const totalCount = doneItems.length + todoItems.length;
      if (totalCount > 0) {
        const currentDone = doneItems.length;
        const canIncrease = todoItems.length > 0;
        const canDecrease = doneItems.length > 0;
        const increase = canIncrease && (!canDecrease || Math.random() >= 0.45);

        const shuffle = (arr) => {
          for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = arr[i];
            arr[i] = arr[j];
            arr[j] = tmp;
          }
          return arr;
        };

        if (increase) {
          const maxAdd = todoItems.length;
          const minAdd = Math.min(maxAdd, Math.max(1, Math.ceil(totalCount * 0.05)));
          const maxStep = Math.min(maxAdd, Math.max(minAdd, Math.ceil(totalCount * 0.35)));
          const addCount = Math.floor(Math.random() * (maxStep - minAdd + 1)) + minAdd;
          shuffle(todoItems);
          for (let i = 0; i < addCount; i++) {
            const it = todoItems[i];
            if (it.kind === 'topic') {
              state.studiedTopics[it.id] = true;
            } else if (it.kind === 'quiz') {
              state.quizScores[it.id] = {
                score: it.total,
                total: it.total,
                percentage: 100,
                completedAt: new Date().toISOString()
              };
            } else if (it.kind === 'ex') {
              state.solvedExercises[it.id] = {
                solvedAt: new Date().toISOString(),
                attempts: 1,
                hintsUsed: 0,
                level: it.level,
                subjectId: it.subjectId,
                topicId: it.topicId
              };
            }
          }
        } else if (canDecrease) {
          const maxRem = currentDone;
          const minRem = Math.min(maxRem, Math.max(1, Math.ceil(totalCount * 0.05)));
          const maxStep = Math.min(maxRem, Math.max(minRem, Math.ceil(totalCount * 0.35)));
          const remCount = Math.floor(Math.random() * (maxStep - minRem + 1)) + minRem;
          shuffle(doneItems);
          for (let i = 0; i < remCount; i++) {
            const it = doneItems[i];
            if (it.kind === 'topic') {
              delete state.studiedTopics[it.id];
            } else if (it.kind === 'quiz') {
              delete state.quizScores[it.id];
            } else if (it.kind === 'ex') {
              delete state.solvedExercises[it.id];
            }
          }
        }

        const nextStats = computeProgressStats(currList);
        globalPercentage = nextStats.globalPercentage;
      }
    }

    addActivity('Bonificación de práctica', 'achievement', xpGain);
    saveState();
    return {
      xp: state.xp,
      xpGain,
      streakDays: state.streakDays,
      globalPercentage
    };
  }

  // APK/móvil: Android puede matar la WebView en segundo plano; se guarda al ocultarse.
  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('pagehide', () => saveState());
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') saveState();
      });
    }
  }

  ns.Storage = {
    flush: saveState,
    getState: () => state,
    saveState,
    getRecentTopics,
    getBookmarks,
    isBookmarked,
    toggleBookmark,
    getTopicReviewedMap,
    refreshDayState,
    markTopicStudied,
    getExerciseAttemptState,
    recordHintUsed,
    recordFailedAttempt,
    recordExerciseSolved,
    recordQuickPracticeAnswer,
    recordQuickSessionCompleted,
    setDailyGoalXp,
    getWeeklyXpSeries,
    recordQuizCompleted,
    computeProgressStats,
    addCalcHistory,
    clearCalcHistory,
    resetAllProgress,
    applyDeveloperBoost
  };
})(window.MatInteractiva);
