#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = process.cwd();
const mode = process.argv[2] || 'before';

function walkFiles(dir, extFilter) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, extFilter));
    } else if (!extFilter || extFilter.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out.sort();
}

function addAll(set, regex, text) {
  regex.lastIndex = 0;
  let m;
  while ((m = regex.exec(text)) !== null) {
    if (m[1]) set.add(m[1]);
  }
}

function collectContracts() {
  const htmlFiles = [path.join(ROOT, 'index.html')];
  const jsFiles = walkFiles(path.join(ROOT, 'js'), ['.js']).filter(
    (f) => !f.endsWith('precache-manifest.js')
  );
  const cssFiles = walkFiles(path.join(ROOT, 'css'), ['.css']);

  const htmlIds = new Set();
  const jsDynamicIds = new Set();
  const dataAttrs = new Set();
  const storageKeys = new Set();
  const customEvents = new Set();
  const nsExports = new Set();
  const jsCssClasses = new Set();

  for (const f of htmlFiles) {
    const txt = fs.readFileSync(f, 'utf8');
    addAll(htmlIds, /\bid=["']([A-Za-z0-9_-]+)["']/g, txt);
    addAll(dataAttrs, /\b(data-[a-z0-9-]+)(?:=|[\s>])/gi, txt);
  }

  for (const f of jsFiles) {
    const txt = fs.readFileSync(f, 'utf8');
    addAll(jsDynamicIds, /\bid=["']([A-Za-z0-9_${}-]+)["']/g, txt);
    addAll(jsDynamicIds, /getElementById\(\s*['"]([A-Za-z0-9_-]+)['"]\s*\)/g, txt);
    addAll(jsDynamicIds, /querySelector(?:All)?\(\s*['"]#([A-Za-z0-9_-]+)['"]/g, txt);
    addAll(dataAttrs, /\b(data-[a-z0-9-]+)\b/g, txt);
    addAll(storageKeys, /(?:localStorage|sessionStorage)\.(?:getItem|setItem|removeItem)\(\s*['"]([^'"]+)['"]/g, txt);
    addAll(storageKeys, /(?:STORAGE_KEY|THEME_KEY|PREFS_KEY|CHATS_STORAGE_KEY|DB_NAME)\s*=\s*['"]([^'"]+)['"]/g, txt);
    addAll(storageKeys, /indexedDB\.open\(\s*['"]([^'"]+)['"]/g, txt);
    addAll(storageKeys, /caches\.(?:open|delete|match)\(\s*['"]([^'"]+)['"]/g, txt);
    addAll(customEvents, /new\s+CustomEvent\(\s*['"]([^'"]+)['"]/g, txt);
    addAll(customEvents, /addEventListener\(\s*['"]([a-zA-Z0-9:_-]+)['"]/g, txt);
    addAll(nsExports, /\b(?:ns|MatInteractiva)\.(?:Views\.)?([A-Za-z0-9_]+)\s*=/g, txt);
    addAll(jsCssClasses, /classList\.(?:add|remove|toggle|contains)\(\s*['"]([A-Za-z0-9_-]+)['"]/g, txt);
    addAll(jsCssClasses, /querySelector(?:All)?\(\s*['"]\.([A-Za-z0-9_-]+)['"]/g, txt);
  }

  for (const f of cssFiles) {
    const txt = fs.readFileSync(f, 'utf8');
    addAll(dataAttrs, /\[(data-[a-z0-9-]+)/gi, txt);
  }

  return {
    generatedAt: new Date().toISOString(),
    mode,
    counts: {
      htmlIds: htmlIds.size,
      jsDynamicIds: jsDynamicIds.size,
      dataAttrs: dataAttrs.size,
      storageKeys: storageKeys.size,
      customEvents: customEvents.size,
      nsExports: nsExports.size,
      jsCssClasses: jsCssClasses.size
    },
    htmlIds: [...htmlIds].sort(),
    jsDynamicIds: [...jsDynamicIds].sort(),
    dataAttrs: [...dataAttrs].sort(),
    storageKeys: [...storageKeys].sort(),
    customEvents: [...customEvents].sort(),
    nsExports: [...nsExports].sort(),
    jsCssClasses: [...jsCssClasses].sort()
  };
}

function diffLists(beforeArr, afterArr) {
  const b = new Set(beforeArr || []);
  const a = new Set(afterArr || []);
  const added = [...a].filter((x) => !b.has(x));
  const removed = [...b].filter((x) => !a.has(x));
  const kept = [...b].filter((x) => a.has(x));
  return { keptCount: kept.length, added, removed };
}

const snapshot = collectContracts();

if (mode === 'before') {
  const outPath = path.join(ROOT, 'docs/v5/baseline/contracts-before.json');
  fs.writeFileSync(outPath, JSON.stringify(snapshot, null, 2));
  console.log('Wrote', outPath, snapshot.counts);
} else {
  const afterPath = path.join(ROOT, 'docs/v5/contracts-after.json');
  fs.writeFileSync(afterPath, JSON.stringify(snapshot, null, 2));

  const beforePath = path.join(ROOT, 'docs/v5/baseline/contracts-before.json');
  const before = JSON.parse(fs.readFileSync(beforePath, 'utf8'));

  const categories = ['htmlIds', 'jsDynamicIds', 'dataAttrs', 'storageKeys', 'customEvents', 'nsExports', 'jsCssClasses'];
  const lines = [
    '# Diff de Contratos (Antes vs. Después) — MateTic v5',
    '',
    `Generado: ${snapshot.generatedAt}`,
    '',
    '| Categoría | Conservados | Añadidos | Quitados |',
    '|---|---:|---:|---:|'
  ];

  const details = [];
  for (const cat of categories) {
    const d = diffLists(before[cat], snapshot[cat]);
    lines.push(`| \`${cat}\` | ${d.keptCount} | ${d.added.length} | ${d.removed.length} |`);
    if (d.added.length || d.removed.length) {
      details.push(`## ${cat}`);
      if (d.removed.length) {
        details.push('### Quitados');
        d.removed.forEach((x) => details.push(`- \`${x}\``));
      }
      if (d.added.length) {
        details.push('### Añadidos');
        d.added.forEach((x) => details.push(`- \`${x}\``));
      }
      details.push('');
    }
  }

  const diffMd = [...lines, '', ...details].join('\n');
  const diffPath = path.join(ROOT, 'docs/v5/contracts-diff.md');
  fs.writeFileSync(diffPath, diffMd);
  console.log('Wrote', afterPath, 'and', diffPath, snapshot.counts);
}
