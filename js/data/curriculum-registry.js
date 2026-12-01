/* ==========================================================================
   MATETIC - Registro Unificado del Currículo (13 Materias, 54 Temas)
   Archivo: js/data/curriculum-registry.js
   Define los metadatos canónicos de las 13 materias y expone registerTopic()
   para que cada archivo en js/data/topics/<id>.js sea autónomo e independiente
   del orden de carga.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const SUBJECT_SPECS = [
    {
      id: 'notacion-matematica',
      name: 'Expresiones y Notación Matemática',
      symbol: '∴',
      levelTag: 'Lenguaje Formal',
      color: '#0F766E',
      shortDesc: 'Cómo redactar respuestas y demostraciones matemáticas correctamente: conectores lógicos (⇒ entonces, ⇔ si y solo si, ∴ por lo tanto, ∵ porque), cuantificadores, conjuntos e intervalos.',
      topicOrder: ['not-1']
    },
    {
      id: 'aritmetica',
      name: 'Aritmética',
      symbol: '÷',
      levelTag: 'Fundamentos',
      color: '#2563EB',
      shortDesc: 'Propiedades de los números reales, jerarquía de operaciones, leyes de exponentes, radicales, divisibilidad, fracciones, sucesiones, sumatorias y combinatoria.',
      topicOrder: ['arit-1', 'arit-2', 'arit-3']
    },
    {
      id: 'algebra',
      name: 'Álgebra',
      symbol: 'x²',
      levelTag: 'Preparación al Cálculo',
      color: '#1D4ED8',
      shortDesc: 'Factorización completa, racionalización con conjugado, ecuaciones, sistemas, desigualdades con valor absoluto, polinomios de grado superior y números complejos.',
      topicOrder: ['alg-1', 'alg-2', 'alg-3', 'alg-4', 'alg-5']
    },
    {
      id: 'geometria',
      name: 'Geometría Euclidiana',
      symbol: '△',
      levelTag: 'Plano y Espacio',
      color: '#0284C7',
      shortDesc: 'Triángulos, Pitágoras, áreas, volúmenes, circunferencia euclidiana, semejanza, sólidos 3D y puente hacia la recta tangente y normal.',
      topicOrder: ['geo-1', 'geo-2', 'geo-3']
    },
    {
      id: 'geometria-analitica',
      name: 'Geometría Analítica y Cónicas',
      symbol: '⊕',
      levelTag: 'Coordenadas y Cónicas',
      color: '#0369A1',
      shortDesc: 'Lugares geométricos, recta avanzada, circunferencia, parábola, elipse, hipérbola, ecuación general de 2.º grado, rotación de ejes, coordenadas polares y curvas paramétricas.',
      topicOrder: ['ga-1', 'ga-2', 'ga-3', 'ga-4', 'ga-5', 'ga-6', 'ga-7']
    },
    {
      id: 'trigonometria',
      name: 'Trigonometría',
      symbol: 'θ',
      levelTag: 'Relaciones Angulares',
      color: '#0D9488',
      shortDesc: 'Razones trigonométricas, radianes, círculo unitario, identidades fundamentales, leyes de senos y cosenos, ecuaciones trigonométricas y funciones inversas.',
      topicOrder: ['trig-1', 'trig-2', 'trig-3']
    },
    {
      id: 'funciones',
      name: 'Funciones',
      symbol: 'f(x)',
      levelTag: 'Modelación',
      color: '#4F46E5',
      shortDesc: 'Dominio y rango, composición, inversa, funciones exponenciales, logarítmicas, polinomiales, racionales, a trozos y transformaciones gráficas.',
      topicOrder: ['func-1', 'func-2', 'func-3']
    },
    {
      id: 'limites',
      name: 'Límites',
      symbol: 'lím',
      levelTag: 'Análisis y Continuidad',
      color: '#4338CA',
      shortDesc: 'Definición ε-δ, límites laterales, indeterminaciones 0/0, límites al infinito, asíntotas, continuidad, Regla de L\'Hôpital y formas indeterminadas avanzadas.',
      topicOrder: ['lim-1', 'lim-2', 'lim-3', 'lim-4', 'lim-5']
    },
    {
      id: 'derivadas',
      name: 'Derivadas',
      symbol: "f'(x)",
      levelTag: 'Cambio Instantáneo',
      color: '#1E40AF',
      shortDesc: 'Definición por límite, reglas de derivación, implícita, extremos, optimización, razones relacionadas, Taylor y Geometría Analítica con Cálculo Diferencial (cónicas, paramétricas, polares y curvatura).',
      topicOrder: ['der-1', 'der-2', 'der-3', 'der-4', 'der-5', 'der-6']
    },
    {
      id: 'integrales',
      name: 'Integrales',
      symbol: '∫',
      levelTag: 'Acumulación y Área',
      color: '#1E3A8A',
      shortDesc: 'Antiderivadas, sustitución, partes, fracciones parciales, sustitución trigonométrica, volúmenes de revolución, longitud de arco, áreas polares e integrales impropias.',
      topicOrder: ['int-1', 'int-2', 'int-3', 'int-4', 'int-5', 'int-6']
    },
    {
      id: 'calculo',
      name: 'Cálculo diferencial e integral',
      symbol: '∫∂',
      levelTag: 'Síntesis Avanzada',
      color: '#0F172A',
      shortDesc: 'Área entre curvas, cinemática, series numéricas y de potencias, cálculo multivariable y superficies cuádricas, integrales múltiples y EDO de 1.º y 2.º orden.',
      topicOrder: ['calc-1', 'calc-2', 'calc-3', 'calc-4', 'calc-5', 'calc-6']
    },
    {
      id: 'algebra-lineal',
      name: 'Álgebra Lineal y Vectores',
      symbol: '𝕄',
      levelTag: 'Espacios y Matrices',
      color: '#6D28D9',
      shortDesc: 'Vectores en ℝ² y ℝ³, producto punto y cruz, rectas y planos en el espacio, matrices, eliminación de Gauss-Jordan, determinantes, inversa, Cramer y eigenvalores.',
      topicOrder: ['lin-1', 'lin-2', 'lin-3']
    },
    {
      id: 'probabilidad',
      name: 'Probabilidad y Estadística',
      symbol: 'P(A)',
      levelTag: 'Datos e Incertidumbre',
      color: '#047857',
      shortDesc: 'Estadística descriptiva, medidas de tendencia central y dispersión, probabilidad condicional, Teorema de Bayes y distribuciones Binomial y Normal.',
      topicOrder: ['prob-1', 'prob-2', 'prob-3']
    }
  ];

  const subjectById = new Map();
  const topicById = new Map();

  function initSubjects() {
    if (!Array.isArray(ns.Curriculum)) {
      ns.Curriculum = [];
    }
    ns.Curriculum.length = 0;
    subjectById.clear();
    topicById.clear();

    for (const spec of SUBJECT_SPECS) {
      const subj = {
        id: spec.id,
        name: spec.name,
        symbol: spec.symbol,
        levelTag: spec.levelTag,
        color: spec.color,
        shortDesc: spec.shortDesc,
        topics: []
      };
      ns.Curriculum.push(subj);
      subjectById.set(spec.id, { subj, order: spec.topicOrder.slice() });
    }
  }

  function slugifyMethodId(raw, fallbackIdx) {
    const base = String(raw || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40);
    return base || `metodo-${fallbackIdx + 1}`;
  }

  function normalizeTopic(topic, subjectId) {
    const rawMethods = Array.isArray(topic.methods)
      ? topic.methods
      : (Array.isArray(topic.solvingApproaches) ? topic.solvingApproaches : []);

    const usedIds = new Set();
    const normalizedMethods = rawMethods.map((m, idx) => {
      let id = (m && typeof m.id === 'string' && m.id.trim())
        ? m.id.trim()
        : slugifyMethodId((m && (m.title || m.badge)) || '', idx);
      if (usedIds.has(id)) {
        id = `${id}-${idx + 1}`;
      }
      usedIds.add(id);

      const moreExamples = Array.isArray(m.moreExamples)
        ? m.moreExamples
        : (Array.isArray(m.examples) ? m.examples : []);

      return Object.assign({}, m, {
        id,
        tags: Array.isArray(m.tags) && m.tags.length ? m.tags : [subjectId, topic.id],
        moreExamples,
        examples: moreExamples
      });
    });

    topic.methods = normalizedMethods;
    // Alias compatible con código y pruebas previas que consultan solvingApproaches
    topic.solvingApproaches = normalizedMethods;

    const firstMethodId = normalizedMethods[0] ? normalizedMethods[0].id : 'general';
    const validIds = new Set(normalizedMethods.map((m) => m.id));

    if (Array.isArray(topic.examples)) {
      topic.examples.forEach((ex) => {
        if (!ex.methodId || (!validIds.has(ex.methodId) && ex.methodId !== 'todos')) {
          ex.methodId = firstMethodId;
        }
        if (Array.isArray(ex.alternativeMethods)) {
          ex.alternativeMethods.forEach((am, idx) => {
            if (!am.methodId || (!validIds.has(am.methodId) && am.methodId !== 'todos')) {
              const fallback = normalizedMethods[(idx + 1) % Math.max(1, normalizedMethods.length)];
              am.methodId = fallback ? fallback.id : firstMethodId;
            }
          });
        }
      });
    }

    if (Array.isArray(topic.exercises)) {
      topic.exercises.forEach((ex) => {
        if (!ex.methodId || (!validIds.has(ex.methodId) && ex.methodId !== 'todos')) {
          ex.methodId = firstMethodId;
        }
        if (!ex.hintsByMethod || typeof ex.hintsByMethod !== 'object') {
          ex.hintsByMethod = {};
        }
        if (!Array.isArray(ex.hintsByMethod[ex.methodId]) && Array.isArray(ex.hints)) {
          ex.hintsByMethod[ex.methodId] = ex.hints.slice();
        }
      });
    }

    if (Array.isArray(topic.commonMistakes)) {
      topic.commonMistakes.forEach((m) => {
        if (!m.methodId || (!validIds.has(m.methodId) && m.methodId !== 'todos')) {
          m.methodId = 'todos';
        }
      });
    }

    if (Array.isArray(topic.quiz)) {
      topic.quiz.forEach((q, idx) => {
        if (!q.methodId || (!validIds.has(q.methodId) && q.methodId !== 'todos')) {
          const fallback = normalizedMethods[idx % Math.max(1, normalizedMethods.length)];
          q.methodId = fallback ? fallback.id : firstMethodId;
        }
      });
    }

    return topic;
  }

  function registerTopic(subjectId, topicObj) {
    if (!subjectById.has(subjectId)) {
      throw new Error(`Materia desconocida al registrar tema: ${subjectId}`);
    }
    const entry = subjectById.get(subjectId);
    const topic = normalizeTopic(topicObj, subjectId);

    const existingIdx = entry.subj.topics.findIndex((t) => t.id === topic.id);
    if (existingIdx >= 0) {
      entry.subj.topics[existingIdx] = topic;
    } else {
      entry.subj.topics.push(topic);
    }

    // Orden canónico independiente del orden de carga de archivos
    const order = entry.order;
    entry.subj.topics.sort((a, b) => {
      const ia = order.indexOf(a.id);
      const ib = order.indexOf(b.id);
      const ra = ia === -1 ? 999 : ia;
      const rb = ib === -1 ? 999 : ib;
      return ra - rb;
    });

    topicById.set(topic.id, { subject: entry.subj, topic });
    return topic;
  }

  function getTopicMethods(topic) {
    if (!topic) return [];
    if (Array.isArray(topic.methods) && topic.methods.length) return topic.methods;
    if (Array.isArray(topic.solvingApproaches)) return topic.solvingApproaches;
    return [];
  }

  function findTopicById(topicId) {
    return topicById.get(topicId) || null;
  }

  function getMethodById(topic, methodId) {
    if (!topic || !methodId || methodId === 'todos') return null;
    return getTopicMethods(topic).find((m) => m.id === methodId) || null;
  }

  initSubjects();

  ns.CurriculumRegistry = {
    SUBJECT_SPECS,
    initSubjects,
    registerTopic,
    getTopicMethods,
    findTopicById,
    getMethodById
  };
  ns.registerTopic = registerTopic;
  ns.getTopicMethods = getTopicMethods;
})(window.MatInteractiva);
