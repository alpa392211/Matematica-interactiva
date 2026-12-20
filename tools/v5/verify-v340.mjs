#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import os from 'node:os';
import { spawn } from 'node:child_process';

const ROOT = process.cwd();
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf'
};

const server = http.createServer((req, res) => {
  let p = path.join(ROOT, decodeURIComponent((req.url || '/').split('?')[0] === '/' ? '/index.html' : (req.url || '/').split('?')[0]));
  if (!fs.existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/`;
const udir = fs.mkdtempSync(path.join(os.tmpdir(), 'v340-'));
const proc = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--mute-audio',
  '--remote-debugging-port=0', `--user-data-dir=${udir}`, 'about:blank'
], { stdio: ['ignore', 'pipe', 'pipe'] });

const wsUrl = await new Promise((res) => {
  let s = '';
  proc.stderr.on('data', (d) => { s += d; const m = s.match(/DevTools listening on (ws:\/\/[^\s]+)/); if (m) res(m[1]); });
});
const t = await (await fetch(wsUrl.replace('ws://', 'http://').replace(/\/devtools\/browser\/.*/, '/json/list'))).json();
const ws = new WebSocket((t.find((x) => x.type === 'page') || t[0]).webSocketDebuggerUrl);
let id = 0; const pend = new Map();
await new Promise((r) => ws.addEventListener('open', r));
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = (expr) => send('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true }).then((r) => r.result?.value);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const shot = async (name) => {
  const s = await send('Page.captureScreenshot', { format: 'png', fromSurface: true });
  fs.writeFileSync(path.join(ROOT, 'docs/v5/screenshots/after', name), Buffer.from(s.data, 'base64'));
};

try {
  await send('Page.enable'); await send('Runtime.enable');
  await send('Page.addScriptToEvaluateOnNewDocument', {
    source: `localStorage.setItem('matematica_interactiva_preferencias_v1', JSON.stringify({ aiWelcomeSeen: true, welcomeTourCompleted: true, muteUpdateNotices: true, lastSeenVersion: '4.0.1', studyPlanId: 'medio', studyPlanChosen: true, diagnosticPromptSeen: true, floatingAiButton: true }));`
  });
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await send('Page.navigate', { url }); await sleep(1300);

  await ev(`document.querySelector('[data-nav-subject="calculo"]')?.click();`); await sleep(350);
  await ev(`document.getElementById('btn-toggle-extra-plan-topics')?.click();`); await sleep(300);
  await shot('v401_medio_avanz_390.png');
  console.log('V340_SHOTS_OK');
} finally {
  ws.close(); proc.kill('SIGKILL'); server.close();
  try { fs.rmSync(udir, { recursive: true, force: true }); } catch (_) {}
}
