/* ==========================================================================
   MATETIC - Tema Autónomo: Álgebra — Racionalización y Uso del Conjugado (Aplicada a Límites)
   Archivo: js/data/topics/alg-2.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('algebra', {
  "id": "alg-2",
  "title": "Racionalización y Uso del Conjugado (Aplicada a Límites)",
  "summary": "Racionalización de denominadores y numeradores con raíces cuadradas, binomio conjugado y eliminación de indeterminaciones.",
  "graphPreset": "(sqrt(x) - 2)/(x - 4)",
  "interactiveGraph": {
    "mode": "limits",
    "title": "Cómo la Racionalización Revela el Valor de una Indeterminación",
    "description": "La función $f(x) = \\frac{\\sqrt{x} - 2}{x - 4}$ tiene un hueco $0/0$ en $x = 4$. Al racionalizar el numerador se obtiene $\\frac{1}{\\sqrt{x} + 2}$, que en $x = 4$ vale exactamente $\\frac{1}{4} = 0.25$.",
    "fnExpr": "(sqrt(x) - 2)/(x - 4)",
    "initialX0": 4,
    "holeAt": 4,
    "presets": [
      {
        "label": "$\\frac{\\sqrt{x}-2}{x-4}$ en $x=4$",
        "expr": "(sqrt(x) - 2)/(x - 4)",
        "x0": 4,
        "holeAt": 4
      },
      {
        "label": "$\\frac{\\sqrt{x+1}-1}{x}$ en $x=0$",
        "expr": "(sqrt(x + 1) - 1)/x",
        "x0": 0,
        "holeAt": 0
      }
    ]
  },
  "theory": {
    "intro": [
      "La **Racionalización** es el procedimiento algebraico mediante el cual se eliminan los radicales del denominador (o del numerador) de una fracción multiplicando ambos términos por un factor racionalizante conveniente que equivale a multiplicar por $1$.",
      "Mientras que en Aritmética elemental se suele racionalizar el denominador para presentar resultados elegantes, en el **Cálculo de Límites** es indispensable saber **racionalizar también el numerador**, pues expresiones como $\\frac{\\sqrt{x+4} - 2}{x}$ presentan la indeterminación $\\frac{0}{0}$ en $x = 0$ y solo pueden resolverse multiplicando por su binomio conjugado."
    ],
    "prerequisites": [
      "Propiedad fundamental de la raíz cuadrada: para $A \\geq 0$, $(\\sqrt{A})^2 = A$.",
      "Producto notable de binomios conjugados: $(u - v)(u + v) = u^2 - v^2$.",
      "Factorización básica para cancelar factores comunes tras racionalizar."
    ],
    "detailedExplanation": [
      "**1. Racionalización de un Monomio con Raíz Cuadrada:** Si el denominador es de la forma $\\sqrt{B}$, multiplicamos numerador y denominador por $\\sqrt{B}$: $\\frac{A}{\\sqrt{B}} \\cdot \\frac{\\sqrt{B}}{\\sqrt{B}} = \\frac{A\\sqrt{B}}{B}$.",
      "**2. Uso del Binomio Conjugado en Denominadores y Numeradores:** El conjugado de $\\sqrt{A} - \\sqrt{B}$ es $\\sqrt{A} + \\sqrt{B}$ (solo cambia el signo central que separa ambos términos). Al multiplicarlos, las raíces cuadradas desaparecen gracias a la diferencia de cuadrados: $(\\sqrt{A} - \\sqrt{B})(\\sqrt{A} + \\sqrt{B}) = (\\sqrt{A})^2 - (\\sqrt{B})^2 = A - B$.",
      "**3. Regla de Oro al Racionalizar para Límites:** Cuando multiplicas una fracción por el conjugado para eliminar raíces del numerador, **desarrolla únicamente el producto de los conjugados** y deja indicado (factorizado) el producto del otro lado de la fracción; así podrás cancelar inmediatamente el factor que provocaba el cero."
    ],
    "concepts": [
      {
        "title": "1. Conjugado de un Binomio con Raíces",
        "body": "El conjugado de $\\sqrt{x+a} - b$ es $\\sqrt{x+a} + b$. Su producto es $(\\sqrt{x+a})^2 - b^2 = x + a - b^2$.",
        "simple": "El conjugado cambia únicamente el signo que separa los dos términos de afuera, nunca toca lo que vive dentro de la raíz."
      },
      {
        "title": "2. Racionalización de Denominadores",
        "body": "Transforma $\\frac{C}{\\sqrt{A} - \\sqrt{B}}$ en $\\frac{C(\\sqrt{A} + \\sqrt{B})}{A - B}$ siempre que $A \\neq B$.",
        "simple": "Racionalizar abajo limpia denominadores con raíces; en cálculo solemos hacer exactamente lo contrario: limpiar el numerador para destapar factores escondidos."
      },
      {
        "title": "3. Racionalización de Numeradores",
        "body": "Transforma $\\frac{\\sqrt{x} - a}{x - a^2}$ en $\\frac{x - a^2}{(x - a^2)(\\sqrt{x} + a)} = \\frac{1}{\\sqrt{x} + a}$ para $x \\neq a^2$.",
        "simple": "Multiplicar una raíz abajo por sí misma desaparece la raíz al instante porque $(\\sqrt{a})^2 = a$."
      }
    ],
    "formulas": [
      {
        "label": "Identidad del Producto por el Conjugado",
        "expr": "(\\sqrt{A} - \\sqrt{B})(\\sqrt{A} + \\sqrt{B}) = A - B \\quad ; \\quad (\\sqrt{A} - b)(\\sqrt{A} + b) = A - b^2",
        "note": "Restricción: Los radicandos A y B deben ser no negativos (A ≥ 0, B ≥ 0).",
        "simple": "El producto de un binomio por su conjugado siempre eleva al cuadrado la primera parte menos el cuadrado de la segunda: las raíces desaparecen."
      }
    ],
    "theorems": [
      {
        "badge": "Identidad de Racionalización",
        "title": "Eliminación de Radicales Cuadráticos mediante Conjugado",
        "hypothesis": "Sean $A, B \\ge 0$ con $A \\neq B$ (de modo que $\\sqrt{A} \\pm \\sqrt{B} \\neq 0$).",
        "statement": "Se verifica $\\frac{1}{\\sqrt{A} - \\sqrt{B}} = \\frac{\\sqrt{A} + \\sqrt{B}}{A - B}$.",
        "proofSteps": [
          "Como $A \\ge 0$ y $B \\ge 0$, tanto $\\sqrt{A}$ como $\\sqrt{B}$ existen en $\\mathbb{R}$ y $(\\sqrt{A})^2 = A$, $(\\sqrt{B})^2 = B$.",
          "Si $A \\neq B$, ambos factores $\\sqrt{A}-\\sqrt{B}$ y $\\sqrt{A}+\\sqrt{B}$ son no nulos, y multiplicando numerador y denominador por el segundo factor aplicamos diferencia de cuadrados: $(\\sqrt{A}-\\sqrt{B})(\\sqrt{A}+\\sqrt{B}) = A - B$. $\\blacksquare$"
        ],
        "simple": "Como multiplicas arriba y abajo por exactamente la misma cantidad distinta de cero, estás multiplicando por $1$; cambias cómo se ve la fracción, pero vale lo mismo."
      }
    ],
    "simpleIntro": "Racionalizar es multiplicar arriba y abajo por un \"espejo\" (el conjugado) que elimina raíces cuadradas molestas. En cálculo sirve para destrabar límites $0/0$ donde la raíz no te dejaba cancelar.",
    "simplePrereqs": "Recuerda que $(\\sqrt{a})^2 = a$ (para $a \\ge 0$) y que $(A - B)(A + B) = A^2 - B^2$ elimina las dos raíces al cuadrado sin dejar términos mixtos.",
    "detailedSimple": [
      "Si una raíz está sola abajo, basta multiplicarla por sí misma arriba y abajo para completar su cuadrado.",
      "Si hay una raíz sumada o restada a otro número, multiplicas arriba y abajo por el mismo par pero con el signo del centro invertido (conjugado): así el cuadrado elimina la raíz.",
      "Regla clave en límites: expande SOLO el lado donde están los conjugados; el otro lado déjalo quieto en paréntesis porque ahí está el factor que quieres cancelar."
    ]
  },
  "methods": [
    {
      "id": "conjugado-clasico",
      "badge": "Forma 1 · Conjugado clásico",
      "title": "Multiplicar por el conjugado arriba y abajo (sin expandir la pareja opuesta)",
      "when": "El método estándar para $\\sqrt{A} \\pm B$ o $\\sqrt{A} \\pm \\sqrt{B}$.",
      "idea": "Multiplica arriba y abajo por el conjugado; aplica $(u - v)(u + v) = u^2 - v^2$ en el lado de la raíz y deja el otro lado factorizado.",
      "simple": "Solo desarrollas el producto de los gemelos con signo cambiado; el otro piso se queda quieto esperando la cancelación.",
      "steps": [
        "Forma el conjugado cambiando solo el signo entre los dos términos.",
        "Multiplica por $\\frac{\\text{Conjugado}}{\\text{Conjugado}}$ dejando indicado el producto en el lado sin conjugados.",
        "Eleva al cuadrado las raíces del lado conjugado, simplifica términos semejantes y cancela el factor común."
      ],
      "miniExample": "$\\frac{\\sqrt{x+1} - 1}{x} \\cdot \\frac{\\sqrt{x+1} + 1}{\\sqrt{x+1} + 1} = \\frac{(x+1) - 1}{x(\\sqrt{x+1} + 1)} = \\frac{1}{\\sqrt{x+1} + 1}$.",
      "moreExamples": [
        {
          "title": "Racionalizar denominador binomial con raíz",
          "problem": "Racionaliza $\\frac{10}{\\sqrt{7} - \\sqrt{2}}$.",
          "steps": [
            "Multiplica por $\\frac{\\sqrt{7} + \\sqrt{2}}{\\sqrt{7} + \\sqrt{2}}$ sin expandir el numerador al inicio.",
            "El denominador resulta $7 - 2 = 5$, que simplifica al $10$: $2(\\sqrt{7} + \\sqrt{2})$."
          ],
          "result": "$2(\\sqrt{7} + \\sqrt{2})$"
        },
        {
          "title": "Racionalizar numerador en cociente algebraico",
          "problem": "Simplifica $\\frac{\\sqrt{x + 4} - 2}{x}$ para $x \\neq 0$.",
          "steps": [
            "Multiplica arriba y abajo por $\\sqrt{x + 4} + 2$: $\\frac{(x + 4) - 4}{x(\\sqrt{x + 4} + 2)}$.",
            "Cancela $x$ arriba y abajo."
          ],
          "result": "$\\frac{1}{\\sqrt{x + 4} + 2}$"
        }
      ],
      "tags": [
        "algebra",
        "racionalizacion",
        "conjugado",
        "limites"
      ],
      "solverMethodId": "rad-rationalize"
    },
    {
      "id": "cambio-variable-rad",
      "badge": "Forma 2 · Cambio de variable",
      "title": "Sustitución auxiliar $u = \\sqrt{\\dots}$ para transformar raíces en polinomios",
      "when": "Brillante en límites $0/0$ o fracciones con $\\sqrt{x}$ y $x$ mezcladas (o incluso raíces cúbicas).",
      "idea": "Si llamas $u = \\sqrt{x+9}$ entonces $x = u^2 - 9$, eliminando todas las raíces para usar simple factorización de polinomios.",
      "simple": "Bautizar la raíz como $u$ desaparece las raíces al instante y te deja factorizar como en álgebra normal.",
      "steps": [
        "Define $u = \\sqrt{g(x)}$ y despeja $x$ en términos de $u$ elevando al cuadrado.",
        "Sustituye $x$ y $\\sqrt{g(x)}$ en toda la fracción.",
        "Factoriza el polinomio resultante y simplifica el factor común (luego regresa $u$ a $\\sqrt{g(x)}$)."
      ],
      "miniExample": "En $\\frac{\\sqrt{x+9}-3}{x}$ ($x \\ge -9,\\; x \\neq 0$), haz $u=\\sqrt{x+9}$ ($x=u^2-9$): queda $\\frac{u-3}{(u-3)(u+3)} = \\frac{1}{u+3} = \\frac{1}{\\sqrt{x+9}+3}$ ($\\because u \\neq 3$).",
      "moreExamples": [
        {
          "title": "Cociente con raíz cuadrada",
          "problem": "Simplifica $\\frac{\\sqrt{x} - 5}{x - 25}$ para $x \\ge 0,\\; x \\neq 25$ usando cambio de variable.",
          "steps": [
            "Sea $u = \\sqrt{x} \\ge 0$ ($u \\neq 5$), entonces $x = u^2$ y la fracción se vuelve $\\frac{u - 5}{u^2 - 25}$.",
            "Factoriza y cancela $(u - 5)$ ($\\because u \\neq 5$): $\\frac{u - 5}{(u - 5)(u + 5)} = \\frac{1}{u + 5}$ y regresa a $x$."
          ],
          "result": "$\\frac{1}{\\sqrt{x} + 5}$ ($x \\ge 0,\\; x \\neq 25$)"
        },
        {
          "title": "Cociente con raíz desplazada",
          "problem": "Simplifica $\\frac{\\sqrt{x + 1} - 3}{x - 8}$ para $x \\ge -1,\\; x \\neq 8$ con $u = \\sqrt{x + 1}$.",
          "steps": [
            "Despeja $x = u^2 - 1$ (con $u \\ge 0,\\; u \\neq 3$), de modo que $x - 8 = u^2 - 9 = (u - 3)(u + 3)$.",
            "Cancela $(u - 3)$ ($\\because u \\neq 3$) para obtener $\\frac{1}{u + 3} = \\frac{1}{\\sqrt{x + 1} + 3}$."
          ],
          "result": "$\\frac{1}{\\sqrt{x + 1} + 3}$ ($x \\ge -1,\\; x \\neq 8$)"
        }
      ],
      "tags": [
        "algebra",
        "racionalizacion",
        "sustitucion"
      ]
    },
    {
      "id": "factor-cubico-inverso",
      "badge": "Forma 3 · Diferencia de cubos y factorización inversa",
      "title": "Factor racionalizador cúbico $(a^2 + ab + b^2)$ y descomposición $A - B = (\\sqrt{A}-\\sqrt{B})(\\sqrt{A}+\\sqrt{B})$",
      "when": "Cuando aparecen raíces cúbicas ($\\sqrt[3]{x} - 2$) o cuando prefieres factorizar el denominador en lugar de multiplicar arriba y abajo.",
      "idea": "Para raíces cúbicas multiplicas por $(a^2 \\pm ab + b^2)$ aprovechando $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$; para raíces cuadradas puedes ver $x - a$ directo como $(\\sqrt{x}-\\sqrt{a})(\\sqrt{x}+\\sqrt{a})$.",
      "simple": "También puedes desarmar un número normal como diferencia de cuadrados con raíces para cancelar de golpe en un solo paso.",
      "steps": [
        "En raíces cúbicas ($a - b$): identifica $a = \\sqrt[3]{\\dots}$ y multiplica arriba y abajo por $a^2 + ab + b^2$.",
        "En cocientes $\\frac{\\sqrt{x}-\\sqrt{a}}{x-a}$: factoriza el denominador como diferencia de cuadrados $(\\sqrt{x}-\\sqrt{a})(\\sqrt{x}+\\sqrt{a})$ y tacha directo."
      ],
      "miniExample": "$\\frac{6}{\\sqrt{7}-2} = \\frac{2(7-4)}{\\sqrt{7}-2} = \\frac{2(\\sqrt{7}-2)(\\sqrt{7}+2)}{\\sqrt{7}-2} = 2(\\sqrt{7}+2)$.",
      "moreExamples": [
        {
          "title": "Racionalización con raíz cúbica",
          "problem": "Simplifica $\\frac{x - 8}{\\sqrt[3]{x} - 2}$ para $x \\neq 8$.",
          "steps": [
            "Escribe $x - 8 = (\\sqrt[3]{x})^3 - 2^3 = (\\sqrt[3]{x} - 2)(\\sqrt[3]{x^2} + 2\\sqrt[3]{x} + 4)$.",
            "Cancela el factor común $(\\sqrt[3]{x} - 2)$ ($\\because x \\neq 8$)."
          ],
          "result": "$\\sqrt[3]{x^2} + 2\\sqrt[3]{x} + 4$ ($x \\neq 8$)"
        },
        {
          "title": "Factorización inversa directa de $x - a$",
          "problem": "Simplifica $\\frac{x - 3}{\\sqrt{x} - \\sqrt{3}}$ para $x \\ge 0,\\; x \\neq 3$ sin multiplicar por conjugado.",
          "steps": [
            "Descompón directamente $x - 3 = (\\sqrt{x} - \\sqrt{3})(\\sqrt{x} + \\sqrt{3})$.",
            "Divide entre $(\\sqrt{x} - \\sqrt{3})$ ($\\because x \\neq 3$)."
          ],
          "result": "$\\sqrt{x} + \\sqrt{3}$ ($x \\ge 0,\\; x \\neq 3$)"
        }
      ],
      "tags": [
        "algebra",
        "racionalizacion",
        "cubos"
      ],
      "solverMethodId": "rad-rationalize"
    },
    {
      "id": "racionalizar-raiz-cubica",
      "badge": "Forma 4 · Raíz cúbica (a² ∓ ab + b²)",
      "title": "Racionalizar denominadores con raíz cúbica ($\\sqrt[3]{a} \\pm \\sqrt[3]{b}$)",
      "when": "Cuando el denominador contiene raíces cúbicas donde el conjugado cuadrado común NO elimina los radicales.",
      "idea": "Usa las identidades $(u - v)(u^2 + uv + v^2) = u^3 - v^3$ y $(u + v)(u^2 - uv + v^2) = u^3 + v^3$ con $u = \\sqrt[3]{a}, v = \\sqrt[3]{b}$.",
      "simple": "Con raíces cúbicas necesitas elevar al cubo, no al cuadrado. Por eso multiplicas arriba y abajo por el trinomio cúbico $(u^2 \\mp uv + v^2)$.",
      "steps": [
        "Identifica $u$ y $v$ en el denominador $u \\pm v$.",
        "Construye el factor racionalizador $u^2 \\mp uv + v^2$.",
        "Multiplica numerador y denominador por ese factor; el denominador se simplifica a $u^3 \\pm v^3$."
      ],
      "miniExample": "$\\frac{6}{\\sqrt[3]{5} - \\sqrt[3]{2}} = \\frac{6(\\sqrt[3]{25} + \\sqrt[3]{10} + \\sqrt[3]{4})}{5 - 2} = 2(\\sqrt[3]{25} + \\sqrt[3]{10} + \\sqrt[3]{4})$.",
      "moreExamples": [
        {
          "title": "Raíz cúbica y entero",
          "problem": "Racionaliza $\\dfrac{7}{\\sqrt[3]{2} + 1}$.",
          "steps": [
            "Con $u = \\sqrt[3]{2}$ y $v = 1$, el factor es $\\sqrt[3]{4} - \\sqrt[3]{2} + 1$.",
            "El denominador da $(\\sqrt[3]{2})^3 + 1^3 = 2 + 1 = 3$."
          ],
          "result": "$\\dfrac{7(\\sqrt[3]{4} - \\sqrt[3]{2} + 1)}{3}$"
        },
        {
          "title": "Aplicación en límite cúbico $0/0$",
          "problem": "Simplifica $\\dfrac{x - 8}{\\sqrt[3]{x} - 2}$ para $x \\neq 8$.",
          "steps": [
            "Multiplicamos por $(\\sqrt[3]{x^2} + 2\\sqrt[3]{x} + 4)$ arriba y abajo.",
            "El denominador se vuelve $x - 8$ y se cancela con el numerador."
          ],
          "result": "$\\sqrt[3]{x^2} + 2\\sqrt[3]{x} + 4$"
        }
      ],
      "tags": [
        "algebra",
        "racionalizacion",
        "cubica"
      ],
      "solverMethodId": "rad-rationalize"
    },
    {
      "id": "racionalizar-numerador",
      "badge": "Forma 5 · Racionalizar el numerador",
      "title": "Racionalizar el numerador (clave en límites y derivadas por definición)",
      "when": "Cuando la diferencia de raíces está ARRIBA y genera $0/0$ al evaluar un límite o un cociente incremental.",
      "idea": "Multiplica arriba y abajo por el conjugado del NUMERADOR para cancelar el factor que produce cero en el denominador.",
      "simple": "En Cálculo casi siempre racionalizas lo de arriba, no lo de abajo, porque ahí está escondida la resta que causa $0/0$.",
      "steps": [
        "Identifica el conjugado del numerador $\\sqrt{A} \\mp \\sqrt{B} \\to \\sqrt{A} \\pm \\sqrt{B}$.",
        "Aplica diferencia de cuadrados solo arriba; mantén el denominador factorizado.",
        "Cancela el factor $(x - c)$ o $h$ entre numerador y denominador."
      ],
      "miniExample": "$\\frac{\\sqrt{x + 4} - 3}{x - 5} = \\frac{(x + 4) - 9}{(x - 5)(\\sqrt{x + 4} + 3)} = \\frac{1}{\\sqrt{x + 4} + 3} \\xrightarrow{x\\to 5} \\frac{1}{6}$.",
      "moreExamples": [
        {
          "title": "Cociente incremental de $\\sqrt{x}$",
          "problem": "Simplifica $\\dfrac{\\sqrt{x + h} - \\sqrt{x}}{h}$ racionalizando el numerador.",
          "steps": [
            "Multiplicamos por $\\frac{\\sqrt{x + h} + \\sqrt{x}}{\\sqrt{x + h} + \\sqrt{x}}$: obtenemos $\\frac{(x + h) - x}{h(\\sqrt{x + h} + \\sqrt{x})}$.",
            "Cancelamos $h$: queda $\\frac{1}{\\sqrt{x + h} + \\sqrt{x}}$."
          ],
          "result": "$\\dfrac{1}{\\sqrt{x + h} + \\sqrt{x}}$"
        },
        {
          "title": "Límite al infinito de diferencia de raíces",
          "problem": "Transforma $\\sqrt{x^2 + 4x} - x$ racionalizando el numerador.",
          "steps": [
            "Multiplicamos y dividimos por $\\sqrt{x^2 + 4x} + x$: obtenemos $\\frac{4x}{\\sqrt{x^2 + 4x} + x}$.",
            "Al dividir entre $x > 0$ se ve de inmediato que tiende a $\\frac{4}{1 + 1} = 2$."
          ],
          "result": "$\\dfrac{4x}{\\sqrt{x^2 + 4x} + x}$ (límite $= 2$)"
        }
      ],
      "tags": [
        "algebra",
        "racionalizacion",
        "numerador",
        "limites"
      ],
      "solverMethodId": "rad-rationalize"
    },
    {
      "id": "conjugado-trig-complejo",
      "badge": "Forma 6 · Conjugado trigonométrico y complejo",
      "title": "Conjugado trigonométrico ($1 \\pm \\cos x$) y conjugado complejo ($a + bi$)",
      "when": "En identidades/límites con $1 \\pm \\cos x$ o $1 \\pm \\sin x$, y en cocientes de números complejos $\\frac{z_1}{a + bi}$.",
      "idea": "La misma lógica del conjugado convierte $(1 - \\cos x)(1 + \\cos x) = \\sin^2 x$ y $(a + bi)(a - bi) = a^2 + b^2 \\in \\mathbb{R}$.",
      "simple": "Cambiar el signo del medio no solo sirve para raíces: en trigonometría crea $\\sin^2 x$ y en complejos elimina la $i$ del denominador.",
      "steps": [
        "En trigonometría: multiplica por $1 \\mp \\cos x$ para aplicar $1 - \\cos^2 x = \\sin^2 x$.",
        "En complejos: multiplica arriba y abajo por el conjugado $a - bi$ usando $i^2 = -1$.",
        "Simplifica los factores comunes o separa parte real e imaginaria."
      ],
      "miniExample": "$\\frac{1 - \\cos x}{x^2} \\cdot \\frac{1 + \\cos x}{1 + \\cos x} = \\frac{\\sin^2 x}{x^2(1 + \\cos x)} \\xrightarrow{x\\to 0} \\frac{1}{2}$ ; y $\\frac{5}{2 + i} = \\frac{5(2 - i)}{4 + 1} = 2 - i$.",
      "moreExamples": [
        {
          "title": "División de números complejos",
          "problem": "Expresa $\\dfrac{3 + 4i}{1 - 2i}$ en forma $a + bi$.",
          "steps": [
            "Multiplicamos por el conjugado $1 + 2i$: numerador $(3 + 4i)(1 + 2i) = 3 + 6i + 4i + 8i^2 = -5 + 10i$.",
            "Denominador: $1^2 + 2^2 = 5$. Dividimos cada parte entre $5$: $-1 + 2i$."
          ],
          "result": "$-1 + 2i$"
        },
        {
          "title": "Identidad con conjugado trigonométrico",
          "problem": "Demuestra que $\\dfrac{\\cos x}{1 - \\sin x} = \\dfrac{1 + \\sin x}{\\cos x}$.",
          "steps": [
            "Multiplicamos por $\\frac{1 + \\sin x}{1 + \\sin x}$: $\\frac{\\cos x(1 + \\sin x)}{1 - \\sin^2 x} = \\frac{\\cos x(1 + \\sin x)}{\\cos^2 x}$.",
            "Cancelamos un factor $\\cos x$ (con $\\cos x \\neq 0$)."
          ],
          "result": "$\\dfrac{1 + \\sin x}{\\cos x}$"
        }
      ],
      "tags": [
        "algebra",
        "conjugado",
        "trigonometria",
        "complejos"
      ]
    }
  ],
  "examples": [
    {
      "title": "Racionalización de un denominador binomio mediante conjugado",
      "problem": "Racionaliza y simplifica la expresión numérica: $$\\frac{6}{\\sqrt{7} - 2}$$",
      "steps": [
        {
          "title": "Identificar el binomio conjugado del denominador",
          "math": "\\text{Conjugado de } (\\sqrt{7} - 2) \\text{ es } (\\sqrt{7} + 2)",
          "reason": "Cambiamos únicamente el signo menos central por un signo más."
        },
        {
          "title": "Multiplicar numerador y denominador por el conjugado",
          "math": "\\frac{6}{\\sqrt{7} - 2} \\cdot \\frac{\\sqrt{7} + 2}{\\sqrt{7} + 2} = \\frac{6(\\sqrt{7} + 2)}{(\\sqrt{7})^2 - 2^2}",
          "reason": "En el denominador aplicamos (a - b)(a + b) = a² - b²."
        },
        {
          "title": "Simplificar el denominador y cancelar el factor numérico",
          "math": "\\frac{6(\\sqrt{7} + 2)}{7 - 4} = \\frac{6(\\sqrt{7} + 2)}{3} = 2(\\sqrt{7} + 2) = 2\\sqrt{7} + 4",
          "reason": "7 - 4 = 3, y 6 dividido entre 3 es 2."
        }
      ],
      "simple": "Para sacar la raíz de abajo, multiplicamos por $\\sqrt{7} + 2$ arriba y abajo; abajo $(\\sqrt{7})^2 - 2^2 = 7 - 4 = 3$, que simplifica al $6$ de arriba dejando $2(\\sqrt{7}+2)$.",
      "alternativeMethods": [
        {
          "methodId": "factor-cubico-inverso",
          "badge": "Método 2 · Diferencia de cuadrados al revés",
          "title": "Reescribir el 3 implícito y factorizar el numerador",
          "when": "Para comprobar mentalmente por qué $6/(\\sqrt{7}-2) = 2(\\sqrt{7}+2)$.",
          "steps": [
            "Observa que $7 - 4 = 3$, por lo tanto $6 = 2 \\cdot (7 - 4) = 2(\\sqrt{7} - 2)(\\sqrt{7} + 2)$.",
            "Sustituye arriba: $\\frac{2(\\sqrt{7} - 2)(\\sqrt{7} + 2)}{\\sqrt{7} - 2} = 2(\\sqrt{7} + 2)$."
          ],
          "result": "$2\\sqrt{7} + 4$",
          "simple": "Puedes ver el número de arriba ($6$) como un múltiplo de $(\\sqrt{7}-2)(\\sqrt{7}+2)$ y cancelarlo directo."
        }
      ],
      "methodId": "conjugado-clasico"
    },
    {
      "title": "Racionalización de numerador para simplificar una fracción con x",
      "problem": "Racionaliza el numerador y simplifica para $x > 0$: $$\\frac{\\sqrt{x + 9} - 3}{x}$$",
      "steps": [
        {
          "title": "Multiplicar por el conjugado del numerador (√(x+9) + 3)",
          "math": "\\frac{\\sqrt{x + 9} - 3}{x} \\cdot \\frac{\\sqrt{x + 9} + 3}{\\sqrt{x + 9} + 3} = \\frac{(\\sqrt{x + 9})^2 - 3^2}{x(\\sqrt{x + 9} + 3)}",
          "reason": "No expandimos el denominador para conservar visible el factor x."
        },
        {
          "title": "Simplificar el numerador y cancelar x",
          "math": "\\frac{x + 9 - 9}{x(\\sqrt{x + 9} + 3)} = \\frac{x}{x(\\sqrt{x + 9} + 3)} = \\frac{1}{\\sqrt{x + 9} + 3}",
          "reason": "La nueva expresión ya no se indetermina cuando x = 0 (vale 1/(3+3) = 1/6)."
        }
      ],
      "graphPayload": {
        "kind": "limit",
        "expr": "(sqrt(x + 9) - 3)/x",
        "tangentX": 0
      },
      "simple": "Multiplicamos arriba y abajo por $\\sqrt{x+9} + 3$ para quitar la raíz del techo; el $9$ se va con $-9$, queda una $x$ libre arriba y se cancela con la $x$ del piso.",
      "alternativeMethods": [
        {
          "methodId": "cambio-variable-rad",
          "badge": "Método 2 · Sustitución u = √(x + 9)",
          "title": "Transformar a cociente polinomial",
          "when": "Muy útil cuando aparecen también potencias enteras de $x$ en el denominador.",
          "steps": [
            "Sea $u = \\sqrt{x + 9} \\implies u^2 = x + 9 \\implies x = u^2 - 9$ ($u \\neq 3$).",
            "Reemplaza en la fracción: $\\frac{u - 3}{u^2 - 9} = \\frac{u - 3}{(u - 3)(u + 3)} = \\frac{1}{u + 3}$.",
            "Vuelve a $x$: $\\frac{1}{\\sqrt{x + 9} + 3}$."
          ],
          "result": "$\\frac{1}{\\sqrt{x + 9} + 3}$",
          "simple": "Con $u = \\sqrt{x+9}$ se convierte en $\\frac{u-3}{u^2-9}$, que es una diferencia de cuadrados de primaria."
        }
      ],
      "methodId": "conjugado-clasico"
    },
    {
      "title": "Racionalización de diferencia de dos raíces cuadradas",
      "problem": "Racionaliza el numerador y simplifica para $x \\ge \\frac{1}{3},\\; x \\neq 1$: $$\\frac{\\sqrt{x + 1} - \\sqrt{3x - 1}}{x - 1}$$",
      "steps": [
        {
          "title": "Multiplicar por el conjugado (√(x+1) + √(3x-1))",
          "math": "\\frac{(\\sqrt{x+1})^2 - (\\sqrt{3x-1})^2}{(x - 1)(\\sqrt{x+1} + \\sqrt{3x-1})} = \\frac{(x + 1) - (3x - 1)}{(x - 1)(\\sqrt{x+1} + \\sqrt{3x-1})}",
          "reason": "Restamos el segundo radicando completo entre paréntesis para no errar el signo."
        },
        {
          "title": "Factorizar -2 en el numerador y simplificar (x - 1)",
          "math": "\\frac{-2x + 2}{(x - 1)(\\sqrt{x+1} + \\sqrt{3x-1})} = \\frac{-2(x - 1)}{(x - 1)(\\sqrt{x+1} + \\sqrt{3x-1})} = \\frac{-2}{\\sqrt{x + 1} + \\sqrt{3x - 1}}",
          "reason": "Cuando x tiende a 1, la fracción simplificada tiende a -2 / (2√2) = -1/√2 ≈ -0.7071."
        }
      ],
      "graphPayload": {
        "kind": "limit",
        "expr": "(sqrt(x + 1) - sqrt(3*x - 1))/(x - 1)",
        "tangentX": 1
      },
      "simple": "Con dos raíces restándose, el conjugado es la suma de esas mismas dos raíces; arriba las raíces desaparecen dando $(x + 1) - (3x - 1) = -2(x - 1)$ y el factor $(x - 1)$ se cancela con el de abajo.",
      "alternativeMethods": [
        {
          "methodId": "cambio-variable-rad",
          "badge": "Método 2 · Verificación numérica en x = 2",
          "title": "Comprobar que la racionalización conserva el valor exacto",
          "when": "Útil para verificar que ningún signo del paréntesis $-(3x - 1)$ se perdió al restar.",
          "steps": [
            "Evalúa la original en $x = 2$: $\\frac{\\sqrt{3} - \\sqrt{5}}{2 - 1} = \\sqrt{3} - \\sqrt{5} \\approx -0.5040$.",
            "Evalúa la simplificada en $x = 2$: $\\frac{-2}{\\sqrt{3} + \\sqrt{5}} = \\frac{-2(\\sqrt{3}-\\sqrt{5})}{3 - 5} = \\sqrt{3} - \\sqrt{5}$. ¡Idéntico!"
          ],
          "result": "$\\frac{-2}{\\sqrt{x + 1} + \\sqrt{3x - 1}}$",
          "simple": "Evaluar un número válido como $x = 2$ (donde $x+1=3$ y $3x-1=5$) comprueba en 10 segundos que el $-2$ y los signos dentro de las raíces son exactos."
        }
      ],
      "methodId": "factor-cubico-inverso"
    }
  ],
  "commonMistakes": [
    {
      "title": "Cambiar el signo dentro de la raíz al formar el conjugado",
      "wrong": "Conjugado de $\\sqrt{x - 3} - 2$ escrito como $\\sqrt{x + 3} + 2$",
      "right": "El conjugado de $\\sqrt{x - 3} - 2$ es $\\sqrt{x - 3} + 2$",
      "advice": "El radicando $(x - 3)$ dentro de la raíz no se toca; solo se invierte el signo que separa a la raíz del segundo término.",
      "simple": "Para $\\sqrt{x+4} - 2$, el conjugado cambia el $-2$ por $+2$ (da $\\sqrt{x+4} + 2$), nunca $\\sqrt{x-4} + 2$.",
      "methodId": "conjugado-clasico"
    },
    {
      "title": "Olvidar paréntesis al restar el segundo término en (√A)² - (√B)²",
      "wrong": "$(\\sqrt{x + 5})^2 - (\\sqrt{x - 1})^2 = x + 5 - x - 1 = 4$",
      "right": "$(\\sqrt{x + 5})^2 - (\\sqrt{x - 1})^2 = (x + 5) - (x - 1) = x + 5 - x + 1 = 6$",
      "advice": "Coloca siempre paréntesis alrededor del radicando que se resta para distribuir correctamente el signo negativo.",
      "simple": "Cuando restes la parte de la segunda raíz, envuélvela entre paréntesis para que el signo menos afecte a todos sus términos.",
      "methodId": "cambio-variable-rad"
    }
  ],
  "exercises": [
    {
      "id": "alg-2-ex1",
      "level": "basico",
      "statement": "Racionaliza el denominador y simplifica al máximo la expresión: $\\frac{10}{\\sqrt{5}}$",
      "answer": "2*sqrt(5)",
      "alternatives": [
        "2*sqrt(5)",
        "2sqrt(5)",
        "4.4721"
      ],
      "placeholder": "Ej: 2*sqrt(5)",
      "whyCorrect": "Al multiplicar numerador y denominador por $\\sqrt{5}$ se obtiene $\\frac{10\\sqrt{5}}{5} = 2\\sqrt{5}$.",
      "reviewTip": "Multiplica arriba y abajo por $\\sqrt{5}$, usa $(\\sqrt{5})^2 = 5$ y divide $10 \\div 5$.",
      "hints": [
        "Multiplica tanto el numerador como el denominador por $\\sqrt{5}$.",
        "En el denominador obtendrás $\\sqrt{5} \\cdot \\sqrt{5} = 5$.",
        "Simplifica la fracción $\\frac{10\\sqrt{5}}{5}$ dividiendo $10$ entre $5$."
      ],
      "solutionSteps": [
        "$\\frac{10}{\\sqrt{5}} \\cdot \\frac{\\sqrt{5}}{\\sqrt{5}} = \\frac{10\\sqrt{5}}{5} = 2\\sqrt{5}$."
      ],
      "methodId": "cambio-variable-rad",
      "hintsByMethod": {
        "cambio-variable-rad": [
          "Multiplica tanto el numerador como el denominador por $\\sqrt{5}$.",
          "En el denominador obtendrás $\\sqrt{5} \\cdot \\sqrt{5} = 5$.",
          "Simplifica la fracción $\\frac{10\\sqrt{5}}{5}$ dividiendo $10$ entre $5$."
        ],
        "conjugado-clasico": [
          "Usando el enfoque **Multiplicar por el conjugado arriba y abajo (sin expandir la pareja opuesta)**: Forma el conjugado cambiando solo el signo entre los dos términos.",
          "En el denominador obtendrás $\\sqrt{5} \\cdot \\sqrt{5} = 5$.",
          "Simplifica la fracción $\\frac{10\\sqrt{5}}{5}$ dividiendo $10$ entre $5$."
        ],
        "conjugado-trig-complejo": [
          "Enfoque alternativo (**Conjugado trigonométrico y complejo**): En trigonometría: multiplica por $1 \\mp \\cos x$ para aplicar $1 - \\cos^2 x = \\sin^2 x$.",
          "En el denominador obtendrás $\\sqrt{5} \\cdot \\sqrt{5} = 5$.",
          "Simplifica la fracción $\\frac{10\\sqrt{5}}{5}$ dividiendo $10$ entre $5$."
        ]
      }
    },
    {
      "id": "alg-2-ex2",
      "level": "intermedio",
      "statement": "Racionaliza el denominador usando el conjugado y simplifica: $\\frac{8}{\\sqrt{5} - 1}$",
      "answer": "2*(sqrt(5) + 1)",
      "alternatives": [
        "2*(sqrt(5)+1)",
        "2*sqrt(5)+2",
        "2sqrt(5)+2",
        "6.4721"
      ],
      "placeholder": "Ej: 2*(sqrt(5) + 1) o 2*sqrt(5) + 2",
      "whyCorrect": "Multiplicando por $\\sqrt{5} + 1$, el denominador es $(\\sqrt{5})^2 - 1^2 = 5 - 1 = 4$, y $\\frac{8(\\sqrt{5}+1)}{4} = 2(\\sqrt{5}+1)$.",
      "reviewTip": "Multiplica numerador y denominador por el conjugado $(\\sqrt{5} + 1)$ y usa $(\\sqrt{5})^2 - 1^2 = 4$ en el denominador.",
      "hints": [
        "El conjugado del denominador $\\sqrt{5} - 1$ es $\\sqrt{5} + 1$.",
        "Al multiplicar los denominadores: $(\\sqrt{5} - 1)(\\sqrt{5} + 1) = 5 - 1 = 4$.",
        "Divide el $8$ del numerador entre el $4$ del denominador: $\\frac{8(\\sqrt{5} + 1)}{4}$."
      ],
      "solutionSteps": [
        "$\\frac{8}{\\sqrt{5} - 1} \\cdot \\frac{\\sqrt{5} + 1}{\\sqrt{5} + 1} = \\frac{8(\\sqrt{5} + 1)}{5 - 1}$.",
        "$\\frac{8(\\sqrt{5} + 1)}{4} = 2(\\sqrt{5} + 1) = 2\\sqrt{5} + 2$."
      ],
      "methodId": "conjugado-clasico",
      "hintsByMethod": {
        "conjugado-clasico": [
          "El conjugado del denominador $\\sqrt{5} - 1$ es $\\sqrt{5} + 1$.",
          "Al multiplicar los denominadores: $(\\sqrt{5} - 1)(\\sqrt{5} + 1) = 5 - 1 = 4$.",
          "Divide el $8$ del numerador entre el $4$ del denominador: $\\frac{8(\\sqrt{5} + 1)}{4}$."
        ],
        "cambio-variable-rad": [
          "Usando el enfoque **Sustitución auxiliar $u = \\sqrt{\\dots}$ para transformar raíces en polinomios**: Define $u = \\sqrt{g(x)}$ y despeja $x$ en términos de $u$ elevando al cuadrado.",
          "Al multiplicar los denominadores: $(\\sqrt{5} - 1)(\\sqrt{5} + 1) = 5 - 1 = 4$.",
          "Divide el $8$ del numerador entre el $4$ del denominador: $\\frac{8(\\sqrt{5} + 1)}{4}$."
        ]
      }
    },
    {
      "id": "alg-2-ex3",
      "level": "avanzado",
      "statement": "Racionaliza el numerador de $\\frac{\\sqrt{x + 4} - 2}{x}$ (para $x \\neq 0$) y escribe la expresión simplificada libre de la indeterminación en $x = 0$.",
      "answer": "1/(sqrt(x + 4) + 2)",
      "alternatives": [
        "1/(sqrt(x+4)+2)",
        "(sqrt(x+4)+2)^(-1)"
      ],
      "placeholder": "Ej: 1/(sqrt(x + 4) + 2)",
      "whyCorrect": "Al multiplicar por $\\frac{\\sqrt{x+4}+2}{\\sqrt{x+4}+2}$, el numerador queda $(x+4) - 4 = x$, que se cancela con la $x$ del denominador dejando $\\frac{1}{\\sqrt{x+4}+2}$.",
      "reviewTip": "Multiplica arriba y abajo por el conjugado del numerador $(\\sqrt{x+4} + 2)$ y cancela el factor común $x$.",
      "hints": [
        "Multiplica numerador y denominador por el conjugado del numerador: $\\sqrt{x + 4} + 2$.",
        "En el numerador obtienes $(\\sqrt{x + 4})^2 - 2^2 = x + 4 - 4 = x$.",
        "Cancela la $x$ del numerador con la $x$ del denominador en $\\frac{x}{x(\\sqrt{x + 4} + 2)}$."
      ],
      "solutionSteps": [
        "$\\frac{(\\sqrt{x + 4} - 2)(\\sqrt{x + 4} + 2)}{x(\\sqrt{x + 4} + 2)} = \\frac{x + 4 - 4}{x(\\sqrt{x + 4} + 2)}$.",
        "Simplificando $x$: $\\frac{1}{\\sqrt{x + 4} + 2}$."
      ],
      "methodId": "conjugado-clasico",
      "hintsByMethod": {
        "conjugado-clasico": [
          "Multiplica numerador y denominador por el conjugado del numerador: $\\sqrt{x + 4} + 2$.",
          "En el numerador obtienes $(\\sqrt{x + 4})^2 - 2^2 = x + 4 - 4 = x$.",
          "Cancela la $x$ del numerador con la $x$ del denominador en $\\frac{x}{x(\\sqrt{x + 4} + 2)}$."
        ],
        "cambio-variable-rad": [
          "Usando el enfoque **Sustitución auxiliar $u = \\sqrt{\\dots}$ para transformar raíces en polinomios**: Define $u = \\sqrt{g(x)}$ y despeja $x$ en términos de $u$ elevando al cuadrado.",
          "En el numerador obtienes $(\\sqrt{x + 4})^2 - 2^2 = x + 4 - 4 = x$.",
          "Cancela la $x$ del numerador con la $x$ del denominador en $\\frac{x}{x(\\sqrt{x + 4} + 2)}$."
        ]
      }
    },
    {
      "id": "alg-2-ex4",
      "level": "intermedio",
      "statement": "Para calibrar el alcance neto de un láser sin división entre cero, se racionaliza la expresión $\\frac{x - 9}{\\sqrt{x} - 3}$ y luego se evalúa en $x = 9$. ¿Qué valor numérico exacto resulta?",
      "answer": "6",
      "alternatives": [
        "6"
      ],
      "placeholder": "Valor evaluado...",
      "whyCorrect": "Multiplicando por el conjugado $\\sqrt{x} + 3$ se obtiene $\\frac{(x - 9)(\\sqrt{x} + 3)}{x - 9} = \\sqrt{x} + 3$, que en $x = 9$ vale $\\sqrt{9} + 3 = 6$.",
      "reviewTip": "Usa $(a - b)(a + b) = a^2 - b^2$ para eliminar el radical del denominador.",
      "hints": [
        "Multiplica numerador y denominador por el conjugado $\\sqrt{x} + 3$.",
        "El denominador se transforma en $(\\sqrt{x})^2 - 3^2 = x - 9$.",
        "Cancela $(x - 9)$ y sustituye $x = 9$ en $\\sqrt{x} + 3$."
      ],
      "solutionSteps": [
        "$\\frac{(x - 9)(\\sqrt{x} + 3)}{(\\sqrt{x} - 3)(\\sqrt{x} + 3)} = \\frac{(x - 9)(\\sqrt{x} + 3)}{x - 9} = \\sqrt{x} + 3$.",
        "Evaluando en $x = 9$: $\\sqrt{9} + 3 = 3 + 3 = 6$."
      ],
      "methodId": "conjugado-clasico",
      "hintsByMethod": {
        "conjugado-clasico": [
          "Multiplica numerador y denominador por el conjugado $\\sqrt{x} + 3$.",
          "El denominador se transforma en $(\\sqrt{x})^2 - 3^2 = x - 9$.",
          "Cancela $(x - 9)$ y sustituye $x = 9$ en $\\sqrt{x} + 3$."
        ],
        "cambio-variable-rad": [
          "Usando el enfoque **Sustitución auxiliar $u = \\sqrt{\\dots}$ para transformar raíces en polinomios**: Define $u = \\sqrt{g(x)}$ y despeja $x$ en términos de $u$ elevando al cuadrado.",
          "El denominador se transforma en $(\\sqrt{x})^2 - 3^2 = x - 9$.",
          "Cancela $(x - 9)$ y sustituye $x = 9$ en $\\sqrt{x} + 3$."
        ],
        "factor-cubico-inverso": [
          "Enfoque alternativo (**Diferencia de cubos y factorización inversa**): En raíces cúbicas ($a - b$): identifica $a = \\sqrt[3]{\\dots}$ y multiplica arriba y abajo por $a^2 + ab + b^2$.",
          "El denominador se transforma en $(\\sqrt{x})^2 - 3^2 = x - 9$.",
          "Cancela $(x - 9)$ y sustituye $x = 9$ en $\\sqrt{x} + 3$."
        ]
      }
    },
    {
      "id": "alg-2-ex5",
      "level": "avanzado",
      "statement": "Al analizar una caída de presión cerca de $h = 0$ aparece la razón $\\frac{\\sqrt{4 + h} - 2}{h}$. Racionaliza el numerador con su conjugado y evalúa la expresión equivalente en $h = 0$.",
      "answer": "1/4",
      "alternatives": [
        "1/4",
        "0.25",
        "\\frac{1}{4}"
      ],
      "placeholder": "Fracción simplificada (ej: 1/4)...",
      "whyCorrect": "Multiplicando por $\\sqrt{4+h}+2$, el numerador queda $(4+h)-4 = h$, que cancela la $h$ del denominador dejando $\\frac{1}{\\sqrt{4+h}+2}$; en $h = 0$ da $\\frac{1}{4}$.",
      "reviewTip": "Racionalizar el numerador sirve para cancelar la indeterminación $\\frac{h}{h}$ típica de derivadas por definición.",
      "hints": [
        "Multiplica arriba y abajo por $(\\sqrt{4 + h} + 2)$.",
        "En el numerador obtienes $(4 + h) - 4 = h$.",
        "Cancela $h$ y evalúa $\\frac{1}{\\sqrt{4+0} + 2}$."
      ],
      "solutionSteps": [
        "$\\frac{(\\sqrt{4+h}-2)(\\sqrt{4+h}+2)}{h(\\sqrt{4+h}+2)} = \\frac{h}{h(\\sqrt{4+h}+2)} = \\frac{1}{\\sqrt{4+h}+2}$.",
        "Con $h = 0$: $\\frac{1}{\\sqrt{4} + 2} = \\frac{1}{4}$."
      ],
      "methodId": "conjugado-clasico",
      "hintsByMethod": {
        "conjugado-clasico": [
          "Multiplica arriba y abajo por $(\\sqrt{4 + h} + 2)$.",
          "En el numerador obtienes $(4 + h) - 4 = h$.",
          "Cancela $h$ y evalúa $\\frac{1}{\\sqrt{4+0} + 2}$."
        ],
        "cambio-variable-rad": [
          "Usando el enfoque **Sustitución auxiliar $u = \\sqrt{\\dots}$ para transformar raíces en polinomios**: Define $u = \\sqrt{g(x)}$ y despeja $x$ en términos de $u$ elevando al cuadrado.",
          "En el numerador obtienes $(4 + h) - 4 = h$.",
          "Cancela $h$ y evalúa $\\frac{1}{\\sqrt{4+0} + 2}$."
        ],
        "racionalizar-raiz-cubica": [
          "Enfoque alternativo (**Raíz cúbica (a² ∓ ab + b²)**): Identifica $u$ y $v$ en el denominador $u \\pm v$.",
          "En el numerador obtienes $(4 + h) - 4 = h$.",
          "Cancela $h$ y evalúa $\\frac{1}{\\sqrt{4+0} + 2}$."
        ]
      }
    },
    {
      "id": "alg-2-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Racionaliza el denominador y simplifica: $$\\frac{18}{\\sqrt{6}}$$",
      "answer": "3*sqrt(6)",
      "alternatives": [
        "3*sqrt(6)",
        "3sqrt(6)",
        "3\\sqrt{6}"
      ],
      "placeholder": "Ej. a*sqrt(b)...",
      "whyCorrect": "Multiplicando arriba y abajo por $\\sqrt{6}$ obtenemos $\\frac{18\\sqrt{6}}{6} = 3\\sqrt{6}$.",
      "reviewTip": "Multiplica por $\\frac{\\sqrt{6}}{\\sqrt{6}}$, usa $(\\sqrt{6})^2 = 6$ y divide el coeficiente $18$ entre $6$.",
      "hints": [
        "Multiplica numerador y denominador por $\\sqrt{6}$ para eliminar el radical del denominador.",
        "Obtienes $\\frac{18\\sqrt{6}}{(\\sqrt{6})^2} = \\frac{18\\sqrt{6}}{6}$.",
        "Simplifica el cociente numérico $\\frac{18}{6} = 3$ para dejar $3\\sqrt{6}$."
      ],
      "solutionSteps": [
        "Multiplicamos por el factor unitario $\\frac{\\sqrt{6}}{\\sqrt{6}}$: $$\\frac{18}{\\sqrt{6}} \\cdot \\frac{\\sqrt{6}}{\\sqrt{6}} = \\frac{18\\sqrt{6}}{(\\sqrt{6})^2}$$",
        "Evaluamos $(\\sqrt{6})^2 = 6$, quedando $\\frac{18\\sqrt{6}}{6}$.",
        "Dividimos $18 \\div 6 = 3$, obteniendo $3\\sqrt{6}$."
      ],
      "methodId": "conjugado-clasico",
      "hintsByMethod": {
        "conjugado-clasico": [
          "Multiplica numerador y denominador por $\\sqrt{6}$ para eliminar el radical del denominador.",
          "Obtienes $\\frac{18\\sqrt{6}}{(\\sqrt{6})^2} = \\frac{18\\sqrt{6}}{6}$.",
          "Simplifica el cociente numérico $\\frac{18}{6} = 3$ para dejar $3\\sqrt{6}$."
        ],
        "cambio-variable-rad": [
          "Reescribe $18 = 3 \\cdot 6 = 3(\\sqrt{6})^2$.",
          "Sustituye en la fracción: $\\frac{3(\\sqrt{6})^2}{\\sqrt{6}}$.",
          "Cancela un factor $\\sqrt{6}$ para obtener directamente $3\\sqrt{6}$."
        ]
      }
    },
    {
      "id": "alg-2-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Racionaliza el denominador y simplifica: $$\\frac{12}{\\sqrt{7} - \\sqrt{3}}$$",
      "answer": "3*(sqrt(7) + sqrt(3))",
      "alternatives": [
        "3*(sqrt(7)+sqrt(3))",
        "3*sqrt(7)+3*sqrt(3)",
        "3sqrt(7)+3sqrt(3)",
        "3*(\\sqrt{7}+\\sqrt{3})"
      ],
      "placeholder": "Ej. a*(sqrt(b) + sqrt(c))...",
      "whyCorrect": "Al multiplicar por el conjugado $(\\sqrt{7} + \\sqrt{3})$, el denominador se reduce a $7 - 3 = 4$ y $\\frac{12(\\sqrt{7} + \\sqrt{3})}{4} = 3(\\sqrt{7} + \\sqrt{3})$.",
      "reviewTip": "No expandas el numerador antes de tiempo: primero calcula $(\\sqrt{7})^2 - (\\sqrt{3})^2 = 4$ y simplifica $\\frac{12}{4} = 3$.",
      "hints": [
        "El conjugado de $\\sqrt{7} - \\sqrt{3}$ es $\\sqrt{7} + \\sqrt{3}$; multiplica numerador y denominador por él.",
        "Aplica diferencia de cuadrados en el denominador: $(\\sqrt{7} - \\sqrt{3})(\\sqrt{7} + \\sqrt{3}) = 7 - 3 = 4$.",
        "Simplifica $\\frac{12(\\sqrt{7} + \\sqrt{3})}{4} = 3(\\sqrt{7} + \\sqrt{3})$."
      ],
      "solutionSteps": [
        "Multiplicamos numerador y denominador por el conjugado $\\sqrt{7} + \\sqrt{3}$: $$\\frac{12(\\sqrt{7} + \\sqrt{3})}{(\\sqrt{7} - \\sqrt{3})(\\sqrt{7} + \\sqrt{3})}$$",
        "Aplicamos diferencia de cuadrados en el denominador: $(\\sqrt{7})^2 - (\\sqrt{3})^2 = 7 - 3 = 4$.",
        "Simplificamos $\\frac{12}{4} = 3$, obteniendo $3(\\sqrt{7} + \\sqrt{3}) = 3\\sqrt{7} + 3\\sqrt{3}$."
      ],
      "methodId": "conjugado-clasico",
      "hintsByMethod": {
        "conjugado-clasico": [
          "El conjugado de $\\sqrt{7} - \\sqrt{3}$ es $\\sqrt{7} + \\sqrt{3}$; multiplica numerador y denominador por él.",
          "Aplica diferencia de cuadrados en el denominador: $(\\sqrt{7} - \\sqrt{3})(\\sqrt{7} + \\sqrt{3}) = 7 - 3 = 4$.",
          "Simplifica $\\frac{12(\\sqrt{7} + \\sqrt{3})}{4} = 3(\\sqrt{7} + \\sqrt{3})$."
        ],
        "factor-cubico-inverso": [
          "Usa la identidad $A - B = (\\sqrt{A} - \\sqrt{B})(\\sqrt{A} + \\sqrt{B})$ con $A = 7$ y $B = 3$: $4 = (\\sqrt{7} - \\sqrt{3})(\\sqrt{7} + \\sqrt{3})$.",
          "Reescribe el numerador $12 = 3 \\cdot 4 = 3(\\sqrt{7} - \\sqrt{3})(\\sqrt{7} + \\sqrt{3})$.",
          "Cancela $(\\sqrt{7} - \\sqrt{3})$ entre numerador y denominador para obtener $3(\\sqrt{7} + \\sqrt{3})$."
        ]
      }
    },
    {
      "id": "alg-2-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Racionaliza el numerador y simplifica para $x \\neq 0$: $$\\frac{\\sqrt{x + 9} - 3}{x}$$",
      "answer": "1/(sqrt(x + 9) + 3)",
      "alternatives": [
        "1/(sqrt(x+9)+3)",
        "1/(3+sqrt(x+9))",
        "(sqrt(x+9)+3)^(-1)"
      ],
      "placeholder": "Ej. 1/(sqrt(x + a) + b)...",
      "whyCorrect": "Multiplicando por el conjugado $(\\sqrt{x + 9} + 3)$, el numerador se vuelve $(x + 9) - 9 = x$, que se cancela con la $x$ del denominador dejando $\\frac{1}{\\sqrt{x + 9} + 3}$.",
      "reviewTip": "Al racionalizar el numerador conserva el denominador factorizado como $x(\\sqrt{x + 9} + 3)$ para poder cancelar $x$ directamente.",
      "hints": [
        "Multiplica numerador y denominador por el conjugado del numerador: $\\sqrt{x + 9} + 3$.",
        "En el numerador aplica diferencia de cuadrados: $(\\sqrt{x + 9})^2 - 3^2 = (x + 9) - 9 = x$.",
        "Cancela el factor $x$ (con $x \\neq 0$) en $\\frac{x}{x(\\sqrt{x + 9} + 3)}$."
      ],
      "solutionSteps": [
        "Multiplicamos numerador y denominador por el conjugado $\\sqrt{x + 9} + 3$: $$\\frac{(\\sqrt{x + 9} - 3)(\\sqrt{x + 9} + 3)}{x(\\sqrt{x + 9} + 3)}$$",
        "Desarrollamos la diferencia de cuadrados en el numerador: $(x + 9) - 9 = x$.",
        "Cancelamos el factor común $x$ para $x \\neq 0$: $$\\frac{x}{x(\\sqrt{x + 9} + 3)} = \\frac{1}{\\sqrt{x + 9} + 3}$$"
      ],
      "methodId": "racionalizar-numerador",
      "hintsByMethod": {
        "racionalizar-numerador": [
          "Multiplica numerador y denominador por el conjugado del numerador: $\\sqrt{x + 9} + 3$.",
          "En el numerador aplica diferencia de cuadrados: $(\\sqrt{x + 9})^2 - 3^2 = (x + 9) - 9 = x$.",
          "Cancela el factor $x$ (con $x \\neq 0$) en $\\frac{x}{x(\\sqrt{x + 9} + 3)}$."
        ],
        "conjugado-clasico": [
          "Identifica la forma $\\sqrt{A} - B$ en el numerador con $A = x + 9$ y $B = 3$.",
          "Deja intacto el denominador $x(\\sqrt{x + 9} + 3)$ mientras simplificas el numerador a $(x + 9) - 9 = x$.",
          "Divide arriba y abajo por $x$ para obtener $\\frac{1}{\\sqrt{x + 9} + 3}$."
        ]
      }
    },
    {
      "id": "alg-2-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "racionalizar-numerador",
      "statement": "Racionaliza el numerador y simplifica completamente para $x \\ge \\frac{3}{2}$ y $x \\neq 6$: $$\\frac{\\sqrt{2x - 3} - 3}{x - 6}$$",
      "answer": "2/(sqrt(2*x - 3) + 3)",
      "alternatives": [
        "2/(sqrt(2*x - 3) + 3)",
        "2/(sqrt(2x - 3) + 3)",
        "2/(3 + sqrt(2*x - 3))"
      ],
      "placeholder": "Expresión simplificada (ej. 2/(sqrt(2*x - 3) + 3))...",
      "whyCorrect": "Multiplicando por el conjugado $\\frac{\\sqrt{2x - 3} + 3}{\\sqrt{2x - 3} + 3}$, el numerador se vuelve $(2x - 3) - 9 = 2(x - 6)$. Al cancelar $(x - 6)$ ($\\because x \\neq 6$), queda $\\frac{2}{\\sqrt{2x - 3} + 3}$.",
      "reviewTip": "Después de multiplicar por el conjugado del numerador, factoriza el coeficiente común en el numerador antes de cancelar $(x - 6)$.",
      "hints": [
        "Multiplica numerador y denominador por el conjugado del numerador: $(\\sqrt{2x - 3} + 3)$.",
        "Aplica diferencia de cuadrados arriba: $(\\sqrt{2x - 3})^2 - 3^2 = 2x - 12 = 2(x - 6)$.",
        "Cancela el factor común $(x - 6)$ (válido porque $x \\neq 6$) y escribe la fracción resultante."
      ],
      "solutionSteps": [
        "Declaramos el dominio: $2x - 3 \\ge 0 \\iff x \\ge \\frac{3}{2}$ y $x - 6 \\neq 0 \\iff x \\neq 6$. Además $\\sqrt{2x - 3} + 3 \\ge 3 > 0$.",
        "Multiplicamos por el conjugado: $\\frac{\\sqrt{2x - 3} - 3}{x - 6} \\cdot \\frac{\\sqrt{2x - 3} + 3}{\\sqrt{2x - 3} + 3} = \\frac{(2x - 3) - 9}{(x - 6)(\\sqrt{2x - 3} + 3)}$.",
        "Factorizamos el numerador: $\\frac{2x - 12}{(x - 6)(\\sqrt{2x - 3} + 3)} = \\frac{2(x - 6)}{(x - 6)(\\sqrt{2x - 3} + 3)}$.",
        "Cancelamos $(x - 6)$ ($\\because x \\neq 6$): $= \\frac{2}{\\sqrt{2x - 3} + 3} \\implies \\therefore\\; \\frac{2}{\\sqrt{2x - 3} + 3} \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "racionalizar-numerador": [
          "Multiplica numerador y denominador por el conjugado del numerador: $(\\sqrt{2x - 3} + 3)$.",
          "Aplica diferencia de cuadrados arriba: $(\\sqrt{2x - 3})^2 - 3^2 = 2x - 12 = 2(x - 6)$.",
          "Cancela el factor común $(x - 6)$ (válido porque $x \\neq 6$) y escribe la fracción resultante."
        ],
        "cambio-variable-rad": [
          "Define $u = \\sqrt{2x - 3} \\ge 0$ ($u \\neq 3$), de modo que $u^2 = 2x - 3 \\implies 2x - 12 = u^2 - 9$, es decir $x - 6 = \\frac{u^2 - 9}{2}$.",
          "Sustituye: $\\frac{u - 3}{(u^2 - 9)/2} = \\frac{2(u - 3)}{(u - 3)(u + 3)}$.",
          "Cancela $(u - 3)$ ($\\because u \\neq 3$) y regresa $u = \\sqrt{2x - 3}$: $\\frac{2}{\\sqrt{2x - 3} + 3}$."
        ]
      }
    },
    {
      "id": "alg-2-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "conjugado-clasico",
      "statement": "Racionaliza cada denominador y calcula el valor entero exacto de la suma telescópica de radicales: $$\\frac{1}{\\sqrt{1} + \\sqrt{2}} + \\frac{1}{\\sqrt{2} + \\sqrt{3}} + \\frac{1}{\\sqrt{3} + \\sqrt{4}} + \\cdots + \\frac{1}{\\sqrt{24} + \\sqrt{25}}$$",
      "answer": "4",
      "alternatives": [
        "4"
      ],
      "placeholder": "Valor entero exacto...",
      "whyCorrect": "Al multiplicar cada término por su conjugado, $\\frac{1}{\\sqrt{k} + \\sqrt{k+1}} = \\frac{\\sqrt{k+1} - \\sqrt{k}}{(k+1) - k} = \\sqrt{k+1} - \\sqrt{k}$. En la suma de $k=1$ a $24$ se cancelan todas las raíces intermedias y queda $\\sqrt{25} - \\sqrt{1} = 5 - 1 = 4$.",
      "reviewTip": "Antes de multiplicar radicales consecutivos, observa si el término general $\\frac{1}{\\sqrt{k+1} + \\sqrt{k}}$ se transforma en una diferencia telescópica.",
      "hints": [
        "Racionaliza el término general $\\frac{1}{\\sqrt{k} + \\sqrt{k+1}}$ multiplicando arriba y abajo por $(\\sqrt{k+1} - \\sqrt{k})$.",
        "Comprueba que el denominador se simplifica a $(k + 1) - k = 1$, dejando $\\sqrt{k+1} - \\sqrt{k}$.",
        "Suma de $k = 1$ a $24$: $(\\sqrt{2} - \\sqrt{1}) + (\\sqrt{3} - \\sqrt{2}) + \\cdots + (\\sqrt{25} - \\sqrt{24})$ y evalúa los extremos."
      ],
      "solutionSteps": [
        "Racionalizamos el término general para $k \\in \\{1, 2, \\dots, 24\\}$: $\\frac{1}{\\sqrt{k+1} + \\sqrt{k}} = \\frac{\\sqrt{k+1} - \\sqrt{k}}{(\\sqrt{k+1})^2 - (\\sqrt{k})^2} = \\frac{\\sqrt{k+1} - \\sqrt{k}}{1} = \\sqrt{k+1} - \\sqrt{k}$.",
        "Reescribimos la serie como suma telescópica: $\\sum_{k=1}^{24} (\\sqrt{k+1} - \\sqrt{k}) = (\\sqrt{2} - \\sqrt{1}) + (\\sqrt{3} - \\sqrt{2}) + \\cdots + (\\sqrt{25} - \\sqrt{24})$.",
        "Cancelamos los términos intermedios opuestos: $= \\sqrt{25} - \\sqrt{1} = 5 - 1 = 4 \\implies \\therefore\\; 4 \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "conjugado-clasico": [
          "Racionaliza el término general $\\frac{1}{\\sqrt{k} + \\sqrt{k+1}}$ multiplicando arriba y abajo por $(\\sqrt{k+1} - \\sqrt{k})$.",
          "Comprueba que el denominador se simplifica a $(k + 1) - k = 1$, dejando $\\sqrt{k+1} - \\sqrt{k}$.",
          "Suma de $k = 1$ a $24$: $(\\sqrt{2} - \\sqrt{1}) + (\\sqrt{3} - \\sqrt{2}) + \\cdots + (\\sqrt{25} - \\sqrt{24})$ y evalúa los extremos."
        ],
        "factor-cubico-inverso": [
          "Escribe el $1$ de cada numerador como $(k + 1) - k = (\\sqrt{k+1} - \\sqrt{k})(\\sqrt{k+1} + \\sqrt{k})$.",
          "Cancela $(\\sqrt{k+1} + \\sqrt{k}) > 0$ para obtener directamente $\\sqrt{k+1} - \\sqrt{k}$.",
          "Al sumar todos los términos se cancelan las raíces internas y solo queda $\\sqrt{25} - \\sqrt{1} = 4$."
        ]
      }
    }
  ],
  "quiz": [
    {
      "question": "¿Cuál es el resultado de racionalizar el numerador en la expresión $\\frac{\\sqrt{x} - 5}{x - 25}$ para $x \\neq 25$?",
      "options": [
        "$\\frac{1}{\\sqrt{x} + 5}$",
        "$\\frac{1}{\\sqrt{x} - 5}$",
        "$\\sqrt{x} + 5$",
        "$\\frac{\\sqrt{x} + 5}{x - 25}$"
      ],
      "correctIndex": 0,
      "explanation": "Multiplicando por $\\frac{\\sqrt{x} + 5}{\\sqrt{x} + 5}$ se obtiene $\\frac{x - 25}{(x - 25)(\\sqrt{x} + 5)} = \\frac{1}{\\sqrt{x} + 5}$.",
      "methodId": "cambio-variable-rad"
    },
    {
      "question": "¿Cuál es el producto exacto de los binomios conjugados $(\\sqrt{x + 3} - \\sqrt{3})(\\sqrt{x + 3} + \\sqrt{3})$?",
      "options": [
        "$x$",
        "$x + 6$",
        "$x + 3$",
        "$\\sqrt{x}$"
      ],
      "correctIndex": 0,
      "explanation": "Por diferencia de cuadrados: $(\\sqrt{x + 3})^2 - (\\sqrt{3})^2 = (x + 3) - 3 = x$.",
      "methodId": "factor-cubico-inverso"
    },
    {
      "methodId": "racionalizar-raiz-cubica",
      "question": "¿Qué factor racionalizador elimina la raíz cúbica en el denominador de $\\frac{1}{\\sqrt[3]{a} - \\sqrt[3]{b}}$?",
      "options": [
        "$\\sqrt[3]{a} + \\sqrt[3]{b}$",
        "$\\sqrt[3]{a^2} + \\sqrt[3]{ab} + \\sqrt[3]{b^2}$",
        "$\\sqrt[3]{a^2} - \\sqrt[3]{ab} + \\sqrt[3]{b^2}$",
        "$\\sqrt[3]{a^2} + \\sqrt[3]{b^2}$"
      ],
      "correctIndex": 1,
      "explanation": "Por diferencia de cubos, $(u - v)(u^2 + uv + v^2) = u^3 - v^3 = a - b$."
    },
    {
      "methodId": "racionalizar-numerador",
      "question": "Al racionalizar el numerador de $\\frac{\\sqrt{x + 4} - 3}{x - 5}$ para $x \\neq 5$, ¿qué expresión equivalente se obtiene?",
      "options": [
        "$\\sqrt{x + 4} + 3$",
        "$\\frac{1}{\\sqrt{x + 4} - 3}$",
        "$\\frac{1}{\\sqrt{x + 4} + 3}$",
        "$\\frac{x + 4}{x - 5}$"
      ],
      "correctIndex": 2,
      "explanation": "Multiplicando por $\\frac{\\sqrt{x+4}+3}{\\sqrt{x+4}+3}$ el numerador da $(x+4)-9 = x-5$, que se cancela con el denominador."
    },
    {
      "methodId": "conjugado-trig-complejo",
      "question": "Al multiplicar $\\frac{5}{2 + i}$ por el conjugado complejo $(2 - i)$ arriba y abajo, ¿qué resultado se obtiene?",
      "options": [
        "$10 - 5i$",
        "$2 + i$",
        "$\\frac{10 - 5i}{3}$",
        "$2 - i$"
      ],
      "correctIndex": 3,
      "explanation": "El denominador es $(2 + i)(2 - i) = 4 - i^2 = 5$, que se cancela con el $5$ del numerador dejando $2 - i$."
    }
  ]
});
})(window.MatInteractiva);
