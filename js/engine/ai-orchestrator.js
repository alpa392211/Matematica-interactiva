/* ==========================================================================
   MATETIC AI - Orquestador Local, Perfiles de Esfuerzo y Motor Matemático
   Archivo: js/engine/ai-orchestrator.js
   Coordina perfiles de hardware, catálogo Qwen2.5 instalable en Android,
   selector de esfuerzo (rápido / equilibrado / profundo), motor matemático
   determinista ampliado y backends nativos opcionales (capacitor-llama).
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
      'Derivadas simbólicas de 1.º, 2.º y 3.º orden, regla de la potencia y recta tangente',
      'Integrales indefinidas básicas y definidas numéricas (regla de Simpson)',
      'Límites finitos, al infinito e indeterminaciones 0/0 paso a paso',
      'Ecuaciones lineales, cuadráticas (reales y complejas), inecuaciones y sistemas 2×2',
      'Factorización de polinomios, simplificación y racionalización de radicales',
      'MCD, MCM, factores primos, porcentajes, factoriales, combinatoria y determinantes 2×2',
      'Pitágoras, distancia, punto medio, pendiente y estadística (media, mediana, moda, desviación)',
      'Explicaciones conceptuales y métodos de los 54 temas y 13 materias de MateTic'
    ],
    cannotSolveYet: [
      'Ecuaciones diferenciales completas de orden superior o sistemas 3×3+ simbólicos sin modelo Qwen activo',
      'Demostraciones formales abiertas extensas (disponibles al instalar un modelo Qwen en Android)'
    ]
  };

  const MODEL_CATALOG = [
    {
      id: 'qwen2.5-0.5b-instruct-q4_k_m',
      name: 'MateTic IA Ligera',
      baseModel: 'Qwen2.5 0.5B Instruct',
      baseInfo: 'Este modelo se basa en Qwen2.5 0.5B Instruct, adaptado por MateTic para el estudio de las matemáticas.',
      tier: 'bajo',
      tierLabel: 'Ultra rápida · Bajo consumo',
      specialty: 'Velocidad y ahorro de RAM',
      bestFor: 'Celulares de 2–3 GB RAM, dudas rápidas y conceptos breves.',
      approxSizeLabel: '~469 MB',
      expectedBytes: 491400032,
      minRamGb: 2,
      description: 'Ligera y veloz para teléfonos con poca memoria o respuestas inmediatas.'
    },
    {
      id: 'qwen2.5-1.5b-instruct-q4_k_m',
      name: 'MateTic IA Media',
      baseModel: 'Qwen2.5 1.5B Instruct',
      baseInfo: 'Este modelo se basa en Qwen2.5 1.5B Instruct, adaptado por MateTic para explicar conceptos y ejercicios en español.',
      tier: 'equilibrado',
      tierLabel: 'Equilibrada · Español claro y teoría',
      specialty: 'Uso general en español',
      bestFor: 'Teoría, definiciones claras y ejercicios cotidianos (4–6 GB RAM).',
      approxSizeLabel: '~1.04 GB',
      expectedBytes: 1117320736,
      minRamGb: 4,
      description: 'Mejor balance entre español natural, velocidad y consumo de memoria.'
    },
    {
      id: 'qwen2.5-math-1.5b-instruct-q4_k_m',
      name: 'MateTic IA Cálculo y Álgebra',
      baseModel: 'Qwen2.5-Math 1.5B Instruct',
      baseInfo: 'Este modelo se basa en Qwen2.5-Math 1.5B Instruct, adaptado por MateTic para procedimientos simbólicos avanzados.',
      tier: 'especialista',
      tierLabel: 'Especialista · Álgebra y Cálculo',
      specialty: 'Cálculo simbólico',
      bestFor: 'Derivadas, integrales, álgebra y ecuaciones complejas.',
      approxSizeLabel: '~1.04 GB',
      expectedBytes: 1117320736,
      minRamGb: 4,
      description: 'Especializada en matemáticas: álgebra, cálculo y ecuaciones.'
    },
    {
      id: 'deepseek-r1-distill-qwen-1.5b-q4_k_m',
      name: 'MateTic IA Razonamiento',
      baseModel: 'DeepSeek-R1-Distill-Qwen 1.5B',
      baseInfo: 'Este modelo se basa en DeepSeek-R1-Distill-Qwen 1.5B, adaptado por MateTic para deducción y lógica paso a paso.',
      tier: 'razonamiento',
      tierLabel: 'Razonamiento profundo · Lógica paso a paso',
      specialty: 'Razonamiento y demostraciones',
      bestFor: 'Problemas de lógica, demostraciones y análisis paso a paso.',
      approxSizeLabel: '~1.12 GB',
      expectedBytes: 1117320736,
      minRamGb: 4,
      description: 'Enfocada en razonamiento deductivo paso a paso.'
    },
    {
      id: 'qwen2.5-3b-instruct-q4_k_m',
      name: 'MateTic IA Avanzada',
      baseModel: 'Qwen2.5 3B Instruct',
      baseInfo: 'Este modelo se basa en Qwen2.5 3B Instruct, adaptado por MateTic para tutoría matemática completa.',
      tier: 'alto',
      tierLabel: 'Alto rendimiento · Máxima calidad',
      specialty: 'Máxima precisión y detalle',
      bestFor: 'Explicaciones profundas, teoremas avanzados y redacción en español (7–8 GB+ RAM).',
      approxSizeLabel: '~1.96 GB',
      expectedBytes: 2104932768,
      minRamGb: 7,
      description: 'Mayor capacidad algebraica y explicaciones ricas para equipos con 8 GB+ RAM.'
    },
    {
      id: 'dolphin3.0-llama3.2-3b-q4_k_m',
      name: 'MateTic IA Sin Censura · Dolphin 3.0',
      baseModel: 'Dolphin 3.0 Llama 3.2 3B',
      baseInfo: 'Modelo Dolphin 3.0 Llama 3.2 3B (GGUF de Hugging Face), completamente libre de censura y restricciones temáticas, exclusivo para el código de desarrollador.',
      tier: 'libre',
      tierLabel: 'Exclusivo desarrollador · Sin censura total',
      specialty: 'Sin censura total',
      bestFor: 'Conversación completamente abierta sin filtros ni restricciones temáticas (6–8 GB+ RAM).',
      approxSizeLabel: '~1.88 GB',
      expectedBytes: 2019382400,
      minRamGb: 6,
      devOnly: true,
      description: 'Modelo Dolphin 3.0 sin censura total, exclusivo para modo desarrollador.'
    },
    {
      id: 'qwen2.5-3b-abliterated-q4_k_m',
      name: 'MateTic IA Sin Censura · Español',
      baseModel: 'Josiefied Qwen2.5 3B Instruct Abliterated',
      baseInfo: 'Modelo basado en Josiefied-Qwen2.5-3B-Instruct-abliterated-v1 (GGUF de Hugging Face), doblemente descensurado y optimizado para español, exclusivo para el código de desarrollador.',
      tier: 'libre',
      tierLabel: 'Exclusivo desarrollador · Sin restricciones',
      specialty: 'Sin límites en español',
      bestFor: 'Conversación abierta en español sin restricciones temáticas (6–8 GB+ RAM).',
      approxSizeLabel: '~1.96 GB',
      expectedBytes: 2104935584,
      minRamGb: 6,
      devOnly: true,
      description: 'Modelo Josiefied Qwen2.5 abliterated sin restricciones en español, exclusivo para modo desarrollador.'
    }
  ];

  const HARDWARE_PROFILES = {
    deterministic: {
      id: 'deterministic',
      label: 'Motor Matemático Local (0 MB)',
      modelId: null,
      approxSizeGb: 0,
      backend: 'deterministic-fallback',
      minRamGb: 0
    },
    compact: {
      id: 'compact-1.5b',
      label: 'Perfil Compacto 1.5B (Qwen2.5-1.5B Q4_K_M)',
      modelId: 'qwen2.5-1.5b-instruct-q4_k_m',
      approxSizeGb: 1.04,
      backend: 'capacitor-llama',
      minRamGb: 4
    },
    balanced: {
      id: 'balanced-3b',
      label: 'Perfil Alto 3B (Qwen2.5-3B Q4_K_M)',
      modelId: 'qwen2.5-3b-instruct-q4_k_m',
      approxSizeGb: 1.96,
      backend: 'capacitor-llama',
      minRamGb: 8
    }
  };

  const EFFORT_PROFILES = {
    rapido: {
      id: 'rapido',
      label: '⚡ Rápido',
      shortLabel: 'Rápido',
      description: 'Respuestas directas y menor uso de batería/CPU.',
      maxTokens: 160,
      temperature: 0.1,
      topP: 0.85,
      ctxSize: 1536,
      threads: 2,
      timeoutMs: 25000
    },
    equilibrado: {
      id: 'equilibrado',
      label: '⚖️ Equilibrado',
      shortLabel: 'Equilibrado',
      description: 'Balance ideal entre claridad paso a paso y velocidad.',
      maxTokens: 320,
      temperature: 0.22,
      topP: 0.9,
      ctxSize: 2048,
      threads: 4,
      timeoutMs: 45000
    },
    profundo: {
      id: 'profundo',
      label: '🧠 Profundo',
      shortLabel: 'Profundo',
      description: 'Mayor detalle analítico, comprobaciones y consejos extra.',
      maxTokens: 640,
      temperature: 0.25,
      topP: 0.92,
      ctxSize: 3072,
      threads: 4,
      timeoutMs: 90000
    }
  };

  const customBackends = Object.create(null);

  function resolveEffortProfile(effortId = null) {
    const prefsEffort = ns.Preferences && typeof ns.Preferences.getPreferences === 'function'
      ? ns.Preferences.getPreferences().aiEffort
      : null;
    const key = effortId || prefsEffort || 'equilibrado';
    return EFFORT_PROFILES[key] || EFFORT_PROFILES.equilibrado;
  }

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

    const afterVerb = raw.match(/\b(?:factoriza|factorizar|deriva|derivar|integra|integrar|calcula|calcular|evalua|evaluar|simplifica|simplificar|racionaliza|racionalizar|resuelve|resolver)\s+(?:esto\s+|este\s+|la\s+siguiente\s+)?([^?¿!]+)$/i);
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

  /** Convierte lenguaje natural y LaTeX pegado ("5^2\sqrt9", "x a la 5", "seno de x") a sintaxis CAS. */
  function normalizeNaturalMath(input) {
    let s = String(input || '').trim();
    s = s.replace(/\\frac\s*\{([^}]+)\}\s*\{([^}]+)\}/g, '(($1)/($2))');
    s = s.replace(/\\sqrt\s*\{([^}]+)\}/g, 'sqrt($1)');
    s = s.replace(/\\sqrt\s*(\d+|[a-zA-Z])/g, 'sqrt($1)');
    s = s.replace(/\\(?:cdot|times)/g, ' * ').replace(/\\div/g, ' / ').replace(/\\pi/g, 'pi');
    s = s.replace(/(\d|\)|[a-zA-Z])\s*(sqrt\(|sin\(|cos\(|tan\(|ln\(|log\()/g, '$1 * $2');
    s = s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    s = s.replace(/[?¿!.]+$/g, ' ').replace(/\s+/g, ' ').trim();
    s = s.replace(/^(?:resuelve|calcula|evalua)\s+(?:esto\s+)?/, '');
    s = s.replace(/^(?:la|el|una|un)\s+(?:funcion|expresion|ecuacion)\s+/, '').replace(/^(?:funcion|expresion)\s+/, '');
    s = s.replace(/\bcon\s+respecto\s+a\s+x\b/g, '').replace(/\b(?:numero|valor)\s+/g, '');
    s = s.replace(/\bequis\b/g, 'x');
    s = s.replace(/\bun\s+medio\b/g, '(1/2)').replace(/\bun\s+tercio\b/g, '(1/3)').replace(/\bun\s+cuarto\b/g, '(1/4)');
    s = s.replace(/\b(\w+|\))\s+(?:elevad[oa]\s+)?al\s+cuadrado\b/g, '$1^2');
    s = s.replace(/\b(\w+|\))\s+(?:elevad[oa]\s+)?al\s+cubo\b/g, '$1^3');
    s = s.replace(/\b(\w+|\))\s+(?:elevad[oa]\s+)?a\s+la\s+(segunda|tercera|cuarta|quinta|sexta|septima|octava|novena|decima)(?:\s+potencia)?\b/g, (m, b, w) => `${b}^${ORDINAL_POWERS[w]}`);
    s = s.replace(/\b(\w+|\))\s+(?:elevad[oa]\s+)?a\s+la\s+menos\s+(\w+(?:\.\d+)?|\([^)]*\))/g, (m, b, e) => `${b}^(-${CARDINAL_NUMBERS[e] || e})`);
    s = s.replace(/\b(\w+|\))\s+(?:elevad[oa]\s+)?a\s+la\s+(?:potencia\s+)?(-?\w+(?:\.\d+)?|\([^)]*\))/g, (m, b, e) => `${b}^${CARDINAL_NUMBERS[e] || e}`);
    s = s.replace(/\b(\w+|\))\s+elevad[oa]\s+a\s+(?:la\s+)?(?:potencia\s+)?(-?\w+(?:\.\d+)?|\([^)]*\))/g, (m, b, e) => `${b}^${CARDINAL_NUMBERS[e] || e}`);
    s = s.replace(/\braiz\s+cuadrada\s+de\s+(\S+)/g, 'sqrt($1)').replace(/\braiz\s+de\s+(\S+)/g, 'sqrt($1)').replace(/\braiz\s+cubica\s+de\s+(\S+)/g, '(($1)^(1/3))');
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
      .replace(/\b(?:sin|cos|tan|sec|csc|cot|asin|acos|atan|arcsin|arccos|arctan|sinh|cosh|tanh|ln|log|sqrt|exp|abs|raiz|pi|infinito|inf)\b/g, '');
    return /[a-z]{2,}/.test(stripped);
  }

  function fmtNum(v) {
    if (!Number.isFinite(v)) return String(v);
    if (Math.abs(v - Math.round(v)) < 1e-8) return String(Math.round(v));
    if (ns.MathParser && typeof ns.MathParser.formatNumber === 'function') {
      return ns.MathParser.formatNumber(v);
    }
    return String(Number(v.toFixed(6)));
  }

  function gcd(a, b) {
    let x = Math.abs(Math.round(a));
    let y = Math.abs(Math.round(b));
    while (y) { const t = y; y = x % y; x = t; }
    return x || 1;
  }

  function lcm(a, b) {
    return Math.abs(Math.round(a * b)) / gcd(a, b);
  }

  function factorialInt(n) {
    if (n < 0 || n > 170) return NaN;
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
  }

  function extractNumbers(str) {
    return (String(str || '').match(/-?\d+(?:\.\d+)?/g) || []).map(Number).filter(Number.isFinite);
  }

  function splitSignedTerms(expr) {
    const clean = String(expr || '').replace(/\s+/g, '');
    if (!clean || /[()]/.test(clean) && !/^(?:sin|cos|tan|sqrt|e\^)\(/.test(clean)) {
      // Soportar paréntesis simples solo dentro de funciones conocidas
    }
    const out = [];
    let buf = '';
    let depth = 0;
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (ch === '(') depth++;
      else if (ch === ')') depth = Math.max(0, depth - 1);
      if (depth === 0 && i > 0 && (ch === '+' || ch === '-') && clean[i - 1] !== '^' && clean[i - 1] !== '(') {
        out.push(buf);
        buf = ch;
      } else {
        buf += ch;
      }
    }
    if (buf) out.push(buf);
    return out;
  }

  function integrateSingleTerm(term) {
    const t = String(term || '').replace(/^\+/, '').replace(/\*/g, '');
    if (!t) return null;
    // Constante numérica
    if (/^-?\d+(?:\.\d+)?$/.test(t)) {
      const c = Number(t);
      if (c === 0) return '0';
      return c === 1 ? 'x' : (c === -1 ? '-x' : `${c}x`);
    }
    // 1/x o c/x
    const invX = t.match(/^(-?\d*(?:\.\d+)?)\/x$/);
    if (invX) {
      const c = invX[1] === '' ? 1 : (invX[1] === '-' ? -1 : Number(invX[1]));
      const coef = c === 1 ? '' : (c === -1 ? '-' : `${c}`);
      return `${coef}\\ln|x|`;
    }
    // Polinomio c*x^n o c*x
    const poly = t.match(/^(-?\d*(?:\.\d+)?)x(?:\^\(?(-?\d+(?:\.\d+)?)\)?)?$/);
    if (poly) {
      const c = poly[1] === '' ? 1 : (poly[1] === '-' ? -1 : Number(poly[1]));
      const n = poly[2] !== undefined ? Number(poly[2]) : 1;
      if (n === -1) {
        const coef = c === 1 ? '' : (c === -1 ? '-' : `${c}`);
        return `${coef}\\ln|x|`;
      }
      const newPow = n + 1;
      if (Number.isInteger(c) && Number.isInteger(newPow) && newPow !== 0) {
        const g = gcd(c, newPow);
        const num = c / g;
        const den = newPow / g;
        const sign = num < 0 ? '-' : '';
        const absNum = Math.abs(num);
        const xPart = newPow === 1 ? 'x' : `x^{${newPow}}`;
        if (den === 1) return `${sign}${absNum === 1 ? '' : absNum}${xPart}`;
        return `${sign}\\frac{${absNum === 1 ? '' : absNum}${xPart}}{${den}}`;
      }
      const coef = fmtNum(c / newPow);
      return `${coef}x^{${fmtNum(newPow)}}`;
    }
    // Potencia fraccionaria c*x^(p/q)
    const fracPow = t.match(/^(-?\d*(?:\.\d+)?)x\^\((-?\d+)\/(\d+)\)$/);
    if (fracPow) {
      const c = fracPow[1] === '' ? 1 : (fracPow[1] === '-' ? -1 : Number(fracPow[1]));
      const p = Number(fracPow[2]);
      const q = Number(fracPow[3]);
      const numPow = p + q;
      if (q > 0 && numPow !== 0) {
        if (Number.isInteger(c)) {
          const g = gcd(c * q, numPow);
          const coefNum = (c * q) / g;
          const coefDen = numPow / g;
          const sign = coefNum < 0 ? '-' : '';
          const absNum = Math.abs(coefNum);
          const coefLatex = coefDen === 1
            ? `${sign}${absNum === 1 ? '' : absNum}`
            : `${sign}\\frac{${absNum}}{${coefDen}}`;
          const pg = gcd(Math.abs(numPow), q);
          const ep = numPow / pg;
          const eq = q / pg;
          const expStr = eq === 1 ? `${ep}` : `${ep}/${eq}`;
          return `${coefLatex}x^{${expStr}}`;
        }
        return `${fmtNum((c * q) / numPow)}x^{${numPow}/${q}}`;
      }
    }
    // c/(x + a) o c/(x - a)
    const invShift = t.match(/^(-?\d*(?:\.\d+)?)\/\(x\s*([+-])\s*(\d+(?:\.\d+)?)\)$/);
    if (invShift) {
      const c = invShift[1] === '' ? 1 : (invShift[1] === '-' ? -1 : Number(invShift[1]));
      const coef = c === 1 ? '' : (c === -1 ? '-' : `${c}`);
      return `${coef}\\ln|x ${invShift[2]} ${invShift[3]}|`;
    }
    // sqrt(x)
    const sq = t.match(/^(-?\d*(?:\.\d+)?)sqrt\(x\)$/);
    if (sq) {
      const c = sq[1] === '' ? 1 : (sq[1] === '-' ? -1 : Number(sq[1]));
      const num = 2 * c;
      return `${num === 1 ? '' : num}\\frac{x^{3/2}}{3}`;
    }
    // sin(ax), cos(ax), e^(ax)
    const trig = t.match(/^(-?\d*(?:\.\d+)?)(sin|cos)\((-?\d*(?:\.\d+)?)x\)$/);
    if (trig) {
      const c = trig[1] === '' ? 1 : (trig[1] === '-' ? -1 : Number(trig[1]));
      const fn = trig[2];
      const a = trig[3] === '' ? 1 : (trig[3] === '-' ? -1 : Number(trig[3]));
      if (a === 0) return null;
      const outFn = fn === 'sin' ? '\\cos' : '\\sin';
      const totalC = (fn === 'sin' ? -c : c) / a;
      const coefStr = totalC === 1 ? '' : (totalC === -1 ? '-' : fmtNum(totalC));
      const argStr = a === 1 ? 'x' : (a === -1 ? '-x' : `${a}x`);
      return `${coefStr}${outFn}(${argStr})`;
    }
    const expM = t.match(/^(-?\d*(?:\.\d+)?)e\^\(?(-?\d*(?:\.\d+)?)x\)?$/);
    if (expM) {
      const c = expM[1] === '' ? 1 : (expM[1] === '-' ? -1 : Number(expM[1]));
      const a = expM[2] === '' ? 1 : (expM[2] === '-' ? -1 : Number(expM[2]));
      if (a === 0) return null;
      const coef = c / a;
      const coefStr = coef === 1 ? '' : (coef === -1 ? '-' : fmtNum(coef));
      const argStr = a === 1 ? 'x' : `${a}x`;
      return `${coefStr}e^{${argStr}}`;
    }
    return null;
  }

  function simpsonIntegrate(fn, a, b, n = 400) {
    const h = (b - a) / n;
    let sum = fn(a) + fn(b);
    for (let i = 1; i < n; i++) {
      const val = fn(a + i * h);
      if (!Number.isFinite(val)) return NaN;
      sum += (i % 2 === 0 ? 2 : 4) * val;
    }
    return (h / 3) * sum;
  }

  const CONCEPT_ENCYCLOPEDIA = [
    {
      re: /\b(?:hipotesis\s+de\s+riemann?|funcion\s+zeta|riemann?)\b/i,
      title: 'Hipótesis de Riemann (Teoría de Números)',
      answer: 'La **Hipótesis de Riemann** (1859) es uno de los 7 Problemas del Milenio y afirma que todos los ceros no triviales de la función zeta de Riemann $\\zeta(s) = \\sum_{n=1}^{\\infty} \\frac{1}{n^s}$ tienen parte real igual a $\\frac{1}{2}$ (es decir, $\\text{Re}(s) = \\frac{1}{2}$).',
      steps: [
        'Importancia: controla la distribución fina de los **números primos** y cuánto se desvía $\\pi(x)$ respecto a $\\text{Li}(x)$.',
        'Aún no ha sido demostrada ni refutada formalmente, aunque se ha verificado computacionalmente para los primeros billones de ceros.'
      ],
      tool: 'formularios'
    },
    {
      re: /\brecta\s+tangente\b/i,
      title: 'Recta Tangente a una Curva',
      answer: 'La **recta tangente** a una función derivable $f(x)$ en un punto $(x_0, f(x_0))$ es la recta que mejor aproxima localmente a la curva en ese punto y cuya pendiente es la derivada $m = f\'(x_0)$.',
      steps: [
        'Ecuación punto-pendiente: $$y - f(x_0) = f\'(x_0)(x - x_0)$$',
        'Ejemplo rápido: para $f(x) = x^2$ en $x_0 = 2$, $f(2) = 4$ y $f\'(2) = 4$, así que $y = 4x - 4$. Puedes probar: `recta tangente a x^2 en x = 2`.'
      ],
      tool: 'graficador',
      graphExpr: 'x^2'
    },
    {
      re: /\b(?:identidad|formula)\s+de\s+euler\b/i,
      title: 'Identidad y Fórmula de Euler',
      answer: 'La **fórmula de Euler** conecta los números complejos con la trigonometría: $$e^{i\\theta} = \\cos(\\theta) + i\\sin(\\theta)$$. Al evaluar en $\\theta = \\pi$ se obtiene la célebre identidad: $$e^{i\\pi} + 1 = 0$$',
      steps: [
        'Reúne en una sola igualdad cinco constantes fundamentales: $e$, $i$, $\\pi$, $1$ y $0$.',
        'Es esencial en análisis complejo, ondas, circuitos y transformadas de Fourier.'
      ],
      tool: 'formularios'
    },
    {
      re: /\b(?:l\s*['’]?\s*hopital|lhopital|hopital)\b/i,
      title: "Regla de L'Hôpital",
      answer: "La **Regla de L'Hôpital** permite resolver límites indeterminados de la forma $\\frac{0}{0}$ o $\\frac{\\infty}{\\infty}$ derivando por separado numerador y denominador: $$\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\lim_{x \\to a} \\frac{f'(x)}{g'(x)}$$",
      steps: [
        'Verifica primero que al evaluar $x = a$ realmente dé $\\frac{0}{0}$ o $\\frac{\\infty}{\\infty}$ (si no, no se aplica).',
        'Ejemplo: $\\lim_{x \\to 0} \\frac{\\sin(x)}{x} = \\lim_{x \\to 0} \\frac{\\cos(x)}{1} = 1$.'
      ],
      tool: 'graficador',
      graphExpr: 'sin(x)/x'
    },
    {
      re: /\bregla\s+de\s+la\s+cadena\b/i,
      title: 'Regla de la Cadena (Derivadas Compuestas)',
      answer: 'La **regla de la cadena** sirve para derivar funciones compuestas $y = f(g(x))$: derivas la función exterior evaluada en la interior y multiplicas por la derivada de la interior: $$\\frac{d}{dx}[f(g(x))] = f\'(g(x)) \\cdot g\'(x)$$',
      steps: [
        'Ejemplo: $\\frac{d}{dx}(x^2 + 1)^3 = 3(x^2 + 1)^2 \\cdot (2x) = 6x(x^2 + 1)^2$.'
      ],
      tool: 'solucionador'
    },
    {
      re: /\bteorema\s+fundamental\s+del\s+calculo\b/i,
      title: 'Teorema Fundamental del Cálculo',
      answer: 'Une la derivación y la integración como operaciones inversas: si $F\'(x) = f(x)$, entonces $$\\int_a^b f(x)\\,dx = F(b) - F(a)$$',
      steps: [
        'Primera parte: $\\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)$.',
        'Segunda parte: calcula áreas exactas evaluando una antiderivada en los límites $[a, b]$.'
      ],
      tool: 'graficador'
    },
    {
      re: /\b(?:serie|series)\s+de\s+taylor|maclaurin\b/i,
      title: 'Series de Taylor y Maclaurin',
      answer: 'Una **serie de Taylor** aproxima una función suave alrededor de $x = a$ mediante un polinomio infinito usando sus derivadas: $$f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)}{n!}(x - a)^n$$',
      steps: [
        'Cuando $a = 0$ se llama serie de Maclaurin, por ejemplo $e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots$.'
      ],
      tool: 'formularios'
    },
    {
      re: /\bfibonacci\b/i,
      title: 'Sucesión de Fibonacci',
      answer: 'La **sucesión de Fibonacci** comienza con $0, 1$ y cada término siguiente es la suma de los dos anteriores: $F_n = F_{n-1} + F_{n-2}$ ($0, 1, 1, 2, 3, 5, 8, 13, 21, \\dots$).',
      steps: [
        'El cociente entre términos consecutivos $\\frac{F_{n+1}}{F_n}$ tiende al número áureo $\\varphi = \\frac{1 + \\sqrt{5}}{2} \\approx 1.61803$.'
      ],
      tool: 'calculadora'
    },
    {
      re: /\bteorema\s+de\s+bayes\b/i,
      title: 'Teorema de Bayes (Probabilidad)',
      answer: 'Permite actualizar la probabilidad de una hipótesis $A$ tras observar una evidencia $B$: $$P(A\\mid B) = \\frac{P(B\\mid A)\\,P(A)}{P(B)}$$',
      steps: [
        'Donde $P(A)$ es la probabilidad a priori, $P(B\\mid A)$ la verosimilitud y $P(B)$ la probabilidad total.'
      ],
      tool: 'formularios'
    },
    {
      re: /\b(?:producto\s+punto|producto\s+escalar|producto\s+cruz|producto\s+vectorial)\b/i,
      title: 'Producto Punto y Producto Cruz',
      answer: 'Para vectores $\\vec{u}, \\vec{v}$: el **producto punto** da un escalar $\\vec{u}\\cdot\\vec{v} = |\\vec{u}||\\vec{v}|\\cos\\theta$ (es $0$ si son perpendiculares), mientras que el **producto cruz** en $\\mathbb{R}^3$ da un vector perpendicular a ambos con magnitud $|\\vec{u}\\times\\vec{v}| = |\\vec{u}||\\vec{v}|\\sin\\theta$.',
      steps: [
        'En 2D/3D: $(u_1, u_2, u_3)\\cdot(v_1, v_2, v_3) = u_1v_1 + u_2v_2 + u_3v_3$.'
      ],
      tool: 'formularios'
    },
    {
      re: /\bintegracion\s+por\s+partes\b/i,
      title: 'Integración por Partes',
      answer: 'Se usa para integrar productos como $x e^x$ o $x\\sin(x)$ usando la fórmula: $$\\int u\\,dv = u\\,v - \\int v\\,du$$',
      steps: [
        'Regla ILATE para elegir $u$: Inversas trigonométricas, Logarítmicas, Algebraicas, Trigonométricas, Exponenciales.'
      ],
      tool: 'formularios'
    },
    {
      re: /\b(?:teorema\s+de\s+pitagoras|pitagoras)\b/i,
      title: 'Teorema de Pitágoras',
      answer: 'En todo triángulo rectángulo, el cuadrado de la hipotenusa $c$ es igual a la suma de los cuadrados de los catetos $a$ y $b$: $$a^2 + b^2 = c^2$$',
      steps: [
        'Para calcular la hipotenusa directa puedes escribir aquí: `pitagoras catetos 3 y 4`.',
        'Equivale geométricamente a que el área del cuadrado construido sobre la hipotenusa iguala la suma de las áreas sobre ambos catetos.'
      ],
      tool: 'formularios'
    },
    {
      re: /\bfuncion(?:es)?\s+cuadratica|\bparabola\b/i,
      title: 'Función Cuadrática y Parábola',
      answer: 'Una **función cuadrática** es un polinomio de segundo grado de la forma $$f(x) = ax^2 + bx + c \\quad (a \\neq 0)$$ cuya gráfica es una parábola.',
      steps: [
        'Vértice: $x_v = -\\frac{b}{2a}$ y $y_v = f(x_v)$. Si $a > 0$ abre hacia arriba (mínimo); si $a < 0$ abre hacia abajo (máximo).',
        'Raíces reales o complejas con la fórmula general: $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$. Ejemplo: $f(x) = x^2 + 3x - 4$ tiene raíces $x = 1$ y $x = -4$.'
      ],
      tool: 'graficador',
      graphExpr: 'x^2 + 3*x - 4'
    },
    {
      re: /\b(?:incompletitud|g[oö]del|godel)\b/i,
      title: 'Teoremas de Incompletitud de Gödel',
      answer: 'Los **teoremas de incompletitud de Gödel** (1931) demuestran que en cualquier sistema formal consistente capaz de expresar la aritmética básica existen proposiciones verdaderas que no pueden demostrarse dentro del propio sistema.',
      steps: [
        'Primer teorema: ningún sistema formal consistente y suficientemente expresivo puede ser a la vez completo (siempre habrá verdades indemostrables).',
        'Segundo teorema: un sistema consistente de este tipo tampoco puede demostrar su propia consistencia usando únicamente sus propios axiomas.'
      ],
      tool: 'formularios'
    },
    {
      re: /\b(?:ultimo\s+teorema\s+de\s+fermat|fermat)\b/i,
      title: 'Último Teorema de Fermat',
      answer: 'El **Último Teorema de Fermat** afirma que no existen números enteros positivos $x, y, z$ que satisfagan $$x^n + y^n = z^n$$ para ningún entero $n > 2$.',
      steps: [
        'Para $n = 2$ sí hay infinitas ternas pitagóricas, como $3^2 + 4^2 = 5^2$.',
        'Enunciado por Pierre de Fermat en 1637 y demostrado en 1994–1995 por Andrew Wiles conectando curvas elípticas y formas modulares.'
      ],
      tool: 'formularios'
    },
    {
      re: /\bgoldbach\b/i,
      title: 'Conjetura de Goldbach',
      answer: 'La **Conjetura de Goldbach** (1742) propone que todo número entero par mayor que $2$ puede escribirse como la suma de dos números primos (por ejemplo, $4=2+2$, $10=3+7$, $28=11+17$).',
      steps: [
        'Ha sido comprobada computacionalmente hasta más de $4 \\times 10^{18}$, pero sigue sin demostración general.',
        'La conjetura débil de Goldbach (todo impar mayor que $5$ es suma de tres primos) sí fue demostrada por Harald Helfgott en 2013.'
      ],
      tool: 'formularios'
    },
    {
      re: /\bcollatz\b/i,
      title: 'Conjetura de Collatz (3n + 1)',
      answer: 'La **Conjetura de Collatz** toma cualquier entero positivo $n$: si es par se divide entre $2$ ($n/2$), si es impar se calcula $3n + 1$. La conjetura afirma que siempre se termina llegando a $1$.',
      steps: [
        'Ejemplo con $n = 6$: $6 \\to 3 \\to 10 \\to 5 \\to 16 \\to 8 \\to 4 \\to 2 \\to 1$.',
        'A pesar de su enunciado elemental, sigue siendo uno de los problemas abiertos más famosos de la teoría de números.'
      ],
      tool: 'formularios'
    },
    {
      re: /\b(?:numeros\s+primos|teorema\s+fundamental\s+de\s+la\s+aritmetica)\b/i,
      title: 'Números Primos y Teorema Fundamental de la Aritmética',
      answer: 'El **Teorema Fundamental de la Aritmética** garantiza que todo entero mayor que $1$ es primo o se descompone de manera **única** (salvo orden) como producto de números primos.',
      steps: [
        'Euclides demostró que existen infinitos números primos.',
        'Ejemplo: $360 = 2^3 \\cdot 3^2 \\cdot 5$. Esta unicidad es la base de la aritmética modular y la criptografía moderna (RSA).'
      ],
      tool: 'calculadora'
    },
    {
      re: /\blimite\s+central\b/i,
      title: 'Teorema del Límite Central',
      answer: 'El **Teorema del Límite Central** establece que al promediar muchas variables aleatorias independientes con varianza finita, la distribución de su suma o promedio tiende a una **distribución normal (campana de Gauss)** sin importar la distribución original.',
      steps: [
        'Si $\\bar{X}_n$ es la media muestral de tamaño $n$ con media $\\mu$ y desviación $\\sigma$, entonces $\\frac{\\bar{X}_n - \\mu}{\\sigma / \\sqrt{n}} \\xrightarrow{d} \\mathcal{N}(0, 1)$.',
        'Explica por qué la campana gaussiana aparece en mediciones físicas, encuestas y control de calidad.'
      ],
      tool: 'formularios'
    },
    {
      re: /\b(?:0\s*\/\s*0|indeterminaci[oó]n\s*0|cuando\s+un\s+l[ií]mite\s+da\s+0)\b/i,
      title: 'Indeterminación 0/0 en Límites',
      answer: 'Un límite produce la forma indeterminada $\\frac{0}{0}$ cuando tanto el numerador como el denominador tienden a $0$ al acercarse al punto $a$; eso **no significa que el límite no exista**, sino que hay un factor común que los anula.',
      steps: [
        'Para resolverlo: **(1) Factoriza** y cancela $(x - a)$ (p. ej. $\\frac{x^2 - 9}{x - 3} = x + 3 \\to 6$); **(2) Racionaliza** multiplicando por el conjugado si hay raíces; o **(3) Aplica L\'Hôpital** derivando numerador y denominador.',
        'Geométricamente suele corresponder a un **hueco removible** en la gráfica.'
      ],
      tool: 'graficador',
      graphExpr: '(x^2 - 9)/(x - 3)'
    },
    {
      re: /\b(?:qu[eé]\s+es\s+un\s+radi[aá]n|radi[aá]n(?:es)?\b(?!.*grados))/i,
      title: 'El Radián (Unidad Angular Natural)',
      answer: 'Un **radián** ($1\\text{ rad}$) es el ángulo central de una circunferencia que subtiende un arco de longitud exactamente igual al radio $r$.',
      steps: [
        'Como la circunferencia completa mide $2\\pi r$, equivale exactamente a $2\\pi\\text{ rad} = 360^\\circ$, por lo que $\\pi\\text{ rad} = 180^\\circ$ y $1\\text{ rad} \\approx 57.2958^\\circ$.',
        'En cálculo (derivadas e integrales trigonométricas) es obligatorio trabajar en radianes para que $\\lim_{x\\to 0}\\frac{\\sin x}{x} = 1$ y $(\\sin x)\' = \\cos x$.'
      ],
      tool: 'formularios'
    },
    {
      re: /\becuaci[oó]n\s+diferencial\s+separable|\bvariables\s+separables\b/i,
      title: 'Ecuaciones Diferenciales de Variables Separables',
      answer: 'Una EDO de primer orden es **separable** si puede escribirse como $$\\frac{dy}{dx} = g(x)\\,h(y)$$ agrupando cada variable con su diferencial.',
      steps: [
        'Paso 1: Separa las variables: $\\frac{1}{h(y)}\\,dy = g(x)\\,dx$ (verificando por separado si $h(y_0) = 0$ da soluciones de equilibrio).',
        'Paso 2: Integra ambos lados: $\\int \\frac{dy}{h(y)} = \\int g(x)\\,dx + C$ y despeja $y(x)$ si es posible.'
      ],
      tool: 'formularios'
    },
    {
      re: /\bdominio\b.*\bfunci[oó]n\s+racional|\bfunci[oó]n\s+racional\b.*\bdominio/i,
      title: 'Dominio de una Función Racional',
      answer: 'Para una función racional $f(x) = \\frac{P(x)}{Q(x)}$ (cociente de polinomios), el **dominio** son todos los números reales excepto aquellos donde el denominador se hace cero: $$\\operatorname{Dom}(f) = \\{x \\in \\mathbb{R} \\mid Q(x) \\neq 0\\}$$',
      steps: [
        'Iguala el denominador a cero: $Q(x) = 0$ y resuelve la ecuación.',
        'Excluye esas raíces del conjunto $\\mathbb{R}$. Ejemplo: para $f(x) = \\frac{x+1}{x^2-4}$, $x^2 - 4 = 0 \\Rightarrow x = \\pm 2$, así que $\\operatorname{Dom}(f) = \\mathbb{R} \\setminus \\{-2, 2\\}$.'
      ],
      tool: 'graficador'
    },
    {
      re: /\binducci[oó]n\s+matem[aá]tica\b/i,
      title: 'Principio de Inducción Matemática',
      answer: 'La **inducción matemática** permite demostrar que una propiedad $P(n)$ es verdadera para todo entero $n \\ge n_0$ en dos pasos rigurosos:',
      steps: [
        '**1. Caso base:** Verifica que $P(n_0)$ es cierta (por ejemplo, para $n = 1$).',
        '**2. Paso inductivo:** Supón cierta la **hipótesis inductiva** $P(k)$ para algún $k \\ge n_0$, y demuestra usando esa suposición que también se cumple $P(k + 1)$.'
      ],
      tool: 'formularios'
    },
    {
      re: /\bfourier\b/i,
      title: 'Transformada y Series de Fourier',
      answer: 'El **análisis de Fourier** descompone señales o funciones en sumas (o integrales) de ondas sinusoidales simples de distintas frecuencias: $$\\hat{f}(\\omega) = \\int_{-\\infty}^{\\infty} f(t)\\,e^{-i\\omega t}\\,dt$$',
      steps: [
        'Pasa del dominio del tiempo $t$ al dominio de la frecuencia $\\omega$.',
        'Es fundamental en procesamiento de audio e imágenes, telecomunicaciones, mecánica cuántica y ecuaciones diferenciales parciales.'
      ],
      tool: 'formularios'
    },
    {
      re: /\blaplace\b/i,
      title: 'Transformada de Laplace',
      answer: 'La **Transformada de Laplace** convierte ecuaciones diferenciales lineales en ecuaciones algebraicas más fáciles de resolver: $$\\mathcal{L}\\{f(t)\\}(s) = \\int_0^{\\infty} f(t)\\,e^{-st}\\,dt$$',
      steps: [
        'Propiedad clave: $\\mathcal{L}\\{f\'(t)\\} = sF(s) - f(0)$, convirtiendo derivadas en multiplicaciones por $s$.',
        'Muy usada en ingeniería de control, circuitos eléctricos y vibraciones mecánicas.'
      ],
      tool: 'formularios'
    },
    {
      re: /\b(?:teoria\s+de\s+grafos|grafos?)\b/i,
      title: 'Teoría de Grafos',
      answer: 'La **Teoría de Grafos** estudia estructuras $G = (V, E)$ formadas por vértices (nodos) $V$ conectados por aristas $E$ para modelar redes, rutas y relaciones.',
      steps: [
        'Identidad básica: la suma de los grados de todos los vértices es el doble del número de aristas ($\\sum \\deg(v) = 2|E|$).',
        'Abarca problemas clásicos como los puentes de Königsberg (ciclos eulerianos), caminos mínimos (Dijkstra) y coloración de mapas.'
      ],
      tool: 'formularios'
    },
    {
      re: /\b(?:teoria\s+de\s+conjuntos|cantor)\b/i,
      title: 'Teoría de Conjuntos e Infinitos de Cantor',
      answer: 'La **Teoría de Conjuntos** formaliza colecciones de objetos y relaciones de pertenencia ($\\in$), unión ($\\cup$) e intersección ($\\cap$). Georg Cantor demostró que existen distintos tamaños de infinito.',
      steps: [
        'Los naturales $\\mathbb{N}$ y racionales $\\mathbb{Q}$ son infinitos numerables ($\\aleph_0$).',
        'Mediante su argumento diagonal, Cantor probó que los números reales $\\mathbb{R}$ tienen una cardinalidad estrictamente mayor ($|\\mathbb{R}| > |\\mathbb{N}|$).'
      ],
      tool: 'formularios'
    },
    {
      re: /\b(?:teoria\s+del\s+caos|fractal(?:es)?|mandelbrot)\b/i,
      title: 'Teoría del Caos y Geometría Fractal',
      answer: 'La **Teoría del Caos** estudia sistemas deterministas con alta sensibilidad a las condiciones iniciales (efecto mariposa), mientras que los **fractales** exhiben autosemejanza y dimensión fraccionaria.',
      steps: [
        'Un ejemplo clásico es el conjunto de Mandelbrot definido por la iteración compleja $z_{n+1} = z_n^2 + c$ desde $z_0 = 0$.',
        'Aunque las ecuaciones sean deterministas y simples, pequeñas diferencias iniciales crecen exponencialmente.'
      ],
      tool: 'formularios'
    },
    {
      re: /\bp\s*(?:vs\.?|contra|=)\s*np\b/i,
      title: 'Problema P vs NP',
      answer: 'El problema **P vs NP** (uno de los Problemas del Milenio) pregunta si todo problema cuya solución puede **verificarse** rápidamente en tiempo polinomial ($\\text{NP}$) también puede **resolverse** rápidamente en tiempo polinomial ($\\text{P}$).',
      steps: [
        'La mayoría de los investigadores conjetura que $\\text{P} \\neq \\text{NP}$.',
        'Si $\\text{P} = \\text{NP}$, gran parte de la criptografía moderna y problemas de optimización cambiarían radicalmente.'
      ],
      tool: 'formularios'
    }
  ];

  const SHORT_GREETING_RE = /^(?:hola|buenos\s+dias|buenas\s+tardes|buenas\s+noches|hey|que\s+tal|saludos|buenas|gracias|muchas\s+gracias|ok|vale|entendido|perfecto|listo)(?:\s+(?:matetic|ia|ai|profe|tutor|amigo))?[!.?\s]*$/i;
  const CAPABILITY_QUERY_RE = /\b(que puedes hacer|que sabes hacer|que puedes resolver|capacidades|alcance|como funcionas|ayuda)\b/i;

  const CURATED_STUDY_TOPIC_SYNONYMS = {
    'not-1': {
      keywords: ['notacion', 'conectores', 'logicos', 'cuantificadores', 'intervalos', 'conjuntos', 'redaccion', 'formal', 'demostracion'],
      synonyms: ['notacion matematica', 'conectores logicos', 'si y solo si', 'para todo', 'existe al menos uno', 'por lo tanto', 'redaccion formal'],
      concepts: ['implicacion', 'equivalencia', 'cuantificador universal', 'cuantificador existencial', 'de morgan', 'pertenencia', 'inclusion', 'intervalo abierto', 'intervalo cerrado']
    },
    'arit-1': {
      keywords: ['numeros', 'reales', 'jerarquia', 'pemdas', 'exponentes', 'potencias', 'signos', 'radicales', 'operaciones'],
      synonyms: ['orden de operaciones', 'leyes de los exponentes', 'leyes de exponentes', 'leyes de los signos', 'numeros reales', 'jerarquia de operaciones', 'aritmetica basica', 'porcentaje', 'porcentajes'],
      concepts: ['pemdas', 'potencia fraccionaria', 'exponente negativo', 'exponente cero', 'regla de signos', 'radical']
    },
    'arit-2': {
      keywords: ['divisibilidad', 'fracciones', 'fraccion', 'quebrados', 'proporciones', 'proporcionalidad', 'mcd', 'mcm', 'primos', 'factores'],
      synonyms: ['quebrados', 'suma de fracciones', 'resta de fracciones', 'fracciones complejas', 'maximo comun divisor', 'minimo comun multiplo', 'regla de tres', 'factores primos', 'descomposicion prima'],
      concepts: ['mcd', 'mcm', 'teorema fundamental de la aritmetica', 'numeros primos', 'fraccion impropia', 'proporcionalidad', 'euclides']
    },
    'arit-3': {
      keywords: ['sucesiones', 'progresiones', 'progresion', 'sumatorias', 'sumatoria', 'sigma', 'combinatoria', 'permutaciones', 'combinaciones', 'factorial'],
      synonyms: ['progresion aritmetica', 'progresion geometrica', 'suma de gauss', 'termino general', 'conteo y combinatoria', 'factorial de'],
      concepts: ['sigma', 'permutacion', 'combinacion', 'serie geometrica finita', 'newton', 'binomio', 'factorial']
    },
    'alg-1': {
      keywords: ['factorizacion', 'factorizar', 'trinomio', 'trinomios', 'polinomio', 'productos', 'notables', 'agrupacion', 'cubos'],
      synonyms: ['factorizacion completa', 'diferencia de cuadrados', 'trinomio cuadrado perfecto', 'factor comun', 'suma de cubos', 'diferencia de cubos', 'productos notables', 'metodo ac'],
      concepts: ['diferencia de cuadrados', 'factor comun', 'agrupacion', 'binomio al cuadrado', 'binomio al cubo', 'tcp']
    },
    'alg-2': {
      keywords: ['racionalizacion', 'racionalizar', 'conjugado', 'raices', 'radicales', 'denominador', 'numerador'],
      synonyms: ['binomio conjugado', 'racionalizar denominador', 'simplificar radicales', 'simplifica raiz', 'eliminar raices'],
      concepts: ['conjugado', 'racionalizacion', 'raiz cuadrada', 'raiz cubica', 'radical']
    },
    'alg-3': {
      keywords: ['ecuacion', 'ecuaciones', 'lineal', 'lineales', 'cuadratica', 'cuadraticas', 'sistema', 'sistemas', 'discriminante', 'despejar'],
      synonyms: ['ecuacion cuadratica', 'ecuaciones cuadraticas', 'ecuacion lineal', 'ecuaciones lineales', 'formula general', 'chicharronera', 'formula chicharronera', 'sistema 2x2', 'sistema de ecuaciones', 'completar el cuadrado'],
      concepts: ['discriminante', 'producto cero', 'sustitucion', 'reduccion', 'igualacion', 'baskara', 'bhaskara']
    },
    'alg-4': {
      keywords: ['desigualdades', 'desigualdad', 'inecuaciones', 'inecuacion', 'valor', 'absoluto', 'intervalo', 'intervalos'],
      synonyms: ['valor absoluto', 'inecuacion lineal', 'inecuacion cuadratica', 'inecuacion racional', 'puntos criticos', 'recta numerica'],
      concepts: ['inecuacion', 'desigualdad', 'valor absoluto', 'signos en intervalos', 'conjunto solucion']
    },
    'alg-5': {
      keywords: ['polinomios', 'ruffini', 'residuo', 'division', 'sintetica', 'complejos', 'imaginario', 'raices'],
      synonyms: ['division sintetica', 'regla de ruffini', 'teorema del residuo', 'teorema del factor', 'numeros complejos', 'raices racionales', 'unidad imaginaria', 'grado superior'],
      concepts: ['ruffini', 'teorema fundamental del algebra', 'raices complejas', 'conjugado complejo', 'modulo complejo']
    },
    'geo-1': {
      keywords: ['triangulo', 'triangulos', 'pitagoras', 'hipotenusa', 'cateto', 'catetos', 'area', 'areas', 'volumen', 'volumenes', 'perimetro'],
      synonyms: ['teorema de pitagoras', 'triangulo rectangulo', 'ternas pitagoricas', 'area de un triangulo', 'volumen de cilindro', 'volumen de cono', 'volumen de esfera', 'semejanza de triangulos'],
      concepts: ['pitagoras', 'heron', 'hipotenusa', 'catetos', 'prismas', 'piramide', 'esfera', 'cono', 'cilindro']
    },
    'geo-2': {
      keywords: ['pendiente', 'recta', 'distancia', 'puntos', 'punto', 'medio', 'perpendicular', 'paralela'],
      synonyms: ['distancia entre dos puntos', 'punto medio', 'ecuacion de la recta', 'punto pendiente', 'rectas perpendiculares', 'rectas paralelas', 'recta normal'],
      concepts: ['pendiente ordenada al origen', 'forma general de la recta', 'distancia punto recta']
    },
    'geo-3': {
      keywords: ['circunferencia', 'poligonos', 'poligono', 'semejanza', 'tales', 'solidos', '3d', 'arcos', 'sector', 'cuerda'],
      synonyms: ['circunferencia euclidiana', 'poligonos regulares', 'teorema de tales', 'geometria solida', 'angulo central', 'angulo inscrito', 'potencia de un punto'],
      concepts: ['diagonales', 'angulos interiores', 'longitud de arco', 'sector circular', 'solidos platonicos', 'euler poliedros']
    },
    'ga-1': {
      keywords: ['lugares', 'geometricos', 'recta', 'razon', 'angulo', 'familias', 'segmento', 'bisectriz', 'mediatriz'],
      synonyms: ['lugar geometrico', 'lugares geometricos', 'angulo entre rectas', 'division de segmento', 'familia de rectas', 'recta avanzada'],
      concepts: ['forma normal', 'hessen', 'mediatriz', 'bisectriz', 'colinealidad']
    },
    'ga-2': {
      keywords: ['circunferencia', 'centro', 'radio', 'ordinaria', 'canonica', 'tangente', 'conica'],
      synonyms: ['ecuacion de la circunferencia', 'circunferencia ordinaria', 'circunferencia general', 'centro y radio', 'familia de circunferencias'],
      concepts: ['eje radical', 'completar trinomios', 'tangente a circunferencia']
    },
    'ga-3': {
      keywords: ['parabola', 'vertice', 'foco', 'directriz', 'lado', 'recto', 'traslaciones'],
      synonyms: ['ecuacion de la parabola', 'foco y directriz', 'lado recto', 'parabola horizontal', 'parabola vertical'],
      concepts: ['directriz', 'parametro p', 'traslacion de ejes', 'funcion cuadratica parabola']
    },
    'ga-4': {
      keywords: ['elipse', 'focos', 'excentricidad', 'semieje', 'ejes', 'conica'],
      synonyms: ['ecuacion de la elipse', 'focos de la elipse', 'excentricidad de la elipse', 'eje mayor', 'eje menor'],
      concepts: ['elipse', 'excentricidad', 'lado recto elipse', 'distancia focal']
    },
    'ga-5': {
      keywords: ['hiperbola', 'asintotas', 'equilatera', 'focos', 'vertices', 'conjugado'],
      synonyms: ['ecuacion de la hiperbola', 'hiperbola equilatera', 'asintotas de la hiperbola', 'eje transverso', 'eje conjugado'],
      concepts: ['hiperbola', 'rectangulo fundamental', 'excentricidad mayor que 1']
    },
    'ga-6': {
      keywords: ['general', 'segundo', 'grado', 'discriminante', 'rotacion', 'ejes', 'conicas', 'conica'],
      synonyms: ['ecuacion general de segundo grado', 'rotacion de ejes', 'clasificacion de conicas', 'eliminar termino xy', 'discriminante de conicas'],
      concepts: ['invariante b2-4ac', 'rotacion de ejes', 'secciones conicas', 'traslacion y rotacion']
    },
    'ga-7': {
      keywords: ['polares', 'polar', 'parametricas', 'parametrica', 'cardioide', 'rosa', 'espiral', 'curva'],
      synonyms: ['coordenadas polares', 'ecuaciones parametricas', 'conversion polar cartesiana', 'curvas parametricas', 'curvas polares'],
      concepts: ['cardioide', 'lemniscata', 'cicloide', 'parametro t', 'simetria polar']
    },
    'trig-1': {
      keywords: ['trigonometria', 'seno', 'coseno', 'tangente', 'cotangente', 'secante', 'cosecante', 'radian', 'radianes', 'grados', 'unitario'],
      synonyms: ['razones trigonometricas', 'circulo unitario', 'soh cah toa', 'sohcahtoa', 'convertir radianes', 'grados a radianes', 'angulos notables', 'que es un radian'],
      concepts: ['radianes', 'cuadrantes', 'triangulo rectangulo', 'angulos de referencia', 'sen', 'cos', 'tan']
    },
    'trig-2': {
      keywords: ['identidades', 'identidad', 'pitagorica', 'doble', 'mitad', 'cosenos', 'senos', 'trigonometricas'],
      synonyms: ['identidades trigonometricas', 'identidades de trigonometria', 'ley de cosenos', 'ley de senos', 'angulo doble', 'reduccion de potencias', 'identidad pitagorica'],
      concepts: ['identidades pitagoricas', 'suma de angulos', 'ley de senos', 'ley de cosenos', 'conjugado trigonometrico']
    },
    'trig-3': {
      keywords: ['ecuaciones', 'trigonometricas', 'inversas', 'arcsin', 'arccos', 'arctan', 'periodicas', 'periodo', 'amplitud'],
      synonyms: ['ecuaciones trigonometricas', 'funciones inversas trigonometricas', 'arcoseno', 'arcocoseno', 'arcotangente', 'solucion general trigonometrica'],
      concepts: ['arcsin', 'arccos', 'arctan', 'periodicidad', 'amplitud', 'desfase', 'frecuencia angular']
    },
    'func-1': {
      keywords: ['dominio', 'rango', 'composicion', 'inversa', 'biyectiva', 'inyectiva', 'sobreyectiva', 'funcion'],
      synonyms: ['dominio y rango', 'funcion inversa', 'composicion de funciones', 'prueba de la recta vertical', 'restricciones de dominio', 'f compuesta con g'],
      concepts: ['dominio', 'rango', 'codominio', 'biyectiva', 'inyectiva', 'sobreyectiva', 'imagen']
    },
    'func-2': {
      keywords: ['exponencial', 'exponenciales', 'logaritmo', 'logaritmos', 'logaritmica', 'euler', 'ln', 'log', 'neperiano'],
      synonyms: ['funciones exponenciales', 'funciones logaritmicas', 'propiedades de logaritmos', 'ecuaciones exponenciales', 'ecuaciones logaritmicas', 'logaritmo natural', 'numero de euler', 'cambio de base'],
      concepts: ['logaritmo', 'exponencial', 'base e', 'crecimiento exponencial', 'decaimiento']
    },
    'func-3': {
      keywords: ['polinomial', 'polinomiales', 'racional', 'racionales', 'trozos', 'asintota', 'asintotas', 'hueco', 'transformaciones', 'desplazamiento'],
      synonyms: ['funcion racional', 'dominio de una funcion racional', 'funcion a trozos', 'funciones a trozos', 'transformaciones graficas', 'asintotas y huecos', 'multiplicidad de ceros'],
      concepts: ['comportamiento extremo', 'termino lider', 'paridad', 'par e impar', 'simetria grafica']
    },
    'lim-1': {
      keywords: ['limite', 'limites', 'laterales', 'epsilon', 'delta', 'definicion', 'sustitucion', 'directa'],
      synonyms: ['concepto de limite', 'limites laterales', 'definicion epsilon delta', 'leyes de limites', 'que es un limite', 'limite por la izquierda', 'limite por la derecha'],
      concepts: ['epsilon-delta', 'limites laterales', 'sustitucion directa', 'existencia del limite']
    },
    'lim-2': {
      keywords: ['indeterminacion', 'indeterminaciones', 'factorizacion', 'racionalizacion', 'limite', 'limites', '0/0'],
      synonyms: ['indeterminacion 0/0', 'limites por factorizacion', 'limites por racionalizacion', 'forma 0/0', 'cancelar factor nulo', 'hueco removible'],
      concepts: ['indeterminacion 0/0', 'factor nulo', 'conjugado en limites']
    },
    'lim-3': {
      keywords: ['infinito', 'infinitos', 'asintota', 'asintotas', 'horizontal', 'vertical', 'oblicua', 'limite', 'limites'],
      synonyms: ['limites al infinito', 'limites infinitos', 'asintota horizontal', 'asintota vertical', 'asintota oblicua', 'indeterminacion infinito sobre infinito'],
      concepts: ['asintotas', 'termino dominante', 'mayor potencia']
    },
    'lim-4': {
      keywords: ['trigonometricos', 'continuidad', 'discontinuidad', 'removible', 'salto', 'sandwich', 'emparedado', 'limite'],
      synonyms: ['limites trigonometricos', 'continuidad y discontinuidad', 'tipos de discontinuidad', 'discontinuidad removible', 'discontinuidad de salto', 'teorema del emparedado', 'teorema del sandwich'],
      concepts: ['sen(x)/x', 'continuidad', 'discontinuidad evitable', 'discontinuidad infinita', 'valor intermedio', 'bolzano']
    },
    'lim-5': {
      keywords: ['hopital', 'lhopital', 'indeterminadas', 'avanzadas', 'ordenes', 'infinito', 'limite'],
      synonyms: ['regla de l hopital', 'regla de lhopital', 'lhopital', 'formas indeterminadas', 'indeterminacion 1 a la infinito', 'infinito menos infinito'],
      concepts: ['lhopital', '0/0', 'inf/inf', 'ordenes de infinito', 'logaritmo en limites']
    },
    'der-1': {
      keywords: ['derivada', 'definicion', 'cociente', 'incremental', 'secante', 'tangente', 'razon', 'cambio', 'velocidad', 'instantanea'],
      synonyms: ['concepto de derivada', 'que es una derivada', 'definicion de derivada', 'derivada por definicion', 'derivada por limites', 'razon de cambio instantanea', 'velocidad instantanea', 'pendiente de la tangente'],
      concepts: ['cociente incremental', 'diferenciabilidad', 'recta secante', 'recta tangente', 'leibniz', 'newton']
    },
    'der-2': {
      keywords: ['derivadas', 'derivacion', 'potencia', 'producto', 'cociente', 'cadena', 'regla', 'reglas', 'formula', 'formulas'],
      synonyms: ['reglas de derivacion', 'formulas de derivadas', 'regla de la cadena', 'regla del producto', 'regla del cociente', 'regla de la potencia', 'derivada de x', 'derivar'],
      concepts: ['regla de la cadena', 'regla del producto', 'regla del cociente', 'regla de la potencia', 'segunda derivada', 'tercera derivada']
    },
    'der-3': {
      keywords: ['implicita', 'trigonometricas', 'exponenciales', 'logaritmicas', 'trascendentes', 'tangente', 'normal', 'derivacion'],
      synonyms: ['derivacion implicita', 'derivadas trigonometricas', 'derivadas exponenciales', 'derivadas logaritmicas', 'derivacion logaritmica', 'recta tangente y normal', 'ecuacion de la recta tangente'],
      concepts: ['derivacion implicita', 'recta normal', 'recta tangente', 'derivada de sen', 'derivada de ln', 'derivada de e^x']
    },
    'der-4': {
      keywords: ['maximos', 'minimos', 'extremos', 'concavidad', 'inflexion', 'optimizacion', 'crecimiento', 'decrecimiento', 'monotonia'],
      synonyms: ['maximos y minimos', 'puntos de inflexion', 'criterio de la primera derivada', 'criterio de la segunda derivada', 'problemas de optimizacion', 'puntos criticos', 'concavidad hacia arriba'],
      concepts: ['puntos criticos', 'extremos locales', 'extremos absolutos', 'punto de inflexion', 'concavidad', 'optimizacion', 'monotonia']
    },
    'der-5': {
      keywords: ['razones', 'relacionadas', 'diferenciales', 'aproximacion', 'lineal', 'taylor', 'maclaurin'],
      synonyms: ['razones relacionadas', 'razones de cambio relacionadas', 'polinomio de taylor', 'serie de taylor', 'maclaurin', 'aproximacion lineal', 'linealizacion', 'diferencial dy'],
      concepts: ['tasas relacionadas', 'taylor', 'maclaurin', 'aproximacion lineal', 'estimacion de error']
    },
    'der-6': {
      keywords: ['curvatura', 'tangentes', 'conicas', 'parametricas', 'polares', 'evoluta', 'radio'],
      synonyms: ['tangentes a conicas', 'derivadas parametricas', 'derivadas polares', 'radio de curvatura', 'recta tangente a conica'],
      concepts: ['curvatura', 'desdoblamiento', 'pendiente polar', 'segunda derivada parametrica']
    },
    'int-1': {
      keywords: ['integral', 'integrales', 'antiderivada', 'antiderivadas', 'primitiva', 'indefinida', 'constante', 'integracion', 'integrar'],
      synonyms: ['concepto de integral', 'que es una integral', 'integral indefinida', 'formulas de integrales', 'reglas de integracion', 'constante de integracion', 'primitiva'],
      concepts: ['antiderivada', 'primitiva', 'constante c', 'integracion directa', 'linealidad']
    },
    'int-2': {
      keywords: ['sustitucion', 'variable', 'partes', 'ilate', 'liate', 'u-sub', 'metodo', 'metodos'],
      synonyms: ['integracion por partes', 'cambio de variable', 'metodo de sustitucion', 'regla ilate', 'integracion por sustitucion', 'sustitucion u'],
      concepts: ['ilate', 'cambio de variable', 'u dv', 'integracion tabular', 'por partes']
    },
    'int-3': {
      keywords: ['definida', 'definidas', 'riemann', 'barrow', 'fundamental', 'area', 'bajo', 'curva'],
      synonyms: ['integral definida', 'integrales definidas', 'teorema fundamental del calculo', 'regla de barrow', 'sumas de riemann', 'area bajo la curva', 'valor promedio'],
      concepts: ['riemann', 'barrow', 'teorema fundamental', 'area bajo la curva', 'simetria par impar']
    },
    'int-4': {
      keywords: ['trigonometricas', 'sustitucion', 'trigonometrica', 'fracciones', 'parciales', 'potencias'],
      synonyms: ['integrales trigonometricas', 'sustitucion trigonometrica', 'fracciones parciales', 'descomposicion en fracciones parciales'],
      concepts: ['fracciones parciales', 'sustitucion trigonometrica', 'triangulo auxiliar', 'potencias de seno y coseno']
    },
    'int-5': {
      keywords: ['volumen', 'volumenes', 'revolucion', 'discos', 'arandelas', 'cascarones', 'capas', 'cilindricos', 'secciones'],
      synonyms: ['volumenes de revolucion', 'solido de revolucion', 'metodo de discos', 'metodo de arandelas', 'cascarones cilindricos', 'secciones transversales', 'eje de giro'],
      concepts: ['discos', 'arandelas', 'cascarones', 'pappus', 'solidos de revolucion']
    },
    'int-6': {
      keywords: ['longitud', 'arco', 'superficies', 'polares', 'impropias', 'impropia', 'converge', 'diverge'],
      synonyms: ['longitud de arco', 'area en polares', 'areas polares', 'integrales impropias', 'integral impropia', 'superficie de revolucion'],
      concepts: ['longitud de arco', 'integral impropia', 'convergencia de integral', 'limites infinitos de integracion']
    },
    'calc-1': {
      keywords: ['area', 'curvas', 'cinematica', 'posicion', 'velocidad', 'aceleracion', 'desplazamiento', 'distancia', 'movimiento', 'fisica', 'mru', 'mruv', 'mrua', 'rapidez'],
      synonyms: ['area entre curvas', 'area entre dos curvas', 'aplicaciones en cinematica', 'velocidad y aceleracion', 'distancia recorrida', 'movimiento rectilineo', 'caida libre', 'tiro parabolico'],
      concepts: ['cinematica', 'velocidad', 'aceleracion', 'desplazamiento', 'posicion s(t)', 'fisica', 'mru', 'mruv', 'fuerza', 'energia cinetica', 'trabajo']
    },
    'calc-2': {
      keywords: ['edo', 'diferencial', 'diferenciales', 'separables', 'separable', 'crecimiento', 'decaimiento', 'pvi', 'newton', 'enfriamiento'],
      synonyms: ['ecuacion diferencial separable', 'ecuaciones diferenciales separables', 'variables separables', 'problema de valor inicial', 'ley de enfriamiento', 'crecimiento poblacional', 'decaimiento radiactivo'],
      concepts: ['separables', 'pvi', 'modelo exponencial', 'modelo logistico', 'vida media']
    },
    'calc-3': {
      keywords: ['serie', 'series', 'convergencia', 'divergencia', 'potencias', 'radio', 'criterio', 'cociente', 'raiz', 'alternante', 'leibniz'],
      synonyms: ['series numericas', 'criterios de convergencia', 'series de potencias', 'radio de convergencia', 'serie armonica', 'p-serie', 'criterio del cociente', 'criterio de la razon', 'serie telescopica'],
      concepts: ['convergencia', 'divergencia', 'criterio de la integral', 'comparacion', 'leibniz', 'serie geometrica', 'intervalo de convergencia']
    },
    'calc-4': {
      keywords: ['multivariable', 'parcial', 'parciales', 'gradiente', 'cuadricas', 'nivel', 'direccional', 'plano', 'tangente'],
      synonyms: ['calculo multivariable', 'derivadas parciales', 'derivada parcial', 'vector gradiente', 'derivada direccional', 'curvas de nivel', 'superficies cuadricas', 'plano tangente'],
      concepts: ['gradiente', 'nabla', 'paraboloide', 'elipsoide', 'hiperboloide', 'regla de la cadena multivariable']
    },
    'calc-5': {
      keywords: ['multiples', 'doble', 'dobles', 'triple', 'triples', 'fubini', 'hessiano', 'lagrange', 'multiplicadores', 'jacobiano'],
      synonyms: ['integrales multiples', 'integral doble', 'integral triple', 'teorema de fubini', 'multiplicadores de lagrange', 'matriz hessiana', 'optimizacion en varias variables', 'coordenadas cilindricas', 'coordenadas esfericas'],
      concepts: ['fubini', 'hessiano', 'lagrange', 'jacobiano', 'doble en polares', 'puntos silla']
    },
    'calc-6': {
      keywords: ['edo', 'integrante', 'exactas', 'exacta', 'homogeneas', 'homogenea', 'bernoulli', 'segundo', 'orden', 'coeficientes'],
      synonyms: ['factor integrante', 'ecuacion diferencial exacta', 'ecuaciones exactas', 'ecuacion de bernoulli', 'edo de segundo orden', 'edo lineal', 'coeficientes constantes', 'ecuacion caracteristica'],
      concepts: ['factor integrante', 'bernoulli', 'wronskiano', 'homogenea', 'particular', 'edo']
    },
    'lin-1': {
      keywords: ['vector', 'vectores', 'punto', 'escalar', 'cruz', 'vectorial', 'norma', 'unitario', 'ortogonal', 'plano', 'proyeccion'],
      synonyms: ['producto punto', 'producto escalar', 'producto cruz', 'producto vectorial', 'vectores en r2', 'vectores en r3', 'vector unitario', 'rectas y planos en el espacio', 'angulo entre vectores'],
      concepts: ['norma', 'ortogonales', 'proyeccion ortogonal', 'producto mixto', 'triple producto escalar', 'ecuacion del plano']
    },
    'lin-2': {
      keywords: ['matriz', 'matrices', 'gauss', 'jordan', 'aumentada', 'sistema', 'sistemas', '3x3', 'transpuesta', 'traza', 'pivote', 'rango'],
      synonyms: ['eliminacion de gauss', 'gauss jordan', 'multiplicacion de matrices', 'operaciones matriciales', 'sistemas 3x3', 'matriz aumentada', 'algebra de matrices'],
      concepts: ['gauss-jordan', 'matriz escalonada', 'transpuesta', 'traza', 'rango de matriz', 'eliminacion gaussiana']
    },
    'lin-3': {
      keywords: ['determinante', 'determinantes', 'inversa', 'cramer', 'eigenvalor', 'eigenvalores', 'eigenvector', 'eigenvectores', 'autovalor', 'autovector', 'sarrus', 'cofactores'],
      synonyms: ['regla de cramer', 'matriz inversa', 'regla de sarrus', 'valores propios', 'vectores propios', 'determinante 2x2', 'determinante 3x3', 'polinomio caracteristico'],
      concepts: ['sarrus', 'cofactores', 'adjunta', 'cramer', 'eigenvalores', 'autovalores', 'diagonalizacion', 'invertible']
    },
    'prob-1': {
      keywords: ['estadistica', 'descriptiva', 'frecuencia', 'frecuencias', 'media', 'promedio', 'mediana', 'moda', 'varianza', 'desviacion', 'cuartil', 'cuartiles', 'dispersion'],
      synonyms: ['estadistica descriptiva', 'tabla de frecuencias', 'medidas de tendencia central', 'desviacion estandar', 'media mediana y moda', 'rango intercuartilico', 'datos agrupados'],
      concepts: ['varianza', 'desviacion estandar', 'frecuencia acumulada', 'cuartiles', 'percentiles', 'coeficiente de variacion']
    },
    'prob-2': {
      keywords: ['probabilidad', 'bayes', 'condicional', 'independientes', 'mutuamente', 'excluyentes', 'laplace', 'kolmogorov', 'union', 'interseccion'],
      synonyms: ['teorema de bayes', 'probabilidad condicional', 'eventos independientes', 'probabilidad total', 'regla de laplace', 'mutuamente excluyentes'],
      concepts: ['bayes', 'kolmogorov', 'complemento', 'probabilidad a priori', 'arbol de probabilidad']
    },
    'prob-3': {
      keywords: ['aleatoria', 'aleatorias', 'esperanza', 'binomial', 'normal', 'gaussiana', 'estandar', 'tipificacion', 'distribucion', 'distribuciones', 'bernoulli'],
      synonyms: ['variable aleatoria', 'variables aleatorias', 'esperanza matematica', 'valor esperado', 'distribucion binomial', 'distribucion normal', 'campana de gauss', 'puntaje z', 'regla empirica'],
      concepts: ['binomial', 'normal estandar', 'tipificacion z', 'esperanza e[x]', '68 95 99.7', 'limite central']
    }
  };

  const TOPIC_STOPWORDS = new Set([
    'para', 'como', 'desde', 'hasta', 'entre', 'sobre', 'paso', 'pasos', 'tema', 'temas',
    'forma', 'formas', 'metodo', 'metodos', 'todos', 'todas', 'este', 'esta', 'estos',
    'estas', 'donde', 'cuando', 'cual', 'cuales', 'que', 'con', 'sin', 'por', 'una',
    'uno', 'unos', 'unas', 'del', 'las', 'los', 'mas', 'muy', 'todo', 'esto', 'algo',
    'dame', 'explica', 'explicame', 'calcula', 'resuelve', 'resolver', 'ejemplo', 'ejemplos',
    'formula', 'formulas', 'concepto', 'definicion', 'sobre', 'usar', 'hacer', 'quiero',
    'saber', 'puedes', 'ayuda', 'esta', 'ese', 'esa', 'eso', 'hay', 'son', 'ser'
  ]);

  const BROAD_SUBJECT_WORDS = new Set(['algebra', 'geometria', 'calculo', 'matematica', 'matematicas', 'analitica', 'ecuacion', 'ecuaciones', 'funcion', 'funciones', 'regla', 'reglas', 'ley', 'leyes', 'teorema', 'teoremas', 'propiedad', 'propiedades', 'orden', 'general', 'completa', 'avanzada', 'basica']);

  let cachedStudyTopicIndex = null;
  let cachedStudyIndexCurrRef = null;
  let cachedStudyIndexCount = -1;

  function normalizeTopicText(text) {
    return String(text || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/l['’]?\s*h[oô]pital/g, 'lhopital')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function escapeRegExp(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function containsNormalizedTerm(hay, term) {
    if (!hay || !term) return false;
    const t = term.trim();
    if (!t) return false;
    const re = new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(t)}(?:$|[^a-z0-9])`);
    return re.test(hay);
  }

  function buildStudyTopicIndex(curriculum) {
    const curr = Array.isArray(curriculum) ? curriculum : (Array.isArray(ns.Curriculum) ? ns.Curriculum : []);
    const totalCount = curr.reduce((acc, s) => acc + (Array.isArray(s.topics) ? s.topics.length : 0), 0);
    if (cachedStudyTopicIndex && cachedStudyIndexCurrRef === curr && cachedStudyIndexCount === totalCount) {
      return cachedStudyTopicIndex;
    }

    const index = [];
    for (const subj of curr) {
      const subjNorm = normalizeTopicText(subj.name);
      for (const topic of (subj.topics || [])) {
        const curated = CURATED_STUDY_TOPIC_SYNONYMS[topic.id] || { keywords: [], synonyms: [], concepts: [] };
        const kwSet = new Set();
        const synSet = new Set();
        const conSet = new Set();

        for (const k of (curated.keywords || [])) {
          const nk = normalizeTopicText(k);
          if (nk) kwSet.add(nk);
        }
        const titleNorm = normalizeTopicText(topic.title);
        for (const tok of titleNorm.replace(/[^a-z0-9\s/]/g, ' ').split(/\s+/)) {
          if (tok.length >= 4 && !TOPIC_STOPWORDS.has(tok)) kwSet.add(tok);
        }

        for (const s of (curated.synonyms || [])) {
          const nsStr = normalizeTopicText(s);
          if (nsStr) synSet.add(nsStr);
        }
        for (const c of (curated.concepts || [])) {
          const nc = normalizeTopicText(c);
          if (nc) conSet.add(nc);
        }

        const methods = ns.getTopicMethods ? ns.getTopicMethods(topic) : (topic.methods || topic.solvingApproaches || []);
        for (const m of methods) {
          if (m && m.badge) {
            const mb = normalizeTopicText(m.badge).replace(/\$.*?\$/g, ' ').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
            if (mb.length >= 5 && mb.length <= 40) conSet.add(mb);
          }
        }

        index.push({
          moduleId: subj.id,
          subjectId: subj.id,
          topicId: topic.id,
          title: topic.title,
          subjectName: subj.name,
          _titleNorm: titleNorm,
          _subjNorm: subjNorm,
          keywords: Array.from(kwSet),
          synonyms: Array.from(synSet),
          concepts: Array.from(conSet)
        });
      }
    }

    cachedStudyTopicIndex = index;
    cachedStudyIndexCurrRef = curr;
    cachedStudyIndexCount = totalCount;
    return index;
  }

  function getStudyTopicIndex() {
    return buildStudyTopicIndex(ns.Curriculum);
  }

  function normalizeTopicJump(candidate) {
    if (!candidate || !candidate.subjectId || !candidate.topicId) return null;
    const index = getStudyTopicIndex();
    const hit = index.find((item) => item.subjectId === candidate.subjectId && item.topicId === candidate.topicId);
    if (!hit) return null;
    return {
      moduleId: hit.moduleId,
      subjectId: hit.subjectId,
      topicId: hit.topicId,
      title: hit.title,
      subjectName: hit.subjectName
    };
  }

  function detectStudyTopic(query, answerText = '', context = {}) {
    if (context && context.freeMode === true) return null;
    const qNorm = normalizeTopicText(query).replace(/^[¡¿\s]+/, '');
    if (!qNorm) return null;
    if (SHORT_GREETING_RE.test(qNorm) || CAPABILITY_QUERY_RE.test(qNorm)) return null;

    const index = getStudyTopicIndex();
    if (!index.length) return null;

    if (/\b(este\s+tema|tema\s+actual|esta\s+leccion|esta\s+materia)\b/i.test(qNorm) && context && context.topicId) {
      const ctxHit = index.find((item) => item.topicId === context.topicId);
      if (ctxHit) {
        return {
          moduleId: ctxHit.moduleId,
          subjectId: ctxHit.subjectId,
          topicId: ctxHit.topicId,
          title: ctxHit.title,
          subjectName: ctxHit.subjectName
        };
      }
    }

    const aNorm = normalizeTopicText(String(answerText || '').replace(/\\[a-z]+/g, ' ').replace(/[$*`_{}]/g, ' '));
    const scores = [];

    for (const entry of index) {
      let qScore = 0;
      let aScore = 0;

      if (entry._titleNorm && entry._titleNorm.length >= 5 && qNorm.includes(entry._titleNorm)) {
        qScore += 14;
      }

      for (const syn of entry.synonyms) {
        if (containsNormalizedTerm(qNorm, syn)) {
          qScore += syn.includes(' ') ? 8 : 5;
        }
        if (aNorm && containsNormalizedTerm(aNorm, syn)) {
          aScore += syn.includes(' ') ? 4.2 : 1.5;
        }
      }

      for (const con of entry.concepts) {
        if (containsNormalizedTerm(qNorm, con)) {
          qScore += con.includes(' ') ? 7 : 4.5;
        }
        if (aNorm && containsNormalizedTerm(aNorm, con)) {
          aScore += con.includes(' ') ? 3.5 : 1.2;
        }
      }

      for (const kw of entry.keywords) {
        if (kw.length < 3 || TOPIC_STOPWORDS.has(kw)) continue;
        if (containsNormalizedTerm(qNorm, kw)) {
          qScore += BROAD_SUBJECT_WORDS.has(kw) ? 1.5 : (kw.length >= 7 ? 3.5 : 2.8);
        }
        if (aNorm && containsNormalizedTerm(aNorm, kw)) {
          aScore += BROAD_SUBJECT_WORDS.has(kw) ? 0.3 : 0.7;
        }
      }

      if (entry._subjNorm && entry._subjNorm.length >= 5 && containsNormalizedTerm(qNorm, entry._subjNorm)) {
        qScore += 2.2;
      }
      if (aNorm && entry._titleNorm && entry._titleNorm.length >= 8 && aNorm.includes(entry._titleNorm)) {
        aScore += 4.5;
      }

      const cappedAScore = Math.min(6, aScore);
      const total = qScore + cappedAScore;
      if (total > 0) {
        scores.push({ entry, total, qScore, aScore: cappedAScore });
      }
    }

    if (!scores.length) return null;
    scores.sort((a, b) => (b.total - a.total) || (b.qScore - a.qScore));

    const best = scores[0];
    const second = scores[1] || null;
    if (best.total < 4) return null;

    if (second) {
      const gap = best.total - second.total;
      const sameSubject = best.entry.subjectId === second.entry.subjectId;
      if (!sameSubject) {
        const minGap = best.total >= 6 ? 1.0 : 1.5;
        if (gap < minGap) return null;
      } else if (best.total < 4.5 && gap < 0.5) {
        return null;
      }
    }

    return {
      moduleId: best.entry.moduleId,
      subjectId: best.entry.subjectId,
      topicId: best.entry.topicId,
      title: best.entry.title,
      subjectName: best.entry.subjectName
    };
  }

  function findEncyclopediaMatch(query) {
    const qNorm = String(query || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    for (const item of CONCEPT_ENCYCLOPEDIA) {
      if (item.re.test(qNorm)) return item;
    }
    return null;
  }

  function findBestCurriculumMatch(query, context = {}) {
    const curr = Array.isArray(ns.Curriculum) ? ns.Curriculum : [];
    const qNorm = String(query || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    let best = null;
    let bestScore = 0;

    for (const s of curr) {
      for (const t of (s.topics || [])) {
        const methods = ns.getTopicMethods ? ns.getTopicMethods(t) : (t.methods || t.solvingApproaches || []);
        const methodText = methods.map((m) => `${m.title || ''} ${m.badge || ''}`).join(' ');
        const hay = `${s.name} ${t.title} ${t.summary || ''} ${methodText}`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        let score = 0;
        for (const tok of qNorm.split(/\s+/)) {
          if (tok.length >= 4 && hay.includes(tok)) {
            score += t.title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(tok) ? 2 : 1;
          }
        }
        if (score > bestScore) {
          bestScore = score;
          best = { subj: s, topic: t };
        }
      }
    }
    if (best && bestScore > 0) return best;

    if (ns.SmartSearch && typeof ns.SmartSearch.search === 'function') {
      try {
        const hits = ns.SmartSearch.search(query);
        const topicHit = Array.isArray(hits) ? hits.find((h) => h && h.subjId && h.topicId) : null;
        if (topicHit) {
          const s = curr.find((item) => item.id === topicHit.subjId);
          const t = s && Array.isArray(s.topics) ? s.topics.find((item) => item.id === topicHit.topicId) : null;
          if (s && t) return { subj: s, topic: t };
        }
      } catch (_) {}
    }

    const asksCurrentTopic = /\b(este\s+tema|tema\s+actual|esta\s+leccion|aqui|esta\s+materia)\b/i.test(qNorm);
    if (asksCurrentTopic && context.topicId) {
      for (const s of curr) {
        const t = (s.topics || []).find((item) => item.id === context.topicId);
        if (t) return { subj: s, topic: t };
      }
    }
    return null;
  }

  /** Limpia JSON accidentales, delimitadores LaTeX \(...\) / \[...\] y artefactos del LLM local. */
  function sanitizeLlmAnswer(rawText) {
    let text = String(rawText || '').trim();
    if (!text) return '';
    text = text.replace(/<\/?\s*consulta_estudiante\s*>/gi, '').trim();

    // Limpiar bloques <think>...</think> de modelos de razonamiento (ej. DeepSeek-R1)
    if (/<think>/i.test(text)) {
      if (/<\/think>/i.test(text)) {
        const stripped = text.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
        text = stripped || text.replace(/<\/?think>/gi, '').trim();
      } else {
        // Durante streaming antes de cerrar </think>: ocultar razonamiento crudo si hay poco texto
        text = text.replace(/<think>[\s\S]*/i, '').trim() || 'Razonando paso a paso…';
      }
    }

    // Convertir bloques ```latex / ```tex / ```math en $$...$$ y quitar vallas de MATLAB/código
    text = text.replace(/```(?:latex|tex|math)\s*([\s\S]*?)```/gi, (_, inner) => {
      const oneLine = String(inner || '').replace(/\s*\n\s*/g, ' ').trim();
      return oneLine ? `\n\n$$${oneLine}$$\n\n` : '';
    });
    text = text.replace(/```(?:matlab|octave|python|js|javascript|json|text|plaintext)?\s*([\s\S]*?)```/gi, (_, inner) => {
      return '\n' + String(inner || '').trim() + '\n';
    });

    // Si el modelo respondió con un bloque JSON (p. ej. {"respuesta":"...","explicacion":"..."}), convertirlo a texto claro
    const unwrapped = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    if (/^\{[\s\S]*\}$/.test(unwrapped)) {
      let obj = null;
      try {
        obj = JSON.parse(unwrapped);
      } catch (_) {
        try {
          // Modelos locales suelen emitir LaTeX sin doble barra invertida dentro de JSON (ej. \( o \cdot)
          const escapedJson = unwrapped.replace(/\\([^"\\/bfnrtu])/g, '\\\\$1');
          obj = JSON.parse(escapedJson);
        } catch (__) {
          obj = null;
        }
      }
      if (obj && typeof obj === 'object') {
        const parts = [];
        const resp = obj.respuesta || obj.resultado || obj.answer || obj.expresion_canonica;
        const exp = obj.explicacion || obj.desarrollo || obj.explanation;
        if (resp) parts.push(`**Resultado:** ${String(resp)}`);
        if (exp) parts.push(String(exp));
        if (Array.isArray(obj.pasos) && obj.pasos.length) {
          obj.pasos.forEach((p, idx) => parts.push(`${idx + 1}. ${String(p)}`));
        }
        if (parts.length) text = parts.join('\n\n');
      }
    }

    text = text
      .replace(/\\\[/g, () => '$$')
      .replace(/\\\]/g, () => '$$')
      .replace(/\\\(/g, '$')
      .replace(/\\\)/g, '$')
      .replace(/\$\$\s*([\s\S]*?)\s*\$\$/g, (_, inner) => {
        const oneLine = String(inner || '').replace(/\s*\n\s*/g, ' ').trim();
        return oneLine ? `$$${oneLine}$$` : '';
      })
      .replace(/\\sqrt(\d+|[a-zA-Z])\b/g, '\\sqrt{$1}')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    return text;
  }

  function applyEffortToResult(result, effortId, extraTip = '', responseLength = 'media') {
    if (!result || !result.structured) return result;
    const pasos = Array.isArray(result.structured.pasos) ? result.structured.pasos.slice() : [];
    if ((effortId === 'rapido' || responseLength === 'corta') && pasos.length > 2) {
      result.structured.pasos = pasos.slice(0, 2);
    } else if ((effortId === 'profundo' || responseLength === 'larga') && extraTip) {
      if (!pasos.includes(extraTip)) pasos.push(extraTip);
      result.structured.pasos = pasos;
    }
    return result;
  }

  function extractTopicFormulas(topic) {
    const rawList = (topic && topic.theory && Array.isArray(topic.theory.formulas) && topic.theory.formulas.length)
      ? topic.theory.formulas
      : (topic && Array.isArray(topic.formulas) ? topic.formulas : []);
    return rawList
      .map((f) => ({
        name: (f && (f.label || f.name)) || 'Fórmula',
        tex: (f && (f.expr || f.tex || f.latex)) || '',
        note: (f && f.note) || ''
      }))
      .filter((f) => Boolean(String(f.tex || '').trim()));
  }

  function resolveAppFormulasQuery(raw) {
    const norm = String(raw || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!/\b(formulas?|formulario|ecuaciones?|identidades?|leyes?|reglas?|teoremas?)\b/.test(norm)) return null;
    const curriculum = ns.Curriculum || [];
    if (!curriculum.length) return null;

    const stop = new Set(['formulas', 'formula', 'formulario', 'ecuaciones', 'ecuacion', 'identidades', 'identidad', 'leyes', 'ley', 'reglas', 'regla', 'teoremas', 'teorema', 'de', 'del', 'la', 'las', 'los', 'el', 'un', 'una', 'para', 'sobre', 'dame', 'cuales', 'son', 'quiero', 'ver', 'todas', 'todos', 'matematicas']);
    const tokens = norm.split(' ').filter((w) => w.length >= 3 && !stop.has(w));
    if (!tokens.length) return null;

    const cleanNorm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const formulaModules = (ns.FormulaSheetsTool && Array.isArray(ns.FormulaSheetsTool.FORMULA_SHEETS_DATA))
      ? ns.FormulaSheetsTool.FORMULA_SHEETS_DATA
      : [];

    let bestTopic = null;
    let bestSubj = null;
    let bestScore = 0;

    for (const subj of curriculum) {
      const subjText = cleanNorm(`${subj.name} ${subj.id}`);
      const hasSheetModule = formulaModules.some((m) => cleanNorm(`${m.id} ${m.name} ${m.shortName || ''}`).includes(cleanNorm(subj.id)));
      for (const topic of (subj.topics || [])) {
        const tFormulas = extractTopicFormulas(topic);
        if (!tFormulas.length && !hasSheetModule) continue;
        const topicTitleNorm = cleanNorm(topic.title);
        const topicText = cleanNorm([
          topic.title,
          topic.summary || '',
          (topic.keywords || []).join(' '),
          tFormulas.map((f) => f.name).join(' ')
        ].join(' '));
        let score = 0;
        for (const tk of tokens) {
          if (subjText.includes(tk)) score += 4;
          if (topicTitleNorm.includes(tk)) score += 4;
          else if (topicText.includes(tk)) score += 2;
          if (tFormulas.some((f) => cleanNorm(f.name).includes(tk))) score += 2;
        }
        if (score > bestScore) {
          bestScore = score;
          bestTopic = topic;
          bestSubj = subj;
        }
      }
    }

    if (!bestTopic || bestScore < 2) return null;

    const collected = [];
    const seenTex = new Set();
    const pushFormula = (f) => {
      if (collected.length >= 8) return;
      const cleanTex = String(f.tex || '').replace(/^\$+|\$+$/g, '').trim();
      if (!cleanTex) return;
      const key = cleanTex.replace(/\s+/g, '');
      if (seenTex.has(key)) return;
      seenTex.add(key);
      collected.push({ name: f.name || 'Fórmula', tex: cleanTex, note: f.note || '' });
    };

    const topicFormulas = extractTopicFormulas(bestTopic).slice().sort((a, b) => {
      const aMatch = tokens.some((tk) => cleanNorm(a.name).includes(tk)) ? 1 : 0;
      const bMatch = tokens.some((tk) => cleanNorm(b.name).includes(tk)) ? 1 : 0;
      return bMatch - aMatch;
    });
    topicFormulas.forEach(pushFormula);

    if (collected.length < 6 && formulaModules.length) {
      const subjKey = cleanNorm(bestSubj.id);
      const matchedModule = formulaModules.find((m) => cleanNorm(`${m.id} ${m.name} ${m.shortName || ''}`).includes(subjKey))
        || formulaModules.find((m) => tokens.some((tk) => cleanNorm(`${m.id} ${m.name} ${m.shortName || ''}`).includes(tk)));
      if (matchedModule && Array.isArray(matchedModule.sections)) {
        const sheetFormulas = [];
        for (const sec of matchedModule.sections) {
          const secMatch = tokens.some((tk) => cleanNorm(sec.title).includes(tk)) ? 1 : 0;
          for (const sf of (sec.formulas || [])) {
            const fMatch = tokens.some((tk) => cleanNorm(sf.name).includes(tk)) ? 2 : 0;
            sheetFormulas.push({
              name: sf.name || 'Fórmula',
              tex: sf.latex || '',
              note: '',
              priority: secMatch + fMatch
            });
          }
        }
        sheetFormulas.sort((a, b) => b.priority - a.priority);
        sheetFormulas.forEach(pushFormula);
      }
    }

    if (collected.length < 6) {
      for (const otherTopic of (bestSubj.topics || [])) {
        if (otherTopic === bestTopic) continue;
        extractTopicFormulas(otherTopic).forEach(pushFormula);
        if (collected.length >= 6) break;
      }
    }

    if (!collected.length) return null;

    const pasos = collected.map((f) => {
      const note = f.note ? ` — ${f.note}` : '';
      return `**${f.name}:** $$${f.tex}$$${note}`;
    });
    return {
      isEncyclopedia: true,
      structured: {
        es_matematicas: true,
        tema_relacionado: `Fórmulas · ${bestSubj.name} — ${bestTopic.title}`,
        expresion_canonica: bestTopic.title,
        pasos,
        sugerencia_herramienta: 'formularios'
      },
      answerText: `Fórmulas de **${bestTopic.title}** (${bestSubj.name}) tomadas del formulario oficial de MateTic:`,
      topicJump: { subjectId: bestSubj.id, topicId: bestTopic.id, label: `${bestSubj.name}: ${bestTopic.title}` },
      mathVerified: true
    };
  }

  function solveDeterministically(query, context = {}, effortId = 'equilibrado') {
    const raw = String(query || '').trim();
    const norm = raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const exprCandidate = normalizeNaturalMath(extractExpressionTail(raw)
      .replace(/^f\s*\(\s*x\s*\)\s*=\s*/i, '')
      .replace(/^y\s*=\s*/i, '')
      .replace(/d\s*\/\s*dx\s*/i, '')
      .trim());

    // -1) Saludos breves y agradecimientos con bienvenida cálida de tutor matemático
    const greetingNorm = norm.replace(/^[¡¿\s]+/, '');
    if (SHORT_GREETING_RE.test(greetingNorm)) {
      const isThanks = /^(?:gracias|muchas\s+gracias|ok|vale|entendido|perfecto|listo)\b/i.test(greetingNorm);
      return {
        isGreeting: true,
        structured: {
          es_matematicas: true,
          tema_relacionado: 'MateTic AI',
          expresion_canonica: '',
          pasos: [],
          sugerencia_herramienta: 'ninguna'
        },
        answerText: isThanks
          ? '¡Con gusto! Cuando tengas otra duda de matemáticas, ecuaciones, derivadas, integrales o física, escríbela aquí.'
          : '¡Hola! Soy MateTic AI, tu tutor de matemáticas. Puedo resolver derivadas, integrales, límites, ecuaciones, factorización, geometría, probabilidad o física paso a paso, y explicarte los 54 temas del currículo.',
        topicJump: null,
        mathVerified: false
      };
    }

    // 0) Preguntas sobre capacidades y límites del asistente
    if (/\b(que puedes hacer|que sabes hacer|que puedes resolver|capacidades|alcance|como funcionas|ayuda)\b/i.test(norm)) {
      return {
        structured: {
          es_matematicas: true,
          tema_relacionado: 'Capacidades de MateTic AI',
          expresion_canonica: 'MateTic AI',
          pasos: [
            `Resuelvo directamente: ${CAPABILITIES.canSolve.slice(0, 5).join('; ')}.`,
            'En Android APK puedes instalar además los modelos Qwen2.5 (0.5B, 1.5B o 3B) y ajustar el nivel de esfuerzo (Rápido, Equilibrado o Profundo).'
          ],
          sugerencia_herramienta: 'solucionador'
        },
        answerText: 'Estas son mis capacidades matemáticas actuales:',
        mathVerified: true
      };
    }

    // 1) Derivadas (1ª, 2ª, 3ª orden y recta tangente)
    const tangMatch = norm.match(/(?:recta\s+tangente|tangente)\s+(?:a|de)\s+(.+?)\s+en\s+x\s*=\s*(-?\d+(?:\.\d+)?)/i);
    if (tangMatch && ns.SymbolicDiff && typeof ns.SymbolicDiff.differentiateWithSteps === 'function' && ns.MathParser?.evaluate) {
      try {
        const fnExpr = normalizeNaturalMath(tangMatch[1]);
        const x0 = Number(tangMatch[2]);
        const dRes = ns.SymbolicDiff.differentiateWithSteps(fnExpr, 'x');
        const derivCas = dRes && (dRes.derivativeCas || dRes.derivCas);
        if (derivCas) {
          const y0 = ns.MathParser.evaluate(fnExpr, { x: x0 });
          const m = ns.MathParser.evaluate(derivCas, { x: x0 });
          const b = y0 - m * x0;
          if (Number.isFinite(y0) && Number.isFinite(m)) {
            const bSign = b >= 0 ? `+ ${fmtNum(b)}` : `- ${fmtNum(Math.abs(b))}`;
            return applyEffortToResult({
              structured: {
                es_matematicas: true,
                tema_relacionado: 'Cálculo Diferencial · Recta Tangente',
                expresion_canonica: fnExpr,
                pasos: [
                  `Derivamos la función: $f'(x) = ${dRes.derivativeLatex || derivCas}$.`,
                  `Evaluamos en $x_0 = ${fmtNum(x0)}$: $f(${fmtNum(x0)}) = ${fmtNum(y0)}$ y pendiente $m = f'(${fmtNum(x0)}) = ${fmtNum(m)}$.`,
                  `Aplicamos $y - y_0 = m(x - x_0) \\Rightarrow y = ${fmtNum(m)}x ${bSign}$.`
                ],
                sugerencia_herramienta: 'graficador'
              },
              answerText: `La recta tangente a $${fnExpr}$ en $x = ${fmtNum(x0)}$ es $y = ${fmtNum(m)}x ${bSign}$.`,
              mathVerified: true
            }, effortId, 'Consejo: puedes comprobar visualmente la tangencia abriendo el Graficador de MateTic.');
          }
        }
      } catch (_) {}
    }

    const isConceptualDeriv = /\b(que\s+es|explica|explicame|como\s+funciona|definicion|concepto|para\s+que\s+sirve)\b/i.test(norm) && !/\b(?:derivada\s+de|deriva)\s+[a-z0-9(\\]/i.test(norm);
    const wantsDerivative = !isConceptualDeriv && !/\becuacion(?:es)?\s+diferencial(?:es)?\b/i.test(norm) && (/\b(?:derivada|derivar|deriva|diferencial)\b|d\s*\/\s*dx/i.test(norm));
    const higherOrder = /\b(segunda|2a|2da|tercera|3a|3ra)\s+derivada\b/i.test(norm)
      ? (/\b(tercera|3a|3ra)\b/i.test(norm) ? 3 : 2)
      : 1;
    const generalPower = wantsDerivative ? exprCandidate.match(/^(-?\d*)\s*\*?\s*x\^([a-wyz])$/i) : null;
    if (generalPower && higherOrder === 1) {
      const coefRaw = generalPower[1];
      const coef = coefRaw === '' ? '' : (coefRaw === '-' ? '-' : coefRaw);
      const n = generalPower[2];
      const lead = coef ? `${coef}${n}` : n;
      return applyEffortToResult({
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
      }, effortId, 'Recuerda que esta regla aplica para cualquier exponente real $n \\neq 0$.');
    }
    if (wantsDerivative && !hasUnknownWords(exprCandidate) && ns.SymbolicDiff && typeof ns.SymbolicDiff.differentiateWithSteps === 'function') {
      try {
        let curExpr = exprCandidate;
        let lastRes = null;
        const pasos = [];
        for (let ord = 1; ord <= higherOrder; ord++) {
          lastRes = ns.SymbolicDiff.differentiateWithSteps(curExpr, 'x');
          const outCas = lastRes && (lastRes.derivativeCas || lastRes.derivCas);
          const outLatex = lastRes && (lastRes.derivativeLatex || lastRes.derivLatex || outCas);
          if (!outLatex) { lastRes = null; break; }
          if (higherOrder === 1) {
            (lastRes.steps || []).forEach((s) => {
              if (typeof s === 'string') pasos.push(s);
              else {
                const head = s.rule || s.title || 'Paso';
                const mathPart = s.math ? `$${s.math}$` : '';
                const body = mathPart ? (s.reason ? `${mathPart} — ${s.reason}` : mathPart) : (s.reason || s.detail || s.latex || '');
                pasos.push(body ? `${head}: ${body}` : head);
              }
            });
          } else {
            pasos.push(`Orden ${ord}: $${outLatex}$`);
          }
          curExpr = outCas || outLatex;
        }
        const derivOut = lastRes && (lastRes.derivativeLatex || lastRes.derivativeCas || lastRes.derivLatex || lastRes.derivCas);
        if (derivOut) {
          if (!pasos.length) pasos.push(`Derivada respecto a x: $${derivOut}$`);
          return applyEffortToResult({
            structured: {
              es_matematicas: true,
              tema_relacionado: context.topicTitle || 'Cálculo Diferencial · Derivadas',
              expresion_canonica: exprCandidate,
              pasos,
              sugerencia_herramienta: 'solucionador'
            },
            answerText: `La ${higherOrder === 2 ? 'segunda ' : (higherOrder === 3 ? 'tercera ' : '')}derivada de $${exprCandidate}$ es $${derivOut}$.`,
            graphExpr: exprCandidate,
            mathVerified: true
          }, effortId, 'Verificación: puedes evaluar el valor numérico de la derivada en un punto usando la Calculadora.');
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

    // 2) Integrales definidas e indefinidas
    const defIntMatch = norm.match(/\bintegral(?:\s+definida)?\s+(?:de|desde)\s+(-?(?:\d+(?:\.\d+)?|\d*\*?pi|pi(?:\/\d+)?))\s+(?:a|hasta)\s+(-?(?:\d+(?:\.\d+)?|\d*\*?pi|pi(?:\/\d+)?))\s+de\s+(.+)$/i);
    if (defIntMatch && ns.MathParser?.evaluate) {
      try {
        const parseBound = (rawB) => {
          const cleanB = String(rawB || '').trim().replace(/π/g, 'pi');
          const num = ns.MathParser.evaluate(cleanB, {});
          const tex = cleanB.replace(/\*/g, '').replace(/pi/gi, '\\pi');
          return { num, tex };
        };
        const aObj = parseBound(defIntMatch[1]);
        const bObj = parseBound(defIntMatch[2]);
        const integrand = normalizeNaturalMath(defIntMatch[3].replace(/\bdx\b/gi, '').trim());
        const val = simpsonIntegrate((x) => ns.MathParser.evaluate(integrand, { x }), aObj.num, bObj.num);
        if (Number.isFinite(val)) {
          const valFmt = fmtNum(val);
          return applyEffortToResult({
            structured: {
              es_matematicas: true,
              tema_relacionado: 'Cálculo Integral · Integral Definida',
              expresion_canonica: integrand,
              pasos: [
                `Planteamos $\\int_{${aObj.tex}}^{${bObj.tex}} (${integrand})\\,dx$.`,
                `Aplicando el Teorema Fundamental del Cálculo y cuadratura numérica de Simpson obtenemos $${valFmt}$.`
              ],
              sugerencia_herramienta: 'graficador'
            },
            answerText: `La integral definida $\\int_{${aObj.tex}}^{${bObj.tex}} (${integrand})\\,dx$ vale aproximadamente $${valFmt}$.`,
            graphExpr: integrand,
            mathVerified: true
          }, effortId, 'Interpretación geométrica: representa el área neta con signo entre la curva y el eje $x$ en ese intervalo.');
        }
      } catch (_) {}
    }

    if (/\b(?:integral|integrar|integra|antiderivada|primitiva)\b/i.test(norm)) {
      const integrand = exprCandidate.replace(/\bdx\b/gi, '').trim();
      const singleRational = /^-?\d*(?:\.\d+)?\/\(x\s*[+-]\s*\d+(?:\.\d+)?\)$/.test(integrand.replace(/\s+/g, ''));
      const terms = singleRational ? [integrand] : splitSignedTerms(integrand);
      const antiderivs = terms.map((t) => integrateSingleTerm(t));
      if (antiderivs.length && antiderivs.every((x) => x !== null)) {
        let joined = antiderivs.filter((x) => x !== '0').join(' + ').replace(/\+\s*-/g, '- ');
        if (!joined) joined = '0';
        return applyEffortToResult({
          structured: {
            es_matematicas: true,
            tema_relacionado: 'Cálculo Integral · Integrales Indefinidas',
            expresion_canonica: integrand,
            pasos: [
              `Integramos término a término aplicando $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$ (para $n \\neq -1$) y reglas elementales.`,
              `Resultado con constante de integración: $${joined} + C$.`
            ],
            sugerencia_herramienta: 'formularios'
          },
          answerText: `La integral indefinida $\\int (${integrand})\\,dx$ es $${joined} + C$.`,
          mathVerified: true
        }, effortId, 'Comprobación: al derivar el resultado respecto a $x$ recuperas el integrando original.');
      }
    }

    // 3) Límites
    const limMatch = norm.match(/\b(?:limite|lim)\s*(?:cuando\s+)?x\s*(?:tiende\s+a|->|→)\s*(-?\d+(?:\.\d+)?|infinito|inf)\s+(?:de\s+)?(.+)$/i);
    if (limMatch && ns.MathParser?.evaluate) {
      try {
        const targetRaw = limMatch[1].toLowerCase();
        const fnExpr = normalizeNaturalMath(limMatch[2]);
        if (targetRaw === 'infinito' || targetRaw === 'inf') {
          const v1 = ns.MathParser.evaluate(fnExpr, { x: 1e4 });
          const v2 = ns.MathParser.evaluate(fnExpr, { x: 1e5 });
          if (Number.isFinite(v1) && Number.isFinite(v2) && Math.abs(v1 - v2) < 1e-2) {
            const ans = fmtNum(Math.abs(v2 - Math.round(v2)) < 1e-3 ? Math.round(v2) : v2);
            return applyEffortToResult({
              structured: {
                es_matematicas: true,
                tema_relacionado: 'Límites al Infinito',
                expresion_canonica: fnExpr,
                pasos: [
                  `Evaluamos el comportamiento para valores grandes ($x = 10^4 \\Rightarrow ${fmtNum(v1)}$, $x = 10^5 \\Rightarrow ${fmtNum(v2)}$).`,
                  `La función converge a la asíntota horizontal $L = ${ans}$.`
                ],
                sugerencia_herramienta: 'graficador'
              },
              answerText: `El límite cuando $x \\to \\infty$ de $${fnExpr}$ es $${ans}$.`,
              mathVerified: true
            }, effortId);
          }
        } else {
          const a = Number(targetRaw);
          let direct = NaN;
          try { direct = ns.MathParser.evaluate(fnExpr, { x: a }); } catch (_) {}
          if (Number.isFinite(direct)) {
            return applyEffortToResult({
              structured: {
                es_matematicas: true,
                tema_relacionado: 'Límites por Sustitución Directa',
                expresion_canonica: fnExpr,
                pasos: [
                  `Sustituimos directamente $x = ${fmtNum(a)}$ en $${fnExpr}$.`,
                  `No hay indeterminación: el valor es $${fmtNum(direct)}$.`
                ],
                sugerencia_herramienta: 'graficador'
              },
              answerText: `$\\lim_{x \\to ${fmtNum(a)}} ${fnExpr} = ${fmtNum(direct)}$.`,
              mathVerified: true
            }, effortId);
          }
          const left = ns.MathParser.evaluate(fnExpr, { x: a - 1e-6 });
          const right = ns.MathParser.evaluate(fnExpr, { x: a + 1e-6 });
          if (Number.isFinite(left) && Number.isFinite(right) && Math.abs(left - right) < 1e-3) {
            const avg = (left + right) / 2;
            const clean = Math.abs(avg - Math.round(avg)) < 1e-4 ? Math.round(avg) : avg;
            return applyEffortToResult({
              structured: {
                es_matematicas: true,
                tema_relacionado: 'Límites e Indeterminaciones',
                expresion_canonica: fnExpr,
                pasos: [
                  `Al sustituir $x = ${fmtNum(a)}$ aparece indeterminación; analizamos límites laterales cerca de $a$.`,
                  `Por izquierda ($${fmtNum(left)}$) y por derecha ($${fmtNum(right)}$) converge a $${fmtNum(clean)}$.`
                ],
                sugerencia_herramienta: 'solucionador'
              },
              answerText: `$\\lim_{x \\to ${fmtNum(a)}} ${fnExpr} = ${fmtNum(clean)}$.`,
              mathVerified: true
            }, effortId, 'Tip: en cocientes polinomiales $0/0$ también puedes factorizar y cancelar el factor $(x - a)$.');
          }
        }
      } catch (_) {}
    }

    // 4) Factorización algebraica
    if (/\b(?:factoriza|factorizar|factorizacion)\b/i.test(norm) && ns.Poly && typeof ns.Poly.factorPolynomial === 'function') {
      try {
        const res = ns.Poly.factorPolynomial(exprCandidate);
        if (res && (res.factoredLatex || res.factoredCas)) {
          const pasos = (res.steps || []).map((s) => (typeof s === 'string' ? s : `${s.title || 'Paso'}: ${s.reason || s.detail || s.math || ''}`)).filter(Boolean);
          if (!pasos.length) pasos.push(`Factorización: ${res.factoredCas || res.factoredLatex}`);
          return applyEffortToResult({
            structured: {
              es_matematicas: true,
              tema_relacionado: context.topicTitle || 'Álgebra · Factorización',
              expresion_canonica: exprCandidate,
              pasos,
              sugerencia_herramienta: 'solucionador'
            },
            answerText: `La factorización de $${exprCandidate}$ es $${res.factoredLatex || res.factoredCas}$.`,
            mathVerified: true
          }, effortId, 'Comprobación: al multiplicar los factores obtienes de nuevo el polinomio original.');
        }
      } catch (_) {}
    }

    // 5) Radicales y racionalización
    if (/\b(?:racionaliza|racionalizar)\b/i.test(norm) && ns.Radicals && typeof ns.Radicals.rationalizeDenominator === 'function') {
      try {
        const res = ns.Radicals.rationalizeDenominator(exprCandidate);
        if (res && res.ok) {
          return applyEffortToResult({
            structured: {
              es_matematicas: true,
              tema_relacionado: 'Álgebra · Racionalización',
              expresion_canonica: exprCandidate,
              pasos: (res.steps || []).map((s) => `${s.title || 'Paso'}: ${s.detail || s.math || ''}`).filter(Boolean),
              sugerencia_herramienta: 'solucionador'
            },
            answerText: `Expresión racionalizada: $${res.resultLatex || res.resultCas}$.`,
            mathVerified: true
          }, effortId);
        }
      } catch (_) {}
    }
    const radSimple = norm.match(/\bsimplifica(?:r)?\s+raiz(?:\s+cuadrada)?\s+de\s+(\d+)\b/i);
    if (radSimple) {
      const n = Number(radSimple[1]);
      if (Number.isInteger(n) && n > 0) {
        let out = 1;
        let rem = n;
        for (let k = 2; k * k <= rem; k++) {
          while (rem % (k * k) === 0) {
            out *= k;
            rem /= (k * k);
          }
        }
        const latex = rem === 1 ? `${out}` : (out === 1 ? `\\sqrt{${rem}}` : `${out}\\sqrt{${rem}}`);
        return applyEffortToResult({
          structured: {
            es_matematicas: true,
            tema_relacionado: 'Álgebra · Simplificación de Radicales',
            expresion_canonica: `sqrt(${n})`,
            pasos: [
              `Descomponemos $${n} = ${out}^2 \\cdot ${rem}$ extrayendo los factores cuadrados perfectos.`,
              `Resultado simplificado: $${latex}$.`
            ],
            sugerencia_herramienta: 'solucionador'
          },
          answerText: `$\\sqrt{${n}} = ${latex}$.`,
          mathVerified: true
        }, effortId);
      }
    }

    // 6) Sistemas de ecuaciones 2x2
    const sysSplit = exprCandidate.split(/\s*(?:;|,)\s*|(?<=[\da-z)])\s+y\s+(?=[-\d(a-z])/i).filter((p) => p.includes('='));
    if (sysSplit.length === 2) {
      try {
        const evalLinear2VarSide = (side) => {
          const clean = String(side || '').replace(/\s+/g, '');
          const terms = splitSignedTerms(clean);
          let a = 0; let b = 0; let c = 0;
          for (const rawT of terms) {
            const t = rawT.replace(/^\+/, '').replace(/\*/g, '');
            const mx = t.match(/^(-?\d*(?:\.\d+)?)x$/i);
            const my = t.match(/^(-?\d*(?:\.\d+)?)y$/i);
            const mc = t.match(/^-?\d+(?:\.\d+)?$/);
            if (mx) a += mx[1] === '' ? 1 : (mx[1] === '-' ? -1 : Number(mx[1]));
            else if (my) b += my[1] === '' ? 1 : (my[1] === '-' ? -1 : Number(my[1]));
            else if (mc) c += Number(t);
            else return null;
          }
          return { a, b, c };
        };
        const parse2VarEq = (eq) => {
          const [L, R] = eq.split('=');
          const lv = evalLinear2VarSide(L);
          const rv = evalLinear2VarSide(R);
          if (!lv || !rv) return null;
          return { a: lv.a - rv.a, b: lv.b - rv.b, c: rv.c - lv.c };
        };
        const e1 = parse2VarEq(sysSplit[0]);
        const e2 = parse2VarEq(sysSplit[1]);
        const det = (e1 && e2) ? (e1.a * e2.b - e2.a * e1.b) : 0;
        if (e1 && e2 && Number.isFinite(det) && Math.abs(det) > 1e-10) {
          const dx = e1.c * e2.b - e2.c * e1.b;
          const dy = e1.a * e2.c - e2.a * e1.c;
          const xSol = dx / det;
          const ySol = dy / det;
          return applyEffortToResult({
            structured: {
              es_matematicas: true,
              tema_relacionado: 'Álgebra Lineal · Sistema 2×2 (Cramer)',
              expresion_canonica: sysSplit.join('; '),
              pasos: [
                `Determinante principal: $\\Delta = (${fmtNum(e1.a)})(${fmtNum(e2.b)}) - (${fmtNum(e2.a)})(${fmtNum(e1.b)}) = ${fmtNum(det)}$.`,
                `$\\Delta_x = ${fmtNum(dx)}, \\; \\Delta_y = ${fmtNum(dy)}$.`,
                `Solución única: $x = \\frac{${fmtNum(dx)}}{${fmtNum(det)}} = ${fmtNum(xSol)}$, $y = \\frac{${fmtNum(dy)}}{${fmtNum(det)}} = ${fmtNum(ySol)}$.`
              ],
              sugerencia_herramienta: 'solucionador'
            },
            answerText: `La solución del sistema es $x = ${fmtNum(xSol)}$ y $y = ${fmtNum(ySol)}$.`,
            mathVerified: true
          }, effortId, 'Comprobación: sustituye ambos valores en las dos ecuaciones para confirmar la igualdad.');
        }
      } catch (_) {}
    }

    // 7) Inecuaciones lineales en x
    const ineqMatch = exprCandidate.match(/^(.+?)\s*(<=|>=|<|>)\s*(.+)$/);
    if (ineqMatch && /(?:^|[^a-z])x(?:[^a-z]|$)/i.test(exprCandidate) && !/x\^/i.test(exprCandidate) && ns.MathParser?.evaluate) {
      try {
        const [, L, op, R] = ineqMatch;
        const f0 = ns.MathParser.evaluate(L, { x: 0 }) - ns.MathParser.evaluate(R, { x: 0 });
        const f1 = ns.MathParser.evaluate(L, { x: 1 }) - ns.MathParser.evaluate(R, { x: 1 });
        const a = f1 - f0;
        const b = f0;
        if (Number.isFinite(a) && Math.abs(a) > 1e-12) {
          const bound = -b / a;
          const flip = { '<': '>', '>': '<', '<=': '>=', '>=': '<=' };
          const finalOp = a < 0 ? flip[op] : op;
          const interval = finalOp === '>' ? `(${fmtNum(bound)}, \\infty)`
            : finalOp === '>=' ? `[${fmtNum(bound)}, \\infty)`
            : finalOp === '<' ? `(-\\infty, ${fmtNum(bound)})`
            : `(-\\infty, ${fmtNum(bound)}]`;
          return applyEffortToResult({
            structured: {
              es_matematicas: true,
              tema_relacionado: 'Álgebra · Inecuaciones Lineales',
              expresion_canonica: exprCandidate,
              pasos: [
                `Agrupamos en $x$: $${fmtNum(a)}x ${b >= 0 ? `+ ${fmtNum(b)}` : `- ${fmtNum(Math.abs(b))}`} ${op} 0$.`,
                a < 0 ? `Al dividir entre el negativo $${fmtNum(a)}$, invertimos el signo de la desigualdad.` : `Dividimos entre $${fmtNum(a)}$ conservando el signo.`,
                `Conjunto solución: $x ${finalOp} ${fmtNum(bound)}$, intervalo $${interval}$.`
              ],
              sugerencia_herramienta: 'graficador'
            },
            answerText: `La solución de $${exprCandidate}$ es $x ${finalOp} ${fmtNum(bound)}$ (intervalo $${interval}$).`,
            mathVerified: true
          }, effortId);
        }
      } catch (_) {}
    }

    // 8) Ecuación cuadrática general o lineal con '='
    if (exprCandidate.includes('=') && ns.MathParser?.evaluate) {
      const eqParts = exprCandidate.split('=');
      if (eqParts.length === 2 && /(?:^|[^a-z])x(?:[^a-z]|$)/i.test(exprCandidate) && !/sin|cos|tan|log|ln|sqrt|x\^3|x\^4/i.test(exprCandidate)) {
        try {
          const f = (x) => ns.MathParser.evaluate(eqParts[0], { x }) - ns.MathParser.evaluate(eqParts[1], { x });
          const c = f(0);
          const f1 = f(1);
          const fm1 = f(-1);
          const a = (f1 + fm1 - 2 * c) / 2;
          const b = (f1 - fm1) / 2;
          if (Number.isFinite(a) && Math.abs(a) > 1e-10) {
            const disc = b * b - 4 * a * c;
            if (disc >= 0) {
              const sq = Math.sqrt(disc);
              const x1 = (-b + sq) / (2 * a);
              const x2 = (-b - sq) / (2 * a);
              return applyEffortToResult({
                structured: {
                  es_matematicas: true,
                  tema_relacionado: 'Álgebra · Ecuaciones Cuadráticas',
                  expresion_canonica: exprCandidate,
                  pasos: [
                    `Forma estándar: $${fmtNum(a)}x^2 + (${fmtNum(b)})x + (${fmtNum(c)}) = 0$.`,
                    `Discriminante: $\\Delta = b^2 - 4ac = ${fmtNum(disc)}$.`,
                    `Fórmula general: $x_1 = ${fmtNum(x1)}, \\quad x_2 = ${fmtNum(x2)}$.`
                  ],
                  sugerencia_herramienta: 'solucionador'
                },
                answerText: Math.abs(x1 - x2) < 1e-10
                  ? `Solución única (raíz doble): $x = ${fmtNum(x1)}$.`
                  : `Las soluciones son $x_1 = ${fmtNum(x1)}$ y $x_2 = ${fmtNum(x2)}$.`,
                mathVerified: true
              }, effortId);
            }
            const realP = -b / (2 * a);
            const imagP = Math.sqrt(-disc) / (2 * a);
            return applyEffortToResult({
              structured: {
                es_matematicas: true,
                tema_relacionado: 'Álgebra · Raíces Complejas',
                expresion_canonica: exprCandidate,
                pasos: [
                  `Discriminante negativo: $\\Delta = ${fmtNum(disc)} < 0$.`,
                  `Raíces complejas conjugadas: $x = ${fmtNum(realP)} \\pm ${fmtNum(Math.abs(imagP))}i$.`
                ],
                sugerencia_herramienta: 'solucionador'
              },
              answerText: `No tiene soluciones reales; sus raíces complejas son $x = ${fmtNum(realP)} \\pm ${fmtNum(Math.abs(imagP))}i$.`,
              mathVerified: true
            }, effortId);
          }
          // Lineal en x
          if (Number.isFinite(b) && Math.abs(b) > 1e-12) {
            const sol = -c / b;
            return applyEffortToResult({
              structured: {
                es_matematicas: true,
                tema_relacionado: context.topicTitle || 'Álgebra · Ecuaciones lineales',
                expresion_canonica: exprCandidate,
                pasos: [
                  `Reagrupamos términos en $x$: $${fmtNum(b)}x + (${fmtNum(c)}) = 0$.`,
                  `Despejamos $x = \\frac{${fmtNum(-c)}}{${fmtNum(b)}} = ${fmtNum(sol)}$.`
                ],
                sugerencia_herramienta: 'solucionador'
              },
              answerText: `La solución de $${exprCandidate}$ es $x = ${fmtNum(sol)}$.`,
              mathVerified: true
            }, effortId);
          }
        } catch (_) {}
      }
    }

    // 9) Teoría de números, porcentajes, combinatoria, geometría, estadística y determinantes
    if (/\bmcd\b|maximo\s+comun\s+divisor/i.test(norm)) {
      const nums = extractNumbers(raw).map(Math.round).filter((n) => n !== 0);
      if (nums.length >= 2) {
        const res = nums.reduce((acc, v) => gcd(acc, v));
        return applyEffortToResult({
          structured: {
            es_matematicas: true,
            tema_relacionado: 'Aritmética · Máximo Común Divisor',
            expresion_canonica: `MCD(${nums.join(', ')})`,
            pasos: [`Aplicamos el algoritmo de Euclides sobre ${nums.join(', ')}: el mayor divisor común es $${res}$.`],
            sugerencia_herramienta: 'calculadora'
          },
          answerText: `El MCD de ${nums.join(', ')} es $${res}$.`,
          mathVerified: true
        }, effortId);
      }
    }
    if (/\bmcm\b|minimo\s+comun\s+multiplo/i.test(norm)) {
      const nums = extractNumbers(raw).map(Math.round).filter((n) => n > 0);
      if (nums.length >= 2) {
        const res = nums.reduce((acc, v) => lcm(acc, v));
        return applyEffortToResult({
          structured: {
            es_matematicas: true,
            tema_relacionado: 'Aritmética · Mínimo Común Múltiplo',
            expresion_canonica: `MCM(${nums.join(', ')})`,
            pasos: [`Usando $\\text{MCM}(a,b) = \\frac{|a \\cdot b|}{\\text{MCD}(a,b)}$ sobre ${nums.join(', ')} obtenemos $${res}$.`],
            sugerencia_herramienta: 'calculadora'
          },
          answerText: `El MCM de ${nums.join(', ')} es $${res}$.`,
          mathVerified: true
        }, effortId);
      }
    }
    if (/factores\s+primos|descompo(?:n|ner)\s+en\s+primos/i.test(norm)) {
      const nums = extractNumbers(raw).map(Math.round).filter((n) => n > 1);
      if (nums.length >= 1) {
        let n = nums[0];
        const orig = n;
        const factors = [];
        for (let d = 2; d * d <= n; d++) {
          let cnt = 0;
          while (n % d === 0) { n /= d; cnt++; }
          if (cnt > 0) factors.push(cnt > 1 ? `${d}^{${cnt}}` : `${d}`);
        }
        if (n > 1) factors.push(`${n}`);
        const expr = factors.join(' \\cdot ');
        return applyEffortToResult({
          structured: {
            es_matematicas: true,
            tema_relacionado: 'Aritmética · Factorización Prima',
            expresion_canonica: String(orig),
            pasos: [`Dividiendo sucesivamente entre primos desde $2$: $${orig} = ${expr}$.`],
            sugerencia_herramienta: 'calculadora'
          },
          answerText: `La descomposición en factores primos de $${orig}$ es $${expr}$.`,
          mathVerified: true
        }, effortId);
      }
    }
    const pctMatch = norm.match(/(-?\d+(?:\.\d+)?)\s*(?:%|por\s+ciento)\s+de\s+(-?\d+(?:\.\d+)?)/i);
    if (pctMatch) {
      const p = Number(pctMatch[1]);
      const base = Number(pctMatch[2]);
      const val = (p / 100) * base;
      return applyEffortToResult({
        structured: {
          es_matematicas: true,
          tema_relacionado: 'Aritmética · Porcentajes',
          expresion_canonica: `${p}% de ${base}`,
          pasos: [`Convertimos ${p}% a decimal ($${fmtNum(p / 100)}$) y multiplicamos por ${fmtNum(base)}: $${fmtNum(val)}$.`],
          sugerencia_herramienta: 'calculadora'
        },
        answerText: `El $${fmtNum(p)}\\%$ de $${fmtNum(base)}$ es $${fmtNum(val)}$.`,
        mathVerified: true
      }, effortId);
    }
    const combMatch = norm.match(/\b(combinaciones|permutaciones)\s+de\s+(\d+)\s+en\s+(\d+)\b/i);
    if (combMatch) {
      const isComb = combMatch[1] === 'combinaciones';
      const n = Number(combMatch[2]);
      const r = Number(combMatch[3]);
      if (r >= 0 && r <= n && n <= 170) {
        const res = isComb
          ? factorialInt(n) / (factorialInt(r) * factorialInt(n - r))
          : factorialInt(n) / factorialInt(n - r);
        return applyEffortToResult({
          structured: {
            es_matematicas: true,
            tema_relacionado: 'Probabilidad · Conteo y Combinatoria',
            expresion_canonica: isComb ? `C(${n},${r})` : `P(${n},${r})`,
            pasos: [
              isComb ? `Aplicamos $C(${n},${r}) = \\frac{${n}!}{${r}!(${n}-${r})!}$.` : `Aplicamos $P(${n},${r}) = \\frac{${n}!}{(${n}-${r})!}$.`,
              `Resultado: $${fmtNum(res)}$.`
            ],
            sugerencia_herramienta: 'calculadora'
          },
          answerText: `${isComb ? 'Combinaciones' : 'Permutaciones'} $(${n}, ${r}) = ${fmtNum(res)}$.`,
          mathVerified: true
        }, effortId);
      }
    }
    const factMatch = norm.match(/\bfactorial\s+de\s+(\d+)\b/i);
    if (factMatch) {
      const n = Number(factMatch[1]);
      const val = factorialInt(n);
      if (Number.isFinite(val)) {
        return {
          structured: {
            es_matematicas: true,
            tema_relacionado: 'Aritmética · Factorial',
            expresion_canonica: `${n}!`,
            pasos: [`$${n}! = ${fmtNum(val)}$.`],
            sugerencia_herramienta: 'calculadora'
          },
          answerText: `$${n}! = ${fmtNum(val)}$.`,
          mathVerified: true
        };
      }
    }
    if (/\bpitagoras\b|hipotenusa/i.test(norm)) {
      const nums = extractNumbers(raw).filter((n) => n > 0);
      if (nums.length >= 2) {
        const c = Math.hypot(nums[0], nums[1]);
        return applyEffortToResult({
          structured: {
            es_matematicas: true,
            tema_relacionado: 'Geometría · Teorema de Pitágoras',
            expresion_canonica: `sqrt(${nums[0]}^2 + ${nums[1]}^2)`,
            pasos: [
              `$c = \\sqrt{${fmtNum(nums[0])}^2 + ${fmtNum(nums[1])}^2} = \\sqrt{${fmtNum(nums[0] * nums[0] + nums[1] * nums[1])}}$.`,
              `Hipotenusa: $c = ${fmtNum(c)}$.`
            ],
            sugerencia_herramienta: 'formularios'
          },
          answerText: `Con catetos $${fmtNum(nums[0])}$ y $${fmtNum(nums[1])}$, la hipotenusa es $${fmtNum(c)}$.`,
          mathVerified: true
        }, effortId);
      }
    }
    if (/\b(distancia|punto\s+medio|pendiente)\s+entre\b/i.test(norm)) {
      const nums = extractNumbers(raw);
      if (nums.length >= 4) {
        const [x1, y1, x2, y2] = nums;
        const d = Math.hypot(x2 - x1, y2 - y1);
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const slope = Math.abs(x2 - x1) > 1e-12 ? fmtNum((y2 - y1) / (x2 - x1)) : '\\text{indefinida (vertical)}';
        return applyEffortToResult({
          structured: {
            es_matematicas: true,
            tema_relacionado: 'Geometría Analítica · Puntos en el Plano',
            expresion_canonica: `(${x1},${y1}) y (${x2},${y2})`,
            pasos: [
              `Distancia: $d = \\sqrt{(${fmtNum(x2)}-${fmtNum(x1)})^2 + (${fmtNum(y2)}-${fmtNum(y1)})^2} = ${fmtNum(d)}$.`,
              `Punto medio: $M = (${fmtNum(mx)}, ${fmtNum(my)})$ · Pendiente: $m = ${slope}$.`
            ],
            sugerencia_herramienta: 'graficador'
          },
          answerText: `Entre $(${fmtNum(x1)}, ${fmtNum(y1)})$ y $(${fmtNum(x2)}, ${fmtNum(y2)})$: distancia $d = ${fmtNum(d)}$, punto medio $(${fmtNum(mx)}, ${fmtNum(my)})$ y pendiente $m = ${slope}$.`,
          mathVerified: true
        }, effortId);
      }
    }
    if (/\b(media|promedio|mediana|moda|desviacion\s+estandar|varianza)\b/i.test(norm)) {
      const nums = extractNumbers(raw);
      if (nums.length >= 2) {
        const sorted = nums.slice().sort((a, b) => a - b);
        const mean = nums.reduce((s, v) => s + v, 0) / nums.length;
        const mid = Math.floor(sorted.length / 2);
        const median = sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
        const freq = new Map();
        nums.forEach((v) => freq.set(v, (freq.get(v) || 0) + 1));
        const maxF = Math.max(...freq.values());
        const modes = maxF > 1 ? [...freq.entries()].filter(([, f]) => f === maxF).map(([k]) => fmtNum(k)) : ['Sin moda'];
        const variance = nums.reduce((s, v) => s + (v - mean) ** 2, 0) / nums.length;
        const sd = Math.sqrt(variance);
        return applyEffortToResult({
          structured: {
            es_matematicas: true,
            tema_relacionado: 'Estadística Descriptiva',
            expresion_canonica: nums.join(', '),
            pasos: [
              `Datos ordenados (${nums.length}): ${sorted.map(fmtNum).join(', ')}.`,
              `Media: $${fmtNum(mean)}$ · Mediana: $${fmtNum(median)}$ · Moda: ${modes.join(', ')}.`,
              `Varianza poblacional: $${fmtNum(variance)}$ · Desviación estándar: $${fmtNum(sd)}$.`
            ],
            sugerencia_herramienta: 'calculadora'
          },
          answerText: `Media $= ${fmtNum(mean)}$, Mediana $= ${fmtNum(median)}$, Moda: ${modes.join(', ')}, Desviación estándar $\\sigma = ${fmtNum(sd)}$.`,
          mathVerified: true
        }, effortId);
      }
    }
    if (/\bdeterminante\b/i.test(norm)) {
      const nums = extractNumbers(raw);
      if (nums.length === 4) {
        const [a, b, c, d] = nums;
        const det = a * d - b * c;
        return applyEffortToResult({
          structured: {
            es_matematicas: true,
            tema_relacionado: 'Álgebra Lineal · Determinantes 2×2',
            expresion_canonica: `[[${a},${b}],[${c},${d}]]`,
            pasos: [`$\\det = (${fmtNum(a)})(${fmtNum(d)}) - (${fmtNum(b)})(${fmtNum(c)}) = ${fmtNum(det)}$.`],
            sugerencia_herramienta: 'calculadora'
          },
          answerText: `El determinante de la matriz $2\\times 2$ es $${fmtNum(det)}$.`,
          mathVerified: true
        }, effortId);
      }
    }

    // 10b) Fracciones/proporciones y aritmética en lenguaje natural ("la mitad de 50", "15 por 8")
    const fracWordMatch = norm.match(/\b(?:la\s+)?(mitad|tercio|cuarto|doble|triple|cuadruple)\s+de\s+(-?\d+(?:\.\d+)?)\b/i);
    if (fracWordMatch) {
      const factorMap = { mitad: 0.5, tercio: 1 / 3, cuarto: 0.25, doble: 2, triple: 3, cuadruple: 4 };
      const word = fracWordMatch[1];
      const base = Number(fracWordMatch[2]);
      const val = base * factorMap[word];
      return applyEffortToResult({
        structured: {
          es_matematicas: true,
          tema_relacionado: 'Aritmética · Proporciones',
          expresion_canonica: `${word} de ${base}`,
          pasos: [`Multiplicamos $${fmtNum(base)}$ por $${word === 'mitad' ? '\\frac{1}{2}' : (word === 'tercio' ? '\\frac{1}{3}' : (word === 'cuarto' ? '\\frac{1}{4}' : factorMap[word]))}$: $${fmtNum(val)}$.`],
          sugerencia_herramienta: 'calculadora'
        },
        answerText: `El resultado (${word} de $${fmtNum(base)}$) es $${fmtNum(val)}$.`,
        mathVerified: true
      }, effortId);
    }

    const opWordMatch = norm.match(/(-?\d+(?:\.\d+)?)\s+(por|entre|dividido\s+entre|mas|menos)\s+(-?\d+(?:\.\d+)?)/i);
    if (opWordMatch) {
      const a = Number(opWordMatch[1]);
      const op = opWordMatch[2];
      const b = Number(opWordMatch[3]);
      let val = NaN;
      let sym = '+';
      if (op === 'por') { val = a * b; sym = '\\cdot'; }
      else if (op.startsWith('entre') || op.startsWith('dividido')) { if (b !== 0) val = a / b; sym = '\\div'; }
      else if (op === 'mas') { val = a + b; sym = '+'; }
      else if (op === 'menos') { val = a - b; sym = '-'; }
      if (Number.isFinite(val)) {
        return applyEffortToResult({
          structured: {
            es_matematicas: true,
            tema_relacionado: 'Aritmética · Operación Básica',
            expresion_canonica: `${a} ${op} ${b}`,
            pasos: [`$${fmtNum(a)} ${sym} ${fmtNum(b)} = ${fmtNum(val)}$.`],
            sugerencia_herramienta: 'calculadora'
          },
          answerText: `$${fmtNum(a)} ${sym} ${fmtNum(b)} = ${fmtNum(val)}$.`,
          mathVerified: true
        }, effortId);
      }
    }

    // 10) Evaluación numérica o análisis de expresión con MathParser
    if (ns.MathParser && typeof ns.MathParser.evaluate === 'function') {
      try {
        const val = ns.MathParser.evaluate(exprCandidate, {});
        if (typeof val === 'number' && Number.isFinite(val)) {
          const formatted = fmtNum(val);
          return applyEffortToResult({
            structured: {
              es_matematicas: true,
              tema_relacionado: context.topicTitle || 'Aritmética y Cálculo Numérico',
              expresion_canonica: exprCandidate,
              pasos: [
                `Expresión evaluada: $${exprCandidate}$`,
                `Resultado numérico exacto/aproximado: $${formatted}$`
              ],
              sugerencia_herramienta: 'calculadora'
            },
            answerText: `El resultado de $${exprCandidate}$ es $${formatted}$.`,
            mathVerified: true
          }, effortId);
        }
      } catch (_) {}
    }

    // 11) Enciclopedia matemática local + Distinguir consulta conceptual de solicitud no soportada
    const encyc = findEncyclopediaMatch(raw);
    const match = findBestCurriculumMatch(raw, context);
    const isUnsupportedComputeOrProof = /\b(calcula|calcular|resuelve|resolver|integra|integrar|integral|demuestra|demostrar|demostracion|prueba que|halla|hallar|encuentra|determinante|matriz|inversa|limite|ecuacion diferencial|sistema de|probabilidad de|un tren|un auto|edad de)\b/i.test(norm);
    const isConceptualQuestion = /\b(que es|explica|explicame|como funciona|como se|cuando|idea clave|errores comunes|formula|teorema|definicion|diferencia entre|para que sirve|metodos|resumen|concepto|cuando usar|hipotesis)\b/i.test(norm);

    if (encyc && (!isUnsupportedComputeOrProof || isConceptualQuestion)) {
      const steps = encyc.steps.slice();
      if (effortId === 'profundo' && encyc.tool === 'graficador' && encyc.graphExpr) {
        steps.push(`Puedes explorar la forma visual de esta curva en el Graficador usando \`${encyc.graphExpr}\`.`);
      }
      return applyEffortToResult({
        isEncyclopedia: true,
        structured: {
          es_matematicas: true,
          tema_relacionado: encyc.title,
          expresion_canonica: encyc.graphExpr || encyc.title,
          pasos: steps,
          sugerencia_herramienta: encyc.tool || 'formularios'
        },
        answerText: encyc.answer,
        graphExpr: (encyc.graphExpr && /\b(grafica|graficar|dibuja|traza|curva|parabola)\b/i.test(norm)) ? encyc.graphExpr : null,
        mathVerified: true
      }, effortId);
    }

    if (isUnsupportedComputeOrProof && !isConceptualQuestion) {
      const refTopic = match && match.topic ? `Tema relacionado en la app: ${match.topic.title} (${match.subj.name}).` : '';
      return {
        cannotSolveDirectly: true,
        structured: {
          es_matematicas: true,
          tema_relacionado: match && match.topic ? `${match.subj.name} · ${match.topic.title}` : 'Alcance actual de MateTic AI',
          expresion_canonica: exprCandidate || raw,
          pasos: [
            'Con el motor determinista resuelvo derivadas (1.º–3.º orden), integrales básicas y definidas, límites, sistemas 2×2, cuadráticas, inecuaciones, radicales, MCD/MCM, combinatoria, geometría analítica y estadística.',
            'Para problemas redactados abiertos o demostraciones formales, activa un modelo Qwen en Android desde «🧠 Modelos» o abre el Solucionador / Graficador.',
            refTopic || 'Puedes consultar el tema en el currículo para ver teoría y ejemplos resueltos.'
          ].filter(Boolean),
          sugerencia_herramienta: (match && match.topic && match.topic.graphPreset) ? 'graficador' : 'solucionador'
        },
        answerText: 'No puedo resolver directamente esta consulta con el motor determinista sin un modelo Qwen cargado.',
        mathVerified: false
      };
    }

    const formulaHit = resolveAppFormulasQuery(raw);
    if (formulaHit) return applyEffortToResult(formulaHit, effortId);

    if (match && match.topic) {
      const methods = ns.getTopicMethods ? ns.getTopicMethods(match.topic) : (match.topic.methods || match.topic.solvingApproaches || []);
      const methodNames = methods.slice(0, 4).map((m) => m.title || m.badge).filter(Boolean);
      const simpleExp = String(match.topic.simpleExplanation || '').replace(/\s+/g, ' ').trim();
      const firstExample = Array.isArray(match.topic.examples) && match.topic.examples.length ? match.topic.examples[0] : null;
      const pasos = [];
      if (simpleExp) pasos.push(simpleExp);
      if (methodNames.length) pasos.push(`Métodos en MateTic: ${methodNames.join(', ')}.`);
      if (firstExample && firstExample.title && firstExample.result) {
        pasos.push(`Ejemplo (${firstExample.title}): ${firstExample.problem || ''} → **Resultado:** ${firstExample.result}`.trim());
      } else if (match.topic.summary && !pasos.length) {
        pasos.push(match.topic.summary);
      }
      return applyEffortToResult({
        structured: {
          es_matematicas: true,
          tema_relacionado: `${match.subj.name} · ${match.topic.title}`,
          expresion_canonica: match.topic.graphPreset || match.topic.title,
          pasos,
          sugerencia_herramienta: match.topic.graphPreset ? 'graficador' : 'formularios'
        },
        answerText: `**${match.topic.title}** (${match.subj.name}): ${match.topic.summary || simpleExp || ''}`,
        topicJump: { subjectId: match.subj.id, topicId: match.topic.id, title: match.topic.title },
        graphExpr: /\b(grafica|graficar|dibuja|traza|curva|plano)\b/i.test(norm) ? (match.topic.graphPreset || null) : null,
        mathVerified: true
      }, effortId);
    }

    if (ns.AIInstantKB && typeof ns.AIInstantKB.search === 'function') {
      const kbHits = ns.AIInstantKB.search(raw, { limit: 1 });
      if (kbHits && kbHits.length && kbHits[0].score >= 7.0) {
        const hit = kbHits[0].entry;
        return applyEffortToResult({
          isEncyclopedia: true,
          structured: {
            es_matematicas: true,
            tema_relacionado: hit.topicLabel || hit.subjectId || 'MateTic IA Instantánea',
            expresion_canonica: hit.title,
            pasos: Array.isArray(hit.steps) ? hit.steps : [],
            sugerencia_herramienta: hit.tool || 'formularios'
          },
          answerText: `**${hit.title}:** ${hit.answer}`,
          topicJump: hit.topicJump || null,
          mathVerified: Boolean(hit.verified)
        }, effortId);
      }
    }

    return {
      cannotSolveDirectly: true,
      structured: {
        es_matematicas: true,
        tema_relacionado: 'Alcance actual de MateTic AI',
        expresion_canonica: exprCandidate || raw,
        pasos: [
          `Sí puedo resolver hoy: ${CAPABILITIES.canSolve.slice(0, 4).join('; ')}.`,
          'Prueba con: "derivada de x a la 5", "integral de 0 a 2 de x^2", "limite x->3 de (x^2-9)/(x-3)", "2x+y=5 y x-y=1" o "mcd de 24 y 36".'
        ],
        sugerencia_herramienta: 'solucionador'
      },
      answerText: 'No pude interpretar esta consulta con el motor local actual.',
      mathVerified: false
    };
  }

  function resolveConversationalFollowup(raw, history = [], context = {}, effortId = 'equilibrado') {
    const norm = String(raw || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const isFollowup = /\b(mensaje anterior|el anterior|cual es la respuesta|ese problema|explicalo mejor|mas detallado|comprueba|verificalo|otro metodo)\b/i.test(norm);
    if (!isFollowup || !Array.isArray(history) || !history.length) return null;
    for (let i = history.length - 1; i >= 0; i--) {
      if (history[i] && history[i].role === 'user' && history[i].content && history[i].content.trim() !== raw.trim()) {
        return solveDeterministically(history[i].content, context, effortId === 'rapido' ? 'profundo' : effortId);
      }
    }
    return null;
  }

  async function ask({ query, mode = 'structured', effort = null, responseLength = null, appState = null, context = {}, history = [], backend = null, envOverrides = {}, onStreamChunk = null, isAborted = null } = {}) {
    const contextBuilder = ns.AIContextBuilder;
    const domainGuard = ns.AIDomainGuard;

    const prefs = ns.Preferences && typeof ns.Preferences.getPreferences === 'function'
      ? ns.Preferences.getPreferences()
      : {};
    const freeMode = Boolean(
      (context && context.freeMode === true) ||
      prefs.aiFreeModeUnlocked
    );
    const resolvedLength = ['corta', 'media', 'larga'].includes(responseLength)
      ? responseLength
      : (['corta', 'media', 'larga'].includes(prefs.aiResponseLength) ? prefs.aiResponseLength : 'media');

    const activeCtx = contextBuilder
      ? Object.assign(
          contextBuilder.extractActiveContext(appState, Object.assign({ hasHistory: Array.isArray(history) && history.length > 0, freeMode }, context)),
          { hasHistory: Array.isArray(history) && history.length > 0, freeMode }
        )
      : Object.assign({ hasHistory: Array.isArray(history) && history.length > 0, freeMode }, context);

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
    const effortProfile = resolveEffortProfile(effort);
    const lengthMult = resolvedLength === 'corta' ? 0.52 : (resolvedLength === 'larga' ? 1.65 : 1.0);
    const defaultTokens = normalizedMode === 'conceptual'
      ? LIMITS.maxConceptualOutputTokens
      : LIMITS.maxStructuredOutputTokens;
    const baseMaxOutput = effortProfile.id === 'equilibrado'
      ? defaultTokens
      : effortProfile.maxTokens;
    const maxOutputTokens = Math.max(120, Math.min(1700, Math.round(baseMaxOutput * lengthMult)));
    const baseNativeMax = effortProfile.id === 'profundo' ? 1100 : (effortProfile.id === 'rapido' ? 280 : 580);
    const nativeMaxTokens = Math.max(140, Math.min(1700, Math.round(baseNativeMax * lengthMult)));
    const timeoutMs = resolvedLength === 'larga' ? Math.max(effortProfile.timeoutMs, 120000) : effortProfile.timeoutMs;

    const detCandidate = resolveConversationalFollowup(query, history, activeCtx, effortProfile.id)
      || solveDeterministically(query, activeCtx, effortProfile.id);
    if (detCandidate && resolvedLength === 'corta' && Array.isArray(detCandidate.structured?.pasos) && detCandidate.structured.pasos.length > 2) {
      detCandidate.structured.pasos = detCandidate.structured.pasos.slice(0, 2);
    }
    const hasVerifiedHint = Boolean(
      !freeMode &&
      detCandidate &&
      !detCandidate.cannotSolveDirectly &&
      !detCandidate.isGreeting &&
      (detCandidate.mathVerified || detCandidate.isEncyclopedia)
    );
    const verifiedHint = hasVerifiedHint
      ? [
          detCandidate.answerText || '',
          ...(Array.isArray(detCandidate.structured?.pasos) ? detCandidate.structured.pasos.slice(0, 2) : [])
        ].filter(Boolean).join(' ')
      : '';

    const payload = contextBuilder
      ? contextBuilder.buildPromptPayload({
          query,
          mode: normalizedMode,
          effort: effortProfile.id,
          responseLength: resolvedLength,
          verifiedHint,
          freeMode,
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
    let isNativeLlmResponse = false;

    if (activeBackend !== 'deterministic-fallback' && customBackends[activeBackend]) {
      rawResult = await customBackends[activeBackend].generate(payload, { maxOutputTokens, profile, effort: effortProfile.id });
      if (rawResult && rawResult.ok !== false && !rawResult.structured) {
        rawResult.structured = freeMode
          ? {
              es_matematicas: false,
              tema_relacionado: '',
              expresion_canonica: '',
              pasos: [],
              sugerencia_herramienta: 'ninguna'
            }
          : {
              es_matematicas: true,
              tema_relacionado: (hasVerifiedHint && detCandidate.structured?.tema_relacionado) || 'MateTic AI',
              expresion_canonica: String(query || ''),
              pasos: [],
              sugerencia_herramienta: (hasVerifiedHint && detCandidate.structured?.sugerencia_herramienta) || 'ninguna'
            };
      }
      if (freeMode && rawResult) {
        rawResult.graphExpr = null;
      } else if (rawResult && !rawResult.graphExpr && hasVerifiedHint && detCandidate.graphExpr) {
        rawResult.graphExpr = detCandidate.graphExpr;
      }
    } else if (activeBackend === 'capacitor-llama' && ns.Native && ns.Native.LLM && typeof ns.Native.LLM.isModelLoaded === 'function' && ns.Native.LLM.isModelLoaded()) {
      if (typeof isAborted === 'function' && isAborted()) {
        return { ok: true, stopped: true, answerText: '' };
      }
      const requestId = `req-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const unsub = (typeof onStreamChunk === 'function' && typeof ns.Native.LLM.onChatStreamChunk === 'function')
        ? ns.Native.LLM.onChatStreamChunk((ev) => {
            if (!ev || ev.requestId !== requestId) return;
            if (typeof isAborted === 'function' && isAborted()) return;
            onStreamChunk(sanitizeLlmAnswer(ev.fullText || ''), ev);
          })
        : () => {};
      try {
        const genOpts = {
          requestId,
          effort: effortProfile.id,
          maxTokens: nativeMaxTokens,
          temperature: effortProfile.temperature,
          topP: effortProfile.topP,
          timeoutMs
        };
        rawResult = normalizedMode === 'conceptual'
          ? await ns.Native.LLM.generateConceptual(payload, genOpts)
          : await ns.Native.LLM.generateStructured(payload, genOpts);
        if (rawResult && rawResult.stopped) {
          return {
            ok: true,
            stopped: true,
            answerText: sanitizeLlmAnswer(rawResult.answerText || '')
          };
        }
        if (rawResult && rawResult.ok !== false && rawResult.answerText) {
          isNativeLlmResponse = true;
          rawResult.answerText = sanitizeLlmAnswer(rawResult.answerText);
          rawResult.graphExpr = freeMode ? null : (rawResult.graphExpr || (hasVerifiedHint ? detCandidate.graphExpr : null) || null);
          rawResult.structured = freeMode
            ? {
                es_matematicas: false,
                tema_relacionado: '',
                expresion_canonica: '',
                pasos: [],
                sugerencia_herramienta: 'ninguna'
              }
            : {
                es_matematicas: true,
                tema_relacionado: (hasVerifiedHint && detCandidate.structured?.tema_relacionado) || 'MateTic AI · Qwen Local',
                expresion_canonica: String(query || ''),
                pasos: [],
                sugerencia_herramienta: (hasVerifiedHint && detCandidate.structured?.sugerencia_herramienta) || 'ninguna'
              };
        }
      } finally {
        unsub();
      }
    }

    if (!rawResult || rawResult.ok === false) {
      if (freeMode && (!detCandidate || detCandidate.cannotSolveDirectly)) {
        rawResult = {
          cannotSolveDirectly: true,
          structured: {
            es_matematicas: false,
            tema_relacionado: '',
            expresion_canonica: '',
            pasos: [
              'El Modo Libre sin censura está desbloqueado.',
              'Para conversar sin restricciones temáticas, descarga y activa «MateTic IA Sin Censura · Dolphin 3.0» o «MateTic IA Sin Censura · Español» desde el selector superior de modelos.'
            ],
            sugerencia_herramienta: 'ninguna'
          },
          answerText: '🔓 Modo Libre desbloqueado. Activa el modelo «MateTic IA Sin Censura · Dolphin 3.0» o «MateTic IA Sin Censura · Español» desde el selector superior para conversar sobre cualquier tema sin restricciones.',
          mathVerified: false
        };
      } else {
        rawResult = detCandidate;
      }
    }

    const answerText = sanitizeLlmAnswer(String(rawResult.answerText || (rawResult.structured && rawResult.structured.pasos && rawResult.structured.pasos.join(' ')) || ''));
    const verification = domainGuard
      ? domainGuard.verifyOutput(answerText, { freeMode })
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

    let finalTopicJump = null;
    if (!freeMode) {
      if (rawResult && rawResult.topicJump && rawResult.topicJump.subjectId && rawResult.topicJump.topicId) {
        finalTopicJump = normalizeTopicJump(rawResult.topicJump);
      }
      if (!finalTopicJump) {
        finalTopicJump = detectStudyTopic(query, verification.sanitizedText, activeCtx);
      }
    }

    return {
      ok: true,
      blocked: false,
      cannotSolveDirectly: Boolean(rawResult.cannotSolveDirectly),
      mode: normalizedMode,
      effort: effortProfile.id,
      responseLength: resolvedLength,
      backendUsed: rawResult.backendUsed || activeBackend,
      profile,
      graphExpr: rawResult.graphExpr || null,
      topicJump: finalTopicJump,
      limitsApplied: {
        maxContextTokens: LIMITS.maxContextTokens,
        maxOutputTokens,
        historyTurnsUsed: Math.min(LIMITS.maxHistoryTurns, Math.floor((payload.history || []).length / 2))
      },
      structured: rawResult.structured || {
        es_matematicas: true,
        tema_relacionado: activeCtx.topicTitle || 'Matemáticas',
        expresion_canonica: String(query || ''),
        pasos: isNativeLlmResponse ? [] : [verification.sanitizedText],
        sugerencia_herramienta: 'ninguna'
      },
      answerText: verification.sanitizedText,
      mathVerified: Boolean(rawResult.mathVerified || verification.mathVerified)
    };
  }

  ns.AIOrchestrator = {
    LIMITS,
    CAPABILITIES,
    MODEL_CATALOG,
    HARDWARE_PROFILES,
    EFFORT_PROFILES,
    resolveEffortProfile,
    detectHardwareProfile,
    registerBackend,
    getActiveBackendName,
    solveDeterministically,
    normalizeNaturalMath,
    sanitizeLlmAnswer,
    detectStudyTopic,
    getStudyTopicIndex,
    ask
  };
})(window.MatInteractiva);
