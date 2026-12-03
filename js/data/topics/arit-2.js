/* ==========================================================================
   MATETIC - Tema Autónomo: Aritmética — Divisibilidad, Fracciones y Proporciones
   Archivo: js/data/topics/arit-2.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('aritmetica', {
  "id": "arit-2",
  "title": "Divisibilidad, Fracciones y Proporciones",
  "summary": "Teorema Fundamental de la Aritmética, MCD, MCM, fracciones complejas y proporcionalidad.",
  "graphPreset": "(3/4)*x",
  "interactiveGraph": {
    "mode": "general",
    "title": "Proporcionalidad Directa e Inversa",
    "description": "Compara una relación de proporcionalidad directa $f(x) = \\frac{3}{4}x$ (recta que pasa por el origen) con una inversa $g(x) = \\frac{6}{x}$.",
    "fnExpr": "(3/4)*x",
    "initialX0": 4,
    "presets": [
      {
        "label": "Directa $f(x) = \\frac{3}{4}x$",
        "expr": "(3/4)*x",
        "x0": 4
      },
      {
        "label": "Inversa $f(x) = \\frac{6}{x}$",
        "expr": "6/x",
        "x0": 2
      }
    ]
  },
  "theory": {
    "intro": [
      "El dominio de las **fracciones** (números racionales $\\mathbb{Q}$) es indispensable en Álgebra y Cálculo: la pendiente de una recta, la regla del cociente en derivadas y las integrales de potencias producen constantemente expresiones fraccionarias.",
      "Todo entero mayor que $1$ se descompone de forma única en factores primos ($2, 3, 5, 7, 11, \\dots$), lo que permite hallar el **MCD** para simplificar fracciones y el **MCM** para sumarlas sin trabajar con números innecesariamente grandes."
    ],
    "prerequisites": [
      "Criterios básicos de divisibilidad entre $2$ (termina en par), $3$ (suma de cifras múltiplo de $3$) y $5$ (termina en $0$ o $5$).",
      "Multiplicación y división exacta de números enteros."
    ],
    "detailedExplanation": [
      "Para **sumar o restar fracciones de distinto denominador** ($\\frac{a}{b} \\pm \\frac{c}{d}$), primero se calcula el Mínimo Común Múltiplo $M = \\text{MCM}(b, d)$. Luego, cada numerador se multiplica por el cociente entre $M$ y su denominador original: $\\frac{a \\cdot (M/b) \\pm c \\cdot (M/d)}{M}$.",
      "En una **fracción compleja** (división de dos fracciones $\\frac{a/b}{c/d}$), el resultado se obtiene multiplicando los términos extremos para formar el nuevo numerador y los términos medios para formar el nuevo denominador: $\\frac{a \\cdot d}{b \\cdot c}$ (con $b, c, d \\neq 0$)."
    ],
    "concepts": [
      {
        "title": "Máximo Común Divisor (MCD)",
        "body": "Producto de los factores primos **comunes** elevados a su **menor** exponente. Permite reducir cualquier fracción a su forma irreducible.",
        "simple": "El MCD es la pieza más grande que cabe exacto en ambos números: sirve para simplificar fracciones al mínimo."
      },
      {
        "title": "Mínimo Común Múltiplo (MCM)",
        "body": "Producto de los factores primos **comunes y no comunes** elevados a su **mayor** exponente. Es el mínimo común denominador.",
        "simple": "El MCM es el primer múltiplo en el que coinciden dos denominadores: sirve para sumar y restar fracciones sin inflar de más los números."
      },
      {
        "title": "Regla de Extremos y Medios",
        "body": "En $\\frac{\\frac{a}{b}}{\\frac{c}{d}} = \\frac{a \\cdot d}{b \\cdot c}$, el producto de los extremos va al numerador y el de los medios al denominador.",
        "simple": "La regla del sándwich (extremos y medios) solo te dice dónde colocar cada multiplicación: los de las puntas suben al numerador y los del centro quedan en el denominador."
      }
    ],
    "formulas": [
      {
        "label": "Operaciones con Números Racionales",
        "expr": "\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd} \\quad ; \\quad \\frac{a}{b} \\cdot \\frac{c}{d} = \\frac{ac}{bd} \\quad ; \\quad \\frac{a}{b} \\div \\frac{c}{d} = \\frac{ad}{bc}",
        "note": "Condición: b ≠ 0 y d ≠ 0; en la división además se exige c ≠ 0.",
        "simple": "Suma/resta busca denominador igual; multiplicar va derecho (arriba con arriba, abajo con abajo); dividir es multiplicar volteando la segunda fracción."
      }
    ],
    "theorems": [
      {
        "badge": "Criterio en ℚ",
        "title": "Equivalencia de Fracciones y Producto Cruzado",
        "hypothesis": "Sean $a, b, c, d \\in \\mathbb{Z}$ con $b \\neq 0$ y $d \\neq 0$.",
        "statement": "$\\frac{a}{b} = \\frac{c}{d}$ si y solo si $a \\cdot d = b \\cdot c$.",
        "proofSteps": [
          "Multiplicamos ambos miembros de $\\frac{a}{b} = \\frac{c}{d}$ por $b \\cdot d \\neq 0$.",
          "Simplificando $b$ a la izquierda y $d$ a la derecha obtenemos $a d = b c$.",
          "Recíprocamente, si $a d = b c$, dividiendo entre $b d \\neq 0$ recuperamos $\\frac{a}{b} = \\frac{c}{d}$. $\\blacksquare$"
        ],
        "simple": "Si multiplicas arriba y abajo de una fracción por el mismo número distinto de cero, es como multiplicar por $1$: cambia el disfraz pero no cambia su valor."
      }
    ],
    "simpleIntro": "Las fracciones son divisiones exactas que no conviene redondear a decimales inexactos, y las proporciones comparan cómo cambia una cantidad cuando otra crece o disminuye (más trabajadores → menos días; más impresoras → más piezas).",
    "simplePrereqs": "Necesitas saber simplificar fracciones dividiendo arriba y abajo por el mismo número, y distinguir cuándo dos cantidades suben juntas (directa) o una sube mientras la otra baja (inversa).",
    "detailedSimple": [
      "No puedes sumar $\\frac{1}{2} + \\frac{1}{3}$ sumando directos porque sus \"rebanadas\" son de distinto tamaño; por eso primero haces que tengan el mismo denominador.",
      "Una fracción sobre otra fracción parece intimidante, pero es solo dividir la de arriba entre la de abajo: multiplicas los números de las orillas (arriba) entre los de en medio (abajo)."
    ]
  },
  "methods": [
    {
      "id": "mcm-denominadores",
      "badge": "Forma 1 · MCM",
      "title": "Mínimo Común Múltiplo para denominadores pequeños o limpios",
      "when": "Ideal para sumar 2 o más fracciones evitando números gigantes.",
      "idea": "Encuentra el menor denominador común compartido y ajusta cada numerador solo por lo que le falta.",
      "simple": "En vez de multiplicar $6 \\times 4 = 24$, buscas el $12$ porque ya está en las tablas del $6$ y del $4$; trabajas con números más chicos.",
      "steps": [
        "Halla el MCM de todos los denominadores.",
        "Amplifica cada fracción multiplicando arriba y abajo para igualar el denominador al MCM.",
        "Suma o resta solo los numeradores y simplifica al final si es posible."
      ],
      "miniExample": "$\\frac{5}{6} - \\frac{1}{4}$: como $\\text{MCM}(6,4) = 12$, queda $\\frac{10}{12} - \\frac{3}{12} = \\frac{7}{12}$.",
      "moreExamples": [
        {
          "title": "Suma y resta de tres fracciones",
          "problem": "Calcula $\\frac{5}{6} - \\frac{1}{4} + \\frac{3}{8}$.",
          "steps": [
            "El $\\operatorname{MCM}(6, 4, 8) = 24$; amplifica cada fracción: $\\frac{20}{24} - \\frac{6}{24} + \\frac{9}{24}$.",
            "Opera los numeradores: $\\frac{20 - 6 + 9}{24} = \\frac{23}{24}$."
          ],
          "result": "$\\frac{23}{24}$"
        },
        {
          "title": "Fracciones con denominadores que comparten factor",
          "problem": "Resuelve $\\frac{7}{12} + \\frac{5}{18}$.",
          "steps": [
            "Factoriza $12 = 2^2 \\cdot 3$ y $18 = 2 \\cdot 3^2$, por lo que $\\operatorname{MCM} = 36$.",
            "Suma equivalentes: $\\frac{21}{36} + \\frac{10}{36} = \\frac{31}{36}$."
          ],
          "result": "$\\frac{31}{36}$"
        }
      ],
      "tags": [
        "aritmetica",
        "fracciones",
        "mcm"
      ],
      "solverMethodId": "fractions"
    },
    {
      "id": "limpiar-complejas-mcm",
      "badge": "Forma 2 · Multiplicar por MCM",
      "title": "Limpiar fracciones complejas multiplicando todo por el MCM global",
      "when": "Súper rápido para fracciones complejas con varias sumas y restas arriba y abajo.",
      "idea": "En vez de simplificar arriba y abajo por separado, multiplica el numerador completo y el denominador completo por un solo número que mate a todos los denominadores pequeños.",
      "simple": "Es un truco elegante: multiplicando todo por $12$ desaparecen todas las minifracturas de un solo golpe.",
      "steps": [
        "Calcula un múltiplo común $M$ de TODOS los denominadores chiquitos que aparezcan arriba y abajo.",
        "Multiplica cada término del numerador grande y del denominador grande por $M$.",
        "Quedará una fracción simple de enteros que simplificas de una vez."
      ],
      "miniExample": "En $\\frac{\\frac{5}{6} - \\frac{1}{4}}{\\frac{2}{3} + \\frac{1}{2}}$, multiplica arriba y abajo por $12$: $\\frac{10 - 3}{8 + 6} = \\frac{7}{14} = \\frac{1}{2}$.",
      "moreExamples": [
        {
          "title": "Fracción compleja numérica",
          "problem": "Simplifica $\\frac{\\frac{1}{2} + \\frac{2}{3}}{\\frac{5}{6} - \\frac{1}{4}}$.",
          "steps": [
            "El MCM global de $2, 3, 6, 4$ es $12$; multiplica numerador y denominador por $12$.",
            "Obtienes $\\frac{6 + 8}{10 - 3} = \\frac{14}{7} = 2$."
          ],
          "result": "$2$"
        },
        {
          "title": "Fracción compleja algebraica sencilla",
          "problem": "Simplifica $\\frac{\\frac{3}{x} - 1}{\\frac{9}{x^2} - 1}$ para $x \\neq 0, \\pm 3$.",
          "steps": [
            "Multiplica arriba y abajo por $x^2$: $\\frac{3x - x^2}{9 - x^2} = \\frac{x(3 - x)}{(3 - x)(3 + x)}$.",
            "Cancela el factor común $(3 - x)$."
          ],
          "result": "$\\frac{x}{3 + x}$"
        }
      ],
      "tags": [
        "aritmetica",
        "fracciones",
        "mcm"
      ],
      "solverMethodId": "gcd"
    },
    {
      "id": "proporciones-unidad",
      "badge": "Forma 3 · Proporciones",
      "title": "Análisis directo vs. inverso y reducción a la unidad",
      "when": "Para cualquier problema de regla de tres simple o compuesta (obreros, días, máquinas, velocidades).",
      "idea": "Puedes comparar el trabajo total constante (producto directo en inversas) o calcular primero cuánto hace $1$ máquina en $1$ hora.",
      "simple": "Si 6 personas tardan 10 días, la obra entera vale 60 jornadas de una sola persona; repartir 60 entre 4 personas da 15 días enseguida.",
      "steps": [
        "Compara cada magnitud conocida con la incógnita: ¿al aumentar una, la otra aumenta (directa) o disminuye (inversa)?",
        "En relación directa, el cociente es constante ($y/x = k$). En inversa, el producto es constante ($x \\cdot y = k$).",
        "Alternativamente, reduce primero a $1$ unidad y multiplica al final."
      ],
      "miniExample": "6 técnicos × 10 días = 60 días-técnico de trabajo total. Con 4 técnicos: $60 / 4 = 15$ días.",
      "moreExamples": [
        {
          "title": "Proporción directa por reducción a la unidad",
          "problem": "Si $4$ cuadernos cuestan $72$ unidades monetarias, ¿cuánto cuestan $7$ cuadernos?",
          "steps": [
            "Halla el precio unitario: $72 \\div 4 = 18$ por cuaderno.",
            "Multiplica por $7$: $18 \\times 7 = 126$."
          ],
          "result": "$126$"
        },
        {
          "title": "Proporción inversa (producto constante)",
          "problem": "Si $6$ técnicos completan una instalación en $10$ horas, ¿cuánto tardan $4$ técnicos al mismo ritmo?",
          "steps": [
            "Más técnicos implica menos tiempo (inversa): el trabajo total es $6 \\times 10 = 60$ horas-técnico.",
            "Divide entre $4$ técnicos: $60 \\div 4 = 15$ horas."
          ],
          "result": "$15\\text{ horas}$"
        }
      ],
      "tags": [
        "aritmetica",
        "proporciones",
        "regla-de-tres"
      ]
    },
    {
      "id": "arbol-primos-vs-division",
      "badge": "Forma 4 · Árbol vs. división sucesiva",
      "title": "Descomposición prima en árbol vs. división sucesiva en columna",
      "when": "Cuando factorizas números compuestos grandes para hallar $\\text{MCD}$, $\\text{MCM}$ o simplificar radicales.",
      "idea": "El árbol divide el número en cualquier par de factores cómodos (ej. $180 = 18 \\times 10$), mientras la columna divide sistemáticamente por $2, 3, 5, 7\\dots$",
      "simple": "Si ves al tiro que $120 = 12 \\times 10$, partirlo en ramas es rapidísimo y siempre llegas a los mismos números primos finales.",
      "steps": [
        "Parte el número en dos factores evidentes (árbol) o divide entre el menor primo posible (columna).",
        "Repite hasta que todas las hojas sean números primos.",
        "Agrupa primos repetidos como potencias: $N = p_1^{a_1} p_2^{a_2}\\cdots$."
      ],
      "miniExample": "$180 = 18 \\cdot 10 = (2 \\cdot 9)(2 \\cdot 5) = 2^2 \\cdot 3^2 \\cdot 5$.",
      "moreExamples": [
        {
          "title": "MCD y MCM desde exponentes primos",
          "problem": "Halla $\\text{MCD}(84, 90)$ y $\\text{MCM}(84, 90)$ con árbol de primos.",
          "steps": [
            "Descomponemos: $84 = 4 \\cdot 21 = 2^2 \\cdot 3 \\cdot 7$ y $90 = 9 \\cdot 10 = 2 \\cdot 3^2 \\cdot 5$.",
            "$\\text{MCD}$ toma primos comunes al menor exponente: $2^1 \\cdot 3^1 = 6$.",
            "$\\text{MCM}$ toma todos los primos al mayor exponente: $2^2 \\cdot 3^2 \\cdot 5 \\cdot 7 = 1260$."
          ],
          "result": "$\\text{MCD} = 6,\\; \\text{MCM} = 1260$"
        },
        {
          "title": "División sucesiva en columna para $252$",
          "problem": "Factoriza $252$ en primos.",
          "steps": [
            "Dividimos entre $2$: $252 \\to 126 \\to 63$ ($2^2$).",
            "Dividimos entre $3$: $63 \\to 21 \\to 7$ ($3^2$), queda primo $7$."
          ],
          "result": "$252 = 2^2 \\cdot 3^2 \\cdot 7$"
        }
      ],
      "tags": [
        "aritmetica",
        "divisibilidad",
        "primos"
      ],
      "solverMethodId": "gcd"
    },
    {
      "id": "fracciones-cruzado-mixta",
      "badge": "Forma 5 · Método «la X» y mixtas",
      "title": "Fracciones por suma cruzada («la X») y conversión mixta ↔ impropia",
      "when": "Al sumar dos fracciones con denominadores coprimos (sin factores comunes) o cuando aparecen números mixtos como $2\\frac{3}{4}$.",
      "idea": "Usa $\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd}$ directamente sin buscar MCM, y convierte mixtas con $E\\frac{p}{q} = \\frac{Eq + p}{q}$.",
      "simple": "Multiplicas en diagonal (formando una X) para el numerador, multiplicas los dos de abajo para el denominador y simplificas al final.",
      "steps": [
        "Si hay fracciones mixtas, conviértelas primero a impropias: $E\\frac{p}{q} = \\frac{Eq+p}{q}$.",
        "Aplica la fórmula cruzada $\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd}$.",
        "Simplifica el resultado dividiendo entre el $\\text{MCD}$ del numerador y denominador."
      ],
      "miniExample": "$\\frac{2}{5} + \\frac{1}{7} = \\frac{2\\cdot 7 + 5\\cdot 1}{5\\cdot 7} = \\frac{14 + 5}{35} = \\frac{19}{35}$.",
      "moreExamples": [
        {
          "title": "Resta con número mixto",
          "problem": "Calcula $2\\frac{1}{3} - \\frac{3}{4}$.",
          "steps": [
            "Convertimos la mixta: $2\\frac{1}{3} = \\frac{2\\cdot 3 + 1}{3} = \\frac{7}{3}$.",
            "Aplicamos la X: $\\frac{7\\cdot 4 - 3\\cdot 3}{3\\cdot 4} = \\frac{28 - 9}{12} = \\frac{19}{12} = 1\\frac{7}{12}$."
          ],
          "result": "$\\frac{19}{12} = 1\\frac{7}{12}$"
        },
        {
          "title": "Suma cruzada con simplificación final",
          "problem": "Calcula $\\frac{5}{6} + \\frac{1}{4}$ usando la X.",
          "steps": [
            "Multiplicamos en cruz: $\\frac{5\\cdot 4 + 6\\cdot 1}{6\\cdot 4} = \\frac{26}{24}$.",
            "Simplificamos dividiendo entre $\\text{MCD}(26, 24) = 2$: $\\frac{13}{12}$."
          ],
          "result": "$\\frac{13}{12}$"
        }
      ],
      "tags": [
        "aritmetica",
        "fracciones",
        "cruzado"
      ],
      "solverMethodId": "fractions"
    },
    {
      "id": "regla-tres-compuesta-porcentaje",
      "badge": "Forma 6 · Porcentajes por factor",
      "title": "Porcentajes por factor multiplicativo ($\\times 1.15$) y regla de tres compuesta",
      "when": "Para aumentos/descuentos sucesivos (IVA, interés) o problemas con tres o más magnitudes proporcionales.",
      "idea": "Un aumento del $p\\%$ equivale a multiplicar por $(1 + p/100)$ y un descuento por $(1 - p/100)$. En regla de tres compuesta se multiplican las razones directas e inversas.",
      "simple": "En vez de sacar el $15\\%$ y luego sumarlo, multiplica directo por $1.15$. Si te hacen $20\\%$ de descuento, multiplica por $0.80$.",
      "steps": [
        "Traduce cada cambio porcentual a su factor: $+p\\% \\to (1 + 0.01p)$ y $-p\\% \\to (1 - 0.01p)$.",
        "Multiplica los factores consecutivamente (los porcentajes sucesivos NO se suman directamente).",
        "En regla de tres compuesta, identifica si cada magnitud es directa ($\\frac{a_2}{a_1}$) o inversa ($\\frac{a_1}{a_2}$) respecto a la incógnita y multiplica."
      ],
      "miniExample": "Un artículo de $\\$800$ sube $15\\%$ y luego baja $10\\%$: $800 \\times 1.15 \\times 0.90 = \\$828$.",
      "moreExamples": [
        {
          "title": "Regla de tres compuesta (obreros, días y horas)",
          "problem": "$4$ impresoras imprimen $600$ hojas en $3$ minutos. ¿Cuántas hojas imprimen $6$ impresoras en $5$ minutos?",
          "steps": [
            "Ambas magnitudes (impresoras y minutos) son directamente proporcionales al número de hojas.",
            "Multiplicamos razones: $x = 600 \\cdot \\frac{6}{4} \\cdot \\frac{5}{3} = 600 \\cdot \\frac{30}{12} = 1500$."
          ],
          "result": "$1500$ hojas"
        },
        {
          "title": "Precio original antes de IVA ($16\\%$)",
          "problem": "Si un producto cuesta $\\$580$ con $16\\%$ de IVA incluido, ¿cuál era el precio base?",
          "steps": [
            "El precio final satisface $P_{\\text{base}} \\cdot 1.16 = 580$.",
            "Despejamos dividiendo entre el factor: $P_{\\text{base}} = \\frac{580}{1.16} = 500$."
          ],
          "result": "$\\$500$"
        }
      ],
      "tags": [
        "aritmetica",
        "porcentajes",
        "proporciones"
      ]
    }
  ],
  "examples": [
    {
      "title": "Simplificación de fracción compleja paso a paso",
      "problem": "Efectúa y simplifica a su mínima expresión: $$\\frac{\\frac{5}{6} - \\frac{1}{4}}{\\frac{7}{12}}$$",
      "steps": [
        {
          "title": "Resolver la resta del numerador usando el MCM(6, 4) = 12",
          "math": "\\frac{5}{6} - \\frac{1}{4} = \\frac{5 \\cdot 2 - 1 \\cdot 3}{12} = \\frac{10 - 3}{12} = \\frac{7}{12}",
          "reason": "Convertimos ambas fracciones a doceavos antes de restar los numeradores."
        },
        {
          "title": "Aplicar cociente de fracciones (extremos y medios)",
          "math": "\\frac{\\frac{7}{12}}{\\frac{7}{12}} = \\frac{7 \\cdot 12}{12 \\cdot 7} = 1",
          "reason": "Toda cantidad no nula dividida entre sí misma es igual a la unidad."
        }
      ],
      "simple": "Primero igualamos la resta de arriba a doceavos ($\\frac{10}{12} - \\frac{3}{12} = \\frac{7}{12}$); como abajo también dice exactamente $\\frac{7}{12}$, cualquier número dividido entre sí mismo siempre vale $1$.",
      "alternativeMethods": [
        {
          "methodId": "mcm-denominadores",
          "badge": "Método 2 · Cancelación instantánea con MCM = 12",
          "title": "Multiplicar numerador y denominador completos por 12",
          "when": "Más rápido cuando todos los denominadores pequeños dividen a 12.",
          "steps": [
            "Multiplica arriba y abajo por $12$: $\\frac{12(\\frac{5}{6} - \\frac{1}{4})}{12(\\frac{7}{12})}$.",
            "Simplifica cada producto: $\\frac{10 - 3}{7} = \\frac{7}{7}$.",
            "Divide $7 \\div 7 = 1$."
          ],
          "result": "$1$",
          "simple": "Te ahorras hacer extremos y medios; multiplicando todo por $12$ queda $\\frac{10 - 3}{7} = \\frac{7}{7} = 1$."
        }
      ],
      "methodId": "mcm-denominadores"
    },
    {
      "title": "Proporcionalidad inversa aplicada",
      "problem": "Si $6$ técnicos tardan $10$ días en completar un montaje a ritmo constante, ¿cuántos días tardarán $4$ técnicos al mismo ritmo?",
      "steps": [
        {
          "title": "Identificar la constante de proporcionalidad inversa k = x · y",
          "math": "k = 6 \\cdot 10 = 60\\text{ días-técnico}",
          "reason": "A menor número de técnicos, mayor tiempo requerido; el producto total de trabajo se mantiene constante."
        },
        {
          "title": "Despejar el tiempo para 4 técnicos",
          "math": "4 \\cdot d = 60 \\implies d = \\frac{60}{4} = 15\\text{ días}",
          "reason": "Dividimos la carga constante entre los 4 técnicos."
        }
      ],
      "graphPayload": {
        "kind": "function",
        "expr": "60/x",
        "tangentX": 4
      },
      "simple": "Como menos técnicos trabajando juntos tardan más días, el producto (técnicos × días) siempre debe dar la misma carga de trabajo total ($60$).",
      "alternativeMethods": [
        {
          "methodId": "proporciones-unidad",
          "badge": "Método 2 · Reducción a la unidad (1 técnico)",
          "title": "Calcular cuánto tardaría 1 solo técnico y repartir entre 4",
          "when": "Muy intuitivo si prefieres razonarlo sin ecuaciones de proporcionalidad.",
          "steps": [
            "Un solo técnico haría todo el montaje en $6 \\times 10 = 60$ días.",
            "Repartiendo ese trabajo entre $4$ técnicos por igual: $60 \\div 4 = 15$ días."
          ],
          "result": "$15$ días",
          "simple": "Primero pasas a un solo trabajador (multiplicas) y luego repartes entre los 4 técnicos (divides)."
        }
      ],
      "methodId": "limpiar-complejas-mcm"
    },
    {
      "title": "Regla de tres compuesta: análisis de razones directas e inversas",
      "problem": "En un laboratorio, $5$ impresoras 3D producen $150$ piezas en $6$ horas. ¿Cuántas horas requerirán $3$ impresoras del mismo tipo para producir $180$ piezas?",
      "steps": [
        {
          "title": "Determinar la tasa unitaria de producción por impresora y hora",
          "math": "r = \\frac{150}{5 \\cdot 6} = \\frac{150}{30} = 5\\;\\frac{\\text{piezas}}{\\text{impresora}\\cdot\\text{hora}}",
          "reason": "La cantidad de piezas crece de forma directamente proporcional tanto al número de impresoras como al tiempo."
        },
        {
          "title": "Plantear la ecuación de variación conjunta P = r · n · t y despejar t",
          "math": "180 = 5 \\cdot 3 \\cdot t \\implies 15t = 180 \\implies t = \\frac{180}{15} = 12\\text{ horas}",
          "reason": "Comprobamos con razones equivalentes: menos impresoras (3/5) invierten el tiempo y más piezas (180/150) lo aumentan: t = 6 · (5/3) · (180/150) = 12 h."
        }
      ],
      "graphPayload": {
        "kind": "function",
        "expr": "180/(5*x)",
        "tangentX": 3
      },
      "simple": "Primero ves cuántas piezas produce $1$ sola impresora en $1$ hora ($5$ piezas/h); entonces $3$ impresoras producen $15$ piezas por hora, así que para $180$ piezas necesitan $180 \\div 15 = 12$ horas.",
      "alternativeMethods": [
        {
          "methodId": "proporciones-unidad",
          "badge": "Método 2 · Escalamiento proporcional en 2 pasos",
          "title": "Ajustar primero el cambio de impresoras y luego el cambio de piezas",
          "when": "Ideal para resolver regla de tres compuesta mentalmente sin fórmulas.",
          "steps": [
            "Para las mismas $150$ piezas, bajar de $5$ a $3$ impresoras (inversa) multiplica el tiempo por $\\frac{5}{3}$: $6 \\cdot \\frac{5}{3} = 10\\text{ h}$.",
            "Subir la producción de $150$ a $180$ piezas (directa) multiplica el tiempo por $\\frac{180}{150} = \\frac{6}{5}$: $10 \\cdot \\frac{6}{5} = 12\\text{ horas}$."
          ],
          "result": "$12$ horas",
          "simple": "Primero calculas cuánto tardan 3 impresoras en hacer las 150 piezas ($10$ h) y luego ajustas proporcionalmente a 180 piezas ($12$ h)."
        }
      ],
      "methodId": "proporciones-unidad"
    }
  ],
  "commonMistakes": [
    {
      "title": "Sumar numeradores y denominadores directamente",
      "wrong": "$\\frac{1}{2} + \\frac{1}{3} = \\frac{1 + 1}{2 + 3} = \\frac{2}{5}$",
      "right": "$\\frac{1}{2} + \\frac{1}{3} = \\frac{3 + 2}{6} = \\frac{5}{6}$",
      "advice": "Los denominadores indican el tamaño de las partes; nunca se suman entre sí. Primero obtén el denominador común.",
      "simple": "Imagina media pizza más un tercio de pizza: jamás te da dos quintos de pizza; siempre iguala el tamaño de las rebanadas primero.",
      "methodId": "mcm-denominadores"
    }
  ],
  "exercises": [
    {
      "id": "arit-2-ex1",
      "level": "basico",
      "statement": "Calcula y simplifica la suma de fracciones: $\\frac{3}{4} + \\frac{5}{6}$",
      "answer": "19/12",
      "alternatives": [
        "19/12",
        "1.5833"
      ],
      "placeholder": "Ej: 19/12",
      "whyCorrect": "El denominador común es $\\text{MCM}(4,6) = 12$, por lo que $\\frac{9}{12} + \\frac{10}{12} = \\frac{19}{12}$.",
      "reviewTip": "Calcula el $\\text{MCM}(4, 6) = 12$ y amplifica cada fracción antes de sumar los numeradores.",
      "hints": [
        "Busca el Mínimo Común Múltiplo de los denominadores $4$ y $6$.",
        "El $\\text{MCM}(4, 6) = 12$. Convierte ambas fracciones a doceavos: $\\frac{3}{4} = \\frac{9}{12}$ y $\\frac{5}{6} = \\frac{10}{12}$.",
        "Suma los numeradores sobre el denominador $12$."
      ],
      "solutionSteps": [
        "$\\text{MCM}(4, 6) = 12$.",
        "$\\frac{3}{4} + \\frac{5}{6} = \\frac{9 + 10}{12} = \\frac{19}{12}$."
      ],
      "methodId": "mcm-denominadores",
      "hintsByMethod": {
        "mcm-denominadores": [
          "Busca el Mínimo Común Múltiplo de los denominadores $4$ y $6$.",
          "El $\\text{MCM}(4, 6) = 12$. Convierte ambas fracciones a doceavos: $\\frac{3}{4} = \\frac{9}{12}$ y $\\frac{5}{6} = \\frac{10}{12}$.",
          "Suma los numeradores sobre el denominador $12$."
        ],
        "limpiar-complejas-mcm": [
          "Usando el enfoque **Limpiar fracciones complejas multiplicando todo por el MCM global**: Calcula un múltiplo común $M$ de TODOS los denominadores chiquitos que aparezcan arriba y abajo.",
          "El $\\text{MCM}(4, 6) = 12$. Convierte ambas fracciones a doceavos: $\\frac{3}{4} = \\frac{9}{12}$ y $\\frac{5}{6} = \\frac{10}{12}$.",
          "Suma los numeradores sobre el denominador $12$."
        ],
        "regla-tres-compuesta-porcentaje": [
          "Enfoque alternativo (**Porcentajes por factor**): Traduce cada cambio porcentual a su factor: $+p\\% \\to (1 + 0.01p)$ y $-p\\% \\to (1 - 0.01p)$.",
          "El $\\text{MCM}(4, 6) = 12$. Convierte ambas fracciones a doceavos: $\\frac{3}{4} = \\frac{9}{12}$ y $\\frac{5}{6} = \\frac{10}{12}$.",
          "Suma los numeradores sobre el denominador $12$."
        ]
      }
    },
    {
      "id": "arit-2-ex2",
      "level": "intermedio",
      "statement": "Halla el Mínimo Común Múltiplo (MCM) de los números $18$, $24$ y $36$.",
      "answer": "72",
      "alternatives": [
        "72"
      ],
      "placeholder": "Escribe el MCM...",
      "whyCorrect": "Con $18 = 2\\cdot 3^2$, $24 = 2^3\\cdot 3$ y $36 = 2^2\\cdot 3^2$, tomando los mayores exponentes obtenemos $2^3 \\cdot 3^2 = 72$.",
      "reviewTip": "Descompón en factores primos ($2$ y $3$) y elige el mayor exponente de cada factor primo.",
      "hints": [
        "Descompón cada número en factores primos: $18 = 2 \\cdot 3^2$, $24 = 2^3 \\cdot 3$, $36 = 2^2 \\cdot 3^2$.",
        "Toma cada factor primo ($2$ y $3$) elevado al mayor exponente que aparece.",
        "Multiplica $2^3 \\cdot 3^2$."
      ],
      "solutionSteps": [
        "Factorización: $18 = 2 \\cdot 3^2$, $24 = 2^3 \\cdot 3$, $36 = 2^2 \\cdot 3^2$.",
        "Mayor potencia de $2$ es $2^3 = 8$; mayor potencia de $3$ es $3^2 = 9$.",
        "$\\text{MCM} = 8 \\cdot 9 = 72$."
      ],
      "methodId": "mcm-denominadores",
      "hintsByMethod": {
        "mcm-denominadores": [
          "Descompón cada número en factores primos: $18 = 2 \\cdot 3^2$, $24 = 2^3 \\cdot 3$, $36 = 2^2 \\cdot 3^2$.",
          "Toma cada factor primo ($2$ y $3$) elevado al mayor exponente que aparece.",
          "Multiplica $2^3 \\cdot 3^2$."
        ],
        "limpiar-complejas-mcm": [
          "Usando el enfoque **Limpiar fracciones complejas multiplicando todo por el MCM global**: Calcula un múltiplo común $M$ de TODOS los denominadores chiquitos que aparezcan arriba y abajo.",
          "Toma cada factor primo ($2$ y $3$) elevado al mayor exponente que aparece.",
          "Multiplica $2^3 \\cdot 3^2$."
        ]
      }
    },
    {
      "id": "arit-2-ex3",
      "level": "avanzado",
      "statement": "Simplifica la fracción compleja: $\\frac{\\frac{2}{3} + \\frac{1}{2}}{\\frac{5}{6} - \\frac{1}{3}}$",
      "answer": "7/3",
      "alternatives": [
        "7/3",
        "2.3333"
      ],
      "placeholder": "Ej: 7/3",
      "whyCorrect": "El numerador vale $\\frac{7}{6}$ y el denominador vale $\\frac{3}{6} = \\frac{1}{2}$; al dividir $\\frac{7/6}{1/2}$ se obtiene $\\frac{14}{6} = \\frac{7}{3}$.",
      "reviewTip": "Calcula por separado la fracción del numerador y la del denominador, y finalmente aplica la regla de extremos y medios.",
      "hints": [
        "Resuelve por separado la suma del numerador y la resta del denominador.",
        "En el numerador: $\\frac{2}{3} + \\frac{1}{2} = \\frac{4 + 3}{6} = \\frac{7}{6}$.",
        "En el denominador: $\\frac{5}{6} - \\frac{2}{6} = \\frac{3}{6} = \\frac{1}{2}$. Luego divide $\\frac{7}{6} \\div \\frac{1}{2}$."
      ],
      "solutionSteps": [
        "Numerador: $\\frac{2}{3} + \\frac{1}{2} = \\frac{7}{6}$.",
        "Denominador: $\\frac{5}{6} - \\frac{1}{3} = \\frac{3}{6} = \\frac{1}{2}$.",
        "Cociente: $\\frac{7/6}{1/2} = \\frac{7}{6} \\cdot \\frac{2}{1} = \\frac{7}{3}$."
      ],
      "methodId": "proporciones-unidad",
      "hintsByMethod": {
        "proporciones-unidad": [
          "Resuelve por separado la suma del numerador y la resta del denominador.",
          "En el numerador: $\\frac{2}{3} + \\frac{1}{2} = \\frac{4 + 3}{6} = \\frac{7}{6}$.",
          "En el denominador: $\\frac{5}{6} - \\frac{2}{6} = \\frac{3}{6} = \\frac{1}{2}$. Luego divide $\\frac{7}{6} \\div \\frac{1}{2}$."
        ],
        "mcm-denominadores": [
          "Usando el enfoque **Mínimo Común Múltiplo para denominadores pequeños o limpios**: Halla el MCM de todos los denominadores.",
          "En el numerador: $\\frac{2}{3} + \\frac{1}{2} = \\frac{4 + 3}{6} = \\frac{7}{6}$.",
          "En el denominador: $\\frac{5}{6} - \\frac{2}{6} = \\frac{3}{6} = \\frac{1}{2}$. Luego divide $\\frac{7}{6} \\div \\frac{1}{2}$."
        ],
        "limpiar-complejas-mcm": [
          "Enfoque alternativo (**Multiplicar por MCM**): Calcula un múltiplo común $M$ de TODOS los denominadores chiquitos que aparezcan arriba y abajo.",
          "En el numerador: $\\frac{2}{3} + \\frac{1}{2} = \\frac{4 + 3}{6} = \\frac{7}{6}$.",
          "En el denominador: $\\frac{5}{6} - \\frac{2}{6} = \\frac{3}{6} = \\frac{1}{2}$. Luego divide $\\frac{7}{6} \\div \\frac{1}{2}$."
        ]
      }
    },
    {
      "id": "arit-2-ex4",
      "level": "basico",
      "statement": "Un carpintero tiene tres listones de madera que miden $48\\text{ cm}$, $72\\text{ cm}$ y $120\\text{ cm}$. Quiere cortarlos en tramos iguales de la mayor longitud posible sin que sobre madera. ¿Cuántos centímetros medirá cada tramo?",
      "answer": "24",
      "alternatives": [
        "24"
      ],
      "placeholder": "Longitud en cm...",
      "whyCorrect": "El máximo común divisor de $48$, $72$ y $120$ es $\\operatorname{MCD}(48, 72, 120) = 2^3 \\cdot 3 = 24\\text{ cm}$.",
      "reviewTip": "Para repartir en trozos máximos exactos sin residuo siempre se busca el Máximo Común Divisor (MCD).",
      "hints": [
        "Descompón $48 = 2^4 \\cdot 3$, $72 = 2^3 \\cdot 3^2$ y $120 = 2^3 \\cdot 3 \\cdot 5$.",
        "Toma los factores primos comunes con el menor exponente.",
        "Multiplica $2^3 \\cdot 3$."
      ],
      "solutionSteps": [
        "Factorización prima: $48 = 2^4 \\cdot 3$, $72 = 2^3 \\cdot 3^2$, $120 = 2^3 \\cdot 3 \\cdot 5$.",
        "Factores comunes de menor potencia: $\\operatorname{MCD} = 2^3 \\cdot 3 = 8 \\cdot 3 = 24\\text{ cm}$."
      ],
      "methodId": "mcm-denominadores",
      "hintsByMethod": {
        "mcm-denominadores": [
          "Descompón $48 = 2^4 \\cdot 3$, $72 = 2^3 \\cdot 3^2$ y $120 = 2^3 \\cdot 3 \\cdot 5$.",
          "Toma los factores primos comunes con el menor exponente.",
          "Multiplica $2^3 \\cdot 3$."
        ],
        "limpiar-complejas-mcm": [
          "Usando el enfoque **Limpiar fracciones complejas multiplicando todo por el MCM global**: Calcula un múltiplo común $M$ de TODOS los denominadores chiquitos que aparezcan arriba y abajo.",
          "Toma los factores primos comunes con el menor exponente.",
          "Multiplica $2^3 \\cdot 3$."
        ],
        "proporciones-unidad": [
          "Enfoque alternativo (**Proporciones**): Compara cada magnitud conocida con la incógnita: ¿al aumentar una, la otra aumenta (directa) o disminuye (inversa)?",
          "Toma los factores primos comunes con el menor exponente.",
          "Multiplica $2^3 \\cdot 3$."
        ]
      }
    },
    {
      "id": "arit-2-ex5",
      "level": "intermedio",
      "statement": "En un taller eléctrico, tres bombas se activan juntas a las 8:00 a.m. Trabajan en ciclos periódicos de $12$, $15$ y $20$ minutos respectivamente. ¿Cuántos minutos deben pasar para que vuelvan a coincidir encendiéndose al mismo tiempo?",
      "answer": "60",
      "alternatives": [
        "60"
      ],
      "placeholder": "Minutos hasta coincidir...",
      "whyCorrect": "La primera coincidencia futura corresponde al mínimo común múltiplo: $\\operatorname{MCM}(12, 15, 20) = 2^2 \\cdot 3 \\cdot 5 = 60$ minutos.",
      "reviewTip": "Cuando varios eventos periódicos coinciden en el tiempo, calcula el Mínimo Común Múltiplo (MCM).",
      "hints": [
        "Factoriza $12 = 2^2 \\cdot 3$, $15 = 3 \\cdot 5$ y $20 = 2^2 \\cdot 5$.",
        "Incluye todos los factores primos con su mayor exponente.",
        "Multiplica $2^2 \\cdot 3 \\cdot 5$."
      ],
      "solutionSteps": [
        "Descomposición: $12 = 2^2 \\cdot 3$, $15 = 3 \\cdot 5$, $20 = 2^2 \\cdot 5$.",
        "$\\operatorname{MCM}(12, 15, 20) = 2^2 \\cdot 3 \\cdot 5 = 4 \\cdot 15 = 60$ minutos."
      ],
      "methodId": "limpiar-complejas-mcm",
      "hintsByMethod": {
        "limpiar-complejas-mcm": [
          "Factoriza $12 = 2^2 \\cdot 3$, $15 = 3 \\cdot 5$ y $20 = 2^2 \\cdot 5$.",
          "Incluye todos los factores primos con su mayor exponente.",
          "Multiplica $2^2 \\cdot 3 \\cdot 5$."
        ],
        "mcm-denominadores": [
          "Usando el enfoque **Mínimo Común Múltiplo para denominadores pequeños o limpios**: Halla el MCM de todos los denominadores.",
          "Incluye todos los factores primos con su mayor exponente.",
          "Multiplica $2^2 \\cdot 3 \\cdot 5$."
        ],
        "arbol-primos-vs-division": [
          "Enfoque alternativo (**Árbol vs. división sucesiva**): Parte el número en dos factores evidentes (árbol) o divide entre el menor primo posible (columna).",
          "Incluye todos los factores primos con su mayor exponente.",
          "Multiplica $2^2 \\cdot 3 \\cdot 5$."
        ]
      }
    },
    {
      "id": "arit-2-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Calcula y simplifica a fracción irreducible: $$\\frac{3}{4} + \\frac{5}{6} - \\frac{1}{3}$$",
      "answer": "5/4",
      "alternatives": [
        "5/4",
        "1.25",
        "\\frac{5}{4}"
      ],
      "placeholder": "Fracción irreducible (ej. a/b)...",
      "whyCorrect": "Con denominador común $\\operatorname{MCM}(4, 6, 3) = 12$ obtenemos $\\frac{9 + 10 - 4}{12} = \\frac{15}{12}$, que al dividir entre $3$ simplifica a $\\frac{5}{4}$.",
      "reviewTip": "Halla primero el $\\operatorname{MCM}$ de los denominadores ($12$), transforma las tres fracciones y simplifica el resultado final dividiendo numerador y denominador por su $\\operatorname{MCD}$.",
      "hints": [
        "Calcula el Mínimo Común Múltiplo de los denominadores $4$, $6$ y $3$, que es $12$.",
        "Convierte cada fracción a doceavos: $\\frac{3}{4} = \\frac{9}{12}$, $\\frac{5}{6} = \\frac{10}{12}$ y $\\frac{1}{3} = \\frac{4}{12}$.",
        "Opera los numeradores $9 + 10 - 4 = 15$ y simplifica $\\frac{15}{12}$ dividiendo arriba y abajo entre $3$."
      ],
      "solutionSteps": [
        "Hallamos el denominador común: $\\operatorname{MCM}(4, 6, 3) = 12$.",
        "Reescribimos con fracciones equivalentes: $\\frac{9}{12} + \\frac{10}{12} - \\frac{4}{12} = \\frac{9 + 10 - 4}{12} = \\frac{15}{12}$.",
        "Simplificamos dividiendo entre $\\operatorname{MCD}(15, 12) = 3$: $\\frac{15 \\div 3}{12 \\div 3} = \\frac{5}{4}$."
      ],
      "methodId": "mcm-denominadores",
      "hintsByMethod": {
        "mcm-denominadores": [
          "Calcula el Mínimo Común Múltiplo de los denominadores $4$, $6$ y $3$, que es $12$.",
          "Convierte cada fracción a doceavos: $\\frac{3}{4} = \\frac{9}{12}$, $\\frac{5}{6} = \\frac{10}{12}$ y $\\frac{1}{3} = \\frac{4}{12}$.",
          "Opera los numeradores $9 + 10 - 4 = 15$ y simplifica $\\frac{15}{12}$ dividiendo arriba y abajo entre $3$."
        ],
        "fracciones-cruzado-mixta": [
          "Agrupa primero $\\frac{5}{6} - \\frac{1}{3} = \\frac{5}{6} - \\frac{2}{6} = \\frac{3}{6} = \\frac{1}{2}$.",
          "Ahora suma en cruz $\\frac{3}{4} + \\frac{1}{2} = \\frac{3 \\cdot 2 + 4 \\cdot 1}{4 \\cdot 2} = \\frac{10}{8}$.",
          "Simplifica $\\frac{10}{8}$ dividiendo entre $2$ para obtener $\\frac{5}{4}$."
        ]
      }
    },
    {
      "id": "arit-2-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Calcula el valor exacto: $$\\operatorname{MCD}(84, 126) + \\operatorname{MCM}(12, 15)$$",
      "answer": "102",
      "alternatives": [
        "102"
      ],
      "placeholder": "Resultado entero...",
      "whyCorrect": "De $84 = 2^2 \\cdot 3 \\cdot 7$ y $126 = 2 \\cdot 3^2 \\cdot 7$ resulta $\\operatorname{MCD}(84, 126) = 42$; de $12 = 2^2 \\cdot 3$ y $15 = 3 \\cdot 5$ resulta $\\operatorname{MCM}(12, 15) = 60$, sumando $42 + 60 = 102$.",
      "reviewTip": "Para el $\\operatorname{MCD}$ toma solo factores primos comunes con el menor exponente; para el $\\operatorname{MCM}$ toma todos los factores primos con el mayor exponente.",
      "hints": [
        "Descompón en factores primos: $84 = 2^2 \\cdot 3 \\cdot 7$ y $126 = 2 \\cdot 3^2 \\cdot 7$.",
        "Extrae los factores comunes con menor exponente para hallar $\\operatorname{MCD}(84, 126) = 2 \\cdot 3 \\cdot 7 = 42$.",
        "Descompón $12 = 2^2 \\cdot 3$ y $15 = 3 \\cdot 5$ para obtener $\\operatorname{MCM}(12, 15) = 2^2 \\cdot 3 \\cdot 5 = 60$, y suma $42 + 60$."
      ],
      "solutionSteps": [
        "Factorización prima para el $\\operatorname{MCD}$: $84 = 2^2 \\cdot 3 \\cdot 7$ y $126 = 2 \\cdot 3^2 \\cdot 7$, luego $\\operatorname{MCD}(84, 126) = 2 \\cdot 3 \\cdot 7 = 42$.",
        "Factorización prima para el $\\operatorname{MCM}$: $12 = 2^2 \\cdot 3$ y $15 = 3 \\cdot 5$, luego $\\operatorname{MCM}(12, 15) = 2^2 \\cdot 3 \\cdot 5 = 60$.",
        "Suma final: $\\operatorname{MCD}(84, 126) + \\operatorname{MCM}(12, 15) = 42 + 60 = 102$."
      ],
      "methodId": "arbol-primos-vs-division",
      "hintsByMethod": {
        "arbol-primos-vs-division": [
          "Descompón en factores primos: $84 = 2^2 \\cdot 3 \\cdot 7$ y $126 = 2 \\cdot 3^2 \\cdot 7$.",
          "Extrae los factores comunes con menor exponente para hallar $\\operatorname{MCD}(84, 126) = 2 \\cdot 3 \\cdot 7 = 42$.",
          "Descompón $12 = 2^2 \\cdot 3$ y $15 = 3 \\cdot 5$ para obtener $\\operatorname{MCM}(12, 15) = 2^2 \\cdot 3 \\cdot 5 = 60$, y suma $42 + 60$."
        ],
        "mcm-denominadores": [
          "Usa el algoritmo de Euclides para el $\\operatorname{MCD}$: $126 = 1 \\cdot 84 + 42$ y $84 = 2 \\cdot 42 + 0$, así $\\operatorname{MCD}(84, 126) = 42$.",
          "Halla el $\\operatorname{MCM}(12, 15) = \\frac{12 \\cdot 15}{\\operatorname{MCD}(12, 15)} = \\frac{180}{3} = 60$.",
          "Suma ambos resultados: $42 + 60 = 102$."
        ]
      }
    },
    {
      "id": "arit-2-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Simplifica la fracción compleja: $$\\frac{\\frac{5}{6} - \\frac{1}{4}}{\\frac{1}{3} + \\frac{1}{12}}$$",
      "answer": "7/5",
      "alternatives": [
        "7/5",
        "1.4",
        "\\frac{7}{5}"
      ],
      "placeholder": "Fracción simplificada (ej. a/b)...",
      "whyCorrect": "Al multiplicar numerador y denominador por el $\\operatorname{MCM}$ global $12$ se obtiene $\\frac{10 - 3}{4 + 1} = \\frac{7}{5}$.",
      "reviewTip": "Multiplica todos los términos de arriba y abajo por el mismo $\\operatorname{MCM}(6, 4, 3, 12) = 12$ para eliminar todas las fracciones internas en un solo paso.",
      "hints": [
        "Identifica el $\\operatorname{MCM}$ de todos los denominadores internos ($6, 4, 3, 12$), que es $12$.",
        "Multiplica el numerador por $12$: $12\\left(\\frac{5}{6} - \\frac{1}{4}\\right) = 10 - 3 = 7$.",
        "Multiplica el denominador por $12$: $12\\left(\\frac{1}{3} + \\frac{1}{12}\\right) = 4 + 1 = 5$, y forma el cociente."
      ],
      "solutionSteps": [
        "Hallamos el $\\operatorname{MCM}$ global de los denominadores $6, 4, 3$ y $12$: $\\operatorname{MCM} = 12$.",
        "Multiplicamos numerador y denominador por $12$: $$\\frac{12\\left(\\frac{5}{6} - \\frac{1}{4}\\right)}{12\\left(\\frac{1}{3} + \\frac{1}{12}\\right)} = \\frac{10 - 3}{4 + 1}$$",
        "Simplificamos numerador y denominador: $\\frac{7}{5}$."
      ],
      "methodId": "limpiar-complejas-mcm",
      "hintsByMethod": {
        "limpiar-complejas-mcm": [
          "Identifica el $\\operatorname{MCM}$ de todos los denominadores internos ($6, 4, 3, 12$), que es $12$.",
          "Multiplica el numerador por $12$: $12\\left(\\frac{5}{6} - \\frac{1}{4}\\right) = 10 - 3 = 7$.",
          "Multiplica el denominador por $12$: $12\\left(\\frac{1}{3} + \\frac{1}{12}\\right) = 4 + 1 = 5$, y forma el cociente."
        ],
        "mcm-denominadores": [
          "Opera primero el numerador con denominador $12$: $\\frac{5}{6} - \\frac{1}{4} = \\frac{10 - 3}{12} = \\frac{7}{12}$.",
          "Opera el denominador con denominador $12$: $\\frac{1}{3} + \\frac{1}{12} = \\frac{4 + 1}{12} = \\frac{5}{12}$.",
          "Divide las dos fracciones: $\\frac{7/12}{5/12} = \\frac{7}{12} \\cdot \\frac{12}{5} = \\frac{7}{5}$."
        ]
      }
    },
    {
      "id": "arit-2-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "limpiar-complejas-mcm",
      "statement": "Simplifica la fracción continua hasta obtener una fracción irreducible: $$1 + \\cfrac{1}{2 + \\cfrac{1}{3 + \\frac{1}{2}}}$$",
      "answer": "23/16",
      "alternatives": [
        "23/16",
        "1.4375"
      ],
      "placeholder": "Fracción irreducible (ej. 23/16)...",
      "whyCorrect": "De abajo hacia arriba: $3 + \\frac{1}{2} = \\frac{7}{2}$, su inverso es $\\frac{2}{7}$; luego $2 + \\frac{2}{7} = \\frac{16}{7}$, cuyo inverso es $\\frac{7}{16}$; finalmente $1 + \\frac{7}{16} = \\frac{23}{16}$.",
      "reviewTip": "En fracciones continuas reduce siempre desde el nivel más profundo hacia afuera invirtiendo cada cociente $\\frac{1}{a/b} = \\frac{b}{a}$.",
      "hints": [
        "Comienza por la suma del nivel más bajo: $3 + \\frac{1}{2} = \\frac{7}{2}$.",
        "Invierte ese resultado y suma $2$: $2 + \\frac{1}{7/2} = 2 + \\frac{2}{7} = \\frac{16}{7}$.",
        "Invierte nuevamente y suma $1$: $1 + \\frac{7}{16}$."
      ],
      "solutionSteps": [
        "Reducimos el denominador más interno: $3 + \\frac{1}{2} = \\frac{6 + 1}{2} = \\frac{7}{2} \\implies \\frac{1}{3 + 1/2} = \\frac{2}{7}$.",
        "Sustituimos en el nivel intermedio: $2 + \\frac{2}{7} = \\frac{14 + 2}{7} = \\frac{16}{7} \\implies \\frac{1}{16/7} = \\frac{7}{16}$.",
        "Sumamos el entero inicial: $1 + \\frac{7}{16} = \\frac{16 + 7}{16} = \\frac{23}{16}$ ($\\because \\operatorname{MCD}(23, 16) = 1$) $\\implies \\therefore\\; \\frac{23}{16} \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "limpiar-complejas-mcm": [
          "Comienza por la suma del nivel más bajo: $3 + \\frac{1}{2} = \\frac{7}{2}$.",
          "Invierte ese resultado y suma $2$: $2 + \\frac{1}{7/2} = 2 + \\frac{2}{7} = \\frac{16}{7}$.",
          "Invierte nuevamente y suma $1$: $1 + \\frac{7}{16}$."
        ],
        "mcm-denominadores": [
          "Escribe cada nivel como una fracción impropia usando mínimo común denominador: $3 + \\frac{1}{2} = \\frac{7}{2}$.",
          "Aplica la división de fracciones: $\\frac{1}{7/2} = \\frac{2}{7}$, luego $2 + \\frac{2}{7} = \\frac{16}{7}$.",
          "Finaliza con $1 + \\frac{7}{16} = \\frac{23}{16}$ y verifica que es irreducible."
        ]
      }
    },
    {
      "id": "arit-2-ex10",
      "level": "avanzado",
      "style": "aplicado",
      "methodId": "regla-tres-compuesta-porcentaje",
      "statement": "En una planta industrial, $8$ máquinas idénticas trabajando $6\\text{ horas}$ diarias fabrican $480$ piezas en $5\\text{ días}$. ¿Cuántas horas diarias deben trabajar $10$ máquinas iguales durante $4\\text{ días}$ para fabricar $600$ piezas? (Escribe la fracción exacta o decimal).",
      "answer": "15/2",
      "alternatives": [
        "15/2",
        "7.5"
      ],
      "placeholder": "Horas diarias (ej. 15/2 o 7.5)...",
      "whyCorrect": "Cada máquina produce $\\frac{480}{8 \\cdot 6 \\cdot 5} = 2$ piezas por hora. Para $600$ piezas se requieren $300$ horas-máquina; repartidas entre $10$ máquinas y $4$ días dan $h = \\frac{300}{40} = \\frac{15}{2} = 7.5$ horas diarias.",
      "reviewTip": "En regla de tres compuesta identifica la tasa unitaria constante (piezas por máquina-hora) o clasifica cada magnitud como directa o inversamente proporcional.",
      "hints": [
        "Calcula el total de horas-máquina del primer escenario: $8 \\times 6 \\times 5 = 240$ horas-máquina para $480$ piezas.",
        "Halla la tasa unitaria: cada máquina produce $\\frac{480}{240} = 2$ piezas por hora.",
        "Para $600$ piezas se necesitan $\\frac{600}{2} = 300$ horas-máquina, así que resuelve $10 \\cdot 4 \\cdot h = 300$."
      ],
      "solutionSteps": [
        "Determinamos la tasa de producción por máquina-hora: $r = \\frac{480}{8 \\cdot 6 \\cdot 5} = \\frac{480}{240} = 2\\text{ piezas/(máq}\\cdot\\text{h)}$.",
        "Planteamos la igualdad de producción en el segundo escenario ($h > 0$): $10 \\cdot 4 \\cdot h \\cdot 2 = 600 \\iff 80h = 600$.",
        "Despejamos y simplificamos: $h = \\frac{600}{80} = \\frac{15}{2} = 7.5\\text{ h/día}$ ($\\because 10 \\cdot 4 \\cdot 7.5 \\cdot 2 = 600$) $\\implies \\therefore\\; h = \\frac{15}{2} \\;\\blacksquare$"
      ],
      "hintsByMethod": {
        "regla-tres-compuesta-porcentaje": [
          "Relaciona $h$ con cada magnitud: más piezas $\\implies$ más horas (directa); más máquinas o más días $\\implies$ menos horas (inversa).",
          "Plantea $h = 6 \\cdot \\frac{600}{480} \\cdot \\frac{8}{10} \\cdot \\frac{5}{4}$.",
          "Simplifica los factores: $6 \\cdot \\frac{5}{4} \\cdot \\frac{4}{5} \\cdot \\frac{5}{4} = \\frac{15}{2}$."
        ],
        "proporciones-unidad": [
          "Calcula el total de horas-máquina del primer escenario: $8 \\times 6 \\times 5 = 240$ horas-máquina para $480$ piezas.",
          "Halla la tasa unitaria: cada máquina produce $\\frac{480}{240} = 2$ piezas por hora.",
          "Para $600$ piezas se necesitan $\\frac{600}{2} = 300$ horas-máquina, así que resuelve $10 \\cdot 4 \\cdot h = 300$."
        ]
      }
    }
  ],
  "quiz": [
    {
      "question": "¿Cuál es el Máximo Común Divisor (MCD) de 48 y 60?",
      "options": [
        "12",
        "6",
        "24",
        "240"
      ],
      "correctIndex": 0,
      "explanation": "$48 = 2^4 \\cdot 3$ y $60 = 2^2 \\cdot 3 \\cdot 5$. Los factores comunes con menor exponente son $2^2 \\cdot 3 = 12$.",
      "methodId": "mcm-denominadores"
    },
    {
      "question": "¿Cuál es el resultado simplificado de $\\frac{3}{5} \\div \\frac{9}{10}$?",
      "options": [
        "$\\frac{2}{3}$",
        "$\\frac{27}{50}$",
        "$\\frac{3}{2}$",
        "$\\frac{6}{5}$"
      ],
      "correctIndex": 0,
      "explanation": "Multiplicando por el recíproco: $\\frac{3}{5} \\cdot \\frac{10}{9} = \\frac{30}{45} = \\frac{2}{3}$.",
      "methodId": "limpiar-complejas-mcm"
    },
    {
      "methodId": "arbol-primos-vs-division",
      "question": "Si $A = 2^3 \\cdot 3^2$ y $B = 2^2 \\cdot 3 \\cdot 5$, ¿cuál es su $\\text{MCM}(A, B)$?",
      "options": [
        "$2^2 \\cdot 3 = 12$",
        "$2^3 \\cdot 3^2 \\cdot 5 = 360$",
        "$2^5 \\cdot 3^3 \\cdot 5$",
        "$2^2 \\cdot 3^2 \\cdot 5 = 180$"
      ],
      "correctIndex": 1,
      "explanation": "El $\\text{MCM}$ toma todos los factores primos (comunes y no comunes) elevados a su mayor exponente: $8 \\cdot 9 \\cdot 5 = 360$."
    },
    {
      "methodId": "fracciones-cruzado-mixta",
      "question": "Al aplicar el método cruzado («la X») en $\\frac{2}{5} + \\frac{1}{3}$, ¿qué fracción irreducible resulta?",
      "options": [
        "$\\frac{7}{15}$",
        "$\\frac{3}{8}$",
        "$\\frac{11}{15}$",
        "$\\frac{13}{15}$"
      ],
      "correctIndex": 2,
      "explanation": "$\\frac{2\\cdot 3 + 5\\cdot 1}{5\\cdot 3} = \\frac{6 + 5}{15} = \\frac{11}{15}$."
    },
    {
      "methodId": "regla-tres-compuesta-porcentaje",
      "question": "Un producto de $\\$400$ aumenta $20\\%$ y luego tiene un descuento del $10\\%$. ¿Cuál es el precio final por factores?",
      "options": [
        "$\\$416$",
        "$\\$440$",
        "$\\$420$",
        "$\\$432$"
      ],
      "correctIndex": 3,
      "explanation": "Multiplicamos factores sucesivos: $400 \\times 1.20 \\times 0.90 = 400 \\times 1.08 = \\$432$."
    }
  ]
});
})(window.MatInteractiva);
