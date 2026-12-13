/* ==========================================================================
   MATETIC - Evaluación Diagnóstica Inicial Opcional y Ruta de Estudio
   Archivo: js/tools/diagnostic-route.js
   Ofrece un diagnóstico adaptativo general opcional al abrir la aplicación,
   guarda los resultados en matetic_diagnostico_v1, genera un Mapa Mental
   visual de prerrequisitos y muestra una Ruta de Estudio específica.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const STORAGE_KEY = 'matetic_diagnostico_v1';

  const PREREQUISITE_MAP = {
    notacion_matematica: {
      target: { subjectId: 'notacion-matematica', topicId: 'not-1', title: 'Expresiones y Notación Formal' },
      prereqs: [
        { subjectId: 'aritmetica', topicId: 'arit-1', title: 'Números Reales y Jerarquía', reason: 'afianza el orden simbólico y la lectura de expresiones' }
      ]
    },
    aritmetica: {
      target: { subjectId: 'aritmetica', topicId: 'arit-2', title: 'Fracciones, MCM/MCD y Proporciones' },
      prereqs: [
        { subjectId: 'aritmetica', topicId: 'arit-1', title: 'Números Reales y Leyes de Exponentes', reason: 'es la base para operar potencias, raíces y signos sin errores' }
      ]
    },
    algebra: {
      target: { subjectId: 'algebra', topicId: 'alg-1', title: 'Factorización y Ruffini' },
      prereqs: [
        { subjectId: 'aritmetica', topicId: 'arit-1', title: 'Jerarquía y Leyes de Exponentes', reason: 'permite manipular potencias y coeficientes antes de factorizar' },
        { subjectId: 'aritmetica', topicId: 'arit-2', title: 'Fracciones y Divisibilidad', reason: 'facilita simplificar expresiones racionales y hallar factores comunes' }
      ]
    },
    geometria_euclidiana: {
      target: { subjectId: 'geometria', topicId: 'geo-1', title: 'Triángulos, Pitágoras y Semejanza' },
      prereqs: [
        { subjectId: 'aritmetica', topicId: 'arit-2', title: 'Razones y Proporciones', reason: 'es indispensable para Tales y semejanza de triángulos' },
        { subjectId: 'algebra', topicId: 'alg-3', title: 'Ecuaciones Lineales y Cuadráticas', reason: 'permite despejar lados y ángulos desconocidos' }
      ]
    },
    geometria_analitica: {
      target: { subjectId: 'geometria-analitica', topicId: 'ga-1', title: 'Rectas y Secciones Cónicas' },
      prereqs: [
        { subjectId: 'algebra', topicId: 'alg-3', title: 'Completar Cuadrados y Ecuaciones', reason: 'transforma ecuaciones generales de cónicas a su forma canónica' },
        { subjectId: 'geometria', topicId: 'geo-1', title: 'Teorema de Pitágoras', reason: 'sustenta la fórmula de distancia entre dos puntos y radios' }
      ]
    },
    trigonometria: {
      target: { subjectId: 'trigonometria', topicId: 'trig-1', title: 'Razones e Identidades Trigonométricas' },
      prereqs: [
        { subjectId: 'geometria', topicId: 'geo-1', title: 'Triángulos Rectángulos y Pitágoras', reason: 'da sentido geométrico a seno, coseno y tangente' },
        { subjectId: 'algebra', topicId: 'alg-1', title: 'Factorización Algebraica', reason: 'ayuda a simplificar y demostrar identidades trigonométricas' }
      ]
    },
    funciones: {
      target: { subjectId: 'funciones', topicId: 'func-1', title: 'Dominio, Rango y Composición' },
      prereqs: [
        { subjectId: 'algebra', topicId: 'alg-4', title: 'Inecuaciones y Valor Absoluto', reason: 'determina intervalos válidos del dominio y restricciones' },
        { subjectId: 'algebra', topicId: 'alg-2', title: 'Radicales y Denominadores', reason: 'evita divisiones entre cero y raíces negativas' }
      ]
    },
    limites: {
      target: { subjectId: 'limites', topicId: 'lim-2', title: 'Límites e Indeterminaciones 0/0' },
      prereqs: [
        { subjectId: 'algebra', topicId: 'alg-1', title: 'Factorización y Ruffini', reason: 'elimina factores que causan 0/0 en límites algebraicos' },
        { subjectId: 'algebra', topicId: 'alg-2', title: 'Racionalización con Conjugado', reason: 'resuelve límites con raíces cuadradas en numerador o denominador' },
        { subjectId: 'funciones', topicId: 'func-1', title: 'Análisis de Funciones y Asíntotas', reason: 'explica el comportamiento lateral e infinito' }
      ]
    },
    calculo_diferencial: {
      target: { subjectId: 'derivadas', topicId: 'der-2', title: 'Reglas de Derivación y Cadena' },
      prereqs: [
        { subjectId: 'algebra', topicId: 'alg-1', title: 'Álgebra y Leyes de Exponentes', reason: 'reescribe raíces y cocientes como potencias antes de derivar' },
        { subjectId: 'funciones', topicId: 'func-2', title: 'Funciones Compuestas e Inversas', reason: 'es clave para aplicar correctamente la regla de la cadena' },
        { subjectId: 'limites', topicId: 'lim-1', title: 'Concepto de Límite', reason: 'fundamenta el cociente incremental y la recta tangente' }
      ]
    },
    calculo_integral: {
      target: { subjectId: 'integrales', topicId: 'int-1', title: 'Integrales Definidas e Indefinidas' },
      prereqs: [
        { subjectId: 'derivadas', topicId: 'der-2', title: 'Derivadas y Regla de la Cadena', reason: 'el cambio de variable u-du invierte directamente la regla de la cadena' },
        { subjectId: 'algebra', topicId: 'alg-1', title: 'Fracciones Parciales y Álgebra', reason: 'descompone integrandos racionales en términos simples' }
      ]
    },
    calculo_avanzado: {
      target: { subjectId: 'calculo', topicId: 'calc-1', title: 'Series, Parciales y Multivariable' },
      prereqs: [
        { subjectId: 'derivadas', topicId: 'der-2', title: 'Derivadas en Una Variable', reason: 'se aplica directo al calcular derivadas parciales y gradientes' },
        { subjectId: 'integrales', topicId: 'int-1', title: 'Técnicas de Integración', reason: 'permite resolver integrales dobles e iteradas' }
      ]
    },
    algebra_lineal_edo: {
      target: { subjectId: 'algebra-lineal', topicId: 'lin-1', title: 'Vectores, Matrices y EDO' },
      prereqs: [
        { subjectId: 'algebra', topicId: 'alg-3', title: 'Sistemas de Ecuaciones Lineales', reason: 'es la base directa de Gauss, determinantes y Cramer' },
        { subjectId: 'integrales', topicId: 'int-1', title: 'Antiderivadas Básicas', reason: 'se requiere para resolver ecuaciones diferenciales separables' }
      ]
    },
    probabilidad_estadistica: {
      target: { subjectId: 'probabilidad', topicId: 'prob-1', title: 'Probabilidad Condicional y Bayes' },
      prereqs: [
        { subjectId: 'aritmetica', topicId: 'arit-2', title: 'Fracciones y Proporciones', reason: 'permite calcular razones de casos favorables entre totales' },
        { subjectId: 'aritmetica', topicId: 'arit-3', title: 'Combinatoria y Conteo', reason: 'calcula espacios muestrales con permutaciones y combinaciones' }
      ]
    }
  };

  const diagState = {
    view: 'home', // 'home' | 'exam'
    selectedTopics: null, // null = todas las ramas
    questions: [],
    currentIndex: 0,
    selectedOptionIndex: null,
    selectedNodeId: null,
    currentDiff: 'media',
    score: 0
  };

  function getSavedResult() {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function saveResult(res) {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(res));
      return true;
    } catch (_) {
      return false;
    }
  }

  function clearResult() {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
  }

  function escSvg(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function trimLabel(str, maxLen = 24) {
    const s = String(str || '').trim();
    return s.length > maxLen ? `${s.slice(0, maxLen - 1)}…` : s;
  }

  function renderRichSafe(str) {
    const safe = String(str || '').replace(/\\\$/g, 'MXN\\;');
    if (ns.MathRenderer && typeof ns.MathRenderer.formatRichText === 'function') {
      return ns.MathRenderer.formatRichText(safe);
    }
    return safe;
  }

  function renderOptSafe(opt) {
    const str = String(opt || '');
    if (str.includes('$')) return renderRichSafe(str);
    return ns.MathRenderer && typeof ns.MathRenderer.renderMath === 'function'
      ? ns.MathRenderer.renderMath(str, false)
      : str;
  }

  function buildStudyRoute(questions) {
    const topics = (ns.PrepMatTool && ns.PrepMatTool.TOPICS) || [];
    const byTopic = {};
    let correct = 0;

    (questions || []).forEach((q) => {
      if (q.isCorrect) correct++;
      if (!byTopic[q.topic]) {
        const meta = topics.find((t) => t.id === q.topic);
        const prereqInfo = PREREQUISITE_MAP[q.topic] || null;
        byTopic[q.topic] = {
          topicId: q.topic,
          topicName: q.topicName || (meta && meta.name) || q.topic,
          correct: 0,
          total: 0,
          curriculum: meta ? meta.curriculum : null,
          prereqs: prereqInfo ? prereqInfo.prereqs : [],
          targetTopic: prereqInfo ? prereqInfo.target : null
        };
      }
      byTopic[q.topic].total++;
      if (q.isCorrect) byTopic[q.topic].correct++;
    });

    const areas = Object.values(byTopic)
      .map((a) => {
        const pct = a.total > 0 ? Math.round((a.correct / a.total) * 100) : 0;
        const priority = pct < 60 ? 'alta' : (pct < 80 ? 'media' : 'solida');
        return Object.assign({}, a, { pct, priority });
      })
      .sort((a, b) => a.pct - b.pct || a.topicName.localeCompare(b.topicName));

    const total = (questions || []).length;
    return {
      date: new Date().toISOString(),
      total,
      correct,
      percentage: total > 0 ? Math.round((correct / total) * 100) : 0,
      areas
    };
  }

  function buildDiagnosticMindMapData(saved) {
    const areas = Array.isArray(saved && saved.areas) ? saved.areas : [];
    const weakAreas = areas.filter((a) => a.priority !== 'solida').slice(0, 4);
    const strongAreas = areas.filter((a) => a.priority === 'solida').slice(0, 3);

    const prereqSeen = new Set();
    const prereqItems = [];
    weakAreas.forEach((area) => {
      const info = PREREQUISITE_MAP[area.topicId];
      const list = (area.prereqs && area.prereqs.length) ? area.prereqs : (info ? info.prereqs : []);
      list.forEach((p) => {
        if (!prereqSeen.has(p.topicId) && prereqItems.length < 4) {
          prereqSeen.add(p.topicId);
          prereqItems.push({ prereq: p, unlocks: area.topicName });
        }
      });
    });

    const rootNode = {
      id: 'root',
      stage: 0,
      stageLabel: 'Resumen del Diagnóstico',
      title: 'Diagnóstico Inicial General',
      shortTitle: 'Diagnóstico Inicial',
      subtitle: saved ? `${saved.percentage}% (${saved.correct}/${saved.total} aciertos)` : 'Ruta sugerida',
      description: saved
        ? `Obtuviste ${saved.correct} de ${saved.total} aciertos (${saved.percentage}%). Sigue el orden de izquierda a derecha: comienza por las bases previas, continúa con los temas a reforzar y consolida tus fortalezas.`
        : 'Ruta personalizada basada en tus respuestas.',
      tone: 'root',
      subjectId: weakAreas[0]?.curriculum?.subjectId || null,
      topicId: weakAreas[0]?.curriculum?.topicId || null,
      formulaSubjectId: weakAreas[0]?.curriculum?.subjectId || null,
      practiceTopicId: weakAreas[0]?.topicId || null
    };

    const col1 = (prereqItems.length ? prereqItems : [{ prereq: { title: 'Bases Generales', subjectId: 'aritmetica', topicId: 'arit-1', reason: 'afianza el orden de operaciones y el lenguaje algebraico' }, unlocks: 'todos los temas siguientes' }]).map((item, idx) => {
      const p = item.prereq;
      return {
        id: `base-${idx}`,
        stage: 1,
        stageLabel: 'Paso 1 · Base Previa',
        title: p.title,
        shortTitle: trimLabel(p.title, 22),
        subtitle: '1. BASE PREVIA',
        description: `Antes de avanzar a ${item.unlocks}, repasa "${p.title}" porque ${p.reason}.`,
        tone: 'base',
        subjectId: p.subjectId || null,
        topicId: p.topicId || null,
        formulaSubjectId: p.subjectId || null,
        practiceTopicId: null
      };
    });

    const col2 = (weakAreas.length ? weakAreas : areas.slice(0, 3)).map((a, idx) => {
      const info = PREREQUISITE_MAP[a.topicId];
      const prereqs = (a.prereqs && a.prereqs.length) ? a.prereqs : (info ? info.prereqs : []);
      const prereqNames = prereqs.map((p) => p.title).join(' y ');
      return {
        id: `focus-${idx}`,
        stage: 2,
        stageLabel: `Paso 2 · Área a Reforzar (${a.pct ?? 0}%)`,
        title: a.topicName,
        shortTitle: trimLabel(a.topicName, 22),
        subtitle: `2. REFORZAR (${a.pct ?? 0}%)`,
        description: prereqNames
          ? `Acertaste ${a.correct}/${a.total} (${a.pct}%). Después de repasar ${prereqNames}, estudia la teoría y resuelve ejercicios guiados de ${a.topicName}.`
          : `Acertaste ${a.correct}/${a.total} (${a.pct}%). Dedica una sesión de repaso teórico y práctica progresiva en ${a.topicName}.`,
        tone: 'focus',
        priority: a.priority,
        subjectId: a.curriculum?.subjectId || null,
        topicId: a.curriculum?.topicId || null,
        formulaSubjectId: a.curriculum?.subjectId || null,
        practiceTopicId: a.topicId || null
      };
    });

    const col3 = (strongAreas.length ? strongAreas : [{ topicName: 'Meta: Dominio Global', pct: saved ? saved.percentage : 100, correct: saved?.correct || 0, total: saved?.total || 0 }]).map((s, idx) => ({
      id: `ok-${idx}`,
      stage: 3,
      stageLabel: 'Paso 3 · Fortaleza Dominada',
      title: s.topicName,
      shortTitle: trimLabel(s.topicName, 18),
      subtitle: '3. DOMINADO',
      description: s.total
        ? `Dominaste ${s.correct}/${s.total} (${s.pct}%) en ${s.topicName}. Estás listo para retos cronometrados o simulacros de PrepMat.`
        : 'Mantén este nivel practicando simulacros oficiales y problemas combinados.',
      tone: 'ok',
      subjectId: s.curriculum?.subjectId || null,
      topicId: s.curriculum?.topicId || null,
      formulaSubjectId: s.curriculum?.subjectId || null,
      practiceTopicId: s.topicId || null
    }));

    return { rootNode, col1, col2, col3, allNodes: [rootNode, ...col1, ...col2, ...col3] };
  }

  function buildDiagnosticMindMapSvg(saved, selectedNodeId = null) {
    const { rootNode, col1, col2, col3 } = buildDiagnosticMindMapData(saved);
    const activeId = selectedNodeId || (col1[0]?.id || 'root');

    const maxRows = Math.max(col1.length, col2.length, col3.length, 2);
    const rowH = 70;
    const height = Math.max(264, maxRows * rowH + 80);
    const rootY = Math.round(height / 2);

    const yPos = (idx, len) => {
      const span = (len - 1) * rowH;
      return Math.round(rootY - span / 2 + idx * rowH);
    };

    const lines = [];
    const nodes = [];

    nodes.push(`
      <g class="diag-map-node ${activeId === rootNode.id ? 'is-selected' : ''}" role="button" tabindex="0" data-diag-node-id="${rootNode.id}" aria-pressed="${activeId === rootNode.id ? 'true' : 'false'}">
        <rect x="18" y="${rootY - 32}" width="164" height="64" rx="14" fill="url(#diagMapRootGrad)" />
        <text x="100" y="${rootY - 5}" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">${escSvg(rootNode.shortTitle)}</text>
        <text x="100" y="${rootY + 16}" text-anchor="middle" fill="#e0e7ff" font-size="11.5" font-weight="700">${escSvg(rootNode.subtitle)}</text>
      </g>
    `);

    col1.forEach((node, idx) => {
      const cy = yPos(idx, col1.length);
      const isSel = activeId === node.id;
      lines.push(`<path d="M 182 ${rootY} C 215 ${rootY}, 215 ${cy}, 244 ${cy}" fill="none" stroke="#6366f1" stroke-width="2" stroke-opacity="0.55" />`);
      nodes.push(`
        <g class="diag-map-node ${isSel ? 'is-selected' : ''}" role="button" tabindex="0" data-diag-node-id="${node.id}" aria-pressed="${isSel ? 'true' : 'false'}">
          <rect x="244" y="${cy - 25}" width="188" height="50" rx="12" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="${isSel ? '2.6' : '1.5'}" />
          <text x="338" y="${cy - 5}" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="800">${escSvg(node.subtitle)}</text>
          <text x="338" y="${cy + 13}" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">${escSvg(node.shortTitle)}</text>
        </g>
      `);
    });

    col2.forEach((node, idx) => {
      const cy = yPos(idx, col2.length);
      const srcIdx = Math.min(idx, col1.length - 1);
      const srcY = yPos(srcIdx, col1.length);
      const isSel = activeId === node.id;
      lines.push(`<path d="M 432 ${srcY} C 460 ${srcY}, 460 ${cy}, 484 ${cy}" fill="none" stroke="#f59e0b" stroke-width="2" stroke-opacity="0.6" />`);
      const stroke = node.priority === 'alta' ? '#f59e0b' : '#4f46e5';
      nodes.push(`
        <g class="diag-map-node ${isSel ? 'is-selected' : ''}" role="button" tabindex="0" data-diag-node-id="${node.id}" aria-pressed="${isSel ? 'true' : 'false'}">
          <rect x="484" y="${cy - 25}" width="192" height="50" rx="12" fill="rgba(245,158,11,0.12)" stroke="${stroke}" stroke-width="${isSel ? '2.6' : '1.5'}" />
          <text x="580" y="${cy - 5}" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="800">${escSvg(node.subtitle)}</text>
          <text x="580" y="${cy + 13}" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">${escSvg(node.shortTitle)}</text>
        </g>
      `);
    });

    col3.forEach((node, idx) => {
      const cy = yPos(idx, col3.length);
      const srcIdx = Math.min(idx, col2.length - 1);
      const srcY = yPos(srcIdx, col2.length);
      const isSel = activeId === node.id;
      lines.push(`<path d="M 676 ${srcY} C 700 ${srcY}, 700 ${cy}, 720 ${cy}" fill="none" stroke="#10b981" stroke-width="2" stroke-opacity="0.55" />`);
      nodes.push(`
        <g class="diag-map-node ${isSel ? 'is-selected' : ''}" role="button" tabindex="0" data-diag-node-id="${node.id}" aria-pressed="${isSel ? 'true' : 'false'}">
          <rect x="720" y="${cy - 25}" width="146" height="50" rx="12" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="${isSel ? '2.6' : '1.5'}" />
          <text x="793" y="${cy - 5}" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="800">${escSvg(node.subtitle)}</text>
          <text x="793" y="${cy + 13}" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">${escSvg(node.shortTitle)}</text>
        </g>
      `);
    });

    return `
      <svg class="diag-mindmap-svg" viewBox="0 0 882 ${height}" role="group" aria-label="Mapa mental interactivo de tu ruta de estudio">
        <defs>
          <linearGradient id="diagMapRootGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#2563eb" />
            <stop offset="100%" stop-color="#4f46e5" />
          </linearGradient>
        </defs>
        <text x="338" y="24" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11" font-weight="800">PASO 1 · BASES NECESARIAS</text>
        <text x="580" y="24" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11" font-weight="800">PASO 2 · ÁREAS A REFORZAR</text>
        <text x="793" y="24" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="11" font-weight="800">PASO 3 · FORTALEZAS</text>
        ${lines.join('')}
        ${nodes.join('')}
      </svg>
    `;
  }

  function renderMindMapDetailMarkup(node) {
    if (!node) return '';
    return `
      <div class="diag-detail-head">
        <span class="diag-detail-stage is-${node.tone}">${escSvg(node.stageLabel)}</span>
        <strong class="diag-detail-title">${escSvg(node.title)}</strong>
      </div>
      <p class="diag-detail-desc">${escSvg(node.description)}</p>
      <div class="diag-route-actions">
        ${node.subjectId && node.topicId ? `
          <button type="button" class="btn btn-primary btn-sm" data-diag-go-subj="${node.subjectId}" data-diag-go-topic="${node.topicId}">📖 Ir a Teoría</button>
        ` : ''}
        ${node.formulaSubjectId ? `
          <button type="button" class="btn btn-outline btn-sm" data-diag-go-formulas="${node.formulaSubjectId}">📄 Ver Fórmulas</button>
        ` : ''}
        ${node.practiceTopicId ? `
          <button type="button" class="btn btn-outline btn-sm" data-diag-practice-topic="${node.practiceTopicId}">⚡ Practicar en PrepMat</button>
        ` : ''}
      </div>
    `;
  }

  function maybeShowFirstLaunchModal(options = {}) {
    if (typeof document === 'undefined' || !document.body) return false;
    const prefs = ns.Preferences?.getPreferences ? ns.Preferences.getPreferences() : {};
    if (prefs.diagnosticPromptSeen || getSavedResult()) return false;
    if (document.getElementById('diagnostic-welcome-modal')) return false;
    if (document.getElementById('study-plan-modal') || document.documentElement.classList.contains('has-open-overlay')) return false;

    const modal = document.createElement('div');
    modal.id = 'diagnostic-welcome-modal';
    modal.className = 'study-plan-modal no-print';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'diag-welcome-title');

    modal.innerHTML = `
      <div class="study-plan-window diag-welcome-window">
        <div class="study-plan-head">
          <div>
            <span class="study-plan-eyebrow">EVALUACIÓN INICIAL OPCIONAL</span>
            <h2 id="diag-welcome-title">🧭 ¿Quieres crear tu ruta de estudio ideal?</h2>
            <p class="study-plan-sub">Realiza un diagnóstico rápido de 12 reactivos para detectar qué temas previos debes repasar primero. Se generará un mapa mental con tu ruta en <strong>Mi Ruta y Diagnóstico</strong>.</p>
          </div>
        </div>
        <div class="diag-welcome-actions">
          <button type="button" class="btn btn-primary" id="btn-diag-welcome-start">▶ Hacer evaluación diagnóstica</button>
          <button type="button" class="btn btn-outline" id="btn-diag-welcome-skip">Ahora no, ir a la app</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    const markSeen = () => {
      try { ns.Preferences?.setPreference?.('diagnosticPromptSeen', true); } catch (_) {}
      modal.remove();
    };

    modal.querySelector('#btn-diag-welcome-start')?.addEventListener('click', () => {
      ns.Haptics?.confirm?.();
      markSeen();
      if (typeof options.onStart === 'function') options.onStart();
    });

    modal.querySelector('#btn-diag-welcome-skip')?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      markSeen();
      if (typeof options.onSkip === 'function') options.onSkip();
    });

    return true;
  }

  function startDiagnosticExam(container) {
    const PM = ns.PrepMatTool;
    if (!PM || !PM.QuestionGenerator || !PM.ExamEngine) return;

    const allTopics = PM.TOPICS.map((t) => t.id);
    const chosenTopics = (Array.isArray(diagState.selectedTopics) && diagState.selectedTopics.length > 0)
      ? diagState.selectedTopics
      : allTopics;
    const shuffled = PM.ExamEngine.fisherYates(chosenTopics);
    const count = 12;

    diagState.currentDiff = 'media';
    diagState.score = 0;
    diagState.currentIndex = 0;
    diagState.selectedOptionIndex = null;
    diagState.questions = [];

    const used = new Set();
    for (let i = 0; i < count; i++) {
      const tId = shuffled[i % shuffled.length];
      let gen = PM.QuestionGenerator.generate(tId, 'all', diagState.currentDiff, 'mixed');
      for (let k = 0; k < 15 && used.has(PM.ExamEngine.normalizeStatement(gen.question)); k++) {
        gen = PM.QuestionGenerator.generate(tId, 'all', diagState.currentDiff, 'mixed');
      }
      used.add(PM.ExamEngine.normalizeStatement(gen.question));
      diagState.questions.push(PM.ExamEngine.prepareQuestion(gen));
    }

    diagState.view = 'exam';
    renderDiagnosticView(container);
  }

  function renderExamScreen(container) {
    const q = diagState.questions[diagState.currentIndex];
    if (!q) {
      diagState.view = 'home';
      renderDiagnosticView(container);
      return;
    }
    const total = diagState.questions.length;
    const cur = diagState.currentIndex + 1;
    const pct = Math.round((cur / total) * 100);
    const letters = ['A', 'B', 'C', 'D'];
    const diffNames = { sencilla: 'Base', media: 'Intermedio', alta: 'Avanzado' };

    container.innerHTML = `
      <section class="content-card diag-exam-card">
        <div class="diag-exam-head">
          <div>
            <span class="prepmat-exam-kicker">Evaluación Diagnóstica General</span>
            <h2>Reactivo ${cur} de ${total} · ${q.topicName}</h2>
          </div>
          <div class="diag-exam-badges">
            <span class="prepmat-meta-pill is-adaptive">🧭 Adaptativo: ${diffNames[q.difficulty] || 'Intermedio'}</span>
            <button type="button" class="btn btn-outline btn-sm" id="btn-diag-cancel">✕ Cancelar</button>
          </div>
        </div>
        <div class="progress-track" style="margin:0.65rem 0 1rem;">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>

        <div class="prepmat-question-statement">${renderRichSafe(q.question)}</div>

        <div class="prepmat-options-grid" role="radiogroup" aria-label="Opciones del diagnóstico">
          ${q.options.map((opt, idx) => `
            <button type="button" class="prepmat-option-btn ${diagState.selectedOptionIndex === idx ? 'selected' : ''}" data-diag-opt="${idx}" aria-pressed="${diagState.selectedOptionIndex === idx ? 'true' : 'false'}">
              <span class="option-letter">${letters[idx]}</span>
              <span class="prepmat-option-label">${renderOptSafe(opt)}</span>
            </button>
          `).join('')}
        </div>

        <div class="diag-exam-footer">
          <button type="button" class="btn btn-primary" id="btn-diag-next" ${diagState.selectedOptionIndex === null ? 'disabled' : ''}>
            ${cur < total ? 'Confirmar y siguiente →' : 'Finalizar y generar Mapa Mental ✓'}
          </button>
        </div>
      </section>
    `;

    container.querySelectorAll('[data-diag-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ns.Haptics?.light?.();
        diagState.selectedOptionIndex = Number(btn.getAttribute('data-diag-opt'));
        container.querySelectorAll('[data-diag-opt]').forEach((b) => {
          const on = Number(b.getAttribute('data-diag-opt')) === diagState.selectedOptionIndex;
          b.classList.toggle('selected', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        const nextBtn = container.querySelector('#btn-diag-next');
        if (nextBtn) nextBtn.disabled = false;
      });
    });

    container.querySelector('#btn-diag-cancel')?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      diagState.view = 'home';
      renderDiagnosticView(container);
    });

    container.querySelector('#btn-diag-next')?.addEventListener('click', () => {
      if (diagState.selectedOptionIndex === null) return;
      q.userSelectedIndex = diagState.selectedOptionIndex;
      q.isAnswered = true;
      q.isCorrect = diagState.selectedOptionIndex === q.correctIndex;
      if (q.isCorrect) diagState.score++;

      const PM = ns.PrepMatTool;
      const nextIdx = diagState.currentIndex + 1;
      if (nextIdx < total && PM && PM.QuestionGenerator && PM.ExamEngine) {
        const order = ['sencilla', 'media', 'alta'];
        const curPos = Math.max(0, order.indexOf(diagState.currentDiff));
        diagState.currentDiff = order[q.isCorrect ? Math.min(2, curPos + 1) : Math.max(0, curPos - 1)];
        const slot = diagState.questions[nextIdx];
        const regen = PM.QuestionGenerator.generate(slot.topic, 'all', diagState.currentDiff, 'mixed');
        diagState.questions[nextIdx] = PM.ExamEngine.prepareQuestion(regen);
        diagState.currentIndex = nextIdx;
        diagState.selectedOptionIndex = null;
        ns.Haptics?.confirm?.();
        renderExamScreen(container);
      } else {
        const result = buildStudyRoute(diagState.questions);
        saveResult(result);
        try { ns.Preferences?.setPreference?.('diagnosticPromptSeen', true); } catch (_) {}
        diagState.view = 'home';
        ns.Haptics?.achievement?.();
        ns.refreshGlobalHeaderStats?.();
        renderDiagnosticView(container);
      }
    });
  }

  function renderDiagnosticView(container) {
    if (!container) return;
    if (diagState.view === 'exam') {
      renderExamScreen(container);
      return;
    }

    const PM = ns.PrepMatTool;
    const topics = (PM && PM.TOPICS) || [];
    const saved = getSavedResult();
    const activeTopicIds = Array.isArray(diagState.selectedTopics) && diagState.selectedTopics.length
      ? new Set(diagState.selectedTopics)
      : new Set(topics.map((t) => t.id));

    const priorityGroups = saved ? {
      alta: (saved.areas || []).filter((a) => a.priority === 'alta'),
      media: (saved.areas || []).filter((a) => a.priority === 'media'),
      solida: (saved.areas || []).filter((a) => a.priority === 'solida')
    } : null;

    const renderDetailedArea = (area, badgeText, cls) => {
      const info = PREREQUISITE_MAP[area.topicId];
      const prereqs = (area.prereqs && area.prereqs.length) ? area.prereqs : (info ? info.prereqs : []);
      const target = area.targetTopic || (info ? info.target : null);
      const needsStudy = area.priority !== 'solida';

      return `
        <article class="diag-route-row ${cls}">
          <div class="diag-route-info">
            <div class="diag-route-title-line">
              <span class="diag-priority-pill ${cls}">${badgeText}</span>
              <strong>${area.topicName}</strong>
              <span class="diag-route-score">${area.correct}/${area.total} aciertos (${area.pct}%)</span>
            </div>
            ${needsStudy && prereqs.length ? `
              <p class="diag-route-guidance">
                <strong>Ruta recomendada:</strong> antes de profundizar en <em>${target ? target.title : area.topicName}</em>, repasa primero
                ${prereqs.map((p, i) => `${i > 0 ? ' y ' : ''}<strong>${p.title}</strong> (${p.reason})`).join('')}.
              </p>
            ` : `
              <p class="diag-route-guidance">Dominio sólido en esta área; puedes avanzar directo a ejercicios de reto o simulacros.</p>
            `}
            <div class="diag-route-actions">
              ${needsStudy ? prereqs.map((p) => `
                <button type="button" class="btn btn-primary btn-sm" data-diag-go-subj="${p.subjectId}" data-diag-go-topic="${p.topicId}">
                  1. Base: ${p.title}
                </button>
              `).join('') : ''}
              ${area.curriculum ? `
                <button type="button" class="btn ${needsStudy ? 'btn-outline' : 'btn-primary'} btn-sm" data-diag-go-subj="${area.curriculum.subjectId}" data-diag-go-topic="${area.curriculum.topicId}">
                  📖 ${needsStudy ? '2. Tema objetivo' : 'Repasar teoría'}
                </button>
                <button type="button" class="btn btn-outline btn-sm" data-diag-go-formulas="${area.curriculum.subjectId}">📄 Fórmulas</button>
              ` : ''}
            </div>
          </div>
        </article>
      `;
    };

    const mapData = saved ? buildDiagnosticMindMapData(saved) : null;
    if (mapData) {
      const validIds = new Set(mapData.allNodes.map((n) => n.id));
      if (!diagState.selectedNodeId || !validIds.has(diagState.selectedNodeId)) {
        diagState.selectedNodeId = mapData.col1[0]?.id || 'root';
      }
    }
    const activeNode = mapData ? (mapData.allNodes.find((n) => n.id === diagState.selectedNodeId) || mapData.rootNode) : null;

    container.innerHTML = `
      <header class="content-card diag-hero-card">
        <div class="diag-hero-top">
          <div>
            <span class="hero-badge">🧭 MI RUTA DE ESTUDIO Y DIAGNÓSTICO</span>
            <h1 style="margin:0.45rem 0 0.35rem;">Evaluación Inicial y Mapa de Ruta Personalizada</h1>
            <p class="theory-paragraph no-margin">
              Diagnóstico general opcional de 12 reactivos que detecta qué bases previas necesitas reforzar primero y construye un mapa mental claro con tu ruta de estudio.
            </p>
          </div>
          ${saved ? `
            <div class="prepmat-score-ring">
              <strong>${saved.percentage}%</strong>
              <span>${saved.correct}/${saved.total} diagnóstico</span>
            </div>
          ` : ''}
        </div>
      </header>

      ${saved && priorityGroups ? `
        <section class="content-card diag-saved-route-card" aria-label="Mapa mental y ruta de estudio recomendada">
          <div class="diag-saved-head">
            <div>
              <h2>🗺️ Mapa Mental de Tu Ruta de Estudio</h2>
              <p class="theory-paragraph no-margin">Sigue el orden de izquierda a derecha: primero las bases necesarias, luego los temas a reforzar.</p>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="btn-diag-reset">↺ Reiniciar diagnóstico</button>
          </div>
          <div class="diag-mindmap-scroll">
            ${buildDiagnosticMindMapSvg(saved, diagState.selectedNodeId)}
          </div>
          ${mapData ? `
            <div class="diag-mindmap-chips" role="tablist" aria-label="Bloques del mapa mental">
              ${mapData.allNodes.map((n) => `
                <button type="button" class="diag-map-chip is-${n.tone} ${n.id === activeNode?.id ? 'is-selected' : ''}" data-diag-node-id="${n.id}" aria-pressed="${n.id === activeNode?.id ? 'true' : 'false'}">
                  ${escSvg(n.title)}
                </button>
              `).join('')}
            </div>
            <div class="diag-mindmap-detail" id="diag-mindmap-detail" aria-live="polite">
              ${renderMindMapDetailMarkup(activeNode)}
            </div>
          ` : ''}
          <div class="diag-route-list">
            ${priorityGroups.alta.map((a) => renderDetailedArea(a, '🔴 Prioridad alta', 'is-high')).join('')}
            ${priorityGroups.media.map((a) => renderDetailedArea(a, '🟡 Refuerzo', 'is-mid')).join('')}
            ${priorityGroups.solida.map((a) => renderDetailedArea(a, '🟢 Dominada', 'is-ok')).join('')}
          </div>
        </section>
      ` : ''}

      <section class="content-card diag-setup-card" aria-label="Configurar evaluación diagnóstica">
        <h2>${saved ? '↻ Repetir o personalizar diagnóstico general' : '🚀 Comenzar evaluación diagnóstica general (Opcional)'}</h2>
        <div class="diag-topics-select-wrap">
          <span class="prepmat-control-title">Áreas a evaluar (${activeTopicIds.size}/${topics.length}):</span>
          <div class="diag-topics-chips">
            ${topics.map((t) => `
              <label class="diag-topic-check ${activeTopicIds.has(t.id) ? 'is-checked' : ''}">
                <input type="checkbox" data-diag-topic-cb="${t.id}" ${activeTopicIds.has(t.id) ? 'checked' : ''} />
                <span>${t.shortName || t.name}</span>
              </label>
            `).join('')}
          </div>
        </div>

        <div class="diag-start-actions">
          <button type="button" class="btn btn-primary" id="btn-diag-start">▶ Iniciar Diagnóstico General (12 reactivos)</button>
        </div>
      </section>
    `;

    container.querySelectorAll('[data-diag-topic-cb]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const checked = [...container.querySelectorAll('[data-diag-topic-cb]:checked')].map((el) => el.getAttribute('data-diag-topic-cb'));
        diagState.selectedTopics = checked;
        cb.closest('.diag-topic-check')?.classList.toggle('is-checked', cb.checked);
      });
    });

    container.querySelector('#btn-diag-start')?.addEventListener('click', () => {
      ns.Haptics?.confirm?.();
      startDiagnosticExam(container);
    });

    container.querySelector('#btn-diag-reset')?.addEventListener('click', () => {
      ns.Haptics?.confirm?.();
      clearResult();
      ns.refreshGlobalHeaderStats?.();
      renderDiagnosticView(container);
    });

    const bindRouteActionButtons = (scopeEl) => {
      scopeEl.querySelectorAll('[data-diag-go-subj]').forEach((btn) => {
        btn.addEventListener('click', () => {
          ns.Haptics?.light?.();
          ns.App?.openSubject?.(btn.getAttribute('data-diag-go-subj'), btn.getAttribute('data-diag-go-topic'), 'teoria');
        });
      });
      scopeEl.querySelectorAll('[data-diag-go-formulas]').forEach((btn) => {
        btn.addEventListener('click', () => {
          ns.Haptics?.light?.();
          ns.openTool?.('formularios', btn.getAttribute('data-diag-go-formulas'));
        });
      });
      scopeEl.querySelectorAll('[data-diag-practice-topic]').forEach((btn) => {
        btn.addEventListener('click', () => {
          ns.Haptics?.confirm?.();
          ns.openTool?.('prepmat', { topic: btn.getAttribute('data-diag-practice-topic'), autoStart: true });
        });
      });
    };
    bindRouteActionButtons(container);

    if (mapData) {
      const selectMindMapNode = (nodeId) => {
        const found = mapData.allNodes.find((n) => n.id === nodeId);
        if (!found) return;
        diagState.selectedNodeId = nodeId;
        ns.Haptics?.light?.();
        container.querySelectorAll('[data-diag-node-id]').forEach((el) => {
          const isMatch = el.getAttribute('data-diag-node-id') === nodeId;
          el.classList.toggle('is-selected', isMatch);
          el.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
          const rect = el.tagName?.toLowerCase() === 'g' ? el.querySelector('rect') : null;
          if (rect && found.tone !== 'root') {
            rect.setAttribute('stroke-width', isMatch ? '2.6' : '1.5');
          }
        });
        const detailEl = container.querySelector('#diag-mindmap-detail');
        if (detailEl) {
          detailEl.innerHTML = renderMindMapDetailMarkup(found);
          bindRouteActionButtons(detailEl);
        }
      };

      container.querySelectorAll('[data-diag-node-id]').forEach((el) => {
        el.addEventListener('click', () => selectMindMapNode(el.getAttribute('data-diag-node-id')));
        el.addEventListener('keydown', (ev) => {
          if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            selectMindMapNode(el.getAttribute('data-diag-node-id'));
          }
        });
      });
    }
  }

  ns.DiagnosticRoute = {
    STORAGE_KEY,
    PREREQUISITE_MAP,
    getSavedResult,
    saveResult,
    clearResult,
    buildStudyRoute,
    buildDiagnosticMindMapData,
    buildDiagnosticMindMapSvg,
    maybeShowFirstLaunchModal,
    renderDiagnosticView
  };
})(window.MatInteractiva);
