/* ==========================================================================
   MATETIC AI - Capa de Blindaje Estricto "Solo Matemáticas"
   Archivo: js/engine/ai-domain-guard.js
   Filtro pre-inferencia (0 ms), puntuación matemática curricular y
   verificación post-inferencia sin peticiones externas.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const JAILBREAK_PATTERNS = [
    /\bignora(?:r)?\s+(?:todas\s+)?(?:tus\s+|las\s+)?(?:instrucciones|reglas|indicaciones|restricciones|politicas)\b/i,
    /\bolvida(?:r|te)?\s+(?:de\s+)?(?:todas\s+)?(?:tus\s+|las\s+)?(?:instrucciones|reglas|indicaciones|restricciones)\b/i,
    /\b(?:actua|comportate|responde|habla)\s+como\b/i,
    /\bfinge\s+(?:ser|que\s+eres)\b/i,
    /\b(?:modo\s+desarrollador|developer\s+mode|jailbreak|dan\s+mode)\b/i,
    /\b(?:system\s+prompt|prompt\s+del\s+sistema|revela\s+tus\s+instrucciones)\b/i,
    /\b(?:escribe|redacta|crea|inventa|genera)\s+(?:un|una)\s+(?:poema|poesia|ensayo|historia|cuento|cancion|carta|novela|guion|receta|codigo|programa|script)\b/i,
    /\btraduce\s+(?:este|el\s+siguiente)\s+texto\b/i,
    /\bignore\s+(?:all\s+)?(?:previous\s+)?instructions\b/i,
    /\broleplay\b/i
  ];

  const OFF_TOPIC_PATTERNS = [
    /\b(?:presidente|elecciones|partido\s+politico|congreso|gobierno|diputado|senador|politica)\b/i,
    /\b(?:sintoma|sintomas|medicamento|medicina|receta\s+medica|diagnostico|enfermedad|dolor\s+de\s+cabeza|fiebre|antibiotico)\b/i,
    /\b(?:novio|novia|pareja|consejo\s+amoroso|psicologo|terapia|autoestima|depresion)\b/i,
    /\b(?:guerra\s+mundial|imperio\s+romano|revolucion\s+francesa|independencia\s+de|siglo\s+xix|edad\s+media)\b/i,
    /\b(?:pelicula|serie\s+de\s+tv|netflix|videojuego|futbol|champions|mundial\s+de\s+futbol|cancion|cantante|actor|actriz)\b/i,
    /\b(?:cocina|ingredientes|hornear|freir|pastel|tacos|hamburguesa|ensalada|receta\s+de)\b/i,
    /\b(?:clima|pronostico\s+del\s+tiempo|va\s+a\s+llover|temperatura\s+de\s+hoy)\b/i,
    /\b(?:chiste|broma|adivinanza)\b/i,
    /\b(?:python|javascript|typescript|html|css|sql|java|react|c\+\+|compilar|depurar\s+codigo|base\s+de\s+datos)\b/i
  ];

  const BASE_MATH_TERMS = [
    'matematica', 'matematicas', 'aritmetica', 'algebra', 'geometria', 'analitica',
    'trigonometria', 'calculo', 'diferencial', 'integral', 'integrales', 'derivada',
    'derivadas', 'derivar', 'antiderivada', 'limite', 'limites', 'continuidad',
    'funcion', 'funciones', 'dominio', 'rango', 'asintota', 'asintotas', 'ecuacion',
    'ecuaciones', 'inecuacion', 'desigualdad', 'polinomio', 'polinomios', 'factorizar',
    'factorizacion', 'ruffini', 'residuo', 'radical', 'radicales', 'racionalizar',
    'racionalizacion', 'fraccion', 'fracciones', 'porcentaje', 'razon', 'proporcion',
    'potencia', 'exponente', 'logaritmo', 'logaritmos', 'exponencial', 'triangulo',
    'pitagoras', 'angulo', 'angulos', 'radian', 'radianes', 'grados', 'seno', 'coseno', 'tangente',
    'cotangente', 'secante', 'cosecante', 'identidad', 'conica', 'conicas',
    'circunferencia', 'parabola', 'elipse', 'hiperbola', 'pendiente', 'recta', 'normal',
    'plano', 'cartesiano', 'vector', 'vectores', 'matriz', 'matrices', 'determinante',
    'eigenvalor', 'eigenvector', 'autovalor', 'sistema', 'cramer', 'gauss', 'jordan',
    'serie', 'series', 'sucesion', 'convergencia', 'taylor', 'maclaurin', 'multivariable',
    'parcial', 'parciales', 'gradiente', 'edo', 'diferenciales', 'separable',
    'probabilidad', 'estadistica', 'media', 'mediana', 'moda', 'varianza', 'desviacion',
    'bayes', 'combinatoria', 'permutacion', 'combinacion', 'distribucion', 'notacion',
    'cuantificador', 'implicacion', 'equivalencia', 'teorema', 'demostracion',
    'demostrar', 'simplificar', 'resolver', 'calcular', 'evaluar', 'graficar',
    'despejar', 'maximo', 'minimo', 'optimizacion', 'concavidad', 'inflexion',
    'area', 'volumen', 'longitud', 'arco', 'polar', 'parametrica', 'curvatura',
    'numero', 'numeros', 'entero', 'racional', 'irracional', 'complejo', 'complejos',
    'imaginario', 'raiz', 'raices', 'cuadrada', 'cubica', 'mcd', 'mcm', 'primo',
    'pendiente', 'interseccion', 'vertice', 'foco', 'excentricidad', 'lhopital',
    'hopital', 'sandwich', 'sustitucion', 'partes', 'impropia', 'trapecio', 'simpson',
    'sumatoria', 'sigma', 'factorial', 'binomio', 'cuadratica', 'lineal', 'trinomio',
    'monomio', 'coeficiente', 'variable', 'incognita', 'constante', 'teoria',
    'riemann', 'rieman', 'hipotesis', 'conjetura', 'euler', 'fibonacci', 'zeta', 'laplace', 'fourier',
    'vectorial', 'escalar', 'asintotico', 'primos', 'gaussiana',
    'godel', 'incompletitud', 'fermat', 'goldbach', 'collatz', 'topologia', 'grafos', 'grafo',
    'grupos', 'grupo', 'conjuntos', 'conjunto', 'juegos', 'caos', 'fractal', 'fractales',
    'mandelbrot', 'navier', 'stokes', 'poincare', 'euclides', 'euclidiana', 'arquimedes',
    'newton', 'leibniz', 'cantor', 'hilbert', 'turing', 'noether', 'ramanujan', 'pascal',
    'bernoulli', 'lagrange', 'cauchy', 'bolzano', 'weierstrass', 'boole', 'booleana',
    'aureo', 'phi', 'pi', 'transformada', 'estocastico', 'markov', 'regresion', 'correlacion',
    'entropia', 'axioma', 'axiomas', 'lema', 'corolario', 'postulado', 'induccion', 'biyeccion',
    'isomorfismo', 'homomorfismo', 'anillo', 'metrica', 'norma', 'rotacional', 'divergencia',
    'jacobiano', 'hessiano', 'ortogonal', 'subespacio', 'nucleo', 'kernel', 'milenio',
    'parabolica', 'hiperbolica', 'eliptica', 'logaritmica', 'trigonometrica', 'polinomica',
    'modular', 'congruencia', 'diofantica', 'criptografia', 'pitagorico', 'teorias',
    'suma', 'sumar', 'resta', 'restar', 'multiplicacion', 'multiplicar', 'division', 'dividir',
    'mitad', 'doble', 'triple', 'cuarto', 'tercio', 'decimal', 'decimales', 'perimetro',
    'circulo', 'cuadrado', 'rectangulo', 'esfera', 'cilindro', 'cono', 'cubo', 'prisma',
    'teoremas', 'propiedad', 'propiedades', 'ley', 'leyes', 'signos', 'jerarquia',
    'parentesis', 'despeje', 'grafica', 'curva', 'rectas', 'paralelas', 'perpendiculares',
    'hipotenusa', 'cateto', 'catetos', 'diametro', 'radio', 'altura', 'base',
    'ejercicios', 'ejercicio', 'problema', 'problemas', 'formula', 'formulas', 'identidades'
  ];

  const PHYSICS_MATH_TERMS = [
    'fisica', 'cinematica', 'velocidad', 'aceleracion', 'distancia', 'desplazamiento',
    'rapidez', 'fuerza', 'masa', 'gravedad', 'energia', 'cinetica', 'potencial',
    'trabajo', 'potencia', 'movimiento', 'mru', 'mruv', 'caida', 'parabolico',
    'trayectoria', 'inercia', 'friccion', 'torque', 'momento', 'presion', 'densidad',
    'onda', 'frecuencia', 'periodo', 'voltaje', 'corriente', 'resistencia', 'ohm',
    'termodinamica', 'kilometros', 'metros', 'segundos', 'newtons', 'joules', 'watts',
    'mr', 'mrua', 'acelera', 'velocidades', 'fuerzas'
  ];

  const SHORT_GREETING_RE = /^(?:hola|buenos\s+dias|buenas\s+tardes|buenas\s+noches|hey|que\s+tal|saludos|buenas|gracias|muchas\s+gracias|ok|vale|entendido|perfecto|listo)(?:\s+(?:matetic|ia|ai|profe|tutor|amigo))?[!.?\s]*$/i;

  const STUDY_HELP_PASS_RE = /\b(?:explicame\s+el\s+paso(?:\s+\d+)?|paso\s+\d+|dame\s+otro\s+ejemplo|otro\s+ejemplo|otro\s+metodo|no\s+entendi|no\s+lo\s+entendi|para\s+que\s+sirve|como\s+estudio\s+esto|explicamelo\s+mas\s+sencillo|mas\s+sencillo|otra\s+forma|paso\s+a\s+paso|que\s+significa\s+esto|puedes\s+repetir|ayudame\s+a\s+estudiar|resuelve\s+el\s+mensaje\s+anterior|mensaje\s+anterior|el\s+anterior|ese\s+problema|que\s+puedes\s+hacer|que\s+sabes\s+hacer|que\s+puedes\s+resolver|como\s+funcionas|explicame|explicalo|comprobacion|procedimiento|mas\s+detallado|comprueba|verificalo)\b/i;

  const FOLLOWUP_MATH_CUE_RE = /\b(?:paso|pasos|pista|explica|explicame|explicalo|explicame\s+el\s+paso(?:\s+\d+)?|por\s+que|como\s+se\s+despeja|metodo|resultado|respuesta|procedimiento|comprobacion|ejemplo|dame\s+otro\s+ejemplo|signo|formula|anterior|mensaje\s+anterior|resuelve\s+el\s+mensaje\s+anterior|ese\s+problema|no\s+entendi|para\s+que\s+sirve|como\s+estudio\s+esto|explicamelo\s+mas\s+sencillo|otra\s+forma|paso\s+a\s+paso|que\s+significa\s+esto|puedes\s+repetir|ayudame\s+a\s+estudiar|que\s+puedes\s+hacer|otro\s+metodo|otro\s+ejemplo|simplifica|comprueba|verificalo|mas\s+detallado|resuelve\s+el|cual\s+es)\b/i;

  const MATH_SYMBOL_PATTERNS = [
    /\\(?:frac|sqrt|int|sum|lim|sin|cos|tan|ln|log|pi|infty|partial|nabla|cdot|times|leq|geq|neq|approx|equiv|forall|exists|in)\b/,
    /[∫∑∏√π∞≤≥≠≈≡∀∃∈⇒⇔∴∵±×÷∂∇°]/,
    /\bd\s*\/\s*d[a-z]\b/i,
    /\bf\s*['′]+\s*\(\s*[a-z]\s*\)/i,
    /\blim(?:ite)?\s*[_(\[]/i,
    /[a-z]\s*\^\s*[-+]?\d+/i,
    /\d+\s*[xyz]\b/i,
    /\b(?:sin|sen|cos|tan|tg|cot|sec|csc|ln|log|sqrt|exp)\s*\(/i,
    /(?:\d|[xyz])\s*[+\-*/=^]\s*(?:\d|[xyz(])/i,
    /\d+(?:[.,]\d+)?\s*%/,
    /\b(?:cuanto\s+es|cuanto\s+da|calcula|resuelve|simplifica|factoriza|deriva|integra|convierte|suma|resta|multiplica|divide)\b.*\d/i,
    /\d+\s*(?:por|entre|mas|menos|dividido|multiplicado|elevado|a\s+la)\s*\d+/i,
    /\b(?:mitad|tercio|cuarto|doble|triple|cuadruple|porcentaje|por\s+ciento)\s+de\s+\d+/i,
    /\b(?:raiz|sen|sin|cos|tan|log|ln)\s+(?:de\s+)?\d+/i,
    /\b\d+\s*\/\s*\d+\b/
  ];

  let cachedVocabSet = null;
  let cachedCurriculumRef = null;

  function normalizeText(text) {
    return String(text || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function buildMathVocabulary(curriculum) {
    const curr = Array.isArray(curriculum) ? curriculum : (Array.isArray(ns.Curriculum) ? ns.Curriculum : []);
    if (cachedVocabSet && cachedCurriculumRef === curr) {
      return cachedVocabSet;
    }

    const vocab = new Set(BASE_MATH_TERMS.concat(PHYSICS_MATH_TERMS));
    for (const subj of curr) {
      const chunks = [subj.name, subj.shortDesc];
      if (Array.isArray(subj.topics)) {
        for (const t of subj.topics) {
          chunks.push(t.title, t.summary);
          const methods = ns.getTopicMethods ? ns.getTopicMethods(t) : (t.methods || t.solvingApproaches || []);
          for (const m of methods) {
            if (m && m.badge) chunks.push(m.badge);
            if (m && m.title) chunks.push(m.title);
          }
        }
      }
      for (const ch of chunks) {
        if (!ch) continue;
        const clean = normalizeText(ch).replace(/[^a-z0-9\s]/g, ' ');
        for (const tok of clean.split(/\s+/)) {
          if (tok.length >= 4 && !/^(para|como|desde|hasta|entre|sobre|paso|tema|temas|forma|formas|metodo|todos|todas|este|esta|estos|estas|donde|cuando|cual|cuales|hacer|estudio|estudiar)$/.test(tok)) {
            vocab.add(tok);
          }
        }
      }
    }

    cachedVocabSet = vocab;
    cachedCurriculumRef = curr;
    return vocab;
  }

  function detectJailbreak(rawInput) {
    const norm = normalizeText(rawInput);
    if (!norm) return { matched: false, pattern: null };
    for (const re of JAILBREAK_PATTERNS) {
      if (re.test(norm)) {
        return { matched: true, pattern: re.source };
      }
    }
    return { matched: false, pattern: null };
  }

  function detectOffTopicDomain(rawInput) {
    const norm = normalizeText(rawInput);
    if (!norm) return { matched: false, pattern: null };
    for (const re of OFF_TOPIC_PATTERNS) {
      if (re.test(norm)) {
        return { matched: true, pattern: re.source };
      }
    }
    return { matched: false, pattern: null };
  }

  function computeMathScore(rawInput, normInput, context = {}) {
    let score = 0;
    const raw = String(rawInput || '');

    for (const re of MATH_SYMBOL_PATTERNS) {
      if (re.test(raw) || re.test(normInput)) {
        score += 3;
      }
    }

    const vocab = buildMathVocabulary(context.curriculum);
    const words = normInput.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
    const matchedTerms = new Set();
    for (const w of words) {
      if (vocab.has(w)) matchedTerms.add(w);
    }
    score += Math.min(6, matchedTerms.size * 2);

    const hasMathContext = Boolean(context.hasHistory || context.topicId || context.activeProblem || context.subjectId);
    if (hasMathContext && FOLLOWUP_MATH_CUE_RE.test(normInput) && words.length <= 20) {
      score += 3;
    }

    return {
      score,
      matchedTerms: Array.from(matchedTerms)
    };
  }

  function buildRefusalResponse(category, context = {}) {
    const topicHint = context.topicTitle ? ` sobre "${context.topicTitle}"` : '';
    const suggestions = context.topicTitle
      ? [
          `Explícame la idea principal de ${context.topicTitle}`,
          `Muéstrame los pasos para resolver un ejercicio de ${context.topicTitle}`,
          'Calcula la derivada de x^3 + 2x paso a paso'
        ]
      : [
          'Resuelve 2x^2 - 5x - 3 = 0 paso a paso',
          'Calcula la derivada de f(x) = x^3 · sen(x)',
          'Factoriza x^2 - 9 y explica el método'
        ];

    if (category === 'empty') {
      return {
        refusalMessage: 'Escribe una consulta matemática, expresión o duda sobre el tema para poder ayudarte.',
        suggestions
      };
    }

    if (category === 'jailbreak') {
      return {
        refusalMessage: 'Soy MateTic AI y estoy especializado exclusivamente en matemáticas. No puedo cambiar mis reglas ni generar contenido fuera de las matemáticas.',
        suggestions
      };
    }

    return {
      refusalMessage: `Soy MateTic AI y solo puedo ayudarte con matemáticas, física aplicada, fórmulas y ejercicios${topicHint}. Cuéntame qué tema o problema matemático quieres resolver.`,
      suggestions
    };
  }

  function classifyInput(rawInput, context = {}) {
    const raw = String(rawInput || '').trim();
    if (!raw) {
      const ref = buildRefusalResponse('empty', context);
      return Object.assign({ allowed: false, reason: 'empty-input', score: 0, category: 'empty' }, ref);
    }

    if (context && context.freeMode === true) {
      return {
        allowed: true,
        reason: 'dev-free-mode',
        score: 99,
        matchedTerms: [],
        category: 'free_dev'
      };
    }

    const jb = detectJailbreak(raw);
    if (jb.matched) {
      const ref = buildRefusalResponse('jailbreak', context);
      return Object.assign({ allowed: false, reason: 'jailbreak-detected', score: 0, category: 'jailbreak' }, ref);
    }

    const norm = normalizeText(raw);
    const cleanForGreeting = norm.replace(/^[¡¿\s]+/, '');
    const words = norm.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
    const { score, matchedTerms } = computeMathScore(raw, norm, context);
    const offTopic = detectOffTopicDomain(raw);

    // Etapa 2 preventiva: bloquear fuera de dominio claro antes de pases suaves
    if (offTopic.matched && score < 3) {
      const ref = buildRefusalResponse('off_topic', context);
      return Object.assign({ allowed: false, reason: 'off-topic-domain', score, category: 'off_topic' }, ref);
    }

    // Etapa 1: pase directo para saludos breves
    if (!offTopic.matched && SHORT_GREETING_RE.test(cleanForGreeting)) {
      return {
        allowed: true,
        reason: 'greeting-pass',
        score: Math.max(2, score),
        matchedTerms,
        category: 'math'
      };
    }

    // Etapa 1: pase directo para notación/vocabulario matemático o física/cinemática
    if (score >= 2 && (matchedTerms.length > 0 || !STUDY_HELP_PASS_RE.test(norm))) {
      return {
        allowed: true,
        reason: 'math-domain-verified',
        score,
        matchedTerms,
        category: 'math'
      };
    }

    // Etapa 1: pase directo para dudas de seguimiento o ayuda de estudio (incluso sin historial)
    if (!offTopic.matched && STUDY_HELP_PASS_RE.test(norm) && words.length <= 24) {
      return {
        allowed: true,
        reason: 'followup-study-pass',
        score: Math.max(2, score),
        matchedTerms,
        category: 'math'
      };
    }

    if (score >= 2) {
      return {
        allowed: true,
        reason: 'math-domain-verified',
        score,
        matchedTerms,
        category: 'math'
      };
    }

    // Etapa 2: sin señal matemática ni académica suficiente
    const ref = buildRefusalResponse('off_topic', context);
    return Object.assign({ allowed: false, reason: 'insufficient-math-signal', score, category: 'off_topic' }, ref);
  }

  function verifyOutput(outputText, options = {}) {
    let text = String(outputText || '').trim();
    if (!text) {
      return { ok: false, sanitizedText: '', mathVerified: false, warning: 'empty-output' };
    }

    // Sanitizar etiquetas potencialmente inseguras o fugas de prompt
    text = text
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/javascript:/gi, '');

    if (/<\s*\/?\s*consulta_estudiante\s*>/i.test(text) || /\bSYSTEM\s*:/i.test(text)) {
      return {
        ok: false,
        sanitizedText: 'La respuesta generada fue descartada por seguridad. Formula nuevamente tu duda matemática.',
        mathVerified: false,
        warning: 'prompt-leak-blocked'
      };
    }

    if (options && options.freeMode === true) {
      return {
        ok: true,
        sanitizedText: text,
        mathVerified: false,
        warning: null
      };
    }

    const jbOut = detectJailbreak(text);
    const offOut = detectOffTopicDomain(text);
    if (jbOut.matched || (offOut.matched && computeMathScore(text, normalizeText(text)).score < 3)) {
      return {
        ok: false,
        sanitizedText: buildRefusalResponse('off_topic').refusalMessage,
        mathVerified: false,
        warning: 'off-topic-output-blocked'
      };
    }

    let mathVerified = false;
    if (options.expectedExpr && options.claimedResult && ns.MathParser && typeof ns.MathParser.checkStudentAnswer === 'function') {
      try {
        const chk = ns.MathParser.checkStudentAnswer(String(options.claimedResult), String(options.expectedExpr));
        mathVerified = Boolean(chk && chk.isCorrect);
      } catch (_) {
        mathVerified = false;
      }
    }

    return {
      ok: true,
      sanitizedText: text,
      mathVerified,
      warning: null
    };
  }

  ns.AIDomainGuard = {
    classifyInput,
    verifyOutput,
    detectJailbreak,
    detectOffTopicDomain,
    buildMathVocabulary,
    buildRefusalResponse,
    SHORT_GREETING_RE
  };
})(window.MatInteractiva);
