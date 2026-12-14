'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT_DIR = path.resolve(__dirname, '..');

function loadEnv() {
  const sandbox = { console, Math, Date, Set, Map, Array, Object, String, Number, Boolean, RegExp, JSON, navigator: { deviceMemory: 8 }, document: undefined, window: null };
  sandbox.window = sandbox;
  for (const rel of [
    'js/engine/math-parser.js',
    'js/engine/symbolic-diff.js',
    'js/engine/poly.js',
    'js/engine/radicals.js',
    'js/engine/step-solver.js',
    'js/engine/native-bridge.js',
    'js/data/curriculum-registry.js',
    'js/engine/ai-orchestrator.js'
  ]) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8'), sandbox, { filename: rel });
  }
  return sandbox.MatInteractiva;
}

test('AIOrchestrator: normaliza lenguaje natural en español a sintaxis matemática', () => {
  const O = loadEnv().AIOrchestrator;
  assert.equal(O.normalizeNaturalMath('x a la 5'), 'x^5');
  assert.equal(O.normalizeNaturalMath('x a la numero 5'), 'x^5');
  assert.equal(O.normalizeNaturalMath('x elevado a la 3'), 'x^3');
  assert.equal(O.normalizeNaturalMath('x al cuadrado mas 3x'), 'x^2 + 3x');
  assert.equal(O.normalizeNaturalMath('x a la cinco'), 'x^5');
  assert.equal(O.normalizeNaturalMath('x a la menos 2'), 'x^(-2)');
  assert.equal(O.normalizeNaturalMath('x a la menos dos'), 'x^(-2)');
  assert.equal(O.normalizeNaturalMath('x a la quinta'), 'x^5');
  assert.equal(O.normalizeNaturalMath('seno de x'), 'sin(x)');
  assert.equal(O.normalizeNaturalMath('x por seno de x'), 'x * sin(x)');
});

test('AIOrchestrator: entiende "derivada de x a la 5" y variantes en texto natural', () => {
  const O = loadEnv().AIOrchestrator;
  for (const q of ['derivada de x a la 5', 'derivada de x a la cinco', 'Cuál es la derivada de x a la numero 5?', 'deriva x elevado a la 5', 'la derivada de x a la quinta']) {
    const r = O.solveDeterministically(q, {});
    assert.ok(!r.cannotSolveDirectly, `Debe resolver: ${q}`);
    assert.match(r.answerText, /5x\^?\{?4|5\s*x\^\{?4|5x\^4|5\\,?x/, `Resultado con 5x^4 para: ${q} -> ${r.answerText}`);
  }
});

test('AIOrchestrator: exponentes negativos y expresiones compuestas en texto natural', () => {
  const O = loadEnv().AIOrchestrator;
  const neg = O.solveDeterministically('derivada de x a la menos 2', {});
  assert.ok(!neg.cannotSolveDirectly, 'Debe resolver derivada de x^(-2)');
  assert.match(neg.answerText, /-2.*x\^?\{?-3\}?|\\frac\{-2\}\{x\^3\}/);

  const comp = O.solveDeterministically('derivada de 3x al cuadrado mas 2x', {});
  assert.ok(!comp.cannotSolveDirectly, 'Debe resolver derivada de 3x^2 + 2x');
  assert.match(comp.answerText, /6x\s*\+\s*2/);
});

test('AIOrchestrator: regla de la potencia con exponente simbólico y consulta ilegible sin divagar', () => {
  const O = loadEnv().AIOrchestrator;
  const sym = O.solveDeterministically('derivada de x a la n', {});
  assert.ok(!sym.cannotSolveDirectly);
  assert.match(sym.answerText, /n\\,x\^\{n-1\}/);
  const bad = O.solveDeterministically('derivada de la cosa rara', {});
  assert.equal(bad.cannotSolveDirectly, true);
  assert.doesNotMatch(JSON.stringify(bad), /sumator/i);
});

test('AIOrchestrator: integrales, límites, sistemas 2x2, inecuaciones, cuadráticas y radicales', () => {
  const O = loadEnv().AIOrchestrator;

  const integIndef = O.solveDeterministically('integral de 3x^2 + 2x', {});
  assert.ok(!integIndef.cannotSolveDirectly);
  assert.match(integIndef.answerText, /x\^\{3\}.*x\^\{2\}.*\+ C/);

  const integDef = O.solveDeterministically('integral de 0 a 2 de x^2', {});
  assert.ok(!integDef.cannotSolveDirectly);
  assert.match(integDef.answerText, /2\.666|2\.67/);

  const lim = O.solveDeterministically('limite cuando x tiende a 3 de (x^2 - 9)/(x - 3)', {});
  assert.ok(!lim.cannotSolveDirectly);
  assert.match(lim.answerText, /= 6\$/);

  const sys = O.solveDeterministically('2x + y = 5 y x - y = 1', {});
  assert.ok(!sys.cannotSolveDirectly);
  assert.match(sys.answerText, /x = \$2\$.*y = \$1\$|x = 2.*y = 1/);

  const ineq = O.solveDeterministically('-2x + 6 <= 10', {});
  assert.ok(!ineq.cannotSolveDirectly);
  assert.match(ineq.answerText, /x >= -2/);

  const quadComplex = O.solveDeterministically('x^2 + 1 = 0', {});
  assert.ok(!quadComplex.cannotSolveDirectly);
  assert.match(quadComplex.answerText, /\\pm 1i|complejas/);

  const rad = O.solveDeterministically('simplifica raiz de 72', {});
  assert.ok(!rad.cannotSolveDirectly);
  assert.match(rad.answerText, /6\\sqrt\{2\}/);
});

test('AIOrchestrator: teoría de números, geometría, estadística, determinantes y esfuerzo', () => {
  const O = loadEnv().AIOrchestrator;

  assert.match(O.solveDeterministically('mcd de 24 y 36', {}).answerText, /\$12\$/);
  assert.match(O.solveDeterministically('mcm de 12 y 18', {}).answerText, /\$36\$/);
  assert.match(O.solveDeterministically('factores primos de 360', {}).answerText, /2\^\{3\}.*3\^\{2\}.*5/);
  assert.match(O.solveDeterministically('25% de 480', {}).answerText, /\$120\$/);
  assert.match(O.solveDeterministically('combinaciones de 10 en 3', {}).answerText, /= 120\$/);
  assert.match(O.solveDeterministically('pitagoras catetos 3 y 4', {}).answerText, /\$5\$/);
  assert.match(O.solveDeterministically('distancia entre (1, 2) y (4, 6)', {}).answerText, /d = 5/);
  assert.match(O.solveDeterministically('media, mediana y moda de 4, 8, 6, 8, 10', {}).answerText, /Media \$= 7\.2\$/);
  assert.match(O.solveDeterministically('determinante de [[2, 3], [1, 4]]', {}).answerText, /\$5\$/);

  // Perfiles de esfuerzo y catálogo especializado (5 modelos)
  assert.ok(Array.isArray(O.MODEL_CATALOG) && O.MODEL_CATALOG.length === 7);
  assert.ok(O.EFFORT_PROFILES.rapido.maxTokens < O.EFFORT_PROFILES.equilibrado.maxTokens);
  assert.ok(O.EFFORT_PROFILES.equilibrado.maxTokens < O.EFFORT_PROFILES.profundo.maxTokens);

  const fastRes = O.solveDeterministically('2x + y = 5 y x - y = 1', {}, 'rapido');
  const deepRes = O.solveDeterministically('2x + y = 5 y x - y = 1', {}, 'profundo');
  assert.ok(fastRes.structured.pasos.length <= 2);
  assert.ok(deepRes.structured.pasos.length > fastRes.structured.pasos.length);

  // Plugin nativo Android presente
  const pluginJava = path.join(ROOT_DIR, 'android/app/src/main/java/com/alpastudio/matetic/MateTicLLMPlugin.java');
  assert.ok(fs.existsSync(pluginJava), 'MateTicLLMPlugin.java debe existir en android/');
});

test('AIOrchestrator y AIDomainGuard: enciclopedia, LaTeX pegado, sanitización JSON, seguimientos y minifyCssFallback', () => {
  const ns = loadEnv();
  const O = ns.AIOrchestrator;

  // 5^2\sqrt9 -> 75
  const calc = O.solveDeterministically('Resuelve esto 5^2\\sqrt9', {});
  assert.ok(!calc.cannotSolveDirectly);
  assert.match(calc.answerText, /75/);

  // Enciclopedia no secuestrada por context.topicId
  const riemann = O.solveDeterministically('Hipótesis de rieman', { topicId: 'arit-1' });
  assert.match(riemann.answerText, /zeta de Riemann/i);
  assert.doesNotMatch(riemann.structured.tema_relacionado, /Números Reales/i);

  const tang = O.solveDeterministically('Recta tangente', { topicId: 'arit-1' });
  assert.match(tang.answerText, /recta tangente/i);
  assert.doesNotMatch(tang.structured.tema_relacionado, /Números Reales/i);

  // Sanitización de JSON accidental y delimitadores LaTeX
  const cleaned = O.sanitizeLlmAnswer('{"respuesta":"75","explicacion":"Primero \\(5^2=25\\) y luego \\[25\\cdot 3 = 75\\]."}');
  assert.doesNotMatch(cleaned, /[\{\}]/);
  assert.match(cleaned, /\$5\^2=25\$/);
  assert.match(cleaned, /\$\$25\\cdot 3 = 75\$\$/);

  // Seguimiento conversacional permitido cuando hay historial
  const guardSandbox = { console, Math, Date, Set, Map, Array, Object, String, Number, Boolean, RegExp, JSON, window: null };
  guardSandbox.window = guardSandbox;
  vm.runInNewContext(fs.readFileSync(path.join(ROOT_DIR, 'js/engine/ai-domain-guard.js'), 'utf8'), guardSandbox);
  const Guard = guardSandbox.MatInteractiva.AIDomainGuard;
  const followOk = Guard.classifyInput('Resuelve el mensaje anterior', { hasHistory: true });
  assert.equal(followOk.allowed, true, 'Debe permitir seguimiento cuando existe historial matemático');

  // build-mobile-www.mjs conserva espacios alrededor de '+' en calc()
  const buildScript = fs.readFileSync(path.join(ROOT_DIR, 'scripts/build-mobile-www.mjs'), 'utf8');
  assert.doesNotMatch(buildScript, /replace\(\/\\s\*\(\[\{\}:;,>~\+\]\)/, 'minifyCssFallback no debe eliminar espacios alrededor de +');
});

test('MateTic AI v2.28.0: chat limpio sin contexto residual, teorías matemáticas y grounding híbrido', async () => {
  const sandbox = { console, Math, Date, Set, Map, Array, Object, String, Number, Boolean, RegExp, JSON, navigator: { deviceMemory: 8 }, document: undefined, window: null };
  sandbox.window = sandbox;
  const topicFiles = fs.readdirSync(path.join(ROOT_DIR, 'js/data/topics'))
    .filter((f) => f.endsWith('.js'))
    .sort()
    .map((f) => path.join('js/data/topics', f));
  for (const rel of [
    'js/engine/math-parser.js',
    'js/engine/symbolic-diff.js',
    'js/engine/poly.js',
    'js/engine/radicals.js',
    'js/engine/step-solver.js',
    'js/engine/native-bridge.js',
    'js/data/curriculum-registry.js',
    ...topicFiles,
    'js/engine/ai-domain-guard.js',
    'js/engine/ai-context-builder.js',
    'js/engine/ai-orchestrator.js'
  ]) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8'), sandbox, { filename: rel });
  }

  const { AIContextBuilder: Builder, AIDomainGuard: Guard, AIOrchestrator: Orch } = sandbox.MatInteractiva;

  // 1) Chat limpio no arrastra activeSubjectId/activeTopicId previos
  const staleState = { currentView: 'subject', activeSubjectId: 'aritmetica', activeTopicId: 'arit-1', activeTab: 'teoria' };
  const cleanCtx = Builder.extractActiveContext(staleState, { view: 'matetic-ai', cleanChat: true });
  assert.equal(cleanCtx.contextBlock, '');
  assert.equal(cleanCtx.topicTitle, '');
  assert.equal(cleanCtx.topicId, null);

  // 2) Teorías matemáticas ampliadas pasan AIDomainGuard y responden según esfuerzo
  const theories = [
    ['teorema de incompletitud de godel', /Gödel/i],
    ['ultimo teorema de fermat', /Fermat/i],
    ['conjetura de goldbach', /Goldbach/i],
    ['conjetura de collatz', /Collatz/i],
    ['dime una funcion cuadratica', /parábola/i],
    ['transformada de fourier', /Fourier/i],
    ['teoria de grafos', /Grafos/i],
    ['problema p vs np', /NP/i],
    ['dime la hipotesis de rieman', /Riemann/i]
  ];
  for (const [q, re] of theories) {
    assert.equal(Guard.classifyInput(q).allowed, true, `AIDomainGuard debe aceptar: ${q}`);
    const fast = Orch.solveDeterministically(q, {}, 'rapido');
    const deep = Orch.solveDeterministically(q, {}, 'profundo');
    assert.match(deep.answerText, re);
    assert.ok(deep.structured.pasos.length >= fast.structured.pasos.length);
  }

  // 3) Grounding híbrido: pasa verifiedHint al modelo y nunca estampa "Números Reales"
  let capturedPayload = null;
  Orch.registerBackend('mock-qwen', {
    async generate(payload) {
      capturedPayload = payload;
      return { ok: true, answerText: 'La Hipótesis de Riemann trata sobre los ceros de $\\zeta(s)$.' };
    }
  });
  const res = await Orch.ask({
    query: 'Dime la hipótesis de rieman',
    appState: staleState,
    context: { view: 'matetic-ai', cleanChat: true },
    backend: 'mock-qwen',
    effort: 'profundo'
  });
  assert.equal(res.ok, true);
  assert.ok(capturedPayload && capturedPayload.userMessage.includes('Referencia matemática verificada de MateTic'));
  assert.doesNotMatch(capturedPayload.userMessage, /Números Reales/i);
  assert.match(capturedPayload.systemPrompt, /PROFUNDO/);
  assert.match(res.structured.tema_relacionado, /Riemann/i);

  // 4) Sanitización v2.29.0: $$ multilínea, bloques latex/matlab y etiquetas <think>
  const multi = Orch.sanitizeLlmAnswer('Definición:\n$$\n\\zeta(s) = \\sum_{n=1}^{\\infty} \\frac{1}{n^s}\n$$\nListo.');
  assert.match(multi, /\$\$\\zeta\(s\) = \\sum_\{n=1\}\^\{\\infty\} \\frac\{1\}\{n\^s\}\$\$/);

  const fenced = Orch.sanitizeLlmAnswer('```latex\n\\frac{d}{dx}x^2 = 2x\n```\n```matlab\nx = 2;\n```');
  assert.doesNotMatch(fenced, /```/);
  assert.match(fenced, /\$\$\\frac\{d\}\{dx\}x\^2 = 2x\$\$/);

  const thinkCleaned = Orch.sanitizeLlmAnswer('<think>razonamiento interno largo</think>\nLa respuesta es $42$.');
  assert.doesNotMatch(thinkCleaned, /<think>|razonamiento interno/i);
  assert.match(thinkCleaned, /La respuesta es \$42\$\./);
});

test('MateTic AI v2.30.0: banco de +1000 prompts sin repetición semanal, citas y aiWelcomeSeen persistente', () => {
  const store = {};
  const sandbox = {
    console,
    Math,
    Date,
    Set,
    Map,
    Array,
    Object,
    String,
    Number,
    Boolean,
    RegExp,
    JSON,
    localStorage: {
      getItem: (k) => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
      removeItem: (k) => { delete store[k]; }
    },
    window: null
  };
  sandbox.window = sandbox;
  vm.runInNewContext(fs.readFileSync(path.join(ROOT_DIR, 'js/data/ai-prompts-bank.js'), 'utf8'), sandbox);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT_DIR, 'js/engine/haptics.js'), 'utf8'), sandbox);

  const Bank = sandbox.MatInteractiva.AIPromptsBank;
  assert.ok(Bank.CURATED_PROMPTS.length >= 200, 'Debe tener >= 200 prompts curados');
  assert.ok(Bank.getTotalPoolSize() >= 1000, 'Debe superar 1,000 prompts totales');
  assert.ok(Bank.QUOTES.length >= 50, 'Debe tener >= 50 citas de matemáticos y físicos');
  assert.ok(Bank.QUOTES.some((q) => /Descartes/i.test(q.author)));
  assert.ok(Bank.QUOTES.some((q) => /Fermat/i.test(q.author)));

  const s1 = Bank.getSuggestions(4);
  const s2 = Bank.getSuggestions(4);
  assert.equal(s1.length, 4);
  assert.equal(s2.length, 4);
  const overlap = s1.filter((x) => s2.includes(x));
  assert.equal(overlap.length, 0, 'No debe repetir sugerencias dentro de la ventana de 7 días');

  const Prefs = sandbox.MatInteractiva.Preferences;
  Prefs.setPreference('aiWelcomeSeen', true);
  assert.equal(Prefs.getPreferences().aiWelcomeSeen, true);
  Prefs.setPreference('aiTypewriterHaptics', false);
  Prefs.setPreference('aiTypewriterSound', false);
  Prefs.setPreference('aiFreeModeUnlocked', true);
  assert.equal(Prefs.getPreferences().aiTypewriterHaptics, false);
  assert.equal(Prefs.getPreferences().aiTypewriterSound, false);
  assert.equal(Prefs.getPreferences().aiFreeModeUnlocked, true);
});

test('MateTic AI v3.0.0: aritmética básica no rechazada, 54 temas cubiertos y Modo Libre de desarrollador', async () => {
  const topicFiles = fs.readdirSync(path.join(ROOT_DIR, 'js/data/topics'))
    .filter((f) => f.endsWith('.js'))
    .sort()
    .map((f) => path.join('js/data/topics', f));
  const sandbox = { console, Math, Date, Set, Map, Array, Object, String, Number, Boolean, RegExp, JSON, navigator: { deviceMemory: 8 }, document: undefined, window: null };
  sandbox.window = sandbox;
  for (const rel of [
    'js/engine/math-parser.js',
    'js/engine/symbolic-diff.js',
    'js/engine/poly.js',
    'js/engine/radicals.js',
    'js/engine/step-solver.js',
    'js/engine/native-bridge.js',
    'js/data/curriculum-registry.js',
    ...topicFiles,
    'js/engine/smart-search.js',
    'js/engine/ai-domain-guard.js',
    'js/engine/ai-context-builder.js',
    'js/engine/ai-orchestrator.js'
  ]) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8'), sandbox, { filename: rel });
  }
  const { AIDomainGuard: Guard, AIOrchestrator: Orch } = sandbox.MatInteractiva;

  // Aritmética básica y porcentajes jamás rechazados
  for (const [q, expected] of [
    ['80% de 1200', /960/],
    ['cuanto es 15 por 8', /120/],
    ['la mitad de 50', /25/],
    ['3/4 + 1/2', /1\.25|5\/4/]
  ]) {
    assert.equal(Guard.classifyInput(q).allowed, true, `AIDomainGuard debe aceptar: ${q}`);
    const r = Orch.solveDeterministically(q, {});
    assert.match(r.answerText, expected);
  }

  // Cobertura de temas del currículo en MateTic IA Instantánea
  for (const q of ['que es la factorizacion', 'explica matrices y determinantes', 'que es una derivada']) {
    const r = Orch.solveDeterministically(q, {});
    assert.ok(!r.cannotSolveDirectly, `Debe responder tema del currículo: ${q}`);
    assert.ok(r.answerText && r.answerText.length > 20);
  }

  // Modo Libre de desarrollador permite off-topic cuando está activo y bloquea al desactivar
  assert.equal(Guard.classifyInput('Receta de tacos al pastor', { freeMode: false }).allowed, false);
  assert.equal(Guard.classifyInput('Receta de tacos al pastor', { freeMode: true }).allowed, true);
});

test('MateTic AI v3.0.1: AIOrchestrator.ask con aiFreeModeUnlocked, longitud de respuesta y citas >= 160', async () => {
  const sandbox = {
    console, Math, Date, Set, Map, Array, Object, String, Number, Boolean, RegExp, JSON,
    navigator: { deviceMemory: 8 },
    localStorage: { _d: {}, getItem(k) { return this._d[k] || null; }, setItem(k, v) { this._d[k] = String(v); }, removeItem(k) { delete this._d[k]; } },
    document: undefined,
    window: null
  };
  sandbox.window = sandbox;
  for (const rel of [
    'js/engine/haptics.js',
    'js/engine/math-parser.js',
    'js/engine/ai-domain-guard.js',
    'js/engine/ai-context-builder.js',
    'js/engine/ai-orchestrator.js',
    'js/data/ai-prompts-bank.js'
  ]) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8'), sandbox, { filename: rel });
  }
  const { Preferences: Prefs, AIContextBuilder: Ctx, AIOrchestrator: Orch, AIPromptsBank: Bank } = sandbox.MatInteractiva;

  // Preferencias nuevas persisten correctamente
  Prefs.setPreference('aiResponseLength', 'larga');
  Prefs.setPreference('aiTypewriterSoundStyle', 'mecanica');
  assert.equal(Prefs.getPreferences().aiResponseLength, 'larga');
  assert.equal(Prefs.getPreferences().aiTypewriterSoundStyle, 'mecanica');

  // Longitud afecta el prompt
  const shortPayload = Ctx.buildPromptPayload({ query: 'Deriva x^2', responseLength: 'corta' });
  const longPayload = Ctx.buildPromptPayload({ query: 'Deriva x^2', responseLength: 'larga' });
  assert.match(shortPayload.systemPrompt, /Extensión CORTA/);
  assert.match(longPayload.systemPrompt, /Extensión LARGA/);

  // Modo IA Libre real end-to-end en AIOrchestrator.ask() incluso con backend determinista o LLM
  Prefs.setPreference('aiFreeModeUnlocked', true);
  const freeDet = await Orch.ask({ query: 'Receta de tacos al pastor', context: { view: 'matetic-ai', cleanChat: true } });
  assert.equal(freeDet.blocked, false, 'Modo IA Libre no debe bloquear off-topic en AIOrchestrator.ask');
  assert.equal(freeDet.ok, true);

  let capturedPrompt = null;
  Orch.registerBackend('mock-free-llm', {
    async generate(payload, opts) {
      capturedPrompt = { payload, opts };
      return { ok: true, answerText: 'Respuesta libre de prueba.' };
    }
  });
  const freeLlm = await Orch.ask({ query: 'Receta de tacos al pastor', backend: 'mock-free-llm', responseLength: 'larga', context: { view: 'matetic-ai', cleanChat: true } });
  assert.equal(freeLlm.ok, true);
  assert.equal(freeLlm.blocked, false);
  assert.equal(freeLlm.responseLength, 'larga');
  assert.match(capturedPrompt.payload.systemPrompt, /libre de restricciones temáticas/i);
  assert.doesNotMatch(capturedPrompt.payload.systemPrompt, /MateTic|LaTeX/i);

  // Banco de citas >= 160 sin repetición inmediata
  assert.ok(Bank.QUOTES.length >= 160, `Se esperaban >= 160 citas célebres (hay ${Bank.QUOTES.length})`);
  const q1 = Bank.getRandomQuote();
  const q2 = Bank.getRandomQuote();
  assert.notEqual(q1.quote, q2.quote);

  // Contratos v3.0.2 & v3.0.5: modelos sin censura devOnly, freeMode sin contexto matemático y catálogo compacto en modo normal
  const dolphin = Orch.MODEL_CATALOG.find((m) => m.id === 'dolphin3.0-llama3.2-3b-q4_k_m');
  assert.ok(dolphin && dolphin.devOnly === true, 'MateTic IA Sin Censura · Dolphin 3.0 debe existir con devOnly: true');
  const ablit = Orch.MODEL_CATALOG.find((m) => m.id === 'qwen2.5-3b-abliterated-q4_k_m');
  assert.ok(ablit && ablit.devOnly === true, 'MateTic IA Sin Censura · Español debe existir con devOnly: true');
  const freePayload = Ctx.buildPromptPayload({ query: 'Cuéntame una historia', freeMode: true });
  assert.doesNotMatch(freePayload.systemPrompt, /MateTic|LaTeX/i);
  assert.doesNotMatch(freePayload.userMessage, /<consulta_estudiante>/);
  const mathPayload = Ctx.buildPromptPayload({ query: 'Explica derivadas', freeMode: false });
  assert.match(mathPayload.systemPrompt, /Catálogo de MateTic:/);
});
