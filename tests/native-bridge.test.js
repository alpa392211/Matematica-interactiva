'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

function loadBridge(windowExtras = {}) {
  const calls = [];
  const window = Object.assign({
    MatInteractiva: {},
    location: { protocol: 'https:', hostname: 'example.test' },
    print: () => calls.push('web-print'),
    open: (url) => calls.push(['open', url])
  }, windowExtras);
  const document = { readyState: 'complete', title: 'T', documentElement: { outerHTML: '<html></html>' }, addEventListener() {} };
  vm.runInNewContext(read('js/engine/native-bridge.js'), { window, document });
  return { ns: window.MatInteractiva, calls, window };
}

test('en navegador web el puente usa window.print y window.open', async () => {
  const { ns, calls } = loadBridge();
  assert.strictEqual(ns.Native.isNative(), false);
  assert.strictEqual(await ns.Native.print(), 'web');
  await ns.Native.openExternal('https://ko-fi.com/edrx_ngl');
  assert.strictEqual(JSON.stringify(calls), JSON.stringify(['web-print', ['open', 'https://ko-fi.com/edrx_ngl']]));
  assert.strictEqual(await ns.Native.scheduleDailyNotification({ hour: 8 }), false);
});

test('en Capacitor usa plugins nativos de impresión, navegador y notificaciones', async () => {
  const log = [];
  const Capacitor = {
    isNativePlatform: () => true,
    getPlatform: () => 'android',
    Plugins: {
      Printer: { print: async () => log.push('native-print') },
      Browser: { open: async ({ url }) => log.push(['browser', url]) },
      LocalNotifications: {
        requestPermissions: async () => ({ display: 'granted' }),
        cancel: async () => log.push('cancel'),
        schedule: async ({ notifications }) => log.push(['schedule', notifications[0].schedule.on])
      }
    }
  };
  const { ns, calls } = loadBridge({ Capacitor });
  assert.strictEqual(ns.Native.getPlatform(), 'android');
  assert.strictEqual(await ns.Native.print(), 'native');
  await ns.Native.openExternal('https://ko-fi.com/edrx_ngl');
  assert.strictEqual(await ns.Native.scheduleDailyNotification({ hour: 7, minute: 30 }), true);
  assert.strictEqual(calls.length, 0);
  assert.strictEqual(log[0], 'native-print');
  assert.strictEqual(JSON.stringify(log[1]), JSON.stringify(['browser', 'https://ko-fi.com/edrx_ngl']));
  assert.strictEqual(JSON.stringify(log[log.length - 1][1]), JSON.stringify({ hour: 7, minute: 30 }));
});

test('las vistas imprimibles usan el puente y no quedan fugas de mouseup global', () => {
  assert.match(read('index.html'), /js\/engine\/native-bridge\.js/);
  assert.match(read('js/tools/printable-worksheets.js'), /ns\.Native\.print/);
  assert.match(read('js/tools/formula-sheets.js'), /ns\.Native\.print/);
  assert.doesNotMatch(read('js/tools/lesson-graphs.js'), /window\.addEventListener\('mouseup'/);
  assert.match(read('js/tools/grapher.js'), /grapherMouseUpBound/);
  assert.doesNotMatch(read('js/views/quiz.js'), /window\.alert\('/);
  assert.match(read('js/engine/storage.js'), /flush: saveState/);
});
