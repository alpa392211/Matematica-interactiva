/* ==========================================================================
   MATETIC - Tema Autónomo: Cálculo diferencial e integral — Series Numéricas, Criterios de Convergencia y Series de Potencias
   Archivo: js/data/topics/calc-3.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('calculo', {
    "id": "calc-3",
    "title": "Series Numéricas, Criterios de Convergencia y Series de Potencias",
    "summary": "Sumas infinitas, series geométricas y telescópicas, p-series, criterios de la integral, comparación, razón, raíz y Leibniz, convergencia absoluta/condicional y series de potencias con radio e intervalo de convergencia.",
    "graphPreset": "1/(1 - x)",
    "interactiveGraph": {
      "mode": "general",
      "title": "Laboratorio de Series de Potencias y Sumas Parciales",
      "description": "Compara la función $\\frac{1}{1 - x}$ con su suma parcial geométrica $1 + x + x^2 + x^3 + x^4$: dentro del intervalo de convergencia $(-1, 1)$ la serie se pega a la curva, pero fuera de $|x| < 1$ diverge explosivamente.",
      "fnExpr": "1/(1 - x)",
      "paramA": 0,
      "xDomain": [-2, 2],
      "yDomain": [-3, 5],
      "presets": [
        {
          "label": "Suma geométrica $\\frac{1}{1 - x}$ ($|x| < 1$)",
          "expr": "1/(1 - x)",
          "paramA": 0
        },
        {
          "label": "Suma parcial $S_4(x) = 1 + x + x^2 + x^3 + x^4$",
          "expr": "1 + x + x^2 + x^3 + x^4",
          "paramA": 0
        },
        {
          "label": "Serie truncada de $e^x$: $1 + x + \\frac{x^2}{2} + \\frac{x^3}{6}$",
          "expr": "1 + x + x^2/2 + x^3/6",
          "paramA": 0
        },
        {
          "label": "Criterio de la integral: $\\frac{1}{x^2}$",
          "expr": "1/(x^2)",
          "paramA": 1
        }
      ]
    },
    "demoAnimations": [
      "lim-aprox-tabla",
      "lim-epsilon-banda"
    ],
    "theory": {
      "intro": [
        "¿Puede una suma de **infinitos términos** arrojar un número finito exacto? Sí: el estudio de las **Series Numéricas** $\\sum_{n=1}^{\\infty} a_n$ define formalmente una suma infinita como el límite de su sucesión de **sumas parciales** $S_N = \\sum_{n=1}^{N} a_n$. Cuando $\\lim_{N \\to \\infty} S_N = S \\in \\mathbb{R}$, la serie **converge** a $S$; en caso contrario, **diverge**.",
        "Al permitir que los términos dependan de una variable $x$, nacen las **Series de Potencias** $\\sum_{n=0}^{\\infty} c_n(x - a)^n$, que representan funciones trascendentes ($e^x, \\operatorname{sen} x, \\cos x, \\ln(1+x), \\arctan x$) como «polinomios infinitos» derivables e integrables término a término dentro de su **intervalo de convergencia**."
      ],
      "simpleIntro": "Una serie suma infinitos números uno tras otro. A veces esa suma se detiene cerca de un valor exacto (converge) y a veces crece sin límite o oscila (diverge). Aquí aprenderás los criterios clave para decidir convergencia y para hallar en qué valores de $x$ funciona una serie de potencias.",
      "prerequisites": [
        "Límites de sucesiones al infinito, Regla de L'Hôpital y órdenes de infinito.",
        "Integrales impropias de Tipo I ($\\int_1^{\\infty} f(x)\\,dx$) y fracciones parciales.",
        "Polinomios de Taylor y Maclaurin, factoriales $n!$ y desigualdades con valor absoluto."
      ],
      "simplePrereqs": "Necesitas soltura en límites al infinito, $p$-integrales impropias, fracciones parciales para telescópicas y álgebra con potencias y factoriales.",
      "detailedExplanation": [
        "**1. Sumas Parciales, Prueba de Divergencia, Geométricas y Telescópicas:** La serie $\\sum_{n=1}^{\\infty} a_n$ converge a $S$ si y solo si $\\lim_{N \\to \\infty} S_N = S$. Una condición **necesaria** (aunque no suficiente) es $\\lim_{n \\to \\infty} a_n = 0$; por tanto, si $\\lim_{n \\to \\infty} a_n \\neq 0$, la serie **diverge de inmediato** (Prueba de Divergencia). Dos familias permiten calcular la suma exacta: la **serie geométrica** $\\sum_{n=0}^{\\infty} a r^n = \\frac{a}{1 - r}$ (converge sii $|r| < 1$) y la **serie telescópica** donde términos consecutivos se cancelan dejando una fórmula cerrada para $S_N$.",
        "**2. Criterios para Series de Términos Positivos ($a_n > 0$):**\n- **Criterio de la Integral y $p$-series:** Si $f(x)$ es positiva, continua y decreciente en $[1, \\infty)$ con $f(n) = a_n$, entonces $\\sum a_n$ y $\\int_1^{\\infty} f(x)\\,dx$ tienen el mismo carácter. En particular, la **$p$-serie** $\\sum_{n=1}^{\\infty} \\frac{1}{n^p}$ converge sii $p > 1$ (la serie armónica $p = 1$ diverge).\n- **Comparación Directa y al Límite:** Si $0 < a_n \\le b_n$ y $\\sum b_n$ converge, $\\sum a_n$ converge; si $\\lim_{n \\to \\infty} \\frac{a_n}{b_n} = c \\in (0, \\infty)$, ambas series comparten convergencia o divergencia.\n- **Criterio de la Razón (D'Alembert) y de la Raíz (Cauchy):** Con $L = \\lim_{n \\to \\infty} \\left|\\frac{a_{n+1}}{a_n}\\right|$ o $L = \\lim_{n \\to \\infty} \\sqrt[n]{|a_n|}$, si $L < 1$ la serie **converge absolutamente**, si $L > 1$ **diverge**, y si $L = 1$ el criterio **no concluye**.",
        "**3. Series Alternantes, Convergencia Absoluta y Condicional:** Una serie alternante $\\sum (-1)^n b_n$ ($b_n > 0$) **converge** por el **Criterio de Leibniz** si $b_{n+1} \\le b_n$ (decreciente) y $\\lim_{n \\to \\infty} b_n = 0$; además el error al truncar en $S_N$ cumple $|R_N| \\le b_{N+1}$. Si $\\sum |a_n|$ converge, la serie es **absolutamente convergente** (y por ende converge); si $\\sum a_n$ converge pero $\\sum |a_n|$ diverge (como $\\sum \\frac{(-1)^{n-1}}{n}$), es **condicionalmente convergente**.",
        "**4. Series de Potencias, Radio e Intervalo de Convergencia:** Toda serie $\\sum_{n=0}^{\\infty} c_n(x - a)^n$ posee un **radio de convergencia** $R \\in [0, \\infty]$ tal que converge absolutamente si $|x - a| < R$ y diverge si $|x - a| > R$. El valor de $R$ se halla usualmente con el criterio de la razón o de la raíz; luego **es obligatorio analizar por separado los dos extremos** $x = a - R$ y $x = a + R$ (donde $L = 1$) para decidir si el intervalo es abierto, semiabierto o cerrado."
      ],
      "detailedSimple": [
        "Si los términos $a_n$ ni siquiera se acercan a $0$, la serie diverge sin dudarlo. Pero si $a_n \\to 0$ (como $1/n$) todavía puede divergir, así que necesitas un criterio de convergencia.",
        "Usa tu mapa rápido de criterios: potencias simples $1/n^p$ van con $p$-series o comparación; factoriales $n!$ y potencias $r^n$ van con la Razón; todo elevado a la $n$ va con la Raíz; signos alternos $(-1)^n$ van con Leibniz.",
        "Convergencia absoluta significa que converge incluso si borras los signos menos; condicional significa que solo sobrevive gracias a las cancelaciones entre positivos y negativos.",
        "En una serie de potencias $\\sum c_n(x - a)^n$, el criterio de la razón te da el radio $R$ alrededor del centro $a$, y luego pruebas a mano los dos bordes $a - R$ y $a + R$ para ver si llevan corchete o paréntesis."
      ],
      "concepts": [
        {
          "title": "1. La Trampa de la Serie Armónica $\\sum \\frac{1}{n}$",
          "body": "Aunque $\\lim_{n \\to \\infty} \\frac{1}{n} = 0$, la serie armónica $1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\dots$ **diverge a $+\\infty$** (pues $\\int_1^{\\infty} \\frac{dx}{x} = +\\infty$). Que $a_n \\to 0$ es condición **necesaria**, jamás suficiente para converger.",
          "simple": "Que los términos se hagan diminutos ($a_n \\to 0$) NO garantiza que la suma sea finita: la serie armónica $\\sum 1/n$ crece sin fin muy despacio."
        },
        {
          "title": "2. Mapa Rápido para Elegir Criterio de Convergencia",
          "body": "- **Geométrica $\\sum a r^n$:** converge sii $|r| < 1$ con suma $\\frac{a}{1-r}$.\n- **Factoriales $n!$ o productos $r^n$:** Criterio de la Razón ($L < 1$).\n- **Expresión completa elevada a la $n$:** Criterio de la Raíz ($L < 1$).\n- **Cocientes racionales de polinomios en $n$:** Comparación al límite con $p$-serie $\\sum 1/n^p$.\n- **Signos $(-1)^n$:** Criterio de Leibniz + prueba de convergencia absoluta.",
          "simple": "Mira el «disfraz» de $a_n$: $n!$ pide Razón, $(\\dots)^n$ pide Raíz, polinomios en $n$ piden $p$-series/comparación, y $(-1)^n$ pide Leibniz."
        },
        {
          "title": "3. Series de Maclaurin Fundamentales y sus Radios",
          "body": "- $\\frac{1}{1 - x} = \\sum_{n=0}^{\\infty} x^n$, $|x| < 1$ ($R = 1$)\n- $e^x = \\sum_{n=0}^{\\infty} \\frac{x^n}{n!}$, $x \\in \\mathbb{R}$ ($R = \\infty$)\n- $\\operatorname{sen} x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n+1}}{(2n+1)!}$, $x \\in \\mathbb{R}$ ($R = \\infty$)\n- $\\cos x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n}}{(2n)!}$, $x \\in \\mathbb{R}$ ($R = \\infty$)\n- $\\ln(1 + x) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1} x^n}{n}$, $x \\in (-1, 1]$ ($R = 1$)",
          "simple": "A partir de estas cinco series base puedes obtener decenas de otras sustituyendo, multiplicando por $x^k$, derivando o integrando término a término.",
          "graphLabel": "Ver serie geométrica 1/(1-x) en graficador",
          "graphPayload": {
            "kind": "limit",
            "expr": "1/(1 - x)",
            "tangentX": 0
          }
        },
        {
          "title": "4. Derivación e Integración Término a Término de Series de Potencias",
          "body": "Dentro del intervalo abierto $(a - R, a + R)$, una serie de potencias se deriva e integra exactamente como un polinomio manteniendo el **mismo radio $R$** (aunque el comportamiento en los extremos puede cambiar). Por ejemplo, integrando $\\frac{1}{1 + t^2} = \\sum (-1)^n t^{2n}$ resulta $\\arctan x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n+1}}{2n+1}$ para $|x| \\le 1$.",
          "simple": "Dentro de su radio de convergencia, una serie de potencias se deja derivar e integrar término por término como cualquier polinomio, sin cambiar su radio $R$."
        }
      ],
      "theorems": [
        {
          "badge": "Suma Exacta",
          "title": "Teorema de Convergencia de la Serie Geométrica",
          "hypothesis": "Sea la serie geométrica $\\sum_{n=0}^{\\infty} a r^n$ con $a \\neq 0$ y razón real $r$.",
          "statement": "La serie converge si y solo si $|r| < 1$, en cuyo caso su suma exacta es $$\\sum_{n=0}^{\\infty} a r^n = \\frac{a}{1 - r}$$ Si $|r| \\ge 1$, la serie diverge.",
          "proofSteps": [
            "Si $r = 1$, $S_N = (N + 1)a \\to \\pm\\infty$ (diverge); si $|r| \\ge 1$, $|a r^n| \\not\\to 0$ y diverge por la prueba de divergencia.",
            "Para $r \\neq 1$, multiplicamos la suma parcial $S_N = a + ar + \\dots + ar^N$ por $r$ y restamos: $(1 - r)S_N = a(1 - r^{N+1})$.",
            "Despejamos $S_N = \\frac{a(1 - r^{N+1})}{1 - r}$.",
            "Cuando $|r| < 1$, $\\lim_{N \\to \\infty} r^{N+1} = 0$, luego $\\lim_{N \\to \\infty} S_N = \\frac{a}{1 - r}$. $\\blacksquare$"
          ],
          "simple": "Al multiplicar $S_N$ por $r$ y restar se cancelan casi todos los términos en cascada; si $|r| < 1$, la cola $r^{N+1}$ muere a $0$ dejando $\\frac{a}{1 - r}$."
        },
        {
          "badge": "Series Alternantes",
          "title": "Criterio de Leibniz y Cota del Error Alternante",
          "hypothesis": "Sea $\\sum_{n=1}^{\\infty} (-1)^{n-1} b_n$ con $b_n > 0$ tal que (i) $b_{n+1} \\le b_n$ para todo $n$ y (ii) $\\lim_{n \\to \\infty} b_n = 0$.",
          "statement": "La serie converge a un límite finito $S$, y para todo $N \\ge 1$ el error cometido al aproximar $S$ por $S_N$ satisface $|S - S_N| \\le b_{N+1}$.",
          "proofSteps": [
            "Las sumas parciales pares $S_{2k} = (b_1 - b_2) + (b_3 - b_4) + \\dots + (b_{2k-1} - b_{2k})$ forman una sucesión creciente (cada paréntesis es $\\ge 0$).",
            "Las sumas parciales impares $S_{2k+1} = b_1 - (b_2 - b_3) - \\dots$ forman una sucesión decreciente y cumplen $S_{2k} \\le S_{2k+1} \\le b_1$.",
            "Como $S_{2k+1} - S_{2k} = b_{2k+1} \\to 0$, ambas subsucesiones convergen al mismo límite $S$ encajado entre $S_N$ y $S_{N+1}$.",
            "Por estar $S$ entre $S_N$ y $S_{N+1}$, la distancia $|S - S_N|$ nunca supera $|S_{N+1} - S_N| = b_{N+1}$. $\\blacksquare$"
          ],
          "simple": "Al sumar y restar pasos cada vez más chiquitos que van a cero, vas haciendo zigzag cada vez más apretado alrededor de la suma $S$, así que el error nunca supera al primer término que dejaste fuera."
        }
      ],
      "formulas": [
        {
          "label": "Serie Geométrica y $p$-Serie",
          "expr": "\\sum_{n=0}^{\\infty} a r^n = \\frac{a}{1 - r} \\; (|r| < 1) \\quad ; \\quad \\sum_{n=1}^{\\infty} \\frac{1}{n^p} \\text{ conv. } \\iff p > 1",
          "note": "Si la geométrica empieza en $n = k$, el primer término es $a r^k$, así que la suma es $\\frac{\\text{primer término}}{1 - r}$.",
          "simple": "Dos fórmulas imprescindibles: geométrica = primer término entre $(1 - r)$; $p$-serie converge solo con $p > 1$."
        },
        {
          "label": "Criterios de la Razón (D'Alembert) y de la Raíz (Cauchy)",
          "expr": "L = \\lim_{n \\to \\infty} \\left|\\frac{a_{n+1}}{a_n}\\right| \\quad ; \\quad L = \\lim_{n \\to \\infty} \\sqrt[n]{|a_n|} \\quad (L < 1 \\text{ conv.}, \\; L > 1 \\text{ div.})",
          "note": "Si $L = 1$ ambos criterios son inconcluyentes y debe aplicarse otro criterio (como comparación o integral).",
          "simple": "Si $L < 1$ converge absolutamente; si $L > 1$ diverge; si $L = 1$ no decide nada."
        },
        {
          "label": "Radio de Convergencia de $\\sum c_n(x - a)^n$",
          "expr": "\\frac{1}{R} = \\lim_{n \\to \\infty} \\left|\\frac{c_{n+1}}{c_n}\\right| = \\lim_{n \\to \\infty} \\sqrt[n]{|c_n|}",
          "note": "Recuerda verificar manualmente la convergencia en ambos extremos $x = a - R$ y $x = a + R$.",
          "simple": "Aplica razón o raíz con $|x - a|$ incluido y exige que el límite sea $< 1$; el número a la derecha es el radio $R$."
        },
        {
          "label": "Serie Exponencial y Trigonométricas de Maclaurin",
          "expr": "e^x = \\sum_{n=0}^{\\infty} \\frac{x^n}{n!} \\;;\\; \\operatorname{sen} x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n+1}}{(2n+1)!} \\;;\\; \\cos x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n}}{(2n)!}",
          "note": "Las tres tienen radio de convergencia infinito ($R = \\infty$, válidas para todo $x \\in \\mathbb{R}$).",
          "simple": "Estas tres series convergen en toda la recta real y permiten evaluar integrales no elementales como $\\int e^{-x^2}\\,dx$."
        }
      ]
    },
    "methods": [
      {
        "id": "geometricas-telescopicas",
        "badge": "Forma 1 · Geométricas, Telescópicas y Prueba de Divergencia",
        "title": "Descartar divergencia inmediata ($a_n \\not\\to 0$) y hallar sumas exactas",
        "when": "Siempre como primer filtro en cualquier serie, y para calcular sumas exactas cuando $a_n = ar^n$ o $a_n$ se separa por fracciones parciales.",
        "idea": "Primero comprueba $\\lim a_n$: si no es $0$, diverge. Si es geométrica usa $\\frac{\\text{primer término}}{1 - r}$ ($|r| < 1$); si es telescópica escribe $S_N$, cancela términos intermedios y toma $N \\to \\infty$.",
        "simple": "Primero revisa si $a_n \\to 0$. Luego mira si es geométrica (razón fija $r$) o telescópica (se cancela en cadena al separar en fracciones).",
        "steps": [
          "Evalúa $\\lim_{n \\to \\infty} a_n$: si es distinto de $0$ o no existe, concluye divergencia de inmediato.",
          "Si es geométrica $\\sum_{n=k}^{\\infty} a r^n$, verifica $|r| < 1$ y calcula $\\frac{a r^k}{1 - r}$.",
          "Si es telescópica, escribe $a_n = b_n - b_{n+1}$, simplifica $S_N$ cancelando términos y toma $\\lim_{N \\to \\infty} S_N$."
        ],
        "miniExample": "$\\sum_{n=1}^{\\infty} \\frac{n}{2n + 1}$ diverge inmediatamente porque $\\lim_{n \\to \\infty} \\frac{n}{2n+1} = \\frac{1}{2} \\neq 0$.",
        "moreExamples": [
          {
            "title": "Serie geométrica que comienza en $n = 2$",
            "problem": "Calcula la suma exacta de $\\sum_{n=2}^{\\infty} \\frac{3}{4^n}$.",
            "steps": [
              "El primer término ($n = 2$) es $a_2 = \\frac{3}{16}$ y la razón es $r = \\frac{1}{4}$ ($|r| < 1$).",
              "$S = \\frac{3/16}{1 - 1/4} = \\frac{3/16}{3/4} = \\frac{1}{4}$."
            ],
            "result": "$\\frac{1}{4}$"
          },
          {
            "title": "Serie telescópica con logaritmo",
            "problem": "Determina si $\\sum_{n=1}^{\\infty} \\ln\\left(\\frac{n}{n + 1}\\right)$ converge o diverge.",
            "steps": [
              "Reescribimos $a_n = \\ln(n) - \\ln(n + 1)$, luego $S_N = (\\ln 1 - \\ln 2) + (\\ln 2 - \\ln 3) + \\dots + (\\ln N - \\ln(N+1)) = -\\ln(N + 1)$.",
              "Cuando $N \\to \\infty$, $S_N \\to -\\infty$, así que la serie diverge."
            ],
            "result": "Diverge ($-\\infty$)"
          }
        ],
        "tags": ["series", "geometricas", "telescopicas"]
      },
      {
        "id": "criterio-integral-pseries",
        "badge": "Forma 2 · Criterio de la Integral, $p$-Series y Comparación",
        "title": "Comparar series positivas con $\\sum \\frac{1}{n^p}$ o con $\\int_1^{\\infty} f(x)\\,dx$",
        "when": "Para series de términos positivos sin factoriales, especialmente expresiones algebraicas en $n$ o con $\\ln(n)$.",
        "idea": "Determina el comportamiento dominante de $a_n$ cuando $n \\to \\infty$ para elegir una $p$-serie de referencia $b_n = \\frac{1}{n^p}$ y aplica comparación directa, al límite o el criterio de la integral.",
        "simple": "Mira las potencias más altas de $n$ arriba y abajo para adivinar qué $p$-serie se le parece, y confirma con el límite $\\lim a_n/b_n$.",
        "steps": [
          "Confirma $a_n > 0$ para $n$ suficientemente grande.",
          "Elige $b_n = \\frac{1}{n^p}$ conservando solo las potencias dominantes de numerador y denominador.",
          "Calcula $c = \\lim_{n \\to \\infty} \\frac{a_n}{b_n}$: si $0 < c < \\infty$, $\\sum a_n$ converge sii $p > 1$ (o usa el criterio de la integral cuando haya $\\ln n$)."
        ],
        "miniExample": "Para $\\sum_{n=1}^{\\infty} \\frac{n + 3}{n^3 + 5}$: se parece a $b_n = \\frac{n}{n^3} = \\frac{1}{n^2}$ ($p = 2 > 1$) y $\\lim \\frac{a_n}{b_n} = 1$, luego converge.",
        "moreExamples": [
          {
            "title": "Criterio de la integral con logaritmo",
            "problem": "Determina si $\\sum_{n=2}^{\\infty} \\frac{1}{n\\ln n}$ converge o diverge.",
            "steps": [
              "$f(x) = \\frac{1}{x\\ln x}$ es positiva, continua y decreciente para $x \\ge 2$.",
              "$\\int_2^{\\infty} \\frac{dx}{x\\ln x} = \\lim_{t \\to \\infty}[\\ln(\\ln x)]_2^t = +\\infty$, luego la serie diverge."
            ],
            "result": "Diverge"
          },
          {
            "title": "Comparación al límite con radical",
            "problem": "Analiza $\\sum_{n=1}^{\\infty} \\frac{1}{\\sqrt{n^2 + 4}}$.",
            "steps": [
              "Dominante: $\\frac{1}{\\sqrt{n^2}} = \\frac{1}{n} = b_n$ (armónica, $p = 1$, diverge).",
              "$\\lim_{n \\to \\infty} \\frac{a_n}{b_n} = \\lim_{n \\to \\infty} \\frac{n}{\\sqrt{n^2 + 4}} = 1 \\in (0, \\infty)$, por lo que diverge."
            ],
            "result": "Diverge"
          }
        ],
        "tags": ["series", "p-series", "comparacion", "integral"]
      },
      {
        "id": "criterio-razon-raiz",
        "badge": "Forma 3 · Criterios de la Razón (D'Alembert) y de la Raíz (Cauchy)",
        "title": "Evaluar $L = \\lim |a_{n+1}/a_n|$ o $L = \\lim \\sqrt[n]{|a_n|}$",
        "when": "Imprescindible cuando $a_n$ contiene factoriales ($n!$, $(2n)!$), exponenciales ($3^n$, $x^n$) o potencias completas a la $n$.",
        "idea": "En el cociente $|a_{n+1}/a_n|$, agrupa factores semejantes ($(n+1)!/n! = n+1$, $r^{n+1}/r^n = r$) y toma el límite $L$: si $L < 1$ converge absolutamente; si $L > 1$ diverge.",
        "simple": "Si ves $n!$ usa Razón porque $(n+1)!/n!$ se simplifica a $n+1$; si ves todo elevado a la $n$, usa Raíz para cancelar el exponente $n$.",
        "steps": [
          "Forma el cociente $\\left|\\frac{a_{n+1}}{a_n}\\right|$ (o la raíz $\\sqrt[n]{|a_n|}$).",
          "Simplifica factoriales y exponenciales antes de calcular el límite $L$ cuando $n \\to \\infty$.",
          "Concluye: $L < 1 \\implies$ convergencia absoluta; $L > 1 \\implies$ divergencia; $L = 1 \\implies$ prueba otro criterio."
        ],
        "miniExample": "Para $\\sum \\frac{5^n}{n!}$: $\\frac{a_{n+1}}{a_n} = \\frac{5^{n+1}/(n+1)!}{5^n/n!} = \\frac{5}{n + 1} \\to 0 < 1 \\implies$ converge absolutamente.",
        "moreExamples": [
          {
            "title": "Criterio de la raíz en potencia $n$-ésima",
            "problem": "Determina la convergencia de $\\sum_{n=1}^{\\infty} \\left(\\frac{2n + 1}{3n + 5}\\right)^n$.",
            "steps": [
              "Tomamos raíz $n$-ésima: $\\sqrt[n]{|a_n|} = \\frac{2n + 1}{3n + 5}$.",
              "$L = \\lim_{n \\to \\infty} \\frac{2n + 1}{3n + 5} = \\frac{2}{3} < 1 \\implies$ converge absolutamente."
            ],
            "result": "Converge absolutamente ($L = \\frac{2}{3}$)"
          },
          {
            "title": "Criterio de la razón con factorial y exponencial",
            "problem": "Analiza $\\sum_{n=1}^{\\infty} \\frac{n!}{2^n}$.",
            "steps": [
              "$\\frac{a_{n+1}}{a_n} = \\frac{(n+1)!/2^{n+1}}{n!/2^n} = \\frac{n + 1}{2}$.",
              "$L = \\lim_{n \\to \\infty} \\frac{n + 1}{2} = +\\infty > 1 \\implies$ diverge."
            ],
            "result": "Diverge ($L = +\\infty$)"
          }
        ],
        "tags": ["series", "razon", "raiz", "factoriales"]
      },
      {
        "id": "series-alternantes-leibniz",
        "badge": "Forma 4 · Series Alternantes (Leibniz), Convergencia Absoluta y Condicional",
        "title": "Clasificar convergencia absoluta vs. condicional y acotar el error con $|R_N| \\le b_{N+1}$",
        "when": "En series con cambio de signo $(-1)^n$ o $(-1)^{n-1}$.",
        "idea": "Primero prueba $\\sum |a_n|$: si converge, ya es absolutamente convergente; si diverge, aplica Leibniz verificando $b_{n+1} \\le b_n$ y $b_n \\to 0$ para determinar si es condicionalmente convergente.",
        "simple": "Primero quita los signos menos: si aún converge, es absoluta. Si al quitar signos diverge pero con signos cumple Leibniz (baja a cero), es condicional.",
        "steps": [
          "Evalúa la serie de valores absolutos $\\sum |a_n|$ con criterios positivos.",
          "Si $\\sum |a_n|$ converge, concluye convergencia absoluta. Si diverge, verifica si $b_n = |a_n|$ es decreciente y tiende a $0$.",
          "Si cumple ambas condiciones de Leibniz, es condicionalmente convergente y el error al truncar en $N$ es $\\le b_{N+1}$."
        ],
        "miniExample": "$\\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{n}$ es condicionalmente convergente (converge a $\\ln 2$ por Leibniz, pero $\\sum \\frac{1}{n}$ diverge).",
        "moreExamples": [
          {
            "title": "Convergencia absoluta de alternante cuadrática",
            "problem": "Clasifica $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n^2}$.",
            "steps": [
              "Tomamos valores absolutos: $\\sum_{n=1}^{\\infty} \\frac{1}{n^2}$ es una $p$-serie con $p = 2 > 1$ (converge).",
              "Por tanto la serie original es **absolutamente convergente**."
            ],
            "result": "Convergente absolutamente"
          },
          {
            "title": "Cota de error alternante en $\\sum \\frac{(-1)^{n-1}}{n^3}$",
            "problem": "Acota el error de aproximar $S = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{n^3}$ con los primeros $4$ términos ($S_4$).",
            "steps": [
              "Como $b_n = \\frac{1}{n^3}$ decrece a $0$, el error no supera al quinto término $b_5$.",
              "$|S - S_4| \\le b_5 = \\frac{1}{5^3} = \\frac{1}{125} = 0.008$."
            ],
            "result": "$|R_4| \\le 0.008$"
          }
        ],
        "tags": ["series", "alternantes", "leibniz", "absoluta"]
      },
      {
        "id": "series-potencias-taylor",
        "badge": "Forma 5 · Series de Potencias: Radio e Intervalo de Convergencia",
        "title": "Hallar $R$, revisar los dos extremos y construir series a partir de Maclaurin conocidos",
        "when": "Cuando la serie contiene una variable $x$ en la forma $\\sum c_n(x - a)^n$ y necesitas determinar para qué valores de $x$ converge.",
        "idea": "Aplica el criterio de la razón (o raíz) con $|x - a|$ incluido para hallar $|x - a| < R$, y sustituye explícitamente $x = a - R$ y $x = a + R$ en la serie original.",
        "simple": "Calculas $R$ con el criterio de la razón y luego pruebas uno por uno los dos números de los bordes para ver si se incluyen con corchete o se excluyen con paréntesis.",
        "steps": [
          "Aplica $\\lim_{n \\to \\infty} \\left|\\frac{a_{n+1}(x)}{a_n(x)}\\right| < 1$ para despejar $|x - a| < R$ e identificar el centro $a$ y el radio $R$.",
          "Sustituye $x = a - R$ en la serie y determina su convergencia (usando $p$-series, Leibniz, etc.).",
          "Sustituye $x = a + R$ en la serie, decide su convergencia y escribe el intervalo final ($(\\;)$, $[\\;)$, $(\\;]$ o $[\\;]$)."
        ],
        "miniExample": "Para $\\sum_{n=0}^{\\infty} \\frac{x^n}{n!}$: $\\lim \\frac{|x|}{n+1} = 0 < 1$ para todo $x \\implies R = \\infty$ e intervalo $(-\\infty, \\infty)$.",
        "moreExamples": [
          {
            "title": "Radio finito con ambos extremos convergentes",
            "problem": "Halla el radio e intervalo de convergencia de $\\sum_{n=1}^{\\infty} \\frac{x^n}{n^2}$.",
            "steps": [
              "Por razón: $\\lim_{n \\to \\infty} \\frac{n^2}{(n+1)^2}|x| = |x| < 1 \\implies R = 1$.",
              "En $x = 1$: $\\sum \\frac{1}{n^2}$ converge ($p = 2$). En $x = -1$: $\\sum \\frac{(-1)^n}{n^2}$ converge absolutamente. Intervalo: $[-1, 1]$."
            ],
            "result": "$R = 1$, intervalo $[-1, 1]$"
          },
          {
            "title": "Serie de potencias obtenida por sustitución en $\\frac{1}{1 - u}$",
            "problem": "Representa $f(x) = \\frac{1}{1 + x^2}$ como serie de potencias centrada en $0$ e indica su intervalo de convergencia.",
            "steps": [
              "En $\\frac{1}{1 - u} = \\sum_{n=0}^{\\infty} u^n$ ($|u| < 1$), sustituimos $u = -x^2$.",
              "Resulta $\\sum_{n=0}^{\\infty} (-1)^n x^{2n}$, convergente para $|-x^2| < 1 \\iff |x| < 1$, es decir $(-1, 1)$."
            ],
            "result": "$\\sum_{n=0}^{\\infty} (-1)^n x^{2n}$ en $(-1, 1)$"
          }
        ],
        "tags": ["series", "potencias", "radio-convergencia", "taylor"]
      }
    ],
    "examples": [
      {
        "title": "Ejemplo 1: Serie geométrica con suma exacta y verificación por sumas parciales",
        "methodId": "geometricas-telescopicas",
        "problem": "Determina si la serie $\\sum_{n=0}^{\\infty} 5\\left(\\frac{2}{3}\\right)^n$ converge y, en caso afirmativo, calcula su suma exacta $S$.",
        "steps": [
          {
            "title": "Paso 1: Identificar el primer término a y la razón geométrica r",
            "math": "a = 5\\left(\\frac{2}{3}\\right)^0 = 5, \\quad r = \\frac{2}{3} \\implies |r| = \\frac{2}{3} < 1",
            "reason": "Como $|r| < 1$, la serie geométrica converge absolutamente."
          },
          {
            "title": "Paso 2: Aplicar la fórmula de la suma geométrica S = a / (1 - r)",
            "math": "S = \\frac{a}{1 - r} = \\frac{5}{1 - \\frac{2}{3}} = \\frac{5}{\\frac{1}{3}} = 15",
            "reason": "La suma infinita $5 + \\frac{10}{3} + \\frac{20}{9} + \\dots$ converge exactamente al número entero $15$."
          },
          {
            "title": "Paso 3: Confirmar mediante el límite de la suma parcial S_N",
            "math": "S_N = 5\\frac{1 - (2/3)^{N+1}}{1 - 2/3} = 15\\left[1 - \\left(\\frac{2}{3}\\right)^{N+1}\\right] \\xrightarrow{N \\to \\infty} 15(1 - 0) = 15",
            "reason": "Como $(2/3)^{N+1} \\to 0$, la sucesión de sumas parciales se aproxima monótonamente a $15$."
          }
        ],
        "simple": "Identificamos primer término $a = 5$ y razón $r = \\frac{2}{3}$ (menor que $1$ en valor absoluto), así que converge a $\\frac{5}{1 - 2/3} = 15$.",
        "alternativeMethods": [
          {
            "methodId": "geometricas-telescopicas",
            "badge": "Método 2 · Truco algebraico $S - \\frac{2}{3}S = 5$",
            "title": "Despejar $S$ multiplicando la serie completa por la razón $r = \\frac{2}{3}$",
            "when": "Recrea la idea de la demostración sin necesidad de memorizar la fórmula.",
            "simple": "Si llamas $S$ a la suma y le restas $\\frac{2}{3}S$, todos los términos se cancelan menos el primero ($5$), quedando $\\frac{1}{3}S = 5 \\implies S = 15$.",
            "steps": [
              "Sabiendo que converge ($|r| < 1$), escribimos $S = 5 + \\frac{10}{3} + \\frac{20}{9} + \\dots$ y $\\frac{2}{3}S = \\frac{10}{3} + \\frac{20}{9} + \\dots$",
              "Restando ambas líneas: $\\left(1 - \\frac{2}{3}\\right)S = 5 \\implies \\frac{1}{3}S = 5 \\implies S = 15$."
            ],
            "result": "$15$"
          },
          {
            "methodId": "criterio-razon-raiz",
            "badge": "Método 3 · Verificación de convergencia con criterio de la raíz",
            "title": "Comprobar $L = \\lim_{n \\to \\infty} \\sqrt[n]{5(2/3)^n} = \\frac{2}{3} < 1$",
            "when": "Confirma que el criterio de Cauchy reproduce el criterio $|r| < 1$ para series geométricas.",
            "simple": "Como $5^{1/n} \\to 1$, la raíz $n$-ésima tiende a $\\frac{2}{3} < 1$, confirmando convergencia.",
            "steps": [
              "$\\sqrt[n]{5(2/3)^n} = 5^{1/n}\\cdot\\frac{2}{3} \\to 1\\cdot\\frac{2}{3} = \\frac{2}{3} < 1$.",
              "Converge absolutamente y su suma es $15$."
            ],
            "result": "Converge a $15$"
          }
        ]
      },
      {
        "title": "Ejemplo 2: Serie telescópica mediante fracciones parciales — ∑ 1 / [n(n + 1)]",
        "methodId": "geometricas-telescopicas",
        "problem": "Demuestra que la serie $\\sum_{n=1}^{\\infty} \\frac{1}{n(n + 1)}$ converge y halla su suma exacta.",
        "steps": [
          {
            "title": "Paso 1: Descomponer el término general en fracciones parciales",
            "math": "\\frac{1}{n(n + 1)} = \\frac{1}{n} - \\frac{1}{n + 1}",
            "reason": "Comprobamos: $\\frac{(n+1) - n}{n(n+1)} = \\frac{1}{n(n+1)}$, dejando una diferencia telescópica consecutiva."
          },
          {
            "title": "Paso 2: Escribir la suma parcial S_N y cancelar términos intermedios",
            "math": "S_N = \\left(1 - \\frac{1}{2}\\right) + \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\dots + \\left(\\frac{1}{N} - \\frac{1}{N + 1}\\right) = 1 - \\frac{1}{N + 1}",
            "reason": "Cada término negativo se cancela con el primer término del paréntesis siguiente, sobreviviendo solo el primero y el último."
          },
          {
            "title": "Paso 3: Tomar el límite cuando N → ∞",
            "math": "S = \\lim_{N \\to \\infty} S_N = \\lim_{N \\to \\infty} \\left(1 - \\frac{1}{N + 1}\\right) = 1",
            "reason": "La serie converge y su suma exacta vale $1$."
          }
        ],
        "simple": "Partiendo $\\frac{1}{n(n+1)} = \\frac{1}{n} - \\frac{1}{n+1}$, casi todo se cancela en cadena dejando $S_N = 1 - \\frac{1}{N+1}$, que al ir $N \\to \\infty$ da exactamente $1$.",
        "alternativeMethods": [
          {
            "methodId": "criterio-integral-pseries",
            "badge": "Método 2 · Prueba rápida de convergencia comparando con $\\sum 1/n^2$",
            "title": "Usar $0 < \\frac{1}{n(n+1)} < \\frac{1}{n^2}$ para probar convergencia (sin suma exacta)",
            "when": "Si el problema solo pregunta si converge o diverge, basta una línea.",
            "simple": "Como $n(n+1) > n^2$, cada término es menor que $\\frac{1}{n^2}$, cuya $p$-serie ($p=2$) converge.",
            "steps": [
              "Para todo $n \\ge 1$, $0 < \\frac{1}{n(n+1)} < \\frac{1}{n^2}$.",
              "Como $\\sum_{n=1}^{\\infty} \\frac{1}{n^2}$ converge ($p = 2 > 1$), por comparación directa la serie converge."
            ],
            "result": "Converge (suma exacta $1$)"
          },
          {
            "methodId": "criterio-integral-pseries",
            "badge": "Método 3 · Verificación mediante el Criterio de la Integral",
            "title": "Evaluar $\\int_1^{\\infty} \\frac{dx}{x(x + 1)} = \\ln(2) < \\infty$",
            "when": "Conecta series telescópicas con fracciones parciales e integrales impropias.",
            "simple": "La integral impropia $\\int_1^{\\infty} (\\frac{1}{x} - \\frac{1}{x+1})\\,dx$ da $\\ln 2$ (finito), confirmando convergencia (recuerda que la integral da una cota, no la suma exacta).",
            "steps": [
              "$\\int_1^{\\infty} \\left(\\frac{1}{x} - \\frac{1}{x+1}\\right)\\,dx = \\lim_{t \\to \\infty}\\left[\\ln\\frac{x}{x+1}\\right]_1^t = 0 - \\ln\\left(\\frac{1}{2}\\right) = \\ln 2$.",
              "Al converger la integral, la serie converge (y cumple $\\ln 2 < S = 1 < \\frac{1}{2} + \\ln 2$)."
            ],
            "result": "Converge (suma exacta $1$)"
          }
        ]
      },
      {
        "title": "Ejemplo 3: Criterio de la Razón y de la Raíz — Convergencia de ∑ n² / 3^n",
        "methodId": "criterio-razon-raiz",
        "problem": "Determina si la serie $\\sum_{n=1}^{\\infty} \\frac{n^2}{3^n}$ converge o diverge.",
        "steps": [
          {
            "title": "Paso 1: Formar el cociente de términos consecutivos |a_{n+1} / a_n|",
            "math": "\\left|\\frac{a_{n+1}}{a_n}\\right| = \\frac{(n + 1)^2 / 3^{n+1}}{n^2 / 3^n} = \\frac{(n + 1)^2}{n^2} \\cdot \\frac{3^n}{3^{n+1}} = \\frac{1}{3}\\left(1 + \\frac{1}{n}\\right)^2",
            "reason": "Agrupamos las potencias de $3$ aparte y los polinomios en $n$ aparte para simplificar limpiamente."
          },
          {
            "title": "Paso 2: Calcular el límite L cuando n → ∞",
            "math": "L = \\lim_{n \\to \\infty} \\frac{1}{3}\\left(1 + \\frac{1}{n}\\right)^2 = \\frac{1}{3}(1 + 0)^2 = \\frac{1}{3}",
            "reason": "La razón asintótica entre términos consecutivos se estabiliza en $\\frac{1}{3}$."
          },
          {
            "title": "Paso 3: Concluir usando el Criterio de D'Alembert",
            "math": "L = \\frac{1}{3} < 1 \\implies \\sum_{n=1}^{\\infty} \\frac{n^2}{3^n} \\text{ converge absolutamente}",
            "reason": "Como $L < 1$, la exponencial $3^n$ domina ampliamente a $n^2$ asegurando convergencia rápida."
          }
        ],
        "simple": "Dividimos $a_{n+1}$ entre $a_n$, cancelamos $3^n$ quedando $\\frac{1}{3}(1 + 1/n)^2$, cuyo límite es $\\frac{1}{3} < 1$; por el criterio de la razón, la serie converge absolutamente.",
        "alternativeMethods": [
          {
            "methodId": "criterio-razon-raiz",
            "badge": "Método 2 · Criterio de la Raíz de Cauchy",
            "title": "Calcular $\\lim_{n \\to \\infty} \\sqrt[n]{\\frac{n^2}{3^n}} = \\frac{1}{3} < 1$",
            "when": "Recuerda el límite notable $\\lim_{n \\to \\infty} n^{1/n} = 1$.",
            "simple": "Al sacar raíz $n$-ésima, $3^n$ se vuelve $3$ y $(n^{1/n})^2$ tiende a $1^2 = 1$, dando también $\\frac{1}{3} < 1$.",
            "steps": [
              "$\\sqrt[n]{\\frac{n^2}{3^n}} = \\frac{(n^{1/n})^2}{3}$.",
              "Como $\\lim_{n \\to \\infty} n^{1/n} = 1$, obtenemos $L = \\frac{1^2}{3} = \\frac{1}{3} < 1 \\implies$ converge."
            ],
            "result": "Converge absolutamente ($L = \\frac{1}{3}$)"
          },
          {
            "methodId": "criterio-integral-pseries",
            "badge": "Método 3 · Comparación con serie geométrica $(2/3)^n$",
            "title": "Acotar $n^2 < 2^n$ para todo $n \\ge 5$",
            "when": "Demuestra la convergencia usando solo la jerarquía de infinitos y series geométricas.",
            "simple": "A partir de $n = 5$ se cumple $n^2 < 2^n$, así que nuestra serie queda debajo de la geométrica convergente $\\sum (2/3)^n$.",
            "steps": [
              "Para $n \\ge 5$, $n^2 < 2^n \\implies \\frac{n^2}{3^n} < \\left(\\frac{2}{3}\\right)^n$.",
              "Como $\\sum (2/3)^n$ es geométrica con $r = \\frac{2}{3} < 1$, la serie original converge por comparación directa."
            ],
            "result": "Converge"
          }
        ]
      },
      {
        "title": "Ejemplo 4: Radio e intervalo de convergencia de una serie de potencias (con revisión de extremos)",
        "methodId": "series-potencias-taylor",
        "problem": "Halla el radio de convergencia $R$ y el intervalo exacto de convergencia de la serie de potencias $\\sum_{n=1}^{\\infty} \\frac{(x - 2)^n}{n \\cdot 3^n}$.",
        "steps": [
          {
            "title": "Paso 1: Aplicar el Criterio de la Razón para hallar el radio R",
            "math": "L = \\lim_{n \\to \\infty} \\left|\\frac{(x - 2)^{n+1} / [(n + 1)3^{n+1}]}{(x - 2)^n / [n \\cdot 3^n]}\\right| = \\lim_{n \\to \\infty} \\frac{n}{n + 1}\\cdot\\frac{|x - 2|}{3} = \\frac{|x - 2|}{3}",
            "reason": "Exigiendo $L < 1$ obtenemos $|x - 2| < 3$, luego el centro es $a = 2$, el radio es $R = 3$ y el intervalo abierto interior es $(-1, 5)$."
          },
          {
            "title": "Paso 2: Analizar el extremo derecho x = 5",
            "math": "x = 5: \\quad \\sum_{n=1}^{\\infty} \\frac{(5 - 2)^n}{n \\cdot 3^n} = \\sum_{n=1}^{\\infty} \\frac{3^n}{n \\cdot 3^n} = \\sum_{n=1}^{\\infty} \\frac{1}{n} \\quad (\\text{serie armónica, DIVERGE})",
            "reason": "Al divergir en $x = 5$, este extremo queda **abierto** (paréntesis)."
          },
          {
            "title": "Paso 3: Analizar el extremo izquierdo x = -1 y escribir el intervalo final",
            "math": "x = -1: \\quad \\sum_{n=1}^{\\infty} \\frac{(-3)^n}{n \\cdot 3^n} = \\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n} \\quad (\\text{armónica alternante, CONVERGE por Leibniz}) \\implies I = [-1, 5)",
            "reason": "En $x = -1$ converge condicionalmente, así que lleva **corchete**; el intervalo exacto es $[-1, 5)$."
          }
        ],
        "simple": "Por el criterio de la razón queda $|x - 2| < 3$, así que $R = 3$ alrededor de $2$ (de $-1$ a $5$). Probando los bordes: en $x = 5$ sale la armónica (diverge) y en $x = -1$ la armónica alternante (converge), dando $[-1, 5)$.",
        "alternativeMethods": [
          {
            "methodId": "series-potencias-taylor",
            "badge": "Método 2 · Identificar la función cerrada $-\\ln\\left(1 - \\frac{x - 2}{3}\\right)$",
            "title": "Reconocer la serie de Maclaurin de $-\\ln(1 - u) = \\sum_{n=1}^{\\infty} \\frac{u^n}{n}$",
            "when": "Revela exactamente qué función representa la serie y por qué explota en $x = 5$.",
            "simple": "Con $u = \\frac{x - 2}{3}$, la serie es $-\\ln(1 - u) = -\\ln\\left(\\frac{5 - x}{3}\\right)$, que tiene una asíntota logarítmica justo en $x = 5$ (por eso diverge ahí) y vale $-\\ln(2)$ en $x = -1$.",
            "steps": [
              "Sea $u = \\frac{x - 2}{3}$; entonces $\\sum_{n=1}^{\\infty} \\frac{u^n}{n} = -\\ln(1 - u)$ para $u \\in [-1, 1)$.",
              "Sustituyendo $-1 \\le \\frac{x - 2}{3} < 1 \\iff -3 \\le x - 2 < 3 \\iff x \\in [-1, 5)$."
            ],
            "result": "$R = 3$, intervalo $[-1, 5)$"
          },
          {
            "methodId": "criterio-razon-raiz",
            "badge": "Método 3 · Hallar el radio $R$ con el Criterio de la Raíz",
            "title": "Evaluar $\\lim_{n \\to \\infty} \\sqrt[n]{\\frac{|x - 2|^n}{n\\cdot 3^n}} = \\frac{|x - 2|}{3}$",
            "when": "Alternativa muy rápida aprovechando $\\sqrt[n]{n} \\to 1$.",
            "simple": "Al sacar raíz $n$-ésima solo queda $\\frac{|x - 2|}{3\\sqrt[n]{n}} \\to \\frac{|x - 2|}{3} < 1$, dando inmediatamente $R = 3$.",
            "steps": [
              "$\\lim_{n \\to \\infty} \\frac{|x - 2|}{3\\,n^{1/n}} = \\frac{|x - 2|}{3} < 1 \\implies |x - 2| < 3$ ($R = 3$).",
              "Evaluando $x = -1$ (converge) y $x = 5$ (diverge) se confirma $[-1, 5)$."
            ],
            "result": "$R = 3$, intervalo $[-1, 5)$"
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Afirmar que $\\sum_{n=1}^{\\infty} a_n$ converge solo porque $\\lim_{n \\to \\infty} a_n = 0$ (por ejemplo en $\\sum \\frac{1}{n}$ o $\\sum \\frac{1}{\\sqrt{n}}$).",
        "correct": "La Prueba de Divergencia solo sirve para demostrar **divergencia** cuando $\\lim a_n \\neq 0$. Si $\\lim a_n = 0$, la prueba es inconcluyente y debes aplicar otro criterio.",
        "why": "Muchísimas series con términos que tienden a $0$ (todas las $p$-series con $0 < p \\le 1$) divergen a $+\\infty$.",
        "simple": "$a_n \\to 0$ es solo el boleto de entrada para que una serie PUEDA converger, pero no garantiza que lo haga.",
        "methodId": "geometricas-telescopicas"
      },
      {
        "wrong": "Usar la fórmula geométrica $\\frac{a}{1 - r}$ cuando $|r| \\ge 1$, o tomar el coeficiente $a$ sin fijarse en el índice inicial de la sumatoria (por ejemplo $n = 1$ o $n = 2$).",
        "correct": "Verificar primero $|r| < 1$ y evaluar el **primer término real** sustituyendo el índice inicial de la sumatoria en el numerador.",
        "why": "Si $|r| \\ge 1$, la serie diverge y $\\frac{a}{1-r}$ carece de sentido como suma; si empieza en $n = 1$, falta el término $n = 0$.",
        "simple": "Memoriza la fórmula como $\\frac{\\text{primer término}}{1 - r}$, revisando siempre $|r| < 1$ y en qué $n$ arranca la suma.",
        "methodId": "geometricas-telescopicas"
      },
      {
        "wrong": "Al hallar el intervalo de convergencia de una serie de potencias con $|x - a| < R$, dar siempre $(a - R, a + R)$ sin probar los extremos.",
        "correct": "Sustituir obligatoriamente $x = a - R$ y $x = a + R$ en la serie original para comprobar cada borde por separado.",
        "why": "En los dos extremos el límite de razón/raíz vale exactamente $L = 1$, caso donde el criterio no decide si convergen o divergen.",
        "simple": "El criterio de la razón solo te dice qué pasa ADENTRO del intervalo; los dos bordes siempre se prueban a mano aparte.",
        "methodId": "series-potencias-taylor"
      }
    ],
    "exercises": [
      {
        "id": "calc-3-ex1",
        "level": "basico",
        "statement": "Calcula la suma exacta de la serie geométrica convergente $\\sum_{n=0}^{\\infty} 4\\left(\\frac{1}{3}\\right)^n$.",
        "answer": "6",
        "alternatives": ["6", "6.0"],
        "placeholder": "Ej: 6",
        "hints": [
          "Identifica el primer término $a = 4(1/3)^0 = 4$ y la razón $r = \\frac{1}{3}$.",
          "Como $|r| = \\frac{1}{3} < 1$, la serie converge.",
          "Aplica $S = \\frac{a}{1 - r} = \\frac{4}{1 - 1/3}$."
        ],
        "solutionSteps": [
          "Es una serie geométrica con primer término $a = 4$ y razón $r = \\frac{1}{3}$ ($|r| < 1$).",
          "Su suma exacta es $S = \\frac{4}{1 - 1/3} = \\frac{4}{2/3} = 6$."
        ],
        "reviewTip": "Revisa la división de fracciones: $\\frac{4}{2/3} = 4 \\cdot \\frac{3}{2} = 6$.",
        "whyCorrect": "¡Exacto! La serie geométrica converge exactamente a $6$.",
        "methodId": "geometricas-telescopicas",
        "hintsByMethod": {
          "geometricas-telescopicas": [
            "Identifica $a = 4$ y $r = \\frac{1}{3}$.",
            "Evalúa $S = \\frac{4}{1 - 1/3} = 6$."
          ],
          "series-potencias-taylor": [
            "Usa $\\sum_{n=0}^{\\infty} x^n = \\frac{1}{1 - x}$ en $x = \\frac{1}{3}$ y multiplica por $4$.",
            "Obtienes $4 \\cdot \\frac{1}{2/3} = 6$."
          ]
        }
      },
      {
        "id": "calc-3-ex2",
        "level": "basico",
        "statement": "Halla la suma exacta de la serie telescópica $\\sum_{n=1}^{\\infty} \\frac{1}{n(n + 1)}$.",
        "answer": "1",
        "alternatives": ["1", "1.0"],
        "placeholder": "Ej: 1",
        "hints": [
          "Descompón en fracciones parciales: $\\frac{1}{n(n + 1)} = \\frac{1}{n} - \\frac{1}{n + 1}$.",
          "Simplifica la suma parcial $S_N = 1 - \\frac{1}{N + 1}$.",
          "Calcula $\\lim_{N \\to \\infty} S_N$."
        ],
        "solutionSteps": [
          "Separamos $\\frac{1}{n(n+1)} = \\frac{1}{n} - \\frac{1}{n+1}$, obteniendo la suma parcial $S_N = 1 - \\frac{1}{N + 1}$.",
          "Tomando el límite: $S = \\lim_{N \\to \\infty}\\left(1 - \\frac{1}{N + 1}\\right) = 1$."
        ],
        "reviewTip": "Escribe al menos los primeros tres paréntesis de $S_N$ para comprobar qué términos se cancelan y cuáles sobreviven.",
        "whyCorrect": "¡Muy bien! La cancelación telescópica demuestra que la suma vale exactamente $1$.",
        "methodId": "geometricas-telescopicas",
        "hintsByMethod": {
          "geometricas-telescopicas": [
            "Escribe $\\frac{1}{n(n+1)} = \\frac{1}{n} - \\frac{1}{n+1}$.",
            "Cancela términos intermedios para dejar $S_N = 1 - \\frac{1}{N+1}$.",
            "Toma $N \\to \\infty$ para obtener $1$."
          ],
          "criterio-integral-pseries": [
            "Verifica primero que converge comparando con $\\sum 1/n^2$, y luego evalúa la suma parcial telescópica $S_N = 1 - \\frac{1}{N+1} \\to 1$."
          ]
        }
      },
      {
        "id": "calc-3-ex3",
        "level": "intermedio",
        "statement": "Al aplicar el Criterio de la Razón a la serie $\\sum_{n=1}^{\\infty} \\frac{2^n}{n!}$, ¿cuál es el valor exacto del límite $L = \\lim_{n \\to \\infty} \\left|\\frac{a_{n+1}}{a_n}\\right|$?",
        "answer": "0",
        "alternatives": ["0"],
        "placeholder": "Ej: 0",
        "hints": [
          "Forma el cociente $\\frac{2^{n+1}/(n+1)!}{2^n/n!}$.",
          "Usa $\\frac{2^{n+1}}{2^n} = 2$ y $\\frac{n!}{(n+1)!} = \\frac{1}{n + 1}$.",
          "Calcula $\\lim_{n \\to \\infty} \\frac{2}{n + 1}$."
        ],
        "solutionSteps": [
          "Simplificamos el cociente: $\\frac{a_{n+1}}{a_n} = \\frac{2^{n+1}}{(n+1)!} \\cdot \\frac{n!}{2^n} = \\frac{2}{n + 1}$.",
          "Tomando el límite: $L = \\lim_{n \\to \\infty} \\frac{2}{n + 1} = 0 < 1$ (la serie converge absolutamente, de hecho a $e^2 - 1$)."
        ],
        "reviewTip": "Recuerda que $(n + 1)! = (n + 1)\\cdot n!$, así que el factorial se cancela casi completo.",
        "whyCorrect": "¡Perfecto! El factorial crece más rápido que cualquier exponencial, haciendo $L = 0 < 1$.",
        "methodId": "criterio-razon-raiz",
        "hintsByMethod": {
          "criterio-razon-raiz": [
            "Simplifica $\\frac{2^{n+1}/(n+1)!}{2^n/n!} = \\frac{2}{n + 1}$.",
            "Evalúa $\\lim_{n \\to \\infty} \\frac{2}{n + 1} = 0$."
          ],
          "series-potencias-taylor": [
            "Reconoce que es la serie de Maclaurin de $e^x$ evaluada en $x = 2$ (sin el término $n = 0$), cuyo radio es $R = \\infty$ porque $L = 0$."
          ]
        }
      },
      {
        "id": "calc-3-ex4",
        "level": "intermedio",
        "statement": "Determina el radio de convergencia $R$ de la serie de potencias $\\sum_{n=0}^{\\infty} \\frac{(x - 1)^n}{4^n}$.",
        "answer": "4",
        "alternatives": ["4", "4.0"],
        "placeholder": "Ej: 4",
        "hints": [
          "Aplica el criterio de la razón (o raíz): $\\lim_{n \\to \\infty} \\left|\\frac{(x-1)^{n+1}/4^{n+1}}{(x-1)^n/4^n}\\right| = \\frac{|x - 1|}{4}$.",
          "Exige $\\frac{|x - 1|}{4} < 1$ para convergencia.",
          "Despeja $|x - 1| < R$."
        ],
        "solutionSteps": [
          "Por el criterio de la razón (o reconociendo una serie geométrica de razón $r = \\frac{x - 1}{4}$): $\\frac{|x - 1|}{4} < 1 \\iff |x - 1| < 4$.",
          "Por tanto, el radio de convergencia es $R = 4$ (centrada en $a = 1$, intervalo $(-3, 5)$)."
        ],
        "reviewTip": "El radio $R$ es la distancia desde el centro $a = 1$ hasta cada extremo, es decir $4$ (no el ancho total $8$).",
        "whyCorrect": "¡Exacto! La serie converge para $|x - 1| < 4$, así que su radio de convergencia es $R = 4$.",
        "methodId": "series-potencias-taylor",
        "hintsByMethod": {
          "series-potencias-taylor": [
            "Aplica el criterio de la razón para obtener $\\frac{|x - 1|}{4} < 1$.",
            "Multiplica por $4$: $|x - 1| < 4 \\implies R = 4$."
          ],
          "geometricas-telescopicas": [
            "Reescribe la serie como $\\sum_{n=0}^{\\infty} \\left(\\frac{x - 1}{4}\\right)^n$.",
            "Una geométrica converge sii $|r| < 1 \\iff |x - 1| < 4$, luego $R = 4$."
          ]
        }
      },
      {
        "id": "calc-3-ex5",
        "level": "avanzado",
        "statement": "Calcula la suma exacta de la serie geométrica alternante $\\sum_{n=0}^{\\infty} \\frac{(-1)^n}{3^n}$.",
        "answer": "3/4",
        "alternatives": ["0.75", "3/4"],
        "placeholder": "Ej: 3/4",
        "hints": [
          "Reescribe el término general como $\\left(-\\frac{1}{3}\\right)^n$, con primer término $a = 1$ y razón negativa $r = -\\frac{1}{3}$.",
          "Verifica $|r| = \\frac{1}{3} < 1$ (converge absolutamente).",
          "Sustituye en $S = \\frac{a}{1 - r} = \\frac{1}{1 - (-1/3)}$."
        ],
        "solutionSteps": [
          "La serie equivale a $\\sum_{n=0}^{\\infty} \\left(-\\frac{1}{3}\\right)^n$, con $a = 1$ y $r = -\\frac{1}{3}$.",
          "Evaluando: $S = \\frac{1}{1 - (-1/3)} = \\frac{1}{4/3} = \\frac{3}{4}$."
        ],
        "reviewTip": "Ten cuidado con el doble signo negativo en el denominador: $1 - (-\\frac{1}{3}) = 1 + \\frac{1}{3} = \\frac{4}{3}$.",
        "whyCorrect": "¡Magnífico! Manejas a la perfección las series geométricas con razón negativa: $S = \\frac{3}{4}$.",
        "methodId": "series-alternantes-leibniz",
        "hintsByMethod": {
          "series-alternantes-leibniz": [
            "Nota que es alternante y además geométrica con $r = -\\frac{1}{3}$, así que converge absolutamente.",
            "Usa $S = \\frac{1}{1 - (-1/3)} = \\frac{3}{4}$."
          ],
          "geometricas-telescopicas": [
            "Identifica $a = 1$ y $r = -\\frac{1}{3}$ (como $|r| < 1$, aplica la fórmula geométrica).",
            "Calcula $\\frac{1}{1 + 1/3} = \\frac{3}{4}$."
          ]
        }
      },
      {
        "id": "calc-3-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Calcula la suma exacta $$\\sum_{n=0}^{\\infty} 5\\left(\\frac{1}{2}\\right)^n$$",
        "answer": "10",
        "alternatives": ["10", "10.0"],
        "placeholder": "Ej: 10",
        "whyCorrect": "¡Correcto! Con primer término $a = 5$ y razón $r = \\frac{1}{2}$ ($|r| < 1$), la suma geométrica vale $\\frac{5}{1 - 1/2} = 10$.",
        "reviewTip": "Verifica que $|r| < 1$ y recuerda que dividir entre $\\frac{1}{2}$ equivale a multiplicar por $2$.",
        "hints": [
          "Identifica el primer término ($n = 0$): $a = 5\\left(\\frac{1}{2}\\right)^0 = 5$.",
          "Identifica la razón geométrica $r = \\frac{1}{2}$ y verifica $|r| < 1$.",
          "Aplica $S = \\frac{a}{1 - r} = \\frac{5}{1 - 1/2}$."
        ],
        "solutionSteps": [
          "Reconocemos una serie geométrica con primer término $a = 5$ y razón $r = \\frac{1}{2}$.",
          "Como $|r| = \\frac{1}{2} < 1$, la serie converge.",
          "Aplicamos la fórmula exacta: $S = \\frac{a}{1 - r} = \\frac{5}{1 - \\frac{1}{2}} = \\frac{5}{\\frac{1}{2}} = 10$."
        ],
        "methodId": "geometricas-telescopicas",
        "hintsByMethod": {
          "geometricas-telescopicas": [
            "Determina $a = 5$ (en $n = 0$) y $r = \\frac{1}{2}$.",
            "Comprueba $|r| = \\frac{1}{2} < 1$ para asegurar convergencia.",
            "Calcula $S = \\frac{5}{1 - 1/2} = 10$."
          ],
          "series-potencias-taylor": [
            "Usa la serie $\\sum_{n=0}^{\\infty} x^n = \\frac{1}{1 - x}$ válida para $|x| < 1$.",
            "Sustituye $x = \\frac{1}{2}$ y multiplica por $5$.",
            "Obtienes $5 \\cdot \\frac{1}{1 - 1/2} = 10$."
          ]
        }
      },
      {
        "id": "calc-3-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Calcula el límite $L = \\lim_{n \\to \\infty} \\sqrt[n]{|a_n|}$ del criterio de la raíz para la serie $$\\sum_{n=1}^{\\infty} \\left(\\frac{2n + 3}{5n + 1}\\right)^n$$",
        "answer": "2/5",
        "alternatives": ["2/5", "0.4", "\\frac{2}{5}"],
        "placeholder": "Ej: 2/5",
        "whyCorrect": "¡Excelente! La raíz $n$-ésima cancela el exponente $n$, dejando $\\lim_{n \\to \\infty} \\frac{2n + 3}{5n + 1} = \\frac{2}{5} < 1$ (converge absolutamente).",
        "reviewTip": "Divide numerador y denominador entre $n$ para evaluar el límite al infinito de un cociente lineal.",
        "hints": [
          "Extrae la raíz $n$-ésima de $|a_n|$: $\\sqrt[n]{\\left(\\frac{2n + 3}{5n + 1}\\right)^n} = \\frac{2n + 3}{5n + 1}$.",
          "Divide numerador y denominador entre $n$: $\\frac{2 + 3/n}{5 + 1/n}$.",
          "Toma el límite cuando $n \\to \\infty$ sabiendo que $\\frac{3}{n} \\to 0$ y $\\frac{1}{n} \\to 0$."
        ],
        "solutionSteps": [
          "Aplicamos la raíz $n$-ésima al término general positivo: $\\sqrt[n]{|a_n|} = \\frac{2n + 3}{5n + 1}$.",
          "Dividimos numerador y denominador entre $n$: $L = \\lim_{n \\to \\infty} \\frac{2 + 3/n}{5 + 1/n}$.",
          "Evaluamos el límite: $L = \\frac{2 + 0}{5 + 0} = \\frac{2}{5}$ (como $L < 1$, la serie converge absolutamente)."
        ],
        "methodId": "criterio-razon-raiz",
        "hintsByMethod": {
          "criterio-razon-raiz": [
            "Cancela la potencia $n$ con la raíz $n$-ésima: $\\sqrt[n]{|a_n|} = \\frac{2n + 3}{5n + 1}$.",
            "Evalúa el cociente de coeficientes líderes cuando $n \\to \\infty$.",
            "Obtienes $L = \\frac{2}{5} = 0.4$."
          ],
          "criterio-integral-pseries": [
            "Observa el comportamiento dominante de la base $\\frac{2n + 3}{5n + 1} \\approx \\frac{2}{5}$ para $n$ grande.",
            "Esto indica que los términos decaen como la serie geométrica $\\left(\\frac{2}{5}\\right)^n$.",
            "El límite exacto del criterio de la raíz es $L = \\frac{2}{5}$."
          ]
        }
      },
      {
        "id": "calc-3-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Determina el radio de convergencia $R$ de la serie de potencias $$\\sum_{n=1}^{\\infty} \\frac{(x + 3)^n}{n \\cdot 5^n}$$",
        "answer": "5",
        "alternatives": ["5", "5.0"],
        "placeholder": "Ej: 5",
        "whyCorrect": "¡Impecable! Por el criterio de la razón resulta $\\frac{|x + 3|}{5} < 1 \\iff |x + 3| < 5$, luego el radio de convergencia es $R = 5$.",
        "reviewTip": "No confundas el centro $a = -3$ con el radio $R = 5$; el radio sale de despejar $|x - a| < R$.",
        "hints": [
          "Plantea el criterio de la razón: $L = \\lim_{n \\to \\infty} \\left|\\frac{(x + 3)^{n+1}/[(n+1)5^{n+1}]}{(x + 3)^n/[n \\cdot 5^n]}\\right|$.",
          "Simplifica el cociente: $\\lim_{n \\to \\infty} \\frac{n}{n + 1} \\cdot \\frac{|x + 3|}{5} = \\frac{|x + 3|}{5}$.",
          "Impón la condición de convergencia $L < 1$ para despejar $|x + 3| < R$."
        ],
        "solutionSteps": [
          "Formamos el cociente del criterio de la razón: $\\left|\\frac{a_{n+1}}{a_n}\\right| = \\frac{n}{n + 1} \\cdot \\frac{|x + 3|}{5}$.",
          "Calculamos el límite cuando $n \\to \\infty$: $L = 1 \\cdot \\frac{|x + 3|}{5} = \\frac{|x + 3|}{5}$.",
          "Exigiendo $L < 1$ obtenemos $|x + 3| < 5$, por lo que el radio de convergencia es $R = 5$."
        ],
        "methodId": "series-potencias-taylor",
        "hintsByMethod": {
          "series-potencias-taylor": [
            "Aplica el criterio de la razón con $|x + 3|$ incluido.",
            "Como $\\frac{n}{n + 1} \\to 1$, queda $\\frac{|x + 3|}{5} < 1$.",
            "Despeja $|x + 3| < 5$ para leer el radio $R = 5$."
          ],
          "criterio-razon-raiz": [
            "Usa el criterio de la raíz: $\\sqrt[n]{\\frac{|x + 3|^n}{n \\cdot 5^n}} = \\frac{|x + 3|}{5 \\cdot n^{1/n}}$.",
            "Aplica el límite notable $\\lim_{n \\to \\infty} n^{1/n} = 1$.",
            "De $\\frac{|x + 3|}{5} < 1$ concluyes $R = 5$."
          ]
        }
      },
      {
        "id": "calc-3-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "geometricas-telescopicas",
        "statement": "Calcula la suma exacta de la serie telescópica convergente: $$\\sum_{n=1}^{\\infty} \\frac{2}{n(n + 2)}$$",
        "placeholder": "Ej: 3/2 o 1.5",
        "answer": "3/2",
        "alternatives": [
          "3/2",
          "1.5"
        ],
        "hints": [
          "Descompón el término general en fracciones parciales: $\\dfrac{2}{n(n + 2)} = \\dfrac{1}{n} - \\dfrac{1}{n + 2}$.",
          "Escribe la $N$-ésima suma parcial $S_N$ desarrollando los primeros y últimos términos para ver cuáles sobreviven a la cancelación.",
          "Obtienes $S_N = 1 + \\dfrac{1}{2} - \\dfrac{1}{N + 1} - \\dfrac{1}{N + 2}$ y tomas el límite $N \\to \\infty$."
        ],
        "hintsByMethod": {
          "geometricas-telescopicas": [
            "Descompón $\\frac{2}{n(n + 2)} = \\frac{1}{n} - \\frac{1}{n + 2}$.",
            "En $S_N = \\left(1 - \\frac{1}{3}\\right) + \\left(\\frac{1}{2} - \\frac{1}{4}\\right) + \\left(\\frac{1}{3} - \\frac{1}{5}\\right) + \\dots + \\left(\\frac{1}{N} - \\frac{1}{N+2}\\right)$ se cancelan los términos intermedios.",
            "Queda $S_N = 1 + \\frac{1}{2} - \\frac{1}{N+1} - \\frac{1}{N+2} \\xrightarrow{N \\to \\infty} \\frac{3}{2}$."
          ],
          "criterio-integral-pseries": [
            "Compara primero: $\\frac{2}{n(n+2)} < \\frac{2}{n^2}$ ($p$-serie con $p = 2 > 1$), lo que confirma convergencia.",
            "Para hallar la suma exacta (que el criterio integral no da), usa descomposición telescópica $\\frac{1}{n} - \\frac{1}{n+2}$.",
            "Al tomar $\\lim_{N \\to \\infty} S_N$ sobreviven los dos primeros términos positivos: $1 + \\frac{1}{2} = \\frac{3}{2}$."
          ]
        },
        "solutionSteps": [
          "Descomponemos en fracciones parciales: $\\dfrac{2}{n(n + 2)} = \\dfrac{1}{n} - \\dfrac{1}{n + 2}$ para todo $n \\ge 1$.",
          "Para $N \\ge 2$, la $N$-ésima suma parcial es $S_N = \\sum_{n=1}^{N} \\left(\\dfrac{1}{n} - \\dfrac{1}{n + 2}\\right) = \\sum_{n=1}^{N} \\dfrac{1}{n} - \\sum_{k=3}^{N+2} \\dfrac{1}{k}$.",
          "Al cancelar los términos desde $k = 3$ hasta $k = N$, sobreviven únicamente $S_N = 1 + \\dfrac{1}{2} - \\dfrac{1}{N + 1} - \\dfrac{1}{N + 2}$.",
          "Tomamos el límite cuando $N \\to \\infty$: $\\lim_{N \\to \\infty} S_N = 1 + \\dfrac{1}{2} - 0 - 0 = \\dfrac{3}{2}$. $\\therefore$ La suma exacta es $\\dfrac{3}{2}$. $\\blacksquare$"
        ],
        "whyCorrect": "Al descomponer en $\\frac{1}{n} - \\frac{1}{n+2}$, la suma parcial colapsa a $1 + \\frac{1}{2} - \\frac{1}{N+1} - \\frac{1}{N+2}$, cuyo límite es $\\frac{3}{2}$.",
        "reviewTip": "Cuando los índices de una telescópica difieren en $2$ ($n$ y $n + 2$), sobreviven DOS términos al inicio y DOS al final."
      },
      {
        "id": "calc-3-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "series-potencias-taylor",
        "statement": "Determina el **radio de convergencia** $R$ de la serie de potencias: $$\\sum_{n=1}^{\\infty} \\frac{2^n (x + 1)^n}{n \\cdot 5^n}$$",
        "placeholder": "Ej: 5/2 o 2.5",
        "answer": "5/2",
        "alternatives": [
          "5/2",
          "2.5"
        ],
        "hints": [
          "Aplica el Criterio de la Razón (o de la Raíz) sobre el término general $u_n(x) = \\dfrac{2^n (x + 1)^n}{n \\cdot 5^n}$.",
          "Calcula $L = \\lim_{n \\to \\infty} \\left|\\dfrac{u_{n+1}(x)}{u_n(x)}\\right| = \\dfrac{2}{5}|x + 1|\\lim_{n \\to \\infty} \\dfrac{n}{n + 1}$.",
          "Impón la condición de convergencia absoluta $L < 1$ y despeja $|x + 1| < R$."
        ],
        "hintsByMethod": {
          "series-potencias-taylor": [
            "Identifica el coeficiente $c_n = \\dfrac{2^n}{n \\cdot 5^n}$ y usa $R = \\lim_{n \\to \\infty} \\left|\\dfrac{c_n}{c_{n+1}}\\right|$.",
            "Simplifica $\\dfrac{c_n}{c_{n+1}} = \\dfrac{5}{2} \\cdot \\dfrac{n + 1}{n}$.",
            "Al tomar $n \\to \\infty$, $\\frac{n + 1}{n} \\to 1$, resultando $R = \\frac{5}{2}$."
          ],
          "criterio-razon-raiz": [
            "Por el criterio de la raíz: $\\lim_{n \\to \\infty} \\sqrt[n]{|u_n(x)|} = \\lim_{n \\to \\infty} \\dfrac{2|x + 1|}{5\\sqrt[n]{n}}$.",
            "Usa el límite notable $\\lim_{n \\to \\infty} \\sqrt[n]{n} = 1$, obteniendo $L = \\frac{2}{5}|x + 1|$.",
            "Exige $\\frac{2}{5}|x + 1| < 1 \\iff |x + 1| < \\frac{5}{2}$, luego $R = \\frac{5}{2}$."
          ]
        },
        "solutionSteps": [
          "Para $x \\neq -1$, aplicamos el Criterio de la Razón a $u_n(x) = \\dfrac{2^n (x + 1)^n}{n\\cdot 5^n}$: $\\left|\\dfrac{u_{n+1}(x)}{u_n(x)}\\right| = \\dfrac{2^{n+1}|x + 1|^{n+1}}{(n + 1)5^{n+1}} \\cdot \\dfrac{n\\cdot 5^n}{2^n |x + 1|^n} = \\dfrac{2}{5} \\cdot \\dfrac{n}{n + 1}|x + 1|$.",
          "Tomamos el límite cuando $n \\to \\infty$: $L = \\lim_{n \\to \\infty} \\dfrac{2}{5}\\cdot\\dfrac{n}{n + 1}|x + 1| = \\dfrac{2}{5}|x + 1|$.",
          "La serie converge absolutamente si $L < 1$: $\\dfrac{2}{5}|x + 1| < 1 \\iff |x + 1| < \\dfrac{5}{2}$, y diverge si $|x + 1| > \\dfrac{5}{2}$. $\\therefore$ El radio de convergencia es $R = \\dfrac{5}{2}$. $\\blacksquare$"
        ],
        "whyCorrect": "El criterio de la razón entrega $\\frac{2}{5}|x + 1| < 1 \\iff |x + 1| < \\frac{5}{2}$, de modo que el radio de convergencia es $R = \\frac{5}{2}$.",
        "reviewTip": "El centro $x_0 = -1$ desplaza el intervalo de convergencia, pero NO cambia el radio $R$: recuerda despejar $|x - x_0| < R$."
      }
    ],
    "quiz": [
      {
        "methodId": "criterio-integral-pseries",
        "question": "¿Cuál de las siguientes series numéricas **diverge**?",
        "options": [
          "$\\sum_{n=1}^{\\infty} \\frac{1}{n^2}$",
          "$\\sum_{n=1}^{\\infty} \\frac{1}{\\sqrt{n}}$",
          "$\\sum_{n=0}^{\\infty} \\left(\\frac{3}{4}\\right)^n$",
          "$\\sum_{n=1}^{\\infty} \\frac{1}{n^3}$"
        ],
        "correctIndex": 1,
        "explanation": "$\\sum \\frac{1}{\\sqrt{n}} = \\sum \\frac{1}{n^{1/2}}$ es una $p$-serie con $p = \\frac{1}{2} \\le 1$, por lo que diverge."
      },
      {
        "methodId": "geometricas-telescopicas",
        "question": "Si en una serie $\\sum_{n=1}^{\\infty} a_n$ se cumple $\\lim_{n \\to \\infty} a_n = 0$, ¿qué podemos concluir con certeza?",
        "options": [
          "La serie necesariamente converge",
          "La serie necesariamente diverge",
          "La Prueba de Divergencia no concluye y debemos usar otro criterio",
          "La suma de la serie es igual a $0$"
        ],
        "correctIndex": 2,
        "explanation": "$\\lim a_n = 0$ es condición necesaria pero no suficiente (por ejemplo $\\sum 1/n$ tiene $a_n \\to 0$ pero diverge)."
      },
      {
        "methodId": "criterio-razon-raiz",
        "question": "Al aplicar el Criterio de la Razón de D'Alembert, si $L = \\lim_{n \\to \\infty} \\left|\\frac{a_{n+1}}{a_n}\\right| = 1$, entonces:",
        "options": [
          "La serie converge absolutamente",
          "La serie converge condicionalmente",
          "La serie diverge siempre",
          "El criterio es inconcluyente y debe aplicarse otro método"
        ],
        "correctIndex": 3,
        "explanation": "Tanto $\\sum 1/n$ (divergente) como $\\sum 1/n^2$ (convergente) producen $L = 1$ en el criterio de la razón, por lo que $L = 1$ no decide."
      },
      {
        "methodId": "series-alternantes-leibniz",
        "question": "¿Cómo se clasifica la serie armónica alternante $\\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{n}$?",
        "options": [
          "Divergente",
          "Convergente absolutamente",
          "Convergente condicionalmente",
          "Geométrica con razón $-1$"
        ],
        "correctIndex": 2,
        "explanation": "Converge por el Criterio de Leibniz ($1/n$ decrece a $0$), pero la serie de valores absolutos $\\sum 1/n$ diverge; por tanto es condicionalmente convergente."
      },
      {
        "methodId": "series-potencias-taylor",
        "question": "¿Cuál es el radio de convergencia $R$ de la serie de Maclaurin de $e^x = \\sum_{n=0}^{\\infty} \\frac{x^n}{n!}$?",
        "options": [
          "$R = 0$",
          "$R = 1$",
          "$R = e$",
          "$R = \\infty$"
        ],
        "correctIndex": 3,
        "explanation": "Por el criterio de la razón, $\\lim_{n \\to \\infty} \\frac{|x|}{n + 1} = 0 < 1$ para todo $x \\in \\mathbb{R}$, así que $R = \\infty$."
      }
    ]
  });
})(window.MatInteractiva);
