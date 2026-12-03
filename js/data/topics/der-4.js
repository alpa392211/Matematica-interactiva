/* ==========================================================================
   MATETIC - Tema Autónomo: Derivadas — Máximos y Mínimos, Crecimiento, Concavidad, Puntos de Inflexión y Optimización
   Archivo: js/data/topics/der-4.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('derivadas', {
  "id": "der-4",
  "title": "Máximos y Mínimos, Crecimiento, Concavidad, Puntos de Inflexión y Optimización",
  "summary": "Criterios de la primera y segunda derivada, monotonía, curvatura, puntos de inflexión y modelado de problemas de optimización.",
  "graphPreset": "x^3 - 3*x",
  "interactiveGraph": {
    "mode": "derivatives",
    "title": "Análisis de Curvas: Extremos Relativos, Monotonía y Concavidad",
    "description": "Desplaza x₀ hasta x₀ = -1 (máximo local) y x₀ = 1 (mínimo local) para verificar que la recta tangente se vuelve horizontal (f'(x₀) = 0) y que la curva derivada f'(x) cruza el eje X.",
    "fn": "x^3 - 3*x",
    "x0": -1,
    "h": 0.5,
    "xDomain": [
      -3,
      3
    ],
    "yDomain": [
      -4.5,
      4.5
    ],
    "presets": [
      {
        "label": "Cúbica con máx/mín: x³ - 3x",
        "fn": "x^3 - 3*x",
        "x0": -1,
        "h": 0.5
      },
      {
        "label": "Cuártica doble pozo: 0.25x⁴ - x²",
        "fn": "0.25*x^4 - x^2",
        "x0": 1.41,
        "h": 0.4
      },
      {
        "label": "Inflexión pura: x³",
        "fn": "x^3",
        "x0": 0,
        "h": 0.5
      }
    ]
  },
  "demoAnimations": [
    "der-construccion-fprima",
    "der-velocidad-instantanea"
  ],
  "theory": {
    "intro": [
      "Una de las aplicaciones más poderosas del Cálculo Diferencial en la ingeniería, la física y la economía es la **Optimización**: encontrar las condiciones exactas que maximizan un beneficio, un volumen o la resistencia de una viga, o bien que minimizan el costo de fabricación o el tiempo de recorrido.",
      "En esta lección aprenderás cómo la **primera derivada** $f'(x)$ revela dónde una función crece, decrece o alcanza sus cumbres y valles (**máximos y mínimos**), y cómo la **segunda derivada** $f''(x)$ describe su **concavidad** y sus **puntos de inflexión**."
    ],
    "prerequisites": [
      "Factorización de polinomios y resolución de ecuaciones $f'(x) = 0$ para localizar puntos críticos.",
      "Cálculo de la segunda derivada $f''(x)$ derivando nuevamente la primera derivada $f'(x)$."
    ],
    "detailedExplanation": [
      "**1. Crecimiento, decrecimiento y Puntos Críticos:** Si $f'(x) > 0$ en un intervalo, las rectas tangentes tienen pendiente positiva y la función es **estrictamente creciente**. Si $f'(x) < 0$, las tangentes tienen pendiente negativa y la función es **estrictamente decreciente**. Los puntos del dominio donde $f'(c) = 0$ (tangente horizontal) o donde $f'(c)$ no existe se llaman **puntos críticos**.",
      "**2. Cómo distinguir un Máximo de un Mínimo:**\n- **Criterio de la Primera Derivada:** Si al pasar por el punto crítico $x = c$ de izquierda a derecha el signo de $f'(x)$ cambia de $+$ a $-$ (sube y luego baja), hay un **máximo relativo**. Si cambia de $-$ a $+$ (baja y luego sube), hay un **mínimo relativo**. Si no cambia de signo (como en $f(x)=x^3$ en $x=0$), no hay extremo.\n- **Criterio de la Segunda Derivada:** Si $f'(c) = 0$ y $f''(c) < 0$, la curva es cóncava hacia abajo ($cap$) y $c$ es un **máximo relativo**. Si $f'(c) = 0$ y $f''(c) > 0$, la curva es cóncava hacia arriba ($cup$) y $c$ es un **mínimo relativo**.",
      "**3. Concavidad y Puntos de Inflexión:** La segunda derivada mide la tasa de cambio de la pendiente. Donde $f''(x) > 0$, la pendiente aumenta y la gráfica es **cóncava hacia arriba** (convexa). Donde $f''(x) < 0$, la gráfica es **cóncava hacia abajo**. Un punto donde la curva cambia de concavidad (pasando de $cup$ a $cap$ o viceversa) se llama **punto de inflexión** y se localiza resolviendo $f''(x) = 0$ y verificando el cambio de signo de $f''$."
    ],
    "concepts": [
      {
        "title": "1. Monotonía (Crecimiento y Decrecimiento)",
        "body": "- Si $f'(x) > 0$ para todo $x \\in (a, b) \\implies f(x)$ es **creciente** en $(a, b)$.\n- Si $f'(x) < 0$ para todo $x \\in (a, b) \\implies f(x)$ es **decreciente** en $(a, b)$.\n- Si $f'(c) = 0 \\implies x = c$ es un **punto estacionario (crítico)** con recta tangente horizontal.",
        "simple": "Signo positivo en $f'$ significa gráfica creciendo hacia arriba; signo negativo significa bajando."
      },
      {
        "title": "2. Criterios de la 1.ª y 2.ª Derivada para Máximos y Mínimos",
        "body": "Sea $f'(c) = 0$:\n- **Máximo local en $x = c$:** $f'(x)$ cambia de $+$ a $-$, o bien $f''(c) < 0$.\n- **Mínimo local en $x = c$:** $f'(x)$ cambia de $-$ a $+$, o bien $f''(c) > 0$.",
        "simple": "Primer criterio revisa el antes y después de $f'$ (funciona siempre); segundo criterio evalúa rápido $f''(c)$ (falla si da cero, entonces vuelves al primero)."
      },
      {
        "title": "3. Concavidad y Puntos de Inflexión",
        "body": "- **Cóncava hacia arriba ($\\cup$):** $f''(x) > 0$.\n- **Cóncava hacia abajo ($\\cap$):** $f''(x) < 0$.\n- **Punto de inflexión en $x = x_i$:** $f''(x_i) = 0$ (o no existe) y $f''(x)$ **cambia de signo** al cruzar $x_i$.",
        "simple": "Concavidad positiva abre como U feliz ($\\cup$); concavidad negativa abre como montaña triste ($\\cap$); inflexión es donde cambia la curvatura."
      },
      {
        "title": "4. Metodología de 5 Pasos para Problemas de Optimización",
        "body": "1. Identifica la magnitud a optimizar (función objetivo $Q$) y las restricciones (ecuación auxiliar).\n2. Despeja una variable de la restricción y sustitúyela en $Q$ para obtener una función de **una sola variable** $Q(x)$.\n3. Halla los puntos críticos resolviendo $Q'(x) = 0$.\n4. Verifica con $Q''(x)$ (o en los extremos del dominio) que se trata efectivamente del máximo o mínimo buscado.\n5. Responde con las dimensiones y el valor óptimo.",
        "simple": "Todo problema de optimización consiste en traducir el texto a una función de UNA sola letra, derivar, igualar a cero y verificar que de veras sea máximo o mínimo."
      }
    ],
    "theorems": [
      {
        "badge": "Teorema de Fermat",
        "title": "Condición Necesaria para Extremos Locales Interiores",
        "hypothesis": "$f$ posee un máximo o mínimo local en un punto **interior** $c \\in (a, b)$ de su dominio y $f$ es **derivable** en $c$.",
        "statement": "Necesariamente se cumple que $f'(c) = 0$.",
        "proofSteps": [
          "Supongamos el caso de máximo local en $c$: existe $\\delta > 0$ tal que $f(c + h) \\le f(c)$ para todo $|h| < \\delta$.",
          "Para $h > 0$ ($0 < h < \\delta$): $f(c+h) - f(c) \\le 0 \\implies \\frac{f(c+h)-f(c)}{h} \\le 0$. Al tomar $h \\to 0^+$ se conserva la desigualdad no estricta: $f'_+(c) \\le 0$.",
          "Para $h < 0$ ($-\\delta < h < 0$): el numerador sigue siendo $\\le 0$, pero $h < 0$, luego $\\frac{f(c+h)-f(c)}{h} \\ge 0$, y al tomar $h \\to 0^-$ resulta $f'_-(c) \\ge 0$.",
          "Como $f$ es derivable en $c$, $f'(c) = f'_+(c) = f'_-(c)$. La única cantidad que cumple $0 \\le f'(c) \\le 0$ es $f'(c) = 0$. (El caso de mínimo es análogo invirtiendo signos). $\\blacksquare$"
        ],
        "note": "No sobreprometas el recíproco: $f'(c)=0$ NO garantiza un extremo (en $f(x)=x^3$, $f'(0)=0$ es punto de inflexión). Tampoco aplica si $c$ es un extremo de intervalo cerrado $[a,b]$ o si $f$ no es derivable en $c$ (ej. $|x|$ tiene mínimo en $0$ sin que exista $f'(0)$).",
        "simple": "Si una curva suave llega a su punto más alto o bajo en medio de un tramo abierto, su tangente ahí no puede quedar inclinada: obligatoriamente está horizontal ($f'(c) = 0$)."
      },
      {
        "badge": "Teorema del Valor Medio (Lagrange)",
        "title": "Teorema del Valor Medio y Criterio de Monotonía por el Signo de f'",
        "hypothesis": "$f$ es **continua** en el intervalo cerrado $[a, b]$ y **derivable** en el intervalo abierto $(a, b)$.",
        "statement": "Existe al menos un punto $c \\in (a, b)$ tal que $f'(c) = \\frac{f(b) - f(a)}{b - a}$. Como corolario directo, si $f'(x) > 0$ para todo $x \\in (a, b)$, entonces $f$ es **estrictamente creciente** en $[a, b]$; si $f'(x) < 0$ en $(a, b)$, $f$ es **estrictamente decreciente**.",
        "proofSteps": [
          "Para probar el corolario de monotonía a partir del TVM: sean dos puntos cualesquiera $x_1 < x_2$ dentro de $[a, b]$.",
          "Como $f$ es continua en $[x_1, x_2]$ y derivable en $(x_1, x_2)$, por el TVM existe $c \\in (x_1, x_2)$ tal que $f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$.",
          "Si $f'(x) > 0$ en $(a, b)$, entonces $f'(c) > 0$; además $x_2 - x_1 > 0$, luego el producto es positivo: $f(x_2) - f(x_1) > 0 \\implies f(x_1) < f(x_2)$.",
          "Análogamente, si $f'(x) < 0$ en $(a, b)$, resulta $f(x_2) - f(x_1) < 0 \\implies f(x_1) > f(x_2)$, demostrando decrecimiento estricto. $\\blacksquare$"
        ],
        "note": "**Caso particular (Teorema de Rolle):** Si $f$ es continua en $[a, b]$, derivable en $(a, b)$ y además $f(a) = f(b)$, entonces existe al menos un $c \\in (a, b)$ tal que $f'(c) = 0$. Ambas hipótesis de regularidad ($[a, b]$ cerrado y $(a, b)$ abierto) son indispensables.",
        "simple": "Si viajas en coche de $A$ a $B$ a una velocidad promedio de $80\\text{ km/h}$, en algún instante del recorrido tu velocímetro tuvo que marcar exactamente $80\\text{ km/h}$ (Teorema del Valor Medio)."
      }
    ],
    "formulas": [
      {
        "label": "Condiciones de Extremo y de Inflexión",
        "expr": "\\text{Extremo: } f'(c) = 0 \\quad ; \\quad \\text{Inflexión: } f''(x_i) = 0 \\text{ (con cambio de signo)}",
        "note": "Si f''(c) < 0 hay máximo local; si f''(c) > 0 hay mínimo local.",
        "simple": "Puntos críticos salen de $f'=0$ (extremos posibles) y posibles inflexiones salen de $f''=0$ (confirmando cambio real de signo)."
      }
    ],
    "simpleIntro": "Ahora la derivada se vuelve tu brújula de gráficas y problemas reales: donde $f'$ es cero hay cimas o valles; su signo te dice si subes o bajas; la segunda derivada $f''$ te indica cómo se dobla la curva (concavidad); y todo unido sirve para encontrar máximos o mínimos reales (máxima área, mínimo costo).",
    "simplePrereqs": "Necesitas saber derivar bien, resolver ecuaciones $f'(x)=0$ para sacar puntos críticos y analizar signos positivos/negativos por intervalos.",
    "detailedSimple": [
      "Cuando vas subiendo una colina la pendiente $f'$ es positiva; justo en la cima plana vale cero; al bajar se vuelve negativa. Los candidatos a cima o valle (puntos críticos) están donde $f'=0$ o donde no existe derivada.",
      "Hay dos formas de saber si un punto crítico es cima o valle: mirar si el signo de $f'$ pasa de $+$ a $-$ (criterio 1.ª derivada), o checar si la curva se curva hacia abajo con $f'' < 0$ (criterio 2.ª derivada).",
      "La segunda derivada mide hacia dónde se abre la curva: como tazón hacia arriba ($f'' > 0$) o como arco hacia abajo ($f'' < 0$). Donde cambia de un tipo a otro hay un punto de inflexión."
    ]
  },
  "methods": [
    {
      "id": "criterio-primera-derivada",
      "badge": "Forma 1 · Criterio de la 1.ª Derivada (Signos)",
      "title": "Tabla de intervalos con el signo de $f'(x)$ (funciona SIEMPRE)",
      "when": "Imprescindible cuando $f''(c) = 0$ (como $x^4-4x^3$ en $x=0$), cuando hay valores absolutos/esquinas, o cuando $f''$ es muy pesada de calcular.",
      "idea": "Factoriza $f'(x)$, marca todos sus puntos críticos en la recta y evalúa un número fácil en cada tramo para ver el patrón de flechas ($\\nearrow$ o $\\searrow$).",
      "simple": "Mirar si la gráfica sube o baja antes y después de cada punto crítico jamás miente, ni siquiera en casos trampa donde $f''=0$.",
      "steps": [
        "Calcula $f'(x)$, factorízala y encuentra dónde vale $0$ o no existe.",
        "Divide el dominio en intervalos entre puntos críticos.",
        "Determina el signo de $f'(x)$ en cada intervalo: $+\\to -$ es máximo local, $-\\to +$ es mínimo local, $+\\to +$ o $-\\to -$ NO es extremo."
      ],
      "miniExample": "Para $f'(x)=4x^2(x-3)$: en $x=0$, tanto a izquierda ($x=-1$) como derecha ($x=1$) da negativo ($-\\to -$), así que en $x=0$ no hay extremo.",
      "moreExamples": [
        {
          "title": "Clasificar extremos de cúbica por signos de $f'$",
          "problem": "Encuentra máximos y mínimos locales de $f(x) = x^3 - 3x^2$.",
          "steps": [
            "Factoriza $f'(x) = 3x(x - 2) = 0 \\Rightarrow x = 0$ y $x = 2$.",
            "Signos de $f'$: $+$ en $(-\\infty, 0)$, $-$ en $(0, 2)$, $+$ en $(2, \\infty)$: máximo en $(0, 0)$, mínimo en $(2, -4)$."
          ],
          "result": "Máx. $(0, 0)$, Mín. $(2, -4)$"
        },
        {
          "title": "Caso donde $f'(c) = 0$ NO es extremo (silla)",
          "problem": "Analiza el punto crítico $x = 0$ de $f(x) = x^3 + 2$.",
          "steps": [
            "$f'(x) = 3x^2$ se anula en $x = 0$, pero $3x^2 > 0$ tanto para $x < 0$ como para $x > 0$.",
            "Al no haber cambio de signo ($+ \\to +$), $x = 0$ es punto de inflexión horizontal, no extremo."
          ],
          "result": "Sin extremo local (crece siempre)"
        }
      ],
      "tags": [
        "derivadas",
        "extremos",
        "signos"
      ],
      "solverMethodId": "symbolic-diff"
    },
    {
      "id": "criterio-segunda-derivada",
      "badge": "Forma 2 · Criterio de la 2.ª Derivada",
      "title": "Test rápido con la concavidad $f''(c)$ en puntos estacionarios",
      "when": "El camino más veloz para polinomios normales y problemas de optimización.",
      "idea": "Una vez tienes $f'(c) = 0$, evalúa $f''(c)$: si es positivo ($\\cup$, tazón hacia arriba) es mínimo; si es negativo ($\\cap$, arco hacia abajo) es máximo.",
      "simple": "Piensa en la curvatura de $f''$: negativo es una carita triste/montaña ($\\cap$) así que su centro es lo más alto (máximo); positivo es una copa ($\\cup$) y su centro es lo más bajo (mínimo).",
      "steps": [
        "Resuelve $f'(x) = 0$ para hallar $c$.",
        "Calcula $f''(x)$ y evalúala en $c$.",
        "$f''(c) > 0 \\implies$ mínimo local; $f''(c) < 0 \\implies$ máximo local; si $f''(c) = 0$ pasa obligatoriamente a la Forma 1."
      ],
      "miniExample": "En $A(x)=120x-2x^2$: $A'(x)=120-4x=0 \\implies x=30$. Como $A''(30)=-4 < 0$, confirmado que es área máxima.",
      "moreExamples": [
        {
          "title": "Clasificación instantánea con $f''(c)$",
          "problem": "Clasifica los puntos críticos de $f(x) = x^3 - 12x + 1$.",
          "steps": [
            "$f'(x) = 3x^2 - 12 = 0 \\Rightarrow x = \\pm 2$; segunda derivada $f''(x) = 6x$.",
            "$f''(-2) = -12 < 0$ (máximo local en $(-2, 17)$) y $f''(2) = 12 > 0$ (mínimo local en $(2, -15)$)."
          ],
          "result": "Máx. $(-2, 17)$, Mín. $(2, -15)$"
        },
        {
          "title": "Concavidad en función con exponente y logaritmo",
          "problem": "Clasifica el punto crítico de $f(x) = x - \\ln x$ ($x > 0$).",
          "steps": [
            "$f'(x) = 1 - \\frac{1}{x} = 0 \\Rightarrow x = 1$; además $f''(x) = \\frac{1}{x^2}$.",
            "Como $f''(1) = 1 > 0$, la curva es cóncava hacia arriba y $(1, 1)$ es mínimo."
          ],
          "result": "Mínimo absoluto en $(1, 1)$"
        }
      ],
      "tags": [
        "derivadas",
        "concavidad",
        "inflexion"
      ],
      "solverMethodId": "symbolic-diff"
    },
    {
      "id": "optimizacion-derivada",
      "badge": "Forma 3 · Optimización: Derivada vs. Vértice / Desigualdad MA-MG",
      "title": "Comparar método del Cálculo con atajos algebraicos sin derivar",
      "when": "En optimización de rectángulos, cercas y funciones cuadráticas ($ax^2+bx+c$).",
      "idea": "Puedes usar la receta clásica de derivar $A'(x)=0$, O en problemas cuadráticos hallar el vértice $x = -b/(2a)$, O usar desigualdad Media Aritmética–Geométrica ($a+b \\ge 2\\sqrt{ab}$, igualdad cuando $a=b$).",
      "simple": "Para maximizar un rectángulo con perímetro fijo, siempre reparte la cerca en partes iguales entre lados horizontales y verticales ($2x = 60$ y $y = 60$).",
      "steps": [
        "Método Cálculo: plantea magnitud $M(x, y)$, sustituye restricción para dejar $M(x)$, resuelve $M'(x)=0$ y valida con $M''$.",
        "Atajo cuadrático: en $M(x) = ax^2+bx+c$, el óptimo está directo en $x = -b/(2a)$.",
        "Atajo simetría (MA-MG): cuando dos tramos suman fijo ($2x + y = 120$), su producto se maximiza cuando ambas partes del reparto valen la mitad ($2x = y = 60$)."
      ],
      "miniExample": "En cerca $2x + y = 120$: divide el presupuesto $120$ mitad y mitad entre largo ($y=60$) y el total de los dos anchos ($2x=60 \\implies x=30$). ¡Área $1800$ al instante!",
      "moreExamples": [
        {
          "title": "Área máxima de corral comparando Derivada vs. Vértice",
          "problem": "Maximiza $A(x) = x(80 - 2x)$ para $0 < x < 40$.",
          "steps": [
            "Por derivada: $A'(x) = 80 - 4x = 0 \\Rightarrow x = 20$.",
            "Por vértice de parábola con raíces $0$ y $40$: $x_v = \\frac{0 + 40}{2} = 20$, dando $A(20) = 800$."
          ],
          "result": "$A_{\\max} = 800$ en $x = 20$"
        },
        {
          "title": "Mínimo de suma con producto fijo usando MA-MG",
          "problem": "Minimiza $S(x) = x + \\frac{16}{x}$ para $x > 0$.",
          "steps": [
            "Por desigualdad MA-MG: $\\frac{x + 16/x}{2} \\ge \\sqrt{x \\cdot \\frac{16}{x}} = 4 \\Rightarrow S(x) \\ge 8$.",
            "La igualdad ocurre cuando $x = \\frac{16}{x} \\Rightarrow x = 4$ (coincide con $S'(x) = 1 - \\frac{16}{x^2} = 0$)."
          ],
          "result": "$S_{\\min} = 8$ en $x = 4$"
        }
      ],
      "tags": [
        "derivadas",
        "optimizacion",
        "ma-mg"
      ]
    },
    {
      "id": "extremos-absolutos-intervalo",
      "badge": "Forma 4 · Extremos Absolutos en [a, b] (Competencia de Fronteras)",
      "title": "Evaluar y comparar $f$ en puntos críticos interiores Y extremos $f(a), f(b)$",
      "when": "Cuando un problema da un intervalo cerrado $[a, b]$.",
      "idea": "Un máximo o mínimo absoluto puede vivir dentro (punto crítico) o en las paredes del intervalo $[a, b]$: lista TODOS los candidatos y quédate con el número mayor y menor de $f(x)$.",
      "simple": "En un tramo con inicio y fin cerrados, solo haz un torneo evaluando $f$ en los bordes y en los críticos internos: el número más grande gana el máximo absoluto.",
      "steps": [
        "Encuentra los puntos críticos que caigan ESTRICTAMENTE dentro de $(a, b)$.",
        "Calcula $f(a)$, $f(b)$ y $f(c_i)$ para todos los críticos internos.",
        "El mayor valor de $f$ es el máximo absoluto; el menor es el mínimo absoluto."
      ],
      "miniExample": "Para $x^2$ en $[-1, 3]$: crítico $x=0$ da $0$; bordes $f(-1)=1$, $f(3)=9$. Mínimo abs $=0$, Máximo abs $=9$.",
      "moreExamples": [
        {
          "title": "Competencia de fronteras en intervalo cerrado",
          "problem": "Halla máximo y mínimo absolutos de $f(x) = x^2 - 4x + 5$ en $[0, 5]$.",
          "steps": [
            "Punto crítico interior: $f'(x) = 2x - 4 = 0 \\Rightarrow x = 2 \\in [0, 5]$.",
            "Compara los candidatos: $f(0) = 5$, $f(2) = 1$, $f(5) = 10$."
          ],
          "result": "Mín. abs. $1$ (en $x = 2$); Máx. abs. $10$ (en $x = 5$)"
        },
        {
          "title": "Descartar críticos fuera del intervalo",
          "problem": "Encuentra los extremos absolutos de $f(x) = x^3 - 3x$ en $[0, 2]$.",
          "steps": [
            "$f'(x) = 3(x^2 - 1) = 0 \\Rightarrow x = 1$ (válido) y $x = -1$ (se descarta por estar fuera de $[0, 2]$).",
            "Evalúa: $f(0) = 0$, $f(1) = -2$, $f(2) = 2$."
          ],
          "result": "Mín. abs. $-2$ ($x = 1$); Máx. abs. $2$ ($x = 2$)"
        }
      ],
      "tags": [
        "derivadas",
        "extremos",
        "fronteras"
      ]
    },
    {
      "id": "lectura-grafica-derivadas",
      "badge": "Forma 5 · Conexión Gráfica f, f', f'' y TVM",
      "title": "Leer máximos e inflexiones desde la gráfica de $f'$ y comprobar Teorema del Valor Medio",
      "when": "En ejercicios conceptuales donde te muestran la gráfica de $f'(x)$ en vez de $f(x)$, o te piden hallar $c$ en el TVM.",
      "idea": "Cruces por cero de $f'$ son extremos de $f$; máximos y mínimos de $f'$ son puntos de inflexión de $f$ (ahí es donde $f''=0$!).",
      "simple": "Cualquier cima o valle que veas en el dibujo de $f'$ señala automáticamente un punto de inflexión en la curva original $f$.",
      "steps": [
        "En la gráfica de $f'(x)$: mira dónde está arriba del eje ($f$ sube) o abajo ($f$ baja).",
        "Los picos o valles de $f'(x)$ indican puntos de inflexión de $f(x)$.",
        "En TVM en $[a, b]$: calcula la pendiente secante $\\frac{f(b)-f(a)}{b-a}$ e igualala a $f'(c)$."
      ],
      "miniExample": "Si $f'(x) = 3(x-1)(x-3)$: cruza cero en $1$ y $3$ (extremos de $f$); su vértice en $x=2$ donde $f''=0$ es el punto de inflexión.",
      "moreExamples": [
        {
          "title": "Teorema del Valor Medio (TVM) en parábola",
          "problem": "Halla $c \\in (1, 4)$ tal que $f'(c) = \\frac{f(4) - f(1)}{4 - 1}$ para $f(x) = x^2 + 2x$.",
          "steps": [
            "Pendiente secante: $\\frac{24 - 3}{3} = 7$. Derivada: $f'(c) = 2c + 2$.",
            "Iguala $2c + 2 = 7 \\Rightarrow c = 2.5 \\in (1, 4)$."
          ],
          "result": "$c = 2.5$"
        },
        {
          "title": "Leer inflexión y extremos desde la gráfica de $f'$",
          "problem": "Si $f'(x) = (x - 1)(x - 5)$, identifica dónde $f$ tiene máximo, mínimo e inflexión.",
          "steps": [
            "$f'$ cambia de $+$ a $-$ en $x = 1$ (máximo de $f$) y de $-$ a $+$ en $x = 5$ (mínimo de $f$).",
            "El vértice de $f'$ está en $x = 3$ (donde $f''(3) = 0$ y cambia de signo): ahí hay punto de inflexión de $f$."
          ],
          "result": "Máx. $x=1$, Mín. $x=5$, Inflexión $x=3$"
        }
      ],
      "tags": [
        "derivadas",
        "grafica",
        "tvm"
      ]
    },
    {
      "id": "razones-relacionadas-5-pasos",
      "badge": "Forma 6 · Razones relacionadas (5 pasos)",
      "title": "Razones de cambio relacionadas (método sistemático de 5 pasos)",
      "when": "En problemas donde dos o más magnitudes cambian con el tiempo $t$ (globos inflándose, escaleras deslizándose, tanques cónicos, sombras).",
      "idea": "Relaciona las variables geométricamente ANTES de sustituir números del instante, deriva toda la ecuación implícitamente respecto a $t$, y solo al final sustituye los datos.",
      "simple": "Regla de oro: nunca metas el valor del instante antes de derivar, porque si lo congelas te dará derivada cero. Deriva con letras y sustituye al final.",
      "steps": [
        "1. Dibuja e identifica qué tasas $\\frac{dx}{dt}$ te dan y qué tasa $\\frac{dy}{dt}$ te piden.",
        "2. Escribe la ecuación geométrica que vincula las variables (Pitágoras, volumen, semejanza).",
        "3. Deriva ambos miembros respecto al tiempo $t$ aplicando Regla de la Cadena.",
        "4. Sustituye los valores del instante específico y despeja la tasa incógnita con sus unidades."
      ],
      "miniExample": "Globo esférico $V = \\frac{4}{3}\\pi r^3$ con $\\frac{dr}{dt} = 2\\;\\text{cm/s}$ en $r = 5$: $\\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt} = 4\\pi(25)(2) = 200\\pi\\;\\text{cm}^3/\\text{s}$.",
      "moreExamples": [
        {
          "title": "Escalera deslizándose contra una pared",
          "problem": "Una escalera de $5\\;\\text{m}$ resbala alejándose de la pared a $0.6\\;\\text{m/s}$. ¿Qué tan rápido baja la cima cuando la base está a $3\\;\\text{m}$?",
          "steps": [
            "Relación: $x^2 + y^2 = 25$. Cuando $x = 3$, $y = 4$.",
            "Derivamos respecto a $t$: $2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0 \\implies \\frac{dy}{dt} = -\\frac{x}{y}\\frac{dx}{dt} = -\\frac{3}{4}(0.6) = -0.45\\;\\text{m/s}$."
          ],
          "result": "$-0.45\\;\\text{m/s}$ (baja a $0.45\\;\\text{m/s}$)"
        },
        {
          "title": "Círculo en expansión",
          "problem": "El área de una mancha circular crece a $12\\pi\\;\\text{m}^2/\\text{min}$. ¿A qué ritmo crece el radio cuando $r = 3\\;\\text{m}$?",
          "steps": [
            "$A = \\pi r^2 \\implies \\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt}$.",
            "$12\\pi = 2\\pi(3)\\frac{dr}{dt} \\implies \\frac{dr}{dt} = 2\\;\\text{m/min}$."
          ],
          "result": "$2\\;\\text{m/min}$"
        }
      ],
      "tags": [
        "derivadas",
        "razones-relacionadas",
        "aplicaciones"
      ]
    },
    {
      "id": "rolle-y-valor-medio",
      "badge": "Forma 7 · Teorema de Rolle y TVM",
      "title": "Teorema de Rolle y Teorema del Valor Medio (TVM) con verificación de hipótesis",
      "when": "Para garantizar existencia de raíces de $f'(c) = 0$, demostrar desigualdades o hallar el instante donde la velocidad instantánea iguala a la promedio.",
      "idea": "Si $f$ es continua en $[a, b]$ y derivable en $(a, b)$, existe $c \\in (a, b)$ con $f'(c) = \\frac{f(b) - f(a)}{b - a}$ (si además $f(a) = f(b)$, Rolle garantiza $f'(c) = 0$).",
      "simple": "Si recorriste $100\\;\\text{km}$ en $1\\;\\text{hora}$ sin teletransportarte, en algún momento exacto tu velocímetro marcó exactamente $100\\;\\text{km/h}$.",
      "steps": [
        "Verifica explícitamente las 2 hipótesis: continuidad en $[a, b]$ y derivabilidad en $(a, b)$ (sin saltos ni picos).",
        "Calcula la pendiente secante media $m = \\frac{f(b) - f(a)}{b - a}$.",
        "Resuelve $f'(c) = m$ y selecciona únicamente los valores $c$ que caen estrictamente dentro de $(a, b)$."
      ],
      "miniExample": "En $f(x) = x^2$ sobre $[1, 3]$: $m = \\frac{9 - 1}{3 - 1} = 4$. Resolvemos $2c = 4 \\implies c = 2 \\in (1, 3)$.",
      "moreExamples": [
        {
          "title": "Aplicación del Teorema de Rolle",
          "problem": "Halla $c \\in (0, 4)$ garantizado por Rolle para $f(x) = x^2 - 4x + 5$.",
          "steps": [
            "Como $f$ es polinómica, es continua en $[0, 4]$, derivable en $(0, 4)$ y cumple $f(0) = 5 = f(4)$.",
            "Resolvemos $f'(c) = 2c - 4 = 0 \\implies c = 2 \\in (0, 4)$."
          ],
          "result": "$c = 2$"
        },
        {
          "title": "Cuándo falla la hipótesis del TVM",
          "problem": "¿Aplica el TVM a $f(x) = |x|$ en $[-1, 1]$?",
          "steps": [
            "$f$ es continua en $[-1, 1]$, pero NO es derivable en $x = 0 \\in (-1, 1)$.",
            "De hecho $\\frac{f(1)-f(-1)}{2} = 0$, pero $f'(x)$ solo vale $\\pm 1$ y nunca es $0$."
          ],
          "result": "No aplica (falla derivabilidad en $x = 0$)"
        }
      ],
      "tags": [
        "derivadas",
        "tvm",
        "rolle",
        "teoremas"
      ]
    }
  ],
  "examples": [
    {
      "title": "Ejemplo 1: Máximos, mínimos, crecimiento y punto de inflexión",
      "problem": "Analiza completamente los extremos relativos y el punto de inflexión de $f(x) = x^3 - 6x^2 + 9x + 1$.",
      "steps": [
        {
          "title": "Paso 1: Hallar f'(x) e igualar a cero para obtener los puntos críticos",
          "math": "f'(x) = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3) = 3(x - 1)(x - 3) = 0 \\implies x_1 = 1, \\; x_2 = 3",
          "reason": "Factorizamos la primera derivada y hallamos los dos valores donde la tangente es horizontal."
        },
        {
          "title": "Paso 2: Clasificar con el criterio de la segunda derivada f''(x)",
          "math": "f''(x) = 6x - 12 \\implies \\begin{cases} f''(1) = -6 < 0 \\implies \\text{Máximo en } (1, f(1)) = (1, 5) \\\\ f''(3) = +6 > 0 \\implies \\text{Mínimo en } (3, f(3)) = (3, 1) \\end{cases}",
          "reason": "Como f''(1) < 0 hay un máximo relativo en x = 1; como f''(3) > 0 hay un mínimo relativo en x = 3."
        },
        {
          "title": "Paso 3: Hallar el punto de inflexión resolviendo f''(x) = 0",
          "math": "6x - 12 = 0 \\implies x_i = 2 \\quad ; \\quad f(2) = 8 - 24 + 18 + 1 = 3 \\implies P_{\\text{inf}}(2, 3)",
          "reason": "En x = 2 la segunda derivada cambia de negativa a positiva, cambiando la concavidad de ∩ a ∪."
        }
      ],
      "simple": "Derivamos $f'(x) = 3x^2-12x+9$, la factorizamos en $3(x-1)(x-3)$ para hallar los críticos $1$ y $3$, probamos dónde sube o baja, y con $f''(x)=6x-12$ ubicamos la inflexión en $x=2$.",
      "alternativeMethods": [
        {
          "methodId": "criterio-primera-derivada",
          "badge": "Método 2 · Criterio rápido de la 2.ª Derivada",
          "title": "Evaluar $f''(1)$ y $f''(3)$ en vez de construir tabla de signos",
          "when": "Más rápido que evaluar valores de prueba en cada intervalo.",
          "steps": [
            "Ya que $f''(x) = 6x - 12$ y los críticos son $x=1$ y $x=3$:",
            "Evalúa $f''(1) = 6(1) - 12 = -6 < 0 \\implies$ Máximo local en $(1, f(1)) = (1, 5)$.",
            "Evalúa $f''(3) = 6(3) - 12 = +6 > 0 \\implies$ Mínimo local en $(3, f(3)) = (3, 1)$."
          ],
          "result": "Máx $(1, 5)$, Mín $(3, 1)$, Inflexión $(2, 3)$",
          "simple": "Con $f''(x)=6x-12$ ves en dos segundos que en $1$ es negativa (cima) y en $3$ positiva (valle), sin tener que armar tabla de intervalos."
        },
        {
          "methodId": "criterio-segunda-derivada",
          "badge": "Método 3 · Simetría natural de las cúbicas",
          "title": "Toda cúbica es simétrica respecto a su punto de inflexión",
          "when": "Comprobación geométrica en funciones de grado 3.",
          "steps": [
            "Nota que el punto de inflexión ($x_i = 2$) queda justo en el punto medio entre el máximo ($x=1$) y el mínimo ($x=3$).",
            "Sus alturas también promedian exacto: $\\frac{5 + 1}{2} = 3 = f(2)$."
          ],
          "result": "Inflexión exacta en el punto medio $(2, 3)$",
          "simple": "En cualquier función cúbica, el punto de inflexión siempre cae justo a la mitad entre el máximo y el mínimo."
        }
      ],
      "methodId": "criterio-segunda-derivada"
    },
    {
      "title": "Ejemplo 2: Problema aplicado de optimización de área",
      "problem": "Se dispone de $120\\text{ m}$ de cerca para delimitar un terreno rectangular junto a un río recto (el lado del río no requiere cerca). ¿Cuáles son las dimensiones que maximizan el área encerrada y cuál es dicha área máxima?",
      "steps": [
        {
          "title": "Paso 1: Plantear la restricción de perímetro y la función objetivo de área",
          "math": "2x + y = 120 \\implies y = 120 - 2x \\quad ; \\quad A(x) = x \\cdot y = x(120 - 2x) = 120x - 2x^2",
          "reason": "Llamamos x a los dos lados perpendiculares al río e y al lado paralelo al río."
        },
        {
          "title": "Paso 2: Derivar A(x), igualar a cero y comprobar con A''(x)",
          "math": "A'(x) = 120 - 4x = 0 \\implies x = 30\\text{ m} \\quad ; \\quad A''(x) = -4 < 0 \\text{ (Máximo)}",
          "reason": "La segunda derivada negativa confirma que x = 30 m produce el área máxima."
        },
        {
          "title": "Paso 3: Calcular la dimensión y y el área máxima",
          "math": "y = 120 - 2(30) = 60\\text{ m} \\quad ; \\quad A_{\\max} = 30 \\times 60 = 1800\\text{ m}^2",
          "reason": "El terreno óptimo mide 30 m de fondo por 60 m de frente, con un área máxima de 1800 m²."
        }
      ],
      "simple": "Expresamos el área usando solo el ancho $x$ ($A = x(120-2x)$), derivamos e igualamos a cero para obtener $x = 30\\text{ m}$ y largo $y = 60\\text{ m}$, logrando el área tope de $1800\\text{ m}^2$.",
      "alternativeMethods": [
        {
          "methodId": "optimizacion-derivada",
          "badge": "Método 2 · Vértice parabólico o Reparto Equitativo (Sin derivar)",
          "title": "Completar el cuadrado / vértice $-b/(2a)$ o igualdad de presupuesto",
          "when": "Atajo instantáneo en optimizaciones cuadráticas.",
          "steps": [
            "Como $A(x) = -2x^2 + 120x$ es una parábola hacia abajo, su vértice está en $x = -\\frac{120}{2(-2)} = 30\\text{ m}$.",
            "Por reparto equilibrado de la cerca $2x + y = 120$: dedica la mitad del alambre ($60\\text{ m}$) al lado paralelo al río ($y = 60$) y la otra mitad ($60\\text{ m}$) a los dos tramos laterales ($2x = 60 \\implies x = 30$)."
          ],
          "result": "$x=30\\text{ m}$, $y=60\\text{ m}$, $A_{\\max}=1800\\text{ m}^2$",
          "simple": "Siempre que cercas tres lados con alambre total $L$, el lado largo paralelo mide justo la mitad ($L/2$) y cada lado corto un cuarto ($L/4$)."
        },
        {
          "methodId": "optimizacion-derivada",
          "badge": "Método 3 · Desigualdad Media Aritmética–Geométrica (MA-MG)",
          "title": "Acotar el área $(2x)\\cdot y$ desde la suma fija $2x + y = 120$",
          "when": "Demostración elegante de optimización usando álgebra pura sin derivadas.",
          "steps": [
            "Por MA-MG para números positivos: $\\sqrt{(2x)\\cdot y} \\le \\frac{2x + y}{2} = \\frac{120}{2} = 60$.",
            "Elevando al cuadrado: $2xy \\le 3600 \\implies A = xy \\le 1800\\text{ m}^2$.",
            "El tope $1800$ solo se alcanza cuando los dos sumandos son iguales: $2x = y = 60 \\implies x = 30\\text{ m}$."
          ],
          "result": "$x=30\\text{ m}$, $y=60\\text{ m}$, $A_{\\max}=1800\\text{ m}^2$",
          "simple": "Como dos cosas que suman $120$ alcanzan su multiplicación más grande cuando valen igual ($60$ y $60$), $2x = 60$ y $y = 60$."
        }
      ],
      "methodId": "optimizacion-derivada"
    },
    {
      "title": "Ejemplo 3: Punto estacionario que NO es extremo (f(x) = x⁴ - 4x³)",
      "problem": "Determina los intervalos de crecimiento/decrecimiento, puntos críticos, extremos relativos y puntos de inflexión de $f(x) = x^4 - 4x^3$.",
      "graphPayload": {
        "kind": "derivative",
        "expr": "x^4 - 4*x^3",
        "tangentX": 3,
        "showDerivative": true
      },
      "steps": [
        {
          "title": "Paso 1: Calcular puntos críticos con f'(x) = 0",
          "math": "f'(x) = 4x^3 - 12x^2 = 4x^2(x - 3) = 0 \\implies x = 0 \\; \\text{y} \\; x = 3",
          "reason": "Factorizamos 4x² para distinguir rápidamente la multiplicidad de cada raíz crítica."
        },
        {
          "title": "Paso 2: Analizar el signo de f'(x) alrededor de x = 0 y x = 3",
          "math": "\\text{En } (-\\infty, 0): f'(x) < 0; \\quad \\text{en } (0, 3): f'(x) < 0; \\quad \\text{en } (3, \\infty): f'(x) > 0",
          "reason": "Como 4x² ≥ 0 siempre, el signo lo dicta (x - 3). En x = 0 la función decrece antes y después: f'(0) = 0 pero NO es extremo. En x = 3 cambia de - a +: mínimo absoluto f(3) = -27."
        },
        {
          "title": "Paso 3: Concavidad y puntos de inflexión con f''(x)",
          "math": "f''(x) = 12x^2 - 24x = 12x(x - 2) = 0 \\implies x = 0 \\; (f(0)=0) \\; \\text{y} \\; x = 2 \\; (f(2) = -16)",
          "reason": "En x = 0 y x = 2 hay cambio de signo en f''(x), por lo que ambos son puntos de inflexión."
        }
      ],
      "simple": "Igualando $f'=0$ salen $x=0$ y $x=3$, pero al probar signos o mirar $x=0$ vemos que antes de $0$ baja y después de $0$ sigue bajando (es solo una meseta de descanso / inflexión horizontal); el mínimo real está en $x=3$.",
      "alternativeMethods": [
        {
          "methodId": "criterio-primera-derivada",
          "badge": "Método 2 · Signo de f' sin hacer tabla numérica",
          "title": "Factorización $f'(x) = 4x^2(x - 3)$: el cuadrado $x^2 \\ge 0$ jamás cambia de signo",
          "when": "Para identificar puntos estacionarios falsos a simple vista.",
          "steps": [
            "Observa $4x^2$: como está elevado a potencia par ($2$), es positivo tanto a la izquierda como a la derecha de $x=0$.",
            "Por lo tanto, el único factor capaz de cambiar el signo es $(x - 3)$ (cambia de $-$ a $+$ en $x = 3$).",
            "Multiplicidad par ($x^2$) $\\implies$ no hay extremo en $0$, sino silla horizontal."
          ],
          "result": "Solo mínimo en $x = 3$ ($-27$); inflexiones en $x=0$ y $x=2$",
          "simple": "Cuando una raíz crítica sale repetida un número par de veces (como $x^2$), la derivada NO cambia de signo allí y por eso NO es máximo ni mínimo."
        },
        {
          "methodId": "criterio-primera-derivada",
          "badge": "Método 3 · Prueba mixta: 2.ª derivada en x = 3 y valores vecinos alrededor de x = 0",
          "title": "Confirmar $f''(3) > 0$ y comparar alturas $f(-1), f(0), f(1)$",
          "when": "Útil para verificar rápidamente sin errores de tabla.",
          "steps": [
            "En $x=3$: $f''(3) = 12(3)^2 - 24(3) = 108 - 72 = +36 > 0 \\implies$ mínimo local en $(3, -27)$.",
            "En $x=0$, $f''(0)=0$ no concluye; evaluamos valores alrededor: $f(-1) = 1+4 = 5 > f(0) = 0 > f(1) = 1-4 = -3$. Como baja antes y sigue bajando después, es punto de inflexión con tangente horizontal."
          ],
          "result": "Mínimo en $(3, -27)$; silla horizontal en $(0, 0)$ e inflexión en $(2, -16)$",
          "simple": "Comparar tres alturas rápidas ($5 \\to 0 \\to -3$) demuestra al instante que en $0$ la curva no rebotó sino que siguió bajando."
        }
      ],
      "methodId": "criterio-primera-derivada"
    },
    {
      "title": "Ejemplo 4: Verificación del Teorema del Valor Medio de Lagrange en [0, 2]",
      "problem": "Comprueba que $f(x) = x^3 - x$ satisface las hipótesis del Teorema del Valor Medio en $[0, 2]$ y encuentra todos los valores $c \\in (0, 2)$ garantizados por el teorema.",
      "steps": [
        {
          "title": "Paso 1: Verificar hipótesis de continuidad y derivabilidad",
          "math": "f(x) = x^3 - x \\text{ es polinómica } \\implies \\text{continua en } [0, 2] \\text{ y derivable en } (0, 2)",
          "reason": "Sin comprobar primero ambas hipótesis en el intervalo cerrado y abierto respectivamente, no sería válido invocar el TVM."
        },
        {
          "title": "Paso 2: Igualar la razón promedio con la derivada f'(c)",
          "math": "\\frac{f(2) - f(0)}{2 - 0} = \\frac{(8 - 2) - 0}{2} = 3 \\quad ; \\quad f'(c) = 3c^2 - 1 = 3 \\implies 3c^2 = 4",
          "reason": "Buscamos el punto interior donde la pendiente instantánea iguala a la pendiente secante entre (0,0) y (2,6)."
        },
        {
          "title": "Paso 3: Seleccionar el valor c dentro del intervalo abierto (0, 2)",
          "math": "c = \\pm\\sqrt{\\frac{4}{3}} = \\pm\\frac{2}{\\sqrt{3}} \\implies c = \\frac{2}{\\sqrt{3}} \\approx 1.1547 \\in (0, 2)",
          "reason": "Descartamos -2/√3 por quedar fuera de (0, 2) y retenemos c = 2/√3 ≈ 1.1547."
        }
      ],
      "simple": "Verificamos continuidad y derivabilidad de $x^3-x$ en $[0, 2]$, calculamos la inclinación promedio de la cuerda que une los dos extremos (da $3$), e igualamos $3c^2-1 = 3$ para encontrar $c = \\frac{2}{\\sqrt{3}} \\approx 1.1547$.",
      "alternativeMethods": [
        {
          "methodId": "extremos-absolutos-intervalo",
          "badge": "Método 2 · Interpretación geométrica (Secante paralela)",
          "title": "Comparar visualmente la recta secante $y = 3x$ con la tangente en $c$",
          "when": "Para entender qué representa ese punto $c \\approx 1.155$ en la gráfica.",
          "steps": [
            "Los extremos son $A(0, 0)$ y $B(2, 6)$, así que la secante es la recta $y = 3x$.",
            "Deslizando la recta $y = 3x + k$ hacia abajo paralelamente hasta que apenas toque a $y = x^3 - x$ en $(0, 2)$, el punto de roce ocurre exactamente en $c = 2/\\sqrt{3}$."
          ],
          "result": "$c = \\frac{2}{\\sqrt{3}} \\approx 1.1547$",
          "simple": "El número $c$ es el punto exacto donde la montaña tiene la misma inclinación que la cuerda recta tendida de punta a punta."
        },
        {
          "methodId": "lectura-grafica-derivadas",
          "badge": "Método 3 · Función auxiliar y Teorema de Rolle",
          "title": "Restar la recta secante $y = 3x$ para aplicar Rolle a $g(x) = f(x) - 3x$",
          "when": "Explica cómo se demuestra y verifica formalmente el Teorema del Valor Medio.",
          "steps": [
            "Define la diferencia vertical entre curva y cuerda: $g(x) = (x^3 - x) - 3x = x^3 - 4x$.",
            "En los extremos vale cero: $g(0) = 0$ y $g(2) = 8 - 8 = 0$.",
            "Por el Teorema de Rolle existe $c \\in (0, 2)$ con $g'(c) = 3c^2 - 4 = 0 \\implies c = \\frac{2}{\\sqrt{3}}$."
          ],
          "result": "$c = \\frac{2}{\\sqrt{3}} \\approx 1.1547$",
          "simple": "Si restas la línea inclinada de la cuerda, la gráfica se vuelve horizontal en las puntas y el punto más alejado de la cuerda te da directo $c$."
        }
      ],
      "methodId": "lectura-grafica-derivadas"
    }
  ],
  "commonMistakes": [
    {
      "wrong": "Afirmar que todo punto donde $f'(c) = 0$ es automáticamente un máximo o un mínimo.",
      "correct": "$f'(c) = 0$ es solo una condición necesaria (candidato). En $f(x) = x^3$, tenemos $f'(0) = 0$, pero $x = 0$ es un punto de inflexión con tangente horizontal, no un extremo.",
      "why": "Para que exista un extremo relativo, la primera derivada debe cambiar de signo al atravesar $x = c$.",
      "simple": "Que $f'(c)=0$ NO garantiza cima ni valle: en $f(x)=x^3$ o $x^4-4x^3$ en $x=0$, la curva se aplana un instante pero sigue yendo en la misma dirección.",
      "methodId": "criterio-primera-derivada"
    },
    {
      "wrong": "Confundir el valor de la abscisa crítica $x = c$ con el valor máximo o mínimo de la función $f(c)$.",
      "correct": "Si te piden \"¿en qué valor de $x$ ocurre el máximo?\", la respuesta es $c$; si te piden \"¿cuál es el valor máximo de la función?\", debes evaluar $f(c)$ en la función original.",
      "why": "$x = c$ indica la ubicación horizontal, mientras que $y = f(c)$ indica la altura máxima o mínima alcanzada.",
      "simple": "Lee con calma qué pregunta el problema: si pregunta \"dónde ocurre\" respondes la $x$; si pregunta \"cuál es el área/ganancia máxima\" debes meter $x$ de vuelta en $f(x)$ para dar la altura $y$.",
      "methodId": "extremos-absolutos-intervalo"
    }
  ],
  "exercises": [
    {
      "id": "der-4-ex1",
      "level": "basico",
      "statement": "Halla el valor de $x$ donde la función $f(x) = x^2 - 8x + 19$ alcanza su mínimo absoluto.",
      "answer": "4",
      "alternatives": [
        "4"
      ],
      "placeholder": "Valor de x del mínimo...",
      "hints": [
        "Calcula la primera derivada $f'(x)$ de $x^2 - 8x + 19$.",
        "Iguala $f'(x) = 2x - 8 = 0$ y despeja $x$.",
        "Como $f''(x) = 2 > 0$, ese punto crítico corresponde al mínimo."
      ],
      "solutionSteps": [
        "Derivando: $f'(x) = 2x - 8 = 0 \\implies x = 4$.",
        "Como $f''(4) = 2 > 0$, la parábola tiene su mínimo en $x = 4$."
      ],
      "reviewTip": "Recuerda igualar la primera derivada $f'(x) = 2x - 8$ a cero y despejar $x$.",
      "whyCorrect": "¡Correcto! En $x = 4$ la pendiente tangente se anula y la concavidad positiva ($f'' = 2 > 0$) garantiza un mínimo.",
      "methodId": "criterio-primera-derivada",
      "hintsByMethod": {
        "criterio-primera-derivada": [
          "Calcula la primera derivada $f'(x)$ de $x^2 - 8x + 19$.",
          "Iguala $f'(x) = 2x - 8 = 0$ y despeja $x$.",
          "Como $f''(x) = 2 > 0$, ese punto crítico corresponde al mínimo."
        ],
        "criterio-segunda-derivada": [
          "Usando el enfoque **Test rápido con la concavidad $f''(c)$ en puntos estacionarios**: Resuelve $f'(x) = 0$ para hallar $c$.",
          "Iguala $f'(x) = 2x - 8 = 0$ y despeja $x$.",
          "Como $f''(x) = 2 > 0$, ese punto crítico corresponde al mínimo."
        ],
        "rolle-y-valor-medio": [
          "Enfoque alternativo (**Teorema de Rolle y TVM**): Verifica explícitamente las 2 hipótesis: continuidad en $[a, b]$ y derivabilidad en $(a, b)$ (sin saltos ni picos).",
          "Iguala $f'(x) = 2x - 8 = 0$ y despeja $x$.",
          "Como $f''(x) = 2 > 0$, ese punto crítico corresponde al mínimo."
        ]
      }
    },
    {
      "id": "der-4-ex2",
      "level": "intermedio",
      "statement": "Determina la abscisa $x$ del **punto de inflexión** de la curva cúbica $f(x) = x^3 - 9x^2 + 15x - 2$.",
      "answer": "3",
      "alternatives": [
        "3"
      ],
      "placeholder": "Abscisa x del punto de inflexión...",
      "hints": [
        "El punto de inflexión se halla donde la **segunda derivada** se anula y cambia de signo.",
        "Primera derivada: $f'(x) = 3x^2 - 18x + 15$.",
        "Segunda derivada: $f''(x) = 6x - 18 = 0$. Despeja $x$."
      ],
      "solutionSteps": [
        "Calculamos la primera y segunda derivada: $f'(x) = 3x^2 - 18x + 15$ y $f''(x) = 6x - 18$.",
        "Igualamos a cero la segunda derivada: $6x - 18 = 0 \\implies x = 3$."
      ],
      "reviewTip": "No confundas los extremos ($f'(x) = 0$) con el punto de inflexión, que requiere igualar la **segunda derivada** $f''(x) = 0$.",
      "whyCorrect": "¡Excelente! En $x = 3$ la segunda derivada cambia de negativa a positiva, invirtiendo la concavidad de la curva.",
      "methodId": "criterio-primera-derivada",
      "hintsByMethod": {
        "criterio-primera-derivada": [
          "El punto de inflexión se halla donde la **segunda derivada** se anula y cambia de signo.",
          "Primera derivada: $f'(x) = 3x^2 - 18x + 15$.",
          "Segunda derivada: $f''(x) = 6x - 18 = 0$. Despeja $x$."
        ],
        "criterio-segunda-derivada": [
          "Usando el enfoque **Test rápido con la concavidad $f''(c)$ en puntos estacionarios**: Resuelve $f'(x) = 0$ para hallar $c$.",
          "Primera derivada: $f'(x) = 3x^2 - 18x + 15$.",
          "Segunda derivada: $f''(x) = 6x - 18 = 0$. Despeja $x$."
        ]
      }
    },
    {
      "id": "der-4-ex3",
      "level": "avanzado",
      "statement": "Halla dos números positivos cuya suma sea $20$ y cuyo producto sea el máximo posible. ¿Cuál es el valor de dicho **producto máximo**?",
      "answer": "100",
      "alternatives": [
        "100"
      ],
      "placeholder": "Valor del producto máximo...",
      "hints": [
        "Si los números son $x$ e $y$, entonces $x + y = 20 \\implies y = 20 - x$.",
        "La función producto a maximizar es $P(x) = x(20 - x) = 20x - x^2$.",
        "Resuelve $P'(x) = 20 - 2x = 0$ y evalúa el producto máximo $P(x)$."
      ],
      "solutionSteps": [
        "Función objetivo: $P(x) = 20x - x^2$.",
        "Derivando: $P'(x) = 20 - 2x = 0 \\implies x = 10$ (y por tanto $y = 10$).",
        "El producto máximo es $P(10) = 10 \\times 10 = 100$."
      ],
      "reviewTip": "Observa que el problema pide el **producto máximo** ($10 \\times 10 = 100$), no solo el valor de $x = 10$.",
      "whyCorrect": "¡Brillante! Demostraste mediante cálculo diferencial que de todos los pares de números con suma constante, el producto es máximo cuando ambos son iguales.",
      "methodId": "lectura-grafica-derivadas",
      "hintsByMethod": {
        "lectura-grafica-derivadas": [
          "Si los números son $x$ e $y$, entonces $x + y = 20 \\implies y = 20 - x$.",
          "La función producto a maximizar es $P(x) = x(20 - x) = 20x - x^2$.",
          "Resuelve $P'(x) = 20 - 2x = 0$ y evalúa el producto máximo $P(x)$."
        ],
        "criterio-primera-derivada": [
          "Usando el enfoque **Tabla de intervalos con el signo de $f'(x)$ (funciona SIEMPRE)**: Calcula $f'(x)$, factorízala y encuentra dónde vale $0$ o no existe.",
          "La función producto a maximizar es $P(x) = x(20 - x) = 20x - x^2$.",
          "Resuelve $P'(x) = 20 - 2x = 0$ y evalúa el producto máximo $P(x)$."
        ],
        "criterio-segunda-derivada": [
          "Enfoque alternativo (**Criterio de la 2.ª Derivada**): Resuelve $f'(x) = 0$ para hallar $c$.",
          "La función producto a maximizar es $P(x) = x(20 - x) = 20x - x^2$.",
          "Resuelve $P'(x) = 20 - 2x = 0$ y evalúa el producto máximo $P(x)$."
        ]
      }
    },
    {
      "id": "der-4-ex4",
      "level": "intermedio",
      "statement": "La altura en metros de un dron sigue la trayectoria $h(t) = -5t^2 + 30t + 4$ ($t$ en segundos). Usa la primera derivada para encontrar en qué segundo exacto alcanza su altura máxima.",
      "answer": "3",
      "alternatives": [
        "3"
      ],
      "placeholder": "Segundo de altura máxima...",
      "whyCorrect": "Igualando la velocidad vertical a cero: $h'(t) = -10t + 30 = 0 \\Rightarrow t = 3\\text{ s}$, con $h''(3) = -10 < 0$ (máximo).",
      "reviewTip": "Un extremo local ocurre donde la primera derivada se anula ($h'(t) = 0$).",
      "hints": [
        "Calcula la primera derivada $h'(t) = -10t + 30$.",
        "Iguala $h'(t) = 0$ para hallar el punto crítico.",
        "Despeja $t = \\frac{30}{10}$."
      ],
      "solutionSteps": [
        "$h'(t) = -10t + 30 = 0 \\Rightarrow 10t = 30 \\Rightarrow t = 3\\text{ s}$.",
        "Como $h''(t) = -10 < 0$, en $t = 3\\text{ s}$ hay un máximo absoluto."
      ],
      "methodId": "criterio-primera-derivada",
      "hintsByMethod": {
        "criterio-primera-derivada": [
          "Calcula la primera derivada $h'(t) = -10t + 30$.",
          "Iguala $h'(t) = 0$ para hallar el punto crítico.",
          "Despeja $t = \\frac{30}{10}$."
        ],
        "criterio-segunda-derivada": [
          "Usando el enfoque **Test rápido con la concavidad $f''(c)$ en puntos estacionarios**: Resuelve $f'(x) = 0$ para hallar $c$.",
          "Iguala $h'(t) = 0$ para hallar el punto crítico.",
          "Despeja $t = \\frac{30}{10}$."
        ],
        "optimizacion-derivada": [
          "Enfoque alternativo (**Optimización: Derivada vs. Vértice / Desigualdad MA-MG**): Método Cálculo: plantea magnitud $M(x, y)$, sustituye restricción para dejar $M(x)$, resuelve $M'(x)=0$ y valida con $M''$.",
          "Iguala $h'(t) = 0$ para hallar el punto crítico.",
          "Despeja $t = \\frac{30}{10}$."
        ]
      }
    },
    {
      "id": "der-4-ex5",
      "level": "avanzado",
      "statement": "Se dispone de $80\\text{ m}$ de malla metálica para cercar un jardín rectangular completo por sus cuatro lados. ¿Cuál debe ser la medida de cada lado en metros para obtener el área máxima posible?",
      "answer": "20",
      "alternatives": [
        "20"
      ],
      "placeholder": "Medida óptima en m...",
      "whyCorrect": "De $2x + 2y = 80$ se tiene $y = 40 - x$ y $A(x) = 40x - x^2$. Su derivada $A'(x) = 40 - 2x = 0$ da $x = 20\\text{ m}$ (un cuadrado de $20 \\times 20$).",
      "reviewTip": "Expresa una dimensión en términos del perímetro fijo para derivar la función de área de una sola variable.",
      "hints": [
        "De $2x + 2y = 80$, simplifica $x + y = 40 \\Rightarrow y = 40 - x$.",
        "Arma la función área: $A(x) = x(40 - x) = 40x - x^2$.",
        "Deriva e iguala a cero: $A'(x) = 40 - 2x = 0$."
      ],
      "solutionSteps": [
        "Restricción: $y = 40 - x$. Área: $A(x) = 40x - x^2$.",
        "$A'(x) = 40 - 2x = 0 \\Rightarrow x = 20\\text{ m}$ (y $y = 20\\text{ m}$)."
      ],
      "methodId": "lectura-grafica-derivadas",
      "hintsByMethod": {
        "lectura-grafica-derivadas": [
          "De $2x + 2y = 80$, simplifica $x + y = 40 \\Rightarrow y = 40 - x$.",
          "Arma la función área: $A(x) = x(40 - x) = 40x - x^2$.",
          "Deriva e iguala a cero: $A'(x) = 40 - 2x = 0$."
        ],
        "criterio-primera-derivada": [
          "Usando el enfoque **Tabla de intervalos con el signo de $f'(x)$ (funciona SIEMPRE)**: Calcula $f'(x)$, factorízala y encuentra dónde vale $0$ o no existe.",
          "Arma la función área: $A(x) = x(40 - x) = 40x - x^2$.",
          "Deriva e iguala a cero: $A'(x) = 40 - 2x = 0$."
        ],
        "extremos-absolutos-intervalo": [
          "Enfoque alternativo (**Extremos Absolutos en [a, b] (Competencia de Fronteras)**): Encuentra los puntos críticos que caigan ESTRICTAMENTE dentro de $(a, b)$.",
          "Arma la función área: $A(x) = x(40 - x) = 40x - x^2$.",
          "Deriva e iguala a cero: $A'(x) = 40 - 2x = 0$."
        ]
      }
    },
    {
      "id": "der-4-ex6",
      "level": "basico",
      "style": "directo",
      "statement": "Halla el valor $x > 0$ donde $f(x) = x^3 - 12x + 5$ alcanza su mínimo local.",
      "answer": "2",
      "alternatives": [
        "2",
        "x=2"
      ],
      "placeholder": "Ej: 2",
      "whyCorrect": "De $f'(x) = 3x^2 - 12 = 0$ salen los puntos críticos $x = \\pm 2$; como $f''(2) = 6(2) = 12 > 0$, en $x = 2$ hay un mínimo local.",
      "reviewTip": "Iguala $f'(x) = 0$ para hallar los puntos críticos y comprueba el mínimo con el cambio de signo de $f'$ o con $f''(x) > 0$.",
      "hints": [
        "Calcula la primera derivada: $f'(x) = 3x^2 - 12$.",
        "Resuelve $3x^2 - 12 = 0 \\implies x^2 = 4$, obteniendo $x = -2$ y $x = 2$.",
        "Verifica en $x = 2$ que $f'$ cambia de negativo a positivo (o que $f''(2) = 12 > 0$)."
      ],
      "solutionSteps": [
        "Calculamos la primera derivada y la igualamos a cero: $f'(x) = 3x^2 - 12 = 3(x - 2)(x + 2) = 0$.",
        "Los puntos críticos son $x = -2$ y $x = 2$; el único con $x > 0$ es $x = 2$.",
        "Comprobamos con la segunda derivada $f''(x) = 6x$: $f''(2) = 12 > 0$, confirmando mínimo local en $x = 2$."
      ],
      "methodId": "criterio-primera-derivada",
      "hintsByMethod": {
        "criterio-primera-derivada": [
          "Calcula $f'(x) = 3x^2 - 12 = 3(x - 2)(x + 2)$.",
          "Los ceros de $f'$ son $x = -2$ y $x = 2$.",
          "Para $x \\in (0, 2)$ se tiene $f'(x) < 0$ y para $x > 2$ se tiene $f'(x) > 0$, luego $x = 2$ es mínimo local."
        ],
        "criterio-segunda-derivada": [
          "Halla los puntos críticos resolviendo $f'(x) = 3x^2 - 12 = 0 \\implies x = \\pm 2$.",
          "Calcula la segunda derivada $f''(x) = 6x$.",
          "Evalúa $f''(2) = 12 > 0$ (cóncava hacia arriba $\\implies$ mínimo local en $x = 2$)."
        ]
      }
    },
    {
      "id": "der-4-ex7",
      "level": "intermedio",
      "style": "directo",
      "statement": "Determina el valor máximo absoluto de $f(x) = 2x^3 - 3x^2 - 12x + 1$ en $[-2, 3]$.",
      "answer": "8",
      "alternatives": [
        "8",
        "8.0"
      ],
      "placeholder": "Ej: 8",
      "whyCorrect": "Al evaluar en los críticos $x = -1, 2$ y extremos $x = -2, 3$ obtenemos $f(-2) = -3$, $f(-1) = 8$, $f(2) = -19$ y $f(3) = -8$; el máximo absoluto es $8$.",
      "reviewTip": "En un intervalo cerrado $[a, b]$, el máximo absoluto siempre ocurre en un punto crítico interior o en uno de los extremos $a, b$.",
      "hints": [
        "Deriva e iguala a cero: $f'(x) = 6x^2 - 6x - 12 = 6(x - 2)(x + 1) = 0$.",
        "Ambos críticos ($x = -1$ y $x = 2$) pertenecen al intervalo $(-2, 3)$.",
        "Compara $f(-2)$, $f(-1)$, $f(2)$ y $f(3)$ para elegir el mayor valor."
      ],
      "solutionSteps": [
        "Hallamos puntos críticos: $f'(x) = 6x^2 - 6x - 12 = 6(x - 2)(x + 1) = 0 \\implies x = -1,\\; x = 2$.",
        "Evaluamos la función en los críticos y extremos: $f(-2) = -3$, $f(-1) = 8$, $f(2) = -19$, $f(3) = -8$.",
        "El mayor valor alcanzado en $[-2, 3]$ es el máximo absoluto $f(-1) = 8$."
      ],
      "methodId": "extremos-absolutos-intervalo",
      "hintsByMethod": {
        "extremos-absolutos-intervalo": [
          "Deriva e iguala a cero: $f'(x) = 6x^2 - 6x - 12 = 6(x - 2)(x + 1) = 0$.",
          "Ambos críticos ($x = -1$ y $x = 2$) pertenecen al intervalo $(-2, 3)$.",
          "Compara $f(-2) = -3$, $f(-1) = 8$, $f(2) = -19$ y $f(3) = -8$: el máximo absoluto es $8$."
        ],
        "criterio-primera-derivada": [
          "Factoriza $f'(x) = 6(x + 1)(x - 2)$ para identificar que $f$ crece hasta $x = -1$, decrece en $(-1, 2)$ y vuelve a crecer en $(2, 3]$.",
          "Por tanto los candidatos a máximo absoluto son $x = -1$ y el extremo derecho $x = 3$.",
          "Evalúa $f(-1) = 8$ frente a $f(3) = -8$ y concluye que el máximo absoluto vale $8$."
        ]
      }
    },
    {
      "id": "der-4-ex8",
      "level": "avanzado",
      "style": "directo",
      "statement": "Para $f(x) = x^3$ en $[-1, 2]$, calcula el único $c \\in (-1, 2)$ tal que $f'(c) = \\frac{f(2) - f(-1)}{2 - (-1)}$.",
      "answer": "1",
      "alternatives": [
        "1",
        "c=1"
      ],
      "placeholder": "Ej: 1",
      "whyCorrect": "La pendiente secante es $\\frac{8 - (-1)}{3} = 3$; igualando $f'(c) = 3c^2 = 3$ resulta $c = \\pm 1$, y el único valor dentro de $(-1, 2)$ es $c = 1$.",
      "reviewTip": "Descarta cualquier solución que caiga en los extremos del intervalo: el Teorema del Valor Medio exige $c \\in (a, b)$ estrictamente abierto.",
      "hints": [
        "Calcula la pendiente promedio en $[-1, 2]$: $\\frac{f(2) - f(-1)}{2 - (-1)} = \\frac{2^3 - (-1)^3}{3}$.",
        "Obtén la derivada $f'(c) = 3c^2$ e iguala $3c^2 = 3$.",
        "De $c = \\pm 1$, elige el único valor que pertenece al intervalo abierto $(-1, 2)$."
      ],
      "solutionSteps": [
        "Calculamos la razón de cambio promedio: $\\frac{f(2) - f(-1)}{2 - (-1)} = \\frac{8 - (-1)}{3} = \\frac{9}{3} = 3$.",
        "Igualamos la derivada $f'(c) = 3c^2$ a la pendiente secante: $3c^2 = 3 \\implies c^2 = 1 \\implies c = \\pm 1$.",
        "Como $c = -1 \\notin (-1, 2)$, el único punto interior garantizado por el TVM es $c = 1$."
      ],
      "methodId": "rolle-y-valor-medio",
      "hintsByMethod": {
        "rolle-y-valor-medio": [
          "Calcula la pendiente promedio en $[-1, 2]$: $\\frac{f(2) - f(-1)}{2 - (-1)} = \\frac{8 - (-1)}{3} = 3$.",
          "Iguala $f'(c) = 3c^2 = 3$ para hallar $c = \\pm 1$.",
          "Descarta $c = -1$ (es extremo) y conserva $c = 1 \\in (-1, 2)$."
        ],
        "criterio-primera-derivada": [
          "Define $g(x) = x^3 - 3x$ para trasladar la pendiente $3$ a pendiente $0$.",
          "Calcula $g'(c) = 3c^2 - 3 = 0 \\implies c = \\pm 1$.",
          "El único punto crítico en el interior $(-1, 2)$ es $c = 1$."
        ]
      }
    },
    {
      "id": "der-4-ex9",
      "level": "intermedio",
      "style": "directo",
      "methodId": "criterio-segunda-derivada",
      "statement": "Para la función $f(x) = x^4 - 6x^2 + 5$, determina la abscisa positiva $x > 0$ de su **punto de inflexión**.",
      "placeholder": "Ej: 1",
      "answer": "1",
      "alternatives": [
        "1",
        "1.0"
      ],
      "hints": [
        "Calcula la primera derivada $f'(x)$ y luego la segunda derivada $f''(x)$.",
        "Resuelve $f''(x) = 12x^2 - 12 = 0$ para hallar los candidatos a punto de inflexión.",
        "Confirma que $f''(x)$ cambia realmente de signo al cruzar $x = 1$ (de cóncava hacia abajo a cóncava hacia arriba)."
      ],
      "hintsByMethod": {
        "criterio-segunda-derivada": [
          "Deriva dos veces: $f'(x) = 4x^3 - 12x$ y $f''(x) = 12x^2 - 12 = 12(x - 1)(x + 1)$.",
          "Los ceros de $f''$ son $x = -1$ y $x = 1$; seleccionamos el positivo $x = 1$.",
          "Comprueba el cambio de signo: $f''(0) = -12 < 0$ y $f''(2) = 36 > 0$, lo que confirma punto de inflexión en $x = 1$."
        ],
        "criterio-primera-derivada": [
          "Un punto de inflexión de $f$ coincide con un extremo local de $f'(x) = 4x^3 - 12x$.",
          "Halla los puntos críticos de $f'$: $f''(x) = 12(x^2 - 1) = 0 \\implies x = \\pm 1$.",
          "En $x = 1$, $f'$ pasa de decrecer a crecer, luego $x = 1$ es punto de inflexión de $f$."
        ]
      },
      "solutionSteps": [
        "Calculamos las dos primeras derivadas de la función polinómica $f(x) = x^4 - 6x^2 + 5$: $f'(x) = 4x^3 - 12x$ y $f''(x) = 12x^2 - 12$.",
        "Buscamos candidatos donde $f''(x) = 0$: $12(x^2 - 1) = 0 \\iff 12(x - 1)(x + 1) = 0 \\iff x = -1 \\text{ o } x = 1$.",
        "Verificamos el cambio de concavidad alrededor de $x = 1$: para $x \\in (-1, 1)$ se tiene $f''(x) < 0$ (cóncava hacia abajo), y para $x \\in (1, +\\infty)$ se tiene $f''(x) > 0$ (cóncava hacia arriba).",
        "$\\because f''$ cambia de signo en $x = 1 > 0$, $\\therefore$ la abscisa positiva del punto de inflexión es $x = 1$. $\\blacksquare$"
      ],
      "whyCorrect": "Al resolver $f''(x) = 12(x^2 - 1) = 0$ y verificar cambio de signo de $-$ a $+$ en $x = 1$, se confirma el punto de inflexión positivo en $x = 1$.",
      "reviewTip": "Que $f''(c) = 0$ es solo condición necesaria para un punto de inflexión: siempre debes confirmar que $f''$ cambie de signo a ambos lados de $c$."
    },
    {
      "id": "der-4-ex10",
      "level": "avanzado",
      "style": "directo",
      "methodId": "optimizacion-derivada",
      "statement": "Un rectángulo tiene su base sobre el eje $X$ y sus dos vértices superiores sobre la parábola $y = 12 - x^2$ (con semibase $x \\in (0, \\sqrt{12})$). Determina el **área máxima** posible del rectángulo.",
      "placeholder": "Ej: 32",
      "answer": "32",
      "alternatives": [
        "32",
        "32.0"
      ],
      "hints": [
        "Por simetría de la parábola respecto al eje $Y$, si el vértice derecho está en $(x, 12 - x^2)$ con $x > 0$, la base total mide $2x$ y la altura mide $12 - x^2$.",
        "Escribe la función área $A(x) = 2x(12 - x^2) = 24x - 2x^3$ en $(0, 2\\sqrt{3})$ y resuelve $A'(x) = 0$.",
        "Verifica con $A''(x)$ que el punto crítico $x = 2$ corresponde a un máximo y calcula $A(2)$."
      ],
      "hintsByMethod": {
        "optimizacion-derivada": [
          "Expresa el área en una sola variable: $A(x) = 2x(12 - x^2) = 24x - 2x^3$, con $x \\in (0, 2\\sqrt{3})$.",
          "Deriva e iguala a cero: $A'(x) = 24 - 6x^2 = 0 \\implies x^2 = 4 \\implies x = 2$ (pues $x > 0$).",
          "Evalúa el área máxima: $A(2) = 2(2)(12 - 4) = 32$."
        ],
        "criterio-segunda-derivada": [
          "Obtén el punto crítico positivo $x = 2$ a partir de $A'(x) = 24 - 6x^2 = 0$.",
          "Calcula la segunda derivada $A''(x) = -12x$; en $x = 2$, $A''(2) = -24 < 0$ (y de hecho $A''(x) < 0$ en todo $(0, 2\\sqrt{3})$).",
          "Concluye que $x = 2$ da el máximo global y calcula $A(2) = 32$."
        ]
      },
      "solutionSteps": [
        "Por simetría de $y = 12 - x^2$, un rectángulo inscrito con semibase $x \\in (0, 2\\sqrt{3})$ tiene base $2x$ y altura $12 - x^2$, luego su área es $A(x) = 2x(12 - x^2) = 24x - 2x^3$.",
        "Calculamos $A'(x) = 24 - 6x^2$ e igualamos a cero en $(0, 2\\sqrt{3})$: $24 - 6x^2 = 0 \\iff x^2 = 4 \\implies x = 2$ (descartamos $x = -2 < 0$).",
        "Verificamos naturaleza del extremo: $A''(x) = -12x < 0$ para todo $x \\in (0, 2\\sqrt{3})$, por lo que $A$ es estrictamente cóncava hacia abajo y $x = 2$ alcanza el máximo absoluto.",
        "Calculamos el valor máximo: $A(2) = 2(2)(12 - 2^2) = 4 \\cdot 8 = 32$. $\\therefore$ El área máxima es $32$. $\\blacksquare$"
      ],
      "whyCorrect": "El área $A(x) = 24x - 2x^3$ alcanza su máximo único en $x = 2 \\in (0, 2\\sqrt{3})$ (pues $A''(2) = -24 < 0$), dando $A(2) = 32$.",
      "reviewTip": "En problemas de optimización, lee con cuidado si preguntan la dimensión óptima ($x = 2$) o el valor óptimo de la función objetivo ($A(2) = 32$)."
    }
  ],
  "quiz": [
    {
      "question": "Si en un punto crítico $x = c$ se cumple que $f'(c) = 0$ y $f''(c) = -8$, ¿qué presenta la función en $x = c$?",
      "options": [
        "Un máximo relativo (local)",
        "Un mínimo relativo (local)",
        "Un punto de inflexión",
        "Una asíntota vertical"
      ],
      "correctIndex": 0,
      "explanation": "Por el criterio de la segunda derivada, si $f'(c) = 0$ y $f''(c) < 0$ (cóncava hacia abajo), la función alcanza un máximo relativo en $x = c$.",
      "methodId": "criterio-segunda-derivada"
    },
    {
      "question": "Si $f'(x) < 0$ y $f''(x) > 0$ en todo un intervalo $(a, b)$, ¿cómo es la gráfica de $f(x)$ en dicho intervalo?",
      "options": [
        "Decreciente y cóncava hacia arriba (∪)",
        "Creciente y cóncava hacia abajo (∩)",
        "Decreciente y cóncava hacia abajo (∩)",
        "Constante y horizontal"
      ],
      "correctIndex": 0,
      "explanation": "$f'(x) < 0$ indica que la función es decreciente, mientras que $f''(x) > 0$ indica que es cóncava hacia arriba.",
      "methodId": "extremos-absolutos-intervalo"
    },
    {
      "methodId": "razones-relacionadas-5-pasos",
      "question": "El radio de un círculo crece a $\\frac{dr}{dt} = 3\\;\\text{cm/s}$. ¿A qué ritmo crece el área $A = \\pi r^2$ cuando $r = 4\\;\\text{cm}$?",
      "options": [
        "$48\\pi\\;\\text{cm}^2/\\text{s}$",
        "$12\\pi\\;\\text{cm}^2/\\text{s}$",
        "$24\\pi\\;\\text{cm}^2/\\text{s}$",
        "$8\\pi\\;\\text{cm}^2/\\text{s}$"
      ],
      "correctIndex": 2,
      "explanation": "$\\frac{dA}{dt} = 2\\pi r\\frac{dr}{dt} = 2\\pi(4)(3) = 24\\pi\\;\\text{cm}^2/\\text{s}$."
    },
    {
      "methodId": "rolle-y-valor-medio",
      "question": "Para $f(x) = x^2$ en $[0, 4]$, ¿qué valor $c \\in (0, 4)$ satisface el Teorema del Valor Medio?",
      "options": [
        "$c = \\sqrt{2}$",
        "$c = 1$",
        "$c = 4$",
        "$c = 2$"
      ],
      "correctIndex": 3,
      "explanation": "La pendiente media es $\\frac{16 - 0}{4 - 0} = 4$. Resolvemos $f'(c) = 2c = 4 \\implies c = 2$."
    }
  ]
});
})(window.MatInteractiva);
