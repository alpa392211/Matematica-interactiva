'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT_DIR = path.resolve(__dirname, '..');

test('Legal View: renderiza las 6 secciones de responsabilidades legales, privacidad local y licencias MIT de KaTeX/MathLive', () => {
  const sandbox = {
    console, Math, Date, Number, String, Array, Object, RegExp, Error,
    window: null, globalThis: null
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.window.MatInteractiva = {};
  const ctx = vm.createContext(sandbox);

  vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, 'js/version.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, 'js/views/legal.js'), 'utf8'), ctx);

  const legalApi = sandbox.window.MatInteractiva.Views.Legal;
  assert.ok(legalApi && typeof legalApi.renderLegalView === 'function', 'Debe existir Views.Legal.renderLegalView');

  const container = { innerHTML: '' };
  legalApi.renderLegalView(container);

  assert.match(container.innerHTML, /Aviso y Responsabilidades Legales/);
  assert.match(container.innerHTML, /1\. Naturaleza Educativa y Alcance/);
  assert.match(container.innerHTML, /2\. Exención de Responsabilidad en Cálculos Críticos/);
  assert.match(container.innerHTML, /3\. Privacidad y Almacenamiento 100 % Local/);
  assert.match(container.innerHTML, /4\. Notificaciones Locales de Motivación/);
  assert.match(container.innerHTML, /5\. Propiedad Intelectual y Licencias de Terceros/);
  assert.match(container.innerHTML, /6\. Enlaces Externos y Apoyo Voluntario/);
  assert.match(container.innerHTML, /7\. Uso de MateTic AI y Sistemas Automatizados/);
  assert.match(container.innerHTML, /8\. Integridad Académica, Uso Prohibido y Aceptación Vinculante/);
  assert.match(container.innerHTML, /KaTeX/);
  assert.match(container.innerHTML, /MathLive/);
  assert.match(container.innerHTML, /Licencia MIT/);
  assert.doesNotMatch(container.innerHTML, /https?:\/\//i, 'La vista legal no debe introducir URLs externas no autorizadas');
});

test('Integración UI v2.0.0: hooks de Práctica Diaria, Camino Duolingo, Notificaciones Matutinas, Aviso Legal y Service Worker', () => {
  const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
  const appCode = fs.readFileSync(path.join(ROOT_DIR, 'js/app.js'), 'utf8');
  const dashCode = fs.readFileSync(path.join(ROOT_DIR, 'js/views/dashboard.js'), 'utf8');
  const swCode = fs.readFileSync(path.join(ROOT_DIR, 'sw.js'), 'utf8');
  const cssCode = fs.readFileSync(path.join(ROOT_DIR, 'css/components.css'), 'utf8');

  // Scripts cargados en index.html
  assert.match(html, /js\/engine\/gamification\.js/);
  assert.match(html, /js\/engine\/notifications\.js/);
  assert.match(html, /js\/tools\/daily-practice\.js/);
  assert.match(html, /js\/views\/legal\.js/);

  // Controles de notificaciones matutinas y aviso legal en index.html
  assert.match(html, /id="btn-toggle-morning-notif"/);
  assert.match(html, /id="settings-morning-time"/);
  assert.doesNotMatch(html, /id="settings-morning-style"/);
  assert.match(html, /id="btn-test-morning-notif"/);
  assert.doesNotMatch(html, /id="btn-open-legal-sidebar"/);
  assert.match(html, /id="btn-open-legal-settings"/);

  // Registro de herramientas en js/app.js
  assert.match(appCode, /toolId === 'practica-diaria'/);
  assert.match(appCode, /toolId === 'legal'/);
  assert.match(appCode, /MorningNotifications\.initMorningScheduler/);

  // Dashboard: banner matutino, hub Duolingo y 4ª perspectiva Camino
  assert.match(dashCode, /data-index-mode="path"/);
  assert.match(dashCode, /dash-morning-banner/);
  assert.match(dashCode, /duo-dashboard-hub/);
  assert.match(dashCode, /data-dash-daily-goal=/);

  // Service Worker soporta notificationclick y periodicsync
  assert.match(swCode, /notificationclick/);
  assert.match(swCode, /periodicsync/);

  // Estilos dedicados presentes
  assert.match(cssCode, /\.duo-node-btn/);
  assert.match(cssCode, /\.dp-hearts-pill/);
  assert.match(cssCode, /\.legal-sections-grid/);
});
