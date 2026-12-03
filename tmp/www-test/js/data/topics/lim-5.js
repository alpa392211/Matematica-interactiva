/* ==========================================================================
   MATETIC - Tema Autónomo: Límites — Regla de L'Hôpital, Formas Indeterminadas Avanzadas y Órdenes de Infinito
   Archivo: js/data/topics/lim-5.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('limites', {
    "id": "lim-5",
    "title": "Regla de L'Hôpital, Formas Indeterminadas Avanzadas y Órdenes de Infinito",
    "summary": "Resolución sistemática de indeterminaciones 0/0, ∞/∞, 0·∞, ∞-∞, 1^∞, 0^0 e ∞^0 mediante la Regla de L'Hôpital, logaritmos, infinitésimos equivalentes y jerarquía de órdenes de infinito.",
    "graphPreset": "(exp(x) - 1 - x)/(x^2)",
    "interactiveGraph": {
      "mode": "limits",
      "title": "Laboratorio de Indeterminaciones Avanzadas y Regla de L'Hôpital",
      "description": "Explora cómo la función $f(x) = \\frac{e^x - 1 - x}{x^2}$ presenta la forma $\\frac{0}{0}$ en $x = 0$, pero converge suavemente a $L = \\frac{1}{2}$ al acercarse por ambos lados.",
      "fnExpr": "(exp(x) - 1 - x)/(x^2)",
      "initialX0": 0,
      "holeAt": 0,
      "xDomain": [-3, 3],
      "yDomain": [-1, 3],
      "presets": [
        {
          "label": "$\\frac{e^x - 1 - x}{x^2} \\to \\frac{1}{2}$ ($a = 0$)",
          "expr": "(exp(x) - 1 - x)/(x^2)",
          "x0": 0,
          "holeAt": 0
        },
        {
          "label": "$\\frac{\\ln(x)}{x - 1} \\to 1$ ($a = 1$)",
          "expr": "ln(x)/(x - 1)",
          "x0": 1,
          "holeAt": 1
        },
        {
          "label": "$x\\ln(x) \\to 0$ ($a = 0^+$)",
          "expr": "x*ln(x)",
          "x0": 0.05
        },
        {
          "label": "$(1 + 1/x)^x \\to e$ ($x > 0$)",
          "expr": "(1 + 1/x)^x",
          "x0": 2
        }
      ]
    },
    "demoAnimations": [
      "lim-aprox-tabla",
      "lim-epsilon-banda"
    ],
    "theory": {
      "intro": [
        "Al estudiar límites en cálculo aparecen siete **formas indeterminadas** clásicas: $\\frac{0}{0}$, $\\frac{\\infty}{\\infty}$, $0 \\cdot \\infty$, $\\infty - \\infty$, $1^{\\infty}$, $0^{0}$ e $\\infty^{0}$. Cuando las factorizaciones algebraicas o racionalizaciones ya no bastan —por ejemplo con exponenciales, logaritmos y funciones trigonométricas mezcladas— la **Regla de L'Hôpital** convierte el límite de un cociente en el límite del cociente de sus derivadas.",
        "Junto con la transformación logarítmica para potencias indeterminadas, los **órdenes de infinito** (escala de crecimiento asintótico) y los **infinitésimos equivalentes** derivados de los polinomios de Taylor, dispondrás de un arsenal completo para resolver cualquier límite analítico del cálculo universitario."
      ],
      "simpleIntro": "Cuando un límite se atasca en $\\frac{0}{0}$ o $\\frac{\\infty}{\\infty}$ y el álgebra ya no alcanza, la Regla de L'Hôpital te deja derivar el numerador y el denominador por separado para destrabar el valor; y si aparece una potencia rara como $1^\\infty$ o $0^0$, aplicas $\\ln$ para bajarla a un cociente.",
      "prerequisites": [
        "Reglas de derivación de funciones algebraicas, trigonométricas, exponenciales y logarítmicas.",
        "Propiedades de los logaritmos ($\\ln(a^b) = b\\ln a$) y continuidad de la función exponencial $e^u$.",
        "Cálculo de límites básicos, laterales y límites al infinito."
      ],
      "simplePrereqs": "Necesitas saber derivar bien (regla de la cadena incluida), manejar propiedades de $\\ln$ y $e^x$, y distinguir cuándo un límite da realmente indeterminación frente a un resultado directo.",
      "detailedExplanation": [
        "**1. Regla de L'Hôpital para $\\frac{0}{0}$ y $\\frac{\\infty}{\\infty}$:** Si $f$ y $g$ son derivables en un entorno perforado de $a$ (con $g'(x) \\neq 0$), el cociente $\\frac{f(x)}{g(x)}$ produce una forma indeterminada $\\frac{0}{0}$ o $\\frac{\\pm\\infty}{\\pm\\infty}$ cuando $x \\to a$ (incluidos $a = \\pm\\infty$), y existe $\\lim_{x \\to a} \\frac{f'(x)}{g'(x)} = L$ (finito o $\\pm\\infty$), entonces $$\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\lim_{x \\to a} \\frac{f'(x)}{g'(x)} = L$$ Si el nuevo cociente vuelve a ser $\\frac{0}{0}$ o $\\frac{\\infty}{\\infty}$, puede aplicarse la regla de nuevo, verificando la indeterminación en cada paso.",
        "**2. Reducción de $0 \\cdot \\infty$ e $\\infty - \\infty$ a cocientes:** La Regla de L'Hôpital **solo** se aplica a cocientes $\\frac{0}{0}$ o $\\frac{\\infty}{\\infty}$. Para un producto $f(x)\\cdot g(x)$ de tipo $0 \\cdot \\infty$, reescríbelo como $\\frac{f(x)}{1/g(x)}$ o $\\frac{g(x)}{1/f(x)}$, dejando en el denominador el factor más sencillo de derivar (por ejemplo, en $x\\ln x$ conviene bajar $x$ como $1/x$, nunca $\\ln x$). Para una resta $\\infty - \\infty$, busca denominador común, factoriza el término dominante o racionaliza para convertirla en una sola fracción.",
        "**3. Potencias indeterminadas $1^\\infty$, $0^0$ e $\\infty^0$:** Ante $L = \\lim_{x \\to a} [f(x)]^{g(x)}$ con $f(x) > 0$, toma el logaritmo natural: $$\\ln L = \\lim_{x \\to a} g(x)\\ln(f(x))$$ Esto transforma la potencia en un producto de tipo $0 \\cdot \\infty$, que se convierte en cociente y se evalúa con L'Hôpital. Al obtener $\\ln L = K$, **no olvides revertir el logaritmo**: el límite buscado es $L = e^K$.",
        "**4. Jerarquía de Órdenes de Infinito e Infinitésimos Equivalentes:** Cuando $x \\to +\\infty$, las familias elementales crecen con velocidades estrictamente jerarquizadas: para cualesquiera constantes $p > 0$, $q > 0$ y $b > 1$, $$\\ln^p(x) \\ll x^q \\ll b^x \\ll x^x$$ Si el denominador tiene mayor orden que el numerador, el límite es $0$; si es al revés, diverge a $\\infty$. Por otro lado, cerca de $u \\to 0$, equivalencias como $\\operatorname{sen} u \\sim u$, $e^u - 1 \\sim u$, $\\ln(1+u) \\sim u$ y $1 - \\cos u \\sim \\frac{u^2}{2}$ resuelven cocientes en una sola línea."
      ],
      "detailedSimple": [
        "Si al sustituir $a$ obtienes $\\frac{0}{0}$ o $\\frac{\\infty}{\\infty}$, derivas lo de arriba por su lado y lo de abajo por su lado (¡sin usar la regla del cociente!) y vuelves a evaluar. Repites solo si sigue saliendo $\\frac{0}{0}$ o $\\frac{\\infty}{\\infty}$.",
        "Ante $0 \\cdot \\infty$ mandas uno de los dos factores al denominador invertido ($\\frac{1}{1/x}$); ante $\\infty - \\infty$ juntas las fracciones en una sola para obtener $\\frac{0}{0}$ o $\\frac{\\infty}{\\infty}$.",
        "Si hay exponente variable ($1^\\infty$, $0^0$, $\\infty^0$), llamas $L$ al límite, aplicas $\\ln$ para bajar el exponente multiplicando, calculas ese valor $K$ y al final devuelves $e^K$.",
        "En el infinito hay una escalera fija de velocidades: los logaritmos pierden contra cualquier potencia $x^q$, y las potencias pierden contra cualquier exponencial $e^x$ o $b^x$; así puedes predecir muchos límites al instante."
      ],
      "concepts": [
        {
          "title": "1. Las 7 Formas Indeterminadas vs. Formas Determinadas",
          "body": "Las 7 formas verdaderamente indeterminadas son $\\frac{0}{0}$, $\\frac{\\infty}{\\infty}$, $0\\cdot\\infty$, $\\infty - \\infty$, $1^\\infty$, $0^0$ e $\\infty^0$. En contraste, expresiones como $\\infty + \\infty = \\infty$, $0^\\infty = 0$ y $\\frac{1}{0^+} = +\\infty$ **no** son indeterminadas y se deciden directamente.",
          "simple": "Solo 7 combinaciones son indecisas; cosas como $\\infty + \\infty$ o $0^\\infty$ ya tienen resultado definido y nunca requieren L'Hôpital."
        },
        {
          "title": "2. Condición Obligatoria Antes de Aplicar L'Hôpital",
          "body": "En **cada aplicación** de la regla debes confirmar: (i) que el cociente sea forma $\\frac{0}{0}$ o $\\frac{\\infty}{\\infty}$, (ii) que $f$ y $g$ sean derivables en un entorno perforado de $a$ con $g'(x) \\neq 0$ allí, y (iii) que **exista** $\\lim_{x \\to a} \\frac{f'(x)}{g'(x)}$ (finito o $\\pm\\infty$). Si ya no es indeterminado (p. ej. $\\frac{2}{0}$ o $\\frac{3}{5}$), derivar otra vez da una respuesta falsa; y si $\\lim \\frac{f'(x)}{g'(x)}$ oscila y no existe, no implica que el límite original no exista.",
          "simple": "Antes de derivar de nuevo, sustituye siempre: si ya salió un número o algo no indeterminado, detente ahí mismo.",
          "graphLabel": "Ver límite (e^x - 1 - x)/x² en graficador",
          "graphPayload": {
            "kind": "limit",
            "expr": "(exp(x) - 1 - x)/(x^2)",
            "tangentX": 0
          }
        },
        {
          "title": "3. Regla del Producto y Diferencia ($0\\cdot\\infty$ e $\\infty - \\infty$)",
          "body": "Para $0 \\cdot \\infty$, reescribe $f\\cdot g = \\frac{f}{1/g}$. En general, conserva $\\ln(x)$ o $\\arctan(x)$ en el numerador y pasa las potencias algebraicas $x^k$ al denominador como $x^{-k}$, pues al derivar $\\ln x$ desaparece el logaritmo.",
          "simple": "Cuando conviertas $x^k \\ln x$ en fracción, baja siempre $x^k$ como $1/x^k$ y deja $\\ln x$ arriba: al derivar se vuelve puramente algebraico."
        },
        {
          "title": "4. Escala de Órdenes de Infinito ($x \\to +\\infty$)",
          "body": "Para $p, q > 0$ y $b > 1$: $$\\lim_{x \\to \\infty} \\frac{\\ln^p(x)}{x^q} = 0 \\quad ; \\quad \\lim_{x \\to \\infty} \\frac{x^q}{b^x} = 0$$ Cualquier exponencial de base mayor que $1$ supera a cualquier polinomio, y cualquier potencia positiva supera a cualquier potencia de $\\ln x$.",
          "simple": "Al crecer hacia $+\\infty$: exponencial vence a potencia, y potencia vence a logaritmo, sin importar qué exponentes constantes lleven."
        }
      ],
      "theorems": [
        {
          "badge": "Teorema Clave",
          "title": "Teorema del Valor Medio de Cauchy y Demostración de la Regla de L'Hôpital ($0/0$)",
          "hypothesis": "Sean $f, g$ continuas en $[a, b]$, derivables en $(a, b)$ con $g'(x) \\neq 0$, tales que $f(a) = g(a) = 0$ y existe $\\lim_{x \\to a^+} \\frac{f'(x)}{g'(x)} = L$.",
          "statement": "Entonces existe el límite del cociente original y coincide con $L$: $$\\lim_{x \\to a^+} \\frac{f(x)}{g(x)} = \\lim_{x \\to a^+} \\frac{f'(x)}{g'(x)} = L$$",
          "proofSteps": [
            "Para cualquier $x \\in (a, b)$, como $f(a) = g(a) = 0$, podemos escribir $\\frac{f(x)}{g(x)} = \\frac{f(x) - f(a)}{g(x) - g(a)}$.",
            "Por el Teorema del Valor Medio de Cauchy en $[a, x]$, existe un punto intermedio $c \\in (a, x)$ tal que $\\frac{f(x) - f(a)}{g(x) - g(a)} = \\frac{f'(c)}{g'(c)}$.",
            "Cuando $x \\to a^+$, necesariamente $c \\to a^+$ por el Teorema del Emparedado ($a < c < x$).",
            "Tomando límites en ambos lados: $\\lim_{x \\to a^+} \\frac{f(x)}{g(x)} = \\lim_{c \\to a^+} \\frac{f'(c)}{g'(c)} = L$. $\\blacksquare$"
          ],
          "simple": "Cerca de $a$, donde ambas funciones valen cero, el cociente de sus alturas es igual al cociente de sus pendientes en un punto intermedio $c$ que también se pega a $a$."
        },
        {
          "badge": "Atajo de Potencias",
          "title": "Fórmula Exponencial para la Indeterminación $1^\\infty$",
          "hypothesis": "Si $\\lim_{x \\to a} f(x) = 1$ y $\\lim_{x \\to a} g(x) = \\pm\\infty$, y existe $K = \\lim_{x \\to a} g(x)[f(x) - 1]$.",
          "statement": "Entonces el límite de la potencia indeterminada es $$\\lim_{x \\to a} [f(x)]^{g(x)} = e^K = \\exp\\!\\left(\\lim_{x \\to a} g(x)[f(x) - 1]\\right)$$",
          "proofSteps": [
            "Escribimos $[f(x)]^{g(x)} = \\exp\\big(g(x)\\ln(f(x))\\big)$.",
            "Definimos $u = f(x) - 1$, de modo que $u \\to 0$ cuando $x \\to a$, y usamos $\\lim_{u \\to 0} \\frac{\\ln(1 + u)}{u} = 1$.",
            "Reescribimos $g(x)\\ln(f(x)) = g(x)[f(x) - 1] \\cdot \\frac{\\ln(1 + u)}{u} \\to K \\cdot 1 = K$.",
            "Por continuidad de la exponencial, $\\lim_{x \\to a} [f(x)]^{g(x)} = e^K$. $\\blacksquare$"
          ],
          "simple": "En cualquier límite de tipo $1^\\infty$, en lugar de hacer todo el despeje logarítmico puedes multiplicar el exponente $g(x)$ por $(f(x) - 1)$ y elevar $e$ a ese límite."
        }
      ],
      "formulas": [
        {
          "label": "Regla de L'Hôpital (formas $0/0$ e $\\infty/\\infty$)",
          "expr": "\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\lim_{x \\to a} \\frac{f'(x)}{g'(x)}",
          "note": "Requiere forma $0/0$ o $\\infty/\\infty$, derivabilidad en un entorno perforado de $a$ con $g'(x) \\neq 0$ y que exista $\\lim_{x \\to a} \\frac{f'(x)}{g'(x)}$. Deriva numerador y denominador por separado; NO apliques la regla del cociente.",
          "simple": "Solo funciona si al evaluar sale $\\frac{0}{0}$ o $\\frac{\\infty}{\\infty}$; derivas arriba y abajo de forma independiente."
        },
        {
          "label": "Transformación Logarítmica ($1^\\infty$, $0^0$, $\\infty^0$)",
          "expr": "\\lim_{x \\to a} [f(x)]^{g(x)} = \\exp\\!\\left(\\lim_{x \\to a} g(x)\\ln(f(x))\\right)",
          "note": "Recuerda aplicar la exponencial $e^{(\\cdot)}$ al terminar de calcular el límite del logaritmo.",
          "simple": "Bajas el exponente con $\\ln$, hallas el límite $K$ y tu respuesta final es $e^K$."
        },
        {
          "label": "Escala de Infinitos ($x \\to +\\infty$, $p, q > 0$, $b > 1$)",
          "expr": "\\ln^p(x) \\ll x^q \\ll b^x \\ll x^x",
          "note": "Si el numerador es de orden menor que el denominador, el cociente tiende a $0$.",
          "simple": "De menor a mayor rapidez hacia infinito: logaritmos, potencias, exponenciales y $x^x$."
        },
        {
          "label": "Infinitésimos Equivalentes cuando $u \\to 0$",
          "expr": "\\operatorname{sen} u \\sim u \\;;\\; \\tan u \\sim u \\;;\\; e^u - 1 \\sim u \\;;\\; \\ln(1+u) \\sim u \\;;\\; 1 - \\cos u \\sim \\frac{u^2}{2}",
          "note": "Válidos para reemplazar factores en productos y cocientes (ten cuidado en sumas/restas donde se cancelen términos principales).",
          "simple": "Cuando $u$ es diminuto cerca de $0$, estas expresiones curvas se comportan casi igual que polinomios súper simples."
        }
      ]
    },
    "methods": [
      {
        "id": "lhopital-cociente",
        "badge": "Forma 1 · Regla de L'Hôpital directa e iterada",
        "title": "Derivar numerador y denominador por separado en formas $\\frac{0}{0}$ y $\\frac{\\infty}{\\infty}$",
        "when": "Cuando el límite ya es un cociente de tipo $\\frac{0}{0}$ o $\\frac{\\infty}{\\infty}$ con funciones trascendentes o potencias de alto grado.",
        "idea": "Sustituye el cociente de funciones por el cociente de sus derivadas, simplificando algebraicamente después de cada paso y verificando si la indeterminación persiste.",
        "simple": "Comprueba que da $\\frac{0}{0}$ o $\\frac{\\infty}{\\infty}$, deriva arriba y abajo por separado, simplifica y vuelve a evaluar.",
        "steps": [
          "Evalúa numerador y denominador en $x \\to a$ para confirmar forma $\\frac{0}{0}$ o $\\frac{\\infty}{\\infty}$, y verifica que $g'(x) \\neq 0$ en un entorno perforado de $a$.",
          "Calcula $f'(x)$ y $g'(x)$ de forma independiente (nunca uses la regla del cociente).",
          "Simplifica $\\frac{f'(x)}{g'(x)}$ y verifica que exista $\\lim_{x \\to a} \\frac{f'(x)}{g'(x)}$; si reaparece $\\frac{0}{0}$ o $\\frac{\\infty}{\\infty}$, repite el proceso."
        ],
        "miniExample": "$\\lim_{x \\to 0} \\frac{\\operatorname{sen}(5x)}{x} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0} \\frac{5\\cos(5x)}{1} = 5$.",
        "moreExamples": [
          {
            "title": "L'Hôpital en una sola aplicación con logaritmo",
            "problem": "Calcula $\\lim_{x \\to 1} \\frac{\\ln(x)}{x^2 - 1}$.",
            "steps": [
              "Al sustituir $x = 1$ obtenemos $\\frac{\\ln 1}{1 - 1} = \\frac{0}{0}$.",
              "Aplicamos L'Hôpital: $\\lim_{x \\to 1} \\frac{1/x}{2x} = \\lim_{x \\to 1} \\frac{1}{2x^2} = \\frac{1}{2}$."
            ],
            "result": "$\\frac{1}{2}$"
          },
          {
            "title": "L'Hôpital iterada dos veces ($\\infty/\\infty$)",
            "problem": "Calcula $\\lim_{x \\to \\infty} \\frac{x^2}{e^x}$.",
            "steps": [
              "Forma $\\frac{\\infty}{\\infty}$. Primera aplicación: $\\lim_{x \\to \\infty} \\frac{2x}{e^x}$ (sigue siendo $\\frac{\\infty}{\\infty}$).",
              "Segunda aplicación: $\\lim_{x \\to \\infty} \\frac{2}{e^x} = 0$."
            ],
            "result": "$0$"
          }
        ],
        "tags": ["limites", "lhopital", "cociente"]
      },
      {
        "id": "transformacion-producto-diferencia",
        "badge": "Forma 2 · Reescritura de $0 \\cdot \\infty$ e $\\infty - \\infty$",
        "title": "Convertir productos y diferencias indeterminadas en una sola fracción",
        "when": "Cuando el límite da $0 \\cdot \\infty$ (como $x^2 \\ln x$) o $\\infty - \\infty$ (como $\\frac{1}{\\operatorname{sen} x} - \\frac{1}{x}$).",
        "idea": "L'Hôpital exige una fracción única; reescribe $A \\cdot B = \\frac{A}{1/B}$ o junta la resta mediante denominador común antes de derivar.",
        "simple": "Antes de derivar, junta todo en una sola fracción: si se multiplican, pasa el más fácil abajo invertido; si se restan, saca denominador común.",
        "steps": [
          "Identifica si la indeterminación es $0 \\cdot \\infty$ o $\\infty - \\infty$.",
          "Si es $0 \\cdot \\infty$, baja un factor como recíproco (deja $\\ln x$ arriba y pasa $x^k$ abajo como $x^{-k}$); si es $\\infty - \\infty$, opera la resta en una fracción común.",
          "Confirma que el resultado es $\\frac{0}{0}$ o $\\frac{\\infty}{\\infty}$ y aplica L'Hôpital."
        ],
        "miniExample": "$\\lim_{x \\to 0^+} x\\ln x = \\lim_{x \\to 0^+} \\frac{\\ln x}{1/x} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0^+} \\frac{1/x}{-1/x^2} = \\lim_{x \\to 0^+} (-x) = 0$.",
        "moreExamples": [
          {
            "title": "Producto $0 \\cdot \\infty$ con exponencial negativa",
            "problem": "Calcula $\\lim_{x \\to \\infty} x e^{-2x}$.",
            "steps": [
              "Reescribe la exponencial negativa en el denominador: $\\lim_{x \\to \\infty} \\frac{x}{e^{2x}}$ (forma $\\frac{\\infty}{\\infty}$).",
              "Aplica L'Hôpital: $\\lim_{x \\to \\infty} \\frac{1}{2e^{2x}} = 0$."
            ],
            "result": "$0$"
          },
          {
            "title": "Diferencia $\\infty - \\infty$ con fracciones racionales",
            "problem": "Calcula $\\lim_{x \\to 1} \\left(\\frac{1}{x - 1} - \\frac{1}{\\ln x}\\right)$.",
            "steps": [
              "Junta en una sola fracción: $\\lim_{x \\to 1} \\frac{\\ln x - x + 1}{(x - 1)\\ln x}$ (forma $\\frac{0}{0}$).",
              "L'Hôpital 1: $\\frac{\\frac{1}{x} - 1}{\\ln x + \\frac{x-1}{x}} = \\frac{1 - x}{x\\ln x + x - 1}$ ($\\frac{0}{0}$). L'Hôpital 2: $\\frac{-1}{\\ln x + 1 + 1} \\to -\\frac{1}{2}$."
            ],
            "result": "$-\\frac{1}{2}$"
          }
        ],
        "tags": ["limites", "producto", "diferencia"]
      },
      {
        "id": "potencias-indeterminadas-log",
        "badge": "Forma 3 · Logaritmo para potencias ($1^\\infty$, $0^0$, $\\infty^0$)",
        "title": "Aplicar $\\ln L = \\lim g(x)\\ln(f(x))$ y recuperar $L = e^K$",
        "when": "Siempre que la variable aparezca tanto en la base como en el exponente y el límite adopte forma $1^\\infty$, $0^0$ o $\\infty^0$.",
        "idea": "El logaritmo baja el exponente multiplicando, transformando la potencia en un producto $0 \\cdot \\infty$ manejable con L'Hôpital.",
        "simple": "Llama $L$ al límite, saca $\\ln$ para bajar el exponente, resuelve el límite $K$ del lado derecho y al final escribe $L = e^K$.",
        "steps": [
          "Verifica que la base y el exponente generan $1^\\infty$, $0^0$ o $\\infty^0$ y plantea $y = [f(x)]^{g(x)}$.",
          "Calcula $K = \\lim_{x \\to a} \\ln y = \\lim_{x \\to a} g(x)\\ln(f(x))$ reescribiendo el producto como cociente y aplicando L'Hôpital.",
          "Concluye despejando la exponencial: $L = e^K$."
        ],
        "miniExample": "Para $\\lim_{x \\to \\infty} x^{1/x}$ ($\\infty^0$): $\\ln L = \\lim_{x \\to \\infty} \\frac{\\ln x}{x} = 0 \\implies L = e^0 = 1$.",
        "moreExamples": [
          {
            "title": "Forma $1^\\infty$ con tangente o exponencial",
            "problem": "Halla $\\lim_{x \\to 0} (1 + 4x)^{1/x}$.",
            "steps": [
              "Tomamos logaritmo: $\\ln L = \\lim_{x \\to 0} \\frac{\\ln(1 + 4x)}{x}$ (forma $\\frac{0}{0}$).",
              "Por L'Hôpital: $\\lim_{x \\to 0} \\frac{4/(1+4x)}{1} = 4 \\implies L = e^4$."
            ],
            "result": "$e^4$"
          },
          {
            "title": "Forma $0^0$ con potencia en el exponente",
            "problem": "Calcula $\\lim_{x \\to 0^+} (\\operatorname{sen} x)^x$.",
            "steps": [
              "$\\ln L = \\lim_{x \\to 0^+} x\\ln(\\operatorname{sen} x) = \\lim_{x \\to 0^+} \\frac{\\ln(\\operatorname{sen} x)}{1/x}$ (forma $\\frac{-\\infty}{\\infty}$).",
              "Por L'Hôpital: $\\lim_{x \\to 0^+} \\frac{\\cos x / \\operatorname{sen} x}{-1/x^2} = \\lim_{x \\to 0^+} \\left(-x\\cos x \\cdot \\frac{x}{\\operatorname{sen} x}\\right) = 0 \\implies L = e^0 = 1$."
            ],
            "result": "$1$"
          }
        ],
        "tags": ["limites", "potencias", "logaritmos"]
      },
      {
        "id": "jerarquia-ordenes-infinito",
        "badge": "Forma 4 · Jerarquía de Órdenes de Infinito",
        "title": "Comparar tasas de crecimiento asintótico cuando $x \\to +\\infty$",
        "when": "Cuando el límite es hacia $+\\infty$ y enfrenta logaritmos, potencias y exponenciales.",
        "idea": "En lugar de iterar L'Hôpital cinco o diez veces en $\\frac{x^{10}}{e^x}$, la escala $\\ln^p x \\ll x^q \\ll b^x \\ll x^x$ determina el límite en un paso.",
        "simple": "Compara quién crece más rápido hacia infinito: si el de abajo gana en la jerarquía, el límite es $0$; si gana el de arriba, diverge a $\\infty$.",
        "steps": [
          "Identifica el término dominante del numerador y el del denominador cuando $x \\to +\\infty$.",
          "Ubica cada familia en la jerarquía $\\ln^p(x) \\ll x^q \\ll b^x \\ll x^x$ ($p, q > 0$, $b > 1$).",
          "Concluye $0$ si domina el denominador, $\\pm\\infty$ si domina el numerador, o divide coeficientes si tienen el mismo orden."
        ],
        "miniExample": "$\\lim_{x \\to \\infty} \\frac{5x^7 + 3\\ln(x)}{2^x} = 0$, pues la exponencial $2^x$ domina a cualquier potencia $x^7$.",
        "moreExamples": [
          {
            "title": "Potencia frente a logaritmo con exponente alto",
            "problem": "Evalúa $\\lim_{x \\to \\infty} \\frac{(\\ln x)^{50}}{\\sqrt{x}}$.",
            "steps": [
              "Aunque $(\\ln x)^{50}$ tiene exponente $50$, pertenece a la familia logarítmica, mientras $\\sqrt{x} = x^{1/2}$ es una potencia positiva.",
              "Por jerarquía $\\ln^p(x) \\ll x^q$, el denominador domina completamente y el límite vale $0$."
            ],
            "result": "$0$"
          },
          {
            "title": "Dos exponenciales con bases distintas",
            "problem": "Evalúa $\\lim_{x \\to \\infty} \\frac{3^x + x^5}{2^x + 3^{x+1}}$.",
            "steps": [
              "Divide numerador y denominador entre la exponencial dominante $3^x$: $\\frac{1 + x^5/3^x}{(2/3)^x + 3}$.",
              "Como $x^5/3^x \\to 0$ y $(2/3)^x \\to 0$, el límite es $\\frac{1}{3}$."
            ],
            "result": "$\\frac{1}{3}$"
          }
        ],
        "tags": ["limites", "infinito", "asintotico"]
      },
      {
        "id": "equivalentes-taylor-limites",
        "badge": "Forma 5 · Infinitésimos Equivalentes y Maclaurin",
        "title": "Sustituir funciones por sus primeros términos de Taylor cerca de $0$",
        "when": "En límites $\\frac{0}{0}$ donde L'Hôpital requeriría 3 o 4 derivadas largas (como $\\frac{\\operatorname{sen} x - x}{x^3}$).",
        "idea": "Al reemplazar $e^x = 1 + x + \\frac{x^2}{2} + \\dots$, $\\operatorname{sen} x = x - \\frac{x^3}{6} + \\dots$ y $\\cos x = 1 - \\frac{x^2}{2} + \\dots$, las cancelaciones se ven de inmediato sin derivar múltiples veces.",
        "simple": "Cambiar $\\operatorname{sen} x$, $\\cos x$ o $e^x$ por su polinomio corto cerca de $0$ convierte límites larguísimos en una división de potencias de $x$.",
        "steps": [
          "Asegúrate de que la variable (o argumento $u$) tienda a $0$.",
          "Reemplaza cada función por su desarrollo de Maclaurin hasta el orden necesario para que no se cancele el primer término no nulo.",
          "Simplifica la potencia común de $x$ en numerador y denominador y evalúa el límite."
        ],
        "miniExample": "$\\lim_{x \\to 0} \\frac{\\operatorname{sen} x - x}{x^3} = \\lim_{x \\to 0} \\frac{(x - x^3/6 + \\dots) - x}{x^3} = -\\frac{1}{6}$.",
        "moreExamples": [
          {
            "title": "Combinación de $\\ln(1+x)$ y $e^x$",
            "problem": "Calcula $\\lim_{x \\to 0} \\frac{\\ln(1 + 3x)}{e^{2x} - 1}$.",
            "steps": [
              "Como $3x \\to 0$ y $2x \\to 0$, usamos los equivalentes $\\ln(1 + 3x) \\sim 3x$ y $e^{2x} - 1 \\sim 2x$.",
              "El límite es $\\lim_{x \\to 0} \\frac{3x}{2x} = \\frac{3}{2}$."
            ],
            "result": "$\\frac{3}{2}$"
          },
          {
            "title": "Cancelación de orden 2 con coseno",
            "problem": "Calcula $\\lim_{x \\to 0} \\frac{1 - \\cos(2x)}{x \\operatorname{sen}(3x)}$.",
            "steps": [
              "Usamos $1 - \\cos(2x) \\sim \\frac{(2x)^2}{2} = 2x^2$ y $\\operatorname{sen}(3x) \\sim 3x$.",
              "Entonces el cociente equivale a $\\frac{2x^2}{x(3x)} = \\frac{2}{3}$."
            ],
            "result": "$\\frac{2}{3}$"
          }
        ],
        "tags": ["limites", "taylor", "equivalentes"]
      }
    ],
    "examples": [
      {
        "title": "Ejemplo 1: L'Hôpital iterada en forma 0/0 con exponencial",
        "methodId": "lhopital-cociente",
        "problem": "Calcula el límite $\\lim_{x \\to 0} \\frac{e^x - 1 - x}{x^2}$.",
        "steps": [
          {
            "title": "Paso 1: Verificar la forma indeterminada inicial",
            "math": "\\frac{e^0 - 1 - 0}{0^2} = \\frac{1 - 1 - 0}{0} = \\frac{0}{0}",
            "reason": "Confirmamos que aplica la Regla de L'Hôpital."
          },
          {
            "title": "Paso 2: Primera aplicación de la Regla de L'Hôpital",
            "math": "\\lim_{x \\to 0} \\frac{e^x - 1 - x}{x^2} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0} \\frac{e^x - 1}{2x}",
            "reason": "Derivamos numerador y denominador por separado; al evaluar en $x = 0$ reaparece $\\frac{0}{0}$."
          },
          {
            "title": "Paso 3: Segunda aplicación de la Regla de L'Hôpital y evaluación",
            "math": "\\lim_{x \\to 0} \\frac{e^x - 1}{2x} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0} \\frac{e^x}{2} = \\frac{e^0}{2} = \\frac{1}{2}",
            "reason": "El denominador ya es la constante $2 \\neq 0$, así que sustituimos directamente y terminamos."
          }
        ],
        "graphPayload": {
          "kind": "limit",
          "expr": "(exp(x) - 1 - x)/(x^2)",
          "tangentX": 0
        },
        "simple": "Derivamos arriba y abajo una vez y sigue saliendo $\\frac{0}{0}$; derivamos una segunda vez, obtenemos $\\frac{e^x}{2}$ y al evaluar en $0$ sale $\\frac{1}{2}$.",
        "alternativeMethods": [
          {
            "methodId": "equivalentes-taylor-limites",
            "badge": "Método 2 · Desarrollo de Maclaurin de $e^x$",
            "title": "Expandir $e^x = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + \\dots$",
            "when": "Resuelve el límite en dos líneas sin derivar varias veces.",
            "simple": "Al sustituir la aproximación cuadrática de $e^x$, se cancelan $1$ y $x$ y solo queda $\\frac{x^2/2}{x^2} = \\frac{1}{2}$.",
            "steps": [
              "Sustituimos $e^x - 1 - x = \\frac{x^2}{2} + \\frac{x^3}{6} + \\dots$ en el numerador.",
              "Dividimos entre $x^2$: $\\lim_{x \\to 0} \\left(\\frac{1}{2} + \\frac{x}{6} + \\dots\\right) = \\frac{1}{2}$."
            ],
            "result": "$\\frac{1}{2}$"
          },
          {
            "methodId": "lhopital-cociente",
            "badge": "Método 3 · Verificación numérica bilateral",
            "title": "Aproximar en $x = \\pm 0.01$ para comprobar la tendencia",
            "when": "Útil para validar signo y magnitud del límite obtenido analíticamente.",
            "simple": "Probando $x = 0.01$ y $x = -0.01$ en la función vemos valores pegados a $0.5$.",
            "steps": [
              "En $x = 0.01$: $\\frac{e^{0.01} - 1.01}{0.0001} \\approx \\frac{0.000050167}{0.0001} \\approx 0.5017$.",
              "En $x = -0.01$: $\\frac{e^{-0.01} - 0.99}{0.0001} \\approx 0.4983$, encerrando el límite exacto $0.5$."
            ],
            "result": "$\\frac{1}{2}$"
          }
        ]
      },
      {
        "title": "Ejemplo 2: Diferencia indeterminada ∞ - ∞ convertida en cociente",
        "methodId": "transformacion-producto-diferencia",
        "problem": "Evalúa el límite $\\lim_{x \\to 0} \\left(\\frac{1}{\\operatorname{sen} x} - \\frac{1}{x}\\right)$.",
        "steps": [
          {
            "title": "Paso 1: Reconocer la forma ∞ - ∞ y unificar denominador",
            "math": "\\lim_{x \\to 0} \\left(\\frac{1}{\\operatorname{sen} x} - \\frac{1}{x}\\right) = \\lim_{x \\to 0} \\frac{x - \\operatorname{sen} x}{x \\operatorname{sen} x}",
            "reason": "Al unir las dos fracciones en un solo cociente obtenemos la forma $\\frac{0}{0}$ apta para L'Hôpital."
          },
          {
            "title": "Paso 2: Aplicar L'Hôpital por primera vez",
            "math": "\\lim_{x \\to 0} \\frac{x - \\operatorname{sen} x}{x \\operatorname{sen} x} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0} \\frac{1 - \\cos x}{\\operatorname{sen} x + x\\cos x}",
            "reason": "Usamos la regla del producto en el denominador; al evaluar en $0$ vuelve a salir $\\frac{0}{0}$."
          },
          {
            "title": "Paso 3: Aplicar L'Hôpital por segunda vez y evaluar",
            "math": "\\lim_{x \\to 0} \\frac{\\operatorname{sen} x}{\\cos x + (\\cos x - x\\operatorname{sen} x)} = \\lim_{x \\to 0} \\frac{\\operatorname{sen} x}{2\\cos x - x\\operatorname{sen} x} = \\frac{0}{2} = 0",
            "reason": "El denominador tiende a $2 \\neq 0$ y el numerador a $0$, dando exactamente $0$."
          }
        ],
        "graphPayload": {
          "kind": "limit",
          "expr": "1/sin(x) - 1/x",
          "tangentX": 0
        },
        "simple": "Juntamos las dos fracciones en $\\frac{x - \\operatorname{sen} x}{x\\operatorname{sen} x}$ para obtener $\\frac{0}{0}$, aplicamos L'Hôpital dos veces y obtenemos $\\frac{0}{2} = 0$.",
        "alternativeMethods": [
          {
            "methodId": "equivalentes-taylor-limites",
            "badge": "Método 2 · Maclaurin en numerador y equivalente en denominador",
            "title": "Usar $\\operatorname{sen} x = x - \\frac{x^3}{6} + \\dots$ y $x\\operatorname{sen} x \\sim x^2$",
            "when": "Muestra de golpe por qué el numerador es de orden $x^3$ y el denominador de orden $x^2$.",
            "simple": "Arriba sobra un término cúbico $x^3/6$ y abajo un cuadrado $x^2$; al dividir queda $x/6 \\to 0$.",
            "steps": [
              "En el numerador: $x - \\operatorname{sen} x = x - \\left(x - \\frac{x^3}{6} + \\dots\\right) \\sim \\frac{x^3}{6}$.",
              "En el denominador: $x\\operatorname{sen} x \\sim x^2$. Así el cociente se comporta como $\\frac{x^3/6}{x^2} = \\frac{x}{6} \\to 0$."
            ],
            "result": "$0$"
          },
          {
            "methodId": "lhopital-cociente",
            "badge": "Método 3 · Simplificar el factor sen(x)/x antes de derivar",
            "title": "Factorizar $\\frac{x}{\\operatorname{sen} x} \\to 1$ para evitar la regla del producto",
            "when": "Hace la derivada del denominador muchísimo más corta.",
            "simple": "Multiplicamos y dividimos por $x$ abajo para cambiar $x\\operatorname{sen} x$ por $x^2$, que es facilísimo de derivar.",
            "steps": [
              "Reescribe $\\frac{x - \\operatorname{sen} x}{x\\operatorname{sen} x} = \\frac{x - \\operatorname{sen} x}{x^2} \\cdot \\frac{x}{\\operatorname{sen} x}$.",
              "Como $\\frac{x}{\\operatorname{sen} x} \\to 1$, basta calcular $\\lim_{x \\to 0} \\frac{x - \\operatorname{sen} x}{x^2} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0} \\frac{1 - \\cos x}{2x} = 0$."
            ],
            "result": "$0$"
          }
        ]
      },
      {
        "title": "Ejemplo 3: Potencia indeterminada 1^∞ mediante logaritmo y L'Hôpital",
        "methodId": "potencias-indeterminadas-log",
        "problem": "Determina el valor exacto de $L = \\lim_{x \\to \\infty} \\left(1 + \\frac{3}{x}\\right)^{2x}$.",
        "steps": [
          {
            "title": "Paso 1: Identificar la forma 1^∞ y aplicar logaritmo natural",
            "math": "\\ln L = \\lim_{x \\to \\infty} 2x \\ln\\!\\left(1 + \\frac{3}{x}\\right)",
            "reason": "La base tiende a $1$ y el exponente a $+\\infty$, generando la forma $1^\\infty$; al tomar $\\ln$ obtenemos $\\infty \\cdot 0$."
          },
          {
            "title": "Paso 2: Reescribir como cociente 0/0 y aplicar L'Hôpital",
            "math": "\\ln L = \\lim_{x \\to \\infty} \\frac{\\ln(1 + 3/x)}{1/(2x)} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to \\infty} \\frac{\\frac{-3/x^2}{1 + 3/x}}{-\\frac{1}{2x^2}}",
            "reason": "Bajamos $2x$ como $\\frac{1}{2x}$ al denominador para dejar $\\ln(1 + 3/x)$ arriba."
          },
          {
            "title": "Paso 3: Simplificar fracciones y despejar L con la exponencial",
            "math": "\\ln L = \\lim_{x \\to \\infty} \\frac{6}{1 + 3/x} = 6 \\implies L = e^6",
            "reason": "Se cancelan $-1/x^2$ arriba y abajo; al deshacer el logaritmo recuperamos $L = e^6$."
          }
        ],
        "graphPayload": {
          "kind": "limit",
          "expr": "(1 + 3/x)^(2*x)",
          "tangentX": 10
        },
        "simple": "Aplicamos $\\ln$ para bajar el exponente $2x$, lo pasamos abajo como $\\frac{1}{2x}$, derivamos con L'Hôpital obteniendo $6$ y al devolver la exponencial resulta $e^6$.",
        "alternativeMethods": [
          {
            "methodId": "equivalentes-taylor-limites",
            "badge": "Método 2 · Atajo de la fórmula exponencial $e^{\\lim g(f-1)}$",
            "title": "Aplicar directamente $\\exp\\left(\\lim_{x \\to \\infty} 2x\\left(1 + \\frac{3}{x} - 1\\right)\\right)$",
            "when": "El camino más veloz en cualquier límite de forma $1^\\infty$.",
            "simple": "Multiplicas el exponente $2x$ por lo que sobra de $1$ en la base ($\\frac{3}{x}$): da $6$, y elevas $e$ a la $6$.",
            "steps": [
              "Identificamos $f(x) - 1 = \\frac{3}{x}$ y $g(x) = 2x$.",
              "Calculamos $K = \\lim_{x \\to \\infty} (2x)\\left(\\frac{3}{x}\\right) = 6$, luego $L = e^6$."
            ],
            "result": "$e^6$"
          },
          {
            "methodId": "potencias-indeterminadas-log",
            "badge": "Método 3 · Cambio de variable al límite clásico de Euler",
            "title": "Sustituir $u = \\frac{x}{3}$ para usar $\\lim_{u \\to \\infty}(1 + 1/u)^u = e$",
            "when": "Ideal cuando la base tiene la forma $(1 + k/x)$.",
            "simple": "Ajustamos el exponente para fabricar $(1 + 1/u)^u$ elevado a la $6$, que tiende directo a $e^6$.",
            "steps": [
              "Con $u = x/3$ tenemos $x = 3u$, así $2x = 6u$ y $u \\to \\infty$.",
              "$L = \\lim_{u \\to \\infty} \\left[\\left(1 + \\frac{1}{u}\\right)^u\\right]^6 = e^6$."
            ],
            "result": "$e^6$"
          }
        ]
      },
      {
        "title": "Ejemplo 4: Potencia 0^0 en x^x y comparación con órdenes de infinito",
        "methodId": "potencias-indeterminadas-log",
        "problem": "Calcula el límite lateral derecho $L = \\lim_{x \\to 0^+} x^x$.",
        "steps": [
          {
            "title": "Paso 1: Verificar la indeterminación 0^0 y tomar logaritmo natural",
            "math": "\\ln L = \\lim_{x \\to 0^+} \\ln(x^x) = \\lim_{x \\to 0^+} x \\ln(x)",
            "reason": "Tanto la base $x$ como el exponente $x$ tienden a $0^+$; el logaritmo transforma $0^0$ en $0 \\cdot (-\\infty)$."
          },
          {
            "title": "Paso 2: Reescribir como cociente ∞/∞ y aplicar L'Hôpital",
            "math": "\\ln L = \\lim_{x \\to 0^+} \\frac{\\ln x}{1/x} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0^+} \\frac{1/x}{-1/x^2} = \\lim_{x \\to 0^+} (-x) = 0",
            "reason": "Al bajar $x$ como $1/x$ el logaritmo se elimina tras derivar, dando $\\ln L = 0$."
          },
          {
            "title": "Paso 3: Aplicar la función exponencial para hallar L",
            "math": "L = e^{\\ln L} = e^0 = 1",
            "reason": "Por continuidad de la exponencial, $\\lim_{x \\to 0^+} x^x = 1$."
          }
        ],
        "graphPayload": {
          "kind": "limit",
          "expr": "x^x",
          "tangentX": 0.1
        },
        "simple": "Al aplicar $\\ln$ queda $x\\ln x$, que se reescribe como $\\frac{\\ln x}{1/x}$ y por L'Hôpital tiende a $0$; al final $L = e^0 = 1$.",
        "alternativeMethods": [
          {
            "methodId": "jerarquia-ordenes-infinito",
            "badge": "Método 2 · Cambio $t = 1/x$ y jerarquía de infinitos",
            "title": "Transformar $x \\to 0^+$ en $t \\to +\\infty$ para comparar $\\ln t$ contra $t$",
            "when": "Conecta los límites en $0^+$ con la escala de infinitos en $+\\infty$.",
            "simple": "Cambiando $x = 1/t$, el producto $x\\ln x$ se vuelve $-\\frac{\\ln t}{t}$, que va a $0$ porque $t$ vence a $\\ln t$.",
            "steps": [
              "Sea $t = 1/x$; cuando $x \\to 0^+$, $t \\to +\\infty$ y $x\\ln x = \\frac{\\ln(1/t)}{t} = -\\frac{\\ln t}{t}$.",
              "Como $\\ln t \\ll t$, $-\\frac{\\ln t}{t} \\to 0$, por lo tanto $L = e^0 = 1$."
            ],
            "result": "$1$"
          },
          {
            "methodId": "transformacion-producto-diferencia",
            "badge": "Método 3 · Comprobación tabular en $x \\to 0^+$",
            "title": "Evaluar $x^x$ en $x = 0.1, 0.01, 0.001$ (observando su mínimo en $1/e$)",
            "when": "Ayuda a visualizar que la curva baja hasta $x = 1/e \\approx 0.368$ y luego sube hacia $1$.",
            "simple": "Conforme $x$ se hace diminuto ($0.01$, $0.0001$), $x^x$ se acerca más y más a $1$.",
            "steps": [
              "$0.1^{0.1} \\approx 0.794$, $0.01^{0.01} \\approx 0.955$, $0.001^{0.001} \\approx 0.993$.",
              "La sucesión converge monótonamente hacia $1$ conforme $x \\to 0^+$."
            ],
            "result": "$1$"
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Aplicar la Regla de L'Hôpital cuando el límite NO es indeterminado, por ejemplo $\\lim_{x \\to 0} \\frac{\\cos x}{x + 1} \\stackrel{?}{=} \\lim_{x \\to 0} \\frac{-\\operatorname{sen} x}{1} = 0$.",
        "correct": "Sustituir primero: $\\lim_{x \\to 0} \\frac{\\cos x}{x + 1} = \\frac{1}{1} = 1$. La Regla de L'Hôpital es inválida aquí porque $\\frac{1}{1}$ no es $\\frac{0}{0}$ ni $\\frac{\\infty}{\\infty}$.",
        "why": "El teorema exige estrictamente que tanto el numerador como el denominador tiendan ambos a $0$ o ambos a $\\pm\\infty$.",
        "simple": "Si el límite ya se puede evaluar directo sin dar $\\frac{0}{0}$ ni $\\frac{\\infty}{\\infty}$, derivar te arruina el resultado.",
        "methodId": "lhopital-cociente"
      },
      {
        "wrong": "Derivar el cociente $\\frac{f(x)}{g(x)}$ usando la regla del cociente $\\frac{f'g - fg'}{g^2}$ en lugar de $\\frac{f'(x)}{g'(x)}$.",
        "correct": "En L'Hôpital se deriva el numerador de forma independiente y el denominador de forma independiente: $\\frac{f'(x)}{g'(x)}$.",
        "why": "L'Hôpital no calcula la derivada de la función cociente, sino la razón entre las velocidades de cambio de numerador y denominador.",
        "simple": "En L'Hôpital NO se usa la regla del cociente: deriva arriba solo y abajo solo.",
        "methodId": "lhopital-cociente"
      },
      {
        "wrong": "En un límite de potencia $L = \\lim [f(x)]^{g(x)}$, calcular $\\ln L = 6$ y responder $6$ en vez de $e^6$.",
        "correct": "Recordar siempre el paso final de exponenciación: si $\\ln L = K$, entonces $L = e^K$.",
        "why": "El valor $K$ corresponde al logaritmo del límite, no al límite original.",
        "simple": "Cuando usas $\\ln$ para bajar un exponente, nunca olvides al final poner tu respuesta como exponente de $e$.",
        "methodId": "potencias-indeterminadas-log"
      }
    ],
    "exercises": [
      {
        "id": "lim-5-ex1",
        "level": "basico",
        "statement": "Calcula mediante la Regla de L'Hôpital: $\\lim_{x \\to 0} \\frac{e^{2x} - 1}{x}$",
        "answer": "2",
        "alternatives": ["2", "2.0"],
        "placeholder": "Ej: 2",
        "hints": [
          "Sustituye $x = 0$ para comprobar que obtienes $\\frac{e^0 - 1}{0} = \\frac{0}{0}$.",
          "Deriva el numerador $(e^{2x} - 1)' = 2e^{2x}$ y el denominador $(x)' = 1$.",
          "Evalúa $\\lim_{x \\to 0} \\frac{2e^{2x}}{1}$."
        ],
        "solutionSteps": [
          "Al evaluar en $x = 0$ resulta $\\frac{0}{0}$, por lo que aplica la Regla de L'Hôpital.",
          "Derivamos arriba y abajo por separado: $\\lim_{x \\to 0} \\frac{2e^{2x}}{1} = 2e^0 = 2$."
        ],
        "reviewTip": "No olvides el factor $2$ de la regla de la cadena al derivar $e^{2x}$.",
        "whyCorrect": "¡Exacto! Derivando numerador y denominador queda $\\frac{2e^{2x}}{1}$, cuyo límite en $0$ es $2$.",
        "methodId": "lhopital-cociente",
        "hintsByMethod": {
          "lhopital-cociente": [
            "Comprueba la forma $\\frac{0}{0}$ en $x = 0$.",
            "Deriva por separado: $(e^{2x} - 1)' = 2e^{2x}$ y $(x)' = 1$.",
            "Evalúa en $x = 0$: $2e^0 = 2$."
          ],
          "equivalentes-taylor-limites": [
            "Usa el infinitésimo equivalente $e^u - 1 \\sim u$ cuando $u \\to 0$.",
            "Con $u = 2x$, el numerador se comporta como $2x$.",
            "Divide $\\frac{2x}{x} = 2$."
          ]
        }
      },
      {
        "id": "lim-5-ex2",
        "level": "basico",
        "statement": "Aplica la Regla de L'Hôpital (dos veces) para calcular: $\\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^2}$",
        "answer": "1/2",
        "alternatives": ["0.5", "1/2"],
        "placeholder": "Ej: 1/2",
        "hints": [
          "En $x = 0$ resulta $\\frac{1 - 1}{0} = \\frac{0}{0}$.",
          "Primera aplicación de L'Hôpital: $\\frac{\\operatorname{sen}(x)}{2x}$ (sigue siendo $\\frac{0}{0}$).",
          "Segunda aplicación de L'Hôpital: $\\frac{\\cos(x)}{2}$ y evalúa en $x = 0$."
        ],
        "solutionSteps": [
          "Confirmamos $\\frac{0}{0}$ y aplicamos L'Hôpital: $\\lim_{x \\to 0} \\frac{\\operatorname{sen}(x)}{2x}$.",
          "Sigue siendo $\\frac{0}{0}$; aplicamos L'Hôpital otra vez: $\\lim_{x \\to 0} \\frac{\\cos(x)}{2} = \\frac{1}{2}$."
        ],
        "reviewTip": "Recuerda que la derivada de $-\\cos(x)$ es $+\\operatorname{sen}(x)$ y la de $x^2$ es $2x$.",
        "whyCorrect": "¡Correcto! Dos aplicaciones de L'Hôpital (o el equivalente $1 - \\cos x \\sim x^2/2$) dan $\\frac{1}{2}$.",
        "methodId": "lhopital-cociente",
        "hintsByMethod": {
          "lhopital-cociente": [
            "Primera derivada arriba y abajo: $\\frac{\\operatorname{sen}(x)}{2x}$.",
            "Verifica que sigue siendo $\\frac{0}{0}$ y deriva otra vez: $\\frac{\\cos(x)}{2}$.",
            "Sustituye $x = 0$ para obtener $\\frac{1}{2}$."
          ],
          "equivalentes-taylor-limites": [
            "Recuerda el equivalente $1 - \\cos(x) \\sim \\frac{x^2}{2}$ cuando $x \\to 0$.",
            "Sustitúyelo en el numerador: $\\frac{x^2/2}{x^2}$.",
            "Cancela $x^2$ para obtener $\\frac{1}{2}$."
          ]
        }
      },
      {
        "id": "lim-5-ex3",
        "level": "intermedio",
        "statement": "Evalúa el límite en el infinito: $\\lim_{x \\to \\infty} \\frac{\\ln(x)}{x}$",
        "answer": "0",
        "alternatives": ["0"],
        "placeholder": "Ej: 0",
        "hints": [
          "Cuando $x \\to \\infty$ el cociente tiene forma $\\frac{\\infty}{\\infty}$.",
          "Aplica L'Hôpital: $(\\ln x)' = \\frac{1}{x}$ y $(x)' = 1$.",
          "Calcula $\\lim_{x \\to \\infty} \\frac{1}{x}$."
        ],
        "solutionSteps": [
          "El límite presenta la forma indeterminada $\\frac{\\infty}{\\infty}$.",
          "Por L'Hôpital: $\\lim_{x \\to \\infty} \\frac{1/x}{1} = \\lim_{x \\to \\infty} \\frac{1}{x} = 0$."
        ],
        "reviewTip": "El crecimiento logarítmico $\\ln(x)$ es estrictamente más lento que cualquier potencia positiva $x^q$.",
        "whyCorrect": "¡Muy bien! Tanto por L'Hôpital como por órdenes de infinito ($\\ln x \\ll x$), el límite vale $0$.",
        "methodId": "jerarquia-ordenes-infinito",
        "hintsByMethod": {
          "jerarquia-ordenes-infinito": [
            "Compara la familia logarítmica $\\ln(x)$ con la potencia $x^1$.",
            "Por la escala $\\ln^p(x) \\ll x^q$, el denominador crece mucho más rápido.",
            "Un numerador de orden menor dividido entre uno de orden mayor tiende a $0$."
          ],
          "lhopital-cociente": [
            "Confirma la forma $\\frac{\\infty}{\\infty}$.",
            "Deriva numerador ($1/x$) y denominador ($1$).",
            "Evalúa $\\lim_{x \\to \\infty} \\frac{1}{x} = 0$."
          ]
        }
      },
      {
        "id": "lim-5-ex4",
        "level": "intermedio",
        "statement": "Calcula el límite exacto: $\\lim_{x \\to 0} \\frac{e^x - 1 - x}{x^2}$",
        "answer": "1/2",
        "alternatives": ["0.5", "1/2"],
        "placeholder": "Ej: 1/2",
        "hints": [
          "Verifica la forma $\\frac{0}{0}$ en $x = 0$.",
          "Aplica L'Hôpital una vez para obtener $\\frac{e^x - 1}{2x}$ (aún $\\frac{0}{0}$).",
          "Aplica L'Hôpital una segunda vez: $\\frac{e^x}{2}$ y evalúa en $x = 0$."
        ],
        "solutionSteps": [
          "Forma $\\frac{0}{0}$; primera L'Hôpital: $\\lim_{x \\to 0} \\frac{e^x - 1}{2x}$ (sigue $\\frac{0}{0}$).",
          "Segunda L'Hôpital: $\\lim_{x \\to 0} \\frac{e^x}{2} = \\frac{1}{2}$."
        ],
        "reviewTip": "Si usas Maclaurin, $e^x = 1 + x + \\frac{x^2}{2} + \\dots$, por lo que el coeficiente cuadrático es $\\frac{1}{2}$.",
        "whyCorrect": "¡Excelente! El límite converge exactamente a $\\frac{1}{2}$.",
        "methodId": "equivalentes-taylor-limites",
        "hintsByMethod": {
          "equivalentes-taylor-limites": [
            "Escribe $e^x = 1 + x + \\frac{x^2}{2} + \\dots$ cerca de $x = 0$.",
            "Resta $1 + x$ para dejar $\\frac{x^2}{2} + \\dots$ en el numerador.",
            "Divide entre $x^2$ y toma $x \\to 0$."
          ],
          "lhopital-cociente": [
            "Primera aplicación de L'Hôpital: $\\frac{e^x - 1}{2x}$.",
            "Segunda aplicación de L'Hôpital: $\\frac{e^x}{2}$.",
            "Evalúa en $x = 0$: $\\frac{1}{2}$."
          ]
        }
      },
      {
        "id": "lim-5-ex5",
        "level": "avanzado",
        "statement": "Resuelve la potencia indeterminada $1^\\infty$: $\\lim_{x \\to \\infty} \\left(1 + \\frac{2}{x}\\right)^{3x}$ (escribe la respuesta en términos de $e$).",
        "answer": "e^6",
        "alternatives": ["exp(6)", "e^(6)", "403.4288"],
        "placeholder": "Ej: e^6",
        "hints": [
          "Llama $L$ al límite y aplica logaritmo: $\\ln L = \\lim_{x \\to \\infty} 3x \\ln(1 + 2/x)$.",
          "Reescribe como $\\frac{\\ln(1 + 2/x)}{1/(3x)}$ y aplica L'Hôpital (o usa el atajo $\\lim g(f-1)$).",
          "Obtendrás $\\ln L = 6$; no olvides despejar $L = e^6$."
        ],
        "solutionSteps": [
          "Forma $1^\\infty$. Tomamos logaritmo: $\\ln L = \\lim_{x \\to \\infty} \\frac{\\ln(1 + 2/x)}{1/(3x)}$.",
          "Aplicando L'Hôpital: $\\lim_{x \\to \\infty} \\frac{\\frac{-2/x^2}{1 + 2/x}}{-1/(3x^2)} = \\lim_{x \\to \\infty} \\frac{6}{1 + 2/x} = 6$.",
          "Revertimos el logaritmo: $L = e^6$."
        ],
        "reviewTip": "Comprueba con el atajo para $1^\\infty$: $g(x)[f(x) - 1] = (3x)\\left(\\frac{2}{x}\\right) = 6 \\implies e^6$.",
        "whyCorrect": "¡Magnífico! Dominaste la transformación logarítmica para potencias $1^\\infty$ obteniendo $e^6$.",
        "methodId": "potencias-indeterminadas-log",
        "hintsByMethod": {
          "potencias-indeterminadas-log": [
            "Aplica $\\ln L = \\lim_{x \\to \\infty} 3x\\ln(1 + 2/x)$.",
            "Baja $3x$ como $\\frac{1}{3x}$ y aplica L'Hôpital para hallar $\\ln L = 6$.",
            "Despeja $L = e^6$."
          ],
          "equivalentes-taylor-limites": [
            "Usa la fórmula $L = \\exp\\left(\\lim_{x \\to \\infty} g(x)[f(x) - 1]\\right)$.",
            "Multiplica $3x \\cdot \\frac{2}{x} = 6$.",
            "Concluye $L = e^6$."
          ]
        }
      },
      {
        "id": "lim-5-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Calcula $$\\lim_{x \\to 0} \\frac{\\ln(1 + 5x)}{x}$$",
        "answer": "5",
        "alternatives": [
          "5",
          "5.0"
        ],
        "placeholder": "Ej: 5",
        "whyCorrect": "Por la Regla de L'Hôpital en $\\frac{0}{0}$, $\\lim_{x \\to 0} \\frac{5/(1 + 5x)}{1} = 5$.",
        "reviewTip": "Al derivar $\\ln(1 + 5x)$ recuerda multiplicar por la derivada interna $5$ de $(1 + 5x)$.",
        "hints": [
          "Sustituye $x = 0$ para verificar la indeterminación $\\frac{\\ln(1)}{0} = \\frac{0}{0}$.",
          "Deriva numerador y denominador por separado: $(\\ln(1 + 5x))' = \\frac{5}{1 + 5x}$ y $(x)' = 1$.",
          "Evalúa $\\lim_{x \\to 0} \\frac{5}{1 + 5x}$."
        ],
        "solutionSteps": [
          "Verificamos la forma indeterminada en $x = 0$: $\\frac{\\ln(1 + 0)}{0} = \\frac{0}{0}$.",
          "Aplicamos la Regla de L'Hôpital: $\\lim_{x \\to 0} \\frac{\\frac{5}{1 + 5x}}{1} = \\lim_{x \\to 0} \\frac{5}{1 + 5x}$.",
          "Sustituimos $x = 0$: $\\frac{5}{1 + 0} = 5$."
        ],
        "methodId": "lhopital-cociente",
        "hintsByMethod": {
          "lhopital-cociente": [
            "Sustituye $x = 0$ para verificar la indeterminación $\\frac{\\ln(1)}{0} = \\frac{0}{0}$.",
            "Deriva numerador y denominador por separado: $(\\ln(1 + 5x))' = \\frac{5}{1 + 5x}$ y $(x)' = 1$.",
            "Evalúa $\\lim_{x \\to 0} \\frac{5}{1 + 5x}$."
          ],
          "equivalentes-taylor-limites": [
            "Recuerda el infinitésimo equivalente $\\ln(1 + u) \\sim u$ cuando $u \\to 0$.",
            "Con $u = 5x$, reemplaza $\\ln(1 + 5x) \\sim 5x$ en el numerador.",
            "Simplifica $\\lim_{x \\to 0} \\frac{5x}{x} = 5$."
          ]
        }
      },
      {
        "id": "lim-5-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Evalúa $$\\lim_{x \\to 0} \\frac{\\operatorname{sen}(x) - x}{x^3}$$",
        "answer": "-1/6",
        "alternatives": [
          "-1/6",
          "-0.1667"
        ],
        "placeholder": "Ej: -1/6",
        "whyCorrect": "Aplicando L'Hôpital tres veces (o expandiendo $\\operatorname{sen}(x) = x - \\frac{x^3}{6} + \\dots$) se obtiene $-\\frac{1}{6}$.",
        "reviewTip": "Verifica la forma $\\frac{0}{0}$ antes de cada derivación y presta atención al signo negativo de $(\\cos x)' = -\\operatorname{sen} x$.",
        "hints": [
          "Primera aplicación de L'Hôpital ($\\frac{0}{0}$): $\\lim_{x \\to 0} \\frac{\\cos(x) - 1}{3x^2}$.",
          "Segunda aplicación ($\\frac{0}{0}$): $\\lim_{x \\to 0} \\frac{-\\operatorname{sen}(x)}{6x}$.",
          "Tercera aplicación (o límite fundamental): $\\lim_{x \\to 0} \\frac{-\\cos(x)}{6} = -\\frac{1}{6}$."
        ],
        "solutionSteps": [
          "Forma $\\frac{0}{0}$. Primera aplicación de L'Hôpital: $\\lim_{x \\to 0} \\frac{\\cos(x) - 1}{3x^2}$ (persiste $\\frac{0}{0}$).",
          "Segunda aplicación de L'Hôpital: $\\lim_{x \\to 0} \\frac{-\\operatorname{sen}(x)}{6x}$ (persiste $\\frac{0}{0}$).",
          "Tercera aplicación de L'Hôpital: $\\lim_{x \\to 0} \\frac{-\\cos(x)}{6} = -\\frac{1}{6}$."
        ],
        "methodId": "lhopital-cociente",
        "hintsByMethod": {
          "lhopital-cociente": [
            "Primera aplicación de L'Hôpital ($\\frac{0}{0}$): $\\lim_{x \\to 0} \\frac{\\cos(x) - 1}{3x^2}$.",
            "Segunda aplicación ($\\frac{0}{0}$): $\\lim_{x \\to 0} \\frac{-\\operatorname{sen}(x)}{6x}$.",
            "Tercera aplicación: $\\lim_{x \\to 0} \\frac{-\\cos(x)}{6} = -\\frac{1}{6}$."
          ],
          "equivalentes-taylor-limites": [
            "Expande el desarrollo de Maclaurin: $\\operatorname{sen}(x) = x - \\frac{x^3}{6} + \\dots$.",
            "Resta $x$ en el numerador: $\\operatorname{sen}(x) - x = -\\frac{x^3}{6} + \\dots$.",
            "Divide entre $x^3$ y toma $x \\to 0$ para obtener $-\\frac{1}{6}$."
          ]
        }
      },
      {
        "id": "lim-5-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Calcula $$\\lim_{x \\to \\infty} \\left(1 + \\frac{4}{x}\\right)^{x}$$",
        "answer": "e^4",
        "alternatives": [
          "e^4",
          "exp(4)"
        ],
        "placeholder": "Ej: e^4",
        "whyCorrect": "Tomando logaritmo natural, $\\ln L = \\lim_{x \\to \\infty} \\frac{\\ln(1 + 4/x)}{1/x} = 4$, por lo que $L = e^4$.",
        "reviewTip": "Al hallar $\\ln L = 4$, no olvides revertir el logaritmo aplicando la exponencial: $L = e^4$.",
        "hints": [
          "Reconoce la indeterminación $1^\\infty$ y aplica logaritmo: $\\ln L = \\lim_{x \\to \\infty} x\\ln\\left(1 + \\frac{4}{x}\\right)$.",
          "Reescribe como cociente $\\frac{0}{0}$: $\\lim_{x \\to \\infty} \\frac{\\ln(1 + 4/x)}{1/x}$ y deriva con L'Hôpital.",
          "Tras hallar $\\ln L = 4$, despeja $L = e^4$."
        ],
        "solutionSteps": [
          "Planteamos $L = \\lim_{x \\to \\infty} \\left(1 + \\frac{4}{x}\\right)^x$ (forma $1^\\infty$) y tomamos logaritmo: $\\ln L = \\lim_{x \\to \\infty} \\frac{\\ln(1 + 4/x)}{1/x}$.",
          "Aplicamos L'Hôpital ($\\frac{0}{0}$): $\\ln L = \\lim_{x \\to \\infty} \\frac{\\frac{-4/x^2}{1 + 4/x}}{-1/x^2} = \\lim_{x \\to \\infty} \\frac{4}{1 + 4/x} = 4$.",
          "Revertimos el logaritmo natural: $L = e^4$."
        ],
        "methodId": "potencias-indeterminadas-log",
        "hintsByMethod": {
          "potencias-indeterminadas-log": [
            "Reconoce la indeterminación $1^\\infty$ y aplica logaritmo: $\\ln L = \\lim_{x \\to \\infty} x\\ln\\left(1 + \\frac{4}{x}\\right)$.",
            "Reescribe como cociente $\\frac{0}{0}$: $\\lim_{x \\to \\infty} \\frac{\\ln(1 + 4/x)}{1/x}$ y deriva con L'Hôpital.",
            "Tras hallar $\\ln L = 4$, despeja $L = e^4$."
          ],
          "equivalentes-taylor-limites": [
            "Aplica el atajo exponencial para $1^\\infty$: $L = \\exp\\left(\\lim_{x \\to \\infty} g(x)[f(x) - 1]\\right)$.",
            "Multiplica el exponente $x$ por $f(x) - 1 = \\frac{4}{x}$: $x \\cdot \\frac{4}{x} = 4$.",
            "Concluye $L = e^4$."
          ]
        }
      },
      {
        "id": "lim-5-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "transformacion-producto-diferencia",
        "statement": "Calcula $$\\lim_{x \\to 0^+} x^2 \\ln(x)$$",
        "placeholder": "Ej: 0",
        "answer": "0",
        "alternatives": [
          "0",
          "0.0"
        ],
        "hints": [
          "Al evaluar cuando $x \\to 0^+$ aparece la forma indeterminada $0 \\cdot (-\\infty)$; no apliques L'Hôpital todavía.",
          "Reescribe el producto como cociente dejando $\\ln(x)$ arriba y bajando $x^2$: $\\dfrac{\\ln(x)}{x^{-2}}$ (forma $\\frac{-\\infty}{+\\infty}$).",
          "Verifica $g'(x) = -2x^{-3} \\neq 0$ para $x > 0$, aplica L'Hôpital y simplifica antes de evaluar."
        ],
        "hintsByMethod": {
          "transformacion-producto-diferencia": [
            "Convierte $0 \\cdot (-\\infty)$ en cociente $\\frac{-\\infty}{+\\infty}$ escribiendo $\\dfrac{\\ln(x)}{1/x^2}$.",
            "Deriva numerador ($\\frac{1}{x}$) y denominador ($-\\frac{2}{x^3}$) por separado.",
            "Simplifica $\\dfrac{1/x}{-2/x^3} = -\\dfrac{x^2}{2}$ y toma $x \\to 0^+$ para obtener $0$."
          ],
          "lhopital-cociente": [
            "Confirma las hipótesis en $(0, 1)$: $f(x) = \\ln(x)$ y $g(x) = x^{-2}$ son derivables con $g'(x) = -2x^{-3} \\neq 0$.",
            "Calcula el límite del cociente de derivadas: $\\lim_{x \\to 0^+} \\frac{1/x}{-2x^{-3}} = \\lim_{x \\to 0^+} \\left(-\\frac{x^2}{2}\\right) = 0$.",
            "Como ese límite existe y vale $0$, la regla de L'Hôpital garantiza que el límite original también es $0$."
          ]
        },
        "solutionSteps": [
          "$\\because \\lim_{x \\to 0^+} x^2 = 0$ y $\\lim_{x \\to 0^+} \\ln(x) = -\\infty$, tenemos forma $0 \\cdot (-\\infty)$. Reescribimos para $x > 0$: $x^2 \\ln(x) = \\dfrac{\\ln(x)}{x^{-2}}$ (forma $\\frac{-\\infty}{+\\infty}$).",
          "Verificamos hipótesis de L'Hôpital en $(0, 1)$: $f(x) = \\ln(x)$ y $g(x) = x^{-2}$ son derivables y $g'(x) = -2x^{-3} \\neq 0$ para todo $x > 0$.",
          "Evaluamos el cociente de derivadas: $\\lim_{x \\to 0^+} \\dfrac{1/x}{-2x^{-3}} = \\lim_{x \\to 0^+} \\left(-\\dfrac{x^2}{2}\\right) = 0$.",
          "$\\because$ El límite del cociente de derivadas existe y vale $0$, $\\therefore \\lim_{x \\to 0^+} x^2 \\ln(x) = 0$. $\\blacksquare$"
        ],
        "whyCorrect": "Al reescribir $x^2\\ln(x) = \\frac{\\ln x}{x^{-2}}$ y aplicar L'Hôpital se obtiene $\\lim_{x \\to 0^+} (-\\frac{x^2}{2}) = 0$.",
        "reviewTip": "En productos de la forma $x^k\\ln(x)$ con $x \\to 0^+$, deja siempre $\\ln(x)$ en el numerador y pasa $x^k$ al denominador como $x^{-k}$."
      },
      {
        "id": "lim-5-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "equivalentes-taylor-limites",
        "statement": "Calcula $$\\lim_{x \\to 0} \\frac{\\tan(x) - \\operatorname{sen}(x)}{x^3}$$",
        "placeholder": "Ej: 1/2",
        "answer": "1/2",
        "alternatives": [
          "1/2",
          "0.5"
        ],
        "hints": [
          "Cuidado: sustituir $\\tan(x) \\sim x$ y $\\operatorname{sen}(x) \\sim x$ a orden $1$ en una resta cancela el término principal; necesitas orden $3$ (o factorizar primero).",
          "Usa los desarrollos de Maclaurin: $\\tan(x) = x + \\frac{x^3}{3} + o(x^3)$ y $\\operatorname{sen}(x) = x - \\frac{x^3}{6} + o(x^3)$.",
          "Alternativamente, factoriza $\\tan(x) - \\operatorname{sen}(x) = \\tan(x)(1 - \\cos(x))$ y usa infinitésimos equivalentes en el producto."
        ],
        "hintsByMethod": {
          "equivalentes-taylor-limites": [
            "Expande a orden $3$: $\\tan(x) = x + \\frac{1}{3}x^3 + o(x^3)$ y $\\operatorname{sen}(x) = x - \\frac{1}{6}x^3 + o(x^3)$.",
            "Resta ambos desarrollos: $\\tan(x) - \\operatorname{sen}(x) = \\left(\\frac{1}{3} + \\frac{1}{6}\\right)x^3 + o(x^3) = \\frac{1}{2}x^3 + o(x^3)$.",
            "Divide entre $x^3$ y toma $x \\to 0$: el límite es $\\frac{1}{2}$."
          ],
          "lhopital-cociente": [
            "Factoriza primero para ahorrar derivadas: $\\dfrac{\\tan(x) - \\operatorname{sen}(x)}{x^3} = \\dfrac{\\tan(x)}{x} \\cdot \\dfrac{1 - \\cos(x)}{x^2}$.",
            "Para el primer factor, $\\lim_{x \\to 0} \\frac{\\tan(x)}{x} = 1$ (por L'Hôpital, $\\sec^2(0)/1 = 1$).",
            "Para el segundo factor ($0/0$), aplica L'Hôpital dos veces: $\\lim_{x \\to 0} \\frac{\\operatorname{sen}(x)}{2x} = \\lim_{x \\to 0} \\frac{\\cos(x)}{2} = \\frac{1}{2}$; el producto da $\\frac{1}{2}$."
          ]
        },
        "solutionSteps": [
          "Al evaluar en $x = 0$ obtenemos $\\frac{0}{0}$. Como hay cancelación en la resta, usamos los polinomios de Maclaurin hasta orden $3$ cerca de $x = 0$: $\\tan(x) = x + \\frac{x^3}{3} + o(x^3)$ y $\\operatorname{sen}(x) = x - \\frac{x^3}{6} + o(x^3)$.",
          "Restamos ambos desarrollos: $\\tan(x) - \\operatorname{sen}(x) = \\left(x + \\frac{x^3}{3}\\right) - \\left(x - \\frac{x^3}{6}\\right) + o(x^3) = \\frac{1}{2}x^3 + o(x^3)$.",
          "Dividimos entre $x^3$ (para $x \\neq 0$): $\\dfrac{\\tan(x) - \\operatorname{sen}(x)}{x^3} = \\dfrac{1}{2} + \\dfrac{o(x^3)}{x^3}$.",
          "Como $\\lim_{x \\to 0} \\frac{o(x^3)}{x^3} = 0$, $\\therefore \\lim_{x \\to 0} \\dfrac{\\tan(x) - \\operatorname{sen}(x)}{x^3} = \\dfrac{1}{2}$. $\\blacksquare$"
        ],
        "whyCorrect": "Al expandir hasta orden $3$, los términos lineales $x$ se cancelan y el coeficiente cúbico es $\\frac{1}{3} - (-\\frac{1}{6}) = \\frac{1}{2}$.",
        "reviewTip": "Nunca reemplaces equivalentes de primer orden dentro de una resta donde se anulen; sube el orden de Taylor o factoriza primero en un producto."
      }
    ],
    "quiz": [
      {
        "methodId": "lhopital-cociente",
        "question": "¿Cuál es la condición indispensable antes de aplicar la Regla de L'Hôpital a $\\lim_{x \\to a} \\frac{f(x)}{g(x)}$?",
        "options": [
          "Que el cociente tenga forma indeterminada $\\frac{0}{0}$ o $\\frac{\\infty}{\\infty}$",
          "Que el denominador sea siempre un polinomio de grado $1$",
          "Que la función sea par y acotada en todo $\\mathbb{R}$",
          "Aplicar siempre la regla del cociente $\\frac{f'g - fg'}{g^2}$"
        ],
        "correctIndex": 0,
        "explanation": "La Regla de L'Hôpital solo es válida cuando el cociente produce $\\frac{0}{0}$ o $\\frac{\\infty}{\\infty}$, y deriva numerador y denominador por separado."
      },
      {
        "methodId": "transformacion-producto-diferencia",
        "question": "Para calcular $\\lim_{x \\to 0^+} x^2 \\ln(x)$ (forma $0 \\cdot (-\\infty)$), ¿cuál reescritura resulta más conveniente para L'Hôpital?",
        "options": [
          "$\\frac{x^2}{1/\\ln(x)}$",
          "$\\frac{\\ln(x)}{x^{-2}}$",
          "$\\ln(x^2) \\cdot x$",
          "$x^2 - \\ln(x)$"
        ],
        "correctIndex": 1,
        "explanation": "Dejar $\\ln(x)$ en el numerador y bajar $x^2$ como $x^{-2}$ elimina el logaritmo al derivar: $\\frac{1/x}{-2x^{-3}} = -\\frac{x^2}{2} \\to 0$."
      },
      {
        "methodId": "potencias-indeterminadas-log",
        "question": "¿Cuál es el valor de $\\lim_{x \\to \\infty} \\left(1 + \\frac{5}{x}\\right)^x$?",
        "options": [
          "$1$",
          "$5$",
          "$e^5$",
          "$+\\infty$"
        ],
        "correctIndex": 2,
        "explanation": "Es una forma $1^\\infty$: $\\ln L = \\lim_{x \\to \\infty} x \\ln(1 + 5/x) = 5$, por lo que $L = e^5$."
      },
      {
        "methodId": "jerarquia-ordenes-infinito",
        "question": "Según la jerarquía de órdenes de infinito cuando $x \\to +\\infty$, ¿cuál de los siguientes límites es igual a $0$?",
        "options": [
          "$\\lim_{x \\to \\infty} \\frac{e^x}{x^{100}}$",
          "$\\lim_{x \\to \\infty} \\frac{x^4}{\\ln^{10}(x)}$",
          "$\\lim_{x \\to \\infty} \\frac{x^{20}}{2^x}$",
          "$\\lim_{x \\to \\infty} \\frac{x^x}{e^x}$"
        ],
        "correctIndex": 2,
        "explanation": "Como $x^q \\ll b^x$ para $b = 2 > 1$ y $q = 20$, la exponencial $2^x$ domina a $x^{20}$ y el cociente tiende a $0$."
      },
      {
        "methodId": "equivalentes-taylor-limites",
        "question": "Usando infinitésimos equivalentes cuando $x \\to 0$, ¿cuánto vale $\\lim_{x \\to 0} \\frac{\\ln(1 + 4x)}{\\operatorname{sen}(2x)}$?",
        "options": [
          "$\\frac{1}{2}$",
          "$2$",
          "$4$",
          "$0$"
        ],
        "correctIndex": 1,
        "explanation": "Cerca de $0$, $\\ln(1 + 4x) \\sim 4x$ y $\\operatorname{sen}(2x) \\sim 2x$, luego el cociente tiende a $\\frac{4x}{2x} = 2$."
      }
    ]
  });
})(window.MatInteractiva);
