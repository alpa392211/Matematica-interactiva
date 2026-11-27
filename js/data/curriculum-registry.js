/* ==========================================================================
   MATETIC - Registro Unificado del Currículo (9 Materias, 24 Temas)
   Archivo: js/data/curriculum-registry.js
   Define los metadatos canónicos de las 9 materias y expone registerTopic()
   para que cada archivo en js/data/topics/<id>.js sea autónomo e independiente
   del orden de carga.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const SUBJECT_SPECS = [
    {
      id: 'aritmetica',
      name: 'Aritmética',
      symbol: '÷',
      levelTag: 'Fundamentos',
      color: '#2563EB',
      shortDesc: 'Propiedades de los números reales, jerarquía de operaciones, leyes de exponentes, radicales, divisibilidad y fracciones.',
      topicOrder: ['arit-1', 'arit-2']
    },
    {
      id: 'algebra',
      name: 'Álgebra',
      symbol: 'x²',
      levelTag: 'Preparación al Cálculo',
      color: '#1D4ED8',
      shortDesc: 'Factorización completa, racionalización con conjugado aplicada a límites, ecuaciones, desigualdades y sistemas.',
      topicOrder: ['alg-1', 'alg-2', 'alg-3']
    },
    {
      id: 'geometria',
      name: 'Geometría',
      symbol: '△',
      levelTag: 'Espacio y Plano',
      color: '#0284C7',
      shortDesc: 'Geometría plana euclidiana, Teorema de Pitágoras, áreas, vectores y Geometría Analítica de recta tangente, normal y cónicas.',
      topicOrder: ['geo-1', 'geo-2']
    },
    {
      id: 'trigonometria',
      name: 'Trigonometría',
      symbol: 'θ',
      levelTag: 'Relaciones Angulares',
      color: '#0D9488',
      shortDesc: 'Razones trigonométricas, radianes, círculo unitario, identidades fundamentales, ecuaciones y leyes de senos y cosenos.',
      topicOrder: ['trig-1', 'trig-2']
    },
    {
      id: 'funciones',
      name: 'Funciones',
      symbol: 'f(x)',
      levelTag: 'Modelación',
      color: '#4F46E5',
      shortDesc: 'Dominio y rango, simetrías, transformaciones, funciones racionales, exponenciales, logarítmicas, composición e inversa.',
      topicOrder: ['func-1', 'func-2']
    },
    {
      id: 'limites',
      name: 'Límites',
      symbol: 'lím',
      levelTag: 'Análisis y Continuidad',
      color: '#4338CA',
      shortDesc: 'Definición de límite, límites laterales, indeterminaciones 0/0, L\'Hôpital, Taylor, límites al infinito, asíntotas y continuidad.',
      topicOrder: ['lim-1', 'lim-2', 'lim-3', 'lim-4']
    },
    {
      id: 'derivadas',
      name: 'Derivadas',
      symbol: "f'(x)",
      levelTag: 'Cambio Instantáneo',
      color: '#1E40AF',
      shortDesc: 'Definición por límite, derivación simbólica, recta tangente y normal, cadena, implícita, paramétrica, extremos, razones relacionadas y optimización.',
      topicOrder: ['der-1', 'der-2', 'der-3', 'der-4']
    },
    {
      id: 'integrales',
      name: 'Integrales',
      symbol: '∫',
      levelTag: 'Acumulación y Área',
      color: '#1E3A8A',
      shortDesc: 'Antiderivadas, sustitución, partes, fracciones parciales, sustitución trigonométrica, integral definida, impropias y volúmenes.',
      topicOrder: ['int-1', 'int-2', 'int-3']
    },
    {
      id: 'calculo',
      name: 'Cálculo diferencial e integral',
      symbol: '∫∂',
      levelTag: 'Síntesis Avanzada',
      color: '#0F172A',
      shortDesc: 'Área entre dos curvas, cinemática diferencial e integral, integración numérica y ecuaciones diferenciales ordinarias.',
      topicOrder: ['calc-1', 'calc-2']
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
