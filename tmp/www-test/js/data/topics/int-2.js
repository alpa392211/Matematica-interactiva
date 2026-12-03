/* ==========================================================================
   MATETIC - Tema Autónomo: Integrales — Métodos de Integración: Sustitución (Cambio de Variable) e Integración por Partes
   Archivo: js/data/topics/int-2.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('integrales', {
  "id": "int-2",
  "title": "Métodos de Integración: Sustitución (Cambio de Variable) e Integración por Partes",
  "summary": "Inversión de la regla de la cadena mediante cambio de variable u = g(x) e inversión de la regla del producto (ILATE).",
  "graphPreset": "x*exp(-0.5*x^2)",
  "interactiveGraph": {
    "mode": "integrals",
    "title": "Visualizador de Integrandos Compuestos y Productos",
    "description": "Explora la acumulación bajo funciones como x·e^(-0.5x²) (integrable por sustitución u = -0.5x²) o x·cos(x) (integrable por partes).",
    "fn": "x*exp(-0.5*x^2)",
    "a": 0,
    "b": 2.5,
    "n": 16,
    "xDomain": [
      -3,
      3.5
    ],
    "yDomain": [
      -1.5,
      1.5
    ],
    "presets": [
      {
        "label": "Sustitución: x·e^(-0.5x²)",
        "fn": "x*exp(-0.5*x^2)",
        "a": 0,
        "b": 2.5,
        "n": 16
      },
      {
        "label": "Por partes: x·cos(x)",
        "fn": "x*cos(x)",
        "a": 0,
        "b": 2,
        "n": 16
      },
      {
        "label": "Logarítmica por sustitución: (2x)/(x² + 1)",
        "fn": "(2*x)/(x^2 + 1)",
        "a": 0,
        "b": 2.5,
        "n": 16
      }
    ]
  },
  "demoAnimations": [
    "int-suma-riemann",
    "der-construccion-fprima"
  ],
  "theory": {
    "intro": [
      "Así como en derivación necesitamos la Regla de la Cadena para funciones compuestas y la Regla del Producto para multiplicaciones, en integración existen sus dos contrapartes exactas: el **Método de Sustitución (Cambio de Variable)** y el **Método de Integración por Partes**.",
      "Dominar estos dos métodos permite transformar integrales que parecen inabordables a primera vista en integrales elementales inmediatas."
    ],
    "prerequisites": [
      "Cálculo del diferencial de una función: si $u = g(x)$, entonces su diferencial es $du = g'(x)\\,dx$.",
      "Tablas de integrales inmediatas (potencias, exponenciales y trigonométricas)."
    ],
    "detailedExplanation": [
      "**1. Método de Sustitución o Cambio de Variable:** Es el proceso inverso de la regla de la cadena. Se utiliza cuando dentro del integrando observas una función interna $u = g(x)$ y, multiplicando afuera (salvo por un factor constante), aparece su derivada $g'(x)\\,dx$.\n- **Procedimiento:** Elige $u = g(x)$, calcula el diferencial $du = g'(x)\\,dx$, despeja y sustituye todo en términos de $u$ para obtener $\\int f(u)\\,du$. Integra respecto a $u$ y finalmente **devuelve el cambio** reemplazando $u$ por $g(x)$.",
      "**2. Caso especial logarítmico por sustitución:** Siempre que el numerador de una fracción sea la derivada exacta del denominador, la integral es el logaritmo natural del denominador: $\\int \\frac{g'(x)}{g(x)}\\,dx = \\ln|g(x)| + C$.",
      "**3. Método de Integración por Partes:** Proviene de integrar la regla del producto $(u \\cdot v)' = u'v + uv'$, despejando $\\int u\\,dv = u \\cdot v - \\int v\\,du$. Se aplica a productos de funciones de distinta naturaleza (por ejemplo, un polinomio por una exponencial $\\int x e^x\\,dx$, un polinomio por un seno/coseno $\\int x\\cos(x)\\,dx$, o logaritmos $\\int \\ln(x)\\,dx$).\n- **Regla mnemotécnica ILATE para elegir $u$:** Elige como $u$ la primera función que aparezca en el orden: **I**nversa trigonométrica, **L**ogarítmica, **A**lgebraica (polinomio), **T**rigonométrica, **E**xponencial. Todo el resto del integrando (incluido $dx$) será $dv$."
    ],
    "concepts": [
      {
        "title": "1. Fórmula de Sustitución (Cambio de Variable)",
        "body": "Si $u = g(x)$ es derivable y $du = g'(x)\\,dx$, entonces: $$\\int f(g(x)) \\cdot g'(x)\\,dx = \\int f(u)\\,du = F(u) + C = F(g(x)) + C$$ Si a $g'(x)\\,dx$ solo le falta una constante multiplicativa $k$, se compensa dividiendo entre $k$ fuera de la integral.",
        "simple": "Sustitución empaqueta una pieza entera en la letra $u$; si sobra una constante numérica como un $2$, entra fácil como $1/2$, pero si sobra una $x$ que no estaba, no puedes sacarla del símbolo integral."
      },
      {
        "title": "2. Patrones Frecuentes de Sustitución Directa",
        "body": "- **Potencia compuesta:** $\\int [g(x)]^n \\cdot g'(x)\\,dx = \\frac{[g(x)]^{n+1}}{n+1} + C$ ($n \\neq -1$).\n- **Cociente logarítmico:** $\\int \\frac{g'(x)}{g(x)}\\,dx = \\ln|g(x)| + C$.\n- **Exponencial compuesta:** $\\int e^{g(x)} \\cdot g'(x)\\,dx = e^{g(x)} + C$.",
        "simple": "Cada vez que ves el cociente \"derivada de abajo arriba\" ($g'(x)/g(x)$), la antiderivada es $\\ln|g(x)| + C$."
      },
      {
        "title": "3. Fórmula de Integración por Partes",
        "body": "Sean $u$ y $v$ funciones derivables: $$\\int u\\,dv = u \\cdot v - \\int v\\,du$$ Para elegir $u$ (que se deriva para obtener $du$) y $dv$ (que se integra para obtener $v$), sigue la prioridad **I - L - A - T - E**.",
        "simple": "La palabra clave **ILATE** (Inversa trig, Logarítmica, Algebraica, Trigonométrica, Exponencial) te ordena de izquierda a derecha qué conviene elegir como $u$ para derivar."
      }
    ],
    "formulas": [
      {
        "label": "Cambio de Variable (Sustitución)",
        "expr": "u = g(x), \\; du = g'(x)\\,dx \\implies \\int f(g(x))\\,g'(x)\\,dx = \\int f(u)\\,du",
        "note": "Nunca dejes variables mezcladas (x y u al mismo tiempo) dentro de la integral.",
        "simple": "Reemplaza tanto el bloque interno $g(x)$ por $u$ como el paquete $g'(x)dx$ por $du$; integra en $u$ y regresa a $x$."
      },
      {
        "label": "Integración por Partes",
        "expr": "\\int u\\,dv = u \\cdot v - \\int v\\,du",
        "note": "Prioridad ILATE para elegir u: Inversa, Logarítmica, Algebraica, Trigonométrica, Exponencial.",
        "simple": "En partes, intercambias la integral difícil $\\int u\\,dv$ por $uv$ menos otra integral $\\int v\\,du$ donde derivaste $u$ para hacerla más sencilla."
      }
    ],
    "theorems": [
      {
        "badge": "Deducción de Reglas",
        "title": "Fórmula de Integración por Partes desde la Regla del Producto",
        "hypothesis": "Sean $u(x)$ y $v(x)$ funciones con derivada continua en un intervalo $I$.",
        "statement": "$\\int u(x)v'(x)\\,dx = u(x)v(x) - \\int v(x)u'(x)\\,dx$, abreviada como $\\int u\\,dv = uv - \\int v\\,du$.",
        "proofSteps": [
          "Por la regla del producto: $\\frac{d}{dx}[u(x)v(x)] = u'(x)v(x) + u(x)v'(x)$.",
          "Integrando ambos miembros respecto a $x$: $u(x)v(x) = \\int u'(x)v(x)\\,dx + \\int u(x)v'(x)\\,dx$.",
          "Despejando la segunda integral obtenemos directamente $\\int u(x)v'(x)\\,dx = u(x)v(x) - \\int v(x)u'(x)\\,dx$. $\\blacksquare$"
        ],
        "simple": "Si integras a ambos lados la regla del producto $(u\\cdot v)' = u'v + uv'$ y despejas $\\int u\\,dv$, aparece mágicamente la fórmula de integración por partes."
      }
    ],
    "simpleIntro": "Cuando una integral tiene funciones metidas una dentro de otra o multiplicadas, la integración directa ya no alcanza. Aquí usas dos trucos maestros: Sustitución (revertir la regla de la cadena cambiando una parte por $u$) e Integración por Partes (revertir la regla del producto).",
    "simplePrereqs": "Necesitas derivar ágilmente con regla de la cadena, calcular diferenciales ($du = g'(x)dx$) y dominar las antiderivadas básicas.",
    "detailedSimple": [
      "En sustitución buscas una expresión interna $u$ cuya derivada aparezca multiplicando junto al $dx$: cambias todo a $u$ para volver la integral tan simple como una tabla directa.",
      "Si arriba tienes justo la derivada del denominador completo, el resultado casi siempre es automáticamente el logaritmo natural del denominador.",
      "Cuando ves multiplicaciones mezcladas de familias distintas (como $x \\cdot e^{2x}$ o $\\ln x \\cdot 1$), usas partes: eliges una pieza fácil de derivar ($u$) y la otra fácil de integrar ($dv$)."
    ]
  },
  "methods": [
    {
      "id": "sustitucion-u",
      "badge": "Forma 1 · Sustitución u = g(x) y Ajuste de Constante",
      "title": "Cambio de variable clásico vs. sustitución mental directa",
      "when": "Cuando aparece una función compuesta junto a un múltiplo de su derivada interna.",
      "idea": "Define $u = \\text{lo de adentro}$, calcula $du = u'dx$, sustituye y deja todo en $u$; si falta una constante como $2$, multiplica adentro por $2$ y afuera por $1/2$.",
      "simple": "Busca una pieza cuya derivada ya esté flotando en el integrando; la envuelves en $u$ y todo se encoge.",
      "steps": [
        "Elige $u$ igual al interior de la raíz, potencia, ángulo o exponente.",
        "Deriva para hallar $du = g'(x)\\,dx$ y despeja $dx$ (o ajusta la constante).",
        "Integra en $u$ y vuelve a sustituir $u = g(x)$ (+C)."
      ],
      "miniExample": "En $\\int x\\sqrt{x^2+9}\\,dx$, con $u=x^2+9$, $du = 2x\\,dx \\implies \\frac{1}{2}\\int u^{1/2}du = \\frac{1}{3}(x^2+9)^{3/2}+C$.",
      "moreExamples": [
        {
          "title": "Sustitución con ajuste de constante",
          "problem": "Calcula $\\int x(x^2 + 5)^4\\,dx$.",
          "steps": [
            "Elige $u = x^2 + 5 \\Rightarrow du = 2x\\,dx \\Rightarrow x\\,dx = \\frac{1}{2}du$.",
            "Integra $\\frac{1}{2}\\int u^4\\,du = \\frac{u^5}{10} + C = \\frac{(x^2 + 5)^5}{10} + C$."
          ],
          "result": "$\\frac{(x^2 + 5)^5}{10} + C$"
        },
        {
          "title": "Cociente logarítmico $\\int \\frac{u'}{u}du$",
          "problem": "Calcula $\\int \\frac{3x^2}{x^3 + 7}\\,dx$.",
          "steps": [
            "Nota que la derivada de $u = x^3 + 7$ es exactamente $du = 3x^2\\,dx$.",
            "Integra directo: $\\int \\frac{du}{u} = \\ln|x^3 + 7| + C$."
          ],
          "result": "$\\ln|x^3 + 7| + C$"
        }
      ],
      "tags": [
        "integrales",
        "sustitucion"
      ]
    },
    {
      "id": "sustitucion-radical",
      "badge": "Forma 2 · Sustitución Radical Racionalizadora",
      "title": "Cambiar TODA la raíz ($t = \\sqrt{g(x)}$ o $t^2 = g(x)$) y sustitución algebraica extra",
      "when": "Brillante cuando sobra alguna $x$ extra (ej. $\\int x\\sqrt{x+4}\\,dx$) o con raíces cuadradas/cúbicas.",
      "idea": "Si haces $t = \\sqrt{x^2+9}$ ($t^2 = x^2+9 \\implies t\\,dt = x\\,dx$), desaparece hasta el exponente fraccionario $1/2$ y solo integras un polinomio entero $t^2$!",
      "simple": "Si llamas $t$ a la raíz entera con todo y símbolo $\\sqrt{\\phantom{x}}$, te libras por completo de los exponentes fraccionarios.",
      "steps": [
        "Haz $t = \\sqrt{\\dots}$, eleva al cuadrado para quitar la raíz y diferencia implícitamente ($2t\\,dt = \\dots$).",
        "Reemplaza tanto la raíz por $t$ como el factor con $dx$.",
        "Integra un simple polinomio en $t$ y regresa a la raíz original."
      ],
      "miniExample": "Con $t=\\sqrt{x^2+9}$: $t^2 = x^2+9 \\implies t\\,dt = x\\,dx \\implies \\int t\\cdot(t\\,dt) = \\int t^2 dt = \\frac{t^3}{3}+C = \\frac{1}{3}(x^2+9)^{3/2}+C$.",
      "moreExamples": [
        {
          "title": "Sustitución $t = \\sqrt{x + 1}$ para quitar la raíz",
          "problem": "Calcula $\\int x\\sqrt{x + 1}\\,dx$.",
          "steps": [
            "Sea $t = \\sqrt{x + 1} \\Rightarrow t^2 = x + 1$, luego $x = t^2 - 1$ y $dx = 2t\\,dt$.",
            "Integra $\\int (t^2 - 1)(t)(2t\\,dt) = \\int (2t^4 - 2t^2)\\,dt = \\frac{2}{5}t^5 - \\frac{2}{3}t^3 + C$."
          ],
          "result": "$\\frac{2}{5}(x+1)^{5/2} - \\frac{2}{3}(x+1)^{3/2} + C$"
        },
        {
          "title": "Cociente con raíz cuadrada",
          "problem": "Integra $\\int \\frac{dx}{1 + \\sqrt{x}}$ ($x > 0$).",
          "steps": [
            "Haz $t = \\sqrt{x} \\Rightarrow x = t^2,\\; dx = 2t\\,dt$: $\\int \\frac{2t}{1 + t}\\,dt = 2\\int\\left(1 - \\frac{1}{1+t}\\right)dt$.",
            "Obtienes $2t - 2\\ln|1 + t| + C = 2t - 2\\ln(1 + t) + C$ (pues $1 + t > 0$) y regresas a $t = \\sqrt{x}$."
          ],
          "result": "$2\\sqrt{x} - 2\\ln(1 + \\sqrt{x}) + C$"
        }
      ],
      "tags": [
        "integrales",
        "sustitucion",
        "radicales"
      ]
    },
    {
      "id": "integracion-partes-ilate",
      "badge": "Forma 3 · Integración por Partes (Fórmula ILATE)",
      "title": "Elegir $u$ con ILATE y aplicar $\\int u\\,dv = uv - \\int v\\,du$",
      "when": "Productos de familias distintas ($x e^{2x}, x\\operatorname{sen} x$) o funciones solas sin fórmula directa ($\\ln x, \\arctan x$).",
      "idea": "Elige como $u$ la primera función en la palabra **ILATE** (simplifica al derivarse) y deja el resto con $dx$ como $dv$.",
      "simple": "ILATE te dice en orden quién quiere ser derivada ($u$): Logaritmos y Algebraicas antes que Trigonométricas y Exponenciales.",
      "steps": [
        "Asigna $u$ según ILATE y $dv$ con el resto.",
        "Deriva $u \\to du$ e integra $dv \\to v$.",
        "Aplica $uv - \\int v\\,du$ y resuelve la nueva integral."
      ],
      "miniExample": "Para $\\int \\ln(x)\\,dx$, por ILATE (L antes que A=1) elige $u=\\ln x$ y $dv=1\\,dx \\implies x\\ln x - x + C$.",
      "moreExamples": [
        {
          "title": "Logaritmo multiplicado por potencia",
          "problem": "Calcula $\\int x^2 \\ln x\\,dx$.",
          "steps": [
            "Por ILATE (Logarítmica antes que Algebraica): $u = \\ln x \\Rightarrow du = \\frac{dx}{x}$; $dv = x^2 dx \\Rightarrow v = \\frac{x^3}{3}$.",
            "Aplica $uv - \\int v\\,du = \\frac{x^3}{3}\\ln x - \\frac{1}{3}\\int x^2\\,dx = \\frac{x^3}{3}\\ln x - \\frac{x^3}{9} + C$."
          ],
          "result": "$\\frac{x^3}{3}\\ln x - \\frac{x^3}{9} + C$"
        },
        {
          "title": "Producto algebraica por trigonométrica",
          "problem": "Calcula $\\int x\\cos x\\,dx$.",
          "steps": [
            "Elige $u = x \\Rightarrow du = dx$ y $dv = \\cos x\\,dx \\Rightarrow v = \\operatorname{sen}x$.",
            "Resulta $x\\operatorname{sen}x - \\int \\operatorname{sen}x\\,dx = x\\operatorname{sen}x + \\cos x + C$."
          ],
          "result": "$x\\operatorname{sen}x + \\cos x + C$"
        }
      ],
      "tags": [
        "integrales",
        "partes",
        "ilate"
      ]
    },
    {
      "id": "metodo-tabular-di",
      "badge": "Forma 4 · Método Tabular (Método DI Ultra-Rápido)",
      "title": "Tabla de Derivadas e Integrales con signos alternados ($+, -, +, \\dots$)",
      "when": "Cualquier integral de la forma $x^n e^{ax}$, $x^n \\operatorname{sen}(ax)$ o $x^n \\cos(ax)$ (ahorra hacer partes 1, 2 o 3 veces!).",
      "idea": "Columna izquierda **D**: deriva el polinomio hasta llegar a $0$. Columna derecha **I**: integra la exponencial/trigonométrica el mismo número de veces. Multiplica en diagonal con signos alternados $+, -, +, \\dots$.",
      "simple": "El método tabular hace dos columnas (derivar hasta cero / integrar) y las multiplica en diagonal alternando $+$ y $-$; resuelve en 10 segundos lo que por partes tomaría media página.",
      "steps": [
        "Columna D: escribe $u$ y deriva hacia abajo hasta llegar a $0$.",
        "Columna I: escribe $dv$ al mismo nivel e integra hacia abajo.",
        "Traza flechas diagonales bajando de D hacia I multiplicando alternadamente por $+1, -1, +1, \\dots$"
      ],
      "miniExample": "Para $\\int x e^{2x}dx$: D=[$x, 1, 0$]; I=[$e^{2x}, \\frac{1}{2}e^{2x}, \\frac{1}{4}e^{2x}$]. Diagonales: $+x(\\frac{1}{2}e^{2x}) - 1(\\frac{1}{4}e^{2x}) + C$.",
      "moreExamples": [
        {
          "title": "Polinomio cuadrático por exponencial",
          "problem": "Calcula $\\int x^2 e^x\\,dx$ con la tabla DI.",
          "steps": [
            "Columna D: $x^2 \\to 2x \\to 2 \\to 0$; columna I: $e^x \\to e^x \\to e^x \\to e^x$; signos $+, -, +$.",
            "Multiplica en diagonal: $+x^2 e^x - 2xe^x + 2e^x + C = (x^2 - 2x + 2)e^x + C$."
          ],
          "result": "$(x^2 - 2x + 2)e^x + C$"
        },
        {
          "title": "Polinomio cuadrático por seno",
          "problem": "Integra $\\int x^2 \\operatorname{sen}x\\,dx$ por método DI.",
          "steps": [
            "Columna D: $x^2, 2x, 2, 0$; columna I: $\\operatorname{sen}x, -\\cos x, -\\operatorname{sen}x, \\cos x$; signos $+, -, +$.",
            "Diagonales: $-x^2\\cos x + 2x\\operatorname{sen}x + 2\\cos x + C$."
          ],
          "result": "$(2 - x^2)\\cos x + 2x\\operatorname{sen}x + C$"
        }
      ],
      "tags": [
        "integrales",
        "partes",
        "tabular"
      ]
    },
    {
      "id": "coeficientes-indeterminados",
      "badge": "Forma 5 · Coeficientes Indeterminados (Ingeniería inversa derivando)",
      "title": "Proponer la forma de la antiderivada y hallar $A, B$ derivando",
      "when": "Para comprobar o resolver integrales tipo $(ax+b)e^{kx}$ o $e^{ax}\\operatorname{sen}(bx)$ sin hacer partes repetido.",
      "idea": "La antiderivada de $(x)e^{2x}$ tiene que ser $(Ax + B)e^{2x}$: derívala e iguala coeficientes con $x e^{2x}$.",
      "simple": "Adivinas la familia de la respuesta con letras $A$ y $B$, la derivas e igualas números; evitas por completo integrar por partes.",
      "steps": [
        "Propón $F(x) = (Ax + B)e^{2x}$.",
        "Deriva: $F'(x) = (2Ax + A + 2B)e^{2x}$.",
        "Iguala con $1x + 0$: $2A = 1 \\implies A = 1/2$, y $A + 2B = 0 \\implies B = -1/4$."
      ],
      "miniExample": "$F(x) = (\\frac{1}{2}x - \\frac{1}{4})e^{2x} + C$.",
      "moreExamples": [
        {
          "title": "Proponer $(Ax + B)e^{2x}$ y derivar",
          "problem": "Calcula $\\int (4x + 1)e^{2x}\\,dx$ por coeficientes indeterminados.",
          "steps": [
            "Propón $F(x) = (Ax + B)e^{2x}$; su derivada es $(2Ax + A + 2B)e^{2x}$.",
            "Iguala: $2A = 4 \\Rightarrow A = 2$; $A + 2B = 1 \\Rightarrow B = -\\frac{1}{2}$."
          ],
          "result": "$\\left(2x - \\frac{1}{2}\\right)e^{2x} + C$"
        },
        {
          "title": "Integral cíclica resuelta sin repetir partes",
          "problem": "Halla $\\int e^x \\cos x\\,dx$ proponiendo $e^x(A\\cos x + B\\operatorname{sen}x)$.",
          "steps": [
            "Deriva: $e^x[(A + B)\\cos x + (B - A)\\operatorname{sen}x]$ e iguala a $1\\cdot\\cos x + 0\\cdot\\operatorname{sen}x$.",
            "Sistema $A + B = 1$ y $B - A = 0$ da $A = B = \\frac{1}{2}$."
          ],
          "result": "$\\frac{1}{2}e^x(\\cos x + \\operatorname{sen}x) + C$"
        }
      ],
      "tags": [
        "integrales",
        "comprobacion"
      ]
    },
    {
      "id": "fracciones-parciales",
      "badge": "Forma 6 · Fracciones parciales",
      "title": "Integración de funciones racionales por fracciones parciales",
      "when": "Para integrar cocientes de polinomios $\\frac{P(x)}{Q(x)}$ donde el denominador $Q(x)$ se factoriza en factores lineales o cuadráticos.",
      "idea": "Si $\\deg P \\ge \\deg Q$, divide primero. Luego descompón en fracciones simples $\\frac{A}{x - r_1} + \\frac{B}{x - r_2}$, halla $A, B$ con el método de cubrir (Heaviside) e integra como logaritmos.",
      "simple": "Partes una fracción grande en suma de fracciones chiquitas que se integran directo con $\\ln|\\cdot|$.",
      "steps": [
        "Factoriza completamente el denominador $Q(x)$.",
        "Plantea las constantes $A, B, \\dots$ según factores lineales simples, repetidos o cuadráticos irreducibles.",
        "Halla los coeficientes evaluando en las raíces (Heaviside) e integra cada fracción elemental."
      ],
      "miniExample": "$\\int \\frac{5x - 3}{(x - 1)(x + 1)}\\,dx = \\int \\left(\\frac{1}{x - 1} + \\frac{4}{x + 1}\\right)dx = \\ln|x - 1| + 4\\ln|x + 1| + C$.",
      "moreExamples": [
        {
          "title": "Factorización previa + Heaviside",
          "problem": "Evalúa $\\int \\dfrac{dx}{x^2 - 4}$.",
          "steps": [
            "Factorizamos $x^2 - 4 = (x - 2)(x + 2)$: $\\frac{1}{(x-2)(x+2)} = \\frac{A}{x-2} + \\frac{B}{x+2}$.",
            "Cubriendo $x = 2 \\Rightarrow A = \\frac{1}{4}$; en $x = -2 \\Rightarrow B = -\\frac{1}{4}$.",
            "Integramos: $\\frac{1}{4}\\ln\\left|\\frac{x - 2}{x + 2}\\right| + C$."
          ],
          "result": "$\\dfrac{1}{4}\\ln\\left|\\dfrac{x - 2}{x + 2}\\right| + C$"
        },
        {
          "title": "Factor lineal repetido",
          "problem": "Calcula $\\int \\dfrac{2x + 3}{(x + 1)^2}\\,dx$.",
          "steps": [
            "Descomponemos $\\frac{2x + 3}{(x + 1)^2} = \\frac{A}{x + 1} + \\frac{B}{(x + 1)^2} \\implies A = 2, B = 1$.",
            "Integramos término a término: $2\\ln|x + 1| - \\frac{1}{x + 1} + C$."
          ],
          "result": "$2\\ln|x + 1| - \\dfrac{1}{x + 1} + C$"
        }
      ],
      "tags": [
        "integrales",
        "fracciones-parciales",
        "racionales"
      ],
      "solverMethodId": "poly-factor"
    },
    {
      "id": "sustitucion-trigonometrica-y-tcp",
      "badge": "Forma 7 · Sustitución trigonométrica y TCP",
      "title": "Sustitución trigonométrica ($\\sqrt{a^2 - x^2}, \\sqrt{a^2 + x^2}, \\sqrt{x^2 - a^2}$) y completar cuadrados",
      "when": "Cuando aparecen raíces cuadradas cuadráticas o denominadores cuadráticos irreducibles $ax^2 + bx + c$.",
      "idea": "Elimina el radical usando identidades pitagóricas ($x = a\\sin\\theta$ para $a^2 - x^2$; $x = a\\tan\\theta$ para $a^2 + x^2$; $x = a\\sec\\theta$ para $x^2 - a^2$). Si hay término lineal $bx$, completa primero el cuadrado.",
      "simple": "Cambias $x$ por seno, tangente o secante para que el interior de la raíz se convierta en un cuadrado perfecto y la raíz desaparezca.",
      "steps": [
        "Si hay $ax^2 + bx + c$, completa el cuadrado primero para quitar el término lineal.",
        "Elige la sustitución trigonométrica adecuada y sustituye también $dx$.",
        "Integra en $\\theta$ y vuelve a $x$ dibujando el triángulo rectángulo auxiliar."
      ],
      "miniExample": "$\\int \\frac{dx}{x^2 + 4x + 13} = \\int \\frac{dx}{(x + 2)^2 + 3^2} = \\frac{1}{3}\\arctan\\left(\\frac{x + 2}{3}\\right) + C$.",
      "moreExamples": [
        {
          "title": "Sustitución $x = a\\sin\\theta$",
          "problem": "Evalúa $\\int \\dfrac{dx}{(4 - x^2)^{3/2}}$.",
          "steps": [
            "Hacemos $x = 2\\sin\\theta$, $dx = 2\\cos\\theta\\,d\\theta$ y $\\sqrt{4 - x^2} = 2\\cos\\theta$.",
            "La integral pasa a $\\int \\frac{2\\cos\\theta\\,d\\theta}{8\\cos^3\\theta} = \\frac{1}{4}\\int \\sec^2\\theta\\,d\\theta = \\frac{1}{4}\\tan\\theta + C$.",
            "Del triángulo auxiliar, $\\tan\\theta = \\frac{x}{\\sqrt{4 - x^2}}$."
          ],
          "result": "$\\dfrac{x}{4\\sqrt{4 - x^2}} + C$"
        },
        {
          "title": "Integral de potencia trigonométrica impar",
          "problem": "Calcula $\\int \\sin^3(x)\\,dx$.",
          "steps": [
            "Apartamos un factor $\\sin x$: $\\int (1 - \\cos^2 x)\\sin x\\,dx$.",
            "Con $u = \\cos x,\\; du = -\\sin x\\,dx$: $-\\int (1 - u^2)\\,du = -\\cos x + \\frac{\\cos^3 x}{3} + C$."
          ],
          "result": "$-\\cos x + \\dfrac{\\cos^3 x}{3} + C$"
        }
      ],
      "tags": [
        "integrales",
        "sustitucion-trigonometrica",
        "tcp"
      ]
    }
  ],
  "examples": [
    {
      "title": "Ejemplo 1: Integración por Sustitución (Cambio de Variable)",
      "problem": "Resuelve la integral indefinida: $$\\int x \\cdot \\sqrt{x^2 + 9}\\,dx$$",
      "steps": [
        {
          "title": "Paso 1: Elegir u como el interior de la raíz y calcular du",
          "math": "u = x^2 + 9 \\implies du = 2x\\,dx \\implies x\\,dx = \\frac{du}{2}",
          "reason": "Como afuera de la raíz tenemos x dx, despejamos exactamente x dx = du / 2."
        },
        {
          "title": "Paso 2: Sustituir todo en términos de u e integrar la potencia",
          "math": "\\int \\sqrt{u} \\cdot \\frac{du}{2} = \\frac{1}{2} \\int u^{1/2}\\,du = \\frac{1}{2} \\left(\\frac{u^{3/2}}{3/2}\\right) + C = \\frac{1}{3}u^{3/2} + C",
          "reason": "Al multiplicar (1/2) por (2/3) los factores 2 se cancelan, quedando 1/3."
        },
        {
          "title": "Paso 3: Devolver el cambio de variable a x",
          "math": "\\frac{1}{3}(x^2 + 9)^{3/2} + C",
          "reason": "Sustituimos nuevamente u = x² + 9 para expresar la respuesta en la variable original."
        }
      ],
      "graphPayload": {
        "kind": "integral",
        "expr": "x*sqrt(x^2 + 9)",
        "integralA": 0,
        "integralB": 4,
        "showIntegral": true
      },
      "simple": "Elegimos $u = x^2 + 9$ porque su derivada $2x$ casi iguala la $x$ que acompaña afuera; metemos $du/(2x)$ para cancelar la $x$, integramos $u^{1/2}$ y volvemos a poner $x^2+9$.",
      "alternativeMethods": [
        {
          "methodId": "sustitucion-radical",
          "badge": "Método 2 · Sustitución radical t = √(x² + 9)",
          "title": "Eliminar por completo la raíz cuadrada antes de integrar",
          "when": "Evita manipular exponentes fraccionarios ($1/2$ y $3/2$).",
          "steps": [
            "Haz $t = \\sqrt{x^2 + 9} \\implies t^2 = x^2 + 9$.",
            "Diferencia ambos lados: $2t\\,dt = 2x\\,dx \\implies t\\,dt = x\\,dx$.",
            "Sustituye la raíz por $t$ y $x\\,dx$ por $t\\,dt$: $\\int t \\cdot (t\\,dt) = \\int t^2\\,dt = \\frac{t^3}{3} + C$.",
            "Regresa $t = (x^2+9)^{1/2}$: $\\frac{1}{3}(x^2 + 9)^{3/2} + C$."
          ],
          "result": "$\\frac{1}{3}(x^2 + 9)^{3/2} + C$",
          "simple": "Con $t = \\sqrt{x^2+9}$ la integral complicada se vuelve simplemente $\\int t^2\\,dt = t^3/3$."
        },
        {
          "methodId": "sustitucion-u",
          "badge": "Método 3 · Sustitución mental completando la diferencial",
          "title": "Multiplicar por $2$ adentro y $\\frac{1}{2}$ afuera de golpe",
          "when": "Atajo directo sin declarar variable auxiliar aparte.",
          "steps": [
            "Reescribe $\\frac{1}{2}\\int (x^2+9)^{1/2} \\cdot (2x\\,dx)$.",
            "Como ya tienes la derivada interna $(2x)$ multiplicando, aplica potencia directo al paréntesis: $\\frac{1}{2} \\cdot \\frac{(x^2+9)^{3/2}}{3/2} + C = \\frac{1}{3}(x^2+9)^{3/2}+C$."
          ],
          "result": "$\\frac{1}{3}(x^2 + 9)^{3/2} + C$",
          "simple": "Cuando solo te falta el $2$ para completar la derivada de adentro, multiplicas por $2$ adentro y $1/2$ afuera y sumas $1$ al exponente de inmediato."
        }
      ],
      "methodId": "sustitucion-u"
    },
    {
      "title": "Ejemplo 2: Integración por Partes de un producto algebraico-exponencial",
      "problem": "Calcula la integral indefinida: $$\\int x \\cdot e^{2x}\\,dx$$",
      "steps": [
        {
          "title": "Paso 1: Elegir u y dv mediante el criterio ILATE",
          "math": "u = x \\implies du = dx \\quad ; \\quad dv = e^{2x}\\,dx \\implies v = \\frac{1}{2}e^{2x}",
          "reason": "x es Algebraica (A) y e^(2x) es Exponencial (E); como A va antes que E en ILATE, elegimos u = x."
        },
        {
          "title": "Paso 2: Aplicar la fórmula u·v - ∫ v du",
          "math": "\\int x\\,e^{2x}\\,dx = x\\left(\\frac{1}{2}e^{2x}\\right) - \\int \\frac{1}{2}e^{2x}\\,dx",
          "reason": "Observa que la nueva integral ya no tiene el factor x y es inmediata."
        },
        {
          "title": "Paso 3: Resolver la integral restante y simplificar",
          "math": "\\frac{1}{2}x\\,e^{2x} - \\frac{1}{2}\\left(\\frac{1}{2}e^{2x}\\right) + C = \\frac{1}{2}x\\,e^{2x} - \\frac{1}{4}e^{2x} + C = \\frac{e^{2x}}{4}(2x - 1) + C",
          "reason": "Integramos e^(2x) nuevamente dividiendo entre 2."
        }
      ],
      "graphPayload": {
        "kind": "integral",
        "expr": "x*exp(2*x)",
        "integralA": 0,
        "integralB": 1,
        "showIntegral": true
      },
      "simple": "Con ILATE elegimos $u = x$ (porque al derivarlo baja a $1$ y desaparece) y $dv = e^{2x}dx$ (fácil de integrar dividiendo entre $2$); luego aplicamos $uv - \\int v\\,du$.",
      "alternativeMethods": [
        {
          "methodId": "metodo-tabular-di",
          "badge": "Método 2 · Método Tabular (DI)",
          "title": "Dos columnas: derivar $x$ hasta $0$ e integrar $e^{2x}$ con signos $+, -$",
          "when": "Mucho más rápido y visual, especialmente si fuera $x^2 e^{2x}$ o $x^3 e^{2x}$.",
          "steps": [
            "Columna D (derivar): $x \\to 1 \\to 0$. Columna I (integrar): $e^{2x} \\to \\frac{1}{2}e^{2x} \\to \\frac{1}{4}e^{2x}$.",
            "Multiplica en diagonal hacia abajo: $+\\;x\\cdot(\\frac{1}{2}e^{2x})\\;-\\;1\\cdot(\\frac{1}{4}e^{2x}) + C$.",
            "Factoriza: $\\frac{e^{2x}}{4}(2x - 1) + C$."
          ],
          "result": "$\\frac{e^{2x}}{4}(2x - 1) + C$",
          "simple": "Con la tabla DI solo derivas una columna, integras la otra y multiplicas en diagonal alternando $+$ y $-$."
        },
        {
          "methodId": "integracion-partes-ilate",
          "badge": "Método 3 · Coeficientes indeterminados (Ax + B)e²ˣ",
          "title": "Derivar $(Ax + B)e^{2x}$ e igualar con $x e^{2x}$",
          "when": "Sin integración por partes ni tablas.",
          "steps": [
            "$\\frac{d}{dx}[(Ax + B)e^{2x}] = (2Ax + A + 2B)e^{2x}$.",
            "Igualando con $x e^{2x}$: $2A = 1 \\implies A = \\frac{1}{2}$, y $A + 2B = 0 \\implies B = -\\frac{1}{4}$."
          ],
          "result": "$(\\frac{1}{2}x - \\frac{1}{4})e^{2x} + C$",
          "simple": "Propones $(Ax+B)e^{2x}$, derivas y encuentras $A=1/2, B=-1/4$ igualando coeficientes."
        }
      ],
      "methodId": "integracion-partes-ilate"
    },
    {
      "title": "Ejemplo 3: Antiderivada clásica de ln(x) mediante integración por partes",
      "problem": "Halla $\\int \\ln(x)\\,dx$ para $x > 0$ aplicando integración por partes.",
      "steps": [
        {
          "title": "Paso 1: Elegir u = ln(x) (L en ILATE) y dv = 1 dx",
          "math": "u = \\ln(x) \\implies du = \\frac{1}{x}\\,dx \\quad ; \\quad dv = dx \\implies v = x",
          "reason": "Aunque no aparezca explícitamente otro factor, tomamos dv = dx cuya primitiva es x."
        },
        {
          "title": "Paso 2: Aplicar la fórmula y verificar derivando",
          "math": "\\int \\ln(x)\\,dx = x\\ln(x) - \\int x \\cdot \\frac{1}{x}\\,dx = x\\ln(x) - \\int 1\\,dx = x\\ln(x) - x + C",
          "reason": "Derivando: (1)·ln(x) + x·(1/x) - 1 = ln(x) + 1 - 1 = ln(x)."
        }
      ],
      "simple": "Aunque $\\ln(x)$ parece estar solo, lo multiplicamos por un $1$ invisible: tomamos $u = \\ln(x)$ porque sabemos derivarlo a $1/x$ y $dv = 1\\,dx$ que integra a $x$; así $v\\,du$ cancela las $x$ dejando $\\int 1\\,dx = x$.",
      "alternativeMethods": [
        {
          "methodId": "sustitucion-radical",
          "badge": "Método 2 · Sustitución exponencial t = ln(x) + Partes en teᵗ",
          "title": "Cambiar $x = e^t$ para transformar $\\ln x$ en exponencial",
          "when": "Conexión elegante que convierte $\\int \\ln x\\,dx$ en $\\int t\\,e^t\\,dt$.",
          "steps": [
            "Sea $t = \\ln(x)$, luego $x = e^t$ y $dx = e^t\\,dt$.",
            "Integral nueva: $\\int t\\,e^t\\,dt$. Por tabular: D=[$t, 1, 0$], I=[$e^t, e^t, e^t$] $\\implies (t - 1)e^t + C$.",
            "Vuelve a $x$: $(\\ln(x) - 1)x + C = x\\ln(x) - x + C$."
          ],
          "result": "$x\\ln(x) - x + C$",
          "simple": "Haciendo $t = \\ln(x)$ conviertes el logaritmo en la famosa integral tabular $t\\,e^t$, que da $(t-1)e^t$, es decir $x\\ln x - x$."
        },
        {
          "methodId": "coeficientes-indeterminados",
          "badge": "Método 3 · Ingeniería inversa desde la regla del producto",
          "title": "Derivar el candidato $x\\ln(x)$ y corregir el $+1$ sobrante",
          "when": "Forma rapidísima de recordar o deducir $\\int \\ln(x)\\,dx$ en un examen.",
          "steps": [
            "Prueba derivar $x\\ln(x)$: $(x\\ln x)' = 1\\cdot\\ln(x) + x\\cdot\\frac{1}{x} = \\ln(x) + 1$.",
            "Como nos sobró un $+1$, basta restar su antiderivada ($x$): $\\frac{d}{dx}(x\\ln(x) - x) = \\ln(x) + 1 - 1 = \\ln(x)$."
          ],
          "result": "$x\\ln(x) - x + C$",
          "simple": "Al derivar $x\\ln x$ sale $\\ln x + 1$; como sobra $1$, restas $x$ y te queda exacto $x\\ln x - x + C$."
        }
      ],
      "methodId": "integracion-partes-ilate"
    }
  ],
  "commonMistakes": [
    {
      "wrong": "Sacar una expresión con la variable $x$ fuera del símbolo de integral para compensar el diferencial: $\\int e^{x^2}\\,dx = \\frac{1}{2x} \\int 2x\\,e^{x^2}\\,dx$.",
      "correct": "Solo las **constantes numéricas** pueden salir o entrar como factores del signo $\\int$. La integral $\\int e^{x^2}\\,dx$ no tiene antiderivada elemental porque falta el factor $x$ en el integrando.",
      "why": "La propiedad de linealidad $\\int c\\,f(x)\\,dx = c\\int f(x)\\,dx$ es exclusiva para constantes $c$ independientes de $x$.",
      "simple": "Solo los números puros ($2, -5, \\pi$) pueden salir o entrar del signo integral; jamás saques afuera una variable $x$.",
      "methodId": "sustitucion-u"
    },
    {
      "wrong": "Olvidar regresar de la variable auxiliar $u$ a la variable original $x$ al finalizar una integral indefinida.",
      "correct": "Toda integral indefinida planteada en $x$ debe entregarse finalmente en función de $x$ reemplazando $u = g(x)$.",
      "why": "$u$ es un andamio temporal introducido por nosotros, no la variable del problema.",
      "simple": "Si el ejercicio empezó con la letra $x$, la respuesta final siempre tiene que regresar a $x$, nunca quedarse en $u$.",
      "methodId": "sustitucion-u"
    }
  ],
  "exercises": [
    {
      "id": "int-2-ex1",
      "level": "basico",
      "statement": "Resuelve por sustitución (con $C = 0$) la integral: $\\int 2x(x^2 + 1)^3\\,dx$",
      "answer": "((x^2 + 1)^4)/4",
      "alternatives": [
        "(x^2+1)^4/4",
        "0.25*(x^2+1)^4",
        "(1/4)*(x^2+1)^4"
      ],
      "placeholder": "Ej: (x^2 + 1)^4 / 4",
      "hints": [
        "Toma el cambio de variable $u = x^2 + 1$.",
        "Observa que $du = 2x\\,dx$, que aparece exactamente en el integrando.",
        "Integra $\\int u^3\\,du = \\frac{u^4}{4}$ y regresa a la variable $x$."
      ],
      "solutionSteps": [
        "Sea $u = x^2 + 1 \\implies du = 2x\\,dx$.",
        "$\\int u^3\\,du = \\frac{u^4}{4} = \\frac{(x^2 + 1)^4}{4}$."
      ],
      "reviewTip": "Identifica $u = x^2 + 1$ y $du = 2x\\,dx$; al integrar $u^3$, el resultado es $u^4 / 4$.",
      "whyCorrect": "¡Perfecto! Reconociste de inmediato la estructura $\\int u^3\\,du$.",
      "methodId": "sustitucion-u",
      "hintsByMethod": {
        "sustitucion-u": [
          "Toma el cambio de variable $u = x^2 + 1$.",
          "Observa que $du = 2x\\,dx$, que aparece exactamente en el integrando.",
          "Integra $\\int u^3\\,du = \\frac{u^4}{4}$ y regresa a la variable $x$."
        ],
        "sustitucion-radical": [
          "Usando el enfoque **Cambiar TODA la raíz ($t = \\sqrt{g(x)}$ o $t^2 = g(x)$) y sustitución algebraica extra**: Haz $t = \\sqrt{\\dots}$, eleva al cuadrado para quitar la raíz y diferencia implícitamente ($2t\\,dt = \\dots$).",
          "Observa que $du = 2x\\,dx$, que aparece exactamente en el integrando.",
          "Integra $\\int u^3\\,du = \\frac{u^4}{4}$ y regresa a la variable $x$."
        ],
        "sustitucion-trigonometrica-y-tcp": [
          "Enfoque alternativo (**Sustitución trigonométrica y TCP**): Si hay $ax^2 + bx + c$, completa el cuadrado primero para quitar el término lineal.",
          "Observa que $du = 2x\\,dx$, que aparece exactamente en el integrando.",
          "Integra $\\int u^3\\,du = \\frac{u^4}{4}$ y regresa a la variable $x$."
        ]
      }
    },
    {
      "id": "int-2-ex2",
      "level": "intermedio",
      "statement": "Halla la antiderivada principal (con $C = 0$) mediante cambio de variable de: $\\int \\frac{2x}{x^2 + 4}\\,dx$",
      "answer": "ln(x^2 + 4)",
      "alternatives": [
        "ln(x^2+4)"
      ],
      "placeholder": "Ej: ln(x^2 + 4)",
      "hints": [
        "Elige como $u$ el denominador: $u = x^2 + 4$.",
        "Su diferencial es $du = 2x\\,dx$, que coincide exactamente con el numerador.",
        "Aplica $\\int \\frac{du}{u} = \\ln|u|$ (nota que $x^2 + 4 > 0$ siempre)."
      ],
      "solutionSteps": [
        "Con $u = x^2 + 4$, tenemos $du = 2x\\,dx$.",
        "La integral se transforma en $\\int \\frac{du}{u} = \\ln|u| + C = \\ln(x^2 + 4) + C$ (pues $x^2 + 4 > 0$ para todo $x \\in \\mathbb{R}$); tomando $C = 0$ resulta $\\ln(x^2 + 4)$."
      ],
      "reviewTip": "Cuando el numerador es la derivada exacta del denominador ($\\frac{u'}{u}$), la antiderivada general es $\\ln|u| + C$; si $u > 0$ en todo el dominio (como $x^2 + 4 > 0$), puede omitirse el valor absoluto.",
      "whyCorrect": "¡Muy bien! Aplicaste el patrón logarítmico $\\int \\frac{u'}{u}\\,dx = \\ln|u| + C$.",
      "methodId": "sustitucion-u",
      "hintsByMethod": {
        "sustitucion-u": [
          "Elige como $u$ el denominador: $u = x^2 + 4$.",
          "Su diferencial es $du = 2x\\,dx$, que coincide exactamente con el numerador.",
          "Aplica $\\int \\frac{du}{u} = \\ln|u|$ (nota que $x^2 + 4 > 0$ siempre)."
        ],
        "sustitucion-radical": [
          "Usando el enfoque **Cambiar TODA la raíz ($t = \\sqrt{g(x)}$ o $t^2 = g(x)$) y sustitución algebraica extra**: Haz $t = \\sqrt{\\dots}$, eleva al cuadrado para quitar la raíz y diferencia implícitamente ($2t\\,dt = \\dots$).",
          "Su diferencial es $du = 2x\\,dx$, que coincide exactamente con el numerador.",
          "Aplica $\\int \\frac{du}{u} = \\ln|u|$ (nota que $x^2 + 4 > 0$ siempre)."
        ]
      }
    },
    {
      "id": "int-2-ex3",
      "level": "avanzado",
      "statement": "Utiliza **integración por partes** para hallar la antiderivada principal (con $C = 0$) de: $\\int x \\cdot e^x\\,dx$",
      "answer": "x*exp(x) - exp(x)",
      "alternatives": [
        "x*e^x - e^x",
        "(x - 1)*e^x",
        "(x-1)*exp(x)",
        "e^x*(x-1)",
        "x*e^x-e^x"
      ],
      "placeholder": "Ej: x*e^x - e^x",
      "hints": [
        "Por ILATE, elige $u = x$ ($du = dx$) y $dv = e^x\\,dx$ ($v = e^x$).",
        "Sustituye en $u \\cdot v - \\int v\\,du = x\\,e^x - \\int e^x\\,dx$.",
        "Resuelve la última integral $\\int e^x\\,dx = e^x$."
      ],
      "solutionSteps": [
        "Elegimos $u = x \\implies du = dx$ y $dv = e^x\\,dx \\implies v = e^x$.",
        "Aplicando por partes: $\\int x\\,e^x\\,dx = x\\,e^x - \\int e^x\\,dx = x\\,e^x - e^x = (x - 1)e^x$."
      ],
      "reviewTip": "Recuerda la fórmula $\\int u\\,dv = u \\cdot v - \\int v\\,du$ con $u = x$ y $v = e^x$.",
      "whyCorrect": "¡Excelente! Al derivar $(x - 1)e^x$ con la regla del producto se obtiene $1\\cdot e^x + (x-1)e^x = x\\,e^x$.",
      "methodId": "integracion-partes-ilate",
      "hintsByMethod": {
        "integracion-partes-ilate": [
          "Por ILATE, elige $u = x$ ($du = dx$) y $dv = e^x\\,dx$ ($v = e^x$).",
          "Sustituye en $u \\cdot v - \\int v\\,du = x\\,e^x - \\int e^x\\,dx$.",
          "Resuelve la última integral $\\int e^x\\,dx = e^x$."
        ],
        "sustitucion-u": [
          "Usando el enfoque **Cambio de variable clásico vs. sustitución mental directa**: Elige $u$ igual al interior de la raíz, potencia, ángulo o exponente.",
          "Sustituye en $u \\cdot v - \\int v\\,du = x\\,e^x - \\int e^x\\,dx$.",
          "Resuelve la última integral $\\int e^x\\,dx = e^x$."
        ],
        "sustitucion-radical": [
          "Enfoque alternativo (**Sustitución Radical Racionalizadora**): Haz $t = \\sqrt{\\dots}$, eleva al cuadrado para quitar la raíz y diferencia implícitamente ($2t\\,dt = \\dots$).",
          "Sustituye en $u \\cdot v - \\int v\\,du = x\\,e^x - \\int e^x\\,dx$.",
          "Resuelve la última integral $\\int e^x\\,dx = e^x$."
        ]
      }
    },
    {
      "id": "int-2-ex4",
      "level": "intermedio",
      "statement": "La velocidad de transmisión en una red sigue $f(t) = 6t(t^2 + 1)^2\\text{ MB/s}$. Usando cambio de variable $u = t^2 + 1$, calcula los megabytes transmitidos entre $t = 0$ y $t = 1$: $\\int_0^1 6t(t^2 + 1)^2\\,dt$.",
      "answer": "7",
      "alternatives": [
        "7"
      ],
      "placeholder": "Megabytes acumulados...",
      "whyCorrect": "Con $u = t^2 + 1$, $du = 2t\\,dt$ y los límites cambian de $[0, 1]$ a $[1, 2]$: $\\int_1^2 3u^2\\,du = [u^3]_1^2 = 8 - 1 = 7\\text{ MB}$.",
      "reviewTip": "Al usar sustitución en una integral definida, cambia también los límites de integración a la nueva variable $u$.",
      "hints": [
        "Define $u = t^2 + 1$, entonces $du = 2t\\,dt$ (así que $6t\\,dt = 3\\,du$).",
        "Cambia límites: si $t=0 \\Rightarrow u=1$; si $t=1 \\Rightarrow u=2$.",
        "Evalúa $\\int_1^2 3u^2\\,du = 2^3 - 1^3$."
      ],
      "solutionSteps": [
        "Sustitución $u = t^2 + 1, du = 2t\\,dt$: $\\int_1^2 3u^2\\,du = \\left[u^3\\right]_1^2 = 2^3 - 1^3 = 7$."
      ],
      "methodId": "sustitucion-u",
      "hintsByMethod": {
        "sustitucion-u": [
          "Define $u = t^2 + 1$, entonces $du = 2t\\,dt$ (así que $6t\\,dt = 3\\,du$).",
          "Cambia límites: si $t=0 \\Rightarrow u=1$; si $t=1 \\Rightarrow u=2$.",
          "Evalúa $\\int_1^2 3u^2\\,du = 2^3 - 1^3$."
        ],
        "sustitucion-radical": [
          "Usando el enfoque **Cambiar TODA la raíz ($t = \\sqrt{g(x)}$ o $t^2 = g(x)$) y sustitución algebraica extra**: Haz $t = \\sqrt{\\dots}$, eleva al cuadrado para quitar la raíz y diferencia implícitamente ($2t\\,dt = \\dots$).",
          "Cambia límites: si $t=0 \\Rightarrow u=1$; si $t=1 \\Rightarrow u=2$.",
          "Evalúa $\\int_1^2 3u^2\\,du = 2^3 - 1^3$."
        ],
        "integracion-partes-ilate": [
          "Enfoque alternativo (**Integración por Partes (Fórmula ILATE)**): Asigna $u$ según ILATE y $dv$ con el resto.",
          "Cambia límites: si $t=0 \\Rightarrow u=1$; si $t=1 \\Rightarrow u=2$.",
          "Evalúa $\\int_1^2 3u^2\\,du = 2^3 - 1^3$."
        ]
      }
    },
    {
      "id": "int-2-ex5",
      "level": "avanzado",
      "statement": "Un modelo termodinámico evalúa el trabajo acumulado mediante $W = \\int_0^1 x\\,e^x\\,dx$. Aplica integración por partes para hallar el valor numérico exacto de $W$.",
      "answer": "1",
      "alternatives": [
        "1"
      ],
      "placeholder": "Valor exacto de W...",
      "whyCorrect": "Tomando $u = x$ y $dv = e^x\\,dx$, por partes se obtiene $[x\\,e^x - e^x]_0^1 = (1\\cdot e - e) - (0 - e^0) = 0 - (-1) = 1$.",
      "reviewTip": "Aplica $\\int u\\,dv = uv - \\int v\\,du$ eligiendo $u = x$ para que desaparezca al derivar.",
      "hints": [
        "Elige $u = x$ ($du = dx$) y $dv = e^x\\,dx$ ($v = e^x$).",
        "La antiderivada es $x\\,e^x - \\int e^x\\,dx = (x - 1)e^x$.",
        "Evalúa en el extremo superior $x = 1$ y resta en $x = 0$."
      ],
      "solutionSteps": [
        "Por partes: $\\left[x\\,e^x - e^x\\right]_0^1 = (e - e) - (0 - 1) = 0 + 1 = 1$."
      ],
      "methodId": "integracion-partes-ilate",
      "hintsByMethod": {
        "integracion-partes-ilate": [
          "Elige $u = x$ ($du = dx$) y $dv = e^x\\,dx$ ($v = e^x$).",
          "La antiderivada es $x\\,e^x - \\int e^x\\,dx = (x - 1)e^x$.",
          "Evalúa en el extremo superior $x = 1$ y resta en $x = 0$."
        ],
        "sustitucion-u": [
          "Usando el enfoque **Cambio de variable clásico vs. sustitución mental directa**: Elige $u$ igual al interior de la raíz, potencia, ángulo o exponente.",
          "La antiderivada es $x\\,e^x - \\int e^x\\,dx = (x - 1)e^x$.",
          "Evalúa en el extremo superior $x = 1$ y resta en $x = 0$."
        ],
        "metodo-tabular-di": [
          "Enfoque alternativo (**Método Tabular (Método DI Ultra-Rápido)**): Columna D: escribe $u$ y deriva hacia abajo hasta llegar a $0$.",
          "La antiderivada es $x\\,e^x - \\int e^x\\,dx = (x - 1)e^x$.",
          "Evalúa en el extremo superior $x = 1$ y resta en $x = 0$."
        ]
      }
    },
    {
      "id": "int-2-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Calcula la antiderivada principal (con $C = 0$): $$\\int 3x^2(x^3 + 2)^4\\,dx$$",
      "answer": "((x^3 + 2)^5)/5",
      "alternatives": [
        "(x^3+2)^5/5",
        "(1/5)*(x^3 + 2)^5"
      ],
      "placeholder": "Ej: ((x^3 + 2)^5)/5",
      "whyCorrect": "Con $u = x^3 + 2$ y $du = 3x^2\\,dx$, la integral se vuelve $\\int u^4\\,du = \\frac{u^5}{5} = \\frac{(x^3 + 2)^5}{5}$.",
      "reviewTip": "Identifica la función interna $u = x^3 + 2$ cuya derivada $3x^2$ ya aparece multiplicando en el integrando.",
      "hints": [
        "Elige el cambio de variable $u = x^3 + 2$.",
        "Calcula su diferencial: $du = 3x^2\\,dx$, que coincide exactamente con el factor restante.",
        "Integra $\\int u^4\\,du = \\frac{u^5}{5}$ y sustituye de regreso $u = x^3 + 2$."
      ],
      "solutionSteps": [
        "Definimos $u = x^3 + 2$, por lo que $du = 3x^2\\,dx$.",
        "Reescribimos e integramos en términos de $u$: $\\int u^4\\,du = \\frac{u^5}{5} + C$.",
        "Volvemos a la variable original (con $C = 0$): $\\frac{(x^3 + 2)^5}{5}$."
      ],
      "methodId": "sustitucion-u",
      "hintsByMethod": {
        "sustitucion-u": [
          "Elige el cambio de variable $u = x^3 + 2$.",
          "Calcula su diferencial: $du = 3x^2\\,dx$.",
          "Integra $\\int u^4\\,du = \\frac{u^5}{5}$ y sustituye de regreso $u = x^3 + 2$."
        ],
        "coeficientes-indeterminados": [
          "Propón una primitiva de la forma $A(x^3 + 2)^5$.",
          "Deriva con regla de la cadena: $5A(x^3 + 2)^4 \\cdot 3x^2 = 15A x^2(x^3 + 2)^4$.",
          "Iguala $15A = 3 \\implies A = \\frac{1}{5}$, dando $\\frac{(x^3 + 2)^5}{5}$."
        ]
      }
    },
    {
      "id": "int-2-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Evalúa $$\\int_{0}^{\\pi/2} \\operatorname{sen}(x)\\cos^2(x)\\,dx$$",
      "answer": "1/3",
      "alternatives": [
        "1/3",
        "0.3333"
      ],
      "placeholder": "Ej: 1/3",
      "whyCorrect": "Con $u = \\cos(x)$ y $du = -\\operatorname{sen}(x)\\,dx$, los límites pasan de $[0, \\pi/2]$ a $[1, 0]$, resultando $\\int_{0}^{1} u^2\\,du = \\frac{1}{3}$.",
      "reviewTip": "Al cambiar a $u = \\cos(x)$ recuerda el signo negativo de $du = -\\operatorname{sen}(x)\\,dx$ y actualiza los límites de integración.",
      "hints": [
        "Toma $u = \\cos(x)$, cuyo diferencial es $du = -\\operatorname{sen}(x)\\,dx$.",
        "Transforma los límites: para $x = 0$, $u = 1$; para $x = \\frac{\\pi}{2}$, $u = 0$.",
        "Evalúa $\\int_{1}^{0} (-u^2)\\,du = \\int_{0}^{1} u^2\\,du = \\left[\\frac{u^3}{3}\\right]_{0}^{1}$."
      ],
      "solutionSteps": [
        "Sustituimos $u = \\cos(x) \\implies du = -\\operatorname{sen}(x)\\,dx$, con $u(0) = 1$ y $u(\\pi/2) = 0$.",
        "Reescribimos la integral definida e invertimos los límites con el signo menos: $\\int_{1}^{0} (-u^2)\\,du = \\int_{0}^{1} u^2\\,du$.",
        "Evaluamos por Barrow: $\\left[\\frac{u^3}{3}\\right]_{0}^{1} = \\frac{1}{3} - 0 = \\frac{1}{3}$."
      ],
      "methodId": "sustitucion-u",
      "hintsByMethod": {
        "sustitucion-u": [
          "Toma $u = \\cos(x)$, cuyo diferencial es $du = -\\operatorname{sen}(x)\\,dx$.",
          "Transforma los límites: $u(0) = 1$ y $u(\\pi/2) = 0$.",
          "Evalúa $\\int_{0}^{1} u^2\\,du = \\frac{1}{3}$."
        ],
        "coeficientes-indeterminados": [
          "Propón $F(x) = A\\cos^3(x)$ y deriva: $F'(x) = -3A\\cos^2(x)\\operatorname{sen}(x)$.",
          "Iguala $-3A = 1 \\implies A = -\\frac{1}{3}$, luego $F(x) = -\\frac{1}{3}\\cos^3(x)$.",
          "Evalúa $F(\\pi/2) - F(0) = 0 - \\left(-\\frac{1}{3}\\right) = \\frac{1}{3}$."
        ]
      }
    },
    {
      "id": "int-2-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Calcula la antiderivada principal (con $C = 0$) para $x > 0$: $$\\int \\ln(x)\\,dx$$",
      "answer": "x*ln(x) - x",
      "alternatives": [
        "x*ln(x)-x",
        "x*(ln(x) - 1)"
      ],
      "placeholder": "Ej: x*ln(x) - x",
      "whyCorrect": "Aplicando integración por partes con $u = \\ln(x)$ y $dv = dx$, queda $x\\ln(x) - \\int x\\cdot\\frac{1}{x}\\,dx = x\\ln(x) - x$.",
      "reviewTip": "Según ILATE, elige $u = \\ln(x)$ (logarítmica) y $dv = 1\\,dx$ (algebraica).",
      "hints": [
        "Aplica integración por partes con $u = \\ln(x)$ y $dv = dx$.",
        "Calcula $du = \\frac{1}{x}\\,dx$ y $v = x$.",
        "Sustituye en $uv - \\int v\\,du = x\\ln(x) - \\int 1\\,dx$."
      ],
      "solutionSteps": [
        "Elegimos por ILATE: $u = \\ln(x) \\implies du = \\frac{1}{x}\\,dx$, y $dv = dx \\implies v = x$.",
        "Aplicamos la fórmula $\\int u\\,dv = uv - \\int v\\,du$: $x\\ln(x) - \\int x \\cdot \\frac{1}{x}\\,dx = x\\ln(x) - \\int 1\\,dx$.",
        "Integramos el término restante (con $C = 0$): $x\\ln(x) - x$."
      ],
      "methodId": "integracion-partes-ilate",
      "hintsByMethod": {
        "integracion-partes-ilate": [
          "Aplica integración por partes con $u = \\ln(x)$ y $dv = dx$.",
          "Calcula $du = \\frac{1}{x}\\,dx$ y $v = x$.",
          "Sustituye en $uv - \\int v\\,du = x\\ln(x) - \\int 1\\,dx = x\\ln(x) - x$."
        ],
        "metodo-tabular-di": [
          "Coloca $D: \\ln(x) \\to \\frac{1}{x}$ e $I: 1 \\to x$ y detente en la segunda fila al ver que el producto horizontal se simplifica.",
          "Diagonal positiva: $+x\\ln(x)$; integral horizontal negativa: $-\\int x\\cdot\\frac{1}{x}\\,dx = -\\int 1\\,dx$.",
          "Obtienes $x\\ln(x) - x$."
        ]
      }
    },
    {
      "id": "int-2-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "sustitucion-radical",
      "statement": "Evalúa mediante sustitución radical la integral definida: $$\\int_{0}^{3} x\\sqrt{x + 1}\\,dx$$",
      "placeholder": "Ej: 116/15",
      "answer": "116/15",
      "alternatives": [
        "116/15",
        "7.7333"
      ],
      "hints": [
        "Define la sustitución radical $u = \\sqrt{x + 1}$ (con $u \\ge 0$), de modo que $u^2 = x + 1$, $x = u^2 - 1$ y $dx = 2u\\,du$.",
        "Actualiza los límites de integración: para $x = 0$ es $u = 1$, y para $x = 3$ es $u = 2$.",
        "Integra el polinomio resultante $2\\int_{1}^{2} (u^4 - u^2)\\,du$ mediante la Regla de Barrow."
      ],
      "hintsByMethod": {
        "sustitucion-radical": [
          "Haz $u = \\sqrt{x + 1} \\implies x = u^2 - 1$ y $dx = 2u\\,du$, con límites $u \\in [1, 2]$.",
          "Transforma el integrando: $x\\sqrt{x + 1}\\,dx = (u^2 - 1)\\cdot u \\cdot 2u\\,du = 2(u^4 - u^2)\\,du$.",
          "Evalúa $2\\left[\\frac{u^5}{5} - \\frac{u^3}{3}\\right]_{1}^{2} = 2\\left(\\frac{31}{5} - \\frac{7}{3}\\right) = \\frac{116}{15}$."
        ],
        "sustitucion-u": [
          "Alternativamente haz $w = x + 1 \\implies x = w - 1$, $dw = dx$, con $w \\in [1, 4]$.",
          "Expande $(w - 1)w^{1/2} = w^{3/2} - w^{1/2}$.",
          "Integra $\\left[\\frac{2}{5}w^{5/2} - \\frac{2}{3}w^{3/2}\\right]_{1}^{4} = \\frac{62}{5} - \\frac{14}{3} = \\frac{116}{15}$."
        ]
      },
      "solutionSteps": [
        "Definimos $u = \\sqrt{x + 1}$ en $[0, 3]$ ($u \\ge 1 > 0$). Elevando al cuadrado: $x = u^2 - 1 \\implies dx = 2u\\,du$.",
        "Cambiamos los límites: $x = 0 \\implies u = 1$ y $x = 3 \\implies u = 2$. La integral pasa a $\\int_{1}^{2} (u^2 - 1)\\cdot u \\cdot (2u\\,du) = 2\\int_{1}^{2} (u^4 - u^2)\\,du$.",
        "Aplicamos la Regla de Barrow: $2\\left[\\dfrac{u^5}{5} - \\dfrac{u^3}{3}\\right]_{1}^{2} = 2\\left[\\left(\\dfrac{32}{5} - \\dfrac{8}{3}\\right) - \\left(\\dfrac{1}{5} - \\dfrac{1}{3}\\right)\\right] = 2\\left(\\dfrac{31}{5} - \\dfrac{7}{3}\\right) = 2\\left(\\dfrac{58}{15}\\right) = \\dfrac{116}{15}$. $\\therefore$ La integral vale $\\dfrac{116}{15}$. $\\blacksquare$"
      ],
      "whyCorrect": "Con $u = \\sqrt{x + 1}$ la integral se convierte en $2\\int_1^2 (u^4 - u^2)\\,du = \\frac{116}{15}$.",
      "reviewTip": "La sustitución $u = \\sqrt{x + 1}$ elimina por completo los exponentes fraccionarios y reduce el problema a un polinomio puro."
    },
    {
      "id": "int-2-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "metodo-tabular-di",
      "statement": "Evalúa mediante integración por partes (o método tabular) el valor exacto en términos de $\\pi$: $$\\int_{0}^{\\pi} x^2 \\operatorname{sen}(x)\\,dx$$",
      "placeholder": "Ej: pi^2 - 4",
      "answer": "pi^2 - 4",
      "alternatives": [
        "pi^2-4",
        "5.8696"
      ],
      "hints": [
        "Como $x^2$ se anula al derivarse $3$ veces y $\\operatorname{sen}(x)$ se integra fácilmente, el método tabular (D-I) resuelve la integral en un solo cuadro.",
        "Columna D: $x^2 \\to 2x \\to 2 \\to 0$; Columna I: $\\operatorname{sen}(x) \\to -\\cos(x) \\to -\\operatorname{sen}(x) \\to \\cos(x)$ con signos alternados $+, -, +$.",
        "Obtienes la antiderivada $F(x) = -x^2\\cos(x) + 2x\\operatorname{sen}(x) + 2\\cos(x)$; evalúa $F(\\pi) - F(0)$ con cuidado en el signo de $F(0)$."
      ],
      "hintsByMethod": {
        "metodo-tabular-di": [
          "Construye la tabla D-I hasta llegar a $0$: $(+)(x^2)(-\\cos x)$, $(-)(2x)(-\\operatorname{sen} x)$ y $(+)(2)(\\cos x)$.",
          "Antiderivada exacta: $F(x) = -x^2\\cos(x) + 2x\\operatorname{sen}(x) + 2\\cos(x)$.",
          "Evalúa $F(\\pi) - F(0) = (\\pi^2 - 2) - (2) = \\pi^2 - 4$."
        ],
        "integracion-partes-ilate": [
          "Primera aplicación ($u = x^2, dv = \\operatorname{sen}(x)\\,dx$): $[-x^2\\cos x]_0^\\pi + 2\\int_0^\\pi x\\cos(x)\\,dx = \\pi^2 + 2\\int_0^\\pi x\\cos(x)\\,dx$.",
          "Segunda aplicación ($u = x, dv = \\cos(x)\\,dx$): $\\int_0^\\pi x\\cos(x)\\,dx = [x\\operatorname{sen} x]_0^\\pi - \\int_0^\\pi \\operatorname{sen}(x)\\,dx = 0 - 2 = -2$.",
          "Combina ambos resultados: $\\pi^2 + 2(-2) = \\pi^2 - 4$."
        ]
      },
      "solutionSteps": [
        "Aplicamos el método tabular D-I con $u = x^2$ (derivar) y $dv = \\operatorname{sen}(x)\\,dx$ (integrar): las diagonales con signos $+, -, +$ producen la antiderivada $F(x) = -x^2\\cos(x) + 2x\\operatorname{sen}(x) + 2\\cos(x)$.",
        "Comprobamos derivando: $F'(x) = (-2x\\cos x + x^2\\operatorname{sen} x) + (2\\operatorname{sen} x + 2x\\cos x) - 2\\operatorname{sen} x = x^2\\operatorname{sen}(x)$.",
        "Aplicamos Barrow en $[0, \\pi]$: $F(\\pi) = -\\pi^2(-1) + 0 + 2(-1) = \\pi^2 - 2$, y $F(0) = 0 + 0 + 2(1) = 2$.",
        "Restamos: $F(\\pi) - F(0) = (\\pi^2 - 2) - 2 = \\pi^2 - 4$. $\\therefore \\int_{0}^{\\pi} x^2\\operatorname{sen}(x)\\,dx = \\pi^2 - 4$. $\\blacksquare$"
      ],
      "whyCorrect": "La antiderivada es $-x^2\\cos x + 2x\\operatorname{sen} x + 2\\cos x$; al evaluar en $\\pi$ resulta $\\pi^2 - 2$ y al restar el valor en $0$ ($2$) queda $\\pi^2 - 4$.",
      "reviewTip": "¡Cuidado en $x = 0$! Aunque $x^2\\cos(0) = 0$, el término $+2\\cos(0)$ vale $2$, no cero."
    }
  ],
  "quiz": [
    {
      "question": "Para resolver la integral $\\int x^2 \\ln(x)\\,dx$ mediante integración por partes (criterio ILATE), ¿cuál es la elección correcta de $u$ y $dv$?",
      "options": [
        "u = ln(x) y dv = x² dx",
        "u = x² y dv = ln(x) dx",
        "u = x² ln(x) y dv = dx",
        "u = x y dv = x ln(x) dx"
      ],
      "correctIndex": 0,
      "explanation": "En el acrónimo ILATE, la función Logarítmica (L) precede a la Algebraica (A), por lo que debemos elegir $u = \\ln(x)$ (cuya derivada es $\\frac{1}{x}\\,dx$) y $dv = x^2\\,dx$.",
      "methodId": "integracion-partes-ilate"
    },
    {
      "question": "¿Cuál es el resultado de $\\int \\cos(5x)\\,dx$?",
      "options": [
        "(1/5) sen(5x) + C",
        "5 sen(5x) + C",
        "-(1/5) sen(5x) + C",
        "sen(5x) + C"
      ],
      "correctIndex": 0,
      "explanation": "Con el cambio $u = 5x$, tenemos $du = 5\\,dx \\implies dx = \\frac{du}{5}$, por lo que $\\int \\cos(5x)\\,dx = \\frac{1}{5}\\,\\text{sen}(5x) + C$.",
      "methodId": "sustitucion-u"
    },
    {
      "methodId": "fracciones-parciales",
      "question": "Al descomponer $\\frac{1}{x^2 - 1} = \\frac{A}{x - 1} + \\frac{B}{x + 1}$ por fracciones parciales, ¿cuánto valen $A$ y $B$?",
      "options": [
        "$A = 1,\\; B = -1$",
        "$A = \\frac{1}{2},\\; B = -\\frac{1}{2}$",
        "$A = \\frac{1}{2},\\; B = \\frac{1}{2}$",
        "$A = -\\frac{1}{2},\\; B = \\frac{1}{2}$"
      ],
      "correctIndex": 1,
      "explanation": "Por Heaviside: en $x = 1$, $A = \\frac{1}{1+1} = \\frac{1}{2}$; en $x = -1$, $B = \\frac{1}{-1-1} = -\\frac{1}{2}$."
    },
    {
      "methodId": "sustitucion-trigonometrica-y-tcp",
      "question": "¿Qué sustitución trigonométrica elimina la raíz en $\\int \\sqrt{9 - x^2}\\,dx$?",
      "options": [
        "$x = 3\\sec\\theta$",
        "$x = 3\\tan\\theta$",
        "$x = 3\\sin\\theta$",
        "$x = 9\\sin\\theta$"
      ],
      "correctIndex": 2,
      "explanation": "Para $\\sqrt{a^2 - x^2}$ con $a = 3$, usamos $x = 3\\sin\\theta$ porque $9 - 9\\sin^2\\theta = 9\\cos^2\\theta$."
    }
  ]
});
})(window.MatInteractiva);
