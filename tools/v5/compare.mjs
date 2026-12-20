#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const BEFORE_DIR = path.join(ROOT, 'docs/v5/screenshots/before');
const AFTER_DIR = path.join(ROOT, 'docs/v5/screenshots/after');
const OUT_REPORT = path.join(ROOT, 'docs/v5/screenshots/diff-report.json');

const pyScript = `
import json, os, sys
from PIL import Image, ImageChops

before_dir, after_dir = sys.argv[1], sys.argv[2]

def diff_pct(p1, p2, circle_only=False):
    im1 = Image.open(p1).convert('RGB')
    im2 = Image.open(p2).convert('RGB')
    if im1.size != im2.size:
        im2 = im2.resize(im1.size)
    d = ImageChops.difference(im1, im2)
    w, h = im1.size
    get_px = getattr(d, 'get_flattened_data', d.getdata)
    px = list(get_px())
    if circle_only:
        cx, cy = w / 2.0, h / 2.0
        r2 = max(1.0, (min(w, h) / 2.0 - 2.5)) ** 2
        inside = [(r, g, b) for idx, (r, g, b) in enumerate(px) if ((idx % w) - cx) ** 2 + ((idx // w) - cy) ** 2 <= r2]
        changed = sum(1 for r, g, b in inside if r > 12 or g > 12 or b > 12)
        return round((changed / len(inside)) * 100.0, 2) if inside else 0.0
    changed = sum(1 for r, g, b in px if r > 12 or g > 12 or b > 12)
    total = len(px)
    return round((changed / total) * 100.0, 2) if total else 0.0

results = []
for f in sorted(os.listdir(before_dir)):
    if not f.endswith('.png'):
        continue
    p1 = os.path.join(before_dir, f)
    p2 = os.path.join(after_dir, f)
    if os.path.exists(p2):
        results.append({'file': f, 'pixelDiffPct': diff_pct(p1, p2)})

fab_results = []
fab_b = os.path.join(before_dir, 'fab-crops')
fab_a = os.path.join(after_dir, 'fab-crops')
if os.path.isdir(fab_b) and os.path.isdir(fab_a):
    for f in sorted(os.listdir(fab_b)):
        if not f.endswith('.png'):
            continue
        p1 = os.path.join(fab_b, f)
        p2 = os.path.join(fab_a, f)
        if os.path.exists(p2):
            fab_results.append({'file': f, 'pixelDiffPct': diff_pct(p1, p2, circle_only=True)})

print(json.dumps({'screenshots': results, 'fabCrops': fab_results}))
`;

const pyOut = JSON.parse(execFileSync('python', ['-c', pyScript, BEFORE_DIR, AFTER_DIR], { encoding: 'utf8' }));
const beforeLayout = JSON.parse(fs.readFileSync(path.join(BEFORE_DIR, 'layout-report.json'), 'utf8'));
const afterLayout = JSON.parse(fs.readFileSync(path.join(AFTER_DIR, 'layout-report.json'), 'utf8'));

const afterByFile = new Map(afterLayout.items.map((x) => [x.file, x]));
const beforeByFile = new Map(beforeLayout.items.map((x) => [x.file, x]));

const PRIORITY = {
  'matetic-ai': { tier: 'P0', minPx: 30, minContainers: 4 },
  inicio: { tier: 'P0', minPx: 30, minContainers: 4 },
  calculadora: { tier: 'P1', minPx: 25, minContainers: 3 },
  'practica-diaria': { tier: 'P1', minPx: 25, minContainers: 3 },
  'mapa-conceptual': { tier: 'P1', minPx: 25, minContainers: 3 }
};

const enriched = pyOut.screenshots.map((item) => {
  const b = beforeByFile.get(item.file);
  const a = afterByFile.get(item.file);
  let containersMoved = 0;
  const movedDetails = [];
  if (b && a && b.mainContainers && a.mainContainers) {
    const keys = new Set([...Object.keys(b.mainContainers), ...Object.keys(a.mainContainers)]);
    for (const k of keys) {
      const rb = b.mainContainers[k];
      const ra = a.mainContainers[k];
      if (!rb || !ra) {
        containersMoved++;
        movedDetails.push(`${k}:structural`);
        continue;
      }
      const dx = Math.abs(rb.x - ra.x);
      const dy = Math.abs(rb.y - ra.y);
      const dw = Math.abs(rb.width - ra.width);
      const dh = Math.abs(rb.height - ra.height);
      if (Math.max(dx, dy, dw, dh) > 16) {
        containersMoved++;
        movedDetails.push(`${k}:maxDelta=${Math.max(dx, dy, dw, dh)}px`);
      }
    }
  }
  const screen = a?.screen || item.file.split('__')[0];
  const rule = PRIORITY[screen] || { tier: 'P2', minPx: 15, minContainers: 2 };
  const meetsThreshold = item.pixelDiffPct >= rule.minPx && containersMoved >= rule.minContainers;
  return {
    ...item,
    screen,
    tier: rule.tier,
    containersMoved,
    movedDetails,
    meetsThreshold
  };
});

const summary = {
  generatedAt: new Date().toISOString(),
  totalPairs: enriched.length,
  fabCrops: pyOut.fabCrops,
  afterConsoleErrors: afterLayout.consoleErrors || [],
  pairs: enriched
};

fs.writeFileSync(OUT_REPORT, JSON.stringify(summary, null, 2));
console.log(`COMPARE_OK pairs=${enriched.length} fabCrops=${pyOut.fabCrops.length}`);
