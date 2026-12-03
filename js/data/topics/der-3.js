/* ==========================================================================
   MATETIC - Tema Autónomo: Derivadas — Derivadas Trigonométricas, Exponenciales, Logarítmicas, Implícita y Rectas Tangente y Normal
   Archivo: js/data/topics/der-3.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('derivadas', {
  "id": "der-3",
  "title": "Derivadas Trigonométricas, Exponenciales, Logarítmicas, Implícita y Rectas Tangente y Normal",
  "summary": "Derivación de funciones trascendentes con regla de la cadena, ecuaciones implícitas F(x,y)=0 y geometría de la recta normal.",
  "graphPreset": "sin(x) + 0.5*cos(2*x)",
  "interactiveGraph": {
    "mode": "derivatives",
    "title": "Geometría Diferencial: Recta Tangente y Recta Normal Ortogonal",
    "description": "Observa en el punto de contacto P(x₀, f(x₀)) la Recta Tangente (pendiente m_t = f'(x₀)) y la Recta Normal perpendicular (línea punteada verde con pendiente m_n = -1/f'(x₀)).",
    "fn": "sin(x) + 0.5*cos(2*x)",
    "x0": 0.6,
    "h": 0.4,
    "xDomain": [
      -4,
      4
    ],
    "yDomain": [
      -3,
      3.5
    ],
    "presets": [
      {
        "label": "Trigonométrica: sen(x) + 0.5·cos(2x)",
        "fn": "sin(x) + 0.5*cos(2*x)",
        "x0": 0.6,
        "h": 0.4
      },
      {
        "label": "Exponencial amortiguada: e^(-0.4x)·cos(2x)",
        "fn": "exp(-0.4*x)*cos(2*x)",
        "x0": 0.5,
        "h": 0.3
      },
      {
        "label": "Logarítmica: ln(x² + 1)",
        "fn": "ln(x^2 + 1)",
        "x0": 1,
        "h": 0.5
      }
    ]
  },
  "demoAnimations": [
    "der-secante-tangente",
    "der-construccion-fprima"
  ],
  "theory": {
    "intro": [
      "Los fenómenos periódicos, el crecimiento exponencial y las escalas logarítmicas requieren dominar las derivadas de las **funciones trascendentes** (trigonométricas, exponenciales y logarítmicas), combinadas siempre con la Regla de la Cadena.",
      "Además, muchas curvas geométricas fundamentales —como la circunferencia $x^2 + y^2 = r^2$, la elipse o el folio de Descartes— no están despejadas en la forma explícita $y = f(x)$. Mediante la **Derivación Implícita** aprenderemos a hallar $\\frac{dy}{dx}$ directamente sin necesidad de despejar $y$, lo que nos permitirá trazar tanto la **recta tangente** como la **recta normal** en cualquier punto de la curva."
    ],
    "prerequisites": [
      "Identidades trigonométricas y valores notables de seno, coseno y tangente en radianes.",
      "Propiedades de los logaritmos ($ln(A \\cdot B) = ln A + ln B$, $ln(A^n) = nln A$) que simplifican enormemente la derivación.",
      "Condición de perpendicularidad entre dos rectas en el plano: dos rectas son ortogonales si sus pendientes cumplen $m_1 \\cdot m_2 = -1$."
    ],
    "detailedExplanation": [
      "**1. Derivadas trigonométricas (en radianes):** Usando el límite fundamental $\\lim_{h \\to 0} \\frac{\\text{sen}(h)}{h} = 1$, se demuestra que $(\\text{sen}(x))' = \\cos(x)$ y $(\\cos(x))' = -\\text{sen}(x)$. Nota un patrón mnemotécnico universal: las tres **co-funciones** (coseno, cotangente y cosecante) llevan siempre **signo negativo** en su derivada.",
      "**2. Derivadas exponenciales y logarítmicas:** La función exponencial natural $f(x) = e^x$ tiene la propiedad única de ser su propia derivada: $(e^x)' = e^x$. Si el exponente es una función $u(x)$, por regla de la cadena $(e^{u})' = e^{u} \\cdot u'$. Por su parte, la derivada del logaritmo natural compuesto es $(\\ln(u(x)))' = \\frac{u'(x)}{u(x)}$, es decir, la derivada del argumento dividida entre el argumento sin derivar.",
      "**3. Procedimiento de Derivación Implícita:** Cuando una ecuación relaciona $x$ e $y$ (por ejemplo, $x^2 + y^3 = 10$), concebimos a $y$ como una función implícita $y(x)$:\n- **Paso 1:** Deriva ambos miembros respecto a $x$. Cada vez que derives un término con $y$, aplica la regla de la cadena multiplicando por $y' = \\frac{dy}{dx}$ (así, $\\frac{d}{dx}(y^3) = 3y^2 \\cdot y'$).\n- **Paso 2:** Agrupa en el lado izquierdo todos los términos que contengan $y'$ y pasa los demás al lado derecho.\n- **Paso 3:** Factoriza $y'$ y despeja $y' = \\frac{dy}{dx}$."
    ],
    "concepts": [
      {
        "title": "1. Formulario Trigonométrico con Regla de la Cadena",
        "body": "Sea $u = u(x)$ una función derivable:\n- $(\\text{sen}(u))' = \\cos(u) \\cdot u'$\n- $(\\cos(u))' = -\\text{sen}(u) \\cdot u'$\n- $(\\tan(u))' = \\sec^2(u) \\cdot u'$\n- $(\\cot(u))' = -\\csc^2(u) \\cdot u'$\n- $(\\sec(u))' = \\sec(u)\\tan(u) \\cdot u'$\n- $(\\csc(u))' = -\\csc(u)\\cot(u) \\cdot u'$",
        "simple": "En cualquier derivada compuesta, el argumento interno (el ángulo, el exponente o lo que está dentro de $\\ln$) se copia idéntico en el paso de afuera y luego multiplica afuera por $u'$."
      },
      {
        "title": "2. Derivadas Exponenciales y Logarítmicas",
        "body": "- **Exponencial natural:** $\\frac{d}{dx}\\left(e^{u(x)}\\right) = e^{u(x)} \\cdot u'(x)$.\n- **Exponencial en base $a > 0$:** $\\frac{d}{dx}\\left(a^{u(x)}\\right) = a^{u(x)} \\cdot \\ln(a) \\cdot u'(x)$.\n- **Logaritmo natural:** $\\frac{d}{dx}[\\ln(u(x))] = \\frac{u'(x)}{u(x)}$.",
        "simple": "En exponencial queda la misma exponencial multiplicada por la derivada de su exponente; en logaritmo queda la derivada del contenido arriba dividida entre el contenido original abajo."
      },
      {
        "title": "3. Derivación Implícita en Ecuaciones F(x, y) = 0",
        "body": "Al derivar respecto a $x$: $\\frac{d}{dx}[g(y)] = g'(y) \\cdot \\frac{dy}{dx}$. Si aparece un producto mixto como $x \\cdot y$, debe aplicarse obligatoriamente la regla del producto: $$\\frac{d}{dx}(x \\cdot y) = (1) \\cdot y + x \\cdot \\frac{dy}{dx}$$",
        "simple": "Cuando $y$ depende ocultamente de $x$, derivar $y^3$ produce $3y^2 \\cdot \\frac{dy}{dx}$; luego juntas todos los términos con $\\frac{dy}{dx}$ de un lado y factorizas para despejarlo."
      },
      {
        "title": "4. Recta Tangente y Recta Normal",
        "body": "En el punto $P(x_0, y_0)$ con pendiente tangente $m_t = f'(x_0) \\neq 0$:\n- **Recta Tangente:** $y - y_0 = m_t(x - x_0)$\n- **Recta Normal (perpendicular a la tangente en $P$):** Tiene pendiente recíproca y de signo opuesto $m_n = -\\frac{1}{m_t} = -\\frac{1}{f'(x_0)}$, por lo que su ecuación es: $$y - y_0 = -\\frac{1}{f'(x_0)}(x - x_0)$$",
        "simple": "La recta normal forma $90^\\circ$ con la tangente en el punto de contacto, así que su pendiente es el recíproco cambiado de signo: $-1/m_t$."
      }
    ],
    "theorems": [
      {
        "badge": "Derivada de Inversa",
        "title": "Derivada de ln(x) mediante Derivación Implícita",
        "hypothesis": "Sea $x > 0$ y $y = \\ln(x)$, función inversa de $e^y = x$ con $(e^y)' = e^y > 0$.",
        "statement": "La función $y = \\ln(x)$ es derivable en $(0, \\infty)$ y cumple $\\frac{d}{dx}(\\ln x) = \\frac{1}{x}$.",
        "proofSteps": [
          "Partimos de la equivalencia definitoria $e^y = x$ para $x > 0$.",
          "Derivamos ambos miembros respecto a $x$ asumiendo la derivabilidad de la función inversa $\\ln$: $\\frac{d}{dx}(e^y) = \\frac{d}{dx}(x)$.",
          "Por la regla de la cadena: $e^y \\cdot \\frac{dy}{dx} = 1$.",
          "Despejando $\\frac{dy}{dx}$ y recordando que $e^y = x$: $\\frac{dy}{dx} = \\frac{1}{e^y} = \\frac{1}{x}$. $\\blacksquare$"
        ],
        "simple": "Si escribes $y = \\ln(x)$ en su forma inversa $e^y = x$ y derivas implícitamente ($e^y \\cdot y' = 1$), descubres por qué $y' = 1/e^y = 1/x$."
      }
    ],
    "formulas": [
      {
        "label": "Exponencial y Logaritmo Compuestos",
        "expr": "(e^{u})' = e^{u} \\cdot u' \\quad ; \\quad (\\ln(u))' = \\frac{u'}{u}",
        "note": "Si tienes ln de un producto, cociente o potencia, expande primero con propiedades de logaritmos antes de derivar.",
        "simple": "Memoriza el patrón visual: $(e^u)' = e^u u'$ conserva la exponencial, mientras $(\\ln u)' = \\frac{u'}{u}$ borra el logaritmo dejando una fracción."
      },
      {
        "label": "Relación entre Pendiente Tangente y Pendiente Normal",
        "expr": "m_t = f'(x_0) \\quad ; \\quad m_n = -\\frac{1}{f'(x_0)} \\quad (m_t \\cdot m_n = -1)",
        "note": "La recta normal indica la dirección perpendicular a la superficie o curva en el punto de contacto.",
        "simple": "Las pendientes tangente y normal siempre cumplen $m_t \\cdot m_n = -1$ (cuando ninguna es cero ni vertical)."
      }
    ],
    "simpleIntro": "Ampliamos nuestras herramientas para derivar ondas ($\\operatorname{sen}, \\cos, \\tan$), crecimientos exponenciales ($e^u, a^u$), logaritmos ($\\ln u$) y curvas dibujadas sin despejar $y$ (como círculos o elipses), además de armar tanto su tangente como su perpendicular normal.",
    "simplePrereqs": "Domina las derivadas trigonométricas básicas en radianes, las de $e^x$ y $\\ln x$, la regla de la cadena y el despeje básico de ecuaciones lineales.",
    "detailedSimple": [
      "Al derivar senos o cosenos, recuerda que todas las funciones que empiezan con \"co-\" (coseno, cotangente, cosecante) sacan un signo menos, y nunca olvides multiplicar por la derivada del ángulo interno.",
      "$e^x$ es su propia derivada, pero si arriba lleva algo más ($e^u$) o si la base no es $e$ ($a^u$), multiplicas por $u'$ (y por $\\ln a$ si aplica). En $\\ln u$ simplemente divides $u'$ entre $u$.",
      "Cuando $x$ e $y$ vienen mezcladas sin despejar $y$, derivas cada término normal pero, cada vez que derivas una $y$, aplicas regla de la cadena multiplicando ese pedazo por $y'$ ($\\frac{dy}{dx}$), y al final la despejas."
    ]
  },
  "methods": [
    {
      "id": "simplificar-log-antes",
      "badge": "Forma 1 · Simplificar logaritmos ANTES de derivar",
      "title": "Expandir $\\ln(A\\cdot B^k / C)$ con leyes de logaritmos antes de aplicar $\\frac{u'}{u}$",
      "when": "Ahorra horas en expresiones como $\\ln\\sqrt{\\frac{x^2+1}{x-3}}$ o derivadas con raíces y cocientes dentro de $\\ln$.",
      "idea": "Un cociente dentro de un $\\ln$ es horrible con regla del cociente, pero expandido como $\\frac{1}{2}\\ln(x^2+1) - \\frac{1}{2}\\ln(x-3)$ se deriva mentalmente.",
      "simple": "Antes de derivar un logaritmo grande, pártele las multiplicaciones, divisiones y potencias usando las leyes de logaritmos; queda facilísimo.",
      "steps": [
        "Aplica $\\ln(AB) = \\ln A + \\ln B$, $\\ln(A/B) = \\ln A - \\ln B$ y $\\ln(A^k) = k\\ln A$.",
        "Deriva cada logaritmo sencillo por separado usando $u'/u$.",
        "Combina el resultado solo si piden fracción única."
      ],
      "miniExample": "Para $\\ln(x^2\\sqrt{x+1}) = 2\\ln x + \\frac{1}{2}\\ln(x+1) \\xrightarrow{d/dx} \\frac{2}{x} + \\frac{1}{2(x+1)}$.",
      "moreExamples": [
        {
          "title": "Logaritmo de un cociente con raíz",
          "problem": "Deriva $f(x) = \\ln\\left(\\frac{\\sqrt{x + 2}}{x^3}\\right)$.",
          "steps": [
            "Expande primero: $f(x) = \\frac{1}{2}\\ln(x + 2) - 3\\ln x$.",
            "Deriva en un paso: $f'(x) = \\frac{1}{2(x + 2)} - \\frac{3}{x}$."
          ],
          "result": "$\\frac{1}{2(x + 2)} - \\frac{3}{x}$"
        },
        {
          "title": "Logaritmo de producto exponencial-trigonométrico",
          "problem": "Deriva $g(x) = \\ln(e^{2x} \\cos x)$.",
          "steps": [
            "Separa con propiedades: $g(x) = \\ln(e^{2x}) + \\ln(\\cos x) = 2x + \\ln(\\cos x)$.",
            "Deriva: $g'(x) = 2 + \\frac{-\\operatorname{sen}x}{\\cos x} = 2 - \\tan x$."
          ],
          "result": "$2 - \\tan x$"
        }
      ],
      "tags": [
        "derivadas",
        "logaritmos",
        "trigonometria"
      ],
      "solverMethodId": "symbolic-diff"
    },
    {
      "id": "derivacion-logaritmica",
      "badge": "Forma 2 · Derivación Logarítmica (para y = uᵛ o productos largos)",
      "title": "Tomar $\\ln$ en ambos lados para derivar $x^x$, $(\\operatorname{sen} x)^x$ o mega-productos",
      "when": "Obligatoria cuando tanto la base como el exponente tienen $x$ (como $y = x^x$).",
      "idea": "Aplicas $\\ln y$, bajas el exponente multiplicando, derivas implícitamente $\\frac{y'}{y}$ y multiplicas por $y$.",
      "simple": "Para cosas raras como $x^x$ donde la $x$ está abajo y arriba a la vez, aplicas $\\ln$ primero para bajar el exponente y derivas normal.",
      "steps": [
        "Toma $\\ln y = \\ln(f(x))$ y usa propiedades para bajar exponentes y separar productos.",
        "Deriva respecto a $x$: izquierda siempre da $\\frac{y'}{y}$; derecha suele ser producto sencillo.",
        "Despeja $y' = y \\cdot [\\dots]$ sustituyendo $y$ por la función original."
      ],
      "miniExample": "$y = x^x \\implies \\ln y = x\\ln x \\implies \\frac{y'}{y} = 1\\cdot\\ln x + x\\cdot\\frac{1}{x} = \\ln x + 1 \\implies y' = x^x(\\ln x + 1)$.",
      "moreExamples": [
        {
          "title": "Base y exponente variables: $y = x^{\\operatorname{sen}x}$",
          "problem": "Halla $y'$ para $y = x^{\\operatorname{sen}x}$ ($x > 0$).",
          "steps": [
            "Toma logaritmo natural: $\\ln y = \\operatorname{sen}x \\cdot \\ln x$.",
            "Deriva: $\\frac{y'}{y} = \\cos x \\ln x + \\frac{\\operatorname{sen}x}{x}$, y multiplica por $y = x^{\\operatorname{sen}x}$."
          ],
          "result": "$x^{\\operatorname{sen}x}\\left(\\cos x \\ln x + \\frac{\\operatorname{sen}x}{x}\\right)$"
        },
        {
          "title": "Exponente polinomial sobre función: $y = (x^2 + 1)^x$",
          "problem": "Deriva $y = (x^2 + 1)^x$.",
          "steps": [
            "$\\ln y = x\\ln(x^2 + 1) \\Rightarrow \\frac{y'}{y} = \\ln(x^2 + 1) + x \\cdot \\frac{2x}{x^2 + 1}$.",
            "Multiplica por $y$: $y' = (x^2 + 1)^x\\left(\\ln(x^2 + 1) + \\frac{2x^2}{x^2 + 1}\\right)$."
          ],
          "result": "$(x^2 + 1)^x\\left(\\ln(x^2 + 1) + \\frac{2x^2}{x^2 + 1}\\right)$"
        }
      ],
      "tags": [
        "derivadas",
        "logaritmica",
        "exponenciales"
      ],
      "solverMethodId": "diff-logarithmic"
    },
    {
      "id": "derivacion-implicita",
      "badge": "Forma 3 · Implícita Clásica vs. Atajo de Parciales (-Fₓ / Fᵧ)",
      "title": "Derivar término a término con $y'$ vs. Fórmula rápida $-F_x / F_y$",
      "when": "Para cualquier curva implícita $F(x, y) = 0$ (como $x^2+y^2=25$ o $xe^y+2y=3x$).",
      "idea": "Además del método paso a paso de derivar cada término y despejar $y'$, puedes confirmar en segundos usando derivadas parciales: $y' = -\\frac{\\partial F / \\partial x}{\\partial F / \\partial y}$.",
      "simple": "Con el atajo $-F_x / F_y$ derivas primero pensando que $y$ es número fijo (arriba con menos) y abajo pensando que $x$ es número fijo, confirmando tu despeje al instante.",
      "steps": [
        "Lleva todo a un lado: $F(x, y) = 0$.",
        "Calcula $F_x$ (derivando tratando $y$ como constante) y $F_y$ (derivando tratando $x$ como constante).",
        "Divide $-F_x / F_y$ (siempre que $F_y \\neq 0$)."
      ],
      "miniExample": "Para $F = x e^y + 2y - 3x = 0$: $F_x = e^y - 3$, $F_y = x e^y + 2 \\implies \\frac{dy}{dx} = -\\frac{e^y-3}{xe^y+2} = \\frac{3-e^y}{xe^y+2}$.",
      "moreExamples": [
        {
          "title": "Derivación implícita con término cruzado $xy$",
          "problem": "Halla $\\frac{dy}{dx}$ en $x^2 + xy + y^2 = 7$.",
          "steps": [
            "Clásica: $2x + (y + xy') + 2yy' = 0 \\Rightarrow y'(x + 2y) = -(2x + y)$.",
            "Con parciales $F = x^2 + xy + y^2 - 7$: $-\\frac{F_x}{F_y} = -\\frac{2x + y}{x + 2y}$."
          ],
          "result": "$-\\frac{2x + y}{x + 2y}$"
        },
        {
          "title": "Pendiente implícita con función trigonométrica",
          "problem": "Halla $y'$ para $\\operatorname{sen}(y) + x^3 = 2y$.",
          "steps": [
            "Define $F(x, y) = \\operatorname{sen}y + x^3 - 2y$; entonces $F_x = 3x^2$ y $F_y = \\cos y - 2$.",
            "Aplica $y' = -\\frac{F_x}{F_y} = \\frac{3x^2}{2 - \\cos y}$."
          ],
          "result": "$\\frac{3x^2}{2 - \\cos y}$"
        }
      ],
      "tags": [
        "derivadas",
        "implicita",
        "parciales"
      ],
      "solverMethodId": "diff-implicit"
    },
    {
      "id": "despeje-vs-implicita",
      "badge": "Forma 4 · Despejar y o usar Geometría vs. Implícita",
      "title": "Comparar despeje explícito ($y=\\sqrt{25-x^2}$), geometría radial y derivación implícita",
      "when": "Cuando la ecuación sí puede despejarse (ej. circunferencias, hipérbolas) o pide solo la pendiente en UN punto numérico.",
      "idea": "En un punto numérico $(x_0, y_0)$, puedes sustituir los números INMEDIATAMENTE después de derivar implícitamente sin perder tiempo despejando algebraicamente $y'$ primero.",
      "simple": "Si solo buscas el número de la pendiente en un punto, mete $(x_0, y_0)$ justo después de derivar; despejar números es mucho más fácil que despejar letras.",
      "steps": [
        "Deriva implícitamente toda la ecuación.",
        "Si solo te piden la pendiente $m_t$ en $(x_0, y_0)$, reemplaza $x = x_0, y = y_0$ antes de despejar $y'$.",
        "En circunferencias, comprueba además geométricamente: la tangente es perpendicular al radio desde el centro."
      ],
      "miniExample": "En $x^2+y^2=25$ $\\implies 2x + 2y\\,y' = 0$; metiendo $(3,4)$ ya queda $6 + 8y'=0 \\implies y' = -3/4$.",
      "moreExamples": [
        {
          "title": "Pendiente en circunferencia por geometría radial",
          "problem": "Halla la pendiente de la tangente a $x^2 + y^2 = 100$ en $(6, 8)$.",
          "steps": [
            "El radio desde $(0, 0)$ a $(6, 8)$ tiene pendiente $m_r = \\frac{8}{6} = \\frac{4}{3}$.",
            "La tangente es perpendicular al radio: $m_t = -\\frac{3}{4}$ (igual que $-\\frac{x}{y}$ por implícita)."
          ],
          "result": "$-\\frac{3}{4}$"
        },
        {
          "title": "Despeje explícito vs. implícita en hipérbola",
          "problem": "Halla $y'$ para $xy = 12$ en $(3, 4)$ por ambas rutas.",
          "steps": [
            "Explícita: $y = 12x^{-1} \\Rightarrow y' = -\\frac{12}{x^2} = -\\frac{12}{9} = -\\frac{4}{3}$.",
            "Implícita: $y + xy' = 0 \\Rightarrow y' = -\\frac{y}{x} = -\\frac{4}{3}$."
          ],
          "result": "$-\\frac{4}{3}$"
        }
      ],
      "tags": [
        "derivadas",
        "implicita",
        "tangente",
        "normal"
      ],
      "solverMethodId": "tangent-normal"
    },
    {
      "id": "derivacion-parametrica-polar",
      "badge": "Forma 5 · Paramétrica y polar",
      "title": "Derivación paramétrica ($\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$) y curvas polares $r(\\theta)$",
      "when": "Cuando la trayectoria viene dada por $(x(t), y(t))$ en función del tiempo $t$, o en coordenadas polares $r = f(\\theta)$.",
      "idea": "Usa la Regla de la Cadena $\\frac{dy}{dx} = \\frac{y'(t)}{x'(t)}$ (y para la segunda derivada $\\frac{d^2y}{dx^2} = \\frac{\\frac{d}{dt}(dy/dx)}{x'(t)}$). En polares parametriza con $x = r\\cos\\theta,\\; y = r\\sin\\theta$.",
      "simple": "Divides la velocidad vertical $y'(t)$ entre la velocidad horizontal $x'(t)$: esa razón es exactamente la pendiente de la tangente.",
      "steps": [
        "Deriva $x'(t)$ y $y'(t)$ respecto al parámetro $t$ (en polares usa $x(\\theta) = r(\\theta)\\cos\\theta$, $y(\\theta) = r(\\theta)\\sin\\theta$).",
        "Calcula la pendiente $\\frac{dy}{dx} = \\frac{y'(t)}{x'(t)}$ (tangente horizontal si $y'=0, x'\\neq 0$; vertical si $x'=0, y'\\neq 0$).",
        "Si requieres concavidad, deriva $\\frac{dy}{dx}$ respecto a $t$ y vuelve a dividir entre $x'(t)$."
      ],
      "miniExample": "Curva $x = t^2, y = t^3 - 3t$: $\\frac{dy}{dx} = \\frac{3t^2 - 3}{2t}$. En $t = 2$, $m_T = \\frac{9}{4}$.",
      "moreExamples": [
        {
          "title": "Segunda derivada paramétrica",
          "problem": "Para $x = t^2,\\; y = t^3$, halla $\\dfrac{d^2y}{dx^2}$ en $t = 1$.",
          "steps": [
            "$\\frac{dy}{dx} = \\frac{3t^2}{2t} = \\frac{3}{2}t$.",
            "$\\frac{d^2y}{dx^2} = \\frac{\\frac{d}{dt}(\\frac{3}{2}t)}{2t} = \\frac{3/2}{2t} = \\frac{3}{4t}$. En $t = 1$ vale $\\frac{3}{4}$."
          ],
          "result": "$\\dfrac{3}{4}$"
        },
        {
          "title": "Pendiente de una curva polar",
          "problem": "Halla $\\dfrac{dy}{dx}$ para la circunferencia polar $r = 2\\cos\\theta$ en $\\theta = \\frac{\\pi}{4}$.",
          "steps": [
            "$x = 2\\cos^2\\theta \\implies x' = -4\\cos\\theta\\sin\\theta = -2\\sin(2\\theta)$; $y = 2\\cos\\theta\\sin\\theta = \\sin(2\\theta) \\implies y' = 2\\cos(2\\theta)$.",
            "En $\\theta = \\frac{\\pi}{4}$: $y' = 2\\cos(\\pi/2) = 0$ y $x' = -2 \\implies m_T = 0$ (tangente horizontal)."
          ],
          "result": "$m_T = 0$"
        }
      ],
      "tags": [
        "derivadas",
        "parametrica",
        "polar"
      ]
    },
    {
      "id": "derivada-funcion-inversa",
      "badge": "Forma 6 · Derivada de la inversa",
      "title": "Teorema de la Derivada de la Función Inversa: $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$",
      "when": "Cuando piden $(f^{-1})'(b)$ pero despejar $f^{-1}(x)$ algebraicamente es imposible o muy tedioso (ej. $f(x) = x^3 + x + 1$).",
      "idea": "Como las gráficas de $f$ y $f^{-1}$ son simétricas respecto a $y = x$, sus pendientes en puntos correspondientes $(x_0, y_0)$ y $(y_0, x_0)$ son recíprocas.",
      "simple": "No hace falta despejar la inversa: solo buscas qué $x_0$ produce $y_0$, calculas $f'(x_0)$ y lo volteas ($1 / f'(x_0)$).",
      "steps": [
        "Halla el único valor $x_0$ tal que $f(x_0) = y_0$ (a menudo por inspección directa).",
        "Deriva la función original $f'(x)$ y evalúala en $x_0$ (verifica $f'(x_0) \\neq 0$).",
        "Aplica $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$."
      ],
      "miniExample": "Para $f(x) = x^3 + x + 1$, hallar $(f^{-1})'(3)$: notamos $f(1) = 3$, $f'(x) = 3x^2 + 1 \\Rightarrow f'(1) = 4 \\Rightarrow (f^{-1})'(3) = \\frac{1}{4}$.",
      "moreExamples": [
        {
          "title": "Inversa con función exponencial",
          "problem": "Si $f(x) = e^x + 2x$, calcula $(f^{-1})'(1)$.",
          "steps": [
            "Vemos que $f(0) = e^0 + 0 = 1$, así que $x_0 = 0$.",
            "Derivamos $f'(x) = e^x + 2 \\implies f'(0) = 3 \\implies (f^{-1})'(1) = \\frac{1}{3}$."
          ],
          "result": "$\\dfrac{1}{3}$"
        },
        {
          "title": "Deducción de $(\\arctan x)'$ por función inversa",
          "problem": "Usa el teorema de la inversa para obtener $\\frac{d}{dx}[\\arctan(x)]$.",
          "steps": [
            "Sea $y = \\arctan x \\iff x = \\tan y$. Entonces $\\frac{dy}{dx} = \\frac{1}{\\sec^2 y}$.",
            "Como $\\sec^2 y = 1 + \\tan^2 y = 1 + x^2$, queda $\\frac{1}{1 + x^2}$."
          ],
          "result": "$\\dfrac{1}{1 + x^2}$"
        }
      ],
      "tags": [
        "derivadas",
        "inversa"
      ]
    },
    {
      "id": "tangente-normal-punto-externo",
      "badge": "Forma 7 · Tangente y normal completa",
      "title": "Recta tangente y normal: casos horizontal, vertical y desde un punto externo",
      "when": "Para hallar la recta tangente y su perpendicular (normal) en cualquier curva explícita o implícita, o trazar tangentes desde un punto fuera de la curva.",
      "idea": "Calcula $m_T = f'(x_0)$ y $m_N = -1/m_T$ (si $m_T=0$, normal $x=x_0$; si $m_T\\to\\infty$, tangente $x=x_0$ y normal $y=y_0$). Desde punto externo $(p, q)$, iguala $f'(a) = \\frac{f(a) - q}{a - p}$.",
      "simple": "La normal siempre es perpendicular a la tangente. Y si el punto está fuera de la curva, llamas $a$ al punto de contacto desconocido y resuelves la ecuación de pendientes.",
      "steps": [
        "Si $(x_0, y_0)$ está sobre la curva, evalúa $m_T = f'(x_0)$ y construye tangente y normal (revisando si $m_T = 0$ o vertical).",
        "Si $(p, q)$ está FUERA de la curva, plantea un punto de tangencia genérico $(a, f(a))$.",
        "Resuelve $f'(a) = \\frac{f(a) - q}{a - p}$ para hallar cada abscisa de tangencia $a$."
      ],
      "miniExample": "Tangentes a $y = x^2$ desde $(0, -4)$: $2a = \\frac{a^2 - (-4)}{a - 0} \\Rightarrow 2a^2 = a^2 + 4 \\Rightarrow a = \\pm 2$, dando $y = 4x - 4$ y $y = -4x - 4$.",
      "moreExamples": [
        {
          "title": "Tangente vertical y normal horizontal en $\\sqrt[3]{x}$",
          "problem": "Halla tangente y normal de $f(x) = \\sqrt[3]{x}$ en $x_0 = 0$.",
          "steps": [
            "$f(0) = 0$ y $f'(x) = \\frac{1}{3x^{2/3}} \\to +\\infty$ cuando $x \\to 0$.",
            "La tangente es vertical ($x = 0$) y su normal perpendicular es horizontal ($y = 0$)."
          ],
          "result": "Tangente: $x = 0$ ; Normal: $y = 0$"
        },
        {
          "title": "Normal a una curva en punto ordinario",
          "problem": "Encuentra la recta tangente y la normal de $f(x) = \\ln(x)$ en $x_0 = 1$.",
          "steps": [
            "$f(1) = 0$ y $f'(1) = 1$, luego la tangente es $y = x - 1$.",
            "La pendiente normal es $m_N = -1$, por lo que la normal es $y = -(x - 1) = -x + 1$."
          ],
          "result": "Tangente: $y = x - 1$ ; Normal: $y = -x + 1$"
        }
      ],
      "tags": [
        "derivadas",
        "tangente",
        "normal",
        "punto-externo"
      ],
      "solverMethodId": "tangent-normal"
    }
  ],
  "examples": [
    {
      "title": "Ejemplo 1: Derivada combinada exponencial, trigonométrica y logarítmica",
      "problem": "Halla la derivada de $f(x) = e^{3x} \\cdot \\text{sen}(2x) + \\ln(x^2 + 5)$.",
      "steps": [
        {
          "title": "Paso 1: Derivar el primer término con regla del producto y cadena",
          "math": "\\frac{d}{dx}[e^{3x}\\,\\text{sen}(2x)] = (3e^{3x})\\,\\text{sen}(2x) + e^{3x}(2\\cos(2x)) = e^{3x}[3\\,\\text{sen}(2x) + 2\\cos(2x)]",
          "reason": "La derivada de e^(3x) es 3e^(3x) y la de sen(2x) es 2cos(2x)."
        },
        {
          "title": "Paso 2: Derivar el término logarítmico con u'/u",
          "math": "\\frac{d}{dx}[\\ln(x^2 + 5)] = \\frac{2x}{x^2 + 5}",
          "reason": "Dividimos la derivada del argumento (2x) entre el argumento original (x² + 5)."
        },
        {
          "title": "Paso 3: Unir ambos resultados",
          "math": "f'(x) = e^{3x}[3\\,\\text{sen}(2x) + 2\\cos(2x)] + \\frac{2x}{x^2 + 5}",
          "reason": "Sumamos las derivadas de ambos sumandos."
        }
      ],
      "graphPayload": {
        "kind": "derivative",
        "expr": "exp(3*x)*sin(2*x) + ln(x^2 + 5)",
        "tangentX": 0,
        "showDerivative": true
      },
      "simple": "Para el primer bloque combinamos regla del producto con cadena en $e^{3x}$ (multiplica por $3$) y en $\\operatorname{sen}(2x)$ (multiplica por $2$); al logaritmo le aplicamos $u'/u$ directo dando $\\frac{2x}{x^2+5}$.",
      "alternativeMethods": [
        {
          "methodId": "derivacion-logaritmica",
          "badge": "Método 2 · Comprobación término a término con sustitución u",
          "title": "Descomponer $f(x) = T_1(x) + T_2(x)$ con derivadas auxiliares explícitas",
          "when": "Evita errores de factorización de coeficientes ($3$ y $2$) en la cadena.",
          "steps": [
            "En $T_1 = e^{3x}\\operatorname{sen}(2x)$: usa $A = e^{3x} \\implies A'=3e^{3x}$ y $B = \\operatorname{sen}(2x) \\implies B'=2\\cos(2x)$.",
            "Arma $A'B + AB' = e^{3x}[3\\operatorname{sen}(2x)+2\\cos(2x)]$.",
            "En $T_2 = \\ln(u)$ con $u = x^2+5$: $u'/u = 2x/(x^2+5)$."
          ],
          "result": "$e^{3x}[3\\operatorname{sen}(2x)+2\\cos(2x)] + \\frac{2x}{x^2+5}$",
          "simple": "Anotar primero $A, A'$ y $B, B'$ aparte elimina prácticamente todos los errores de olvido en cadena."
        },
        {
          "methodId": "simplificar-log-antes",
          "badge": "Método 3 · Fórmula rápida para eᵃˣ sen(bx) y prueba en x = 0",
          "title": "Aplicar $(e^{ax}\\operatorname{sen}(bx))' = e^{ax}[a\\operatorname{sen}(bx) + b\\cos(bx)]$",
          "when": "Patrón directo muy común en física (oscilaciones amortiguadas) y ecuaciones diferenciales.",
          "steps": [
            "Con $a = 3, b = 2$: sustituye de golpe $e^{3x}[3\\operatorname{sen}(2x) + 2\\cos(2x)]$.",
            "Comprueba en $x = 0$: la derivada debe valer $1[0 + 2(1)] + \\frac{0}{5} = 2$ (confirmado numéricamente cerca de $0$)."
          ],
          "result": "$e^{3x}[3\\operatorname{sen}(2x)+2\\cos(2x)] + \\frac{2x}{x^2+5}$",
          "simple": "Aprende el patrón fijo: en $e^{ax}\\operatorname{sen}(bx)$ siempre queda $e^{ax}$ multiplicando a $a$ veces la original más $b$ veces su pareja coseno."
        }
      ],
      "methodId": "derivacion-logaritmica"
    },
    {
      "title": "Ejemplo 2: Derivación implícita y ecuaciones de la recta tangente y normal",
      "problem": "Dada la circunferencia $x^2 + y^2 = 25$, halla $\\frac{dy}{dx}$ por derivación implícita y encuentra las pendientes de la recta tangente y de la recta normal en el punto $P(3, 4)$.",
      "steps": [
        {
          "title": "Paso 1: Derivar implícitamente ambos miembros respecto a x",
          "math": "\\frac{d}{dx}(x^2) + \\frac{d}{dx}(y^2) = \\frac{d}{dx}(25) \\implies 2x + 2y\\,\\frac{dy}{dx} = 0",
          "reason": "Al derivar y² respecto a x, aplicamos la regla de la cadena multiplicando 2y por dy/dx."
        },
        {
          "title": "Paso 2: Despejar dy/dx y evaluar en P(3, 4)",
          "math": "\\frac{dy}{dx} = -\\frac{x}{y} \\implies m_t = \\left.\\frac{dy}{dx}\\right|_{(3,4)} = -\\frac{3}{4}",
          "reason": "Sustituimos x = 3 e y = 4 para obtener la pendiente de la recta tangente."
        },
        {
          "title": "Paso 3: Calcular la pendiente de la recta normal y ambas ecuaciones",
          "math": "m_n = -\\frac{1}{m_t} = \\frac{4}{3} \\quad ; \\quad \\text{Tangente: } y - 4 = -\\frac{3}{4}(x - 3) \\quad ; \\quad \\text{Normal: } y - 4 = \\frac{4}{3}(x - 3)",
          "reason": "Observa que la recta normal y = (4/3)x pasa por el origen (0,0), como todo radio de una circunferencia centrada en el origen."
        }
      ],
      "graphPayload": {
        "kind": "derivative",
        "expr": "sqrt(25 - x^2)",
        "tangentX": 3,
        "showDerivative": true
      },
      "simple": "Derivamos $x^2+y^2=25$ recordando multiplicar $2y$ por $\\frac{dy}{dx}$ y despejamos $-x/y$. En $P(3,4)$ eso da tangente $-3/4$, y volteando con signo opuesto obtenemos normal $+4/3$.",
      "alternativeMethods": [
        {
          "methodId": "despeje-vs-implicita",
          "badge": "Método 2 · Despejar y(x) explícitamente (semicircunferencia superior)",
          "title": "Derivar $y = \\sqrt{25 - x^2}$ directamente",
          "when": "Confirma que la implícita coincide con el cálculo explícito cuando $y > 0$.",
          "steps": [
            "Como $P(3, 4)$ tiene $y = 4 > 0$, la rama es $y = (25 - x^2)^{1/2}$.",
            "Por cadena: $y' = \\frac{1}{2}(25 - x^2)^{-1/2}(-2x) = \\frac{-x}{\\sqrt{25 - x^2}} = -\\frac{x}{y}$.",
            "En $x = 3$: $y' = -3/4$."
          ],
          "result": "Tangente $m_t = -\\frac{3}{4}$, Normal $m_n = \\frac{4}{3}$",
          "simple": "Aunque despejes $y=\\sqrt{25-x^2}$ y uses regla de la cadena, llegas al mismo $-3/4$ (pero implícita fue diez veces más corta)."
        },
        {
          "methodId": "despeje-vs-implicita",
          "badge": "Método 3 · Geometría pura (Radio = Normal)",
          "title": "El radio desde el centro $(0, 0)$ hasta $P(3, 4)$ es la recta normal",
          "when": "En círculos la geometría te regala la respuesta en 3 segundos.",
          "steps": [
            "Pendiente del radio entre $(0, 0)$ y $(3, 4)$: $m_n = \\frac{4 - 0}{3 - 0} = \\frac{4}{3}$.",
            "La tangente es perpendicular al radio: $m_t = -\\frac{1}{m_n} = -\\frac{3}{4}$."
          ],
          "result": "$m_t = -\\frac{3}{4}$, $m_n = \\frac{4}{3}$",
          "simple": "La línea normal de cualquier punto en un círculo es simplemente el rayo que sale del centro $(0,0)$ hacia $(3,4)$."
        }
      ],
      "methodId": "despeje-vs-implicita"
    },
    {
      "title": "Ejemplo 3: Derivación implícita con producto exponencial x·eʸ + 2y = 3x",
      "problem": "La curva implícita $x e^y + 2y = 3x$ pasa por el origen $P(0, 0)$. Calcula $\\frac{dy}{dx}$ en función de $(x, y)$ y halla las ecuaciones de la recta tangente y de la recta normal en $P(0, 0)$.",
      "steps": [
        {
          "title": "Paso 1: Derivar respecto a x aplicando regla del producto a x·eʸ",
          "math": "(1 \\cdot e^y + x e^y y') + 2 y' = 3",
          "reason": "Derivamos x·eʸ como (x)'eʸ + x(eʸ)' donde (eʸ)' = eʸ·y'."
        },
        {
          "title": "Paso 2: Agrupar los términos con y' y despejar dy/dx",
          "math": "y'(x e^y + 2) = 3 - e^y \\implies \\frac{dy}{dx} = \\frac{3 - e^y}{x e^y + 2}",
          "reason": "Factorizamos y' en el miembro izquierdo y dividimos entre (xeʸ + 2), que vale 2 ≠ 0 en (0, 0)."
        },
        {
          "title": "Paso 3: Evaluar pendientes en P(0, 0) y escribir tangente y normal",
          "math": "m_t = \\frac{3 - e^0}{0 \\cdot e^0 + 2} = \\frac{3 - 1}{2} = 1 \\quad ; \\quad m_n = -\\frac{1}{1} = -1 \\implies \\text{Tangente: } y = x, \\; \\text{Normal: } y = -x",
          "reason": "Como la recta pasa por (0, 0) y m_t = 1 ≠ 0, la recta tangente es y = x y la normal perpendicular es y = -x."
        }
      ],
      "simple": "Aplicamos regla del producto en $x e^y$ recordando que la derivada de $e^y$ saca $e^y \\cdot y'$. Metiendo $(0,0)$ casi todo se simplifica dando pendiente $m_t = 1$ (tangente $y=x$) y normal $m_n = -1$ ($y=-x$).",
      "alternativeMethods": [
        {
          "methodId": "derivacion-implicita",
          "badge": "Método 2 · Atajo con derivadas parciales y sustituyendo P(0,0) de una vez",
          "title": "Evaluar $-F_x / F_y$ directamente en $(0, 0)$",
          "when": "Más veloz y menos propenso a errores algebraicos si solo quieres las rectas en $(0,0)$.",
          "steps": [
            "Sea $F(x,y) = x e^y + 2y - 3x$.",
            "Calcula $F_x = e^y - 3 \\implies$ en $(0,0)$ vale $1 - 3 = -2$.",
            "Calcula $F_y = x e^y + 2 \\implies$ en $(0,0)$ vale $0 + 2 = 2$.",
            "Por fórmula: $m_t = -\\frac{F_x}{F_y} = -\\frac{-2}{2} = 1$, $m_n = -1$."
          ],
          "result": "$\\frac{dy}{dx} = \\frac{3 - e^y}{x e^y + 2}$; Tangente $y = x$, Normal $y = -x$",
          "simple": "Con $-F_x / F_y$ calculas dos derivaditas cortas y metes $(0,0)$ al momento para hallar $m_t=1$."
        },
        {
          "methodId": "simplificar-log-antes",
          "badge": "Método 3 · Despejar x en función de y (dx/dy y voltear)",
          "title": "Ver la curva como $x(y) = \\frac{2y}{3 - e^y}$ cerca de $(0, 0)$",
          "when": "Útil cuando es más fácil despejar $x$ que $y$.",
          "steps": [
            "De $x e^y + 2y = 3x$ despeja $x = \\frac{2y}{3 - e^y}$.",
            "Deriva respecto a $y$ en $y=0$: $\\frac{dx}{dy}\\big|_{y=0} = \\frac{2(3-1) - 0}{(3-1)^2} = \\frac{4}{4} = 1$.",
            "Invierte para obtener $\\frac{dy}{dx} = \\frac{1}{dx/dy} = 1$. ¡Idéntico!"
          ],
          "result": "Tangente $y = x$, Normal $y = -x$",
          "simple": "Cuando resulta imposible despejar $y$, muchas veces sí puedes despejar $x$, derivar respecto a $y$ e invertir el número."
        }
      ],
      "methodId": "despeje-vs-implicita"
    }
  ],
  "commonMistakes": [
    {
      "wrong": "Derivar $e^{x^2}$ aplicando la regla de las potencias como si la base fuera variable: $(e^{x^2})' = x^2 \\cdot e^{x^2 - 1}$.",
      "correct": "En una función exponencial la variable está en el exponente; su derivada es ella misma por la derivada del exponente: $(e^{x^2})' = 2x \\cdot e^{x^2}$.",
      "why": "La regla $n x^{n-1}$ solo es válida cuando la base es variable y el exponente es constante.",
      "simple": "$e^{x^2}$ NO es una potencia de base $x$ (no bajes el exponente $x^2$); su base es la constante $e$, así que se copia igual y se multiplica por la derivada de arriba ($2x\\,e^{x^2}$).",
      "methodId": "simplificar-log-antes"
    },
    {
      "wrong": "En derivación implícita, derivar el término $y^2$ como $2y$ olvidando el factor $y'$, o dejar la constante del lado derecho sin derivar ($x^2 + y^2 = 25 \\implies 2x + 2yy' = 25$).",
      "correct": "Multiplicar por $y'$ cada derivada respecto a $y$ y recordar que la derivada de la constante $25$ es $0$: $2x + 2yy' = 0$.",
      "why": "Ambos lados de la igualdad deben derivarse respecto a $x$.",
      "simple": "Cada vez que derivas una $y$ con respecto a $x$, esa $y$ oculta es una función compuesta y obliga a multiplicar por $\\frac{dy}{dx}$ ($y'$).",
      "methodId": "derivacion-logaritmica"
    }
  ],
  "exercises": [
    {
      "id": "der-3-ex1",
      "level": "basico",
      "statement": "Calcula la derivada $f'(x)$ de la función logarítmica compuesta: $f(x) = \\ln(x^2 + 1)$",
      "answer": "(2*x)/(x^2 + 1)",
      "alternatives": [
        "2x/(x^2+1)",
        "(2x)/(x^2+1)",
        "2*x/(x^2+1)"
      ],
      "placeholder": "Ej: 2x / (x^2 + 1)",
      "hints": [
        "Usa la fórmula $(\\ln(u))' = \\frac{u'}{u}$ con $u = x^2 + 1$.",
        "La derivada del argumento interno es $u' = 2x$.",
        "Divide $2x$ entre $x^2 + 1$."
      ],
      "solutionSteps": [
        "Sea $u(x) = x^2 + 1$, cuya derivada es $u'(x) = 2x$.",
        "Aplicando $(\\ln(u))' = \\frac{u'}{u}$, obtenemos $f'(x) = \\frac{2x}{x^2 + 1}$."
      ],
      "reviewTip": "Recuerda que la derivada de $\\ln(u)$ es el cociente $\\frac{u'}{u}$ (derivada del argumento sobre el argumento sin derivar).",
      "whyCorrect": "¡Correcto! Aplicaste directamente la regla logarítmica compuesta $\\frac{u'}{u}$.",
      "methodId": "simplificar-log-antes",
      "hintsByMethod": {
        "simplificar-log-antes": [
          "Usa la fórmula $(\\ln(u))' = \\frac{u'}{u}$ con $u = x^2 + 1$.",
          "La derivada del argumento interno es $u' = 2x$.",
          "Divide $2x$ entre $x^2 + 1$."
        ],
        "derivacion-logaritmica": [
          "Usando el enfoque **Tomar $\\ln$ en ambos lados para derivar $x^x$, $(\\operatorname{sen} x)^x$ o mega-productos**: Toma $\\ln y = \\ln(f(x))$ y usa propiedades para bajar exponentes y separar productos.",
          "La derivada del argumento interno es $u' = 2x$.",
          "Divide $2x$ entre $x^2 + 1$."
        ],
        "tangente-normal-punto-externo": [
          "Enfoque alternativo (**Tangente y normal completa**): Si $(x_0, y_0)$ está sobre la curva, evalúa $m_T = f'(x_0)$ y construye tangente y normal (revisando si $m_T = 0$ o vertical).",
          "La derivada del argumento interno es $u' = 2x$.",
          "Divide $2x$ entre $x^2 + 1$."
        ]
      }
    },
    {
      "id": "der-3-ex2",
      "level": "intermedio",
      "statement": "Determina la pendiente $m_n$ de la **recta normal** a la parábola $f(x) = x^2 + 1$ en el punto donde $x_0 = 2$.",
      "answer": "-1/4",
      "alternatives": [
        "-0.25",
        "-1/4"
      ],
      "placeholder": "Ej: -1/4",
      "hints": [
        "Calcula primero la pendiente de la recta tangente $m_t = f'(2)$.",
        "Como $f'(x) = 2x$, en $x_0 = 2$ tenemos $m_t = 4$.",
        "La pendiente de la recta normal es el recíproco negativo: $m_n = -\\frac{1}{m_t}$."
      ],
      "solutionSteps": [
        "Derivamos: $f'(x) = 2x \\implies m_t = f'(2) = 4$.",
        "Como la recta normal es perpendicular a la tangente, su pendiente es $m_n = -\\frac{1}{m_t} = -\\frac{1}{4}$."
      ],
      "reviewTip": "No confundas la pendiente tangente $m_t = 4$ con la pendiente normal $m_n = -\\frac{1}{m_t} = -\\frac{1}{4}$.",
      "whyCorrect": "¡Excelente! Como $m_t = 4$ y $m_n = -1/4$, su producto es $-1$, garantizando que la recta normal sea perpendicular a la tangente.",
      "methodId": "despeje-vs-implicita",
      "hintsByMethod": {
        "despeje-vs-implicita": [
          "Calcula primero la pendiente de la recta tangente $m_t = f'(2)$.",
          "Como $f'(x) = 2x$, en $x_0 = 2$ tenemos $m_t = 4$.",
          "La pendiente de la recta normal es el recíproco negativo: $m_n = -\\frac{1}{m_t}$."
        ],
        "simplificar-log-antes": [
          "Usando el enfoque **Expandir $\\ln(A\\cdot B^k / C)$ con leyes de logaritmos antes de aplicar $\\frac{u'}{u}$**: Aplica $\\ln(AB) = \\ln A + \\ln B$, $\\ln(A/B) = \\ln A - \\ln B$ y $\\ln(A^k) = k\\ln A$.",
          "Como $f'(x) = 2x$, en $x_0 = 2$ tenemos $m_t = 4$.",
          "La pendiente de la recta normal es el recíproco negativo: $m_n = -\\frac{1}{m_t}$."
        ]
      }
    },
    {
      "id": "der-3-ex3",
      "level": "avanzado",
      "statement": "Mediante derivación implícita de la elipse $x^2 + 4y^2 = 20$, calcula el valor numérico de $\\frac{dy}{dx}$ en el punto $P(2, 2)$.",
      "answer": "-1/4",
      "alternatives": [
        "-0.25",
        "-1/4"
      ],
      "placeholder": "Ej: -1/4",
      "hints": [
        "Deriva ambos lados respecto a $x$: $2x + 8y\\,\\frac{dy}{dx} = 0$.",
        "Despeja $\\frac{dy}{dx} = -\\frac{2x}{8y} = -\\frac{x}{4y}$.",
        "Sustituye las coordenadas $x = 2$ e $y = 2$."
      ],
      "solutionSteps": [
        "Derivando implícitamente: $2x + 8y\\,y' = 0 \\implies y' = -\\frac{2x}{8y} = -\\frac{x}{4y}$.",
        "Evaluando en $P(2, 2)$: $\\left.\\frac{dy}{dx}\\right|_{(2,2)} = -\\frac{2}{4(2)} = -\\frac{1}{4}$."
      ],
      "reviewTip": "Revisa que la derivada de $4y^2$ respecto a $x$ es $8y \\cdot y'$ y que la derivada de la constante $20$ es $0$.",
      "whyCorrect": "¡Perfecto! Obtuviste la pendiente tangente de la elipse sin necesidad de despejar raíces cuadradas.",
      "methodId": "derivacion-logaritmica",
      "hintsByMethod": {
        "derivacion-logaritmica": [
          "Deriva ambos lados respecto a $x$: $2x + 8y\\,\\frac{dy}{dx} = 0$.",
          "Despeja $\\frac{dy}{dx} = -\\frac{2x}{8y} = -\\frac{x}{4y}$.",
          "Sustituye las coordenadas $x = 2$ e $y = 2$."
        ],
        "simplificar-log-antes": [
          "Usando el enfoque **Expandir $\\ln(A\\cdot B^k / C)$ con leyes de logaritmos antes de aplicar $\\frac{u'}{u}$**: Aplica $\\ln(AB) = \\ln A + \\ln B$, $\\ln(A/B) = \\ln A - \\ln B$ y $\\ln(A^k) = k\\ln A$.",
          "Despeja $\\frac{dy}{dx} = -\\frac{2x}{8y} = -\\frac{x}{4y}$.",
          "Sustituye las coordenadas $x = 2$ e $y = 2$."
        ]
      }
    },
    {
      "id": "der-3-ex4",
      "level": "intermedio",
      "statement": "La carga eléctrica en un capacitor descargándose sigue $q(t) = 20\\,e^{-0.5t}$ coulombs. Calcula la tasa de cambio instantánea $q'(0)$ en $t = 0$ (incluye el signo).",
      "answer": "-10",
      "alternatives": [
        "-10"
      ],
      "placeholder": "Tasa inicial q'(0)...",
      "whyCorrect": "Derivando con regla de la cadena, $q'(t) = 20(-0.5)e^{-0.5t} = -10\\,e^{-0.5t}$; en $t = 0$ vale $-10\\,e^0 = -10$.",
      "reviewTip": "La derivada de $e^{kt}$ es $k\\,e^{kt}$, conservando su signo.",
      "hints": [
        "Aplica $\\frac{d}{dt}(e^{-0.5t}) = -0.5\\,e^{-0.5t}$.",
        "Multiplica $20 \\times (-0.5) = -10$.",
        "Evalúa en $t = 0$ recordando que $e^0 = 1$."
      ],
      "solutionSteps": [
        "$q'(t) = 20(-0.5)e^{-0.5t} = -10\\,e^{-0.5t}$.",
        "En $t = 0$: $q'(0) = -10\\,e^0 = -10$."
      ],
      "methodId": "simplificar-log-antes",
      "hintsByMethod": {
        "simplificar-log-antes": [
          "Aplica $\\frac{d}{dt}(e^{-0.5t}) = -0.5\\,e^{-0.5t}$.",
          "Multiplica $20 \\times (-0.5) = -10$.",
          "Evalúa en $t = 0$ recordando que $e^0 = 1$."
        ],
        "derivacion-logaritmica": [
          "Usando el enfoque **Tomar $\\ln$ en ambos lados para derivar $x^x$, $(\\operatorname{sen} x)^x$ o mega-productos**: Toma $\\ln y = \\ln(f(x))$ y usa propiedades para bajar exponentes y separar productos.",
          "Multiplica $20 \\times (-0.5) = -10$.",
          "Evalúa en $t = 0$ recordando que $e^0 = 1$."
        ],
        "derivacion-implicita": [
          "Enfoque alternativo (**Implícita Clásica vs. Atajo de Parciales (-Fₓ / Fᵧ)**): Lleva todo a un lado: $F(x, y) = 0$.",
          "Multiplica $20 \\times (-0.5) = -10$.",
          "Evalúa en $t = 0$ recordando que $e^0 = 1$."
        ]
      }
    },
    {
      "id": "der-3-ex5",
      "level": "avanzado",
      "statement": "Un modelo de costo energético sigue $f(x) = 6\\ln(x) + x^2$. Calcula la pendiente exacta de la recta tangente en el punto de operación $x = 1$, es decir $f'(1)$.",
      "answer": "8",
      "alternatives": [
        "8"
      ],
      "placeholder": "Pendiente f'(1)...",
      "whyCorrect": "Como $(\\ln x)' = \\frac{1}{x}$, la derivada es $f'(x) = \\frac{6}{x} + 2x$, y en $x = 1$ da $\\frac{6}{1} + 2(1) = 8$.",
      "reviewTip": "La pendiente de la recta tangente en $x = a$ es el valor numérico de la derivada $f'(a)$.",
      "hints": [
        "Deriva término a término: la derivada de $6\\ln(x)$ es $\\frac{6}{x}$.",
        "Suma la derivada de $x^2$, que es $2x$.",
        "Evalúa $f'(1) = \\frac{6}{1} + 2(1)$."
      ],
      "solutionSteps": [
        "Derivada: $f'(x) = \\frac{6}{x} + 2x$.",
        "En $x = 1$: $f'(1) = 6 + 2 = 8$."
      ],
      "methodId": "simplificar-log-antes",
      "hintsByMethod": {
        "simplificar-log-antes": [
          "Deriva término a término: la derivada de $6\\ln(x)$ es $\\frac{6}{x}$.",
          "Suma la derivada de $x^2$, que es $2x$.",
          "Evalúa $f'(1) = \\frac{6}{1} + 2(1)$."
        ],
        "derivacion-logaritmica": [
          "Usando el enfoque **Tomar $\\ln$ en ambos lados para derivar $x^x$, $(\\operatorname{sen} x)^x$ o mega-productos**: Toma $\\ln y = \\ln(f(x))$ y usa propiedades para bajar exponentes y separar productos.",
          "Suma la derivada de $x^2$, que es $2x$.",
          "Evalúa $f'(1) = \\frac{6}{1} + 2(1)$."
        ],
        "despeje-vs-implicita": [
          "Enfoque alternativo (**Despejar y o usar Geometría vs. Implícita**): Deriva implícitamente toda la ecuación.",
          "Suma la derivada de $x^2$, que es $2x$.",
          "Evalúa $f'(1) = \\frac{6}{1} + 2(1)$."
        ]
      }
    },
    {
      "id": "der-3-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Deriva: $f(x) = e^{3x} + \\operatorname{sen}(2x) \\implies f'(x) = \\text{?}$",
      "answer": "3*exp(3*x) + 2*cos(2*x)",
      "alternatives": [
        "3*e^(3*x) + 2*cos(2*x)",
        "3e^(3x) + 2cos(2x)"
      ],
      "placeholder": "Ej: 3*e^(3*x) + 2*cos(2*x)",
      "whyCorrect": "Aplicando la regla de la cadena a cada término trascendente, $(e^{3x})' = 3e^{3x}$ y $(\\operatorname{sen}(2x))' = 2\\cos(2x)$.",
      "reviewTip": "Recuerda multiplicar cada derivada exterior por la derivada interna: $(3x)' = 3$ y $(2x)' = 2$.",
      "hints": [
        "Deriva cada sumando por separado aplicando la regla de la cadena.",
        "Para la exponencial: $(e^{3x})' = e^{3x} \\cdot (3x)' = 3e^{3x}$.",
        "Para el seno: $(\\operatorname{sen}(2x))' = \\cos(2x) \\cdot (2x)' = 2\\cos(2x)$."
      ],
      "solutionSteps": [
        "Derivamos el término exponencial con cadena: $\\frac{d}{dx}(e^{3x}) = e^{3x} \\cdot 3 = 3e^{3x}$.",
        "Derivamos el término trigonométrico con cadena: $\\frac{d}{dx}(\\operatorname{sen}(2x)) = \\cos(2x) \\cdot 2 = 2\\cos(2x)$.",
        "Combinamos ambos resultados: $f'(x) = 3e^{3x} + 2\\cos(2x)$."
      ],
      "methodId": "simplificar-log-antes",
      "hintsByMethod": {
        "simplificar-log-antes": [
          "Deriva cada sumando por separado aplicando la regla de la cadena.",
          "Para la exponencial: $(e^{3x})' = 3e^{3x}$.",
          "Para el seno: $(\\operatorname{sen}(2x))' = 2\\cos(2x)$, dando $3e^{3x} + 2\\cos(2x)$."
        ],
        "derivacion-logaritmica": [
          "Como es una suma de funciones trascendentes, aplica linealidad término a término.",
          "Comprueba $(e^{3x})'$ tomando logaritmo en $u = e^{3x}$: $\\ln u = 3x \\implies u'/u = 3 \\implies u' = 3e^{3x}$.",
          "Suma $(\\operatorname{sen}(2x))' = 2\\cos(2x)$ para obtener $3e^{3x} + 2\\cos(2x)$."
        ]
      }
    },
    {
      "id": "der-3-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Calcula $\\frac{dy}{dx}$ en $(3, 4)$ para $x^2 + y^2 = 25$.",
      "answer": "-3/4",
      "alternatives": [
        "-3/4",
        "-0.75"
      ],
      "placeholder": "Ej: -3/4",
      "whyCorrect": "Al derivar implícitamente $2x + 2y\\frac{dy}{dx} = 0$ se despeja $\\frac{dy}{dx} = -\\frac{x}{y}$; en $(3, 4)$ resulta $-\\frac{3}{4}$.",
      "reviewTip": "Cada vez que derives un término con $y$ respecto a $x$, multiplica por $\\frac{dy}{dx}$ por regla de la cadena.",
      "hints": [
        "Deriva ambos lados respecto a $x$: $\\frac{d}{dx}(x^2) + \\frac{d}{dx}(y^2) = \\frac{d}{dx}(25)$.",
        "Obtienes $2x + 2y\\frac{dy}{dx} = 0$, de donde $\\frac{dy}{dx} = -\\frac{x}{y}$.",
        "Sustituye $x = 3$ e $y = 4$ en $-\\frac{x}{y}$."
      ],
      "solutionSteps": [
        "Derivamos implícitamente respecto a $x$: $2x + 2y\\frac{dy}{dx} = 0$.",
        "Despejamos la derivada: $2y\\frac{dy}{dx} = -2x \\implies \\frac{dy}{dx} = -\\frac{x}{y}$.",
        "Evaluamos en el punto $(3, 4)$: $\\left.\\frac{dy}{dx}\\right|_{(3,4)} = -\\frac{3}{4}$."
      ],
      "methodId": "derivacion-implicita",
      "hintsByMethod": {
        "derivacion-implicita": [
          "Deriva ambos lados respecto a $x$: $\\frac{d}{dx}(x^2) + \\frac{d}{dx}(y^2) = \\frac{d}{dx}(25)$.",
          "Obtienes $2x + 2y\\frac{dy}{dx} = 0$, de donde $\\frac{dy}{dx} = -\\frac{x}{y}$.",
          "Sustituye $x = 3$ e $y = 4$ en $-\\frac{x}{y}$."
        ],
        "despeje-vs-implicita": [
          "En el primer cuadrante ($y > 0$) despeja $y = \\sqrt{25 - x^2}$.",
          "Deriva con cadena: $y' = \\frac{-2x}{2\\sqrt{25 - x^2}} = \\frac{-x}{\\sqrt{25 - x^2}}$.",
          "Evalúa en $x = 3$: $\\frac{-3}{\\sqrt{25 - 9}} = -\\frac{3}{4}$."
        ]
      }
    },
    {
      "id": "der-3-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Calcula $f'(1)$ para $f(x) = x^{x}$ ($x > 0$).",
      "answer": "1",
      "alternatives": [
        "1",
        "1.0"
      ],
      "placeholder": "Ej: 1",
      "whyCorrect": "Por derivación logarítmica, $\\ln f(x) = x\\ln x \\implies f'(x) = x^x(\\ln x + 1)$, por lo que $f'(1) = 1^1(0 + 1) = 1$.",
      "reviewTip": "No apliques la regla de la potencia ni la exponencial simple: toma $\\ln$ en ambos lados para bajar el exponente variable $x$.",
      "hints": [
        "Aplica logaritmo natural en ambos lados: $\\ln(f(x)) = x\\ln(x)$.",
        "Deriva respecto a $x$ usando la regla del producto: $\\frac{f'(x)}{f(x)} = 1\\cdot\\ln(x) + x\\cdot\\frac{1}{x} = \\ln(x) + 1$.",
        "Despeja $f'(x) = x^x(\\ln(x) + 1)$ y evalúa en $x = 1$ (recordando $\\ln(1) = 0$)."
      ],
      "solutionSteps": [
        "Tomamos logaritmo natural: $\\ln(f(x)) = \\ln(x^x) = x\\ln(x)$.",
        "Derivamos implícitamente: $\\frac{f'(x)}{f(x)} = \\ln(x) + x\\cdot\\frac{1}{x} = \\ln(x) + 1 \\implies f'(x) = x^x(\\ln(x) + 1)$.",
        "Evaluamos en $x = 1$: $f'(1) = 1^1(\\ln(1) + 1) = 1(0 + 1) = 1$."
      ],
      "methodId": "derivacion-logaritmica",
      "hintsByMethod": {
        "derivacion-logaritmica": [
          "Aplica logaritmo natural en ambos lados: $\\ln(f(x)) = x\\ln(x)$.",
          "Deriva respecto a $x$ usando la regla del producto: $\\frac{f'(x)}{f(x)} = \\ln(x) + 1$.",
          "Despeja $f'(x) = x^x(\\ln(x) + 1)$ y evalúa en $x = 1$."
        ],
        "simplificar-log-antes": [
          "Reescribe la función usando la identidad $x^x = e^{x\\ln x}$.",
          "Deriva con regla de la cadena y producto: $f'(x) = e^{x\\ln x}(\\ln x + 1)$.",
          "Evalúa en $x = 1$: $e^0(0 + 1) = 1$."
        ]
      }
    },
    {
      "id": "der-3-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "derivada-funcion-inversa",
      "statement": "Sea $f(x) = x^3 + 2x + 1$ (estrictamente creciente en $\\mathbb{R}$ porque $f'(x) = 3x^2 + 2 > 0$). Calcula el valor exacto de $$(f^{-1})'(4)$$",
      "placeholder": "Ej: 1/5",
      "answer": "1/5",
      "alternatives": [
        "1/5",
        "0.2"
      ],
      "hints": [
        "No intentes despejar $f^{-1}(y)$ explícitamente; utiliza el teorema de la derivada de la función inversa: $(f^{-1})'(b) = \\dfrac{1}{f'(a)}$ donde $f(a) = b$.",
        "Encuentra el único $a \\in \\mathbb{R}$ tal que $f(a) = a^3 + 2a + 1 = 4$ (prueba valores enteros pequeños).",
        "Con $a = 1$, evalúa $f'(1) = 3(1)^2 + 2$ y toma su recíproco."
      ],
      "hintsByMethod": {
        "derivada-funcion-inversa": [
          "Resuelve $f(a) = 4$: $a^3 + 2a + 1 = 4 \\implies a = 1$ (única solución real por ser $f$ estrictamente creciente).",
          "Calcula $f'(x) = 3x^2 + 2$ y evalúa en $a = 1$: $f'(1) = 5 \\neq 0$.",
          "Aplica $(f^{-1})'(4) = \\dfrac{1}{f'(1)} = \\dfrac{1}{5}$."
        ],
        "derivacion-implicita": [
          "Escribe $x = g(y)$ donde $g = f^{-1}$, de modo que $[g(y)]^3 + 2g(y) + 1 = y$.",
          "Deriva implícitamente respecto a $y$: $(3[g(y)]^2 + 2)g'(y) = 1$.",
          "En $y = 4$ se tiene $g(4) = 1$, luego $(3(1)^2 + 2)g'(4) = 1 \\implies g'(4) = \\frac{1}{5}$."
        ]
      },
      "solutionSteps": [
        "$\\because f'(x) = 3x^2 + 2 > 0$ para todo $x \\in \\mathbb{R}$, $f$ es estrictamente creciente e invertible en todo $\\mathbb{R}$ con $f'(x) \\neq 0$.",
        "Buscamos el único $a \\in \\mathbb{R}$ tal que $f(a) = 4$: $a^3 + 2a + 1 = 4 \\iff a^3 + 2a - 3 = 0 \\iff (a - 1)(a^2 + a + 3) = 0$. Como $a^2 + a + 3 > 0$, la única raíz real es $a = 1$, esto es, $f^{-1}(4) = 1$.",
        "Aplicamos el Teorema de la Derivada de la Función Inversa: $(f^{-1})'(4) = \\dfrac{1}{f'(f^{-1}(4))} = \\dfrac{1}{f'(1)} = \\dfrac{1}{3(1)^2 + 2} = \\dfrac{1}{5}$. $\\therefore (f^{-1})'(4) = \\dfrac{1}{5}$. $\\blacksquare$"
      ],
      "whyCorrect": "Como $f(1) = 4$ y $f'(1) = 5 \\neq 0$, el teorema de la función inversa da $(f^{-1})'(4) = \\frac{1}{f'(1)} = \\frac{1}{5}$.",
      "reviewTip": "No confundas $f'(4)$ con $f'(f^{-1}(4))$: primero debes encontrar la preimagen $a$ que cumple $f(a) = 4$, y luego evaluar $\\frac{1}{f'(a)}$."
    },
    {
      "id": "der-3-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "derivacion-implicita",
      "statement": "Dada la curva implícita $x e^y + 3y = 4x - 3$ (verifica que el punto $(1, 0)$ pertenece a la curva), calcula el valor exacto de $\\dfrac{dy}{dx}$ en $(1, 0)$.",
      "placeholder": "Ej: 3/4",
      "answer": "3/4",
      "alternatives": [
        "3/4",
        "0.75"
      ],
      "hints": [
        "Comprueba que $(1, 0)$ está en la curva: $1\\cdot e^0 + 3(0) = 1 = 4(1) - 3$.",
        "Deriva ambos miembros respecto a $x$ usando regla del producto y de la cadena en $x e^y$: $\\frac{d}{dx}(x e^y) = e^y + x e^y y'$.",
        "Sustituye $x = 1$ e $y = 0$ inmediatamente después de derivar y despeja $y'$."
      ],
      "hintsByMethod": {
        "derivacion-implicita": [
          "Deriva término a término respecto a $x$: $e^y + x e^y \\frac{dy}{dx} + 3\\frac{dy}{dx} = 4$.",
          "Sustituye $(x, y) = (1, 0)$ usando $e^0 = 1$: $1 + 1\\cdot y' + 3y' = 4$.",
          "Resuelve la ecuación lineal $4y' = 3 \\implies y' = \\frac{3}{4}$."
        ],
        "despeje-vs-implicita": [
          "Observa que $y$ aparece dentro y fuera de la exponencial ($e^y$ y $3y$), por lo que no es posible despejar $y$ en forma elemental; la derivación implícita es indispensable.",
          "Diferencia ambos lados: $(e^y - 4)\\,dx + (x e^y + 3)\\,dy = 0 \\implies \\frac{dy}{dx} = \\frac{4 - e^y}{x e^y + 3}$.",
          "Evalúa en $(1, 0)$: $\\frac{4 - 1}{1 + 3} = \\frac{3}{4}$."
        ]
      },
      "solutionSteps": [
        "Verificamos que $(1, 0)$ pertenece a la curva: $1\\cdot e^0 + 3(0) = 1$ y $4(1) - 3 = 1$.",
        "Derivamos ambos lados respecto a $x$ aplicando la regla del producto y la regla de la cadena: $\\frac{d}{dx}(x e^y) + \\frac{d}{dx}(3y) = \\frac{d}{dx}(4x - 3) \\implies e^y + x e^y y' + 3y' = 4$.",
        "Agrupamos $y'$ (notando que $x e^y + 3 \\neq 0$ en $(1, 0)$): $(x e^y + 3)y' = 4 - e^y \\implies \\dfrac{dy}{dx} = \\dfrac{4 - e^y}{x e^y + 3}$.",
        "Evaluamos en $(1, 0)$: $\\left.\\dfrac{dy}{dx}\\right|_{(1,0)} = \\dfrac{4 - e^0}{1\\cdot e^0 + 3} = \\dfrac{3}{4}$. $\\therefore \\dfrac{dy}{dx} = \\dfrac{3}{4}$. $\\blacksquare$"
      ],
      "whyCorrect": "Al derivar implícitamente se obtiene $(x e^y + 3)y' = 4 - e^y$, que en $(1, 0)$ da $4y' = 3 \\implies y' = \\frac{3}{4}$.",
      "reviewTip": "No olvides aplicar la regla del producto a $x e^y$ ni multiplicar por $y'$ cada vez que derives una expresión en $y$ respecto a $x$."
    }
  ],
  "quiz": [
    {
      "question": "¿Cuál es la derivada de la función $f(x) = e^{2x} + \\cos(3x)$?",
      "options": [
        "2e^(2x) - 3 sen(3x)",
        "2e^(2x) + 3 sen(3x)",
        "e^(2x) - sen(3x)",
        "2x e^(2x-1) - 3 cos(3x)"
      ],
      "correctIndex": 0,
      "explanation": "Por la regla de la cadena, $(e^{2x})' = 2e^{2x}$ y $(\\cos(3x))' = -3\\,\\text{sen}(3x)$.",
      "methodId": "simplificar-log-antes"
    },
    {
      "question": "Al derivar implícitamente la ecuación $x^3 + y^3 = 9$ respecto a $x$, ¿qué se obtiene?",
      "options": [
        "3x² + 3y² · (dy/dx) = 0",
        "3x² + 3y² = 9",
        "3x² + 3y² = 0",
        "x² + y² · (dy/dx) = 3"
      ],
      "correctIndex": 0,
      "explanation": "El término $y^3$ se deriva con regla de la cadena como $3y^2 \\cdot \\frac{dy}{dx}$, y la derivada de $9$ es $0$.",
      "methodId": "simplificar-log-antes"
    },
    {
      "methodId": "derivacion-logaritmica",
      "question": "Usando derivación logarítmica, ¿cuál es la derivada de $y = x^x$ para $x > 0$?",
      "options": [
        "$x \\cdot x^{x-1}$",
        "$x^x(\\ln x + 1)$",
        "$x^x \\ln x$",
        "$\\frac{x^x}{x}$"
      ],
      "correctIndex": 1,
      "explanation": "Tomamos $\\ln y = x\\ln x$, derivamos $\\frac{y'}{y} = \\ln x + 1$ y despejamos $y' = x^x(\\ln x + 1)$."
    },
    {
      "methodId": "derivacion-parametrica-polar",
      "question": "Si una curva paramétrica es $x(t) = t^2$ y $y(t) = t^3$, ¿cuál es la pendiente $\\frac{dy}{dx}$ en $t = 2$?",
      "options": [
        "$6$",
        "$\\frac{3}{2}$",
        "$3$",
        "$\\frac{4}{3}$"
      ],
      "correctIndex": 2,
      "explanation": "$\\frac{dy}{dx} = \\frac{y'(t)}{x'(t)} = \\frac{3t^2}{2t} = \\frac{3}{2}t$. Evaluando en $t = 2$ resulta $3$."
    },
    {
      "methodId": "derivada-funcion-inversa",
      "question": "Si $f(x) = x^3 + 2x$ (así $f(1) = 3$), ¿cuánto vale $(f^{-1})'(3)$?",
      "options": [
        "$\\frac{1}{29}$",
        "$5$",
        "$\\frac{1}{3}$",
        "$\\frac{1}{5}$"
      ],
      "correctIndex": 3,
      "explanation": "Por el teorema de la inversa, $(f^{-1})'(3) = \\frac{1}{f'(1)}$. Como $f'(x) = 3x^2 + 2$, $f'(1) = 5 \\implies \\frac{1}{5}$."
    }
  ]
});
})(window.MatInteractiva);
