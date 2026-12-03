/* ==========================================================================
   MATETIC - Tema Autónomo: Integrales — Concepto de Integral, Antiderivadas, Constante de Integración y Reglas Fundamentales
   Archivo: js/data/topics/int-1.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('integrales', {
  "id": "int-1",
  "title": "Concepto de Integral, Antiderivadas, Constante de Integración y Reglas Fundamentales",
  "summary": "Operación inversa de la derivación, familia de curvas primitivas F(x) + C, e integrales de potencias, exponenciales, logarítmicas y trigonométricas.",
  "graphPreset": "2*x",
  "interactiveGraph": {
    "mode": "integrals",
    "title": "Explorador de Acumulación e Integración Fundamental",
    "description": "Modifica los límites [a, b] y el número de subintervalos n para observar cómo la suma de rectángulos de Riemann acumula los valores de f(x).",
    "fn": "2*x",
    "a": 0,
    "b": 3,
    "n": 12,
    "xDomain": [
      -2,
      4
    ],
    "yDomain": [
      -3,
      7
    ],
    "presets": [
      {
        "label": "Lineal: 2x (Antiderivada x²)",
        "fn": "2*x",
        "a": 0,
        "b": 3,
        "n": 12
      },
      {
        "label": "Cuadrática: 3x² (Antiderivada x³)",
        "fn": "3*x^2",
        "a": 0,
        "b": 2,
        "n": 16
      },
      {
        "label": "Exponencial: e^x",
        "fn": "exp(x)",
        "a": 0,
        "b": 2,
        "n": 14
      }
    ]
  },
  "demoAnimations": [
    "int-suma-riemann"
  ],
  "theory": {
    "intro": [
      "Si el Cálculo Diferencial resuelve el problema de hallar la velocidad instantánea a partir de la posición, el **Cálculo Integral** resuelve el problema inverso: reconstruir la posición total o la cantidad acumulada a partir de su razón de cambio instantánea.",
      "Dada una función $f(x)$, buscamos una función $F(x)$ cuya derivada sea exactamente $f(x)$, es decir, $F'(x) = f(x)$. Dicha función $F(x)$ se denomina **antiderivada** o **primitiva**, y el conjunto de todas las antiderivadas posibles constituye la **integral indefinida**."
    ],
    "prerequisites": [
      "Dominio de las reglas de derivación de potencias, exponenciales, logaritmos y funciones trigonométricas.",
      "Álgebra de exponentes para reescribir radicales y cocientes monómicos antes de integrar: $\\frac{1}{x^n} = x^{-n}$ y $\\sqrt[m]{x^n} = x^{n/m}$."
    ],
    "detailedExplanation": [
      "**1. ¿Por qué aparece la Constante de Integración $+ C$?** Observa que las funciones $F_1(x) = x^2$, $F_2(x) = x^2 + 7$ y $F_3(x) = x^2 - 15$ tienen todas la misma derivada: $F'(x) = 2x$, ya que la derivada de cualquier constante es cero. Geométricamente, esto significa que la antiderivada no es una única curva, sino una **familia infinita de curvas paralelas** desplazadas verticalmente por una constante arbitraria $C \\in \\mathbb{R}$.",
      "**2. La Regla de la Potencia para Integrales y su Excepción en $n = -1$:** Para derivar $x^n$ multiplicamos por el exponente y restamos $1$. Para hacer el proceso inverso (integrar $x^n$), primero **sumamos $1$ al exponente** y luego **dividimos entre el nuevo exponente**: $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$. Sin embargo, si $n = -1$ (es decir, $\\int x^{-1}\\,dx = \\int \\frac{1}{x}\\,dx$), esta fórmula dividiría entre cero. ¿Qué función tiene por derivada $\\frac{1}{x}$? El logaritmo natural: $\\int \\frac{1}{x}\\,dx = \\ln|x| + C$.",
      "**3. Comprobación infalible:** Toda integral indefinida puede comprobarse en segundos derivando el resultado obtenido: si al derivar $F(x) + C$ recuperas exactamente el integrando $f(x)$, tu integral es $100\\%$ correcta."
    ],
    "concepts": [
      {
        "title": "1. Antiderivada e Integral Indefinida",
        "body": "Una función $F(x)$ es una **antiderivada** de $f(x)$ si $F'(x) = f(x)$. La **integral indefinida** se escribe: $$\\int f(x)\\,dx = F(x) + C$$ donde $\\int$ es el signo integral (introducido por Leibniz como una $S$ alargada de *summa*), $f(x)$ es el **integrando**, $dx$ indica la variable de integración y $C$ es la **constante de integración**.",
        "simple": "Una antiderivada es simplemente buscar \"qué función al derivarse da esto\"; la integral indefinida incluye a toda la familia con $+C$."
      },
      {
        "title": "2. Linealidad y Regla de las Potencias ($n \\neq -1$)",
        "body": "- **Linealidad:** $\\int [a\\,f(x) \\pm b\\,g(x)]\\,dx = a\\int f(x)\\,dx \\pm b\\int g(x)\\,dx$.\n- **Potencia ($n \\neq -1$):** $$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$$\n- **Constante:** $\\int k\\,dx = k\\,x + C$.",
        "simple": "Para potencias sumas $1$ arriba y divides entre el nuevo exponente; puedes partir sumas y restas y sacar constantes numéricas multiplicando."
      },
      {
        "title": "3. Integrales Exponenciales y Logarítmica",
        "body": "- **Caso $n = -1$ (Logarítmica):** $\\int \\frac{1}{x}\\,dx = \\ln|x| + C$.\n- **Exponencial natural:** $\\int e^x\\,dx = e^x + C$ y $\\int e^{kx}\\,dx = \\frac{1}{k}e^{kx} + C$.\n- **Exponencial en base $a > 0, a \\neq 1$:** $\\int a^x\\,dx = \\frac{a^x}{\\ln(a)} + C$.",
        "simple": "$e^x$ queda igual porque es su propia derivada; $\\frac{1}{x}$ siempre da $\\ln|x|+C$ (el valor absoluto deja funcionar incluso $x < 0$)."
      },
      {
        "title": "4. Integrales Trigonométricas Directas",
        "body": "- $\\int \\text{sen}(x)\\,dx = -\\cos(x) + C$ *(nota el signo menos porque $(-\\cos x)' = \\text{sen } x$)*.\n- $\\int \\cos(x)\\,dx = \\text{sen}(x) + C$.\n- $\\int \\sec^2(x)\\,dx = \\tan(x) + C$ y $\\int \\csc^2(x)\\,dx = -\\cot(x) + C$.\n- $\\int \\sec(x)\\tan(x)\\,dx = \\sec(x) + C$ y $\\int \\csc(x)\\cot(x)\\,dx = -\\csc(x) + C$.",
        "simple": "La derivada de $\\cos x$ tiene signo menos, así que al ir hacia atrás, la integral de $\\operatorname{sen} x$ es la que hereda el signo menos ($-\\cos x$)."
      }
    ],
    "formulas": [
      {
        "label": "Regla de la Potencia y Caso Logarítmico",
        "expr": "\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C \\; (n \\neq -1) \\quad ; \\quad \\int \\frac{1}{x}\\,dx = \\ln|x| + C",
        "note": "Si el integrando es una suma sobre un monomio como (x³ + 2)/x, sepáralo primero en x² + 2/x antes de integrar.",
        "simple": "Sube $1$ al exponente y divide entre ese nuevo exponente; cuando el exponente es $-1$ (es decir $\\frac{1}{x}$), el resultado brinca a $\\ln|x|$."
      },
      {
        "label": "Exponenciales y Trigonométricas Fundamentales",
        "expr": "\\int e^x\\,dx = e^x + C \\quad ; \\quad \\int \\cos(x)\\,dx = \\text{sen}(x) + C \\quad ; \\quad \\int \\text{sen}(x)\\,dx = -\\cos(x) + C",
        "note": "Verifica siempre el signo derivando tu respuesta final.",
        "simple": "Ten a la vista los signos: $\\int \\cos x = +\\operatorname{sen} x$, pero $\\int \\operatorname{sen} x = -\\cos x$."
      }
    ],
    "theorems": [
      {
        "badge": "Teorema de Unicidad Aditiva",
        "title": "¿Por qué dos antiderivadas difieren en una constante C?",
        "hypothesis": "Sean $F_1$ y $F_2$ dos antiderivadas de $f$ en un intervalo abierto $I$ (es decir, $F_1'(x) = F_2'(x) = f(x)$ para todo $x \\in I$).",
        "statement": "Existe una constante única $C \\in \\mathbb{R}$ tal que $F_1(x) - F_2(x) = C$ para todo $x \\in I$.",
        "proofSteps": [
          "Definimos $H(x) = F_1(x) - F_2(x)$ sobre el intervalo $I$. Por linealidad de la derivada, $H'(x) = F_1'(x) - F_2'(x) = f(x) - f(x) = 0$ en todo $I$.",
          "Tomamos dos puntos cualesquiera $x_1 < x_2$ dentro de $I$. Como $H$ es derivable en $[x_1, x_2]$, cumple las hipótesis del Teorema del Valor Medio de Lagrange.",
          "Existe $c \\in (x_1, x_2)$ tal que $H(x_2) - H(x_1) = H'(c)(x_2 - x_1) = 0 \\cdot (x_2 - x_1) = 0$.",
          "Por lo tanto $H(x_2) = H(x_1)$ para todo par de puntos de $I$, lo que demuestra que $H(x) = C$ es constante en $I$. $\\blacksquare$"
        ],
        "note": "La hipótesis de estar en un **intervalo conexo** es vital: en $\\mathbb{R} \\setminus \\{0\\}$ (dos intervalos separados), $\\ln|x|$ admite constantes distintas para $x < 0$ y $x > 0$.",
        "simple": "Si dos coches arrancan desde distintos kilómetros pero mantienen exactamente la misma velocidad todo el viaje, la distancia que los separa siempre permanece constante ($F_1 - F_2 = C$)."
      }
    ],
    "simpleIntro": "Integrar (o antiderivar) es literalmente jugar en reversa a derivar: te dan la rapidez $F'(x)$ y reconstruyes qué función original $F(x)$ producía esa derivada, recordando agregar $+C$ por las constantes que pudieron desaparecer al derivar.",
    "simplePrereqs": "Solo necesitas recordar tus reglas básicas de derivación (especialmente potencias $x^n$, $e^x$, $\\ln x$, $\\operatorname{sen} x, \\cos x$) y pasar raíces a exponentes fraccionarios.",
    "detailedSimple": [
      "Como la derivada de cualquier número constante suelto vale $0$, infinitas curvas idénticas desplazadas verticalmente ($x^2, x^2+5, x^2-10$) tienen la misma derivada; el $+C$ las representa a todas.",
      "La regla opuesta a bajar y restar exponente es exactamente lo inverso: primero sumas $1$ al exponente y luego divides entre ese nuevo número (salvo para $x^{-1} = 1/x$, que viene del logaritmo $\\ln|x|$).",
      "El mejor amigo de todo estudiante al integrar es derivar su respuesta al final: si al derivar obtienes el problema original, estás 100% seguro de que no te equivocaste."
    ]
  },
  "methods": [
    {
      "id": "int-convertir-potencias",
      "badge": "Forma 1 · Convertir todo a potencias axⁿ",
      "title": "Reescribir raíces y fracciones simples antes de integrar",
      "when": "Paso obligatorio frente a expresiones como $\\sqrt{x}$ o $\\frac{3}{x^2}$.",
      "idea": "No existe \"regla del cociente\" para integrales: convierte cada término en $a\\,x^p$ (dejando solo $1/x$ como $x^{-1}$) e integra uno a uno.",
      "simple": "Para dividir entre una fracción nueva como $\\frac{3}{2}$, simplemente voltea y multiplica por $\\frac{2}{3}$.",
      "steps": [
        "Reescribe $\\sqrt[n]{x^m} = x^{m/n}$ y $\\frac{c}{x^k} = c\\,x^{-k}$.",
        "Separa sumas y restas sacando los coeficientes constantes fuera.",
        "Suma $1$ al exponente y divide (para dividir entre fracción $p/q$, multiplica por su inversa $q/p$)."
      ],
      "miniExample": "$\\int \\frac{3}{x^2}dx = 3\\int x^{-2}dx = 3\\cdot \\frac{x^{-1}}{-1} + C = -\\frac{3}{x} + C$.",
      "moreExamples": [
        {
          "title": "Integrar suma de raíz y potencia negativa",
          "problem": "Calcula $\\int \\left(6\\sqrt{x} - \\frac{4}{x^2}\\right)dx$.",
          "steps": [
            "Reescribe: $\\int (6x^{1/2} - 4x^{-2})dx$.",
            "Suma $1$ a cada exponente y divide: $6 \\cdot \\frac{x^{3/2}}{3/2} - 4 \\cdot \\frac{x^{-1}}{-1} + C = 4x^{3/2} + \\frac{4}{x} + C$."
          ],
          "result": "$4x^{3/2} + \\frac{4}{x} + C$"
        },
        {
          "title": "Raíz cúbica en el denominador",
          "problem": "Integra $\\int \\frac{5}{\\sqrt[3]{x}}\\,dx$.",
          "steps": [
            "Expresa como $5\\int x^{-1/3}\\,dx$.",
            "Aplica la regla: $5 \\cdot \\frac{x^{2/3}}{2/3} + C = \\frac{15}{2}x^{2/3} + C$."
          ],
          "result": "$\\frac{15}{2}x^{2/3} + C$"
        }
      ],
      "tags": [
        "integrales",
        "antiderivadas",
        "potencias"
      ]
    },
    {
      "id": "int-dividir-expandir",
      "badge": "Forma 2 · Dividir polinomios o expandir productos antes",
      "title": "Simplificar algebraicamente cocientes monómicos o multiplicaciones antes de integrar",
      "when": "Cuando ves $(x+2)^2$ o $\\frac{x^3+2x}{x}$ dentro del signo integral.",
      "idea": "Jamás integres arriba y abajo por separado ni producto por separado: primero divide cada término de arriba entre el denominador (o expande el paréntesis).",
      "simple": "Desarma primero multiplicaciones y divisiones hasta convertir todo en una fila de sumas y restas.",
      "steps": [
        "Si hay un único término abajo: parte la fracción $\\frac{A+B}{D} = \\frac{A}{D} + \\frac{B}{D}$.",
        "Si hay productos de binomios: desarrolla la multiplicación primero.",
        "Integra la suma simple resultante."
      ],
      "miniExample": "$\\int \\frac{x^3+2x}{x}dx = \\int(x^2+2)dx = \\frac{x^3}{3} + 2x + C$.",
      "moreExamples": [
        {
          "title": "Expandir producto antes de integrar",
          "problem": "Calcula $\\int (x + 2)(3x - 1)\\,dx$.",
          "steps": [
            "Multiplica los paréntesis: $\\int (3x^2 + 5x - 2)\\,dx$.",
            "Integra término a término: $x^3 + \\frac{5}{2}x^2 - 2x + C$."
          ],
          "result": "$x^3 + \\frac{5}{2}x^2 - 2x + C$"
        },
        {
          "title": "Dividir cociente entre $\\sqrt{x}$",
          "problem": "Calcula $\\int \\frac{x^2 - 3x}{\\sqrt{x}}\\,dx$.",
          "steps": [
            "Divide cada término por $x^{1/2}$: $\\int (x^{3/2} - 3x^{1/2})\\,dx$.",
            "Integra: $\\frac{2}{5}x^{5/2} - 2x^{3/2} + C$."
          ],
          "result": "$\\frac{2}{5}x^{5/2} - 2x^{3/2} + C$"
        }
      ],
      "tags": [
        "integrales",
        "algebra",
        "antiderivadas"
      ]
    },
    {
      "id": "int-valor-inicial",
      "badge": "Forma 3 · Problema de Valor Inicial (Hallar C)",
      "title": "Determinar la constante $C$ usando una condición $F(x_0) = y_0$ (o integral definida)",
      "when": "Cuando te piden la función específica que pasa por un punto dado.",
      "idea": "Puedes integrar con $+C$ y despejar $C$, O calcular directo usando integral definida desde $x_0$: $F(x) = y_0 + \\int_{x_0}^{x} F'(t)\\,dt$.",
      "simple": "Metes el punto conocido como un ancla para fijar cuál de todas las curvas paralelas $+C$ pasa justo por ahí.",
      "steps": [
        "Forma A: halla $F(x) = [\\text{antiderivada}] + C$, sustituye $x=x_0, F(x_0)=y_0$ y despeja $C$.",
        "Forma B: evalúa $y_0 + [\\text{antiderivada}(x) - \\text{antiderivada}(x_0)]$."
      ],
      "miniExample": "Si $F'(x)=4x-3$ y $F(2)=5$: $F(x) = 5 + [(2x^2-3x) - (2(4)-6)] = 2x^2 - 3x + 3$.",
      "moreExamples": [
        {
          "title": "Hallar la función exacta con condición inicial",
          "problem": "Halla $f(x)$ sabiendo que $f'(x) = 4x - 3$ y $f(2) = 5$.",
          "steps": [
            "Integra: $f(x) = 2x^2 - 3x + C$.",
            "Impón $f(2) = 2(4) - 3(2) + C = 5 \\Rightarrow 2 + C = 5 \\Rightarrow C = 3$."
          ],
          "result": "$f(x) = 2x^2 - 3x + 3$"
        },
        {
          "title": "Recuperar velocidad desde aceleración",
          "problem": "Si $a(t) = 6t + 2$ y $v(0) = 4\\text{ m/s}$, determina $v(t)$.",
          "steps": [
            "Antideriva: $v(t) = 3t^2 + 2t + C$.",
            "Con $t = 0$: $v(0) = C = 4$."
          ],
          "result": "$v(t) = 3t^2 + 2t + 4$"
        }
      ],
      "tags": [
        "integrales",
        "pvi",
        "constante-c"
      ]
    },
    {
      "id": "int-verificacion-derivada",
      "badge": "Forma 4 · Verificación Inversa Instantánea (Derivar)",
      "title": "Probar siempre tu antiderivada derivándola",
      "when": "En TODA integral indefinida.",
      "idea": "Derivar es mucho más fácil que integrar; deriva tu resultado mentalmente y confirma que recuperas el integrando completo.",
      "simple": "Cada integral trae incorporada su propia llave de comprobación: derívala y si regresas al principio, sacaste $100\\%$ seguro.",
      "steps": [
        "Toma cada término de tu respuesta $F(x)$ y derívalo.",
        "Revisa coeficientes, signos y exponentes contra el enunciado."
      ],
      "miniExample": "¿Es $\\int 4\\sqrt{x}\\,dx = \\frac{8}{3}x^{3/2}$? Deriva: $\\frac{8}{3}\\cdot\\frac{3}{2}x^{1/2} = 4\\sqrt{x}$. ¡Exacto!",
      "moreExamples": [
        {
          "title": "Detectar coeficiente faltante derivando",
          "problem": "Verifica si $F(x) = e^{3x} + C$ es la antiderivada de $e^{3x}$.",
          "steps": [
            "Deriva la propuesta: $F'(x) = 3e^{3x}$ (sobra un factor $3$).",
            "Corrige dividiendo entre $3$: $\\frac{d}{dx}\\left(\\frac{1}{3}e^{3x}\\right) = e^{3x}$."
          ],
          "result": "$\\frac{1}{3}e^{3x} + C$"
        },
        {
          "title": "Confirmar signo en antiderivada trigonométrica",
          "problem": "Comprueba si $\\int \\operatorname{sen}(2x)\\,dx = -\\frac{1}{2}\\cos(2x) + C$.",
          "steps": [
            "Deriva el resultado: $-\\frac{1}{2}(-\\operatorname{sen}(2x)) \\cdot 2 = +\\operatorname{sen}(2x)$.",
            "Coincide exactamente con el integrando original."
          ],
          "result": "Verificado correctamente"
        }
      ],
      "tags": [
        "integrales",
        "comprobacion"
      ],
      "solverMethodId": "symbolic-diff"
    },
    {
      "id": "tablas-formas-inmediatas",
      "badge": "Forma 5 · Tablas y formas inmediatas",
      "title": "Reconocimiento de integrales inmediatas de tabla (racionales, inversas trigonométricas y exponenciales)",
      "when": "Al reconocer estructuras estándar como $\\frac{1}{a^2 + x^2}$, $\\frac{1}{\\sqrt{a^2 - x^2}}$, $\\sec^2(kx)$ o $a^x$.",
      "idea": "Asocia cada forma con su fórmula de tabla exacta ajustando el parámetro $a$ y el factor de escala $1/k$: $\\int \\frac{dx}{a^2 + x^2} = \\frac{1}{a}\\arctan\\left(\\frac{x}{a}\\right) + C$.",
      "simple": "Reconocer rápido las formas básicas de tabla (como $\\arctan$ y $\\arcsin$) te evita sustituciones largas cuando el resultado es directo.",
      "steps": [
        "Saca constantes fuera de la integral para dejar limpia la estructura estándar.",
        "Identifica el parámetro $a$ (ej. $9 + x^2 = 3^2 + x^2 \\Rightarrow a = 3$).",
        "Aplica la fórmula de tabla, suma $+C$ y comprueba derivando."
      ],
      "miniExample": "$\\int \\frac{5}{x^2 + 9}\\,dx = 5 \\cdot \\frac{1}{3}\\arctan\\left(\\frac{x}{3}\\right) + C = \\frac{5}{3}\\arctan\\left(\\frac{x}{3}\\right) + C$.",
      "moreExamples": [
        {
          "title": "Integral con forma $\\arcsin$",
          "problem": "Calcula $\\int \\dfrac{dx}{\\sqrt{16 - x^2}}$.",
          "steps": [
            "Reconocemos $\\frac{1}{\\sqrt{a^2 - x^2}}$ con $a = 4$.",
            "Aplicamos la tabla: $\\arcsin\\left(\\frac{x}{4}\\right) + C$."
          ],
          "result": "$\\arcsin\\left(\\frac{x}{4}\\right) + C$"
        },
        {
          "title": "Exponencial con base distinta de $e$",
          "problem": "Integra $\\int 3^x\\,dx$.",
          "steps": [
            "Usamos la fórmula inmediata $\\int a^x\\,dx = \\frac{a^x}{\\ln a} + C$ con $a = 3$.",
            "Verificamos: $\\frac{d}{dx}\\left[\\frac{3^x}{\\ln 3}\\right] = \\frac{3^x\\ln 3}{\\ln 3} = 3^x$."
          ],
          "result": "$\\dfrac{3^x}{\\ln 3} + C$"
        }
      ],
      "tags": [
        "integrales",
        "tablas",
        "antiderivadas"
      ]
    }
  ],
  "examples": [
    {
      "title": "Ejemplo 1: Integración de polinomios, raíces y potencias negativas",
      "problem": "Calcula la integral indefinida: $$\\int \\left(6x^2 - 4\\sqrt{x} + \\frac{3}{x^2} + \\frac{5}{x}\\right) dx$$",
      "steps": [
        {
          "title": "Paso 1: Reescribir radicales y fracciones como potencias (excepto 5/x)",
          "math": "\\int \\left(6x^2 - 4x^{1/2} + 3x^{-2} + 5\\cdot\\frac{1}{x}\\right) dx",
          "reason": "Dejamos 5/x separado porque su exponente es -1 y se integra mediante logaritmo natural."
        },
        {
          "title": "Paso 2: Sumar 1 a cada exponente y dividir entre el nuevo exponente",
          "math": "6\\left(\\frac{x^3}{3}\\right) - 4\\left(\\frac{x^{3/2}}{3/2}\\right) + 3\\left(\\frac{x^{-1}}{-1}\\right) + 5\\ln|x| + C",
          "reason": "Observa que 1/2 + 1 = 3/2 y que -2 + 1 = -1."
        },
        {
          "title": "Paso 3: Simplificar coeficientes y devolver a raíces y exponentes positivos",
          "math": "2x^3 - \\frac{8}{3}x^{3/2} - \\frac{3}{x} + 5\\ln|x| + C",
          "reason": "Dividir entre 3/2 equivale a multiplicar por 2/3, por lo que 4 · (2/3) = 8/3."
        }
      ],
      "simple": "Pasamos $\\sqrt{x}$ a $x^{1/2}$ y $3/x^2$ a $3x^{-2}$, aplicamos la regla de sumar $1$ al exponente (multiplicando por la fracción invertida), y en $5/x$ aplicamos la regla logarítmica $5\\ln|x|$.",
      "alternativeMethods": [
        {
          "methodId": "int-verificacion-derivada",
          "badge": "Método 2 · Comprobación por derivación directa",
          "title": "Derivar término a término la respuesta para confirmar exponentes y signos",
          "when": "Evita errores típicos al sumar $1$ a exponentes negativos ($-2 + 1 = -1$) o fraccionarios.",
          "steps": [
            "Deriva $2x^3 \\to 6x^2$. Deriva $-\\frac{8}{3}x^{3/2} \\to -\\frac{8}{3}\\cdot\\frac{3}{2}x^{1/2} = -4\\sqrt{x}$.",
            "Deriva $-3x^{-1} \\to +3x^{-2} = \\frac{3}{x^2}$. Deriva $5\\ln|x|+C \\to \\frac{5}{x} + 0$. ¡Todos coinciden!"
          ],
          "result": "$2x^3 - \\frac{8}{3}x^{3/2} - \\frac{3}{x} + 5\\ln|x| + C$",
          "simple": "Derivando término por término ves en segundos que el signo menos en $-3/x$ tenía que dar $+3/x^2$."
        },
        {
          "methodId": "int-convertir-potencias",
          "badge": "Método 3 · Separar en integrales independientes + validación numérica en [1, 4]",
          "title": "Resolver bloque a bloque y comprobar cambio neto $F(4) - F(1)$",
          "when": "Recomendado cuando mezclas potencias enteras, fraccionarias, negativas y logarítmicas.",
          "steps": [
            "Separa $I_1 = 6\\int x^2 dx = 2x^3$, $I_2 = -4\\int x^{1/2} dx = -\\frac{8}{3}x^{3/2}$, $I_3 = 3\\int x^{-2} dx = -\\frac{3}{x}$, $I_4 = 5\\int \\frac{dx}{x} = 5\\ln|x|$.",
            "Comprueba cambio neto en $[1, 4]$ (raíces exactas): $F(4)-F(1) = (128 - \\frac{64}{3} - \\frac{3}{4} + 5\\ln 4) - (2 - \\frac{8}{3} - 3 + 0) = 108.25 + 5\\ln 4$."
          ],
          "result": "$2x^3 - \\frac{8}{3}x^{3/2} - \\frac{3}{x} + 5\\ln|x| + C$",
          "simple": "Dividir una integral larga en cuatro piezas pequeñas evita confusiones al voltear fracciones o aplicar $\\ln|x|$ solo donde toca."
        }
      ],
      "methodId": "int-convertir-potencias"
    },
    {
      "title": "Ejemplo 2: Determinación de la constante C con condición inicial",
      "problem": "Halla la función particular $F(x)$ sabiendo que $F'(x) = 4x - 3$ y que su gráfica pasa por el punto $F(2) = 5$.",
      "steps": [
        {
          "title": "Paso 1: Integrar F'(x) para obtener la familia general F(x)",
          "math": "F(x) = \\int (4x - 3)\\,dx = 2x^2 - 3x + C",
          "reason": "La integral de 4x es 4(x²/2) = 2x² y la de -3 es -3x."
        },
        {
          "title": "Paso 2: Usar la condición inicial F(2) = 5 para despejar C",
          "math": "F(2) = 2(2)^2 - 3(2) + C = 8 - 6 + C = 5 \\implies 2 + C = 5 \\implies C = 3",
          "reason": "Sustituimos x = 2 e igualamos a 5 para seleccionar la única curva de la familia que pasa por (2, 5)."
        },
        {
          "title": "Paso 3: Escribir la antiderivada particular",
          "math": "F(x) = 2x^2 - 3x + 3",
          "reason": "Sustituimos C = 3 en la expresión general."
        }
      ],
      "graphPayload": {
        "kind": "integral",
        "expr": "2*x^2 - 3*x + 3",
        "integralA": 0,
        "integralB": 2,
        "showIntegral": true
      },
      "simple": "Primero antiderivamos $4x-3$ para tener $2x^2-3x+C$, luego metemos $x=2$ obligando a que dé $5$ y así descubrimos que la constante particular vale $C=3$.",
      "alternativeMethods": [
        {
          "methodId": "int-valor-inicial",
          "badge": "Método 2 · Fórmula con integral definida desde x₀ = 2",
          "title": "Calcular $F(x) = F(2) + \\int_2^x (4t - 3)\\,dt$",
          "when": "Te ahorra crear la letra $C$ y despejarla en ecuaciones más largas.",
          "steps": [
            "$F(x) = 5 + \\left[2t^2 - 3t\\right]_2^x = 5 + (2x^2 - 3x) - (2(4) - 6)$.",
            "Simplifica: $F(x) = 5 + 2x^2 - 3x - 2 = 2x^2 - 3x + 3$."
          ],
          "result": "$F(x) = 2x^2 - 3x + 3$",
          "simple": "Integrar directo desde tu punto conocido $x_0 = 2$ ajusta la altura automáticamente sin usar $+C$."
        },
        {
          "methodId": "int-convertir-potencias",
          "badge": "Método 3 · Área trapecial bajo la recta F'(t) = 4t - 3",
          "title": "Sumar a $F(2)=5$ el área del trapecio formado por la recta $F'(t)$ entre $2$ y $x$",
          "when": "Demuestra geométricamente por qué acumular área desde $2$ reconstruye $F(x)$.",
          "steps": [
            "La derivada $F'(t) = 4t - 3$ es lineal: en $t=2$ vale $F'(2) = 5$ y en $t=x$ vale $F'(x) = 4x - 3$.",
            "Área acumulada: $\\frac{\\text{base}(\\text{alt}_1 + \\text{alt}_2)}{2} = \\frac{(x - 2)(5 + 4x - 3)}{2} = (x - 2)(2x + 1) = 2x^2 - 3x - 2$.",
            "Suma la altura inicial $F(2)=5$: $F(x) = 5 + 2x^2 - 3x - 2 = 2x^2 - 3x + 3$."
          ],
          "result": "$F(x) = 2x^2 - 3x + 3$",
          "simple": "Como la derivada $4t - 3$ dibuja una línea recta inclinada, sacar el área del trapecio desde $t=2$ te da la fórmula exacta de $F(x)$."
        }
      ],
      "methodId": "int-valor-inicial"
    },
    {
      "title": "Ejemplo 3: Simplificación previa combinada con trigonométricas y exponenciales",
      "problem": "Calcula $\\int \\left(\\frac{x^3 + 2x}{x} + 3\\cos(x) - 2e^x\\right) dx$ ($x \\neq 0$) y verifica tu resultado derivando.",
      "steps": [
        {
          "title": "Paso 1: Dividir algebraicamente cada término del numerador entre x",
          "math": "\\int \\left(x^2 + 2 + 3\\cos(x) - 2e^x\\right) dx",
          "reason": "La integral de un cociente NO es el cociente de integrales; simplificar el polinomio convierte todo en suma directa."
        },
        {
          "title": "Paso 2: Integrar cada término y comprobar por derivación",
          "math": "F(x) = \\frac{x^3}{3} + 2x + 3\\,\\text{sen}(x) - 2e^x + C \\quad \\Longrightarrow \\quad F'(x) = x^2 + 2 + 3\\cos(x) - 2e^x",
          "reason": "Al derivar F(x) recuperamos exactamente el integrando simplificado."
        }
      ],
      "simple": "Partimos $\\frac{x^3+2x}{x}$ en $x^2 + 2$ dividiendo cada término entre $x$ antes de integrar; luego integramos cada pieza suelta y comprobamos derivando al revés.",
      "alternativeMethods": [
        {
          "methodId": "int-convertir-potencias",
          "badge": "Método 2 · Factorización previa antes de integrar",
          "title": "Sacar factor común $x$ arriba para simplificar el cociente",
          "when": "Alternativa cuando el numerador tiene una $x$ factorizable.",
          "steps": [
            "Como $x \\neq 0$, factoriza $\\frac{x(x^2 + 2)}{x} = x^2 + 2$.",
            "Integra directo: $\\int(x^2 + 2 + 3\\cos x - 2e^x)dx = \\frac{x^3}{3} + 2x + 3\\operatorname{sen}(x) - 2e^x + C$."
          ],
          "result": "$\\frac{x^3}{3} + 2x + 3\\operatorname{sen}(x) - 2e^x + C$",
          "simple": "Factorizar $x$ arriba y cancelarla con la de abajo simplifica la fracción en un instante antes de integrar."
        },
        {
          "methodId": "int-convertir-potencias",
          "badge": "Método 3 · Comprobación por derivada y evaluación en x = 1",
          "title": "Verificar que la derivada recupera incluso el cociente original $\\frac{x^3+2x}{x}$",
          "when": "Evita errores típicos con el signo de $\\int \\cos x$ y al reagrupar potencias.",
          "steps": [
            "Deriva $F(x)$: $F'(x) = x^2 + 2 + 3\\cos(x) - 2e^x$.",
            "Multiplica y divide la parte polinómica por $x$: $x^2 + 2 = \\frac{x(x^2+2)}{x} = \\frac{x^3+2x}{x}$ (idéntico para $x \\neq 0$).",
            "Evaluando en $x=1$: $F'(1) = 3 + 3\\cos(1) - 2e$, exactamente igual al integrando original."
          ],
          "result": "$\\frac{x^3}{3} + 2x + 3\\operatorname{sen}(x) - 2e^x + C$",
          "simple": "Derivar tu resultado y reescribir $x^2 + 2$ como $\\frac{x^3+2x}{x}$ confirma signo y álgebra al $100\\%$."
        }
      ],
      "methodId": "int-dividir-expandir"
    }
  ],
  "commonMistakes": [
    {
      "wrong": "Aplicar la regla de la potencia a $\\int x^{-1}\\,dx$ escribiendo $\\frac{x^0}{0}$.",
      "correct": "Cuando el exponente es $-1$, es decir $\\int \\frac{1}{x}\\,dx$, la antiderivada es siempre $\\ln|x| + C$.",
      "why": "La división entre cero no está definida; la función cuya derivada es $1/x$ es $\\ln|x|$.",
      "simple": "Si pones $n=-1$ en la regla de la potencia dividirías entre cero ($-1+1=0$). Por eso $1/x$ tiene su propia fórmula obligatoria: $\\ln|x| + C$.",
      "methodId": "int-verificacion-derivada"
    },
    {
      "wrong": "Confundir los signos de las integrales trigonométricas escribiendo $\\int \\text{sen}(x)\\,dx = \\cos(x) + C$.",
      "correct": "$\\int \\text{sen}(x)\\,dx = -\\cos(x) + C$, porque la derivada de $\\cos(x)$ es $-\\text{sen}(x)$.",
      "why": "En integración los signos de seno y coseno son opuestos a los de derivación.",
      "simple": "Usa esta prueba de 2 segundos para el signo trigonométrico: deriva tu respuesta; si da $+\\operatorname{sen} x$ o $+\\cos x$ como el original, acertaste el signo.",
      "methodId": "int-valor-inicial"
    }
  ],
  "exercises": [
    {
      "id": "int-1-ex1",
      "level": "basico",
      "statement": "Halla la antiderivada principal $F(x)$ (con $C = 0$) de la función $f(x) = 3x^2 - 4x + 5$.",
      "answer": "x^3 - 2*x^2 + 5*x",
      "alternatives": [
        "x^3-2x^2+5x",
        "x^3-2*x^2+5*x"
      ],
      "placeholder": "Ej: x^3 - 2x^2 + 5x",
      "hints": [
        "Integra término a término usando $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$.",
        "$\\int 3x^2\\,dx = 3\\frac{x^3}{3} = x^3$ y $\\int -4x\\,dx = -4\\frac{x^2}{2} = -2x^2$.",
        "La integral de la constante $5$ es $5x$."
      ],
      "solutionSteps": [
        "$\\int (3x^2 - 4x + 5)\\,dx = 3\\left(\\frac{x^3}{3}\\right) - 4\\left(\\frac{x^2}{2}\\right) + 5x = x^3 - 2x^2 + 5x$."
      ],
      "reviewTip": "Suma $1$ al exponente de cada término y divide el coeficiente entre ese nuevo exponente.",
      "whyCorrect": "¡Exacto! Si derivas $x^3 - 2x^2 + 5x$, recuperas inmediatamente $3x^2 - 4x + 5$.",
      "methodId": "int-valor-inicial",
      "hintsByMethod": {
        "int-valor-inicial": [
          "Integra término a término usando $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$.",
          "$\\int 3x^2\\,dx = 3\\frac{x^3}{3} = x^3$ y $\\int -4x\\,dx = -4\\frac{x^2}{2} = -2x^2$.",
          "La integral de la constante $5$ es $5x$."
        ],
        "int-convertir-potencias": [
          "Usando el enfoque **Reescribir raíces y fracciones simples antes de integrar**: Reescribe $\\sqrt[n]{x^m} = x^{m/n}$ y $\\frac{c}{x^k} = c\\,x^{-k}$.",
          "$\\int 3x^2\\,dx = 3\\frac{x^3}{3} = x^3$ y $\\int -4x\\,dx = -4\\frac{x^2}{2} = -2x^2$.",
          "La integral de la constante $5$ es $5x$."
        ],
        "tablas-formas-inmediatas": [
          "Enfoque alternativo (**Tablas y formas inmediatas**): Saca constantes fuera de la integral para dejar limpia la estructura estándar.",
          "$\\int 3x^2\\,dx = 3\\frac{x^3}{3} = x^3$ y $\\int -4x\\,dx = -4\\frac{x^2}{2} = -2x^2$.",
          "La integral de la constante $5$ es $5x$."
        ]
      }
    },
    {
      "id": "int-1-ex2",
      "level": "intermedio",
      "statement": "Encuentra la antiderivada principal (con $C = 0$) de $f(x) = \\frac{1}{x^2} + 3\\sqrt{x}$ para $x > 0$.",
      "answer": "-1/x + 2*x^(3/2)",
      "alternatives": [
        "-1/x+2x^(3/2)",
        "-x^(-1)+2*x^(1.5)",
        "2*x*sqrt(x)-1/x",
        "-1/x + 2*x*sqrt(x)"
      ],
      "placeholder": "Ej: -1/x + 2*x^(3/2)",
      "hints": [
        "Reescribe el integrando con exponentes: $x^{-2} + 3x^{1/2}$.",
        "$\\int x^{-2}\\,dx = \\frac{x^{-1}}{-1} = -\\frac{1}{x}$.",
        "$\\int 3x^{1/2}\\,dx = 3 \\cdot \\frac{x^{3/2}}{3/2} = 2x^{3/2}$."
      ],
      "solutionSteps": [
        "Reescribimos: $\\int (x^{-2} + 3x^{1/2})\\,dx$.",
        "Integrando: $\\frac{x^{-1}}{-1} + 3\\left(\\frac{x^{3/2}}{3/2}\\right) = -\\frac{1}{x} + 2x^{3/2}$."
      ],
      "reviewTip": "Ten cuidado al sumar $1$ al exponente negativo $-2$: $-2 + 1 = -1$ (no $-3$).",
      "whyCorrect": "¡Excelente manejo de exponentes negativos y fraccionarios!",
      "methodId": "int-verificacion-derivada",
      "hintsByMethod": {
        "int-verificacion-derivada": [
          "Reescribe el integrando con exponentes: $x^{-2} + 3x^{1/2}$.",
          "$\\int x^{-2}\\,dx = \\frac{x^{-1}}{-1} = -\\frac{1}{x}$.",
          "$\\int 3x^{1/2}\\,dx = 3 \\cdot \\frac{x^{3/2}}{3/2} = 2x^{3/2}$."
        ],
        "int-convertir-potencias": [
          "Usando el enfoque **Reescribir raíces y fracciones simples antes de integrar**: Reescribe $\\sqrt[n]{x^m} = x^{m/n}$ y $\\frac{c}{x^k} = c\\,x^{-k}$.",
          "$\\int x^{-2}\\,dx = \\frac{x^{-1}}{-1} = -\\frac{1}{x}$.",
          "$\\int 3x^{1/2}\\,dx = 3 \\cdot \\frac{x^{3/2}}{3/2} = 2x^{3/2}$."
        ]
      }
    },
    {
      "id": "int-1-ex3",
      "level": "avanzado",
      "statement": "Sabiendo que $F'(x) = 6x^2 - 2x + 1$ y que la curva primitiva cumple la condición inicial $F(1) = 7$, calcula el valor numérico exacto de la constante de integración $C$ (o el valor de $F(0)$).",
      "answer": "5",
      "alternatives": [
        "5"
      ],
      "placeholder": "Valor numérico de la constante C...",
      "hints": [
        "Integra primero: $F(x) = 2x^3 - x^2 + x + C$.",
        "Sustituye $x = 1$ en $F(x)$ e iguala a $7$: $2(1)^3 - (1)^2 + 1 + C = 7$.",
        "Despeja $C$."
      ],
      "solutionSteps": [
        "Antiderivada general: $F(x) = \\int (6x^2 - 2x + 1)\\,dx = 2x^3 - x^2 + x + C$.",
        "Imponiendo $F(1) = 7$: $2(1) - 1 + 1 + C = 7 \\implies 2 + C = 7 \\implies C = 5$."
      ],
      "reviewTip": "Integra primero para hallar $2x^3 - x^2 + x + C$ y luego sustituye $x = 1$ para despejar $C$.",
      "whyCorrect": "¡Perfecto! La condición inicial $F(1) = 7$ fija de manera única la constante $C = 5$.",
      "methodId": "int-valor-inicial",
      "hintsByMethod": {
        "int-valor-inicial": [
          "Integra primero: $F(x) = 2x^3 - x^2 + x + C$.",
          "Sustituye $x = 1$ en $F(x)$ e iguala a $7$: $2(1)^3 - (1)^2 + 1 + C = 7$.",
          "Despeja $C$."
        ],
        "int-convertir-potencias": [
          "Usando el enfoque **Reescribir raíces y fracciones simples antes de integrar**: Reescribe $\\sqrt[n]{x^m} = x^{m/n}$ y $\\frac{c}{x^k} = c\\,x^{-k}$.",
          "Sustituye $x = 1$ en $F(x)$ e iguala a $7$: $2(1)^3 - (1)^2 + 1 + C = 7$.",
          "Despeja $C$."
        ],
        "int-dividir-expandir": [
          "Enfoque alternativo (**Dividir polinomios o expandir productos antes**): Si hay un único término abajo: parte la fracción $\\frac{A+B}{D} = \\frac{A}{D} + \\frac{B}{D}$.",
          "Sustituye $x = 1$ en $F(x)$ e iguala a $7$: $2(1)^3 - (1)^2 + 1 + C = 7$.",
          "Despeja $C$."
        ]
      }
    },
    {
      "id": "int-1-ex4",
      "level": "basico",
      "statement": "El flujo de entrada de agua a un tanque es $r(t) = 6t + 4$ litros por minuto. Si al comienzo ($t = 0$) el tanque contenía $10\\text{ litros}$, calcula cuántos litros totales tendrá en $t = 2$ minutos.",
      "answer": "30",
      "alternatives": [
        "30"
      ],
      "placeholder": "Volumen total en litros...",
      "whyCorrect": "La antiderivada es $V(t) = 3t^2 + 4t + C$; con $V(0) = 10$ resulta $C = 10$, y en $t = 2$ vale $V(2) = 3(4) + 4(2) + 10 = 30\\text{ L}$.",
      "reviewTip": "La condición inicial $V(0) = 10$ fija el valor exacto de la constante de integración $C$.",
      "hints": [
        "Integra la tasa de cambio: $V(t) = \\int (6t + 4)\\,dt = 3t^2 + 4t + C$.",
        "Usa $V(0) = 10$ para hallar $C = 10$.",
        "Evalúa $V(2) = 3(2)^2 + 4(2) + 10$."
      ],
      "solutionSteps": [
        "Antiderivada: $V(t) = 3t^2 + 4t + C$. Como $V(0) = 10$, entonces $C = 10$.",
        "En $t = 2$: $V(2) = 12 + 8 + 10 = 30\\text{ litros}$."
      ],
      "methodId": "int-verificacion-derivada",
      "hintsByMethod": {
        "int-verificacion-derivada": [
          "Integra la tasa de cambio: $V(t) = \\int (6t + 4)\\,dt = 3t^2 + 4t + C$.",
          "Usa $V(0) = 10$ para hallar $C = 10$.",
          "Evalúa $V(2) = 3(2)^2 + 4(2) + 10$."
        ],
        "int-convertir-potencias": [
          "Usando el enfoque **Reescribir raíces y fracciones simples antes de integrar**: Reescribe $\\sqrt[n]{x^m} = x^{m/n}$ y $\\frac{c}{x^k} = c\\,x^{-k}$.",
          "Usa $V(0) = 10$ para hallar $C = 10$.",
          "Evalúa $V(2) = 3(2)^2 + 4(2) + 10$."
        ],
        "int-valor-inicial": [
          "Enfoque alternativo (**Problema de Valor Inicial (Hallar C)**): Forma A: halla $F(x) = [\\text{antiderivada}] + C$, sustituye $x=x_0, F(x_0)=y_0$ y despeja $C$.",
          "Usa $V(0) = 10$ para hallar $C = 10$.",
          "Evalúa $V(2) = 3(2)^2 + 4(2) + 10$."
        ]
      }
    },
    {
      "id": "int-1-ex5",
      "level": "intermedio",
      "statement": "El perfil de una pista tiene pendiente dada por $\\frac{dy}{dx} = 4x - 3$. Si la curva pasa por el punto $(1, 5)$, calcula el valor exacto de la altura $y$ cuando $x = 3$.",
      "answer": "15",
      "alternatives": [
        "15"
      ],
      "placeholder": "Altura y(3)...",
      "whyCorrect": "Integrando, $y(x) = 2x^2 - 3x + C$. Con $y(1) = 2 - 3 + C = 5$ resulta $C = 6$, así que $y(3) = 2(9) - 3(3) + 6 = 15$.",
      "reviewTip": "Encuentra primero la familia de antiderivadas y luego sustituye $(1, 5)$ para determinar $C$.",
      "hints": [
        "Integra $4x - 3$ para obtener $y(x) = 2x^2 - 3x + C$.",
        "Sustituye $x = 1, y = 5$: $2(1) - 3(1) + C = 5 \\Rightarrow C = 6$.",
        "Calcula $y(3) = 2(3)^2 - 3(3) + 6$."
      ],
      "solutionSteps": [
        "$y(x) = 2x^2 - 3x + C$. Con $(1, 5)$: $-1 + C = 5 \\Rightarrow C = 6$.",
        "$y(3) = 18 - 9 + 6 = 15$."
      ],
      "methodId": "int-valor-inicial",
      "hintsByMethod": {
        "int-valor-inicial": [
          "Integra $4x - 3$ para obtener $y(x) = 2x^2 - 3x + C$.",
          "Sustituye $x = 1, y = 5$: $2(1) - 3(1) + C = 5 \\Rightarrow C = 6$.",
          "Calcula $y(3) = 2(3)^2 - 3(3) + 6$."
        ],
        "int-convertir-potencias": [
          "Usando el enfoque **Reescribir raíces y fracciones simples antes de integrar**: Reescribe $\\sqrt[n]{x^m} = x^{m/n}$ y $\\frac{c}{x^k} = c\\,x^{-k}$.",
          "Sustituye $x = 1, y = 5$: $2(1) - 3(1) + C = 5 \\Rightarrow C = 6$.",
          "Calcula $y(3) = 2(3)^2 - 3(3) + 6$."
        ],
        "int-verificacion-derivada": [
          "Enfoque alternativo (**Verificación Inversa Instantánea (Derivar)**): Toma cada término de tu respuesta $F(x)$ y derívalo.",
          "Sustituye $x = 1, y = 5$: $2(1) - 3(1) + C = 5 \\Rightarrow C = 6$.",
          "Calcula $y(3) = 2(3)^2 - 3(3) + 6$."
        ]
      }
    },
    {
      "id": "int-1-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Calcula la antiderivada principal (con $C = 0$): $$\\int (8x^3 - 6x + 4)\\,dx$$",
      "answer": "2*x^4 - 3*x^2 + 4*x",
      "alternatives": [
        "2x^4-3x^2+4x",
        "2*x^4-3*x^2+4*x"
      ],
      "placeholder": "Ej: 2x^4 - 3x^2 + 4x",
      "whyCorrect": "Aplicando $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$ término a término: $\\frac{8x^4}{4} - \\frac{6x^2}{2} + 4x = 2x^4 - 3x^2 + 4x$.",
      "reviewTip": "Suma $1$ a cada exponente y divide entre el nuevo exponente; comprueba derivando tu respuesta.",
      "hints": [
        "Integra término a término usando la linealidad de la integral.",
        "Calcula $\\int 8x^3\\,dx = 2x^4$, $\\int (-6x)\\,dx = -3x^2$ y $\\int 4\\,dx = 4x$.",
        "Verifica derivando $2x^4 - 3x^2 + 4x$ para recuperar $8x^3 - 6x + 4$."
      ],
      "solutionSteps": [
        "Aplicamos linealidad: $8\\int x^3\\,dx - 6\\int x\\,dx + 4\\int 1\\,dx$.",
        "Usamos la regla de potencias: $8\\cdot\\frac{x^4}{4} - 6\\cdot\\frac{x^2}{2} + 4x$.",
        "Simplificamos los coeficientes (con $C = 0$): $2x^4 - 3x^2 + 4x$."
      ],
      "methodId": "int-convertir-potencias",
      "hintsByMethod": {
        "int-convertir-potencias": [
          "Integra término a término usando $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$.",
          "Calcula $\\frac{8}{4}x^4 - \\frac{6}{2}x^2 + 4x$.",
          "Simplifica a $2x^4 - 3x^2 + 4x$."
        ],
        "int-verificacion-derivada": [
          "Propón cada antiderivada elemental: $2x^4$, $-3x^2$ y $4x$.",
          "Deriva la suma: $(2x^4 - 3x^2 + 4x)' = 8x^3 - 6x + 4$.",
          "Al coincidir exactamente con el integrando, confirmas $2x^4 - 3x^2 + 4x$."
        ]
      }
    },
    {
      "id": "int-1-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Calcula la antiderivada principal (con $C = 0$) para $x > 0$: $$\\int \\frac{x^3 + 2x}{x^2}\\,dx$$",
      "answer": "x^2/2 + 2*ln(x)",
      "alternatives": [
        "0.5*x^2 + 2*ln(x)",
        "(x^2)/2 + 2*ln(x)"
      ],
      "placeholder": "Ej: x^2/2 + 2*ln(x)",
      "whyCorrect": "Al dividir término a término $\\frac{x^3 + 2x}{x^2} = x + \\frac{2}{x}$, su antiderivada para $x > 0$ es $\\frac{x^2}{2} + 2\\ln(x)$.",
      "reviewTip": "Divide primero entre el monomio $x^2$ y recuerda que $\\int \\frac{1}{x}\\,dx = \\ln|x| + C$ (no uses la regla de potencias con $n = -1$).",
      "hints": [
        "Separa la fracción entre el denominador monomio: $\\frac{x^3}{x^2} + \\frac{2x}{x^2} = x + \\frac{2}{x}$.",
        "Integra el primer término: $\\int x\\,dx = \\frac{x^2}{2}$.",
        "Integra el segundo término para $x > 0$: $\\int \\frac{2}{x}\\,dx = 2\\ln(x)$."
      ],
      "solutionSteps": [
        "Dividimos término a término entre $x^2$: $\\int \\left(\\frac{x^3}{x^2} + \\frac{2x}{x^2}\\right)dx = \\int \\left(x + \\frac{2}{x}\\right)dx$.",
        "Integramos cada sumando: $\\int x\\,dx = \\frac{x^2}{2}$ y $2\\int \\frac{1}{x}\\,dx = 2\\ln|x| = 2\\ln(x)$ (en el dominio $x > 0$).",
        "Unimos ambos términos con $C = 0$: $\\frac{x^2}{2} + 2\\ln(x)$."
      ],
      "methodId": "int-dividir-expandir",
      "hintsByMethod": {
        "int-dividir-expandir": [
          "Separa la fracción entre el denominador monomio: $\\frac{x^3}{x^2} + \\frac{2x}{x^2} = x + \\frac{2}{x}$.",
          "Integra cada término por separado: $\\frac{x^2}{2}$ y $2\\ln|x|$ (que es $2\\ln(x)$ para $x > 0$).",
          "Combina el resultado para $x > 0$: $\\frac{x^2}{2} + 2\\ln(x)$."
        ],
        "int-verificacion-derivada": [
          "Deriva $\\frac{x^2}{2} + 2\\ln(x)$ para comprobar: obtienes $x + \\frac{2}{x}$.",
          "Recombina con denominador común $x^2$: $\\frac{x^3 + 2x}{x^2}$.",
          "Confirma así la antiderivada exacta $\\frac{x^2}{2} + 2\\ln(x)$."
        ]
      }
    },
    {
      "id": "int-1-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Si $F'(x) = 3e^x + 4x$ y $F(0) = 5$, calcula el valor exacto de $F(1)$ (en términos de $e$).",
      "answer": "3*e + 4",
      "alternatives": [
        "3e + 4",
        "3*exp(1) + 4",
        "4 + 3*e"
      ],
      "placeholder": "Ej: 3*e + 4",
      "whyCorrect": "Integrando se obtiene $F(x) = 3e^x + 2x^2 + C$; de $F(0) = 3 + C = 5$ resulta $C = 2$, y así $F(1) = 3e + 2 + 2 = 3e + 4$.",
      "reviewTip": "No olvides que $e^0 = 1$ al despejar la constante $C$ a partir de la condición inicial $F(0) = 5$.",
      "hints": [
        "Integra $F'(x) = 3e^x + 4x$ para obtener la familia $F(x) = 3e^x + 2x^2 + C$.",
        "Aplica la condición inicial $F(0) = 5$: $3e^0 + 2(0)^2 + C = 5 \\implies 3 + C = 5$.",
        "Con $C = 2$, evalúa $F(1) = 3e^1 + 2(1)^2 + 2$."
      ],
      "solutionSteps": [
        "Calculamos la antiderivada general: $F(x) = \\int (3e^x + 4x)\\,dx = 3e^x + 2x^2 + C$.",
        "Determinamos $C$ con $F(0) = 5$: $3e^0 + 0 + C = 5 \\implies 3 + C = 5 \\implies C = 2$.",
        "Evaluamos en $x = 1$: $F(1) = 3e^1 + 2(1)^2 + 2 = 3e + 4$."
      ],
      "methodId": "int-valor-inicial",
      "hintsByMethod": {
        "int-valor-inicial": [
          "Integra $F'(x) = 3e^x + 4x$ para obtener $F(x) = 3e^x + 2x^2 + C$.",
          "Sustituye $x = 0$ en $F(0) = 5$: $3(1) + 0 + C = 5 \\implies C = 2$.",
          "Evalúa $F(1) = 3e + 2(1) + 2 = 3e + 4$."
        ],
        "tablas-formas-inmediatas": [
          "Usa las primitivas inmediatas $\\int e^x\\,dx = e^x$ y $\\int x\\,dx = \\frac{x^2}{2}$.",
          "Aplica el incremento acumulado: $F(1) = F(0) + \\left[3e^x + 2x^2\\right]_0^1$.",
          "Calcula $5 + (3e + 2 - 3) = 3e + 4$."
        ]
      }
    },
    {
      "id": "int-1-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "tablas-formas-inmediatas",
      "statement": "Calcula la antiderivada principal (con $C = 0$) en el intervalo $\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)$: $$\\int \\left(3\\sec^2(x) - 2\\cos(x) + 4\\right)\\,dx$$",
      "placeholder": "Ej: 3*tan(x) - 2*sin(x) + 4*x",
      "answer": "3*tan(x) - 2*sin(x) + 4*x",
      "alternatives": [
        "3*tan(x) - 2*sen(x) + 4*x",
        "3*tan(x)-2*sin(x)+4*x"
      ],
      "hints": [
        "Aplica la linealidad de la integral indefinida para separar los tres términos.",
        "Usa las antiderivadas trigonométricas inmediatas: $\\int \\sec^2(x)\\,dx = \\tan(x) + C$ y $\\int \\cos(x)\\,dx = \\operatorname{sen}(x) + C$.",
        "Integra la constante $4$ como $4x$ y verifica derivando tu resultado."
      ],
      "hintsByMethod": {
        "tablas-formas-inmediatas": [
          "Separa en $3\\int \\sec^2(x)\\,dx - 2\\int \\cos(x)\\,dx + \\int 4\\,dx$.",
          "Recuerda que $(\\tan x)' = \\sec^2 x$ y $(\\operatorname{sen} x)' = \\cos x$.",
          "Combina con $C = 0$: $3\\tan(x) - 2\\operatorname{sen}(x) + 4x$."
        ],
        "int-verificacion-derivada": [
          "Propón $F(x) = 3\\tan(x) - 2\\operatorname{sen}(x) + 4x$ en $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$.",
          "Deriva término a término: $F'(x) = 3\\sec^2(x) - 2\\cos(x) + 4$.",
          "Al coincidir exactamente con el integrando, confirmas la antiderivada principal."
        ]
      },
      "solutionSteps": [
        "$\\because$ El integrando es continuo en el intervalo conexo $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$, aplicamos linealidad: $\\int \\left(3\\sec^2(x) - 2\\cos(x) + 4\\right)dx = 3\\int \\sec^2(x)\\,dx - 2\\int \\cos(x)\\,dx + 4\\int 1\\,dx$.",
        "Aplicamos las antiderivadas inmediatas: $3\\tan(x) - 2\\operatorname{sen}(x) + 4x + C$.",
        "Verificamos por derivación: $\\frac{d}{dx}[3\\tan(x) - 2\\operatorname{sen}(x) + 4x] = 3\\sec^2(x) - 2\\cos(x) + 4$. Con $C = 0$, $\\therefore F(x) = 3\\tan(x) - 2\\operatorname{sen}(x) + 4x$. $\\blacksquare$"
      ],
      "whyCorrect": "Las antiderivadas inmediatas de $\\sec^2(x)$, $\\cos(x)$ y $1$ son $\\tan(x)$, $\\operatorname{sen}(x)$ y $x$, dando $3\\tan(x) - 2\\operatorname{sen}(x) + 4x$.",
      "reviewTip": "Comprueba siempre los signos trigonométricos derivando tu antiderivada: $(\\operatorname{sen} x)' = +\\cos x$, así que $-2\\cos x$ integra a $-2\\operatorname{sen} x$."
    },
    {
      "id": "int-1-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "int-valor-inicial",
      "statement": "Una función $f$ satisface $f''(x) = 12x^2 - 6x + 2$ para todo $x \\in \\mathbb{R}$, con $f'(0) = 1$ y $f(1) = 4$. Calcula el valor exacto de $f(2)$.",
      "placeholder": "Ej: 16",
      "answer": "16",
      "alternatives": [
        "16",
        "16.0"
      ],
      "hints": [
        "Integra $f''(x)$ una primera vez para hallar $f'(x) = 4x^3 - 3x^2 + 2x + C_1$ y determina $C_1$ con $f'(0) = 1$.",
        "Integra $f'(x)$ una segunda vez para obtener $f(x) = x^4 - x^3 + x^2 + x + C_2$ y determina $C_2$ con $f(1) = 4$.",
        "Evalúa la función completamente determinada $f(x)$ en $x = 2$."
      ],
      "hintsByMethod": {
        "int-valor-inicial": [
          "Primera integración: $f'(x) = 4x^3 - 3x^2 + 2x + C_1$; usando $f'(0) = 1$ resulta $C_1 = 1$.",
          "Segunda integración: $f(x) = x^4 - x^3 + x^2 + x + C_2$; usando $f(1) = 2 + C_2 = 4$ resulta $C_2 = 2$.",
          "Evalúa $f(2) = 16 - 8 + 4 + 2 + 2 = 16$."
        ],
        "int-convertir-potencias": [
          "Aplica $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$ dos veces consecutivas preservando cada constante de integración.",
          "Determina paso a paso $C_1 = 1$ y $C_2 = 2$ con las dos condiciones dadas.",
          "Calcula $f(2) = 2^4 - 2^3 + 2^2 + 2 + 2 = 16$."
        ]
      },
      "solutionSteps": [
        "Integramos $f''(x) = 12x^2 - 6x + 2$: $f'(x) = \\int (12x^2 - 6x + 2)\\,dx = 4x^3 - 3x^2 + 2x + C_1$.",
        "Imponemos $f'(0) = 1$: $0 - 0 + 0 + C_1 = 1 \\implies C_1 = 1$, luego $f'(x) = 4x^3 - 3x^2 + 2x + 1$.",
        "Integramos nuevamente: $f(x) = \\int (4x^3 - 3x^2 + 2x + 1)\\,dx = x^4 - x^3 + x^2 + x + C_2$. Con $f(1) = 4$: $1 - 1 + 1 + 1 + C_2 = 4 \\iff C_2 = 2$.",
        "Evaluamos $f(x) = x^4 - x^3 + x^2 + x + 2$ en $x = 2$: $f(2) = 16 - 8 + 4 + 2 + 2 = 16$. $\\therefore f(2) = 16$. $\\blacksquare$"
      ],
      "whyCorrect": "Integrando dos veces y fijando $C_1 = 1$ y $C_2 = 2$ se obtiene $f(x) = x^4 - x^3 + x^2 + x + 2$, cuyo valor en $2$ es $16$.",
      "reviewTip": "Cuando integras desde $f''$ hasta $f$, determina $C_1$ antes de realizar la segunda integración para evitar arrastrar términos lineales $C_1 x$."
    }
  ],
  "quiz": [
    {
      "question": "¿Cuál es el resultado de la integral indefinida $\\int \\left(e^x + \\frac{4}{x} - \\text{sen}(x)\\right) dx$?",
      "options": [
        "e^x + 4 ln|x| + cos(x) + C",
        "e^x + 4 ln|x| - cos(x) + C",
        "e^x - 4/x² + cos(x) + C",
        "x·e^(x-1) + 4 ln|x| + cos(x) + C"
      ],
      "correctIndex": 0,
      "explanation": "Tenemos $\\int e^x\\,dx = e^x$, $\\int \\frac{4}{x}\\,dx = 4\\ln|x|$ y $\\int (-\\text{sen}(x))\\,dx = +\\cos(x) + C$.",
      "methodId": "int-valor-inicial"
    },
    {
      "question": "¿Qué representa geométricamente la constante $C$ en la integral indefinida $F(x) + C$?",
      "options": [
        "Una familia de curvas paralelas trasladadas verticalmente que tienen todas la misma pendiente en cada x",
        "La pendiente de la recta tangente en el origen",
        "El área encerrada entre x = 0 y x = C",
        "Una asíntota horizontal en y = C"
      ],
      "correctIndex": 0,
      "explanation": "Sumar una constante $C$ traslada verticalmente la gráfica de $F(x)$ sin alterar la inclinación de sus rectas tangentes.",
      "methodId": "int-valor-inicial"
    },
    {
      "methodId": "int-valor-inicial",
      "question": "Si $F'(x) = 2x + 3$ y se conoce $F(1) = 7$, ¿cuál es el valor exacto de la constante $C$?",
      "options": [
        "$C = 3$",
        "$C = 7$",
        "$C = 4$",
        "$C = 2$"
      ],
      "correctIndex": 0,
      "explanation": "Integramos $F(x) = x^2 + 3x + C$. Sustituyendo $x = 1$: $1 + 3 + C = 7 \\implies C = 3$."
    },
    {
      "methodId": "tablas-formas-inmediatas",
      "question": "¿Cuál es el resultado de la integral inmediata de tabla $\\int \\frac{dx}{x^2 + 9}$?",
      "options": [
        "$\\arctan\\left(\\frac{x}{3}\\right) + C$",
        "$\\frac{1}{3}\\arctan\\left(\\frac{x}{3}\\right) + C$",
        "$\\ln|x^2 + 9| + C$",
        "$\\frac{1}{9}\\arctan(x) + C$"
      ],
      "correctIndex": 1,
      "explanation": "Con $a = 3$, $\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a}\\arctan\\left(\\frac{x}{a}\\right) + C$."
    }
  ]
});
})(window.MatInteractiva);
