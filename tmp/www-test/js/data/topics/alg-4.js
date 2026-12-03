/* ==========================================================================
   MATETIC - Tema Autónomo: Álgebra — Desigualdades, Valor Absoluto e Inecuaciones Polinomiales y Racionales
   Archivo: js/data/topics/alg-4.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('algebra', {
    "id": "alg-4",
    "title": "Desigualdades, Valor Absoluto e Inecuaciones Polinomiales y Racionales",
    "summary": "Propiedades de orden en ℝ, notación de intervalos, inecuaciones con valor absoluto, método de puntos críticos y tabla de signos para polinomios y cocientes.",
    "graphPreset": "x^2 - 4*x + 3",
    "interactiveGraph": {
      "mode": "general",
      "title": "Zonas Positivas y Negativas en Inecuaciones",
      "description": "Observa dónde la gráfica queda por encima ($f(x) > 0$) o por debajo ($f(x) < 0$) del eje $x$: esos tramos forman exactamente el conjunto solución.",
      "fnExpr": "x^2 - 4*x + 3",
      "initialX0": 2,
      "presets": [
        {
          "label": "Cuadrática $x^2 - 4x + 3$",
          "expr": "x^2 - 4*x + 3",
          "x0": 2
        },
        {
          "label": "Valor absoluto $|2x - 4| - 6$",
          "expr": "abs(2*x - 4) - 6",
          "x0": 2
        },
        {
          "label": "Racional $\\frac{x - 3}{x + 1}$",
          "expr": "(x - 3)/(x + 1)",
          "x0": 3
        }
      ]
    },
    "theory": {
      "intro": [
        "Mientras una ecuación busca valores puntuales donde dos expresiones son iguales, una **inecuación** determina conjuntos completos de números reales (generalmente **intervalos** o uniones de intervalos) donde una expresión supera o queda por debajo de otra.",
        "Dominar las **desigualdades**, el **valor absoluto** y las **tablas de signos** es indispensable en Cálculo: se emplean constantemente para hallar dominios de raíces y logaritmos, analizar signos de $f'(x)$ y $f''(x)$, y demostrar límites $\\varepsilon\\text{-}\\delta$."
      ],
      "prerequisites": [
        "Operaciones con números reales, orden en la recta numérica y leyes de los signos.",
        "Factorización de trinomios cuadráticos, diferencia de cuadrados y factor común.",
        "Suma y resta de fracciones algebraicas con distinto denominador."
      ],
      "detailedExplanation": [
        "Los axiomas de orden en $\\mathbb{R}$ garantizan que sumar o restar cualquier número real conserva el sentido de la desigualdad, y multiplicar o dividir por un número **positivo** también lo conserva. En cambio, multiplicar o dividir ambos lados por un número **negativo invierte el sentido** del símbolo ($<$ pasa a $>$, $\\le$ pasa a $\\ge$).",
        "Geométricamente, $|u|$ representa la distancia de $u$ al origen $0$ en la recta real. Por ello, para cualquier $a > 0$: la condición $|u| < a$ encierra a $u$ en un solo intervalo acotado $-a < u < a$, mientras que $|u| > a$ expulsa a $u$ hacia las dos colas exteriores $u < -a$ o $u > a$.",
        "Para inecuaciones **polinomiales** $P(x) \\ge 0$ o **racionales** $\\frac{P(x)}{Q(x)} \\le 0$, nunca se debe multiplicar por una expresión que contenga $x$ sin conocer su signo. El procedimiento seguro es llevar todo a un miembro para comparar con $0$, factorizar numerador y denominador, marcar los **puntos críticos** (raíces del numerador y polos del denominador) y analizar el signo en cada subintervalo. Los ceros del denominador **siempre quedan excluidos** (paréntesis abierto)."
      ],
      "simpleIntro": "Resolver una inecuación es encontrar en qué tramos de la recta numérica una curva vive arriba o abajo de cero. La regla de oro tiene dos avisos: si multiplicas por un negativo la flecha se voltea, y nunca pases multiplicando un denominador con $x$ porque no sabes si es positivo o negativo.",
      "simplePrereqs": "Necesitas saber despejar ecuaciones lineales, factorizar polinomios sencillos y restar fracciones con denominador algebraico.",
      "detailedSimple": [
        "Multiplicar por un negativo es como reflejar la recta real en un espejo: el que estaba a la derecha pasa a la izquierda, por eso el símbolo de desigualdad se gira.",
        "$|u| < a$ significa \"estar cerca del cero\" (zona encerrada en medio); $|u| > a$ significa \"estar lejos del cero\" (las dos colas de los lados).",
        "Con polinomios y fracciones, primero deja un $0$ de un lado, factoriza y usa los puntos críticos para partir la recta en tramos; luego pruebas un valor por tramo y cuidas no incluir jamás donde el denominador vale $0$."
      ],
      "concepts": [
        {
          "title": "Notación de Intervalos y Recta Real",
          "body": "Paréntesis $(a, b)$ excluyen extremos ($<$ o $>$); corchetes $[a, b]$ los incluyen ($\\le$ o $\\ge$). Los infinitos $\\pm\\infty$ siempre llevan paréntesis abierto.",
          "simple": "Corchete significa \"el borde SÍ entra\" (punto relleno); paréntesis significa \"el borde NO entra\" (círculo hueco)."
        },
        {
          "title": "Valor Absoluto como Distancia",
          "body": "$|x - c| \\le r \\iff c - r \\le x \\le c + r$. Describe la vecindad de centro $c$ y radio $r$.",
          "simple": "$|x - c| \\le r$ se lee literalmente \"los números $x$ cuya distancia a $c$ no pasa de $r$\"."
        },
        {
          "title": "Puntos Críticos y Cambio de Signo",
          "body": "Un producto o cociente de factores reales solo puede cambiar de signo en las raíces del numerador o del denominador. Factores con exponente par no invierten signo al cruzar su raíz.",
          "simple": "Los ceros del numerador y del denominador son las únicas fronteras donde una expresión puede pasar de positiva a negativa."
        },
        {
          "title": "Restricción del Denominador en Inecuaciones Racionales",
          "body": "Aunque la inecuación tenga $\\le$ o $\\ge$, todo valor que anula el denominador ($Q(x) = 0$) genera división por cero y se excluye siempre del conjunto solución.",
          "simple": "Los ceros de arriba pueden cerrarse con corchete si hay $\\le$ o $\\ge$, pero los ceros de abajo siempre van abiertos porque prohibido dividir entre cero."
        }
      ],
      "formulas": [
        {
          "label": "Inversión de orden por factor negativo",
          "expr": "a < b \\;\\land\\; c < 0 \\implies a \\cdot c > b \\cdot c",
          "note": "Aplica igualmente para división entre $c < 0$ y para los símbolos $\\le$ y $\\ge$.",
          "simple": "Al multiplicar o dividir ambos lados por un número negativo, el pico de la desigualdad se voltea."
        },
        {
          "label": "Equivalencias fundamentales de valor absoluto ($a > 0$)",
          "expr": "|u| < a \\iff -a < u < a \\quad ; \\quad |u| > a \\iff u < -a \\;\\lor\\; u > a",
          "note": "Si $a < 0$: $|u| < a$ no tiene solución ($\\varnothing$) y $|u| > a$ se cumple para todo $u \\in \\mathbb{R}$.",
          "simple": "Menor que $a$ forma un sándwich entre $-a$ y $a$; mayor que $a$ se separa en dos caminos hacia afuera."
        },
        {
          "label": "Equivalencia del valor absoluto al cuadrado",
          "expr": "|u| \\le |v| \\iff u^2 \\le v^2 \\iff (u - v)(u + v) \\le 0",
          "note": "Evita dividir en cuatro casos cuando ambos lados tienen valor absoluto.",
          "simple": "Cuando hay barras de valor absoluto a ambos lados, elevar al cuadrado las elimina limpiamente y te deja una diferencia de cuadrados."
        },
        {
          "label": "Desigualdad Triangular",
          "expr": "|a + b| \\le |a| + |b| \\quad ; \\quad \\big||a| - |b|\\big| \\le |a - b|",
          "note": "Base fundamental de las acotaciones en demostraciones de límites y series.",
          "simple": "El camino directo $|a+b|$ nunca es más largo que dar la vuelta sumando las longitudes $|a|$ y $|b|$ por separado."
        }
      ],
      "theorems": [
        {
          "badge": "Teorema de Orden",
          "title": "Caracterización del Valor Absoluto en Inecuaciones",
          "hypothesis": "Sean $u \\in \\mathbb{R}$ y una constante estrictamente positiva $a > 0$.",
          "statement": "$|u| \\le a$ si y solo si $-a \\le u \\le a$.",
          "proofSteps": [
            "Por definición por tramos, $|u| = u$ si $u \\ge 0$ y $|u| = -u$ si $u < 0$.",
            "Caso 1 ($u \\ge 0$): la condición $|u| \\le a$ se convierte en $0 \\le u \\le a$, lo cual implica $-a \\le u \\le a$ pues $-a < 0$.",
            "Caso 2 ($u < 0$): la condición $|u| \\le a$ se convierte en $-u \\le a$; multiplicando por $-1$ se invierte a $u \\ge -a$, es decir $-a \\le u < 0$.",
            "Uniendo ambos casos exhaustivos obtenemos $[-a, 0) \\cup [0, a] = [-a, a]$, y recíprocamente todo $u \\in [-a, a]$ cumple $|u| \\le a$. $\\blacksquare$"
          ],
          "simple": "Si $u$ es positivo no puede pasar de $a$; si $u$ es negativo su opuesto no puede pasar de $a$, o sea que $u$ no puede bajar de $-a$. Juntando ambos lados queda el intervalo $[-a, a]$."
        },
        {
          "badge": "Teorema de Continuidad de Signo",
          "title": "Invariancia de Signo entre Puntos Críticos Consecutivos",
          "hypothesis": "Sea $R(x) = \\frac{P(x)}{Q(x)}$ una función racional y sean $c_1 < c_2$ dos puntos críticos consecutivos (ceros de $P$ o de $Q$), sin ningún otro punto crítico en $(c_1, c_2)$.",
          "statement": "$R(x)$ mantiene un signo estrictamente constante (todo positivo o todo negativo) en el intervalo abierto $(c_1, c_2)$.",
          "proofSteps": [
            "Como $Q(x) \\neq 0$ en $(c_1, c_2)$, la función $R(x)$ es continua en todo el intervalo abierto $(c_1, c_2)$.",
            "Supongamos por contradicción que existieran $x_1, x_2 \\in (c_1, c_2)$ tales que $R(x_1) < 0$ y $R(x_2) > 0$.",
            "Por el Teorema del Valor Intermedio, debería existir $c^* \\in (x_1, x_2) \\subset (c_1, c_2)$ tal que $R(c^*) = 0$, es decir $P(c^*) = 0$.",
            "Eso contradice que $c_1$ y $c_2$ eran puntos críticos consecutivos; por tanto $R(x)$ no cambia de signo en $(c_1, c_2)$ y basta probar un solo punto muestra. $\\blacksquare$"
          ],
          "simple": "Como entre dos fronteras la gráfica no puede cruzar el eje $x$ ni romperse en una asíntota, basta probar un solo número de ese tramo para conocer el signo de todo el tramo."
        }
      ]
    },
    "methods": [
      {
        "id": "inecuaciones-lineales",
        "badge": "Forma 1 · Inecuaciones Lineales y Compuestas",
        "title": "Despeje lineal e inversión del signo por negativos",
        "when": "Cuando la incógnita $x$ aparece solo a la primera potencia (simple o en cadena doble $A < mx + b \\le C$).",
        "idea": "Aísla $x$ con operaciones inversas simultáneas en todos los miembros, invirtiendo el sentido de la desigualdad si divides o multiplicas por un número negativo.",
        "simple": "Se despeja igualito que una ecuación normal, solo poniendo alerta roja cuando multiplicas o divides por un negativo.",
        "steps": [
          "Elimina paréntesis y denominadores numéricos positivos multiplicando por el mcm.",
          "Agrupa los términos con $x$ en un lado y las constantes en el otro (en dobles, opera en los tres miembros a la vez).",
          "Divide entre el coeficiente de $x$ (volteando la desigualdad si es negativo) y escribe el intervalo solución."
        ],
        "miniExample": "$4 - 2x \\ge 10 \\implies -2x \\ge 6 \\implies x \\le -3$, es decir $(-\\infty, -3]$.",
        "moreExamples": [
          {
            "title": "Inecuación doble con coeficiente positivo",
            "problem": "Resuelve $-3 \\le 2x + 5 < 11$.",
            "steps": [
              "Resta $5$ en los tres miembros: $-8 \\le 2x < 6$.",
              "Divide los tres miembros entre $+2$ (se conserva el sentido): $-4 \\le x < 3$.",
              "Expresa en notación de intervalo: $[-4, 3)$."
            ],
            "result": "$[-4, 3)$"
          },
          {
            "title": "Inecuación lineal con fracciones numéricas",
            "problem": "Resuelve $\\frac{x - 1}{2} - \\frac{x + 2}{3} > 1$.",
            "steps": [
              "Multiplica todo por $\\text{mcm}(2,3) = 6 > 0$: $3(x - 1) - 2(x + 2) > 6$.",
              "Expande y agrupa: $3x - 3 - 2x - 4 > 6 \\implies x - 7 > 6$.",
              "Despeja $x > 13$, o sea $(13, +\\infty)$."
            ],
            "result": "$(13, +\\infty)$"
          }
        ],
        "tags": ["algebra", "desigualdades", "lineales"]
      },
      {
        "id": "valor-absoluto-casos",
        "badge": "Forma 2 · Valor Absoluto",
        "title": "Reglas de $|u| < a$, $|u| > a$ y $|u| \\le |v|$",
        "when": "Siempre que la incógnita aparezca dentro de barras de valor absoluto $|\\cdot|$.",
        "idea": "Primero aísla el valor absoluto en un lado; luego decide si es caso acotado ($<$) o colas exteriores ($>$), o eleva al cuadrado si hay barras a ambos lados.",
        "simple": "Deja las barras solas primero. Luego: si dice \"menor\", arma un sándwich $-a < u < a$; si dice \"mayor\", separa en dos desigualdades hacia afuera.",
        "steps": [
          "Aísla la expresión $|u|$ pasando sumas y factores externos al otro miembro.",
          "Revisa el signo de la constante derecha $a$ (si $a < 0$, concluye directo $\\varnothing$ o $\\mathbb{R}$).",
          "Desdobla según corresponda ($-a < u < a$ o $u < -a \\lor u > a$) y despeja $x$."
        ],
        "miniExample": "$|x - 3| < 5 \\iff -5 < x - 3 < 5 \\iff -2 < x < 8$, intervalo $(-2, 8)$.",
        "moreExamples": [
          {
            "title": "Valor absoluto con dos barras ($|u| \\le |v|$)",
            "problem": "Resuelve $|x + 1| \\le |2x - 5|$.",
            "steps": [
              "Como ambos lados son no negativos, eleva al cuadrado: $(x + 1)^2 \\le (2x - 5)^2$.",
              "Pasa todo a un lado y factoriza como diferencia de cuadrados: $(x + 1 - (2x - 5))(x + 1 + 2x - 5) \\le 0 \\implies (-x + 6)(3x - 4) \\le 0$.",
              "Multiplica por $-1$ (invirtiendo): $(x - 6)(3x - 4) \\ge 0 \\implies (-\\infty, \\frac{4}{3}] \\cup [6, +\\infty)$."
            ],
            "result": "$(-\\infty, \\frac{4}{3}] \\cup [6, +\\infty)$"
          },
          {
            "title": "Aislar antes de desdoblar",
            "problem": "Resuelve $2|3 - x| + 4 > 12$.",
            "steps": [
              "Resta $4$ y divide entre $2$: $|3 - x| > 4$ (recuerda $|3 - x| = |x - 3|$).",
              "Desdobla el caso mayor: $x - 3 < -4$ o $x - 3 > 4$.",
              "Despeja: $x < -1$ o $x > 7$, es decir $(-\\infty, -1) \\cup (7, +\\infty)$."
            ],
            "result": "$(-\\infty, -1) \\cup (7, +\\infty)$"
          }
        ],
        "tags": ["algebra", "valor-absoluto", "desigualdades"]
      },
      {
        "id": "tabla-signos-polinomial",
        "badge": "Forma 3 · Tabla de Signos (Polinomial)",
        "title": "Factorización y puntos críticos para $P(x) \\gtrless 0$",
        "when": "Para cualquier inecuación cuadrática, cúbica o de grado superior.",
        "idea": "Iguala un miembro a $0$, factoriza completamente el polinomio, ubica sus raíces en la recta y determina el signo en cada intervalo.",
        "simple": "Deja un $0$ de un lado, parte el polinomio en factores, pon sus raíces como postes en la recta y revisa en qué espacios el producto queda $+$ o $-$.",
        "steps": [
          "Lleva todos los términos a un lado para obtener $P(x) > 0, < 0, \\ge 0$ o $\\le 0$.",
          "Factoriza $P(x)$ en factores lineales y cuadráticos irreducibles, identificando los puntos críticos.",
          "Evalúa un valor de prueba en cada subintervalo (o usa regla de multiplicidad par/impar) y selecciona los tramos pedidos."
        ],
        "miniExample": "$x^2 - 5x + 6 < 0 \\implies (x - 2)(x - 3) < 0$. Puntos críticos $2, 3$; probando $x = 2.5$ da $(-)(+) = -$, así que solución $(2, 3)$.",
        "moreExamples": [
          {
            "title": "Factor con multiplicidad par",
            "problem": "Resuelve $(x - 1)^2 (x + 3) \\ge 0$.",
            "steps": [
              "Puntos críticos: $x = -3$ (multiplicidad $1$) y $x = 1$ (multiplicidad $2$).",
              "Como $(x - 1)^2 \\ge 0$ siempre, el signo lo determina $(x + 3)$, que es $\\ge 0$ para $x \\ge -3$.",
              "En $x = 1$ la expresión vale $0$, que sí se incluye por $\\ge 0$; solución $[-3, +\\infty)$."
            ],
            "result": "$[-3, +\\infty)$"
          },
          {
            "title": "Factor cuadrático irreducible positivo",
            "problem": "Resuelve $(x^2 + 4)(x - 5) < 0$.",
            "steps": [
              "Nota que $x^2 + 4 > 0$ para todo $x \\in \\mathbb{R}$ (nunca se anula ni cambia de signo).",
              "Puedes dividir ambos lados entre $x^2 + 4 > 0$ sin alterar el sentido: $x - 5 < 0$.",
              "Resulta $x < 5$, es decir $(-\\infty, 5)$."
            ],
            "result": "$(-\\infty, 5)$"
          }
        ],
        "tags": ["algebra", "inecuaciones", "polinomios", "signos"]
      },
      {
        "id": "inecuaciones-racionales",
        "badge": "Forma 4 · Inecuaciones Racionales",
        "title": "Llevar a cero, combinar fracción y excluir polos",
        "when": "Cuando la incógnita $x$ aparece en algún denominador.",
        "idea": "Jamás multipliques en cruz por el denominador. Pasa todo a un lado, unifica en una sola fracción $\\frac{N(x)}{D(x)} \\gtrless 0$, arma la tabla de signos y deja abiertos los ceros de $D(x)$.",
        "simple": "Prohibido pasar multiplicando el denominador con $x$. Resta todo contra cero, junta en una sola fracción y recuerda que los ceros de abajo siempre van con paréntesis abierto.",
        "steps": [
          "Resta el miembro derecho para dejar $0$ del otro lado y combina en una única fracción $\\frac{N(x)}{D(x)}$.",
          "Factoriza $N(x)$ y $D(x)$ y ubica todos sus ceros como puntos críticos (marcando los de $D(x)$ como prohibidos).",
          "Determina los signos en cada intervalo y arma la unión excluyendo siempre donde $D(x) = 0$."
        ],
        "miniExample": "$\\frac{x + 2}{x - 3} \\le 0$: críticos $-2$ (cerrado) y $3$ (abierto por denominador); en $x = 0$ da $-\\frac{2}{3} < 0$, solución $[-2, 3)$.",
        "moreExamples": [
          {
            "title": "Comparación con constante no nula",
            "problem": "Resuelve $\\frac{2x + 1}{x - 2} > 1$.",
            "steps": [
              "Pasa el $1$ restando: $\\frac{2x + 1}{x - 2} - 1 > 0 \\implies \\frac{(2x + 1) - (x - 2)}{x - 2} > 0$.",
              "Simplifica el numerador: $\\frac{x + 3}{x - 2} > 0$, con críticos $-3$ y $2$.",
              "Tabla de signos: positivo en $(-\\infty, -3) \\cup (2, +\\infty)$."
            ],
            "result": "$(-\\infty, -3) \\cup (2, +\\infty)$"
          },
          {
            "title": "Diferencia de dos fracciones racionales",
            "problem": "Resuelve $\\frac{1}{x} \\ge \\frac{1}{x - 2}$.",
            "steps": [
              "Resta y busca denominador común: $\\frac{1}{x} - \\frac{1}{x - 2} = \\frac{(x - 2) - x}{x(x - 2)} = \\frac{-2}{x(x - 2)} \\ge 0$.",
              "Como el numerador es $-2 < 0$, se requiere denominador negativo: $x(x - 2) < 0$.",
              "Críticos $0$ y $2$ (ambos excluidos por ser polos); solución $(0, 2)$."
            ],
            "result": "$(0, 2)$"
          }
        ],
        "tags": ["algebra", "inecuaciones-racionales", "signos"]
      },
      {
        "id": "interpretacion-grafica-intervalos",
        "badge": "Forma 5 · Enfoque Gráfico e Intersección de Dominios",
        "title": "Leer $f(x) > g(x)$ en la gráfica y combinar condiciones",
        "when": "Para validar visualmente soluciones, resolver sistemas de inecuaciones o calcular dominios combinados en Cálculo.",
        "idea": "$f(x) > g(x)$ equivale a los valores de $x$ donde la curva de $f$ está estrictamente encima de la curva de $g$; los sistemas requieren intersección ($\\cap$) de intervalos.",
        "simple": "Mira qué curva queda más alta en el plano; si un problema impone varias condiciones a la vez (\"y\"), quédate solo con la zona donde se traslapan.",
        "steps": [
          "Resuelve cada inecuación o restricción por separado como intervalo en la recta real.",
          "Para sistemas con \"y\" (simultáneas), halla la intersección $\\cap$; para casos con \"o\", toma la unión $\\cup$.",
          "Comprueba un punto interior y los extremos en la inecuación original para asegurar corchetes vs. paréntesis."
        ],
        "miniExample": "Dominio de $\\sqrt{x + 2} + \\frac{1}{\\sqrt{5 - x}}$: requiere $x \\ge -2$ Y $x < 5$, intersección $[-2, 5)$.",
        "moreExamples": [
          {
            "title": "Sistema de dos inecuaciones lineales y cuadráticas",
            "problem": "Halla los $x \\in \\mathbb{R}$ que cumplen $x^2 \\le 9$ y $x > -1$ simultáneamente.",
            "steps": [
              "La primera inecuación $x^2 \\le 9$ equivale a $|x| \\le 3$, dando $[-3, 3]$.",
              "La segunda condición $x > -1$ da $(-1, +\\infty)$.",
              "La intersección $[-3, 3] \\cap (-1, +\\infty)$ es $(-1, 3]$."
            ],
            "result": "$(-1, 3]$"
          },
          {
            "title": "Verificación rápida con valores de prueba",
            "problem": "Confirma si $x = 0$ pertenece al conjunto solución de $\\frac{x^2 - 1}{x + 2} < 0$.",
            "steps": [
              "Evalúa directamente en $x = 0$: $\\frac{0 - 1}{0 + 2} = -\\frac{1}{2}$.",
              "Como $-\\frac{1}{2} < 0$ es verdadero, $x = 0$ sí pertenece a la solución.",
              "Esto confirma que el intervalo $(-1, 1)$ entre los críticos $-1$ y $1$ es negativo."
            ],
            "result": "Sí, $x = 0$ pertenece a la solución"
          }
        ],
        "tags": ["algebra", "grafica", "intervalos"]
      }
    ],
    "examples": [
      {
        "title": "Inecuación lineal compuesta con coeficiente negativo",
        "problem": "Resuelve la inecuación doble $-5 < 3 - 2x \\le 11$ y expresa el resultado en notación de intervalo.",
        "methodId": "inecuaciones-lineales",
        "finalAnswer": "$[-4, 4)$",
        "steps": [
          {
            "title": "Restar $3$ en los tres miembros simultáneamente",
            "math": "-5 - 3 < -2x \\le 11 - 3 \\implies -8 < -2x \\le 8",
            "reason": "Sumar o restar la misma constante mantiene intacto el orden."
          },
          {
            "title": "Dividir los tres miembros entre $-2$ e invertir los símbolos",
            "math": "\\frac{-8}{-2} > x \\ge \\frac{8}{-2} \\implies 4 > x \\ge -4",
            "reason": "Al dividir por un número negativo ($-2 < 0$), $<$ pasa a $>$ y $\\le$ pasa a $\\ge$."
          },
          {
            "title": "Reordenar de menor a mayor",
            "math": "-4 \\le x < 4",
            "reason": "La forma estándar creciente facilita leer el extremo izquierdo y el derecho sin error."
          },
          {
            "title": "Escribir en notación de intervalo y comprobar",
            "math": "x \\in [-4, 4) \\quad (\\text{prueba en } x = 0:\\; -5 < 3 \\le 11 \\;\\checkmark)",
            "reason": "El extremo $-4$ lleva corchete por $\\le$ y el extremo $4$ lleva paréntesis por $<$."
          }
        ],
        "simple": "Restas $3$ en los tres lados, divides entre $-2$ volteando las flechas, y reordenas de menor a mayor: desde $-4$ incluido hasta $4$ sin incluir.",
        "alternativeMethods": [
          {
            "methodId": "interpretacion-grafica-intervalos",
            "badge": "Método 2 · Separar en dos inecuaciones (intersección)",
            "title": "Resolver $-5 < 3 - 2x$ y $3 - 2x \\le 11$ por separado",
            "when": "Útil si te confunde girar ambos signos a la vez en una cadena triple.",
            "steps": [
              "Primera: $-5 < 3 - 2x \\implies 2x < 8 \\implies x < 4$, intervalo $(-\\infty, 4)$.",
              "Segunda: $3 - 2x \\le 11 \\implies -8 \\le 2x \\implies x \\ge -4$, intervalo $[-4, +\\infty)$.",
              "Intersecta ambos: $[-4, +\\infty) \\cap (-\\infty, 4) = [-4, 4)$."
            ],
            "result": "$[-4, 4)$",
            "simple": "Partes el problema en dos desigualdades simples, pasas $2x$ positivo para no voltear signos y al final tomas la zona común."
          },
          {
            "methodId": "valor-absoluto-casos",
            "badge": "Método 3 · Reconocer simetría con valor absoluto",
            "title": "Observar $-8 < -2x \\le 8$ alrededor del origen",
            "when": "Te permite chequear rápidamente que el intervalo es simétrico alrededor de $0$.",
            "steps": [
              "Tras restar $3$ queda $-8 < -2x \\le 8$, que equivale a $|2x| \\le 8$ con el extremo $x = 4$ excluido.",
              "De $|2x| \\le 8$ sale $|x| \\le 4$, es decir $[-4, 4]$.",
              "Evaluando los bordes en la original: $x = -4$ da $11 \\le 11$ (sí), $x = 4$ da $-5 < -5$ (no), quedando $[-4, 4)$."
            ],
            "result": "$[-4, 4)$",
            "simple": "Como $-2x$ queda atrapado entre $-8$ y $8$, sabes de inmediato que $x$ va entre $-4$ y $4$, y solo revisas cuál extremo entra."
          }
        ]
      },
      {
        "title": "Inecuaciones con valor absoluto: caso acotado y caso exterior",
        "problem": "Resuelve: a) $|3x - 6| \\le 9$, y b) $|2x + 1| > 5$.",
        "methodId": "valor-absoluto-casos",
        "finalAnswer": "a) $[-1, 5]$; b) $(-\\infty, -3) \\cup (2, +\\infty)$",
        "steps": [
          {
            "title": "Desdoblar el inciso a) usando $|u| \\le a \\iff -a \\le u \\le a$",
            "math": "-9 \\le 3x - 6 \\le 9",
            "reason": "Como $9 > 0$ y la desigualdad es $\\le$, el argumento queda atrapado entre $-9$ y $9$."
          },
          {
            "title": "Despejar $x$ en el inciso a)",
            "math": "-3 \\le 3x \\le 15 \\implies -1 \\le x \\le 5 \\implies x \\in [-1, 5]",
            "reason": "Sumamos $6$ y dividimos entre $3 > 0$ conservando el sentido."
          },
          {
            "title": "Desdoblar el inciso b) usando $|u| > a \\iff u < -a \\;\\lor\\; u > a$",
            "math": "2x + 1 < -5 \\quad \\text{o} \\quad 2x + 1 > 5",
            "reason": "Para que la distancia al origen supere $5$, la expresión debe escapar hacia la izquierda de $-5$ o la derecha de $5$."
          },
          {
            "title": "Despejar ambas ramas y escribir la unión",
            "math": "2x < -6 \\;\\lor\\; 2x > 4 \\implies x < -3 \\;\\lor\\; x > 2 \\implies (-\\infty, -3) \\cup (2, +\\infty)",
            "reason": "Las dos zonas exteriores se unen con el símbolo $\\cup$."
          }
        ],
        "simple": "En el primero $|3x - 6| \\le 9$ armas un sándwich entre $-9$ y $9$ y sale $[-1, 5]$. En el segundo $|2x + 1| > 5$ partes en dos colas hacia afuera y sale $(-\\infty, -3) \\cup (2, +\\infty)$.",
        "alternativeMethods": [
          {
            "methodId": "interpretacion-grafica-intervalos",
            "badge": "Método 2 · Interpretación geométrica (centro y radio)",
            "title": "Reescribir $|3x - 6| \\le 9$ como $|x - 2| \\le 3$",
            "when": "Rapidísimo para visualizar el intervalo directo sobre la recta real.",
            "steps": [
              "Saca factor común $3$ en $|3(x - 2)| \\le 9 \\implies 3|x - 2| \\le 9 \\implies |x - 2| \\le 3$.",
              "Lee centro $c = 2$ y radio $r = 3$: el intervalo va de $2 - 3 = -1$ a $2 + 3 = 5$.",
              "Análogamente, $|2x + 1| > 5 \\iff |x - (-0.5)| > 2.5$: fuera de $[-3, 2]$."
            ],
            "result": "a) $[-1, 5]$; b) $(-\\infty, -3) \\cup (2, +\\infty)$",
            "simple": "Divides para dejar la $x$ sola dentro de las barras: $|x - 2| \\le 3$ significa pararte en $2$ y caminar $3$ pasos a cada lado."
          },
          {
            "methodId": "tabla-signos-polinomial",
            "badge": "Método 3 · Elevar al cuadrado y factorizar",
            "title": "Transformar $|2x + 1| > 5$ en $(2x + 1)^2 - 25 > 0$",
            "when": "Útil cuando prefieres trabajar siempre con una sola inecuación cuadrática.",
            "steps": [
              "Eleva ambos lados no negativos: $(2x + 1)^2 > 25 \\implies (2x + 1)^2 - 5^2 > 0$.",
              "Factoriza diferencia de cuadrados: $(2x + 1 - 5)(2x + 1 + 5) > 0 \\implies (2x - 4)(2x + 6) > 0$.",
              "Raíces $x = 2$ y $x = -3$; por parábola positiva hacia arriba, solución $(-\\infty, -3) \\cup (2, +\\infty)$."
            ],
            "result": "$(-\\infty, -3) \\cup (2, +\\infty)$",
            "simple": "Al elevar al cuadrado quitas las barras y factorizas como diferencia de cuadrados para hallar las fronteras $-3$ y $2$."
          }
        ]
      },
      {
        "title": "Inecuación polinomial cúbica por factorización y tabla de signos",
        "problem": "Resuelve la inecuación polinomial $x^3 - 4x \\ge 0$.",
        "methodId": "tabla-signos-polinomial",
        "finalAnswer": "$[-2, 0] \\cup [2, +\\infty)$",
        "steps": [
          {
            "title": "Factorizar completamente el polinomio",
            "math": "x^3 - 4x = x(x^2 - 4) = x(x - 2)(x + 2) \\ge 0",
            "reason": "Extraemos factor común $x$ y aplicamos diferencia de cuadrados."
          },
          {
            "title": "Identificar los puntos críticos en orden creciente",
            "math": "x = -2, \\quad x = 0, \\quad x = 2",
            "reason": "Estas tres raíces dividen la recta real en $4$ subintervalos: $(-\\infty, -2)$, $(-2, 0)$, $(0, 2)$ y $(2, +\\infty)$."
          },
          {
            "title": "Evaluar el signo de $x(x - 2)(x + 2)$ en cada intervalo",
            "math": "(-3)\\to(-)(-)(-)= - \\;;\\; (-1)\\to(-)(-)(+)= + \\;;\\; (1)\\to(+)(-)(+)= - \\;;\\; (3)\\to(+)(+)(+)= +",
            "reason": "El signo alterna porque todas las raíces tienen multiplicidad impar ($1$)."
          },
          {
            "title": "Seleccionar los intervalos positivos incluyendo las raíces",
            "math": "x \\in [-2, 0] \\cup [2, +\\infty)",
            "reason": "Como el símbolo es $\\ge 0$, las tres raíces donde el polinomio vale $0$ se incluyen con corchete."
          }
        ],
        "simple": "Factorizas $x(x-2)(x+2)$ y obtienes tres postes: $-2, 0, 2$. Probando un número en cada hueco ves que el producto es positivo entre $-2$ y $0$, y de $2$ en adelante.",
        "alternativeMethods": [
          {
            "methodId": "interpretacion-grafica-intervalos",
            "badge": "Método 2 · Comportamiento extremo y cruces simples",
            "title": "Trazar el signo desde la derecha sin evaluar cuatro puntos",
            "when": "Acelera muchísimo los polinomios con coeficiente principal positivo.",
            "steps": [
              "Como el coeficiente líder es $+1 > 0$, para $x > 2$ el polinomio es positivo ($+$).",
              "Cada raíz ($2, 0, -2$) tiene multiplicidad $1$ (impar), por lo que el signo cambia al cruzar cada una.",
              "De derecha a izquierda resulta $+, -, +, -$; tomamos los tramos $+$ con bordes cerrados: $[-2, 0] \\cup [2, +\\infty)$."
            ],
            "result": "$[-2, 0] \\cup [2, +\\infty)$",
            "simple": "Empiezas positivo a la derecha del mayor poste ($2$) y vas alternando signo cada vez que cruzas una raíz simple."
          },
          {
            "methodId": "valor-absoluto-casos",
            "badge": "Método 3 · Separación por signo de $x$",
            "title": "Analizar $x(x^2 - 4) \\ge 0$ según $x \\ge 0$ o $x < 0$",
            "when": "Alternativa conceptual usando regla de signos de un producto de dos factores.",
            "steps": [
              "Caso 1 ($x \\ge 0$): se requiere $x^2 - 4 \\ge 0 \\iff |x| \\ge 2$ (o $x = 0$), dando $\\{0\\} \\cup [2, +\\infty)$.",
              "Caso 2 ($x < 0$): se requiere $x^2 - 4 \\le 0 \\iff |x| \\le 2$, intersectado con $x < 0$ da $[-2, 0)$.",
              "Uniendo ambos casos resulta $[-2, 0] \\cup [2, +\\infty)$."
            ],
            "result": "$[-2, 0] \\cup [2, +\\infty)$",
            "simple": "Para que el producto de dos piezas sea $\\ge 0$, o las dos son positivas o las dos son negativas."
          }
        ]
      },
      {
        "title": "Inecuación racional con término derecho distinto de cero",
        "problem": "Resuelve la inecuación racional $\\displaystyle \\frac{x - 5}{x + 2} \\ge 2$.",
        "methodId": "inecuaciones-racionales",
        "finalAnswer": "$[-9, -2)$",
        "steps": [
          {
            "title": "Pasar el $2$ al lado izquierdo sin multiplicar por $(x + 2)$",
            "math": "\\frac{x - 5}{x + 2} - 2 \\ge 0",
            "reason": "No conocemos el signo de $(x + 2)$, así que multiplicar por él podría invertir o no el sentido."
          },
          {
            "title": "Unificar en una sola fracción algebraica",
            "math": "\\frac{(x - 5) - 2(x + 2)}{x + 2} = \\frac{x - 5 - 2x - 4}{x + 2} = \\frac{-x - 9}{x + 2} \\ge 0",
            "reason": "Reducimos a un único cociente comparable con $0$."
          },
          {
            "title": "Multiplicar por $-1$ para dejar positivo el coeficiente de $x$",
            "math": "\\frac{x + 9}{x + 2} \\le 0",
            "reason": "Multiplicar el numerador por $-1$ invierte $\\ge 0$ a $\\le 0$."
          },
          {
            "title": "Analizar signos entre los críticos $x = -9$ y $x = -2$",
            "math": "(-10)\\to\\frac{-}{-}= + \\;;\\; (-5)\\to\\frac{+}{-}= - \\;;\\; (0)\\to\\frac{+}{+}= + \\implies x \\in [-9, -2)",
            "reason": "$x = -9$ anula el numerador (se incluye con corchete), mientras $x = -2$ anula el denominador (siempre excluido)."
          }
        ],
        "simple": "No pases multiplicando $(x + 2)$. Pasa el $2$ restando, junta en una sola fracción $\\frac{-x-9}{x+2} \\ge 0$, cambia el signo a $\\frac{x+9}{x+2} \\le 0$ y queda entre $-9$ (cerrado) y $-2$ (abierto).",
        "alternativeMethods": [
          {
            "methodId": "tabla-signos-polinomial",
            "badge": "Método 2 · Multiplicar por $(x + 2)^2 > 0$",
            "title": "Multiplicar ambos lados por el cuadrado del denominador",
            "when": "Truco algebraico riguroso que evita cambiar de signo porque $(x + 2)^2$ siempre es positivo para $x \\neq -2$.",
            "steps": [
              "Impón la restricción $x \\neq -2$ y multiplica por $(x + 2)^2 > 0$: $(x - 5)(x + 2) \\ge 2(x + 2)^2$.",
              "Pasa todo a la derecha y factoriza $(x + 2)$: $0 \\ge (x + 2)\\big[2(x + 2) - (x - 5)\\big] = (x + 2)(x + 9)$.",
              "De $(x + 2)(x + 9) \\le 0$ con $x \\neq -2$ resulta $[-9, -2)$."
            ],
            "result": "$[-9, -2)$",
            "simple": "Como un cuadrado nunca es negativo, multiplicar por $(x + 2)^2$ sí es legal y convierte la fracción en una cuadrática normal."
          },
          {
            "methodId": "inecuaciones-lineales",
            "badge": "Método 3 · Separación por casos del signo de $(x + 2)$",
            "title": "Resolver por separado si $x + 2 > 0$ o si $x + 2 < 0$",
            "when": "Sirve para entender por qué multiplicar en cruz a ciegas falla.",
            "steps": [
              "Caso 1 ($x > -2$): multiplicar conserva el signo: $x - 5 \\ge 2x + 4 \\implies x \\le -9$, intersección con $x > -2$ es $\\varnothing$.",
              "Caso 2 ($x < -2$): multiplicar invierte el signo: $x - 5 \\le 2x + 4 \\implies x \\ge -9$, intersección con $x < -2$ es $[-9, -2)$.",
              "Unión de ambos casos: $\\varnothing \\cup [-9, -2) = [-9, -2)$."
            ],
            "result": "$[-9, -2)$",
            "simple": "Si insistes en pasar multiplicando $(x+2)$, debes partir el problema en dos casos según si $(x+2)$ es positivo o negativo; solo el caso negativo sobrevive."
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "title": "Olvidar invertir la desigualdad al dividir entre un número negativo",
        "wrong": "$-3x > 12 \\implies x > -4$",
        "right": "$-3x > 12 \\implies x < -4$",
        "advice": "Siempre que multipliques o dividas ambos lados por un número negativo, invierte el símbolo de orden.",
        "explanation": "Siempre que multipliques o dividas ambos lados por un número negativo, invierte el símbolo de orden.",
        "simple": "Prueba con $x = 0$: $-3(0) = 0$ no es mayor que $12$, así que $x > -4$ es falso. Al dividir por $-3$ debes girar la flecha.",
        "methodId": "inecuaciones-lineales"
      },
      {
        "title": "Multiplicar en cruz por el denominador en una inecuación racional",
        "wrong": "$\\frac{x - 1}{x - 4} > 2 \\implies x - 1 > 2(x - 4) \\implies x < 7$",
        "right": "$\\frac{x - 1}{x - 4} - 2 > 0 \\implies \\frac{7 - x}{x - 4} > 0 \\implies (4, 7)$",
        "advice": "Nunca multipliques por un denominador con $x$ porque desconoces si es positivo o negativo; lleva siempre todo a un lado contra $0$.",
        "explanation": "Nunca multipliques por un denominador con $x$ porque desconoces si es positivo o negativo; lleva siempre todo a un lado contra $0$.",
        "simple": "Al multiplicar en cruz a ciegas perdiste todos los cambios de signo cuando $x < 4$ y obtuviste soluciones falsas como $x = 0$.",
        "methodId": "inecuaciones-racionales"
      },
      {
        "title": "Incluir ceros del denominador con corchete en inecuaciones con $\\le$ o $\\ge$",
        "wrong": "Para $\\frac{x + 9}{x + 2} \\le 0$, escribir $[-9, -2]$.",
        "right": "Escribir $[-9, -2)$ porque $x = -2$ anula el denominador.",
        "advice": "Los ceros del denominador jamás pertenecen al dominio; siempre llevan paréntesis abierto.",
        "explanation": "Los ceros del denominador jamás pertenecen al dominio; siempre llevan paréntesis abierto.",
        "simple": "Aunque la inecuación tenga rayita abajo ($\\le$), en $x = -2$ aparece $\\frac{7}{0}$ que está prohibido.",
        "methodId": "inecuaciones-racionales"
      },
      {
        "title": "Tratar $|u| > a$ como un intervalo acotado $-a < u < a$",
        "wrong": "$|x| > 3 \\implies -3 < x < 3$",
        "right": "$|x| > 3 \\implies x < -3 \\;\\lor\\; x > 3$, es decir $(-\\infty, -3) \\cup (3, +\\infty)$.",
        "advice": "Menor que ($<$) atrapa en el centro; mayor que ($>$) expulsa hacia las dos colas exteriores.",
        "explanation": "Menor que ($<$) atrapa en el centro; mayor que ($>$) expulsa hacia las dos colas exteriores.",
        "simple": "Si $x = 0$ estuviera en la solución de $|x| > 3$, tendríamos $0 > 3$, que es absurdo. Mayor que $3$ significa lejos del cero.",
        "methodId": "valor-absoluto-casos"
      }
    ],
    "exercises": [
      {
        "id": "alg-4-ex1",
        "level": "basico",
        "statement": "¿Cuál es el **mayor número entero** $x$ que satisface la inecuación lineal $5 - 3x > -10$?",
        "answer": "4",
        "alternatives": ["4"],
        "placeholder": "Mayor entero...",
        "whyCorrect": "Al despejar obtenemos $-3x > -15 \\implies x < 5$. El mayor entero estrictamente menor que $5$ es $4$.",
        "reviewTip": "Al dividir entre $-3$, recuerda invertir $>$ a $<$, y observa que $5$ no está incluido.",
        "hints": [
          "Resta $5$ en ambos lados: $-3x > -15$.",
          "Divide entre $-3$ invirtiendo el sentido de la desigualdad: $x < 5$.",
          "Como la desigualdad es estricta ($<$), elige el entero inmediatamente inferior a $5$."
        ],
        "solutionSteps": [
          "Restamos $5$: $-3x > -15$.",
          "Dividimos entre $-3$ e invertimos el signo: $x < 5$.",
          "El mayor entero que cumple $x < 5$ es $x = 4$."
        ],
        "methodId": "inecuaciones-lineales",
        "hintsByMethod": {
          "inecuaciones-lineales": [
            "Resta $5$ en ambos lados: $-3x > -15$.",
            "Divide entre $-3$ invirtiendo el sentido de la desigualdad: $x < 5$.",
            "Como la desigualdad es estricta ($<$), elige el entero inmediatamente inferior a $5$."
          ],
          "interpretacion-grafica-intervalos": [
            "Pasa $-3x$ sumando a la derecha y $-10$ sumando a la izquierda: $15 > 3x$.",
            "Divide entre $3 > 0$ sin cambiar signo: $5 > x$.",
            "El mayor entero estrictamente menor que $5$ es $4$."
          ]
        }
      },
      {
        "id": "alg-4-ex2",
        "level": "basico",
        "statement": "Encuentra la **suma de las dos soluciones** de la ecuación con valor absoluto $|2x - 6| = 10$.",
        "answer": "6",
        "alternatives": ["6"],
        "placeholder": "Suma x1 + x2...",
        "whyCorrect": "Las ramas $2x - 6 = 10$ y $2x - 6 = -10$ dan $x_1 = 8$ y $x_2 = -2$, cuya suma es $8 + (-2) = 6$.",
        "reviewTip": "Toda ecuación $|u| = a$ con $a > 0$ genera dos ecuaciones: $u = a$ y $u = -a$.",
        "hints": [
          "Plantea los dos casos: $2x - 6 = 10$ y $2x - 6 = -10$.",
          "Despeja ambas raíces: $x_1 = 8$ y $x_2 = -2$.",
          "Suma $x_1 + x_2 = 8 + (-2)$."
        ],
        "solutionSteps": [
          "Caso 1: $2x - 6 = 10 \\implies 2x = 16 \\implies x_1 = 8$.",
          "Caso 2: $2x - 6 = -10 \\implies 2x = -4 \\implies x_2 = -2$.",
          "Sumamos ambas soluciones: $8 + (-2) = 6$."
        ],
        "methodId": "valor-absoluto-casos",
        "hintsByMethod": {
          "valor-absoluto-casos": [
            "Plantea los dos casos: $2x - 6 = 10$ y $2x - 6 = -10$.",
            "Despeja ambas raíces: $x_1 = 8$ y $x_2 = -2$.",
            "Suma $x_1 + x_2 = 8 + (-2)$."
          ],
          "interpretacion-grafica-intervalos": [
            "Divide entre $2$: $|x - 3| = 5$, lo cual representa dos puntos simétricos a distancia $5$ del centro $c = 3$.",
            "Por simetría, el promedio de ambas soluciones es el centro $3$.",
            "Luego su suma es exactamente $2 \\cdot 3 = 6$."
          ]
        }
      },
      {
        "id": "alg-4-ex3",
        "level": "intermedio",
        "statement": "Calcula la **longitud total** del intervalo solución de la inecuación $|x - 4| \\le 7$.",
        "answer": "14",
        "alternatives": ["14"],
        "placeholder": "Longitud del intervalo...",
        "whyCorrect": "$-7 \\le x - 4 \\le 7 \\implies -3 \\le x \\le 11$, intervalo $[-3, 11]$ cuya longitud es $11 - (-3) = 14$.",
        "reviewTip": "La longitud de $[a, b]$ es $b - a$, que en $|x - c| \\le r$ siempre vale $2r$.",
        "hints": [
          "Desdobla $|x - 4| \\le 7$ en $-7 \\le x - 4 \\le 7$.",
          "Suma $4$ en los tres lados para obtener $-3 \\le x \\le 11$.",
          "Resta el extremo mayor menos el menor: $11 - (-3)$."
        ],
        "solutionSteps": [
          "Aplicamos $|u| \\le a \\iff -a \\le u \\le a$: $-7 \\le x - 4 \\le 7$.",
          "Sumamos $4$: $-3 \\le x \\le 11$, es decir $[-3, 11]$.",
          "La longitud del intervalo es $11 - (-3) = 14$."
        ],
        "methodId": "valor-absoluto-casos",
        "hintsByMethod": {
          "valor-absoluto-casos": [
            "Desdobla $|x - 4| \\le 7$ en $-7 \\le x - 4 \\le 7$.",
            "Suma $4$ en los tres lados para obtener $-3 \\le x \\le 11$.",
            "Resta el extremo mayor menos el menor: $11 - (-3)$."
          ],
          "interpretacion-grafica-intervalos": [
            "$|x - 4| \\le 7$ describe todos los puntos a distancia a lo sumo $r = 7$ del centro $4$.",
            "Un intervalo de radio $r = 7$ tiene diámetro (longitud total) igual a $2r$.",
            "Calcula $2 \\cdot 7 = 14$."
          ]
        }
      },
      {
        "id": "alg-4-ex4",
        "level": "intermedio",
        "statement": "¿**Cuántos números enteros** pertenecen al conjunto solución de la inecuación cuadrática $x^2 - 5x - 6 \\le 0$?",
        "answer": "8",
        "alternatives": ["8"],
        "placeholder": "Cantidad de enteros...",
        "whyCorrect": "Factorizando $(x - 6)(x + 1) \\le 0$ obtenemos $[-1, 6]$, que contiene los $8$ enteros $\\{-1, 0, 1, 2, 3, 4, 5, 6\\}$.",
        "reviewTip": "No olvides contar el $0$ y ambos extremos cerrados: en $[a, b]$ hay $b - a + 1$ enteros.",
        "hints": [
          "Factoriza el trinomio: busca dos números que multipliquen $-6$ y sumen $-5$: $(x - 6)(x + 1) \\le 0$.",
          "Usa tabla de signos con puntos críticos $-1$ y $6$: el producto es $\\le 0$ en $[-1, 6]$.",
          "Cuenta los enteros desde $-1$ hasta $6$ inclusive: $6 - (-1) + 1$."
        ],
        "solutionSteps": [
          "Factorizamos: $(x - 6)(x + 1) \\le 0$, con raíces $x = -1$ y $x = 6$.",
          "Probando $x = 0$: $(-6)(1) = -6 \\le 0$, luego el conjunto solución es $[-1, 6]$.",
          "Los enteros en $[-1, 6]$ son $-1, 0, 1, 2, 3, 4, 5, 6$: exactamente $8$ enteros."
        ],
        "methodId": "tabla-signos-polinomial",
        "hintsByMethod": {
          "tabla-signos-polinomial": [
            "Factoriza el trinomio: busca dos números que multipliquen $-6$ y sumen $-5$: $(x - 6)(x + 1) \\le 0$.",
            "Usa tabla de signos con puntos críticos $-1$ y $6$: el producto es $\\le 0$ en $[-1, 6]$.",
            "Cuenta los enteros desde $-1$ hasta $6$ inclusive: $6 - (-1) + 1$."
          ],
          "interpretacion-grafica-intervalos": [
            "La parábola $y = x^2 - 5x - 6$ abre hacia arriba y corta el eje $x$ en $-1$ y $6$.",
            "Por tanto queda por debajo o sobre el eje $x$ exactamente en $[-1, 6]$.",
            "Cuenta los enteros incluidos: $6 - (-1) + 1 = 8$."
          ]
        }
      },
      {
        "id": "alg-4-ex5",
        "level": "avanzado",
        "statement": "¿Cuál es el **menor número entero** $x$ que satisface la inecuación racional $\\displaystyle \\frac{x - 1}{x - 4} > 2$?",
        "answer": "5",
        "alternatives": ["5"],
        "placeholder": "Menor entero...",
        "whyCorrect": "Restando $2$ queda $\\frac{7 - x}{x - 4} > 0$, cuyo conjunto solución es $(4, 7)$. Sus enteros son $5$ y $6$, por lo que el menor es $5$.",
        "reviewTip": "Lleva el $2$ al lado izquierdo restando y forma una sola fracción; nunca multipliques en cruz por $(x - 4)$.",
        "hints": [
          "Pasa el $2$ restando: $\\frac{x - 1}{x - 4} - 2 > 0$.",
          "Combina en una sola fracción: $\\frac{(x - 1) - 2(x - 4)}{x - 4} = \\frac{7 - x}{x - 4} > 0$.",
          "Con puntos críticos $4$ y $7$, el cociente es positivo en $(4, 7)$; elige el menor entero dentro de ese intervalo abierto."
        ],
        "solutionSteps": [
          "Llevamos todo a la izquierda: $\\frac{x - 1 - 2(x - 4)}{x - 4} > 0 \\implies \\frac{7 - x}{x - 4} > 0$.",
          "Los puntos críticos son $x = 4$ (polo) y $x = 7$ (raíz). Probando $x = 5$: $\\frac{2}{1} > 0$, así que la solución es $(4, 7)$.",
          "Los enteros en $(4, 7)$ son $5$ y $6$; el menor entero es $5$."
        ],
        "methodId": "inecuaciones-racionales",
        "hintsByMethod": {
          "inecuaciones-racionales": [
            "Pasa el $2$ restando: $\\frac{x - 1}{x - 4} - 2 > 0$.",
            "Combina en una sola fracción: $\\frac{(x - 1) - 2(x - 4)}{x - 4} = \\frac{7 - x}{x - 4} > 0$.",
            "Con puntos críticos $4$ y $7$, el cociente es positivo en $(4, 7)$; elige el menor entero dentro de ese intervalo abierto."
          ],
          "tabla-signos-polinomial": [
            "Multiplica ambos lados por $(x - 4)^2 > 0$ (con $x \\neq 4$): $(x - 1)(x - 4) > 2(x - 4)^2$.",
            "Factoriza: $(x - 4)(7 - x) > 0$, cuya solución es el intervalo abierto $(4, 7)$.",
            "El menor entero estrictamente mayor que $4$ es $5$."
          ]
        }
      },
      {
        "id": "alg-4-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Resuelve la inecuación lineal e indica el menor número entero $x$ que la satisface: $$9 - 2x < -7$$",
        "answer": "9",
        "alternatives": [
          "9"
        ],
        "placeholder": "Menor entero x...",
        "whyCorrect": "Restando $9$ queda $-2x < -16$; al dividir por $-2$ se invierte la desigualdad a $x > 8$, cuyo menor entero es $9$.",
        "reviewTip": "Al multiplicar o dividir una desigualdad por un número negativo ($-2$), el sentido del signo $<$ debe invertirse a $>$.",
        "hints": [
          "Resta $9$ en ambos lados de la inecuación: $-2x < -7 - 9 = -16$.",
          "Divide ambos lados entre $-2$ recordando invertir el signo de desigualdad: $x > 8$.",
          "Como la desigualdad es estricta ($x > 8$), el menor número entero que la cumple es $9$."
        ],
        "solutionSteps": [
          "Restamos $9$ en ambos miembros: $-2x < -16$.",
          "Dividimos entre $-2$ e invertimos el sentido de la desigualdad: $x > \\frac{-16}{-2} \\implies x > 8$.",
          "El conjunto solución es $(8, +\\infty)$, por lo que el menor entero que lo satisface es $x = 9$."
        ],
        "methodId": "inecuaciones-lineales",
        "hintsByMethod": {
          "inecuaciones-lineales": [
            "Resta $9$ en ambos lados de la inecuación: $-2x < -7 - 9 = -16$.",
            "Divide ambos lados entre $-2$ recordando invertir el signo de desigualdad: $x > 8$.",
            "Como la desigualdad es estricta ($x > 8$), el menor número entero que la cumple es $9$."
          ],
          "interpretacion-grafica-intervalos": [
            "Suma $2x$ y $7$ en ambos lados para evitar coeficientes negativos: $16 < 2x$, es decir $x > 8$.",
            "Ubica el punto abierto $x = 8$ en la recta real y sombrea hacia la derecha.",
            "Lee el primer entero estrictamente a la derecha de $8$, que es $9$."
          ]
        }
      },
      {
        "id": "alg-4-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Determina cuántos números enteros $x$ satisfacen la inecuación: $$|3x - 2| \\le 10$$",
        "answer": "7",
        "alternatives": [
          "7"
        ],
        "placeholder": "Cantidad de enteros...",
        "whyCorrect": "La inecuación equivale a $-10 \\le 3x - 2 \\le 10 \\implies -\\frac{8}{3} \\le x \\le 4$, intervalo que contiene los $7$ enteros $\\{-2, -1, 0, 1, 2, 3, 4\\}$.",
        "reviewTip": "Reescribe $|u| \\le a$ como la doble desigualdad $-a \\le u \\le a$, despeja $x$ y cuenta con cuidado los enteros incluidos en los extremos.",
        "hints": [
          "Aplica la propiedad $|u| \\le a \\iff -a \\le u \\le a$: $-10 \\le 3x - 2 \\le 10$.",
          "Suma $2$ en las tres partes y divide entre $3$: $-8 \\le 3x \\le 12 \\implies -\\frac{8}{3} \\le x \\le 4$.",
          "Como $-\\frac{8}{3} \\approx -2.67$, lista y cuenta todos los enteros desde $-2$ hasta $4$ inclusive."
        ],
        "solutionSteps": [
          "Desdoblamos el valor absoluto: $-10 \\le 3x - 2 \\le 10$.",
          "Sumamos $2$ y dividimos entre $3$: $-8 \\le 3x \\le 12 \\implies -\\frac{8}{3} \\le x \\le 4$.",
          "Los enteros en $\\left[-\\frac{8}{3}, 4\\right]$ son $-2, -1, 0, 1, 2, 3, 4$, es decir $4 - (-2) + 1 = 7$ enteros."
        ],
        "methodId": "valor-absoluto-casos",
        "hintsByMethod": {
          "valor-absoluto-casos": [
            "Aplica la propiedad $|u| \\le a \\iff -a \\le u \\le a$: $-10 \\le 3x - 2 \\le 10$.",
            "Suma $2$ en las tres partes y divide entre $3$: $-8 \\le 3x \\le 12 \\implies -\\frac{8}{3} \\le x \\le 4$.",
            "Como $-\\frac{8}{3} \\approx -2.67$, lista y cuenta todos los enteros desde $-2$ hasta $4$ inclusive."
          ],
          "interpretacion-grafica-intervalos": [
            "Factoriza el $3$: $3\\left|x - \\frac{2}{3}\\right| \\le 10 \\implies \\left|x - \\frac{2}{3}\\right| \\le \\frac{10}{3}$.",
            "El intervalo centrado en $\\frac{2}{3}$ con radio $\\frac{10}{3}$ va desde $\\frac{2 - 10}{3} = -\\frac{8}{3}$ hasta $\\frac{2 + 10}{3} = 4$.",
            "Cuenta los enteros sobre la recta dentro de $\\left[-\\frac{8}{3}, 4\\right]$: son $7$."
          ]
        }
      },
      {
        "id": "alg-4-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Calcula la suma de todos los números enteros $x$ que satisfacen la inecuación racional: $$\\frac{2x - 5}{x - 4} \\le 1$$",
        "answer": "6",
        "alternatives": [
          "6"
        ],
        "placeholder": "Suma de los enteros...",
        "whyCorrect": "Al restar $1$ y unificar el denominador obtenemos $\\frac{x - 1}{x - 4} \\le 0$, cuya solución es $[1, 4)$; los enteros en $[1, 4)$ son $1, 2, 3$ y su suma es $6$.",
        "reviewTip": "Nunca multipliques en cruz por $(x - 4)$ porque su signo depende de $x$; lleva el $1$ al lado izquierdo, combina en una sola fracción y excluye el polo $x = 4$.",
        "hints": [
          "Lleva todo al primer miembro: $\\frac{2x - 5}{x - 4} - 1 \\le 0$, y combina con denominador común $x - 4$.",
          "Simplifica el numerador: $\\frac{(2x - 5) - (x - 4)}{x - 4} = \\frac{x - 1}{x - 4} \\le 0$.",
          "Con puntos críticos $x = 1$ (incluido) y $x = 4$ (polo excluido), el cociente es $\\le 0$ en $[1, 4)$; suma los enteros $1 + 2 + 3$."
        ],
        "solutionSteps": [
          "Restamos $1$ y combinamos en una sola fracción: $$\\frac{2x - 5 - (x - 4)}{x - 4} \\le 0 \\implies \\frac{x - 1}{x - 4} \\le 0$$",
          "Analizamos los signos en los intervalos definidos por $x = 1$ (cero) y $x = 4$ (polo excluido): la fracción es negativa o cero únicamente en $[1, 4)$.",
          "Los enteros en $[1, 4)$ son $1, 2$ y $3$ (ya que $4$ está excluido); su suma es $1 + 2 + 3 = 6$."
        ],
        "methodId": "inecuaciones-racionales",
        "hintsByMethod": {
          "inecuaciones-racionales": [
            "Lleva todo al primer miembro: $\\frac{2x - 5}{x - 4} - 1 \\le 0$, y combina con denominador común $x - 4$.",
            "Simplifica el numerador: $\\frac{(2x - 5) - (x - 4)}{x - 4} = \\frac{x - 1}{x - 4} \\le 0$.",
            "Con puntos críticos $x = 1$ (incluido) y $x = 4$ (polo excluido), el cociente es $\\le 0$ en $[1, 4)$; suma los enteros $1 + 2 + 3$."
          ],
          "tabla-signos-polinomial": [
            "Una vez obtenida $\\frac{x - 1}{x - 4} \\le 0$, estudia el signo del producto equivalente $(x - 1)(x - 4) \\le 0$ con la restricción $x \\neq 4$.",
            "La parábola $(x - 1)(x - 4)$ abre hacia arriba y es $\\le 0$ entre sus raíces $1$ y $4$, dejando $[1, 4)$ al excluir $x = 4$.",
            "Suma los enteros que pertenecen a $[1, 4)$: $1 + 2 + 3 = 6$."
          ]
        }
      },
      {
        "id": "alg-4-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "valor-absoluto-casos",
        "statement": "Resuelve la inecuación con valor absoluto en ambos miembros y determina el **menor número entero** $x$ que la satisface: $$|2x - 1| \\le |x + 4|$$",
        "answer": "-1",
        "alternatives": [
          "-1",
          "x = -1"
        ],
        "placeholder": "Menor entero x...",
        "whyCorrect": "Como ambos miembros son no negativos, elevar al cuadrado preserva la equivalencia: $(2x - 1)^2 \\le (x + 4)^2 \\iff 3x^2 - 12x - 15 \\le 0 \\iff (x - 5)(x + 1) \\le 0 \\iff x \\in [-1, 5]$. El menor entero es $-1$.",
        "reviewTip": "Cuando tienes $|A| \\le |B|$, ambos lados son $\\ge 0$, por lo que elevar al cuadrado es reversible ($\\iff$) y lleva directo a $(A - B)(A + B) \\le 0$.",
        "hints": [
          "Como $|2x - 1| \\ge 0$ y $|x + 4| \\ge 0$, eleva ambos lados al cuadrado: $(2x - 1)^2 \\le (x + 4)^2$.",
          "Pasa todo a un lado y factoriza como diferencia de cuadrados: $[(2x - 1) - (x + 4)][(2x - 1) + (x + 4)] \\le 0$.",
          "Simplifica a $3(x - 5)(x + 1) \\le 0$, halla el intervalo $[-1, 5]$ y toma su menor entero."
        ],
        "solutionSteps": [
          "Como ambos miembros son no negativos, elevar al cuadrado es una equivalencia: $|2x - 1| \\le |x + 4| \\iff (2x - 1)^2 \\le (x + 4)^2$.",
          "Trasladamos y factorizamos como diferencia de cuadrados: $(2x - 1)^2 - (x + 4)^2 \\le 0 \\iff (x - 5)(3x + 3) \\le 0 \\iff 3(x - 5)(x + 1) \\le 0$.",
          "Como $3 > 0$, la parábola $(x - 5)(x + 1)$ es no positiva entre sus raíces: $x \\in [-1, 5]$ ($\\because |-3| = 3 \\le |3|$).",
          "El menor número entero en $[-1, 5]$ es $-1 \\implies \\therefore\\; x = -1 \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "valor-absoluto-casos": [
            "Como $|2x - 1| \\ge 0$ y $|x + 4| \\ge 0$, eleva ambos lados al cuadrado: $(2x - 1)^2 \\le (x + 4)^2$.",
            "Pasa todo a un lado y factoriza como diferencia de cuadrados: $[(2x - 1) - (x + 4)][(2x - 1) + (x + 4)] \\le 0$.",
            "Simplifica a $3(x - 5)(x + 1) \\le 0$, halla el intervalo $[-1, 5]$ y toma su menor entero."
          ],
          "tabla-signos-polinomial": [
            "Expande $(2x - 1)^2 \\le (x + 4)^2 \\iff 3x^2 - 12x - 15 \\le 0 \\iff x^2 - 4x - 5 \\le 0$.",
            "Factoriza $(x - 5)(x + 1) \\le 0$ y evalúa signos en $(-\\infty, -1)$, $(-1, 5)$ y $(5, +\\infty)$.",
            "El conjunto solución cerrado es $[-1, 5]$, cuyo extremo entero mínimo es $-1$."
          ]
        }
      },
      {
        "id": "alg-4-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "inecuaciones-racionales",
        "statement": "Calcula la **suma de todos los números enteros** $x$ que pertenecen al conjunto solución de la inecuación racional (respetando las restricciones de dominio $x \\neq -1$ y $x \\neq 2$): $$\\frac{x^2 - 9}{(x - 2)(x + 1)} \\le 0$$",
        "answer": "-2",
        "alternatives": [
          "-2"
        ],
        "placeholder": "Suma de los enteros solución...",
        "whyCorrect": "Los puntos críticos son $x = -3, 3$ (incluidos por $\\le 0$) y $x = -1, 2$ (excluidos del dominio). El análisis de signos produce $[-3, -1) \\cup (2, 3]$, cuyos enteros son $\\{-3, -2, 3\\}$ y su suma es $-3 + (-2) + 3 = -2$.",
        "reviewTip": "En inecuaciones racionales con $\\le 0$, los ceros del numerador van cerrados $[\\ ]$ (si no anulan el denominador), pero los ceros del denominador SIEMPRE van abiertos $(\\ )$.",
        "hints": [
          "Factoriza el numerador: $\\frac{(x - 3)(x + 3)}{(x - 2)(x + 1)} \\le 0$, declarando $x \\neq -1$ y $x \\neq 2$.",
          "Ordena los cuatro puntos críticos en la recta real: $-3, -1, 2, 3$, y evalúa el signo en cada subintervalo.",
          "Identifica el conjunto solución $[-3, -1) \\cup (2, 3]$, lista sus números enteros ($-3, -2, 3$) y súmalos."
        ],
        "solutionSteps": [
          "Declaramos restricciones de dominio ($x \\neq -1,\\; x \\neq 2$) y factorizamos el numerador: $\\frac{(x + 3)(x - 3)}{(x + 1)(x - 2)} \\le 0$.",
          "Construimos la tabla de signos con los críticos ordenados $-3 < -1 < 2 < 3$: la expresión es positiva en $(-\\infty, -3)$, $(-1, 2)$ y $(3, +\\infty)$, y negativa en $(-3, -1)$ y $(2, 3)$.",
          "Incluimos los ceros del numerador ($x = -3, 3$) y excluimos los del denominador ($\\because x \\neq -1, 2$): $S = [-3, -1) \\cup (2, 3]$.",
          "Los enteros en $S$ son $\\{-3, -2, 3\\}$; su suma es $-3 + (-2) + 3 = -2 \\implies \\therefore\\; -2 \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "inecuaciones-racionales": [
            "Factoriza el numerador: $\\frac{(x - 3)(x + 3)}{(x - 2)(x + 1)} \\le 0$, declarando $x \\neq -1$ y $x \\neq 2$.",
            "Ordena los cuatro puntos críticos en la recta real: $-3, -1, 2, 3$, y evalúa el signo en cada subintervalo.",
            "Identifica el conjunto solución $[-3, -1) \\cup (2, 3]$, lista sus números enteros ($-3, -2, 3$) y súmalos."
          ],
          "tabla-signos-polinomial": [
            "Como todos los factores lineales tienen multiplicidad impar ($1$), el signo alterna al cruzar cada punto crítico $-3, -1, 2, 3$.",
            "En $x = 0$ la fracción vale $\\frac{-9}{-2} = \\frac{9}{2} > 0$, así que $(-1, 2)$ es positivo y los intervalos vecinos $[-3, -1)$ y $(2, 3]$ son $\\le 0$.",
            "Suma los enteros pertenecientes a $[-3, -1) \\cup (2, 3]$: $(-3) + (-2) + 3 = -2$."
          ]
        }
      }
    ],
    "quiz": [
      {
        "methodId": "inecuaciones-lineales",
        "question": "¿Cuál es el conjunto solución de $-4x + 8 \\le 20$?",
        "options": [
          "$(-\\infty, -3]$",
          "$[-3, +\\infty)$",
          "$(-\\infty, 3]$",
          "$[3, +\\infty)$"
        ],
        "correctIndex": 1,
        "explanation": "Restando $8$ queda $-4x \\le 12$; al dividir entre $-4$ se invierte el símbolo y resulta $x \\ge -3$, es decir $[-3, +\\infty)$."
      },
      {
        "methodId": "valor-absoluto-casos",
        "question": "¿Cuál es el conjunto solución de $|x - 2| < -3$ en los números reales?",
        "options": [
          "$(-1, 5)$",
          "$(-\\infty, -1) \\cup (5, +\\infty)$",
          "$\\mathbb{R}$",
          "$\\varnothing$ (sin solución)"
        ],
        "correctIndex": 3,
        "explanation": "Como $|x - 2| \\ge 0$ para todo $x \\in \\mathbb{R}$, nunca puede ser menor que un número negativo ($-3$)."
      },
      {
        "methodId": "tabla-signos-polinomial",
        "question": "¿Cuál es el conjunto solución de $(x + 1)(x - 4) > 0$?",
        "options": [
          "$(-1, 4)$",
          "$[-1, 4]$",
          "$(-\\infty, -1) \\cup (4, +\\infty)$",
          "$(-\\infty, -4) \\cup (1, +\\infty)$"
        ],
        "correctIndex": 2,
        "explanation": "La parábola abre hacia arriba con raíces en $-1$ y $4$, por lo que es estrictamente positiva fuera de $[-1, 4]$."
      },
      {
        "methodId": "inecuaciones-racionales",
        "question": "Al resolver $\\frac{x - 3}{x + 5} \\le 0$, ¿cuál extremo debe quedar estrictamente abierto?",
        "options": [
          "$x = 3$",
          "$x = -5$",
          "Ambos ($-5$ y $3$)",
          "Ninguno, ambos son cerrados"
        ],
        "correctIndex": 1,
        "explanation": "$x = -5$ anula el denominador y queda fuera del dominio; $x = 3$ anula el numerador y sí se incluye por $\\le 0$, dando $(-5, 3]$."
      },
      {
        "methodId": "valor-absoluto-casos",
        "question": "La desigualdad $|x - 5| \\le 2$ describe geométricamente:",
        "options": [
          "Los puntos a distancia menor o igual a $2$ del número $5$",
          "Los puntos a distancia mayor o igual a $2$ del número $5$",
          "Los puntos a distancia menor o igual a $5$ del número $2$",
          "Solo los puntos $x = 3$ y $x = 7$"
        ],
        "correctIndex": 0,
        "explanation": "$|x - c| \\le r$ representa la distancia entre $x$ y el centro $c = 5$ menor o igual al radio $r = 2$, o sea el intervalo $[3, 7]$."
      }
    ]
  });
})(window.MatInteractiva);
