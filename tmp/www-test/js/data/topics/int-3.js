/* ==========================================================================
   MATETIC - Tema Autónomo: Integrales — Integrales Definidas, Teorema Fundamental del Cálculo, Área Bajo la Curva y Aplicaciones
   Archivo: js/data/topics/int-3.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('integrales', {
  "id": "int-3",
  "title": "Integrales Definidas, Teorema Fundamental del Cálculo, Área Bajo la Curva y Aplicaciones",
  "summary": "Sumas de Riemann, Regla de Barrow F(b) - F(a), diferenciación visual y analítica entre áreas positivas y negativas, y aplicaciones.",
  "graphPreset": "x^3 - 4*x",
  "interactiveGraph": {
    "mode": "integrals",
    "title": "Laboratorio del Teorema Fundamental del Cálculo: Áreas Positivas y Negativas",
    "description": "En azul se sombrea la región donde f(x) ≥ 0 (aportación positiva a la integral) y en ámbar donde f(x) < 0 (aportación negativa). Modifica [a, b] y compara la Integral Neta con el Área Geométrica Total.",
    "fn": "x^3 - 4*x",
    "a": -2,
    "b": 2,
    "n": 20,
    "xDomain": [
      -3,
      3
    ],
    "yDomain": [
      -5,
      5
    ],
    "presets": [
      {
        "label": "Simétrica (+ y -): x³ - 4x en [-2, 2]",
        "fn": "x^3 - 4*x",
        "a": -2,
        "b": 2,
        "n": 20
      },
      {
        "label": "Parábola positiva: 4 - x² en [-2, 2]",
        "fn": "4 - x^2",
        "a": -2,
        "b": 2,
        "n": 18
      },
      {
        "label": "Coseno con cambio de signo: cos(x) en [0, 3.14]",
        "fn": "cos(x)",
        "a": 0,
        "b": 3.14,
        "n": 18
      }
    ]
  },
  "demoAnimations": [
    "int-suma-riemann"
  ],
  "theory": {
    "intro": [
      "Durante siglos, el cálculo de rectas tangentes (derivadas) y el cálculo de áreas de regiones curvas (integrales definidas) se consideraron problemas completamente independientes. El descubrimiento cumbre de Isaac Newton y Gottfried Wilhelm Leibniz fue el **Teorema Fundamental del Cálculo (TFC)**, que demuestra que la derivación y la integración son operaciones inversas.",
      "Gracias al Teorema Fundamental del Cálculo, en lugar de calcular límites infinitos de sumas de rectángulos (Sumas de Riemann), podemos evaluar con exactitud cualquier **integral definida** $\\int_a^b f(x)\\,dx$ simplemente restando los valores de una antiderivada en los extremos del intervalo: $F(b) - F(a)$."
    ],
    "prerequisites": [
      "Cálculo de antiderivadas $F(x)$ mediante reglas básicas y cambio de variable.",
      "Resolución de ecuaciones $f(x) = 0$ para localizar dónde una curva cruza el eje $X$ y cambia de signo."
    ],
    "detailedExplanation": [
      "**1. De las Sumas de Riemann a la Integral Definida:** Para medir la región bajo $y = f(x)$ en $[a, b]$, dividimos el intervalo en $n$ subintervalos de ancho $\\Delta x = \\frac{b - a}{n}$ y sumamos las áreas firmadas de $n$ rectángulos: $S_n = \\sum_{i=1}^n f(x_i^*)\\,\\Delta x$. Cuando el número de rectángulos tiende a infinito ($n \\to \\infty$), este límite define la **integral definida** $\\int_a^b f(x)\\,dx$.",
      "**2. El Teorema Fundamental del Cálculo (Regla de Barrow):** Si $f(x)$ es continua en $[a, b]$ y $F(x)$ es cualquier antiderivada de $f(x)$ (es decir, $F'(x) = f(x)$), entonces: $$\\int_a^b f(x)\\,dx = \\Big[F(x)\\Big]_a^b = F(b) - F(a)$$ Observa que la constante $C$ se cancela automáticamente al restar $(F(b) + C) - (F(a) + C)$.",
      "**3. Diferencia crucial entre Integral Definida (Área Neta) y Área Geométrica Total:**\n- Donde la curva está **por encima del eje $X$** ($f(x) \\ge 0$), la integral acumula **área positiva**.\n- Donde la curva está **por debajo del eje $X$** ($f(x) < 0$), las alturas $f(x_i)$ son negativas y la integral acumula **valor negativo**.\n- Por tanto, $\\int_a^b f(x)\\,dx = \\text{Área}_{(+)} - \\text{Área}_{(-)}$ es el **área neta con signo**. Si se desea el **área geométrica total** (que siempre es positiva), debemos hallar las raíces $c \\in (a, b)$ donde $f(c) = 0$, dividir la integral en subintervalos y sumar los valores absolutos: $\\text{Área Total} = \\int_a^b |f(x)|\\,dx$."
    ],
    "concepts": [
      {
        "title": "1. Teorema Fundamental del Cálculo (Parte 1 y Parte 2)",
        "body": "- **Parte 1 (Derivada de una función integral):** Si $G(x) = \\int_a^x f(t)\\,dt$, entonces $G'(x) = f(x)$.\n- **Parte 2 (Regla de Evaluación de Barrow):** Si $F'(x) = f(x)$, entonces: $$\\int_a^b f(x)\\,dx = F(b) - F(a)$$",
        "simple": "Parte 1 dice que derivar una integral acumulada recupera la función original; Parte 2 es la fórmula práctica $F(b)-F(a)$."
      },
      {
        "title": "2. Propiedades de la Integral Definida",
        "body": "- **Intervalo nulo:** $\\int_a^a f(x)\\,dx = 0$.\n- **Inversión de límites:** $\\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx$.\n- **Aditividad de intervalos:** Para cualquier $c \\in [a, b]$, $\\int_a^b f(x)\\,dx = \\int_a^c f(x)\\,dx + \\int_c^b f(x)\\,dx$.",
        "simple": "Si inviertes los límites de $a$ a $b$, el signo se voltea; si el límite de inicio y fin son iguales, el área vale cero; y siempre puedes cortar el tramo por la mitad en un punto $c$."
      },
      {
        "title": "3. Interpretación Geométrica: Áreas Positivas vs. Áreas Negativas",
        "body": "- **Integral Definida (Cambio Neto):** $\\int_a^b f(x)\\,dx = A_{\\text{arriba}} - A_{\\text{abajo}}$.\n- **Área Geométrica Total:** $$A_{\\text{total}} = \\int_a^b |f(x)|\\,dx = A_{\\text{arriba}} + A_{\\text{abajo}}$$",
        "simple": "Piensa en ganancias y pérdidas: la integral neta suma ganancias y resta pérdidas; el área total suma el tamaño absoluto de ambas sin importar el signo."
      },
      {
        "title": "4. Aplicaciones Físicas y Geométricas",
        "body": "- **Desplazamiento vs. Distancia recorrida:** Si $v(t)$ es la velocidad, $\\int_{t_1}^{t_2} v(t)\\,dt$ es el **desplazamiento neto**, mientras que $\\int_{t_1}^{t_2} |v(t)|\\,dt$ es la **distancia total recorrida**.\n- **Valor promedio de una función en $[a, b]$:** $f_{\\text{prom}} = \\frac{1}{b - a} \\int_a^b f(x)\\,dx$.",
        "simple": "Sirve para hallar el valor promedio exacto de una curva continua y el trabajo, desplazamiento o volumen en ciencias."
      }
    ],
    "formulas": [
      {
        "label": "Teorema Fundamental del Cálculo (Regla de Barrow)",
        "expr": "\\int_a^b f(x)\\,dx = \\Big[F(x)\\Big]_a^b = F(b) - F(a) \\quad (\\text{donde } F'(x) = f(x))",
        "note": "Requiere que el integrando $f$ sea **continuo en $[a, b]$** (si hay discontinuidad infinita en $[a, b]$, la integral es impropia y no aplica Barrow directo); evalúa siempre primero $F(b)$ y resta $F(a)$.",
        "simple": "Calcula tu antiderivada $F(x)$, sustituye el número de arriba $b$, sustituye el número de abajo $a$ entre paréntesis, y réstalos."
      },
      {
        "label": "Área Neta vs. Área Geométrica Total",
        "expr": "I_{\\text{neta}} = A_{+} - A_{-} \\quad ; \\quad A_{\\text{total}} = \\int_a^b |f(x)|\\,dx = A_{+} + A_{-}",
        "note": "Usa la gráfica interactiva superior para visualizar en azul A+ y en ámbar A-.",
        "simple": "Área neta deja los signos positivos y negativos cancelarse; área geométrica toma el valor absoluto de cada tramo."
      }
    ],
    "theorems": [
      {
        "badge": "Teorema Fundamental del Cálculo (I y II)",
        "title": "Conexión Exacta entre Derivación e Integración (Regla de Barrow)",
        "hypothesis": "Sea $f$ **continua** en el intervalo cerrado $[a, b]$.",
        "statement": "**Parte I:** La función área $g(x) = \\int_a^x f(t)\\,dt$ es continua en $[a,b]$, derivable en $(a,b)$ y $g'(x) = f(x)$. **Parte II (Barrow):** Si $F$ es cualquier antiderivada de $f$ en $[a, b]$ ($F' = f$), entonces $\\int_a^b f(x)\\,dx = F(b) - F(a)$.",
        "proofSteps": [
          "Para la Parte II: sea $a = x_0 < x_1 < \\dots < x_n = b$ una partición regular de $[a, b]$ con paso $\\Delta x = \\frac{b-a}{n}$.",
          "Escribimos la diferencia total como suma telescópica: $F(b) - F(a) = \\sum_{i=1}^n [F(x_i) - F(x_{i-1})]$.",
          "Como $F$ es continua en $[x_{i-1}, x_i]$ y derivable en $(x_{i-1}, x_i)$ con $F' = f$, el Teorema del Valor Medio garantiza un $c_i \\in (x_{i-1}, x_i)$ tal que $F(x_i) - F(x_{i-1}) = F'(c_i)\\Delta x = f(c_i)\\Delta x$.",
          "Sumando obtenemos $F(b) - F(a) = \\sum_{i=1}^n f(c_i)\\Delta x$. Al refinar $n \\to \\infty$, la suma de Riemann converge a $\\int_a^b f(x)\\,dx$, quedando $F(b) - F(a) = \\int_a^b f(x)\\,dx$. $\\blacksquare$"
        ],
        "simple": "La rapidez con que crece el área acumulada hasta $x$ mide justo la altura vertical $f(x)$ del borde derecho; por eso área acumulada y derivada son operaciones inversas."
      }
    ],
    "simpleIntro": "La integral definida calcula el área exacta encerrada bajo una curva entre dos límites $a$ y $b$. El Teorema Fundamental del Cálculo conecta por fin derivadas e integrales: para medir esa área infinitamente fina, solo buscas una antiderivada y restas su valor en el final menos el inicio.",
    "simplePrereqs": "Necesitas saber sacar antiderivadas básicas y evaluar funciones en números respetando paréntesis y signos negativos.",
    "detailedSimple": [
      "Originalmente el área se aproximaba partiendo el tramo en cientos de rectángulos angostos y sumándolos al infinito (Sumas de Riemann).",
      "La Regla de Barrow te evita esas sumas gigantescas: integras una sola vez a $F(x)$ y calculas $F(b) - F(a)$; el $+C$ se cancela solo porque aparece en ambos lados.",
      "Cuidado vital: la integral normal resta las áreas que quedan debajo del eje $X$ (área neta); si quieres el área geométrica real de pintura necesaria, primero buscas donde cruza el eje $X$ y sumas cada pedazo en positivo."
    ]
  },
  "methods": [
    {
      "id": "regla-barrow",
      "badge": "Forma 1 · Regla de Barrow F(b) - F(a)",
      "title": "Antiderivada clásica y evaluación protegida entre paréntesis",
      "when": "El método estándar para cualquier integral definida donde conoces la antiderivada.",
      "idea": "Encuentra $F(x)$ (sin necesidad de escribir $+C$), evalúa $[F(b)] - [F(a)]$ protegiendo el segundo bloque con corchetes.",
      "simple": "Primero sustituyes el número de arriba en toda tu integral, abres un menos con paréntesis grande y sustituyes el de abajo.",
      "steps": [
        "Verifica que el integrando $f(x)$ sea continuo en $[a, b]$ y obtén una antiderivada $F(x)$ con $F'(x) = f(x)$.",
        "Calcula $F(b)$ y por separado $F(a)$.",
        "Resta $F(b) - F(a)$ simplificando signos."
      ],
      "miniExample": "$\\int_1^3 (3x^2-2x+1)dx = [x^3-x^2+x]_1^3 = (27-9+3) - (1-1+1) = 21 - 1 = 20$.",
      "moreExamples": [
        {
          "title": "Polinomio evaluado con paréntesis protectores",
          "problem": "Calcula $\\int_{-1}^{2} (3x^2 - 2x + 1)\\,dx$.",
          "steps": [
            "Antiderivada: $F(x) = x^3 - x^2 + x$.",
            "Evalúa $F(2) - F(-1) = (8 - 4 + 2) - (-1 - 1 - 1) = 6 - (-3) = 9$."
          ],
          "result": "$9$"
        },
        {
          "title": "Integral definida trigonométrica",
          "problem": "Evalúa $\\int_{0}^{\\pi/2} \\cos x\\,dx$.",
          "steps": [
            "La antiderivada es $\\operatorname{sen}x$.",
            "Aplica Barrow: $\\operatorname{sen}(\\pi/2) - \\operatorname{sen}(0) = 1 - 0 = 1$."
          ],
          "result": "$1$"
        }
      ],
      "tags": [
        "integrales",
        "definidas",
        "tfc"
      ],
      "solverMethodId": "calculus-full"
    },
    {
      "id": "simetria-par-impar",
      "badge": "Forma 2 · Simetría en [-a, a] (Pares e Impares)",
      "title": "Aprovechar $f(-x)=-f(x)$ (da $0$) o $f(-x)=f(x)$ (duplica $\\int_0^a$)",
      "when": "¡Ahorra muchísimo tiempo y errores de signo siempre que los límites sean opuestos simétricos como $[-2, 2]$ o $[-\\pi, \\pi]$!",
      "idea": "En un intervalo simétrico $[-a, a]$, cualquier término con exponente impar ($x, x^3, \\operatorname{sen} x$) tiene exactamente tanta área arriba como abajo y se anula directo a $0$; los términos pares ($x^2, \\cos x$) solo los calculas desde $0$ a $a$ y duplicas.",
      "simple": "En tramos espejo como $[-2, 2]$, si la función es impar su integral neta vale $0$ directo, y para área total basta calcular la mitad derecha y multiplicarla por $2$.",
      "steps": [
        "Verifica si el intervalo es de la forma $[-a, a]$.",
        "Separa términos impares ($\\int_{-a}^a f_{\\text{impar}} = 0$ directo en neta) y términos pares ($2\\int_0^a f_{\\text{par}}$).",
        "Si te piden área geométrica total (con valor absoluto $|f|$), una función impar vuelve igual ambos lados, dando $2\\int_0^a |f(x)|dx$!"
      ],
      "miniExample": "Para $f(x)=x^3-4x$ en $[-2, 2]$: es 100% impar, así que su integral neta vale $0$ al instante, y su área total es simplemente $2|\\int_0^2(x^3-4x)dx|$.",
      "moreExamples": [
        {
          "title": "Función impar en intervalo simétrico",
          "problem": "Calcula $\\int_{-5}^{5} (x^5 - 7x^3 + 2x)\\,dx$.",
          "steps": [
            "Comprueba $f(-x) = -x^5 + 7x^3 - 2x = -f(x)$: es una función impar continua.",
            "Por simetría en $[-5, 5]$, las áreas positivas y negativas se cancelan exactamente."
          ],
          "result": "$0$"
        },
        {
          "title": "Función par duplicando desde $0$",
          "problem": "Calcula $\\int_{-2}^{2} (3x^2 + 4)\\,dx$.",
          "steps": [
            "Como $f(-x) = f(x)$ es par, reduce a $2\\int_{0}^{2} (3x^2 + 4)\\,dx$.",
            "Evalúa: $2[x^3 + 4x]_0^2 = 2(8 + 8) = 32$."
          ],
          "result": "$32$"
        }
      ],
      "tags": [
        "integrales",
        "definidas",
        "simetria"
      ]
    },
    {
      "id": "geometria-y-trapecio",
      "badge": "Forma 3 · Geometría elemental y Aproximación Numérica",
      "title": "Áreas con rectángulos/triángulos/semicírculos o Suma de Trapecios para comprobar",
      "when": "Útil cuando el integrando es una línea recta, valor absoluto o $\\sqrt{r^2-x^2}$, o para comprobar cualquier Barrow.",
      "idea": "Puedes dibujar el área y usar $\\frac{\\text{base}\\times\\text{altura}}{2}$ o estimar con la Regla del Trapecio para asegurarte de que no fallaste un signo.",
      "simple": "Estimar el tamaño del dibujo con dos o tres rectángulos o trapecios te avisa al instante si tu integral definida se salió de escala o dio el signo opuesto.",
      "steps": [
        "Si el dibujo es triángulo, trapecio o semicírculo, aplica su fórmula geométrica directa.",
        "Para comprobar una curva cualquiera con trapecios ($n$ tramos de ancho $\\Delta x$): $\\frac{\\Delta x}{2}[f(x_0)+2f(x_1)+\\dots+f(x_n)]$."
      ],
      "miniExample": "Para $\\int_0^3 x^2\\,dx$ con $n=3$ trapecios ($\\Delta x=1$): $\\frac{1}{2}[0+2(1)+2(4)+9] = 9.5$ (cerca del valor exacto $9$).",
      "moreExamples": [
        {
          "title": "Área de un semicírculo sin integrar",
          "problem": "Calcula $\\int_{-3}^{3} \\sqrt{9 - x^2}\\,dx$ geométricamente.",
          "steps": [
            "La curva $y = \\sqrt{9 - x^2}$ es la mitad superior del círculo de radio $r = 3$.",
            "El área del semicírculo es $\\frac{1}{2}\\pi r^2 = \\frac{9\\pi}{2}$."
          ],
          "result": "$\\frac{9\\pi}{2}$"
        },
        {
          "title": "Área de un trapecio para función lineal",
          "problem": "Evalúa $\\int_{1}^{5} (2x + 1)\\,dx$ usando el área de un trapecio.",
          "steps": [
            "Base $b = 5 - 1 = 4$, altura izquierda $f(1) = 3$ y altura derecha $f(5) = 11$.",
            "Área del trapecio: $\\frac{3 + 11}{2} \\cdot 4 = 28$."
          ],
          "result": "$28$"
        }
      ],
      "tags": [
        "integrales",
        "areas",
        "numerico"
      ]
    },
    {
      "id": "cambio-limites",
      "badge": "Forma 4 · Cambio de variable cambiando los límites [a, b] → [g(a), g(b)]",
      "title": "Evitar regresar a $x$ en integrales definidas por sustitución",
      "when": "Siempre que hagas una sustitución $u = g(x)$ dentro de una integral definida.",
      "idea": "Una vez cambias a $u$, evalúa $u_{\\text{inf}} = g(a)$ y $u_{\\text{sup}} = g(b)$ y haz Barrow directamente en $u$ sin regresar jamás a $x$.",
      "simple": "Si cambias también los numeritos de los límites al pasar a $u$, evalúas directo en $u$ y te ahorras volver a la $x$ original.",
      "steps": [
        "Elige $u = g(x)$ y halla $du = g'(x)\\,dx$.",
        "Transforma los límites: nuevo abajo $= g(a)$, nuevo arriba $= g(b)$.",
        "Integra en $u$ y evalúa directo $[F(u)]_{g(a)}^{g(b)}$."
      ],
      "miniExample": "$\\int_0^4 x\\sqrt{x^2+9}\\,dx$: con $u=x^2+9$, $0\\to 9$ y $4\\to 25$: $\\frac{1}{2}\\int_9^{25}u^{1/2}du = \\frac{1}{3}[25^{3/2}-9^{3/2}] = \\frac{125-27}{3} = \\frac{98}{3}$.",
      "moreExamples": [
        {
          "title": "Sustitución cuadrática sin volver a $x$",
          "problem": "Calcula $\\int_{0}^{2} 2x(x^2 + 1)^2\\,dx$ cambiando límites.",
          "steps": [
            "Sea $u = x^2 + 1$, $du = 2x\\,dx$; nuevos límites: $x=0 \\Rightarrow u=1$ y $x=2 \\Rightarrow u=5$.",
            "Integra en $u$: $\\int_{1}^{5} u^2\\,du = \\left[\\frac{u^3}{3}\\right]_1^5 = \\frac{125 - 1}{3} = \\frac{124}{3}$."
          ],
          "result": "$\\frac{124}{3}$"
        },
        {
          "title": "Sustitución exponencial en integral definida",
          "problem": "Evalúa $\\int_{0}^{\\ln 3} e^x(e^x + 1)\\,dx$.",
          "steps": [
            "Sea $u = e^x + 1$, $du = e^x dx$; límites: $x=0 \\Rightarrow u=2$, $x=\\ln 3 \\Rightarrow u=4$.",
            "Calcula $\\int_{2}^{4} u\\,du = \\left[\\frac{u^2}{2}\\right]_2^4 = 8 - 2 = 6$."
          ],
          "result": "$6$"
        }
      ],
      "tags": [
        "integrales",
        "definidas",
        "sustitucion"
      ]
    },
    {
      "id": "valor-promedio-integral",
      "badge": "Forma 5 · Valor Promedio y Teorema del Valor Medio Integral",
      "title": "Fórmula de altura promedio $f_{\\text{prom}} = \\frac{1}{b-a}\\int_a^b f(x)\\,dx$",
      "when": "Cuando piden el promedio continuo de temperatura, velocidad o altura en un intervalo.",
      "idea": "El promedio de un rectángulo con la misma área que tu región curva es simplemente $(\\text{Área neta}) / (\\text{Ancho } b-a)$.",
      "simple": "El valor promedio equivale a aplastar la arena bajo la curva para dejarla plana como un rectángulo del mismo ancho: su nueva altura plana es el promedio.",
      "steps": [
        "Calcula la integral definida $\\int_a^b f(x)\\,dx$.",
        "Divide ese número entre la longitud $(b - a)$ del intervalo.",
        "Si piden el punto $c$ que logra el promedio, iguala $f(c) = f_{\\text{prom}}$ y despeja $c \\in (a, b)$."
      ],
      "miniExample": "Promedio de $x^2$ en $[0, 3]$: $\\frac{1}{3-0}\\int_0^3 x^2\\,dx = \\frac{9}{3} = 3$; se alcanza en $c^2=3 \\implies c=\\sqrt{3}$.",
      "moreExamples": [
        {
          "title": "Valor promedio de una parábola",
          "problem": "Halla el valor promedio de $f(x) = x^2$ en $[0, 3]$.",
          "steps": [
            "Aplica $f_{\\text{prom}} = \\frac{1}{3 - 0}\\int_{0}^{3} x^2\\,dx$.",
            "Calcula $\\frac{1}{3}\\left[\\frac{x^3}{3}\\right]_0^3 = \\frac{1}{3}(9) = 3$."
          ],
          "result": "$3$"
        },
        {
          "title": "Temperatura promedio en un ciclo senoidal",
          "problem": "Calcula el valor promedio de $f(x) = \\operatorname{sen}x$ en $[0, \\pi]$.",
          "steps": [
            "$f_{\\text{prom}} = \\frac{1}{\\pi}\\int_{0}^{\\pi} \\operatorname{sen}x\\,dx = \\frac{1}{\\pi}[-\\cos x]_0^\\pi$.",
            "Evalúa: $\\frac{1}{\\pi}(1 - (-1)) = \\frac{2}{\\pi} \\approx 0.637$."
          ],
          "result": "$\\frac{2}{\\pi} \\approx 0.637$"
        }
      ],
      "tags": [
        "integrales",
        "definidas",
        "promedio"
      ]
    },
    {
      "id": "integrales-impropias",
      "badge": "Forma 6 · Integrales impropias",
      "title": "Integrales impropias (límites infinitos y asíntotas internas)",
      "when": "Cuando un límite de integración es $\\pm\\infty$ o el integrando tiene una discontinuidad infinita dentro de $[a, b]$.",
      "idea": "Reemplaza el infinito o el punto singular por un parámetro $t$, calcula la integral definida habitual y luego toma el límite cuando $t \\to \\infty$ (o $t \\to c^\\pm$).",
      "simple": "No puedes meter $\\infty$ directo en Barrow: primero pones una letra $t$, integras normal y al final ves si el resultado se frena en un número (converge) o se dispara (diverge).",
      "steps": [
        "Identifica si es Tipo I (intervalo infinito) o Tipo II (asíntota vertical en $c$).",
        "Reescribe como límite: $\\int_a^\\infty f(x)\\,dx = \\lim_{t\\to\\infty} \\int_a^t f(x)\\,dx$.",
        "Evalúa la antiderivada y toma el límite para dictaminar convergencia o divergencia."
      ],
      "miniExample": "$\\int_1^\\infty \\frac{1}{x^2}\\,dx = \\lim_{t\\to\\infty}\\left[-\\frac{1}{x}\\right]_1^t = \\lim_{t\\to\\infty}\\left(-\\frac{1}{t} + 1\\right) = 1$ (converge).",
      "moreExamples": [
        {
          "title": "Integral impropia divergente ($p = 1$)",
          "problem": "Determina si $\\int_1^\\infty \\dfrac{1}{x}\\,dx$ converge.",
          "steps": [
            "Calculamos $\\lim_{t\\to\\infty}[\\ln x]_1^t = \\lim_{t\\to\\infty}(\\ln t - 0) = +\\infty$.",
            "Como el límite no es finito, la integral diverge."
          ],
          "result": "Diverge ($+\\infty$)"
        },
        {
          "title": "Integral impropia Tipo II con singularidad en $0$",
          "problem": "Evalúa $\\int_0^1 \\dfrac{1}{\\sqrt{x}}\\,dx$.",
          "steps": [
            "Como $\\frac{1}{\\sqrt{x}}$ diverge en $x = 0$, reescribimos $\\lim_{t\\to 0^+} \\int_t^1 x^{-1/2}\\,dx$.",
            "Evaluamos la antiderivada $2\\sqrt{x}$: $\\lim_{t\\to 0^+}[2\\sqrt{x}]_t^1 = \\lim_{t\\to 0^+}(2 - 2\\sqrt{t}) = 2$."
          ],
          "result": "$2$ (converge)"
        }
      ],
      "tags": [
        "integrales",
        "impropias",
        "limites"
      ]
    },
    {
      "id": "volumenes-y-longitud-arco",
      "badge": "Forma 7 · Volúmenes y longitud de arco",
      "title": "Volúmenes de revolución (discos, arandelas y cascarones) y longitud de arco",
      "when": "Al girar una región plana alrededor de un eje para hallar su volumen $V$ o medir la longitud exacta de una curva $y = f(x)$.",
      "idea": "Discos/arandelas integran rodajas perpendiculares al eje ($V = \\pi\\int (R^2 - r^2)\\,dx$); cascarones cilíndricos integran tubos paralelos ($V = 2\\pi\\int x f(x)\\,dx$); longitud usa $L = \\int_a^b \\sqrt{1 + [f'(x)]^2}\\,dx$.",
      "simple": "Elige discos si cortas perpendicular al eje de giro; elige cascarones (tubos) si prefieres no despejar $x$ en función de $y$.",
      "steps": [
        "Dibuja la región, el eje de giro y el radio $R$ (y radio interno $r$ si hay hueco).",
        "Aplica $V = \\pi\\int_a^b (R^2 - r^2)\\,dx$ (discos/arandelas) o $V = 2\\pi\\int_a^b (\\text{radio})(\\text{altura})\\,dx$ (cascarones).",
        "Para longitud de arco calcula primero $f'(x)$, simplifica $1 + (f'(x))^2$ e integra su raíz."
      ],
      "miniExample": "Girar $y = \\sqrt{x}$ en $[0, 4]$ alrededor del eje $x$: $V = \\pi\\int_0^4 (\\sqrt{x})^2\\,dx = \\pi\\left[\\frac{x^2}{2}\\right]_0^4 = 8\\pi$.",
      "moreExamples": [
        {
          "title": "Método de cascarones alrededor del eje $y$",
          "problem": "Halla el volumen al girar $y = x^2$ en $[0, 2]$ alrededor del eje $y$.",
          "steps": [
            "Radio $= x$, altura $= x^2$: $V = 2\\pi\\int_0^2 x(x^2)\\,dx = 2\\pi\\int_0^2 x^3\\,dx$.",
            "Evaluamos: $2\\pi\\left[\\frac{x^4}{4}\\right]_0^2 = 2\\pi(4) = 8\\pi$."
          ],
          "result": "$8\\pi$"
        },
        {
          "title": "Longitud de arco de una curva exacta",
          "problem": "Calcula la longitud de $y = \\frac{2}{3}x^{3/2}$ en $[0, 3]$.",
          "steps": [
            "Derivamos: $y' = x^{1/2} \\implies 1 + (y')^2 = 1 + x$.",
            "Integramos: $L = \\int_0^3 \\sqrt{1 + x}\\,dx = \\left[\\frac{2}{3}(1 + x)^{3/2}\\right]_0^3 = \\frac{2}{3}(8 - 1) = \\frac{14}{3}$."
          ],
          "result": "$\\dfrac{14}{3}$"
        }
      ],
      "tags": [
        "integrales",
        "volumenes",
        "longitud-arco"
      ]
    }
  ],
  "examples": [
    {
      "title": "Ejemplo 1: Evaluación de una integral definida mediante el TFC",
      "problem": "Calcula el valor exacto de la integral definida y el área bajo la parábola: $$\\int_1^3 (3x^2 - 2x + 1)\\,dx$$",
      "steps": [
        {
          "title": "Paso 1: Hallar una antiderivada F(x) del integrando",
          "math": "F(x) = \\int (3x^2 - 2x + 1)\\,dx = x^3 - x^2 + x",
          "reason": "Integramos término a término omitiendo la constante C porque es una integral definida."
        },
        {
          "title": "Paso 2: Evaluar F(x) en el límite superior b = 3 y en el inferior a = 1",
          "math": "F(3) = 3^3 - 3^2 + 3 = 27 - 9 + 3 = 21 \\quad ; \\quad F(1) = 1^3 - 1^2 + 1 = 1",
          "reason": "Sustituimos cuidadosamente x = 3 y x = 1."
        },
        {
          "title": "Paso 3: Aplicar la Regla de Barrow F(3) - F(1)",
          "math": "\\int_1^3 (3x^2 - 2x + 1)\\,dx = F(3) - F(1) = 21 - 1 = 20\\text{ u}^2",
          "reason": "Como f(x) > 0 en todo [1, 3], el área bajo la curva es exactamente 20 unidades cuadradas."
        }
      ],
      "graphPayload": {
        "kind": "integral",
        "expr": "3*x^2 - 2*x + 1",
        "integralA": 1,
        "integralB": 3,
        "showIntegral": true
      },
      "simple": "Sacamos la antiderivada $x^3-x^2+x$, metemos el límite superior $3$ (da $21$), metemos el límite inferior $1$ (da $1$) y restamos $21 - 1 = 20$.",
      "alternativeMethods": [
        {
          "methodId": "valor-promedio-integral",
          "badge": "Método 2 · Comprobación rápida con Regla de Simpson",
          "title": "Evaluar puntos $x=1, 2, 3$ con Regla de Simpson ($n=2$ exacto en cuadráticas!)",
          "when": "Como el integrando es de grado 2, la Regla de Simpson con solo 3 puntos da el valor 100% EXACTO.",
          "steps": [
            "Evalúa en los extremos y el punto medio ($x=1, 2, 3$): $f(1)=2$, $f(2)=9$, $f(3)=22$.",
            "Fórmula de Simpson ($h = \\frac{3-1}{2} = 1$): $\\frac{h}{3}[f(1) + 4f(2) + f(3)] = \\frac{1}{3}[2 + 4(9) + 22] = \\frac{60}{3} = 20$."
          ],
          "result": "$20\\text{ u}^2$",
          "simple": "Con solo evaluar la parábola en $1$, $2$ y $3$ usando Simpson obtienes $20$ exacto sin siquiera integrar."
        },
        {
          "methodId": "geometria-y-trapecio",
          "badge": "Método 3 · Estimación numérica por Trapecios + Sumar piezas",
          "title": "Validar magnitud con 2 trapecios ($\\Delta x = 1$) y dividir en $x=2$",
          "when": "Para detectar al instante cualquier error de signo o exponente al integrar.",
          "steps": [
            "Con dos trapecios en $[1, 2]$ y $[2, 3]$: $T_2 = \\frac{1}{2}[2 + 2(9) + 22] = 21$ (cota superior muy cercana por ser cóncava hacia arriba).",
            "Si partieses la integral: $\\int_1^2 + \\int_2^3 = (5.5) + (14.5) = 20$ exacto."
          ],
          "result": "$20\\text{ u}^2$",
          "simple": "Un trapecio rápido te confirma en segundos que la respuesta real ronda $20$ y jamás podría ser negativa ni enorme."
        }
      ],
      "methodId": "regla-barrow"
    },
    {
      "title": "Ejemplo 2: Cálculo de área cuando la función cruza el eje X (áreas positivas y negativas)",
      "problem": "Para $f(x) = x^3 - 4x$ en el intervalo $[-2, 2]$, compara: a) la integral definida $\\int_{-2}^2 (x^3 - 4x)\\,dx$ y b) el **área geométrica total** encerrada entre la curva y el eje $X$.",
      "steps": [
        {
          "title": "Paso 1: Hallar las raíces donde la curva cruza el eje X",
          "math": "x^3 - 4x = x(x - 2)(x + 2) = 0 \\implies x = -2, \\; x = 0, \\; x = 2",
          "reason": "En [-2, 0] la función es positiva (f(x) ≥ 0) y en [0, 2] la función es negativa (f(x) ≤ 0)."
        },
        {
          "title": "Paso 2: Calcular la integral en [-2, 0] y en [0, 2] usando F(x) = x⁴/4 - 2x²",
          "math": "\\int_{-2}^0 (x^3 - 4x)\\,dx = F(0) - F(-2) = 0 - (4 - 8) = +4 \\quad ; \\quad \\int_0^2 (x^3 - 4x)\\,dx = F(2) - F(0) = (4 - 8) - 0 = -4",
          "reason": "El lóbulo izquierdo tiene área +4 y el lóbulo derecho aporta -4 a la integral."
        },
        {
          "title": "Paso 3: Comparar la Integral Neta con el Área Geométrica Total",
          "math": "\\text{a) Integral neta} = 4 + (-4) = 0 \\quad ; \\quad \\text{b) Área total} = |4| + |-4| = 4 + 4 = 8\\text{ u}^2",
          "reason": "Las áreas con signo se cancelan en la integral neta (0), pero el área física pintada suma 8 u²."
        }
      ],
      "graphPayload": {
        "kind": "integral",
        "expr": "x^3 - 4*x",
        "integralA": -2,
        "integralB": 2,
        "showIntegral": true
      },
      "simple": "La curva $x^3-4x$ cruza el cero en $x=0$: de $-2$ a $0$ da $+4$ y de $0$ a $2$ da $-4$. Si sumas directo sale integral neta $0$; si quieres el área real pintada, pones ambos tramos en positivo ($4 + 4 = 8$).",
      "alternativeMethods": [
        {
          "methodId": "simetria-par-impar",
          "badge": "Método 2 · Uso directo de Simetría Impar",
          "title": "Reconocer $f(-x) = -f(x)$ en el intervalo simétrico $[-2, 2]$",
          "when": "Reduce el trabajo a la mitad y evita errores en límites negativos.",
          "steps": [
            "Como $f(-x) = (-x)^3 - 4(-x) = -(x^3 - 4x) = -f(x)$, es impar en $[-2, 2]$.",
            "a) Integral neta inmediatamente vale $0$ por cancelación simétrica.",
            "b) Como no cambia de signo dentro de $(0, 2)$ (y es negativa allí), el área total vale $2\\left|\\int_0^2 (x^3-4x)\\,dx\\right| = 2\\cdot|-4| = 8\\text{ u}^2$."
          ],
          "result": "Neta $= 0$, Área total $= 8\\text{ u}^2$",
          "simple": "Como $x^3-4x$ es perfectamente antisimétrica respecto al origen, sabes en un segundo que las dos mitades valen lo mismo con signo opuesto: neta $0$ y área doble de la mitad derecha."
        },
        {
          "methodId": "cambio-limites",
          "badge": "Método 3 · Factorización y sustitución u = x² - 4 en cada tramo",
          "title": "Integrar $x(x^2 - 4)$ cambiando a $u = x^2 - 4$ con cambio de límites",
          "when": "Alternativa práctica usando la Forma 4 de sustitución definida.",
          "steps": [
            "Reescribe $x^3 - 4x = x(x^2 - 4)$ y toma $u = x^2 - 4$, con $du = 2x\\,dx \\implies x\\,dx = \\frac{du}{2}$.",
            "En $[-2, 0]$ los límites en $u$ van de $0$ a $-4$: $\\frac{1}{2}\\int_0^{-4} u\\,du = \\frac{1}{2}\\left[\\frac{u^2}{2}\\right]_0^{-4} = +4$.",
            "En $[0, 2]$ van de $-4$ a $0$: $\\frac{1}{2}\\int_{-4}^0 u\\,du = -4$, dando neta $0$ y geométrica $4 + 4 = 8$."
          ],
          "result": "Neta $= 0$, Área total $= 8\\text{ u}^2$",
          "simple": "Factorizar una $x$ permite cambiar $u=x^2-4$ y resolver los dos tramos con una integral de primer grado $\\int u\\,du$."
        }
      ],
      "methodId": "geometria-y-trapecio"
    },
    {
      "title": "Ejemplo 3: Valor promedio de una función y Teorema del Valor Medio Integral",
      "problem": "Halla el **valor promedio** de $f(x) = x^2$ en $[0, 3]$ y determina el valor $c \\in (0, 3)$ donde $f(c)$ alcanza dicho promedio.",
      "steps": [
        {
          "title": "Paso 1: Calcular el valor promedio mediante integral definida",
          "math": "f_{\\text{prom}} = \\frac{1}{3 - 0}\\int_0^3 x^2\\,dx = \\frac{1}{3}\\left[\\frac{x^3}{3}\\right]_0^3 = \\frac{1}{3}(9 - 0) = 3",
          "reason": "Dividimos la integral definida (área bajo x² igual a 9) entre la longitud del intervalo (3)."
        },
        {
          "title": "Paso 2: Encontrar c ∈ (0, 3) tal que f(c) = 3",
          "math": "c^2 = 3 \\implies c = \\sqrt{3} \\approx 1.7321 \\in (0, 3)",
          "reason": "El rectángulo de base 3 y altura f(√3) = 3 tiene exactamente la misma área (9 u²) que la región parabólica."
        }
      ],
      "simple": "Calculamos el área bajo $x^2$ desde $0$ a $3$ (da $9$) y la dividimos entre el ancho $3-0=3$, obteniendo altura promedio $3$. Luego igualamos $c^2 = 3$ dentro de $[0,3]$ y sale $c = \\sqrt{3}$.",
      "alternativeMethods": [
        {
          "methodId": "valor-promedio-integral",
          "badge": "Método 2 · Comprobación por geometría parabólica",
          "title": "El área bajo $y=kx^2$ desde $0$ hasta $b$ es siempre $\\frac{1}{3}$ del rectángulo que la encierra",
          "when": "Propiedad arquimediana útil para validar resultados de áreas parabólicas.",
          "steps": [
            "El rectángulo que encierra a $y=x^2$ en $[0,3]$ mide base $3$ y altura $f(3)=9$ (área $27$).",
            "Por tanto la región bajo la curva ocupa exactamente $\\frac{1}{3}(27) = 9$, luego su altura promedio es $\\frac{9}{3} = 3 = \\frac{1}{3}f(3)$."
          ],
          "result": "$f_{\\text{prom}} = 3$, $c = \\sqrt{3}$",
          "simple": "Una parábola simple $kx^2$ siempre llena exactamente un tercio del rectángulo que va desde $0$ hasta su punta; así que su altura promedio siempre es un tercio de su altura máxima ($9/3 = 3$)."
        },
        {
          "methodId": "valor-promedio-integral",
          "badge": "Método 3 · Regla de Simpson directa sobre f(0), f(1.5), f(3)",
          "title": "Calcular el promedio ponderado de Simpson exacto para cuadráticas",
          "when": "Como $x^2$ es de grado 2, el promedio ponderado $\\frac{f(a) + 4f(m) + f(b)}{6}$ es 100% exacto.",
          "steps": [
            "Evalúa extremos y punto medio $m = 1.5$: $f(0) = 0$, $f(1.5) = 2.25$, $f(3) = 9$.",
            "Aplica la fórmula del promedio de Simpson: $f_{\\text{prom}} = \\frac{0 + 4(2.25) + 9}{6} = \\frac{18}{6} = 3$.",
            "Iguala $f(c) = c^2 = 3 \\implies c = \\sqrt{3} \\approx 1.7321$."
          ],
          "result": "$f_{\\text{prom}} = 3$, $c = \\sqrt{3}$",
          "simple": "En cualquier parábola, el valor promedio siempre es exactamente $(f(\\text{inicio}) + 4\\cdot f(\\text{centro}) + f(\\text{fin})) / 6$."
        }
      ],
      "methodId": "valor-promedio-integral"
    }
  ],
  "commonMistakes": [
    {
      "wrong": "Invertir el orden en la Regla de Barrow calculando $F(a) - F(b)$ en lugar de $F(b) - F(a)$.",
      "correct": "Siempre es **Límite Superior menos Límite Inferior**: $\\int_a^b f(x)\\,dx = F(b) - F(a)$.",
      "why": "Invertir el orden cambia el signo de todo el resultado.",
      "simple": "Siempre evalúa PRIMERO el techo (límite superior $b$) y LUEGO réstale el piso (límite inferior $a$), nunca al revés.",
      "methodId": "regla-barrow"
    },
    {
      "wrong": "Suponer que $F(0)$ vale siempre $0$ sin evaluarlo (por ejemplo, cuando $F(x) = e^x$ o $F(x) = \\cos(x)$).",
      "correct": "Evaluar explícitamente $F(0)$: recuerda que $e^0 = 1$ y $\\cos(0) = 1$.",
      "why": "Omitir $F(0)$ cuando hay exponenciales o cosenos produce un error de $1$ unidad en el resultado.",
      "simple": "No des por hecho que $F(0)$ vale cero: en funciones como $\\cos(0)=1$, $e^0=1$ o $(x+1)^2$, evaluar en $0$ aporta un número real distinto de cero.",
      "methodId": "todos"
    }
  ],
  "exercises": [
    {
      "id": "int-3-ex1",
      "level": "basico",
      "statement": "Evalúa mediante el Teorema Fundamental del Cálculo la integral definida: $\\int_0^3 (x^2 + 1)\\,dx$",
      "answer": "12",
      "alternatives": [
        "12"
      ],
      "placeholder": "Valor numérico de la integral...",
      "hints": [
        "Halla la antiderivada: $F(x) = \\frac{x^3}{3} + x$.",
        "Evalúa en el límite superior: $F(3) = \\frac{3^3}{3} + 3 = 9 + 3 = 12$.",
        "Réstale $F(0) = 0$."
      ],
      "solutionSteps": [
        "Antiderivada: $F(x) = \\frac{x^3}{3} + x$.",
        "Por la Regla de Barrow: $F(3) - F(0) = (9 + 3) - 0 = 12$."
      ],
      "reviewTip": "Calcula la antiderivada $\\frac{x^3}{3} + x$ y evalúa $F(3) - F(0)$.",
      "whyCorrect": "¡Correcto! Aplicaste limpiamente la Regla de Barrow $F(3) - F(0) = 12$.",
      "methodId": "regla-barrow",
      "hintsByMethod": {
        "regla-barrow": [
          "Halla la antiderivada: $F(x) = \\frac{x^3}{3} + x$.",
          "Evalúa en el límite superior: $F(3) = \\frac{3^3}{3} + 3 = 9 + 3 = 12$.",
          "Réstale $F(0) = 0$."
        ],
        "simetria-par-impar": [
          "Usando el enfoque **Aprovechar $f(-x)=-f(x)$ (da $0$) o $f(-x)=f(x)$ (duplica $\\int_0^a$)**: Verifica si el intervalo es de la forma $[-a, a]$.",
          "Evalúa en el límite superior: $F(3) = \\frac{3^3}{3} + 3 = 9 + 3 = 12$.",
          "Réstale $F(0) = 0$."
        ],
        "volumenes-y-longitud-arco": [
          "Enfoque alternativo (**Volúmenes y longitud de arco**): Dibuja la región, el eje de giro y el radio $R$ (y radio interno $r$ si hay hueco).",
          "Evalúa en el límite superior: $F(3) = \\frac{3^3}{3} + 3 = 9 + 3 = 12$.",
          "Réstale $F(0) = 0$."
        ]
      }
    },
    {
      "id": "int-3-ex2",
      "level": "intermedio",
      "statement": "Calcula el área bajo la parábola $f(x) = 4 - x^2$ y por encima del eje $X$ en el intervalo $[-2, 2]$.",
      "answer": "32/3",
      "alternatives": [
        "32/3",
        "10.6667",
        "10.67"
      ],
      "placeholder": "Ej: 32/3",
      "hints": [
        "La antiderivada de $4 - x^2$ es $F(x) = 4x - \\frac{x^3}{3}$.",
        "Evalúa $F(2) = 8 - \\frac{8}{3} = \\frac{16}{3}$ y $F(-2) = -8 - \\left(-\\frac{8}{3}\\right) = -\\frac{16}{3}$.",
        "Resta $F(2) - F(-2) = \\frac{16}{3} - \\left(-\\frac{16}{3}\\right)$."
      ],
      "solutionSteps": [
        "$\\int_{-2}^2 (4 - x^2)\\,dx = \\left[4x - \\frac{x^3}{3}\\right]_{-2}^2$.",
        "$F(2) - F(-2) = \\left(8 - \\frac{8}{3}\\right) - \\left(-8 + \\frac{8}{3}\\right) = \\frac{16}{3} + \\frac{16}{3} = \\frac{32}{3}$."
      ],
      "reviewTip": "Ten mucho cuidado con el doble signo negativo al restar $-F(-2) = -(-16/3) = +16/3$.",
      "whyCorrect": "¡Excelente! Además, por ser $4 - x^2$ una función par simétrica, el área en $[-2, 2]$ es el doble del área en $[0, 2]$: $2 \\times \\frac{16}{3} = \\frac{32}{3}$.",
      "methodId": "regla-barrow",
      "hintsByMethod": {
        "regla-barrow": [
          "La antiderivada de $4 - x^2$ es $F(x) = 4x - \\frac{x^3}{3}$.",
          "Evalúa $F(2) = 8 - \\frac{8}{3} = \\frac{16}{3}$ y $F(-2) = -8 - \\left(-\\frac{8}{3}\\right) = -\\frac{16}{3}$.",
          "Resta $F(2) - F(-2) = \\frac{16}{3} - \\left(-\\frac{16}{3}\\right)$."
        ],
        "simetria-par-impar": [
          "Usando el enfoque **Aprovechar $f(-x)=-f(x)$ (da $0$) o $f(-x)=f(x)$ (duplica $\\int_0^a$)**: Verifica si el intervalo es de la forma $[-a, a]$.",
          "Evalúa $F(2) = 8 - \\frac{8}{3} = \\frac{16}{3}$ y $F(-2) = -8 - \\left(-\\frac{8}{3}\\right) = -\\frac{16}{3}$.",
          "Resta $F(2) - F(-2) = \\frac{16}{3} - \\left(-\\frac{16}{3}\\right)$."
        ]
      }
    },
    {
      "id": "int-3-ex3",
      "level": "avanzado",
      "statement": "La función $f(x) = 2x - 4$ cruza el eje $X$ en $x = 2$. Calcula el **área geométrica total** (positiva) encerrada entre la recta $f(x) = 2x - 4$ y el eje $X$ en el intervalo $[0, 4]$.",
      "answer": "8",
      "alternatives": [
        "8"
      ],
      "placeholder": "Valor del área geométrica total...",
      "hints": [
        "En $[0, 2]$ la recta está bajo el eje $X$ ($f(x) \\le 0$) y en $[2, 4]$ está sobre el eje $X$ ($f(x) \\ge 0$).",
        "Calcula $\\int_0^2 (2x - 4)\\,dx = [x^2 - 4x]_0^2 = 4 - 8 = -4$ (su área positiva es $|-4| = 4$).",
        "Calcula $\\int_2^4 (2x - 4)\\,dx = [x^2 - 4x]_2^4 = (16 - 16) - (4 - 8) = +4$, y suma ambas áreas."
      ],
      "solutionSteps": [
        "Dividimos el intervalo en la raíz $x = 2$: $A_{\\text{total}} = \\left|\\int_0^2 (2x - 4)\\,dx\\right| + \\int_2^4 (2x - 4)\\,dx$.",
        "Con $F(x) = x^2 - 4x$, tenemos $\\int_0^2 (2x-4)\\,dx = -4$ y $\\int_2^4 (2x-4)\\,dx = +4$.",
        "Sumando los valores absolutos: $A_{\\text{total}} = |-4| + 4 = 8\\text{ u}^2$."
      ],
      "reviewTip": "Recuerda que el **área geométrica total** suma el valor absoluto de la parte negativa ($|-4| = 4$) más la parte positiva ($+4$), dando $8$ (no $0$).",
      "whyCorrect": "¡Impecable! Distinguiste perfectamente entre la integral neta ($0$) y el área geométrica total ($|-4| + 4 = 8$).",
      "methodId": "geometria-y-trapecio",
      "hintsByMethod": {
        "geometria-y-trapecio": [
          "En $[0, 2]$ la recta está bajo el eje $X$ ($f(x) \\le 0$) y en $[2, 4]$ está sobre el eje $X$ ($f(x) \\ge 0$).",
          "Calcula $\\int_0^2 (2x - 4)\\,dx = [x^2 - 4x]_0^2 = 4 - 8 = -4$ (su área positiva es $|-4| = 4$).",
          "Calcula $\\int_2^4 (2x - 4)\\,dx = [x^2 - 4x]_2^4 = (16 - 16) - (4 - 8) = +4$, y suma ambas áreas."
        ],
        "regla-barrow": [
          "Usando el enfoque **Antiderivada clásica y evaluación protegida entre paréntesis**: Obtén cualquier antiderivada $F(x)$.",
          "Calcula $\\int_0^2 (2x - 4)\\,dx = [x^2 - 4x]_0^2 = 4 - 8 = -4$ (su área positiva es $|-4| = 4$).",
          "Calcula $\\int_2^4 (2x - 4)\\,dx = [x^2 - 4x]_2^4 = (16 - 16) - (4 - 8) = +4$, y suma ambas áreas."
        ],
        "simetria-par-impar": [
          "Enfoque alternativo (**Simetría en [-a, a] (Pares e Impares)**): Verifica si el intervalo es de la forma $[-a, a]$.",
          "Calcula $\\int_0^2 (2x - 4)\\,dx = [x^2 - 4x]_0^2 = 4 - 8 = -4$ (su área positiva es $|-4| = 4$).",
          "Calcula $\\int_2^4 (2x - 4)\\,dx = [x^2 - 4x]_2^4 = (16 - 16) - (4 - 8) = +4$, y suma ambas áreas."
        ]
      }
    },
    {
      "id": "int-3-ex4",
      "level": "intermedio",
      "statement": "Una válvula suministra agua con caudal $Q(t) = 3t^2 + 2\\text{ L/min}$. Usa la integral definida $\\int_0^3 (3t^2 + 2)\\,dt$ para calcular el volumen total suministrado en los primeros $3$ minutos.",
      "answer": "33",
      "alternatives": [
        "33"
      ],
      "placeholder": "Volumen en litros...",
      "whyCorrect": "Por el Teorema Fundamental del Cálculo: $\\left[t^3 + 2t\\right]_0^3 = (3^3 + 2(3)) - 0 = 27 + 6 = 33\\text{ L}$.",
      "reviewTip": "Evalúa la antiderivada $F(t) = t^3 + 2t$ en $t = 3$ menos su valor en $t = 0$.",
      "hints": [
        "Encuentra la antiderivada: $F(t) = t^3 + 2t$.",
        "Evalúa $F(3) = 3^3 + 2(3) = 27 + 6$.",
        "Resta $F(0) = 0$."
      ],
      "solutionSteps": [
        "$\\int_0^3 (3t^2 + 2)\\,dt = \\left[t^3 + 2t\\right]_0^3 = (27 + 6) - 0 = 33\\text{ litros}$."
      ],
      "methodId": "valor-promedio-integral",
      "hintsByMethod": {
        "valor-promedio-integral": [
          "Encuentra la antiderivada: $F(t) = t^3 + 2t$.",
          "Evalúa $F(3) = 3^3 + 2(3) = 27 + 6$.",
          "Resta $F(0) = 0$."
        ],
        "regla-barrow": [
          "Usando el enfoque **Antiderivada clásica y evaluación protegida entre paréntesis**: Obtén cualquier antiderivada $F(x)$.",
          "Evalúa $F(3) = 3^3 + 2(3) = 27 + 6$.",
          "Resta $F(0) = 0$."
        ],
        "geometria-y-trapecio": [
          "Enfoque alternativo (**Geometría elemental y Aproximación Numérica**): Si el dibujo es triángulo, trapecio o semicírculo, aplica su fórmula geométrica directa.",
          "Evalúa $F(3) = 3^3 + 2(3) = 27 + 6$.",
          "Resta $F(0) = 0$."
        ]
      }
    },
    {
      "id": "int-3-ex5",
      "level": "avanzado",
      "statement": "Un ventanal arquitectónico tiene perfil parabólico dado por $y = 9 - x^2$ sobre la base horizontal $y = 0$, entre $x = -3$ y $x = 3$. Calcula su área exacta evaluando $\\int_{-3}^{3} (9 - x^2)\\,dx$.",
      "answer": "36",
      "alternatives": [
        "36"
      ],
      "placeholder": "Área en m²...",
      "whyCorrect": "Aprovechando simetría par: $2\\int_0^3 (9 - x^2)\\,dx = 2\\left[9x - \\frac{x^3}{3}\\right]_0^3 = 2(27 - 9) = 36\\text{ m}^2$.",
      "reviewTip": "Como $9 - x^2$ es función par en $[-3, 3]$, puedes integrar de $0$ a $3$ y multiplicar por $2$.",
      "hints": [
        "Antiderivada: $F(x) = 9x - \\frac{x^3}{3}$.",
        "Por simetría en $[-3, 3]$, calcula $2 \\cdot F(3)$.",
        "Evalúa $2\\left(27 - \\frac{27}{3}\\right) = 2(18)$."
      ],
      "solutionSteps": [
        "$2\\int_0^3 (9 - x^2)\\,dx = 2\\left[9x - \\frac{x^3}{3}\\right]_0^3 = 2(27 - 9) = 36$."
      ],
      "methodId": "regla-barrow",
      "hintsByMethod": {
        "regla-barrow": [
          "Antiderivada: $F(x) = 9x - \\frac{x^3}{3}$.",
          "Por simetría en $[-3, 3]$, calcula $2 \\cdot F(3)$.",
          "Evalúa $2\\left(27 - \\frac{27}{3}\\right) = 2(18)$."
        ],
        "simetria-par-impar": [
          "Usando el enfoque **Aprovechar $f(-x)=-f(x)$ (da $0$) o $f(-x)=f(x)$ (duplica $\\int_0^a$)**: Verifica si el intervalo es de la forma $[-a, a]$.",
          "Por simetría en $[-3, 3]$, calcula $2 \\cdot F(3)$.",
          "Evalúa $2\\left(27 - \\frac{27}{3}\\right) = 2(18)$."
        ],
        "cambio-limites": [
          "Enfoque alternativo (**Cambio de variable cambiando los límites [a, b] → [g(a), g(b)]**): Elige $u = g(x)$ y halla $du = g'(x)\\,dx$.",
          "Por simetría en $[-3, 3]$, calcula $2 \\cdot F(3)$.",
          "Evalúa $2\\left(27 - \\frac{27}{3}\\right) = 2(18)$."
        ]
      }
    },
    {
      "id": "int-3-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Evalúa $$\\int_{0}^{3} (2x + 1)\\,dx$$",
      "answer": "12",
      "alternatives": [
        "12",
        "12.0"
      ],
      "placeholder": "Ej: 12",
      "whyCorrect": "La antiderivada es $F(x) = x^2 + x$; aplicando la Regla de Barrow, $F(3) - F(0) = (9 + 3) - 0 = 12$.",
      "reviewTip": "Halla primero la antiderivada $F(x) = x^2 + x$ y resta $F(3) - F(0)$.",
      "hints": [
        "Encuentra una antiderivada de $2x + 1$: $F(x) = x^2 + x$.",
        "Evalúa en el límite superior $x = 3$: $F(3) = 3^2 + 3 = 12$.",
        "Evalúa en el límite inferior $x = 0$: $F(0) = 0$, y calcula $F(3) - F(0)$."
      ],
      "solutionSteps": [
        "Hallamos la antiderivada: $F(x) = \\int (2x + 1)\\,dx = x^2 + x$.",
        "Aplicamos la Regla de Barrow en $[0, 3]$: $\\left[x^2 + x\\right]_{0}^{3} = (3^2 + 3) - (0^2 + 0)$.",
        "Operamos: $12 - 0 = 12$."
      ],
      "methodId": "regla-barrow",
      "hintsByMethod": {
        "regla-barrow": [
          "Encuentra una antiderivada de $2x + 1$: $F(x) = x^2 + x$.",
          "Evalúa $F(3) = 9 + 3 = 12$ y $F(0) = 0$.",
          "Resta $F(3) - F(0) = 12$."
        ],
        "geometria-y-trapecio": [
          "La gráfica de $y = 2x + 1$ sobre $[0, 3]$ forma un trapecio con base $h = 3$.",
          "Sus alturas paralelas son $y(0) = 1$ e $y(3) = 7$.",
          "Calcula el área del trapecio: $\\frac{1 + 7}{2} \\cdot 3 = 12$."
        ]
      }
    },
    {
      "id": "int-3-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Calcula $$\\int_{1}^{e} \\frac{3}{x}\\,dx$$",
      "answer": "3",
      "alternatives": [
        "3",
        "3.0"
      ],
      "placeholder": "Ej: 3",
      "whyCorrect": "La antiderivada de $\\frac{3}{x}$ en $[1, e]$ es $3\\ln(x)$; al evaluar entre $1$ y $e$ resulta $3\\ln(e) - 3\\ln(1) = 3(1) - 0 = 3$.",
      "reviewTip": "Recuerda los valores exactos $\\ln(e) = 1$ y $\\ln(1) = 0$.",
      "hints": [
        "Saca la constante $3$ fuera de la integral: $3\\int_{1}^{e} \\frac{1}{x}\\,dx$.",
        "Usa que la antiderivada de $\\frac{1}{x}$ para $x > 0$ es $\\ln(x)$.",
        "Evalúa $3[\\ln(e) - \\ln(1)]$ usando $\\ln(e) = 1$ y $\\ln(1) = 0$."
      ],
      "solutionSteps": [
        "Extraemos la constante y antiderivamos en $[1, e]$ (donde $x > 0$): $3\\int_{1}^{e} \\frac{1}{x}\\,dx = 3\\left[\\ln|x|\\right]_{1}^{e}$.",
        "Aplicamos la Regla de Barrow: $3(\\ln(e) - \\ln(1))$.",
        "Sustituimos $\\ln(e) = 1$ y $\\ln(1) = 0$: $3(1 - 0) = 3$."
      ],
      "methodId": "regla-barrow",
      "hintsByMethod": {
        "regla-barrow": [
          "Saca la constante $3$ fuera de la integral: $3\\int_{1}^{e} \\frac{1}{x}\\,dx$.",
          "Antideriva con $\\ln|x|$ (que es $\\ln(x)$ en $[1, e]$): $3[\\ln|x|]_{1}^{e}$.",
          "Evalúa $3(\\ln(e) - \\ln(1)) = 3(1 - 0) = 3$."
        ],
        "valor-promedio-integral": [
          "Recuerda que $\\int_{1}^{e} \\frac{1}{x}\\,dx = 1$ por definición geométrica del número $e$.",
          "Multiplica ese área unitaria por la constante $3$.",
          "El resultado exacto es $3 \\cdot 1 = 3$."
        ]
      }
    },
    {
      "id": "int-3-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Evalúa $$\\int_{-2}^{2} (x^5 - 4x^3 + 3x^2)\\,dx$$",
      "answer": "16",
      "alternatives": [
        "16",
        "16.0"
      ],
      "placeholder": "Ej: 16",
      "whyCorrect": "En el intervalo simétrico $[-2, 2]$, los términos impares $x^5$ y $-4x^3$ integran $0$, quedando $2\\int_{0}^{2} 3x^2\\,dx = 2[x^3]_{0}^{2} = 16$.",
      "reviewTip": "En intervalos simétricos $[-a, a]$, toda función impar aporta $0$ y toda función par duplica la integral en $[0, a]$.",
      "hints": [
        "Observa que el intervalo $[-2, 2]$ es simétrico respecto al origen.",
        "Como $x^5$ y $-4x^3$ son impares, sus integrales en $[-2, 2]$ valen $0$; solo sobrevive el término par $3x^2$.",
        "Calcula $2\\int_{0}^{2} 3x^2\\,dx = 2\\left[x^3\\right]_{0}^{2}$."
      ],
      "solutionSteps": [
        "Separamos por paridad en $[-2, 2]$: $\\int_{-2}^{2} (x^5 - 4x^3)\\,dx = 0$ por ser función impar.",
        "Para el término par $3x^2$ aplicamos simetría: $\\int_{-2}^{2} 3x^2\\,dx = 2\\int_{0}^{2} 3x^2\\,dx$.",
        "Evaluamos por Barrow: $2\\left[x^3\\right]_{0}^{2} = 2(2^3 - 0) = 2(8) = 16$."
      ],
      "methodId": "simetria-par-impar",
      "hintsByMethod": {
        "simetria-par-impar": [
          "Observa que el intervalo $[-2, 2]$ es simétrico respecto al origen.",
          "Los términos impares $x^5$ y $-4x^3$ aportan $0$; el término par $3x^2$ se duplica sobre $[0, 2]$.",
          "Evalúa $2\\int_{0}^{2} 3x^2\\,dx = 2[x^3]_{0}^{2} = 16$."
        ],
        "regla-barrow": [
          "Halla la antiderivada completa: $F(x) = \\frac{x^6}{6} - x^4 + x^3$.",
          "Evalúa $F(2) = \\frac{64}{6} - 16 + 8$ y $F(-2) = \\frac{64}{6} - 16 - 8$.",
          "Al restar $F(2) - F(-2)$, las potencias pares se cancelan y resulta $8 - (-8) = 16$."
        ]
      }
    },
    {
      "id": "int-3-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "cambio-limites",
      "statement": "Evalúa mediante cambio de límites de integración la integral definida: $$\\int_{0}^{2} \\frac{6x}{(x^2 + 1)^2}\\,dx$$",
      "placeholder": "Ej: 12/5 o 2.4",
      "answer": "12/5",
      "alternatives": [
        "12/5",
        "2.4"
      ],
      "hints": [
        "Comprueba que el integrando es continuo en $[0, 2]$ (pues $x^2 + 1 \\ge 1 > 0$) y elige $u = x^2 + 1$.",
        "Como $du = 2x\\,dx$, se cumple $6x\\,dx = 3\\,du$; actualiza los límites: $u(0) = 1$ y $u(2) = 5$.",
        "Evalúa $3\\int_{1}^{5} u^{-2}\\,du = \\left[-\\dfrac{3}{u}\\right]_{1}^{5}$ sin regresar a la variable $x$."
      ],
      "hintsByMethod": {
        "cambio-limites": [
          "Haz $u = x^2 + 1 \\implies du = 2x\\,dx$, y transforma los extremos: $u(0) = 1$, $u(2) = 5$.",
          "Reescribe la integral definida en $u$: $\\int_{1}^{5} \\frac{3}{u^2}\\,du$.",
          "Evalúa $\\left[-\\frac{3}{u}\\right]_{1}^{5} = -\\frac{3}{5} - (-3) = \\frac{12}{5}$."
        ],
        "regla-barrow": [
          "Encuentra primero la antiderivada en $x$: $F(x) = -\\dfrac{3}{x^2 + 1}$.",
          "Verifica $F'(x) = \\frac{6x}{(x^2 + 1)^2}$ y continuidad en $[0, 2]$.",
          "Aplica Barrow: $F(2) - F(0) = -\\frac{3}{5} - (-3) = \\frac{12}{5}$."
        ]
      },
      "solutionSteps": [
        "$\\because x^2 + 1 \\ge 1 > 0$ en $[0, 2]$, el integrando es continuo en $[0, 2]$ y aplica el Teorema Fundamental del Cálculo.",
        "Elegimos $u = x^2 + 1$, luego $du = 2x\\,dx \\implies 6x\\,dx = 3\\,du$, con nuevos límites $u(0) = 1$ y $u(2) = 5$.",
        "Evaluamos directamente en $u$: $\\int_{0}^{2} \\dfrac{6x}{(x^2 + 1)^2}\\,dx = \\int_{1}^{5} 3u^{-2}\\,du = \\left[-\\dfrac{3}{u}\\right]_{1}^{5} = -\\dfrac{3}{5} - (-3) = \\dfrac{12}{5}$. $\\therefore$ El valor exacto es $\\dfrac{12}{5}$. $\\blacksquare$"
      ],
      "whyCorrect": "Con $u = x^2 + 1$ y límites $[1, 5]$, la integral pasa a $3\\int_1^5 u^{-2}\\,du = -\\frac{3}{5} + 3 = \\frac{12}{5}$.",
      "reviewTip": "Al hacer sustitución en una integral definida, cambia siempre los límites $a, b$ a $u(a), u(b)$ y evalúa directamente en $u$."
    },
    {
      "id": "int-3-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "regla-barrow",
      "statement": "Aplica la Parte I del Teorema Fundamental del Cálculo y la regla de la cadena para calcular $g'(2)$, donde $$g(x) = \\int_{1}^{x^2} \\sqrt{t^2 + 9}\\,dt$$",
      "placeholder": "Ej: 20",
      "answer": "20",
      "alternatives": [
        "20",
        "20.0"
      ],
      "hints": [
        "No intentes integrar $\\sqrt{t^2 + 9}$; usa directamente la Parte I del TFC.",
        "Como el integrando $h(t) = \\sqrt{t^2 + 9}$ es continuo en $\\mathbb{R}$ y el límite superior es $u(x) = x^2$, aplica $\\frac{d}{dx}\\int_{1}^{u(x)} h(t)\\,dt = h(u(x))\\cdot u'(x)$.",
        "Obtienes $g'(x) = \\sqrt{(x^2)^2 + 9} \\cdot (2x)$ y evalúas en $x = 2$."
      ],
      "hintsByMethod": {
        "regla-barrow": [
          "Verifica que $h(t) = \\sqrt{t^2 + 9}$ es continua para todo $t \\in \\mathbb{R}$, cumpliendo la hipótesis del TFC Parte I.",
          "Deriva con regla de la cadena: $g'(x) = \\sqrt{(x^2)^2 + 9} \\cdot 2x = 2x\\sqrt{x^4 + 9}$.",
          "Sustituye $x = 2$: $g'(2) = 4\\sqrt{16 + 9} = 4 \\cdot 5 = 20$."
        ],
        "cambio-limites": [
          "Define $G(u) = \\int_1^u \\sqrt{t^2 + 9}\\,dt$, de modo que $g(x) = G(x^2)$.",
          "Por TFC Parte I, $G'(u) = \\sqrt{u^2 + 9}$; por regla de la cadena, $g'(x) = G'(x^2)\\cdot 2x$.",
          "En $x = 2$ es $u = 4$, luego $g'(2) = \\sqrt{4^2 + 9}\\cdot 4 = 5 \\cdot 4 = 20$."
        ]
      },
      "solutionSteps": [
        "Sea $h(t) = \\sqrt{t^2 + 9}$. $\\because t^2 + 9 \\ge 9 > 0$, $h$ es continua en todo $\\mathbb{R}$, por lo que se satisface la hipótesis de continuidad de la Parte I del Teorema Fundamental del Cálculo.",
        "Escribimos $g(x) = G(u(x))$ con $G(u) = \\int_{1}^{u} h(t)\\,dt$ y $u(x) = x^2$. Por TFC Parte I, $G'(u) = h(u) = \\sqrt{u^2 + 9}$.",
        "Por la regla de la cadena: $g'(x) = G'(x^2)\\cdot \\frac{d}{dx}(x^2) = 2x\\sqrt{x^4 + 9}$.",
        "Evaluamos en $x = 2$: $g'(2) = 2(2)\\sqrt{2^4 + 9} = 4\\sqrt{25} = 20$. $\\therefore g'(2) = 20$. $\\blacksquare$"
      ],
      "whyCorrect": "Por la Parte I del TFC y la regla de la cadena, $g'(x) = 2x\\sqrt{x^4 + 9}$, que en $x = 2$ vale $4\\sqrt{25} = 20$.",
      "reviewTip": "Al derivar $\\int_a^{u(x)} h(t)\\,dt$, nunca olvides multiplicar por la derivada interna $u'(x)$ del límite superior."
    }
  ],
  "quiz": [
    {
      "question": "Si $f(x)$ es continua y sabemos que $F'(x) = f(x)$ con $F(1) = 4$ y $F(5) = 19$, ¿cuánto vale $\\int_1^5 f(x)\\,dx$?",
      "options": [
        "15",
        "23",
        "-15",
        "76"
      ],
      "correctIndex": 0,
      "explanation": "Por el Teorema Fundamental del Cálculo, $\\int_1^5 f(x)\\,dx = F(5) - F(1) = 19 - 4 = 15$.",
      "methodId": "valor-promedio-integral"
    },
    {
      "question": "Si una curva $y = f(x)$ está por debajo del eje $X$ en $[a, b]$ y su integral definida es $\\int_a^b f(x)\\,dx = -9$, ¿cuál es el área geométrica de la región?",
      "options": [
        "+9 unidades cuadradas",
        "-9 unidades cuadradas",
        "0 unidades cuadradas",
        "81 unidades cuadradas"
      ],
      "correctIndex": 0,
      "explanation": "El área geométrica es siempre una magnitud no negativa dada por $\\int_a^b |f(x)|\\,dx = |-9| = 9\\text{ u}^2$.",
      "methodId": "valor-promedio-integral"
    },
    {
      "methodId": "simetria-par-impar",
      "question": "Sin calcular la antiderivada, ¿cuánto vale $\\int_{-5}^{5} (x^3 + 4x\\cos x)\\,dx$ por simetría?",
      "options": [
        "$2\\int_0^5 x^3\\,dx$",
        "$50$",
        "$0$",
        "$10$"
      ],
      "correctIndex": 2,
      "explanation": "Tanto $x^3$ como $4x\\cos x$ son funciones impares en un intervalo simétrico $[-5, 5]$, por lo que su integral es exactamente $0$."
    },
    {
      "methodId": "integrales-impropias",
      "question": "¿Cuál es el valor de la integral impropia $\\int_1^\\infty \\frac{1}{x^2}\\,dx$?",
      "options": [
        "$0$",
        "Diverge a $+\\infty$",
        "$\\frac{1}{2}$",
        "$1$ (converge)"
      ],
      "correctIndex": 3,
      "explanation": "$\\lim_{t\\to\\infty}\\left[-\\frac{1}{x}\\right]_1^t = \\lim_{t\\to\\infty}\\left(-\\frac{1}{t} + 1\\right) = 1$."
    },
    {
      "methodId": "volumenes-y-longitud-arco",
      "question": "Al girar $y = \\sqrt{x}$ en $[0, 2]$ alrededor del eje $x$ por el método de discos, ¿qué volumen se obtiene?",
      "options": [
        "$2\\pi$",
        "$4\\pi$",
        "$\\frac{8\\pi}{3}$",
        "$\\pi$"
      ],
      "correctIndex": 0,
      "explanation": "$V = \\pi\\int_0^2 (\\sqrt{x})^2\\,dx = \\pi\\left[\\frac{x^2}{2}\\right]_0^2 = 2\\pi$."
    }
  ]
});
})(window.MatInteractiva);
