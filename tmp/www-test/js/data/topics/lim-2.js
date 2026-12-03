/* ==========================================================================
   MATETIC - Tema Autónomo: Límites — Indeterminaciones 0/0: Límites por Factorización y Racionalización
   Archivo: js/data/topics/lim-2.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('limites', {
  "id": "lim-2",
  "title": "Indeterminaciones 0/0: Límites por Factorización y Racionalización",
  "summary": "Significado de las formas indeterminadas, cancelación del factor nulo mediante factorización y uso del conjugado.",
  "graphPreset": "(x^2 - 9)/(x^2 - x - 6)",
  "interactiveGraph": {
    "mode": "limits",
    "title": "Eliminación Geométrica de la Indeterminación 0/0",
    "description": "Explora cómo las funciones racionales e irracionales con indeterminación $\\frac{0}{0}$ tienen un hueco puntual pero sus ramas izquierda y derecha apuntan a un límite exacto.",
    "fnExpr": "(x^2 - 9)/(x^2 - x - 6)",
    "initialX0": 3,
    "holeAt": 3,
    "presets": [
      {
        "label": "Por factorización $\\frac{x^2-9}{x^2-x-6}$ ($a=3$)",
        "expr": "(x^2 - 9)/(x^2 - x - 6)",
        "x0": 3,
        "holeAt": 3
      },
      {
        "label": "Por racionalización $\\frac{\\sqrt{x+4}-2}{x}$ ($a=0$)",
        "expr": "(sqrt(x + 4) - 2)/x",
        "x0": 0,
        "holeAt": 0
      },
      {
        "label": "Diferencia de cubos $\\frac{x^3-8}{x-2}$ ($a=2$)",
        "expr": "(x^3 - 8)/(x - 2)",
        "x0": 2,
        "holeAt": 2
      }
    ]
  },
  "demoAnimations": [
    "lim-aprox-tabla"
  ],
  "theory": {
    "intro": [
      "Cuando al evaluar un límite de un cociente $\\lim_{x \\to a} \\frac{P(x)}{Q(x)}$ por sustitución directa obtenemos $\\frac{0}{0}$, estamos ante una **forma indeterminada**. Esto **no** significa que el límite no exista; por el contrario, por el **Teorema del Factor**, el hecho de que tanto $P(a) = 0$ como $Q(a) = 0$ nos garantiza que **ambas expresiones contienen escondido el factor común $(x - a)$**.",
      "El objetivo algebraico para resolver una indeterminación $\\frac{0}{0}$ es hacer visible ese factor $(x - a)$ (mediante **factorización** si son polinomios, o mediante **racionalización con el conjugado** si contienen raíces cuadradas), cancelarlo legítimamente porque $x \\to a$ implica $x \\neq a$, y evaluar la expresión ya simplificada."
    ],
    "prerequisites": [
      "Factorización de diferencia de cuadrados, trinomios cuadráticos y diferencia/suma de cubos (Módulo Álgebra, Tema 1).",
      "Racionalización de numeradores y denominadores mediante el binomio conjugado (Módulo Álgebra, Tema 2)."
    ],
    "detailedExplanation": [
      "**1. Estrategia para Límites Polinómicos Racionales ($\\frac{0}{0}$):** Primero verifica que realmente da $\\frac{0}{0}$ al sustituir $x = a$. Segundo, factoriza numerador y denominador buscando el factor $(x - a)$. Tercero, simplifica el factor $(x - a)$ arriba y abajo. Cuarto, sustituye $x = a$ en la fracción reducida.",
      "**2. Estrategia para Límites con Radicales ($\\frac{0}{0}$):** Si el numerador o denominador contiene una expresión con raíz cuadrada como $\\sqrt{u(x)} - c$, multiplica tanto el numerador como el denominador por su **conjugado** $\\sqrt{u(x)} + c$. En el lado de los conjugados aplica $(\\sqrt{u(x)})^2 - c^2 = u(x) - c^2$, lo cual hará aparecer el factor $(x - a)$ listo para cancelarse con el otro término de la fracción."
    ],
    "concepts": [
      {
        "title": "1. ¿Por qué es válido cancelar (x - a)?",
        "body": "En la definición de $\\lim_{x \\to a}$, la variable $x$ se aproxima a $a$ pero **jamás toma el valor $a$** ($x \\neq a$). Por tanto, $x - a \\neq 0$ y dividir entre $(x - a)$ es completamente riguroso.",
        "simple": "Mientras tomas el límite, $x$ solo se acerca a $a$ pero nunca vale $a$, así que $(x-a)$ aún no es cero y dividirlo entre sí mismo vale exactamente $1$."
      },
      {
        "title": "2. Límites por Factorización",
        "body": "Aplica diferencia de cuadrados $x^2 - a^2 = (x-a)(x+a)$, trinomios $(x-a)(x-b)$ o diferencia de cubos $x^3 - a^3 = (x-a)(x^2+ax+a^2)$.",
        "simple": "En polinomios ya sabes de entrada qué factor debes buscar: si $x \\to 3$ da $0/0$, arriba y abajo está escondido $(x - 3)$."
      },
      {
        "title": "3. Límites por Racionalización",
        "body": "Multiplica arriba y abajo por el conjugado de la expresión con raíz. Desarrolla solo los conjugados y mantén factorizado el resto para cancelar $(x - a)$.",
        "simple": "Solo desarrollas el producto de conjugados; el otro piso se deja quieto para poder ver y tachar el factor repetido."
      }
    ],
    "formulas": [
      {
        "label": "Principio de Funciones Equivalentes Salvo en un Punto",
        "expr": "\\text{Si } f(x) = g(x) \\text{ para todo } x \\neq a, \\text{ entonces } \\lim_{x \\to a} f(x) = \\lim_{x \\to a} g(x)",
        "note": "Al cancelar el factor (x - a), obtenemos una función g(x) continua en x = a que rellena el hueco de f(x).",
        "simple": "Tachar $(x - a)$ arriba y abajo reemplaza una fracción con hueco $0/0$ por otra función limpia continua que ya puedes evaluar sustituyendo directo."
      }
    ],
    "theorems": [
      {
        "badge": "Teorema de Sustitución en Entorno Perforado",
        "title": "Cancelación Algebraica de Factores Nulos (x ≠ a)",
        "hypothesis": "Existe un radio $r > 0$ tal que $f(x) = g(x)$ para todo $x$ que cumple $0 < |x - a| < r$, y además existe $\\lim_{x \\to a} g(x) = L$.",
        "statement": "Entonces existe $\\lim_{x \\to a} f(x)$ y coincide con $L$.",
        "proofSteps": [
          "Dado $\\varepsilon > 0$, como $\\lim_{x \\to a} g(x) = L$, existe $\\delta_g > 0$ tal que $0 < |x - a| < \\delta_g \\implies |g(x) - L| < \\varepsilon$.",
          "Elegimos $\\delta = \\min(r, \\delta_g) > 0$. Para todo $x$ con $0 < |x - a| < \\delta$, tenemos $x \\neq a$ y se cumple $f(x) = g(x)$.",
          "Por lo tanto $|f(x) - L| = |g(x) - L| < \\varepsilon$, demostrando que $\\lim_{x \\to a} f(x) = L$. $\\blacksquare$"
        ],
        "simple": "Dos gráficas idénticas excepto en un único punto hueco $x = a$ tienen exactamente el mismo límite al acercarse a $a$."
      }
    ],
    "simpleIntro": "Cuando al sustituir sale $0/0$, no significa que el límite no exista ni que valga cero: significa que arriba y abajo hay un factor oculto que se anula (un agujero removible). Factorizar, racionalizar o cambiar de variable destapa ese factor para cancelarlo.",
    "simplePrereqs": "Necesitas tener frescos los casos de factorización (cuadrados, cubos, trinomios), el conjugado para raíces cuadradas y la regla de signos.",
    "detailedSimple": [
      "Si ves polinomios que dan $0/0$ en $x = a$, el culpable siempre es $(x - a)$: factoriza numerador y denominador para tacharlo mientras $x \\neq a$, y luego vuelve a sustituir.",
      "Si hay raíces cuadradas que dan $0/0$, multiplica por su conjugado para convertir la resta de raíces en un polinomio limpio y revelar el factor $(x - a)$ escondido."
    ]
  },
  "methods": [
    {
      "id": "lim-factorizacion-ruffini",
      "badge": "Forma 1 · Factorización clásica y Ruffini",
      "title": "Extraer $(x - a)$ por productos notables o División Sintética",
      "when": "En toda indeterminación $0/0$ con polinomios racionales.",
      "idea": "Como $x=a$ anula arriba y abajo, $(x-a)$ es raíz segura de ambos: usa factorización conocida o aplica división sintética directa por $a$.",
      "simple": "Si $x \\to a$ da $0/0$ con polinomios, no adivines: busca $(x - a)$ arriba y abajo y táchalo.",
      "steps": [
        "Confirma que la sustitución en $x = a$ da $0/0$.",
        "Factoriza arriba y abajo (si es grado $\\ge 3$, divide sintéticamente por $a$).",
        "Cancela $(x - a)$ (si persiste $0/0$, repite) y evalúa por sustitución directa."
      ],
      "miniExample": "En $\\lim_{x\\to 3}\\frac{x^2-9}{x^2-x-6} = \\lim_{x\\to 3}\\frac{(x-3)(x+3)}{(x-3)(x+2)} = \\frac{6}{5}$.",
      "moreExamples": [
        {
          "title": "Diferencia de cubos en indeterminación $0/0$",
          "problem": "Calcula $\\lim_{x \\to 2} \\frac{x^3 - 8}{x^2 - 4}$.",
          "steps": [
            "Factoriza arriba y abajo: $\\frac{(x - 2)(x^2 + 2x + 4)}{(x - 2)(x + 2)}$.",
            "Cancela $(x - 2)$ ($\\because x \\neq 2$ en el límite) y sustituye $x = 2$: $\\frac{4 + 4 + 4}{4} = 3$."
          ],
          "result": "$3$"
        },
        {
          "title": "División sintética para grado 3",
          "problem": "Evalúa $\\lim_{x \\to 1} \\frac{x^3 - 2x^2 + 5x - 4}{x - 1}$.",
          "steps": [
            "Como $1 - 2 + 5 - 4 = 0$, aplica Ruffini con raíz $1$: cociente $x^2 - x + 4$.",
            "Cancela $(x - 1)$ ($\\because x \\neq 1$ en el límite) y evalúa en $x = 1$: $1 - 1 + 4 = 4$."
          ],
          "result": "$4$"
        }
      ],
      "tags": [
        "limites",
        "indeterminacion",
        "factorizacion"
      ],
      "solverMethodId": "poly-factor"
    },
    {
      "id": "lim-conjugado",
      "badge": "Forma 2 · Conjugado (o Doble Conjugado)",
      "title": "Racionalización de raíces cuadradas arriba y/o abajo",
      "when": "Cuando la indeterminación $0/0$ contiene expresiones como $\\sqrt{\\dots} - b$ o $\\sqrt{A} - \\sqrt{B}$.",
      "idea": "Multiplica por el conjugado del bloque con raíz usando $(u-v)(u+v) = u^2 - v^2$; si tanto arriba como abajo tienen raíz, multiplica por ambos conjugados a la vez.",
      "simple": "Si hay raíz cuadrada atrapando al $0/0$, su conjugado abre la caja fuerte para que salga $(x-a)$.",
      "steps": [
        "Multiplica numerador y denominador por el conjugado del término radical.",
        "Expande SOLO los conjugados y simplifica hasta sacar $(x - a)$.",
        "Cancela $(x - a)$ con el otro término (que dejaste factorizado) y sustituye."
      ],
      "miniExample": "$\\lim_{x\\to 0}\\frac{\\sqrt{x+4}-2}{x} = \\lim_{x\\to 0}\\frac{(x+4)-4}{x(\\sqrt{x+4}+2)} = \\frac{1}{4}$.",
      "moreExamples": [
        {
          "title": "Conjugado simple en el numerador",
          "problem": "Calcula $\\lim_{x \\to 5} \\frac{\\sqrt{x + 4} - 3}{x - 5}$.",
          "steps": [
            "Multiplica por $\\frac{\\sqrt{x + 4} + 3}{\\sqrt{x + 4} + 3}$: $\\frac{(x + 4) - 9}{(x - 5)(\\sqrt{x + 4} + 3)} = \\frac{1}{\\sqrt{x + 4} + 3}$.",
            "Sustituye $x = 5$: $\\frac{1}{3 + 3} = \\frac{1}{6}$."
          ],
          "result": "$\\frac{1}{6}$"
        },
        {
          "title": "Doble conjugado (raíces arriba y abajo)",
          "problem": "Evalúa $\\lim_{x \\to 0} \\frac{\\sqrt{1 + x} - 1}{\\sqrt{4 + x} - 2}$.",
          "steps": [
            "Multiplica por ambos conjugados: $\\frac{[(1 + x) - 1](\\sqrt{4 + x} + 2)}{[(4 + x) - 4](\\sqrt{1 + x} + 1)} = \\frac{x(\\sqrt{4 + x} + 2)}{x(\\sqrt{1 + x} + 1)}$.",
            "Cancela $x$ y sustituye $x = 0$: $\\frac{2 + 2}{1 + 1} = 2$."
          ],
          "result": "$2$"
        }
      ],
      "tags": [
        "limites",
        "indeterminacion",
        "conjugado",
        "racionalizacion"
      ],
      "solverMethodId": "rad-rationalize"
    },
    {
      "id": "lim-cambio-variable",
      "badge": "Forma 3 · Cambio de Variable Racionalizador",
      "title": "Hacer $u = \\sqrt[n]{g(x)}$ o traslación $h = x - a \\to 0$",
      "when": "Súper poderoso con raíces cúbicas/cuartas ($\\sqrt[3]{x} - 2$), o cuando mezclas $x$ y $\\sqrt{x}$.",
      "idea": "Cambiando la raíz entera por una letra $u$ (o moviendo $x = a + h$) desaparecen las raíces y solo factorizas polinomios sencillos.",
      "simple": "Si odias racionalizar, cambia la raíz entera por la letra $u$; te queda una fracción sin raíces de secundaria.",
      "steps": [
        "Define $u = \\sqrt[n]{g(x)}$, despeja $x$ en términos de $u$ y calcula el nuevo destino de $u$ cuando $x \\to a$.",
        "Reescribe todo el límite en $u$ (sin raíces).",
        "Factoriza, cancela el factor que anula y evalúa directo."
      ],
      "miniExample": "En $\\lim_{x\\to 0}\\frac{\\sqrt{x+4}-2}{x}$, haz $u=\\sqrt{x+4} \\implies x=u^2-4$ y cuando $x\\to 0$, $u\\to 2$: $\\lim_{u\\to 2}\\frac{u-2}{u^2-4} = \\frac{1}{4}$.",
      "moreExamples": [
        {
          "title": "Raíz cúbica eliminada con $u = \\sqrt[3]{x}$",
          "problem": "Calcula $\\lim_{x \\to 27} \\frac{\\sqrt[3]{x} - 3}{x - 27}$.",
          "steps": [
            "Sea $u = \\sqrt[3]{x}$; cuando $x \\to 27$, $u \\to 3$ y $x = u^3$.",
            "Queda $\\lim_{u \\to 3} \\frac{u - 3}{(u - 3)(u^2 + 3u + 9)} = \\frac{1}{9 + 9 + 9} = \\frac{1}{27}$."
          ],
          "result": "$\\frac{1}{27}$"
        },
        {
          "title": "Mínimo común índice $u = x^{1/6}$ para raíz cuadrada y cúbica",
          "problem": "Evalúa $\\lim_{x \\to 1} \\frac{\\sqrt{x} - 1}{\\sqrt[3]{x} - 1}$.",
          "steps": [
            "Sea $u = x^{1/6} \\to 1$, entonces $\\sqrt{x} = u^3$ y $\\sqrt[3]{x} = u^2$.",
            "$\\lim_{u \\to 1} \\frac{(u - 1)(u^2 + u + 1)}{(u - 1)(u + 1)} = \\frac{3}{2}$."
          ],
          "result": "$\\frac{3}{2}$"
        }
      ],
      "tags": [
        "limites",
        "indeterminacion",
        "sustitucion"
      ]
    },
    {
      "id": "lim-traslacion-h",
      "badge": "Forma 4 · Definición / Traslación h = x - a",
      "title": "Trasladar el límite al origen ($x = a + h$, con $h \\to 0$)",
      "when": "Facilita cancelaciones cuando $a \\neq 0$ y los polinomios tienen varios términos mezclados.",
      "idea": "Sustituye $x = a + h$: los términos constantes se cancelan automáticamente dejando a $h$ como factor común obvio.",
      "simple": "Poner $x = a + h$ vuelve todo un límite cerca de $0$, donde cancelar $h$ es inmediato.",
      "steps": [
        "Haz $x = a + h$, de modo que cuando $x \\to a$, entonces $h \\to 0$.",
        "Expande, cancela constantes y saca factor común $h$ arriba y abajo.",
        "Tacha $h$ y haz $h = 0$."
      ],
      "miniExample": "Para $\\lim_{x\\to 2}\\frac{x^3-8}{x^2-4}$: con $x=2+h$, queda $\\frac{(8+12h+6h^2+h^3)-8}{(4+4h+h^2)-4} = \\frac{h(12+6h+h^2)}{h(4+h)} \\to \\frac{12}{4} = 3$.",
      "moreExamples": [
        {
          "title": "Traslación al origen en potencia alta",
          "problem": "Calcula $\\lim_{x \\to 1} \\frac{x^4 - 1}{x - 1}$ haciendo $h = x - 1$.",
          "steps": [
            "Sustituye $x = 1 + h$ con $h \\to 0$: $\\frac{(1 + h)^4 - 1}{h} = \\frac{4h + 6h^2 + 4h^3 + h^4}{h}$.",
            "Cancela $h$ y evalúa $h = 0$: $4 + 0 = 4$."
          ],
          "result": "$4$"
        },
        {
          "title": "Traslación en límite con polinomio desplazado",
          "problem": "Evalúa $\\lim_{x \\to 2} \\frac{(x - 1)^3 - 1}{x - 2}$.",
          "steps": [
            "Con $h = x - 2 \\to 0$, $x - 1 = 1 + h$, luego $\\lim_{h \\to 0} \\frac{(1 + h)^3 - 1}{h}$.",
            "Expande: $\\lim_{h \\to 0} \\frac{3h + 3h^2 + h^3}{h} = 3$."
          ],
          "result": "$3$"
        }
      ],
      "tags": [
        "limites",
        "indeterminacion",
        "traslacion"
      ]
    },
    {
      "id": "lim-lhopital-vista",
      "badge": "Forma 5 · Conexión con Derivadas (L'Hôpital / Tasa instantánea)",
      "title": "Vista anticipada: interpretar $\\lim_{x\\to a}\\frac{f(x)-f(a)}{x-a}$ o aplicar L'Hôpital",
      "when": "Para verificar tus límites $0/0$ en un segundo cuando ya conoces derivación.",
      "idea": "Muchos límites $0/0$ son literalmente derivadas disfrazadas $f'(a)$, o cumplen $\\lim \\frac{N(x)}{D(x)} = \\frac{N'(a)}{D'(a)}$ si $0/0$.",
      "simple": "Si ya sabes derivar potencias, derivar arriba y abajo por separado comprueba cualquier límite $0/0$ en segundos.",
      "steps": [
        "Verifica primero que realmente da $0/0$ al sustituir $x = a$.",
        "Deriva por separado el numerador y el denominador (NO uses regla del cociente).",
        "Evalúa nuevamente en $x = a$."
      ],
      "miniExample": "En $\\lim_{x\\to 3}\\frac{x^2-9}{x^2-x-6}$, derivando arriba/abajo sale $\\frac{2x}{2x-1}$ en $x=3 \\implies \\frac{6}{5}$.",
      "moreExamples": [
        {
          "title": "Reconocimiento directo como derivada en un punto",
          "problem": "Evalúa $\\lim_{x \\to 2} \\frac{x^5 - 32}{x - 2}$ interpretándolo como $f'(2)$.",
          "steps": [
            "Identifica $f(x) = x^5$ con $f(2) = 32$; el límite es exactamente $f'(2)$.",
            "Como $f'(x) = 5x^4$, evalúa $f'(2) = 5(2^4) = 80$."
          ],
          "result": "$80$"
        },
        {
          "title": "Verificación rápida por L'Hôpital en forma $0/0$",
          "problem": "Comprueba $\\lim_{x \\to 4} \\frac{\\sqrt{x} - 2}{x^2 - 16}$.",
          "steps": [
            "Ambas partes tienden a $0$; deriva numerador y denominador por separado: $\\frac{\\frac{1}{2\\sqrt{x}}}{2x}$.",
            "Evalúa en $x = 4$: $\\frac{1/4}{8} = \\frac{1}{32}$."
          ],
          "result": "$\\frac{1}{32}$"
        }
      ],
      "tags": [
        "limites",
        "lhopital",
        "derivadas"
      ],
      "solverMethodId": "symbolic-diff"
    },
    {
      "id": "regla-lhopital-completa",
      "badge": "Forma 6 · L'Hôpital completo",
      "title": "Regla de L'Hôpital completa ($0/0$, $\\infty/\\infty$, $0\\cdot\\infty$, $\\infty-\\infty$, $1^\\infty$)",
      "when": "Cuando tienes formas indeterminadas $0/0$ o $\\infty/\\infty$, o productos/potencias transformables a cociente con exponenciales y logaritmos.",
      "idea": "Deriva numerador y denominador por separado ($\\lim \\frac{f}{g} = \\lim \\frac{f'}{g'}$) SOLO tras verificar $0/0$ o $\\infty/\\infty$; para $1^\\infty$ o $0^0$ aplica $\\ln(L)$.",
      "simple": "Si arriba y abajo dan $0$ (o $\\infty$), derivas lo de arriba aparte y lo de abajo aparte. ¡Nunca uses la regla del cociente y siempre revisa que siga siendo $0/0$!",
      "steps": [
        "Comprueba que el límite sea $0/0$ o $\\infty/\\infty$ (si es $0\\cdot\\infty$ reescribe como $\\frac{f}{1/g}$; si es $1^\\infty$ toma $\\ln L$).",
        "Aplica $\\lim \\frac{f(x)}{g(x)} = \\lim \\frac{f'(x)}{g'(x)}$ derivando por separado.",
        "Evalúa de nuevo; repite únicamente si persiste la indeterminación $0/0$ o $\\infty/\\infty$."
      ],
      "miniExample": "$\\lim_{x\\to 0}\\frac{e^x - 1 - x}{x^2} \\stackrel{\\text{L'H}}{=} \\lim_{x\\to 0}\\frac{e^x - 1}{2x} \\stackrel{\\text{L'H}}{=} \\lim_{x\\to 0}\\frac{e^x}{2} = \\frac{1}{2}$.",
      "moreExamples": [
        {
          "title": "Indeterminación $0 \\cdot \\infty$",
          "problem": "Calcula $\\lim_{x\\to 0^+} x\\ln(x)$.",
          "steps": [
            "Reescribimos como cociente $\\infty/\\infty$: $\\lim_{x\\to 0^+} \\frac{\\ln x}{1/x}$.",
            "Aplicamos L'Hôpital: $\\lim_{x\\to 0^+} \\frac{1/x}{-1/x^2} = \\lim_{x\\to 0^+}(-x) = 0$."
          ],
          "result": "$0$"
        },
        {
          "title": "Indeterminación $\\infty - \\infty$",
          "problem": "Evalúa $\\lim_{x\\to 0} \\left(\\frac{1}{\\sin x} - \\frac{1}{x}\\right)$.",
          "steps": [
            "Juntamos en una sola fracción ($0/0$): $\\frac{x - \\sin x}{x\\sin x}$.",
            "Aplicamos L'Hôpital dos veces: $\\frac{1 - \\cos x}{\\sin x + x\\cos x} \\to \\frac{\\sin x}{2\\cos x - x\\sin x} \\to \\frac{0}{2} = 0$."
          ],
          "result": "$0$"
        }
      ],
      "tags": [
        "limites",
        "lhopital",
        "indeterminacion"
      ],
      "solverMethodId": "symbolic-diff"
    },
    {
      "id": "taylor-maclaurin-limites",
      "badge": "Forma 7 · Series de Taylor/Maclaurin",
      "title": "Aproximación por polinomios de Taylor / Maclaurin para indeterminaciones",
      "when": "En límites complejos cerca de $x = 0$ con sumas o productos de $\\sin x, \\cos x, e^x, \\ln(1+x)$ donde L'Hôpital sería largo.",
      "idea": "Sustituye cada función trascendente por sus primeros términos polinomiales ($\\sin x \\approx x - \\frac{x^3}{6}$, $\\cos x \\approx 1 - \\frac{x^2}{2}$, $e^x \\approx 1 + x + \\frac{x^2}{2}$, $\\ln(1+x) \\approx x - \\frac{x^2}{2}$).",
      "simple": "Cerca de $x = 0$, las funciones difíciles se comportan como polinomios sencillos. Reemplázalas y el límite se simplifica en dos renglones.",
      "steps": [
        "Identifica el grado del denominador (ej. $x^3$) para saber hasta qué orden expandir.",
        "Sustituye los desarrollos de Maclaurin manteniendo términos hasta ese grado $+\\;o(x^n)$.",
        "Cancela los términos principales y divide por la potencia dominante de $x$."
      ],
      "miniExample": "$\\lim_{x\\to 0}\\frac{\\sin x - x}{x^3} = \\lim_{x\\to 0}\\frac{(x - x^3/6 + o(x^3)) - x}{x^3} = -\\frac{1}{6}$.",
      "moreExamples": [
        {
          "title": "Límite con $\\ln(1+x)$ y $\\cos x$",
          "problem": "Evalúa $\\lim_{x\\to 0}\\dfrac{e^x - 1 - x}{1 - \\cos x}$.",
          "steps": [
            "Expandimos a orden $2$: numerador $(1 + x + \\frac{x^2}{2}) - 1 - x = \\frac{x^2}{2}$; denominador $1 - (1 - \\frac{x^2}{2}) = \\frac{x^2}{2}$.",
            "El cociente es $\\frac{x^2/2}{x^2/2} = 1$."
          ],
          "result": "$1$"
        },
        {
          "title": "Límite con $\\tan x - \\sin x$",
          "problem": "Calcula $\\lim_{x\\to 0}\\dfrac{\\tan x - \\sin x}{x^3}$.",
          "steps": [
            "Usamos $\\tan x = x + \\frac{x^3}{3} + o(x^3)$ y $\\sin x = x - \\frac{x^3}{6} + o(x^3)$.",
            "Restamos: $\\left(\\frac{1}{3} + \\frac{1}{6}\\right)x^3 = \\frac{1}{2}x^3$, dividimos entre $x^3$: $\\frac{1}{2}$."
          ],
          "result": "$\\dfrac{1}{2}$"
        }
      ],
      "tags": [
        "limites",
        "taylor",
        "maclaurin"
      ]
    }
  ],
  "examples": [
    {
      "title": "Límite indeterminado 0/0 resuelto mediante factorización",
      "problem": "Calcula el límite: $$\\lim_{x \\to 3} \\frac{x^2 - 9}{x^2 - x - 6}$$",
      "graphPayload": {
        "kind": "limit",
        "expr": "(x^2 - 9)/(x^2 - x - 6)",
        "tangentX": 3
      },
      "steps": [
        {
          "title": "Comprobar la indeterminación por sustitución directa",
          "math": "\\frac{3^2 - 9}{3^2 - 3 - 6} = \\frac{0}{0} \\quad (\\text{Indeterminación})",
          "reason": "Como ambos polinomios se anulan en x = 3, ambos son divisibles entre (x - 3)."
        },
        {
          "title": "Factorizar numerador y denominador",
          "math": "\\lim_{x \\to 3} \\frac{(x - 3)(x + 3)}{(x - 3)(x + 2)}",
          "reason": "x² - 9 = (x - 3)(x + 3) y x² - x - 6 = (x - 3)(x + 2)."
        },
        {
          "title": "Cancelar el factor común (x - 3) y evaluar en x = 3",
          "math": "\\lim_{x \\to 3} \\frac{x + 3}{x + 2} = \\frac{3 + 3}{3 + 2} = \\frac{6}{5} = 1.2",
          "reason": "Al desaparecer el factor que causaba el cero, evaluamos directamente."
        }
      ],
      "simple": "Sustituir $x=3$ da $0/0$, señal de que $(x-3)$ está escondido arriba y abajo. Factorizamos $x^2-9 = (x-3)(x+3)$ y abajo $(x-3)(x+2)$, tachamos $(x-3)$ y evaluamos en $3$ dando $6/5$.",
      "alternativeMethods": [
        {
          "methodId": "lim-factorizacion-ruffini",
          "badge": "Método 2 · División sintética directa por r = 3",
          "title": "Usar Ruffini sabiendo que $x=3$ es raíz garantizada",
          "when": "Útil si te cuesta factorizar el trinomio por tanteo.",
          "steps": [
            "Arriba: $[1, 0, -9]$ dividido entre $3$ da $[1, 3]$ $\\implies (x + 3)$ resto $0$.",
            "Abajo: $[1, -1, -6]$ dividido entre $3$ da $[1, 2]$ $\\implies (x + 2)$ resto $0$.",
            "El límite simplificado es $\\lim_{x\\to 3} \\frac{x+3}{x+2} = \\frac{6}{5}$."
          ],
          "result": "$\\frac{6}{5}$",
          "simple": "Como ya sabes que el $3$ anula a ambos, Ruffini saca los factores limpios automáticamente."
        },
        {
          "methodId": "lim-lhopital-vista",
          "badge": "Método 3 · Traslación x = 3 + h y Regla de L'Hôpital",
          "title": "Evaluar cerca de cero ($h \\to 0$) o derivada en $x=3$",
          "when": "Comprobación rápida alternativa.",
          "steps": [
            "Con $x = 3 + h$: $\\frac{(3+h)^2 - 9}{(3+h)^2 - (3+h) - 6} = \\frac{6h + h^2}{5h + h^2} = \\frac{6+h}{5+h} \\xrightarrow{h\\to 0} \\frac{6}{5}$.",
            "Con L'Hôpital ($0/0$): $\\lim_{x\\to 3} \\frac{2x}{2x-1} = \\frac{6}{5}$."
          ],
          "result": "$\\frac{6}{5}$",
          "simple": "Tanto moviendo $x=3+h$ como derivando arriba y abajo obtienes el mismo $6/5$."
        }
      ],
      "methodId": "lim-factorizacion-ruffini"
    },
    {
      "title": "Límite indeterminado 0/0 resuelto mediante racionalización con conjugado",
      "problem": "Calcula el límite con radicales: $$\\lim_{x \\to 0} \\frac{\\sqrt{x + 4} - 2}{x}$$",
      "graphPayload": {
        "kind": "limit",
        "expr": "(sqrt(x + 4) - 2)/x",
        "tangentX": 0
      },
      "steps": [
        {
          "title": "Verificar la indeterminación 0/0 y multiplicar por el conjugado",
          "math": "\\lim_{x \\to 0} \\frac{(\\sqrt{x + 4} - 2)(\\sqrt{x + 4} + 2)}{x(\\sqrt{x + 4} + 2)}",
          "reason": "Multiplicamos numerador y denominador por (√(x+4) + 2)."
        },
        {
          "title": "Aplicar diferencia de cuadrados en el numerador",
          "math": "\\lim_{x \\to 0} \\frac{(x + 4) - 4}{x(\\sqrt{x + 4} + 2)} = \\lim_{x \\to 0} \\frac{x}{x(\\sqrt{x + 4} + 2)}",
          "reason": "(√(x+4))² - 2² = x + 4 - 4 = x."
        },
        {
          "title": "Cancelar el factor x y sustituir x = 0",
          "math": "\\lim_{x \\to 0} \\frac{1}{\\sqrt{x + 4} + 2} = \\frac{1}{\\sqrt{4} + 2} = \\frac{1}{2 + 2} = \\frac{1}{4}",
          "reason": "El límite existe y vale exactamente 1/4 = 0.25."
        }
      ],
      "simple": "Como $x=0$ da $0/0$ y arriba hay una raíz cuadrada, multiplicamos por $\\sqrt{x+4}+2$ arriba y abajo: la raíz se quita arriba quedando solo $x$, que tacha la $x$ de abajo y deja $1/(2+2)=1/4$.",
      "alternativeMethods": [
        {
          "methodId": "lim-cambio-variable",
          "badge": "Método 2 · Cambio de variable u = √(x + 4)",
          "title": "Eliminar la raíz sustituyendo $x = u^2 - 4$",
          "when": "Convierte la raíz en una simple factorización algebraica.",
          "steps": [
            "Sea $u = \\sqrt{x + 4}$. Entonces $u^2 = x + 4 \\implies x = u^2 - 4$, y cuando $x \\to 0$, $u \\to \\sqrt{4} = 2$.",
            "Reescribe el límite: $\\lim_{u\\to 2} \\frac{u - 2}{u^2 - 4} = \\lim_{u\\to 2} \\frac{u - 2}{(u - 2)(u + 2)}$.",
            "Cancela $(u - 2)$ y evalúa en $u = 2$: $\\frac{1}{2 + 2} = \\frac{1}{4}$."
          ],
          "result": "$\\frac{1}{4}$",
          "simple": "Llamando $u$ a la raíz cuadrada el límite se vuelve una fracción polinomial facilísima."
        },
        {
          "methodId": "lim-lhopital-vista",
          "badge": "Método 3 · Reconocerlo como la derivada de √t en t = 4",
          "title": "Interpretación directa como $f'(4)$ para $f(t)=\\sqrt{t}$",
          "when": "Conexión profunda con el concepto de derivada.",
          "steps": [
            "Observa que $\\lim_{x\\to 0}\\frac{\\sqrt{4+x}-\\sqrt{4}}{x}$ es exactamente la definición de $f'(4)$ para $f(t)=\\sqrt{t}$.",
            "Como $\\frac{d}{dt}(\\sqrt{t}) = \\frac{1}{2\\sqrt{t}}$, en $t=4$ vale $\\frac{1}{2\\sqrt{4}} = \\frac{1}{4}$."
          ],
          "result": "$\\frac{1}{4}$",
          "simple": "Ese límite es literalmente la definición de derivada de $\\sqrt{t}$ evaluada en $4$."
        }
      ],
      "methodId": "lim-conjugado"
    },
    {
      "title": "Límite indeterminado 0/0 combinando diferencia de cubos y cuadrados",
      "problem": "Calcula el límite: $$\\lim_{x \\to 2} \\frac{x^3 - 8}{x^2 - 4}$$",
      "graphPayload": {
        "kind": "limit",
        "expr": "(x^3 - 8)/(x^2 - 4)",
        "tangentX": 2
      },
      "steps": [
        {
          "title": "Verificar la forma 0/0 y factorizar ambos polinomios",
          "math": "\\frac{2^3 - 8}{2^2 - 4} = \\frac{0}{0} \\implies \\lim_{x \\to 2} \\frac{(x - 2)(x^2 + 2x + 4)}{(x - 2)(x + 2)}",
          "reason": "Aplicamos diferencia de cubos a³ - b³ = (a-b)(a²+ab+b²) arriba y diferencia de cuadrados abajo."
        },
        {
          "title": "Cancelar (x - 2) (válido porque x ≠ 2) y evaluar",
          "math": "\\lim_{x \\to 2} \\frac{x^2 + 2x + 4}{x + 2} = \\frac{4 + 4 + 4}{2 + 2} = \\frac{12}{4} = 3",
          "reason": "El límite bilateral es exactamente 3."
        }
      ],
      "simple": "En $x=2$ vuelve a salir $0/0$; abrimos $x^3-8$ con diferencia de cubos y $x^2-4$ con diferencia de cuadrados, cancelamos el culpable $(x-2)$ y evaluamos $(4+4+4)/(2+2) = 3$.",
      "alternativeMethods": [
        {
          "methodId": "lim-factorizacion-ruffini",
          "badge": "Método 2 · División sintética por r = 2",
          "title": "Construir el cociente sin recordar la fórmula de cubos",
          "when": "Útil si no memorizaste $a^3-b^3$.",
          "steps": [
            "Divide sintéticamente $[1, 0, 0, -8]$ entre $2$ $\\implies (x-2)(x^2+2x+4)$.",
            "Divide $[1, 0, -4]$ entre $2$ $\\implies (x-2)(x+2)$.",
            "Cancela $(x-2)$ ($\\because x \\neq 2$ en el límite) y evalúa en $x=2$: $\\frac{12}{4} = 3$."
          ],
          "result": "$3$",
          "simple": "Dividiendo ambos polinomios entre $(x-2)$ en tabla sale directo el mismo cociente."
        },
        {
          "methodId": "lim-lhopital-vista",
          "badge": "Método 3 · Traslación x = 2 + h y L'Hôpital",
          "title": "Sustitución $x = 2 + h$ (o derivación arriba/abajo)",
          "when": "Dos comprobaciones instantáneas.",
          "steps": [
            "Con $x = 2 + h$: $\\frac{(2+h)^3 - 8}{(2+h)^2 - 4} = \\frac{12h + 6h^2 + h^3}{4h + h^2} = \\frac{12 + 6h + h^2}{4 + h} \\xrightarrow{h\\to 0} \\frac{12}{4} = 3$.",
            "Con L'Hôpital ($0/0$): $\\lim_{x\\to 2}\\frac{3x^2}{2x} = \\frac{12}{4} = 3$."
          ],
          "result": "$3$",
          "simple": "Derivando arriba ($3x^2$) y abajo ($2x$) y metiendo $x=2$ da $12/4 = 3$ de inmediato."
        }
      ],
      "methodId": "lim-conjugado"
    }
  ],
  "commonMistakes": [
    {
      "title": "Olvidar escribir el símbolo de límite hasta el paso en que se evalúa x = a",
      "wrong": "$\\lim_{x \\to 4} \\frac{x^2 - 16}{x - 4} = x + 4 = 8$",
      "right": "$\\lim_{x \\to 4} \\frac{x^2 - 16}{x - 4} = \\lim_{x \\to 4} (x + 4) = 4 + 4 = 8$",
      "advice": "En notación matemática rigurosa, el operador $\\lim_{x \\to a}$ debe mantenerse en cada paso mientras siga apareciendo la variable $x$.",
      "simple": "Nunca borres el texto $\\lim_{x\\to a}$ mientras sigues manipulando álgebra con $x$; solo desaparece en el renglón donde reemplazas todas las $x$ por el número $a$.",
      "methodId": "lim-cambio-variable"
    },
    {
      "title": "Expandir el término que NO tiene raíces al racionalizar",
      "wrong": "Multiplicar $x(\\sqrt{x+4} + 2) = x\\sqrt{x+4} + 2x$ en el denominador",
      "right": "Dejarlo factorizado como $x(\\sqrt{x+4} + 2)$ para poder cancelar $x$ de inmediato",
      "advice": "Solo desarrolla el producto de los dos binomios conjugados; deja el otro lado factorizado.",
      "simple": "No multipliques los paréntesis del lado que no tiene conjugados, o taparás el factor $(x-a)$ que necesitas cancelar.",
      "methodId": "lim-conjugado"
    }
  ],
  "exercises": [
    {
      "id": "lim-2-ex1",
      "level": "basico",
      "statement": "Resuelve el límite indeterminado mediante factorización: $\\lim_{x \\to 4} \\frac{x^2 - 16}{x - 4}$",
      "answer": "8",
      "alternatives": [
        "8"
      ],
      "placeholder": "Valor del límite...",
      "whyCorrect": "Factorizando $x^2 - 16 = (x - 4)(x + 4)$ y cancelando $(x - 4)$, resulta $\\lim_{x \\to 4} (x + 4) = 8$.",
      "reviewTip": "Factoriza el numerador como diferencia de cuadrados $(x - 4)(x + 4)$ y simplifica $(x - 4)$.",
      "hints": [
        "Al sustituir $x = 4$ se obtiene $\\frac{0}{0}$. Factoriza el numerador $x^2 - 16$ como diferencia de cuadrados.",
        "$x^2 - 16 = (x - 4)(x + 4)$.",
        "Cancela $(x - 4)$ con el denominador y evalúa $x + 4$ en $x = 4$."
      ],
      "solutionSteps": [
        "$\\lim_{x \\to 4} \\frac{(x - 4)(x + 4)}{x - 4} = \\lim_{x \\to 4} (x + 4) = 4 + 4 = 8$."
      ],
      "methodId": "lim-factorizacion-ruffini",
      "hintsByMethod": {
        "lim-factorizacion-ruffini": [
          "Al sustituir $x = 4$ se obtiene $\\frac{0}{0}$. Factoriza el numerador $x^2 - 16$ como diferencia de cuadrados.",
          "$x^2 - 16 = (x - 4)(x + 4)$.",
          "Cancela $(x - 4)$ con el denominador y evalúa $x + 4$ en $x = 4$."
        ],
        "lim-conjugado": [
          "Usando el enfoque **Racionalización de raíces cuadradas arriba y/o abajo**: Multiplica numerador y denominador por el conjugado del término radical.",
          "$x^2 - 16 = (x - 4)(x + 4)$.",
          "Cancela $(x - 4)$ con el denominador y evalúa $x + 4$ en $x = 4$."
        ],
        "taylor-maclaurin-limites": [
          "Enfoque alternativo (**Series de Taylor/Maclaurin**): Identifica el grado del denominador (ej. $x^3$) para saber hasta qué orden expandir.",
          "$x^2 - 16 = (x - 4)(x + 4)$.",
          "Cancela $(x - 4)$ con el denominador y evalúa $x + 4$ en $x = 4$."
        ]
      }
    },
    {
      "id": "lim-2-ex2",
      "level": "intermedio",
      "statement": "Calcula el límite factorizando ambos trinomios: $\\lim_{x \\to 2} \\frac{x^2 - 5x + 6}{x^2 - 4}$",
      "answer": "-1/4",
      "alternatives": [
        "-1/4",
        "-0.25"
      ],
      "placeholder": "Ej: -1/4 o -0.25",
      "whyCorrect": "Como $x^2 - 5x + 6 = (x - 2)(x - 3)$ y $x^2 - 4 = (x - 2)(x + 2)$, al cancelar $(x - 2)$ y evaluar en $x = 2$ se obtiene $\\frac{2 - 3}{2 + 2} = -\\frac{1}{4}$.",
      "reviewTip": "Factoriza el numerador en $(x - 2)(x - 3)$ y el denominador en $(x - 2)(x + 2)$, cancela $(x - 2)$ y sustituye $x = 2$.",
      "hints": [
        "Tanto el numerador como el denominador valen $0$ en $x = 2$. Factoriza ambos buscando el factor $(x - 2)$.",
        "El numerador es $x^2 - 5x + 6 = (x - 2)(x - 3)$ y el denominador es $x^2 - 4 = (x - 2)(x + 2)$.",
        "Cancela $(x - 2)$ y evalúa $\\frac{x - 3}{x + 2}$ en $x = 2$."
      ],
      "solutionSteps": [
        "$\\lim_{x \\to 2} \\frac{(x - 2)(x - 3)}{(x - 2)(x + 2)} = \\lim_{x \\to 2} \\frac{x - 3}{x + 2} = \\frac{2 - 3}{2 + 2} = -\\frac{1}{4}$."
      ],
      "methodId": "lim-traslacion-h",
      "hintsByMethod": {
        "lim-traslacion-h": [
          "Tanto el numerador como el denominador valen $0$ en $x = 2$. Factoriza ambos buscando el factor $(x - 2)$.",
          "El numerador es $x^2 - 5x + 6 = (x - 2)(x - 3)$ y el denominador es $x^2 - 4 = (x - 2)(x + 2)$.",
          "Cancela $(x - 2)$ y evalúa $\\frac{x - 3}{x + 2}$ en $x = 2$."
        ],
        "lim-factorizacion-ruffini": [
          "Usando el enfoque **Extraer $(x - a)$ por productos notables o División Sintética**: Confirma que la sustitución en $x = a$ da $0/0$.",
          "El numerador es $x^2 - 5x + 6 = (x - 2)(x - 3)$ y el denominador es $x^2 - 4 = (x - 2)(x + 2)$.",
          "Cancela $(x - 2)$ y evalúa $\\frac{x - 3}{x + 2}$ en $x = 2$."
        ]
      }
    },
    {
      "id": "lim-2-ex3",
      "level": "avanzado",
      "statement": "Calcula el límite mediante racionalización: $\\lim_{x \\to 9} \\frac{\\sqrt{x} - 3}{x - 9}$",
      "answer": "1/6",
      "alternatives": [
        "1/6",
        "0.1667"
      ],
      "placeholder": "Ej: 1/6",
      "whyCorrect": "Multiplicando por el conjugado $(\\sqrt{x} + 3)$, el numerador queda $x - 9$, que al cancelarse da $\\lim_{x \\to 9} \\frac{1}{\\sqrt{x} + 3} = \\frac{1}{6}$.",
      "reviewTip": "Multiplica numerador y denominador por $(\\sqrt{x} + 3)$, cancela $(x - 9)$ y sustituye $x = 9$.",
      "hints": [
        "Multiplica numerador y denominador por el conjugado del numerador: $(\\sqrt{x} + 3)$.",
        "En el numerador obtienes $(\\sqrt{x})^2 - 3^2 = x - 9$, que se cancela con el $(x - 9)$ del denominador.",
        "Sustituye $x = 9$ en la expresión reducida $\\frac{1}{\\sqrt{x} + 3}$."
      ],
      "solutionSteps": [
        "$\\lim_{x \\to 9} \\frac{(\\sqrt{x} - 3)(\\sqrt{x} + 3)}{(x - 9)(\\sqrt{x} + 3)} = \\lim_{x \\to 9} \\frac{x - 9}{(x - 9)(\\sqrt{x} + 3)}$.",
        "$\\lim_{x \\to 9} \\frac{1}{\\sqrt{x} + 3} = \\frac{1}{3 + 3} = \\frac{1}{6}$."
      ],
      "methodId": "lim-conjugado",
      "hintsByMethod": {
        "lim-conjugado": [
          "Multiplica numerador y denominador por el conjugado del numerador: $(\\sqrt{x} + 3)$.",
          "En el numerador obtienes $(\\sqrt{x})^2 - 3^2 = x - 9$, que se cancela con el $(x - 9)$ del denominador.",
          "Sustituye $x = 9$ en la expresión reducida $\\frac{1}{\\sqrt{x} + 3}$."
        ],
        "lim-factorizacion-ruffini": [
          "Usando el enfoque **Extraer $(x - a)$ por productos notables o División Sintética**: Confirma que la sustitución en $x = a$ da $0/0$.",
          "En el numerador obtienes $(\\sqrt{x})^2 - 3^2 = x - 9$, que se cancela con el $(x - 9)$ del denominador.",
          "Sustituye $x = 9$ en la expresión reducida $\\frac{1}{\\sqrt{x} + 3}$."
        ]
      }
    },
    {
      "id": "lim-2-ex4",
      "level": "avanzado",
      "statement": "Resuelve usando factorización de diferencia de cubos: $\\lim_{x \\to 2} \\frac{x^3 - 8}{x - 2}$",
      "answer": "12",
      "alternatives": [
        "12"
      ],
      "placeholder": "Valor del límite...",
      "whyCorrect": "Al factorizar $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$ y cancelar $(x - 2)$, evaluamos $2^2 + 2(2) + 4 = 12$.",
      "reviewTip": "Aplica $x^3 - 2^3 = (x - 2)(x^2 + 2x + 4)$, cancela $(x - 2)$ y sustituye $x = 2$.",
      "hints": [
        "Factoriza el numerador como diferencia de cubos: $x^3 - 2^3 = (x - 2)(x^2 + 2x + 4)$.",
        "Cancela el factor $(x - 2)$ con el denominador.",
        "Evalúa el trinomio resultante $x^2 + 2x + 4$ en $x = 2$."
      ],
      "solutionSteps": [
        "$\\lim_{x \\to 2} \\frac{(x - 2)(x^2 + 2x + 4)}{x - 2} = \\lim_{x \\to 2} (x^2 + 2x + 4) = 4 + 4 + 4 = 12$."
      ],
      "methodId": "lim-factorizacion-ruffini",
      "hintsByMethod": {
        "lim-factorizacion-ruffini": [
          "Factoriza el numerador como diferencia de cubos: $x^3 - 2^3 = (x - 2)(x^2 + 2x + 4)$.",
          "Cancela el factor $(x - 2)$ con el denominador.",
          "Evalúa el trinomio resultante $x^2 + 2x + 4$ en $x = 2$."
        ],
        "lim-conjugado": [
          "Usando el enfoque **Racionalización de raíces cuadradas arriba y/o abajo**: Multiplica numerador y denominador por el conjugado del término radical.",
          "Cancela el factor $(x - 2)$ con el denominador.",
          "Evalúa el trinomio resultante $x^2 + 2x + 4$ en $x = 2$."
        ],
        "lim-cambio-variable": [
          "Enfoque alternativo (**Cambio de Variable Racionalizador**): Define $u = \\sqrt[n]{g(x)}$, despeja $x$ en términos de $u$ y calcula el nuevo destino de $u$ cuando $x \\to a$.",
          "Cancela el factor $(x - 2)$ con el denominador.",
          "Evalúa el trinomio resultante $x^2 + 2x + 4$ en $x = 2$."
        ]
      }
    },
    {
      "id": "lim-2-ex5",
      "level": "avanzado",
      "statement": "Al calibrar un amortiguador en torno al instante crítico $t = 5\\text{ s}$, la respuesta promedio es $D(t) = \\frac{t^2 - 25}{t - 5}$. Calcula el valor al que converge el sistema cuando $t \\to 5$.",
      "answer": "10",
      "alternatives": [
        "10"
      ],
      "placeholder": "Valor límite...",
      "whyCorrect": "Factorizando el numerador $(t - 5)(t + 5)$ y cancelando $(t - 5)$ para $t \\neq 5$, queda $t + 5 \\to 5 + 5 = 10$.",
      "reviewTip": "Si al evaluar obtienes $\\frac{0}{0}$, factoriza el numerador para simplificar el factor que se anula.",
      "hints": [
        "Factoriza la diferencia de cuadrados $t^2 - 25 = (t - 5)(t + 5)$.",
        "Cancela el factor común $(t - 5)$ del denominador.",
        "Evalúa $t + 5$ en $t = 5$."
      ],
      "solutionSteps": [
        "$\\lim_{t \\to 5} \\frac{(t - 5)(t + 5)}{t - 5} = \\lim_{t \\to 5}(t + 5) = 5 + 5 = 10$."
      ],
      "methodId": "lim-lhopital-vista",
      "hintsByMethod": {
        "lim-lhopital-vista": [
          "Factoriza la diferencia de cuadrados $t^2 - 25 = (t - 5)(t + 5)$.",
          "Cancela el factor común $(t - 5)$ del denominador.",
          "Evalúa $t + 5$ en $t = 5$."
        ],
        "lim-factorizacion-ruffini": [
          "Usando el enfoque **Extraer $(x - a)$ por productos notables o División Sintética**: Confirma que la sustitución en $x = a$ da $0/0$.",
          "Cancela el factor común $(t - 5)$ del denominador.",
          "Evalúa $t + 5$ en $t = 5$."
        ],
        "lim-traslacion-h": [
          "Enfoque alternativo (**Definición / Traslación h = x - a**): Haz $x = a + h$, de modo que cuando $x \\to a$, entonces $h \\to 0$.",
          "Cancela el factor común $(t - 5)$ del denominador.",
          "Evalúa $t + 5$ en $t = 5$."
        ]
      }
    },
    {
      "id": "lim-2-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Calcula $$\\lim_{x \\to 3} \\frac{x^2 - 9}{x^2 - x - 6}$$",
      "answer": "6/5",
      "alternatives": [
        "6/5",
        "1.2"
      ],
      "placeholder": "Ej: 6/5 o 1.2",
      "whyCorrect": "Factorizando ambos polinomios se cancela $(x - 3)$: $\\frac{(x - 3)(x + 3)}{(x - 3)(x + 2)} = \\frac{x + 3}{x + 2} \\xrightarrow{x \\to 3} \\frac{6}{5}$.",
      "reviewTip": "Al detectar la forma $0/0$ en $x = 3$, tanto el numerador como el denominador contienen el factor común $(x - 3)$.",
      "hints": [
        "Verifica la indeterminación $0/0$ en $x = 3$: $\\frac{9 - 9}{9 - 3 - 6} = \\frac{0}{0}$.",
        "Factoriza $x^2 - 9 = (x - 3)(x + 3)$ y $x^2 - x - 6 = (x - 3)(x + 2)$.",
        "Cancela $(x - 3)$ y evalúa $\\frac{x + 3}{x + 2}$ en $x = 3$."
      ],
      "solutionSteps": [
        "Al sustituir $x = 3$ obtenemos la forma indeterminada $\\frac{3^2 - 9}{3^2 - 3 - 6} = \\frac{0}{0}$.",
        "Factorizamos numerador y denominador: $\\frac{(x - 3)(x + 3)}{(x - 3)(x + 2)}$, y cancelamos $(x - 3)$ para $x \\neq 3$.",
        "Evaluamos el límite reducido: $\\lim_{x \\to 3} \\frac{x + 3}{x + 2} = \\frac{3 + 3}{3 + 2} = \\frac{6}{5} = 1.2$."
      ],
      "methodId": "lim-factorizacion-ruffini",
      "hintsByMethod": {
        "lim-factorizacion-ruffini": [
          "Factoriza arriba $(x - 3)(x + 3)$ y abajo $(x - 3)(x + 2)$.",
          "Cancela el factor común $(x - 3)$.",
          "Sustituye $x = 3$ en $\\frac{x + 3}{x + 2}$ para obtener $\\frac{6}{5}$."
        ],
        "lim-lhopital-vista": [
          "Como es forma $0/0$, deriva numerador y denominador por separado: $\\frac{2x}{2x - 1}$.",
          "Evalúa en $x = 3$: $\\frac{2(3)}{2(3) - 1}$.",
          "Obtienes $\\frac{6}{5}$."
        ]
      }
    },
    {
      "id": "lim-2-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Calcula $$\\lim_{x \\to 0} \\frac{\\sqrt{x + 16} - 4}{x}$$",
      "answer": "1/8",
      "alternatives": [
        "1/8",
        "0.125"
      ],
      "placeholder": "Ej: 1/8 o 0.125",
      "whyCorrect": "Multiplicando por el conjugado $\\sqrt{x + 16} + 4$ resulta $\\frac{(x + 16) - 16}{x(\\sqrt{x + 16} + 4)} = \\frac{1}{\\sqrt{x + 16} + 4} \\xrightarrow{x \\to 0} \\frac{1}{8}$.",
      "reviewTip": "No expandas el denominador al racionalizar; deja $x(\\sqrt{x + 16} + 4)$ factorizado para cancelar la $x$ directamente.",
      "hints": [
        "En $x = 0$ resulta $\\frac{\\sqrt{16} - 4}{0} = \\frac{0}{0}$; multiplica arriba y abajo por el conjugado $\\sqrt{x + 16} + 4$.",
        "Aplica $(a - b)(a + b) = a^2 - b^2$ en el numerador: $(x + 16) - 16 = x$.",
        "Cancela $x$ y evalúa $\\frac{1}{\\sqrt{x + 16} + 4}$ en $x = 0$."
      ],
      "solutionSteps": [
        "Verificamos la indeterminación $\\frac{0}{0}$ en $x = 0$ y multiplicamos por el conjugado: $\\frac{\\sqrt{x + 16} - 4}{x} \\cdot \\frac{\\sqrt{x + 16} + 4}{\\sqrt{x + 16} + 4}$.",
        "Simplificamos el numerador con diferencia de cuadrados: $\\frac{(x + 16) - 16}{x(\\sqrt{x + 16} + 4)} = \\frac{x}{x(\\sqrt{x + 16} + 4)} = \\frac{1}{\\sqrt{x + 16} + 4}$.",
        "Evaluamos en $x = 0$: $\\frac{1}{\\sqrt{16} + 4} = \\frac{1}{4 + 4} = \\frac{1}{8} = 0.125$."
      ],
      "methodId": "lim-conjugado",
      "hintsByMethod": {
        "lim-conjugado": [
          "Multiplica numerador y denominador por $\\sqrt{x + 16} + 4$.",
          "Simplifica el numerador a $x$ y cancela con la $x$ del denominador.",
          "Evalúa $\\frac{1}{\\sqrt{16} + 4} = \\frac{1}{8}$."
        ],
        "lim-lhopital-vista": [
          "Reconoce el límite como la derivada de $f(t) = \\sqrt{t}$ evaluada en $t = 16$.",
          "Como $f'(t) = \\frac{1}{2\\sqrt{t}}$, evalúa en $t = 16$.",
          "Obtienes $\\frac{1}{2\\sqrt{16}} = \\frac{1}{8}$."
        ]
      }
    },
    {
      "id": "lim-2-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Calcula $$\\lim_{x \\to 8} \\frac{\\sqrt[3]{x} - 2}{x - 8}$$",
      "answer": "1/12",
      "alternatives": [
        "1/12"
      ],
      "placeholder": "Ej: 1/12",
      "whyCorrect": "Con el cambio $u = \\sqrt[3]{x}$ ($u \\to 2$, $x = u^3$), el límite pasa a $\\lim_{u \\to 2} \\frac{u - 2}{u^3 - 8} = \\lim_{u \\to 2} \\frac{1}{u^2 + 2u + 4} = \\frac{1}{12}$.",
      "reviewTip": "El cambio de variable $u = \\sqrt[3]{x}$ elimina la raíz cúbica y convierte $x - 8$ en la diferencia de cubos $u^3 - 2^3$.",
      "hints": [
        "Define el cambio de variable $u = \\sqrt[3]{x}$, de modo que $x = u^3$ y cuando $x \\to 8$, entonces $u \\to 2$.",
        "Reescribe el límite como $\\lim_{u \\to 2} \\frac{u - 2}{u^3 - 8}$ y factoriza $u^3 - 8 = (u - 2)(u^2 + 2u + 4)$.",
        "Cancela $(u - 2)$ y evalúa $\\frac{1}{u^2 + 2u + 4}$ en $u = 2$."
      ],
      "solutionSteps": [
        "Hacemos el cambio de variable $u = \\sqrt[3]{x}$, por lo que $x = u^3$ y $x \\to 8 \\iff u \\to 2$.",
        "Sustituimos y factorizamos la diferencia de cubos: $\\lim_{u \\to 2} \\frac{u - 2}{u^3 - 8} = \\lim_{u \\to 2} \\frac{u - 2}{(u - 2)(u^2 + 2u + 4)}$.",
        "Cancelamos $(u - 2)$ y evaluamos en $u = 2$: $\\frac{1}{2^2 + 2(2) + 4} = \\frac{1}{4 + 4 + 4} = \\frac{1}{12}$."
      ],
      "methodId": "lim-cambio-variable",
      "hintsByMethod": {
        "lim-cambio-variable": [
          "Haz $u = \\sqrt[3]{x} \\implies x = u^3$ con $u \\to 2$.",
          "Factoriza $u^3 - 8 = (u - 2)(u^2 + 2u + 4)$ y cancela $(u - 2)$.",
          "Evalúa $\\frac{1}{2^2 + 2(2) + 4} = \\frac{1}{12}$."
        ],
        "lim-factorizacion-ruffini": [
          "Escribe $x - 8 = (\\sqrt[3]{x})^3 - 2^3 = (\\sqrt[3]{x} - 2)(\\sqrt[3]{x^2} + 2\\sqrt[3]{x} + 4)$.",
          "Cancela el factor común $(\\sqrt[3]{x} - 2)$.",
          "Evalúa en $x = 8$: $\\frac{1}{4 + 4 + 4} = \\frac{1}{12}$."
        ],
        "lim-lhopital-vista": [
          "Aplica L'Hôpital derivando arriba y abajo respecto a $x$: $\\frac{\\frac{1}{3}x^{-2/3}}{1}$.",
          "Evalúa en $x = 8$ usando $8^{2/3} = 4$.",
          "Obtienes $\\frac{1}{3 \\cdot 4} = \\frac{1}{12}$."
        ]
      }
    },
    {
      "id": "lim-2-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "lim-conjugado",
      "statement": "Calcula el valor exacto del límite indeterminado mediante doble racionalización (como fracción irreducible): $$\\lim_{x \\to 4} \\frac{\\sqrt{x + 5} - 3}{\\sqrt{x} - 2}$$",
      "answer": "2/3",
      "alternatives": [
        "2/3"
      ],
      "placeholder": "Fracción irreducible (ej. 2/3)...",
      "whyCorrect": "Al multiplicar por ambos conjugados $(\\sqrt{x + 5} + 3)$ y $(\\sqrt{x} + 2)$, aparece el factor común $(x - 4)$ arriba y abajo. Cancelando $(x - 4)$ ($\\because x \\neq 4$), queda $\\lim_{x \\to 4} \\frac{\\sqrt{x} + 2}{\\sqrt{x + 5} + 3} = \\frac{4}{6} = \\frac{2}{3}$.",
      "reviewTip": "Cuando hay raíces tanto en el numerador como en el denominador y aparece $\\frac{0}{0}$, multiplica simultáneamente por los conjugados de ambos términos.",
      "hints": [
        "Comprueba que al sustituir $x = 4$ se obtiene la indeterminación $\\frac{3 - 3}{2 - 2} = \\frac{0}{0}$.",
        "Multiplica numerador y denominador por $(\\sqrt{x + 5} + 3)(\\sqrt{x} + 2)$ para obtener $\\frac{((x + 5) - 9)(\\sqrt{x} + 2)}{(x - 4)(\\sqrt{x + 5} + 3)}$.",
        "Cancela $(x - 4)$ ($\\because x \\neq 4$ en el límite) y evalúa $\\frac{\\sqrt{4} + 2}{\\sqrt{9} + 3}$."
      ],
      "solutionSteps": [
        "Verificamos la forma indeterminada $\\frac{0}{0}$ en $x = 4$ y multiplicamos arriba y abajo por ambos conjugados (ambos positivos cerca de $4$): $\\lim_{x \\to 4} \\frac{(\\sqrt{x + 5} - 3)(\\sqrt{x + 5} + 3)(\\sqrt{x} + 2)}{(\\sqrt{x} - 2)(\\sqrt{x} + 2)(\\sqrt{x + 5} + 3)}$.",
        "Aplicamos diferencia de cuadrados: $= \\lim_{x \\to 4} \\frac{(x - 4)(\\sqrt{x} + 2)}{(x - 4)(\\sqrt{x + 5} + 3)}$.",
        "Cancelamos $(x - 4)$ ($\\because x \\neq 4$ en el entorno del límite) y evaluamos: $= \\lim_{x \\to 4} \\frac{\\sqrt{x} + 2}{\\sqrt{x + 5} + 3} = \\frac{2 + 2}{3 + 3} = \\frac{4}{6} = \\frac{2}{3} \\implies \\therefore\\; \\frac{2}{3} \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "lim-conjugado": [
          "Comprueba que al sustituir $x = 4$ se obtiene la indeterminación $\\frac{3 - 3}{2 - 2} = \\frac{0}{0}$.",
          "Multiplica numerador y denominador por $(\\sqrt{x + 5} + 3)(\\sqrt{x} + 2)$ para obtener $\\frac{((x + 5) - 9)(\\sqrt{x} + 2)}{(x - 4)(\\sqrt{x + 5} + 3)}$.",
          "Cancela $(x - 4)$ ($\\because x \\neq 4$ en el límite) y evalúa $\\frac{\\sqrt{4} + 2}{\\sqrt{9} + 3}$."
        ],
        "regla-lhopital-completa": [
          "Como la forma es $\\frac{0}{0}$ y ambas funciones son derivables cerca de $x = 4$, aplica L'Hôpital derivando arriba y abajo.",
          "Obtienes $\\lim_{x \\to 4} \\frac{1/(2\\sqrt{x + 5})}{1/(2\\sqrt{x})} = \\lim_{x \\to 4} \\frac{\\sqrt{x}}{\\sqrt{x + 5}}$.",
          "Evalúa en $x = 4$: $\\frac{2}{3}$."
        ]
      }
    },
    {
      "id": "lim-2-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "lim-cambio-variable",
      "statement": "Calcula el valor exacto del límite con radicales de distinto índice mediante el cambio de variable $u = \\sqrt[6]{x}$ (como fracción irreducible): $$\\lim_{x \\to 64} \\frac{\\sqrt[3]{x} - 4}{\\sqrt{x} - 8}$$",
      "answer": "1/3",
      "alternatives": [
        "1/3"
      ],
      "placeholder": "Fracción irreducible (ej. 1/3)...",
      "whyCorrect": "Con $u = \\sqrt[6]{x}$, cuando $x \\to 64$ se cumple $u \\to 2$, $\\sqrt[3]{x} = u^2$ y $\\sqrt{x} = u^3$. El límite se vuelve $\\lim_{u \\to 2} \\frac{(u - 2)(u + 2)}{(u - 2)(u^2 + 2u + 4)} = \\frac{4}{12} = \\frac{1}{3}$ ($\\because u \\neq 2$).",
      "reviewTip": "Cuando coexisten raíces de índices $m$ y $n$ sobre la misma base $x$, elige el cambio de variable $u = \\sqrt[\\operatorname{MCM}(m, n)]{x}$ para convertir el límite en un cociente de polinomios.",
      "hints": [
        "Como $\\operatorname{MCM}(3, 2) = 6$, define $u = \\sqrt[6]{x} = x^{1/6}$: entonces $\\sqrt[3]{x} = u^2$, $\\sqrt{x} = u^3$ y $x \\to 64 \\implies u \\to 2$.",
        "Factoriza el límite polinomial resultante: $\\lim_{u \\to 2} \\frac{u^2 - 4}{u^3 - 8} = \\lim_{u \\to 2} \\frac{(u - 2)(u + 2)}{(u - 2)(u^2 + 2u + 4)}$.",
        "Cancela $(u - 2)$ ($\\because u \\neq 2$) y sustituye $u = 2$."
      ],
      "solutionSteps": [
        "Verificamos $\\frac{0}{0}$ en $x = 64$ y aplicamos el cambio de variable $u := \\sqrt[6]{x}$ ($\\because \\operatorname{MCM}(3, 2) = 6$), con $\\sqrt[3]{x} = u^2$, $\\sqrt{x} = u^3$ y $u \\to 2$ cuando $x \\to 64$.",
        "Factorizamos diferencia de cuadrados y diferencia de cubos conservando el operador límite: $\\lim_{u \\to 2} \\frac{u^2 - 4}{u^3 - 8} = \\lim_{u \\to 2} \\frac{(u - 2)(u + 2)}{(u - 2)(u^2 + 2u + 4)}$.",
        "Cancelamos $(u - 2)$ ($\\because u \\neq 2$ en el límite) y evaluamos: $= \\lim_{u \\to 2} \\frac{u + 2}{u^2 + 2u + 4} = \\frac{2 + 2}{4 + 4 + 4} = \\frac{4}{12} = \\frac{1}{3} \\implies \\therefore\\; \\frac{1}{3} \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "lim-cambio-variable": [
          "Como $\\operatorname{MCM}(3, 2) = 6$, define $u = \\sqrt[6]{x} = x^{1/6}$: entonces $\\sqrt[3]{x} = u^2$, $\\sqrt{x} = u^3$ y $x \\to 64 \\implies u \\to 2$.",
          "Factoriza el límite polinomial resultante: $\\lim_{u \\to 2} \\frac{u^2 - 4}{u^3 - 8} = \\lim_{u \\to 2} \\frac{(u - 2)(u + 2)}{(u - 2)(u^2 + 2u + 4)}$.",
          "Cancela $(u - 2)$ ($\\because u \\neq 2$) y sustituye $u = 2$."
        ],
        "regla-lhopital-completa": [
          "Deriva numerador y denominador respecto a $x$: $\\frac{d}{dx}(x^{1/3} - 4) = \\frac{1}{3}x^{-2/3}$ y $\\frac{d}{dx}(x^{1/2} - 8) = \\frac{1}{2}x^{-1/2}$.",
          "Evalúa en $x = 64$: $\\frac{\\frac{1}{3}(64)^{-2/3}}{\\frac{1}{2}(64)^{-1/2}} = \\frac{\\frac{1}{3 \\cdot 16}}{\\frac{1}{2 \\cdot 8}} = \\frac{1/48}{1/16}$.",
          "Simplifica la fracción: $\\frac{16}{48} = \\frac{1}{3}$."
        ]
      }
    }
  ],
  "quiz": [
    {
      "question": "¿Cuál es el valor del límite $\\lim_{x \\to -3} \\frac{x^2 + x - 6}{x + 3}$?",
      "options": [
        "$-5$",
        "$5$",
        "$-1$",
        "$0$"
      ],
      "correctIndex": 0,
      "explanation": "Factorizando el numerador: $x^2 + x - 6 = (x + 3)(x - 2)$. Al cancelar $(x + 3)$ y evaluar en $x = -3$ resulta $-3 - 2 = -5$.",
      "methodId": "lim-traslacion-h"
    },
    {
      "question": "Al calcular $\\lim_{h \\to 0} \\frac{(3 + h)^2 - 9}{h}$ desarrollando el binomio y simplificando $h$ se obtiene:",
      "options": [
        "$6$",
        "$3$",
        "$9$",
        "$0$"
      ],
      "correctIndex": 0,
      "explanation": "$\\frac{9 + 6h + h^2 - 9}{h} = \\frac{h(6 + h)}{h} = 6 + h$. Cuando $h \\to 0$, el límite vale $6$.",
      "methodId": "lim-traslacion-h"
    },
    {
      "methodId": "lim-conjugado",
      "question": "¿Qué valor tiene el límite $\\lim_{x\\to 0} \\frac{\\sqrt{x + 9} - 3}{x}$ al racionalizar el numerador?",
      "options": [
        "$\\frac{1}{6}$",
        "$\\frac{1}{3}$",
        "$0$",
        "$6$"
      ],
      "correctIndex": 0,
      "explanation": "Multiplicando por el conjugado queda $\\frac{1}{\\sqrt{x + 9} + 3} \\to \\frac{1}{3 + 3} = \\frac{1}{6}$."
    },
    {
      "methodId": "regla-lhopital-completa",
      "question": "Aplicando L'Hôpital (o Maclaurin), ¿cuál es el valor de $\\lim_{x\\to 0} \\frac{e^x - 1 - x}{x^2}$?",
      "options": [
        "$1$",
        "$\\frac{1}{2}$",
        "$0$",
        "$2$"
      ],
      "correctIndex": 1,
      "explanation": "Es $0/0$: derivando arriba y abajo dos veces obtenemos $\\lim_{x\\to 0} \\frac{e^x - 1}{2x} = \\lim_{x\\to 0} \\frac{e^x}{2} = \\frac{1}{2}$."
    },
    {
      "methodId": "taylor-maclaurin-limites",
      "question": "¿Cuál es el desarrollo de Maclaurin de $\\sin(x)$ hasta orden $3$ usado en límites cerca de $0$?",
      "options": [
        "$x + \\frac{x^3}{6} + o(x^3)$",
        "$1 - \\frac{x^2}{2} + o(x^2)$",
        "$x - \\frac{x^3}{6} + o(x^3)$",
        "$x - \\frac{x^2}{2} + o(x^2)$"
      ],
      "correctIndex": 2,
      "explanation": "El polinomio de Maclaurin de $\\sin(x)$ contiene potencias impares alternadas: $x - \\frac{x^3}{3!} + \\dots$."
    }
  ]
});
})(window.MatInteractiva);
