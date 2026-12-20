/**
 * MateTic - PrepMat Modos Avanzados (PrepMatModes)
 * Soporta:
 *   1. Respuesta Abierta Simbólica (MathLive + equivalencia)
 *   2. Modo "Detecta el Error en el Procedimiento" (12+ plantillas)
 *   3. Modo "Ordena los Pasos" (12+ procedimientos reales)
 *   4. Reto "Contra tu Fantasma" (Ghost Run)
 */
(function (ns) {
  'use strict';

  function stripDollarDelimiters(raw) {
    let s = String(raw || '').trim();
    if (s.startsWith('$$') && s.endsWith('$$') && s.length >= 4) s = s.slice(2, -2).trim();
    else if (s.startsWith('$') && s.endsWith('$') && s.length >= 2) s = s.slice(1, -1).trim();
    return s;
  }

  function latexToSimplePlain(tex) {
    let s = stripDollarDelimiters(tex);
    s = s.replace(/\\left|\\right/g, '');
    s = s.replace(/\\cdot/g, '*').replace(/\\times/g, '*');
    s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)');
    s = s.replace(/\\sqrt\{([^{}]+)\}/g, 'sqrt($1)');
    s = s.replace(/\\pi/g, 'pi').replace(/\\infty/g, 'oo');
    s = s.replace(/\\operatorname\{([^{}]+)\}/g, '$1');
    s = s.replace(/\\(sin|cos|tan|ln|log|sec|csc|cot)/g, '$1');
    s = s.replace(/\{([^{}]+)\}/g, '($1)');
    return s.replace(/\s+/g, '');
  }

  function extractExpectedAnswer(q) {
    const opts = Array.isArray(q && q.options) ? q.options : [];
    const rawOpt = String(opts[q && q.correctIndex ? q.correctIndex : 0] || '');
    const latex = stripDollarDelimiters(rawOpt);
    const plain = latexToSimplePlain(latex);
    const alternatives = [rawOpt, latex, plain].filter(Boolean);
    return { latex, plain, alternatives };
  }

  function isOpenCompatible(q) {
    if (!q || !Array.isArray(q.options)) return false;
    const raw = stripDollarDelimiters(q.options[q.correctIndex ?? 0] || '');
    if (!raw) return false;
    const cleaned = raw
      .replace(/\\[a-zA-Z]+/g, '')
      .replace(/[{}^_+\-*/=().,\s]/g, ' ')
      .trim();
    if (raw.length > 52) return false;
    // Evitar respuestas que son oraciones de prosa (3 o más palabras largas)
    const longWords = cleaned.split(/\s+/).filter((w) => /^[a-zA-ZáéíóúÁÉÍÓÚñÑ]{4,}$/.test(w));
    if (longWords.length >= 3) return false;
    return true;
  }

  function normalizeScalarOrExpr(str) {
    let s = stripDollarDelimiters(str).toLowerCase();
    s = s.replace(/\\left|\\right|\\,/g, '');
    s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)');
    s = s.replace(/\\sqrt\{([^{}]+)\}/g, 'sqrt($1)');
    s = s.replace(/\\pi/g, 'pi').replace(/\\infty/g, 'infinity');
    s = s.replace(/\\cdot|\\times/g, '*');
    s = s.replace(/\\operatorname\{sen\}/g, 'sin').replace(/\bsen\b/g, 'sin');
    s = s.replace(/\\(sin|cos|tan|ln|log)/g, '$1');
    s = s.replace(/−/g, '-').replace(/\s+/g, '');
    return s;
  }

  function tryNumericEval(expr) {
    const clean = normalizeScalarOrExpr(expr)
      .replace(/pi/g, 'Math.PI')
      .replace(/sqrt\(/g, 'Math.sqrt(')
      .replace(/\^/g, '**');
    if (!/^[0-9+\-*/().MathPIsqrt\s]+$/.test(clean)) return null;
    try {
      const val = Function(`"use strict"; return (${clean});`)();
      return typeof val === 'number' && Number.isFinite(val) ? val : null;
    } catch (_) {
      return null;
    }
  }

  function evaluateOpenAnswer(userRaw, q) {
    const input = String(userRaw || '').trim();
    if (!input) {
      return { isCorrect: false, message: 'Escribe una expresión o número antes de comprobar.' };
    }
    const expected = extractExpectedAnswer(q);
    if (ns.MathParser && typeof ns.MathParser.checkStudentAnswer === 'function') {
      try {
        const res = ns.MathParser.checkStudentAnswer(
          input,
          expected.plain || expected.latex,
          expected.alternatives,
          { variables: ['x', 'y', 't', 'n', 'u', 'k'] }
        );
        if (res && res.isCorrect) {
          return { isCorrect: true, message: res.message || 'Respuesta simbólica equivalente.' };
        }
      } catch (_) {
        // continuar con respaldo normalizado
      }
    }

    const normUser = normalizeScalarOrExpr(input);
    const candidates = [expected.latex, expected.plain, ...(expected.alternatives || [])].map(normalizeScalarOrExpr);
    if (candidates.includes(normUser)) {
      return { isCorrect: true, message: 'Respuesta exacta verificada.' };
    }
    const uNum = tryNumericEval(input);
    const eNum = tryNumericEval(expected.plain || expected.latex);
    if (uNum !== null && eNum !== null && Math.abs(uNum - eNum) <= 1e-4) {
      return { isCorrect: true, message: 'Equivalencia numérica verificada.' };
    }
    return { isCorrect: false, message: 'No coincide con el resultado esperado.' };
  }

  function pickRand(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffleArr(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // 12+ plantillas paramétricas para "Detecta el Error en el Procedimiento"
  const FIND_ERROR_TEMPLATES = [
    () => {
      const a = pickRand([2, 3, 4]);
      const b = pickRand([3, 5, 7]);
      const c = pickRand([10, 14, 18]);
      const rhs = c - a * b;
      return {
        topic: 'algebra',
        topicName: 'Álgebra Superior y Ecuaciones',
        level: 'bachillerato',
        difficulty: 'sencilla',
        title: `Resolver $${a}(x - ${b}) = ${c}$`,
        steps: [
          `Partimos de $${a}(x - ${b}) = ${c}$.`,
          `Aplicamos distributiva: $${a}x - ${b} = ${c}$.`,
          `Sumamos $${b}$ en ambos lados: $${a}x = ${c + b}$.`,
          `Despejamos: $x = \\frac{${c + b}}{${a}}$.`
        ],
        errorStepIndex: 1,
        explanation: `En el **Paso 2** no se multiplicó $-${b}$ por ${a}. Lo correcto es $${a}x - ${a * b} = ${c}$, de donde $${a}x = ${c + a * b}$ y $x = \\frac{${c + a * b}}{${a}}$ (y con signo contrario sería $${rhs}$).`
      };
    },
    () => {
      const a = pickRand([3, 4, 5]);
      const b = pickRand([2, 6, 8]);
      return {
        topic: 'algebra',
        topicName: 'Álgebra Superior y Ecuaciones',
        level: 'bachillerato',
        difficulty: 'sencilla',
        title: `Expandir $(x + ${a})^2$`,
        steps: [
          `Escribimos $(x + ${a})^2 = (x + ${a})(x + ${a})$.`,
          `Aplicamos el producto: $x^2 + ${a * 2}x + ${a * a}$ sería la regla, pero escribimos $x^2 + ${a * a}$.`,
          `Evaluamos en $x = 1$: $(1 + ${a})^2$ da $1 + ${a * a} = ${1 + a * a}$.`,
          `Concluimos que $(x + ${a})^2 = x^2 + ${a * a}$ para todo $x$ (incluso con $b=${b}$).`
        ],
        errorStepIndex: 1,
        explanation: `En el **Paso 2** se omitió el doble producto $2(${a})x = ${2 * a}x$. El desarrollo correcto es $(x + ${a})^2 = x^2 + ${2 * a}x + ${a * a}$.`
      };
    },
    () => {
      const p = pickRand([2, 3, 4]);
      const q = pickRand([3, 5, 6]);
      return {
        topic: 'aritmetica',
        topicName: 'Aritmética y Teoría de Números',
        level: 'bachillerato',
        difficulty: 'sencilla',
        title: `Simplificar $\\frac{x^{${p}} \\cdot x^{${q}}}{x^{2}}$`,
        steps: [
          `Identificamos producto de potencias con igual base $x$ en el numerador.`,
          `Multiplicamos exponentes: $x^{${p}} \\cdot x^{${q}} = x^{${p * q}}$.`,
          `Restamos el exponente del denominador: $x^{${p * q} - 2} = x^{${p * q - 2}}$.`,
          `Expresamos el resultado final como $x^{${p * q - 2}}$.`
        ],
        errorStepIndex: 1,
        explanation: `En el **Paso 2** se multiplicaron los exponentes en lugar de sumarlos. La ley correcta es $x^{${p}} \\cdot x^{${q}} = x^{${p + q}}$, y luego $x^{${p + q - 2}}$.`
      };
    },
    () => {
      const k = pickRand([2, 3, 5]);
      return {
        topic: 'algebra',
        topicName: 'Álgebra Superior y Ecuaciones',
        level: 'bachillerato',
        difficulty: 'media',
        title: `Resolver la inecuación $-${k}x > ${k * 4}$`,
        steps: [
          `Tenemos la desigualdad lineal $-${k}x > ${k * 4}$.`,
          `Dividimos ambos lados entre $-${k}$.`,
          `Mantenemos el sentido del signo: $x > -4$.`,
          `Escribimos el conjunto solución $(-4, \\infty)$.`
        ],
        errorStepIndex: 2,
        explanation: `En el **Paso 3**, al dividir una desigualdad entre un número negativo ($-${k}$), debe invertirse el sentido del signo: lo correcto es $x < -4$, intervalo $(-\\infty, -4)$.`
      };
    },
    () => {
      const a = pickRand([2, 3, 4]);
      return {
        topic: 'funciones',
        topicName: 'Funciones y Precálculo',
        level: 'bachillerato',
        difficulty: 'media',
        title: `Simplificar $\\ln(e^{${a}} + e^{${a}})$`,
        steps: [
          `Observamos la suma $e^{${a}} + e^{${a}} = 2e^{${a}}$.`,
          `Reescribimos la expresión como $\\ln(2e^{${a}})$.`,
          `Separamos indebidamente como $\\ln(2) \\cdot \\ln(e^{${a}})$.`,
          `Sustituimos $\\ln(e^{${a}}) = ${a}$ para obtener $${a}\\ln(2)$.`
        ],
        errorStepIndex: 2,
        explanation: `En el **Paso 3** se aplicó mal la propiedad del logaritmo de un producto: $\\ln(A \\cdot B) = \\ln(A) + \\ln(B)$, no $\\ln(A) \\cdot \\ln(B)$. El resultado correcto es $\\ln(2) + ${a}$.`
      };
    },
    () => {
      const r = pickRand([2, 3, 4]);
      return {
        topic: 'limites',
        topicName: 'Límites y Continuidad',
        level: 'bachillerato',
        difficulty: 'media',
        title: `Evaluar $\\lim_{x \\to ${r}} \\frac{x^2 - ${r * r}}{x - ${r}}$`,
        steps: [
          `Sustituyendo $x = ${r}$ obtenemos la forma indeterminada $\\frac{0}{0}$.`,
          `Factorizamos el numerador: $x^2 - ${r * r} = (x - ${r})(x - ${r})$.`,
          `Cancelamos $(x - ${r})$ para $x \\neq ${r}$ y queda $\\lim_{x \\to ${r}} (x - ${r})$.`,
          `Evaluamos en $x = ${r}$ y concluimos que el límite vale $0$.`
        ],
        errorStepIndex: 1,
        explanation: `En el **Paso 2** la diferencia de cuadrados es $(x - ${r})(x + ${r})$, no $(x - ${r})^2$. Por eso el límite correcto es $${r} + ${r} = ${2 * r}$.`
      };
    },
    () => {
      const k = pickRand([2, 3, 5]);
      return {
        topic: 'calculo_diferencial',
        topicName: 'Cálculo Diferencial',
        level: 'bachillerato',
        difficulty: 'media',
        title: `Derivar $f(x) = \\sin(${k}x)$`,
        steps: [
          `Identificamos la función compuesta $f(x) = \\sin(u)$ con $u = ${k}x$.`,
          `Derivamos la función exterior: $\\cos(${k}x)$.`,
          `Omitimos multiplicar por $u'(x)$ y escribimos $f'(x) = \\cos(${k}x)$.`,
          `Evaluamos en $x = 0$: $f'(0) = 1$.`
        ],
        errorStepIndex: 2,
        explanation: `En el **Paso 3** faltó aplicar la regla de la cadena multiplicando por $u'(x) = ${k}$. La derivada correcta es $f'(x) = ${k}\\cos(${k}x)$.`
      };
    },
    () => {
      const a = pickRand([2, 3, 4]);
      return {
        topic: 'calculo_diferencial',
        topicName: 'Cálculo Diferencial',
        level: 'licenciatura',
        difficulty: 'media',
        title: `Derivar $f(x) = \\frac{x}{x + ${a}}$`,
        steps: [
          `Usamos $u = x$ y $v = x + ${a}$, con $u' = 1$ y $v' = 1$.`,
          `Aplicamos la regla del cociente como $\\frac{u'v + uv'}{v^2}$.`,
          `Sustituimos: $\\frac{1(x + ${a}) + x(1)}{(x + ${a})^2}$.`,
          `Simplificamos el numerador a $2x + ${a}$.`
        ],
        errorStepIndex: 1,
        explanation: `En el **Paso 2** la regla del cociente lleva signo menos en el numerador: $\\frac{u'v - uv'}{v^2}$, lo que da $\\frac{(x+${a}) - x}{(x+${a})^2} = \\frac{${a}}{(x+${a})^2}$.`
      };
    },
    () => {
      const n = pickRand([2, 3, 4]);
      return {
        topic: 'calculo_integral',
        topicName: 'Cálculo Integral y Aplicaciones',
        level: 'bachillerato',
        difficulty: 'sencilla',
        title: `Calcular $\\int x^{${n}}\\,dx$`,
        steps: [
          `Aplicamos la regla de la potencia para integrales indefinidas.`,
          `Sumamos $1$ al exponente: $n + 1 = ${n + 1}$.`,
          `Multiplicamos por $${n + 1}$ en lugar de dividir: $${n + 1}x^{${n + 1}} + C$.`,
          `Conservamos la constante de integración $C$.`
        ],
        errorStepIndex: 2,
        explanation: `En el **Paso 3** se multiplicó por $${n + 1}$ en vez de dividir entre $${n + 1}$. La primitiva correcta es $\\frac{x^{${n + 1}}}{${n + 1}} + C$.`
      };
    },
    () => {
      const a = pickRand([2, 3]);
      return {
        topic: 'trigonometria',
        topicName: 'Trigonometría Analítica',
        level: 'bachillerato',
        difficulty: 'media',
        title: `Simplificar $\\sin^2(\\theta) + \\cos^2(\\theta) + ${a}$`,
        steps: [
          `Recordamos la identidad pitagórica fundamental.`,
          `Sustituimos $\\sin^2(\\theta) + \\cos^2(\\theta) = 0$.`,
          `Sumamos la constante: $0 + ${a} = ${a}$.`,
          `Concluimos que la expresión vale $${a}$.`
        ],
        errorStepIndex: 1,
        explanation: `En el **Paso 2**, la identidad pitagórica es $\\sin^2(\\theta) + \\cos^2(\\theta) = 1$ (no $0$). El valor correcto es $1 + ${a} = ${1 + a}$.`
      };
    },
    () => {
      const a = pickRand([2, 3, 4]);
      const b = pickRand([1, 2, 5]);
      return {
        topic: 'algebra_lineal_edo',
        topicName: 'Álgebra Lineal, Vectores y EDO',
        level: 'licenciatura',
        difficulty: 'media',
        title: `Calcular $\\det\\begin{pmatrix} ${a} & ${b} \\\\ 1 & 3 \\end{pmatrix}$`,
        steps: [
          `Identificamos la matriz $2\\times 2$ con entradas $a=${a}, b=${b}, c=1, d=3$.`,
          `Calculamos la diagonal principal: $${a} \\cdot 3 = ${3 * a}$.`,
          `Sumamos la diagonal secundaria: $${3 * a} + (${b} \\cdot 1) = ${3 * a + b}$.`,
          `Reportamos el determinante igual a $${3 * a + b}$.`
        ],
        errorStepIndex: 2,
        explanation: `En el **Paso 3** la diagonal secundaria se **resta** ($ad - bc$), no se suma. El determinante correcto es $${3 * a} - ${b} = ${3 * a - b}$.`
      };
    },
    () => {
      const a = pickRand([3, 4, 5]);
      const b = pickRand([4, 6, 8]);
      return {
        topic: 'geometria_euclidiana',
        topicName: 'Geometría Euclidiana y Métrica',
        level: 'bachillerato',
        difficulty: 'sencilla',
        title: `Hallar la hipotenusa con catetos $a=${a}$ y $b=${b}$`,
        steps: [
          `Planteamos el Teorema de Pitágoras: $c^2 = a^2 + b^2$.`,
          `Elevamos al cuadrado: $c^2 = ${a * a} + ${b * b} = ${a * a + b * b}$.`,
          `Tomamos $c = a + b = ${a + b}$ en lugar de $\\sqrt{${a * a + b * b}}$.`,
          `Reportamos $c = ${a + b}$ unidades.`
        ],
        errorStepIndex: 2,
        explanation: `En el **Paso 3**, $\\sqrt{a^2 + b^2} \\neq a + b$. La hipotenusa correcta es $c = \\sqrt{${a * a + b * b}}$.`
      };
    }
  ];

  // 12+ procedimientos reales para "Ordena los Pasos"
  const ORDER_STEPS_TEMPLATES = [
    {
      topic: 'algebra',
      topicName: 'Álgebra Superior y Ecuaciones',
      level: 'bachillerato',
      difficulty: 'sencilla',
      title: 'Completar el cuadrado en $x^2 + 6x + 5 = 0$',
      steps: [
        'Aislar el término constante: $x^2 + 6x = -5$.',
        'Sumar $(\\frac{6}{2})^2 = 9$ en ambos miembros: $x^2 + 6x + 9 = 4$.',
        'Factorizar el trinomio cuadrado perfecto: $(x + 3)^2 = 4$.',
        'Extraer raíz cuadrada y despejar: $x = -3 \\pm 2$ ($x_1=-1, x_2=-5$).'
      ]
    },
    {
      topic: 'algebra',
      topicName: 'Álgebra Superior y Ecuaciones',
      level: 'bachillerato',
      difficulty: 'media',
      title: 'Racionalizar $\\frac{4}{\\sqrt{5} - 1}$',
      steps: [
        'Identificar el conjugado del denominador: $\\sqrt{5} + 1$.',
        'Multiplicar numerador y denominador por $\\frac{\\sqrt{5} + 1}{\\sqrt{5} + 1}$.',
        'Aplicar diferencia de cuadrados abajo: $(\\sqrt{5})^2 - 1^2 = 4$.',
        'Simplificar el factor $4$ para obtener $\\sqrt{5} + 1$.'
      ]
    },
    {
      topic: 'limites',
      topicName: 'Límites y Continuidad',
      level: 'bachillerato',
      difficulty: 'media',
      title: 'Evaluar $\\lim_{x \\to 4} \\frac{\\sqrt{x} - 2}{x - 4}$',
      steps: [
        'Verificar que al sustituir $x = 4$ resulta la indeterminación $\\frac{0}{0}$.',
        'Multiplicar por el conjugado $\\frac{\\sqrt{x} + 2}{\\sqrt{x} + 2}$.',
        'Simplificar el numerador a $(x - 4)$ y cancelar con el denominador.',
        'Evaluar $\\lim_{x \\to 4} \\frac{1}{\\sqrt{x} + 2} = \\frac{1}{4}$.'
      ]
    },
    {
      topic: 'calculo_diferencial',
      topicName: 'Cálculo Diferencial',
      level: 'bachillerato',
      difficulty: 'media',
      title: 'Hallar la recta tangente a $f(x) = x^2$ en $x = 3$',
      steps: [
        'Calcular la ordenada del punto de tangencia: $f(3) = 9$.',
        'Obtener la función derivada: $f\'(x) = 2x$.',
        'Evaluar la pendiente en $x = 3$: $m = f\'(3) = 6$.',
        'Sustituir en punto-pendiente: $y - 9 = 6(x - 3) \\Rightarrow y = 6x - 9$.'
      ]
    },
    {
      topic: 'calculo_diferencial',
      topicName: 'Cálculo Diferencial',
      level: 'licenciatura',
      difficulty: 'media',
      title: 'Derivación implícita de $x^2 + y^2 = 25$',
      steps: [
        'Derivar cada término respecto a $x$: $2x + 2y\\frac{dy}{dx} = 0$.',
        'Aislar el término que contiene $\\frac{dy}{dx}$: $2y\\frac{dy}{dx} = -2x$.',
        'Dividir ambos miembros entre $2y$ (para $y \\neq 0$).',
        'Simplificar para obtener $\\frac{dy}{dx} = -\\frac{x}{y}$.'
      ]
    },
    {
      topic: 'calculo_integral',
      topicName: 'Cálculo Integral y Aplicaciones',
      level: 'bachillerato',
      difficulty: 'media',
      title: 'Integrar por sustitución $\\int 2x\\cos(x^2)\\,dx$',
      steps: [
        'Elegir el cambio de variable $u = x^2$.',
        'Calcular el diferencial: $du = 2x\\,dx$.',
        'Reescribir la integral en términos de $u$: $\\int \\cos(u)\\,du$.',
        'Integrar y regresar a $x$: $\\sin(x^2) + C$.'
      ]
    },
    {
      topic: 'calculo_integral',
      topicName: 'Cálculo Integral y Aplicaciones',
      level: 'licenciatura',
      difficulty: 'alta',
      title: 'Integración por partes en $\\int x e^x\\,dx$',
      steps: [
        'Asignar $u = x$ y $dv = e^x\\,dx$.',
        'Calcular $du = dx$ y $v = \\int e^x\\,dx = e^x$.',
        'Aplicar la fórmula $uv - \\int v\\,du = x e^x - \\int e^x\\,dx$.',
        'Evaluar la integral restante: $x e^x - e^x + C$.'
      ]
    },
    {
      topic: 'calculo_integral',
      topicName: 'Cálculo Integral y Aplicaciones',
      level: 'bachillerato',
      difficulty: 'sencilla',
      title: 'Calcular $\\int_1^3 2x\\,dx$ por el Teorema Fundamental',
      steps: [
        'Encontrar una antiderivada de $2x$: $F(x) = x^2$.',
        'Evaluar $F$ en el límite superior: $F(3) = 9$.',
        'Evaluar $F$ en el límite inferior: $F(1) = 1$.',
        'Restar $F(3) - F(1) = 9 - 1 = 8$.'
      ]
    },
    {
      topic: 'algebra_lineal_edo',
      topicName: 'Álgebra Lineal, Vectores y EDO',
      level: 'licenciatura',
      difficulty: 'media',
      title: 'Resolver sistema $2\\times 2$ por Gauss-Jordan',
      steps: [
        'Escribir la matriz aumentada $[A \\mid b]$ del sistema.',
        'Dividir la fila 1 entre su pivote para obtener $1$ principal.',
        'Hacer cero la entrada debajo del pivote mediante operación elemental de fila.',
        'Eliminar arriba del segundo pivote y leer la solución directa $(x, y)$.'
      ]
    },
    {
      topic: 'trigonometria',
      topicName: 'Trigonometría Analítica',
      level: 'bachillerato',
      difficulty: 'media',
      title: 'Demostrar $\\tan(\\theta) + \\cot(\\theta) = \\sec(\\theta)\\csc(\\theta)$',
      steps: [
        'Expresar en senos y cosenos: $\\frac{\\sin\\theta}{\\cos\\theta} + \\frac{\\cos\\theta}{\\sin\\theta}$.',
        'Sumar fracciones con denominador común: $\\frac{\\sin^2\\theta + \\cos^2\\theta}{\\cos\\theta\\sin\\theta}$.',
        'Aplicar la identidad pitagórica $\\sin^2\\theta + \\cos^2\\theta = 1$.',
        'Separar como $\\frac{1}{\\cos\\theta}\\cdot\\frac{1}{\\sin\\theta} = \\sec(\\theta)\\csc(\\theta)$.'
      ]
    },
    {
      topic: 'geometria_analitica',
      topicName: 'Geometría Analítica y Cónicas',
      level: 'bachillerato',
      difficulty: 'media',
      title: 'Pasar $x^2 + y^2 - 4x + 6y - 3 = 0$ a forma ordinaria',
      steps: [
        'Agrupar términos en $x$ e $y$ y pasar el $-3$ al lado derecho.',
        'Completar cuadrados sumando $4$ y $9$ en ambos lados.',
        'Factorizar como $(x - 2)^2 + (y + 3)^2 = 16$.',
        'Identificar centro $C(2, -3)$ y radio $r = \\sqrt{16} = 4$.'
      ]
    },
    {
      topic: 'probabilidad_estadistica',
      topicName: 'Probabilidad y Estadística',
      level: 'bachillerato',
      difficulty: 'media',
      title: 'Aplicar el Teorema de Bayes para $P(A \\mid B)$',
      steps: [
        'Identificar las probabilidades previas $P(A)$ y $P(A^c)$.',
        'Multiplicar cada previa por su verosimilitud $P(B \\mid A)$ y $P(B \\mid A^c)$.',
        'Calcular la probabilidad total $P(B) = P(B \\mid A)P(A) + P(B \\mid A^c)P(A^c)$.',
        'Dividir $P(B \\mid A)P(A)$ entre $P(B)$ para obtener $P(A \\mid B)$.'
      ]
    }
  ];

  function generateFindErrorQuestions(count = 10, level = 'all', topicIds = null) {
    const allowedTopics = Array.isArray(topicIds) && topicIds.length ? new Set(topicIds) : null;
    let pool = FIND_ERROR_TEMPLATES.map((fn) => fn());
    if (allowedTopics) {
      const filtered = pool.filter((item) => allowedTopics.has(item.topic));
      if (filtered.length) pool = filtered;
    }
    if (level && level !== 'all') {
      const byLvl = pool.filter((item) => item.level === level);
      if (byLvl.length) pool = byLvl;
    }

    const out = [];
    for (let i = 0; i < count; i++) {
      const tplFn = FIND_ERROR_TEMPLATES[i % FIND_ERROR_TEMPLATES.length];
      let item = tplFn();
      if (allowedTopics) {
        const matchList = FIND_ERROR_TEMPLATES.map((f) => f()).filter((x) => allowedTopics.has(x.topic));
        if (matchList.length) item = matchList[i % matchList.length];
      }
      const stepsHtml = item.steps
        .map((st, idx) => `Paso ${idx + 1}: ${st}`)
        .join('\n\n');
      out.push({
        questionType: 'find_error',
        topic: item.topic,
        topicName: item.topicName,
        level: item.level,
        difficulty: item.difficulty,
        calculator: 'none',
        steps: item.steps.slice(),
        errorStepIndex: item.errorStepIndex,
        question: `**Detecta el error** en el procedimiento para ${item.title}:\n\n${stepsHtml}`,
        options: item.steps.map((_, idx) => `Error en el Paso ${idx + 1}`),
        correctIndex: item.errorStepIndex,
        explanation: item.explanation
      });
    }
    return shuffleArr(out).slice(0, count);
  }

  function guaranteeShuffledOrder(orderedSteps) {
    let shuffled = shuffleArr(orderedSteps);
    let guard = 0;
    while (
      shuffled.every((s, idx) => s.id === orderedSteps[idx].id) &&
      guard < 10
    ) {
      shuffled = shuffleArr(orderedSteps);
      guard++;
    }
    if (shuffled.every((s, idx) => s.id === orderedSteps[idx].id) && shuffled.length >= 2) {
      [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
    }
    return shuffled;
  }

  function generateOrderStepsQuestions(count = 10, level = 'all', topicIds = null) {
    const allowedTopics = Array.isArray(topicIds) && topicIds.length ? new Set(topicIds) : null;
    let pool = ORDER_STEPS_TEMPLATES.slice();
    if (allowedTopics) {
      const filtered = pool.filter((item) => allowedTopics.has(item.topic));
      if (filtered.length) pool = filtered;
    }
    if (level && level !== 'all') {
      const byLvl = pool.filter((item) => item.level === level);
      if (byLvl.length) pool = byLvl;
    }
    pool = shuffleArr(pool);

    const out = [];
    for (let i = 0; i < count; i++) {
      const tpl = pool[i % pool.length];
      const orderedSteps = tpl.steps.map((text, idx) => ({ id: `s${idx}`, text }));
      const shuffledSteps = guaranteeShuffledOrder(orderedSteps);
      out.push({
        questionType: 'order_steps',
        topic: tpl.topic,
        topicName: tpl.topicName,
        level: tpl.level,
        difficulty: tpl.difficulty,
        calculator: 'none',
        orderedSteps,
        shuffledSteps,
        userOrder: shuffledSteps.map((s) => s.id),
        question: `**Ordena los 4 pasos** en la secuencia lógica correcta para: ${tpl.title}`,
        options: tpl.steps.slice(),
        correctIndex: 0,
        explanation: tpl.steps.map((s, idx) => `**${idx + 1}.** ${s}`).join('\n\n')
      });
    }
    return out;
  }

  function evaluateOrder(userOrderIds, q) {
    if (!q || !Array.isArray(q.orderedSteps) || !Array.isArray(userOrderIds)) return false;
    if (userOrderIds.length !== q.orderedSteps.length) return false;
    return q.orderedSteps.every((step, idx) => userOrderIds[idx] === step.id);
  }

  function buildGhostCheckpoints(questions) {
    let cumSec = 0;
    let cumCorrect = 0;
    return (questions || []).map((q, idx) => {
      cumSec += Math.max(1, Number(q && q.timeSpentSeconds) || 0);
      if (q && q.isCorrect) cumCorrect += 1;
      return { q: idx + 1, cumSec, cumCorrect };
    });
  }

  function buildDefaultReferenceGhost(count = 10, targetSecPerQ = 45) {
    const safeCount = Math.max(1, Number(count) || 10);
    const checkpoints = [];
    for (let i = 1; i <= safeCount; i++) {
      checkpoints.push({
        q: i,
        cumSec: i * targetSecPerQ,
        cumCorrect: Math.round(i * 0.8)
      });
    }
    return {
      label: `Fantasma Estándar (80% · ${targetSecPerQ}s/preg)`,
      percentage: 80,
      elapsedSeconds: safeCount * targetSecPerQ,
      checkpoints
    };
  }

  function compareWithGhost(exam, currentIndex, elapsedSec, isSimulacro) {
    if (!exam || !exam.ghostTarget || !Array.isArray(exam.ghostTarget.checkpoints)) return null;
    const cps = exam.ghostTarget.checkpoints;
    const cp = cps[Math.min(Math.max(0, currentIndex), cps.length - 1)];
    if (!cp) return null;
    const timeDeltaSec = Math.round((Number(elapsedSec) || 0) - (Number(cp.cumSec) || 0));
    const userCorrect = (exam.questions || []).slice(0, currentIndex + 1).filter((q) => q && q.isCorrect).length;
    return {
      label: exam.ghostTarget.label || 'Tu mejor marca',
      targetPct: exam.ghostTarget.percentage || 0,
      targetTotalSec: exam.ghostTarget.elapsedSeconds || 0,
      ghostCumSec: cp.cumSec,
      timeDeltaSec,
      aheadInTime: timeDeltaSec <= 0,
      scoreDelta: isSimulacro ? null : (userCorrect - (cp.cumCorrect || 0))
    };
  }

  ns.PrepMatModes = {
    extractExpectedAnswer,
    isOpenCompatible,
    evaluateOpenAnswer,
    generateFindErrorQuestions,
    generateOrderStepsQuestions,
    evaluateOrder,
    buildGhostCheckpoints,
    buildDefaultReferenceGhost,
    compareWithGhost
  };
})(window.MatInteractiva = window.MatInteractiva || {});
