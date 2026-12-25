'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT_DIR = path.resolve(__dirname, '..');
const ALLOWED_SVG_NS = 'http://www.w3.org/2000/svg';

function loadTheoryVisualsEnv() {
  const sandbox = {
    window: { MatInteractiva: {} },
    console,
    Math,
    Number,
    Object,
    Array,
    String,
    Set,
    Map
  };
  sandbox.globalThis = sandbox;
  const ctx = vm.createContext(sandbox);

  const registryCode = fs.readFileSync(
    path.join(ROOT_DIR, 'js', 'data', 'curriculum-registry.js'),
    'utf8'
  );
  vm.runInContext(registryCode, ctx, { filename: 'js/data/curriculum-registry.js' });

  const topicsDir = path.join(ROOT_DIR, 'js', 'data', 'topics');
  const topicFiles = fs.readdirSync(topicsDir).filter((f) => f.endsWith('.js')).sort();
  for (const file of topicFiles) {
    const code = fs.readFileSync(path.join(topicsDir, file), 'utf8');
    vm.runInContext(code, ctx, { filename: `js/data/topics/${file}` });
  }

  const visualsCode = fs.readFileSync(
    path.join(ROOT_DIR, 'js', 'tools', 'theory-visuals.js'),
    'utf8'
  );
  vm.runInContext(visualsCode, ctx, { filename: 'js/tools/theory-visuals.js' });

  return ctx.window.MatInteractiva;
}

function assertValidRenderedVisualHtml(html, label) {
  assert.equal(typeof html, 'string', `${label}: debe devolver string`);
  assert.ok(html.length > 100, `${label}: HTML demasiado corto`);
  assert.match(html, /<figure\b[^>]*class="[^"]*theory-visual-figure/, `${label}: falta <figure class="theory-visual-figure">`);
  assert.match(html, /<div\b[^>]*class="theory-visual-svg-wrap"/, `${label}: falta contenedor responsive .theory-visual-svg-wrap`);
  assert.match(html, /<svg\b[^>]*viewBox="0 0 \d+(\.\d+)? \d+(\.\d+)?"/, `${label}: falta <svg> con viewBox válido`);
  assert.match(html, /<svg\b[^>]*role="img"/, `${label}: falta role="img" en <svg>`);
  assert.match(html, /<svg\b[^>]*aria-label="[^"]{8,}"/, `${label}: falta aria-label descriptivo en <svg>`);
  assert.match(html, /<figcaption\b[^>]*class="theory-visual-caption">[^<]{15,}<\/figcaption>/, `${label}: falta <figcaption> explicativo`);
  assert.match(html, /var\(--/, `${label}: debe usar variables CSS de tema para soporte claro/oscuro`);

  // Balanced <svg> tags
  const opens = (html.match(/<svg\b/g) || []).length;
  const closes = (html.match(/<\/svg>/g) || []).length;
  assert.ok(opens >= 1 && opens === closes, `${label}: etiquetas <svg> desbalanceadas (${opens} vs ${closes})`);

  // Zero NaN, undefined, Infinity in coordinates or labels
  assert.doesNotMatch(html, /\bNaN\b/, `${label}: contiene NaN`);
  assert.doesNotMatch(html, /\bundefined\b/, `${label}: contiene undefined`);
  assert.doesNotMatch(html, /\bInfinity\b/, `${label}: contiene Infinity`);

  // Zero external URLs other than standard SVG namespace
  const urls = html.match(/https?:\/\/[^\s"'`)<>\\]+/g) || [];
  for (const url of urls) {
    assert.equal(url, ALLOWED_SVG_NS, `${label}: URL externa no permitida (${url})`);
  }
}

test('TheoryVisuals: expone API pública y cubre explícitamente los 54/54 temas del currículo', () => {
  const ns = loadTheoryVisualsEnv();
  const TV = ns.TheoryVisuals;
  assert.ok(TV, 'Debe existir window.MatInteractiva.TheoryVisuals');

  assert.equal(typeof TV.getTopicVisuals, 'function');
  assert.equal(typeof TV.renderVisualFigure, 'function');
  assert.equal(typeof TV.renderHeroVisual, 'function');
  assert.equal(typeof TV.renderDeepVisuals, 'function');
  assert.ok(Array.isArray(TV.SUPPORTED_TOPIC_IDS), 'SUPPORTED_TOPIC_IDS debe ser un arreglo');

  const allTopics = [];
  for (const subj of ns.Curriculum) {
    for (const topic of subj.topics) {
      allTopics.push({ subj, topic });
    }
  }

  assert.equal(allTopics.length, 54, 'El currículo debe contener 54 temas');
  assert.equal(TV.SUPPORTED_TOPIC_IDS.length, 54, 'SUPPORTED_TOPIC_IDS debe listar exactamente 54 temas');

  const supportedSet = new Set(TV.SUPPORTED_TOPIC_IDS);
  const curriculumSet = new Set(allTopics.map(({ topic }) => topic.id));

  for (const { topic } of allTopics) {
    assert.ok(supportedSet.has(topic.id), `Falta entrada explícita en TheoryVisuals para el tema ${topic.id}`);
    assert.equal(typeof TV.VISUAL_CATALOG[topic.id], 'function', `VISUAL_CATALOG['${topic.id}'] debe ser una fábrica`);
  }

  for (const id of TV.SUPPORTED_TOPIC_IDS) {
    assert.ok(curriculumSet.has(id), `ID huérfano en TheoryVisuals que no existe en Curriculum: ${id}`);
  }
});

test('TheoryVisuals: los 54 temas generan hero y deep visuals SVG válidos, accesibles, sin NaN y sin URLs externas', () => {
  const ns = loadTheoryVisualsEnv();
  const TV = ns.TheoryVisuals;

  let totalFigures = 0;

  for (const subj of ns.Curriculum) {
    for (const topic of subj.topics) {
      const specs = TV.getTopicVisuals(topic, subj);
      assert.ok(specs && specs.hero, `${topic.id}: falta visual hero`);
      assert.ok(Array.isArray(specs.deep) && specs.deep.length >= 1, `${topic.id}: falta al menos 1 visual deep`);

      const heroHtml = TV.renderHeroVisual(topic, subj);
      assertValidRenderedVisualHtml(heroHtml, `${topic.id} hero`);
      assert.match(heroHtml, /data-open-visual-lab="true"/, `${topic.id} hero: debe incluir botón de salto al laboratorio interactivo`);

      const deepHtml = TV.renderDeepVisuals(topic, subj);
      assertValidRenderedVisualHtml(deepHtml, `${topic.id} deep`);
      assert.doesNotMatch(deepHtml, /data-open-visual-lab="true"/, `${topic.id} deep: no debe incluir botón de laboratorio por defecto`);

      // Verify all internal SVG defs IDs (markers, clipPaths) are unique across hero + deep of the same topic
      const combined = heroHtml + '\n' + deepHtml;
      const idMatches = [...combined.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
      assert.equal(
        new Set(idMatches).size,
        idMatches.length,
        `${topic.id}: hay IDs SVG duplicados entre hero y deep (${idMatches.join(', ')})`
      );

      totalFigures += 1 + specs.deep.length;
    }
  }

  assert.ok(totalFigures >= 108, `Se esperaban al menos 108 figuras SVG (hero + deep para 54 temas), se generaron ${totalFigures}`);
});

test('TheoryVisuals: respeta opts.showLabButton y provee respaldo limpio para temas futuros', () => {
  const ns = loadTheoryVisualsEnv();
  const TV = ns.TheoryVisuals;

  const sampleSpec = TV.getTopicVisuals({ id: 'lim-1', title: 'Límites' }).hero;
  const withBtn = TV.renderVisualFigure(sampleSpec, { showLabButton: true });
  const withoutBtn = TV.renderVisualFigure(sampleSpec, { showLabButton: false });
  assert.match(withBtn, /data-open-visual-lab="true"/);
  assert.doesNotMatch(withoutBtn, /data-open-visual-lab="true"/);

  const futureTopic = { id: 'future-topic-99', title: 'Topología Introductoria' };
  const futureSubj = { id: 'topologia', name: 'Topología' };
  const fbHero = TV.renderHeroVisual(futureTopic, futureSubj);
  const fbDeep = TV.renderDeepVisuals(futureTopic, futureSubj);
  assertValidRenderedVisualHtml(fbHero, 'fallback hero');
  assertValidRenderedVisualHtml(fbDeep, 'fallback deep');
});

test('TheoryVisuals y TopicTheory: incluyen barra compacta de acciones, disparador de zoom y modal lightbox accesible', () => {
  const ns = loadTheoryVisualsEnv();
  const TV = ns.TheoryVisuals;

  const geoHero = TV.renderHeroVisual({ id: 'geo-1', title: 'Teorema de Pitágoras' });
  const geoDeep = TV.renderDeepVisuals({ id: 'geo-1', title: 'Teorema de Pitágoras' });

  for (const [label, html] of [['geo-1 hero', geoHero], ['geo-1 deep', geoDeep]]) {
    assert.match(html, /class="theory-visual-actions"/, `${label}: debe agrupar botones en .theory-visual-actions`);
    assert.match(html, /class="[^"]*theory-visual-zoom-btn[^"]*"[^>]*data-zoom-visual="true"/, `${label}: debe incluir botón 🔍 Ampliar con data-zoom-visual="true"`);
    assert.match(html, /<div\b[^>]*class="theory-visual-svg-wrap"[^>]*data-zoom-visual="true"/, `${label}: el contenedor SVG debe abrir el lightbox al tocarlo`);
  }

  const topicTheoryCode = fs.readFileSync(
    path.join(ROOT_DIR, 'js', 'views', 'topic-theory.js'),
    'utf8'
  );
  assert.match(topicTheoryCode, /theory-visual-lightbox/, 'topic-theory.js debe crear dinámicamente #theory-visual-lightbox');
  assert.match(topicTheoryCode, /openVisualLightbox/, 'topic-theory.js debe implementar y exponer openVisualLightbox');
  assert.match(topicTheoryCode, /closeVisualLightbox/, 'topic-theory.js debe implementar y exponer closeVisualLightbox');
  assert.match(topicTheoryCode, /data-zoom-visual="true"/, 'topic-theory.js debe escuchar eventos de [data-zoom-visual="true"]');
  assert.match(topicTheoryCode, /ev\.key === 'Escape'/, 'el lightbox debe cerrarse con la tecla Escape');
});

test('Lightbox #theory-visual-lightbox: bloquea el scroll de fondo y restaura la posición exacta al cerrar', () => {
  const topicTheoryCode = fs.readFileSync(
    path.join(ROOT_DIR, 'js', 'views', 'topic-theory.js'),
    'utf8'
  );
  const studyFlowCss = fs.readFileSync(
    path.join(ROOT_DIR, 'css', 'study-flow.css'),
    'utf8'
  );

  // Clases y bloqueo de scroll en topic-theory.js
  assert.match(topicTheoryCode, /tv-lightbox-locked/, 'topic-theory.js debe aplicar la clase tv-lightbox-locked en html');
  assert.match(topicTheoryCode, /tv-lightbox-open/, 'topic-theory.js debe aplicar la clase tv-lightbox-open en body');
  assert.match(topicTheoryCode, /has-open-overlay/, 'topic-theory.js debe sincronizar la clase has-open-overlay');
  assert.match(topicTheoryCode, /document\.body\.style\.top\s*=\s*`-\$\{activeLightboxSavedScrollY\}px`/, 'debe congelar body.style.top con el scrollY capturado');
  assert.match(topicTheoryCode, /window\.scrollTo\(\{\s*top:\s*savedScrollY,\s*behavior:\s*'auto'\s*\}\)/, 'debe restaurar exactamente savedScrollY al cerrar el lightbox');
  assert.match(topicTheoryCode, /addEventListener\('touchmove'[\s\S]{0,80}passive:\s*false/, 'debe adjuntar touchmove no pasivo para impedir scroll del fondo');
  assert.match(topicTheoryCode, /addEventListener\('wheel'[\s\S]{0,80}passive:\s*false/, 'debe adjuntar wheel no pasivo para impedir scroll-chaining del fondo');
  assert.match(topicTheoryCode, /ev\.target === ev\.currentTarget && ev\.cancelable/, 'solo debe bloquear touchmove/wheel sobre el backdrop exterior, nunca dentro de .tv-lightbox-stage');
  assert.match(topicTheoryCode, /ev\.pointerType !== 'mouse'/, 'el arrastre con puntero debe ser exclusivo para mouse para preservar el scroll táctil nativo');

  // Reglas CSS de bloqueo de fondo y contención del escenario en css/study-flow.css
  assert.match(studyFlowCss, /html\.tv-lightbox-locked\s*\{[^}]*overflow:\s*hidden\s*!important/, 'study-flow.css debe bloquear overflow en html.tv-lightbox-locked');
  assert.match(studyFlowCss, /body\.tv-lightbox-open\s*\{[^}]*position:\s*fixed\s*!important/, 'study-flow.css debe fijar body.tv-lightbox-open para iOS/Android/Desktop');
  const bodyLockRule = studyFlowCss.match(/body\.tv-lightbox-open\s*\{[^}]*\}/);
  assert.ok(bodyLockRule, 'debe existir regla body.tv-lightbox-open en study-flow.css');
  assert.doesNotMatch(bodyLockRule[0], /touch-action:\s*none/, 'body.tv-lightbox-open NO debe usar touch-action: none para no bloquear el pan táctil en móviles');
  assert.match(studyFlowCss, /\.tv-lightbox-stage\s*\{[^}]*display:\s*block/, 'study-flow.css debe usar display: block en .tv-lightbox-stage para evitar recorte izquierdo al hacer zoom');
  assert.match(studyFlowCss, /\.tv-lightbox-stage\s*\{[^}]*overscroll-behavior:\s*contain/, 'study-flow.css debe aislar el overscroll dentro de .tv-lightbox-stage');
  assert.match(studyFlowCss, /\.tv-lightbox-stage\s*\{[^}]*touch-action:\s*pan-x pan-y pinch-zoom/, 'study-flow.css debe permitir pan y pinch-zoom nativo dentro de .tv-lightbox-stage');
  assert.match(studyFlowCss, /\.tv-lightbox-stage\.is-dragging\s*\{[^}]*cursor:\s*grabbing/, 'study-flow.css debe incluir estado visual .tv-lightbox-stage.is-dragging');
  assert.match(studyFlowCss, /\.tv-lightbox-stage\.is-pinching\s+\.tv-lightbox-canvas\s*\{[^}]*transition:\s*none/, 'study-flow.css debe desactivar transición de ancho durante el pellizco para 60fps');

  // Soporte nativo de pinch-to-zoom con 2 dedos y texto de ayuda actualizado
  assert.match(topicTheoryCode, /stage\.addEventListener\('touchstart'/, 'topic-theory.js debe escuchar touchstart en .tv-lightbox-stage para pinch-to-zoom');
  assert.match(topicTheoryCode, /ev\.touches\.length !== 2/, 'pinch-to-zoom solo debe activarse con exactamente 2 dedos, dejando 1 dedo 100% nativo');
  assert.match(topicTheoryCode, /Math\.hypot\(dx,\s*dy\)/, 'pinch-to-zoom debe calcular la distancia entre dedos con Math.hypot');
  assert.match(topicTheoryCode, /Math\.min\(300,/, 'pinch-to-zoom y zoom manual deben permitir hasta 300%');
  assert.match(topicTheoryCode, /stage\.addEventListener\('touchend'/, 'topic-theory.js debe limpiar el estado de pinch en touchend');
  assert.match(topicTheoryCode, /pellizca con dos dedos para hacer zoom/, 'la pista del pie debe informar sobre el gesto de pellizco con dos dedos');

  // Whitelist global de scroll táctil en js/app.js y css/layout.css
  const appCode = fs.readFileSync(path.join(ROOT_DIR, 'js', 'app.js'), 'utf8');
  const layoutCss = fs.readFileSync(path.join(ROOT_DIR, 'css', 'layout.css'), 'utf8');
  assert.match(appCode, /\.tv-lightbox-stage/, 'js/app.js debe incluir .tv-lightbox-stage en la whitelist de touchmove');
  assert.match(appCode, /\.study-plan-window/, 'js/app.js debe incluir .study-plan-window en la whitelist de touchmove');
  assert.match(appCode, /\.matetic-ia-window/, 'js/app.js debe incluir .matetic-ia-window en la whitelist de touchmove');
  assert.match(layoutCss, /\.tv-lightbox-stage\s*\{[^}]*touch-action:\s*pan-x pan-y pinch-zoom\s*!important/, 'layout.css debe garantizar pan y pinch-zoom en .tv-lightbox-stage');
  assert.match(layoutCss, /\.study-plan-window,\s*\.matetic-ia-window\s*\{[^}]*touch-action:\s*pan-y\s*!important/, 'layout.css debe garantizar scroll táctil vertical en .study-plan-window y .matetic-ia-window');
});

test('Regresión v4.1: mapas de métodos sin LaTeX roto, Lightbox conserva HTML KaTeX y Splash ∫π configurado', () => {
  const ns = loadTheoryVisualsEnv();
  const TV = ns.TheoryVisuals;
  for (const subj of ns.Curriculum) {
    for (const topic of subj.topics) {
      const visuals = TV.getTopicVisuals(topic, subj);
      for (const fig of [visuals.hero, ...(visuals.deep || [])]) {
        assert.doesNotMatch(fig.svg, /_c\^d|\|a\|\{6\}|f_\{sup/, `${fig.id}: no debe contener LaTeX crudo roto en SVG`);
      }
    }
  }

  const topicTheoryCode = fs.readFileSync(path.join(ROOT_DIR, 'js', 'views', 'topic-theory.js'), 'utf8');
  assert.match(topicTheoryCode, /mTitle\.innerHTML\s*=\s*titleEl/, 'openVisualLightbox debe copiar innerHTML del título para conservar KaTeX');
  assert.match(topicTheoryCode, /mCaption\.innerHTML\s*=\s*captionEl/, 'openVisualLightbox debe copiar innerHTML de la leyenda para conservar KaTeX');

  const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
  assert.match(html, /id="app-splash"/, 'index.html debe incluir #app-splash');
  assert.match(html, /css\/splash\.css/, 'index.html debe cargar css/splash.css');
  assert.match(html, /js\/splash\.js/, 'index.html debe cargar js/splash.js');
  assert.ok(fs.existsSync(path.join(ROOT_DIR, 'css', 'splash.css')));
  assert.ok(fs.existsSync(path.join(ROOT_DIR, 'js', 'splash.js')));

  const stylesXml = fs.readFileSync(path.join(ROOT_DIR, 'android', 'app', 'src', 'main', 'res', 'values', 'styles.xml'), 'utf8');
  const colorsXml = fs.readFileSync(path.join(ROOT_DIR, 'android', 'app', 'src', 'main', 'res', 'values', 'colors.xml'), 'utf8');
  assert.match(colorsXml, /#15284E/i, 'colors.xml debe definir el fondo #15284E');
  assert.match(stylesXml, /windowSplashScreenBackground/, 'styles.xml debe configurar windowSplashScreenBackground');
  assert.match(html, /splash-logo-integral/, 'index.html debe incluir la integral del nuevo splash');
  assert.match(html, /splash-logo-pi/, 'index.html debe incluir pi del nuevo splash');
  assert.match(html, /splash-logo-sparkle/, 'index.html debe incluir el destello del nuevo splash');
});



