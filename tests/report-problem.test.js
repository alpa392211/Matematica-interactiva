'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT_DIR = path.resolve(__dirname, '..');

function loadReportModule() {
  const store = new Map();
  const localStorage = {
    getItem(k) { return store.has(k) ? store.get(k) : null; },
    setItem(k, v) { store.set(k, String(v)); },
    removeItem(k) { store.delete(k); }
  };

  const sandbox = {
    console, Math, Date, Number, String, Array, Object, RegExp, Error, JSON, Promise,
    localStorage,
    navigator: { onLine: true, userAgent: 'TestAgent/1.0' },
    location: { hash: '#tema/alg-1', pathname: '/' },
    innerWidth: 1280,
    innerHeight: 720,
    window: null,
    globalThis: null
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.window.MatInteractiva = {};
  const ctx = vm.createContext(sandbox);

  vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, 'js/version.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, 'js/tools/report-problem.js'), 'utf8'), ctx);

  return {
    api: sandbox.window.MatInteractiva.ReportProblem,
    store,
    sandbox
  };
}

test('ReportProblem: valida categorías, longitud mínima y máxima', () => {
  const { api } = loadReportModule();

  assert.equal(api.validateReport({ categoria: 'Invalida', mensaje: 'Texto suficientemente largo' }).valid, false);
  assert.equal(api.validateReport({ categoria: 'Error', mensaje: 'corto' }).valid, false);
  assert.equal(api.validateReport({ categoria: 'Error', mensaje: 'a'.repeat(2001) }).valid, false);
  assert.equal(api.validateReport({ categoria: 'Error', mensaje: 'El botón de ejemplo no abre.' }).valid, true);
  assert.equal(api.validateReport({ categoria: 'Contenido matemático incorrecto', mensaje: 'En derivadas falta un signo menos.' }).valid, true);
});

test('ReportProblem: honeypot relleno responde éxito silencioso sin llamar a fetch', async () => {
  const { api } = loadReportModule();
  let called = 0;
  const res = await api.submitReport(
    { categoria: 'Error', mensaje: 'Spam bot', website: 'https://spam.example' },
    { fetchImpl: async () => { called += 1; } }
  );

  assert.equal(res.ok, true);
  assert.equal(res.honeypot, true);
  assert.equal(called, 0);
  assert.equal(api.getPendingReports().length, 0);
});

test('ReportProblem: envía con mode no-cors y aplica cooldown de 60 s', async () => {
  const { api } = loadReportModule();
  const calls = [];
  const fakeFetch = async (url, init) => {
    calls.push({ url, init });
  };

  const t0 = 1_700_000_000_000;
  const first = await api.submitReport(
    { categoria: 'Sugerencia', mensaje: 'Agregar más ejercicios de integrales.' },
    { fetchImpl: fakeFetch, nowMs: t0 }
  );
  assert.equal(first.ok, true);
  assert.equal(first.queued, false);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, api.ENDPOINT);
  assert.equal(calls[0].init.method, 'POST');
  assert.equal(calls[0].init.mode, 'no-cors');

  const body = JSON.parse(calls[0].init.body);
  assert.equal(body.categoria, 'Sugerencia');
  assert.match(body.version, /^v\d+\.\d+\.\d+$/);
  assert.equal(body.pantalla, '1280x720');
  assert.equal(body.vista, '#tema/alg-1');

  // Cooldown activo 10 s después
  const second = await api.submitReport(
    { categoria: 'Error', mensaje: 'Otro mensaje enviado muy rápido.' },
    { fetchImpl: fakeFetch, nowMs: t0 + 10_000 }
  );
  assert.equal(second.ok, false);
  assert.equal(calls.length, 1);

  // Después de 61 s permite enviar de nuevo
  const third = await api.submitReport(
    { categoria: 'Error', mensaje: 'Otro mensaje enviado tras esperar.' },
    { fetchImpl: fakeFetch, nowMs: t0 + 61_000 }
  );
  assert.equal(third.ok, true);
  assert.equal(calls.length, 2);
});

test('ReportProblem: sin conexión guarda en cola local y reenvía al reconectar', async () => {
  const { api } = loadReportModule();
  let sentCount = 0;

  const resOffline = await api.submitReport(
    { categoria: 'Error', mensaje: 'Reporte escrito sin internet en modo PWA.' },
    { online: false, nowMs: 1_700_000_000_000 }
  );
  assert.equal(resOffline.ok, true);
  assert.equal(resOffline.queued, true);
  assert.equal(api.getPendingReports().length, 1);

  const flushed = await api.flushPendingReports({
    online: true,
    fetchImpl: async () => { sentCount += 1; }
  });
  assert.equal(flushed.sent, 1);
  assert.equal(flushed.remaining, 0);
  assert.equal(sentCount, 1);
  assert.equal(api.getPendingReports().length, 0);
});

test('ReportProblem: UI en index.html/app.js y ausencia de correo personal en archivos servidos', () => {
  const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
  const appJs = fs.readFileSync(path.join(ROOT_DIR, 'js/app.js'), 'utf8');
  const reportJs = fs.readFileSync(path.join(ROOT_DIR, 'js/tools/report-problem.js'), 'utf8');
  const css = fs.readFileSync(path.join(ROOT_DIR, 'css/components.css'), 'utf8');

  assert.match(html, /id="btn-open-report"/);
  assert.match(html, /id="report-problem-modal"/);
  assert.match(html, /id="report-problem-form"/);
  assert.match(html, /js\/tools\/report-problem\.js/);
  assert.match(appJs, /ReportProblem\?\.initUI/);

  // #btn-open-report debe estar dentro de #settings-modal y fuera de #app-sidebar
  const sidebarMatch = html.match(/<aside[^>]*id="app-sidebar"[\s\S]*?<\/aside>/);
  assert.ok(sidebarMatch, 'index.html debe contener #app-sidebar');
  assert.doesNotMatch(sidebarMatch[0], /id="btn-open-report"/, '#btn-open-report no debe estar en #app-sidebar');

  const settingsMatch = html.match(/id="settings-modal"[\s\S]*?id="whats-new-modal"/);
  assert.ok(settingsMatch, 'index.html debe contener #settings-modal');
  assert.match(settingsMatch[0], /id="btn-open-report"/, '#btn-open-report debe vivir dentro de #settings-modal');
  assert.match(settingsMatch[0], /id="btn-open-legal-settings"/, '#settings-modal debe conservar #btn-open-legal-settings');

  // Ningún archivo servido debe contener direcciones gmail o enlaces mailto
  for (const content of [html, appJs, reportJs, css]) {
    assert.doesNotMatch(content, /@gmail\.com/i, 'No debe exponerse ningún correo personal en el código servido');
    assert.doesNotMatch(content, /mailto:/i, 'No debe usarse mailto: en el formulario de reporte');
  }

  // Controles de silenciado y diseño renovado del aviso de actualización
  assert.match(html, /id="btn-toggle-mute-whats-new"/);
  assert.match(html, /id="btn-toggle-update-notices"/);
  assert.match(appJs, /muteUpdateNotices/);
  assert.match(css, /\.whats-new-hero/);
  assert.match(css, /\.whats-new-mute-btn/);
});
