/* ==========================================================================
   MATETIC - Tema Autónomo: Funciones — Dominio, Rango, Composición y Función Inversa
   Archivo: js/data/topics/func-1.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('funciones', {
  "id": "func-1",
  "title": "Dominio, Rango, Composición y Función Inversa",
  "summary": "Restricciones de dominio en funciones reales, composición (f ∘ g)(x) para la regla de la cadena y función inversa f⁻¹(x).",
  "graphPreset": "sqrt(x + 4)",
  "interactiveGraph": {
    "mode": "general",
    "title": "Dominio de Radicales y Funciones Racionales",
    "description": "En $f(x) = \\sqrt{x + 4}$, observa cómo la gráfica nace exactamente en $x = -4$ porque el dominio exige $x + 4 \\geq 0 \\iff x \\geq -4$.",
    "fnExpr": "sqrt(x + 4)",
    "initialX0": 0,
    "presets": [
      {
        "label": "$\\sqrt{x + 4}$ (Dom: $[-4, \\infty)$)",
        "expr": "sqrt(x + 4)",
        "x0": 0
      },
      {
        "label": "$\\frac{1}{x - 2}$ (Dom: $x \\neq 2$)",
        "expr": "1/(x - 2)",
        "x0": 1
      }
    ]
  },
  "theory": {
    "intro": [
      "El objeto de estudio de todo el Cálculo es la **función real de variable real** $y = f(x)$. Antes de calcular un límite, una derivada o una integral, debemos conocer en qué conjunto de números reales está definida la función (**Dominio**) y cómo se construyen funciones compuestas $f(g(x))$.",
      "Comprender la **composición de funciones** $(f \\circ g)(x) = f(g(x))$ es la clave para aplicar más adelante la **Regla de la Cadena** en derivadas y el **Cambio de Variable** en integrales."
    ],
    "prerequisites": [
      "Resolución de ecuaciones e inecuaciones lineales y cuadráticas.",
      "Operaciones con fracciones algebraicas y radicales."
    ],
    "detailedExplanation": [
      "**Tres Reglas de Dominio en $\\mathbb{R}$:** **(1)** En un cociente $\\frac{N(x)}{D(x)}$, el denominador nunca puede ser cero ($D(x) \\neq 0$); **(2)** En una raíz de índice par $\\sqrt[2n]{g(x)}$, el radicando debe ser mayor o igual que cero ($g(x) \\geq 0$); **(3)** En un logaritmo $\\ln(g(x))$, el argumento debe ser estrictamente positivo ($g(x) > 0$).",
      "Si una función $f$ es **inyectiva** (ninguna recta horizontal corta su gráfica en más de un punto), admite una **función inversa** $f^{-1}(x)$ tal que $f^{-1}(f(x)) = x$, cuya gráfica es el reflejo de $f(x)$ respecto a la recta diagonal $y = x$."
    ],
    "concepts": [
      {
        "title": "1. Dominio Natural Dom(f)",
        "body": "Conjunto de todos los valores reales de $x$ para los cuales la expresión $f(x)$ produce un número real finito.",
        "simple": "El dominio es el menú de números que la fórmula acepta sin romperse ni salirse de los números reales."
      },
      {
        "title": "2. Función Compuesta (f ∘ g)(x)",
        "body": "Se evalúa de adentro hacia afuera: $(f \\circ g)(x) = f(g(x))$. En general no es conmutativa: $f(g(x)) \\neq g(f(x))$.",
        "simple": "Componer $(f \\circ g)(x)$ significa meter el resultado completo de la máquina $g$ como entrada de la máquina $f$, trabajando siempre de derecha a izquierda."
      },
      {
        "title": "3. Función Inversa f⁻¹(x)",
        "body": "Para hallarla: escribe $y = f(x)$, despeja $x$ en términos de $y$ y finalmente intercambia $x$ por $y$.",
        "simple": "Para sacar la inversa cambias $f(x)$ por $y$, intercambias $x \\leftrightarrow y$ y despejas la nueva $y$."
      }
    ],
    "formulas": [
      {
        "label": "Composición de Funciones e Identidad de Inversión",
        "expr": "(f \\circ g)(x) = f(g(x)) \\quad ; \\quad y = f(x) \\Longleftrightarrow x = f^{-1}(y)",
        "note": "Nota importante: f⁻¹(x) denota la función inversa, NO el recíproco 1/f(x).",
        "simple": "$f(g(x))$ aplica primero $g$ y luego $f$; la equivalencia $y = f(x) \\iff x = f^{-1}(y)$ simplemente invierte quién entra y quién sale."
      }
    ],
    "theorems": [
      {
        "badge": "Teorema de Inyectividad",
        "title": "Condición Necesaria y Suficiente de Función Inversa",
        "hypothesis": "Sea $f : A \\to B$ una función con dominio $A$ y rango $B$.",
        "statement": "$f$ admite una función inversa única $f^{-1} : B \\to A$ tal que $(f^{-1} \\circ f)(x) = x$ y $(f \\circ f^{-1})(y) = y$ si y solo si $f$ es **inyectiva** (uno a uno) sobre $A$ y sobreyectiva sobre $B$. En funciones continuas, toda función estrictamente monótona es inyectiva.",
        "proofSteps": [
          "Si existiera $f^{-1}$ y $f(x_1) = f(x_2) = y$, aplicando $f^{-1}$ a ambos lados resulta $x_1 = f^{-1}(f(x_1)) = f^{-1}(y) = f^{-1}(f(x_2)) = x_2$, probando que $f$ es necesariamente inyectiva.",
          "Recíprocamente, si cada $y \\in B$ proviene de un único $x \\in A$ (biyección), asignar $f^{-1}(y) = x$ define sin ambigüedad la función inversa. $\\blacksquare$"
        ],
        "simple": "Si dos números distintos dieran la misma salida, la inversa no sabría a cuál regresar; por eso debe pasar la prueba de que ninguna línea horizontal corta la curva dos veces."
      }
    ],
    "simpleIntro": "Una función es como una máquina matemática estricta: metes un valor $x$ válido (dominio) y te entrega exactamente un resultado $y$ (rango). Saber qué valores están prohibidos evita dividir entre cero o sacar raíces negativas reales.",
    "simplePrereqs": "Solo necesitas saber resolver desigualdades sencillas (como $x + 3 \\ge 0$) y despejar una letra en ecuaciones básicas.",
    "detailedSimple": [
      "Para hallar el dominio real solo vigila tres \"semáforos rojos\": nunca dividas entre $0$, nunca metas números negativos dentro de raíces pares ($\\sqrt{\\dots}$) y nunca pongas cero o negativos dentro de un logaritmo.",
      "La función inversa deshace exactamente lo que hizo la original (si $f$ multiplica por $3$ y resta $2$, $f^{-1}$ suma $2$ y divide entre $3$), pero solo funciona si ningún resultado se repite para dos entradas distintas."
    ]
  },
  "methods": [
    {
      "id": "filtros-dominio",
      "badge": "Forma 1 · Filtros de Dominio",
      "title": "Método de los 3 semáforos e intersección en recta numérica",
      "when": "Cuando te piden el dominio natural de cualquier combinación de fracciones, raíces y logaritmos.",
      "idea": "Anota cada restricción por separado (denominador $\\neq 0$, radicando $\\ge 0$, argumento $\\ln > 0$) y traslapa los intervalos en la recta.",
      "simple": "Cada pieza delicada pone su propia regla; solo los números que obedecen TODAS las reglas a la vez forman el dominio.",
      "steps": [
        "Lista cada expresión peligrosa (denominadores, raíces pares, logaritmos).",
        "Escribe y resuelve la inecuación de cada una.",
        "Intersecta todas las soluciones quitando puntos aislados que anulen denominadores."
      ],
      "miniExample": "$h(x)=\\frac{\\sqrt{x+3}}{x-2}$ exige $x+3\\ge 0$ ($x\\ge -3$) y $x-2\\neq 0$ ($x\\neq 2$) $\\implies [-3, 2)\\cup(2, \\infty)$.",
      "moreExamples": [
        {
          "title": "Raíz cuadrada en el denominador",
          "problem": "Encuentra el dominio de $f(x) = \\frac{1}{\\sqrt{2x - 6}}$.",
          "steps": [
            "Por estar dentro de raíz par y además en el denominador, se exige condición estricta: $2x - 6 > 0$.",
            "Despeja $x > 3$."
          ],
          "result": "$(3,\\; +\\infty)$"
        },
        {
          "title": "Intersección de raíz y logaritmo",
          "problem": "Determina el dominio de $g(x) = \\sqrt{5 - x} + \\ln(x + 1)$.",
          "steps": [
            "Filtro 1 (raíz): $5 - x \\ge 0 \\Rightarrow x \\le 5$. Filtro 2 (logaritmo): $x + 1 > 0 \\Rightarrow x > -1$.",
            "Intersecta ambos intervalos sobre la recta numérica."
          ],
          "result": "$(-1,\\; 5]$"
        }
      ],
      "tags": [
        "funciones",
        "dominio"
      ]
    },
    {
      "id": "inversa-intercambio",
      "badge": "Forma 2 · Inversa paso a paso vs. Operación contraria",
      "title": "Intercambio $x \\leftrightarrow y$ vs. Deshacer capas en orden inverso",
      "when": "Para hallar $f^{-1}(x)$ y verificar que es correcta.",
      "idea": "Además del despeje clásico, en funciones de un solo paso o lineales puedes simplemente invertir cada operación del final al principio.",
      "simple": "Igual que para quitar un calcetín y un zapato haces el orden inverso al que te los pusiste, la función inversa deshace las operaciones de atrás para adelante.",
      "steps": [
        "Método algebraico: escribe $y = f(x)$, despeja $x$ en función de $y$, e intercambia las letras.",
        "Verificación rápida: evalúa un punto $f(a)=b$ y comprueba que $f^{-1}(b)=a$."
      ],
      "miniExample": "Si $f(x) = 3x - 2$ (multiplica por $3$, resta $2$), la inversa hace lo opuesto al revés (suma $2$, divide entre $3$): $f^{-1}(x)=\\frac{x+2}{3}$.",
      "moreExamples": [
        {
          "title": "Inversa deshaciendo operaciones en orden inverso",
          "problem": "Halla $f^{-1}(x)$ para $f(x) = (x - 4)^3 + 2$.",
          "steps": [
            "Capas directas: restar $4$, elevar al cubo, sumar $2$.",
            "Deshaz en reversa: resta $2$, extrae raíz cúbica y suma $4$: $\\sqrt[3]{x - 2} + 4$."
          ],
          "result": "$f^{-1}(x) = \\sqrt[3]{x - 2} + 4$"
        },
        {
          "title": "Inversa de función racional",
          "problem": "Calcula la inversa de $f(x) = \\frac{2x + 1}{x - 3}$.",
          "steps": [
            "Intercambia $x = \\frac{2y + 1}{y - 3} \\Rightarrow x(y - 3) = 2y + 1 \\Rightarrow y(x - 2) = 3x + 1$.",
            "Despeja $y = \\frac{3x + 1}{x - 2}$."
          ],
          "result": "$f^{-1}(x) = \\frac{3x + 1}{x - 2}$"
        }
      ],
      "tags": [
        "funciones",
        "inversa"
      ]
    },
    {
      "id": "division-polinomial-asintotas",
      "badge": "Forma 3 · División sintética / polinomial",
      "title": "Reescribir racionales como $P(x) = Q(x) + \\frac{R}{D(x)}$ para hallar asíntotas y huecos",
      "when": "Cuando el numerador tiene grado mayor o igual al denominador.",
      "idea": "Factoriza primero por si hay un hueco ($0/0$ cancelable); si no se cancela, divide para ver al instante la asíntota oblicua o horizontal.",
      "simple": "Al hacer la división larga de la fracción racional, el cociente que sale sin residuo es automáticamente la recta asíntota.",
      "steps": [
        "Factoriza arriba y abajo para detectar huecos removibles.",
        "Divide el polinomio para separar el cociente lineal (asíntota oblicua) del residuo."
      ],
      "miniExample": "$\\frac{x^2+1}{x-1} = x + 1 + \\frac{2}{x-1}$ muestra que para $|x|$ grande la curva se pega a $y = x + 1$.",
      "moreExamples": [
        {
          "title": "Separar asíntota horizontal en función racional",
          "problem": "Reescribe $f(x) = \\frac{3x + 5}{x - 1}$ como $Q + \\frac{R}{x - 1}$.",
          "steps": [
            "Escribe el numerador en términos de $(x - 1)$: $3(x - 1) + 8$.",
            "Divide: $f(x) = 3 + \\frac{8}{x - 1}$, revelando asíntota horizontal $y = 3$ y vertical $x = 1$."
          ],
          "result": "$3 + \\frac{8}{x - 1}$"
        },
        {
          "title": "Detectar asíntota oblicua con división",
          "problem": "Halla la asíntota oblicua de $f(x) = \\frac{x^2 + 2x + 5}{x + 1}$.",
          "steps": [
            "Divide sintéticamente entre $-1$: cociente $x + 1$ y residuo $4$.",
            "Queda $f(x) = (x + 1) + \\frac{4}{x + 1}$; cuando $|x| \\to \\infty$, el residuo tiende a $0$."
          ],
          "result": "Asíntota oblicua $y = x + 1$"
        }
      ],
      "tags": [
        "funciones",
        "racionales",
        "asintotas"
      ]
    },
    {
      "id": "reflexion-inversa-simetria",
      "badge": "Forma 4 · Reflexión y = x y simetría",
      "title": "Inversa por reflexión sobre $y = x$ y prueba de función par / impar",
      "when": "Cuando analizas gráficas de funciones inversas, pruebas inyectividad (recta horizontal) o simplificas integrales por simetría.",
      "idea": "La gráfica de $f^{-1}$ es el espejo exacto de $f$ respecto a la diagonal $y = x$ (todo punto $(a, b)$ pasa a $(b, a)$). Además, $f(-x) = f(x)$ es par y $f(-x) = -f(x)$ es impar.",
      "simple": "Si doblas la hoja por la diagonal $y = x$, la gráfica de $f$ cae exactamente encima de su inversa $f^{-1}$. Y probar $f(-x)$ te dice si es simétrica.",
      "steps": [
        "Comprueba con la prueba de la recta horizontal que $f$ sea uno-a-uno (inyectiva).",
        "Refleja puntos clave $(a, b) \\mapsto (b, a)$ y el dominio de $f$ se vuelve el rango de $f^{-1}$.",
        "Para paridad sustituye $-x$ en $f(x)$ y compara con $f(x)$ y $-f(x)$."
      ],
      "miniExample": "Si $f(x) = x^2$ restringida a $x \\ge 0$ pasa por $(2, 4)$, su inversa $f^{-1}(x) = \\sqrt{x}$ pasa por $(4, 2)$ reflejada sobre $y = x$.",
      "moreExamples": [
        {
          "title": "Clasificación de paridad",
          "problem": "Determina si $f(x) = x^3 - 5x$ es par, impar o ninguna.",
          "steps": [
            "Evaluamos $f(-x) = (-x)^3 - 5(-x) = -x^3 + 5x = -(x^3 - 5x) = -f(x)$.",
            "Por lo tanto es una función impar (simétrica respecto al origen)."
          ],
          "result": "Función impar"
        },
        {
          "title": "Dominio y rango de la inversa por espejo",
          "problem": "Dada $f(x) = \\sqrt{x - 3} + 1$, halla el dominio de $f^{-1}$ sin despejarla.",
          "steps": [
            "El rango de $f$ es $[1, \\infty)$ porque $\\sqrt{x - 3} \\ge 0$.",
            "El dominio de $f^{-1}$ coincide siempre con el rango de $f$: $[1, \\infty)$."
          ],
          "result": "$\\operatorname{Dom}(f^{-1}) = [1, \\infty)$"
        }
      ],
      "tags": [
        "funciones",
        "inversa",
        "simetria"
      ]
    },
    {
      "id": "transformaciones-y-tramos",
      "badge": "Forma 5 · Transformaciones y tramos",
      "title": "Transformaciones de gráficas (traslación/escala) y funciones por tramos",
      "when": "Para bosquejar rápido $a\\,f(x - h) + k$ sin hacer tablas largas o evaluar funciones definidas por intervalos.",
      "idea": "Cambios DENTRO de $f(x - h)$ mueven horizontalmente al revés del signo; cambios AFUERA $+k$ mueven verticalmente tal como dice el signo.",
      "simple": "Lo que está dentro del paréntesis con $x$ actúa al revés ($x - 3$ mueve a la derecha); lo que está afuera actúa normal ($+2$ sube $2$).",
      "steps": [
        "Identifica la función madre ($x^2, |x|, \\sqrt{x}, e^x, \\sin x$).",
        "Aplica desplazamientos horizontales ($x - h \\to$ derecha $h$) y verticales ($+k \\to$ arriba $k$).",
        "En funciones por tramos, verifica primero a qué intervalo pertenece el $x$ dado antes de sustituir en la fórmula."
      ],
      "miniExample": "$g(x) = -2(x - 3)^2 + 5$: parábola invertida, estirada $\\times 2$, con vértice movido a $(3, 5)$.",
      "moreExamples": [
        {
          "title": "Evaluación en función por tramos",
          "problem": "Sea $f(x) = \\begin{cases} x^2 + 1 & x < 2 \\\\ 3x - 1 & x \\ge 2 \\end{cases}$. Calcula $f(1) + f(2)$.",
          "steps": [
            "Como $1 < 2$, usamos la rama superior: $f(1) = 1^2 + 1 = 2$.",
            "Como $2 \\ge 2$, usamos la rama inferior: $f(2) = 3(2) - 1 = 5$. Sumamos: $2 + 5 = 7$."
          ],
          "result": "$7$"
        },
        {
          "title": "Traslación de raíz cuadrada",
          "problem": "Describe la gráfica y dominio de $h(x) = \\sqrt{x + 4} - 2$.",
          "steps": [
            "Se traslada $\\sqrt{x}$ cuatro unidades a la izquierda y dos unidades hacia abajo.",
            "Punto inicial $(-4, -2)$, dominio $[-4, \\infty)$ y rango $[-2, \\infty)$."
          ],
          "result": "Vértice $(-4, -2)$, $\\operatorname{Dom} = [-4, \\infty)$"
        }
      ],
      "tags": [
        "funciones",
        "transformaciones",
        "tramos"
      ]
    }
  ],
  "examples": [
    {
      "title": "Determinación de función compuesta y función inversa",
      "problem": "Sean $f(x) = 3x - 2$ y $g(x) = x^2 + 1$. Determina $(f \\circ g)(x)$ y la función inversa $f^{-1}(x)$.",
      "steps": [
        {
          "title": "Evaluar la composición (f ∘ g)(x) = f(g(x))",
          "math": "f(g(x)) = 3(x^2 + 1) - 2 = 3x^2 + 3 - 2 = 3x^2 + 1",
          "reason": "Sustituimos la variable x de f(x) por el bloque completo g(x)."
        },
        {
          "title": "Hallar la inversa f⁻¹(x) despejando x de y = 3x - 2",
          "math": "y + 2 = 3x \\Rightarrow x = \\frac{y + 2}{3} \\Rightarrow f^{-1}(x) = \\frac{x + 2}{3}",
          "reason": "Despejamos x e intercambiamos las variables al final."
        }
      ],
      "simple": "Para $(f \\circ g)(x)$ metes $x^2+1$ dentro de los paréntesis de $3(\\dots)-2$; para la inversa de $f$, despejas $x$ en $y = 3x - 2$ y cambias $y$ por $x$.",
      "alternativeMethods": [
        {
          "methodId": "inversa-intercambio",
          "badge": "Método 2 · Verificación numérica en x = 2",
          "title": "Comprobar composición e inversa con un valor de prueba",
          "when": "Para asegurarte de no haber invertido el orden $(f \\circ g)$ vs $(g \\circ f)$.",
          "steps": [
            "Calcula paso a paso en $x = 2$: $g(2) = 2^2 + 1 = 5$, luego $f(5) = 3(5) - 2 = 13$.",
            "Comprueba nuestra fórmula $3x^2 + 1$ en $x = 2$: $3(4) + 1 = 13$. ¡Exacto!",
            "Comprueba inversa: $f^{-1}(13) = \\frac{13 + 2}{3} = 5$. Regresó exactamente al $5$ original."
          ],
          "result": "$(f\\circ g)(x)=3x^2+1$, $f^{-1}(x)=\\frac{x+2}{3}$",
          "simple": "Probar con un número cualquiera como $x=2$ detecta al instante si mezclaste $(f\\circ g)$ con $(g\\circ f)$ o si fallaste un signo al despejar."
        }
      ],
      "methodId": "inversa-intercambio"
    },
    {
      "title": "Determinación de dominio con radical y denominador combinados",
      "problem": "Determina en notación de intervalos el dominio real máximo de $$h(x) = \\frac{\\sqrt{x + 3}}{x - 2}$$",
      "steps": [
        {
          "title": "Exigir radicando no negativo en el numerador y denominador distinto de cero",
          "math": "x + 3 \\ge 0 \\implies x \\ge -3 \\quad \\text{y} \\quad x - 2 \\neq 0 \\implies x \\neq 2",
          "reason": "Ambas condiciones deben satisfacerse simultáneamente."
        },
        {
          "title": "Expresar la intersección de condiciones como unión de intervalos",
          "math": "\\operatorname{Dom}(h) = [-3, 2) \\cup (2, \\infty)",
          "reason": "Incluimos -3 porque √0 = 0 es válido en el numerador, pero excluimos x = 2 con paréntesis abierto."
        }
      ],
      "graphPayload": {
        "kind": "function",
        "expr": "sqrt(x + 3)/(x - 2)",
        "tangentX": 4
      },
      "simple": "La raíz obliga a que $x \\ge -3$, y el denominador prohíbe $x = 2$, así que tomamos desde $-3$ hasta el infinito pero abrimos un huequito para saltarnos el $2$.",
      "alternativeMethods": [
        {
          "methodId": "filtros-dominio",
          "badge": "Método 2 · Prueba por zonas en la recta real",
          "title": "Probar puntos representativos en $(-\\infty, -3)$, $(-3, 2)$ y $(2, \\infty)$",
          "when": "Útil cuando hay desigualdades racionales más complicadas dentro de raíces.",
          "steps": [
            "Marca los puntos críticos $x = -3$ (radicando $0$) y $x = 2$ (denominador $0$).",
            "Prueba $x = -4$ (raíz negativa: no sirve), $x = 0$ ($\\sqrt{3}/(-2)$: válido) y $x = 6$ ($\\sqrt{9}/4 = 3/4$: válido).",
            "Une las zonas válidas cerrando $-3$ y dejando abierto $2$: $[-3, 2) \\cup (2, \\infty)$."
          ],
          "result": "$[-3, 2) \\cup (2, \\infty)$",
          "simple": "Si partes la recta en los puntos conflictivos y pruebas un número fácil de cada tramo, nunca fallas un intervalo."
        }
      ],
      "methodId": "filtros-dominio"
    },
    {
      "title": "Asíntotas vertical, oblicua y simetría de una función racional",
      "problem": "Analiza las asíntotas y el corte con los ejes de la función racional $$f(x) = \\frac{x^2 + x - 2}{x - 1}$$ tras analizar su factorización, vs. $$g(x) = \\frac{x^2 + 1}{x - 1}$$",
      "steps": [
        {
          "title": "Detectar agujero removible en f(x) vs. asíntota vertical en g(x)",
          "math": "f(x) = \\frac{(x - 1)(x + 2)}{x - 1} = x + 2 \\; (x \\neq 1) \\quad ; \\quad g(x) = \\frac{x^2 + 1}{x - 1} \\xrightarrow{x \\to 1^\\pm} \\pm\\infty",
          "reason": "En f(x) el factor (x-1) se cancela dejando un hueco en (1, 3); en g(x) el numerador no se anula en x = 1, produciendo asíntota vertical x = 1."
        },
        {
          "title": "Obtener la asíntota oblicua de g(x) por división algebraica",
          "math": "g(x) = \\frac{(x^2 - 1) + 2}{x - 1} = x + 1 + \\frac{2}{x - 1} \\implies \\text{Asíntota oblicua: } y = x + 1",
          "reason": "Conforme |x| → ∞, el término residual 2/(x - 1) tiende a 0 y la curva se pega a la recta y = x + 1."
        }
      ],
      "graphPayload": {
        "kind": "function",
        "expr": "(x^2 + 1)/(x - 1)",
        "tangentX": 2.5
      },
      "simple": "Aunque ambas funciones dividen entre $x-1$, en $f(x)$ el $x-1$ se cancela dejando solo la recta $x+2$ con un agujerito vacío en $(1, 3)$; en $g(x)$ arriba queda $2\\neq 0$, así que en $x=1$ hay pared vertical y al dividir sale la recta oblicua $y=x+1$.",
      "alternativeMethods": [
        {
          "methodId": "division-polinomial-asintotas",
          "badge": "Método 2 · División sintética de Ruffini",
          "title": "Dividir entre $x - 1$ ($r = 1$) para distinguir resto $0$ (hueco) de resto $\\neq 0$ (asíntota)",
          "when": "Método sistemático para grado $\\ge 2$ sin necesidad de factorizar a ojo.",
          "steps": [
            "Para $f(x)$ ($[1, 1, -2]$ entre $r=1$): cociente $[1, 2]$ ($x+2$) y residuo $0$ $\\implies$ se cancela $(x-1)$ formando un hueco en $(1, 3)$.",
            "Para $g(x)$ ($[1, 0, 1]$ entre $r=1$): cociente $[1, 1]$ ($x+1$) y residuo $2 \\neq 0$ $\\implies$ asíntota vertical en $x=1$ y asíntota oblicua $y = x + 1$."
          ],
          "result": "$f$: hueco en $(1,3)$; $g$: AV $x=1$, AO $y=x+1$",
          "simple": "Al hacer la división entre $x-1$, si el residuo sale $0$ era solo un hueco removible; si sobra residuo ($2$), el cociente es la asíntota oblicua y $x=1$ es pared vertical."
        }
      ],
      "methodId": "division-polinomial-asintotas"
    }
  ],
  "commonMistakes": [
    {
      "title": "Confundir la función inversa f⁻¹(x) con el recíproco [f(x)]⁻¹",
      "wrong": "Si $f(x) = 2x + 1$, escribir $f^{-1}(x) = \\frac{1}{2x + 1}$",
      "right": "Despejando $x$ de $y = 2x + 1$ se obtiene $f^{-1}(x) = \\frac{x - 1}{2}$",
      "advice": "El superíndice $-1$ sobre el nombre de la función indica inversión operativa, no exponente algebraico.",
      "simple": "El exponente $-1$ en $f^{-1}(x)$ no significa fracción $\\frac{1}{f(x)}$, sino \"función inversa que devuelve la entrada original\".",
      "methodId": "inversa-intercambio"
    }
  ],
  "exercises": [
    {
      "id": "func-1-ex1",
      "level": "basico",
      "statement": "Dada la función $f(x) = 2x^2 - 3x + 4$, calcula el valor numérico de $f(-2)$.",
      "answer": "18",
      "alternatives": [
        "18"
      ],
      "placeholder": "Valor de f(-2)...",
      "whyCorrect": "Sustituyendo $x = -2$: $2(-2)^2 - 3(-2) + 4 = 2(4) + 6 + 4 = 18$.",
      "reviewTip": "Usa paréntesis al sustituir números negativos: $(-2)^2 = +4$ y $-3(-2) = +6$.",
      "hints": [
        "Sustituye $x = -2$ con cuidado en cada término usando paréntesis: $2(-2)^2 - 3(-2) + 4$.",
        "Recuerda que $(-2)^2 = +4$ y $-3(-2) = +6$.",
        "Suma $2(4) + 6 + 4$."
      ],
      "solutionSteps": [
        "$f(-2) = 2(-2)^2 - 3(-2) + 4 = 8 + 6 + 4 = 18$."
      ],
      "methodId": "filtros-dominio",
      "hintsByMethod": {
        "filtros-dominio": [
          "Sustituye $x = -2$ con cuidado en cada término usando paréntesis: $2(-2)^2 - 3(-2) + 4$.",
          "Recuerda que $(-2)^2 = +4$ y $-3(-2) = +6$.",
          "Suma $2(4) + 6 + 4$."
        ],
        "inversa-intercambio": [
          "Usando el enfoque **Intercambio $x \\leftrightarrow y$ vs. Deshacer capas en orden inverso**: Método algebraico: escribe $y = f(x)$, despeja $x$ en función de $y$, e intercambia las letras.",
          "Recuerda que $(-2)^2 = +4$ y $-3(-2) = +6$.",
          "Suma $2(4) + 6 + 4$."
        ],
        "transformaciones-y-tramos": [
          "Enfoque alternativo (**Transformaciones y tramos**): Identifica la función madre ($x^2, |x|, \\sqrt{x}, e^x, \\sin x$).",
          "Recuerda que $(-2)^2 = +4$ y $-3(-2) = +6$.",
          "Suma $2(4) + 6 + 4$."
        ]
      }
    },
    {
      "id": "func-1-ex2",
      "level": "intermedio",
      "statement": "Si $f(x) = 2x + 5$ y $g(x) = 4x - 1$, encuentra la expresión simplificada de la composición $(f \\circ g)(x) = f(g(x))$.",
      "answer": "8*x + 3",
      "alternatives": [
        "8x+3",
        "8*x+3"
      ],
      "placeholder": "Ej: 8x + 3",
      "whyCorrect": "Al evaluar $f(4x - 1) = 2(4x - 1) + 5 = 8x - 2 + 5 = 8x + 3$.",
      "reviewTip": "Reemplaza la $x$ de $f(x)$ por $(4x - 1)$ y distribuye el coeficiente $2$.",
      "hints": [
        "En la definición de $f(x) = 2x + 5$, reemplaza la $x$ por el paréntesis $(4x - 1)$.",
        "Obtienes $2(4x - 1) + 5$.",
        "Distribuye el $2$ y simplifica los términos independientes."
      ],
      "solutionSteps": [
        "$f(g(x)) = 2(4x - 1) + 5 = 8x - 2 + 5 = 8x + 3$."
      ],
      "methodId": "inversa-intercambio",
      "hintsByMethod": {
        "inversa-intercambio": [
          "En la definición de $f(x) = 2x + 5$, reemplaza la $x$ por el paréntesis $(4x - 1)$.",
          "Obtienes $2(4x - 1) + 5$.",
          "Distribuye el $2$ y simplifica los términos independientes."
        ],
        "filtros-dominio": [
          "Usando el enfoque **Método de los 3 semáforos e intersección en recta numérica**: Lista cada expresión peligrosa (denominadores, raíces pares, logaritmos).",
          "Obtienes $2(4x - 1) + 5$.",
          "Distribuye el $2$ y simplifica los términos independientes."
        ]
      }
    },
    {
      "id": "func-1-ex3",
      "level": "avanzado",
      "statement": "Encuentra la expresión de la función inversa $f^{-1}(x)$ para $f(x) = 4x - 7$.",
      "answer": "(x + 7)/4",
      "alternatives": [
        "(x+7)/4",
        "0.25*x + 1.75"
      ],
      "placeholder": "Ej: (x + 7)/4",
      "whyCorrect": "De $y = 4x - 7$ se despeja $x = \\frac{y + 7}{4}$, por lo que $f^{-1}(x) = \\frac{x + 7}{4}$.",
      "reviewTip": "Plantea $y = 4x - 7$, suma $7$ en ambos lados y divide entre $4$.",
      "hints": [
        "Escribe $y = 4x - 7$ y despeja la variable $x$.",
        "Suma $7$ en ambos miembros: $y + 7 = 4x$, luego divide entre $4$.",
        "Intercambia $y$ por $x$ para escribir $f^{-1}(x)$."
      ],
      "solutionSteps": [
        "$y = 4x - 7 \\Rightarrow y + 7 = 4x \\Rightarrow x = \\frac{y + 7}{4} \\Rightarrow f^{-1}(x) = \\frac{x + 7}{4}$."
      ],
      "methodId": "inversa-intercambio",
      "hintsByMethod": {
        "inversa-intercambio": [
          "Escribe $y = 4x - 7$ y despeja la variable $x$.",
          "Suma $7$ en ambos miembros: $y + 7 = 4x$, luego divide entre $4$.",
          "Intercambia $y$ por $x$ para escribir $f^{-1}(x)$."
        ],
        "filtros-dominio": [
          "Usando el enfoque **Método de los 3 semáforos e intersección en recta numérica**: Lista cada expresión peligrosa (denominadores, raíces pares, logaritmos).",
          "Suma $7$ en ambos miembros: $y + 7 = 4x$, luego divide entre $4$.",
          "Intercambia $y$ por $x$ para escribir $f^{-1}(x)$."
        ]
      }
    },
    {
      "id": "func-1-ex4",
      "level": "intermedio",
      "statement": "Un sensor térmico transforma un voltaje $v$ a un índice intermedio mediante $g(v) = v^2 + 1$, y el módulo de potencia procesa $f(u) = 3u - 2$. Calcula el valor de la función compuesta $(f \\circ g)(2)$.",
      "answer": "13",
      "alternatives": [
        "13"
      ],
      "placeholder": "Valor compuesto...",
      "whyCorrect": "Primero evaluamos la función interna $g(2) = 2^2 + 1 = 5$, y luego evaluamos $f(5) = 3(5) - 2 = 13$.",
      "reviewTip": "La composición $(f \\circ g)(x) = f(g(x))$ siempre se evalúa de adentro hacia afuera.",
      "hints": [
        "Recuerda que $(f \\circ g)(2) = f(g(2))$.",
        "Calcula primero $g(2) = 2^2 + 1 = 5$.",
        "Sustituye $u = 5$ en $f(u) = 3u - 2$."
      ],
      "solutionSteps": [
        "$g(2) = 2^2 + 1 = 5$.",
        "$f(g(2)) = f(5) = 3(5) - 2 = 13$."
      ],
      "methodId": "filtros-dominio",
      "hintsByMethod": {
        "filtros-dominio": [
          "Recuerda que $(f \\circ g)(2) = f(g(2))$.",
          "Calcula primero $g(2) = 2^2 + 1 = 5$.",
          "Sustituye $u = 5$ en $f(u) = 3u - 2$."
        ],
        "inversa-intercambio": [
          "Usando el enfoque **Intercambio $x \\leftrightarrow y$ vs. Deshacer capas en orden inverso**: Método algebraico: escribe $y = f(x)$, despeja $x$ en función de $y$, e intercambia las letras.",
          "Calcula primero $g(2) = 2^2 + 1 = 5$.",
          "Sustituye $u = 5$ en $f(u) = 3u - 2$."
        ],
        "division-polinomial-asintotas": [
          "Enfoque alternativo (**División sintética / polinomial**): Factoriza arriba y abajo para detectar huecos removibles.",
          "Calcula primero $g(2) = 2^2 + 1 = 5$.",
          "Sustituye $u = 5$ en $f(u) = 3u - 2$."
        ]
      }
    },
    {
      "id": "func-1-ex5",
      "level": "avanzado",
      "statement": "Un taller de encuadernación modela su costo total en pesos con $C(x) = 40x + 250$, donde $x$ es la cantidad de cuadernos producidos. Calcula $C^{-1}(850)$, es decir, cuántos cuadernos se fabricaron con $850$ pesos.",
      "answer": "15",
      "alternatives": [
        "15"
      ],
      "placeholder": "Cantidad de cuadernos...",
      "whyCorrect": "La inversa es $C^{-1}(y) = \\frac{y - 250}{40}$; evaluando en $y = 850$ resulta $\\frac{850 - 250}{40} = \\frac{600}{40} = 15$ cuadernos.",
      "reviewTip": "Para hallar $C^{-1}(y)$, despeja la variable $x$ de la ecuación $y = 40x + 250$.",
      "hints": [
        "Plantea $40x + 250 = 850$ (o halla la inversa $C^{-1}(y) = \\frac{y - 250}{40}$).",
        "Resta $250$: $40x = 600$.",
        "Divide $600$ entre $40$."
      ],
      "solutionSteps": [
        "Despeje de inversa: $C^{-1}(y) = \\frac{y - 250}{40}$.",
        "$C^{-1}(850) = \\frac{850 - 250}{40} = \\frac{600}{40} = 15$."
      ],
      "methodId": "inversa-intercambio",
      "hintsByMethod": {
        "inversa-intercambio": [
          "Plantea $40x + 250 = 850$ (o halla la inversa $C^{-1}(y) = \\frac{y - 250}{40}$).",
          "Resta $250$: $40x = 600$.",
          "Divide $600$ entre $40$."
        ],
        "filtros-dominio": [
          "Usando el enfoque **Método de los 3 semáforos e intersección en recta numérica**: Lista cada expresión peligrosa (denominadores, raíces pares, logaritmos).",
          "Resta $250$: $40x = 600$.",
          "Divide $600$ entre $40$."
        ],
        "reflexion-inversa-simetria": [
          "Enfoque alternativo (**Reflexión y = x y simetría**): Comprueba con la prueba de la recta horizontal que $f$ sea uno-a-uno (inyectiva).",
          "Resta $250$: $40x = 600$.",
          "Divide $600$ entre $40$."
        ]
      }
    },
    {
      "id": "func-1-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Calcula $f^{-1}(7)$ si $f(x) = 2x - 3$.",
      "answer": "5",
      "alternatives": [
        "5"
      ],
      "placeholder": "Valor de f⁻¹(7)...",
      "whyCorrect": "La inversa es $f^{-1}(y) = \\frac{y + 3}{2}$, de modo que $f^{-1}(7) = \\frac{7 + 3}{2} = 5$ (equivalente a resolver $2x - 3 = 7$).",
      "reviewTip": "Evaluar $f^{-1}(7)$ equivale a encontrar el único valor $x$ tal que $f(x) = 7$.",
      "hints": [
        "Recuerda la equivalencia $f^{-1}(7) = x \\iff f(x) = 7$.",
        "Plantea la ecuación lineal $2x - 3 = 7$.",
        "Suma $3$ y divide entre $2$."
      ],
      "solutionSteps": [
        "Aplicamos la definición de función inversa: $f^{-1}(7) = x \\iff f(x) = 7$.",
        "Planteamos la ecuación $2x - 3 = 7$ y sumamos $3$ en ambos miembros: $2x = 10$.",
        "Dividimos entre $2$: $x = 5$, por lo que $f^{-1}(7) = 5$."
      ],
      "methodId": "inversa-intercambio",
      "hintsByMethod": {
        "inversa-intercambio": [
          "Despeja $x$ en $y = 2x - 3$ para obtener $f^{-1}(y) = \\frac{y + 3}{2}$.",
          "Sustituye $y = 7$: $f^{-1}(7) = \\frac{7 + 3}{2}$.",
          "Simplifica $\\frac{10}{2} = 5$."
        ],
        "reflexion-inversa-simetria": [
          "El punto $(7, x)$ está en $f^{-1}$ si y solo si el punto reflejado $(x, 7)$ está en $f$.",
          "Resuelve $2x - 3 = 7$ para encontrar la abscisa $x$.",
          "Obtienes $x = 5$, confirmando $f(5) = 7 \\iff f^{-1}(7) = 5$."
        ]
      }
    },
    {
      "id": "func-1-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Determina el menor valor entero de $x$ que pertenece al dominio real de $$f(x) = \\frac{\\sqrt{3x + 9}}{x + 3}$$",
      "answer": "-2",
      "alternatives": [
        "-2",
        "x = -2"
      ],
      "placeholder": "Menor entero x...",
      "whyCorrect": "La raíz exige $3x + 9 \\ge 0 \\implies x \\ge -3$ y el denominador exige $x + 3 \\neq 0 \\implies x \\neq -3$; el dominio es $(-3, \\infty)$ y su menor entero es $-2$.",
      "reviewTip": "Intersecta todas las restricciones: aunque $-3$ hace cero al radicando, también anula el denominador y queda excluido.",
      "hints": [
        "Filtro 1 (raíz par): plantea $3x + 9 \\ge 0 \\implies x \\ge -3$.",
        "Filtro 2 (denominador): plantea $x + 3 \\neq 0 \\implies x \\neq -3$.",
        "Al unir ambos filtros queda $x > -3$; elige el menor número entero estrictamente mayor que $-3$."
      ],
      "solutionSteps": [
        "Imponemos la condición del radical en el numerador: $3x + 9 \\ge 0 \\implies 3x \\ge -9 \\implies x \\ge -3$.",
        "Imponemos la condición del denominador no nulo: $x + 3 \\neq 0 \\implies x \\neq -3$.",
        "Intersectando ambas restricciones resulta $\\operatorname{Dom}(f) = (-3, \\infty)$, cuyo menor valor entero es $x = -2$."
      ],
      "methodId": "filtros-dominio",
      "hintsByMethod": {
        "filtros-dominio": [
          "Aplica el filtro del radicando: $3x + 9 \\ge 0 \\implies x \\ge -3$.",
          "Aplica el filtro del denominador: $x + 3 \\neq 0 \\implies x \\neq -3$.",
          "En $(-3, \\infty)$, el menor entero válido es $-2$."
        ],
        "division-polinomial-asintotas": [
          "Nota que $\\frac{\\sqrt{3(x + 3)}}{x + 3} = \\frac{\\sqrt{3}}{\\sqrt{x + 3}}$ para $x > -3$.",
          "Al quedar la raíz en el denominador, se exige $x + 3 > 0$, es decir $x > -3$.",
          "El primer entero mayor que $-3$ es $-2$."
        ]
      }
    },
    {
      "id": "func-1-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Halla el valor exacto de $f^{-1}(5)$ para la función racional $$f(x) = \\frac{2x + 1}{x - 3}$$",
      "answer": "16/3",
      "alternatives": [
        "16/3"
      ],
      "placeholder": "Ej: 16/3",
      "whyCorrect": "Resolviendo $\\frac{2x + 1}{x - 3} = 5$ se obtiene $2x + 1 = 5x - 15 \\implies 3x = 16 \\implies x = \\frac{16}{3}$.",
      "reviewTip": "Puedes despejar directamente $f(x) = 5$ o hallar primero la fórmula general $f^{-1}(x) = \\frac{3x + 1}{x - 2}$ y evaluarla en $5$.",
      "hints": [
        "Plantea $f(x) = 5$, es decir $\\frac{2x + 1}{x - 3} = 5$ (con $x \\neq 3$).",
        "Multiplica ambos miembros por $(x - 3)$: $2x + 1 = 5x - 15$.",
        "Agrupa las $x$ y despeja el valor fraccionario exacto."
      ],
      "solutionSteps": [
        "Por definición de función inversa, buscamos $x \\neq 3$ tal que $f(x) = 5$: $\\frac{2x + 1}{x - 3} = 5$.",
        "Multiplicamos por $(x - 3)$: $2x + 1 = 5(x - 3) = 5x - 15$.",
        "Agrupamos términos: $1 + 15 = 5x - 2x \\implies 16 = 3x \\implies f^{-1}(5) = \\frac{16}{3}$."
      ],
      "methodId": "inversa-intercambio",
      "hintsByMethod": {
        "inversa-intercambio": [
          "Intercambia variables: $x = \\frac{2y + 1}{y - 3} \\implies xy - 3x = 2y + 1$.",
          "Despeja $y$: $y(x - 2) = 3x + 1 \\implies f^{-1}(x) = \\frac{3x + 1}{x - 2}$.",
          "Evalúa en $x = 5$: $f^{-1}(5) = \\frac{3(5) + 1}{5 - 2} = \\frac{16}{3}$."
        ],
        "reflexion-inversa-simetria": [
          "Busca la preimagen $x$ del valor $y = 5$ resolviendo $\\frac{2x + 1}{x - 3} = 5$.",
          "Resuelve $2x + 1 = 5x - 15 \\implies 3x = 16$.",
          "Verifica que $x = \\frac{16}{3} \\neq 3$ y concluye $f^{-1}(5) = \\frac{16}{3}$."
        ]
      }
    },
    {
      "id": "func-1-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "inversa-intercambio",
      "statement": "Dadas las funciones $f(x) = \\frac{x + 1}{x - 2}$ ($x \\neq 2$) y $g(x) = 2x - 3$, calcula el valor exacto de $(f^{-1} \\circ g)(4)$ (como fracción irreducible).",
      "answer": "11/4",
      "alternatives": [
        "11/4",
        "2.75"
      ],
      "placeholder": "Fracción irreducible (ej. 11/4)...",
      "whyCorrect": "Primero evaluamos $g(4) = 2(4) - 3 = 5$. Luego hallamos $f^{-1}(5)$ resolviendo $f(x) = 5 \\iff \\frac{x + 1}{x - 2} = 5 \\iff x + 1 = 5x - 10 \\iff x = \\frac{11}{4}$ (con $\\frac{11}{4} \\neq 2$).",
      "reviewTip": "Para evaluar $f^{-1}(c)$ no es obligatorio hallar toda la fórmula de $f^{-1}(x)$: basta resolver la ecuación $f(x) = c$ dentro del dominio de $f$.",
      "hints": [
        "Evalúa primero la función interna: $g(4) = 2(4) - 3 = 5$, de modo que buscas $f^{-1}(5)$.",
        "Por definición de inversa, $f^{-1}(5) = x \\iff f(x) = 5$ (con $x \\neq 2$).",
        "Resuelve $\\frac{x + 1}{x - 2} = 5 \\iff x + 1 = 5(x - 2)$ y verifica que $x \\neq 2$."
      ],
      "solutionSteps": [
        "Evaluamos la composición de adentro hacia afuera: $(f^{-1} \\circ g)(4) = f^{-1}(g(4))$, con $g(4) = 2(4) - 3 = 5$.",
        "Usamos la equivalencia de función inversa ($x \\neq 2$): $f^{-1}(5) = x \\iff \\frac{x + 1}{x - 2} = 5 \\iff x + 1 = 5(x - 2)$.",
        "Despejamos $x$: $x + 1 = 5x - 10 \\iff 11 = 4x \\iff x = \\frac{11}{4}$.",
        "Comprobación: $\\frac{11}{4} \\neq 2$ y $f\\left(\\frac{11}{4}\\right) = \\frac{15/4}{3/4} = 5 \\implies \\therefore\\; (f^{-1} \\circ g)(4) = \\frac{11}{4} \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "inversa-intercambio": [
          "Evalúa primero la función interna: $g(4) = 2(4) - 3 = 5$, de modo que buscas $f^{-1}(5)$.",
          "Por definición de inversa, $f^{-1}(5) = x \\iff f(x) = 5$ (con $x \\neq 2$).",
          "Resuelve $\\frac{x + 1}{x - 2} = 5 \\iff x + 1 = 5(x - 2)$ y verifica que $x \\neq 2$."
        ],
        "reflexion-inversa-simetria": [
          "Halla la fórmula explícita de la inversa intercambiando $x$ e $y$ en $y = \\frac{x + 1}{x - 2}$: resulta $f^{-1}(x) = \\frac{2x + 1}{x - 1}$ ($x \\neq 1$).",
          "Evalúa $g(4) = 5$ y sustituye en $f^{-1}(5) = \\frac{2(5) + 1}{5 - 1}$.",
          "Simplifica: $\\frac{11}{4}$."
        ]
      }
    },
    {
      "id": "func-1-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "filtros-dominio",
      "statement": "Determina **cuántos números enteros** $x$ pertenecen al dominio real de la función $$h(x) = \\frac{\\sqrt{16 - x^2}}{\\sqrt{x + 2}\\,(x - 1)}$$",
      "answer": "5",
      "alternatives": [
        "5"
      ],
      "placeholder": "Cantidad de enteros en Dom(h)...",
      "whyCorrect": "Las tres restricciones simultáneas son $16 - x^2 \\ge 0 \\iff x \\in [-4, 4]$, $x + 2 > 0 \\iff x > -2$ (raíz en denominador) y $x - 1 \\neq 0 \\iff x \\neq 1$. Así $\\operatorname{Dom}(h) = (-2, 1) \\cup (1, 4]$, que contiene $5$ enteros: $-1, 0, 2, 3, 4$.",
      "reviewTip": "Una raíz cuadrada en el numerador exige radicando $\\ge 0$, pero en el denominador exige radicando ESTRICTAMENTE $> 0$ para evitar dividir entre cero.",
      "hints": [
        "Aplica los tres filtros de dominio: (1) $16 - x^2 \\ge 0 \\iff -4 \\le x \\le 4$; (2) $x + 2 > 0 \\iff x > -2$; (3) $x - 1 \\neq 0 \\iff x \\neq 1$.",
        "Interseca las tres condiciones: $\\operatorname{Dom}(h) = (-2, 1) \\cup (1, 4]$.",
        "Enumera todos los enteros en $(-2, 1) \\cup (1, 4]$ (cuidado: $-2$ y $1$ quedan excluidos, mientras $4$ sí entra) y cuéntalos."
      ],
      "solutionSteps": [
        "Planteamos las tres restricciones simultáneas de existencia en $\\mathbb{R}$: $16 - x^2 \\ge 0$, $x + 2 > 0$ ($\\because \\sqrt{x + 2}$ está en el denominador) y $x - 1 \\neq 0$.",
        "Resolvemos cada condición: $x \\in [-4, 4]$, $x \\in (-2, +\\infty)$ y $x \\neq 1$.",
        "Intersecamos los conjuntos: $\\operatorname{Dom}(h) = [-4, 4] \\cap (-2, +\\infty) \\setminus \\{1\\} = (-2, 1) \\cup (1, 4]$.",
        "Los enteros en $(-2, 1) \\cup (1, 4]$ son $\\{-1, 0, 2, 3, 4\\}$, en total $5$ enteros $\\implies \\therefore\\; 5 \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "filtros-dominio": [
          "Aplica los tres filtros de dominio: (1) $16 - x^2 \\ge 0 \\iff -4 \\le x \\le 4$; (2) $x + 2 > 0 \\iff x > -2$; (3) $x - 1 \\neq 0 \\iff x \\neq 1$.",
          "Interseca las tres condiciones: $\\operatorname{Dom}(h) = (-2, 1) \\cup (1, 4]$.",
          "Enumera todos los enteros en $(-2, 1) \\cup (1, 4]$ (cuidado: $-2$ y $1$ quedan excluidos, mientras $4$ sí entra) y cuéntalos."
        ],
        "transformaciones-y-tramos": [
          "Dibuja sobre la recta real el tramo cerrado $[-4, 4]$ y recórtalo desde $-2$ abierto hacia la derecha: $(-2, 4]$.",
          "Perfora el punto $x = 1$ porque anula el factor $(x - 1)$ del denominador.",
          "Cuenta los puntos enteros que quedan en $(-2, 4] \\setminus \\{1\\}$: $-1, 0, 2, 3, 4$ ($5$ en total)."
        ]
      }
    }
  ],
  "quiz": [
    {
      "question": "¿Cuál es el dominio máximo en los números reales de la función $f(x) = \\frac{x + 1}{x - 5}$?",
      "options": [
        "$\\mathbb{R} - \\{5\\}$",
        "$\\mathbb{R} - \\{-1\\}$",
        "$[5, +\\infty)$",
        "$\\mathbb{R}$"
      ],
      "correctIndex": 0,
      "explanation": "El denominador no puede anularse: $x - 5 \\neq 0 \\Rightarrow x \\neq 5$.",
      "methodId": "filtros-dominio"
    },
    {
      "methodId": "inversa-intercambio",
      "question": "¿Cuál es la función inversa $f^{-1}(x)$ de $f(x) = 3x - 6$?",
      "options": [
        "$f^{-1}(x) = \\frac{x + 6}{3}$",
        "$f^{-1}(x) = \\frac{x - 6}{3}$",
        "$f^{-1}(x) = 3x + 6$",
        "$f^{-1}(x) = \\frac{1}{3x - 6}$"
      ],
      "correctIndex": 0,
      "explanation": "Intercambiamos $x = 3y - 6$ y despejamos $y = \\frac{x + 6}{3}$."
    },
    {
      "methodId": "reflexion-inversa-simetria",
      "question": "¿Respecto a qué recta son simétricas las gráficas de $f(x)$ y su inversa $f^{-1}(x)$?",
      "options": [
        "El eje $x$ ($y = 0$)",
        "La diagonal $y = x$",
        "El eje $y$ ($x = 0$)",
        "La recta $y = -x$"
      ],
      "correctIndex": 1,
      "explanation": "Intercambiar coordenadas $(a, b) \\leftrightarrow (b, a)$ corresponde geométricamente a reflejar sobre $y = x$."
    },
    {
      "methodId": "transformaciones-y-tramos",
      "question": "¿Cómo se traslada la gráfica de $y = x^2$ para obtener $g(x) = (x - 4)^2 + 3$?",
      "options": [
        "$4$ unidades a la derecha y $3$ hacia abajo",
        "$4$ unidades a la izquierda y $3$ hacia arriba",
        "$4$ unidades a la derecha y $3$ hacia arriba",
        "$3$ unidades a la derecha y $4$ hacia arriba"
      ],
      "correctIndex": 2,
      "explanation": "En $(x - h)^2 + k$, $h = +4$ desplaza a la derecha y $k = +3$ desplaza hacia arriba."
    }
  ]
});
})(window.MatInteractiva);
