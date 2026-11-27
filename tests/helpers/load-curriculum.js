'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT_DIR = path.resolve(__dirname, '..', '..');

function getCurriculumRelativeFiles() {
  const topicsDir = path.join(ROOT_DIR, 'js', 'data', 'topics');
  const topicFiles = fs.readdirSync(topicsDir)
    .filter((f) => f.endsWith('.js'))
    .sort()
    .map((f) => `js/data/topics/${f}`);
  return ['js/data/curriculum-registry.js', ...topicFiles];
}

function loadCurriculumIntoGlobal() {
  global.window = global.window || { MatInteractiva: {} };
  global.window.MatInteractiva = global.window.MatInteractiva || {};
  const files = getCurriculumRelativeFiles();
  for (const rel of files) {
    const abs = path.join(ROOT_DIR, rel);
    delete require.cache[require.resolve(abs)];
    require(abs);
  }
  return global.window.MatInteractiva.Curriculum;
}

module.exports = {
  getCurriculumRelativeFiles,
  loadCurriculumIntoGlobal
};
