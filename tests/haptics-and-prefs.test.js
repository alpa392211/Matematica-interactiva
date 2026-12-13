'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadHapticsEnv({ hasVibrate = true, coarse = true, reducedMotion = false, storageData = {} } = {}) {
  const vibratedCalls = [];
  const store = { ...storageData };

  const localStorage = {
    getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem(k, v) { store[k] = String(v); },
    removeItem(k) { delete store[k]; }
  };

  const sandbox = {
    console,
    navigator: hasVibrate
      ? {
          vibrate(pattern) {
            vibratedCalls.push(pattern);
            return true;
          }
        }
      : {},
    window: null,
    matchMedia(query) {
      if (query.includes('pointer: coarse')) return { matches: coarse };
      if (query.includes('prefers-reduced-motion')) return { matches: reducedMotion };
      return { matches: false };
    },
    localStorage
  };
  sandbox.window = sandbox;

  const code = fs.readFileSync(path.join(__dirname, '..', 'js', 'engine', 'haptics.js'), 'utf8');
  vm.runInNewContext(code, sandbox);

  return {
    Haptics: sandbox.MatInteractiva.Haptics,
    Preferences: sandbox.MatInteractiva.Preferences,
    vibratedCalls,
    store
  };
}

test('Fase 7: Haptics detecta soporte y nunca lanza errores sin navigator.vibrate', () => {
  const envUnsupported = loadHapticsEnv({ hasVibrate: false, coarse: true, reducedMotion: false });
  assert.equal(envUnsupported.Haptics.isSupported(), false);
  assert.equal(envUnsupported.Haptics.canVibrate(), false);
  assert.doesNotThrow(() => {
    assert.equal(envUnsupported.Haptics.light(), false);
    assert.equal(envUnsupported.Haptics.confirm(), false);
    assert.equal(envUnsupported.Haptics.correct(), false);
    assert.equal(envUnsupported.Haptics.incorrect(), false);
    assert.equal(envUnsupported.Haptics.achievement(), false);
  });
});

test('Fase 7: Haptics respeta pointer: coarse, prefers-reduced-motion y patrones diferenciados', () => {
  const desktop = loadHapticsEnv({ hasVibrate: true, coarse: false, reducedMotion: false });
  assert.equal(desktop.Haptics.canVibrate(), false);
  assert.equal(desktop.Haptics.light(), false);

  const reduced = loadHapticsEnv({ hasVibrate: true, coarse: true, reducedMotion: true });
  assert.equal(reduced.Haptics.canVibrate(), false);
  assert.equal(reduced.Haptics.correct(), false);

  const mobile = loadHapticsEnv({ hasVibrate: true, coarse: true, reducedMotion: false });
  assert.equal(mobile.Haptics.canVibrate(), true);
  assert.equal(mobile.Haptics.light(), true);
  assert.equal(mobile.Haptics.confirm(), true);
  assert.equal(mobile.Haptics.correct(), true);
  assert.equal(mobile.Haptics.incorrect(), true);
  assert.equal(mobile.Haptics.achievement(), true);
  assert.equal(mobile.vibratedCalls.length, 5);
  assert.ok(mobile.vibratedCalls[0] >= 5 && mobile.vibratedCalls[0] <= 12);
  assert.ok(mobile.vibratedCalls[1] >= 15 && mobile.vibratedCalls[1] <= 30);
  assert.ok(Array.isArray(mobile.vibratedCalls[2]));
  assert.ok(Array.isArray(mobile.vibratedCalls[3]));
  assert.notDeepEqual(mobile.vibratedCalls[2], mobile.vibratedCalls[3]);
});

test('Fase 7 y 17: Preferencias nuevas usan una clave separada, toleran formatos antiguos y se restablecen sin tocar el progreso', () => {
  const mobile = loadHapticsEnv({
    hasVibrate: true,
    coarse: true,
    reducedMotion: false,
    storageData: {
      matematica_interactiva_preferencias_v1: JSON.stringify({ hapticsEnabled: false, ambientBgEnabled: true }),
      matematica_interactiva_progreso_v1: JSON.stringify({ xp: 120, solvedExercises: { 'arit-1-ex1': true } })
    }
  });
  assert.equal(mobile.Preferences.STORAGE_KEY, 'matematica_interactiva_preferencias_v1');

  // Tolerar preferencias antiguas sin los campos nuevos
  const loadedOld = mobile.Preferences.getPreferences();
  assert.equal(loadedOld.hapticsEnabled, false);
  assert.equal(loadedOld.ambientBgEnabled, true);
  assert.equal(loadedOld.showThemeButton, true);
  assert.equal(loadedOld.floatingAiButton, true);
  assert.equal(loadedOld.lastSeenVersion, '');
  assert.equal(loadedOld.graphGestureHintSeen, false);

  assert.equal(mobile.Haptics.canVibrate(), false);
  mobile.Preferences.setPreference('showThemeButton', false);
  mobile.Preferences.setPreference('floatingAiButton', false);
  mobile.Preferences.setPreference('lastSeenVersion', '1.2.3');
  const updated = mobile.Preferences.getPreferences();
  assert.equal(updated.showThemeButton, false);
  assert.equal(updated.floatingAiButton, false);
  assert.equal(updated.lastSeenVersion, '1.2.3');

  // Restablecer preferencias conserva lastSeenVersion (por defecto) y jamás toca el progreso
  const reset = mobile.Preferences.resetPreferences();
  assert.equal(reset.hapticsEnabled, true);
  assert.equal(reset.ambientBgEnabled, true);
  assert.equal(reset.showThemeButton, true);
  assert.equal(reset.floatingAiButton, true);
  assert.equal(reset.graphGestureHintSeen, false);
  assert.equal(reset.lastSeenVersion, '1.2.3');
  assert.equal(
    JSON.parse(mobile.store['matematica_interactiva_progreso_v1']).xp,
    120,
    'El progreso nunca debe modificarse al cambiar o restablecer preferencias'
  );
});

test('Fase 8: AmbientBackground respeta límites de partículas, opacidad baja y paletas por tema', () => {
  const sandbox = {
    console,
    Math,
    window: { matchMedia: () => ({ matches: false }) }
  };
  const code = fs.readFileSync(path.join(__dirname, '..', 'js', 'engine', 'ambient-bg.js'), 'utf8');
  vm.runInNewContext(code, sandbox);
  const bg = sandbox.window.MatInteractiva.AmbientBackground;

  const mobileCount = bg.getTargetCount(390);
  const desktopCount = bg.getTargetCount(1280);
  assert.ok(mobileCount <= 16, `Móvil debe tener <= 16 partículas, recibió ${mobileCount}`);
  assert.ok(desktopCount <= 30, `Escritorio debe tener <= 30 partículas, recibió ${desktopCount}`);

  const particles = bg.createParticles(1280, 800, () => 0.5);
  assert.equal(particles.length, desktopCount);
  for (const p of particles) {
    assert.ok(p.alpha >= 0.05 && p.alpha <= 0.14, `Opacidad fuera de rango sutil: ${p.alpha}`);
  }

  const beforeY = particles[0].y;
  bg.stepParticles(particles, 1280, 800, 0.05);
  assert.ok(particles[0].y < beforeY, 'Las partículas deben flotar suavemente hacia arriba');

  assert.notDeepEqual(bg.getThemePalette('light'), bg.getThemePalette('dark'));
});

test('v1.4.0: Preferences valida lightBgPreset/darkBgPreset y AmbientBackground ofrece 3 paletas por modo', () => {
  const { Preferences } = loadHapticsEnv();
  const initial = Preferences.getPreferences();
  assert.equal(initial.lightBgPreset, 'cristal');
  assert.equal(initial.darkBgPreset, 'cosmos');

  Preferences.setPreference('lightBgPreset', 'esmeralda');
  Preferences.setPreference('darkBgPreset', 'abismo');
  let updated = Preferences.getPreferences();
  assert.equal(updated.lightBgPreset, 'esmeralda');
  assert.equal(updated.darkBgPreset, 'abismo');

  // Valores desconocidos deben normalizarse al respaldo seguro
  Preferences.setPreference('lightBgPreset', 'no-existe');
  Preferences.setPreference('darkBgPreset', 'invalido');
  updated = Preferences.getPreferences();
  assert.equal(updated.lightBgPreset, 'cristal');
  assert.equal(updated.darkBgPreset, 'cosmos');

  const sandbox = {
    console,
    Math,
    window: { matchMedia: () => ({ matches: false }) }
  };
  const code = fs.readFileSync(path.join(__dirname, '..', 'js', 'engine', 'ambient-bg.js'), 'utf8');
  vm.runInNewContext(code, sandbox);
  const bg = sandbox.window.MatInteractiva.AmbientBackground;

  const pCristal = bg.getThemePalette('light', 'cristal');
  const pEsmeralda = bg.getThemePalette('light', 'esmeralda');
  const pAurora = bg.getThemePalette('light', 'aurora');
  assert.notDeepEqual(pCristal, pEsmeralda);
  assert.notDeepEqual(pCristal, pAurora);
  assert.notDeepEqual(pEsmeralda, pAurora);

  const dCosmos = bg.getThemePalette('dark', 'cosmos');
  const dAbismo = bg.getThemePalette('dark', 'abismo');
  const dNebulosa = bg.getThemePalette('dark', 'nebulosa');
  assert.notDeepEqual(dCosmos, dAbismo);
  assert.notDeepEqual(dCosmos, dNebulosa);
  assert.notDeepEqual(dAbismo, dNebulosa);
});

test('Datos, salida de app, códigos de desarrollador (06092109 / 23410908) y ajustes UI móviles', () => {
  const storageCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'engine', 'storage.js'), 'utf8');
  const mem = new Map();
  const sandbox = {
    console,
    Math,
    Date,
    localStorage: {
      getItem: (k) => (mem.has(k) ? mem.get(k) : null),
      setItem: (k, v) => mem.set(k, String(v)),
      removeItem: (k) => mem.delete(k)
    },
    window: null
  };
  sandbox.window = sandbox;
  vm.runInNewContext(storageCode, sandbox);
  const Storage = sandbox.window.MatInteractiva.Storage;

  const mockCurriculum = [
    {
      id: 'm1',
      name: 'Materia 1',
      topics: [
        {
          id: 't1',
          title: 'Tema 1',
          quiz: [{}, {}],
          exercises: [{ id: 'e1', level: 'basico' }, { id: 'e2', level: 'intermedio' }]
        },
        {
          id: 't2',
          title: 'Tema 2',
          quiz: [{}, {}],
          exercises: [{ id: 'e3', level: 'avanzado' }, { id: 'e4', level: 'basico' }]
        }
      ]
    }
  ];

  const domainResults = new Set();
  for (let i = 0; i < 20; i++) {
    const prevXp = Storage.getState().xp;
    const boosted = Storage.applyDeveloperBoost(mockCurriculum);
    assert.ok(boosted.xp > prevXp, 'applyDeveloperBoost debe incrementar la XP');
    assert.ok(boosted.streakDays >= 1 && boosted.streakDays <= 47, `La racha (${boosted.streakDays}) nunca debe superar 47 días`);
    assert.ok(boosted.globalPercentage >= 0 && boosted.globalPercentage <= 100);
    domainResults.add(boosted.globalPercentage);
  }
  assert.ok(domainResults.size >= 2, 'applyDeveloperBoost debe variar aleatoriamente el dominio global');

  Storage.resetAllProgress();
  assert.equal(Storage.getState().xp, 0);
  assert.equal(Storage.getState().streakDays, 1);

  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const appCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'app.js'), 'utf8');
  const versionCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'version.js'), 'utf8');
  const toolsCss = fs.readFileSync(path.join(__dirname, '..', 'css', 'tools.css'), 'utf8');
  const componentsCss = fs.readFileSync(path.join(__dirname, '..', 'css', 'components.css'), 'utf8');

  assert.match(html, /id="btn-floating-open-sidebar"/);
  assert.match(html, /id="btn-floating-open-quick-calc"/);
  assert.match(html, /id="btn-wipe-all-data"/);
  assert.doesNotMatch(html, /id="btn-exit-app"/);
  assert.doesNotMatch(html, /id="app-exited-overlay"/);
  assert.match(html, /id="app-confirm-modal"/);
  assert.match(html, /id="settings-dev-details"/);
  assert.match(html, /Códigos de desarrollador/);
  assert.doesNotMatch(html, /id="btn-whats-new-more"/);
  assert.doesNotMatch(versionCode, /06092109|23410908|c[óo]digos de desarrollador/i);
  assert.match(appCode, /06092109/);
  assert.match(appCode, /23410908/);
  assert.match(appCode, /devOldNoticesUnlocked/);
  assert.match(appCode, /htmlEl\.style\.scrollBehavior = 'auto'/);
  assert.match(toolsCss, /\.quick-modal-header\s*\{[^}]*background:\s*transparent/);
  assert.match(componentsCss, /\.whats-new-modal-window\s*\{[^}]*overflow-x:\s*hidden/);
  assert.match(componentsCss, /\.whats-new-items-grid\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)/);
});

test('Sounds: evita doble sonido tras clic (recorrido guiado) y asigna sonidos distintos por tipo de control', () => {
  const soundsCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'engine', 'sounds.js'), 'utf8');
  let startedOscs = 0;
  class FakeAudioContext {
    constructor() { this.state = 'running'; this.currentTime = 0; this.sampleRate = 44100; this.destination = {}; }
    resume() {}
    createBuffer(ch, len) { return { sampleRate: 44100, getChannelData: () => new Float32Array(len) }; }
    createBufferSource() { return { buffer: null, connect() {}, start() {}, stop() {} }; }
    createBiquadFilter() { return { type: '', frequency: { setValueAtTime() {} }, Q: { value: 0 }, connect() {} }; }
    createGain() { return { gain: { setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} }; }
    createOscillator() {
      return {
        type: '',
        frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
        connect() {},
        start() { startedOscs += 1; },
        stop() {}
      };
    }
  }
  const sandbox = { console, Math, Date, Float32Array, window: null };
  sandbox.window = sandbox;
  sandbox.window.AudioContext = FakeAudioContext;
  vm.runInNewContext(soundsCode, sandbox);
  const Sounds = sandbox.window.MatInteractiva.Sounds;

  // Antiduplicado: después de tourNext, confirm y light en <120ms no deben volver a sonar
  assert.equal(Sounds.play('tourNext', 1000), true);
  const afterFirst = startedOscs;
  assert.equal(Sounds.play('confirm', 1010), false);
  assert.equal(Sounds.play('light', 1020), false);
  assert.equal(startedOscs, afterFirst, 'confirm/light no deben sonar doble tras un clic de UI');

  // Tras >120ms sí vuelve a sonar
  assert.equal(Sounds.play('confirm', 1200), true);

  // Clasificación con sonidos distintos para botones semejantes
  const mkEl = ({ id = '', cls = [], attrs = {}, tag = 'BUTTON', text = '' } = {}) => ({
    id,
    tagName: tag,
    textContent: text,
    disabled: false,
    matches: () => true,
    classList: { contains: (c) => cls.includes(c) },
    getAttribute: (a) => (a in attrs ? attrs[a] : null),
    hasAttribute: (a) => a in attrs
  });

  const classified = [
    Sounds.classifyControl(mkEl({ id: 'btn-open-settings', cls: ['sidebar-settings-btn'] })),
    Sounds.classifyControl(mkEl({ id: 'btn-open-report', cls: ['sidebar-report-btn'] })),
    Sounds.classifyControl(mkEl({ id: 'btn-kofi-support', cls: ['kofi-support-btn'] })),
    Sounds.classifyControl(mkEl({ id: 'btn-open-sidebar', cls: ['mobile-menu-btn'] })),
    Sounds.classifyControl(mkEl({ id: 'btn-open-quick-calc', cls: ['quick-tool-btn'] })),
    Sounds.classifyControl(mkEl({ id: 'btn-header-back', cls: ['header-back-btn'] })),
    Sounds.classifyControl(mkEl({ id: 'btn-theme-toggle' })),
    Sounds.classifyControl(mkEl({ cls: ['wt-next-btn'], text: 'Siguiente →' })),
    Sounds.classifyControl(mkEl({ cls: ['wt-prev-btn'], text: '← Anterior' })),
    Sounds.classifyControl(mkEl({ cls: ['topic-tab-btn'] })),
    Sounds.classifyControl(mkEl({ cls: ['nav-item'] })),
    Sounds.classifyControl(mkEl({ cls: ['btn-danger-outline'] })),
    Sounds.classifyControl(mkEl({ id: 'btn-topic-print-worksheet', text: 'Imprimir' })),
    Sounds.classifyControl(mkEl({ attrs: { 'data-font-choice': 'academica' } })),
    Sounds.classifyControl(mkEl({ attrs: { 'data-bg-light-choice': 'aurora' } }))
  ];

  assert.equal(new Set(classified).size, classified.length, 'Cada familia de botón debe tener un sonido propio distinto');
  // Botón final del recorrido guiado no debe superponerse con achievement
  assert.equal(Sounds.classifyControl(mkEl({ cls: ['wt-next-btn'], text: '¡Empezar a estudiar!' })), null);
});

test('Avisos de actualización (muteUpdateNotices) y recordatorio Ko-fi persisten entre recargas y tienen switches válidos', () => {
  const first = loadHapticsEnv();
  assert.equal(first.Preferences.getPreferences().muteUpdateNotices, false);
  assert.equal(first.Preferences.getPreferences().kofiReminderEnabled, true);
  assert.equal(first.Preferences.getPreferences().kofiReminderLastDate, '');

  // Silenciar avisos de actualización y verificar que persiste en localStorage
  first.Preferences.setPreference('muteUpdateNotices', true);
  assert.equal(first.Preferences.getPreferences().muteUpdateNotices, true);

  // Simular recarga completa de la app (nuevo entorno VM con mismo localStorage)
  const reloaded = loadHapticsEnv({ storageData: { ...first.store } });
  assert.equal(reloaded.Preferences.getPreferences().muteUpdateNotices, true, 'muteUpdateNotices debe persistir tras recargar');

  // Volver a activar desde Ajustes debe funcionar y persistir
  reloaded.Preferences.setPreference('muteUpdateNotices', false);
  const reloadedAgain = loadHapticsEnv({ storageData: { ...reloaded.store } });
  assert.equal(reloadedAgain.Preferences.getPreferences().muteUpdateNotices, false);

  // Preferencias del recordatorio diario Ko-fi
  reloadedAgain.Preferences.setPreference('kofiReminderEnabled', false);
  reloadedAgain.Preferences.setPreference('kofiReminderLastDate', '2026-12-10');
  const kofiReloaded = loadHapticsEnv({ storageData: { ...reloadedAgain.store } });
  assert.equal(kofiReloaded.Preferences.getPreferences().kofiReminderEnabled, false);
  assert.equal(kofiReloaded.Preferences.getPreferences().kofiReminderLastDate, '2026-12-10');

  // resetPreferences restaura booleanos por defecto y conserva kofiReminderLastDate salvo wipe total
  kofiReloaded.Preferences.setPreference('muteUpdateNotices', true);
  const afterReset = kofiReloaded.Preferences.resetPreferences();
  assert.equal(afterReset.muteUpdateNotices, false);
  assert.equal(afterReset.kofiReminderEnabled, true);
  assert.equal(afterReset.kofiReminderLastDate, '2026-12-10');
  const afterFullReset = kofiReloaded.Preferences.resetPreferences({ includeUpdateNotice: true });
  assert.equal(afterFullReset.kofiReminderLastDate, '');

  // Verificar que los interruptores en index.html usan .pref-switch-pill (no .pref-switch-track inexistente)
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.doesNotMatch(html, /pref-switch-track/, 'No debe existir .pref-switch-track sin estilos en index.html');
  assert.match(html, /id="btn-toggle-update-notices"[\s\S]{0,220}class="pref-switch-pill"/);
  assert.match(html, /id="settings-update-notices-note"/);
  assert.match(html, /id="btn-toggle-kofi-reminder"[\s\S]{0,220}class="pref-switch-pill"/);
  assert.match(html, /id="settings-kofi-reminder-note"/);
});

test('Preferencias de Plan de Estudio, modo de índice y botones compactos persisten en matematica_interactiva_preferencias_v1', () => {
  const first = loadHapticsEnv();
  const defaults = first.Preferences.getPreferences();
  assert.equal(defaults.compactButtons, false);
  assert.equal(defaults.studyPlan, 'avanzado');
  assert.equal(defaults.studyPlanChosen, false);
  assert.equal(defaults.indexMode, 'path');

  first.Preferences.setPreference('compactButtons', true);
  first.Preferences.setPreference('studyPlan', 'medio');
  first.Preferences.setPreference('studyPlanChosen', true);
  first.Preferences.setPreference('indexMode', 'compact');

  const rawStored = JSON.parse(first.store['matematica_interactiva_preferencias_v1']);
  assert.equal(rawStored.compactButtons, true);
  assert.equal(rawStored.studyPlan, 'medio');
  assert.equal(rawStored.studyPlanChosen, true);
  assert.equal(rawStored.indexMode, 'compact');

  // Recarga completa con el mismo localStorage
  const reloaded = loadHapticsEnv({ storageData: { ...first.store } });
  const loaded = reloaded.Preferences.getPreferences();
  assert.equal(loaded.compactButtons, true);
  assert.equal(loaded.studyPlan, 'medio');
  assert.equal(loaded.studyPlanChosen, true);
  assert.equal(loaded.indexMode, 'compact');

  // Valores inválidos se normalizan a los valores por defecto seguros
  reloaded.Preferences.setPreference('studyPlan', 'desconocido');
  reloaded.Preferences.setPreference('indexMode', 'invalido');
  const normalized = reloaded.Preferences.getPreferences();
  assert.equal(normalized.studyPlan, 'avanzado');
  assert.equal(normalized.indexMode, 'path');

  // resetPreferences restaura compactButtons e indexMode y conserva el plan elegido salvo includeStudyPlan
  reloaded.Preferences.setPreference('studyPlan', 'basico');
  reloaded.Preferences.setPreference('studyPlanChosen', true);
  reloaded.Preferences.setPreference('compactButtons', true);
  reloaded.Preferences.setPreference('indexMode', 'modules');

  const afterReset = reloaded.Preferences.resetPreferences();
  assert.equal(afterReset.compactButtons, false);
  assert.equal(afterReset.indexMode, 'path');
  assert.equal(afterReset.studyPlan, 'basico');
  assert.equal(afterReset.studyPlanChosen, true);

  const afterFullReset = reloaded.Preferences.resetPreferences({ includeStudyPlan: true });
  assert.equal(afterFullReset.studyPlan, 'avanzado');
  assert.equal(afterFullReset.studyPlanChosen, false);

  // Verificar interruptor #btn-toggle-compact-buttons con .pref-switch-pill en index.html
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.match(html, /id="btn-toggle-compact-buttons"[\s\S]{0,260}class="pref-switch-pill"/);
  assert.match(html, /id="settings-compact-buttons-note"/);
});



