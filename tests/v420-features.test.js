const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT_DIR = path.resolve(__dirname, '..');

function loadAppModules(files, extra = {}) {
  const store = {};
  const fakeLocalStorage = {
    getItem: (k) => (Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
    removeItem: (k) => { delete store[k]; }
  };
  const fakeDoc = {
    documentElement: { getAttribute: () => null, classList: { toggle() {}, add() {}, remove() {} } },
    body: { classList: { toggle() {}, add() {}, remove() {} } },
    getElementById: () => null,
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener: () => {}
  };
  const win = Object.assign({
    MatInteractiva: {},
    localStorage: fakeLocalStorage,
    addEventListener: () => {},
    matchMedia: () => ({ matches: false })
  }, extra.window || {});
  const sandbox = {
    console,
    Math,
    Date,
    Set,
    Map,
    Array,
    Object,
    JSON,
    Number,
    String,
    Boolean,
    Promise,
    setTimeout,
    clearTimeout,
    localStorage: fakeLocalStorage,
    document: fakeDoc,
    window: win,
    globalThis: null
  };
  sandbox.globalThis = sandbox;
  for (const rel of files) {
    const code = fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8');
    vm.runInNewContext(code, sandbox, { filename: rel });
  }
  return sandbox;
}

test('Storage: favoritos, recientes y topicReviewedAt son retrocompatibles y funcionan correctamente', () => {
  const ctx = loadAppModules(['js/engine/gamification.js', 'js/engine/storage.js']);
  const Storage = ctx.window.MatInteractiva.Storage;

  Storage.markTopicStudied('algebra', 'alg-1', 'Factorización');
  const recents = Storage.getRecentTopics();
  assert.equal(recents.length, 1);
  assert.equal(recents[0].topicId, 'alg-1');
  assert.ok(Storage.getTopicReviewedMap()['alg-1']);

  const addRes = Storage.toggleBookmark({
    id: 'topic:alg-1',
    kind: 'topic',
    subjectId: 'algebra',
    topicId: 'alg-1',
    title: 'Factorización',
    subtitle: 'Álgebra'
  });
  assert.equal(addRes.saved, true);
  assert.equal(Storage.isBookmarked('topic:alg-1'), true);
  assert.equal(Storage.getBookmarks().length, 1);

  const remRes = Storage.toggleBookmark({ id: 'topic:alg-1' });
  assert.equal(remRes.saved, false);
  assert.equal(Storage.isBookmarked('topic:alg-1'), false);
});

test('Gamification.getSpacedRepetitionDue detecta temas vencidos según intervalo de dominio', () => {
  const ctx = loadAppModules(['js/engine/gamification.js']);
  const Gam = ctx.window.MatInteractiva.Gamification;

  const curriculum = [
    {
      id: 'algebra',
      name: 'Álgebra',
      topics: [
        { id: 'alg-1', title: 'Factorización', exercises: [{ id: 'e1' }, { id: 'e2' }] },
        { id: 'alg-2', title: 'Racionalización', exercises: [{ id: 'e3' }] }
      ]
    }
  ];
  const now = new Date('2026-12-20T12:00:00Z');
  const oldDate = new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000).toISOString();
  const freshDate = new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString();
  const state = {
    studiedTopics: { 'alg-1': true, 'alg-2': true },
    topicReviewedAt: { 'alg-1': oldDate, 'alg-2': freshDate },
    solvedExercises: {},
    quizScores: {}
  };

  const due = Gam.getSpacedRepetitionDue(curriculum, state, now);
  assert.equal(due.length, 1);
  assert.equal(due[0].topicId, 'alg-1');
  assert.ok(due[0].daysAgo >= 6);
});

test('MorningNotifications: en APK nativo no duplica notificación del sistema al usar la app', () => {
  let systemNotifCalls = 0;
  const ctx = loadAppModules(['js/engine/notifications.js'], {
    window: {
      Notification: Object.assign(function FakeNotif() { systemNotifCalls++; }, { permission: 'granted' })
    }
  });
  const ns = ctx.window.MatInteractiva;
  ns.Native = {
    hasNativeNotifications: () => true,
    scheduleDailyNotification: () => Promise.resolve(true),
    cancelDailyNotification: () => Promise.resolve(true)
  };
  ns.MorningNotifications.setTime('00:01');
  ns.Preferences = {
    getPreferences: () => ({ morningNotifEnabled: true, morningNotifTime: '00:01', morningNotifStyle: 'mixto' }),
    setPreference: () => {}
  };
  let bannerMsg = null;
  ns.MorningNotifications.scheduleNextMorningCheck((msg) => { bannerMsg = msg; });
  assert.equal(systemNotifCalls, 0, 'No debe disparar notificación del sistema en APK al abrir la app');
  assert.ok(bannerMsg && bannerMsg.body, 'Sí puede entregar el mensaje al banner interno');
});

test('Scratchpad: expone API pública y gestiona trazos undo/redo/clear', () => {
  const ctx = loadAppModules(['js/tools/scratchpad.js']);
  const sp = ctx.window.MatInteractiva.Scratchpad;
  assert.equal(typeof sp.open, 'function');
  assert.equal(typeof sp.close, 'function');
  assert.equal(typeof sp.undo, 'function');
  assert.equal(typeof sp.redo, 'function');
  assert.equal(typeof sp.clear, 'function');

  const st = sp.getState();
  st.strokes.push({ color: '#000', width: 2, eraser: false, points: [{ x: 1, y: 1 }, { x: 10, y: 10 }] });
  assert.equal(sp.getStrokeCount(), 1);
  assert.equal(sp.undo(), true);
  assert.equal(sp.getStrokeCount(), 0);
  assert.equal(sp.redo(), true);
  assert.equal(sp.getStrokeCount(), 1);
  assert.equal(sp.clear(), true);
  assert.equal(sp.getStrokeCount(), 0);
});

test('StatsPanelTool: buildHeatmapData calcula celdas e intensidad en ventanas de 30 y 90 días', () => {
  const ctx = loadAppModules(['js/tools/stats-panel.js']);
  const statsTool = ctx.window.MatInteractiva.StatsPanelTool;
  const end = new Date('2026-12-20T12:00:00');
  const hm30 = statsTool.buildHeatmapData({ '2026-12-20': 130, '2026-12-19': 30 }, 30, end);
  assert.equal(hm30.cells.length, 30);
  assert.equal(hm30.activeDays, 2);
  assert.equal(hm30.totalXpWindow, 160);
  assert.equal(hm30.cells[29].level, 4);
  assert.equal(hm30.cells[28].level, 2);

  const hm90 = statsTool.buildHeatmapData({}, 90, end);
  assert.equal(hm90.cells.length, 90);
  assert.equal(hm90.activeDays, 0);
});

test('DiagnosticRoute: soporta 12/20/30 reactivos, plan por fases y sin listeners duplicados en selectMindMapNode', () => {
  const diagSrc = fs.readFileSync(path.join(ROOT_DIR, 'js/tools/diagnostic-route.js'), 'utf8');
  assert.match(diagSrc, /\[12,\s*20,\s*30\]/);
  assert.match(diagSrc, /buildPhasedStudyPlan/);
  assert.match(diagSrc, /getNextPlanStep/);
  const zoomResetOccurrences = (diagSrc.match(/#btn-diag-zoom-reset/g) || []).length;
  assert.equal(zoomResetOccurrences, 2, 'Solo debe existir un bloque de listeners para zoom (#btn-diag-zoom-reset en applyMapZoom y click)');

  const ctx = loadAppModules(['js/engine/gamification.js', 'js/engine/storage.js', 'js/tools/diagnostic-route.js']);
  const dr = ctx.window.MatInteractiva.DiagnosticRoute;
  const saved = {
    percentage: 55,
    correct: 11,
    total: 20,
    areas: [
      { topicId: 'algebra', topicName: 'Álgebra', priority: 'alta', curriculum: { subjectId: 'algebra', topicId: 'alg-1' }, prereqs: [{ subjectId: 'aritmetica', topicId: 'arit-1', title: 'Números Reales' }] },
      { topicId: 'derivadas', topicName: 'Derivadas', priority: 'solida', curriculum: { subjectId: 'derivadas', topicId: 'der-1' }, prereqs: [] }
    ]
  };
  const plan = dr.buildPhasedStudyPlan(saved);
  assert.ok(plan.phases.length >= 2);
  assert.ok(plan.totalMinutes > 0);
  assert.ok(plan.nextStep && plan.nextStep.topicId);
});

test('AIAssistantUI: detiene desde el botón inferior (sin duplicado arriba) y muestra estado en lista de chats', () => {
  const aiSrc = fs.readFileSync(path.join(ROOT_DIR, 'js/tools/ai-assistant-ui.js'), 'utf8');
  assert.match(aiSrc, /setSendButtonState/);
  assert.match(aiSrc, /ai-chat-item-generating/);
  assert.doesNotMatch(aiSrc, /data-ai-stop-thinking/);
  assert.doesNotMatch(aiSrc, /id="ai-bg-generation-banner"/);
  assert.match(aiSrc, /finalizeStoppedGeneration/);
});

test('PrepMat: Simulacro Oficial soporta bandera, navegación entre reactivos y Matriz Tiempo vs Precisión', () => {
  const ctx = loadAppModules(['js/tools/prepmat.js']);
  const ExamEngine = ctx.window.MatInteractiva.PrepMatTool.ExamEngine;
  const exam = ExamEngine.createExam({ topic: 'general', level: 'all', mode: 'simulacro', count: 5 });
  assert.equal(exam.questions.length, 5);
  assert.equal(exam.questions[0].flagged, false);

  const f1 = ExamEngine.toggleFlag(0);
  assert.equal(f1, true);
  assert.equal(exam.questions[0].flagged, true);

  ExamEngine.saveSimulacroAnswer(0, 12);
  assert.equal(exam.questions[0].isAnswered, true);
  assert.equal(exam.questions[0].timeSpentSeconds, 12);

  ExamEngine.goToQuestion(2, 18);
  assert.equal(exam.currentIndex, 2);
  ExamEngine.saveSimulacroAnswer(1, 55);
  ExamEngine.finalizeSimulacro(60);

  const summary = ExamEngine.computeSummary();
  assert.ok(summary.timeAccuracyMatrix);
  assert.equal(typeof summary.timeAccuracyMatrix.fastThreshold, 'number');
  const qSum =
    summary.timeAccuracyMatrix.quadrants.fastCorrect +
    summary.timeAccuracyMatrix.quadrants.slowCorrect +
    summary.timeAccuracyMatrix.quadrants.fastWrong +
    summary.timeAccuracyMatrix.quadrants.slowWrong;
  assert.equal(qSum, 5);
  assert.ok(summary.timeAccuracyMatrix.byTopic.length >= 1);
});

test('PrepMatModes: Respuesta Abierta, Detecta el Error, Ordena los Pasos, Multi-Rama y Ghost Run', () => {
  const ctx = loadAppModules(['js/tools/prepmat-modes.js', 'js/tools/prepmat.js']);
  const Modes = ctx.window.MatInteractiva.PrepMatModes;
  const { ExamEngine, Storage: PrepMatStorage } = ctx.window.MatInteractiva.PrepMatTool;

  // 1. Respuesta Abierta
  const openEval1 = Modes.evaluateOpenAnswer('0.75', { options: ['$\\frac{3}{4}$'], correctIndex: 0 });
  assert.equal(openEval1.isCorrect, true);
  const openEval2 = Modes.evaluateOpenAnswer('\\frac{3}{4}', { options: ['$\\frac{3}{4}$'], correctIndex: 0 });
  assert.equal(openEval2.isCorrect, true);

  // 2. Detecta el Error
  const errQs = Modes.generateFindErrorQuestions(4, 'all');
  assert.equal(errQs.length, 4);
  assert.equal(errQs[0].questionType, 'find_error');
  assert.equal(errQs[0].steps.length, 4);
  assert.ok(errQs[0].correctIndex >= 0 && errQs[0].correctIndex <= 3);

  // 3. Ordena los Pasos
  const ordQs = Modes.generateOrderStepsQuestions(3, 'all');
  assert.equal(ordQs.length, 3);
  assert.equal(ordQs[0].questionType, 'order_steps');
  const rightIds = ordQs[0].orderedSteps.map((s) => s.id);
  assert.equal(Modes.evaluateOrder(rightIds, ordQs[0]), true);
  assert.equal(Modes.evaluateOrder(ordQs[0].shuffledSteps.map((s) => s.id), ordQs[0]), false);

  // 4. Multi-Rama personalizado
  const customExam = ExamEngine.createExam({
    topic: 'custom',
    customTopics: ['algebra', 'limites'],
    customWeights: { algebra: 2, limites: 1 },
    count: 6,
    mode: 'training'
  });
  assert.equal(customExam.questions.length, 6);
  assert.ok(customExam.questions.every((q) => q.topic === 'algebra' || q.topic === 'limites'));

  // 5. Ghost Run checkpoints + summary
  const ghostExam = ExamEngine.createExam({ topic: 'general', count: 4, ghostMode: true });
  assert.ok(ghostExam.ghostTarget && ghostExam.ghostTarget.checkpoints.length === 4);
  const sum = ExamEngine.computeSummary();
  assert.ok(sum.ghostSummary);
  PrepMatStorage.recordExamCompletion(sum, ghostExam.questions);
  const savedGhost = PrepMatStorage.getGhostTarget('general', 4);
  assert.ok(savedGhost && savedGhost.checkpoints.length === 4);
});
