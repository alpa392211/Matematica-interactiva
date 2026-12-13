const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

function loadPrepMatContext() {
  const root = path.resolve(__dirname, '..');
  const memStore = {};
  const ctx = {
    MatInteractiva: {},
    localStorage: {
      getItem(k) { return Object.prototype.hasOwnProperty.call(memStore, k) ? memStore[k] : null; },
      setItem(k, v) { memStore[k] = String(v); },
      removeItem(k) { delete memStore[k]; }
    }
  };
  const { getCurriculumRelativeFiles } = require('./helpers/load-curriculum.js');
  const files = [
    'vendor/katex/katex.min.js',
    'js/engine/math-parser.js',
    'js/engine/math-renderer.js',
    ...getCurriculumRelativeFiles(),
    'js/tools/prepmat.js'
  ];

  global.window = ctx;
  for (const rel of files) {
    const src = fs.readFileSync(path.join(root, rel), 'utf8');
    const fn = new Function('window', src);
    fn(ctx);
  }
  return {
    ns: ctx.MatInteractiva,
    katex: ctx.katex || global.katex
  };
}

function assertValidPrepMatLatex(str, label, mathRenderer, katex) {
  assert.equal(typeof str, 'string', `${label}: debe ser string`);
  assert.ok(str.trim().length > 0, `${label}: no debe estar vacío`);
  assert.ok(!/NaN|undefined|Infinity/.test(str), `${label}: valor numérico inválido -> ${str}`);
  assert.ok(!/\\\$/.test(str), `${label}: símbolo \\$ que rompe delimitador LaTeX -> ${str}`);
  assert.equal(
    /[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(str),
    false,
    `${label}: contiene carácter de control (posible backslash sin escapar) -> ${JSON.stringify(str)}`
  );
  if (mathRenderer) {
    const rendered = mathRenderer.formatRichText(str);
    assert.doesNotMatch(rendered, /katex-error|color:#cc0000/, `${label}: error KaTeX -> ${str}`);
  }
  if (katex) {
    for (const m of str.matchAll(/\$\$([^$]+)\$\$/g)) {
      assert.doesNotThrow(
        () => katex.renderToString(m[1], { displayMode: true, throwOnError: true }),
        `${label}: error estricto KaTeX en bloque -> ${m[1]}`
      );
    }
    const withoutBlocks = str.replace(/\$\$[\s\S]*?\$\$/g, '');
    for (const m of withoutBlocks.matchAll(/(?<!\\)\$([^$\n]+?)(?<!\\)\$/g)) {
      assert.doesNotThrow(
        () => katex.renderToString(m[1], { displayMode: false, throwOnError: true }),
        `${label}: error estricto KaTeX en línea -> ${m[1]}`
      );
    }
  }
}

test('PrepMat expone 13 ramas temáticas válidas cubriendo 1-a-1 las 13 materias del currículo de MateTic', () => {
  const { ns } = loadPrepMatContext();
  const PM = ns.PrepMatTool;
  assert.ok(PM, 'Debe existir MatInteractiva.PrepMatTool');
  assert.equal(PM.TOPICS.length, 13, 'Deben existir exactamente 13 ramas temáticas');

  const ids = PM.TOPICS.map((t) => t.id);
  for (const required of [
    'notacion_matematica',
    'aritmetica',
    'algebra',
    'geometria_euclidiana',
    'geometria_analitica',
    'trigonometria',
    'funciones',
    'limites',
    'calculo_diferencial',
    'calculo_integral',
    'calculo_avanzado',
    'algebra_lineal_edo',
    'probabilidad_estadistica'
  ]) {
    assert.ok(ids.includes(required), `Falta la rama requerida: ${required}`);
  }

  const subjMap = new Map(ns.Curriculum.map((s) => [s.id, s]));
  const coveredSubjects = new Set();
  for (const topic of PM.TOPICS) {
    assert.ok(topic.curriculum && subjMap.has(topic.curriculum.subjectId),
      `Enlace curricular inválido en ${topic.id}`);
    const targetSubj = subjMap.get(topic.curriculum.subjectId);
    assert.ok(targetSubj.topics.some((t) => t.id === topic.curriculum.topicId),
      `topicId curricular inválido en ${topic.id}: ${topic.curriculum.topicId}`);
    coveredSubjects.add(topic.curriculum.subjectId);
  }

  assert.equal(
    coveredSubjects.size,
    ns.Curriculum.length,
    `PrepMat debe cubrir las ${ns.Curriculum.length} materias del currículo 1-a-1 (cubre ${coveredSubjects.size})`
  );
  for (const subj of ns.Curriculum) {
    assert.ok(coveredSubjects.has(subj.id), `Falta cubrir en PrepMat la materia curricular: ${subj.id}`);
  }
});

test('STATIC_BANK contiene >= 86 reactivos curados (>= 24 problemas y >= 54 matemáticos) válidos en KaTeX y sin errores', () => {
  const { ns, katex } = loadPrepMatContext();
  const PM = ns.PrepMatTool;
  const bank = PM.STATIC_BANK;
  const topicIds = new Set(PM.TOPICS.map((t) => t.id));

  assert.ok(Array.isArray(bank) && bank.length >= 86, `STATIC_BANK debe tener >= 86 reactivos (tiene ${bank.length})`);

  const seenIds = new Set();
  let wordCount = 0;
  let directCount = 0;
  const countByTopic = {};

  for (const q of bank) {
    assert.ok(typeof q.id === 'string' && q.id.trim().length > 0, 'Cada reactivo estático debe tener id');
    assert.equal(seenIds.has(q.id), false, `ID duplicado en STATIC_BANK: ${q.id}`);
    seenIds.add(q.id);

    assert.ok(topicIds.has(q.topic), `Rama desconocida en STATIC_BANK.${q.id}: ${q.topic}`);
    assert.ok(['bachillerato', 'licenciatura'].includes(q.level), `Nivel inválido en ${q.id}: ${q.level}`);
    assert.ok(['sencilla', 'media', 'alta'].includes(q.difficulty), `Dificultad inválida en ${q.id}: ${q.difficulty}`);
    assert.equal(typeof q.isWordProblem, 'boolean', `isWordProblem debe ser booleano explícito en ${q.id}`);

    if (q.isWordProblem) wordCount++;
    else directCount++;
    countByTopic[q.topic] = (countByTopic[q.topic] || 0) + 1;

    assert.ok(q.question.length > 10, `Pregunta corta en ${q.id}`);
    assert.ok(Array.isArray(q.options) && q.options.length === 4, `Opciones inválidas en ${q.id}`);
    assert.equal(new Set(q.options).size, 4, `Opciones repetidas en ${q.id}`);
    assert.equal(q.correctIndex, 0, `correctIndex debe ser 0 en ${q.id}`);
    assert.ok(typeof q.explanation === 'string' && q.explanation.length >= 80,
      `Explicación corta en ${q.id} (${q.explanation?.length})`);

    assertValidPrepMatLatex(q.question, `${q.id}.question`, ns.MathRenderer, katex);
    assertValidPrepMatLatex(q.explanation, `${q.id}.explanation`, ns.MathRenderer, katex);
    q.options.forEach((opt, idx) => {
      assertValidPrepMatLatex(opt, `${q.id}.options[${idx}]`, ns.MathRenderer, katex);
    });
  }

  assert.ok(wordCount >= 24, `Se esperaban >= 24 problemas de enunciado en STATIC_BANK (hay ${wordCount})`);
  assert.ok(directCount >= 54, `Se esperaban >= 54 ejercicios matemáticos directos en STATIC_BANK (hay ${directCount})`);
  for (const t of PM.TOPICS) {
    assert.ok((countByTopic[t.id] || 0) >= 5, `La rama ${t.id} debe tener >= 5 reactivos en STATIC_BANK (tiene ${countByTopic[t.id] || 0})`);
  }
});

test('QuestionGenerator genera reactivos válidos (0 NaN, 4 opciones únicas y desarrollo analítico) en las 13 ramas', () => {
  const { ns } = loadPrepMatContext();
  const PM = ns.PrepMatTool;
  const G = PM.QuestionGenerator;

  for (const t of PM.TOPICS) {
    for (const lvl of ['bachillerato', 'licenciatura']) {
      for (const diff of ['sencilla', 'media', 'alta']) {
        for (let i = 0; i < 40; i++) {
          const q = G.generate(t.id, lvl, diff);
          assert.equal(typeof q.question, 'string');
          assert.ok(q.question.length > 10, `Pregunta demasiado corta en ${t.id}`);
          assert.ok(Array.isArray(q.options) && q.options.length === 4, `Opciones inválidas en ${t.id}`);
          assert.equal(new Set(q.options).size, 4, `Opciones repetidas en ${t.id} (${lvl}/${diff})`);
          assert.ok(typeof q.explanation === 'string' && q.explanation.length >= 80,
            `Explicación analítica corta en ${t.id} (${lvl}/${diff}): ${q.explanation}`);

          const blob = q.question + q.options.join(' ') + q.explanation;
          assert.ok(!/NaN|undefined|Infinity/.test(blob),
            `Valor numérico inválido en ${t.id}: ${blob}`);
          assert.ok(!/\\\$/.test(blob),
            `Símbolo \\$ que rompe delimitador LaTeX encontrado en ${t.id}`);
        }
      }
    }
  }
});

test('ExamEngine crea simulacros progresivos sin enunciados repetidos y evalúa diagnóstico', () => {
  const { ns } = loadPrepMatContext();
  const PM = ns.PrepMatTool;
  const E = PM.ExamEngine;

  const exam30 = E.createExam({ topic: 'general', level: 'licenciatura', mode: 'simulacro', count: 30 });
  assert.equal(exam30.questions.length, 30);

  const normalizedSet = new Set(exam30.questions.map((q) => E.normalizeStatement(q.question)));
  assert.equal(normalizedSet.size, 30, 'No deben repetirse enunciados dentro de un examen de 30 reactivos');

  // Responder todos alternando acierto / error
  let expectedCorrect = 0;
  exam30.questions.forEach((q, idx) => {
    const pickIdx = idx % 2 === 0 ? q.correctIndex : (q.correctIndex + 1) % 4;
    if (pickIdx === q.correctIndex) expectedCorrect++;
    E.submitAnswer(pickIdx, (idx + 1) * 10);
    if (idx < exam30.questions.length - 1) E.nextQuestion();
  });

  const summary = E.computeSummary();
  assert.equal(summary.total, 30);
  assert.equal(summary.correct, expectedCorrect);
  assert.equal(summary.percentage, Math.round((expectedCorrect / 30) * 100));
  assert.ok(Object.keys(summary.byTopic).length >= 5, 'El simulacro general debe abarcar múltiples ramas');
});

test('PrepMat incluye >= 6 generadores de enunciado por rama y filtro styleFilter funcional en las 13 ramas', () => {
  const { ns } = loadPrepMatContext();
  const PM = ns.PrepMatTool;
  const G = PM.QuestionGenerator;
  const E = PM.ExamEngine;

  for (const topic of PM.TOPICS) {
    const wpFactories = new Set();
    const directFactories = new Set();
    for (const diff of ['sencilla', 'media', 'alta']) {
      for (const lvl of ['bachillerato', 'licenciatura']) {
        G.getFactories(topic.id, diff, lvl, 'word').forEach((fn) => wpFactories.add(fn));
        G.getFactories(topic.id, diff, lvl, 'direct').forEach((fn) => directFactories.add(fn));
      }
    }
    assert.ok(
      wpFactories.size >= 6,
      `La rama ${topic.id} debe tener al menos 6 generadores de enunciado (tiene ${wpFactories.size})`
    );
    assert.ok(
      directFactories.size >= 6,
      `La rama ${topic.id} debe tener al menos 6 generadores matemáticos directos (tiene ${directFactories.size})`
    );

    const examWord = E.createExam({
      topic: topic.id,
      level: 'all',
      mode: 'training',
      count: 10,
      styleFilter: 'word'
    });
    assert.equal(examWord.questions.length, 10);
    assert.ok(
      examWord.questions.every((q) => q.isWordProblem === true),
      `El modo "word" en ${topic.id} no debe mezclar reactivos sin enunciado`
    );

    const examDirect = E.createExam({
      topic: topic.id,
      level: 'all',
      mode: 'training',
      count: 10,
      styleFilter: 'direct'
    });
    assert.equal(examDirect.questions.length, 10);
    assert.ok(
      examDirect.questions.every((q) => q.isWordProblem !== true),
      `El modo "direct" en ${topic.id} no debe mezclar problemas de enunciado`
    );

    const directQ = G.generate(topic.id, 'bachillerato', 'media', 'direct');
    assert.equal(directQ.isWordProblem, false, `El filtro "direct" en ${topic.id} debe generar cálculo directo`);
  }
});

test('PrepMat Pro: perfiles oficiales, modo contrarreloj, diagnóstico adaptativo y banco de errores', () => {
  const { ns } = loadPrepMatContext();
  const PM = ns.PrepMatTool;
  const E = PM.ExamEngine;
  const S = PM.Storage;

  // 1) >= 6 simulacros temáticos sin nombres de instituciones y con selector 25 / 30 / 40
  assert.ok(Array.isArray(PM.EXAM_PROFILES) && PM.EXAM_PROFILES.length >= 6, 'Debe definir >= 6 simulacros temáticos');
  for (const prof of PM.EXAM_PROFILES) {
    assert.doesNotMatch(`${prof.name} ${prof.badge} ${prof.description}`, /\b(UNAM|IPN|EXANI|SAT|PAA)\b/i, 'No debe mencionar instituciones');
    assert.deepEqual(prof.availableCounts, [25, 30, 40]);
    for (const cnt of [25, 30, 40]) {
      const profExam = E.createExam({ profileId: prof.id, count: cnt });
      assert.equal(profExam.profileId, prof.id);
      assert.equal(profExam.questions.length, cnt);
      assert.equal(profExam.timedMode, 'exam');
      assert.equal(profExam.timeLimitSeconds, cnt * (prof.secondsPerQuestion || 90));
    }
  }

  // Examen general de 45 reactivos sin duplicados
  const exam45 = E.createExam({ topic: 'general', count: 45 });
  assert.equal(exam45.questions.length, 45);
  assert.equal(new Set(exam45.questions.map((q) => E.normalizeStatement(q.question))).size, 45);

  // 2) Diagnóstico adaptativo inicial (12 reactivos)
  const adap = E.createExam({ adaptive: true, count: 12 });
  assert.equal(adap.adaptive, true);
  assert.equal(adap.questions.length, 12);
  assert.equal(adap.adaptiveCurrentDiff, 'media');
  const q0 = E.getCurrentQuestion();
  E.submitAnswer(q0.correctIndex, 10);
  assert.equal(adap.adaptiveCurrentDiff, 'alta', 'Acertar en media debe subir dificultad adaptativa a alta');
  E.nextQuestion();
  const q1 = E.getCurrentQuestion();
  E.submitAnswer((q1.correctIndex + 1) % 4, 25);
  assert.equal(adap.adaptiveCurrentDiff, 'media', 'Fallar en alta debe bajar dificultad adaptativa a media');
  const summaryAdap = E.computeSummary();
  assert.ok(Array.isArray(summaryAdap.recommendedTopics) && summaryAdap.recommendedTopics.length > 0);
  assert.ok(['rapido', 'en_ritmo', 'lento'].includes(summaryAdap.paceStatus));

  // 3) Banco de errores y graduación al acertar en Repaso de Errores
  S.clearErrorBank();
  const missExam = E.createExam({ topic: 'algebra', count: 10, timedMode: 'per_question' });
  assert.equal(missExam.timedMode, 'per_question');
  assert.equal(missExam.questionTimeLimitSeconds, 90);
  const firstQ = E.getCurrentQuestion();
  E.submitAnswer((firstQ.correctIndex + 1) % 4, 15);
  const errUpd = S.recordErrorBankUpdate(missExam.questions, false);
  assert.equal(errUpd.totalPending, 1);

  const reviewExam = E.createExam({ errorReview: true });
  assert.equal(reviewExam.errorReview, true);
  assert.equal(reviewExam.questions.length, 1);
  const revQ = E.getCurrentQuestion();
  E.submitAnswer(revQ.correctIndex, 12);
  const gradUpd = S.recordErrorBankUpdate(reviewExam.questions, true);
  assert.equal(gradUpd.graduated, 1);
  assert.equal(gradUpd.totalPending, 0);
});
