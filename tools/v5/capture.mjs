#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import os from 'node:os';
import { spawn } from 'node:child_process';

const args = process.argv.slice(2);
const phase = args[0] === 'after' ? 'after' : 'before';
const rootIdx = args.indexOf('--root');
const SERVE_ROOT = rootIdx >= 0 && args[rootIdx + 1] ? path.resolve(args[rootIdx + 1]) : process.cwd();
const REPO_ROOT = process.cwd();
const OUT_DIR = path.join(REPO_ROOT, 'docs/v5/screenshots', phase);
const FAB_DIR = path.join(OUT_DIR, 'fab-crops');
const PERF_PATH = path.join(REPO_ROOT, 'docs/v5/perf', `perf-${phase}.json`);

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(FAB_DIR, { recursive: true });
fs.mkdirSync(path.dirname(PERF_PATH), { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf'
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      let filePath = path.join(SERVE_ROOT, decodeURIComponent(urlPath === '/' ? '/index.html' : urlPath));
      if (!filePath.startsWith(SERVE_ROOT)) {
        res.writeHead(403);
        return res.end();
      }
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!fs.existsSync(filePath)) {
        res.writeHead(404);
        return res.end('Not found');
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

function findBrowser() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error('No Chrome/Edge headless binary found');
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ready = new Promise((res, rej) => {
      this.ws.addEventListener('open', res);
      this.ws.addEventListener('error', rej);
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    });
  }
  async send(method, params = {}) {
    await this.ready;
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    try { this.ws.close(); } catch (_) {}
  }
}

async function launchBrowser() {
  const bin = findBrowser();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), `matetic-v5-${phase}-`));
  const proc = spawn(bin, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--mute-audio',
    '--remote-debugging-port=0',
    `--user-data-dir=${userDataDir}`,
    'about:blank'
  ], { stdio: ['ignore', 'pipe', 'pipe'] });

  const wsUrl = await new Promise((resolve, reject) => {
    let stderr = '';
    const timer = setTimeout(() => reject(new Error('Browser launch timeout: ' + stderr)), 20000);
    proc.stderr.on('data', (chunk) => {
      stderr += chunk.toString();
      const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) {
        clearTimeout(timer);
        resolve(m[1]);
      }
    });
    proc.on('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Browser exited early (${code}): ${stderr}`));
    });
  });

  const resp = await fetch(wsUrl.replace('ws://', 'http://').replace(/\/devtools\/browser\/.*/, '/json/list'));
  const targets = await resp.json();
  const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
  const cdp = new CDPClient(pageTarget.webSocketDebuggerUrl);
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('DOM.enable');
  return { proc, cdp, userDataDir };
}

const DETERMINISTIC_INIT = `
(() => {
  const fixedNow = new Date('2026-12-15T12:00:00.000Z').valueOf();
  const OrigDate = Date;
  class FixedDate extends OrigDate {
    constructor(...args) {
      if (args.length === 0) super(fixedNow);
      else super(...args);
    }
    static now() { return fixedNow; }
  }
  window.Date = FixedDate;
  let seed = 1337;
  Math.random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  try {
    const prefs = {
      aiWelcomeSeen: true,
      welcomeTourCompleted: true,
      muteUpdateNotices: true,
      lastSeenVersion: '3.2.0',
      studyPlanId: 'avanzado',
      studyPlanChosen: true,
      diagnosticPromptSeen: true,
      floatingAiButton: true,
      reducedMotion: true,
      ambientBg: false,
      haptics: false,
      sound: false
    };
    localStorage.setItem('matematica_interactiva_preferencias_v1', JSON.stringify(prefs));
    localStorage.setItem('mat_interactiva_editor_guide_seen_v1', '1');
  } catch (_) {}
  window.addEventListener('DOMContentLoaded', () => {
    const style = document.createElement('style');
    style.id = 'v5-harness-freeze';
    style.textContent = \`
      *, *::before, *::after {
        animation-duration: 0.001ms !important;
        animation-delay: 0ms !important;
        transition-duration: 0.001ms !important;
        transition-delay: 0ms !important;
      }
      #ambient-math-canvas { display: none !important; }
    \`;
    document.head.appendChild(style);
  });
})();
`;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function evalJs(cdp, expr) {
  const res = await cdp.send('Runtime.evaluate', {
    expression: `(async () => { ${expr} })()`,
    awaitPromise: true,
    returnByValue: true
  });
  if (res.exceptionDetails) {
    throw new Error('JS Eval Error: ' + JSON.stringify(res.exceptionDetails));
  }
  return res.result?.value;
}

async function setViewport(cdp, width, height, scale = 1) {
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 768,
    scale
  });
  await sleep(160);
}

async function setTheme(cdp, theme) {
  await evalJs(cdp, `
    document.documentElement.setAttribute('data-theme', ${JSON.stringify(theme)});
    try { localStorage.setItem('matematica_interactiva_tema_v1', ${JSON.stringify(theme)}); } catch(_) {}
  `);
  await cdp.send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-color-scheme', value: theme }]
  });
  await sleep(120);
}

async function collectLayoutMetrics(cdp) {
  return evalJs(cdp, `
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const horizontalOverflow = document.documentElement.scrollWidth > vw + 1;
    const isVis = (el) => {
      if (!el || el.hidden) return false;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) return false;
      const r = el.getBoundingClientRect();
      return r.width > 1 && r.height > 1;
    };
    const controls = [...document.querySelectorAll('button, a, input, select, [role="button"]')].filter(isVis);
    const outOfViewportControls = [];
    const smallTouchTargets = [];
    const rects = [];
    for (const el of controls) {
      const r = el.getBoundingClientRect();
      const label = el.id || el.getAttribute('aria-label') || (el.textContent || '').trim().slice(0, 30);
      if (r.right > vw + 2 || r.left < -2) {
        outOfViewportControls.push({ label, left: Math.round(r.left), right: Math.round(r.right), vw });
      }
      if ((r.width < 40 || r.height < 40) && !el.closest('.katex') && !el.classList.contains('v5-compact-inline')) {
        smallTouchTargets.push({ label, w: Math.round(r.width), h: Math.round(r.height) });
      }
      rects.push({ el, r, label });
    }
    const overlappingInteractive = [];
    for (let i = 0; i < rects.length; i++) {
      for (let j = i + 1; j < rects.length; j++) {
        const a = rects[i], b = rects[j];
        if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
        if ((a.el.closest('.sidebar-scroll') && b.el.closest('.sidebar-footer')) || (b.el.closest('.sidebar-scroll') && a.el.closest('.sidebar-footer'))) continue;
        const ix = Math.max(0, Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left));
        const iy = Math.max(0, Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top));
        if (ix * iy > 6) {
          overlappingInteractive.push({ a: a.label, b: b.label, area: Math.round(ix * iy) });
        }
      }
    }
    const fab = document.getElementById('btn-floating-matetic-ai');
    let fabRect = null;
    if (fab && isVis(fab)) {
      const fr = fab.getBoundingClientRect();
      fabRect = {
        left: Math.round(fr.left),
        top: Math.round(fr.top),
        right: Math.round(fr.right),
        bottom: Math.round(fr.bottom),
        width: Math.round(fr.width),
        height: Math.round(fr.height),
        inBottomRightQuadrant: (fr.left + fr.width / 2) >= vw / 2 && (fr.top + fr.height / 2) >= vh / 2
      };
    }
    const mainSelectors = [
      ['header', '.top-header'],
      ['sidebar', '#app-sidebar'],
      ['mobileNav', '#v5-mobile-bottom-nav'],
      ['main', '#main-view-container'],
      ['hero', '.hero-banner, .v5-hero-bento'],
      ['heroAi', '.v5-hero-ai-spotlight'],
      ['duoHub', '.duo-dashboard-hub'],
      ['toolsGrid', '.dash-tools-group'],
      ['aiTopbar', '#ai-gemini-topbar, .ai-gemini-topbar'],
      ['aiChats', '#ai-chats-panel'],
      ['aiMain', '.ai-v5-main-col'],
      ['aiThread', '#ai-chat-thread'],
      ['aiDock', '#ai-gemini-dock, .ai-gemini-dock'],
      ['aiModels', '#ai-models-panel'],
      ['subjHeader', '.subject-header-card'],
      ['calcLayout', '.calc-layout'],
      ['calcScreen', '.calc-screen'],
      ['calcKeys', '.calc-basic-grid, .calc-keypad, .calc-keys-grid'],
      ['dpLobby', '.dp-lobby-layout, .dp-lobby-main'],
      ['dpAside', '.dp-lobby-aside'],
      ['dpCard', '.dp-question-card, .dp-lobby-card'],
      ['diagToolbar', '.diag-map-toolbar'],
      ['diagSvg', '.diag-mindmap-scroll, .diag-mindmap-svg'],
      ['diagDetail', '#diag-mindmap-detail'],
      ['p2Panel', '.grapher-layout, .solver-grid, .expr-editor-layout, .ws-layout, .formula-sheet-layout, .prepmat-setup-grid'],
      ['contentCard', '.content-card']
    ];
    const mainContainers = {};
    for (const [key, sel] of mainSelectors) {
      const node = document.querySelector(sel);
      if (node && isVis(node)) {
        const r = node.getBoundingClientRect();
        mainContainers[key] = { x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height) };
      }
    }
    return {
      viewport: { width: vw, height: vh },
      horizontalOverflow,
      outOfViewportControls: outOfViewportControls.slice(0, 15),
      overlappingInteractive: overlappingInteractive.slice(0, 15),
      smallTouchTargetsCount: smallTouchTargets.length,
      fabRect,
      mainContainers
    };
  `);
}

async function takeShot(cdp, screen, state, width, height, theme, reportList, { captureFabCrop = false } = {}) {
  const filename = `${screen}__${state}__${width}x${height}__${theme}.png`;
  const shot = await cdp.send('Page.captureScreenshot', { format: 'png', fromSurface: true });
  fs.writeFileSync(path.join(OUT_DIR, filename), Buffer.from(shot.data, 'base64'));
  const metrics = await collectLayoutMetrics(cdp);
  if (captureFabCrop && metrics.fabRect) {
    const fr = metrics.fabRect;
    const crop = await cdp.send('Page.captureScreenshot', {
      format: 'png',
      fromSurface: true,
      clip: { x: Math.max(0, fr.left), y: Math.max(0, fr.top), width: Math.max(1, fr.width), height: Math.max(1, fr.height), scale: 1 }
    });
    fs.writeFileSync(path.join(FAB_DIR, `fab__${width}x${height}.png`), Buffer.from(crop.data, 'base64'));
  }
  reportList.push({ file: filename, screen, state, theme, ...metrics });
}

async function openToolView(cdp, toolName) {
  await evalJs(cdp, `
    document.getElementById('btn-close-sidebar')?.click();
    document.getElementById('btn-close-settings')?.click();
    document.getElementById('btn-diag-welcome-skip')?.click();
    if (${JSON.stringify(toolName)} === 'dashboard') {
      document.querySelector('[data-nav-dashboard]')?.click();
    } else if (${JSON.stringify(toolName)} === 'ai') {
      document.getElementById('btn-sidebar-matetic-ia')?.click();
    } else {
      document.querySelector('[data-nav-tool="' + ${JSON.stringify(toolName)} + '"]')?.click();
    }
  `);
  await sleep(100);
  await evalJs(cdp, `
    const cm = document.getElementById('app-confirm-modal');
    if (cm && !cm.hidden) document.getElementById('btn-app-confirm-ok')?.click();
  `);
  await sleep(220);
}

async function run() {
  const { server, port } = await startServer();
  const baseUrl = `http://127.0.0.1:${port}/`;
  const { proc, cdp, userDataDir } = await launchBrowser();
  const reportList = [];
  const consoleErrors = [];

  cdp.ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.method === 'Runtime.consoleAPICalled' && msg.params?.type === 'error') {
      consoleErrors.push(msg.params.args?.map((a) => a.value || a.description).join(' '));
    } else if (msg.method === 'Runtime.exceptionThrown') {
      consoleErrors.push(msg.params?.exceptionDetails?.text || 'Exception');
    }
  });

  try {
    await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: DETERMINISTIC_INIT });
    await setViewport(cdp, 1440, 900);
    await setTheme(cdp, 'light');
    await cdp.send('Page.navigate', { url: baseUrl });
    await sleep(900);
    // Dismiss any auto modal if opened on first load
    await evalJs(cdp, `
      document.getElementById('btn-ack-whats-new')?.click();
      document.getElementById('btn-close-whats-new')?.click();
      document.getElementById('btn-diag-welcome-skip')?.click();
      document.querySelector('.wt-skip-btn, #wt-btn-skip')?.click();
    `);
    await sleep(200);

    const perf = await evalJs(cdp, `
      const nav = performance.getEntriesByType('navigation')[0] || {};
      const res = performance.getEntriesByType('resource') || [];
      const totalTransfer = res.reduce((a, r) => a + (r.transferSize || 0), 0);
      return {
        resourceCount: res.length,
        totalTransferBytes: totalTransfer,
        domContentLoadedMs: Math.round(nav.domContentLoadedEventEnd || 0),
        loadEventMs: Math.round(nav.loadEventEnd || 0)
      };
    `);
    const diskCss = fs.readdirSync(path.join(SERVE_ROOT, 'css')).filter((f) => f.endsWith('.css')).reduce((a, f) => a + fs.statSync(path.join(SERVE_ROOT, 'css', f)).size, 0);
    fs.writeFileSync(PERF_PATH, JSON.stringify({ phase, ...perf, totalCssDiskBytes: diskCss }, null, 2));

    // 1. All P0/P1/P2 modules at 390x844 and 1440x900 (light & dark)
    const moduleStates = [
      ['inicio', 'inicial', async () => openToolView(cdp, 'dashboard')],
      ['calculadora', 'basica', async () => openToolView(cdp, 'calculadora')],
      ['calculadora', 'cientifica', async () => {
        await openToolView(cdp, 'calculadora');
        await evalJs(cdp, `const d = document.getElementById('calc-sci-drawer'); if (d) d.open = true;`);
      }],
      ['practica-diaria', 'inicio', async () => openToolView(cdp, 'practica-diaria')],
      ['practica-diaria', 'pregunta', async () => {
        await openToolView(cdp, 'practica-diaria');
        await evalJs(cdp, `document.getElementById('btn-dp-start')?.click();`);
      }],
      ['mapa-conceptual', 'inicial', async () => openToolView(cdp, 'diagnostico')],
      ['mapa-conceptual', 'niveles', async () => {
        await openToolView(cdp, 'diagnostico');
        await evalJs(cdp, `document.querySelector('[data-diag-view="levels"]')?.click();`);
      }],
      ['graficadora', 'inicial', async () => openToolView(cdp, 'graficador')],
      ['solucionador', 'inicial', async () => openToolView(cdp, 'solucionador')],
      ['editor-expresiones', 'inicial', async () => openToolView(cdp, 'editor')],
      ['formularios', 'inicial', async () => openToolView(cdp, 'formularios')],
      ['imprimibles', 'inicial', async () => openToolView(cdp, 'cuaderno')],
      ['prepmat', 'inicial', async () => openToolView(cdp, 'prepmat')],
      ['materia', 'inicial', async () => { await openToolView(cdp, 'dashboard'); await evalJs(cdp, `document.querySelector('[data-nav-subject="algebra"]')?.click();`); }],
      ['teoria', 'inicial', async () => {
        await evalJs(cdp, `document.querySelector('[data-nav-subject="algebra"]')?.click();`);
        await sleep(180);
        await evalJs(cdp, `document.querySelector('[data-tab="teoria"]')?.click();`);
      }],
      ['practica-tema', 'inicial', async () => {
        await evalJs(cdp, `document.querySelector('[data-nav-subject="algebra"]')?.click();`);
        await sleep(180);
        await evalJs(cdp, `document.querySelector('[data-tab="ejercicios"]')?.click();`);
      }],
      ['examen', 'inicial', async () => {
        await evalJs(cdp, `document.querySelector('[data-nav-subject="algebra"]')?.click();`);
        await sleep(180);
        await evalJs(cdp, `document.querySelector('[data-tab="evaluacion"]')?.click();`);
      }],
      ['ajustes', 'modal', async () => evalJs(cdp, `document.getElementById('btn-open-settings')?.click();`)],
      ['legal', 'inicial', async () => openToolView(cdp, 'legal')]
    ];

    for (const theme of ['light', 'dark']) {
      await setTheme(cdp, theme);
      for (const [w, h] of [[390, 844], [1440, 900]]) {
        await setViewport(cdp, w, h);
        for (const [scr, st, fn] of moduleStates) {
          await fn();
          await sleep(220);
          await takeShot(cdp, scr, st, w, h, theme, reportList);
        }
      }
    }

    // 2. MateTic AI P0 — core & visual states at 390x844 & 1440x900 (light & dark)
    const aiStates = [
      ['bienvenida-vacia', async () => evalJs(cdp, `document.getElementById('btn-ai-new-chat')?.click(); document.getElementById('btn-ai-models-close')?.click();`)],
      ['catalogo-modelos', async () => evalJs(cdp, `document.getElementById('btn-ai-toggle-models')?.click();`)],
      ['chats-panel', async () => evalJs(cdp, `document.getElementById('btn-ai-models-close')?.click(); const c = document.getElementById('ai-chats-panel'); if (c && c.hidden) document.getElementById('btn-ai-toggle-chats')?.click();`)],
      ['editor-matematico', async () => evalJs(cdp, `if (window.innerWidth < 1024) document.getElementById('btn-ai-chats-close')?.click(); document.getElementById('btn-ai-toggle-math-kb')?.click();`)],
      ['respuesta-completada', async () => evalJs(cdp, `
        document.getElementById('btn-ai-math-close')?.click();
        const inp = document.getElementById('ai-assistant-input');
        if (inp) { inp.value = 'Derivada de x^3 + 2x'; inp.dispatchEvent(new Event('input', { bubbles: true })); }
        document.getElementById('btn-ai-send')?.click();
      `)],
      ['conversacion-larga', async () => evalJs(cdp, `
        const inp = document.getElementById('ai-assistant-input');
        if (inp) { inp.value = 'Integral de x^4 - 3x^2 + 5'; inp.dispatchEvent(new Event('input', { bubbles: true })); }
        document.getElementById('btn-ai-send')?.click();
      `)],
      ['descargado-inactivo', async () => evalJs(cdp, `
        const b = document.getElementById('ai-activate-banner');
        if (b) b.hidden = false;
      `)],
      ['offline', async () => evalJs(cdp, `
        const b = document.getElementById('ai-activate-banner');
        if (b) b.hidden = true;
        const p = document.getElementById('ai-platform-notice');
        if (p) p.innerHTML = 'ℹ️ <strong>Sin conexión:</strong> MateTic IA Instantánea sigue lista offline.';
      `)]
    ];

    for (const theme of ['light', 'dark']) {
      await setTheme(cdp, theme);
      for (const [w, h] of [[390, 844], [1440, 900]]) {
        await setViewport(cdp, w, h);
        await openToolView(cdp, 'ai');
        await sleep(280);
        for (const [st, fn] of aiStates) {
          await fn();
          await sleep(420);
          await takeShot(cdp, 'matetic-ai', st, w, h, theme, reportList);
        }
      }
    }

    // 3. 14 Mandatory Viewports + Landscape + Zoom for FAB & Responsive Matrix
    const viewports = [
      [320, 568], [360, 640], [375, 667], [390, 844], [412, 915], [430, 932],
      [600, 960], [768, 1024], [820, 1180], [1024, 768], [1280, 800], [1366, 768],
      [1440, 900], [1920, 1080], [667, 375], [844, 390], [1180, 820], [640, 360]
    ];
    await setTheme(cdp, 'light');
    await cdp.send('Page.navigate', { url: baseUrl });
    await sleep(750);
    for (const [w, h] of viewports) {
      await setViewport(cdp, w, h);
      await takeShot(cdp, 'responsive-inicio', 'viewport', w, h, 'light', reportList, { captureFabCrop: true });
    }
    await setViewport(cdp, 390, 844, 1.5);
    await takeShot(cdp, 'inicio', 'zoom150', 390, 844, 'light', reportList);
    await setViewport(cdp, 390, 844, 2.0);
    await takeShot(cdp, 'inicio', 'zoom200', 390, 844, 'light', reportList);

    fs.writeFileSync(
      path.join(OUT_DIR, 'layout-report.json'),
      JSON.stringify({ phase, serveRoot: SERVE_ROOT, totalShots: reportList.length, consoleErrors, items: reportList }, null, 2)
    );
    console.log(`CAPTURE_OK phase=${phase} shots=${reportList.length} consoleErrors=${consoleErrors.length}`);
  } finally {
    cdp.close();
    try { proc.kill('SIGKILL'); } catch (_) {}
    server.close();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch (_) {}
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
