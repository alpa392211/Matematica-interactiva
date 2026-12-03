/* ==========================================================================
   MATETIC - Tema Autónomo: Funciones — Funciones Exponenciales y Logarítmicas
   Archivo: js/data/topics/func-2.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('funciones', {
  "id": "func-2",
  "title": "Funciones Exponenciales y Logarítmicas",
  "summary": "El número de Euler e, propiedades de los logaritmos naturales para derivación e integración y ecuaciones exponenciales.",
  "graphPreset": "exp(x)",
  "interactiveGraph": {
    "mode": "general",
    "title": "Simetría entre la Exponencial eˣ y el Logaritmo Natural ln(x)",
    "description": "Compara el crecimiento acelerado de $e^x$ (siempre positiva) con el crecimiento lento de $\\ln(x)$ definida para $x > 0$.",
    "fnExpr": "exp(x)",
    "initialX0": 1,
    "presets": [
      {
        "label": "Exponencial $f(x) = e^x$",
        "expr": "exp(x)",
        "x0": 1
      },
      {
        "label": "Logaritmo $f(x) = \\ln(x)$",
        "expr": "ln(x)",
        "x0": 2.718
      }
    ]
  },
  "theory": {
    "intro": [
      "Las funciones **exponencial natural** $f(x) = e^x$ y **logaritmo natural** $g(x) = \\ln(x)$ son funciones inversas entre sí y desempeñan un papel central en el Cálculo: $e^x$ es invariante frente a la derivación, y las leyes de los logaritmos permiten simplificar productos, cocientes y potencias complejas antes de derivar (**derivación logarítmica**).",
      "La base $e \\approx 2.7182818\\dots$ se define mediante el límite fundamental $\\lim_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^x = e$."
    ],
    "prerequisites": [
      "Leyes de los exponentes reales: $a^{x+y} = a^x \\cdot a^y$.",
      "Concepto de función inversa."
    ],
    "detailedExplanation": [
      "Por ser inversas mutuas, para todo $x \\in \\mathbb{R}$ se cumple $\\ln(e^x) = x$, y para todo $x > 0$ se cumple $e^{\\ln(x)} = x$. Mientras el dominio de $e^x$ es todo $\\mathbb{R}$ y su rango es $(0, +\\infty)$, el dominio de $\\ln(x)$ es estrictamente $(0, +\\infty)$ y presenta una asíntota vertical en $x = 0$.",
      "Las tres **leyes de los logaritmos** transforman multiplicaciones en sumas, divisiones en restas y exponentes en coeficientes multiplicativos."
    ],
    "concepts": [
      {
        "title": "1. Identidades de Cancelación e y ln",
        "body": "$\\ln(e^x) = x$, $e^{\\ln(x)} = x$ (para $x > 0$), $\\ln(1) = 0$ y $\\ln(e) = 1$.",
        "simple": "Cuando ves $e^{\\ln(\\dots)}$ o $\\ln(e^{\\dots})$, las dos funciones se anulan mutuamente y queda solo lo de adentro."
      },
      {
        "title": "2. Expansión Logarítmica",
        "body": "$\\ln(A \\cdot B) = \\ln(A) + \\ln(B)$, $\\ln\\left(\\frac{A}{B}\\right) = \\ln(A) - \\ln(B)$ y $\\ln(A^k) = k\\,\\ln(A)$.",
        "simple": "Expandir un logaritmo separa un producto en suma y baja cualquier exponente multiplicando afuera."
      }
    ],
    "formulas": [
      {
        "label": "Propiedades de Logaritmos y Cambio de Base",
        "expr": "\\ln(A \\cdot B) = \\ln(A) + \\ln(B) \\quad ; \\quad \\ln\\left(\\frac{A}{B}\\right) = \\ln(A) - \\ln(B) \\quad ; \\quad \\ln(A^k) = k\\,\\ln(A)",
        "note": "Restricción de dominio: Los argumentos A y B deben ser estrictamente positivos (A > 0, B > 0).",
        "simple": "Producto adentro $\\to$ suma afuera; división adentro $\\to$ resta afuera; exponente adentro $\\to$ coeficiente multiplicando adelante."
      }
    ],
    "theorems": [
      {
        "badge": "Propiedad Logarítmica",
        "title": "Deducción de ln(A·B) = ln(A) + ln(B) y Fórmula de Cambio de Base",
        "hypothesis": "Sean $A > 0$, $B > 0$ reales positivos, y $b > 0$ con $b \\neq 1$.",
        "statement": "$\\ln(A \\cdot B) = \\ln(A) + \\ln(B)$ y $\\log_b(A) = \\frac{\\ln(A)}{\\ln(b)}$.",
        "proofSteps": [
          "Sean $u = \\ln(A)$ y $v = \\ln(B)$, lo cual equivale por definición inversa a $A = e^u$ y $B = e^v$.",
          "Multiplicando ambas igualdades: $A \\cdot B = e^u \\cdot e^v = e^{u + v}$. Aplicando $\\ln$ en ambos lados obtenemos $\\ln(A \\cdot B) = u + v = \\ln(A) + \\ln(B)$.",
          "Para el cambio de base: sea $y = \\log_b(A) \\iff b^y = A$. Aplicando $\\ln$ a ambos miembros: $y\\ln(b) = \\ln(A) \\implies \\log_b(A) = \\frac{\\ln(A)}{\\ln(b)}$ (con $\\ln(b) \\neq 0$ pues $b \\neq 1$). $\\blacksquare$"
        ],
        "simple": "Sumar dos potencias equivale a multiplicar bases iguales ($e^a \\cdot e^b = e^{a+b}$); visto al revés, el logaritmo de un producto tiene que ser la suma de logaritmos."
      }
    ],
    "simpleIntro": "Las funciones exponenciales crecen o decrecen multiplicándose a toda velocidad (como intereses o radiación), y los logaritmos son exactamente su botón de \"reversa\" para despejar incógnitas atrapadas en un exponente.",
    "simplePrereqs": "Recuerda qué significa $a^k = b$ y que $\\log_a(b)$ responde la pregunta \"¿a qué potencia elevo $a$ para obtener $b$?\".",
    "detailedSimple": [
      "Como $e^x$ y $\\ln(x)$ son operaciones contrarias exactas, una borra a la otra dejando libre el exponente o el argumento.",
      "Los logaritmos convierten tareas pesadas (multiplicar, dividir, elevar potencias) en tareas mucho más simples (sumar, restar, multiplicar por delante)."
    ]
  },
  "methods": [
    {
      "id": "bases-iguales",
      "badge": "Forma 1 · Bases iguales",
      "title": "Reescribir ambos lados con la misma base ($2^k, 3^k, 5^k$)",
      "when": "El camino más rápido cuando ambos lados son potencias limpias de un mismo número.",
      "idea": "Si $b^A = b^B$ (con $b>0, b\\neq 1$), entonces obligatoriamente $A = B$ sin necesitar logaritmos.",
      "simple": "Si logras disfrazar los dos lados con la misma base abajo, puedes ignorar las bases y resolver solo los exponentes de arriba.",
      "steps": [
        "Descompón el número grande en potencia de la misma base.",
        "Iguala los exponentes directamente.",
        "Resuelve la ecuación ordinaria resultante."
      ],
      "miniExample": "$2^{3x-1} = 32 \\implies 2^{3x-1} = 2^5 \\implies 3x - 1 = 5 \\implies x = 2$.",
      "moreExamples": [
        {
          "title": "Ecuación exponencial en base 3",
          "problem": "Resuelve $9^{x - 1} = 27^x$.",
          "steps": [
            "Convierte a base $3$: $(3^2)^{x - 1} = (3^3)^x \\Rightarrow 3^{2x - 2} = 3^{3x}$.",
            "Iguala exponentes: $2x - 2 = 3x \\Rightarrow x = -2$."
          ],
          "result": "$x = -2$"
        },
        {
          "title": "Exponencial con fracción en el lado derecho",
          "problem": "Resuelve $4^{x + 2} = \\frac{1}{8}$.",
          "steps": [
            "Reescribe en base $2$: $(2^2)^{x + 2} = 2^{-3} \\Rightarrow 2^{2x + 4} = 2^{-3}$.",
            "Iguala exponentes: $2x + 4 = -3 \\Rightarrow x = -\\frac{7}{2}$."
          ],
          "result": "$x = -\\frac{7}{2}$"
        }
      ],
      "tags": [
        "funciones",
        "exponenciales"
      ]
    },
    {
      "id": "aplicar-ln",
      "badge": "Forma 2 · Aplicar ln a ambos lados",
      "title": "Bajar exponentes usando $\\ln(A^k) = k\\ln(A)$",
      "when": "Universal: sirve incluso cuando las bases NO coinciden (como $2^x = 7$ o $e^{-0.05t} = 0.5$).",
      "idea": "Toma $\\ln$ en ambos lados, usa la propiedad de exponentes para bajar la variable del techo y despeja.",
      "simple": "El logaritmo es la única herramienta que logra bajar una $x$ que está atrapada arriba como exponente.",
      "steps": [
        "Aísla primero la expresión exponencial ($a^{f(x)} = k$, verificando $k > 0$).",
        "Aplica $\\ln$ en ambos lados: $f(x)\\ln(a) = \\ln(k)$.",
        "Despeja $x = \\frac{\\ln(k)}{\\ln(a)}$ (en base $e$, $\\ln(e)=1$ directo)."
      ],
      "miniExample": "$3^x = 10 \\implies x\\ln(3) = \\ln(10) \\implies x = \\frac{\\ln(10)}{\\ln(3)} \\approx 2.0959$.",
      "moreExamples": [
        {
          "title": "Bases sin potencia común (5 y 12)",
          "problem": "Resuelve $5^{2x - 1} = 12$.",
          "steps": [
            "Aplica logaritmo natural: $(2x - 1)\\ln 5 = \\ln 12$.",
            "Despeja $x = \\frac{\\ln 12 / \\ln 5 + 1}{2} \\approx 1.272$."
          ],
          "result": "$x = \\frac{1}{2}\\left(\\frac{\\ln 12}{\\ln 5} + 1\\right) \\approx 1.272$"
        },
        {
          "title": "Tiempo de duplicación exponencial",
          "problem": "Resuelve $e^{0.05t} = 2$ para hallar $t$.",
          "steps": [
            "Toma $\\ln$ en ambos lados: $0.05t = \\ln 2$.",
            "Divide: $t = \\frac{\\ln 2}{0.05} = 20\\ln 2 \\approx 13.86$."
          ],
          "result": "$t = 20\\ln 2 \\approx 13.86$"
        }
      ],
      "tags": [
        "funciones",
        "logaritmos",
        "exponenciales"
      ]
    },
    {
      "id": "ecuaciones-logaritmicas",
      "badge": "Forma 3 · Ecuaciones logarítmicas (2 caminos)",
      "title": "Juntar en un solo $\\ln$ y usar $A = B$ vs. aplicar base exponencial $e^{(\\cdot)}$",
      "when": "Para ecuaciones con sumas o restas de logaritmos como $\\ln(x)+\\ln(x-3)=\\ln(10)$.",
      "idea": "Combina los logaritmos en uno solo usando leyes; luego iguala argumentos (si ambos lados tienen $\\ln$) o exponencia ambos lados, y SIEMPRE verifica dominio.",
      "simple": "Juntas todos los $\\ln$ en uno solo, quitas el $\\ln$ y nunca olvides probar tus respuestas para tachar las que produzcan negativos dentro de un $\\ln$.",
      "steps": [
        "Usa suma $\\to$ producto o resta $\\to$ cociente para dejar un solo $\\ln$.",
        "Elimina el $\\ln$ igualando argumentos o elevando $e$ a ambos lados.",
        "Descarta cualquier raíz que haga cero o negativo algún logaritmo original."
      ],
      "miniExample": "Con $x=5$ y $x=-2$, descartamos $-2$ porque $\\ln(-2)$ no existe en $\\mathbb{R}$.",
      "moreExamples": [
        {
          "title": "Juntar logaritmos y elevar con base $e$",
          "problem": "Resuelve $\\ln(x) + \\ln(x - 2) = \\ln(8)$.",
          "steps": [
            "Combina en un solo logaritmo: $\\ln(x(x - 2)) = \\ln(8) \\Rightarrow x^2 - 2x - 8 = 0$.",
            "Factoriza $(x - 4)(x + 2) = 0$; descarta $x = -2$ por dominio ($x > 2$)."
          ],
          "result": "$x = 4$"
        },
        {
          "title": "Aplicar exponencial para despejar argumento",
          "problem": "Resuelve $\\log_2(3x + 1) = 4$.",
          "steps": [
            "Convierte a forma exponencial con base $2$: $3x + 1 = 2^4 = 16$.",
            "Despeja $3x = 15 \\Rightarrow x = 5$ (cumple $3(5)+1 > 0$)."
          ],
          "result": "$x = 5$"
        }
      ],
      "tags": [
        "funciones",
        "logaritmos"
      ]
    },
    {
      "id": "cambio-base-logaritmico",
      "badge": "Forma 4 · Cambio de base",
      "title": "Fórmula de cambio de base logarítmico ($\\log_b a = \\frac{\\ln a}{\\ln b}$)",
      "when": "Para evaluar logaritmos en bases distintas de $10$ y $e$, simplificar productos encadenados o derivar $\\log_b(x)$.",
      "idea": "Cualquier logaritmo se expresa como cociente de logaritmos naturales: $\\log_b(a) = \\frac{\\ln a}{\\ln b} = \\frac{\\log_{10} a}{\\log_{10} b}$.",
      "simple": "Es «logaritmo del número de arriba entre logaritmo de la base de abajo». Así puedes calcular cualquier base en cualquier calculadora.",
      "steps": [
        "Reescribe $\\log_b(a)$ como $\\frac{\\ln a}{\\ln b}$ (o lleva ambos a una base común cómoda como $2$ o $3$).",
        "Aplica propiedades de logaritmos para cancelar factores repetidos.",
        "Evalúa numéricamente o deja la expresión exacta simplificada."
      ],
      "miniExample": "$\\log_4(8) = \\frac{\\log_2(8)}{\\log_2(4)} = \\frac{3}{2}$, y $\\log_2(3)\\cdot\\log_3(8) = \\frac{\\ln 3}{\\ln 2}\\cdot\\frac{\\ln 8}{\\ln 3} = \\log_2(8) = 3$.",
      "moreExamples": [
        {
          "title": "Producto telescópico de logaritmos",
          "problem": "Simplifica $\\log_2(5) \\cdot \\log_5(7) \\cdot \\log_7(16)$.",
          "steps": [
            "Pasamos todo a $\\ln$: $\\frac{\\ln 5}{\\ln 2} \\cdot \\frac{\\ln 7}{\\ln 5} \\cdot \\frac{\\ln 16}{\\ln 7}$.",
            "Cancelamos $\\ln 5$ y $\\ln 7$: queda $\\frac{\\ln 16}{\\ln 2} = \\log_2(16) = 4$."
          ],
          "result": "$4$"
        },
        {
          "title": "Ecuación con bases distintas",
          "problem": "Resuelve $\\log_2(x) + \\log_4(x) = 6$.",
          "steps": [
            "Cambiamos $\\log_4(x) = \\frac{\\log_2(x)}{\\log_2(4)} = \\frac{1}{2}\\log_2(x)$.",
            "Sumamos: $\\frac{3}{2}\\log_2(x) = 6 \\implies \\log_2(x) = 4 \\implies x = 16$."
          ],
          "result": "$x = 16$"
        }
      ],
      "tags": [
        "funciones",
        "logaritmos",
        "cambio-base"
      ]
    },
    {
      "id": "exponenciales-sustitucion-u",
      "badge": "Forma 5 · Sustitución u = bˣ",
      "title": "Ecuaciones exponenciales por sustitución ($u = 2^x$ o $u = e^x$)",
      "when": "Cuando aparecen términos como $4^x - 5\\cdot 2^x + 4 = 0$ o $e^{2x} - 3e^x + 2 = 0$ (forma cuadrática oculta).",
      "idea": "Usa $b^{2x} = (b^x)^2$, define $u = b^x > 0$, resuelve la cuadrática en $u$ y descarta cualquier raíz $u \\le 0$.",
      "simple": "Disfrazas a $2^x$ (o $e^x$) con la letra $u$: la ecuación se vuelve una cuadrática común y al final regresas a $x$ con logaritmo.",
      "steps": [
        "Reescribe potencias como $4^x = (2^x)^2$ o $e^{2x} = (e^x)^2$ y define $u = b^x$.",
        "Resuelve la ecuación polinómica resultante para $u$ y conserva solo soluciones con $u > 0$.",
        "Despeja $x$ de $b^x = u$ usando bases iguales o $x = \\ln(u)/\\ln(b)$."
      ],
      "miniExample": "$e^{2x} - 5e^x + 6 = 0 \\xrightarrow{u = e^x} u^2 - 5u + 6 = 0 \\Rightarrow u = 2, 3 \\Rightarrow x = \\ln 2$ o $x = \\ln 3$.",
      "moreExamples": [
        {
          "title": "Ecuación con base $2$ y descarte de $u < 0$",
          "problem": "Resuelve $4^x - 2^x - 12 = 0$.",
          "steps": [
            "Con $u = 2^x > 0$: $u^2 - u - 12 = 0 \\implies (u - 4)(u + 3) = 0$.",
            "Descartamos $u = -3$ (imposible para $2^x > 0$). Con $2^x = 4$ obtenemos $x = 2$."
          ],
          "result": "$x = 2$"
        },
        {
          "title": "Ecuación con exponente negativo",
          "problem": "Resuelve $e^x + 2e^{-x} = 3$.",
          "steps": [
            "Multiplicamos por $e^x$: $e^{2x} - 3e^x + 2 = 0$. Con $u = e^x$: $(u - 1)(u - 2) = 0$.",
            "De $e^x = 1$ sale $x = 0$; de $e^x = 2$ sale $x = \\ln(2)$."
          ],
          "result": "$x = 0$ o $x = \\ln(2)$"
        }
      ],
      "tags": [
        "funciones",
        "exponenciales",
        "sustitucion"
      ]
    }
  ],
  "examples": [
    {
      "title": "Resolución de ecuación exponencial y logarítmica",
      "problem": "Resuelve la ecuación exponencial: $$2^{3x - 1} = 32$$",
      "steps": [
        {
          "title": "Expresar ambos miembros como potencias de base 2",
          "math": "32 = 2^5 \\Rightarrow 2^{3x - 1} = 2^5",
          "reason": "Como la función exponencial es inyectiva, bases iguales implican exponentes iguales."
        },
        {
          "title": "Igualar exponentes y despejar x",
          "math": "3x - 1 = 5 \\Rightarrow 3x = 6 \\Rightarrow x = 2",
          "reason": "Sustituyendo x = 2 se comprueba 2⁵ = 32."
        }
      ],
      "simple": "Como $32$ es exactamente $2^5$, igualamos exponentes ($3x-1 = 5$) y despejamos en un paso.",
      "alternativeMethods": [
        {
          "methodId": "aplicar-ln",
          "badge": "Método 2 · Logaritmo natural general",
          "title": "Aplicar $\\ln$ cuando no reconoces la potencia exacta",
          "when": "Funciona igualmente si el lado derecho fuera $20$ o $32$.",
          "steps": [
            "Aplica $\\ln$ a ambos lados: $\\ln(2^{3x-1}) = \\ln(32)$.",
            "Baja el exponente: $(3x - 1)\\ln(2) = \\ln(32) \\implies 3x - 1 = \\frac{\\ln(32)}{\\ln(2)} = 5$.",
            "Despeja $3x = 6 \\implies x = 2$."
          ],
          "result": "$x = 2$",
          "simple": "Aplicar $\\ln$ siempre te da el camino seguro incluso cuando no sabes de memoria qué potencia de $2$ es $32$."
        }
      ],
      "methodId": "bases-iguales"
    },
    {
      "title": "Ecuación logarítmica con verificación obligatoria de dominio",
      "problem": "Resuelve en $\\mathbb{R}$: $$\\ln(x) + \\ln(x - 3) = \\ln(10)$$",
      "steps": [
        {
          "title": "Establecer el dominio válido y contraer el lado izquierdo en un producto",
          "math": "x > 0 \\text{ y } x - 3 > 0 \\implies x > 3 \\quad ; \\quad \\ln(x(x - 3)) = \\ln(10)",
          "reason": "Solo son aceptables soluciones mayores que 3 para no evaluar logaritmos de números ≤ 0."
        },
        {
          "title": "Igualar argumentos, resolver la cuadrática y filtrar por dominio",
          "math": "x^2 - 3x = 10 \\implies (x - 5)(x + 2) = 0 \\implies x = 5 \\; (\\text{se descarta } x = -2)",
          "reason": "Comprobamos x = 5: ln(5) + ln(2) = ln(10). La raíz x = -2 es extraña al dominio."
        }
      ],
      "graphPayload": {
        "kind": "function",
        "expr": "ln(x) + ln(x - 3) - ln(10)",
        "tangentX": 5
      },
      "simple": "Sumar logaritmos se vuelve multiplicar adentro: $\\ln(x(x-3)) = \\ln(10)$. Quitamos $\\ln$, resolvemos la cuadrática ($x=5, x=-2$) y tachamos $-2$ porque los logaritmos exigen números positivos.",
      "alternativeMethods": [
        {
          "methodId": "bases-iguales",
          "badge": "Método 2 · Exponenciación con e^(...)",
          "title": "Elevar $e$ a cada miembro aplicando $e^{\\ln(A)} = A$",
          "when": "Útil cuando el lado derecho es un número suelto (sin $\\ln$).",
          "steps": [
            "Reúne la izquierda: $\\ln(x^2 - 3x) = \\ln(10)$.",
            "Eleva $e$ a ambos lados: $e^{\\ln(x^2 - 3x)} = e^{\\ln(10)} \\implies x^2 - 3x = 10$.",
            "Factoriza $(x-5)(x+2)=0$ y exige $x > 3$ por el dominio de $\\ln(x-3)$, quedando únicamente $x = 5$."
          ],
          "result": "$x = 5$",
          "simple": "Poner una $e$ gigante como base debajo de ambos lados borra el $\\ln$ al instante."
        }
      ],
      "methodId": "ecuaciones-logaritmicas"
    },
    {
      "title": "Modelado de decaimiento exponencial y cálculo del tiempo de vida media",
      "problem": "La masa de un isótopo sigue la ley $M(t) = 80\\,e^{-0.05t}$ gramos ($t$ en días). Determina analíticamente el instante $t_{1/2}$ en que se reduce a la mitad ($40\\text{ g}$) y la fracción restante tras $40$ días.",
      "steps": [
        {
          "title": "Igualar M(t) a la mitad de la masa inicial y aplicar logaritmo natural",
          "math": "40 = 80\\,e^{-0.05t} \\implies e^{-0.05t} = \\frac{1}{2} \\implies -0.05t = \\ln\\left(\\frac{1}{2}\\right) = -\\ln(2)",
          "reason": "La función ln(u) invierte exactamente a la exponencial natural e^u."
        },
        {
          "title": "Despejar t₁/₂ y evaluar M(40)",
          "math": "t_{1/2} = \\frac{\\ln(2)}{0.05} = 20\\ln(2) \\approx 13.86\\text{ días} \\quad ; \\quad M(40) = 80\\,e^{-2} \\approx 10.83\\text{ g}",
          "reason": "La tasa instantánea de cambio es proporcional a la masa presente: M'(t) = -0.05·M(t)."
        }
      ],
      "graphPayload": {
        "kind": "derivative",
        "expr": "80*exp(-0.05*x)",
        "tangentX": 13.8629,
        "showDerivative": true
      },
      "simple": "Para vida media igualamos la masa al 50% ($40 = 80 e^{-0.05t}$), dividimos entre $80$ quedando $0.5 = e^{-0.05t}$ y aplicamos $\\ln$ para despejar el tiempo $t$.",
      "alternativeMethods": [
        {
          "methodId": "aplicar-ln",
          "badge": "Método 2 · Fórmula directa t₁/₂ = ln(2)/k",
          "title": "Uso directo de la constante de semivida sin recalcular masa inicial",
          "when": "La vida media nunca depende de cuántos gramos iniciales había ($80\\text{ g}$, $5\\text{ g}$ o $1\\text{ ton}$).",
          "steps": [
            "Para cualquier decaimiento $M_0 e^{-kt}$, la mitad cumple $e^{-k t_{1/2}} = \\frac{1}{2} \\implies k\\,t_{1/2} = \\ln(2)$.",
            "Sustituye directo $k = 0.05$: $t_{1/2} = \\frac{\\ln(2)}{0.05} \\approx \\frac{0.69315}{0.05} = 13.86$ días."
          ],
          "result": "$t_{1/2} = 20\\ln(2) \\approx 13.86$ días",
          "simple": "El tiempo en reducirse a la mitad siempre es $\\frac{\\ln(2)}{k} \\approx \\frac{0.693}{k}$, sin importar con cuánta masa empezaste."
        }
      ],
      "methodId": "ecuaciones-logaritmicas"
    }
  ],
  "commonMistakes": [
    {
      "title": "Aplicar una falsa distributividad al logaritmo de una suma",
      "wrong": "$\\ln(x + y) = \\ln(x) + \\ln(y)$",
      "right": "$\\ln(x \\cdot y) = \\ln(x) + \\ln(y)$, mientras que $\\ln(x + y)$ **no se puede separar**",
      "advice": "La suma de logaritmos proviene del logaritmo de un producto, nunca del logaritmo de una suma.",
      "simple": "Un logaritmo NO se puede repartir sobre una suma $\\ln(x+y)$; únicamente separa multiplicaciones y divisiones.",
      "methodId": "ecuaciones-logaritmicas"
    }
  ],
  "exercises": [
    {
      "id": "func-2-ex1",
      "level": "basico",
      "statement": "Calcula el valor exacto de: $\\log_2(16) + \\log_{10}(1000) - \\ln(e^2)$",
      "answer": "5",
      "alternatives": [
        "5"
      ],
      "placeholder": "Resultado...",
      "whyCorrect": "Como $2^4 = 16$, $10^3 = 1000$ y $\\ln(e^2) = 2$, la operación es $4 + 3 - 2 = 5$.",
      "reviewTip": "Evalúa cada logaritmo como el exponente al que debe elevarse su base: $\\log_b(b^k) = k$.",
      "hints": [
        "Pregunta para cada término: ¿a qué exponente hay que elevar la base para obtener el argumento?",
        "Como $2^4 = 16$, entonces $\\log_2(16) = 4$. Como $10^3 = 1000$, $\\log_{10}(1000) = 3$.",
        "Además $\\ln(e^2) = 2$. Opera $4 + 3 - 2$."
      ],
      "solutionSteps": [
        "$\\log_2(2^4) = 4$, $\\log_{10}(10^3) = 3$ y $\\ln(e^2) = 2$.",
        "Resultado: $4 + 3 - 2 = 5$."
      ],
      "methodId": "bases-iguales",
      "hintsByMethod": {
        "bases-iguales": [
          "Pregunta para cada término: ¿a qué exponente hay que elevar la base para obtener el argumento?",
          "Como $2^4 = 16$, entonces $\\log_2(16) = 4$. Como $10^3 = 1000$, $\\log_{10}(1000) = 3$.",
          "Además $\\ln(e^2) = 2$. Opera $4 + 3 - 2$."
        ],
        "aplicar-ln": [
          "Usando el enfoque **Bajar exponentes usando $\\ln(A^k) = k\\ln(A)$**: Aísla primero la expresión exponencial ($a^{f(x)} = k$, verificando $k > 0$).",
          "Como $2^4 = 16$, entonces $\\log_2(16) = 4$. Como $10^3 = 1000$, $\\log_{10}(1000) = 3$.",
          "Además $\\ln(e^2) = 2$. Opera $4 + 3 - 2$."
        ],
        "exponenciales-sustitucion-u": [
          "Enfoque alternativo (**Sustitución u = bˣ**): Reescribe potencias como $4^x = (2^x)^2$ o $e^{2x} = (e^x)^2$ y define $u = b^x$.",
          "Como $2^4 = 16$, entonces $\\log_2(16) = 4$. Como $10^3 = 1000$, $\\log_{10}(1000) = 3$.",
          "Además $\\ln(e^2) = 2$. Opera $4 + 3 - 2$."
        ]
      }
    },
    {
      "id": "func-2-ex2",
      "level": "intermedio",
      "statement": "Resuelve la ecuación exponencial y encuentra el valor de $x$: $3^{2x - 1} = 27$",
      "answer": "2",
      "alternatives": [
        "2"
      ],
      "placeholder": "Valor de x...",
      "whyCorrect": "Escribiendo $27 = 3^3$, igualamos exponentes $2x - 1 = 3 \\Rightarrow 2x = 4 \\Rightarrow x = 2$.",
      "reviewTip": "Expresa $27$ como $3^3$ e iguala los exponentes de ambos miembros.",
      "hints": [
        "Reescribe $27$ como una potencia de base $3$: $27 = 3^3$.",
        "Iguala los exponentes: $2x - 1 = 3$.",
        "Despeja $x$."
      ],
      "solutionSteps": [
        "$3^{2x - 1} = 3^3 \\Rightarrow 2x - 1 = 3 \\Rightarrow 2x = 4 \\Rightarrow x = 2$."
      ],
      "methodId": "ecuaciones-logaritmicas",
      "hintsByMethod": {
        "ecuaciones-logaritmicas": [
          "Reescribe $27$ como una potencia de base $3$: $27 = 3^3$.",
          "Iguala los exponentes: $2x - 1 = 3$.",
          "Despeja $x$."
        ],
        "bases-iguales": [
          "Usando el enfoque **Reescribir ambos lados con la misma base ($2^k, 3^k, 5^k$)**: Descompón el número grande en potencia de la misma base.",
          "Iguala los exponentes: $2x - 1 = 3$.",
          "Despeja $x$."
        ]
      }
    },
    {
      "id": "func-2-ex3",
      "level": "avanzado",
      "statement": "Resuelve la ecuación logarítmica para $x > 0$: $\\ln(2x - 1) = \\ln(x + 5)$",
      "answer": "6",
      "alternatives": [
        "6"
      ],
      "placeholder": "Valor de x...",
      "whyCorrect": "Como el logaritmo natural es una función inyectiva, $\\ln(2x - 1) = \\ln(x + 5) \\implies 2x - 1 = x + 5 \\implies x = 6$.",
      "reviewTip": "Iguala los argumentos de ambos logaritmos: $2x - 1 = x + 5$ y despeja $x$.",
      "hints": [
        "Por la inyectividad del logaritmo natural, si $\\ln(A) = \\ln(B)$, entonces $A = B$.",
        "Iguala los argumentos: $2x - 1 = x + 5$.",
        "Despeja $x$ y verifica que ambos argumentos sean positivos ($11 > 0$)."
      ],
      "solutionSteps": [
        "$\\ln(2x - 1) = \\ln(x + 5) \\implies 2x - 1 = x + 5 \\implies x = 6$."
      ],
      "methodId": "bases-iguales",
      "hintsByMethod": {
        "bases-iguales": [
          "Por la inyectividad del logaritmo natural, si $\\ln(A) = \\ln(B)$, entonces $A = B$.",
          "Iguala los argumentos: $2x - 1 = x + 5$.",
          "Despeja $x$ y verifica que ambos argumentos sean positivos ($11 > 0$)."
        ],
        "aplicar-ln": [
          "Usando el enfoque **Bajar exponentes usando $\\ln(A^k) = k\\ln(A)$**: Aísla primero la expresión exponencial ($a^{f(x)} = k$, verificando $k > 0$).",
          "Iguala los argumentos: $2x - 1 = x + 5$.",
          "Despeja $x$ y verifica que ambos argumentos sean positivos ($11 > 0$)."
        ]
      }
    },
    {
      "id": "func-2-ex4",
      "level": "intermedio",
      "statement": "Un fármaco tiene vida media de $3\\text{ horas}$ en sangre y su concentración en $\\text{mg/L}$ obedece $C(t) = 160 \\cdot \\left(\\frac{1}{2}\\right)^{t/3}$. ¿Cuál será la concentración en $\\text{mg/L}$ tras $9\\text{ horas}$?",
      "answer": "20",
      "alternatives": [
        "20"
      ],
      "placeholder": "Concentración en mg/L...",
      "whyCorrect": "En $t = 9$ transcurren $\\frac{9}{3} = 3$ vidas medias: $C(9) = 160 \\cdot \\left(\\frac{1}{2}\\right)^3 = \\frac{160}{8} = 20\\text{ mg/L}$.",
      "reviewTip": "Sustituye $t = 9$ en el exponente fraccionario $\\frac{t}{3}$ antes de elevar $\\frac{1}{2}$.",
      "hints": [
        "Calcula cuántos periodos de $3\\text{ h}$ hay en $9\\text{ h}$: $\\frac{9}{3} = 3$.",
        "Evalúa $\\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}$.",
        "Multiplica $160 \\cdot \\frac{1}{8}$."
      ],
      "solutionSteps": [
        "$C(9) = 160 \\cdot \\left(\\frac{1}{2}\\right)^{9/3} = 160 \\cdot \\left(\\frac{1}{2}\\right)^3 = \\frac{160}{8} = 20\\text{ mg/L}$."
      ],
      "methodId": "ecuaciones-logaritmicas",
      "hintsByMethod": {
        "ecuaciones-logaritmicas": [
          "Calcula cuántos periodos de $3\\text{ h}$ hay en $9\\text{ h}$: $\\frac{9}{3} = 3$.",
          "Evalúa $\\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}$.",
          "Multiplica $160 \\cdot \\frac{1}{8}$."
        ],
        "bases-iguales": [
          "Usando el enfoque **Reescribir ambos lados con la misma base ($2^k, 3^k, 5^k$)**: Descompón el número grande en potencia de la misma base.",
          "Evalúa $\\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}$.",
          "Multiplica $160 \\cdot \\frac{1}{8}$."
        ]
      }
    },
    {
      "id": "func-2-ex5",
      "level": "avanzado",
      "statement": "El número de usuarios de una plataforma crece según $U(t) = 200\\,e^{0.5 t}$ (con $t$ en meses). Despeja $t$ con logaritmo natural para hallar en qué mes exacto alcanza $200\\,e^3$ usuarios.",
      "answer": "6",
      "alternatives": [
        "6"
      ],
      "placeholder": "Tiempo en meses...",
      "whyCorrect": "Igualando $200\\,e^{0.5 t} = 200\\,e^3$ y aplicando $\\ln$ resulta $0.5 t = 3$, de modo que $t = 6$ meses.",
      "reviewTip": "Divide primero por la cantidad inicial $200$ y aplica $\\ln(e^u) = u$.",
      "hints": [
        "Divide ambos miembros de $200\\,e^{0.5t} = 200\\,e^3$ entre $200$.",
        "Al igualar bases o tomar logaritmo natural: $0.5 t = 3$.",
        "Despeja $t = \\frac{3}{0.5}$."
      ],
      "solutionSteps": [
        "$e^{0.5 t} = e^3 \\Rightarrow \\ln(e^{0.5t}) = \\ln(e^3) \\Rightarrow 0.5 t = 3$.",
        "$t = \\frac{3}{0.5} = 6$ meses."
      ],
      "methodId": "bases-iguales",
      "hintsByMethod": {
        "bases-iguales": [
          "Divide ambos miembros de $200\\,e^{0.5t} = 200\\,e^3$ entre $200$.",
          "Al igualar bases o tomar logaritmo natural: $0.5 t = 3$.",
          "Despeja $t = \\frac{3}{0.5}$."
        ],
        "aplicar-ln": [
          "Usando el enfoque **Bajar exponentes usando $\\ln(A^k) = k\\ln(A)$**: Aísla primero la expresión exponencial ($a^{f(x)} = k$, verificando $k > 0$).",
          "Al igualar bases o tomar logaritmo natural: $0.5 t = 3$.",
          "Despeja $t = \\frac{3}{0.5}$."
        ],
        "cambio-base-logaritmico": [
          "Enfoque alternativo (**Cambio de base**): Reescribe $\\log_b(a)$ como $\\frac{\\ln a}{\\ln b}$ (o lleva ambos a una base común cómoda como $2$ o $3$).",
          "Al igualar bases o tomar logaritmo natural: $0.5 t = 3$.",
          "Despeja $t = \\frac{3}{0.5}$."
        ]
      }
    },
    {
      "id": "func-2-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Calcula el valor exacto de $$\\log_8(32)$$",
      "answer": "5/3",
      "alternatives": [
        "5/3"
      ],
      "placeholder": "Ej: 5/3",
      "whyCorrect": "Aplicando cambio de base a base $2$: $\\log_8(32) = \\frac{\\log_2(32)}{\\log_2(8)} = \\frac{5}{3}$.",
      "reviewTip": "Cuando base y argumento son potencias de un mismo número ($8 = 2^3$ y $32 = 2^5$), cambia ambos a esa base común.",
      "hints": [
        "Observa que tanto $8$ como $32$ son potencias de $2$: $8 = 2^3$ y $32 = 2^5$.",
        "Aplica la fórmula de cambio de base: $\\log_8(32) = \\frac{\\log_2(32)}{\\log_2(8)}$.",
        "Sustituye $\\log_2(32) = 5$ y $\\log_2(8) = 3$."
      ],
      "solutionSteps": [
        "Aplicamos la fórmula de cambio de base utilizando la base común $2$: $\\log_8(32) = \\frac{\\log_2(32)}{\\log_2(8)}$.",
        "Expresamos ambos números como potencias de $2$: $32 = 2^5$ y $8 = 2^3$.",
        "Evaluamos cada logaritmo: $\\log_8(32) = \\frac{5}{3}$."
      ],
      "methodId": "cambio-base-logaritmico",
      "hintsByMethod": {
        "cambio-base-logaritmico": [
          "Reescribe $\\log_8(32) = \\frac{\\log_2(32)}{\\log_2(8)}$.",
          "Calcula $\\log_2(32) = 5$ y $\\log_2(8) = 3$.",
          "Obtienes $\\frac{5}{3}$."
        ],
        "bases-iguales": [
          "Plantea $x = \\log_8(32) \\iff 8^x = 32$.",
          "Reescribe ambos lados en base $2$: $(2^3)^x = 2^5 \\implies 2^{3x} = 2^5$.",
          "Iguala exponentes: $3x = 5 \\implies x = \\frac{5}{3}$."
        ]
      }
    },
    {
      "id": "func-2-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Resuelve la ecuación logarítmica para $x > 6$: $$\\log_2(x) + \\log_2(x - 6) = 4$$",
      "answer": "8",
      "alternatives": [
        "8",
        "x = 8"
      ],
      "placeholder": "Valor de x...",
      "whyCorrect": "Agrupando resulta $\\log_2(x(x - 6)) = 4 \\implies x^2 - 6x - 16 = 0 \\implies (x - 8)(x + 2) = 0$; por el dominio $x > 6$, la única solución es $x = 8$.",
      "reviewTip": "Verifica siempre que las soluciones de una ecuación logarítmica hagan estrictamente positivos todos los argumentos originales.",
      "hints": [
        "Combina los logaritmos con $\\log_2(A) + \\log_2(B) = \\log_2(AB)$: $\\log_2(x(x - 6)) = 4$.",
        "Pasa a forma exponencial: $x(x - 6) = 2^4 = 16$, es decir $x^2 - 6x - 16 = 0$.",
        "Factoriza $(x - 8)(x + 2) = 0$ y descarta la raíz que viola $x > 6$."
      ],
      "solutionSteps": [
        "Aplicamos la propiedad del producto de logaritmos: $\\log_2\\bigl(x(x - 6)\\bigr) = 4$.",
        "Convertimos a forma exponencial: $x(x - 6) = 2^4 = 16 \\implies x^2 - 6x - 16 = 0$.",
        "Factorizamos $(x - 8)(x + 2) = 0$, dando $x = 8$ o $x = -2$; como el dominio exige $x > 6$, la única solución válida es $x = 8$."
      ],
      "methodId": "ecuaciones-logaritmicas",
      "hintsByMethod": {
        "ecuaciones-logaritmicas": [
          "Une ambos logaritmos: $\\log_2(x(x - 6)) = 4$.",
          "Resuelve $x^2 - 6x = 16 \\implies (x - 8)(x + 2) = 0$.",
          "Conserva únicamente la solución en el dominio ($x > 6$): $x = 8$."
        ],
        "bases-iguales": [
          "Reescribe el miembro derecho como $\\log_2(2^4) = \\log_2(16)$.",
          "Iguala argumentos: $x(x - 6) = 16 \\implies x^2 - 6x - 16 = 0$.",
          "Elige la raíz que satisface $x > 6$: $x = 8$."
        ]
      }
    },
    {
      "id": "func-2-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Resuelve la ecuación exponencial y encuentra el valor de $x > 1$: $$4^x - 10 \\cdot 2^x + 16 = 0$$",
      "answer": "3",
      "alternatives": [
        "3",
        "x = 3"
      ],
      "placeholder": "Valor de x...",
      "whyCorrect": "Haciendo $u = 2^x$ resulta $u^2 - 10u + 16 = (u - 8)(u - 2) = 0$; así $2^x = 8 \\implies x = 3$ o $2^x = 2 \\implies x = 1$, y con $x > 1$ queda $x = 3$.",
      "reviewTip": "Reconoce $4^x = (2^2)^x = (2^x)^2$ para transformar la ecuación en una cuadrática en $u = 2^x$.",
      "hints": [
        "Reescribe $4^x = (2^x)^2$ y define la variable auxiliar $u = 2^x > 0$.",
        "Resuelve la cuadrática $u^2 - 10u + 16 = 0$ factorizando $(u - 8)(u - 2) = 0$.",
        "Regresa a $2^x = u$ y elige la solución que cumple $x > 1$."
      ],
      "solutionSteps": [
        "Observamos que $4^x = (2^2)^x = (2^x)^2$ y hacemos el cambio de variable $u = 2^x > 0$.",
        "La ecuación se transforma en $u^2 - 10u + 16 = 0 \\implies (u - 8)(u - 2) = 0$, con raíces $u = 8$ y $u = 2$.",
        "Deshacemos el cambio: $2^x = 8 \\implies x = 3$ y $2^x = 2 \\implies x = 1$; como se pide $x > 1$, la respuesta es $x = 3$."
      ],
      "methodId": "exponenciales-sustitucion-u",
      "hintsByMethod": {
        "exponenciales-sustitucion-u": [
          "Sustituye $u = 2^x$ para obtener $u^2 - 10u + 16 = 0$.",
          "Factoriza $(u - 8)(u - 2) = 0 \\implies u = 8$ o $u = 2$.",
          "De $2^x = 8$ obtienes $x = 3$ (que satisface $x > 1$)."
        ],
        "aplicar-ln": [
          "Una vez factorizado $(2^x - 8)(2^x - 2) = 0$, toma logaritmo natural en $2^x = 8$.",
          "Aplica $x\\ln(2) = \\ln(8) = 3\\ln(2)$.",
          "Divide entre $\\ln(2)$ para obtener $x = 3$."
        ]
      }
    },
    {
      "id": "func-2-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "ecuaciones-logaritmicas",
      "statement": "Resuelve la ecuación logarítmica en su dominio real ($x > 3$) y descarta cualquier solución extraña: $$\\log_3(x + 3) + \\log_3(x - 3) = 3$$",
      "answer": "6",
      "alternatives": [
        "6",
        "x = 6"
      ],
      "placeholder": "Valor exacto de x...",
      "whyCorrect": "El dominio exige $x + 3 > 0 \\land x - 3 > 0 \\iff x > 3$. Combinando logaritmos, $\\log_3(x^2 - 9) = 3 \\iff x^2 - 9 = 27 \\iff x = \\pm 6$. Como $x = -6$ queda fuera del dominio, la única solución es $x = 6$.",
      "reviewTip": "Combina $\\log_b(A) + \\log_b(B) = \\log_b(AB)$ SOLO después de declarar el dominio original $A > 0 \\land B > 0$, para atrapar raíces extrañas.",
      "hints": [
        "Declara el dominio real: $x + 3 > 0$ y $x - 3 > 0 \\iff x > 3$.",
        "Aplica la propiedad de la suma de logaritmos: $\\log_3((x + 3)(x - 3)) = 3 \\iff x^2 - 9 = 3^3 = 27$.",
        "Resuelve $x^2 = 36$ y descarta la raíz que incumple $x > 3$."
      ],
      "solutionSteps": [
        "Declaramos el dominio de los argumentos: $(x + 3 > 0 \\land x - 3 > 0) \\iff x > 3$.",
        "Aplicamos $\\log_3(A) + \\log_3(B) = \\log_3(AB)$ sobre $x > 3$: $\\log_3((x + 3)(x - 3)) = 3 \\iff \\log_3(x^2 - 9) = 3$.",
        "Pasamos a forma exponencial: $x^2 - 9 = 3^3 = 27 \\iff x^2 = 36 \\iff x = 6 \\lor x = -6$.",
        "Comprobamos el dominio: $x = -6$ se descarta ($\\because -6 - 3 = -9 \\le 0$); $x = 6$ satisface ($\\because \\log_3(9) + \\log_3(3) = 2 + 1 = 3$) $\\implies \\therefore\\; x = 6 \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "ecuaciones-logaritmicas": [
          "Declara el dominio real: $x + 3 > 0$ y $x - 3 > 0 \\iff x > 3$.",
          "Aplica la propiedad de la suma de logaritmos: $\\log_3((x + 3)(x - 3)) = 3 \\iff x^2 - 9 = 3^3 = 27$.",
          "Resuelve $x^2 = 36$ y descarta la raíz que incumple $x > 3$."
        ],
        "bases-iguales": [
          "Reescribe el lado derecho como logaritmo base $3$: $3 = \\log_3(3^3) = \\log_3(27)$.",
          "Por inyectividad de $\\log_3$ en $x > 3$, iguala argumentos: $(x + 3)(x - 3) = 27 \\iff x^2 = 36$.",
          "Conserva únicamente $x = 6$ ($\\because x > 3$)."
        ]
      }
    },
    {
      "id": "func-2-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "exponenciales-sustitucion-u",
      "statement": "Resuelve la ecuación exponencial en $\\mathbb{R}$ y calcula la **suma de todas sus soluciones reales**: $$9^x - 12 \\cdot 3^x + 27 = 0$$",
      "answer": "3",
      "alternatives": [
        "3"
      ],
      "placeholder": "Suma de las soluciones reales...",
      "whyCorrect": "Haciendo $u = 3^x > 0$ (pues $9^x = (3^x)^2$), obtenemos $u^2 - 12u + 27 = 0 \\iff (u - 3)(u - 9) = 0$. Así $3^x = 3 \\iff x = 1$ y $3^x = 9 \\iff x = 2$; la suma de soluciones es $1 + 2 = 3$.",
      "reviewTip": "Al resolver ecuaciones exponenciales de tipo cuadrático con $u = b^x$, recuerda exigir $u > 0$ antes de regresar a $x$.",
      "hints": [
        "Observa que $9^x = (3^2)^x = (3^x)^2$ y define $u = 3^x$ (con $u > 0$).",
        "Resuelve la cuadrática resultante: $u^2 - 12u + 27 = 0 \\iff (u - 3)(u - 9) = 0$.",
        "Regresa a $x$ con $3^x = 3$ y $3^x = 9$, y suma ambas soluciones."
      ],
      "solutionSteps": [
        "Reescribimos $9^x = (3^x)^2$ y hacemos el cambio de variable $u := 3^x > 0$: $u^2 - 12u + 27 = 0$.",
        "Factorizamos la cuadrática: $(u - 3)(u - 9) = 0 \\iff u = 3 \\lor u = 9$ (ambas válidas $\\because u > 0$).",
        "Regresamos a la variable $x$: $3^x = 3^1 \\iff x = 1$, y $3^x = 3^2 \\iff x = 2$.",
        "Sumamos las dos soluciones reales: $x_1 + x_2 = 1 + 2 = 3$ (verificable por Vieta: $3^{x_1 + x_2} = u_1 u_2 = 27 = 3^3$) $\\implies \\therefore\\; 3 \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "exponenciales-sustitucion-u": [
          "Observa que $9^x = (3^2)^x = (3^x)^2$ y define $u = 3^x$ (con $u > 0$).",
          "Resuelve la cuadrática resultante: $u^2 - 12u + 27 = 0 \\iff (u - 3)(u - 9) = 0$.",
          "Regresa a $x$ con $3^x = 3$ y $3^x = 9$, y suma ambas soluciones."
        ],
        "bases-iguales": [
          "Si $u_1 = 3^{x_1}$ y $u_2 = 3^{x_2}$ son las dos raíces positivas de $u^2 - 12u + 27 = 0$, por Vieta $u_1 u_2 = 27$.",
          "Aplica leyes de exponentes: $3^{x_1} \\cdot 3^{x_2} = 3^{x_1 + x_2} = 27 = 3^3$.",
          "Igualando exponentes con base $3$: $x_1 + x_2 = 3$."
        ]
      }
    }
  ],
  "quiz": [
    {
      "question": "¿Cuál de las siguientes expresiones es equivalente a $2\\ln(x) + \\ln(y)$ para $x, y > 0$?",
      "options": [
        "$\\ln(x^2y)$",
        "$\\ln(2xy)$",
        "$\\ln(x^2 + y)$",
        "$2\\ln(xy)$"
      ],
      "correctIndex": 0,
      "explanation": "Por propiedades de logaritmos: $2\\ln(x) + \\ln(y) = \\ln(x^2) + \\ln(y) = \\ln(x^2y)$.",
      "methodId": "aplicar-ln"
    },
    {
      "methodId": "bases-iguales",
      "question": "¿Cuál es la solución de la ecuación exponencial $9^x = 27$ igualando bases?",
      "options": [
        "$x = 3$",
        "$x = \\frac{3}{2}$",
        "$x = \\frac{2}{3}$",
        "$x = \\frac{1}{3}$"
      ],
      "correctIndex": 1,
      "explanation": "Reescribimos en base $3$: $(3^2)^x = 3^3 \\implies 2x = 3 \\implies x = \\frac{3}{2}$."
    },
    {
      "methodId": "cambio-base-logaritmico",
      "question": "Aplicando cambio de base, ¿cuánto vale el producto $\\log_2(5) \\cdot \\log_5(8)$?",
      "options": [
        "$\\log_2(13)$",
        "$4$",
        "$3$",
        "$40$"
      ],
      "correctIndex": 2,
      "explanation": "$\\frac{\\ln 5}{\\ln 2} \\cdot \\frac{\\ln 8}{\\ln 5} = \\frac{\\ln 8}{\\ln 2} = \\log_2(8) = 3$."
    },
    {
      "methodId": "exponenciales-sustitucion-u",
      "question": "En la ecuación $e^{2x} - 3e^x + 2 = 0$, ¿cuáles son todas las soluciones reales?",
      "options": [
        "$x = e$ y $x = e^2$",
        "$x = 1$ y $x = 2$",
        "Solo $x = \\ln(2)$",
        "$x = 0$ y $x = \\ln(2)$"
      ],
      "correctIndex": 3,
      "explanation": "Con $u = e^x$: $(u - 1)(u - 2) = 0 \\implies e^x = 1 \\;(x=0)$ o $e^x = 2 \\;(x = \\ln 2)$."
    }
  ]
});
})(window.MatInteractiva);
