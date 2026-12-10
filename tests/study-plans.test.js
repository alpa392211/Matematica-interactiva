'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');

function loadStudyPlansEnv({ storageData = {} } = {}) {
  const store = { ...storageData };
  const classSet = new Set();

  const localStorage = {
    getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem(k, v) { store[k] = String(v); },
    removeItem(k) { delete store[k]; }
  };

  const documentElement = {
    classList: {
      add(...cls) { cls.forEach((c) => classSet.add(c)); },
      remove(...cls) { cls.forEach((c) => classSet.delete(c)); },
      contains(c) { return classSet.has(c); },
      toggle(c, force) {
        if (force === undefined) {
          if (classSet.has(c)) { classSet.delete(c); return false; }
          classSet.add(c); return true;
        }
        if (force) { classSet.add(c); return true; }
        classSet.delete(c); return false;
      }
    }
  };

  const sandbox = {
    console,
    Math,
    Date,
    Set,
    Map,
    localStorage,
    document: {
      documentElement,
      getElementById: () => null
    },
    window: null
  };
  sandbox.window = sandbox;

  const loadScript = (relPath) => {
    const code = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
    vm.runInNewContext(code, sandbox, { filename: relPath });
  };

  loadScript('js/engine/haptics.js');
  loadScript('js/engine/study-plans.js');
  loadScript('js/data/curriculum-registry.js');

  const topicsDir = path.join(ROOT, 'js', 'data', 'topics');
  const topicFiles = fs.readdirSync(topicsDir).filter((f) => f.endsWith('.js')).sort();
  for (const file of topicFiles) {
    loadScript(path.join('js', 'data', 'topics', file));
  }

  return {
    ns: sandbox.MatInteractiva,
    StudyPlans: sandbox.MatInteractiva.StudyPlans,
    Preferences: sandbox.MatInteractiva.Preferences,
    Curriculum: sandbox.MatInteractiva.Curriculum,
    classSet,
    store
  };
}

test('StudyPlans: los 3 planes y 4 modos de índice cumplen el contrato público y referencian IDs reales del currículo', () => {
  const { StudyPlans, Curriculum } = loadStudyPlansEnv();

  assert.equal(Curriculum.length, 13, 'El currículo real debe tener 13 materias');
  const totalTopics = Curriculum.reduce((sum, s) => sum + s.topics.length, 0);
  assert.equal(totalTopics, 54, 'El currículo real debe tener 54 temas');

  // 3 planes definidos con campos completos
  assert.equal(StudyPlans.PLANS.length, 3);
  for (const id of ['basico', 'medio', 'avanzado']) {
    const plan = StudyPlans.getPlanById(id);
    assert.ok(plan, `Debe existir el plan ${id}`);
    assert.equal(StudyPlans.PLANS[id], plan, `PLANS.${id} debe coincidir con getPlanById('${id}')`);
    for (const field of ['id', 'name', 'shortName', 'badge', 'icon', 'tagline', 'description', 'highlights']) {
      assert.ok(plan[field], `El plan ${id} debe incluir ${field}`);
    }
    assert.ok(Array.isArray(plan.highlights) && plan.highlights.length >= 3);
  }
  assert.equal(StudyPlans.getPlanById('inexistente'), null);

  // 4 modos de índice definidos
  assert.equal(StudyPlans.INDEX_MODES.length, 4);
  for (const modeId of ['path', 'modules', 'tree', 'compact']) {
    const mode = StudyPlans.INDEX_MODES.find((m) => m.id === modeId);
    assert.ok(mode, `Debe existir el modo de índice ${modeId}`);
    assert.ok(mode.label && mode.icon && mode.description);
  }

  // Verificar que cada subjectId y topicId de cada plan existe en ns.Curriculum
  const curriculumMap = new Map(Curriculum.map((s) => [s.id, new Set(s.topics.map((t) => t.id))]));
  for (const plan of StudyPlans.PLANS) {
    for (const [subjId, topicSpec] of Object.entries(plan.subjects)) {
      assert.ok(curriculumMap.has(subjId), `Plan ${plan.id}: materia desconocida "${subjId}"`);
      if (Array.isArray(topicSpec)) {
        const validTopics = curriculumMap.get(subjId);
        for (const topicId of topicSpec) {
          assert.ok(validTopics.has(topicId), `Plan ${plan.id}: tema desconocido "${topicId}" en "${subjId}"`);
        }
      }
    }
  }
});

test('StudyPlans: progresión estricta basico < medio < avanzado y cobertura 13/54 en avanzado', () => {
  const { StudyPlans, Curriculum } = loadStudyPlansEnv();

  const statsBasico = StudyPlans.getPlanStats('basico', Curriculum);
  const statsMedio = StudyPlans.getPlanStats('medio', Curriculum);
  const statsAvanzado = StudyPlans.getPlanStats('avanzado', Curriculum);

  assert.equal(statsBasico.subjectCount, 8, 'Plan Básico debe incluir 8 materias');
  assert.equal(statsBasico.topicCount, 23, 'Plan Básico debe incluir 23 temas');

  assert.equal(statsMedio.subjectCount, 11, 'Plan Medio debe incluir 11 materias');
  assert.equal(statsMedio.topicCount, 41, 'Plan Medio debe incluir 41 temas');

  assert.equal(statsAvanzado.subjectCount, 13, 'Plan Avanzado debe incluir 13 materias');
  assert.equal(statsAvanzado.topicCount, 54, 'Plan Avanzado debe incluir 54 temas');

  assert.ok(statsBasico.subjectCount < statsMedio.subjectCount);
  assert.ok(statsMedio.subjectCount < statsAvanzado.subjectCount);
  assert.ok(statsBasico.topicCount < statsMedio.topicCount);
  assert.ok(statsMedio.topicCount < statsAvanzado.topicCount);

  // Todo tema de basico está en medio, y todo tema de medio está en avanzado
  for (const subj of Curriculum) {
    for (const topic of subj.topics) {
      if (StudyPlans.isTopicInPlan(subj.id, topic.id, 'basico')) {
        assert.equal(
          StudyPlans.isTopicInPlan(subj.id, topic.id, 'medio'),
          true,
          `Tema ${topic.id} de Básico debe estar incluido en Medio`
        );
      }
      if (StudyPlans.isTopicInPlan(subj.id, topic.id, 'medio')) {
        assert.equal(
          StudyPlans.isTopicInPlan(subj.id, topic.id, 'avanzado'),
          true,
          `Tema ${topic.id} de Medio debe estar incluido en Avanzado`
        );
      }
    }
  }

  // filterSubjects no muta ns.Curriculum
  const originalDerivadasLen = Curriculum.find((s) => s.id === 'derivadas').topics.length;
  const filteredBasico = StudyPlans.filterSubjects(Curriculum, 'basico');
  assert.equal(filteredBasico.length, 8);
  assert.equal(filteredBasico.find((s) => s.id === 'derivadas').topics.length, 3);
  assert.equal(Curriculum.find((s) => s.id === 'derivadas').topics.length, originalDerivadasLen);
});

test('StudyPlans: setActivePlan, hasChosenPlan, indexMode y compactButtons funcionan y persisten', () => {
  const env1 = loadStudyPlansEnv();
  const { StudyPlans, Preferences, classSet } = env1;

  // Valores por defecto
  assert.equal(StudyPlans.getActivePlanId(), 'avanzado');
  assert.equal(StudyPlans.hasChosenPlan(), false);
  assert.equal(StudyPlans.getIndexMode(), 'path');
  assert.equal(Preferences.getPreferences().compactButtons, false);
  assert.equal(classSet.has('compact-buttons'), false);

  // Cambiar plan y modo de índice
  StudyPlans.setActivePlan('basico');
  assert.equal(StudyPlans.getActivePlanId(), 'basico');
  assert.equal(StudyPlans.getActivePlan().id, 'basico');
  assert.equal(StudyPlans.hasChosenPlan(), true);

  StudyPlans.setIndexMode('tree');
  assert.equal(StudyPlans.getIndexMode(), 'tree');

  // Valores inválidos se ignoran de forma segura
  StudyPlans.setActivePlan('plan-falso');
  assert.equal(StudyPlans.getActivePlanId(), 'basico');
  StudyPlans.setIndexMode('modo-falso');
  assert.equal(StudyPlans.getIndexMode(), 'tree');

  // Activar y desactivar botones compactos
  Preferences.setPreference('compactButtons', true);
  assert.equal(Preferences.getPreferences().compactButtons, true);
  assert.equal(classSet.has('compact-buttons'), true);

  // Simular recarga de la app con mismo localStorage
  const env2 = loadStudyPlansEnv({ storageData: { ...env1.store } });
  assert.equal(env2.StudyPlans.getActivePlanId(), 'basico');
  assert.equal(env2.StudyPlans.hasChosenPlan(), true);
  assert.equal(env2.StudyPlans.getIndexMode(), 'tree');
  assert.equal(env2.Preferences.getPreferences().compactButtons, true);
  assert.equal(env2.classSet.has('compact-buttons'), true, 'compact-buttons debe aplicarse automáticamente al iniciar');

  env2.Preferences.setPreference('compactButtons', false);
  assert.equal(env2.classSet.has('compact-buttons'), false);
});

test('StudyPlans: cableado correcto en index.html', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.match(html, /<script defer src="js\/engine\/haptics\.js"><\/script>\s*<script defer src="js\/engine\/study-plans\.js"><\/script>/);
  assert.match(html, /id="btn-toggle-compact-buttons"[\s\S]{0,260}class="pref-switch-pill"/);
  assert.match(html, /id="settings-compact-buttons-note"/);
  assert.match(html, /id="settings-study-plan-pills"/);
  assert.match(html, /data-settings-plan="basico"/);
  assert.match(html, /data-settings-plan="medio"/);
  assert.match(html, /data-settings-plan="avanzado"/);
  assert.match(html, /id="btn-open-study-plan-modal-settings"/);
});
