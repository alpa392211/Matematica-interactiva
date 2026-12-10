'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT_DIR = path.resolve(__dirname, '..');

function createStorageMock() {
  const store = new Map();
  return {
    getItem(k) { return store.has(k) ? store.get(k) : null; },
    setItem(k, v) { store.set(k, String(v)); },
    removeItem(k) { store.delete(k); },
    clear() { store.clear(); }
  };
}

function loadGamificationAndNotifEnv(initialProgress = null) {
  const localStorage = createStorageMock();
  if (initialProgress) {
    localStorage.setItem('matematica_interactiva_progreso_v1', JSON.stringify(initialProgress));
  }

  const sandbox = {
    console, Math, Date, Number, String, Array, Object, RegExp, Error, Set, Map, JSON, Promise,
    isFinite, isNaN, parseFloat, parseInt, setTimeout, clearTimeout,
    localStorage,
    navigator: {},
    document: {
      visibilityState: 'visible',
      addEventListener() {},
      documentElement: { classList: { toggle() {}, add() {}, remove() {} } }
    },
    window: null,
    globalThis: null
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.window.MatInteractiva = {};
  const ctx = vm.createContext(sandbox);

  vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, 'js/version.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, 'js/engine/haptics.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, 'js/engine/gamification.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, 'js/engine/storage.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, 'js/engine/notifications.js'), 'utf8'), ctx);

  return {
    ns: sandbox.window.MatInteractiva,
    localStorage
  };
}

test('Gamification: niveles, 8 rangos académicos, multiplicadores de combo y cálculo desglosado de XP', () => {
  const { ns } = loadGamificationAndNotifEnv();
  const G = ns.Gamification;
  assert.ok(G, 'Debe existir MatInteractiva.Gamification');
  assert.equal(G.RANKS.length, 8, 'Deben existir 8 rangos académicos');
  assert.equal(G.BADGES_CATALOG.length, 16, 'Deben existir 16 insignias desbloqueables');
  assert.equal(JSON.stringify(G.DAILY_GOAL_OPTIONS.map((o) => o.xp)), JSON.stringify([30, 60, 100, 150]));

  const lvl0 = G.getLevelInfo(0);
  assert.equal(lvl0.level, 1);
  const rank0 = G.getStudentRank(0);
  assert.equal(rank0.tier, 1);
  assert.ok(typeof rank0.title === 'string' && rank0.title.length > 0);

  const lvlHigh = G.getLevelInfo(25000);
  assert.ok(lvlHigh.level >= 25, `25000 XP debe superar nivel 25 (obtuvo ${lvlHigh.level})`);

  assert.equal(G.getComboMultiplier(1), 1);
  assert.equal(G.getComboMultiplier(3), 1.25);
  assert.equal(G.getComboMultiplier(5), 1.5);
  assert.equal(G.getComboMultiplier(10), 2.0);

  const awardBasic = G.computeExerciseXpAward({
    level: 'basico',
    hintsUsed: 0,
    attempts: 1,
    combo: 5,
    streakDays: 3,
    includeStreakDailyBonus: true
  });
  assert.ok(awardBasic.totalXp > 30, `XP con bonos y combo ×1.5 debe ser > 30 (fue ${awardBasic.totalXp})`);
  assert.equal(awardBasic.comboMultiplier, 1.5);
  assert.ok(awardBasic.breakdownText.includes('×1.5'), 'breakdownText debe explicar el multiplicador');
  assert.ok(awardBasic.breakdownText.includes('Sin pistas'), 'breakdownText debe incluir bono Sin pistas');
});

test('Gamification: coronas de dominio (0-3) y cola inteligente de repaso espaciado', () => {
  const { ns } = loadGamificationAndNotifEnv();
  const G = ns.Gamification;

  const topic = {
    id: 'alg-1',
    title: 'Álgebra 1',
    exercises: Array.from({ length: 10 }, (_, i) => ({ id: `alg-1-ex${i + 1}`, level: i < 4 ? 'basico' : 'intermedio', style: i >= 5 ? 'directo' : 'aplicado' }))
  };

  assert.equal(G.getTopicMastery(topic, { studiedTopics: {}, solvedExercises: {}, quizScores: {} }).crowns, 0);
  assert.equal(G.getTopicMastery(topic, { studiedTopics: { 'alg-1': { count: 1 } }, solvedExercises: {}, quizScores: {} }).crowns, 1);

  const halfSolved = {};
  for (let i = 1; i <= 5; i++) halfSolved[`alg-1-ex${i}`] = { solvedAt: '2026-12-03' };
  assert.equal(G.getTopicMastery(topic, { studiedTopics: { 'alg-1': { count: 1 } }, solvedExercises: halfSolved, quizScores: { 'alg-1': { percentage: 80 } } }).crowns, 2);

  const allSolved = {};
  for (let i = 1; i <= 10; i++) allSolved[`alg-1-ex${i}`] = { solvedAt: '2026-12-03' };
  assert.equal(G.getTopicMastery(topic, { studiedTopics: { 'alg-1': { count: 1 } }, solvedExercises: allSolved, quizScores: { 'alg-1': { percentage: 100 } } }).crowns, 3);

  const queue = G.buildDailyPracticeQueue(
    [{ id: 'algebra', name: 'Álgebra', symbol: 'x', topics: [topic] }],
    { solvedExercises: {}, mistakeQueue: ['alg-1-ex9'] },
    { mode: 'errores', count: 5 }
  );
  assert.ok(queue.length >= 1);
  assert.equal(queue[0].exercise.id, 'alg-1-ex9', 'Modo errores debe priorizar mistakeQueue');
});

test('Storage v2.0.0: retrocompatibilidad con progreso antiguo, Escudo de Racha automático, Práctica Diaria y serie semanal', () => {
  // Simular usuario con racha activa hace 2 días y 1 Escudo de Racha
  const twoDaysAgo = new Date();
  twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
  const oldDateKey = `${twoDaysAgo.getFullYear()}-${String(twoDaysAgo.getMonth() + 1).padStart(2, '0')}-${String(twoDaysAgo.getDate()).padStart(2, '0')}`;

  const { ns } = loadGamificationAndNotifEnv({
    xp: 420,
    streakDays: 6,
    lastActiveDate: oldDateKey,
    streakFreezes: 1,
    studiedTopics: { 'arit-1': { count: 1 } },
    solvedExercises: { 'arit-1-ex1': { solvedAt: '2026-11-20' } },
    quizScores: {}
  });

  const st = ns.Storage.getState();
  assert.equal(st.streakDays, 6, 'Escudo de Racha debe proteger racha de 6 días ante ausencia de 1 día (diffDays===2)');
  assert.equal(st.streakFreezes, 0, 'Escudo de Racha debe consumirse al proteger la racha');

  // Cambiar meta diaria
  assert.equal(ns.Storage.setDailyGoalXp(100), 100);
  assert.equal(ns.Storage.getState().dailyGoalXp, 100);

  // Fallo en práctica diaria agrega a mistakeQueue y reinicia combo
  const failRes = ns.Storage.recordQuickPracticeAnswer({ exerciseId: 'alg-1-ex1', isCorrect: false });
  assert.equal(failRes.combo, 0);
  assert.ok(ns.Storage.getState().mistakeQueue.includes('alg-1-ex1'));

  // Acierto en práctica diaria suma XP, sube combo y remueve de mistakeQueue
  const okRes = ns.Storage.recordQuickPracticeAnswer({
    exerciseId: 'alg-1-ex1',
    isCorrect: true,
    level: 'intermedio',
    style: 'directo',
    subjectId: 'algebra',
    topicId: 'alg-1',
    challengeHeartBonus: true
  });
  assert.ok(okRes.xpEarned > 0);
  assert.equal(okRes.combo, 1);
  assert.equal(ns.Storage.getState().mistakeQueue.includes('alg-1-ex1'), false);

  // Completar sesión rápida
  const doneRes = ns.Storage.recordQuickSessionCompleted({ correct: 5, total: 5, survived: true });
  assert.ok(doneRes.bonusXp >= 25);

  const weekly = ns.Storage.getWeeklyXpSeries(7);
  assert.equal(weekly.length, 7);
  assert.equal(weekly[6].isToday, true);
  assert.ok(weekly[6].xp > 0, 'El día de hoy debe registrar el XP ganado en la sesión');
});

test('MorningNotifications: >= 60 mensajes, rotación determinista por fecha, parseo de hora y preferencia desactivable', async () => {
  const { ns } = loadGamificationAndNotifEnv();
  const M = ns.MorningNotifications;
  assert.ok(M, 'Debe existir MatInteractiva.MorningNotifications');
  assert.ok(M.ALL_MORNING_MESSAGES.length >= 60, `Se esperaban >= 60 mensajes matutinos (hay ${M.ALL_MORNING_MESSAGES.length})`);

  // Por defecto desactivadas hasta que el usuario las active
  assert.equal(M.getSettings().enabled, false);
  assert.equal(M.getSettings().time, '08:00');

  // Parseo y acotación de hora
  const t1 = M.parseMorningTime('07:30');
  assert.equal(t1.hour, 7);
  assert.equal(t1.minute, 30);
  const t2 = M.parseMorningTime('invalido');
  assert.equal(t2.hour, 8);
  assert.equal(t2.minute, 0);
  assert.equal(M.setTime('06:45'), '06:45');
  assert.equal(M.setStyle('reto'), 'reto');

  // Activación y desactivación limpia
  await M.setEnabled(true);
  assert.equal(M.getSettings().enabled, true);

  const morningDate = new Date(2026, 11, 3, 9, 0, 0);
  assert.equal(M.shouldShowMorningBannerToday(morningDate), true, 'A las 09:00 con hora 06:45 debe mostrarse el banner');
  M.markDeliveredToday(morningDate);
  assert.equal(M.shouldShowMorningBannerToday(morningDate), false, 'Tras entregar hoy no debe repetirse el mismo día');

  await M.setEnabled(false);
  assert.equal(M.getSettings().enabled, false);
  assert.equal(M.shouldShowMorningBannerToday(new Date(2026, 11, 4, 9, 0, 0)), false, 'Desactivadas no deben mostrar banner');

  // Determinismo y limpieza LaTeX para notificación de sistema
  const msgA = M.getDailyMessage('2026-12-03', 'mixto');
  const msgB = M.getDailyMessage('2026-12-03', 'mixto');
  assert.equal(JSON.stringify(msgA), JSON.stringify(msgB));
  assert.doesNotMatch(M.stripLatexForSystemNotif('Calcula $\\frac{1}{2} + \\sqrt{9} \\implies 3.5$'), /\$|\\frac|\\sqrt|\\implies/);
});

test('KofiReminder: 7 mensajes únicos por día de la semana, tope 1 vez/día, desactivable y sin URLs externas en JS', () => {
  const { ns } = loadGamificationAndNotifEnv();
  const K = ns.KofiReminder;
  assert.ok(K, 'Debe existir MatInteractiva.KofiReminder');
  assert.equal(K.WEEKLY_MESSAGES.length, 7, 'Debe definir 7 mensajes (Domingo..Sábado)');

  // 7 mensajes únicos del domingo (2026-12-06) al sábado (2026-12-12)
  const titles = new Set();
  const bodies = new Set();
  for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
    const d = new Date(2026, 11, 6 + dayOffset, 10, 0, 0);
    assert.equal(d.getDay(), dayOffset);
    const msg = K.getMessageForDate(d);
    assert.equal(msg.dayIndex, dayOffset);
    assert.ok(msg.title && msg.title.length > 5);
    assert.ok(msg.body && msg.body.length > 20);
    titles.add(msg.title);
    bodies.add(msg.body);
  }
  assert.equal(titles.size, 7, 'Cada día de la semana debe tener un título distinto');
  assert.equal(bodies.size, 7, 'Cada día de la semana debe tener un mensaje distinto');

  // Habilitado por defecto y máximo una vez por día calendario
  const day1 = new Date(2026, 11, 10, 9, 0, 0);
  const day2 = new Date(2026, 11, 11, 9, 0, 0);
  assert.equal(K.getSettings().enabled, true);
  assert.equal(K.shouldShowToday(day1), true);

  K.markShownToday(day1);
  assert.equal(K.shouldShowToday(day1), false, 'No debe volver a mostrarse el mismo día calendario');
  assert.equal(K.shouldShowToday(day2), true, 'Al día siguiente sí debe volver a mostrarse');

  // Desactivar y volver a activar
  K.setEnabled(false);
  assert.equal(K.getSettings().enabled, false);
  assert.equal(K.shouldShowToday(day2), false, 'Desactivado no debe mostrarse aunque cambie el día');
  K.setEnabled(true);
  assert.equal(K.getSettings().enabled, true);
  assert.equal(K.shouldShowToday(day2), true);

  // Verificar que notifications.js no hardcodea ninguna URL externa http(s)
  const notifSrc = fs.readFileSync(path.join(ROOT_DIR, 'js/engine/notifications.js'), 'utf8');
  assert.doesNotMatch(notifSrc, /https?:\/\//i, 'notifications.js debe leer el href de #btn-kofi-support sin escribir URLs externas');
});

