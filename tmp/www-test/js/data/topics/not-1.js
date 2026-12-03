/* ==========================================================================
   MATETIC - Tema Autónomo: Expresiones y Notación Matemática — Conectores Lógicos y Redacción Formal
   Archivo: js/data/topics/not-1.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('notacion-matematica', {
    "id": "not-1",
    "title": "Expresiones Matemáticas, Conectores Lógicos y Redacción Formal",
    "summary": "Cómo escribir expresiones, conectores deductivos (⇒, ⇔, ∴, ∵), relaciones de precisión (=, ≈, ≡, :=), cuantificadores, conjuntos, intervalos y respuestas matemáticas paso a paso sin ambigüedad.",
    "graphPreset": "2*x - 4",
    "interactiveGraph": {
      "mode": "general",
      "title": "Equivalencia Geométrica y Restricciones de Dominio",
      "description": "Observa cómo la recta $f(x) = 2x - 4$ cruza el eje $x$ exactamente en $x = 2$, ilustrando la equivalencia $2x - 4 = 0 \\iff x = 2$. Compara con $x^2 - 4$ (dos raíces: $x = 2 \\lor x = -2$) y $\\frac{1}{x}$ (restricción $x \\neq 0$).",
      "fnExpr": "2*x - 4",
      "initialX0": 2,
      "presets": [
        {
          "label": "$f(x) = 2x - 4$",
          "expr": "2*x - 4",
          "x0": 2
        },
        {
          "label": "$f(x) = x^2 - 4$",
          "expr": "x^2 - 4",
          "x0": 2
        },
        {
          "label": "$f(x) = \\frac{1}{x}\\; (x \\neq 0)$",
          "expr": "1/x",
          "x0": 1
        }
      ]
    },
    "theory": {
      "intro": [
        "Las matemáticas son un **lenguaje formal universal**: resolver bien un ejercicio no consiste solo en hallar un número final, sino en redactar un argumento lógico que cualquier lector pueda verificar línea por línea. Confundir una **expresión** ($2x + 4$) con una **ecuación** ($2x + 4 = 10$), o encadenar signos de igualdad falsos, invalida incluso un resultado numérico correcto.",
        "Para conectar proposiciones y pasos de razonamiento se utilizan cuatro conectores deductivos esenciales: la **implicación** $\\implies$ («entonces»), la **equivalencia** $\\iff$ («si y solo si»), la **conclusión** $\\therefore$ («por lo tanto», los tres puntitos hacia arriba) y la **justificación** $\\because$ («porque» o «puesto que», los tres puntitos hacia abajo). Asimismo, la flecha simple $\\to$ se reserva para funciones ($f : \\mathbb{R} \\to \\mathbb{R}$) y límites ($x \\to a$), nunca como sustituto de $\\implies$.",
        "Una redacción rigurosa también distingue las **relaciones de precisión** ($=, \\approx, \\equiv, :=, \\neq, <, >, \\le, \\ge$), declara el **dominio y las restricciones** con cuantificadores, conjuntos e intervalos ($\\forall, \\exists, \\exists!, \\in, \\notin, \\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}, \\cup, \\cap, \\mid, (a,b), [a,b]$), incluye unidades o la constante $+C$ cuando corresponde, y cierra toda demostración con $\\therefore$ y $\\blacksquare$."
      ],
      "simpleIntro": "Escribir bien en matemáticas es como dar direcciones claras en un mapa: cada flecha y cada símbolo tiene un trabajo distinto. Usar $=$ solo cuando dos cosas realmente valen lo mismo, $\\iff$ para avanzar entre ecuaciones, $\\because$ para decir «porque» y $\\therefore$ para anunciar la respuesta final hace que tus procedimientos sean limpios, convincentes y libres de errores.",
      "prerequisites": [
        "Reconocer operaciones aritméticas y algebraicas elementales (sumas, productos, fracciones, potencias y raíces).",
        "Distinguir una expresión algebraica (como $3x + 2$) de una igualdad o ecuación (como $3x + 2 = 11$).",
        "Conocer la recta real y las comparaciones básicas de orden ($<, >, \\le, \\ge$)."
      ],
      "simplePrereqs": "Solo necesitas saber resolver ecuaciones sencillas y ubicar números en una recta; aquí aprenderás el «idioma oficial» para presentar cada paso con total orden y claridad.",
      "detailedExplanation": [
        "**1. Conectores lógicos frente a flechas de función o límite:** La **implicación** $P \\implies Q$ («si $P$, entonces $Q$») afirma que cuando $P$ es verdadera, necesariamente se cumple $Q$, pero no garantiza el camino inverso: por ejemplo, $x = 3 \\implies x^2 = 9$ es verdadero, mas $x^2 = 9$ no obliga a que $x = 3$ (pues $x = -3$ también cumple). Cuando ambos sentidos son válidos se usa la **equivalencia** $P \\iff Q$ («$P$ si y solo si $Q$»), ideal para transformaciones algebraicas reversibles como $2x + 4 = 10 \\iff 2x = 6 \\iff x = 3$. Por su parte, la flecha simple $\\to$ expresa correspondencia o tendencia ($f: A \\to B$ o $\\lim_{x \\to 2} x^2 = 4$). Para cerrar un argumento se antepone $\\therefore$ («por lo tanto») y para justificar un paso de forma compacta se utiliza $\\because$ («porque / puesto que»).",
        "**2. Relaciones de precisión y la regla de oro del signo $=$:** El signo $=$ exige **igualdad exacta** y cumple la propiedad transitiva ($A = B$ y $B = C \\implies A = C$). Por eso está estrictamente prohibido encadenar ecuaciones con $=$ como en $2x + 4 = 10 = 2x = 6 = x = 3$, ya que eso afirmaría falsamente que $10 = 2x$ y $6 = x$. Cuando un valor decimal se redondea se escribe $\\approx$ (ej. $\\sqrt{2} \\approx 1.414$, $\\pi \\approx 3.1416$); cuando dos expresiones coinciden para todo valor del dominio se usa la **identidad** $\\equiv$ (ej. $(x + 1)^2 \\equiv x^2 + 2x + 1$); cuando se introduce una definición nueva se emplea $:=$ (ej. $v_{\\text{prom}} := \\frac{\\Delta x}{\\Delta t}$); y para desigualdades o restricciones se utilizan $\\neq, <, >, \\le, \\ge$.",
        "**3. Cuantificadores, conjuntos numéricos e intervalos:** El lenguaje formal evita ambigüedades declarando dónde viven las variables. Los cuantificadores $\\forall$ («para todo»), $\\exists$ («existe al menos un») y $\\exists!$ («existe un único») operan junto con pertenencia ($\\in$) y no pertenencia ($\\notin$) sobre la cadena de conjuntos numéricos $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R} \\subset \\mathbb{C}$. Un conjunto por comprensión se escribe con la barra vertical «tal que» ($\\mid$), como $\\{x \\in \\mathbb{R} \\mid x \\ge 2 \\land x \\neq 5\\}$, que en notación de intervalos equivale a $[2, 5) \\cup (5, +\\infty)$, usando paréntesis $( )$ para extremos excluidos ($<, >$, y siempre $\\pm\\infty$) y corchetes $[ ]$ para extremos incluidos ($\\le, \\ge$), combinados con unión ($\\cup$) e intersección ($\\cap$).",
        "**4. Reglas de oro en Álgebra y Cálculo:** Toda redacción formal debe: **(a)** separar expresiones de ecuaciones; **(b)** declarar restricciones de dominio antes de cancelar factores o dividir ($x \\neq 0$, $x \\ge 0$); **(c)** en límites, conservar el operador $\\lim_{x \\to a}$ en cada simplificación hasta el paso exacto de sustitución; **(d)** en derivadas, jamás igualar una función con su derivada ($f(x) = x^3 \\implies f'(x) = 3x^2$, nunca $x^3 = 3x^2$); **(e)** en integrales indefinidas, escribir el diferencial $dx$ y la constante de integración $+C$ ($C \\in \\mathbb{R}$); y **(f)** reportar unidades físicas si el problema tiene contexto, cerrando la conclusión con $\\therefore$ y el símbolo de fin de demostración $\\blacksquare$."
      ],
      "detailedSimple": [
        "Piensa en $\\implies$ como una calle de un solo sentido («si pasa esto, entonces pasa aquello»), en $\\iff$ como una avenida de doble sentido (puedes ir y regresar sin perder soluciones), en $\\therefore$ como el letrero de «por lo tanto, la respuesta es...» y en $\\because$ como «porque». La flecha delgadita $\\to$ solo sirve para decir «tiende hacia» o «va de un conjunto a otro».",
        "El signo $=$ es una promesa muy seria: lo de la izquierda vale exactamente lo mismo que lo de la derecha. Por eso nunca pegues ecuaciones seguidas con $=$. Si redondeas con calculadora usa $\\approx$; si estás inventando el nombre de una fórmula usa $:=$; y si algo es idéntico para cualquier número usa $\\equiv$.",
        "Los símbolos $\\forall$ («para todos») y $\\exists$ («existe alguno») ahorran párrafos enteros. Y en intervalos el truco es visual: el corchete $[a, b]$ «abraza» e incluye al extremo ($\\le, \\ge$), mientras que el paréntesis $(a, b)$ lo deja abierto sin tocarlo ($<, >$, y siempre junto a $\\infty$).",
        "En Cálculo cada etiqueta importa: no borres $\\lim_{x \\to a}$ antes de sustituir, no escribas que una función es igual a su derivada, y recuerda poner $dx$ y $+C$ en las integrales indefinidas. Al final, revisa unidades y cierra con $\\therefore$ y $\\blacksquare$."
      ],
      "concepts": [
        {
          "title": "1. Implicación ($\\implies$) vs Flecha de Función o Límite ($\\to$)",
          "body": "La doble flecha $\\implies$ enlaza **proposiciones lógicas** ($x > 5 \\implies x > 0$), mientras que la flecha simple $\\to$ indica **mapeo de conjuntos** ($f : \\mathbb{R} \\to \\mathbb{R}$) o **tendencia** ($x \\to 0$). Escribir $\\lim_{x \\implies 0}$ o usar $\\to$ para deducir ecuaciones es un error de notación.",
          "simple": "Flecha doble ($\\implies$) significa «entonces» entre pasos de un razonamiento; flecha sencilla ($\\to$) significa «se acerca a» o «transforma en»."
        },
        {
          "title": "2. Equivalencia ($\\iff$) y Soluciones Extrañas",
          "body": "Dos ecuaciones se conectan con $\\iff$ solo si tienen exactamente el mismo conjunto solución (sumar/restar lo mismo o multiplicar/dividir por un número no nulo). Operaciones no reversibles como elevar al cuadrado o multiplicar por una expresión con $x$ solo autorizan $\\implies$ y exigen comprobar al final.",
          "simple": "Usa $\\iff$ cuando puedes deshacer el paso sin problemas; si elevaste al cuadrado o multiplicaste por $x$, baja a $\\implies$ y verifica tus respuestas al final para atrapar soluciones falsas."
        },
        {
          "title": "3. Conclusión ($\\therefore$) y Justificación ($\\because$)",
          "body": "Los tres puntos con vértice superior $\\therefore$ se leen **«por lo tanto»** e introducen el resultado o cierre lógico de una deducción. Los tres puntos invertidos $\\because$ se leen **«porque / puesto que»** y permiten citar de forma compacta la razón de un paso (por ejemplo, $\\frac{x^2 - 1}{x - 1} = x + 1 \\;(\\because x \\neq 1)$).",
          "simple": "Truco visual: $\\therefore$ apunta hacia arriba como una flecha señalando la meta («por lo tanto»); $\\because$ apunta hacia abajo señalando la base que sostiene el paso («porque»)."
        },
        {
          "title": "4. Relaciones de Precisión ($=, \\approx, \\equiv, :=, \\neq, \\le, \\ge$)",
          "body": "Cada símbolo relacional comunica un nivel distinto de rigor: $=$ es igualdad exacta ($\\frac{1}{3} = 0.\\overline{3}$); $\\approx$ es aproximación ($\\frac{1}{3} \\approx 0.333$); $\\equiv$ indica identidad algebraica o congruencia ($\\operatorname{sen}^2 x + \\cos^2 x \\equiv 1$); $:=$ define un nuevo objeto ($f(x) := 2x - 1$); y $\\neq, <, >, \\le, \\ge$ expresan restricciones y orden.",
          "simple": "No todo es $=$. Si cortaste decimales cambia a $\\approx$; si estás bautizando una variable o función usa $:=$; y si la igualdad vale para absolutamente todo valor posible usa $\\equiv$."
        },
        {
          "title": "5. Cuantificadores ($\\forall, \\exists, \\exists!$), Conjuntos e Intervalos",
          "body": "Con $\\forall$ («para todo»), $\\exists$ («existe») y $\\exists!$ («existe un único»), junto con $\\in, \\notin$ y los conjuntos $\\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}, \\mathbb{C}$, se enuncian propiedades sin ambigüedad: $\\forall x \\in \\mathbb{R},\\; x^2 \\ge 0$. Los subconjuntos de $\\mathbb{R}$ se describen mediante $\\{x \\in \\mathbb{R} \\mid \\text{condición}\\}$ o intervalos $(a, b), [a, b], [a, b)$ unidos con $\\cup$ o intersecados con $\\cap$.",
          "simple": "$\\forall$ es una «A» volteada de «All / para todo»; $\\exists$ es una «E» volteada de «Existe»; y la barra $\\mid$ se lee «tal que»."
        },
        {
          "title": "6. Reglas de Oro de Redacción Formal y Cierre ($\\blacksquare$)",
          "body": "Una respuesta formal nunca encadena $=$ entre ecuaciones, declara explícitamente las restricciones de dominio ($x \\neq 0$, $x \\ge 0$), conserva las unidades físicas y la constante $+C$ en integrales indefinidas, y cierra el argumento con $\\therefore$ y el cuadrito de fin de demostración $\\blacksquare$ (Q.E.D.).",
          "simple": "Piensa en el cierre $\\therefore \\dots \\blacksquare$ como el punto final y firma de tu trabajo: deja claro cuál es la respuesta definitiva y demuestra que revisaste cada detalle."
        }
      ],
      "formulas": [
        {
          "label": "Conectores Deductivos Fundamentales",
          "expr": "P \\implies Q \\quad ; \\quad P \\iff Q \\quad ; \\quad \\therefore\\; \\text{conclusión} \\quad ; \\quad \\because\\; \\text{justificación}",
          "note": "Lectura oficial: ⇒ «entonces», ⇔ «si y solo si», ∴ «por lo tanto», ∵ «porque / puesto que».",
          "simple": "Estos cuatro símbolos arman la columna vertebral de cualquier solución profesional: conectan tus pasos, explican por qué son válidos y destacan el resultado final."
        },
        {
          "label": "Flecha de Función y Límite (→) frente a Implicación Lógica (⇒)",
          "expr": "f : \\mathbb{R} \\to \\mathbb{R}, \\quad \\lim_{x \\to 2} (x^2) = 4 \\qquad \\text{vs.} \\qquad x = 2 \\implies x^2 = 4",
          "note": "Nunca intercambies → con ⇒: la flecha simple indica tendencia o correspondencia; la flecha doble indica consecuencia lógica.",
          "simple": "Usa $\\to$ para límites y funciones; usa $\\implies$ únicamente para decir «de esto se deduce aquello»."
        },
        {
          "label": "Relaciones de Precisión y Comparación",
          "expr": "a = b \\quad ; \\quad a \\approx b \\quad ; \\quad f(x) \\equiv g(x) \\quad ; \\quad A := \\pi r^2 \\quad ; \\quad a \\neq b,\\; a \\le b,\\; a \\ge b",
          "note": "Exactitud (=), aproximación decimal (≈), identidad válida en todo el dominio (≡), definición (:=) y restricciones de orden.",
          "simple": "Escoge el símbolo según qué tan exacta sea la relación: $=$ es exacta, $\\approx$ redondeada, $\\equiv$ idéntica siempre y $:=$ sirve para definir."
        },
        {
          "label": "Cadena de Equivalencia Válida (Regla de Oro del Signo =)",
          "expr": "2x + 4 = 10 \\iff 2x = 6 \\iff x = 3 \\quad \\therefore\\; x = 3",
          "note": "Prohibido escribir 2x + 4 = 10 = 2x = 6 = x = 3, pues el signo = solo enlaza expresiones del mismo valor numérico.",
          "simple": "Entre expresiones equivalentes usa $=$; entre ecuaciones completas usa $\\iff$ (o $\\implies$) y remata con $\\therefore$."
        },
        {
          "label": "Cuantificadores, Conjuntos Numéricos e Intervalos",
          "expr": "\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R} \\subset \\mathbb{C} \\quad ; \\quad \\{x \\in \\mathbb{R} \\mid a \\le x < b\\} = [a, b)",
          "note": "Los símbolos ∀ (para todo), ∃ (existe), ∃! (existe único), ∈ (pertenece), ∉ (no pertenece), ∪ (unión) y ∩ (intersección) precisan dominios.",
          "simple": "Corchete $[\\ ]$ incluye el extremo ($\\le, \\ge$); paréntesis $(\\ )$ lo excluye ($<, >$, y siempre en $\\pm\\infty$)."
        },
        {
          "label": "Redacción Formal en Cálculo (Límites, Derivadas e Integrales)",
          "expr": "\\lim_{x \\to 1} \\frac{x^2 - 1}{x - 1} = \\lim_{x \\to 1} (x + 1) = 2 \\quad ; \\quad f(x) = x^3 \\implies f'(x) = 3x^2 \\quad ; \\quad \\int 2x\\,dx = x^2 + C \\; (C \\in \\mathbb{R})",
          "note": "Conserva lim hasta evaluar, nunca escribas f(x) = f'(x) y nunca omitas el diferencial dx ni la constante + C en integrales indefinidas.",
          "simple": "En Cálculo cada símbolo cuenta: mantén el límite hasta sustituir, separa $f$ de $f'$ con $\\implies$ y cierra las integrales indefinidas con $+C$."
        }
      ],
      "theorems": [
        {
          "badge": "Regla Formal",
          "title": "Transitividad de la Igualdad y Prohibición de Cadenas Falsas",
          "hypothesis": "Sean $A, B, C$ expresiones matemáticas evaluables en un mismo dominio.",
          "statement": "La relación de igualdad es transitiva: $(A = B \\land B = C) \\implies A = C$. En consecuencia, una cadena $E_1 = E_2 = \\dots = E_n$ es válida **si y solo si** todas las expresiones $E_i$ representan exactamente el mismo objeto o valor numérico.",
          "proofSteps": [
            "Si alguien escribe $2x + 4 = 10 = 2x = 6$, la transitividad de $=$ obliga a concluir simultáneamente $10 = 6$, lo cual es una contradicción.",
            "En cambio, $2x + 4 = 10$ y $2x = 6$ son **proposiciones** (ecuaciones), no números; su relación correcta es la equivalencia lógica $\\iff$.",
            "Por tanto, las expresiones se encadenan con $=$ (ej. $3(2 + 4) = 3 \\cdot 6 = 18$) y las ecuaciones se encadenan con $\\iff$ o $\\implies$. $\\blacksquare$"
          ],
          "note": "Esta distinción elimina más de la mitad de los errores de redacción en exámenes de Álgebra y Cálculo.",
          "simple": "Si pones varios $=$ seguidos, estás afirmando que el primero es igual al último. Por eso jamás mezcles ecuaciones completas en una sola fila de $=$."
        },
        {
          "badge": "Principio Lógico",
          "title": "Asimetría entre Implicación ($\\implies$) y Equivalencia ($\\iff$) en Operaciones No Reversibles",
          "hypothesis": "Sea $T$ una transformación aplicada a ambos miembros de una ecuación $A(x) = B(x)$.",
          "statement": "Si $T$ es biyectiva (reversible en $\\mathbb{R}$, como sumar $c$ o multiplicar por $c \\neq 0$), entonces $A(x) = B(x) \\iff T(A(x)) = T(B(x))$. Si $T$ no es inyectiva (como elevar al cuadrado), solo se cumple $A(x) = B(x) \\implies T(A(x)) = T(B(x))$ y pueden aparecer soluciones extrañas.",
          "proofSteps": [
            "Sea $A(x) = B(x)$. Aplicar cualquier función $T$ a ambos lados produce $T(A(x)) = T(B(x))$, por lo que la dirección $\\implies$ siempre es válida.",
            "Para la dirección contraria ($\\Longleftarrow$), $T(A) = T(B)$ implica $A = B$ únicamente cuando $T$ es inyectiva.",
            "Como $T(u) = u^2$ satisface $(-a)^2 = a^2$ sin que $-a = a$ (para $a \\neq 0$), elevar al cuadrado puede introducir raíces que no cumplen la ecuación original; de ahí la obligación de verificar cada raíz antes de concluir con $\\therefore$. $\\blacksquare$"
          ],
          "simple": "Algunas operaciones dejan regresar (como sumar $5$ o dividir entre $2$, así que usan $\\iff$), pero elevar al cuadrado borra signos y puede inventar respuestas falsas; por eso usa $\\implies$ y comprueba siempre."
        },
        {
          "badge": "Convención de Rigor",
          "title": "Protocolo de Declaración de Dominio, Precisión y Cierre Formal",
          "hypothesis": "Sea un problema algebraico, analítico o aplicado cuya solución requiere pasos simbólicos y evaluación numérica.",
          "statement": "Una demostración o respuesta formal está completa cuando: **(1)** declara las restricciones de dominio ($x \\neq a$, $g(x) \\ge 0$); **(2)** conecta cada paso mediante $=, \\iff$ o $\\implies$ con justificación ($\\because$); **(3)** distingue el resultado exacto ($=$) de su aproximación ($\\approx$) y conserva unidades o $+C$; y **(4)** cierra con $\\therefore$ (y $\\blacksquare$ si es demostración).",
          "proofSteps": [
            "Declarar restricciones al inicio evita divisiones entre cero o raíces pares de negativos ocultas durante la simplificación.",
            "Justificar pasos clave con $\\because$ permite auditar cada transformación sin ambigüedad.",
            "Reportar primero la forma exacta (ej. $2\\sqrt{2}\\text{ m}$) y, si hace falta, la aproximada ($\\approx 2.83\\text{ m}$) con $\\therefore$ garantiza precisión científica y claridad total. $\\blacksquare$"
          ],
          "simple": "Seguir siempre los 4 pasos —restricciones, desarrollo con conectores claros, comprobación/exactitud y cierre con $\\therefore$— convierte cualquier ejercicio en una solución de nivel universitario."
        }
      ]
    },
    "methods": [
      {
        "id": "not-conectores-deductivos",
        "badge": "Forma 1 · Conectores deductivos",
        "title": "Uso preciso de $\\implies$, $\\iff$, $\\therefore$ y $\\because$",
        "when": "Cuando resuelves ecuaciones, inecuaciones o demostraciones paso a paso y necesitas enlazar cada línea con rigor lógico.",
        "idea": "Elige $\\iff$ para pasos reversibles, baja a $\\implies$ si el paso no es reversible (elevar al cuadrado, multiplicar por $x$), justifica pasos delicados con $\\because$ y cierra con $\\therefore$.",
        "simple": "Pregúntate en cada renglón: «¿puedo deshacer este paso sin inventar soluciones?» Si sí, pon $\\iff$; si no, pon $\\implies$ y comprueba al final antes de escribir $\\therefore$.",
        "steps": [
          "Identifica si la operación aplicada a ambos lados de la ecuación es reversible (sumar/restar, multiplicar/dividir por constante no nula $\\to$ usa $\\iff$).",
          "Si aplicas una operación no reversible (elevar a potencia par, multiplicar por una expresión con variable), escribe $\\implies$ y anota las restricciones de dominio.",
          "Justifica simplificaciones o descartes de raíces usando $\\because$ («porque») entre paréntesis.",
          "Comprueba los candidatos obtenidos en la ecuación original y redacta la conclusión final con $\\therefore$."
        ],
        "miniExample": "$3x - 6 = 9 \\iff 3x = 15 \\iff x = 5 \\;(\\because 3(5) - 6 = 9) \\;\\therefore\\; x = 5$.",
        "moreExamples": [
          {
            "title": "Ecuación lineal con equivalencias y justificación",
            "problem": "Redacta formalmente la solución de $4(x - 2) = 2x + 6$.",
            "steps": [
              "Aplicamos distributiva y despejamos con pasos reversibles: $4(x - 2) = 2x + 6 \\iff 4x - 8 = 2x + 6 \\iff 2x = 14 \\iff x = 7$.",
              "Verificamos: $4(7 - 2) = 20$ y $2(7) + 6 = 20$ ($\\because$ ambos miembros coinciden)."
            ],
            "result": "$\\therefore\\; x = 7$"
          },
          {
            "title": "Ecuación con radical usando $\\implies$ para atrapar raíz extraña",
            "problem": "Resuelve formalmente $\\sqrt{x + 3} = x - 3$.",
            "steps": [
              "Declaramos $x + 3 \\ge 0$ y $x - 3 \\ge 0 \\iff x \\ge 3$. Elevamos al cuadrado usando $\\implies$: $\\sqrt{x + 3} = x - 3 \\implies x + 3 = (x - 3)^2 \\iff x^2 - 7x + 6 = 0 \\iff (x - 6)(x - 1) = 0 \\iff x = 6 \\lor x = 1$.",
              "Comprobamos: $x = 1$ se descarta ($\\because \\sqrt{4} = 2 \\neq -2$); $x = 6$ satisface ($\\because \\sqrt{9} = 3 = 6 - 3$)."
            ],
            "result": "$\\therefore\\; x = 6$"
          }
        ],
        "tags": [
          "notacion",
          "conectores",
          "implicacion",
          "equivalencia"
        ]
      },
      {
        "id": "not-cadenas-igualdad",
        "badge": "Forma 2 · Cadenas de igualdad",
        "title": "Cadenas válidas de $=$, $\\equiv$, $:=$ y $\\approx$",
        "when": "Al simplificar expresiones numéricas o algebraicas, definir variables, expresar identidades o presentar resultados decimales redondeados.",
        "idea": "Reserva $=$ exclusivamente para igualdades exactas entre expresiones del mismo valor; separa ecuaciones con $\\iff$, define con $:=$, marca identidades con $\\equiv$ y redondeos con $\\approx$.",
        "simple": "Piensa en cuatro herramientas distintas: $=$ es exacto, $\\approx$ es «casi igual (redondeado)», $:=$ es «definimos esto como», y $\\equiv$ es «siempre idéntico para cualquier $x$».",
        "steps": [
          "Verifica si estás simplificando una sola expresión (puedes encadenar $=$ vertical u horizontalmente) o transformando una ecuación completa (usa $\\iff$ o $\\implies$, nunca $=$).",
          "Cuando introduzcas una fórmula o abreviatura nueva, utiliza $:=$ (por ejemplo, $A := b \\cdot h$).",
          "Si dos expresiones algebraicas son iguales para todo valor del dominio, puedes destacar la identidad con $\\equiv$.",
          "Conserva la forma exacta con $=$ durante todo el procedimiento y cambia a $\\approx$ únicamente en el último paso si se pide aproximación decimal."
        ],
        "miniExample": "Incorrecto: $3x - 5 = 10 = 3x = 15 = x = 5$. Correcto: $3x - 5 = 10 \\iff 3x = 15 \\iff x = 5 \\;\\therefore\\; x = 5$.",
        "moreExamples": [
          {
            "title": "Corrección de cadena de igualdades falsas",
            "problem": "Corrige la redacción incorrecta: $5x + 2 = 17 = 5x = 15 = x = 3$.",
            "steps": [
              "Detectamos el error: la cadena original afirmaba falsamente $17 = 5x$ y $15 = x$.",
              "Reescribimos separando cada ecuación equivalente con $\\iff$: $5x + 2 = 17 \\iff 5x = 15 \\iff x = 3$."
            ],
            "result": "$5x + 2 = 17 \\iff 5x = 15 \\iff x = 3 \\;\\therefore\\; x = 3$"
          },
          {
            "title": "Definición ($:=$), valor exacto ($=$) y aproximación ($\\approx$)",
            "problem": "Expresa formalmente la diagonal $d$ de un cuadrado de lado $L := 2\\text{ cm}$ en forma exacta y aproximada a dos decimales.",
            "steps": [
              "Definimos por Pitágoras: $d := \\sqrt{L^2 + L^2} = \\sqrt{2^2 + 2^2} = \\sqrt{8} = 2\\sqrt{2}\\text{ cm}$ (igualdad exacta).",
              "Al redondear $\\sqrt{2} \\approx 1.4142$, cambiamos el símbolo a aproximación: $d = 2\\sqrt{2}\\text{ cm} \\approx 2.83\\text{ cm}$."
            ],
            "result": "$\\therefore\\; d = 2\\sqrt{2}\\text{ cm} \\approx 2.83\\text{ cm}$"
          }
        ],
        "tags": [
          "notacion",
          "igualdad",
          "aproximacion",
          "identidad"
        ]
      },
      {
        "id": "not-conjuntos-intervalos",
        "badge": "Forma 3 · Conjuntos e intervalos",
        "title": "Notación de conjuntos, cuantificadores $\\forall, \\exists$ e intervalos",
        "when": "Para escribir dominios de funciones, conjuntos solución de inecuaciones, restricciones de variables y enunciados matemáticos generales.",
        "idea": "Traduce cada restricción verbal a símbolos de pertenencia ($\\in, \\notin$), cuantificadores ($\\forall, \\exists, \\exists!$), conjuntos por comprensión $\\{x \\in \\mathbb{R} \\mid \\dots\\}$ e intervalos con $\\cup$ y $\\cap$.",
        "simple": "Empieza diciendo de qué conjunto salen los números ($x \\in \\mathbb{R}$), escribe la regla después de la barra $\\mid$ («tal que») y traduce $\\le, \\ge$ a corchetes $[\\ ]$ y $<, >$ a paréntesis $(\\ )$.",
        "steps": [
          "Identifica el conjunto universo adecuado ($\\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}$ o $\\mathbb{C}$) y declara $x \\in \\dots$",
          "Formula todas las restricciones del problema (denominadores $\\neq 0$, radicandos pares $\\ge 0$, argumentos de logaritmos $> 0$).",
          "Escribe el conjunto por comprensión $\\{x \\in \\mathbb{R} \\mid \\text{condiciones}\\}$ y conviértelo a intervalos usando $[\\ ]$ para extremos incluidos, $(\\ )$ para excluidos y $\\cup$ para unir tramos.",
          "Usa $\\forall$ si la propiedad vale para todos los elementos, $\\exists$ si basta al menos uno y $\\exists!$ si existe exactamente uno."
        ],
        "miniExample": "$\\{x \\in \\mathbb{R} \\mid -1 \\le x < 4\\} = [-1, 4)$, y $\\exists!\\, x \\in \\mathbb{R} \\mid 2x - 6 = 0 \\implies x = 3$.",
        "moreExamples": [
          {
            "title": "Dominio formal con raíz y denominador",
            "problem": "Expresa en notación de conjuntos e intervalos el dominio de $f(x) := \\frac{\\sqrt{x - 2}}{x - 5}$.",
            "steps": [
              "Exigimos dos condiciones simultáneas: $x - 2 \\ge 0 \\iff x \\ge 2$ (radicando real) y $x - 5 \\neq 0 \\iff x \\neq 5$ (denominador no nulo).",
              "Escribimos por comprensión e intervalos: $\\operatorname{Dom}(f) = \\{x \\in \\mathbb{R} \\mid x \\ge 2 \\land x \\neq 5\\} = [2, 5) \\cup (5, +\\infty)$."
            ],
            "result": "$\\therefore\\; \\operatorname{Dom}(f) = [2, 5) \\cup (5, +\\infty)$"
          },
          {
            "title": "Lectura y verificación de proposiciones con $\\forall$ y $\\exists!$",
            "problem": "Evalúa formalmente si las proposiciones (a) $\\forall x \\in \\mathbb{R},\\; x^2 + 1 > 0$ y (b) $\\exists!\\, x \\in \\mathbb{R} \\mid x^2 = 9$ son verdaderas.",
            "steps": [
              "Para (a): como $x^2 \\ge 0$ para todo $x \\in \\mathbb{R}$, sumar $1$ da $x^2 + 1 \\ge 1 > 0$; luego (a) es verdadera.",
              "Para (b): $x^2 = 9 \\iff x = 3 \\lor x = -3$, es decir existen dos soluciones reales, no una única; luego (b) es falsa ($\\because$ falla la unicidad de $\\exists!$)."
            ],
            "result": "$\\therefore\\;$ (a) es verdadera y (b) es falsa."
          }
        ],
        "tags": [
          "notacion",
          "conjuntos",
          "cuantificadores",
          "intervalos"
        ]
      },
      {
        "id": "not-calculo-formal",
        "badge": "Forma 4 · Redacción en Cálculo",
        "title": "Redacción formal en límites ($\\to$), derivadas e integrales ($+C$)",
        "when": "Siempre que evalúes límites, calcules derivadas o resuelvas integrales indefinidas y definidas sin cometer errores clásicos de notación.",
        "idea": "Respeta cada operador de Cálculo: conserva $\\lim_{x \\to a}$ hasta sustituir, separa $f(x)$ de $f'(x)$ mediante $\\implies$, y escribe siempre el diferencial $dx$ y $+C$ ($C \\in \\mathbb{R}$) en integrales indefinidas.",
        "simple": "En Cálculo los operadores son como paréntesis mágicos: no puedes quitar $\\lim$ antes de evaluar, ni decir que una función es igual a su derivada, ni olvidar $+C$ al integrar.",
        "steps": [
          "En límites, usa $\\to$ (nunca $\\implies$) debajo de $\\lim$ y repite $\\lim_{x \\to a}$ en cada simplificación algebraica hasta sustituir $x = a$.",
          "Al cancelar un factor $(x - a)$ dentro de un límite, justifica $\\because x \\neq a$ en el entorno del límite.",
          "En derivadas, declara $f(x) = \\dots$ y salta a la derivada con $\\implies f'(x) = \\dots$ o aplica el operador $\\frac{d}{dx}[\\dots]$ (jamás escribas $x^3 = 3x^2$).",
          "En integrales indefinidas, incluye el diferencial ($dx$, $dt$, $du$) dentro del integrando y añade $+ C$ ($C \\in \\mathbb{R}$) en la familia de antiderivadas."
        ],
        "miniExample": "$\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3} = \\lim_{x \\to 3} (x + 3) = 6 \\;(\\because x \\neq 3)$.",
        "moreExamples": [
          {
            "title": "Límite con factorización sin perder el operador $\\lim$",
            "problem": "Redacta formalmente $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$.",
            "steps": [
              "Factorizamos el numerador conservando el límite: $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3} = \\lim_{x \\to 3} \\frac{(x - 3)(x + 3)}{x - 3}$.",
              "Cancelamos $(x - 3)$ ($\\because x \\neq 3$ al tomar el límite) y evaluamos al final: $= \\lim_{x \\to 3} (x + 3) = 3 + 3 = 6$."
            ],
            "result": "$\\therefore\\; \\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3} = 6$"
          },
          {
            "title": "Separación correcta de derivada e integral indefinida",
            "problem": "Dada $f(x) := 4x^3 - 2x$, redacta formalmente su derivada $f'(x)$ y la integral $\\int (6x^2 + 1)\\,dx$.",
            "steps": [
              "Derivada (sin igualar $f$ con $f'$): $f(x) = 4x^3 - 2x \\implies f'(x) = \\frac{d}{dx}(4x^3 - 2x) = 12x^2 - 2$.",
              "Integral indefinida (con diferencial $dx$ y constante $+C$): $\\int (6x^2 + 1)\\,dx = 2x^3 + x + C \\; (C \\in \\mathbb{R})$, verificable $\\because \\frac{d}{dx}(2x^3 + x + C) = 6x^2 + 1$."
            ],
            "result": "$\\therefore\\; f'(x) = 12x^2 - 2 \\;\\text{ y }\\; \\int (6x^2 + 1)\\,dx = 2x^3 + x + C$"
          }
        ],
        "tags": [
          "notacion",
          "calculo",
          "limites",
          "derivadas",
          "integrales"
        ]
      },
      {
        "id": "not-protocolo-respuesta",
        "badge": "Forma 5 · Protocolo de respuesta",
        "title": "Protocolo completo: Datos $\\to$ Desarrollo ($\\implies / \\iff$) $\\to$ Comprobación $\\to$ $\\therefore \\dots \\blacksquare$",
        "when": "Al redactar soluciones completas en exámenes, tareas entregables, reportes técnicos o demostraciones formales.",
        "idea": "Estructura cualquier respuesta en cuatro bloques ordenados: (1) Datos y dominio, (2) Desarrollo lógico con conectores, (3) Comprobación y unidades, y (4) Cierre formal con $\\therefore$ y $\\blacksquare$.",
        "simple": "Es una receta de 4 pasos que nunca falla: primero anotas datos y reglas del terreno, luego resuelves limpiamente, después verificas que tu resultado tenga sentido y al final lo enmarcas con $\\therefore$ y $\\blacksquare$.",
        "steps": [
          "**Bloque 1 (Datos y dominio):** Define variables con $:=$, anota unidades y declara restricciones explícitas (ej. $x \\neq 1$, $t \\ge 0$).",
          "**Bloque 2 (Desarrollo):** Avanza renglón por renglón usando $=$ para simplificar expresiones y $\\iff$ / $\\implies$ para ecuaciones, justificando pasos clave con $\\because$.",
          "**Bloque 3 (Comprobación y exactitud):** Verifica la solución en el enunciado original, comprueba que respeta el dominio y distingue el valor exacto ($=$) del aproximado ($\\approx$).",
          "**Bloque 4 (Cierre):** Enuncia la respuesta final con unidades o $+C$ precedida de $\\therefore$ y finaliza la demostración con $\\blacksquare$."
        ],
        "miniExample": "Restricción: $x \\neq 1$. Desarrollo: $\\frac{6}{x - 1} = 2 \\iff 6 = 2(x - 1) \\iff x = 4$. Comprobación: $4 \\neq 1$ y $\\frac{6}{3} = 2$. $\\therefore\\; x = 4 \\;\\blacksquare$",
        "moreExamples": [
          {
            "title": "Ecuación racional redactada con el protocolo de 4 bloques",
            "problem": "Resuelve formalmente $\\frac{10}{x - 2} = 5$.",
            "steps": [
              "Dominio: $x - 2 \\neq 0 \\iff x \\neq 2$. Desarrollo: $\\frac{10}{x - 2} = 5 \\iff 10 = 5(x - 2) \\iff 2 = x - 2 \\iff x = 4$.",
              "Comprobación: $4 \\neq 2$ y $\\frac{10}{4 - 2} = \\frac{10}{2} = 5$ ($\\because$ cumple la ecuación y el dominio)."
            ],
            "result": "$\\therefore\\; x = 4 \\;\\blacksquare$"
          },
          {
            "title": "Problema aplicado con unidades y exactitud ($=$ vs $\\approx$)",
            "problem": "Un círculo tiene radio $r := 3\\text{ m}$. Redacta formalmente su área $A$.",
            "steps": [
              "Datos y definición: $r := 3\\text{ m} \\;(r > 0)$, $A := \\pi r^2$.",
              "Desarrollo y aproximación: $A = \\pi (3\\text{ m})^2 = 9\\pi\\text{ m}^2 \\approx 28.27\\text{ m}^2$ ($\\because \\pi \\approx 3.1416$)."
            ],
            "result": "$\\therefore\\; A = 9\\pi\\text{ m}^2 \\approx 28.27\\text{ m}^2 \\;\\blacksquare$"
          }
        ],
        "tags": [
          "notacion",
          "protocolo",
          "demostracion",
          "rigor"
        ]
      }
    ],
    "examples": [
      {
        "title": "Antes (incorrecto) vs Después (formal): corregir una cadena falsa de signos =",
        "methodId": "not-cadenas-igualdad",
        "problem": "En una entrega, un estudiante resolvió la ecuación $3(x - 2) + 5 = 14$ escribiendo la cadena incorrecta: $$3(x - 2) + 5 = 14 = 3x - 6 + 5 = 14 = 3x - 1 = 14 = 3x = 15 = x = 5$$ Identifica por qué esa redacción es inválida y reescríbela en notación matemática formal.",
        "steps": [
          {
            "title": "Diagnosticar el abuso del signo de igualdad =",
            "math": "14 \\neq 3x - 6 + 5, \\quad 14 \\neq 3x, \\quad 15 \\neq x",
            "reason": "Por transitividad de la igualdad, encadenar ecuaciones con '=' afirma falsamente que 14 = 15 = 5. El signo '=' solo enlaza expresiones con el mismo valor, no ecuaciones distintas."
          },
          {
            "title": "Reescribir el desarrollo enlazando ecuaciones con equivalencias (⇔)",
            "math": "3(x - 2) + 5 = 14 \\iff 3x - 6 + 5 = 14 \\iff 3x - 1 = 14",
            "reason": "Aplicamos la propiedad distributiva y reducimos términos semejantes en el miembro izquierdo; cada paso es reversible, por lo que corresponde usar ⇔."
          },
          {
            "title": "Despejar la incógnita conservando la equivalencia",
            "math": "3x - 1 = 14 \\iff 3x = 15 \\iff x = 5",
            "reason": "Sumamos 1 a ambos lados y dividimos entre 3 ≠ 0 (operaciones reversibles en ℝ)."
          },
          {
            "title": "Comprobar y cerrar con ∵ y ∴",
            "math": "3(5 - 2) + 5 = 3(3) + 5 = 14 \\quad (\\because \\text{ satisface la ecuación}) \\implies \\therefore\\; x = 5 \\;\\blacksquare",
            "reason": "La comprobación confirma que x = 5 verifica la igualdad original y cerramos formalmente con ∴ y ■."
          }
        ],
        "simple": "El error original fue usar $=$ como si significara «y luego sigue esto». Basta cambiar los $=$ que separan ecuaciones por $\\iff$, comprobar $3(5-2)+5=14$ y cerrar con $\\therefore x = 5$.",
        "alternativeMethods": [
          {
            "methodId": "not-protocolo-respuesta",
            "badge": "Método 2 · Formato vertical justificado",
            "title": "Presentación línea por línea con justificación lateral (∵)",
            "when": "Ideal en exámenes escritos cuando quieres que el evaluador lea cada paso sin aglomeración horizontal.",
            "steps": [
              "Renglón 1: $3(x - 2) + 5 = 14$ (ecuación dada).",
              "Renglón 2: $\\iff 3x - 1 = 14$ ($\\because 3x - 6 + 5 = 3x - 1$).",
              "Renglón 3: $\\iff 3x = 15 \\iff x = 5$ ($\\because$ sumamos $1$ y dividimos entre $3 \\neq 0$)."
            ],
            "result": "$\\therefore\\; x = 5 \\;\\blacksquare$",
            "simple": "Poner cada $\\iff$ en un renglón nuevo con su explicación $\\because$ al lado hace imposible enredarse o escribir signos $=$ de más."
          }
        ]
      },
      {
        "title": "Implicación (⇒) vs Equivalencia (⇔) en una ecuación con radical",
        "methodId": "not-conectores-deductivos",
        "problem": "Resuelve y redacta con rigor lógico la ecuación con raíz cuadrada: $$\\sqrt{2x + 3} = x$$ señalando exactamente dónde debe usarse $\\implies$ en lugar de $\\iff$.",
        "steps": [
          {
            "title": "Declarar el dominio y las condiciones de no negatividad",
            "math": "2x + 3 \\ge 0 \\iff x \\ge -\\frac{3}{2} \\quad ; \\quad \\sqrt{2x + 3} \\ge 0 \\implies x \\ge 0",
            "reason": "La raíz cuadrada principal en ℝ siempre es mayor o igual que 0; por tanto, cualquier solución válida debe cumplir x ≥ 0."
          },
          {
            "title": "Elevar al cuadrado usando implicación simple (⇒)",
            "math": "\\sqrt{2x + 3} = x \\implies 2x + 3 = x^2",
            "reason": "Elevar al cuadrado no es una operación reversible en ℝ (pues (-a)² = a²). Usar ⇔ aquí sería falso porque pueden aparecer soluciones extrañas."
          },
          {
            "title": "Resolver la cuadrática resultante mediante equivalencias (⇔)",
            "math": "x^2 - 2x - 3 = 0 \\iff (x - 3)(x + 1) = 0 \\iff x = 3 \\lor x = -1",
            "reason": "Reordenar y factorizar el polinomio sí son pasos reversibles que preservan exactamente el conjunto de candidatos."
          },
          {
            "title": "Comprobar cada candidato, descartar con ∵ y concluir con ∴",
            "math": "x = -1 \\text{ se descarta } (\\because \\sqrt{1} = 1 \\neq -1) \\quad ; \\quad x = 3 \\text{ es válida } (\\because \\sqrt{9} = 3) \\implies \\therefore\\; x = 3 \\;\\blacksquare",
            "reason": "Solo x = 3 cumple tanto la restricción x ≥ 0 como la ecuación original."
          }
        ],
        "simple": "Cuando elevas al cuadrado bajas la flecha de $\\iff$ a $\\implies$ como señal de alerta: te avisa que al final debes probar los dos números ($3$ y $-1$) para eliminar el intruso ($-1$).",
        "alternativeMethods": [
          {
            "methodId": "not-conjuntos-intervalos",
            "badge": "Método 2 · Equivalencia en dominio restringido",
            "title": "Incorporar $x \\ge 0$ como sistema equivalente desde el inicio",
            "when": "Muy útil en demostraciones formales para mantener $\\iff$ en todo el desarrollo.",
            "steps": [
              "Reescribimos con la condición explícita: $\\sqrt{2x + 3} = x \\iff (x \\ge 0 \\land 2x + 3 = x^2)$.",
              "Factorizamos dentro del sistema: $\\iff (x \\ge 0 \\land (x = 3 \\lor x = -1)) \\iff x = 3$."
            ],
            "result": "$\\therefore\\; S = \\{3\\}$",
            "simple": "Si cargas la regla $x \\ge 0$ pegada a la ecuación en cada paso, nunca se cuela el $-1$ y puedes seguir usando $\\iff$ todo el camino."
          }
        ]
      },
      {
        "title": "Redacción formal en Cálculo: límite (→), derivada (⇒) e integral (+ C)",
        "methodId": "not-calculo-formal",
        "problem": "Corrige tres errores frecuentes de notación en Cálculo y escribe la versión formal de: (a) $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$, (b) la derivada de $f(x) := 3x^2 - 5x$, y (c) la integral $\\int (4x^3 - 2x)\\,dx$.",
        "steps": [
          {
            "title": "(a) Evaluar el límite conservando el operador lim y la flecha →",
            "math": "\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2} = \\lim_{x \\to 2} \\frac{(x - 2)(x + 2)}{x - 2} = \\lim_{x \\to 2} (x + 2) = 4 \\quad (\\because x \\neq 2)",
            "reason": "Antes (error): omitir lim antes de sustituir o escribir x ⇒ 2. Después (formal): conservamos lim_{x→2} hasta evaluar y justificamos la cancelación con ∵ x ≠ 2."
          },
          {
            "title": "(b) Separar la función de su derivada con ⇒ (jamás con =)",
            "math": "f(x) := 3x^2 - 5x \\implies f'(x) = \\frac{d}{dx}(3x^2 - 5x) = 6x - 5",
            "reason": "Antes (error): escribir 3x² - 5x = 6x - 5 (falso como igualdad). Después (formal): conectamos f(x) con f'(x) mediante ⇒."
          },
          {
            "title": "(c) Incluir diferencial dx y constante + C en la integral indefinida",
            "math": "\\int (4x^3 - 2x)\\,dx = x^4 - x^2 + C \\quad (C \\in \\mathbb{R})",
            "reason": "Antes (error): olvidar dx o la constante +C. Después (formal): declaramos C ∈ ℝ porque la derivada de toda constante es 0."
          },
          {
            "title": "Verificación por derivación y conclusión conjunta (∴)",
            "math": "\\frac{d}{dx}(x^4 - x^2 + C) = 4x^3 - 2x \\implies \\therefore\\; L = 4,\\; f'(x) = 6x - 5,\\; \\int (4x^3 - 2x)\\,dx = x^4 - x^2 + C \\;\\blacksquare",
            "reason": "Comprobamos la antiderivada y resumimos las tres respuestas con la notación oficial."
          }
        ],
        "simple": "Tres reglas de oro de Cálculo en un vistazo: no sueltes $\\lim_{x \\to 2}$ antes de sustituir, nunca pongas $f(x) = f'(x)$ sino $f(x) \\implies f'(x)$, y no olvides ni $dx$ ni $+C$.",
        "alternativeMethods": [
          {
            "methodId": "not-protocolo-respuesta",
            "badge": "Método 2 · Lista de verificación rápida",
            "title": "Auditar símbolos obligatorios antes de entregar",
            "when": "En los últimos 2 minutos de un examen de Cálculo para evitar descuentos por notación.",
            "steps": [
              "Revisa límites: ¿aparece $\\lim_{x \\to a}$ en cada igualdad hasta sustituir y se usa $\\to$ en vez de $\\implies$?",
              "Revisa derivadas e integrales: ¿está claro qué expresión es $f$ y cuál es $f'$? ¿Tiene cada integral indefinida su $dx$ y su $+C$ ($C \\in \\mathbb{R}$)?"
            ],
            "result": "$\\therefore\\;$ Notación 100\\% consistente en límites, derivadas e integrales.",
            "simple": "Un chequeo de 10 segundos sobre $\\lim$, $f'$, $dx$ y $+C$ evita los errores de escritura más castigados en Cálculo."
          }
        ]
      },
      {
        "title": "Dominio, intervalos y distinción exacta (=) vs aproximada (≈)",
        "methodId": "not-conjuntos-intervalos",
        "problem": "Determina y redacta formalmente el dominio real de $g(x) := \\frac{\\sqrt{x + 4}}{x - 1}$, y evalúa $g(5)$ (exacto) y $g(2)$ (exacto y aproximado a dos decimales).",
        "steps": [
          {
            "title": "Plantear las restricciones de dominio mediante conectores lógicos",
            "math": "x \\in \\operatorname{Dom}(g) \\iff (x + 4 \\ge 0 \\land x - 1 \\neq 0) \\iff (x \\ge -4 \\land x \\neq 1)",
            "reason": "En ℝ el radicando de una raíz cuadrada debe ser no negativo (≥ 0) y el denominador nunca puede ser cero (≠ 0)."
          },
          {
            "title": "Expresar el dominio en notación de conjuntos e intervalos",
            "math": "\\operatorname{Dom}(g) = \\{x \\in \\mathbb{R} \\mid x \\ge -4 \\land x \\neq 1\\} = [-4, 1) \\cup (1, +\\infty)",
            "reason": "Incluimos -4 con corchete '[' (por ≥), excluimos 1 con paréntesis ')' y '(' y enlazamos los dos intervalos con unión ∪."
          },
          {
            "title": "Evaluar g(5) de forma exacta comprobando pertenencia al dominio",
            "math": "5 \\in \\operatorname{Dom}(g) \\implies g(5) = \\frac{\\sqrt{5 + 4}}{5 - 1} = \\frac{\\sqrt{9}}{4} = \\frac{3}{4} = 0.75",
            "reason": "Como 3/4 tiene representación decimal finita exacta, el signo '=' sigue siendo válido hasta 0.75."
          },
          {
            "title": "Evaluar g(2) distinguiendo igualdad exacta (=) de aproximación (≈)",
            "math": "2 \\in \\operatorname{Dom}(g) \\implies g(2) = \\frac{\\sqrt{2 + 4}}{2 - 1} = \\sqrt{6} \\approx 2.45 \\quad \\therefore\\; g(5) = \\frac{3}{4},\\; g(2) = \\sqrt{6} \\approx 2.45 \\;\\blacksquare",
            "reason": "Como √6 es irracional, conservamos '=' para √6 y cambiamos obligatoriamente a '≈' al redondear a 2.45."
          }
        ],
        "simple": "Primero revisas qué valores de $x$ no rompen la raíz ni el denominador ($[-4, 1) \\cup (1, +\\infty)$). Luego evalúas: como $0.75$ es exacto lleva $=$, pero como $\\sqrt{6}$ tiene infinitos decimales, al redondear a $2.45$ cambias a $\\approx$.",
        "alternativeMethods": [
          {
            "methodId": "not-cadenas-igualdad",
            "badge": "Método 2 · Diferencia de conjuntos",
            "title": "Escribir el dominio restando el punto excluido con $\\setminus$",
            "when": "Compacto y elegante cuando solo se excluyen uno o dos puntos aislados de un intervalo.",
            "steps": [
              "Partimos del intervalo dado por la raíz: $[-4, +\\infty)$.",
              "Restamos el conjunto unitario del cero del denominador: $\\operatorname{Dom}(g) = [-4, +\\infty) \\setminus \\{1\\}$."
            ],
            "result": "$\\therefore\\; \\operatorname{Dom}(g) = [-4, +\\infty) \\setminus \\{1\\}$",
            "simple": "Escribir $[-4, +\\infty) \\setminus \\{1\\}$ se lee «desde $-4$ hasta infinito, quitando el $1$»; es más corto y dice exactamente lo mismo."
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "methodId": "not-cadenas-igualdad",
        "title": "Encadenar ecuaciones completas con signos = falsos",
        "wrong": "$2x + 4 = 10 = 2x = 6 = x = 3$",
        "correct": "$2x + 4 = 10 \\iff 2x = 6 \\iff x = 3 \\quad \\therefore\\; x = 3$",
        "why": "El signo $=$ es transitivo: escribir $10 = 2x = 6$ afirma matemáticamente que $10 = 6$. Las ecuaciones se enlazan con conectores lógicos ($\\iff$ o $\\implies$), nunca con $=$.",
        "simple": "Usa $=$ solo para cosas que valen exactamente el mismo número. Para saltar de una ecuación a la siguiente usa $\\iff$."
      },
      {
        "methodId": "not-conectores-deductivos",
        "title": "Confundir la flecha de límite/función (→) con la implicación (⇒) o usar ⇔ al elevar al cuadrado",
        "wrong": "$\\lim_{x \\implies 2} x^2 = 4$ y $\\sqrt{x} = -2 \\iff x = 4$",
        "correct": "$\\lim_{x \\to 2} x^2 = 4$ y $\\sqrt{x} = -2 \\implies x = 4$ (comprobación: $\\sqrt{4} = 2 \\neq -2 \\;\\therefore\\;$ sin solución real)",
        "why": "La flecha simple $\\to$ expresa tendencia o mapeo; la doble flecha $\\implies$ expresa deducción lógica. Además, elevar al cuadrado no es reversible y puede introducir raíces extrañas.",
        "simple": "Límites llevan $\\to$; deducciones llevan $\\implies$; y si elevas al cuadrado, nunca pongas $\\iff$ sin comprobar tus respuestas al final."
      },
      {
        "methodId": "not-calculo-formal",
        "title": "Igualar una función con su derivada u olvidar lim, dx y + C",
        "wrong": "$f(x) = x^3 = 3x^2$ y $\\int 2x = x^2$",
        "correct": "$f(x) = x^3 \\implies f'(x) = 3x^2$ y $\\int 2x\\,dx = x^2 + C \\; (C \\in \\mathbb{R})$",
        "why": "$x^3$ y $3x^2$ son funciones distintas, no iguales. En integrales indefinidas, $dx$ indica la variable de integración y $+C$ representa la familia completa de antiderivadas.",
        "simple": "Nunca pongas un $=$ entre una función y su derivada: sepáralas con $\\implies f'(x) = \\dots$ y recuerda poner $dx$ y $+C$ en cada integral indefinida."
      },
      {
        "methodId": "not-conjuntos-intervalos",
        "title": "Usar corchete cerrado con infinito o confundir = con ≈ en redondeos",
        "wrong": "$x \\in [2, +\\infty]$ y $\\sqrt{2} = 1.41$",
        "correct": "$x \\in [2, +\\infty)$ y $\\sqrt{2} \\approx 1.41$",
        "why": "El infinito ($+\\infty, -\\infty$) no es un número real, por lo que jamás puede incluirse con corchete cerrado. Asimismo, $\\sqrt{2}$ es irracional y $1.41$ es solo una aproximación decimal.",
        "simple": "El infinito siempre lleva paréntesis abierto porque nadie puede alcanzarlo, y todo decimal recortado debe escribirse con $\\approx$, no con $=$."
      }
    ],
    "exercises": [
      {
        "id": "not-1-ex1",
        "level": "basico",
        "statement": "Un alumno escribió la cadena falsa $2x + 4 = 10 = 2x = 6 = x = \\text{?}$. Reescribe el procedimiento correctamente mediante equivalencias ($2x + 4 = 10 \\iff 2x = 6 \\iff x = \\text{?}$) e ingresa el valor exacto que completa la conclusión $\\therefore\\; x = \\dots$",
        "answer": "3",
        "alternatives": [
          "3",
          "x = 3"
        ],
        "placeholder": "Valor exacto de x...",
        "whyCorrect": "La cadena formal correcta es $2x + 4 = 10 \\iff 2x = 6 \\iff x = 3$, verificable porque $2(3) + 4 = 10$; por lo tanto $\\therefore x = 3$.",
        "reviewTip": "Separa las ecuaciones con $\\iff$ (nunca con $=$) y divide ambos lados de $2x = 6$ entre $2$.",
        "hints": [
          "Identifica la última ecuación válida de la cadena de equivalencias: $2x = 6$.",
          "Divide ambos miembros de $2x = 6$ entre $2 \\neq 0$ (paso reversible $\\iff$).",
          "Comprueba tu valor en $2x + 4 = 10$ antes de escribir la conclusión $\\therefore x = 3$."
        ],
        "solutionSteps": [
          "Reescribimos la cadena falsa con equivalencias válidas: $2x + 4 = 10 \\iff 2x = 6$.",
          "Dividimos ambos miembros entre $2 \\neq 0$: $2x = 6 \\iff x = 3$.",
          "Comprobación: $2(3) + 4 = 10$ ($\\because$ satisface la ecuación original) $\\implies \\therefore\\; x = 3 \\;\\blacksquare$"
        ],
        "methodId": "not-cadenas-igualdad",
        "hintsByMethod": {
          "not-cadenas-igualdad": [
            "Identifica la última ecuación válida de la cadena de equivalencias: $2x = 6$.",
            "Divide ambos miembros de $2x = 6$ entre $2 \\neq 0$ (paso reversible $\\iff$).",
            "Comprueba tu valor en $2x + 4 = 10$ antes de escribir la conclusión $\\therefore x = 3$."
          ],
          "not-conectores-deductivos": [
            "Reemplaza los signos $=$ entre ecuaciones por $\\iff$: $2x + 4 = 10 \\iff 2x = 6$.",
            "Como dividir entre $2 \\neq 0$ es reversible, continúa con $\\iff x = \\frac{6}{2}$.",
            "Simplifica $\\frac{6}{2} = 3$ y cierra con $\\therefore x = 3$."
          ],
          "not-protocolo-respuesta": [
            "Datos: ecuación lineal $2x + 4 = 10$ con dominio $x \\in \\mathbb{R}$.",
            "Desarrollo: $2x + 4 = 10 \\iff 2x = 6 \\iff x = 3$.",
            "Comprobación: $2(3) + 4 = 10 \\implies \\therefore x = 3 \\;\\blacksquare$"
          ]
        }
      },
      {
        "id": "not-1-ex2",
        "level": "basico",
        "statement": "Dada la cadena deductiva formal $5(x - 1) = 3x + 7 \\iff 5x - 5 = 3x + 7 \\iff 2x = 12 \\iff x = k$, determina el valor exacto de $k$ que valida la conclusión $\\therefore\\; x = k$.",
        "answer": "6",
        "alternatives": [
          "6",
          "x = 6",
          "k = 6"
        ],
        "placeholder": "Valor exacto de k...",
        "whyCorrect": "En $2x = 12$, dividir entre $2 \\neq 0$ conserva la equivalencia $\\iff x = 6$, y al comprobar $5(6 - 1) = 25 = 3(6) + 7$.",
        "reviewTip": "Verifica el despeje de $2x = 12$ y comprueba sustituyendo $x = 6$ en ambos lados de $5(x - 1) = 3x + 7$.",
        "hints": [
          "Observa la penúltima ecuación equivalente: $2x = 12$.",
          "Aplica la operación reversible de dividir ambos lados entre $2 \\neq 0$.",
          "Sustituye $x = 6$ en $5(x - 1)$ y en $3x + 7$ para confirmar que ambos dan $25$."
        ],
        "solutionSteps": [
          "Partimos de la ecuación dada: $5(x - 1) = 3x + 7 \\iff 5x - 5 = 3x + 7$ ($\\because$ propiedad distributiva).",
          "Agrupamos términos semejantes: $\\iff 5x - 3x = 7 + 5 \\iff 2x = 12 \\iff x = 6$.",
          "Comprobación: $5(6 - 1) = 25$ y $3(6) + 7 = 25 \\implies \\therefore\\; k = 6 \\;\\blacksquare$"
        ],
        "methodId": "not-conectores-deductivos",
        "hintsByMethod": {
          "not-conectores-deductivos": [
            "Observa la penúltima ecuación equivalente: $2x = 12$.",
            "Aplica la operación reversible de dividir ambos lados entre $2 \\neq 0$.",
            "Sustituye $x = 6$ en $5(x - 1)$ y en $3x + 7$ para confirmar que ambos dan $25$."
          ],
          "not-cadenas-igualdad": [
            "Verifica que cada miembro se simplifica por separado: $5(x - 1) = 5x - 5$.",
            "Conecta las ecuaciones con $\\iff$: $5x - 5 = 3x + 7 \\iff 2x = 12 \\iff x = 6$.",
            "Concluye con exactitud $\\therefore k = 6$."
          ]
        }
      },
      {
        "id": "not-1-ex3",
        "level": "intermedio",
        "statement": "Al resolver $\\sqrt{x + 6} = x$ se eleva al cuadrado (paso de implicación $\\implies$, no de equivalencia $\\iff$), obteniendo $x^2 - x - 6 = 0 \\iff (x - 3)(x + 2) = 0 \\iff x = 3 \\lor x = -2$. Tras comprobar la condición $x \\ge 0$ y descartar la solución extraña, ¿cuál es el único valor real válido en la conclusión $\\therefore\\; x = \\dots$?",
        "answer": "3",
        "alternatives": [
          "3",
          "x = 3"
        ],
        "placeholder": "Única solución válida...",
        "whyCorrect": "Porque para $x = 3$ se cumple $\\sqrt{3 + 6} = \\sqrt{9} = 3$, mientras que $x = -2$ es extraña ($\\because \\sqrt{-2 + 6} = 2 \\neq -2$).",
        "reviewTip": "Recuerda que $\\sqrt{u} \\ge 0$ siempre en $\\mathbb{R}$, así que en $\\sqrt{x + 6} = x$ se exige obligatoriamente $x \\ge 0$.",
        "hints": [
          "Evalúa la restricción implícita en $\\sqrt{x + 6} = x$: como la raíz principal es no negativa, debe cumplirse $x \\ge 0$.",
          "Comprueba $x = -2$: $\\sqrt{-2 + 6} = \\sqrt{4} = 2$, que es distinto de $-2$, por lo que se descarta.",
          "Comprueba $x = 3$: $\\sqrt{3 + 6} = \\sqrt{9} = 3$, que sí coincide con el lado derecho."
        ],
        "solutionSteps": [
          "Declaramos el dominio y signo: $x + 6 \\ge 0$ y $x \\ge 0 \\iff x \\ge 0$.",
          "Elevamos al cuadrado con implicación simple: $\\sqrt{x + 6} = x \\implies x + 6 = x^2 \\iff (x - 3)(x + 2) = 0 \\iff x = 3 \\lor x = -2$.",
          "Verificación: $x = -2$ se descarta ($\\because \\sqrt{4} = 2 \\neq -2$) y $x = 3$ cumple ($\\because \\sqrt{9} = 3$) $\\implies \\therefore\\; x = 3 \\;\\blacksquare$"
        ],
        "methodId": "not-conectores-deductivos",
        "hintsByMethod": {
          "not-conectores-deductivos": [
            "Evalúa la restricción implícita en $\\sqrt{x + 6} = x$: como la raíz principal es no negativa, debe cumplirse $x \\ge 0$.",
            "Comprueba $x = -2$: $\\sqrt{-2 + 6} = \\sqrt{4} = 2$, que es distinto de $-2$, por lo que se descarta.",
            "Comprueba $x = 3$: $\\sqrt{3 + 6} = \\sqrt{9} = 3$, que sí coincide con el lado derecho."
          ],
          "not-protocolo-respuesta": [
            "Bloque 1 (Dominio): exige $x \\ge 0$ antes de elevar al cuadrado.",
            "Bloque 3 (Comprobación): sustituye $x = 3$ y $x = -2$ en $\\sqrt{x + 6} = x$.",
            "Bloque 4 (Cierre): conserva únicamente la raíz verificada $\\therefore x = 3 \\;\\blacksquare$"
          ],
          "not-conjuntos-intervalos": [
            "Intersecta el conjunto de candidatos $\\{-2, 3\\}$ con el intervalo permitido $[0, +\\infty)$.",
            "Observa que $-2 \\notin [0, +\\infty)$ mientras que $3 \\in [0, +\\infty)$.",
            "Por lo tanto, el conjunto solución es $S = \\{3\\}$."
          ]
        }
      },
      {
        "id": "not-1-ex4",
        "level": "intermedio",
        "statement": "Una función racional se define formalmente como $f(x) := \\frac{4x + 1}{2x - 8}$ con dominio $\\operatorname{Dom}(f) = \\{x \\in \\mathbb{R} \\mid x \\neq a\\} = (-\\infty, a) \\cup (a, +\\infty)$. ¿Cuál es el valor exacto del punto excluido $a$ que debe declararse en la restricción $x \\neq a$?",
        "answer": "4",
        "alternatives": [
          "4",
          "x = 4",
          "a = 4"
        ],
        "placeholder": "Valor excluido a...",
        "whyCorrect": "Porque el denominador se anula exactamente cuando $2x - 8 = 0 \\iff 2x = 8 \\iff x = 4$, por lo que $\\therefore a = 4$ y $x \\neq 4$.",
        "reviewTip": "Para hallar la restricción de un cociente, plantea denominador $= 0$ y resuelve con $\\iff$.",
        "hints": [
          "En una función racional, el denominador nunca puede ser cero: plantea $2x - 8 \\neq 0$.",
          "Resuelve la ecuación prohibida $2x - 8 = 0 \\iff 2x = 8$.",
          "Divide entre $2$ para obtener $x = 4$, que es el valor $a$ excluido del dominio."
        ],
        "solutionSteps": [
          "Planteamos la condición de existencia del cociente: $2x - 8 \\neq 0$.",
          "Resolvemos mediante equivalencias: $2x - 8 = 0 \\iff 2x = 8 \\iff x = 4$.",
          "Expresamos el dominio: $\\operatorname{Dom}(f) = \\{x \\in \\mathbb{R} \\mid x \\neq 4\\} = (-\\infty, 4) \\cup (4, +\\infty) \\implies \\therefore\\; a = 4 \\;\\blacksquare$"
        ],
        "methodId": "not-conjuntos-intervalos",
        "hintsByMethod": {
          "not-conjuntos-intervalos": [
            "En una función racional, el denominador nunca puede ser cero: plantea $2x - 8 \\neq 0$.",
            "Resuelve la ecuación prohibida $2x - 8 = 0 \\iff 2x = 8$.",
            "Divide entre $2$ para obtener $x = 4$, que es el valor $a$ excluido del dominio."
          ],
          "not-protocolo-respuesta": [
            "Bloque 1 (Restricción): identifica el denominador $2x - 8$ y exige $2x - 8 \\neq 0$.",
            "Bloque 2 (Desarrollo): $2x - 8 \\neq 0 \\iff 2x \\neq 8 \\iff x \\neq 4$.",
            "Bloque 4 (Cierre): el punto excluido es $\\therefore a = 4$."
          ]
        }
      },
      {
        "id": "not-1-ex5",
        "level": "avanzado",
        "statement": "En la evaluación formal de un límite se redacta: $\\lim_{x \\to 4} \\frac{x^2 - 16}{x - 4} = \\lim_{x \\to 4} (x + 4) = L$ ($\\because x \\neq 4$ al tomar el límite). Determina el valor exacto $L$ que completa la igualdad y la conclusión $\\therefore\\; L = \\dots$",
        "answer": "8",
        "alternatives": [
          "8",
          "L = 8"
        ],
        "placeholder": "Valor exacto del límite L...",
        "whyCorrect": "Al factorizar $x^2 - 16 = (x - 4)(x + 4)$ y cancelar $(x - 4)$ ($\\because x \\neq 4$), queda $\\lim_{x \\to 4} (x + 4) = 4 + 4 = 8$.",
        "reviewTip": "Conserva $\\lim_{x \\to 4}$ hasta el último paso y evalúa sustituyendo $x = 4$ en la expresión simplificada $x + 4$.",
        "hints": [
          "Verifica la factorización por diferencia de cuadrados: $x^2 - 16 = (x - 4)(x + 4)$.",
          "Como $x \\to 4$ implica $x \\neq 4$, se cancela $(x - 4)$ y queda $\\lim_{x \\to 4} (x + 4)$.",
          "Ahora sí sustituye $x = 4$ en $x + 4$ para hallar $L$."
        ],
        "solutionSteps": [
          "Factorizamos conservando el operador límite: $\\lim_{x \\to 4} \\frac{x^2 - 16}{x - 4} = \\lim_{x \\to 4} \\frac{(x - 4)(x + 4)}{x - 4}$.",
          "Cancelamos $(x - 4)$ ($\\because x \\neq 4$ en el límite): $= \\lim_{x \\to 4} (x + 4)$.",
          "Evaluamos por sustitución directa: $= 4 + 4 = 8 \\implies \\therefore\\; L = 8 \\;\\blacksquare$"
        ],
        "methodId": "not-calculo-formal",
        "hintsByMethod": {
          "not-calculo-formal": [
            "Verifica la factorización por diferencia de cuadrados: $x^2 - 16 = (x - 4)(x + 4)$.",
            "Como $x \\to 4$ implica $x \\neq 4$, se cancela $(x - 4)$ y queda $\\lim_{x \\to 4} (x + 4)$.",
            "Ahora sí sustituye $x = 4$ en $x + 4$ para hallar $L$."
          ],
          "not-protocolo-respuesta": [
            "Dominio del cociente: $x \\neq 4$, permitido al calcular el límite cuando $x \\to 4$.",
            "Simplificación formal: $\\frac{x^2 - 16}{x - 4} = x + 4$ para $x \\neq 4$.",
            "Evaluación final: $4 + 4 = 8 \\implies \\therefore L = 8 \\;\\blacksquare$"
          ]
        }
      },
      {
        "id": "not-1-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Completa la cadena de equivalencias y halla el valor exacto de $x$: $$4x - 7 = 21 \\iff 4x = 28 \\iff x = \\text{?}$$",
        "answer": "7",
        "alternatives": [
          "7",
          "x = 7"
        ],
        "placeholder": "Valor exacto de x...",
        "whyCorrect": "Al dividir ambos lados de $4x = 28$ entre $4 \\neq 0$ se obtiene $x = 7$, y al comprobar $4(7) - 7 = 28 - 7 = 21$.",
        "reviewTip": "Divide $28$ entre $4$ y verifica el resultado en la ecuación inicial $4x - 7 = 21$.",
        "hints": [
          "Toma la ecuación equivalente $4x = 28$.",
          "Divide ambos miembros entre $4 \\neq 0$: $x = \\frac{28}{4}$.",
          "Comprueba que $4(7) - 7 = 21$ y concluye $\\therefore x = 7$."
        ],
        "solutionSteps": [
          "Sumamos $7$ a ambos lados: $4x - 7 = 21 \\iff 4x = 28$.",
          "Dividimos entre $4 \\neq 0$: $4x = 28 \\iff x = 7$.",
          "Comprobación: $4(7) - 7 = 21$ ($\\because 28 - 7 = 21$) $\\implies \\therefore\\; x = 7 \\;\\blacksquare$"
        ],
        "methodId": "not-cadenas-igualdad",
        "hintsByMethod": {
          "not-cadenas-igualdad": [
            "Toma la ecuación equivalente $4x = 28$.",
            "Divide ambos miembros entre $4 \\neq 0$: $x = \\frac{28}{4}$.",
            "Comprueba que $4(7) - 7 = 21$ y concluye $\\therefore x = 7$."
          ],
          "not-conectores-deductivos": [
            "Cada paso usa $\\iff$ porque sumar $7$ y dividir entre $4 \\neq 0$ son operaciones reversibles.",
            "Calcula $\\frac{28}{4} = 7$.",
            "Cierra formalmente con $\\therefore x = 7$."
          ]
        }
      },
      {
        "id": "not-1-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Resuelve declarando la restricción $x \\neq -2$ y usando equivalencias válidas: $$\\frac{15}{x + 2} = 3 \\quad (x \\neq -2) \\implies \\therefore\\; x = \\text{?}$$",
        "answer": "3",
        "alternatives": [
          "3",
          "x = 3"
        ],
        "placeholder": "Valor exacto de x...",
        "whyCorrect": "Con $x \\neq -2$, $\\frac{15}{x + 2} = 3 \\iff 15 = 3(x + 2) \\iff 5 = x + 2 \\iff x = 3$, que cumple $3 \\neq -2$ y $\\frac{15}{5} = 3$.",
        "reviewTip": "Multiplica ambos miembros por $(x + 2) \\neq 0$, despeja $x$ y confirma que tu respuesta no coincide con el valor prohibido $-2$.",
        "hints": [
          "Como ya declaramos $x \\neq -2$, multiplicar ambos lados por $(x + 2)$ es reversible: $15 = 3(x + 2)$.",
          "Divide entre $3$: $5 = x + 2$, y resta $2$ a ambos miembros.",
          "Comprueba que $x = 3 \\neq -2$ y que $\\frac{15}{3 + 2} = 3$."
        ],
        "solutionSteps": [
          "Restricción de dominio: $x + 2 \\neq 0 \\iff x \\neq -2$.",
          "Desarrollo por equivalencias: $\\frac{15}{x + 2} = 3 \\iff 15 = 3(x + 2) \\iff 5 = x + 2 \\iff x = 3$.",
          "Comprobación: $3 \\neq -2$ y $\\frac{15}{3 + 2} = \\frac{15}{5} = 3 \\implies \\therefore\\; x = 3 \\;\\blacksquare$"
        ],
        "methodId": "not-protocolo-respuesta",
        "hintsByMethod": {
          "not-protocolo-respuesta": [
            "Como ya declaramos $x \\neq -2$, multiplicar ambos lados por $(x + 2)$ es reversible: $15 = 3(x + 2)$.",
            "Divide entre $3$: $5 = x + 2$, y resta $2$ a ambos miembros.",
            "Comprueba que $x = 3 \\neq -2$ y que $\\frac{15}{3 + 2} = 3$."
          ],
          "not-conectores-deductivos": [
            "Para $x \\neq -2$, escribe $\\frac{15}{x + 2} = 3 \\iff 15 = 3x + 6$.",
            "Resta $6$ y divide entre $3$: $3x = 9 \\iff x = 3$.",
            "Verifica el resultado y concluye $\\therefore x = 3$."
          ],
          "not-conjuntos-intervalos": [
            "El dominio permitido es $\\mathbb{R} \\setminus \\{-2\\} = (-\\infty, -2) \\cup (-2, +\\infty)$.",
            "Despeja $x + 2 = \\frac{15}{3} = 5 \\iff x = 3$.",
            "Como $3 \\in \\mathbb{R} \\setminus \\{-2\\}$, la solución es válida: $\\therefore x = 3$."
          ]
        }
      },
      {
        "id": "not-1-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Aplica notación formal de derivación sin confundir $f(x)$ con $f'(x)$: $$f(x) := x^3 - 4x + 5 \\implies f'(x) = \\text{?}$$",
        "answer": "3x^2 - 4",
        "alternatives": [
          "3*x^2 - 4",
          "3x^2-4",
          "f'(x) = 3x^2 - 4"
        ],
        "placeholder": "Expresión algebraica de f'(x)...",
        "whyCorrect": "Al derivar término a término usando la regla de la potencia, $\\frac{d}{dx}(x^3) = 3x^2$, $\\frac{d}{dx}(-4x) = -4$ y $\\frac{d}{dx}(5) = 0$, resultando $f'(x) = 3x^2 - 4$.",
        "reviewTip": "Aplica $\\frac{d}{dx}(x^n) = nx^{n-1}$ a cada término y recuerda que la derivada de una constante es $0$.",
        "hints": [
          "Separa la función de su derivada con $\\implies$: $f'(x) = \\frac{d}{dx}(x^3) - \\frac{d}{dx}(4x) + \\frac{d}{dx}(5)$.",
          "Deriva cada término: $\\frac{d}{dx}(x^3) = 3x^2$, $\\frac{d}{dx}(4x) = 4$ y $\\frac{d}{dx}(5) = 0$.",
          "Combina los resultados para escribir la expresión final $3x^2 - 4$."
        ],
        "solutionSteps": [
          "Declaramos la función y aplicamos el operador derivada sin igualar $f$ con $f'$: $f(x) := x^3 - 4x + 5 \\implies f'(x) = \\frac{d}{dx}(x^3 - 4x + 5)$.",
          "Aplicamos linealidad y regla de la potencia: $f'(x) = 3x^2 - 4(1) + 0 = 3x^2 - 4$ ($\\because \\frac{d}{dx}(c) = 0$).",
          "Conclusión formal: $\\therefore\\; f'(x) = 3x^2 - 4 \\;\\blacksquare$"
        ],
        "methodId": "not-calculo-formal",
        "hintsByMethod": {
          "not-calculo-formal": [
            "Separa la función de su derivada con $\\implies$: $f'(x) = \\frac{d}{dx}(x^3) - \\frac{d}{dx}(4x) + \\frac{d}{dx}(5)$.",
            "Deriva cada término: $\\frac{d}{dx}(x^3) = 3x^2$, $\\frac{d}{dx}(4x) = 4$ y $\\frac{d}{dx}(5) = 0$.",
            "Combina los resultados para escribir la expresión final $3x^2 - 4$."
          ],
          "not-protocolo-respuesta": [
            "Datos: polinomio $f(x) := x^3 - 4x + 5$, derivable $\\forall x \\in \\mathbb{R}$.",
            "Desarrollo: derivando cada monomio obtenemos $3x^2 - 4 + 0$.",
            "Cierre: $\\therefore f'(x) = 3x^2 - 4 \\;\\blacksquare$"
          ]
        }
      },
      {
        "id": "not-1-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "not-conectores-deductivos",
        "statement": "Resuelve formalmente en $\\mathbb{R}$ la ecuación con radical (usando $\\implies$ al elevar al cuadrado y verificando el dominio $x \\ge 2$): $$\\sqrt{3x + 4} = x - 2$$",
        "answer": "7",
        "alternatives": [
          "7",
          "x = 7"
        ],
        "placeholder": "Valor exacto de x...",
        "whyCorrect": "Al exigir $x - 2 \\ge 0 \\iff x \\ge 2$ y elevar al cuadrado ($\\implies$), obtenemos $3x + 4 = (x - 2)^2 \\iff x^2 - 7x = 0 \\iff x = 0 \\lor x = 7$. Como $x = 0$ no cumple $x \\ge 2$ ($\\because \\sqrt{4} = 2 \\neq -2$), la única solución es $x = 7$.",
        "reviewTip": "Toda operación no reversible como elevar al cuadrado exige bajar de $\\iff$ a $\\implies$ y comprobar cada candidato en la ecuación original.",
        "hints": [
          "Declara primero la restricción de no negatividad del miembro derecho: $\\sqrt{3x + 4} \\ge 0 \\implies x - 2 \\ge 0 \\iff x \\ge 2$.",
          "Eleva al cuadrado con implicación simple ($\\implies$): $3x + 4 = x^2 - 4x + 4 \\iff x^2 - 7x = 0$.",
          "Factoriza $x(x - 7) = 0$ y descarta la raíz extraña que incumple $x \\ge 2$ antes de concluir con $\\therefore$."
        ],
        "solutionSteps": [
          "Declaramos las restricciones de dominio: $3x + 4 \\ge 0 \\iff x \\ge -\\frac{4}{3}$ y $\\sqrt{3x + 4} \\ge 0 \\implies x - 2 \\ge 0 \\iff x \\ge 2$.",
          "Elevamos al cuadrado usando implicación simple (paso no reversible): $\\sqrt{3x + 4} = x - 2 \\implies 3x + 4 = (x - 2)^2 \\iff 3x + 4 = x^2 - 4x + 4$.",
          "Reordenamos y factorizamos con equivalencias: $x^2 - 7x = 0 \\iff x(x - 7) = 0 \\iff x = 0 \\lor x = 7$.",
          "Comprobamos en la ecuación original: $x = 0$ es extraña ($\\because \\sqrt{4} = 2 \\neq -2$), mientras que $x = 7$ cumple ($\\because \\sqrt{25} = 5 = 7 - 2$) $\\implies \\therefore\\; x = 7 \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "not-conectores-deductivos": [
            "Declara primero la restricción de no negatividad del miembro derecho: $\\sqrt{3x + 4} \\ge 0 \\implies x - 2 \\ge 0 \\iff x \\ge 2$.",
            "Eleva al cuadrado con implicación simple ($\\implies$): $3x + 4 = x^2 - 4x + 4 \\iff x^2 - 7x = 0$.",
            "Factoriza $x(x - 7) = 0$ y descarta la raíz extraña que incumple $x \\ge 2$ antes de concluir con $\\therefore$."
          ],
          "not-protocolo-respuesta": [
            "Bloque 1 (Dominio): anota $x \\ge 2$ antes de transformar la ecuación.",
            "Bloque 2 (Desarrollo): $\\sqrt{3x + 4} = x - 2 \\implies 3x + 4 = x^2 - 4x + 4 \\iff x(x - 7) = 0$.",
            "Bloque 3 y 4 (Comprobación y cierre): verifica $x = 7$ y descarta $x = 0$ ($\\because 2 \\neq -2$) $\\implies \\therefore\\; x = 7 \\;\\blacksquare$"
          ]
        }
      },
      {
        "id": "not-1-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "not-conjuntos-intervalos",
        "statement": "Al expresar formalmente el dominio real de la función $$h(x) := \\frac{\\sqrt{2x - 6}}{x - 5}$$ en notación de intervalos se obtiene $\\operatorname{Dom}(h) = [a, b) \\cup (b, +\\infty)$. Determina el valor exacto de $a + b$.",
        "answer": "8",
        "alternatives": [
          "8",
          "a + b = 8"
        ],
        "placeholder": "Valor exacto de a + b...",
        "whyCorrect": "Las condiciones simultáneas son $2x - 6 \\ge 0 \\iff x \\ge 3$ y $x - 5 \\neq 0 \\iff x \\neq 5$. Así $\\operatorname{Dom}(h) = [3, 5) \\cup (5, +\\infty)$, de modo que $a = 3$, $b = 5$ y $a + b = 8$.",
        "reviewTip": "Reúne todas las restricciones (radicandos pares $\\ge 0$ y denominadores $\\neq 0$) antes de traducir el dominio a intervalos.",
        "hints": [
          "Exige que el radicando sea no negativo: $2x - 6 \\ge 0 \\iff x \\ge 3$.",
          "Exige que el denominador no sea cero: $x - 5 \\neq 0 \\iff x \\neq 5$.",
          "Escribe $\\operatorname{Dom}(h) = [3, 5) \\cup (5, +\\infty)$ para identificar $a = 3$ y $b = 5$, y suma $a + b$."
        ],
        "solutionSteps": [
          "Declaramos las condiciones de existencia en $\\mathbb{R}$: $x \\in \\operatorname{Dom}(h) \\iff (2x - 6 \\ge 0 \\land x - 5 \\neq 0)$.",
          "Resolvemos cada restricción por equivalencias: $2x - 6 \\ge 0 \\iff x \\ge 3$ y $x - 5 \\neq 0 \\iff x \\neq 5$.",
          "Traducimos a conjuntos e intervalos: $\\operatorname{Dom}(h) = \\{x \\in \\mathbb{R} \\mid x \\ge 3 \\land x \\neq 5\\} = [3, 5) \\cup (5, +\\infty)$ ($\\because 3$ se incluye y $5$ se excluye).",
          "Identificamos $a = 3$ y $b = 5 \\implies a + b = 3 + 5 = 8 \\implies \\therefore\\; a + b = 8 \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "not-conjuntos-intervalos": [
            "Exige que el radicando sea no negativo: $2x - 6 \\ge 0 \\iff x \\ge 3$.",
            "Exige que el denominador no sea cero: $x - 5 \\neq 0 \\iff x \\neq 5$.",
            "Escribe $\\operatorname{Dom}(h) = [3, 5) \\cup (5, +\\infty)$ para identificar $a = 3$ y $b = 5$, y suma $a + b$."
          ],
          "not-protocolo-respuesta": [
            "Anota primero el conjunto universo $\\mathbb{R}$ y las dos restricciones: radicando $\\ge 0$ y denominador $\\neq 0$.",
            "Resuelve $x \\ge 3$ (extremo cerrado $a = 3$) y excluye el punto aislado $b = 5$ con paréntesis abiertos.",
            "Calcula $a + b = 3 + 5$ y concluye formalmente con $\\therefore$."
          ]
        }
      }
    ],
    "quiz": [
      {
        "methodId": "not-cadenas-igualdad",
        "question": "¿Cuál es la forma matemáticamente correcta de redactar la resolución de la ecuación $2x + 4 = 10$ sin cometer el error de encadenar signos $=$ falsos?",
        "options": [
          "$2x + 4 = 10 \\iff 2x = 6 \\iff x = 3 \\;\\therefore\\; x = 3$",
          "$2x + 4 = 10 = 2x = 6 = x = 3$",
          "$2x + 4 = 10 \\to 2x = 6 \\to x = 3$",
          "$2x + 4 = 10 \\approx 2x = 6 \\approx x = 3$"
        ],
        "correctIndex": 0,
        "explanation": "Las ecuaciones se enlazan con equivalencias ($\\iff$) y se cierran con $\\therefore$. Encadenar $=$ es falso ($10 \\neq 6$), $\\to$ es para funciones/límites y $\\approx$ es para aproximaciones."
      },
      {
        "methodId": "not-conectores-deductivos",
        "question": "¿Qué significado formal tiene el símbolo $\\therefore$ (los tres puntitos con vértice hacia arriba) y en qué se diferencia de $\\because$?",
        "options": [
          "$\\therefore$ significa «porque» y $\\because$ significa «por lo tanto».",
          "$\\therefore$ introduce la conclusión («por lo tanto») y $\\because$ introduce la justificación («porque / puesto que»).",
          "Ambos significan «aproximadamente igual» en cálculos con calculadora.",
          "$\\therefore$ indica que un límite existe y $\\because$ indica que la función no tiene derivada."
        ],
        "correctIndex": 1,
        "explanation": "En lógica y redacción matemática universal, $\\therefore$ se lee «por lo tanto» (conclusión) y $\\because$ se lee «porque / puesto que» (justificación de un paso)."
      },
      {
        "methodId": "not-conectores-deductivos",
        "question": "¿Por qué al pasar de $x = 3$ a $x^2 = 9$ debe escribirse $\\implies$ y NO $\\iff$?",
        "options": [
          "Porque $\\implies$ se usa solo con números enteros y $\\iff$ solo con fracciones.",
          "Porque el símbolo $\\iff$ está reservado exclusivamente para derivadas e integrales.",
          "Porque la vuelta es falsa: $x^2 = 9$ también se cumple con $x = -3$, así que elevar al cuadrado no es reversible en $\\mathbb{R}$.",
          "Porque elevar al cuadrado siempre produce una aproximación decimal ($\\approx$)."
        ],
        "correctIndex": 2,
        "explanation": "$x = 3 \\implies x^2 = 9$ es verdadero, pero $x^2 = 9 \\implies x = 3$ es falso (contraejemplo: $x = -3$). Como falla el regreso, solo aplica $\\implies$."
      },
      {
        "methodId": "not-conjuntos-intervalos",
        "question": "¿Cómo se traduce a notación formal de conjuntos e intervalos la condición «todos los números reales mayores o iguales que $-2$ y estrictamente menores que $5$»?",
        "options": [
          "$\\{x \\in \\mathbb{N} \\mid -2 < x \\le 5\\} = (-2, 5]$",
          "$\\{x \\in \\mathbb{Z} \\mid -2 \\le x < 5\\} = [-2, 5]$",
          "$\\{x \\in \\mathbb{R} \\mid -2 < x < 5\\} = (-2, 5)$",
          "$\\{x \\in \\mathbb{R} \\mid -2 \\le x < 5\\} = [-2, 5)$"
        ],
        "correctIndex": 3,
        "explanation": "El universo es $\\mathbb{R}$; «mayor o igual que $-2$» se escribe $-2 \\le x$ (corchete cerrado $[$) y «estrictamente menor que $5$» se escribe $x < 5$ (paréntesis abierto $)$): $[-2, 5)$."
      },
      {
        "methodId": "not-calculo-formal",
        "question": "¿Cuál de las siguientes redacciones de Cálculo respeta el uso correcto de $\\to$, $\\implies$, $=$ y la constante de integración?",
        "options": [
          "$f(x) = x^2 = 2x$ y $\\int 2x\\,dx = x^2$",
          "$\\lim_{x \\implies 2} (x + 1) = 3$ y $f(x) \\to f'(x)$",
          "$\\lim_{x \\to 2} (x + 1) = 3$, $f(x) = x^2 \\implies f'(x) = 2x$ y $\\int 2x\\,dx = x^2 + C \\;(C \\in \\mathbb{R})$",
          "$\\lim_{x \\to 2} (x + 1) \\approx 3$ y $\\int 2x = x^2 + C$"
        ],
        "correctIndex": 2,
        "explanation": "Los límites usan $\\to$ con igualdad exacta ($=$), la derivada se separa de la función mediante $\\implies$ y toda integral indefinida lleva el diferencial $dx$ más la constante $+C$ ($C \\in \\mathbb{R}$)."
      }
    ]
  });
})(window.MatInteractiva);
