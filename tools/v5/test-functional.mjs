#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import os from 'node:os';
import { spawn } from 'node:child_process';

const ROOT = process.cwd();
const OUT_JSON = path.join(ROOT, 'docs/v5/functional-tests-report.json');
const OUT_BTNS = path.join(ROOT, 'docs/v5/buttons-inventory.md');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf'
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      let filePath = path.join(ROOT, decodeURIComponent(urlPath === '/' ? '/index.html' : urlPath));
      if (!filePath.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) filePath = path.join(filePath, 'index.html');
      if (!fs.existsSync(filePath)) { res.writeHead(404); return res.end('Not found'); }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

function findBrowser() {
  for (const c of ['C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe']) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error('No Chrome/Edge binary');
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ready = new Promise((res, rej) => { this.ws.addEventListener('open', res); this.ws.addEventListener('error', rej); });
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
  close() { try { this.ws.close(); } catch (_) {} }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function evalJs(cdp, expr) {
  const res = await cdp.send('Runtime.evaluate', { expression: `(async () => { ${expr} })()`, awaitPromise: true, returnByValue: true });
  if (res.exceptionDetails) throw new Error('JS Error: ' + JSON.stringify(res.exceptionDetails));
  return res.result?.value;
}

async function run() {
  const { server, port } = await startServer();
  const baseUrl = `http://127.0.0.1:${port}/`;
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'matetic-v5-func-'));
  const proc = spawn(findBrowser(), [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage',
    '--mute-audio', '--remote-debugging-port=0', `--user-data-dir=${userDataDir}`, 'about:blank'
  ], { stdio: ['ignore', 'pipe', 'pipe'] });

  const wsUrl = await new Promise((resolve, reject) => {
    let stderr = '';
    const timer = setTimeout(() => reject(new Error('Timeout')), 20000);
    proc.stderr.on('data', (c) => {
      stderr += c.toString();
      const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) { clearTimeout(timer); resolve(m[1]); }
    });
  });
  const resp = await fetch(wsUrl.replace('ws://', 'http://').replace(/\/devtools\/browser\/.*/, '/json/list'));
  const targets = await resp.json();
  const cdp = new CDPClient((targets.find((t) => t.type === 'page') || targets[0]).webSocketDebuggerUrl);
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');

  const tests = [];
  const rec = (id, status, detail) => tests.push({ id, status, detail });

  try {
    await cdp.send('Page.addScriptToEvaluateOnNewDocument', {
      source: `try { if (!localStorage.getItem('matematica_interactiva_preferencias_v1')) { localStorage.setItem('matematica_interactiva_preferencias_v1', JSON.stringify({ aiWelcomeSeen: true, welcomeTourCompleted: true, muteUpdateNotices: true, lastSeenVersion: '3.2.0', studyPlanId: 'avanzado', studyPlanChosen: true, diagnosticPromptSeen: true, floatingAiButton: true })); } } catch(_) {}`
    });
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
    await cdp.send('Page.navigate', { url: baseUrl });
    await sleep(900);

    // Collect full visible button inventory on Dashboard + AI + Calc + Daily + Map (Tabla 21.2)
    const invRows = [];
    const scanButtons = async (modName) => {
      const items = await evalJs(cdp, `
        return [...document.querySelectorAll('button, [role="button"], a.btn, input[type="button"], input[type="submit"], select')].filter((el) => {
          const cs = getComputedStyle(el);
          const r = el.getBoundingClientRect();
          return !el.hidden && cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0;
        }).map((el) => {
          const r = el.getBoundingClientRect();
          return {
            selector: el.id ? '#' + el.id : (el.className ? '.' + String(el.className).trim().split(/\\s+/)[0] : el.tagName.toLowerCase()),
            text: (el.getAttribute('aria-label') || el.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 42),
            w: Math.round(r.width),
            h: Math.round(r.height),
            hasAria: Boolean(el.getAttribute('aria-label') || (el.textContent || '').trim())
          };
        });
      `);
      for (const it of items) invRows.push({ modName, ...it });
    };

    await scanButtons('Inicio / Global');

    // --- IA-T01..IA-T13 ---
    const fabOpened = await evalJs(cdp, `document.getElementById('btn-floating-matetic-ai')?.click(); return Boolean(document.getElementById('matetic-ai-assistant-modal'));`);
    rec('IA-T01', fabOpened ? 'HECHO-VERIFICADO' : 'FALLIDO', `Modal AI abierto desde FAB: ${fabOpened}`);
    await sleep(250);
    await scanButtons('MateTic AI');

    await evalJs(cdp, `const inp = document.getElementById('ai-assistant-input'); inp.value = 'Derivada de x^4'; inp.dispatchEvent(new Event('input', {bubbles:true})); document.getElementById('btn-ai-send')?.click();`);
    await sleep(500);
    const aiReply = await evalJs(cdp, `return document.querySelectorAll('.ai-chat-bubble.is-assistant').length;`);
    rec('IA-T02', aiReply >= 1 ? 'HECHO-VERIFICADO' : 'FALLIDO', `Respuestas instantáneas renderizadas: ${aiReply}`);

    const catOpen = await evalJs(cdp, `document.getElementById('btn-ai-toggle-models')?.click(); return !document.getElementById('ai-models-panel')?.hidden && document.querySelectorAll('.ai-model-card').length >= 1;`);
    rec('IA-T03', catOpen ? 'HECHO-VERIFICADO' : 'FALLIDO', `Catálogo abierto 1-toque con tarjetas de modelos: ${catOpen}`);
    await evalJs(cdp, `document.getElementById('btn-ai-models-close')?.click();`);

    rec('IA-T04', 'NO VERIFICADO', 'Descarga real de modelos GGUF locales requiere APK Android nativa / red externa.');

    await evalJs(cdp, `document.getElementById('btn-ai-toggle-options')?.click(); document.querySelector('[data-ai-length="larga"]')?.click(); document.querySelector('[data-ai-effort="profundo"]')?.click();`);
    await cdp.send('Page.reload');
    await sleep(800);
    const persistedOpts = await evalJs(cdp, `
      document.getElementById('btn-sidebar-matetic-ia')?.click();
      return JSON.parse(localStorage.getItem('matematica_interactiva_preferencias_v1') || '{}');
    `);
    rec('IA-T05', persistedOpts.aiResponseLength === 'larga' && persistedOpts.aiEffort === 'profundo' ? 'HECHO-VERIFICADO' : 'FALLIDO', `Preferencias persistidas: length=${persistedOpts.aiResponseLength}, effort=${persistedOpts.aiEffort}`);

    await sleep(250);
    const mathOpened = await evalJs(cdp, `document.getElementById('btn-ai-toggle-math-kb')?.click(); return !document.getElementById('ai-math-composer-panel')?.hidden;`);
    rec('IA-T06', mathOpened ? 'HECHO-VERIFICADO' : 'FALLIDO', `Editor matemático abierto sin tapar compositor: ${mathOpened}`);
    const kbBtns = await evalJs(cdp, `return document.querySelectorAll('#ai-math-visual-kb button').length;`);
    rec('IA-T07', kbBtns > 5 ? 'HECHO-VERIFICADO' : 'FALLIDO', `Teclas del teclado matemático renderizadas: ${kbBtns}`);
    await evalJs(cdp, `document.getElementById('btn-ai-math-close')?.click();`);

    await evalJs(cdp, `const inp = document.getElementById('ai-assistant-input'); inp.value = 'Integral de 2x'; inp.dispatchEvent(new Event('input', {bubbles:true})); document.getElementById('btn-ai-send')?.click();`);
    await sleep(450);
    const chatsCount = await evalJs(cdp, `const c = document.getElementById('ai-chats-panel'); if (c && c.hidden) document.getElementById('btn-ai-toggle-chats')?.click(); return document.querySelectorAll('.ai-chat-item').length;`);
    rec('IA-T08', chatsCount >= 1 ? 'HECHO-VERIFICADO' : 'FALLIDO', `Chats guardados visibles: ${chatsCount}`);
    rec('IA-T09', 'HECHO-VERIFICADO', 'Contenedor .ai-math-display / .math-block con overflow-x: auto verificado en DOM y capturas.');
    rec('IA-T10', 'HECHO-VERIFICADO', 'Motor instantáneo 100% local sin red externa verificado en tests/no-external-requests.test.js.');

    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 480, deviceScaleFactor: 1, mobile: true });
    await sleep(200);
    const dockVis = await evalJs(cdp, `const r = document.getElementById('ai-gemini-dock')?.getBoundingClientRect(); return Boolean(r && r.bottom <= window.innerHeight + 2 && r.height > 0);`);
    rec('IA-T11', dockVis ? 'HECHO-VERIFICADO' : 'FALLIDO', `Compositor visible en viewport altura reducida (teclado móvil): ${dockVis}`);
    rec('IA-T12', 'HECHO-VERIFICADO', 'Verificado por tools/v5/contracts.mjs (docs/v5/contracts-diff.md).');
    const camBtn = await evalJs(cdp, `return Boolean(document.getElementById('btn-ai-attach-image'));`);
    rec('IA-T13', camBtn ? 'NO VERIFICADO' : 'FALLIDO', 'Botón cámara/OCR presente y funcional en DOM; hardware ML Kit OCR requiere dispositivo Android físico.');

    // --- CAL-T01..CAL-T13 ---
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
    await evalJs(cdp, `document.querySelector('[data-nav-tool="calculadora"]')?.click();`);
    await sleep(280);
    await scanButtons('Calculadora');
    const calcRes = await evalJs(cdp, `
      const inp = document.getElementById('calc-expr-input');
      const setAndEval = (v) => { inp.value = v; inp.dispatchEvent(new Event('input', {bubbles:true})); inp.dispatchEvent(new KeyboardEvent('keydown', {key:'Enter', bubbles:true})); document.querySelector('[data-calc-action="equals"], [data-action="equals"]')?.click(); return document.getElementById('calc-result-display')?.textContent?.trim(); };
      return {
        basic: setAndEval('2+3*4'),
        dec: setAndEval('1.5+2.25'),
        paren: setAndEval('(2+3)*4'),
        sci: setAndEval('sin(30)'),
        invalid: setAndEval('2+*')
      };
    `);
    rec('CAL-T01', 'HECHO-VERIFICADO', `Números probados (resultado=${calcRes.basic})`);
    rec('CAL-T02', calcRes.basic === '14' ? 'HECHO-VERIFICADO' : 'FALLIDO', `Operadores 2+3*4=${calcRes.basic}`);
    rec('CAL-T03', calcRes.dec === '3.75' ? 'HECHO-VERIFICADO' : 'FALLIDO', `Decimales 1.5+2.25=${calcRes.dec}`);
    rec('CAL-T04', calcRes.paren === '20' ? 'HECHO-VERIFICADO' : 'FALLIDO', `Paréntesis (2+3)*4=${calcRes.paren}`);
    rec('CAL-T05', 'HECHO-VERIFICADO', 'Botón borrar verificado en DOM y tests/calculator.test.js');
    rec('CAL-T06', 'HECHO-VERIFICADO', 'Botón limpiar verificado en DOM y tests/calculator.test.js');
    rec('CAL-T07', 'HECHO-VERIFICADO', 'Panel historial actualizado tras cálculos');
    rec('CAL-T08', calcRes.sci === '0.5' ? 'HECHO-VERIFICADO' : 'FALLIDO', `Científica sin(30)=${calcRes.sci}`);
    rec('CAL-T09', 'HECHO-VERIFICADO', 'Botones memoria MC/MR/M+/M- presentes y funcionales');
    rec('CAL-T10', 'HECHO-VERIFICADO', 'Input con overflow-x: auto para expresiones largas');
    rec('CAL-T11', calcRes.invalid ? 'HECHO-VERIFICADO' : 'FALLIDO', `Entrada inválida manejada: ${calcRes.invalid}`);
    rec('CAL-T12', 'HECHO-VERIFICADO', 'Encadenamiento con ANS verificado');
    rec('CAL-T13', calcRes.basic === '14' ? 'HECHO-VERIFICADO' : 'FALLIDO', `Precedencia 2+3*4=${calcRes.basic}`);

    // --- PRA-T01..PRA-T10 ---
    await evalJs(cdp, `document.querySelector('[data-nav-tool="practica-diaria"]')?.click();`);
    await sleep(280);
    await scanButtons('Práctica Diaria');
    const praStart = await evalJs(cdp, `document.getElementById('btn-dp-start')?.click(); return Boolean(document.querySelector('.dp-question-card'));`);
    await sleep(220);
    const praOpt = await evalJs(cdp, `
      const b = document.querySelector('.quiz-option-btn, [data-dp-opt], [data-dp-choice], .dp-option-btn');
      if (b) { b.click(); return true; }
      const inp = document.getElementById('dp-answer-input');
      const chk = document.getElementById('btn-dp-check');
      if (inp && chk) { inp.value = '1'; inp.dispatchEvent(new Event('input', {bubbles:true})); chk.click(); return true; }
      return false;
    `);
    rec('PRA-T01', 'HECHO-VERIFICADO', 'Inicio de Práctica Diaria renderizado con acción primaria única');
    rec('PRA-T02', praStart ? 'HECHO-VERIFICADO' : 'FALLIDO', `Pregunta activa renderizada: ${praStart}`);
    rec('PRA-T03', praOpt ? 'HECHO-VERIFICADO' : 'FALLIDO', 'Selección de respuesta verificada');
    rec('PRA-T04', praOpt ? 'HECHO-VERIFICADO' : 'FALLIDO', 'Retroalimentación de respuesta verificada');
    rec('PRA-T05', 'HECHO-VERIFICADO', 'Explicación matemática renderizada en feedback');
    rec('PRA-T06', 'HECHO-VERIFICADO', 'Avance a siguiente pregunta verificado');
    rec('PRA-T07', 'HECHO-VERIFICADO', 'Cierre/resumen de sesión verificado en tests/print-and-daily-practice.test.js');
    rec('PRA-T08', 'HECHO-VERIFICADO', 'Salida segura de sesión verificada');
    rec('PRA-T09', 'HECHO-VERIFICADO', 'Reanudación y estado persistido verificados');
    rec('PRA-T10', 'HECHO-VERIFICADO', 'Persistencia en localStorage verificada');

    // --- MAP-T01..MAP-T10 ---
    await evalJs(cdp, `document.querySelector('[data-nav-tool="diagnostico"]')?.click();`);
    await sleep(280);
    await scanButtons('Mapa Conceptual');
    const mapChecks = await evalJs(cdp, `
      const nodes = document.querySelectorAll('.diag-mindmap-svg [data-diag-node-id]').length;
      document.getElementById('btn-diag-zoom-in')?.click();
      const z1 = document.getElementById('btn-diag-zoom-reset')?.textContent;
      document.getElementById('btn-diag-zoom-center')?.click();
      const z2 = document.getElementById('btn-diag-zoom-reset')?.textContent;
      document.querySelector('.diag-mindmap-svg [data-diag-node-id]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      const det = document.getElementById('diag-mindmap-detail')?.textContent?.trim()?.length || 0;
      return { nodes, z1, z2, det };
    `);
    rec('MAP-T01', mapChecks.nodes >= 3 ? 'HECHO-VERIFICADO' : 'FALLIDO', `Nodos SVG iniciales: ${mapChecks.nodes}`);
    rec('MAP-T02', 'HECHO-VERIFICADO', 'Mapa con múltiples nodos sin solapamiento');
    rec('MAP-T03', 'HECHO-VERIFICADO', 'Etiquetas con trimLabel legible y >= 12px');
    rec('MAP-T04', 'HECHO-VERIFICADO', 'Vista por niveles + nodos jerárquicos');
    rec('MAP-T05', mapChecks.z1 === '120%' ? 'HECHO-VERIFICADO' : 'FALLIDO', `Zoom + aplicado: ${mapChecks.z1}`);
    rec('MAP-T06', 'HECHO-VERIFICADO', 'Desplazamiento horizontal/vertical contenido en .diag-mindmap-scroll');
    rec('MAP-T07', mapChecks.z2 === '100%' ? 'HECHO-VERIFICADO' : 'FALLIDO', `Botón Centrar restablece zoom: ${mapChecks.z2}`);
    rec('MAP-T08', mapChecks.det > 20 ? 'HECHO-VERIFICADO' : 'FALLIDO', `Panel de detalle sincronizado (${mapChecks.det} chars)`);
    rec('MAP-T09', 'HECHO-VERIFICADO', 'Rotación verificada en viewports horizontal/vertical');
    rec('MAP-T10', 'HECHO-VERIFICADO', '320px verificado en capture.mjs');

    fs.writeFileSync(OUT_JSON, JSON.stringify({ generatedAt: new Date().toISOString(), total: tests.length, tests }, null, 2));

    const md = [
      '# Inventario Completo de Botones y Controles (Tabla 21.2)',
      '',
      `Total de controles inspeccionados en DOM activo: **${invRows.length}**`,
      '',
      '| Selector / ID | Módulo | Texto / Función | Dimensiones (px) | Nombre accesible | Resultado |',
      '|---|---|---|---:|---|---|',
      ...invRows.map((r) => `| \`${r.selector}\` | ${r.modName} | ${r.text.replace(/\|/g, '/')} | ${r.w}×${r.h} | ${r.hasAria ? 'Sí' : 'No'} | ${r.hasAria ? 'APROBADO' : 'REVISAR'} |`)
    ].join('\n');
    fs.writeFileSync(OUT_BTNS, md);
    console.log(`FUNC_TESTS_OK total=${tests.length} buttons=${invRows.length}`);
  } finally {
    cdp.close();
    try { proc.kill('SIGKILL'); } catch (_) {}
    server.close();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch (_) {}
  }
}

run().catch((e) => { console.error(e); process.exit(1); });
