/* ==========================================================================
   MATETIC - Tema Autónomo: Cálculo diferencial e integral — Ecuaciones Diferenciales de Variables Separables y Modelos de Crecimiento
   Archivo: js/data/topics/calc-2.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('calculo', {
  "id": "calc-2",
  "title": "Ecuaciones Diferenciales de Variables Separables y Modelos de Crecimiento",
  "summary": "Separación de diferenciales g(y)dy = f(x)dx, problemas de valor inicial (PVI) y ley de crecimiento/decaimiento exponencial.",
  "graphPreset": "2*exp(0.5*x)",
  "interactiveGraph": {
    "mode": "general",
    "title": "Curvas Solución de Ecuaciones Diferenciales Ordinarias",
    "description": "Explora la solución exponencial y(x) = 2·e^(0.5x) de la ecuación diferencial dy/dx = 0.5·y con condición inicial y(0) = 2.",
    "fn": "2*exp(0.5*x)",
    "paramA": 0.8,
    "xDomain": [
      -3,
      4
    ],
    "yDomain": [
      -1,
      10
    ],
    "presets": [
      {
        "label": "Crecimiento exponencial: 2·e^(0.5x)",
        "fn": "2*exp(0.5*x)",
        "paramA": 1
      },
      {
        "label": "Decaimiento radiactivo: 5·e^(-0.6x)",
        "fn": "5*exp(-0.6*x)",
        "paramA": 1
      },
      {
        "label": "Parábola cúbica de dy/dx = 3x²: x³ + 1",
        "fn": "x^3 + 1",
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
      "Una **Ecuación Diferencial Ordinaria (EDO)** es una ecuación cuya incógnita no es un número, sino una **función desconocida** $y(x)$ relacionada con sus propias derivadas $\\frac{dy}{dx}, \\frac{d^2y}{dx^2}, \\dots$",
      "Las leyes fundamentales de la física, la biología y la ingeniería se expresan como ecuaciones diferenciales: desde el crecimiento poblacional y la desintegración radiactiva hasta el enfriamiento térmico de Newton y los circuitos eléctricos."
    ],
    "prerequisites": [
      "Notación diferencial de Leibniz $\\frac{dy}{dx}$ y manipulación algebraica para separar variables.",
      "Integración de funciones algebraicas, exponenciales y logarítmicas."
    ],
    "detailedExplanation": [
      "**1. Ecuaciones de Variables Separables:** Una EDO de primer orden $\\frac{dy}{dx} = F(x, y)$ es **separable** si el miembro derecho puede factorizarse como el producto o cociente de una función solo de $x$ y otra solo de $y$: $\\frac{dy}{dx} = \\frac{f(x)}{g(y)}$.",
      "**2. Método de resolución en 3 pasos:**\n- **Paso 1 (Separar):** Pasa todo lo que dependa de $y$ junto a $dy$ en el lado izquierdo, y todo lo que dependa de $x$ junto a $dx$ en el lado derecho: $g(y)\\,dy = f(x)\\,dx$.\n- **Paso 2 (Integrar ambos miembros):** $\\int g(y)\\,dy = \\int f(x)\\,dx + C$.\n- **Paso 3 (Condición inicial):** Si se proporciona un **Problema de Valor Inicial (PVI)** como $y(x_0) = y_0$, sustituye $x_0$ e $y_0$ para hallar el valor exacto de $C$ y despeja $y(x)$."
    ],
    "concepts": [
      {
        "title": "1. Separación de Variables",
        "body": "Dada $\\frac{dy}{dx} = f(x) \\cdot h(y)$: $$\\frac{1}{h(y)}\\,dy = f(x)\\,dx \\implies \\int \\frac{1}{h(y)}\\,dy = \\int f(x)\\,dx + C$$",
        "simple": "El objetivo siempre es poner todas las $y$ juntas con $dy$ a la izquierda y todas las $x$ juntas con $dx$ a la derecha sin que sobre ninguna variable mezclada."
      },
      {
        "title": "2. Modelo Universal de Crecimiento y Decaimiento Exponencial",
        "body": "Cuando la razón de cambio de una cantidad $y(t)$ es directamente proporcional a la cantidad presente: $$\\frac{dy}{dt} = k \\cdot y, \\quad y(0) = y_0 \\implies y(t) = y_0 \\cdot e^{kt}$$ Si $k > 0$ hay crecimiento exponencial; si $k < 0$ hay decaimiento exponencial.",
        "simple": "Cuando la rapidez de crecimiento o pérdida depende directo de cuánta cantidad hay ($dy/dt = ky$), la solución siempre termina siendo una función exponencial $y_0 e^{kt}$."
      }
    ],
    "formulas": [
      {
        "label": "Integración de EDO Separable",
        "expr": "g(y)\\,dy = f(x)\\,dx \\implies \\int g(y)\\,dy = \\int f(x)\\,dx + C",
        "note": "Basta con colocar una sola constante arbitraria C en el lado derecho.",
        "simple": "Separas variables por producto o división en lados opuestos, integras la izquierda respecto a $y$ y la derecha respecto a $x$, y pones una sola constante $+C$."
      }
    ],
    "theorems": [
      {
        "badge": "Método Analítico",
        "title": "Validez de la Separación de Variables en EDO de Primer Orden",
        "hypothesis": "Considérese la ecuación $\\frac{dy}{dx} = f(x)\\,h(y)$ con $f$ y $h$ continuas cerca de $(x_0, y_0)$ y $h(y_0) \\neq 0$.",
        "statement": "Si $G(y)$ es una primitiva de $\\frac{1}{h(y)}$ y $F(x)$ es una primitiva de $f(x)$, toda solución en un entorno de $x_0$ satisface la relación implícita $G(y(x)) = F(x) + C$.",
        "proofSteps": [
          "Como $h(y_0) \\neq 0$ y $h$ es continua, en un entorno de $y_0$ tenemos $h(y) \\neq 0$, luego podemos dividir: $\\frac{1}{h(y(x))}\\frac{dy}{dx} = f(x)$.",
          "Reconociendo la derivada implícita por regla de la cadena, $\\frac{d}{dx}[G(y(x))] = G'(y(x))\\,y'(x) = \\frac{y'(x)}{h(y(x))} = f(x) = F'(x)$.",
          "Como ambas derivadas coinciden en el intervalo, por el teorema de la constante de integración se concluye $G(y(x)) = F(x) + C$, donde $C = G(y_0) - F(x_0)$. $\\blacksquare$"
        ],
        "simple": "Aunque $dy/dx$ no es una fracción común, separar variables funciona con todo rigor gracias a la regla de la cadena al integrar respecto a $x$ usando cambio de variable $u = y(x)$."
      }
    ],
    "simpleIntro": "Una Ecuación Diferencial conecta una función desconocida con su propia tasa de cambio (por ejemplo \"la población crece en proporción al tamaño actual\"). En las ecuaciones separables solo juntas todas las $y$ con $dy$ de un lado y todas las $x$ con $dx$ del otro, e integras cada lado por separado.",
    "simplePrereqs": "Necesitas tener soltura integrando potencias y $\\int \\frac{1}{y}dy = \\ln|y|$, despejando ecuaciones con $e$ y $\\ln$ y sustituyendo valores iniciales.",
    "detailedSimple": [
      "Una EDO es separable cuando puedes factorizar la derecha como algo que solo depende de $x$ multiplicado por algo que solo depende de $y$; si están sumándose ($x + y$), ya NO se pueden separar así.",
      "Paso a paso: 1) Mueve $dy$ y todo lo de $y$ a la izquierda, $dx$ y todo lo de $x$ a la derecha; 2) Integra ambos lados poniendo una sola constante $+C$; 3) Si te dan un punto inicial $(x_0, y_0)$, úsalo para fijar la curva exacta."
    ]
  },
  "methods": [
    {
      "id": "separables-indefinida",
      "badge": "Forma 1 · Separación clásica con +C indefinida",
      "title": "Separar $g(y)dy = f(x)dx$, integrar con $+C$ (o constante $K=\\pm e^C$) y despejar $y$",
      "when": "El procedimiento estándar para cualquier EDO separable $\\frac{dy}{dx} = p(x)q(y)$.",
      "idea": "Junta $y$ con $dy$ y $x$ con $dx$, integra ambos lados poniendo una única constante al lado de $x$, despeja $y$ y halla la constante con la condición inicial.",
      "simple": "Agrupas las $y$ con $dy$ y las $x$ con $dx$; luego integras ambos lados y sustituyes el punto inicial para descubrir la constante.",
      "steps": [
        "Factoriza y separa variables: $\\frac{1}{q(y)}dy = p(x)dx$ (vigilando soluciones constantes si $q(y_0)=0$).",
        "Integra ambos lados con una sola constante $+C$.",
        "Sustituye la condición inicial $(x_0, y_0)$ (incluso ANTES de despejar $y$ si es más cómodo) para obtener el valor numérico."
      ],
      "miniExample": "De $\\frac{dy}{y}=2x\\,dx \\implies \\ln|y|=x^2+C \\implies y = A e^{x^2}$; con $y(0)=3 \\implies A=3$.",
      "moreExamples": [
        {
          "title": "EDO separable con despeje de raíz",
          "problem": "Resuelve $\\frac{dy}{dx} = \\frac{x}{y}$ con $y(0) = 3$.",
          "steps": [
            "Separa e integra: $\\int y\\,dy = \\int x\\,dx \\Rightarrow \\frac{y^2}{2} = \\frac{x^2}{2} + C \\Rightarrow y^2 = x^2 + K$.",
            "Con $y(0) = 3$, $K = 9$, y al ser $y(0) > 0$ se toma la rama positiva $y = \\sqrt{x^2 + 9}$."
          ],
          "result": "$y = \\sqrt{x^2 + 9}$"
        },
        {
          "title": "Separación con función exponencial en $y$",
          "problem": "Resuelve $y' = 2xy$ con $y(0) = 5$.",
          "steps": [
            "Separa $\\frac{dy}{y} = 2x\\,dx \\Rightarrow \\ln|y| = x^2 + C \\Rightarrow y = Ke^{x^2}$.",
            "Evalúa $y(0) = K = 5$."
          ],
          "result": "$y = 5e^{x^2}$"
        }
      ],
      "tags": [
        "calculo",
        "edo",
        "separables"
      ]
    },
    {
      "id": "separables-definida",
      "badge": "Forma 2 · Integrales Definidas Directas (Sin +C)",
      "title": "Integrar ambos lados desde $(x_0, y_0)$ hasta $(x, y)$: $\\int_{y_0}^y g(v)dv = \\int_{x_0}^x f(u)du$",
      "when": "Súper limpia y rápida en Problemas de Valor Inicial (PVI) como $\\frac{dy}{dx}=\\frac{x}{y}$ con $y(0)=4$.",
      "idea": "Si integras simultáneamente usando las condiciones iniciales como límites inferiores de Barrow, la solución particular sale directamente sin crear ninguna constante $C$ ni $A$.",
      "simple": "Poniendo los valores iniciales como límites inferiores de las dos integrales, te saltas por completo inventar y despejar la constante $C$.",
      "steps": [
        "Separa $\\frac{dv}{q(v)} = p(u)\\,du$.",
        "Pon $y_0$ abajo y $y$ arriba en la integral izquierda; $x_0$ abajo y $x$ arriba en la derecha.",
        "Evalúa ambos Barrow y despeja $y$."
      ],
      "miniExample": "Para $\\frac{dy}{dx}=\\frac{x}{y}$ con $y(0)=4$: $\\int_4^y v\\,dv = \\int_0^x u\\,du \\implies \\frac{y^2}{2}-\\frac{16}{2} = \\frac{x^2}{2} \\implies y^2 = x^2+16$.",
      "moreExamples": [
        {
          "title": "PVI directo sin calcular $C$",
          "problem": "Resuelve $\\frac{dy}{dx} = 3x^2 y$ con $y(0) = 2$ usando integrales definidas.",
          "steps": [
            "Integra de $(0, 2)$ a $(x, y)$: $\\int_{2}^{y} \\frac{dv}{v} = \\int_{0}^{x} 3u^2\\,du$.",
            "Resulta $\\ln\\left(\\frac{y}{2}\\right) = x^3 \\Rightarrow y = 2e^{x^3}$."
          ],
          "result": "$y = 2e^{x^3}$"
        },
        {
          "title": "Separable racional con límites iniciales",
          "problem": "Resuelve $\\frac{dy}{dx} = -y^2$ con $y(1) = \\frac{1}{2}$.",
          "steps": [
            "Integra $\\int_{1/2}^{y} -v^{-2}\\,dv = \\int_{1}^{x} du \\Rightarrow \\left[\\frac{1}{v}\\right]_{1/2}^{y} = x - 1$.",
            "Simplifica $\\frac{1}{y} - 2 = x - 1 \\Rightarrow y = \\frac{1}{x + 1}$."
          ],
          "result": "$y = \\frac{1}{x + 1}$"
        }
      ],
      "tags": [
        "calculo",
        "edo",
        "separables",
        "pvi"
      ]
    },
    {
      "id": "modelo-exponencial-directo",
      "badge": "Forma 3 · Atajo para Modelos Exponenciales y' = ky",
      "title": "Reconocimiento inmediato $y(t) = y_0 e^{kt}$",
      "when": "Crecimiento poblacional, interés continuo o desintegración radiactiva $\\frac{dy}{dt} = k\\,y$.",
      "idea": "Si la tasa de cambio es constante por la cantidad presente ($y' = ky$), siempre sabes de antemano que la solución única vale $y(t) = y(0)e^{kt}$.",
      "simple": "Siempre que veas $\\frac{dy}{dt} = k\\cdot y$, ya sabes sin integrar que la fórmula es valor inicial por $e^{kt}$.",
      "steps": [
        "Identifica la constante de proporcionalidad $k$ y la cantidad inicial $y_0$ en $t = 0$.",
        "Escribe directo $y(t) = y_0 e^{kt}$.",
        "Evalúa en el tiempo pedido (o usa $t_{1/2} = \\ln(2)/|k|$ para vida media)."
      ],
      "miniExample": "Si $y'=-0.2y$ y $y(0)=100$: inmediato $y(t) = 100e^{-0.2t}$.",
      "moreExamples": [
        {
          "title": "Crecimiento bacteriano instantáneo",
          "problem": "Un cultivo satisface $P'(t) = 0.25P$ con $P(0) = 400$. Halla $P(4)$.",
          "steps": [
            "Reconoce directamente $P(t) = 400e^{0.25t}$.",
            "Evalúa en $t = 4$: $P(4) = 400e^{1} = 400e \\approx 1087$."
          ],
          "result": "$400e \\approx 1087$"
        },
        {
          "title": "Decaimiento radiactivo por vida media",
          "problem": "Si $N'(t) = -kN$ parte de $N(0) = 80\\text{ g}$ y en $t = 10$ años queda la mitad ($40\\text{ g}$), ¿cuánto queda en $t = 30$ años?",
          "steps": [
            "De $N(t) = 80e^{-kt}$, cada $10$ años la cantidad se multiplica por $\\frac{1}{2}$.",
            "En $30$ años pasan $3$ vidas medias: $80 \\cdot (1/2)^3 = 10\\text{ g}$."
          ],
          "result": "$10\\text{ g}$"
        }
      ],
      "tags": [
        "calculo",
        "edo",
        "exponencial"
      ]
    },
    {
      "id": "verificacion-edo",
      "badge": "Forma 4 · Verificación por Sustitución en la EDO",
      "title": "Comprobar que tu función $y(x)$ cumple la ecuación diferencial y el valor inicial",
      "when": "Para asegurarte 100% de que no fallaste ningún exponente, signo ni constante.",
      "idea": "Calcula la derivada $y'(x)$ de tu respuesta, evalúa el lado derecho de la EDO con tu $y(x)$, verifica que igualan y comprueba $y(x_0) = y_0$.",
      "simple": "Si derivas tu solución final y el resultado coincide exactamente con el cociente o producto de la ecuación original, es matemáticamente imposible que esté mal.",
      "steps": [
        "Evalúa $y(x_0)$ para verificar la condición inicial.",
        "Deriva tu respuesta $y(x)$ para obtener el lado izquierdo $\\frac{dy}{dx}$.",
        "Sustituye $x$ y $y(x)$ en el lado derecho y confirma igualdad idéntica."
      ],
      "miniExample": "Para $y = \\sqrt{x^2+16}$: $y(0)=4$; $y' = \\frac{2x}{2\\sqrt{x^2+16}} = \\frac{x}{\\sqrt{x^2+16}} = \\frac{x}{y}$. ¡Comprobada!",
      "moreExamples": [
        {
          "title": "Comprobar solución en EDO lineal",
          "problem": "Verifica si $y(x) = 3e^{-2x} + 4$ satisface $y' + 2y = 8$ con $y(0) = 7$.",
          "steps": [
            "Deriva: $y' = -6e^{-2x}$; sustituye en la EDO: $(-6e^{-2x}) + 2(3e^{-2x} + 4) = 8$ (cumple).",
            "Comprueba el dato inicial: $y(0) = 3(1) + 4 = 7$ (cumple)."
          ],
          "result": "Solución verificada"
        },
        {
          "title": "Detectar constante incorrecta al sustituir",
          "problem": "Verifica si $y(x) = \\frac{1}{2}x^2 + 3$ cumple $y' = x$ con $y(2) = 6$.",
          "steps": [
            "Derivada: $y' = x$ (sí cumple la EDO).",
            "Valor inicial: $y(2) = 2 + 3 = 5 \\neq 6$; debes ajustar la constante a $+4$."
          ],
          "result": "Corregida: $y(x) = \\frac{1}{2}x^2 + 4$"
        }
      ],
      "tags": [
        "calculo",
        "edo",
        "comprobacion"
      ],
      "solverMethodId": "symbolic-diff"
    },
    {
      "id": "edo-factor-integrante-exactas",
      "badge": "Forma 5 · Factor integrante y exactas",
      "title": "EDO lineales de 1.º orden (factor integrante $\\mu(x)$), exactas y Bernoulli",
      "when": "Cuando la EDO NO es separable pero tiene forma lineal $y' + P(x)y = Q(x)$, diferencial exacta $M\\,dx + N\\,dy = 0$ o Bernoulli $y' + P(x)y = Q(x)y^n$.",
      "idea": "Multiplica la lineal por $\\mu(x) = e^{\\int P(x)\\,dx}$ para convertir el lado izquierdo en una derivada exacta $(\\mu y)' = \\mu Q(x)$ e integra directamente.",
      "simple": "El factor integrante $\\mu(x)$ es un truco mágico que transforma el lado izquierdo en la regla del producto al revés: integras ambos lados y despejas $y$.",
      "steps": [
        "Lleva la ecuación a forma estándar $y' + P(x)y = Q(x)$ (si es Bernoulli divide entre $y^n$ y haz $v = y^{1-n}$).",
        "Calcula el factor integrante $\\mu(x) = e^{\\int P(x)\\,dx}$.",
        "Reescribe $\\frac{d}{dx}[\\mu(x)y] = \\mu(x)Q(x)$, integra respecto a $x$ y despeja $y$."
      ],
      "miniExample": "$y' + 2y = 6$: $\\mu(x) = e^{2x} \\implies (e^{2x}y)' = 6e^{2x} \\implies e^{2x}y = 3e^{2x} + C \\implies y = 3 + Ce^{-2x}$.",
      "moreExamples": [
        {
          "title": "EDO lineal con coeficiente variable",
          "problem": "Resuelve $y' + \\frac{1}{x}y = 3x$ para $x > 0$.",
          "steps": [
            "$P(x) = \\frac{1}{x} \\implies \\mu(x) = e^{\\ln x} = x$.",
            "Multiplicamos: $(xy)' = 3x^2 \\implies xy = x^3 + C \\implies y = x^2 + \\frac{C}{x}$."
          ],
          "result": "$y = x^2 + \\dfrac{C}{x}$"
        },
        {
          "title": "Verificación y resolución de EDO exacta",
          "problem": "Resuelve $(2xy + 3)\\,dx + (x^2 - 1)\\,dy = 0$.",
          "steps": [
            "Comprobamos exactitud: $M_y = 2x = N_x$ (¡es exacta!).",
            "Integramos $M$ en $x$: $\\Phi(x,y) = x^2y + 3x + g(y)$; imponemos $\\Phi_y = x^2 + g'(y) = x^2 - 1 \\implies g(y) = -y$."
          ],
          "result": "$x^2y + 3x - y = C$"
        }
      ],
      "tags": [
        "calculo",
        "edo",
        "factor-integrante",
        "exactas"
      ]
    },
    {
      "id": "campos-pendientes-euler",
      "badge": "Forma 6 · Campos de pendientes y Euler",
      "title": "Campos de pendientes y método numérico de Euler ($y_{n+1} = y_n + h\\,f(x_n, y_n)$)",
      "when": "Cuando una EDO $y' = f(x, y)$ no tiene solución analítica elemental o quieres visualizar y aproximar su trayectoria.",
      "idea": "En cada punto $(x_n, y_n)$ la EDO da la pendiente exacta de la curva solución; el método de Euler avanza pasos pequeños $h$ a lo largo de la recta tangente.",
      "simple": "Como si caminaras siguiendo flechas de dirección: en cada paso miras la pendiente que marca la EDO y das un pasito recto de ancho $h$.",
      "steps": [
        "Parte de la condición inicial $(x_0, y_0)$ y elige el tamaño de paso $h$.",
        "Evalúa la pendiente $m_n = f(x_n, y_n)$.",
        "Actualiza $y_{n+1} = y_n + h \\cdot m_n$ y $x_{n+1} = x_n + h$, repitiendo hasta alcanzar el punto objetivo."
      ],
      "miniExample": "Para $y' = x + y$, $y(0) = 1$, $h = 0.5$: $y_1 = 1 + 0.5(0 + 1) = 1.5$; $y_2 = 1.5 + 0.5(0.5 + 1.5) = 2.5$.",
      "moreExamples": [
        {
          "title": "Dos pasos de Euler en $y' = y$",
          "problem": "Aproxima $y(1)$ para $y' = y$ con $y(0) = 1$ usando $h = 0.5$.",
          "steps": [
            "Paso 1 ($x_0 = 0, y_0 = 1$): $y_1 = 1 + 0.5(1) = 1.5$ en $x_1 = 0.5$.",
            "Paso 2 ($x_1 = 0.5, y_1 = 1.5$): $y_2 = 1.5 + 0.5(1.5) = 2.25$ en $x_2 = 1$."
          ],
          "result": "$y(1) \\approx 2.25$ (valor exacto $e \\approx 2.718$)"
        },
        {
          "title": "Isoclinas en campo de pendientes",
          "problem": "Halla dónde las curvas solución de $y' = x - y$ tienen tangente horizontal.",
          "steps": [
            "Tangente horizontal ocurre cuando $y' = 0$, es decir $x - y = 0 \\implies y = x$.",
            "Sobre la recta $y = x$, todas las flechas del campo de pendientes son horizontales."
          ],
          "result": "Sobre la recta $y = x$"
        }
      ],
      "tags": [
        "calculo",
        "edo",
        "euler",
        "campos-pendientes"
      ]
    },
    {
      "id": "edo-segundo-orden-constantes",
      "badge": "Forma 7 · EDO 2.º orden (característica)",
      "title": "EDO lineales de 2.º orden con coeficientes constantes ($ay'' + by' + cy = 0$)",
      "when": "En osciladores armónicos, circuitos RLC, resortes amortiguados y ecuaciones homogéneas de segundo orden.",
      "idea": "Sustituye la propuesta $y = e^{rx}$ para convertir la EDO en una ecuación cuadrática característica $ar^2 + br + c = 0$ y clasifica sus raíces.",
      "simple": "Cambias $y''$ por $r^2$, $y'$ por $r$ y $y$ por $1$. Resuelves esa cuadrática y las raíces te dan al instante la solución exponencial o senoidal.",
      "steps": [
        "Escribe la ecuación característica $ar^2 + br + c = 0$ y halla sus raíces $r_1, r_2$.",
        "Raíces reales distintas: $y = C_1 e^{r_1 x} + C_2 e^{r_2 x}$. Raíz doble $r$: $y = (C_1 + C_2 x)e^{rx}$.",
        "Raíces complejas $\\alpha \\pm \\beta i$: $y = e^{\\alpha x}(C_1\\cos(\\beta x) + C_2\\sin(\\beta x))$."
      ],
      "miniExample": "$y'' - 5y' + 6y = 0 \\Rightarrow r^2 - 5r + 6 = (r - 2)(r - 3) = 0 \\Rightarrow y = C_1 e^{2x} + C_2 e^{3x}$.",
      "moreExamples": [
        {
          "title": "Oscilador armónico simple (raíces imaginarias)",
          "problem": "Resuelve $y'' + 9y = 0$.",
          "steps": [
            "Ecuación característica: $r^2 + 9 = 0 \\implies r = \\pm 3i$ ($\\alpha = 0, \\beta = 3$).",
            "Solución general: $y(x) = C_1\\cos(3x) + C_2\\sin(3x)$."
          ],
          "result": "$y(x) = C_1\\cos(3x) + C_2\\sin(3x)$"
        },
        {
          "title": "Caso de raíz real repetida",
          "problem": "Resuelve $y'' - 4y' + 4y = 0$.",
          "steps": [
            "$r^2 - 4r + 4 = (r - 2)^2 = 0 \\implies r = 2$ (multiplicidad $2$).",
            "Multiplicamos el segundo término por $x$: $y(x) = (C_1 + C_2 x)e^{2x}$."
          ],
          "result": "$y(x) = (C_1 + C_2 x)e^{2x}$"
        }
      ],
      "tags": [
        "calculo",
        "edo",
        "segundo-orden"
      ],
      "solverMethodId": "quadratic"
    }
  ],
  "examples": [
    {
      "title": "Ejemplo Resuelto: Problema de Valor Inicial por separación de variables",
      "problem": "Resuelve el problema de valor inicial: $$\\frac{dy}{dx} = 2xy, \\quad \\text{con } y(0) = 3$$",
      "steps": [
        {
          "title": "Paso 1: Separar las variables y e x con sus respectivos diferenciales",
          "math": "\\frac{1}{y}\\,dy = 2x\\,dx",
          "reason": "Dividimos entre y y multiplicamos por dx."
        },
        {
          "title": "Paso 2: Integrar ambos miembros y despejar y",
          "math": "\\int \\frac{1}{y}\\,dy = \\int 2x\\,dx \\implies \\ln|y| = x^2 + C_1 \\implies y(x) = C\\,e^{x^2}",
          "reason": "Aplicamos la exponencial en ambos lados y llamamos C = e^(C₁)."
        },
        {
          "title": "Paso 3: Aplicar la condición inicial y(0) = 3",
          "math": "y(0) = C\\,e^{0} = 3 \\implies C = 3 \\implies y(x) = 3e^{x^2}",
          "reason": "Sustituimos x = 0 e igualamos a 3 para obtener la solución particular."
        }
      ],
      "graphPayload": {
        "kind": "derivative",
        "expr": "3*exp(x^2)",
        "tangentX": 0.5,
        "showDerivative": true
      },
      "simple": "Pasamos la $y$ a dividir al lado de $dy$ y el $dx$ a multiplicar a $2x$; integrando sale $\\ln|y| = x^2+C$, quitamos el logaritmo elevando a $e$ ($y = Ae^{x^2}$) y usando $y(0)=3$ fijamos $A=3$.",
      "alternativeMethods": [
        {
          "methodId": "separables-definida",
          "badge": "Método 2 · Integrales definidas desde (x₀=0, y₀=3)",
          "title": "Integrar $\\int_3^y \\frac{dv}{v} = \\int_0^x 2u\\,du$ directo sin $+C$",
          "when": "Te ahorra manejar constantes exponenciales $K = \\pm e^C$.",
          "steps": [
            "Como $y(0)=3 > 0$, integra en los límites iniciales: $\\int_3^y \\frac{dv}{v} = \\int_0^x 2u\\,du$.",
            "Izquierda da $\\ln(y) - \\ln(3) = \\ln(y/3)$; derecha da $x^2 - 0 = x^2$.",
            "Aplica $e^{(\\cdot)}$ a ambos lados: $\\frac{y}{3} = e^{x^2} \\implies y(x) = 3e^{x^2}$."
          ],
          "result": "$y(x) = 3e^{x^2}$",
          "simple": "Con límites definidos sale directo $\\ln(y/3) = x^2$, despejando $y = 3e^{x^2}$ sin ningún truco con $e^C$."
        },
        {
          "methodId": "verificacion-edo",
          "badge": "Método 3 · Cambio logarítmico u = ln(y) + Verificación",
          "title": "Linealizar con $u(x) = \\ln y(x)$ y comprobar derivando",
          "when": "Transforma $\\frac{y'}{y} = 2x$ en una antiderivada elemental $\\frac{du}{dx} = 2x$.",
          "steps": [
            "Como $y(0)=3 > 0$, define $u(x) = \\ln y(x)$, cuya derivada por cadena es $u'(x) = \\frac{y'}{y} = 2x$.",
            "Antiderivada directa: $u(x) = x^2 + u(0) = x^2 + \\ln 3 \\implies y(x) = e^{x^2 + \\ln 3} = 3e^{x^2}$.",
            "Comprobación final: $y(0) = 3e^0 = 3$ y $y'(x) = 3(2x)e^{x^2} = 2x\\,y(x)$."
          ],
          "result": "$y(x) = 3e^{x^2}$",
          "simple": "Si llamas $u = \\ln y$, su derivada es $y'/y = 2x$; integras $2x$ directo desde $\\ln 3$ para recuperar $y = 3e^{x^2}$."
        }
      ],
      "methodId": "separables-indefinida"
    },
    {
      "title": "Ejemplo 2: Modelo de decaimiento exponencial radiactivo",
      "problem": "Una muestra pierde masa proporcionalmente a la masa presente según $\\frac{dy}{dt} = -0.2y$, con $y(0) = 100\\text{ g}$. Halla $y(t)$ y la masa restante en $t = 5\\text{ h}$.",
      "steps": [
        {
          "title": "Paso 1: Separar e integrar con y > 0",
          "math": "\\frac{1}{y}\\,dy = -0.2\\,dt \\implies \\ln(y) = -0.2t + C_1 \\implies y(t) = y_0 e^{-0.2t} = 100 e^{-0.2t}",
          "reason": "Al evaluar en t = 0 obtenemos y(0) = C = 100 g."
        },
        {
          "title": "Paso 2: Evaluar en t = 5 h",
          "math": "y(5) = 100 e^{-0.2(5)} = 100 e^{-1} = \\frac{100}{e} \\approx 36.79\\text{ g}",
          "reason": "Transcurridas 5 horas permanece aproximadamente un 36.79 % de la muestra."
        }
      ],
      "simple": "Al tener la ecuación estándar $\\frac{dy}{dt} = -0.2y$, separamos integrando $dy/y$ a $\\ln y$ y $-0.2dt$ a $-0.2t+C$; con $100\\text{ g}$ al inicio queda $y(t) = 100 e^{-0.2t}$, que en $t=5$ baja a $100/e \\approx 36.79\\text{ g}$.",
      "alternativeMethods": [
        {
          "methodId": "modelo-exponencial-directo",
          "badge": "Método 2 · Solución inmediata exponencial + Comprobación",
          "title": "Aplicar directo $y(t) = y_0 e^{kt}$ con $k = -0.2$ y $y_0 = 100$",
          "when": "Reconociendo el modelo clásico de decaimiento exponencial.",
          "steps": [
            "De $\\frac{dy}{dt} = -0.2y$ se lee directamente $k = -0.2$ y $y_0 = 100$.",
            "Fórmula directa: $y(t) = 100 e^{-0.2t}$.",
            "En $t = 5$: exponente $-0.2(5) = -1$, luego $y(5) = 100 e^{-1} \\approx 36.79\\text{ g}$. Comprobación: $y'(t) = 100(-0.2)e^{-0.2t} = -0.2\\,y(t)$."
          ],
          "result": "$y(t) = 100e^{-0.2t}$, $y(5) \\approx 36.79\\text{ g}$",
          "simple": "En $t=5$, $-0.2 \\times 5 = -1$, así que después de 5 horas siempre queda exactamente $1/e \\approx 36.79\\%$ de la muestra."
        },
        {
          "methodId": "modelo-exponencial-directo",
          "badge": "Método 3 · Vida media radiactiva (base 1/2)",
          "title": "Expresar el decaimiento usando $t_{1/2} = \\frac{\\ln 2}{0.2}$",
          "when": "Ideal para pensar intuitivamente en cuántas veces se parte a la mitad la masa.",
          "steps": [
            "Halla la vida media: $t_{1/2} = \\frac{\\ln 2}{0.2} \\approx 3.4657\\text{ h}$.",
            "Reescribe $y(t) = 100\\left(\\frac{1}{2}\\right)^{t / t_{1/2}}$.",
            "En $t = 5\\text{ h}$ han pasado $5 / 3.4657 \\approx 1.4427$ vidas medias, luego $y(5) = 100(0.5)^{1.4427} \\approx 36.79\\text{ g}$."
          ],
          "result": "$y(5) \\approx 36.79\\text{ g}$ ($t_{1/2} \\approx 3.47\\text{ h}$)",
          "simple": "La muestra tarda casi $3.47$ horas en bajar a la mitad ($50\\text{ g}$); como pasan $5$ horas (casi vida media y media), baja a unos $36.79\\text{ g}$."
        }
      ],
      "methodId": "separables-indefinida"
    },
    {
      "title": "Ejemplo 3: EDO separable no lineal y solución explícita positiva",
      "problem": "Resuelve $\\frac{dy}{dx} = \\frac{x}{y}$ ($y > 0$) con condición inicial $y(0) = 4$, y evalúa $y(3)$.",
      "steps": [
        {
          "title": "Paso 1: Separar variables e integrar ambos lados",
          "math": "y\\,dy = x\\,dx \\implies \\frac{y^2}{2} = \\frac{x^2}{2} + C_1 \\implies y^2 = x^2 + C",
          "reason": "Multiplicamos toda la igualdad por 2 absorbiendo 2C₁ en una constante C."
        },
        {
          "title": "Paso 2: Determinar C, despejar la rama positiva y evaluar y(3)",
          "math": "4^2 = 0^2 + C \\implies C = 16 \\implies y(x) = \\sqrt{x^2 + 16} \\implies y(3) = \\sqrt{9 + 16} = \\sqrt{25} = 5",
          "reason": "Seleccionamos la raíz cuadrada positiva porque y(0) = 4 > 0."
        }
      ],
      "graphPayload": {
        "kind": "function",
        "expr": "sqrt(x^2 + 16)",
        "tangentX": 3
      },
      "simple": "Mandamos $y$ multiplicando al lado de $dy$ y $dx$ al de $x$: integramos a $\\frac{y^2}{2} = \\frac{x^2}{2} + C_1$, multiplicamos por $2$, encontramos $C=16$ con $y(0)=4$ y sacamos la raíz positiva dando una hipérbola $y = \\sqrt{x^2+16}$, que en $x=3$ vale $5$.",
      "alternativeMethods": [
        {
          "methodId": "separables-definida",
          "badge": "Método 2 · Definida directa desde y(0) = 4 y verificación geométrica",
          "title": "Integrar $\\int_4^y v\\,dv = \\int_0^x u\\,du$ y comprobar la hipérbola",
          "when": "Evita renombrar $2C_1$ a $C$ y confirma que $y^2 - x^2 = 16$.",
          "steps": [
            "$\\int_4^y v\\,dv = \\int_0^x u\\,du \\implies \\frac{y^2 - 16}{2} = \\frac{x^2}{2}$.",
            "Multiplica por $2$: $y^2 = x^2 + 16$. Como $y(0) = 4 > 0$, toma raíz positiva: $y(x) = \\sqrt{x^2+16}$.",
            "En $x = 3$ sale la terna pitagórica $3$-$4$-$5$: $\\sqrt{3^2+4^2} = 5$. Comprueba derivando implícitamente $y^2-x^2=16 \\implies 2yy'-2x=0 \\implies y'=x/y$."
          ],
          "result": "$y(x) = \\sqrt{x^2 + 16}$, $y(3) = 5$",
          "simple": "Separar $y\\,dy = x\\,dx$ desde el punto $(0, 4)$ genera directo $y^2 - x^2 = 16$; en $x=3$ obtienes la hipotenusa del triángulo $3$-$4$-$5$, igual a $5$."
        },
        {
          "methodId": "separables-definida",
          "badge": "Método 3 · Diferencial exacta d(y² − x²) = 0",
          "title": "Reunir ambos términos en una sola diferencial total exacta",
          "when": "Truco elegante que conecta ecuaciones separables con ecuaciones exactas.",
          "steps": [
            "De $y\\,dy - x\\,dx = 0$, multiplica por $2$: $2y\\,dy - 2x\\,dx = 0$.",
            "Reconoce la diferencial exacta: $d(y^2 - x^2) = 0 \\implies y^2 - x^2 = K$.",
            "Con $y(0) = 4$: $K = 4^2 - 0^2 = 16$, luego en $x=3$ resulta $y^2 = 16 + 9 = 25 \\implies y(3) = 5$."
          ],
          "result": "$y(x) = \\sqrt{x^2 + 16}$, $y(3) = 5$",
          "simple": "Multiplicando por $2$ ves que $2y\\,dy - 2x\\,dx$ es la derivada total de $(y^2 - x^2)$, así que $y^2 - x^2$ se mantiene constante igual a $16$ en toda la curva."
        }
      ],
      "methodId": "separables-indefinida"
    }
  ],
  "commonMistakes": [
    {
      "wrong": "Integrar respecto a $x$ una expresión que todavía contiene la variable $y$ sin haber separado primero las variables.",
      "correct": "Antes de escribir el signo $\\int$, asegúrate de que el lado izquierdo solo tenga la variable $y$ con $dy$ y el lado derecho solo la variable $x$ con $dx$.",
      "why": "Como $y$ depende de $x$, no puede tratarse como una constante dentro de una integral respecto a $x$.",
      "simple": "Antes de escribir el signo integral en el lado izquierdo o derecho, revisa que no haya quedado colada una $y$ con el $dx$ ni una $x$ con el $dy$.",
      "methodId": "separables-indefinida"
    }
  ],
  "exercises": [
    {
      "id": "calc-2-ex1",
      "level": "basico",
      "statement": "Resuelve el problema de valor inicial $\\frac{dy}{dx} = 4x - 1$ con la condición $y(0) = 5$. Escribe la función solución $y(x)$.",
      "answer": "2*x^2 - x + 5",
      "alternatives": [
        "2x^2-x+5",
        "2*x^2-x+5"
      ],
      "placeholder": "Ej: 2x^2 - x + 5",
      "hints": [
        "Integra ambos miembros: $y(x) = \\int (4x - 1)\\,dx = 2x^2 - x + C$.",
        "Evalúa la condición inicial $y(0) = 5$ para obtener $C = 5$."
      ],
      "solutionSteps": [
        "$dy = (4x - 1)\\,dx \\implies y(x) = 2x^2 - x + C$.",
        "Como $y(0) = 5 \\implies C = 5$, luego $y(x) = 2x^2 - x + 5$."
      ],
      "reviewTip": "Integra $4x - 1$ para obtener $2x^2 - x + C$ y sustituye $y(0) = 5$.",
      "whyCorrect": "¡Correcto! Su derivada es $4x - 1$ y en $x = 0$ toma el valor $5$.",
      "methodId": "verificacion-edo",
      "hintsByMethod": {
        "verificacion-edo": [
          "Integra ambos miembros: $y(x) = \\int (4x - 1)\\,dx = 2x^2 - x + C$.",
          "Evalúa la condición inicial $y(0) = 5$ para obtener $C = 5$."
        ],
        "separables-indefinida": [
          "Usando el enfoque **Separar $g(y)dy = f(x)dx$, integrar con $+C$ (o constante $K=\\pm e^C$) y despejar $y$**: Factoriza y separa variables: $\\frac{1}{q(y)}dy = p(x)dx$ (vigilando soluciones constantes si $q(y_0)=0$).",
          "Evalúa la condición inicial $y(0) = 5$ para obtener $C = 5$."
        ],
        "edo-segundo-orden-constantes": [
          "Enfoque alternativo (**EDO 2.º orden (característica)**): Escribe la ecuación característica $ar^2 + br + c = 0$ y halla sus raíces $r_1, r_2$.",
          "Evalúa la condición inicial $y(0) = 5$ para obtener $C = 5$."
        ]
      }
    },
    {
      "id": "calc-2-ex2",
      "level": "intermedio",
      "statement": "Resuelve la ecuación diferencial separable $\\frac{dy}{dx} = 3y$ con condición inicial $y(0) = 4$. Escribe la función solución $y(x)$.",
      "answer": "4*exp(3*x)",
      "alternatives": [
        "4*e^(3x)",
        "4*e^(3*x)",
        "4e^(3x)",
        "4*exp(3x)"
      ],
      "placeholder": "Ej: 4*e^(3x)",
      "hints": [
        "Es el modelo exponencial $\\frac{dy}{dx} = k\\,y$ con $k = 3$ e $y_0 = 4$.",
        "Su solución general es $y(x) = C\\,e^{3x}$.",
        "Sustituye $y(0) = 4$ para hallar $C$."
      ],
      "solutionSteps": [
        "Separando variables: $\\frac{dy}{y} = 3\\,dx \\implies \\ln|y| = 3x + C_1 \\implies y = C\\,e^{3x}$.",
        "Con $y(0) = 4$, obtenemos $C = 4 \\implies y(x) = 4e^{3x}$."
      ],
      "reviewTip": "Recuerda que la solución de $y' = ky$ con $y(0) = y_0$ es $y(x) = y_0 e^{kx}$.",
      "whyCorrect": "¡Excelente! Comprueba que al derivar $4e^{3x}$ se obtiene $12e^{3x} = 3(4e^{3x}) = 3y$.",
      "methodId": "verificacion-edo",
      "hintsByMethod": {
        "verificacion-edo": [
          "Es el modelo exponencial $\\frac{dy}{dx} = k\\,y$ con $k = 3$ e $y_0 = 4$.",
          "Su solución general es $y(x) = C\\,e^{3x}$.",
          "Sustituye $y(0) = 4$ para hallar $C$."
        ],
        "separables-indefinida": [
          "Usando el enfoque **Separar $g(y)dy = f(x)dx$, integrar con $+C$ (o constante $K=\\pm e^C$) y despejar $y$**: Factoriza y separa variables: $\\frac{1}{q(y)}dy = p(x)dx$ (vigilando soluciones constantes si $q(y_0)=0$).",
          "Su solución general es $y(x) = C\\,e^{3x}$.",
          "Sustituye $y(0) = 4$ para hallar $C$."
        ]
      }
    },
    {
      "id": "calc-2-ex3",
      "level": "avanzado",
      "statement": "Dada la ecuación diferencial separable $y\\,\\frac{dy}{dx} = x$ con la condición inicial $y(0) = 3$ (con $y > 0$), calcula el valor numérico exacto de $y(4)$.",
      "answer": "5",
      "alternatives": [
        "5"
      ],
      "placeholder": "Valor numérico de y(4)...",
      "hints": [
        "Separa e integra: $\\int y\\,dy = \\int x\\,dx \\implies \\frac{y^2}{2} = \\frac{x^2}{2} + C$, o bien $y^2 = x^2 + K$.",
        "Usa $y(0) = 3$: $3^2 = 0^2 + K \\implies K = 9$, luego $y^2 = x^2 + 9$.",
        "Sustituye $x = 4$ y toma la raíz positiva."
      ],
      "solutionSteps": [
        "$y\\,dy = x\\,dx \\implies \\frac{y^2}{2} = \\frac{x^2}{2} + C \\implies y^2 = x^2 + K$.",
        "Imponiendo $y(0) = 3$: $9 = 0 + K \\implies y(x) = \\sqrt{x^2 + 9}$.",
        "Evaluando en $x = 4$: $y(4) = \\sqrt{4^2 + 9} = \\sqrt{25} = 5$."
      ],
      "reviewTip": "Al integrar $y\\,dy = x\\,dx$ obtienes $y^2 = x^2 + 9$; evalúa en $x = 4$ y extrae la raíz cuadrada.",
      "whyCorrect": "¡Impecable! Resolviste un problema de valor inicial no lineal separando $y\\,dy = x\\,dx$.",
      "methodId": "verificacion-edo",
      "hintsByMethod": {
        "verificacion-edo": [
          "Separa e integra: $\\int y\\,dy = \\int x\\,dx \\implies \\frac{y^2}{2} = \\frac{x^2}{2} + C$, o bien $y^2 = x^2 + K$.",
          "Usa $y(0) = 3$: $3^2 = 0^2 + K \\implies K = 9$, luego $y^2 = x^2 + 9$.",
          "Sustituye $x = 4$ y toma la raíz positiva."
        ],
        "separables-indefinida": [
          "Usando el enfoque **Separar $g(y)dy = f(x)dx$, integrar con $+C$ (o constante $K=\\pm e^C$) y despejar $y$**: Factoriza y separa variables: $\\frac{1}{q(y)}dy = p(x)dx$ (vigilando soluciones constantes si $q(y_0)=0$).",
          "Usa $y(0) = 3$: $3^2 = 0^2 + K \\implies K = 9$, luego $y^2 = x^2 + 9$.",
          "Sustituye $x = 4$ y toma la raíz positiva."
        ],
        "separables-definida": [
          "Enfoque alternativo (**Integrales Definidas Directas (Sin +C)**): Separa $\\frac{dv}{q(v)} = p(u)\\,du$.",
          "Usa $y(0) = 3$: $3^2 = 0^2 + K \\implies K = 9$, luego $y^2 = x^2 + 9$.",
          "Sustituye $x = 4$ y toma la raíz positiva."
        ]
      }
    },
    {
      "id": "calc-2-ex4",
      "level": "intermedio",
      "statement": "Una colonia celular sigue la EDO $M'(t) = kM(t)$ con $M(0) = 100\\text{ mg}$ y constante $k = \\ln(2)\\text{ h}^{-1}$. Usando su solución $M(t) = 100\\,e^{kt}$, calcula cuántos miligramos habrá a las $t = 4$ horas.",
      "answer": "1600",
      "alternatives": [
        "1600"
      ],
      "placeholder": "Masa en mg...",
      "whyCorrect": "Sustituyendo $k = \\ln(2)$ y $t = 4$: $M(4) = 100\\,e^{4\\ln 2} = 100 \\cdot (e^{\\ln 2})^4 = 100 \\cdot 2^4 = 1600\\text{ mg}$.",
      "reviewTip": "Recuerda la identidad $e^{t \\ln(2)} = 2^t$.",
      "hints": [
        "Escribe $M(4) = 100\\,e^{4 \\ln 2}$.",
        "Aplica la propiedad $e^{4 \\ln 2} = (e^{\\ln 2})^4 = 2^4 = 16$.",
        "Multiplica $100 \\times 16$."
      ],
      "solutionSteps": [
        "$M(4) = 100\\,e^{4\\ln(2)} = 100 \\cdot 2^4 = 100 \\cdot 16 = 1600\\text{ mg}$."
      ],
      "methodId": "separables-indefinida",
      "hintsByMethod": {
        "separables-indefinida": [
          "Escribe $M(4) = 100\\,e^{4 \\ln 2}$.",
          "Aplica la propiedad $e^{4 \\ln 2} = (e^{\\ln 2})^4 = 2^4 = 16$.",
          "Multiplica $100 \\times 16$."
        ],
        "separables-definida": [
          "Usando el enfoque **Integrar ambos lados desde $(x_0, y_0)$ hasta $(x, y)$: $\\int_{y_0}^y g(v)dv = \\int_{x_0}^x f(u)du$**: Separa $\\frac{dv}{q(v)} = p(u)\\,du$.",
          "Aplica la propiedad $e^{4 \\ln 2} = (e^{\\ln 2})^4 = 2^4 = 16$.",
          "Multiplica $100 \\times 16$."
        ],
        "modelo-exponencial-directo": [
          "Enfoque alternativo (**Atajo para Modelos Exponenciales y' = ky**): Identifica la constante de proporcionalidad $k$ y la cantidad inicial $y_0$ en $t = 0$.",
          "Aplica la propiedad $e^{4 \\ln 2} = (e^{\\ln 2})^4 = 2^4 = 16$.",
          "Multiplica $100 \\times 16$."
        ]
      }
    },
    {
      "id": "calc-2-ex5",
      "level": "avanzado",
      "statement": "Un objeto se enfría siguiendo la solución de la ley de Newton $T(t) = 20 + 60 \\cdot 2^{-t/5}$ ($T$ en $^\\circ\\text{C}$ y $t$ en minutos). ¿Qué temperatura en $^\\circ\\text{C}$ marca el sensor tras $t = 10$ minutos?",
      "answer": "35",
      "alternatives": [
        "35"
      ],
      "placeholder": "Temperatura en °C...",
      "whyCorrect": "En $t = 10$, el exponente es $-10/5 = -2$, por lo que $2^{-2} = \\frac{1}{4}$ y $T(10) = 20 + 60 \\cdot \\frac{1}{4} = 20 + 15 = 35^\\circ\\text{C}$.",
      "reviewTip": "Evalúa primero la potencia negativa $2^{-2} = \\frac{1}{2^2} = \\frac{1}{4}$ antes de multiplicar por $60$.",
      "hints": [
        "Sustituye $t = 10$ en el exponente: $-\\frac{10}{5} = -2$.",
        "Convierte la potencia negativa: $2^{-2} = \\frac{1}{4}$.",
        "Calcula $20 + 60 \\cdot \\frac{1}{4}$."
      ],
      "solutionSteps": [
        "$T(10) = 20 + 60 \\cdot 2^{-10/5} = 20 + 60 \\cdot \\frac{1}{4} = 20 + 15 = 35^\\circ\\text{C}$."
      ],
      "methodId": "separables-indefinida",
      "hintsByMethod": {
        "separables-indefinida": [
          "Sustituye $t = 10$ en el exponente: $-\\frac{10}{5} = -2$.",
          "Convierte la potencia negativa: $2^{-2} = \\frac{1}{4}$.",
          "Calcula $20 + 60 \\cdot \\frac{1}{4}$."
        ],
        "separables-definida": [
          "Usando el enfoque **Integrar ambos lados desde $(x_0, y_0)$ hasta $(x, y)$: $\\int_{y_0}^y g(v)dv = \\int_{x_0}^x f(u)du$**: Separa $\\frac{dv}{q(v)} = p(u)\\,du$.",
          "Convierte la potencia negativa: $2^{-2} = \\frac{1}{4}$.",
          "Calcula $20 + 60 \\cdot \\frac{1}{4}$."
        ],
        "verificacion-edo": [
          "Enfoque alternativo (**Verificación por Sustitución en la EDO**): Evalúa $y(x_0)$ para verificar la condición inicial.",
          "Convierte la potencia negativa: $2^{-2} = \\frac{1}{4}$.",
          "Calcula $20 + 60 \\cdot \\frac{1}{4}$."
        ]
      }
    },
    {
      "id": "calc-2-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Resuelve el problema de valor inicial $$\\frac{dy}{dx} = -2y, \\qquad y(0) = 5$$ Escribe la función solución $y(x)$.",
      "answer": "5*exp(-2*x)",
      "alternatives": ["5*exp(-2*x)", "5*e^(-2*x)", "5*e^(-2x)", "5e^(-2x)"],
      "placeholder": "Ej: 5*e^(-2x)",
      "whyCorrect": "¡Correcto! La solución de $y' = ky$ con $y(0) = y_0$ es $y(x) = y_0 e^{kx} = 5e^{-2x}$.",
      "reviewTip": "Verifica derivando tu respuesta: $\\frac{d}{dx}(5e^{-2x}) = -10e^{-2x} = -2y$ y $y(0) = 5$.",
      "hints": [
        "Reconoce la ecuación exponencial $\\frac{dy}{dx} = ky$ con $k = -2$.",
        "Escribe la familia general $y(x) = C e^{-2x}$.",
        "Sustituye $y(0) = 5$ para obtener $C = 5$."
      ],
      "solutionSteps": [
        "Separamos variables: $\\frac{1}{y}\\,dy = -2\\,dx$.",
        "Integramos ambos miembros: $\\ln|y| = -2x + C_1 \\implies y(x) = C e^{-2x}$.",
        "Aplicamos la condición inicial $y(0) = C e^0 = 5 \\implies C = 5$, resultando $y(x) = 5e^{-2x}$."
      ],
      "methodId": "modelo-exponencial-directo",
      "hintsByMethod": {
        "modelo-exponencial-directo": [
          "Identifica $k = -2$ e $y_0 = 5$ en $\\frac{dy}{dx} = ky$.",
          "Aplica directamente la fórmula $y(x) = y_0 e^{kx}$.",
          "Escribe $y(x) = 5e^{-2x}$."
        ],
        "separables-indefinida": [
          "Separa variables como $\\frac{dy}{y} = -2\\,dx$.",
          "Integra para obtener $\\ln|y| = -2x + C_1 \\implies y = Ce^{-2x}$.",
          "Impón $y(0) = 5$ para fijar $C = 5$."
        ],
        "verificacion-edo": [
          "Propón $y(x) = Ce^{-2x}$ y comprueba $y'(x) = -2Ce^{-2x} = -2y(x)$.",
          "Evalúa $y(0) = C = 5$.",
          "Confirma que $y(x) = 5e^{-2x}$ satisface la EDO y el valor inicial."
        ]
      }
    },
    {
      "id": "calc-2-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Resuelve el problema de valor inicial separable $$\\frac{dy}{dx} = 3x^2 y, \\qquad y(0) = 2$$ Escribe la función solución $y(x)$.",
      "answer": "2*exp(x^3)",
      "alternatives": ["2*exp(x^3)", "2*e^(x^3)", "2e^(x^3)"],
      "placeholder": "Ej: 2*e^(x^3)",
      "whyCorrect": "¡Exacto! Integrando $\\frac{dy}{y} = 3x^2\\,dx$ desde $(0, 2)$ resulta $\\ln(y/2) = x^3$, es decir $y(x) = 2e^{x^3}$.",
      "reviewTip": "Al despejar $y$ de $\\ln(y/2) = x^3$, aplica la exponencial a ambos lados para obtener $y/2 = e^{x^3}$.",
      "hints": [
        "Separa variables: $\\frac{1}{y}\\,dy = 3x^2\\,dx$.",
        "Integra con límites definidos desde $(0, 2)$ hasta $(x, y)$: $\\int_{2}^{y} \\frac{dv}{v} = \\int_{0}^{x} 3u^2\\,du$.",
        "Despeja $y$ de $\\ln\\left(\\frac{y}{2}\\right) = x^3$."
      ],
      "solutionSteps": [
        "Separamos variables y planteamos integrales definidas desde $(0, 2)$: $\\int_{2}^{y} \\frac{dv}{v} = \\int_{0}^{x} 3u^2\\,du$.",
        "Evaluamos ambos miembros: $[\\ln v]_{2}^{y} = [u^3]_{0}^{x} \\implies \\ln\\left(\\frac{y}{2}\\right) = x^3$.",
        "Aplicamos la exponencial en ambos lados: $\\frac{y}{2} = e^{x^3} \\implies y(x) = 2e^{x^3}$."
      ],
      "methodId": "separables-definida",
      "hintsByMethod": {
        "separables-definida": [
          "Plantea $\\int_{2}^{y} \\frac{dv}{v} = \\int_{0}^{x} 3u^2\\,du$.",
          "Obtienes $\\ln(y/2) = x^3$.",
          "Aplica $e^{(\\cdot)}$ para despejar $y(x) = 2e^{x^3}$."
        ],
        "separables-indefinida": [
          "Integra $\\int \\frac{dy}{y} = \\int 3x^2\\,dx$ para obtener $\\ln|y| = x^3 + C_1$.",
          "Despeja $y(x) = Ce^{x^3}$.",
          "Usa $y(0) = 2$ para hallar $C = 2$."
        ],
        "verificacion-edo": [
          "Deriva $y(x) = 2e^{x^3}$ por regla de la cadena: $y'(x) = 2(3x^2)e^{x^3} = 3x^2 y$.",
          "Verifica el dato inicial: $y(0) = 2e^0 = 2$.",
          "Ambas condiciones se cumplen idénticamente."
        ]
      }
    },
    {
      "id": "calc-2-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Aplica dos pasos del método de Euler con tamaño de paso $h = 0.5$ para aproximar $y(1)$ en el problema de valor inicial $$\\frac{dy}{dx} = 2x + y, \\qquad y(0) = 2$$",
      "answer": "5",
      "alternatives": ["5", "5.0"],
      "placeholder": "Ej: 5",
      "whyCorrect": "¡Impecable! Con $h = 0.5$: $y_1 = 2 + 0.5(2) = 3$ en $x_1 = 0.5$, y $y_2 = 3 + 0.5(2(0.5) + 3) = 5$ en $x_2 = 1$.",
      "reviewTip": "En el segundo paso recuerda actualizar tanto $x_1 = 0.5$ como $y_1 = 3$ dentro de $f(x_1, y_1) = 2x_1 + y_1$.",
      "hints": [
        "Identifica $f(x, y) = 2x + y$, $(x_0, y_0) = (0, 2)$ y $h = 0.5$.",
        "Paso 1 ($x_1 = 0.5$): $y_1 = y_0 + h\\,f(0, 2) = 2 + 0.5(2) = 3$.",
        "Paso 2 ($x_2 = 1$): $y_2 = y_1 + h\\,f(0.5, 3) = 3 + 0.5(2(0.5) + 3)$."
      ],
      "solutionSteps": [
        "Partimos de $(x_0, y_0) = (0, 2)$ con $f(x, y) = 2x + y$ y paso $h = 0.5$.",
        "Paso 1: $f(0, 2) = 2(0) + 2 = 2 \\implies y_1 = 2 + 0.5(2) = 3$ en $x_1 = 0.5$.",
        "Paso 2: $f(0.5, 3) = 2(0.5) + 3 = 4 \\implies y_2 = 3 + 0.5(4) = 5$ en $x_2 = 1$, por lo que $y(1) \\approx 5$."
      ],
      "methodId": "campos-pendientes-euler",
      "hintsByMethod": {
        "campos-pendientes-euler": [
          "Evalúa la pendiente inicial $m_0 = 2(0) + 2 = 2$ y calcula $y_1 = 2 + 0.5(2) = 3$.",
          "En $(0.5, 3)$, evalúa $m_1 = 2(0.5) + 3 = 4$.",
          "Actualiza $y_2 = 3 + 0.5(4) = 5$."
        ],
        "edo-factor-integrante-exactas": [
          "Aunque la EDO lineal $y' - y = 2x$ tiene solución exacta $y(x) = 4e^x - 2x - 2$ ($y(1) \\approx 6.87$), aquí se pide la aproximación de Euler en $2$ pasos.",
          "Verifica que la aproximación $y_2 = 5$ queda por debajo del valor exacto por ser la curva cóncava hacia arriba.",
          "Confirma los dos pasos: $2 \\to 3 \\to 5$."
        ]
      }
    },
    {
      "id": "calc-2-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "separables-definida",
      "statement": "Resuelve el problema de valor inicial separable (con $y > 0$): $$\\frac{dy}{dx} = 2x y^2, \\qquad y(0) = \\frac{1}{3}$$ y calcula el valor exacto de $y(1)$.",
      "placeholder": "Ej: 1/2 o 0.5",
      "answer": "1/2",
      "alternatives": [
        "1/2",
        "0.5"
      ],
      "hints": [
        "Como $y > 0$, divide entre $y^2$ para separar variables: $y^{-2}\\,dy = 2x\\,dx$.",
        "Integra ambos lados con límites definidos desde $(0, \\frac{1}{3})$ hasta $(1, y(1))$, o indefinidamente obteniendo $-\\dfrac{1}{y} = x^2 + C$.",
        "Con $y(0) = \\frac{1}{3}$ resulta $C = -3$, es decir $y(x) = \\dfrac{1}{3 - x^2}$ (válida en $(-\\sqrt{3}, \\sqrt{3})$); evalúa en $x = 1$."
      ],
      "hintsByMethod": {
        "separables-definida": [
          "Separa e integra de forma definida: $\\int_{1/3}^{y(1)} u^{-2}\\,du = \\int_{0}^{1} 2x\\,dx$.",
          "Evalúa ambos lados: $\\left[-\\frac{1}{u}\\right]_{1/3}^{y(1)} = [x^2]_{0}^{1} \\implies -\\frac{1}{y(1)} + 3 = 1$.",
          "Despeja $\\frac{1}{y(1)} = 2 \\implies y(1) = \\frac{1}{2}$."
        ],
        "separables-indefinida": [
          "Integra $\\int y^{-2}\\,dy = \\int 2x\\,dx \\implies -\\frac{1}{y} = x^2 + C$.",
          "Sustituye $x = 0, y = \\frac{1}{3}$: $-3 = 0 + C \\implies C = -3$, luego $y(x) = \\frac{1}{3 - x^2}$.",
          "Evalúa en $x = 1 \\in (-\\sqrt{3}, \\sqrt{3})$: $y(1) = \\frac{1}{3 - 1} = \\frac{1}{2}$."
        ]
      },
      "solutionSteps": [
        "$\\because y > 0$, separamos variables: $y^{-2}\\,dy = 2x\\,dx$.",
        "Integramos en ambos miembros desde $(0, \\frac{1}{3})$ hasta $(x, y(x))$: $\\int_{1/3}^{y} u^{-2}\\,du = \\int_{0}^{x} 2t\\,dt \\implies -\\dfrac{1}{y} + 3 = x^2$.",
        "Despejamos $y(x) = \\dfrac{1}{3 - x^2}$ (solución única en el intervalo maximal $(-\\sqrt{3}, \\sqrt{3})$).",
        "Evaluamos en $x = 1 \\in (-\\sqrt{3}, \\sqrt{3})$: $y(1) = \\dfrac{1}{3 - 1^2} = \\dfrac{1}{2}$. $\\therefore y(1) = \\dfrac{1}{2}$. $\\blacksquare$"
      ],
      "whyCorrect": "Al separar $y^{-2}\\,dy = 2x\\,dx$ y aplicar $y(0) = \\frac{1}{3}$ resulta $y(x) = \\frac{1}{3 - x^2}$, luego $y(1) = \\frac{1}{2}$.",
      "reviewTip": "Recuerda el signo negativo al integrar $y^{-2}$: $\\int y^{-2}\\,dy = -y^{-1} + C$."
    },
    {
      "id": "calc-2-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "edo-factor-integrante-exactas",
      "statement": "Resuelve el problema de valor inicial lineal de primer orden para $x > 0$: $$x\\frac{dy}{dx} + 2y = 4x^2, \\qquad y(1) = 3$$ y calcula el valor exacto de $y(2)$.",
      "placeholder": "Ej: 9/2 o 4.5",
      "answer": "9/2",
      "alternatives": [
        "9/2",
        "4.5"
      ],
      "hints": [
        "Normaliza primero dividiendo entre $x > 0$ para llevarla a la forma estándar $y' + P(x)y = Q(x)$: $y' + \\dfrac{2}{x}y = 4x$.",
        "Calcula el factor integrante para $x > 0$: $\\mu(x) = \\exp\\!\\left(\\int \\frac{2}{x}\\,dx\\right) = e^{2\\ln x} = x^2$.",
        "Multiplica la ecuación estándar por $x^2$ para obtener $\\frac{d}{dx}(x^2 y) = 4x^3$, integra, determina $C$ con $y(1) = 3$ y evalúa en $x = 2$."
      ],
      "hintsByMethod": {
        "edo-factor-integrante-exactas": [
          "Lleva a forma estándar: $y' + \\frac{2}{x}y = 4x$ ($x > 0$), con factor integrante $\\mu(x) = x^2$.",
          "Multiplica por $x^2$: $(x^2 y)' = 4x^3 \\implies x^2 y = x^4 + C \\implies y(x) = x^2 + \\frac{C}{x^2}$.",
          "Impón $y(1) = 1 + C = 3 \\implies C = 2$; entonces $y(2) = 4 + \\frac{2}{4} = \\frac{9}{2}$."
        ],
        "verificacion-edo": [
          "Multiplica directamente la EDO original por $x$: $x^2 y' + 2xy = 4x^3$, y reconoce el lado izquierdo como la derivada del producto $(x^2 y)'$.",
          "Integra ambos miembros: $x^2 y = x^4 + C$, y usa $(1, 3)$ para fijar $C = 2$.",
          "Verifica que $y(x) = x^2 + \\frac{2}{x^2}$ cumple $xy' + 2y = 4x^2$ y calcula $y(2) = \\frac{9}{2}$."
        ]
      },
      "solutionSteps": [
        "$\\because x > 0$, dividimos entre $x$ para obtener la forma estándar $y' + \\dfrac{2}{x}y = 4x$, con $P(x) = \\dfrac{2}{x}$.",
        "El factor integrante en $(0, +\\infty)$ es $\\mu(x) = \\exp\\!\\left(\\int \\frac{2}{x}\\,dx\\right) = e^{2\\ln|x|} = x^2$ (pues $x > 0$).",
        "Multiplicamos la forma estándar por $x^2$: $x^2 y' + 2xy = 4x^3 \\iff \\dfrac{d}{dx}(x^2 y) = 4x^3 \\implies x^2 y = x^4 + C \\implies y(x) = x^2 + \\dfrac{C}{x^2}$.",
        "Con $y(1) = 3$: $1 + C = 3 \\iff C = 2$. Evaluamos en $x = 2$: $y(2) = 2^2 + \\dfrac{2}{2^2} = 4 + \\dfrac{1}{2} = \\dfrac{9}{2}$. $\\therefore y(2) = \\dfrac{9}{2}$. $\\blacksquare$"
      ],
      "whyCorrect": "Con el factor integrante $\\mu(x) = x^2$ se obtiene $y(x) = x^2 + \\frac{2}{x^2}$, cuyo valor en $x = 2$ es $\\frac{9}{2}$.",
      "reviewTip": "Antes de calcular el factor integrante $\\mu(x) = e^{\\int P(x)\\,dx}$, divide siempre toda la ecuación para que el coeficiente de $y'$ sea $1$."
    }
  ],
  "quiz": [
    {
      "question": "¿Cuál es la forma correctamente separada de la ecuación diferencial $\\frac{dy}{dx} = \\frac{x^2}{y}$?",
      "options": [
        "y dy = x² dx",
        "(1/y) dy = x² dx",
        "y dx = x² dy",
        "dy/dx = x² · y"
      ],
      "correctIndex": 0,
      "explanation": "Multiplicando ambos miembros por $y$ y por $dx$ se obtiene directamente $y\\,dy = x^2\\,dx$.",
      "methodId": "verificacion-edo"
    },
    {
      "methodId": "modelo-exponencial-directo",
      "question": "¿Cuál es la solución del problema de valor inicial $y' = 3y$ con $y(0) = 5$?",
      "options": [
        "$y(t) = 5 + 3t$",
        "$y(t) = 3e^{5t}$",
        "$y(t) = 5e^{3t}$",
        "$y(t) = e^{3t} + 5$"
      ],
      "correctIndex": 2,
      "explanation": "La EDO $y' = ky$ tiene solución directa $y(t) = y_0 e^{kt} = 5e^{3t}$."
    },
    {
      "methodId": "edo-factor-integrante-exactas",
      "question": "¿Cuál es el factor integrante $\\mu(x)$ para la EDO lineal $y' + 4y = e^x$?",
      "options": [
        "$\\mu(x) = e^{x}$",
        "$\\mu(x) = 4x$",
        "$\\mu(x) = e^{-4x}$",
        "$\\mu(x) = e^{4x}$"
      ],
      "correctIndex": 3,
      "explanation": "Con $P(x) = 4$, el factor integrante es $\\mu(x) = e^{\\int 4\\,dx} = e^{4x}$."
    },
    {
      "methodId": "campos-pendientes-euler",
      "question": "Con el método de Euler para $y' = x + y$, $y(0) = 1$ y paso $h = 0.5$, ¿cuánto vale $y_1$ en $x_1 = 0.5$?",
      "options": [
        "$1.5$",
        "$1.25$",
        "$2.0$",
        "$1.75$"
      ],
      "correctIndex": 0,
      "explanation": "$y_1 = y_0 + h\\,f(x_0, y_0) = 1 + 0.5(0 + 1) = 1.5$."
    },
    {
      "methodId": "edo-segundo-orden-constantes",
      "question": "¿Cuál es la solución general de la EDO de 2.º orden $y'' - 5y' + 6y = 0$?",
      "options": [
        "$y = C_1 e^{-2x} + C_2 e^{-3x}$",
        "$y = C_1 e^{2x} + C_2 e^{3x}$",
        "$y = C_1\\cos(2x) + C_2\\sin(3x)$",
        "$y = (C_1 + C_2 x)e^{6x}$"
      ],
      "correctIndex": 1,
      "explanation": "Su ecuación característica es $r^2 - 5r + 6 = (r - 2)(r - 3) = 0$, con raíces reales $r_1 = 2, r_2 = 3$."
    }
  ]
});
})(window.MatInteractiva);
