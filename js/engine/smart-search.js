/* ==========================================================================
   MATETIC - Buscador Global Inteligente por Frases, Fragmentos y Sinónimos
   Archivo: js/engine/smart-search.js
   Permite buscar con frases naturales ("area bajo la curva", "quitar raiz",
   "formula chicharronera"), palabras cortas o errores tipográficos leves,
   indicando a qué tema o herramienta hace referencia.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const STOPWORDS = new Set([
    'como', 'cual', 'cuales', 'para', 'que', 'sirve', 'hacer', 'una', 'uno',
    'unas', 'unos', 'los', 'las', 'del', 'con', 'sin', 'por', 'sobre', 'entre',
    'esto', 'esta', 'tengo', 'duda', 'ayuda', 'entiendo', 'explica', 'explicame',
    'resolver', 'calcular', 'sacar', 'tema', 'temas', 'donde', 'cuando', 'algo',
    'sobre', 'todo', 'muy', 'mas', 'menos', 'pero', 'porque', 'ese', 'eso', 'esa'
  ]);

  // Frases coloquiales y conceptos clave -> IDs de tema o herramienta
  const INTENT_SYNONYMS = [
    { phrases: ['chicharronera', 'formula general', 'ecuacion cuadratica', 'segundo grado', 'discriminante'], targets: ['alg-3'], label: 'Ecuaciones cuadráticas / fórmula general' },
    { phrases: ['factorizar', 'factorizacion', 'ruffini', 'division sintetica', 'trinomio', 'diferencia de cuadrados'], targets: ['alg-1'], label: 'Factorización y Ruffini' },
    { phrases: ['racionalizar', 'conjugado', 'quitar raiz', 'quitar la raiz', 'radical en el denominador'], targets: ['alg-2'], label: 'Racionalización y radicales' },
    { phrases: ['quebrados', 'fracciones', 'comun denominador', 'mcm', 'mcd', 'simplificar fraccion'], targets: ['arit-2', 'arit-1'], label: 'Fracciones y divisibilidad' },
    { phrases: ['area bajo la curva', 'sumas de riemann', 'riemann', 'integral definida'], targets: ['int-1', 'int-4'], label: 'Integral definida y área bajo la curva' },
    { phrases: ['antiderivada', 'constante c', 'integracion por partes', 'sustitucion u', 'tabular'], targets: ['int-1', 'int-2', 'int-3'], label: 'Integrales y métodos de integración' },
    { phrases: ['pendiente', 'recta tangente', 'velocidad instantanea', 'tasa de cambio', 'regla de la cadena', 'derivar'], targets: ['der-1', 'der-2', 'der-5'], label: 'Derivadas y recta tangente' },
    { phrases: ['maximo y minimo', 'optimizacion', 'puntos criticos', 'concavidad'], targets: ['der-4', 'der-6'], label: 'Máximos, mínimos y optimización' },
    { phrases: ['0/0', 'indeterminacion', 'indeterminado', 'hopital', 'lhopital', 'tiende a infinito', 'limites laterales'], targets: ['lim-1', 'lim-2', 'lim-4'], label: 'Límites e indeterminaciones' },
    { phrases: ['sohcahtoa', 'cateto', 'hipotenusa', 'seno', 'coseno', 'tangente', 'triangulo rectangulo'], targets: ['trig-1', 'geo-1'], label: 'Trigonometría y Pitágoras' },
    { phrases: ['pitagoras', 'area de triangulo', 'perimetro', 'volumen', 'esfera', 'cilindro'], targets: ['geo-1', 'geo-2', 'geo-3'], label: 'Geometría plana y del espacio' },
    { phrases: ['foco', 'directriz', 'vertice', 'parabola', 'elipse', 'hiperbola', 'circunferencia', 'conica'], targets: ['ga-2', 'ga-3', 'ga-4', 'ga-5'], label: 'Secciones cónicas' },
    { phrases: ['dominio', 'rango', 'asintota', 'funcion inversa', 'logaritmo', 'exponencial'], targets: ['func-1', 'func-2', 'func-3'], label: 'Funciones, dominios y asíntotas' },
    { phrases: ['matriz', 'determinante', 'gauss', 'cramer', 'eigenvalor', 'vector', 'producto punto'], targets: ['lin-1', 'lin-2', 'lin-3'], label: 'Álgebra Lineal y Vectores' },
    { phrases: ['campana de gauss', 'azar', 'dados', 'probabilidad', 'bayes', 'varianza', 'desviacion estandar', 'combinatoria'], targets: ['prob-1', 'prob-2', 'prob-3'], label: 'Probabilidad y Estadística' },
    { phrases: ['implica', 'si y solo si', 'por lo tanto', 'cuantificador', 'notacion formal'], targets: ['not-1'], label: 'Notación Matemática Formal' },
    { phrases: ['examen', 'simulacro', 'prueba', 'evaluacion general'], targets: ['tool:prepmat'], label: 'Simulador PrepMat' },
    { phrases: ['diagnostico', 'ruta de estudio', 'evaluacion inicial', 'por donde empezar'], targets: ['tool:diagnostico'], label: 'Mi Ruta y Diagnóstico Inicial' },
    { phrases: ['grafica', 'graficar', 'dibujar funcion', 'plano cartesiano'], targets: ['tool:graficador'], label: 'Graficador de Funciones' },
    { phrases: ['imprimir', 'a lapiz', 'hoja milimetrica', 'cuaderno'], targets: ['tool:cuaderno'], label: 'Cuaderno Imprimible' },
    { phrases: ['formulario', 'todas las formulas', 'flashcards'], targets: ['tool:formularios'], label: 'Formularios Matemáticos' },
    { phrases: ['calculadora', 'deg', 'rad', 'cientifica'], targets: ['tool:calculadora'], label: 'Calculadora Científica' },
    { phrases: ['editor', 'escribir formula', 'latex'], targets: ['tool:editor'], label: 'Editor de Expresiones' },
    { phrases: ['paso a paso', 'solucionador', 'guiado'], targets: ['tool:solucionador'], label: 'Resolución Guiada' },
    { phrases: ['practica diaria', 'vidas', 'racha', 'repaso rapido'], targets: ['tool:practica-diaria'], label: 'Práctica Diaria' }
  ];

  const TOOL_ENTRIES = [
    { id: 'diagnostico', title: 'Mi Ruta y Diagnóstico Inicial', meta: 'Evaluación opcional · Ruta personalizada', keywords: 'diagnostico ruta estudio inicial prioridades evaluar nivel' },
    { id: 'estadisticas', title: 'Estadísticas y Actividad', meta: 'Herramienta · Calendario, rachas y evolución', keywords: 'estadisticas actividad calendario mapa calor progreso racha historial' },
    { id: 'prepmat', title: 'PrepMat · Simulador de Exámenes', meta: 'Herramienta PRO · 13 ramas', keywords: 'examen simulacro diagnostico cronometro' },
    { id: 'practica-diaria', title: 'Práctica Diaria Rápida', meta: 'Herramienta · Sesiones de 3–5 min', keywords: 'practica diaria vidas reto combo repaso errores' },
    { id: 'graficador', title: 'Graficador de Funciones', meta: 'Herramienta · Curvas, tangentes e integrales', keywords: 'grafica plano cartesiano tangente huecos' },
    { id: 'solucionador', title: 'Resolución Guiada por Métodos', meta: 'Herramienta · Paso a paso simbólico', keywords: 'paso a paso derivadas factorizacion ruffini ecuaciones' },
    { id: 'formularios', title: 'Formularios Matemáticos', meta: 'Herramienta · Compendio y Flashcards', keywords: 'formulas identidades teoremas flashcards imprimir' },
    { id: 'cuaderno', title: 'Cuaderno Imprimible (A Lápiz)', meta: 'Herramienta · 30 ejercicios y hojas milimétricas', keywords: 'imprimir lapiz milimetrica procedimiento raya cuadricula' },
    { id: 'calculadora', title: 'Calculadora Científica', meta: 'Herramienta · DEG/RAD e historial', keywords: 'calculadora cientifica grados radianes logaritmo' },
    { id: 'editor', title: 'Editor de Expresiones', meta: 'Herramienta · Constructor visual de fórmulas', keywords: 'editor latex fracciones raices simbolos' }
  ];

  let cachedIndex = null;
  let cachedCurriculumRef = null;
  let cachedTopicCount = -1;

  function normalizeText(text) {
    return String(text || '')
      .replace(/√/g, ' raiz ')
      .replace(/π/g, ' pi ')
      .replace(/∫/g, ' integral ')
      .replace(/∑/g, ' sumatoria ')
      .replace(/∞/g, ' infinito ')
      .replace(/Δ/g, ' discriminante ')
      .replace(/²/g, '2')
      .replace(/³/g, '3')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s/+\-^]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function tokenizeQuery(norm) {
    return norm
      .split(/\s+/)
      .filter((tok) => tok.length >= 2 && !STOPWORDS.has(tok));
  }

  function levenshteinMax1(a, b) {
    if (a === b) return true;
    const la = a.length;
    const lb = b.length;
    if (Math.abs(la - lb) > 1) return false;
    let i = 0, j = 0, diffs = 0;
    while (i < la && j < lb) {
      if (a[i] === b[j]) {
        i++; j++;
      } else {
        diffs++;
        if (diffs > 1) return false;
        if (la > lb) i++;
        else if (lb > la) j++;
        else { i++; j++; }
      }
    }
    if (i < la || j < lb) diffs++;
    return diffs <= 1;
  }

  function buildIndex(curriculum) {
    const curr = Array.isArray(curriculum) ? curriculum : (Array.isArray(ns.Curriculum) ? ns.Curriculum : []);
    const topicTotal = curr.reduce((acc, s) => acc + ((s && Array.isArray(s.topics)) ? s.topics.length : 0), 0);
    if (curr.length > 0 && topicTotal > 0 && cachedIndex && cachedCurriculumRef === curr && cachedTopicCount === topicTotal) {
      return cachedIndex;
    }

    const entries = [];
    for (const subj of curr) {
      const subjNorm = normalizeText(subj.name);
      for (const topic of (subj.topics || [])) {
        const methods = ns.getTopicMethods ? ns.getTopicMethods(topic) : (topic.methods || topic.solvingApproaches || []);
        const methodText = methods.map((m) => `${m.title || ''} ${m.badge || ''} ${m.when || ''}`).join(' ');
        const conceptText = (topic.theory && Array.isArray(topic.theory.concepts))
          ? topic.theory.concepts.map((c) => c.title || '').join(' ')
          : '';
        const formulaText = (topic.theory && Array.isArray(topic.theory.formulas))
          ? topic.theory.formulas.map((f) => `${f.name || ''} ${f.note || ''}`).join(' ')
          : '';
        const titleNorm = normalizeText(topic.title);
        const bodyNorm = normalizeText(`${topic.summary || ''} ${methodText} ${conceptText} ${formulaText}`);
        const tokenSet = new Set(`${titleNorm} ${subjNorm} ${bodyNorm}`.split(/\s+/).filter((w) => w.length >= 2));

        entries.push({
          kind: 'topic',
          subjId: subj.id,
          subjName: subj.name,
          topicId: topic.id,
          title: topic.title,
          meta: `Módulo: ${subj.name}`,
          titleNorm,
          subjNorm,
          bodyNorm,
          tokens: Array.from(tokenSet)
        });
      }
    }

    for (const tool of TOOL_ENTRIES) {
      const titleNorm = normalizeText(tool.title);
      const bodyNorm = normalizeText(`${tool.meta} ${tool.keywords}`);
      const tokenSet = new Set(`${titleNorm} ${bodyNorm}`.split(/\s+/).filter((w) => w.length >= 2));
      entries.push({
        kind: 'tool',
        toolId: tool.id,
        title: tool.title,
        meta: tool.meta,
        titleNorm,
        subjNorm: 'herramienta',
        bodyNorm,
        tokens: Array.from(tokenSet)
      });
    }

    if (curr.length > 0 && topicTotal > 0) {
      cachedIndex = entries;
      cachedCurriculumRef = curr;
      cachedTopicCount = topicTotal;
    }
    return entries;
  }

  function search(rawQuery, opts = {}) {
    const qNorm = normalizeText(rawQuery);
    if (!qNorm) return [];

    const limit = typeof opts.limit === 'number' && opts.limit > 0 ? opts.limit : 8;
    const index = buildIndex(opts.curriculum);
    const tokens = tokenizeQuery(qNorm);
    const effectiveTokens = tokens.length ? tokens : qNorm.split(/\s+/).filter(Boolean);

    // 1. Detectar frases de intención / sinónimos
    const intentBoosts = new Map();
    for (const group of INTENT_SYNONYMS) {
      for (const phrase of group.phrases) {
        if (qNorm.includes(phrase) || (phrase.length >= 4 && effectiveTokens.some((t) => phrase.includes(t) && t.length >= 3))) {
          const isFullPhrase = qNorm.includes(phrase);
          const pts = isFullPhrase ? 48 : 22;
          for (const target of group.targets) {
            const prev = intentBoosts.get(target);
            if (!prev || prev.pts < pts) {
              intentBoosts.set(target, { pts, label: group.label });
            }
          }
        }
      }
    }

    const scored = [];
    for (const entry of index) {
      let score = 0;
      let matchReason = '';

      const targetKey = entry.kind === 'tool' ? `tool:${entry.toolId}` : entry.topicId;
      const intent = intentBoosts.get(targetKey);
      if (intent) {
        score += intent.pts;
        matchReason = `Posible referencia: ${intent.label}`;
      }

      if (entry.titleNorm.includes(qNorm)) {
        score += 42;
        if (!matchReason) matchReason = 'Coincidencia directa en el título';
      } else if (entry.subjNorm.includes(qNorm)) {
        score += 24;
        if (!matchReason) matchReason = `Pertenece a ${entry.subjName}`;
      } else if (qNorm.length >= 4 && entry.bodyNorm.includes(qNorm)) {
        score += 20;
        if (!matchReason) matchReason = 'Mencionado en el contenido o métodos';
      }

      let tokenHits = 0;
      let fuzzyHit = false;
      for (const tok of effectiveTokens) {
        if (entry.titleNorm.includes(tok)) {
          score += 18;
          tokenHits++;
        } else if (entry.subjNorm.includes(tok) || entry.bodyNorm.includes(tok)) {
          score += 11;
          tokenHits++;
        } else if (tok.length >= 4) {
          for (const candidate of entry.tokens) {
            if (Math.abs(candidate.length - tok.length) <= 1 && levenshteinMax1(tok, candidate)) {
              score += 9;
              fuzzyHit = true;
              break;
            }
          }
        }
      }

      if (score > 0) {
        if (!matchReason) {
          if (fuzzyHit && tokenHits === 0) {
            matchReason = 'Coincidencia aproximada con tu búsqueda';
          } else {
            matchReason = entry.kind === 'tool' ? 'Herramienta relacionada' : 'Relacionado con palabras de tu consulta';
          }
        }
        scored.push(Object.assign({}, entry, { score, matchReason }));
      }
    }

    scored.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
    return scored.slice(0, limit);
  }

  function getQuickSuggestions() {
    const out = [];
    const recents = ns.Storage && typeof ns.Storage.getRecentTopics === 'function'
      ? ns.Storage.getRecentTopics().slice(0, 4)
      : [];
    for (const r of recents) {
      out.push({
        kind: 'topic',
        subjId: r.subjectId,
        topicId: r.topicId,
        title: r.title,
        meta: 'Reciente',
        matchReason: 'Visitado recientemente'
      });
    }
    const bookmarks = ns.Storage && typeof ns.Storage.getBookmarks === 'function'
      ? ns.Storage.getBookmarks().filter((b) => b && b.kind === 'topic').slice(0, 3)
      : [];
    for (const bm of bookmarks) {
      if (out.some((x) => x.kind === 'topic' && x.topicId === bm.topicId)) continue;
      out.push({
        kind: 'topic',
        subjId: bm.subjectId,
        topicId: bm.topicId,
        title: bm.title,
        meta: '⭐ Favorito',
        matchReason: 'Marcado en tus favoritos'
      });
    }
    for (const tid of ['prepmat', 'estadisticas', 'graficador', 'formularios']) {
      const t = TOOL_ENTRIES.find((x) => x.id === tid);
      if (t) {
        out.push({
          kind: 'tool',
          toolId: t.id,
          title: t.title,
          meta: 'Acceso rápido',
          matchReason: t.meta
        });
      }
    }
    return out.slice(0, 8);
  }

  function formatDropdownHtml(items, heading = '') {
    if (!Array.isArray(items) || !items.length) return '';
    const head = heading ? `<div class="search-dropdown-heading">${heading}</div>` : '';
    return head + items.map((r) => `<div class="search-result-item" role="option" aria-selected="false" ${r.kind === 'tool' ? `data-search-tool="${r.toolId}"` : `data-search-subj="${r.subjId}" data-search-topic="${r.topicId}"`}><span class="search-result-title">${r.title}</span><span class="search-result-meta">${r.meta}</span>${r.matchReason ? `<span class="search-result-reason">${r.matchReason}</span>` : ''}</div>`).join('');
  }

  ns.SmartSearch = {
    INTENT_SYNONYMS,
    TOOL_ENTRIES,
    normalizeText,
    buildIndex,
    search,
    getQuickSuggestions,
    formatDropdownHtml
  };
})(window.MatInteractiva);
