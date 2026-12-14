'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT_DIR = path.resolve(__dirname, '..');

function loadEnv(files) {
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
    window: null
  };
  sandbox.window = sandbox;
  for (const rel of files) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8'), sandbox, { filename: rel });
  }
  return sandbox.MatInteractiva;
}

test('SmartSearch: infiere temas y herramientas desde frases naturales, fragmentos y errores tipográficos', () => {
  const topicFiles = fs.readdirSync(path.join(ROOT_DIR, 'js/data/topics'))
    .filter((f) => f.endsWith('.js'))
    .sort()
    .map((f) => path.join('js/data/topics', f));

  const ns = loadEnv([
    'js/data/curriculum-registry.js',
    ...topicFiles,
    'js/engine/smart-search.js'
  ]);

  const S = ns.SmartSearch;
  assert.ok(S, 'Debe exponer ns.SmartSearch');

  // Frases naturales
  const areaRes = S.search('como sacar el area bajo la curva');
  assert.ok(areaRes.length > 0 && areaRes.some((r) => r.subjId === 'integrales'), 'Debe inferir Integrales para "area bajo la curva"');
  assert.ok(areaRes[0].matchReason && areaRes[0].matchReason.length > 5);

  const fracRes = S.search('no entiendo los quebrados');
  assert.ok(fracRes.some((r) => r.topicId === 'arit-2'), 'Debe inferir Fracciones para "quebrados"');

  const quadRes = S.search('formula chicharronera');
  assert.ok(quadRes.some((r) => r.topicId === 'alg-3'), 'Debe inferir Ecuaciones cuadráticas para "chicharronera"');

  const tanRes = S.search('velocidad instantanea pendiente');
  assert.ok(tanRes.some((r) => r.subjId === 'derivadas'), 'Debe inferir Derivadas para "velocidad instantanea pendiente"');

  // Palabras cortas y errores tipográficos
  const typoRes = S.search('deribada');
  assert.ok(typoRes.some((r) => r.subjId === 'derivadas'), 'Debe tolerar error tipográfico "deribada"');

  // Herramientas
  const examRes = S.search('simulacro examen');
  assert.ok(examRes.some((r) => r.kind === 'tool' && r.toolId === 'prepmat'), 'Debe sugerir PrepMat');
});

test('ToolArtwork: genera emblemas SVG válidos con IDs únicos y sin fuego en Práctica Diaria', () => {
  const ns = loadEnv(['js/tools/tool-artwork.js']);
  const TA = ns.ToolArtwork;
  assert.ok(TA, 'Debe exponer ns.ToolArtwork');

  const tools = ['practica-diaria', 'prepmat', 'editor', 'graficador', 'calculadora', 'solucionador', 'formularios', 'cuaderno'];
  const allIds = new Set();

  for (const id of tools) {
    const svg = TA.getEmblem(id, 48);
    assert.match(svg, /<svg\b[^>]*viewBox="0 0 48 48"/);
    assert.doesNotMatch(svg, /\bNaN\b|\bundefined\b|https?:\/\//i);
    for (const m of svg.matchAll(/\bid="([^"]+)"/g)) {
      assert.equal(allIds.has(m[1]), false, `ID SVG duplicado: ${m[1]}`);
      allIds.add(m[1]);
    }
  }

  const dpCode = fs.readFileSync(path.join(ROOT_DIR, 'js/tools/daily-practice.js'), 'utf8');
  assert.match(dpCode, /ToolArtwork\.getEmblem\('practica-diaria'/);
  assert.doesNotMatch(dpCode, /class="subject-header-symbol"[^>]*>🔥/);
});

test('AIAssistantUI y botones globales: presentes en index.html y herramientas clave', async () => {
  const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
  const aiUiCode = fs.readFileSync(path.join(ROOT_DIR, 'js/tools/ai-assistant-ui.js'), 'utf8');
  const appCode = fs.readFileSync(path.join(ROOT_DIR, 'js/app.js'), 'utf8');

  const calcCode = fs.readFileSync(path.join(ROOT_DIR, 'js/tools/calculator.js'), 'utf8');
  const prepmatCode = fs.readFileSync(path.join(ROOT_DIR, 'js/tools/prepmat.js'), 'utf8');
  const diagCode = fs.readFileSync(path.join(ROOT_DIR, 'js/tools/diagnostic-route.js'), 'utf8');

  // El botón superior de IA se retiró; quedan el FAB universal y el menú dedicado en barra lateral
  assert.doesNotMatch(html, /id="btn-open-matetic-ai"/);
  assert.match(html, /id="btn-sidebar-matetic-ia"/);
  assert.match(html, /<script defer src="js\/tools\/ai-assistant-ui\.js"><\/script>/);
  assert.match(html, /<script defer src="js\/tools\/tool-artwork\.js"><\/script>/);
  assert.match(html, /<script defer src="js\/engine\/smart-search\.js"><\/script>/);
  assert.match(aiUiCode, /Bienvenido a MateTic AI|Cómo funciona MateTic AI/i);
  assert.doesNotMatch(aiUiCode, /<details[^>]*id="ai-how-it-works-box"/, 'No debe duplicar el botón de info con <details>/<summary>');
  assert.match(aiUiCode, /renderAiStudioView/);
  assert.match(aiUiCode, /ns\.AIOrchestrator/);
  assert.match(aiUiCode, /data-open-matetic-ai/);

  for (const toolFile of [
    'js/views/subject.js',
    'js/tools/daily-practice.js',
    'js/tools/prepmat.js',
    'js/tools/expression-editor.js',
    'js/tools/grapher.js',
    'js/tools/calculator.js',
    'js/tools/guided-solver.js'
  ]) {
    const code = fs.readFileSync(path.join(ROOT_DIR, toolFile), 'utf8');
    assert.match(code, /data-open-matetic-ai="true"/, `${toolFile} debe incluir botón contextual de MateTic AI`);
  }

  // Botón flotante circular visible en todos los tamaños (desactivable) y vista dedicada en barra lateral
  assert.match(html, /id="btn-floating-matetic-ai"/);
  assert.match(html, /id="btn-toggle-floating-ai"/);
  assert.match(appCode, /syncFloatingAiFab/);
  assert.match(appCode, /toolId === 'matetic-ai'/);
  assert.match(aiUiCode, /id="btn-ai-toggle-math-kb"/);
  assert.match(aiUiCode, /id="ai-math-composer-panel"/);
  assert.match(aiUiCode, /id="ai-math-kb-notice"/);
  assert.match(aiUiCode, /id="ai-math-preview-visual"/);
  assert.match(aiUiCode, /id="ai-math-preview-text"/);
  assert.match(aiUiCode, /id="btn-ai-math-insert"/);
  assert.match(aiUiCode, /ns\.MathInput\.createMathFieldController/);

  // Bloqueo de exámenes oficiales en PrepMat, Calculadora y MateTic AI
  assert.match(prepmatCode, /exam-lockdown-active/);
  assert.match(calcCode, /isExamLockdown/);
  assert.match(aiUiCode, /isExamLockdownActive/);

  // Mapa mental interactivo con nodos presionables
  assert.match(diagCode, /data-diag-node-id/);
  assert.match(diagCode, /buildDiagnosticMindMapData/);

  // Contratos Gemini UI: chat limpio al abrir, barra fija arriba, dock abajo y sin importar .gguf propio
  assert.match(aiUiCode, /cleanChat:\s*true/);
  assert.match(aiUiCode, /ai-gemini-topbar/);
  assert.match(aiUiCode, /ai-gemini-dock/);
  assert.doesNotMatch(aiUiCode, /ai-advanced-gguf|importLocalModel/);
  // Contratos v2.29.0 + v2.30.0: análisis de imágenes, popovers, chats guardados, detener y atribución !
  assert.match(aiUiCode, /ai-image-file-input/);
  assert.match(aiUiCode, /btn-ai-attach-image/);
  assert.match(aiUiCode, /analyzeImage/);
  assert.match(aiUiCode, /data-ai-repeat-user/);
  assert.match(aiUiCode, /data-ai-copy-user/);
  assert.match(aiUiCode, /closeAllPopovers/);
  assert.match(aiUiCode, /ai-activate-banner/);
  assert.match(aiUiCode, /ai-chats-panel/);
  assert.match(aiUiCode, /data-ai-model-origin/);
  assert.match(aiUiCode, /stopGeneration/);
  assert.match(aiUiCode, /is-stopping/);
  assert.match(aiUiCode, /Visión de Imágenes/);
  assert.match(html, /id="settings-sec-ai-guide"/);
  assert.match(html, /id="btn-toggle-ai-type-haptics"/);
  assert.match(html, /id="btn-toggle-ai-type-sound"/);
  assert.match(html, /id="btn-lock-ai-free-mode"/);
  assert.doesNotMatch(html, /id="settings-morning-style"/);
  assert.match(html, /js\/data\/ai-prompts-bank\.js/);
  assert.match(appCode, /'77192026'/);
  const manifestXml = fs.readFileSync(path.join(ROOT_DIR, 'android/app/src/main/AndroidManifest.xml'), 'utf8');
  assert.match(manifestXml, /POST_NOTIFICATIONS/);
  assert.match(manifestXml, /android:hardwareAccelerated="true"/);
  const tourCode = fs.readFileSync(path.join(ROOT_DIR, 'js/tools/welcome-tour.js'), 'utf8');
  assert.match(tourCode, /previewAction:\s*'matetic-ai'/);
  const pluginJavaCode = fs.readFileSync(path.join(ROOT_DIR, 'android/app/src/main/java/com/alpastudio/matetic/MateTicLLMPlugin.java'), 'utf8');
  assert.match(pluginJavaCode, /public void analyzeImage/);
  assert.match(pluginJavaCode, /public void stopGeneration/);
  assert.match(pluginJavaCode, /MateTic IA Avanzada/);
  assert.match(pluginJavaCode, /qwen2\.5-math-1\.5b-instruct-q4_k_m/);
  assert.match(pluginJavaCode, /deepseek-r1-distill-qwen-1\.5b-q4_k_m/);

  // Deslizable del teclado matemático y Diagnóstico/Ruta
  const mathInputCode = fs.readFileSync(path.join(ROOT_DIR, 'js/engine/math-input.js'), 'utf8');
  assert.match(mathInputCode, /mvk-tab-glider/);
  assert.match(mathInputCode, /syncTabGlider/);
  assert.match(html, /js\/tools\/diagnostic-route\.js/);
  assert.match(appCode, /data-nav-tool="diagnostico"/);

  // DiagnosticRoute en Node
  const sandbox = {
    console,
    Math,
    Date,
    localStorage: { _d: {}, getItem(k) { return this._d[k] || null; }, setItem(k, v) { this._d[k] = String(v); }, removeItem(k) { delete this._d[k]; } },
    window: null
  };
  sandbox.window = sandbox;
  sandbox.MatInteractiva = {
    PrepMatTool: {
      TOPICS: [{ id: 'algebra', name: 'Álgebra', curriculum: { subjectId: 'algebra', topicId: 'alg-1' } }]
    }
  };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT_DIR, 'js/tools/diagnostic-route.js'), 'utf8'), sandbox);
  const DR = sandbox.MatInteractiva.DiagnosticRoute;
  assert.ok(DR, 'Debe exponer ns.DiagnosticRoute');
  const route = DR.buildStudyRoute([{ topic: 'algebra', topicName: 'Álgebra', isCorrect: false }]);
  assert.equal(route.percentage, 0);
  assert.equal(route.areas[0].priority, 'alta');
  const mapData = DR.buildDiagnosticMindMapData(route);
  assert.ok(mapData.allNodes.length >= 3, 'Debe construir nodos interactivos del mapa mental');
  const svg = DR.buildDiagnosticMindMapSvg(route);
  assert.match(svg, /data-diag-node-id="/);
  assert.match(svg, /<svg\b[^>]*class="diag-mindmap-svg"/);
  assert.doesNotMatch(svg, /\bNaN\b|\bundefined\b|https?:\/\//i);
  DR.saveResult(route);
  assert.equal(DR.getSavedResult().percentage, 0);
  assert.doesNotMatch(diagCode, /Nivel académico/i);

  // Contratos v3.0.1: audio real CC0, AIChatStore, cámara, visor, confirmación, longitud y teclado wide
  assert.ok(fs.existsSync(path.join(ROOT_DIR, 'assets/audio/typewriter-key.mp3')), 'Debe existir assets/audio/typewriter-key.mp3');
  const precacheCode = fs.readFileSync(path.join(ROOT_DIR, 'js/precache-manifest.js'), 'utf8');
  assert.match(precacheCode, /assets\/audio\/typewriter-key\.mp3/);
  assert.match(precacheCode, /js\/engine\/ai-chat-store\.js/);

  assert.match(html, /js\/engine\/ai-chat-store\.js/);
  assert.match(html, /data-ai-sound-style="mecanica"/);
  assert.match(aiUiCode, /data-ai-length="corta"/);
  assert.match(aiUiCode, /ai-photo-source-popover/);
  assert.match(aiUiCode, /btn-ai-photo-camera/);
  assert.match(aiUiCode, /openImageLightbox/);
  assert.match(aiUiCode, /showAiDeleteConfirm/);
  assert.match(aiUiCode, /activeGeneration/);
  assert.match(pluginJavaCode, /public void captureCameraPhoto/);
  assert.match(manifestXml, /android\.hardware\.camera/);
  assert.doesNotMatch(manifestXml, /android\.permission\.CAMERA/);

  // AIChatStore en Node (respaldo sin IndexedDB)
  const storeSandbox = {
    console, Math, Date, Set, Map, Array, Object, String, Number, Boolean, RegExp, JSON,
    localStorage: { _d: {}, getItem(k) { return this._d[k] || null; }, setItem(k, v) { this._d[k] = String(v); }, removeItem(k) { delete this._d[k]; } },
    window: null
  };
  storeSandbox.window = storeSandbox;
  vm.runInNewContext(fs.readFileSync(path.join(ROOT_DIR, 'js/engine/ai-chat-store.js'), 'utf8'), storeSandbox);
  const Store = storeSandbox.MatInteractiva.AIChatStore;
  assert.ok(Store, 'Debe exponer ns.AIChatStore');
  const manyMsgs = Array.from({ length: 24 }, (_, idx) => ({
    role: idx % 2 === 0 ? 'user' : 'assistant',
    content: `Mensaje ${idx}`,
    imageDataUrl: idx === 0 ? 'data:image/jpeg;base64,/9j/4AAQSkZJRg==' : null
  }));
  await Store.saveChat({ id: 'chat-test-1', title: 'Prueba fotos', updatedAt: Date.now(), messages: manyMsgs });
  const loadedChat = await Store.getChatWithImages('chat-test-1');
  assert.equal(loadedChat.messages.length, 24, 'No debe recortar conversaciones a 16 mensajes');
  assert.equal(loadedChat.messages[0].imageDataUrl, 'data:image/jpeg;base64,/9j/4AAQSkZJRg==');

  // Contratos v3.0.2: z-index > 10035, closeMobileSidebar seguro, modelo abliterated devOnly y actualizador Android/Web
  const cssComp = fs.readFileSync(path.join(ROOT_DIR, 'css/components.css'), 'utf8');
  const confirmZ = Number((cssComp.match(/\.ai-confirm-overlay\s*\{[^}]*z-index:\s*(\d+)/) || [])[1] || 0);
  const lightboxZ = Number((cssComp.match(/\.ai-image-lightbox\s*\{[^}]*z-index:\s*(\d+)/) || [])[1] || 0);
  assert.ok(confirmZ > 10035, `ai-confirm-overlay z-index (${confirmZ}) debe superar 10035`);
  assert.ok(lightboxZ > 10035, `ai-image-lightbox z-index (${lightboxZ}) debe superar 10035`);

  assert.match(appCode, /opts && opts\.skipScrollLock === true/);
  assert.match(pluginJavaCode, /qwen2\.5-3b-abliterated-q4_k_m/);
  assert.match(pluginJavaCode, /dolphin3\.0-llama3\.2-3b-q4_k_m/);
  assert.match(pluginJavaCode, /devOnly/);

  assert.ok(fs.existsSync(path.join(ROOT_DIR, 'android/app/src/main/java/com/alpastudio/matetic/MateTicUpdaterPlugin.java')));
  assert.ok(fs.existsSync(path.join(ROOT_DIR, 'android/app/src/main/java/com/alpastudio/matetic/MateTicPrintPlugin.java')));
  const mainActCode = fs.readFileSync(path.join(ROOT_DIR, 'android/app/src/main/java/com/alpastudio/matetic/MainActivity.java'), 'utf8');
  assert.match(mainActCode, /MateTicUpdaterPlugin\.class/);
  assert.match(mainActCode, /MateTicPrintPlugin\.class/);
  assert.match(cssComp, /\.ML__keyboard\s*\{[^}]*z-index:\s*10090\s*!important/);
  assert.match(cssComp, /\.ai-length-switch\s*\{[^}]*border:\s*1px solid var\(--border-light\)/);
  assert.match(manifestXml, /REQUEST_INSTALL_PACKAGES/);
  assert.ok(fs.existsSync(path.join(ROOT_DIR, 'js/engine/app-updater.js')));
  assert.match(html, /id="web-apk-download-fab"/);
  assert.match(html, /id="btn-sidebar-download-apk"/);
  assert.match(html, /id="apk-download-modal"/);
  assert.match(html, /iPhone \/ iPad \(iOS\)/);
  assert.match(html, /id="settings-row-app-updater"/);
});
