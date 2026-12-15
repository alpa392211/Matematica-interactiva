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
  assert.ok(G.BADGES_CATALOG.length >= 28, `Deben existir >= 28 insignias desbloqueables (hay ${G.BADGES_CATALOG.length})`);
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

test('MorningNotifications: >= 200 frases célebres/ingeniosas sin micro-retos, rotación sin repetición y desactivable', async () => {
  const { ns } = loadGamificationAndNotifEnv();
  const M = ns.MorningNotifications;
  assert.ok(M, 'Debe existir MatInteractiva.MorningNotifications');
  assert.ok(M.ALL_MORNING_MESSAGES.length >= 200, `Se esperaban >= 200 mensajes matutinos (hay ${M.ALL_MORNING_MESSAGES.length})`);
  assert.equal(M.ALL_MORNING_MESSAGES.some((m) => m.type === 'reto' || /micro-?reto/i.test(m.title + m.body)), false, 'No debe incluir micro-retos en notificaciones');
  const r1 = await M.sendTestNotification();
  const r2 = await M.sendTestNotification();
  assert.notEqual(r1.message.body, r2.message.body, 'sendTestNotification no debe repetir la misma frase consecutivamente');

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
  assert.equal(M.setStyle('celebre'), 'celebre');
  assert.equal(M.setStyle('ingeniosa'), 'ingeniosa');
  assert.equal(M.setStyle('reto'), 'mixto');
  assert.equal(M.getDailyMessage('2026-12-03', 'celebre').type, 'celebre');
  assert.equal(M.getDailyMessage('2026-12-03', 'ingeniosa').type, 'ingeniosa');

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

test('Gamification: catálogo ampliado de logros (>= 28) con IDs únicos y desbloqueo por Práctica Diaria, rachas, XP, materias y meta semanal', () => {
  const { ns, localStorage } = loadGamificationAndNotifEnv();
  const G = ns.Gamification;

  // Integridad del catálogo: IDs únicos, iconos y descripciones no vacías
  const ids = new Set();
  for (const b of G.BADGES_CATALOG) {
    assert.ok(b.id && typeof b.id === 'string', 'Cada logro debe tener un id');
    assert.ok(!ids.has(b.id), `ID de logro duplicado: ${b.id}`);
    ids.add(b.id);
    assert.ok(b.icon && b.icon.length > 0, `Logro ${b.id} debe tener icono`);
    assert.ok(b.title && b.title.length > 2, `Logro ${b.id} debe tener título`);
    assert.ok(b.desc && b.desc.length > 8, `Logro ${b.id} debe tener descripción`);
  }

  // Estado inicial vacío: 0 logros desbloqueados
  const emptyEval = G.evaluateUnlockedBadges({});
  assert.equal(emptyEval.allBadges.filter((b) => b.unlocked).length, 0);

  // Probar disparadores de sesiones de Práctica Diaria, sesiones perfectas, repaso de errores, rachas, XP, combo, 13 materias y 7 días seguidos de meta diaria
  const thirteenSubjects = [
    'notacion', 'aritmetica', 'algebra', 'geometria', 'trigonometria',
    'geometria-analitica', 'funciones', 'limites', 'derivadas',
    'integrales', 'calculo-avanzado', 'algebra-lineal', 'probabilidad'
  ];
  const fullEval = G.evaluateUnlockedBadges({
    xp: 2600,
    dailyGoalXp: 60,
    streakDays: 30,
    bestCombo: 8,
    totalQuickSessions: 30,
    dpPerfectSessions: 5,
    dpErrorReviewSessions: 2,
    dpErrorReviewCleared: 1,
    dpPracticedSubjects: thirteenSubjects,
    xpByDate: {
      '2026-12-01': 60,
      '2026-12-02': 75,
      '2026-12-03': 65,
      '2026-12-04': 80,
      '2026-12-05': 60,
      '2026-12-06': 90,
      '2026-12-07': 100
    }
  });
  const unlockedIds = new Set(fullEval.allBadges.filter((b) => b.unlocked).map((b) => b.id));
  for (const expectedId of [
    'combo-3', 'combo-5', 'combo-8',
    'streak-3', 'streak-7', 'streak-14', 'streak-30',
    'daily-goal', 'daily-goal-5', 'daily-goal-week',
    'quick-session', 'quick-sessions-5', 'quick-sessions-15', 'quick-sessions-30',
    'perfect-session', 'perfect-sessions-5',
    'error-review-1', 'error-review-clear',
    'xp-250', 'xp-1000', 'xp-2500',
    'subjects-3', 'subjects-7', 'subjects-all'
  ]) {
    assert.ok(unlockedIds.has(expectedId), `Debe desbloquear el logro "${expectedId}"`);
  }

  // Probar recordDailyPracticeSessionMeta con persistencia en matematica_interactiva_progreso_v1
  const meta1 = G.recordDailyPracticeSessionMeta({
    mode: 'errores',
    correct: 5,
    total: 5,
    survived: true,
    subjectIds: ['algebra', 'aritmetica', 'derivadas']
  });
  const newlyIds = meta1.newlyUnlockedBadges.map((b) => b.id);
  assert.ok(newlyIds.includes('perfect-session'), 'Sesión 5/5 debe desbloquear perfect-session');
  assert.ok(newlyIds.includes('error-review-1'), 'Modo errores debe desbloquear error-review-1');
  assert.ok(newlyIds.includes('error-review-clear'), 'Cola de errores vacía tras repaso debe desbloquear error-review-clear');
  assert.ok(newlyIds.includes('subjects-3'), 'Practicar 3 materias debe desbloquear subjects-3');

  const persisted = JSON.parse(localStorage.getItem('matematica_interactiva_progreso_v1'));
  assert.equal(persisted.dpPerfectSessions, 1);
  assert.equal(persisted.dpErrorReviewSessions, 1);
  assert.equal(persisted.dpErrorReviewCleared, 1);
  assert.equal(persisted.dpPracticedSubjects.length, 3);
});

test('Gamification: bloqueo semanal de 7 días en la meta diaria (getDailyGoalLockStatus y setDailyGoal)', () => {
  const { ns, localStorage } = loadGamificationAndNotifEnv();
  const G = ns.Gamification;

  assert.equal(G.DAILY_GOAL_LOCK_DAYS, 7, 'El bloqueo semanal debe durar 7 días');
  const DAY_MS = 24 * 60 * 60 * 1000;
  const t0 = Date.UTC(2026, 11, 10, 12, 0, 0);

  // Inicialmente desbloqueada
  const initialStatus = G.getDailyGoalLockStatus(t0);
  assert.equal(initialStatus.locked, false);
  assert.equal(initialStatus.daysRemaining, 0);

  // Fijar meta a 50 XP (o 60/100 XP) la bloquea durante 7 días
  const setRes1 = G.setDailyGoal(50, { now: t0 });
  assert.equal(setRes1.ok, true);
  assert.equal(setRes1.locked, true);
  assert.equal(setRes1.currentGoal, 50);
  assert.equal(setRes1.daysRemaining, 7);
  assert.ok(setRes1.unlockDateLabel.length >= 4, 'Debe formatear fecha de desbloqueo');

  // Persiste dentro de matematica_interactiva_progreso_v1 sin crear claves nuevas
  const persisted = JSON.parse(localStorage.getItem('matematica_interactiva_progreso_v1'));
  assert.equal(persisted.dailyGoalXp, 50);
  assert.equal(persisted.dailyGoalSetAt, t0);
  assert.equal(persisted.dailyGoalLockedUntil, t0 + 7 * DAY_MS);

  // Intento de cambio mientras está bloqueada (día +2): debe rechazarse
  const tMid = t0 + 2 * DAY_MS;
  const midStatus = G.getDailyGoalLockStatus(tMid);
  assert.equal(midStatus.locked, true);
  assert.equal(midStatus.daysRemaining, 5);

  const rejected = G.setDailyGoal(100, { now: tMid });
  assert.equal(rejected.ok, false);
  assert.equal(rejected.locked, true);
  assert.equal(rejected.currentGoal, 50, 'No debe cambiar la meta mientras siga bloqueada');

  // Tras avanzar 7 días exactos: se desbloquea automáticamente y permite cambiarla
  const tAfterWeek = t0 + 7 * DAY_MS;
  const unlockedStatus = G.getDailyGoalLockStatus(tAfterWeek);
  assert.equal(unlockedStatus.locked, false);
  assert.equal(unlockedStatus.daysRemaining, 0);

  const setRes2 = G.setDailyGoal(100, { now: tAfterWeek });
  assert.equal(setRes2.ok, true);
  assert.equal(setRes2.locked, true);
  assert.equal(setRes2.currentGoal, 100);
  assert.equal(setRes2.daysRemaining, 7);

  // Opción force permite sobrescribir para pruebas o reinicios
  const forced = G.setDailyGoal(150, { now: tAfterWeek + DAY_MS, force: true });
  assert.equal(forced.ok, true);
  assert.equal(forced.currentGoal, 150);
});

test('MateticIaPromo: botón #btn-sidebar-matetic-ia en #app-sidebar con MateTic AI (Inteligencia Artificial local), SVG estrella, footer compacto y modal dinámico sin URLs fijas', () => {
  const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
  const sidebarMatch = html.match(/<aside[^>]*id="app-sidebar"[\s\S]*?<\/aside>/);
  assert.ok(sidebarMatch, 'index.html debe contener #app-sidebar');
  const sidebarHtml = sidebarMatch[0];
  assert.match(sidebarHtml, /id="btn-sidebar-matetic-ia"/, '#app-sidebar debe incluir #btn-sidebar-matetic-ia');
  assert.match(sidebarHtml, /class="[^"]*sidebar-ia-promo-btn[^"]*"/, 'El botón lateral debe usar .sidebar-ia-promo-btn');
  assert.match(sidebarHtml, /class="[^"]*sidebar-ia-logo[^"]*"/, 'El botón lateral debe incluir el contenedor .sidebar-ia-logo');
  assert.match(sidebarHtml, /<img[^>]*src="icons\/matetic-ai-logo\.png"[^>]*class="[^"]*matetic-ai-logo-img[^"]*"/, 'El botón lateral debe incluir el logotipo oficial .matetic-ai-logo-img');
  assert.match(sidebarHtml, /MateTic AI/, 'El botón lateral debe mostrar la marca MateTic AI');
  assert.doesNotMatch(sidebarHtml, /MateTic IA/, 'El botón lateral no debe usar la marca antigua MateTic IA');
  assert.match(sidebarHtml, /Inteligencia Artificial/i, 'El botón lateral debe incluir Inteligencia Artificial en español');
  assert.match(sidebarHtml, /local/i, 'El botón lateral debe indicar ejecución local');
  assert.match(sidebarHtml, /Activo/, 'El botón lateral debe mostrar la insignia Activo');
  assert.match(sidebarHtml, /class="sidebar-footer-compact-row"/, 'El footer lateral debe usar .sidebar-footer-compact-row');
  assert.match(sidebarHtml, /id="btn-open-settings"/, 'El footer compacto debe conservar #btn-open-settings');
  assert.match(sidebarHtml, /id="btn-kofi-support"/, 'El footer compacto debe conservar #btn-kofi-support');
  assert.doesNotMatch(sidebarHtml, /id="btn-open-report"/, '#btn-open-report debe moverse fuera del sidebar hacia Ajustes');

  // Verificar que notifications.js no contiene URLs externas fijas
  const notifSrc = fs.readFileSync(path.join(ROOT_DIR, 'js/engine/notifications.js'), 'utf8');
  assert.doesNotMatch(notifSrc, /https?:\/\//i, 'notifications.js no debe hardcodear URLs externas');

  // Entorno DOM simulado para probar bindTrigger, openModal, copia dinámica de href y closeModal
  const localStorage = createStorageMock();
  const docListeners = new Map();
  const htmlClasses = new Set();
  const bodyClasses = new Set();
  const appendedNodes = [];
  let scrolledTo = null;

  const makeClassList = (set) => ({
    add(...cls) { cls.forEach((c) => set.add(c)); },
    remove(...cls) { cls.forEach((c) => set.delete(c)); },
    contains(c) { return set.has(c); },
    toggle(c, force) {
      const next = typeof force === 'boolean' ? force : !set.has(c);
      if (next) set.add(c); else set.delete(c);
      return next;
    }
  });

  const makeEl = (tag) => {
    const attrs = new Map();
    const listeners = new Map();
    const el = {
      tagName: tag.toUpperCase(),
      id: '',
      className: '',
      _innerHTML: '',
      style: {},
      classList: makeClassList(new Set()),
      setAttribute(k, v) { attrs.set(k, String(v)); },
      getAttribute(k) { return attrs.has(k) ? attrs.get(k) : null; },
      addEventListener(type, fn) {
        if (!listeners.has(type)) listeners.set(type, []);
        listeners.get(type).push(fn);
      },
      dispatch(type, ev = {}) {
        (listeners.get(type) || []).forEach((fn) => fn(ev));
      },
      focus() { el._focused = true; },
      remove() {
        const idx = appendedNodes.indexOf(el);
        if (idx >= 0) appendedNodes.splice(idx, 1);
        el._removed = true;
      },
      querySelector(sel) {
        if (sel === '#btn-matetic-ia-donate') return el._donateLink;
        if (sel === '#btn-matetic-ia-close') return el._closeBtn;
        return null;
      }
    };
    Object.defineProperty(el, 'innerHTML', {
      get() { return el._innerHTML; },
      set(val) {
        el._innerHTML = String(val);
        if (el._innerHTML.includes('btn-matetic-ia-donate')) {
          el._donateLink = makeEl('a');
          el._donateLink.id = 'btn-matetic-ia-donate';
        }
        if (el._innerHTML.includes('btn-matetic-ia-close')) {
          el._closeBtn = makeEl('button');
          el._closeBtn.id = 'btn-matetic-ia-close';
        }
      }
    });
    return el;
  };

  const kofiBtn = makeEl('a');
  kofiBtn.id = 'btn-kofi-support';
  kofiBtn.setAttribute('href', 'https://example.invalid/kofi-dynamic-test');

  const iaBtn = makeEl('button');
  iaBtn.id = 'btn-sidebar-matetic-ia';

  const sandbox = {
    console, Math, Date, Number, String, Array, Object, RegExp, Error, Set, Map, JSON, Promise,
    isFinite, isNaN, parseFloat, parseInt, setTimeout, clearTimeout,
    localStorage,
    scrollY: 320,
    scrollTo(optsOrX, y) {
      scrolledTo = typeof optsOrX === 'object' ? optsOrX.top : y;
    },
    navigator: {},
    document: {
      visibilityState: 'visible',
      activeElement: iaBtn,
      documentElement: { classList: makeClassList(htmlClasses) },
      body: {
        style: {},
        classList: makeClassList(bodyClasses),
        appendChild(node) { appendedNodes.push(node); return node; }
      },
      createElement: makeEl,
      getElementById(id) {
        if (id === 'btn-kofi-support') return kofiBtn;
        if (id === 'btn-sidebar-matetic-ia') return iaBtn;
        if (id === 'matetic-ia-modal') return appendedNodes.find((n) => n.id === 'matetic-ia-modal') || null;
        return null;
      },
      addEventListener(type, fn) {
        if (!docListeners.has(type)) docListeners.set(type, []);
        docListeners.get(type).push(fn);
      },
      removeEventListener(type, fn) {
        const arr = docListeners.get(type) || [];
        const i = arr.indexOf(fn);
        if (i >= 0) arr.splice(i, 1);
      }
    },
    window: null,
    globalThis: null
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.window.MatInteractiva = {};
  const ctx = vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, 'js/engine/notifications.js'), 'utf8'), ctx);

  const P = sandbox.window.MatInteractiva.MateticIaPromo;
  assert.ok(P, 'Debe existir MatInteractiva.MateticIaPromo');
  assert.equal(typeof P.openModal, 'function');
  assert.equal(typeof P.closeModal, 'function');
  assert.equal(typeof P.bindTrigger, 'function');

  let sidebarClosed = false;
  assert.equal(P.bindTrigger({ closeSidebar: () => { sidebarClosed = true; } }), true);
  assert.equal(P.bindTrigger(), false, 'bindTrigger debe ser idempotente');

  // Simular clic en #btn-sidebar-matetic-ia
  iaBtn.dispatch('click');
  assert.equal(sidebarClosed, true, 'Abrir el modal desde el sidebar debe cerrar el sidebar móvil si se provee callback');

  const modal = appendedNodes.find((n) => n.id === 'matetic-ia-modal');
  assert.ok(modal, 'Debe renderizar #matetic-ia-modal en document.body');
  assert.equal(modal.getAttribute('role'), 'dialog');
  assert.equal(modal.getAttribute('aria-modal'), 'true');
  assert.match(modal.innerHTML, /MateTic AI/);
  assert.doesNotMatch(modal.innerHTML, /MateTic IA/);
  assert.match(modal.innerHTML, /Inteligencia Artificial/i);
  assert.match(modal.innerHTML, /local/i);
  assert.doesNotMatch(modal.innerHTML, /servidores|cloud|nube/i, 'El modal de MateTic AI no debe mencionar servidores ni nube');
  assert.match(modal.innerHTML, /matetic-ia-hero-logo/);
  assert.match(modal.innerHTML, /<svg[^>]*class="[^"]*matetic-ai-star-svg[^"]*"/);
  assert.match(modal.innerHTML, /Impulsar MateTic AI en Ko-fi/);
  assert.match(modal.innerHTML, /matetic-ia-window/);
  assert.match(modal.innerHTML, /kofi-support-btn matetic-ia-donate-btn/);
  assert.doesNotMatch(modal.innerHTML, /matetic-ai-bg-sidebar/, 'Los gradientes SVG del modal deben usar IDs únicos distintos a los del sidebar');
  assert.equal(
    modal._donateLink.getAttribute('href'),
    'https://example.invalid/kofi-dynamic-test',
    'El enlace de donación debe copiar href dinámicamente desde #btn-kofi-support'
  );
  assert.equal(htmlClasses.has('has-open-overlay'), true);
  assert.equal(bodyClasses.has('tv-lightbox-open'), true);
  assert.equal(sandbox.document.body.style.top, '-320px');

  // Cerrar con Escape debe limpiar clases y restaurar scrollY exacto
  (docListeners.get('keydown') || []).slice().forEach((fn) => fn({ key: 'Escape', preventDefault() {} }));
  assert.equal(appendedNodes.some((n) => n.id === 'matetic-ia-modal'), false);
  assert.equal(htmlClasses.has('has-open-overlay'), false);
  assert.equal(bodyClasses.has('tv-lightbox-open'), false);
  assert.equal(sandbox.document.body.style.top, '');
  assert.equal(scrolledTo, 320);
});



