/* ==========================================================================
   MATETIC - Tema Autónomo: Derivadas — Reglas de Derivación: Potencia, Suma/Resta, Producto, Cociente y Regla de la Cadena
   Archivo: js/data/topics/der-2.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('derivadas', {
  "id": "der-2",
  "title": "Reglas de Derivación: Potencia, Suma/Resta, Producto, Cociente y Regla de la Cadena",
  "summary": "Álgebra de derivadas, reescritura de radicales y exponentes negativos, y derivación de funciones compuestas.",
  "graphPreset": "x^3 - 3*x",
  "interactiveGraph": {
    "mode": "derivatives",
    "title": "Explorador de Función Original f(x) y su Función Derivada f'(x)",
    "description": "Observa simultáneamente la curva original f(x) (azul) y su función derivada f'(x) (línea punteada violeta). Comprueba que la ordenada de f'(x₀) coincide exactamente con la pendiente de la recta tangente.",
    "fn": "x^3 - 3*x",
    "x0": 1,
    "h": 0.6,
    "xDomain": [
      -3.5,
      3.5
    ],
    "yDomain": [
      -5,
      6
    ],
    "presets": [
      {
        "label": "Polinomio: x³ - 3x",
        "fn": "x^3 - 3*x",
        "x0": 1,
        "h": 0.6
      },
      {
        "label": "Cociente: (2x)/(x² + 1)",
        "fn": "(2*x)/(x^2 + 1)",
        "x0": 0.5,
        "h": 0.5
      },
      {
        "label": "Compuesta: (x² - 1)²",
        "fn": "(x^2 - 1)^2",
        "x0": 1.2,
        "h": 0.4
      }
    ]
  },
  "demoAnimations": [
    "der-construccion-fprima",
    "der-secante-tangente"
  ],
  "theory": {
    "intro": [
      "Calcular derivadas aplicando cada vez el límite del cociente incremental sería sumamente largo para funciones complejas. Afortunadamente, al demostrar dicho límite para las operaciones algebraicas generales se obtienen las **Reglas de Derivación**, que permiten derivar cualquier combinación de funciones de manera directa y sistemática.",
      "Junto con las reglas de linealidad, producto y cociente, estudiaremos aquí la **Regla de la Cadena**, la herramienta central para derivar funciones compuestas del tipo $y = f(g(x))$."
    ],
    "prerequisites": [
      "Leyes de los exponentes para reescribir raíces y fracciones antes de derivar: $\\frac{1}{x^n} = x^{-n}$ y $\\sqrt[m]{x^n} = x^{n/m}$.",
      "Identificación de funciones compuestas: distinguir claramente la función exterior $f(u)$ y la función interior $u = g(x)$."
    ],
    "detailedExplanation": [
      "**1. Reescritura algebraica previa:** Antes de aplicar la regla del cociente o de la potencia, verifica si puedes reescribir la expresión como potencia simple. Por ejemplo, para derivar $f(x) = \\frac{5}{x^3} + \\sqrt{x}$, es mucho más rápido reescribirla como $f(x) = 5x^{-3} + x^{1/2}$ y aplicar la regla de la potencia: $f'(x) = -15x^{-4} + \\frac{1}{2}x^{-1/2} = -\\frac{15}{x^4} + \\frac{1}{2\\sqrt{x}}$.",
      "**2. ¿Por qué la derivada de un producto NO es el producto de las derivadas?** Si imaginas un rectángulo de lados variables $u(x)$ y $v(x)$, su área es $A = u \\cdot v$. Cuando $x$ aumenta ligeramente, el área crece por dos franjas: una de área $du \\cdot v$ y otra de área $u \\cdot dv$. Por ello, $(u \\cdot v)' = u'v + uv'$.",
      "**3. La Regla de la Cadena (de afuera hacia adentro):** Si $y$ depende de $u$ y a su vez $u$ depende de $x$, la razón de cambio se multiplica en cadena: $\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}$. En la práctica, derivas la operación exterior manteniendo intacto el argumento interior $g(x)$, y multiplicas el resultado por la derivada $g'(x)$ de dicho argumento interior."
    ],
    "concepts": [
      {
        "title": "1. Regla de la Constante, Potencia y Suma/Resta",
        "body": "- **Constante:** $\\frac{d}{dx}(c) = 0$.\n- **Potencia Real:** Para todo $n \\in \\mathbb{R}$, $\\frac{d}{dx}(x^n) = n \\cdot x^{n-1}$.\n- **Linealidad (Suma y Resta):** $\\frac{d}{dx}[a\\,f(x) \\pm b\\,g(x)] = a\\,f'(x) \\pm b\\,g'(x)$.",
        "simple": "Constantes solas desaparecen ($0$); para $x^n$ el exponente baja multiplicando adelante y arriba se le resta $1$."
      },
      {
        "title": "2. Regla del Producto",
        "body": "La derivada del producto de dos funciones derivables $u(x)$ y $v(x)$ es: $$\\frac{d}{dx}[u(x) \\cdot v(x)] = u'(x) \\cdot v(x) + u(x) \\cdot v'(x)$$ En palabras: *\"la derivada de la primera por la segunda sin derivar, más la primera sin derivar por la derivada de la segunda\"*.",
        "simple": "En producto $(u\\cdot v)'$, cada uno tiene su turno de ser derivado mientras el otro mira sin cambiar, y los sumas: $u'v + uv'$."
      },
      {
        "title": "3. Regla del Cociente",
        "body": "Si $v(x) \\neq 0$, la derivada del cociente $\\frac{u(x)}{v(x)}$ es: $$\\frac{d}{dx}\\left[\\frac{u(x)}{v(x)}\\right] = \\frac{u'(x) \\cdot v(x) - u(x) \\cdot v'(x)}{[v(x)]^2}$$ Nota que el signo negativo precede al término $u \\cdot v'$, por lo que el orden en el numerador es estricto.",
        "simple": "En cociente, empiezas derivando el de arriba ($u'v - uv'$) y todo se divide entre el cuadrado del denominador ($v^2$)."
      },
      {
        "title": "4. Regla de la Cadena y Regla General de las Potencias",
        "body": "Para la función compuesta $h(x) = f(g(x))$: $$h'(x) = f'(g(x)) \\cdot g'(x)$$ En particular, si $y = [u(x)]^n$, entonces: $$y' = n \\cdot [u(x)]^{n-1} \\cdot u'(x)$$",
        "simple": "Si hay algo más complejo que una sola $x$ elevado a potencia (o dentro de una raíz), multiplicas afuera por la derivada interna $g'(x)$."
      }
    ],
    "theorems": [
      {
        "badge": "Reglas Básicas",
        "title": "Linealidad, Regla del Producto y Regla del Cociente",
        "hypothesis": "Sean $u$ y $v$ derivables en $x$, y $a, b \\in \\mathbb{R}$ constantes. Para la regla del cociente se exige además $v(x) \\neq 0$.",
        "statement": "$(a u + b v)' = a u' + b v'$, $(u v)' = u'v + uv'$ y $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$.",
        "proofSteps": [
          "Linealidad: $\\frac{[a u(x+h)+b v(x+h)] - [a u(x)+b v(x)]}{h} = a\\frac{u(x+h)-u(x)}{h} + b\\frac{v(x+h)-v(x)}{h} \\xrightarrow{h\\to 0} a u'(x) + b v'(x)$.",
          "Producto: sumamos y restamos $u(x)v(x+h)$ en el numerador: $\\frac{u(x+h)v(x+h)-u(x)v(x)}{h} = \\frac{u(x+h)-u(x)}{h}v(x+h) + u(x)\\frac{v(x+h)-v(x)}{h}$. Como $v$ es derivable en $x$, es continua en $x$, luego $\\lim_{h\\to 0} v(x+h) = v(x)$ y el límite total es $u'(x)v(x) + u(x)v'(x)$.",
          "Cociente: primero para $1/v(x)$ ($v(x)\\neq 0$ implica $v(x+h)\\neq 0$ cerca de $h=0$): $\\frac{\\frac{1}{v(x+h)}-\\frac{1}{v(x)}}{h} = -\\frac{v(x+h)-v(x)}{h} \\cdot \\frac{1}{v(x)v(x+h)} \\xrightarrow{h\\to 0} -\\frac{v'(x)}{[v(x)]^2}$. Aplicando luego la regla del producto a $u \\cdot \\frac{1}{v}$ resulta $\\frac{u'v - uv'}{v^2}$. $\\blacksquare$"
        ],
        "simple": "Al multiplicar $(u+\\Delta u)(v+\\Delta v)$, los incrementos pequeños generan exactamente los dos términos cruzados $u'v + uv'$, mientras $\\Delta u\\cdot\\Delta v$ se desvanece a cero."
      },
      {
        "badge": "Teorema Central",
        "title": "Regla de la Cadena",
        "hypothesis": "Sea $g$ derivable en $x$ y sea $f$ derivable en $u = g(x)$.",
        "statement": "La función compuesta $F(x) = f(g(x))$ es derivable en $x$ y su derivada cumple $F'(x) = f'(g(x)) \\cdot g'(x)$.",
        "proofSteps": [
          "Definimos la función auxiliar de error $\\varepsilon(k) = \\frac{f(u+k) - f(u)}{k} - f'(u)$ para $k \\neq 0$ y $\\varepsilon(0) = 0$. Como $f$ es derivable en $u$, $\\lim_{k\\to 0}\\varepsilon(k) = 0$, luego $\\varepsilon$ es continua en $0$.",
          "Para todo $k$, incluso $k = 0$, se verifica exactamente $f(u+k) - f(u) = [f'(u) + \\varepsilon(k)] \\cdot k$.",
          "Tomando $k = g(x+h) - g(x)$ (donde $\\lim_{h\\to 0} k = 0$ por continuidad de $g$) y dividiendo por $h \\neq 0$: $\\frac{f(g(x+h)) - f(g(x))}{h} = [f'(g(x)) + \\varepsilon(k)] \\cdot \\frac{g(x+h) - g(x)}{h}$.",
          "Al tomar $h \\to 0$, $k \\to 0$, por continuidad $\\varepsilon(k) \\to 0$ y obtenemos $f'(g(x)) \\cdot g'(x)$. $\\blacksquare$"
        ],
        "note": "El uso de $\\varepsilon(k)$ evita la división errónea entre $g(x+h)-g(x)$ cuando $g$ oscila alrededor de $x$.",
        "simple": "La tasa de cambio total de una función compuesta es simplemente el producto de dos escalas: cuánto cambia la caja exterior por cada unidad de $u$, multiplicado por qué tan rápido cambia $u$ con $x$."
      }
    ],
    "formulas": [
      {
        "label": "Producto y Cociente",
        "expr": "(u \\cdot v)' = u'v + uv' \\quad ; \\quad \\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}",
        "note": "En el cociente, recuerda agrupar con paréntesis el término u·v' para distribuir el signo menos.",
        "simple": "Producto: deriva el primero por el segundo sin tocar + el primero sin tocar por la derivada del segundo. Cociente: resta (en vez de suma) dividida entre el de abajo al cuadrado."
      },
      {
        "label": "Regla de la Cadena (Notación de Lagrange y de Leibniz)",
        "expr": "\\frac{d}{dx}[f(g(x))] = f'(g(x)) \\cdot g'(x) \\quad ; \\quad \\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}",
        "note": "Si hay tres niveles f(g(h(x))), se encadenan tres factores: f'(g(h(x))) · g'(h(x)) · h'(x).",
        "simple": "Deriva de afuera hacia adentro y multiplica las derivadas de todas las capas."
      }
    ],
    "simpleIntro": "Una vez entendiste de dónde sale la derivada con límites, las reglas de derivación son atajos exactos para derivar en segundos potencias, sumas, multiplicaciones, divisiones y funciones encadenadas una dentro de otra.",
    "simplePrereqs": "Necesitas pasar raíces y divisiones simples a exponentes ($x^{1/2}, x^{-2}$), además de operar fracciones con cuidado.",
    "detailedSimple": [
      "Muchas fracciones con un solo término abajo o raíces parecen requerir reglas pesadas, pero si antes las reescribes como $a x^n$, aplicas simplemente la regla básica de la potencia en un renglón.",
      "La derivada de una multiplicación o división NO se puede calcular derivando arriba y abajo por separado: requiere combinar cada factor con la derivada de su compañero.",
      "La regla de la cadena es como abrir muñecas rusas: derivas primero la cáscara exterior dejando intacto lo de adentro, y luego multiplicas por la derivada de lo que vive adentro."
    ]
  },
  "methods": [
    {
      "id": "reescribir-potencias",
      "badge": "Forma 1 · Reescribir a axⁿ antes de derivar",
      "title": "Convertir radicales y cocientes simples a potencias fraccionarias/negativas",
      "when": "Siempre que el denominador sea un monomio ($\\frac{6}{x^2}$) o haya raíces simples ($4\\sqrt{x}$).",
      "idea": "Reescribe $\\frac{A}{x^k} = A x^{-k}$ y $\\sqrt[n]{x^m} = x^{m/n}$ antes de derivar; así evitas usar la regla del cociente por completo.",
      "simple": "Arreglar la casa antes de derivar convierte divisiones incómodas en simples potencias donde solo bajas el exponente y le restas $1$.",
      "steps": [
        "Transforma raíces a exponentes fraccionarios y sube denominadores con exponente negativo.",
        "Si es cociente sobre un monomio como $\\frac{x^3+2x}{x}$, divide término a término primero.",
        "Aplica la regla de potencia $n x^{n-1}$ directamente."
      ],
      "miniExample": "$\\frac{4}{\\sqrt{x}} = 4x^{-1/2} \\xrightarrow{d/dx} 4(-\\frac{1}{2})x^{-3/2} = -\\frac{2}{x^{3/2}}$.",
      "moreExamples": [
        {
          "title": "Combinación de raíz y fracción simple",
          "problem": "Deriva $f(x) = 4\\sqrt{x} - \\frac{6}{x^3}$.",
          "steps": [
            "Reescribe como potencias: $f(x) = 4x^{1/2} - 6x^{-3}$.",
            "Aplica la regla de potencia: $f'(x) = 2x^{-1/2} + 18x^{-4} = \\frac{2}{\\sqrt{x}} + \\frac{18}{x^4}$."
          ],
          "result": "$\\frac{2}{\\sqrt{x}} + \\frac{18}{x^4}$"
        },
        {
          "title": "Separar cociente entre un monomio",
          "problem": "Deriva $g(x) = \\frac{x^3 + 5x - 2}{x^2}$ sin regla del cociente.",
          "steps": [
            "Divide término a término: $g(x) = x + 5x^{-1} - 2x^{-2}$.",
            "Deriva directo: $g'(x) = 1 - 5x^{-2} + 4x^{-3} = 1 - \\frac{5}{x^2} + \\frac{4}{x^3}$."
          ],
          "result": "$1 - \\frac{5}{x^2} + \\frac{4}{x^3}$"
        }
      ],
      "tags": [
        "derivadas",
        "potencia",
        "reglas"
      ],
      "solverMethodId": "symbolic-diff"
    },
    {
      "id": "cociente-vs-producto",
      "badge": "Forma 2 · Regla del Cociente vs. Producto con u·v⁻¹",
      "title": "Alternar $\\frac{u'v - uv'}{v^2}$ con regla de producto + cadena $u \\cdot v^{-1}$",
      "when": "En cocientes como $\\frac{3x-1}{x^2+2}$ o cuando el numerador es una constante $c/g(x)$.",
      "idea": "Si arriba solo hay una constante $\\frac{c}{v}$, usar $c \\cdot v^{-1} \\implies -c\\,v^{-2}\\cdot v'$ es dos veces más rápido que la fórmula del cociente; si ambos dependen de $x$, compara ambos métodos.",
      "simple": "Si arriba solo hay un número sin $x$, subir el denominador con exponente $-1$ es mucho más veloz que hacer la regla del cociente.",
      "steps": [
        "Si el numerador es constante ($c/v$): escribe $c v^{-1}$ y aplica cadena.",
        "Si arriba y abajo tienen $x$: etiqueta $u, v$, calcula $u', v'$ aparte y arma $\\frac{u'v - uv'}{v^2}$ sin desarrollar $v^2$."
      ],
      "miniExample": "$\\frac{d}{dx}\\left(\\frac{5}{x^2+1}\\right) = \\frac{d}{dx}[5(x^2+1)^{-1}] = -5(x^2+1)^{-2}(2x) = \\frac{-10x}{(x^2+1)^2}$.",
      "moreExamples": [
        {
          "title": "Cociente con numerador constante vía $v^{-1}$",
          "problem": "Deriva $f(x) = \\frac{5}{(2x + 1)^3}$ reescribiendo con exponente negativo.",
          "steps": [
            "Escribe $f(x) = 5(2x + 1)^{-3}$ (evitas la regla del cociente).",
            "Deriva con cadena: $f'(x) = -15(2x + 1)^{-4} \\cdot 2 = -\\frac{30}{(2x + 1)^4}$."
          ],
          "result": "$-\\frac{30}{(2x + 1)^4}$"
        },
        {
          "title": "Regla del cociente en fracción lineal",
          "problem": "Deriva $f(x) = \\frac{3x - 1}{x + 2}$.",
          "steps": [
            "Aplica $\\frac{u'v - uv'}{v^2} = \\frac{3(x + 2) - (3x - 1)(1)}{(x + 2)^2}$.",
            "Simplifica el numerador: $3x + 6 - 3x + 1 = 7$."
          ],
          "result": "$\\frac{7}{(x + 2)^2}$"
        }
      ],
      "tags": [
        "derivadas",
        "cociente",
        "producto"
      ],
      "solverMethodId": "symbolic-diff"
    },
    {
      "id": "regla-cadena",
      "badge": "Forma 3 · Cadena: Capas vs. Sustitución Leibniz (u)",
      "title": "Regla de la cebolla ($f'(g)\\cdot g'$) vs. variable intermedia ($\\frac{dy}{du}\\cdot\\frac{du}{dx}$)",
      "when": "En raíces compuestas o potencias de funciones como $\\left(\\frac{2x-1}{x+1}\\right)^3$.",
      "idea": "Puedes hacerlo en un renglón de afuera hacia adentro, O bautizar explícitamente lo de adentro como $u = g(x)$ para no perder ni una capa.",
      "simple": "Llamar $u$ a todo lo que está encerrado en el paréntesis o raíz parte una derivada complicada en dos derivaditas fáciles que luego multiplicas.",
      "steps": [
        "Bautiza lo interno como $u = g(x)$ y reescribe $y = f(u)$.",
        "Deriva por separado $\\frac{dy}{du}$ y $\\frac{du}{dx}$.",
        "Multiplícalas y vuelve a cambiar $u$ por $g(x)$."
      ],
      "miniExample": "Para $h(x)=\\sqrt{5x^2+4}$: $u=5x^2+4, y=\\sqrt{u} \\implies \\frac{dy}{du}=\\frac{1}{2\\sqrt{u}},\\; \\frac{du}{dx}=10x \\implies h'(x)=\\frac{5x}{\\sqrt{5x^2+4}}$.",
      "moreExamples": [
        {
          "title": "Tres capas encadenadas (cebolla)",
          "problem": "Deriva $y = \\operatorname{sen}^3(4x)$.",
          "steps": [
            "Capas de fuera hacia dentro: $(\\cdot)^3 \\to \\operatorname{sen}(\\cdot) \\to 4x$.",
            "Multiplica derivadas: $3\\operatorname{sen}^2(4x) \\cdot \\cos(4x) \\cdot 4 = 12\\operatorname{sen}^2(4x)\\cos(4x)$."
          ],
          "result": "$12\\operatorname{sen}^2(4x)\\cos(4x)$"
        },
        {
          "title": "Notación de Leibniz con variable intermedia $u$",
          "problem": "Deriva $y = \\sqrt{x^2 + 9}$ usando $u = x^2 + 9$.",
          "steps": [
            "Con $y = u^{1/2}$: $\\frac{dy}{du} = \\frac{1}{2\\sqrt{u}}$ y $\\frac{du}{dx} = 2x$.",
            "Multiplica: $\\frac{dy}{dx} = \\frac{1}{2\\sqrt{x^2 + 9}} \\cdot 2x = \\frac{x}{\\sqrt{x^2 + 9}}$."
          ],
          "result": "$\\frac{x}{\\sqrt{x^2 + 9}}$"
        }
      ],
      "tags": [
        "derivadas",
        "cadena",
        "compuesta"
      ],
      "solverMethodId": "symbolic-diff"
    },
    {
      "id": "expandir-vs-producto",
      "badge": "Forma 4 · Expandir antes vs. Regla del Producto",
      "title": "Decidir cuándo expandir paréntesis o factorizar después de derivar",
      "when": "En productos de polinomios o factores por $e^x$.",
      "idea": "Entre polinomios pequeños como $(x^2+1)(x-3)$, multiplicar antes suele ser más fácil; con $e^x$ o potencias altas $(x^2+1)^5$, conviene producto + factor común.",
      "simple": "Con $e^x$ casi siempre conviene aplicar la regla del producto y al final sacar $e^x$ como factor común.",
      "steps": [
        "Si ambos factores son polinomios de grado bajo, compáralo expandiendo primero.",
        "Si hay $e^x$ o raíces, aplica $(uv)' = u'v + uv'$ y saca factor común al final para dejarlo limpio."
      ],
      "miniExample": "$((x^2+1)e^x)' = 2xe^x + (x^2+1)e^x = (x^2+2x+1)e^x = (x+1)^2e^x$.",
      "moreExamples": [
        {
          "title": "Expandir antes cuando el producto es polinomial corto",
          "problem": "Deriva $f(x) = (x^2 + 1)(x - 3)$.",
          "steps": [
            "Expande en una línea: $f(x) = x^3 - 3x^2 + x - 3$.",
            "Deriva término a término: $f'(x) = 3x^2 - 6x + 1$."
          ],
          "result": "$3x^2 - 6x + 1$"
        },
        {
          "title": "Regla del producto y factorización con exponente alto",
          "problem": "Deriva $g(x) = x^2(2x - 1)^4$ sin expandir la cuarta potencia.",
          "steps": [
            "Aplica producto + cadena: $g'(x) = 2x(2x - 1)^4 + x^2 \\cdot 4(2x - 1)^3(2)$.",
            "Saca factor común $2x(2x - 1)^3$: $2x(2x - 1)^3[(2x - 1) + 4x] = 2x(2x - 1)^3(6x - 1)$."
          ],
          "result": "$2x(2x - 1)^3(6x - 1)$"
        }
      ],
      "tags": [
        "derivadas",
        "producto",
        "algebra"
      ],
      "solverMethodId": "symbolic-diff"
    },
    {
      "id": "verificacion-log-num",
      "badge": "Forma 5 · Verificación por Derivación Logarítmica o Numérica",
      "title": "Atajo $\\ln(y)$ para cocientes con exponentes y prueba en $x_0 \\pm 0.001$",
      "when": "Para expresiones combinadas pesadas como $\\left(\\frac{2x-1}{x+1}\\right)^3$ o comprobar examen.",
      "idea": "Tomar $\\ln$ convierte potencias y divisiones en restas; y evaluar un punto numérico detecta al momento errores de signo.",
      "simple": "Evaluar la derivada por $\\ln$ convierte multiplicaciones y divisiones complicadas en puras sumas y restas.",
      "steps": [
        "Para comprobar simbólicamente un cociente a potencia: $\\ln y = 3\\ln(2x-1) - 3\\ln(x+1)$, luego $\\frac{y'}{y} = \\frac{6}{2x-1} - \\frac{3}{x+1}$.",
        "Para comprobar numéricamente en $x_0$: evalúa $\\frac{f(x_0+0.001)-f(x_0-0.001)}{0.002}$."
      ],
      "miniExample": "En $f(x)=(\\frac{2x-1}{x+1})^3$ en $x=2$, $f(2)=1$ y $y'/1 = \\frac{6}{3}-\\frac{3}{3} = 2-1 = 1$. ¡Directo!",
      "moreExamples": [
        {
          "title": "Comprobación numérica en un punto",
          "problem": "Comprueba que la derivada de $f(x) = (x^2 + 1)^3$ en $x = 1$ es $24$.",
          "steps": [
            "Fórmula analítica: $f'(x) = 6x(x^2 + 1)^2 \\Rightarrow f'(1) = 6(1)(4) = 24$.",
            "Prueba simétrica con $h = 0.001$: $\\frac{(1.001^2 + 1)^3 - (0.999^2 + 1)^3}{0.002} \\approx 24.0000$."
          ],
          "result": "Confirmado: $f'(1) = 24$"
        },
        {
          "title": "Atajo $\\ln(y)$ para cociente con potencias",
          "problem": "Deriva $y = \\frac{(x + 1)^4}{(x - 2)^3}$ tomando $\\ln$.",
          "steps": [
            "$\\ln y = 4\\ln(x + 1) - 3\\ln(x - 2) \\Rightarrow \\frac{y'}{y} = \\frac{4}{x + 1} - \\frac{3}{x - 2} = \\frac{x - 11}{(x + 1)(x - 2)}$.",
            "Multiplica por $y$: $y' = \\frac{(x + 1)^3(x - 11)}{(x - 2)^4}$."
          ],
          "result": "$\\frac{(x + 1)^3(x - 11)}{(x - 2)^4}$"
        }
      ],
      "tags": [
        "derivadas",
        "logaritmica",
        "comprobacion"
      ],
      "solverMethodId": "diff-logarithmic"
    },
    {
      "id": "orden-superior-leibniz",
      "badge": "Forma 6 · Orden superior y Leibniz",
      "title": "Derivadas de orden superior $f^{(n)}(x)$ y Regla de Leibniz para $(fg)^{(n)}$",
      "when": "Para hallar aceleración ($s''$), concavidad ($f''$), polinomios de Taylor o la $n$-ésima derivada de un producto.",
      "idea": "Deriva sucesivamente buscando patrones cíclicos (como $\\sin, \\cos, e^{kx}$) y para productos usa la fórmula binomial de Leibniz $(fg)^{(n)} = \\sum_{k=0}^n \\binom{n}{k} f^{(k)} g^{(n-k)}$.",
      "simple": "Derivar varias veces suele crear patrones repetitivos o hacer que un polinomio desaparezca en $0$; con Leibniz aplicas el triángulo de Pascal a las derivadas de un producto.",
      "steps": [
        "Calcula $f', f'', f'''$ y observa si aparece un patrón en coeficientes o signos.",
        "Si derivas un producto $P(x)\\cdot g(x)$ con $P$ polinomio de grado bajo, usa Leibniz eligiendo $f = P$ (sus derivadas se anulan pronto).",
        "Simplifica agrupando factores comunes."
      ],
      "miniExample": "Para $h(x) = x^2 e^x$, por Leibniz con $n = 2$: $h''(x) = 1(x^2)(e^x) + 2(2x)(e^x) + 1(2)(e^x) = (x^2 + 4x + 2)e^x$.",
      "moreExamples": [
        {
          "title": "Patrón cíclico en derivadas de $\\sin(2x)$",
          "problem": "Halla la $4.^\\text{a}$ derivada de $f(x) = \\sin(2x)$.",
          "steps": [
            "$f' = 2\\cos(2x)$, $f'' = -4\\sin(2x)$, $f''' = -8\\cos(2x)$, $f^{(4)} = 16\\sin(2x)$.",
            "Cada ciclo de $4$ derivadas devuelve $\\sin(2x)$ multiplicado por $2^4 = 16$."
          ],
          "result": "$f^{(4)}(x) = 16\\sin(2x)$"
        },
        {
          "title": "Tercera derivada de $x\\cdot e^{3x}$ por Leibniz",
          "problem": "Calcula $\\dfrac{d^3}{dx^3}[x e^{3x}]$.",
          "steps": [
            "Con $f(x) = x$ ($f'=1, f''=0$) y $g(x) = e^{3x}$ ($g^{(k)} = 3^k e^{3x}$): solo sobreviven $k=0$ y $k=1$.",
            "$\\binom{3}{0}x(27e^{3x}) + \\binom{3}{1}(1)(9e^{3x}) = (27x + 27)e^{3x}$."
          ],
          "result": "$27(x + 1)e^{3x}$"
        }
      ],
      "tags": [
        "derivadas",
        "orden-superior",
        "leibniz"
      ],
      "solverMethodId": "symbolic-diff"
    }
  ],
  "examples": [
    {
      "title": "Ejemplo 1: Derivación con exponentes fraccionarios y negativos",
      "problem": "Halla la derivada de $f(x) = 4\\sqrt{x} - \\frac{6}{x^2} + 3x^4$.",
      "steps": [
        {
          "title": "Paso 1: Reescribir raíces y fracciones como potencias de x",
          "math": "f(x) = 4x^{1/2} - 6x^{-2} + 3x^4",
          "reason": "Usamos √x = x^(1/2) y 1/x² = x^(-2) para aplicar directamente la regla de la potencia."
        },
        {
          "title": "Paso 2: Derivar término a término restando 1 a cada exponente",
          "math": "f'(x) = 4\\left(\\frac{1}{2}x^{-1/2}\\right) - 6(-2x^{-3}) + 3(4x^3) = 2x^{-1/2} + 12x^{-3} + 12x^3",
          "reason": "Observa el cambio de signo en -6(-2) = +12 y que -2 - 1 = -3."
        },
        {
          "title": "Paso 3: Devolver a exponentes positivos y radicales",
          "math": "f'(x) = \\frac{2}{\\sqrt{x}} + \\frac{12}{x^3} + 12x^3",
          "reason": "Expresamos el resultado final sin exponentes negativos."
        }
      ],
      "simple": "Antes de derivar transformamos $\\sqrt{x}$ en $x^{1/2}$ y $6/x^2$ en $6x^{-2}$; así bajamos cada exponente y le restamos $1$ sin necesidad de usar la regla del cociente.",
      "alternativeMethods": [
        {
          "methodId": "cociente-vs-producto",
          "badge": "Método 2 · Usar regla del cociente solo en -6/x²",
          "title": "Comprobar el término medio con la fórmula del cociente",
          "when": "Útil para verificar el signo $+$ resultante de derivar $-\\frac{6}{x^2}$.",
          "steps": [
            "Para $\\frac{-6}{x^2}$ con regla del cociente: $\\frac{(0)(x^2) - (-6)(2x)}{(x^2)^2} = \\frac{+12x}{x^4} = +\\frac{12}{x^3}$.",
            "Confirma por qué el signo pasa de negativo ($-6/x^2$) a positivo ($+12/x^3$)."
          ],
          "result": "$f'(x) = \\frac{2}{\\sqrt{x}} + \\frac{12}{x^3} + 12x^3$",
          "simple": "Verás cómo tanto subir el exponente ($-6\\cdot(-2) = +12$) como la regla del cociente cambian el signo menos a más."
        },
        {
          "methodId": "cociente-vs-producto",
          "badge": "Método 3 · Verificación numérica en x = 1",
          "title": "Evaluar la derivada analítica vs. cociente centrado en $x = 1$",
          "when": "Permite detectar al instante errores de signo o de exponente.",
          "steps": [
            "Con nuestra fórmula en $x=1$: $f'(1) = \\frac{2}{1} + \\frac{12}{1} + 12(1) = 26$.",
            "Con calculadora en $x = 1 \\pm 0.001$: $\\frac{f(1.001) - f(0.999)}{0.002} \\approx 26.000$. ¡Coincidencia perfecta!"
          ],
          "result": "$f'(1) = 26$",
          "simple": "Evaluar la pendiente numérica en $x=1$ toma 10 segundos y valida todos tus exponentes de golpe."
        }
      ],
      "methodId": "reescribir-potencias"
    },
    {
      "title": "Ejemplo 2: Regla del Cociente y Regla de la Cadena",
      "problem": "Deriva a) $g(x) = \\frac{3x - 1}{x^2 + 2}$ y b) $h(x) = \\sqrt{5x^2 + 4}$.",
      "steps": [
        {
          "title": "Paso 1: Aplicar regla del cociente en a) con u = 3x - 1 y v = x² + 2",
          "math": "g'(x) = \\frac{(3)(x^2 + 2) - (3x - 1)(2x)}{(x^2 + 2)^2} = \\frac{3x^2 + 6 - 6x^2 + 2x}{(x^2 + 2)^2} = \\frac{-3x^2 + 2x + 6}{(x^2 + 2)^2}",
          "reason": "Como u' = 3 y v' = 2x, desarrollamos el numerador y reducimos términos semejantes."
        },
        {
          "title": "Paso 2: Aplicar regla de la cadena en b) reescribiendo h(x) = (5x² + 4)^(1/2)",
          "math": "h'(x) = \\frac{1}{2}(5x^2 + 4)^{-1/2} \\cdot (10x) = \\frac{5x}{\\sqrt{5x^2 + 4}}",
          "reason": "Multiplicamos la derivada exterior 1/(2√u) por la derivada interna u' = 10x y simplificamos 10/2 = 5."
        }
      ],
      "simple": "En a) aplicamos $(u'v - uv')/v^2$ con cuidado de respetar el signo menos al distribuir; en b) derivamos la raíz externa $\\frac{1}{2\\sqrt{\\text{algo}}}$ y multiplicamos por la derivada $10x$ de lo de adentro.",
      "alternativeMethods": [
        {
          "methodId": "cociente-vs-producto",
          "badge": "Método 2 · Reescribir g(x) como producto + Leibniz en h(x)",
          "title": "Derivar $g(x) = (3x-1)(x^2+2)^{-1}$ y usar variable $u$ en $h(x)$",
          "when": "Evita memorizar la fórmula del cociente y ordena visualmente la regla de la cadena.",
          "steps": [
            "En a): $g'(x) = 3(x^2+2)^{-1} + (3x-1)\\cdot [-(x^2+2)^{-2}(2x)] = \\frac{3(x^2+2) - 2x(3x-1)}{(x^2+2)^2} = \\frac{-3x^2+2x+6}{(x^2+2)^2}$.",
            "En b): haz $u = 5x^2+4$ y $h = \\sqrt{u}$. Entonces $\\frac{dh}{dx} = \\frac{1}{2\\sqrt{u}}\\cdot(10x) = \\frac{5x}{\\sqrt{5x^2+4}}$."
          ],
          "result": "a) $\\frac{-3x^2+2x+6}{(x^2+2)^2}$; b) $\\frac{5x}{\\sqrt{5x^2+4}}$",
          "simple": "Escribir $v^{-1}$ te deja usar siempre la regla del producto si alguna vez dudas qué término resta en la del cociente."
        },
        {
          "methodId": "reescribir-potencias",
          "badge": "Método 3 · Diferenciación implícita en h² = 5x² + 4 y prueba en x = 0",
          "title": "Elevar al cuadrado $h^2 = 5x^2 + 4$ antes de derivar",
          "when": "Alternativa elegante cuando quieres esquivar potencias fraccionarias.",
          "steps": [
            "Para $h(x) = \\sqrt{5x^2+4} > 0$: eleva al cuadrado $h^2 = 5x^2 + 4$.",
            "Deriva implícitamente: $2h\\,h' = 10x \\implies h' = \\frac{5x}{h} = \\frac{5x}{\\sqrt{5x^2+4}}$.",
            "En $x = 0$: $g'(0) = \\frac{6}{4} = \\frac{3}{2}$ y $h'(0) = 0$."
          ],
          "result": "a) $\\frac{-3x^2+2x+6}{(x^2+2)^2}$; b) $\\frac{5x}{\\sqrt{5x^2+4}}$",
          "simple": "Elevando al cuadrado $h^2 = 5x^2+4$ derivas una cuadrática sencilla en vez de una raíz cuadrada."
        }
      ],
      "methodId": "cociente-vs-producto"
    },
    {
      "title": "Ejemplo 3: Regla del producto con factorización de la exponencial",
      "problem": "Halla $f'(x)$ para $f(x) = (x^2 + 1)e^x$ y evalúa $f'(0)$ y $f'(1)$.",
      "graphPayload": {
        "kind": "derivative",
        "expr": "(x^2 + 1)*exp(x)",
        "tangentX": 0,
        "showDerivative": true
      },
      "steps": [
        {
          "title": "Paso 1: Identificar factores y derivar con (uv)' = u'v + uv'",
          "math": "u = x^2 + 1 \\; (u' = 2x), \\quad v = e^x \\; (v' = e^x) \\implies f'(x) = (2x)e^x + (x^2 + 1)e^x",
          "reason": "Derivamos cada factor sin olvidar que eˣ es su propia derivada."
        },
        {
          "title": "Paso 2: Factorizar eˣ y evaluar en x = 0 y x = 1",
          "math": "f'(x) = (x^2 + 2x + 1)e^x = (x + 1)^2 e^x \\implies f'(0) = 1, \\quad f'(1) = 4e",
          "reason": "Factorizar permite ver inmediatamente que f'(x) ≥ 0 para todo x ∈ ℝ, luego f es creciente en todo ℝ."
        }
      ],
      "simple": "Derivamos $(x^2+1)$ por $e^x$ sin derivar, más $(x^2+1)$ sin derivar por la derivada de $e^x$ (que es ella misma $e^x$); luego juntamos ambos con factor común $e^x$.",
      "alternativeMethods": [
        {
          "methodId": "cociente-vs-producto",
          "badge": "Método 2 · Distributiva término a término (eˣ + x²eˣ)",
          "title": "Atajo general para cualquier producto $P(x)\\cdot e^x$",
          "when": "Súper útil cuando $P(x)$ es un polinomio: la derivada de $P(x)e^x$ siempre da $[P(x) + P'(x)]e^x$!",
          "steps": [
            "Como $(P(x)e^x)' = P'(x)e^x + P(x)e^x = [P(x) + P'(x)]e^x$.",
            "Con $P(x)=x^2+1$, $P'(x)=2x \\implies$ suma directo $(x^2+1+2x)e^x = (x+1)^2e^x$.",
            "Evalúa en $0$ ($1\\cdot 1 = 1$) y en $1$ ($4e$)."
          ],
          "result": "$f'(x)=(x+1)^2 e^x$, $f'(0)=1$, $f'(1)=4e$",
          "simple": "Un truco de oro para $P(x)e^x$: la derivada simplemente suma el polinomio original más su propia derivada, todo multiplicado por $e^x$."
        },
        {
          "methodId": "cociente-vs-producto",
          "badge": "Método 3 · Derivación logarítmica sobre ln(f)",
          "title": "Transformar el producto en suma con $\\ln f = \\ln(x^2+1) + x$",
          "when": "Práctica útil cuando hay productos de varias funciones.",
          "steps": [
            "$\\ln f(x) = \\ln(x^2+1) + \\ln(e^x) = \\ln(x^2+1) + x$.",
            "$\\frac{f'(x)}{f(x)} = \\frac{2x}{x^2+1} + 1 = \\frac{x^2+2x+1}{x^2+1} \\implies f'(x) = (x+1)^2 e^x$."
          ],
          "result": "$f'(x)=(x+1)^2 e^x$",
          "simple": "Tomando $\\ln$ conviertes $e^x$ en una simple $+x$ cuya derivada vale $1$."
        }
      ],
      "methodId": "expandir-vs-producto"
    },
    {
      "title": "Ejemplo 4: Regla de la cadena combinada con regla del cociente",
      "problem": "Deriva $f(x) = \\left(\\frac{2x - 1}{x + 1}\\right)^3$ ($x \\neq -1$) y evalúa la pendiente tangente en $x = 2$.",
      "graphPayload": {
        "kind": "derivative",
        "expr": "((2*x - 1)/(x + 1))^3",
        "tangentX": 2,
        "showDerivative": true
      },
      "steps": [
        {
          "title": "Paso 1: Derivar la potencia exterior y multiplicar por la derivada interna del cociente",
          "math": "f'(x) = 3\\left(\\frac{2x - 1}{x + 1}\\right)^2 \\cdot \\left(\\frac{2x - 1}{x + 1}\\right)'",
          "reason": "Aplicamos primero la regla de la potencia u³ → 3u²·u'."
        },
        {
          "title": "Paso 2: Derivar el cociente interno y simplificar",
          "math": "\\left(\\frac{2x - 1}{x + 1}\\right)' = \\frac{2(x + 1) - (2x - 1)(1)}{(x + 1)^2} = \\frac{3}{(x + 1)^2} \\implies f'(x) = \\frac{9(2x - 1)^2}{(x + 1)^4}",
          "reason": "Multiplicamos las fracciones algebraicas combinando potencias del denominador (x+1)²·(x+1)²."
        },
        {
          "title": "Paso 3: Evaluar en x = 2",
          "math": "f'(2) = \\frac{9(2(2) - 1)^2}{(2 + 1)^4} = \\frac{9 \\cdot 9}{81} = 1",
          "reason": "En x = 2 la curva tiene una recta tangente con pendiente exactamente igual a 1."
        }
      ],
      "simple": "Primero bajamos el $3$ del cubo de afuera dejando el cociente intacto al cuadrado, y luego multiplicamos por la regla del cociente de lo que estaba adentro; simplificando llegamos a $f'(2) = 1$.",
      "alternativeMethods": [
        {
          "methodId": "cociente-vs-producto",
          "badge": "Método 2 · Separar primero como potencia de arriba sobre potencia de abajo",
          "title": "Aplicar cociente directo sobre $\\frac{(2x-1)^3}{(x+1)^3}$ o Derivación Logarítmica",
          "when": "La derivación logarítmica hace desaparecer los cubos y las fracciones.",
          "steps": [
            "Aplica logaritmo natural: $\\ln(f(x)) = 3\\ln(2x-1) - 3\\ln(x+1)$.",
            "Deriva ambos lados: $\\frac{f'(x)}{f(x)} = 3\\cdot\\frac{2}{2x-1} - 3\\cdot\\frac{1}{x+1} = \\frac{6(x+1) - 3(2x-1)}{(2x-1)(x+1)} = \\frac{9}{(2x-1)(x+1)}$.",
            "Multiplica por $f(x) = \\frac{(2x-1)^3}{(x+1)^3}$: $f'(x) = \\frac{9(2x-1)^2}{(x+1)^4}$, y en $x=2$ da $\\frac{9(9)}{81}=1$."
          ],
          "result": "$f'(x) = \\frac{9(2x-1)^2}{(x+1)^4}$, $f'(2) = 1$",
          "simple": "Tomando $\\ln$ separas la fracción elevada al cubo en una simple resta de logaritmos muy fácil de derivar."
        },
        {
          "methodId": "cociente-vs-producto",
          "badge": "Método 3 · División polinomial previa (u = 2 - 3/(x+1))",
          "title": "Reescribir $\\frac{2x-1}{x+1} = 2 - \\frac{3}{x+1}$ antes de derivar",
          "when": "Para derivar lo interno sin usar regla del cociente.",
          "steps": [
            "Observa $\\frac{2x+2 - 3}{x+1} = 2 - 3(x+1)^{-1}$.",
            "Su derivada interna es inmediata: $0 - 3(-1)(x+1)^{-2} = \\frac{3}{(x+1)^2}$.",
            "Por cadena en el cubo: $3\\left(\\frac{2x-1}{x+1}\\right)^2 \\cdot \\frac{3}{(x+1)^2} = \\frac{9(2x-1)^2}{(x+1)^4}$."
          ],
          "result": "$1$",
          "simple": "Dividiendo primero te ahorras la regla del cociente por completo."
        }
      ],
      "methodId": "cociente-vs-producto"
    }
  ],
  "commonMistakes": [
    {
      "wrong": "Derivar un producto o cociente derivando cada parte por separado: $(x^2 \\cdot \\text{sen}(x))' = 2x \\cdot \\cos(x)$ o $\\left(\\frac{u}{v}\\right)' = \\frac{u'}{v'}$.",
      "correct": "Debes aplicar siempre $(uv)' = u'v + uv'$ y $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$.",
      "why": "El operador derivada es lineal para sumas y restas, pero NO es distributivo respecto a la multiplicación ni la división.",
      "simple": "Prueba rápida con números: $(x \\cdot x)' = (x^2)' = 2x$, mientras que derivar por separado daría $1 \\cdot 1 = 1$. ¡Nunca separes derivadas en productos o cocientes!",
      "methodId": "cociente-vs-producto"
    },
    {
      "wrong": "Olvidar multiplicar por la derivada interna $g'(x)$ al usar la regla de la cadena: $\\frac{d}{dx}[(3x^2 + 1)^5] = 5(3x^2 + 1)^4$.",
      "correct": "Multiplicar por la derivada del interior $(3x^2 + 1)' = 6x$: $\\frac{d}{dx}[(3x^2 + 1)^5] = 5(3x^2 + 1)^4 \\cdot (6x) = 30x(3x^2 + 1)^4$.",
      "why": "La tasa de cambio total depende tanto de la potencia exterior como de la rapidez con que cambia el argumento interno.",
      "simple": "La regla de la cadena siempre te cobra un \"peaje\" multiplicando al final por la derivada de lo que estaba escondido adentro del paréntesis o raíz.",
      "methodId": "cociente-vs-producto"
    }
  ],
  "exercises": [
    {
      "id": "der-2-ex1",
      "level": "basico",
      "statement": "Obtén la función derivada $f'(x)$ del polinomio: $f(x) = 4x^3 - 6x^2 + 9x - 11$",
      "answer": "12*x^2 - 12*x + 9",
      "alternatives": [
        "12x^2-12x+9",
        "12*x^2-12*x+9"
      ],
      "placeholder": "Ej: 12x^2 - 12x + 9",
      "hints": [
        "Aplica la regla de la potencia $(x^n)' = n\\cdot x^{n-1}$ a cada término.",
        "La derivada de $4x^3$ es $12x^2$, la de $-6x^2$ es $-12x$ y la de $9x$ es $9$.",
        "La derivada de la constante $-11$ es $0$."
      ],
      "solutionSteps": [
        "$(4x^3)' = 12x^2$, $(-6x^2)' = -12x$, $(9x)' = 9$, $(-11)' = 0$.",
        "Resultado: $f'(x) = 12x^2 - 12x + 9$."
      ],
      "reviewTip": "Multiplica cada coeficiente por su exponente actual y disminuye el exponente en una unidad.",
      "whyCorrect": "¡Muy bien! Aplicaste correctamente la linealidad y la regla de la potencia término a término.",
      "methodId": "cociente-vs-producto",
      "hintsByMethod": {
        "cociente-vs-producto": [
          "Aplica la regla de la potencia $(x^n)' = n\\cdot x^{n-1}$ a cada término.",
          "La derivada de $4x^3$ es $12x^2$, la de $-6x^2$ es $-12x$ y la de $9x$ es $9$.",
          "La derivada de la constante $-11$ es $0$."
        ],
        "reescribir-potencias": [
          "Usando el enfoque **Convertir radicales y cocientes simples a potencias fraccionarias/negativas**: Transforma raíces a exponentes fraccionarios y sube denominadores con exponente negativo.",
          "La derivada de $4x^3$ es $12x^2$, la de $-6x^2$ es $-12x$ y la de $9x$ es $9$.",
          "La derivada de la constante $-11$ es $0$."
        ],
        "orden-superior-leibniz": [
          "Enfoque alternativo (**Orden superior y Leibniz**): Calcula $f', f'', f'''$ y observa si aparece un patrón en coeficientes o signos.",
          "La derivada de $4x^3$ es $12x^2$, la de $-6x^2$ es $-12x$ y la de $9x$ es $9$.",
          "La derivada de la constante $-11$ es $0$."
        ]
      }
    },
    {
      "id": "der-2-ex2",
      "level": "intermedio",
      "statement": "Deriva usando la regla del cociente la función $f(x) = \\frac{2x + 3}{x + 1}$ y expresa el resultado simplificado.",
      "answer": "-1/(x + 1)^2",
      "alternatives": [
        "-1/((x+1)^2)",
        "-1/(x+1)^2",
        "-(x+1)^(-2)"
      ],
      "placeholder": "Ej: -1/(x + 1)^2",
      "hints": [
        "Identifica $u = 2x + 3$ ($u' = 2$) y $v = x + 1$ ($v' = 1$).",
        "Sustituye en $\\frac{u'v - uv'}{v^2} = \\frac{2(x + 1) - (2x + 3)(1)}{(x + 1)^2}$.",
        "Simplifica el numerador: $2x + 2 - 2x - 3$."
      ],
      "solutionSteps": [
        "Por la regla del cociente: $f'(x) = \\frac{2(x+1) - 1(2x+3)}{(x+1)^2}$.",
        "Simplificando el numerador: $2x + 2 - 2x - 3 = -1$.",
        "Resultado: $f'(x) = \\frac{-1}{(x + 1)^2}$."
      ],
      "reviewTip": "Revisa la fórmula del cociente $\\frac{u'v - uv'}{v^2}$ y distribuye el signo menos delante de $(2x + 3)$.",
      "whyCorrect": "¡Excelente! Al desarrollar y cancelar $2x - 2x$ en el numerador, la expresión se reduce limpiamente a $-1/(x+1)^2$.",
      "methodId": "cociente-vs-producto",
      "hintsByMethod": {
        "cociente-vs-producto": [
          "Identifica $u = 2x + 3$ ($u' = 2$) y $v = x + 1$ ($v' = 1$).",
          "Sustituye en $\\frac{u'v - uv'}{v^2} = \\frac{2(x + 1) - (2x + 3)(1)}{(x + 1)^2}$.",
          "Simplifica el numerador: $2x + 2 - 2x - 3$."
        ],
        "reescribir-potencias": [
          "Usando el enfoque **Convertir radicales y cocientes simples a potencias fraccionarias/negativas**: Transforma raíces a exponentes fraccionarios y sube denominadores con exponente negativo.",
          "Sustituye en $\\frac{u'v - uv'}{v^2} = \\frac{2(x + 1) - (2x + 3)(1)}{(x + 1)^2}$.",
          "Simplifica el numerador: $2x + 2 - 2x - 3$."
        ]
      }
    },
    {
      "id": "der-2-ex3",
      "level": "avanzado",
      "statement": "Aplica la regla de la cadena para derivar $f(x) = (x^2 + 3x - 2)^4$ y evalúa el valor numérico exacto de $f'(1)$.",
      "answer": "160",
      "alternatives": [
        "160"
      ],
      "placeholder": "Valor numérico de f'(1)...",
      "hints": [
        "Por la regla general de las potencias: $f'(x) = 4(x^2 + 3x - 2)^3 \\cdot (2x + 3)$.",
        "Evalúa el interior en $x = 1$: $1^2 + 3(1) - 2 = 2$.",
        "Evalúa la derivada interna en $x = 1$: $2(1) + 3 = 5$, y multiplica $4 \\cdot (2)^3 \\cdot 5$."
      ],
      "solutionSteps": [
        "Aplicando la regla de la cadena: $f'(x) = 4(x^2 + 3x - 2)^3(2x + 3)$.",
        "En $x = 1$: $f'(1) = 4(1 + 3 - 2)^3(2 + 3) = 4(2)^3(5) = 4 \\cdot 8 \\cdot 5 = 160$."
      ],
      "reviewTip": "No olvides multiplicar $4 u^3$ por la derivada interna $u'(1) = 2(1) + 3 = 5$.",
      "whyCorrect": "¡Impecable! Encadenaste correctamente la derivada exterior $4u^3$ con la derivada interior $u' = 2x + 3$.",
      "methodId": "reescribir-potencias",
      "hintsByMethod": {
        "reescribir-potencias": [
          "Por la regla general de las potencias: $f'(x) = 4(x^2 + 3x - 2)^3 \\cdot (2x + 3)$.",
          "Evalúa el interior en $x = 1$: $1^2 + 3(1) - 2 = 2$.",
          "Evalúa la derivada interna en $x = 1$: $2(1) + 3 = 5$, y multiplica $4 \\cdot (2)^3 \\cdot 5$."
        ],
        "cociente-vs-producto": [
          "Usando el enfoque **Alternar $\\frac{u'v - uv'}{v^2}$ con regla de producto + cadena $u \\cdot v^{-1}$**: Si el numerador es constante ($c/v$): escribe $c v^{-1}$ y aplica cadena.",
          "Evalúa el interior en $x = 1$: $1^2 + 3(1) - 2 = 2$.",
          "Evalúa la derivada interna en $x = 1$: $2(1) + 3 = 5$, y multiplica $4 \\cdot (2)^3 \\cdot 5$."
        ]
      }
    },
    {
      "id": "der-2-ex4",
      "level": "avanzado",
      "statement": "Dada la función producto-compuesta $h(x) = (2x - 1)^3 \\cdot (x + 1)$, calcula el valor numérico exacto de $h'(1)$.",
      "answer": "13",
      "alternatives": [
        "13"
      ],
      "placeholder": "Valor numérico de h'(1)...",
      "hints": [
        "Aplica la regla del producto $(u\\cdot v)' = u'v + uv'$ con $u = (2x - 1)^3$ y $v = x + 1$.",
        "Para $u'$, usa la regla de la cadena: $u' = 3(2x - 1)^2 \\cdot 2 = 6(2x - 1)^2$.",
        "Evalúa $h'(1) = 6(1)^2(2) + (1)^3(1)$."
      ],
      "solutionSteps": [
        "Derivando por producto y cadena: $h'(x) = 6(2x - 1)^2(x + 1) + (2x - 1)^3(1)$.",
        "En $x = 1$: $h'(1) = 6(2 - 1)^2(1 + 1) + (2 - 1)^3 = 6(1)(2) + 1 = 12 + 1 = 13$."
      ],
      "reviewTip": "Recuerda combinar la regla del producto con el factor interno $2$ proveniente de $(2x-1)'$.",
      "whyCorrect": "¡Correcto! Combinaste regla del producto y regla de la cadena sin omitir el factor interno.",
      "methodId": "cociente-vs-producto",
      "hintsByMethod": {
        "cociente-vs-producto": [
          "Aplica la regla del producto $(u\\cdot v)' = u'v + uv'$ con $u = (2x - 1)^3$ y $v = x + 1$.",
          "Para $u'$, usa la regla de la cadena: $u' = 3(2x - 1)^2 \\cdot 2 = 6(2x - 1)^2$.",
          "Evalúa $h'(1) = 6(1)^2(2) + (1)^3(1)$."
        ],
        "reescribir-potencias": [
          "Usando el enfoque **Convertir radicales y cocientes simples a potencias fraccionarias/negativas**: Transforma raíces a exponentes fraccionarios y sube denominadores con exponente negativo.",
          "Para $u'$, usa la regla de la cadena: $u' = 3(2x - 1)^2 \\cdot 2 = 6(2x - 1)^2$.",
          "Evalúa $h'(1) = 6(1)^2(2) + (1)^3(1)$."
        ],
        "regla-cadena": [
          "Enfoque alternativo (**Cadena: Capas vs. Sustitución Leibniz (u)**): Bautiza lo interno como $u = g(x)$ y reescribe $y = f(u)$.",
          "Para $u'$, usa la regla de la cadena: $u' = 3(2x - 1)^2 \\cdot 2 = 6(2x - 1)^2$.",
          "Evalúa $h'(1) = 6(1)^2(2) + (1)^3(1)$."
        ]
      }
    },
    {
      "id": "der-2-ex5",
      "level": "avanzado",
      "statement": "Un vehículo autónomo se mueve sobre una pista recta con posición $s(t) = (t^2 + 1)^2\\text{ metros}$ en el instante $t$ (segundos). Usa la regla de la cadena para calcular su velocidad instantánea $s'(2)$ en $\\text{m/s}$.",
      "answer": "40",
      "alternatives": [
        "40"
      ],
      "placeholder": "Velocidad en m/s...",
      "whyCorrect": "Por regla de la cadena, $s'(t) = 2(t^2 + 1)(2t) = 4t(t^2 + 1)$. Al evaluar en $t = 2$ resulta $4(2)(4 + 1) = 8 \\cdot 5 = 40\\text{ m/s}$.",
      "reviewTip": "No olvides multiplicar la derivada exterior $2u$ por la derivada interior $u' = 2t$.",
      "hints": [
        "Toma $u = t^2 + 1$ con $u' = 2t$.",
        "Aplica la cadena: $s'(t) = 2(t^2 + 1) \\cdot 2t$.",
        "Sustituye $t = 2$ y opera."
      ],
      "solutionSteps": [
        "Derivada: $s'(t) = 2(t^2 + 1) \\cdot (2t) = 4t(t^2 + 1)$.",
        "Velocidad en $t = 2$: $s'(2) = 4(2)(2^2 + 1) = 8(5) = 40\\text{ m/s}$."
      ],
      "methodId": "cociente-vs-producto",
      "hintsByMethod": {
        "cociente-vs-producto": [
          "Toma $u = t^2 + 1$ con $u' = 2t$.",
          "Aplica la cadena: $s'(t) = 2(t^2 + 1) \\cdot 2t$.",
          "Sustituye $t = 2$ y opera."
        ],
        "reescribir-potencias": [
          "Usando el enfoque **Convertir radicales y cocientes simples a potencias fraccionarias/negativas**: Transforma raíces a exponentes fraccionarios y sube denominadores con exponente negativo.",
          "Aplica la cadena: $s'(t) = 2(t^2 + 1) \\cdot 2t$.",
          "Sustituye $t = 2$ y opera."
        ],
        "expandir-vs-producto": [
          "Enfoque alternativo (**Expandir antes vs. Regla del Producto**): Si ambos factores son polinomios de grado bajo, compáralo expandiendo primero.",
          "Aplica la cadena: $s'(t) = 2(t^2 + 1) \\cdot 2t$.",
          "Sustituye $t = 2$ y opera."
        ]
      }
    },
    {
      "id": "der-2-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Deriva: $f(x) = 5x^4 - 3x^2 + 7x - 2 \\implies f'(x) = \\text{?}$",
      "answer": "20*x^3 - 6*x + 7",
      "alternatives": [
        "20x^3-6x+7",
        "20*x^3-6*x+7"
      ],
      "placeholder": "Ej: 20x^3 - 6x + 7",
      "whyCorrect": "Aplicando $(a x^n)' = a n x^{n-1}$ término a término se obtiene $20x^3 - 6x + 7$.",
      "reviewTip": "Baja cada exponente multiplicando al coeficiente, réstale $1$ al exponente y recuerda que la derivada de $-2$ es $0$.",
      "hints": [
        "Aplica la linealidad para derivar cada término por separado.",
        "Calcula $(5x^4)' = 20x^3$, $(-3x^2)' = -6x$ y $(7x)' = 7$.",
        "La constante $-2$ tiene derivada $0$."
      ],
      "solutionSteps": [
        "Aplicamos la regla de la potencia en cada término: $(5x^4)' = 5 \\cdot 4x^3 = 20x^3$ y $(-3x^2)' = -3 \\cdot 2x = -6x$.",
        "Derivamos el término lineal y la constante: $(7x)' = 7$ y $(-2)' = 0$.",
        "Sumamos los resultados: $f'(x) = 20x^3 - 6x + 7$."
      ],
      "methodId": "reescribir-potencias",
      "hintsByMethod": {
        "reescribir-potencias": [
          "Aplica la linealidad para derivar cada término por separado.",
          "Calcula $(5x^4)' = 20x^3$, $(-3x^2)' = -6x$ y $(7x)' = 7$.",
          "La constante $-2$ tiene derivada $0$."
        ],
        "orden-superior-leibniz": [
          "Deriva término a término reduciendo en $1$ el grado de cada potencia.",
          "Un polinomio de grado $4$ siempre produce una primera derivada de grado $3$.",
          "Obtienes $f'(x) = 20x^3 - 6x + 7$."
        ]
      }
    },
    {
      "id": "der-2-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Deriva $f(x) = \\frac{3x - 2}{x + 4}$ y escribe la expresión simplificada de $f'(x)$.",
      "answer": "14/(x + 4)^2",
      "alternatives": [
        "14/((x+4)^2)",
        "14/(x+4)^2",
        "14*(x+4)^(-2)"
      ],
      "placeholder": "Ej: 14/(x + 4)^2",
      "whyCorrect": "Con $u = 3x - 2$ y $v = x + 4$, $\\frac{u'v - uv'}{v^2} = \\frac{3(x + 4) - (3x - 2)(1)}{(x + 4)^2} = \\frac{14}{(x + 4)^2}$.",
      "reviewTip": "Distribuye el signo negativo correctamente sobre $(3x - 2)$: $3x + 12 - 3x + 2 = 14$.",
      "hints": [
        "Identifica $u = 3x - 2$ ($u' = 3$) y $v = x + 4$ ($v' = 1$).",
        "Aplica la regla del cociente: $f'(x) = \\frac{3(x + 4) - (3x - 2)(1)}{(x + 4)^2}$.",
        "Simplifica el numerador: $3x + 12 - 3x + 2$."
      ],
      "solutionSteps": [
        "Aplicamos $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$: $f'(x) = \\frac{3(x + 4) - (3x - 2)(1)}{(x + 4)^2}$.",
        "Desarrollamos el numerador: $3x + 12 - 3x + 2 = 14$.",
        "Resultado simplificado: $f'(x) = \\frac{14}{(x + 4)^2}$."
      ],
      "methodId": "cociente-vs-producto",
      "hintsByMethod": {
        "cociente-vs-producto": [
          "Identifica $u = 3x - 2$ ($u' = 3$) y $v = x + 4$ ($v' = 1$).",
          "Aplica la regla del cociente: $f'(x) = \\frac{3(x + 4) - (3x - 2)(1)}{(x + 4)^2}$.",
          "Simplifica el numerador: $3x + 12 - 3x + 2 = 14$."
        ],
        "reescribir-potencias": [
          "Efectúa primero la división algebraica: $\\frac{3x - 2}{x + 4} = 3 - 14(x + 4)^{-1}$.",
          "Deriva la potencia negativa con cadena: $-14(-1)(x + 4)^{-2} \\cdot 1$.",
          "Reescribe con exponente positivo: $\\frac{14}{(x + 4)^2}$."
        ]
      }
    },
    {
      "id": "der-2-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Calcula $f'(2)$ para $f(x) = \\sqrt{3x^2 + 4}$.",
      "answer": "3/2",
      "alternatives": [
        "3/2",
        "1.5"
      ],
      "placeholder": "Ej: 3/2",
      "whyCorrect": "Por regla de la cadena, $f'(x) = \\frac{3x}{\\sqrt{3x^2 + 4}}$, de modo que $f'(2) = \\frac{6}{\\sqrt{16}} = \\frac{6}{4} = \\frac{3}{2}$.",
      "reviewTip": "Reescribe $\\sqrt{u} = u^{1/2}$ y multiplica $\\frac{1}{2\\sqrt{u}}$ por la derivada interna $u' = 6x$.",
      "hints": [
        "Define $u = 3x^2 + 4$ (con $u' = 6x$) y reescribe $f(x) = u^{1/2}$.",
        "Aplica la regla de la cadena: $f'(x) = \\frac{1}{2\\sqrt{3x^2 + 4}} \\cdot 6x = \\frac{3x}{\\sqrt{3x^2 + 4}}$.",
        "Evalúa en $x = 2$: $\\frac{3(2)}{\\sqrt{3(4) + 4}} = \\frac{6}{4}$."
      ],
      "solutionSteps": [
        "Reescribimos $f(x) = (3x^2 + 4)^{1/2}$ y derivamos con regla de la cadena: $f'(x) = \\frac{1}{2}(3x^2 + 4)^{-1/2} \\cdot (6x)$.",
        "Simplificamos la expresión de la derivada: $f'(x) = \\frac{3x}{\\sqrt{3x^2 + 4}}$.",
        "Evaluamos en $x = 2$: $f'(2) = \\frac{3(2)}{\\sqrt{3(2)^2 + 4}} = \\frac{6}{\\sqrt{16}} = \\frac{6}{4} = \\frac{3}{2}$."
      ],
      "methodId": "regla-cadena",
      "hintsByMethod": {
        "regla-cadena": [
          "Define $u = 3x^2 + 4$ (con $u' = 6x$) y reescribe $f(x) = u^{1/2}$.",
          "Aplica la regla de la cadena: $f'(x) = \\frac{1}{2\\sqrt{3x^2 + 4}} \\cdot 6x = \\frac{3x}{\\sqrt{3x^2 + 4}}$.",
          "Evalúa en $x = 2$: $\\frac{3(2)}{\\sqrt{16}} = \\frac{3}{2}$."
        ],
        "reescribir-potencias": [
          "Expresa la raíz como potencia fraccionaria $(3x^2 + 4)^{1/2}$.",
          "Baja $\\frac{1}{2}$, resta $1$ al exponente y multiplica por $(3x^2 + 4)' = 6x$.",
          "Sustituye $x = 2$ para obtener $3(2) \\cdot 16^{-1/2} = \\frac{6}{4} = \\frac{3}{2}$."
        ]
      }
    },
    {
      "id": "der-2-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "regla-cadena",
      "statement": "Calcula $f'(1)$ para la función racional compuesta $$f(x) = \\left(\\frac{x^2 + 1}{x + 1}\\right)^3 \\qquad (x \\neq -1)$$",
      "placeholder": "Ej: 3/2",
      "answer": "3/2",
      "alternatives": [
        "3/2",
        "1.5"
      ],
      "hints": [
        "Identifica la función externa $g(u) = u^3$ y la función interna $u(x) = \\dfrac{x^2 + 1}{x + 1}$.",
        "Por regla de la cadena, $f'(x) = 3[u(x)]^2 \\cdot u'(x)$; evalúa primero $u(1) = \\dfrac{1^2 + 1}{1 + 1} = 1$.",
        "Calcula $u'(x)$ con la regla del cociente, evalúa $u'(1) = \\frac{1}{2}$ y sustituye en $f'(1) = 3[u(1)]^2 u'(1)$."
      ],
      "hintsByMethod": {
        "regla-cadena": [
          "Aplica la regla de la cadena: $f'(x) = 3\\left(\\frac{x^2 + 1}{x + 1}\\right)^2 \\cdot \\frac{d}{dx}\\left(\\frac{x^2 + 1}{x + 1}\\right)$.",
          "Deriva el cociente interno: $u'(x) = \\dfrac{2x(x + 1) - (x^2 + 1)(1)}{(x + 1)^2} = \\dfrac{x^2 + 2x - 1}{(x + 1)^2}$.",
          "Evalúa en $x = 1$: $u(1) = 1$ y $u'(1) = \\frac{2}{4} = \\frac{1}{2} \\implies f'(1) = 3(1)^2\\left(\\frac{1}{2}\\right) = \\frac{3}{2}$."
        ],
        "cociente-vs-producto": [
          "También puedes reescribir $f(x) = (x^2 + 1)^3 (x + 1)^{-3}$ y usar la regla del producto.",
          "Deriva: $f'(x) = 3(x^2+1)^2(2x)(x+1)^{-3} + (x^2+1)^3(-3)(x+1)^{-4}$.",
          "Evalúa en $x = 1$: $3(4)(2)(1/8) + (8)(-3)(1/16) = 3 - \\frac{3}{2} = \\frac{3}{2}$."
        ]
      },
      "solutionSteps": [
        "Definimos $u(x) = \\dfrac{x^2 + 1}{x + 1}$ (derivable para $x \\neq -1$), de modo que $f(x) = [u(x)]^3$. Por regla de la cadena, $f'(x) = 3[u(x)]^2 u'(x)$.",
        "Aplicamos la regla del cociente a $u(x)$: $u'(x) = \\dfrac{2x(x + 1) - (x^2 + 1)\\cdot 1}{(x + 1)^2} = \\dfrac{x^2 + 2x - 1}{(x + 1)^2}$.",
        "Evaluamos en $x = 1$: $u(1) = \\dfrac{1 + 1}{1 + 1} = 1$ y $u'(1) = \\dfrac{1 + 2 - 1}{2^2} = \\dfrac{1}{2}$.",
        "Sustituimos en la regla de la cadena: $f'(1) = 3(1)^2\\left(\\dfrac{1}{2}\\right) = \\dfrac{3}{2}$. $\\therefore f'(1) = \\dfrac{3}{2}$. $\\blacksquare$"
      ],
      "whyCorrect": "Con $u(1) = 1$ y $u'(1) = \\frac{1}{2}$, la regla de la cadena produce $f'(1) = 3(1)^2(\\frac{1}{2}) = \\frac{3}{2}$.",
      "reviewTip": "Cuando solo te piden $f'(a)$ en un número concreto, evalúa $u(a)$ y $u'(a)$ por separado antes de expandir expresiones grandes."
    },
    {
      "id": "der-2-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "orden-superior-leibniz",
      "statement": "Para la función $f(x) = x^2 e^{2x}$, calcula el valor exacto de la tercera derivada evaluada en el origen: $$f'''(0)$$",
      "placeholder": "Ej: 12",
      "answer": "12",
      "alternatives": [
        "12",
        "12.0"
      ],
      "hints": [
        "Puedes usar la regla de Leibniz para derivadas de orden superior de un producto: $(u\\cdot v)^{(3)} = \\sum_{k=0}^{3} \\binom{3}{k} u^{(k)} v^{(3 - k)}$.",
        "Elige $u(x) = x^2$ y $v(x) = e^{2x}$. En $x = 0$, calcula $u(0) = 0$, $u'(0) = 0$, $u''(0) = 2$ y $u'''(0) = 0$.",
        "Observa que en $x = 0$ solo sobrevive el término $k = 2$: $\\binom{3}{2} u''(0) v'(0)$."
      ],
      "hintsByMethod": {
        "orden-superior-leibniz": [
          "Aplica Leibniz con $u = x^2$ y $v = e^{2x}$: $(uv)^{(3)} = u v''' + 3u'v'' + 3u''v' + u'''v$.",
          "Como $u(0) = u'(0) = u'''(0) = 0$ y $u''(0) = 2$, solo queda $3 u''(0) v'(0)$.",
          "Como $v'(x) = 2e^{2x} \\implies v'(0) = 2$, obtienes $3(2)(2) = 12$."
        ],
        "expandir-vs-producto": [
          "Deriva paso a paso factorizando $e^{2x}$: $f'(x) = (2x + 2x^2)e^{2x}$.",
          "Segunda derivada: $f''(x) = (2 + 4x)e^{2x} + 2(2x + 2x^2)e^{2x} = (2 + 8x + 4x^2)e^{2x}$.",
          "Tercera derivada: $f'''(x) = (8 + 8x)e^{2x} + 2(2 + 8x + 4x^2)e^{2x} = (12 + 24x + 8x^2)e^{2x}$; en $x = 0$ vale $12$."
        ]
      },
      "solutionSteps": [
        "Aplicamos la regla general de Leibniz para $n = 3$ con $u(x) = x^2$ y $v(x) = e^{2x}$: $f'''(x) = \\sum_{k=0}^{3} \\binom{3}{k} u^{(k)}(x)\\,v^{(3-k)}(x)$.",
        "Calculamos las derivadas de $u(x) = x^2$ en $x = 0$: $u(0) = 0$, $u'(0) = 0$, $u''(0) = 2$ y $u'''(0) = 0$.",
        "Para $v(x) = e^{2x}$ tenemos $v'(x) = 2e^{2x} \\implies v'(0) = 2$. Al evaluar la suma de Leibniz en $x = 0$, los términos con $k \\neq 2$ se anulan.",
        "Por tanto, $f'''(0) = \\binom{3}{2} u''(0)\\,v'(0) = 3 \\cdot 2 \\cdot 2 = 12$. $\\therefore f'''(0) = 12$. $\\blacksquare$"
      ],
      "whyCorrect": "Por la regla de Leibniz en $x = 0$, el único término no nulo es $\\binom{3}{2} (x^2)''|_{0} (e^{2x})'|_{0} = 3 \\cdot 2 \\cdot 2 = 12$.",
      "reviewTip": "La regla de Leibniz es especialmente poderosa cuando un factor es un polinomio de grado bajo evaluado en $x = 0$, pues casi todos sus términos se anulan."
    }
  ],
  "quiz": [
    {
      "question": "¿Cuál es la derivada de $f(x) = \\sqrt{3x^2 + 1}$?",
      "options": [
        "3x / √(3x² + 1)",
        "1 / (2√(3x² + 1))",
        "6x / √(3x² + 1)",
        "1 / (2√(6x))"
      ],
      "correctIndex": 0,
      "explanation": "Como $(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}$ y $u' = 6x$, obtenemos $\\frac{6x}{2\\sqrt{3x^2+1}} = \\frac{3x}{\\sqrt{3x^2+1}}$.",
      "methodId": "cociente-vs-producto"
    },
    {
      "question": "Al reescribir $f(x) = \\frac{4}{x^3}$ como $4x^{-3}$, ¿cuál es su derivada $f'(x)$?",
      "options": [
        "-12 / x⁴",
        "-12 / x²",
        "4 / (3x²)",
        "12 / x⁴"
      ],
      "correctIndex": 0,
      "explanation": "Aplicando la regla de la potencia: $4(-3)x^{-3-1} = -12x^{-4} = -\\frac{12}{x^4}$.",
      "methodId": "reescribir-potencias"
    },
    {
      "methodId": "cociente-vs-producto",
      "question": "Al aplicar la Regla del Producto a $f(x) = x^2 e^x$, ¿cuál es su derivada simplificada?",
      "options": [
        "$x(x + 2)e^x$",
        "$2xe^x$",
        "$x^2 e^x$",
        "$(2x + 1)e^x$"
      ],
      "correctIndex": 0,
      "explanation": "$f'(x) = (2x)e^x + x^2(e^x) = x(x + 2)e^x$."
    },
    {
      "methodId": "orden-superior-leibniz",
      "question": "¿Cuál es la tercera derivada $f'''(x)$ de $f(x) = x^4 - 2x^2 + 5$?",
      "options": [
        "$12x^2 - 4$",
        "$24x$",
        "$24$",
        "$4x^3 - 4x$"
      ],
      "correctIndex": 1,
      "explanation": "$f' = 4x^3 - 4x$, $f'' = 12x^2 - 4$, y $f''' = 24x$."
    }
  ]
});
})(window.MatInteractiva);
