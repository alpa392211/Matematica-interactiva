/* ==========================================================================
   MATETIC AI - Orquestador Híbrido (Solo Matemáticas)
   Archivo: js/engine/ai-orchestrator.js
   Coordina el blindaje de dominio (AIDomainGuard), el contexto curricular
   (AIContextBuilder), los motores deterministas locales y los backends
   opcionales (capacitor-llama / webllm-worker) sin dependencias externas.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const LIMITS = {
    maxContextTokens: 2048,
    maxStructuredOutputTokens: 220,
    maxConceptualOutputTokens: 380,
    maxHistoryTurns: 2
  };

  const CAPABILITIES = {
    canSolve: [
      'Derivadas simbólicas paso a paso (potencias, productos, cocientes, cadena, trigonométricas, exp y ln)',
      'Factorización algebraica de polinomios (Ruffini, diferencia de cuadrados, trinomios y factor común)',
      'Ecuaciones lineales y cuadráticas en x paso a paso',
      'Evaluación numérica exacta o aproximada de expresiones matemáticas',
      'Explicaciones conceptuales y métodos recomendados de los 54 temas y 13 materias de MateTic'
    ],
    cannotSolveYet: [
      'Integrales simbólicas complejas o ecuaciones diferenciales completas paso a paso',
      'Sistemas de 3 o más ecuaciones, matrices o demostraciones formales abiertas',
      'Problemas redactados extensos de texto libre que requieran modelado narrativo complejo'
    ]
  };

  const HARDWARE_PROFILES = {
    deterministic: {
      id: 'deterministic',
      label: 'Modo Tutor Determinista (0 MB)',
      modelId: null,
      approxSizeGb: 0,
      backend: 'deterministic-fallback',
      minRamGb: 0
    },
    compact: {
      id: 'compact-1.5b',
      label: 'Perfil Compacto 1.5B (Qwen2.5-1.5B/Math Q4_K_M)',
      modelId: 'qwen2.5-1.5b-math-q4_k_m',
      approxSizeGb: 1.1,
      backend: 'capacitor-llama',
      minRamGb: 4
    },
    balanced: {
      id: 'balanced-3b',
      label: 'Perfil Equilibrado 3B (Qwen2.5-3B-Instruct Q4_K_M)',
      modelId: 'qwen2.5-3b-instruct-q4_k_m',
      approxSizeGb: 1.9,
      backend: 'capacitor-llama',
      minRamGb: 8
    }
  };

  const customBackends = Object.create(null);

  function detectHardwareProfile(envOverrides = {}) {
    let ramGb = typeof envOverrides.ramGb === 'number' ? envOverrides.ramGb : null;
    if (ramGb === null && typeof navigator !== 'undefined' && typeof navigator.deviceMemory === 'number') {
      ramGb = navigator.deviceMemory;
    }

    if (ramGb === null || ramGb < 4) {
      return Object.assign({ detectedRamGb: ramGb }, HARDWARE_PROFILES.deterministic);
    }
    if (ramGb < 8) {
      return Object.assign({ detectedRamGb: ramGb }, HARDWARE_PROFILES.compact);
    }
    return Object.assign({ detectedRamGb: ramGb }, HARDWARE_PROFILES.balanced);
  }

  function registerBackend(name, adapter) {
    if (!name || !adapter || typeof adapter.generate !== 'function') return false;
    customBackends[name] = adapter;
    return true;
  }

  function getActiveBackendName(preferredBackend = null) {
    if (preferredBackend && customBackends[preferredBackend]) {
      return preferredBackend;
    }
    if (ns.Native && ns.Native.LLM && typeof ns.Native.LLM.isAvailable === 'function' && ns.Native.LLM.isAvailable()) {
      return 'capacitor-llama';
    }
    if (customBackends['webllm-worker']) {
      return 'webllm-worker';
    }
    return 'deterministic-fallback';
  }

  function extractExpressionTail(query) {
    const cleanTail = (str) => String(str || '')
      .replace(/[?¿!]+$/g, '')
      .replace(/\s+(?:paso\s+a\s+paso|con\s+pasos|por\s+favor|porfa)\s*$/i, '')
      .trim();

    const raw = String(query || '').trim().replace(/[?!¡¿]+\s*$/g, '').trim();
    const afterColon = raw.match(/:\s*(.+)$/);
    if (afterColon) return cleanTail(afterColon[1]);

    const afterDe = raw.match(/\b(?:de|para|la\s+expresion|funcion)\s+([^?¿!]+)$/i);
    if (afterDe) return cleanTail(afterDe[1]);

    const afterVerb = raw.match(/\b(?:factoriza|factorizar|deriva|derivar|calcula|calcular|evalua|evaluar|simplifica|simplificar|resuelve|resolver)\s+([^?¿!]+)$/i);
    if (afterVerb) return cleanTail(afterVerb[1]);

    return cleanTail(raw);
  }

  const ORDINAL_POWERS = {
    segunda: 2, tercera: 3, cuarta: 4, quinta: 5, sexta: 6, septima: 7, octava: 8, novena: 9, decima: 10
  };
  const CARDINAL_NUMBERS = {
    cero: '0', uno: '1', una: '1', dos: '2', tres: '3', cuatro: '4',
    cinco: '5', seis: '6', siete: '7', ocho: '8', nueve: '9', diez: '10'
  };

  /** Convierte lenguaje natural en español ("x a la 5", "x a la menos 2", "seno de x") a sintaxis CAS (x^5, x^(-2), sin(x)). */
  function normalizeNaturalMath(input) {
    let s = String(input || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    s = s.replace(/[?¿!.]+$/g, ' ').replace(/\s+/g, ' ').trim();
    s = s.replace(/^(?:la|el|una|un)\s+(?:funcion|expresion|ecuacion)\s+/, '').replace(/^(?:funcion|expresion)\s+/, '');
    s = s.replace(/\bcon\s+respecto\s+a\s+x\b/g, '').replace(/\b(?:numero|valor)\s+/g, '');
    s = s.replace(/\bequis\b/g, 'x');
    s = s.replace(/\b(\w+|\))\s+(?:elevad[oa]\s+)?al\s+cuadrado\b/g, '$1^2');
    s = s.replace(/\b(\w+|\))\s+(?:elevad[oa]\s+)?al\s+cubo\b/g, '$1^3');
    s = s.replace(/\b(\w+|\))\s+(?:elevad[oa]\s+)?a\s+la\s+(segunda|tercera|cuarta|quinta|sexta|septima|octava|novena|decima)(?:\s+potencia)?\b/g, (m, b, w) => `${b}^${ORDINAL_POWERS[w]}`);
    s = s.replace(/\b(\w+|\))\s+(?:elevad[oa]\s+)?a\s+la\s+menos\s+(\w+(?:\.\d+)?|\([^)]*\))/g, (m, b, e) => `${b}^(-${CARDINAL_NUMBERS[e] || e})`);
    s = s.replace(/\b(\w+|\))\s+(?:elevad[oa]\s+)?a\s+la\s+(?:potencia\s+)?(-?\w+(?:\.\d+)?|\([^)]*\))/g, (m, b, e) => `${b}^${CARDINAL_NUMBERS[e] || e}`);
    s = s.replace(/\b(\w+|\))\s+elevad[oa]\s+a\s+(?:la\s+)?(?:potencia\s+)?(-?\w+(?:\.\d+)?|\([^)]*\))/g, (m, b, e) => `${b}^${CARDINAL_NUMBERS[e] || e}`);
    s = s.replace(/\braiz\s+cuadrada\s+de\s+(\S+)/g, 'sqrt($1)').replace(/\braiz\s+cubica\s+de\s+(\S+)/g, '(($1)^(1/3))');
    s = s.replace(/\blogaritmo\s+natural\s+de\s+(\S+)/g, 'ln($1)').replace(/\bln\s+de\s+(\S+)/g, 'ln($1)');
    s = s.replace(/\blogaritmo\s+(?:base\s+10\s+)?de\s+(\S+)/g, 'log($1)');
    s = s.replace(/\b(?:seno|sen)\s+de\s+(\S+)/g, 'sin($1)').replace(/\bcoseno\s+de\s+(\S+)/g, 'cos($1)').replace(/\btangente\s+de\s+(\S+)/g, 'tan($1)');
    s = s.replace(/\bexponencial\s+de\s+(\S+)/g, 'e^($1)');
    s = s.replace(/\s+(?:multiplicad[oa]\s+por|multiplicado\s+por|por|veces)\s+/g, ' * ');
    s = s.replace(/\s+(?:dividid[oa]\s+(?:entre|por)|entre)\s+/g, ' / ');
    s = s.replace(/\s+mas\s+/g, ' + ').replace(/\s+menos\s+/g, ' - ');
    return s.replace(/\s+/g, ' ').trim();
  }

  function hasUnknownWords(expr) {
    const stripped = String(expr || '').toLowerCase()
      .replace(/\b(?:sin|cos|tan|sec|csc|cot|asin|acos|atan|arcsin|arccos|arctan|sinh|cosh|tanh|ln|log|sqrt|exp|abs|raiz|pi)\b/g, '');
    return /[a-z]{2,}/.test(stripped);
  }

  function findBestCurriculumMatch(query, context = {}) {
    const curr = Array.isArray(ns.Curriculum) ? ns.Curriculum : [];
    if (context.topicId) {
      for (const s of curr) {
        const t = (s.topics || []).find((item) => item.id === context.topicId);
        if (t) return { subj: s, topic: t };
      }
    }
    const qNorm = String(query || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    let best = null;
    let bestScore = 0;

    for (const s of curr) {
      for (const t of (s.topics || [])) {
        const hay = `${s.name} ${t.title} ${t.summary || ''}`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        let score = 0;
        for (const tok of qNorm.split(/\s+/)) {
          if (tok.length >= 4 && hay.includes(tok)) score += 1;
        }
        if (score > bestScore) {
          bestScore = score;
          best = { subj: s, topic: t };
        }
      }
    }
    return best;
  }

  function solveDeterministically(query, context = {}) {
    const raw = String(query || '').trim();
    const norm = raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const exprCandidate = normalizeNaturalMath(extractExpressionTail(raw)
      .replace(/^f\s*\(\s*x\s*\)\s*=\s*/i, '')
      .replace(/^y\s*=\s*/i, '')
      .replace(/d\s*\/\s*dx\s*/i, '')
      .trim());

    // 0) Preguntas sobre capacidades y límites del asistente
    if (/\b(que puedes hacer|que sabes hacer|que puedes resolver|capacidades|alcance|como funcionas|ayuda)\b/i.test(norm)) {
      return {
        structured: {
          es_matematicas: true,
          tema_relacionado: 'Capacidades de MateTic AI (Motor Local)',
          expresion_canonica: 'MateTic AI',
          pasos: [
            `Sí puedo resolver hoy: ${CAPABILITIES.canSolve.join('; ')}.`,
            `Aún no resuelvo directamente: ${CAPABILITIES.cannotSolveYet.join('; ')}.`,
            'Cuando necesites graficar, practicar o explorar otro procedimiento, puedes abrir el Graficador, Solucionador o Calculadora desde aquí.'
          ],
          sugerencia_herramienta: 'solucionador'
        },
        answerText: 'Estas son mis capacidades actuales en tu dispositivo (100 % local):',
        mathVerified: true
      };
    }

    // 1) Derivada simbólica
    const wantsDerivative = /\b(?:derivada|derivar|deriva|diferencial)\b|d\s*\/\s*dx/i.test(norm);
    const generalPower = wantsDerivative ? exprCandidate.match(/^(-?\d*)\s*\*?\s*x\^([a-wyz])$/i) : null;
    if (generalPower) {
      const coefRaw = generalPower[1];
      const coef = coefRaw === '' ? '' : (coefRaw === '-' ? '-' : coefRaw);
      const n = generalPower[2];
      const lead = coef ? `${coef}${n}` : n;
      return {
        structured: {
          es_matematicas: true,
          tema_relacionado: context.topicTitle || 'Cálculo Diferencial · Regla de la potencia',
          expresion_canonica: exprCandidate,
          pasos: [
            'Regla de la potencia: $\\frac{d}{dx}x^n = n\\,x^{n-1}$ (con $n$ constante).',
            `Bajamos el exponente como coeficiente y restamos 1 al exponente: $${lead}\\,x^{${n}-1}$.`
          ],
          sugerencia_herramienta: 'formularios'
        },
        answerText: `La derivada de $${exprCandidate}$ es $${lead}\\,x^{${n}-1}$.`,
        mathVerified: true
      };
    }
    if (wantsDerivative && !hasUnknownWords(exprCandidate) && ns.SymbolicDiff && typeof ns.SymbolicDiff.differentiateWithSteps === 'function') {
      try {
        const res = ns.SymbolicDiff.differentiateWithSteps(exprCandidate, 'x');
        const derivOut = res && (res.derivativeLatex || res.derivativeCas || res.derivLatex || res.derivCas || res.resultLatex || res.resultCas);
        if (derivOut) {
          const pasos = (res.steps || []).map((s) => {
            if (typeof s === 'string') return s;
            const head = s.rule || s.title || 'Paso';
            const mathPart = s.math ? `$${s.math}$` : '';
            const body = mathPart ? (s.reason ? `${mathPart} — ${s.reason}` : mathPart) : (s.reason || s.detail || s.latex || '');
            return body ? `${head}: ${body}` : head;
          }).filter(Boolean);
          if (!pasos.length) pasos.push(`Derivada respecto a x: ${res.derivativeCas || res.derivCas || derivOut}`);
          return {
            structured: {
              es_matematicas: true,
              tema_relacionado: context.topicTitle || 'Cálculo Diferencial · Derivadas',
              expresion_canonica: exprCandidate,
              pasos,
              sugerencia_herramienta: 'solucionador'
            },
            answerText: `La derivada de $${exprCandidate}$ es $${derivOut}$.`,
            mathVerified: true
          };
        }
      } catch (_) {}
    }

    if (wantsDerivative) {
      return {
        cannotSolveDirectly: true,
        structured: {
          es_matematicas: true,
          tema_relacionado: context.topicTitle || 'Cálculo Diferencial · Derivadas',
          expresion_canonica: exprCandidate || raw,
          pasos: [
            `No pude interpretar la función "${exprCandidate || raw}". Escríbela así: "derivada de x^5", "derivada de 3x^2 + 2x" o "derivada de seno de x".`,
            'También puedes usar el botón ∑ para armar la expresión con el teclado matemático y ver su vista previa.'
          ],
          sugerencia_herramienta: 'solucionador'
        },
        answerText: 'Entendí que quieres una derivada, pero no pude leer la función tal como la escribiste.',
        mathVerified: false
      };
    }

    // 2) Factorización algebraica
    if (/\b(?:factoriza|factorizar|factorizacion)\b/i.test(norm) && ns.Poly && typeof ns.Poly.factorPolynomial === 'function') {
      try {
        const res = ns.Poly.factorPolynomial(exprCandidate);
        if (res && (res.factoredLatex || res.factoredCas)) {
          const pasos = (res.steps || []).map((s) => (typeof s === 'string' ? s : `${s.title || 'Paso'}: ${s.reason || s.detail || s.math || ''}`)).filter(Boolean);
          if (!pasos.length) pasos.push(`Factorización: ${res.factoredCas || res.factoredLatex}`);
          return {
            structured: {
              es_matematicas: true,
              tema_relacionado: context.topicTitle || 'Álgebra · Factorización',
              expresion_canonica: exprCandidate,
              pasos,
              sugerencia_herramienta: 'solucionador'
            },
            answerText: `La factorización de $${exprCandidate}$ es $${res.factoredLatex || res.factoredCas}$.`,
            mathVerified: true
          };
        }
      } catch (_) {}
    }

    // 3) Ecuación cuadrática o lineal simple con '='
    if (exprCandidate.includes('=') && ns.StepSolver) {
      const quadMatch = exprCandidate.match(/^\s*([-+]?\d*)\s*x\^2\s*([-+]\s*\d*)\s*x\s*([-+]\s*\d+)\s*=\s*0\s*$/i);
      if (quadMatch && typeof ns.StepSolver.solveQuadraticEquation === 'function') {
        try {
          const parseCoef = (s) => {
            const c = String(s || '').replace(/\s+/g, '');
            if (c === '' || c === '+') return 1;
            if (c === '-') return -1;
            return Number(c);
          };
          const a = parseCoef(quadMatch[1]);
          const b = parseCoef(quadMatch[2]);
          const c = Number(quadMatch[3].replace(/\s+/g, ''));
          const res = ns.StepSolver.solveQuadraticEquation(a, b, c);
          if (res && res.ok) {
            const pasos = (res.steps || []).map((s) => `${s.title || 'Paso'}: ${s.detail || ''}`).filter(Boolean);
            return {
              structured: {
                es_matematicas: true,
                tema_relacionado: context.topicTitle || 'Álgebra · Ecuaciones cuadráticas',
                expresion_canonica: exprCandidate,
                pasos: pasos.length ? pasos : [res.finalMath || 'Ecuación resuelta.'],
                sugerencia_herramienta: 'solucionador'
              },
              answerText: `Resultado de ${exprCandidate}: ${res.finalMath || ''}.`,
              mathVerified: true
            };
          }
        } catch (_) {}
      }

      // Ecuación lineal en x: ax + b = cx + d
      const eqParts = exprCandidate.split('=');
      if (eqParts.length === 2 && /(?:^|[^a-z])x(?:[^a-z]|$)/i.test(exprCandidate) && !/x\^|sin|cos|tan|log|ln|sqrt/i.test(exprCandidate) && ns.MathParser?.evaluate) {
        try {
          const f0 = ns.MathParser.evaluate(eqParts[0], { x: 0 }) - ns.MathParser.evaluate(eqParts[1], { x: 0 });
          const f1 = ns.MathParser.evaluate(eqParts[0], { x: 1 }) - ns.MathParser.evaluate(eqParts[1], { x: 1 });
          const coefA = f1 - f0;
          const coefB = f0;
          if (Number.isFinite(coefA) && Number.isFinite(coefB) && Math.abs(coefA) > 1e-12) {
            const sol = -coefB / coefA;
            const solFmt = ns.MathParser.formatNumber ? ns.MathParser.formatNumber(sol) : String(Number(sol.toFixed(6)));
            return {
              structured: {
                es_matematicas: true,
                tema_relacionado: context.topicTitle || 'Álgebra · Ecuaciones lineales',
                expresion_canonica: exprCandidate,
                pasos: [
                  `Reagrupamos términos en $x$ a un lado y constantes al otro: $${coefA}x + ${coefB} = 0$.`,
                  `Despejamos $x = \\frac{${-coefB}}{${coefA}} = ${solFmt}$.`
                ],
                sugerencia_herramienta: 'solucionador'
              },
              answerText: `La solución de $${exprCandidate}$ es $x = ${solFmt}$.`,
              mathVerified: true
            };
          }
        } catch (_) {}
      }
    }

    // 4) Evaluación numérica o análisis de expresión con MathParser
    if (ns.MathParser && typeof ns.MathParser.evaluate === 'function') {
      try {
        const val = ns.MathParser.evaluate(exprCandidate, {});
        if (typeof val === 'number' && Number.isFinite(val)) {
          const formatted = ns.MathParser.formatNumber ? ns.MathParser.formatNumber(val) : String(val);
          return {
            structured: {
              es_matematicas: true,
              tema_relacionado: context.topicTitle || 'Aritmética y Cálculo Numérico',
              expresion_canonica: exprCandidate,
              pasos: [
                `Expresión evaluada: ${exprCandidate}`,
                `Resultado numérico exacto/aproximado: ${formatted}`
              ],
              sugerencia_herramienta: 'calculadora'
            },
            answerText: `El resultado de $${exprCandidate}$ es $${formatted}$.`,
            mathVerified: true
          };
        }
      } catch (_) {}
    }

    // 5) Distinguir consulta conceptual de solicitud de cálculo/resolución no soportada
    const match = findBestCurriculumMatch(raw, context);
    const isUnsupportedComputeOrProof = /\b(calcula|calcular|resuelve|resolver|integra|integrar|integral|demuestra|demostrar|demostracion|prueba que|halla|hallar|encuentra|determinante|matriz|inversa|limite|ecuacion diferencial|sistema de|probabilidad de|un tren|un auto|edad de)\b/i.test(norm);
    const isConceptualQuestion = /\b(que es|explica|explicame|como funciona|idea clave|errores comunes|formula|teorema|definicion|diferencia entre|para que sirve|metodos|resumen|concepto|cuando usar)\b/i.test(norm);

    if (isUnsupportedComputeOrProof && !isConceptualQuestion) {
      const refTopic = match && match.topic ? `Tema relacionado en la app: ${match.topic.title} (${match.subj.name}).` : '';
      return {
        cannotSolveDirectly: true,
        structured: {
          es_matematicas: true,
          tema_relacionado: match && match.topic ? `${match.subj.name} · ${match.topic.title}` : 'Alcance actual de MateTic AI',
          expresion_canonica: exprCandidate || raw,
          pasos: [
            'Por ahora, el motor matemático local resuelve directamente: derivadas simbólicas, factorizaciones, ecuaciones lineales y cuadráticas, evaluación numérica y dudas conceptuales de los 54 temas.',
            'No puedo resolver directamente todavía integrales simbólicas complejas, ecuaciones diferenciales completas, matrices paso a paso ni demostraciones o problemas redactados abiertos.',
            refTopic || 'Puedes consultar el tema en el currículo o abrir el Solucionador Guiado / Graficador para estudiarlo.'
          ].filter(Boolean),
          sugerencia_herramienta: (match && match.topic && match.topic.graphPreset) ? 'graficador' : 'solucionador'
        },
        answerText: 'No puedo resolver directamente esta consulta todavía con el motor matemático local actual.',
        mathVerified: false
      };
    }

    if (match && match.topic) {
      const methods = ns.getTopicMethods ? ns.getTopicMethods(match.topic) : (match.topic.methods || match.topic.solvingApproaches || []);
      const methodNames = methods.slice(0, 3).map((m) => m.title || m.badge).filter(Boolean);
      const pasos = [
        match.topic.summary || `Tema: ${match.topic.title}`,
        methodNames.length ? `Métodos recomendados: ${methodNames.join(', ')}.` : 'Revisa la pestaña de Teoría y Ejemplos para ver el desarrollo.'
      ];
      return {
        structured: {
          es_matematicas: true,
          tema_relacionado: `${match.subj.name} · ${match.topic.title}`,
          expresion_canonica: match.topic.graphPreset || match.topic.title,
          pasos,
          sugerencia_herramienta: match.topic.graphPreset ? 'graficador' : 'formularios'
        },
        answerText: `${match.topic.title} (${match.subj.name}): ${match.topic.summary || ''}`,
        mathVerified: false
      };
    }

    return {
      cannotSolveDirectly: true,
      structured: {
        es_matematicas: true,
        tema_relacionado: 'Alcance actual de MateTic AI',
        expresion_canonica: exprCandidate || raw,
        pasos: [
          `Sí puedo resolver hoy: ${CAPABILITIES.canSolve.slice(0, 3).join('; ')}.`,
          `Aún no resuelvo directamente: ${CAPABILITIES.cannotSolveYet[0]} ni ${CAPABILITIES.cannotSolveYet[2].toLowerCase()}.`,
          'Prueba formular una derivada, factorización, ecuación, cálculo numérico o pregunta conceptual sobre alguno de los 54 temas.'
        ],
        sugerencia_herramienta: 'solucionador'
      },
      answerText: 'No puedo responder o resolver directamente esta consulta con el motor local actual.',
      mathVerified: false
    };
  }

  async function ask({ query, mode = 'structured', appState = null, context = {}, history = [], backend = null, envOverrides = {} } = {}) {
    const contextBuilder = ns.AIContextBuilder;
    const domainGuard = ns.AIDomainGuard;

    const activeCtx = contextBuilder
      ? contextBuilder.extractActiveContext(appState, context)
      : Object.assign({}, context);

    const guard = domainGuard
      ? domainGuard.classifyInput(query, activeCtx)
      : { allowed: true, category: 'math' };

    if (!guard.allowed) {
      return {
        ok: false,
        blocked: true,
        category: guard.category,
        message: guard.refusalMessage,
        suggestions: guard.suggestions || [],
        backendUsed: 'domain-guard'
      };
    }

    const normalizedMode = mode === 'conceptual' ? 'conceptual' : 'structured';
    const maxOutputTokens = normalizedMode === 'conceptual'
      ? LIMITS.maxConceptualOutputTokens
      : LIMITS.maxStructuredOutputTokens;

    const payload = contextBuilder
      ? contextBuilder.buildPromptPayload({
          query,
          mode: normalizedMode,
          appState,
          extras: context,
          history
        })
      : {
          mode: normalizedMode,
          history: [],
          userMessage: String(query || '')
        };

    const profile = detectHardwareProfile(envOverrides);
    const activeBackend = getActiveBackendName(backend);
    let rawResult = null;

    if (activeBackend !== 'deterministic-fallback' && customBackends[activeBackend]) {
      rawResult = await customBackends[activeBackend].generate(payload, { maxOutputTokens, profile });
    } else if (activeBackend === 'capacitor-llama' && ns.Native && ns.Native.LLM) {
      rawResult = normalizedMode === 'conceptual'
        ? await ns.Native.LLM.generateConceptual(payload)
        : await ns.Native.LLM.generateStructured(payload);
    }

    if (!rawResult || rawResult.ok === false) {
      rawResult = solveDeterministically(query, activeCtx);
    }

    const answerText = String(rawResult.answerText || (rawResult.structured && rawResult.structured.pasos && rawResult.structured.pasos.join(' ')) || '');
    const verification = domainGuard
      ? domainGuard.verifyOutput(answerText)
      : { ok: true, sanitizedText: answerText, mathVerified: Boolean(rawResult.mathVerified) };

    if (!verification.ok) {
      return {
        ok: false,
        blocked: true,
        category: 'off_topic',
        message: verification.sanitizedText,
        suggestions: domainGuard ? domainGuard.buildRefusalResponse('off_topic', activeCtx).suggestions : [],
        backendUsed: activeBackend
      };
    }

    return {
      ok: true,
      blocked: false,
      cannotSolveDirectly: Boolean(rawResult.cannotSolveDirectly),
      mode: normalizedMode,
      backendUsed: activeBackend,
      profile,
      limitsApplied: {
        maxContextTokens: LIMITS.maxContextTokens,
        maxOutputTokens,
        historyTurnsUsed: Math.min(LIMITS.maxHistoryTurns, Math.floor((payload.history || []).length / 2))
      },
      structured: rawResult.structured || {
        es_matematicas: true,
        tema_relacionado: activeCtx.topicTitle || 'Matemáticas',
        expresion_canonica: String(query || ''),
        pasos: [verification.sanitizedText],
        sugerencia_herramienta: 'ninguna'
      },
      answerText: verification.sanitizedText,
      mathVerified: Boolean(rawResult.mathVerified || verification.mathVerified)
    };
  }

  ns.AIOrchestrator = {
    LIMITS,
    CAPABILITIES,
    HARDWARE_PROFILES,
    detectHardwareProfile,
    registerBackend,
    getActiveBackendName,
    solveDeterministically,
    normalizeNaturalMath,
    ask
  };
})(window.MatInteractiva);
