/* ==========================================================================
   MATETIC - Tema Autónomo: Funciones — Funciones Polinomiales, Racionales, a Trozos y Transformaciones Gráficas
   Archivo: js/data/topics/func-3.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('funciones', {
    "id": "func-3",
    "title": "Funciones Polinomiales, Racionales, a Trozos y Transformaciones Gráficas",
    "summary": "Comportamiento extremo y multiplicidad de ceros en polinomios, asíntotas y huecos en funciones racionales, funciones por tramos y transformaciones rígidas y no rígidas.",
    "graphPreset": "(2*x + 1)/(x - 3)",
    "interactiveGraph": {
      "mode": "general",
      "title": "Asíntotas Racionales, Polinomios y Transformaciones de Gráficas",
      "description": "Explora la asíntota vertical y horizontal de una función racional, el vértice desplazado de una parábola y las raíces de un polinomio cúbico.",
      "fnExpr": "(2*x + 1)/(x - 3)",
      "initialX0": 4,
      "presets": [
        {
          "label": "Racional $\\frac{2x + 1}{x - 3}$",
          "expr": "(2*x + 1)/(x - 3)",
          "x0": 4
        },
        {
          "label": "Transformación $(x - 2)^2 - 3$",
          "expr": "(x - 2)^2 - 3",
          "x0": 2
        },
        {
          "label": "Polinomial $x^3 - 3x$",
          "expr": "x^3 - 3*x",
          "x0": 1
        }
      ]
    },
    "theory": {
      "intro": [
        "Comprender la geometría de las **funciones polinomiales, racionales y definidas a trozos** permite anticipar la forma global de casi cualquier curva antes de calcular límites o derivadas: dónde cruza los ejes, cómo se comporta hacia $\\pm\\infty$, dónde aparecen huecos o asíntotas y cómo se desplaza una gráfica base.",
        "Las **transformaciones gráficas** ($y = a\\,f(b(x - h)) + k$) convierten una pequeña biblioteca de curvas elementales ($x^2, x^3, \\sqrt{x}, |x|, 1/x$) en una familia infinita de modelos rápidos de graficar e interpretar."
      ],
      "prerequisites": [
        "Concepto de función, dominio, rango y evaluación algebraica $f(a)$.",
        "Factorización de polinomios y simplificación de fracciones algebraicas.",
        "División de polinomios (para hallar asíntotas oblicuas) y plano cartesiano."
      ],
      "detailedExplanation": [
        "Una **función polinomial** $P(x) = a_n x^n + \\dots + a_0$ es continua y suave en todo $\\mathbb{R}$. Su **comportamiento extremo** ($x \\to \\pm\\infty$) depende exclusivamente del término líder $a_n x^n$: si $n$ es par ambos extremos apuntan al mismo sentido (arriba si $a_n > 0$, abajo si $a_n < 0$); si $n$ es impar apuntan en sentidos opuestos. En una raíz $c$ de multiplicidad $m$, la curva **cruza** el eje $x$ si $m$ es impar y **rebota tangencialmente** si $m$ es par.",
        "Una **función racional** $R(x) = \\frac{P(x)}{Q(x)}$ excluye de su dominio los ceros de $Q(x)$. Tras factorizar, un factor común $(x - c)$ que se cancela produce un **hueco removible** en $x = c$, mientras un cero que permanece en el denominador genera una **asíntota vertical** $x = c$. Comparando grados $n = \\deg P$ y $m = \\deg Q$: si $n < m$ la **asíntota horizontal** es $y = 0$; si $n = m$ es $y = \\frac{a_n}{b_m}$; si $n = m + 1$ existe una **asíntota oblicua** dada por el cociente de la división polinomial.",
        "Una **función a trozos** asigna distintas fórmulas en subintervalos disjuntos de su dominio; para evaluarla en $x_0$ primero se identifica qué condición cumple $x_0$. Por su parte, las **transformaciones gráficas** distinguen acciones externas (verticales, intuitivas: $+k$ sube, $\\times a$ estira verticalmente, $-f(x)$ refleja respecto al eje $x$) de acciones internas sobre $x$ (horizontales, contraintuitivas: $f(x - h)$ mueve a la **derecha** $h$ unidades y $f(bx)$ comprime horizontalmente por factor $b > 1$)."
      ],
      "simpleIntro": "Este tema te da visión de rayos X sobre las gráficas: en polinomios miras el término mayor para saber hacia dónde apuntan las colas; en racionales miras dónde se cancela o explota el denominador; en funciones a trozos eliges la receta según el tramo; y con transformaciones mueves, reflejas o estiras una curva básica al instante.",
      "simplePrereqs": "Necesitas saber factorizar polinomios, simplificar fracciones y ubicar puntos y rectas en el plano.",
      "detailedSimple": [
        "El término de mayor grado manda en las puntas del polinomio; en cada raíz, exponente impar cruza el eje $x$ y exponente par rebota sin cruzar.",
        "En una fracción algebraica, si un factor $(x - c)$ se tacha arriba y abajo hay un pequeño hueco en la gráfica; si queda atrapado abajo hay una pared vertical (asíntota).",
        "En transformaciones, lo que pasa **fuera** de $f(\\cdot)$ mueve en vertical tal como esperas ($+k$ sube), mientras lo que pasa **dentro** de $f(\\cdot)$ actúa en horizontal al revés ($x - 3$ mueve a la derecha)."
      ],
      "concepts": [
        {
          "title": "Multiplicidad de Ceros en Polinomios",
          "body": "En $(x - c)^m$, si $m$ es impar la gráfica atraviesa el eje $x$ (con aplanamiento si $m \\ge 3$); si $m$ es par toca el eje $x$ y rebota.",
          "simple": "Raíz simple ($m=1$) corta limpio; raíz doble ($m=2$) besa el eje $x$ como una parábola y se regresa."
        },
        {
          "title": "Hueco Removible vs. Asíntota Vertical",
          "body": "Si $(x - c)$ aparece en numerador y denominador con al menos igual exponente arriba, se simplifica dejando un hueco; si sobra abajo, $x = c$ es asíntota vertical.",
          "simple": "Factor que se cancela = agujero puntual (hueco); factor que sobrevive en el denominador = muro vertical infinito (asíntota)."
        },
        {
          "title": "Función Definida a Trozos",
          "body": "Función cuya regla de correspondencia cambia según el subintervalo al que pertenece $x$. Su continuidad en un punto de empalme $c$ requiere que los límites laterales coincidan con $f(c)$.",
          "simple": "Es como una tarifa por tramos: primero revisas en qué casilla cae tu número $x$ y solo usas la fórmula de esa casilla."
        },
        {
          "title": "Simetría Par e Impar",
          "body": "Par: $f(-x) = f(x)$ (simétrica respecto al eje $y$). Impar: $f(-x) = -f(x)$ (simétrica respecto al origen).",
          "simple": "Una función par es un espejo izquierdo-derecho; una función impar se ve idéntica si la giras $180^\\circ$ boca abajo."
        }
      ],
      "formulas": [
        {
          "label": "Reglas de asíntotas horizontales y oblicuas de $R(x) = \\frac{a_n x^n + \\dots}{b_m x^m + \\dots}$",
          "expr": "n < m \\implies y = 0 \\quad ; \\quad n = m \\implies y = \\frac{a_n}{b_m} \\quad ; \\quad n = m + 1 \\implies y = mx + b \\;(\\text{cociente})",
          "note": "Una función racional puede cruzar su asíntota horizontal u oblicua en valores finitos de $x$, pero NUNCA cruza una asíntota vertical.",
          "simple": "Compara los grados de arriba y abajo: si gana abajo es $y = 0$, si empatan divides coeficientes líderes, si arriba gana por $1$ divides para sacar la recta oblicua."
        },
        {
          "label": "Forma general de transformaciones gráficas",
          "expr": "g(x) = a \\cdot f\\big(b(x - h)\\big) + k",
          "note": "$h$: traslación horizontal; $k$: traslación vertical; $|a|$: escala vertical (si $a < 0$ refleja en eje $x$); $\\frac{1}{|b|}$: escala horizontal (si $b < 0$ refleja en eje $y$).",
          "simple": "Factoriza siempre $b$ dentro del paréntesis ($b(x - h)$) antes de leer el corrimiento horizontal $h$."
        },
        {
          "label": "Pruebas algebraicas de paridad",
          "expr": "\\text{Par: } f(-x) = f(x) \\quad ; \\quad \\text{Impar: } f(-x) = -f(x)",
          "note": "Si $f(-x)$ no es igual ni a $f(x)$ ni a $-f(x)$, la función no es par ni impar.",
          "simple": "Cambia cada $x$ por $(-x)$ y simplifica: si queda intacta es par, si todos los signos se invirtieron es impar."
        }
      ],
      "theorems": [
        {
          "badge": "Teorema del Comportamiento Extremo",
          "title": "Dominancia del Término Principal en Polinomios y Racionales",
          "hypothesis": "Sea $P(x) = a_n x^n + a_{n-1}x^{n-1} + \\dots + a_0$ con $a_n \\neq 0$ y $n \\ge 1$.",
          "statement": "Para $|x|$ suficientemente grande, $\\frac{P(x)}{a_n x^n} \\to 1$ cuando $x \\to \\pm\\infty$, por lo que $P(x)$ tiene el mismo comportamiento extremo que $a_n x^n$.",
          "proofSteps": [
            "Factorizamos el término líder $a_n x^n$ para $x \\neq 0$: $P(x) = a_n x^n \\left(1 + \\frac{a_{n-1}}{a_n x} + \\dots + \\frac{a_0}{a_n x^n}\\right)$.",
            "Cuando $x \\to \\pm\\infty$, cada fracción $\\frac{a_k}{a_n x^{n-k}}$ tiende a $0$ porque el denominador crece sin cota.",
            "Por tanto el paréntesis tiende a $1 + 0 + \\dots + 0 = 1$, demostrando que $\\lim_{x \\to \\pm\\infty} \\frac{P(x)}{a_n x^n} = 1$.",
            "En consecuencia, para un cociente $R(x) = \\frac{P(x)}{Q(x)}$, el límite al infinito coincide con $\\lim_{x \\to \\pm\\infty} \\frac{a_n x^n}{b_m x^m}$. $\\blacksquare$"
          ],
          "simple": "Cuando $x$ es gigantesco (como un millón), la potencia más alta aplasta completamente a todas las demás y decide sola hacia dónde va la curva."
        },
        {
          "badge": "Teorema de Empalme",
          "title": "Condición de Continuidad en Funciones Definidas a Trozos",
          "hypothesis": "Sea $f(x) = \\begin{cases} g(x) & x < c \\\\ h(x) & x \\ge c \\end{cases}$ donde $g$ y $h$ son funciones continuas (por ejemplo polinomios) alrededor de $x = c$.",
          "statement": "$f$ es continua en el punto frontera $x = c$ si y solo si $g(c) = h(c)$.",
          "proofSteps": [
            "Como $g$ es continua, el límite lateral izquierdo satisface $\\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^-} g(x) = g(c)$.",
            "Como $h$ es continua y define $f$ para $x \\ge c$, se cumple $\\lim_{x \\to c^+} f(x) = h(c) = f(c)$.",
            "La continuidad en $c$ exige $\\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = f(c)$, lo que equivale exactamente a $g(c) = h(c)$.",
            "Si $g(c) \\neq h(c)$, la gráfica presenta una discontinuidad de salto finito de magnitud $|h(c) - g(c)|$. $\\blacksquare$"
          ],
          "simple": "Para que los dos pedazos de la gráfica peguen sin escalón en $x = c$, basta igualar ambas fórmulas evaluadas en $c$."
        }
      ]
    },
    "methods": [
      {
        "id": "comportamiento-polinomial",
        "badge": "Forma 1 · Polinomiales (Grado y Multiplicidad)",
        "title": "Extremos por término líder y cruces/rebotes por multiplicidad",
        "when": "Para bosquejar o analizar funciones polinomiales factorizadas o desarrolladas de grado $n \\ge 2$.",
        "idea": "Determina el grado $n$ y el signo de $a_n$ para fijar las flechas extremas, luego usa cada raíz y su exponente (par = rebota, impar = cruza).",
        "simple": "Saca primero cómo terminan las dos puntas de la curva y luego conecta las raíces cruzando en exponentes impares y rebotando en exponentes pares.",
        "steps": [
          "Calcula el grado total $n$ (sumando exponentes si está factorizado) y el signo del coeficiente líder $a_n$.",
          "Determina las intersecciones con los ejes: $P(0)$ para el eje $y$, y las raíces reales con su multiplicidad para el eje $x$.",
          "Traza la curva continua respetando extremos, cruces (multiplicidad impar) y rebotes (multiplicidad par)."
        ],
        "miniExample": "$P(x) = (x + 1)(x - 2)^2$: grado $3$, $a_3 = +1 > 0$ (viene de $-\\infty$, sube a $+\\infty$), cruza en $-1$, rebota en $2$, corta eje $y$ en $(0, 4)$.",
        "moreExamples": [
          {
            "title": "Determinar el número máximo de puntos de inflexión/extremos",
            "problem": "Analiza extremos y comportamiento en raíces de $P(x) = -2(x - 1)^3(x + 2)$.",
            "steps": [
              "Grado $n = 3 + 1 = 4$ (par) y coeficiente líder $a_4 = -2 < 0$: ambos extremos bajan hacia $-\\infty$.",
              "Raíz $x = -2$ tiene multiplicidad $1$ (cruza el eje $x$); raíz $x = 1$ tiene multiplicidad $3$ (cruza aplanándose).",
              "Corte con eje $y$: $P(0) = -2(-1)^3(2) = +4$."
            ],
            "result": "Extremos $\\to -\\infty$, cruza en $-2$ y $1$ (aplanado), corte $y = 4$"
          },
          {
            "title": "Reconstruir polinomio desde su gráfica",
            "problem": "Escribe un polinomio de grado mínimo con rebote en $x = 2$, cruce en $x = -1$ y $P(0) = 8$.",
            "steps": [
              "Plantea $P(x) = a(x - 2)^2(x + 1)$ (multiplicidad $2$ para rebote y $1$ para cruce).",
              "Usa $P(0) = 8$: $a(-2)^2(1) = 4a = 8 \\implies a = 2$.",
              "Polinomio resultante: $P(x) = 2(x - 2)^2(x + 1)$."
            ],
            "result": "$P(x) = 2(x - 2)^2(x + 1)$"
          }
        ],
        "tags": ["funciones", "polinomiales", "multiplicidad"]
      },
      {
        "id": "asintotas-huecos-racionales",
        "badge": "Forma 2 · Funciones Racionales (Huecos y Asíntotas)",
        "title": "Factorizar para hallar huecos, AV, AH y asíntota oblicua",
        "when": "Siempre que analices un cociente de polinomios $R(x) = \\frac{P(x)}{Q(x)}$.",
        "idea": "Factoriza ANTES de clasificar discontinuidades: lo que se cancela es hueco (evalúalo en la simplificada para hallar su $y$), lo que queda abajo es asíntota vertical, y compara grados para horizontal u oblicua.",
        "simple": "Factoriza arriba y abajo primero: tachar da huecos, lo que sobra abajo da paredes verticales, y los grados más altos dan el techo horizontal u oblicuo.",
        "steps": [
          "Factoriza $P(x)$ y $Q(x)$ y determina el dominio excluyendo TODOS los ceros originales de $Q(x)$.",
          "Clasifica cada cero de $Q$: factor cancelado $\\to$ hueco $(c, R_{\\text{simp}}(c))$; factor remanente $\\to$ AV $x = c$.",
          "Compara grados $\\deg P$ y $\\deg Q$ para hallar la AH ($y = 0$ o $y = a_n/b_m$) o divide si $\\deg P = \\deg Q + 1$ para la oblicua."
        ],
        "miniExample": "$R(x) = \\frac{x^2 - 1}{x - 1} = x + 1$ ($x \\neq 1$): recta $y = x + 1$ con hueco en $(1, 2)$, sin AV.",
        "moreExamples": [
          {
            "title": "Hallar asíntota oblicua mediante división polinomial",
            "problem": "Encuentra las asíntotas de $R(x) = \\frac{x^2 + 2x + 3}{x - 1}$.",
            "steps": [
              "Como $x = 1$ no anula al numerador ($6 \\neq 0$), hay AV en $x = 1$.",
              "Al ser $\\deg P = 2 = \\deg Q + 1$, aplicamos Ruffini con $c = 1$ a $[1, 2, 3]$: cociente $x + 3$, residuo $6$.",
              "Como $R(x) = x + 3 + \\frac{6}{x - 1}$, la asíntota oblicua es $y = x + 3$."
            ],
            "result": "AV: $x = 1$; Asíntota oblicua: $y = x + 3$"
          },
          {
            "title": "Distinguir dos ceros del denominador (uno hueco y una AV)",
            "problem": "Analiza discontinuidades y AH de $R(x) = \\frac{3(x - 2)}{x^2 - 4}$.",
            "steps": [
              "Factoriza: $R(x) = \\frac{3(x - 2)}{(x - 2)(x + 2)} = \\frac{3}{x + 2}$ para $x \\neq 2$.",
              "En $x = 2$ hay un hueco en $\\left(2, \\frac{3}{4}\\right)$; en $x = -2$ hay una AV.",
              "Como grado arriba ($1$) $<$ grado abajo ($2$), la AH es $y = 0$."
            ],
            "result": "Hueco $(2, 3/4)$, AV $x = -2$, AH $y = 0$"
          }
        ],
        "tags": ["funciones", "racionales", "asintotas", "huecos"]
      },
      {
        "id": "funciones-a-trozos",
        "badge": "Forma 3 · Funciones Definidas a Trozos",
        "title": "Evaluación por condición, empalmes y ajuste de continuidad",
        "when": "Cuando la función cambia de expresión según intervalos (tarifas, impuestos, valor absoluto, escalón).",
        "idea": "Revisa primero cuál desigualdad satisface el $x$ dado; en los puntos de empalme evalúa los límites de ambas ramas para ver si se conectan o saltan.",
        "simple": "Mira siempre la condición de la derecha ($x < c$ o $x \\ge c$) antes de sustituir, y para conectar sin saltos iguala las dos ramas en el borde $c$.",
        "steps": [
          "Para evaluar $f(a)$, verifica a cuál intervalo de definición pertenece $a$ y sustituye SOLO en esa rama.",
          "Al graficar cada rama, dibuja círculo relleno en extremos incluidos ($\\le, \\ge$) y hueco en extremos estrictos ($<, >$).",
          "Para estudiar continuidad en un borde $c$, compara el valor límite de la rama izquierda con la rama derecha y $f(c)$."
        ],
        "miniExample": "El valor absoluto es una función a trozos: $|x - 2| = \\begin{cases} -(x - 2) & x < 2 \\\\ x - 2 & x \\ge 2 \\end{cases}$, continua en $x = 2$ porque ambas ramas valen $0$.",
        "moreExamples": [
          {
            "title": "Evaluación múltiple en función de tres ramas",
            "problem": "Sea $f(x) = \\begin{cases} -x & x < 0 \\\\ x^2 & 0 \\le x < 3 \\\\ 5 & x \\ge 3 \\end{cases}$. Calcula $f(-4)$, $f(2)$ y $f(3)$.",
            "steps": [
              "Como $-4 < 0$, usamos la primera rama: $f(-4) = -(-4) = 4$.",
              "Como $0 \\le 2 < 3$, usamos la segunda rama: $f(2) = 2^2 = 4$.",
              "Como $3 \\ge 3$, usamos la tercera rama: $f(3) = 5$ (salto respecto a $3^2 = 9$)."
            ],
            "result": "$f(-4) = 4$, $f(2) = 4$, $f(3) = 5$"
          },
          {
            "title": "Encontrar parámetro para eliminar un salto",
            "problem": "Halla $a$ para que $f(x) = \\begin{cases} x + a & x < 2 \\\\ x^2 + 1 & x \\ge 2 \\end{cases}$ sea continua en $x = 2$.",
            "steps": [
              "Límite izquierdo en $2$: $2 + a$.",
              "Valor y límite derecho en $2$: $2^2 + 1 = 5$.",
              "Igualamos: $2 + a = 5 \\implies a = 3$."
            ],
            "result": "$a = 3$"
          }
        ],
        "tags": ["funciones", "a-trozos", "continuidad"]
      },
      {
        "id": "transformaciones-graficas",
        "badge": "Forma 4 · Transformaciones Gráficas",
        "title": "Traslaciones, reflexiones y escalamientos sobre puntos clave",
        "when": "Para graficar o identificar la ecuación de funciones derivadas de $x^2, |x|, \\sqrt{x}, x^3, \\frac{1}{x}$ o $e^x$.",
        "idea": "Sigue el orden seguro en $a\\,f(b(x - h)) + k$: primero escala/refleja horizontal ($b$), luego traslada horizontal ($h$), luego escala/refleja vertical ($a$), y al final traslada vertical ($k$).",
        "simple": "Toma $3$ puntos fáciles de la gráfica original y transforma sus coordenadas directamente: $(x, y) \\mapsto \\left(\\frac{x}{b} + h,\\; ay + k\\right)$.",
        "steps": [
          "Reescribe el argumento factorizando $b$: $g(x) = a\\,f\\big(b(x - h)\\big) + k$.",
          "Aplica a cada punto clave $(x, y)$ de $f$ la regla de coordenadas $(x', y') = \\left(\\frac{x}{b} + h,\\; ay + k\\right)$.",
          "Actualiza dominio, rango y asíntotas siguiendo exactamente las mismas transformaciones."
        ],
        "miniExample": "Desde $f(x) = \\sqrt{x}$ (dominio $[0, \\infty)$), la curva $g(x) = -\\sqrt{x + 3} + 4$ corre $3$ a la izquierda, refleja en eje $x$ y sube $4$: vértice $(-3, 4)$, rango $(-\\infty, 4]$.",
        "moreExamples": [
          {
            "title": "Cuidado al factorizar $b$ en traslación + compresión horizontal",
            "problem": "Describe las transformaciones que llevan $f(x) = |x|$ a $g(x) = |2x - 6| + 1$.",
            "steps": [
              "Factoriza el $2$ dentro del valor absoluto: $g(x) = |2(x - 3)| + 1$.",
              "Comprime horizontalmente por factor $2$ (divide $x$ entre $2$) y traslada $3$ unidades a la derecha (NO $6$).",
              "Traslada $1$ unidad hacia arriba; el vértice queda en $(3, 1)$."
            ],
            "result": "Compresión horizontal $\\times \\frac{1}{2}$, derecha $3$, arriba $1$; vértice $(3, 1)$"
          },
          {
            "title": "Transformar una hipérbola $1/x$ y sus asíntotas",
            "problem": "Halla las asíntotas de $g(x) = \\frac{1}{x + 2} - 5$ por transformaciones de $f(x) = \\frac{1}{x}$.",
            "steps": [
              "$f(x) = \\frac{1}{x}$ tiene AV $x = 0$ y AH $y = 0$.",
              "$x + 2$ traslada $2$ unidades a la izquierda: nueva AV $x = -2$.",
              "$-5$ traslada $5$ unidades hacia abajo: nueva AH $y = -5$."
            ],
            "result": "AV: $x = -2$; AH: $y = -5$"
          }
        ],
        "tags": ["funciones", "transformaciones", "graficas"]
      },
      {
        "id": "simetria-paridad-analisis",
        "badge": "Forma 5 · Paridad y Análisis Integral",
        "title": "Pruebas de simetría par/impar, cortes y tabla resumen",
        "when": "Para simplificar el bosquejo de gráficas (dibujar solo $x \\ge 0$ y reflejar) o ahorrar trabajo en integrales simétricas.",
        "idea": "Evalúa $f(-x)$ algebraicamente; si detectas paridad o imparidad solo analizas la mitad positiva del plano y reflejas la otra mitad.",
        "simple": "Mete $(-x)$ en lugar de $x$: si la fórmula vuelve idéntica solo graficas la derecha y la duplicas en espejo; si cambia todo de signo la rotas media vuelta.",
        "steps": [
          "Sustituye $x$ por $-x$ en la fórmula de $f(x)$ y simplifica todas las potencias.",
          "Compara el resultado con $f(x)$ (par) y con $-f(x)$ (impar).",
          "Combina simetría con dominio, cortes y asíntotas para completar el perfil de la función."
        ],
        "miniExample": "$f(x) = \\frac{x^3}{x^2 + 1}$: $f(-x) = \\frac{-x^3}{x^2 + 1} = -f(x) \\implies$ función impar (pasa por el origen y simétrica respecto a $(0,0)$).",
        "moreExamples": [
          {
            "title": "Paridad de un polinomio con exponentes pares",
            "problem": "Determina si $f(x) = x^4 - 3x^2 + 5$ es par, impar o ninguna.",
            "steps": [
              "Sustituye $-x$: $f(-x) = (-x)^4 - 3(-x)^2 + 5$.",
              "Como $(-x)^4 = x^4$ y $(-x)^2 = x^2$, resulta $f(-x) = x^4 - 3x^2 + 5 = f(x)$.",
              "Por tanto $f$ es una función par (simétrica respecto al eje $y$)."
            ],
            "result": "Función par"
          },
          {
            "title": "Función sin simetría par ni impar",
            "problem": "Determina la paridad de $f(x) = x^3 + x^2$.",
            "steps": [
              "Calcula $f(-x) = (-x)^3 + (-x)^2 = -x^3 + x^2$.",
              "Compara con $f(x) = x^3 + x^2$ (distinto) y con $-f(x) = -x^3 - x^2$ (distinto).",
              "Concluye que no es par ni impar (mezcla potencias par e impar)."
            ],
            "result": "Ni par ni impar"
          }
        ],
        "tags": ["funciones", "paridad", "simetria"]
      }
    ],
    "examples": [
      {
        "title": "Análisis completo de una función polinomial factorizada",
        "problem": "Analiza el grado, coeficiente principal, comportamiento extremo, intersecciones y multiplicidades de $P(x) = -x^2(x - 3)(x + 2)$.",
        "methodId": "comportamiento-polinomial",
        "finalAnswer": "Grado $4$, $a_4 = -1$, extremos $\\to -\\infty$, cruza en $-2$ y $3$, rebota en $0$",
        "steps": [
          {
            "title": "Determinar el grado total y el término principal",
            "math": "\\text{Término líder: } -x^2 \\cdot x \\cdot x = -x^4 \\implies n = 4, \\; a_4 = -1",
            "reason": "El grado es la suma de exponentes $2 + 1 + 1 = 4$ y el signo líder es negativo."
          },
          {
            "title": "Establecer el comportamiento extremo ($x \\to \\pm\\infty$)",
            "math": "\\lim_{x \\to -\\infty} P(x) = -\\infty \\quad ; \\quad \\lim_{x \\to +\\infty} P(x) = -\\infty",
            "reason": "Grado par con coeficiente principal negativo implica que ambos brazos caen hacia $-\\infty$."
          },
          {
            "title": "Hallar las raíces reales y clasificar su multiplicidad",
            "math": "x = -2 \\;(m = 1, \\text{ cruza}), \\quad x = 0 \\;(m = 2, \\text{ rebota}), \\quad x = 3 \\;(m = 1, \\text{ cruza})",
            "reason": "La multiplicidad par en $x = 0$ hace que la curva sea tangente al eje $x$ sin atravesarlo."
          },
          {
            "title": "Determinar signos por intervalos para confirmar el bosquejo",
            "math": "(-\\infty,-2): - \\;;\\; (-2,0): + \\;;\\; (0,3): + \\;;\\; (3,+\\infty): -",
            "reason": "Como rebota en $0$, permanece positiva en ambos lados de $0$ (p. ej. $P(-1) = 4 > 0$ y $P(1) = 6 > 0$)."
          }
        ],
        "simple": "Es de grado $4$ con signo negativo, así que sus dos puntas caen hacia abajo. Sube cruzando en $-2$, baja a tocar el origen $0$ y rebota hacia arriba sin cruzar, y finalmente cae cruzando en $3$.",
        "alternativeMethods": [
          {
            "methodId": "comportamiento-polinomial",
            "badge": "Método 2 · Forma desarrollada y lectura del término líder",
            "title": "Expandir $P(x) = -x^4 + x^3 + 6x^2$",
            "when": "Permite ver directamente todos los coeficientes y confirmar el término líder.",
            "steps": [
              "Multiplica $(x - 3)(x + 2) = x^2 - x - 6$.",
              "Multiplica por $-x^2$: $P(x) = -x^4 + x^3 + 6x^2$.",
              "Lee al instante grado $4$, $a_4 = -1$, y $P(0) = 0$."
            ],
            "result": "$P(x) = -x^4 + x^3 + 6x^2$",
            "simple": "Al multiplicar queda $-x^4 + x^3 + 6x^2$: el término más grande $-x^4$ te dice de inmediato que las dos colas caen hacia $-\\infty$."
          },
          {
            "methodId": "simetria-paridad-analisis",
            "badge": "Método 3 · Comprobar simetría con $P(-x)$",
            "title": "Verificar que $P(x)$ no es simétrica respecto al eje $y$",
            "when": "Evita asumir erróneamente que todo polinomio de grado par es función par.",
            "steps": [
              "Evalúa $P(-x) = -(-x)^4 + (-x)^3 + 6(-x)^2 = -x^4 - x^3 + 6x^2$.",
              "Como $P(-x) \\neq P(x)$ y $P(-x) \\neq -P(x)$, no es par ni impar.",
              "Esto concuerda con que sus raíces $-2$ y $3$ no son simétricas respecto al origen."
            ],
            "result": "No es par ni impar",
            "simple": "Aunque el grado sea $4$ (par), tiene el término $+x^3$ (impar), así que su gráfica es asimétrica."
          }
        ]
      },
      {
        "title": "Dominio, hueco removible y asíntotas de una función racional",
        "problem": "Analiza completamente $R(x) = \\displaystyle \\frac{x^2 - 4}{x^2 - x - 6}$: dominio, huecos, asíntota vertical, asíntota horizontal e intersecciones.",
        "methodId": "asintotas-huecos-racionales",
        "finalAnswer": "Dominio $\\mathbb{R} \\setminus \\{-2, 3\\}$, hueco $\\left(-2, \\frac{4}{5}\\right)$, AV $x = 3$, AH $y = 1$",
        "steps": [
          {
            "title": "Factorizar numerador y denominador antes de simplificar",
            "math": "R(x) = \\frac{(x - 2)(x + 2)}{(x - 3)(x + 2)}",
            "reason": "El denominador se anula en $x = 3$ y $x = -2$, por lo que $\\operatorname{Dom}(R) = \\mathbb{R} \\setminus \\{-2, 3\\}$."
          },
          {
            "title": "Simplificar el factor común y localizar el hueco removible",
            "math": "R(x) = \\frac{x - 2}{x - 3} \\;(x \\neq -2) \\implies y_{\\text{hueco}} = \\frac{-2 - 2}{-2 - 3} = \\frac{-4}{-5} = \\frac{4}{5}",
            "reason": "Como $(x + 2)$ se canceló, existe un hueco removible en el punto $\\left(-2, \\frac{4}{5}\\right)$."
          },
          {
            "title": "Identificar la asíntota vertical y la asíntota horizontal",
            "math": "\\text{AV: } x = 3 \\quad ; \\quad \\text{AH: } y = \\frac{1}{1} = 1",
            "reason": "$(x - 3)$ permanece en el denominador (AV $x = 3$), y como ambos polinomios tienen grado $2$, la AH es el cociente de coeficientes líderes $1/1 = 1$."
          },
          {
            "title": "Hallar las intersecciones con los ejes",
            "math": "\\text{Corte } x: \\; x - 2 = 0 \\implies (2, 0) \\quad ; \\quad \\text{Corte } y: \\; R(0) = \\frac{-4}{-6} = \\frac{2}{3} \\implies \\left(0, \\frac{2}{3}\\right)",
            "reason": "Solo $x = 2$ es corte real con el eje $x$ porque $x = -2$ está excluido del dominio."
          }
        ],
        "simple": "Factorizas y se tacha $(x + 2)$, dejando un hueco en $x = -2$ con altura $\\frac{4}{5}$. El otro factor $(x - 3)$ queda abajo y forma la asíntota vertical $x = 3$, mientras el empate de grados $x^2/x^2$ da la asíntota horizontal $y = 1$.",
        "alternativeMethods": [
          {
            "methodId": "transformaciones-graficas",
            "badge": "Método 2 · Reescribir como hipérbola desplazada",
            "title": "Dividir $\\frac{x - 2}{x - 3} = 1 + \\frac{1}{x - 3}$ (con $x \\neq -2$)",
            "when": "Te permite graficar $R(x)$ al instante desplazando la hipérbola básica $1/x$.",
            "steps": [
              "Escribe $x - 2 = (x - 3) + 1$ y separa: $\\frac{x - 2}{x - 3} = 1 + \\frac{1}{x - 3}$.",
              "Lee las transformaciones de $\\frac{1}{x}$: corrimiento $3$ a la derecha (AV $x = 3$) y $1$ hacia arriba (AH $y = 1$).",
              "Marca el único hueco en $x = -2$: $1 + \\frac{1}{-5} = \\frac{4}{5}$."
            ],
            "result": "$1 + \\frac{1}{x - 3}$ ($x \\neq -2$)",
            "simple": "En esta forma ves al tiro que la curva es una $1/x$ normal movida $3$ a la derecha y $1$ hacia arriba, solo con un pequeño agujero en $x = -2$."
          },
          {
            "methodId": "asintotas-huecos-racionales",
            "badge": "Método 3 · Comprobación por límites al infinito y laterales",
            "title": "Confirmar AH y AV evaluando cerca de $x = 3$ y $x \\to \\infty$",
            "when": "Conecta directamente Pre-Cálculo con Cálculo de límites.",
            "steps": [
              "Dividiendo arriba y abajo por $x^2$: $\\lim_{x \\to \\pm\\infty} \\frac{1 - 4/x^2}{1 - 1/x - 6/x^2} = 1$.",
              "Para $x = 3.01$: $\\frac{1.01}{0.01} = +101 \\to +\\infty$; para $x = 2.99$: $\\frac{0.99}{-0.01} = -99 \\to -\\infty$.",
              "Confirma que $x = 3$ es asíntota vertical con ramas opuestas y $y = 1$ es asíntota horizontal."
            ],
            "result": "AV $x = 3$, AH $y = 1$",
            "simple": "Probar $x = 3.01$ y $x = 2.99$ confirma en un segundo que la curva se dispara a $+\\infty$ por la derecha y a $-\\infty$ por la izquierda."
          }
        ]
      },
      {
        "title": "Evaluación y continuidad en el empalme de una función a trozos",
        "problem": "Dada la función a trozos $f(x) = \\begin{cases} x^2 + 1 & \\text{si } x < 1 \\\\ 3x - 1 & \\text{si } x \\ge 1 \\end{cases}$, evalúa $f(-2)$, $f(1)$ y $f(4)$, y determina si $f$ es continua en el empalme $x = 1$.",
        "methodId": "funciones-a-trozos",
        "finalAnswer": "$f(-2) = 5$, $f(1) = 2$, $f(4) = 11$; $f$ sí es continua en $x = 1$",
        "steps": [
          {
            "title": "Evaluar $f(-2)$ en la primera rama ($-2 < 1$)",
            "math": "f(-2) = (-2)^2 + 1 = 4 + 1 = 5",
            "reason": "Como $-2$ satisface $x < 1$, aplicamos únicamente la regla $x^2 + 1$."
          },
          {
            "title": "Evaluar $f(1)$ en la segunda rama ($1 \\ge 1$)",
            "math": "f(1) = 3(1) - 1 = 2",
            "reason": "La igualdad $x = 1$ pertenece a la segunda condición ($x \\ge 1$)."
          },
          {
            "title": "Evaluar $f(4)$ en la segunda rama ($4 \\ge 1$)",
            "math": "f(4) = 3(4) - 1 = 11",
            "reason": "Para cualquier $x \\ge 1$ la gráfica es una semirrecta de pendiente $3$."
          },
          {
            "title": "Comprobar el empalme en $x = 1$ por izquierda y derecha",
            "math": "\\lim_{x \\to 1^-} (x^2 + 1) = 1^2 + 1 = 2 \\quad ; \\quad \\lim_{x \\to 1^+} (3x - 1) = 2 = f(1)",
            "reason": "Ambas ramas coinciden en el punto $(1, 2)$, por lo que la función es continua sin salto en $x = 1$."
          }
        ],
        "simple": "Para cada número eliges la fórmula de su tramo: $-2$ va en la parábola ($5$), $1$ y $4$ van en la recta ($2$ y $11$). En la frontera $x = 1$, la parábola termina en $2$ y la recta arranca en $2$, así que empalman perfecto.",
        "alternativeMethods": [
          {
            "methodId": "transformaciones-graficas",
            "badge": "Método 2 · Análisis gráfico de ambas curvas",
            "title": "Visualizar la parábola $x^2 + 1$ y la recta $3x - 1$ en $(1, 2)$",
            "when": "Ayuda a ver no solo la continuidad sino también si hay pico (esquina).",
            "steps": [
              "La parábola $y = x^2 + 1$ tiene vértice en $(0, 1)$ y llega a $(1, 2)$ con pendiente $2$.",
              "La recta $y = 3x - 1$ parte del mismo punto $(1, 2)$ pero con pendiente $3$.",
              "Por tanto la gráfica es continua (sin corte) aunque forma una ligera esquina en $(1, 2)$."
            ],
            "result": "Continua en $(1, 2)$ con cambio de pendiente ($2 \\to 3$)",
            "simple": "Las dos curvas se tocan exactamente en $(1, 2)$ sin despegar el lápiz, cambiando suavemente de inclinación."
          },
          {
            "methodId": "funciones-a-trozos",
            "badge": "Método 3 · Verificación numérica cercana al borde",
            "title": "Evaluar en $x = 0.99$ y $x = 1.01$",
            "when": "Confirmación intuitiva inmediata del comportamiento lateral.",
            "steps": [
              "A la izquierda: $f(0.99) = 0.99^2 + 1 = 1.9801 \\approx 2$.",
              "A la derecha: $f(1.01) = 3(1.01) - 1 = 2.03 \\approx 2$.",
              "Ambos valores se acercan al valor exacto $f(1) = 2$, confirmando continuidad."
            ],
            "result": "Continua en $x = 1$",
            "simple": "Justo antes y justo después de $1$ la altura ronda $2$, así que no hay ningún escalón."
          }
        ]
      },
      {
        "title": "Secuencia de transformaciones gráficas sobre una función cuadrática",
        "problem": "Describe paso a paso cómo obtener la gráfica de $g(x) = -2(x - 3)^2 + 5$ a partir de la función básica $f(x) = x^2$, y determina su vértice, eje de simetría y rango.",
        "methodId": "transformaciones-graficas",
        "finalAnswer": "Derecha $3$, estiramiento vertical $\\times 2$, reflexión eje $x$, arriba $5$; vértice $(3, 5)$, rango $(-\\infty, 5]$",
        "steps": [
          {
            "title": "Identificar los parámetros $a, b, h, k$ en $a\\,f(b(x - h)) + k$",
            "math": "f(x) = x^2 \\quad ; \\quad a = -2, \\; b = 1, \\; h = 3, \\; k = 5",
            "reason": "El signo menos dentro de $(x - 3)$ corresponde a $h = +3$ (corrimiento a la derecha)."
          },
          {
            "title": "Aplicar la traslación horizontal ($h = 3$)",
            "math": "y_1 = (x - 3)^2 \\quad (\\text{vértice pasa de } (0,0) \\text{ a } (3,0))",
            "reason": "Toda la parábola se desplaza $3$ unidades hacia la derecha."
          },
          {
            "title": "Aplicar estiramiento vertical ($\\times 2$) y reflexión respecto al eje $x$ ($a = -2$)",
            "math": "y_2 = -2(x - 3)^2 \\quad (\\text{abre hacia abajo, el doble de angosta})",
            "reason": "Cada ordenada se multiplica por $-2$, invirtiendo la abertura hacia abajo."
          },
          {
            "title": "Aplicar la traslación vertical ($k = +5$) y leer vértice y rango",
            "math": "g(x) = -2(x - 3)^2 + 5 \\implies V(3, 5), \\; \\text{eje } x = 3, \\; \\text{Rango } (-\\infty, 5]",
            "reason": "Al abrir hacia abajo desde su máximo $y = 5$, toma todos los valores menores o iguales a $5$."
          }
        ],
        "simple": "Tomas la parábola $x^2$, la corres $3$ a la derecha, la estiras al doble y la volteas boca abajo, y al final la subes $5$. Su punta máxima queda en $(3, 5)$ y su rango va de $-\\infty$ hasta $5$.",
        "alternativeMethods": [
          {
            "methodId": "transformaciones-graficas",
            "badge": "Método 2 · Mapeo directo de $3$ puntos clave",
            "title": "Transformar $(-1, 1), (0, 0), (1, 1)$ con $(x + 3,\\; -2y + 5)$",
            "when": "La forma más precisa para dibujar la curva exacta en papel milimetrado.",
            "steps": [
              "Vértice $(0, 0) \\mapsto (0 + 3,\\; -2(0) + 5) = (3, 5)$.",
              "Punto $(1, 1) \\mapsto (1 + 3,\\; -2(1) + 5) = (4, 3)$.",
              "Punto $(-1, 1) \\mapsto (-1 + 3,\\; -2(1) + 5) = (2, 3)$."
            ],
            "result": "Puntos $(2, 3)$, vértice $(3, 5)$ y $(4, 3)$",
            "simple": "Metes los tres puntos clásicos de $x^2$ en la máquina $(x + 3, -2y + 5)$ y te entrega la parábola lista para dibujar."
          },
          {
            "methodId": "comportamiento-polinomial",
            "badge": "Método 3 · Verificar mediante forma polinomial desarrollada",
            "title": "Expandir $g(x) = -2x^2 + 12x - 13$ y usar $x_V = -\\frac{B}{2A}$",
            "when": "Sirve para comprobar que el vértice y el corte con el eje $y$ coinciden.",
            "steps": [
              "Expande: $-2(x^2 - 6x + 9) + 5 = -2x^2 + 12x - 13$.",
              "Vértice: $x_V = -\\frac{12}{2(-2)} = 3$, $y_V = g(3) = 5$.",
              "Corte con eje $y$: $g(0) = -13$ (coincide con $-2(-3)^2 + 5 = -13$)."
            ],
            "result": "Vértice $(3, 5)$, corte $y = -13$",
            "simple": "Desarrollar la cuadrática confirma que el vértice sigue en $(3, 5)$ y además te regala el corte con el eje $y$ en $-13$."
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "title": "Desplazar horizontalmente en la dirección equivocada en $f(x - h)$",
        "wrong": "Creer que $g(x) = (x - 4)^2$ se mueve $4$ unidades hacia la izquierda.",
        "right": "$g(x) = (x - 4)^2$ se traslada $4$ unidades hacia la **derecha** (su nuevo cero está en $x = +4$).",
        "advice": "Para no fallar, iguala el interior a cero: $x - 4 = 0 \\implies x = +4$ (derecha).",
        "explanation": "Para no fallar, iguala el interior a cero: $x - 4 = 0 \\implies x = +4$ (derecha).",
        "simple": "Lo de adentro del paréntesis se comporta al revés del signo: $(x - 4)$ corre a la derecha y $(x + 4)$ corre a la izquierda.",
        "methodId": "transformaciones-graficas"
      },
      {
        "title": "Clasificar un factor cancelado como asíntota vertical en vez de hueco",
        "wrong": "Afirmar que $R(x) = \\frac{x^2 - 9}{x - 3}$ tiene una asíntota vertical en $x = 3$.",
        "right": "Como $R(x) = \\frac{(x - 3)(x + 3)}{x - 3} = x + 3$ ($x \\neq 3$), en $x = 3$ hay un **hueco** en $(3, 6)$ y NO una asíntota vertical.",
        "advice": "Factoriza y simplifica SIEMPRE antes de declarar asíntotas verticales.",
        "explanation": "Factoriza y simplifica SIEMPRE antes de declarar asíntotas verticales.",
        "simple": "Un cero del denominador solo hace asíntota si el numerador NO se hace cero allí también (o si sobra factor abajo tras cancelar).",
        "methodId": "asintotas-huecos-racionales"
      },
      {
        "title": "No factorizar $b$ antes de leer el desplazamiento horizontal en $f(bx - c)$",
        "wrong": "Afirmar que $g(x) = f(2x - 6)$ se desplaza $6$ unidades a la derecha.",
        "right": "Reescribir $g(x) = f\\big(2(x - 3)\\big)$: el desplazamiento horizontal es $3$ unidades a la derecha.",
        "advice": "Factoriza siempre el coeficiente de $x$ dentro del argumento de la función.",
        "explanation": "Factoriza siempre el coeficiente de $x$ dentro del argumento de la función.",
        "simple": "Iguala $2x - 6 = 0$: te da $x = 3$, no $6$. Ese $3$ es el corrimiento real.",
        "methodId": "transformaciones-graficas"
      },
      {
        "title": "Evaluar una función a trozos en la rama incorrecta en un extremo",
        "wrong": "Para $f(x) = \\begin{cases} 2x & x < 3 \\\\ x + 5 & x \\ge 3 \\end{cases}$, calcular $f(3) = 2(3) = 6$.",
        "right": "Como la condición con igualdad es $x \\ge 3$, $f(3) = 3 + 5 = 8$.",
        "advice": "Fíjate siempre en cuál desigualdad lleva el signo igual ($\\le$ o $\\ge$) cuando evalúes exactamente en el punto frontera.",
        "explanation": "Fíjate siempre en cuál desigualdad lleva el signo igual ($\\le$ o $\\ge$) cuando evalúes exactamente en el punto frontera.",
        "simple": "El signo $<$ deja fuera al $3$; el signo $\\ge$ es el que le abre la puerta al $3$.",
        "methodId": "funciones-a-trozos"
      }
    ],
    "exercises": [
      {
        "id": "func-3-ex1",
        "level": "basico",
        "statement": "Dada la función definida a trozos $f(x) = \\begin{cases} 2x + 3 & \\text{si } x < 2 \\\\ x^2 - 1 & \\text{si } x \\ge 2 \\end{cases}$, calcula el valor de $f(3) + f(0)$.",
        "answer": "11",
        "alternatives": ["11"],
        "placeholder": "Valor de f(3) + f(0)...",
        "whyCorrect": "Como $3 \\ge 2$, $f(3) = 3^2 - 1 = 8$; como $0 < 2$, $f(0) = 2(0) + 3 = 3$. La suma es $8 + 3 = 11$.",
        "reviewTip": "Verifica en qué tramo cae cada número antes de sustituir.",
        "hints": [
          "Para $x = 3$: como $3 \\ge 2$, usa la segunda rama $x^2 - 1$.",
          "Para $x = 0$: como $0 < 2$, usa la primera rama $2x + 3$.",
          "Suma ambos resultados: $8 + 3$."
        ],
        "solutionSteps": [
          "Evaluamos $f(3)$ en la rama $x \\ge 2$: $f(3) = 3^2 - 1 = 8$.",
          "Evaluamos $f(0)$ en la rama $x < 2$: $f(0) = 2(0) + 3 = 3$.",
          "Sumamos: $f(3) + f(0) = 8 + 3 = 11$."
        ],
        "methodId": "funciones-a-trozos",
        "hintsByMethod": {
          "funciones-a-trozos": [
            "Para $x = 3$: como $3 \\ge 2$, usa la segunda rama $x^2 - 1$.",
            "Para $x = 0$: como $0 < 2$, usa la primera rama $2x + 3$.",
            "Suma ambos resultados: $8 + 3$."
          ],
          "comportamiento-polinomial": [
            "Cada tramo es un polinomio sencillo: una recta a la izquierda de $2$ y una parábola desde $2$ en adelante.",
            "Evalúa la parábola en $3$ ($8$) y la recta en $0$ ($3$).",
            "Suma $8 + 3 = 11$."
          ]
        }
      },
      {
        "id": "func-3-ex2",
        "level": "basico",
        "statement": "Determina el valor $L$ de la **asíntota horizontal** $y = L$ de la función racional $R(x) = \\displaystyle \\frac{6x^2 - x + 4}{2x^2 + 5}$.",
        "answer": "3",
        "alternatives": ["3"],
        "placeholder": "Valor de L...",
        "whyCorrect": "Como el numerador y el denominador tienen el mismo grado ($2$), la asíntota horizontal es el cociente de sus coeficientes principales: $y = \\frac{6}{2} = 3$.",
        "reviewTip": "Cuando $\\deg(P) = \\deg(Q)$, divide el coeficiente líder del numerador entre el del denominador.",
        "hints": [
          "Compara el grado del numerador ($2$) y el del denominador ($2$): son iguales.",
          "Identifica los coeficientes principales: $6$ arriba y $2$ abajo.",
          "Divide $\\frac{6}{2}$."
        ],
        "solutionSteps": [
          "Observamos que $\\deg(6x^2 - x + 4) = 2$ y $\\deg(2x^2 + 5) = 2$.",
          "Por igualdad de grados, la asíntota horizontal es $y = \\frac{a_2}{b_2} = \\frac{6}{2}$.",
          "Simplificando obtenemos $L = 3$ (asíntota $y = 3$)."
        ],
        "methodId": "asintotas-huecos-racionales",
        "hintsByMethod": {
          "asintotas-huecos-racionales": [
            "Compara el grado del numerador ($2$) y el del denominador ($2$): son iguales.",
            "Identifica los coeficientes principales: $6$ arriba y $2$ abajo.",
            "Divide $\\frac{6}{2}$."
          ],
          "comportamiento-polinomial": [
            "Divide numerador y denominador entre $x^2$: $\\frac{6 - 1/x + 4/x^2}{2 + 5/x^2}$.",
            "Cuando $x \\to \\infty$, los términos con $x$ en el denominador tienden a $0$.",
            "Queda $\\frac{6}{2} = 3$."
          ]
        }
      },
      {
        "id": "func-3-ex3",
        "level": "intermedio",
        "statement": "La gráfica de $f(x) = x^2$ se traslada $4$ unidades hacia la derecha y $7$ unidades hacia abajo para formar $g(x)$. ¿Cuál es la **coordenada $y$** del nuevo vértice?",
        "answer": "-7",
        "alternatives": ["-7"],
        "placeholder": "Ordenada y del vértice...",
        "whyCorrect": "La función transformada es $g(x) = (x - 4)^2 - 7$, cuyo vértice se desplaza de $(0, 0)$ a $(4, -7)$; la coordenada $y$ es $-7$.",
        "reviewTip": "El desplazamiento vertical hacia abajo resta a la ordenada del vértice.",
        "hints": [
          "El vértice original de $f(x) = x^2$ es $(0, 0)$.",
          "Al trasladar $4$ a la derecha y $7$ hacia abajo, el vértice pasa a $(0 + 4,\\; 0 - 7) = (4, -7)$.",
          "La coordenada $y$ pedida es $-7$."
        ],
        "solutionSteps": [
          "Escribimos la función transformada: $g(x) = (x - 4)^2 - 7$.",
          "Leemos el nuevo vértice $(h, k) = (4, -7)$.",
          "La coordenada $y$ (valor mínimo de $g$) es $-7$."
        ],
        "methodId": "transformaciones-graficas",
        "hintsByMethod": {
          "transformaciones-graficas": [
            "El vértice original de $f(x) = x^2$ es $(0, 0)$.",
            "Al trasladar $4$ a la derecha y $7$ hacia abajo, el vértice pasa a $(0 + 4,\\; 0 - 7) = (4, -7)$.",
            "La coordenada $y$ pedida es $-7$."
          ],
          "comportamiento-polinomial": [
            "Evalúa $g(x) = (x - 4)^2 - 7$ justo donde el cuadrado se anula ($x = 4$).",
            "$g(4) = 0^2 - 7 = -7$.",
            "Por tanto la ordenada del vértice es $-7$."
          ]
        }
      },
      {
        "id": "func-3-ex4",
        "level": "intermedio",
        "statement": "La función racional $R(x) = \\displaystyle \\frac{x^2 - 9}{x - 3}$ presenta un hueco (discontinuidad removible) en $x = 3$. Calcula la **coordenada $y$** de ese hueco.",
        "answer": "6",
        "alternatives": ["6"],
        "placeholder": "Coordenada y del hueco...",
        "whyCorrect": "Factorizando $R(x) = \\frac{(x - 3)(x + 3)}{x - 3} = x + 3$ para $x \\neq 3$. Evaluando la expresión simplificada en $x = 3$ obtenemos $y = 3 + 3 = 6$.",
        "reviewTip": "Factoriza la diferencia de cuadrados, cancela $(x - 3)$ y evalúa la expresión restante en $x = 3$.",
        "hints": [
          "Factoriza el numerador como diferencia de cuadrados: $x^2 - 9 = (x - 3)(x + 3)$.",
          "Cancela el factor común $(x - 3)$ para obtener $R_{\\text{simp}}(x) = x + 3$ (con $x \\neq 3$).",
          "Evalúa $3 + 3$ para hallar la altura del hueco."
        ],
        "solutionSteps": [
          "Factorizamos: $R(x) = \\frac{(x - 3)(x + 3)}{x - 3}$.",
          "Simplificamos para $x \\neq 3$: $R(x) = x + 3$.",
          "Evaluando en $x = 3$: $y_{\\text{hueco}} = 3 + 3 = 6$ (hueco en $(3, 6)$)."
        ],
        "methodId": "asintotas-huecos-racionales",
        "hintsByMethod": {
          "asintotas-huecos-racionales": [
            "Factoriza el numerador como diferencia de cuadrados: $x^2 - 9 = (x - 3)(x + 3)$.",
            "Cancela el factor común $(x - 3)$ para obtener $R_{\\text{simp}}(x) = x + 3$ (con $x \\neq 3$).",
            "Evalúa $3 + 3$ para hallar la altura del hueco."
          ],
          "funciones-a-trozos": [
            "Puedes estimar la altura del hueco probando un valor muy cercano a $3$, como $x = 3.001$.",
            "$\\frac{3.001^2 - 9}{0.001} = 6.001 \\to 6$.",
            "El límite exacto en el hueco es $6$."
          ]
        }
      },
      {
        "id": "func-3-ex5",
        "level": "avanzado",
        "statement": "¿Qué valor debe tomar la constante $k$ para que la función a trozos $f(x) = \\begin{cases} kx + 2 & \\text{si } x \\le 3 \\\\ x^2 - 1 & \\text{si } x > 3 \\end{cases}$ sea continua en $x = 3$?",
        "answer": "2",
        "alternatives": ["2"],
        "placeholder": "Valor de k...",
        "whyCorrect": "Igualando ambas ramas en el empalme $x = 3$: $3k + 2 = 3^2 - 1 = 8 \\implies 3k = 6 \\implies k = 2$.",
        "reviewTip": "La continuidad en el punto de empalme $x = 3$ exige que la rama izquierda y la derecha tomen el mismo valor en $x = 3$.",
        "hints": [
          "Evalúa la rama izquierda en $x = 3$: $3k + 2$.",
          "Evalúa el límite de la rama derecha en $x = 3$: $3^2 - 1 = 8$.",
          "Iguala $3k + 2 = 8$ y despeja $k$."
        ],
        "solutionSteps": [
          "Para que no exista salto en $x = 3$, exigimos $\\lim_{x \\to 3^-} f(x) = \\lim_{x \\to 3^+} f(x)$.",
          "Sustituimos $x = 3$ en ambas fórmulas: $3k + 2 = 3^2 - 1 \\implies 3k + 2 = 8$.",
          "Despejamos: $3k = 6 \\implies k = 2$."
        ],
        "methodId": "funciones-a-trozos",
        "hintsByMethod": {
          "funciones-a-trozos": [
            "Evalúa la rama izquierda en $x = 3$: $3k + 2$.",
            "Evalúa el límite de la rama derecha en $x = 3$: $3^2 - 1 = 8$.",
            "Iguala $3k + 2 = 8$ y despeja $k$."
          ],
          "transformaciones-graficas": [
            "La parábola $x^2 - 1$ pasa por el punto $(3, 8)$.",
            "Para que la recta $y = kx + 2$ conecte exactamente en $(3, 8)$, sustituye el punto: $8 = 3k + 2$.",
            "Despeja $k = 2$."
          ]
        }
      },
      {
        "id": "func-3-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Determina la suma de las multiplicidades de las raíces reales del polinomio $$P(x) = (x - 2)^3 (x + 5)^2 (x^2 + 4)$$",
        "answer": "5",
        "alternatives": [
          "5"
        ],
        "placeholder": "Suma de multiplicidades...",
        "whyCorrect": "Las únicas raíces reales son $x = 2$ (multiplicidad $3$) y $x = -5$ (multiplicidad $2$), pues $x^2 + 4 > 0$ en $\\mathbb{R}$; la suma es $3 + 2 = 5$.",
        "reviewTip": "Verifica si cada factor cuadrático irreducible como $x^2 + 4$ posee raíces reales antes de sumar su exponente.",
        "hints": [
          "Iguala cada factor a cero para hallar las raíces reales: $(x - 2)^3 = 0$, $(x + 5)^2 = 0$ y $x^2 + 4 = 0$.",
          "Nota que $x^2 + 4 = 0$ no tiene soluciones en $\\mathbb{R}$, así que solo cuentan $x = 2$ y $x = -5$.",
          "Suma las multiplicidades $3 + 2$."
        ],
        "solutionSteps": [
          "Analizamos los ceros reales de cada factor: $x - 2 = 0 \\implies x = 2$ (multiplicidad $3$) y $x + 5 = 0 \\implies x = -5$ (multiplicidad $2$).",
          "El factor $x^2 + 4 \\ge 4 > 0$ nunca se anula para $x \\in \\mathbb{R}$, por lo que no aporta raíces reales.",
          "Sumamos las multiplicidades de las raíces reales: $3 + 2 = 5$."
        ],
        "methodId": "comportamiento-polinomial",
        "hintsByMethod": {
          "comportamiento-polinomial": [
            "Lee los exponentes de los factores lineales reales: $(x - 2)^3$ tiene multiplicidad $3$ y $(x + 5)^2$ tiene multiplicidad $2$.",
            "Descarta $(x^2 + 4)$ porque su discriminante es negativo (sin raíces reales).",
            "Suma $3 + 2 = 5$."
          ],
          "simetria-paridad-analisis": [
            "Las intersecciones con el eje $x$ ocurren solo en $x = 2$ (cruce, multiplicidad impar $3$) y $x = -5$ (rebote, multiplicidad par $2$).",
            "El factor $x^2 + 4$ nunca cambia de signo ni corta el eje $x$.",
            "Total de multiplicidades reales: $3 + 2 = 5$."
          ]
        }
      },
      {
        "id": "func-3-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Halla la ordenada al origen $b$ de la asíntota oblicua $y = mx + b$ de la función racional $$R(x) = \\frac{2x^2 + 5x - 1}{x - 1}$$",
        "answer": "7",
        "alternatives": [
          "7",
          "b = 7"
        ],
        "placeholder": "Valor de b...",
        "whyCorrect": "Al dividir $2x^2 + 5x - 1$ entre $x - 1$ se obtiene $R(x) = 2x + 7 + \\frac{6}{x - 1}$, luego la asíntota oblicua es $y = 2x + 7$ y $b = 7$.",
        "reviewTip": "Cuando el grado del numerador supera en $1$ al del denominador, el cociente de la división polinomial es exactamente la asíntota oblicua.",
        "hints": [
          "Efectúa la división polinomial (o sintética con $r = 1$) de $2x^2 + 5x - 1$ entre $x - 1$.",
          "Los coeficientes del cociente son $2$ y $2(1) + 5 = 7$, con residuo $6$.",
          "En $y = 2x + 7$, lee el término independiente $b$."
        ],
        "solutionSteps": [
          "Como el grado del numerador ($2$) excede en $1$ al del denominador ($1$), dividimos $2x^2 + 5x - 1$ entre $x - 1$.",
          "Por división sintética en $r = 1$: bajamos $2$, calculamos $2(1) + 5 = 7$ y residuo $7(1) - 1 = 6$, obteniendo $R(x) = 2x + 7 + \\frac{6}{x - 1}$.",
          "Como $\\frac{6}{x - 1} \\to 0$ cuando $|x| \\to \\infty$, la asíntota oblicua es $y = 2x + 7$, cuya ordenada al origen es $b = 7$."
        ],
        "methodId": "asintotas-huecos-racionales",
        "hintsByMethod": {
          "asintotas-huecos-racionales": [
            "Divide $2x^2 + 5x - 1$ entre $x - 1$ mediante Ruffini con $r = 1$.",
            "Obtienes $R(x) = 2x + 7 + \\frac{6}{x - 1}$.",
            "Identifica la asíntota oblicua $y = 2x + 7 \\implies b = 7$."
          ],
          "comportamiento-polinomial": [
            "Reescribe el numerador en potencias de $(x - 1)$: $2x^2 + 5x - 1 = 2x(x - 1) + 7(x - 1) + 6$.",
            "Divide término a término por $(x - 1)$ para obtener $2x + 7 + \\frac{6}{x - 1}$.",
            "El término constante de la recta asintótica es $b = 7$."
          ]
        }
      },
      {
        "id": "func-3-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Si el punto $P(2, -3)$ pertenece a la gráfica de $y = f(x)$, calcula la ordenada $y'$ del punto transformado correspondiente sobre la gráfica de $$g(x) = -2f(x - 4) + 5$$",
        "answer": "11",
        "alternatives": [
          "11",
          "y = 11"
        ],
        "placeholder": "Valor de y'...",
        "whyCorrect": "La transformación vertical sobre $y = f(2) = -3$ es $y' = -2y + 5 = -2(-3) + 5 = 6 + 5 = 11$ (en $x' = 2 + 4 = 6$).",
        "reviewTip": "Las transformaciones externas ($a \\cdot f(\\dots) + k$) afectan directamente la coordenada $y$ mediante $y' = a y + k$.",
        "hints": [
          "Identifica el valor original $f(2) = -3$ a partir del punto $P(2, -3)$.",
          "Para que el argumento interno sea $2$, toma $x' - 4 = 2 \\implies x' = 6$.",
          "Evalúa $y' = g(6) = -2f(2) + 5 = -2(-3) + 5$."
        ],
        "solutionSteps": [
          "Del punto $P(2, -3)$ sobre $y = f(x)$ sabemos que $f(2) = -3$.",
          "Hallamos la abscisa transformada igualando el argumento: $x' - 4 = 2 \\implies x' = 6$.",
          "Aplicamos las transformaciones verticales: $y' = g(6) = -2f(6 - 4) + 5 = -2(-3) + 5 = 6 + 5 = 11$."
        ],
        "methodId": "transformaciones-graficas",
        "hintsByMethod": {
          "transformaciones-graficas": [
            "Aplica la regla de mapeo de puntos $(x, y) \\mapsto (x + 4,\\; -2y + 5)$.",
            "Sustituye $y = -3$ en $y' = -2y + 5$.",
            "Calcula $-2(-3) + 5 = 6 + 5 = 11$."
          ],
          "simetria-paridad-analisis": [
            "El signo negativo refleja verticalmente $(2, -3) \\mapsto (2, 3)$ y el factor $2$ escala a $(2, 6)$.",
            "La traslación $+5$ sube la ordenada $5$ unidades hasta $6 + 5 = 11$.",
            "Concluye $y' = 11$ (con $x' = 6$)."
          ]
        }
      },
      {
        "id": "func-3-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "asintotas-huecos-racionales",
        "statement": "La función racional $$R(x) = \\frac{x^2 - 5x + 6}{x^2 - 4}$$ presenta un hueco (discontinuidad removible) en $x = 2$ con ordenada $y_{\\text{hueco}}$ y una asíntota vertical en $x = a$. Calcula el valor exacto de $y_{\\text{hueco}} + a$ (como fracción irreducible).",
        "answer": "-9/4",
        "alternatives": [
          "-9/4",
          "-2.25"
        ],
        "placeholder": "Valor exacto de y_hueco + a (ej. -9/4)...",
        "whyCorrect": "Factorizando, $R(x) = \\frac{(x - 2)(x - 3)}{(x - 2)(x + 2)} = \\frac{x - 3}{x + 2}$ para $x \\neq \\pm 2$. El hueco en $x = 2$ tiene ordenada $y_{\\text{hueco}} = \\frac{2 - 3}{2 + 2} = -\\frac{1}{4}$, y la asíntota vertical es $x = -2$ ($a = -2$). Así $y_{\\text{hueco}} + a = -\\frac{1}{4} - 2 = -\\frac{9}{4}$.",
        "reviewTip": "Los factores que se cancelan entre numerador y denominador generan huecos (no asíntotas verticales); solo los ceros que sobreviven en el denominador generan asíntotas verticales.",
        "hints": [
          "Factoriza numerador y denominador: $R(x) = \\frac{(x - 2)(x - 3)}{(x - 2)(x + 2)}$ (dominio $x \\neq \\pm 2$).",
          "Cancela $(x - 2)$ ($\\because x \\neq 2$) para obtener la forma reducida $\\frac{x - 3}{x + 2}$; evalúa en $x = 2$ para hallar $y_{\\text{hueco}} = -\\frac{1}{4}$.",
          "Identifica la asíntota vertical del denominador sobreviviente ($x + 2 = 0 \\iff a = -2$) y suma $y_{\\text{hueco}} + a$."
        ],
        "solutionSteps": [
          "Declaramos el dominio ($x^2 - 4 \\neq 0 \\iff x \\neq \\pm 2$) y factorizamos: $R(x) = \\frac{(x - 2)(x - 3)}{(x - 2)(x + 2)}$.",
          "Cancelamos el factor común $(x - 2)$ ($\\because x \\neq 2$): $R(x) = \\frac{x - 3}{x + 2}$ para $x \\neq \\pm 2$.",
          "Hallamos la ordenada del hueco evaluando el límite en $x = 2$: $y_{\\text{hueco}} = \\frac{2 - 3}{2 + 2} = -\\frac{1}{4}$; y la asíntota vertical en $x + 2 = 0 \\iff a = -2$.",
          "Sumamos ambos valores: $y_{\\text{hueco}} + a = -\\frac{1}{4} + (-2) = -\\frac{9}{4} \\implies \\therefore\\; -\\frac{9}{4} \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "asintotas-huecos-racionales": [
            "Factoriza numerador y denominador: $R(x) = \\frac{(x - 2)(x - 3)}{(x - 2)(x + 2)}$ (dominio $x \\neq \\pm 2$).",
            "Cancela $(x - 2)$ ($\\because x \\neq 2$) para obtener la forma reducida $\\frac{x - 3}{x + 2}$; evalúa en $x = 2$ para hallar $y_{\\text{hueco}} = -\\frac{1}{4}$.",
            "Identifica la asíntota vertical del denominador sobreviviente ($x + 2 = 0 \\iff a = -2$) y suma $y_{\\text{hueco}} + a$."
          ],
          "comportamiento-polinomial": [
            "Las raíces del numerador son $2$ y $3$, y las del denominador son $2$ y $-2$.",
            "La raíz común $2$ produce un hueco con altura $\\frac{2 - 3}{2 + 2} = -\\frac{1}{4}$, mientras que la raíz no cancelada $-2$ produce la asíntota vertical $a = -2$.",
            "Calcula $-\\frac{1}{4} - 2 = -\\frac{9}{4}$."
          ]
        }
      },
      {
        "id": "func-3-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "funciones-a-trozos",
        "statement": "Determina las constantes reales $a$ y $b$ para que la función a trozos $$f(x) = \\begin{cases} 2x + 1 & \\text{si } x \\le 1 \\\\ ax + b & \\text{si } 1 < x < 4 \\\\ x^2 - 7 & \\text{si } x \\ge 4 \\end{cases}$$ sea continua en todo $\\mathbb{R}$, e indica el valor exacto de $2a + 3b$.",
        "answer": "7",
        "alternatives": [
          "7"
        ],
        "placeholder": "Valor exacto de 2a + 3b...",
        "whyCorrect": "Cada tramo es polinomial y continuo en su interior. Empalmando en $x = 1$: $a + b = 3$; empalmando en $x = 4$: $4a + b = 9$. Restando resulta $3a = 6 \\iff a = 2$ y $b = 1$, luego $2a + 3b = 2(2) + 3(1) = 7$.",
        "reviewTip": "Una función a trozos con piezas polinomiales es continua en todo $\\mathbb{R}$ si y solo si los límites laterales coinciden en cada punto de frontera.",
        "hints": [
          "Impón continuidad en $x = 1$ igualando las ramas izquierda y central: $2(1) + 1 = a(1) + b \\iff a + b = 3$.",
          "Impón continuidad en $x = 4$ igualando las ramas central y derecha: $a(4) + b = 4^2 - 7 \\iff 4a + b = 9$.",
          "Resuelve el sistema $2 \\times 2$ para hallar $a = 2$ y $b = 1$, y evalúa $2a + 3b$."
        ],
        "solutionSteps": [
          "Cada tramo es un polinomio, continuo en su intervalo abierto; basta imponer continuidad en los empalmes $x = 1$ y $x = 4$.",
          "En $x = 1$: $\\lim_{x \\to 1^-} f(x) = 2(1) + 1 = 3$ y $\\lim_{x \\to 1^+} f(x) = a + b \\implies a + b = 3$.",
          "En $x = 4$: $\\lim_{x \\to 4^-} f(x) = 4a + b$ y $\\lim_{x \\to 4^+} f(x) = 4^2 - 7 = 9 \\implies 4a + b = 9$.",
          "Restamos la primera ecuación de la segunda: $3a = 6 \\iff a = 2 \\implies b = 3 - 2 = 1 \\implies 2a + 3b = 2(2) + 3(1) = 7 \\implies \\therefore\\; 7 \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "funciones-a-trozos": [
            "Impón continuidad en $x = 1$ igualando las ramas izquierda y central: $2(1) + 1 = a(1) + b \\iff a + b = 3$.",
            "Impón continuidad en $x = 4$ igualando las ramas central y derecha: $a(4) + b = 4^2 - 7 \\iff 4a + b = 9$.",
            "Resuelve el sistema $2 \\times 2$ para hallar $a = 2$ y $b = 1$, y evalúa $2a + 3b$."
          ],
          "transformaciones-graficas": [
            "La pieza central $y = ax + b$ es el segmento de recta que une los puntos $(1, 3)$ y $(4, 9)$.",
            "Calcula su pendiente directamente: $a = \\frac{9 - 3}{4 - 1} = \\frac{6}{3} = 2$, y su ordenada al origen $b = 3 - 2(1) = 1$.",
            "Evalúa $2(2) + 3(1) = 7$."
          ]
        }
      }
    ],
    "quiz": [
      {
        "methodId": "comportamiento-polinomial",
        "question": "En el polinomio $P(x) = (x - 4)^2 (x + 1)^3$, ¿cómo se comporta la gráfica al llegar a la raíz $x = 4$?",
        "options": [
          "Cruza el eje $x$ en línea recta",
          "Toca el eje $x$ y rebota sin cruzarlo",
          "Presenta una asíntota vertical en $x = 4$",
          "Presenta un hueco removible en $x = 4$"
        ],
        "correctIndex": 1,
        "explanation": "El factor $(x - 4)^2$ tiene multiplicidad par ($m = 2$), por lo que la gráfica es tangente al eje $x$ en $x = 4$ y rebota."
      },
      {
        "methodId": "asintotas-huecos-racionales",
        "question": "¿Cuál es la asíntota horizontal de $R(x) = \\frac{5x + 7}{x^2 + 1}$?",
        "options": ["$y = 5$", "$y = 7$", "$y = 0$", "No tiene asíntota horizontal"],
        "correctIndex": 2,
        "explanation": "Como el grado del numerador ($1$) es estrictamente menor que el grado del denominador ($2$), la asíntota horizontal es $y = 0$."
      },
      {
        "methodId": "transformaciones-graficas",
        "question": "Si partimos de $y = f(x)$, ¿qué transformación produce la gráfica de $y = f(x + 5) - 2$?",
        "options": [
          "$5$ unidades a la derecha y $2$ hacia abajo",
          "$5$ unidades a la izquierda y $2$ hacia abajo",
          "$5$ unidades a la izquierda y $2$ hacia arriba",
          "$5$ unidades a la derecha y $2$ hacia arriba"
        ],
        "correctIndex": 1,
        "explanation": "$x + 5 = x - (-5)$ traslada $5$ unidades a la izquierda, y el $-2$ externo traslada $2$ unidades hacia abajo."
      },
      {
        "methodId": "simetria-paridad-analisis",
        "question": "¿Cuál de las siguientes funciones es una **función impar** ($f(-x) = -f(x)$)?",
        "options": [
          "$f(x) = x^2 + 1$",
          "$f(x) = x^3 - 4x$",
          "$f(x) = x^3 + 2$",
          "$f(x) = |x|$"
        ],
        "correctIndex": 1,
        "explanation": "Para $f(x) = x^3 - 4x$, tenemos $f(-x) = (-x)^3 - 4(-x) = -x^3 + 4x = -(x^3 - 4x) = -f(x)$."
      },
      {
        "methodId": "asintotas-huecos-racionales",
        "question": "¿Cuándo tiene una función racional $R(x) = \\frac{P(x)}{Q(x)}$ una **asíntota oblicua**?",
        "options": [
          "Cuando $\\deg(P) < \\deg(Q)$",
          "Cuando $\\deg(P) = \\deg(Q)$",
          "Cuando $\\deg(P) = \\deg(Q) + 1$ (sin que $Q$ divida exactamente a $P$)",
          "Siempre que $Q(x)$ tenga dos raíces distintas"
        ],
        "correctIndex": 2,
        "explanation": "Al dividir $P(x)$ entre $Q(x)$ cuando el grado del numerador supera en exactamente $1$ al del denominador, el cociente es una recta lineal $y = mx + b$ (asíntota oblicua)."
      }
    ]
  });
})(window.MatInteractiva);
