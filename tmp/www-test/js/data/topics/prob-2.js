/* ==========================================================================
   MATETIC - Tema Autónomo: Probabilidad y Estadística — Probabilidad, Eventos Independientes, Probabilidad Condicional y Teorema de Bayes
   Archivo: js/data/topics/prob-2.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('probabilidad', {
    "id": "prob-2",
    "title": "Probabilidad, Eventos Independientes, Probabilidad Condicional y Teorema de Bayes",
    "summary": "Axiomas de Kolmogórov, regla de Laplace, adición y complemento, independencia vs. exclusión mutua, probabilidad condicional, ley de probabilidad total y Teorema de Bayes.",
    "graphPreset": "0.9*x / (0.9*x + 0.05*(1 - x))",
    "interactiveGraph": {
      "mode": "general",
      "title": "Curva Posterior de Bayes y Probabilidad de Complemento",
      "description": "Explora cómo la probabilidad posterior $P(E \\mid +)$ según el Teorema de Bayes depende drásticamente de la prevalencia previa $p = x \\in [0, 1]$.",
      "fnExpr": "0.9*x / (0.9*x + 0.05*(1 - x))",
      "initialX0": 0.1,
      "presets": [
        {
          "label": "Curva de Bayes $P(E \\mid +)$",
          "expr": "0.9*x / (0.9*x + 0.05*(1 - x))",
          "x0": 0.1
        },
        {
          "label": "Complemento $1 - p$",
          "expr": "1 - x",
          "x0": 0.3
        },
        {
          "label": "Al menos 1 éxito en 3: $1 - (1-p)^3$",
          "expr": "1 - (1 - x)^3",
          "x0": 0.25
        }
      ]
    },
    "theory": {
      "intro": [
        "La **teoría de la probabilidad** cuantifica matemáticamente la incertidumbre asignando a cada evento $A$ de un espacio muestral $\\Omega$ un número $P(A) \\in [0, 1]$ gobernado por los axiomas de Kolmogórov.",
        "Cuando recibimos información parcial (sabemos que ocurrió un evento $B$), el espacio muestral se restringe y actualizamos nuestras probabilidades mediante la **probabilidad condicional** $P(A \\mid B)$ y el **Teorema de Bayes**, pilar moderno del diagnóstico médico, la estadística inferencial y el aprendizaje automático."
      ],
      "prerequisites": [
        "Operaciones con fracciones, decimales y porcentajes.",
        "Teoría básica de conjuntos: unión ($A \\cup B$), intersección ($A \\cap B$) y complemento ($A^c$).",
        "Principio multiplicativo y conteo combinatorio básico."
      ],
      "detailedExplanation": [
        "Según los **axiomas de Kolmogórov**, $0 \\le P(A) \\le 1$, $P(\\Omega) = 1$, y para eventos mutuamente excluyentes ($A \\cap B = \\varnothing$), $P(A \\cup B) = P(A) + P(B)$. De ellos se deducen la **regla del complemento** $P(A^c) = 1 - P(A)$ y la **regla general de la adición** $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$, que evita contar dos veces el traslape.",
        "La **probabilidad condicional** de $A$ dado $B$ (con $P(B) > 0$) se define como $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$, lo que genera la **regla de la multiplicación**: $P(A \\cap B) = P(B)\\,P(A \\mid B)$. Dos eventos son **independientes** si conocer uno no altera la probabilidad del otro: $P(A \\mid B) = P(A)$, equivalente a la prueba simétrica $P(A \\cap B) = P(A) \\cdot P(B)$.",
        "Si $B_1, B_2, \\dots, B_k$ forman una partición del espacio muestral, la **Ley de Probabilidad Total** descompone cualquier evento $A$ en sus ramas: $P(A) = \\sum_{i=1}^{k} P(B_i)\\,P(A \\mid B_i)$. Combinando esta ley con la definición condicional nace el **Teorema de Bayes**, que permite invertir la dirección de la condición: $P(B_j \\mid A) = \\frac{P(B_j)\\,P(A \\mid B_j)}{\\sum_i P(B_i)\\,P(A \\mid B_i)}$."
      ],
      "simpleIntro": "La probabilidad mide qué tan creíble es que ocurra un suceso entre $0$ (imposible) y $1$ (seguro). Cuando te revelan una pista nueva ($B$), recortas tu universo solo a los casos donde ocurrió $B$ (probabilidad condicional), y el Teorema de Bayes te permite darle la vuelta a una condición para encontrar qué causa explica mejor un resultado observado.",
      "simplePrereqs": "Necesitas operar fracciones y porcentajes con soltura y entender unión, intersección y complemento en diagramas de Venn.",
      "detailedSimple": [
        "Para sumar probabilidades de \"A o B\", suma ambas y resta la intersección para no cobrarla doble; y para \"al menos uno\", casi siempre es mucho más rápido calcular $1$ menos la probabilidad de \"ninguno\".",
        "Independencia NO significa incompatibilidad: dos eventos independientes sí pueden ocurrir juntos, solo que uno no influye en el otro, por lo que sus probabilidades se multiplican directo.",
        "En el Teorema de Bayes dibuja un árbol de causas hacia efectos: arriba pones el camino de la causa que te preguntan, y abajo la suma de TODOS los caminos que terminan en el mismo resultado."
      ],
      "concepts": [
        {
          "title": "Regla de Laplace y Regla del Complemento",
          "body": "En espacios equiprobables, $P(A) = \\frac{|A|}{|\\Omega|}$. Además $P(A^c) = 1 - P(A)$, clave para calcular probabilidades de \"al menos uno\".",
          "simple": "Cuando todos los resultados son igual de probables, divides casos a favor entre casos totales; y si contar lo que quieres es largo, cuenta lo contrario y réstalo de $1$."
        },
        {
          "title": "Independencia vs. Exclusión Mutua",
          "body": "Mutuamente excluyentes: $P(A \\cap B) = 0$ (no pueden ocurrir a la vez). Independientes: $P(A \\cap B) = P(A)P(B)$. Dos eventos con probabilidad positiva que son excluyentes NUNCA son independientes.",
          "simple": "Excluyentes significa \"si pasa uno, el otro es imposible\" (dependencia máxima); independientes significa \"que pase uno no cambia en nada la chance del otro\"."
        },
        {
          "title": "Probabilidad Condicional $P(A \\mid B)$",
          "body": "Mide la proporción de casos en los que ocurre $A$ restringiéndonos únicamente al subuniverso donde ya ocurrió $B$: $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$.",
          "simple": "La barra vertical $|$ se lee \"sabiendo que ya pasó\": el evento de la derecha ($B$) pasa a ser tu nuevo denominador total."
        },
        {
          "title": "Teorema de Bayes (Inversión de Causa y Efecto)",
          "body": "Actualiza una probabilidad previa $P(H)$ al observar evidencia $E$: $P(H \\mid E) = \\frac{P(H)P(E \\mid H)}{P(E)}$.",
          "simple": "Si sabes con qué frecuencia una enfermedad da test positivo ($P(+ \\mid E)$), Bayes te dice lo que realmente importa al paciente: dado que dio positivo, qué tan probable es estar enfermo ($P(E \\mid +)$)."
        }
      ],
      "formulas": [
        {
          "label": "Regla de la Adición y Regla del Complemento",
          "expr": "P(A \\cup B) = P(A) + P(B) - P(A \\cap B) \\quad ; \\quad P(A^c) = 1 - P(A)",
          "note": "Si $A$ y $B$ son mutuamente excluyentes ($A \\cap B = \\varnothing$), entonces $P(A \\cap B) = 0$.",
          "simple": "Sumas $A$ y $B$ y descuentas el cruce para no contarlo dos veces."
        },
        {
          "label": "Probabilidad Condicional y Regla de Multiplicación",
          "expr": "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} \\; (P(B) > 0) \\quad ; \\quad P(A \\cap B) = P(B)\\,P(A \\mid B)",
          "note": "Si $A$ y $B$ son independientes, se simplifica a $P(A \\cap B) = P(A) \\cdot P(B)$.",
          "simple": "El denominador de $P(A \\mid B)$ es SIEMPRE la probabilidad de lo que está después de la barra vertical."
        },
        {
          "label": "Ley de Probabilidad Total y Teorema de Bayes",
          "expr": "P(A) = \\sum_{i=1}^{k} P(B_i)P(A \\mid B_i) \\quad ; \\quad P(B_j \\mid A) = \\frac{P(B_j)\\,P(A \\mid B_j)}{\\sum_{i=1}^{k} P(B_i)\\,P(A \\mid B_i)}",
          "note": "Requiere que $B_1, \\dots, B_k$ sean disjuntos dos a dos y cubran todo $\\Omega$ ($\\sum P(B_i) = 1$).",
          "simple": "En Bayes: numerador = rama favorable, denominador = suma de todas las ramas que llevan a la evidencia observada $A$."
        }
      ],
      "theorems": [
        {
          "badge": "Teorema Fundamental de Inferencia",
          "title": "Demostración del Teorema de Bayes",
          "hypothesis": "Sea $\\{B_1, \\dots, B_k\\}$ una partición de $\\Omega$ con $P(B_i) > 0$ y sea $A$ un evento con $P(A) > 0$.",
          "statement": "Para cada $j \\in \\{1, \\dots, k\\}$ se cumple $P(B_j \\mid A) = \\frac{P(B_j)P(A \\mid B_j)}{\\sum_{i=1}^{k} P(B_i)P(A \\mid B_i)}$.",
          "proofSteps": [
            "Por definición de probabilidad condicional, $P(B_j \\mid A) = \\frac{P(B_j \\cap A)}{P(A)}$.",
            "Por simetría de la intersección, $P(B_j \\cap A) = P(A \\cap B_j) = P(B_j)\\,P(A \\mid B_j)$.",
            "Como $\\{B_1, \\dots, B_k\\}$ particiona $\\Omega$, el evento $A$ se descompone en la unión disjunta $A = \\bigcup_{i=1}^{k} (A \\cap B_i)$, por lo que $P(A) = \\sum_{i=1}^{k} P(B_i)P(A \\mid B_i)$.",
            "Sustituyendo numerador y denominador resulta exactamente $P(B_j \\mid A) = \\frac{P(B_j)P(A \\mid B_j)}{\\sum_{i=1}^{k} P(B_i)P(A \\mid B_i)}$. $\\blacksquare$"
          ],
          "simple": "El Teorema de Bayes sale en dos líneas igualando las dos maneras de escribir la misma intersección $P(A \\cap B_j)$ y partiendo el denominador $P(A)$ en todos sus caminos posibles."
        },
        {
          "badge": "Teorema de Incompatibilidad vs. Independencia",
          "title": "Eventos Mutuamente Excluyentes con Probabilidad Positiva No Son Independientes",
          "hypothesis": "Sean $A$ y $B$ dos eventos tales que $P(A) > 0$, $P(B) > 0$ y $A \\cap B = \\varnothing$.",
          "statement": "$A$ y $B$ son necesariamente dependientes (no independientes).",
          "proofSteps": [
            "Como $A$ y $B$ son mutuamente excluyentes, $A \\cap B = \\varnothing$, lo cual implica $P(A \\cap B) = 0$.",
            "Por hipótesis, $P(A) > 0$ y $P(B) > 0$, por lo que el producto $P(A) \\cdot P(B) > 0$.",
            "Por tanto $P(A \\cap B) = 0 \\neq P(A) \\cdot P(B)$.",
            "De hecho, $P(A \\mid B) = \\frac{0}{P(B)} = 0 \\neq P(A)$, demostrando que la ocurrencia de $B$ impide por completo a $A$. $\\blacksquare$"
          ],
          "simple": "Si dos sucesos no pueden pasar juntos, saber que pasó $B$ desploma instantáneamente la probabilidad de $A$ a cero; ¡eso es dependencia total!"
        }
      ]
    },
    "methods": [
      {
        "id": "regla-laplace-complemento",
        "badge": "Forma 1 · Laplace y Regla del Complemento",
        "title": "Conteo equiprobable y truco de \"al menos uno\" ($1 - P(\\text{ninguno})$)",
        "when": "En lanzamientos de dados, monedas, cartas o sorteos justos, especialmente cuando aparece la frase \"al menos uno\".",
        "idea": "Cuenta casos favorables y totales (con combinatoria si hace falta), y ante frases como \"al menos un éxito\" calcula $1 - P(\\text{cero éxitos})$.",
        "simple": "En vez de sumar $1, 2, 3, \\dots$ éxitos por separado, calcula solo la probabilidad de fallar en TODOS y réstala de $1$.",
        "steps": [
          "Verifica si los resultados elementales son equiprobables y calcula $|\\Omega|$.",
          "Si el evento es \"al menos uno\", formula el complemento exacto: \"ninguno\".",
          "Evalúa $P(A) = \\frac{|A|}{|\\Omega|}$ o $P(A) = 1 - P(A^c)$ y simplifica."
        ],
        "miniExample": "Al lanzar $2$ dados, probabilidad de suma distinta de $7$: $1 - \\frac{6}{36} = \\frac{5}{6}$.",
        "moreExamples": [
          {
            "title": "Probabilidad de \"al menos un seis\" en 3 dados",
            "problem": "Se lanzan $3$ dados justos. ¿Cuál es la probabilidad de obtener al menos un $6$?",
            "steps": [
              "Define el complemento $A^c$: no obtener ningún $6$ en los $3$ dados.",
              "En cada dado la probabilidad de no sacar $6$ es $\\frac{5}{6}$, así que $P(A^c) = \\left(\\frac{5}{6}\\right)^3 = \\frac{125}{216}$.",
              "Resta de $1$: $P(A) = 1 - \\frac{125}{216} = \\frac{91}{216} \\approx 0.4213$."
            ],
            "result": "$\\frac{91}{216}$"
          },
          {
            "title": "Conteo con combinaciones en una urna",
            "problem": "Una caja tiene $5$ bolas blancas y $3$ negras. Se sacan $2$ al azar sin reposición. Halla la probabilidad de que ambas sean blancas.",
            "steps": [
              "Total de parejas posibles: $\\binom{8}{2} = \\frac{8 \\cdot 7}{2} = 28$.",
              "Parejas favorables (ambas blancas): $\\binom{5}{2} = \\frac{5 \\cdot 4}{2} = 10$.",
              "Divide: $P = \\frac{10}{28} = \\frac{5}{14}$."
            ],
            "result": "$\\frac{5}{14}$"
          }
        ],
        "tags": ["probabilidad", "laplace", "complemento"]
      },
      {
        "id": "regla-adicion-venn",
        "badge": "Forma 2 · Regla de Adición y Diagramas de Venn",
        "title": "Unión $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ y regiones disjuntas",
        "when": "Cuando el enunciado pregunta por \"A o B\", \"solo A\", \"ninguno de los dos\" o entrega traslapes entre grupos.",
        "idea": "Dibuja dos círculos de Venn empezando SIEMPRE por llenar el centro ($A \\cap B$) y luego restando para obtener las regiones exclusivas.",
        "simple": "Rellena el centro del diagrama de Venn primero; después las dos medias lunas salen restando el centro, y lo de afuera es lo que falta para llegar a $1$.",
        "steps": [
          "Identifica $P(A)$, $P(B)$ y $P(A \\cap B)$ (o despeja el dato faltante de la regla de adición).",
          "Si piden \"solo $A$\", calcula $P(A) - P(A \\cap B)$; si piden \"ninguno\", calcula $1 - P(A \\cup B)$.",
          "Verifica que todas las regiones disjuntas del diagrama sumen exactamente $1$ ($100\\%$)."
        ],
        "miniExample": "$P(A) = 0.6$, $P(B) = 0.5$, $P(A \\cap B) = 0.2 \\implies P(A \\cup B) = 0.9$ y $P(\\text{ninguno}) = 0.1$.",
        "moreExamples": [
          {
            "title": "Carta roja o rey en baraja estándar de 52 cartas",
            "problem": "Al extraer una carta de $52$, calcula la probabilidad de que sea roja ($R$) o rey ($K$).",
            "steps": [
              "Hay $26$ cartas rojas ($P(R) = \\frac{26}{52}$), $4$ reyes ($P(K) = \\frac{4}{52}$) y $2$ reyes rojos ($P(R \\cap K) = \\frac{2}{52}$).",
              "Aplica adición: $P(R \\cup K) = \\frac{26 + 4 - 2}{52} = \\frac{28}{52}$.",
              "Simplifica dividiendo por $4$: $\\frac{7}{13}$."
            ],
            "result": "$\\frac{7}{13}$"
          },
          {
            "title": "Despejar la intersección conociendo la unión",
            "problem": "En un grupo, el $70\\%$ aprueba Cálculo, el $60\\%$ Álgebra y el $10\\%$ reprueba ambas. ¿Qué porcentaje aprueba ambas?",
            "steps": [
              "Si el $10\\%$ reprueba ambas, entonces $P(C \\cup A) = 1 - 0.10 = 0.90$.",
              "Sustituye en $P(C \\cup A) = P(C) + P(A) - P(C \\cap A)$: $0.90 = 0.70 + 0.60 - P(C \\cap A)$.",
              "Despeja $P(C \\cap A) = 1.30 - 0.90 = 0.40$ ($40\\%$)."
            ],
            "result": "$40\\%$ ($0.40$)"
          }
        ],
        "tags": ["probabilidad", "venn", "adicion"]
      },
      {
        "id": "multiplicacion-independencia",
        "badge": "Forma 3 · Multiplicación e Independencia",
        "title": "Eventos sucesivos con/sin reemplazo y prueba $P(A \\cap B) = P(A)P(B)$",
        "when": "Para eventos que ocurren en secuencia (\"A y luego B\"), sistemas en serie/paralelo o verificar independencia estadística.",
        "idea": "Multiplica las probabilidades paso a paso actualizando el denominador si NO hay reemplazo; si son independientes, las probabilidades no cambian.",
        "simple": "Con reemplazo el pozo queda igual (independientes: multiplicas directo); sin reemplazo el pozo pierde un elemento tras cada extracción (dependientes: actualizas la fracción).",
        "steps": [
          "Determina si los eventos son independientes (con reposición, ensayos separados) o dependientes (sin reposición).",
          "Aplica $P(A \\cap B) = P(A) \\cdot P(B)$ si son independientes, o $P(A) \\cdot P(B \\mid A)$ si dependen.",
          "Para verificar independencia a partir de datos, compara numéricamente $P(A \\cap B)$ contra $P(A)\\cdot P(B)$."
        ],
        "miniExample": "Sacar $2$ ases seguidos de $52$ cartas sin reposición: $\\frac{4}{52} \\cdot \\frac{3}{51} = \\frac{1}{221}$.",
        "moreExamples": [
          {
            "title": "Confiabilidad de un sistema en serie y en paralelo",
            "problem": "Dos sensores independientes funcionan con probabilidades $0.9$ y $0.8$. Halla la probabilidad de que funcionen ambos (serie) y de que funcione al menos uno (paralelo).",
            "steps": [
              "Ambos funcionan (serie): $P(S_1 \\cap S_2) = 0.9 \\times 0.8 = 0.72$.",
              "Ambos fallan: $P(S_1^c \\cap S_2^c) = 0.1 \\times 0.2 = 0.02$.",
              "Al menos uno funciona (paralelo): $1 - 0.02 = 0.98$."
            ],
            "result": "Serie: $0.72$; Paralelo: $0.98$"
          },
          {
            "title": "Prueba de independencia en un dado",
            "problem": "Al lanzar un dado justo, $A = \\{2, 4, 6\\}$ (par) y $B = \\{1, 2\\}$. ¿Son independientes?",
            "steps": [
              "Calcula $P(A) = \\frac{3}{6} = \\frac{1}{2}$ y $P(B) = \\frac{2}{6} = \\frac{1}{3}$.",
              "La intersección es $A \\cap B = \\{2\\}$, luego $P(A \\cap B) = \\frac{1}{6}$.",
              "Compara: $P(A)\\cdot P(B) = \\frac{1}{2} \\cdot \\frac{1}{3} = \\frac{1}{6} = P(A \\cap B) \\implies$ sí son independientes."
            ],
            "result": "Sí son independientes"
          }
        ],
        "tags": ["probabilidad", "independencia", "multiplicacion"]
      },
      {
        "id": "probabilidad-condicional-tablas",
        "badge": "Forma 4 · Probabilidad Condicional y Tablas",
        "title": "Recortar el espacio muestral en tablas de contingencia",
        "when": "Cuando el problema incluye una tabla de doble entrada o frase \"sabiendo que...\", \"dado que...\", \"entre los que...\".",
        "idea": "Localiza la fila o columna del evento condicionante $B$: ignora el resto de la tabla y divide la celda $A \\cap B$ entre el total de $B$.",
        "simple": "Tapa con tu mano toda la tabla excepto la fila o columna de la condición $B$, y calcula la fracción normal solo dentro de ese pedazo.",
        "steps": [
          "Completa todos los totales marginales de filas, columnas y gran total en la tabla.",
          "Identifica el evento condicionante $B$ (después de \"dado que\" o \"sabiendo que\") para fijar tu nuevo denominador.",
          "Divide la frecuencia (o probabilidad) conjunta $A \\cap B$ entre el total de $B$."
        ],
        "miniExample": "Si de $40$ estudiantes que tomaron taller aprobaron $32$, entonces $P(\\text{Aprobó} \\mid \\text{Taller}) = \\frac{32}{40} = 0.8$.",
        "moreExamples": [
          {
            "title": "Probabilidad condicional con dos dados",
            "problem": "Se lanzan $2$ dados justos. Sabiendo que la suma fue $7$, ¿cuál es la probabilidad de que el primer dado haya salido $4$?",
            "steps": [
              "Restringe el universo a los casos con suma $7$: $\\{(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)\\}$ ($6$ casos).",
              "Dentro de esos $6$ casos, solo uno tiene primer dado igual a $4$: $(4, 3)$.",
              "Por tanto $P(D_1 = 4 \\mid S = 7) = \\frac{1}{6}$."
            ],
            "result": "$\\frac{1}{6}$"
          },
          {
            "title": "Distinguir $P(A \\mid B)$ de $P(B \\mid A)$",
            "problem": "Si $P(A) = 0.5$, $P(B) = 0.25$ y $P(A \\cap B) = 0.10$, calcula $P(A \\mid B)$ y $P(B \\mid A)$.",
            "steps": [
              "$P(A \\mid B) = \\frac{0.10}{0.25} = 0.40$.",
              "$P(B \\mid A) = \\frac{0.10}{0.50} = 0.20$.",
              "Observa que invertir el orden cambia el denominador y produce resultados muy distintos ($0.40 \\neq 0.20$)."
            ],
            "result": "$P(A \\mid B) = 0.40$, $P(B \\mid A) = 0.20$"
          }
        ],
        "tags": ["probabilidad", "condicional", "tablas"]
      },
      {
        "id": "probabilidad-total-bayes",
        "badge": "Forma 5 · Árboles, Probabilidad Total y Bayes",
        "title": "Diagrama de árbol en dos etapas e inversión bayesiana",
        "when": "En problemas de control de calidad por fábricas/máquinas, pruebas médicas (sensibilidad/falsos positivos) o urnas elegidas al azar.",
        "idea": "Dibuja el árbol desde las causas ($B_i$) hacia el resultado observado ($A$). Multiplica a lo largo de cada rama; suma las ramas que acaban en $A$ para $P(A)$, y divide la rama pedida entre $P(A)$ para Bayes.",
        "simple": "En el árbol, a lo largo de una rama SIEMPRE multiplicas, y entre ramas distintas que dan el mismo final SIEMPRE sumas. Bayes es simplemente: mi rama favorable dividida entre la suma total.",
        "steps": [
          "Dibuja la primera etapa con las probabilidades previas $P(B_i)$ (deben sumar $1$).",
          "Dibuja la segunda etapa con las condicionales $P(A \\mid B_i)$ y calcula el producto de cada camino $P(B_i)P(A \\mid B_i)$.",
          "Suma todos los caminos que terminan en $A$ para hallar $P(A)$, y divide el camino de $B_j$ entre $P(A)$ para $P(B_j \\mid A)$."
        ],
        "miniExample": "Urna 1 ($P=0.5$, $80\\%$ rojas) y Urna 2 ($P=0.5$, $20\\%$ rojas): $P(R) = 0.4 + 0.1 = 0.5$; $P(U_1 \\mid R) = \\frac{0.4}{0.5} = 0.8$.",
        "moreExamples": [
          {
            "title": "Paradoja de los falsos positivos en enfermedad rara",
            "problem": "Una enfermedad afecta al $1\\%$ de la población. Una prueba tiene $90\\%$ de sensibilidad ($P(+ \\mid E) = 0.9$) y $5\\%$ de falsos positivos ($P(+ \\mid E^c) = 0.05$). Halla $P(E \\mid +)$.",
            "steps": [
              "Rama enfermo y positivo: $0.01 \\times 0.90 = 0.0090$.",
              "Rama sano y positivo: $0.99 \\times 0.05 = 0.0495$. Total $P(+) = 0.0585$.",
              "Bayes: $P(E \\mid +) = \\frac{0.0090}{0.0585} = \\frac{90}{585} = \\frac{2}{13} \\approx 15.38\\%$."
            ],
            "result": "$\\frac{2}{13} \\approx 15.38\\%$"
          },
          {
            "title": "Bayes con tres proveedores",
            "problem": "Tres proveedores entregan $50\\%, 30\\%, 20\\%$ de piezas con tasas de falla $2\\%, 4\\%, 5\\%$. Calcula $P(\\text{falla})$ y $P(\\text{Prov 3} \\mid \\text{falla})$.",
            "steps": [
              "Ramas de falla: $0.50(0.02)=0.010$, $0.30(0.04)=0.012$, $0.20(0.05)=0.010$.",
              "Probabilidad total de falla: $P(F) = 0.010 + 0.012 + 0.010 = 0.032$.",
              "Bayes: $P(P_3 \\mid F) = \\frac{0.010}{0.032} = \\frac{5}{16} = 0.3125$."
            ],
            "result": "$P(F) = 0.032$, $P(P_3 \\mid F) = \\frac{5}{16}$"
          }
        ],
        "tags": ["probabilidad", "bayes", "probabilidad-total", "arbol"]
      }
    ],
    "examples": [
      {
        "title": "Regla de adición con dado y complemento en tres monedas",
        "problem": "a) Al lanzar un dado justo de $6$ caras, calcula la probabilidad de obtener un número par ($A$) o mayor que $3$ ($B$). b) Al lanzar $3$ monedas justas, calcula la probabilidad de obtener al menos una cara.",
        "methodId": "regla-adicion-venn",
        "finalAnswer": "a) $\\frac{2}{3}$; b) $\\frac{7}{8}$",
        "steps": [
          {
            "title": "Listar los eventos $A$, $B$ y su intersección $A \\cap B$",
            "math": "A = \\{2, 4, 6\\}, \\quad B = \\{4, 5, 6\\}, \\quad A \\cap B = \\{4, 6\\}",
            "reason": "Los números $4$ y $6$ son simultáneamente pares y mayores que $3$."
          },
          {
            "title": "Aplicar la regla general de la adición para $P(A \\cup B)$",
            "math": "P(A \\cup B) = \\frac{3}{6} + \\frac{3}{6} - \\frac{2}{6} = \\frac{4}{6} = \\frac{2}{3}",
            "reason": "Restamos $\\frac{2}{6}$ para no contar los resultados $4$ y $6$ por duplicado."
          },
          {
            "title": "Formular el evento complementario en las $3$ monedas",
            "math": "E = \\text{\"al menos una cara\"} \\implies E^c = \\text{\"ninguna cara (3 sellos)\"}",
            "reason": "Solo existe $1$ resultado con cero caras de los $2^3 = 8$ resultados posibles."
          },
          {
            "title": "Aplicar la regla del complemento $P(E) = 1 - P(E^c)$",
            "math": "P(E) = 1 - \\left(\\frac{1}{2}\\right)^3 = 1 - \\frac{1}{8} = \\frac{7}{8} = 0.875",
            "reason": "Es mucho más rápido que sumar $P(1\\text{ cara}) + P(2\\text{ caras}) + P(3\\text{ caras})$."
          }
        ],
        "simple": "En el dado, pares ($3$) más mayores que tres ($3$) menos repetidos ($2$) da $4$ de $6$ ($\\frac{2}{3}$). En $3$ monedas, la única forma de no sacar ninguna cara es sacar $3$ sellos ($\\frac{1}{8}$), así que al menos una cara es $1 - \\frac{1}{8} = \\frac{7}{8}$.",
        "alternativeMethods": [
          {
            "methodId": "regla-laplace-complemento",
            "badge": "Método 2 · Conteo directo del conjunto unión",
            "title": "Listar $A \\cup B = \\{2, 4, 5, 6\\}$ sin repetir elementos",
            "when": "Ideal cuando el espacio muestral es pequeño y finito.",
            "steps": [
              "Reúne todos los elementos que cumplen al menos una condición: $\\{2, 4, 5, 6\\}$.",
              "Cuenta los elementos distintos: $|A \\cup B| = 4$.",
              "Divide entre $|\\Omega| = 6$: $\\frac{4}{6} = \\frac{2}{3}$."
            ],
            "result": "$\\frac{2}{3}$",
            "simple": "Anotas los números que sirven ($2, 4, 5, 6$), ves que son $4$ de $6$ y simplificas a $\\frac{2}{3}$."
          },
          {
            "methodId": "multiplicacion-independencia",
            "badge": "Método 3 · Suma explícita de casos en las $3$ monedas",
            "title": "Sumar $P(1\\text{ cara}) + P(2\\text{ caras}) + P(3\\text{ caras})$",
            "when": "Sirve para comprobar que el método del complemento produce el mismo resultado.",
            "steps": [
              "$1$ cara: $\\binom{3}{1}/8 = \\frac{3}{8}$; $2$ caras: $\\binom{3}{2}/8 = \\frac{3}{8}$.",
              "$3$ caras: $\\binom{3}{3}/8 = \\frac{1}{8}$.",
              "Suma total: $\\frac{3 + 3 + 1}{8} = \\frac{7}{8}$."
            ],
            "result": "$\\frac{7}{8}$",
            "simple": "Sumar $3 + 3 + 1$ casos favorables da exactamente los mismos $7$ de $8$."
          }
        ]
      },
      {
        "title": "Extracciones con reemplazo (independientes) vs. sin reemplazo (dependientes)",
        "problem": "Una urna contiene $4$ esferas rojas y $6$ azules ($10$ en total). Se extraen $2$ esferas sucesivamente. Calcula la probabilidad de que ambas sean rojas: a) con reemplazo, y b) sin reemplazo.",
        "methodId": "multiplicacion-independencia",
        "finalAnswer": "a) $\\frac{4}{25} = 0.16$; b) $\\frac{2}{15} \\approx 0.1333$",
        "steps": [
          {
            "title": "Calcular la probabilidad de la primera esfera roja $P(R_1)$",
            "math": "P(R_1) = \\frac{4}{10} = \\frac{2}{5}",
            "reason": "Al inicio hay $4$ rojas entre $10$ esferas."
          },
          {
            "title": "Resolver el inciso a) con reemplazo (eventos independientes)",
            "math": "P(R_1 \\cap R_2) = P(R_1) \\cdot P(R_2) = \\frac{4}{10} \\cdot \\frac{4}{10} = \\frac{16}{100} = \\frac{4}{25} = 0.16",
            "reason": "Al devolver la primera esfera, la composición de la urna queda idéntica para la segunda extracción."
          },
          {
            "title": "Actualizar la urna para el inciso b) sin reemplazo (dependientes)",
            "math": "P(R_2 \\mid R_1) = \\frac{3}{9} = \\frac{1}{3}",
            "reason": "Si la primera fue roja y no se devuelve, quedan $3$ rojas entre $9$ esferas restantes."
          },
          {
            "title": "Aplicar la regla general de la multiplicación en b)",
            "math": "P(R_1 \\cap R_2) = P(R_1) \\cdot P(R_2 \\mid R_1) = \\frac{4}{10} \\cdot \\frac{3}{9} = \\frac{12}{90} = \\frac{2}{15}",
            "reason": "Sin reemplazo la probabilidad baja ($0.1333 < 0.16$) porque sacar una roja reduce las rojas disponibles."
          }
        ],
        "simple": "Si devuelves la esfera, ambos tiros valen $\\frac{4}{10}$ y multiplicas $\\frac{4}{10} \\cdot \\frac{4}{10} = 0.16$. Si NO la devuelves, el segundo tiro solo tiene $3$ rojas de $9$, así que multiplicas $\\frac{4}{10} \\cdot \\frac{3}{9} = \\frac{2}{15}$.",
        "alternativeMethods": [
          {
            "methodId": "regla-laplace-complemento",
            "badge": "Método 2 · Combinaciones simultáneas para sin reemplazo",
            "title": "Calcular $\\frac{\\binom{4}{2}}{\\binom{10}{2}}$ directamente",
            "when": "Equivalente exacto para extracciones sin reposición cuando el orden no importa.",
            "steps": [
              "Número de parejas de $2$ rojas: $\\binom{4}{2} = \\frac{4 \\cdot 3}{2} = 6$.",
              "Número total de parejas de $10$ esferas: $\\binom{10}{2} = \\frac{10 \\cdot 9}{2} = 45$.",
              "Cociente: $\\frac{6}{45} = \\frac{2}{15}$."
            ],
            "result": "$\\frac{2}{15}$",
            "simple": "Divides las $6$ parejas rojas entre las $45$ parejas totales y sale $\\frac{2}{15}$."
          },
          {
            "methodId": "probabilidad-total-bayes",
            "badge": "Método 3 · Árbol completo de las 4 parejas posibles",
            "title": "Verificar que $P(RR) + P(RA) + P(AR) + P(AA) = 1$ sin reemplazo",
            "when": "Comprobación integral para validar que no faltó ninguna rama.",
            "steps": [
              "$P(RR) = \\frac{12}{90}$, $P(RA) = \\frac{4}{10}\\cdot\\frac{6}{9} = \\frac{24}{90}$.",
              "$P(AR) = \\frac{6}{10}\\cdot\\frac{4}{9} = \\frac{24}{90}$, $P(AA) = \\frac{6}{10}\\cdot\\frac{5}{9} = \\frac{30}{90}$.",
              "Suma de verificación: $\\frac{12 + 24 + 24 + 30}{90} = \\frac{90}{90} = 1$."
            ],
            "result": "$P(RR) = \\frac{12}{90} = \\frac{2}{15}$",
            "simple": "Las cuatro ramas del árbol suman exactamente $\\frac{90}{90} = 1$, asegurando que cada fracción es correcta."
          }
        ]
      },
      {
        "title": "Probabilidad condicional y prueba de independencia en una encuesta",
        "problem": "En una encuesta a $100$ estudiantes universitarios, $60$ cursan Física ($F$), $50$ cursan Programación ($P$) y $30$ cursan ambas materias. Calcula $P(P \\mid F)$ y determina matemáticamente si los eventos $F$ y $P$ son independientes.",
        "methodId": "probabilidad-condicional-tablas",
        "finalAnswer": "$P(P \\mid F) = 0.5$; sí son independientes",
        "steps": [
          {
            "title": "Expresar las probabilidades marginales y conjunta",
            "math": "P(F) = \\frac{60}{100} = 0.60, \\quad P(P) = \\frac{50}{100} = 0.50, \\quad P(F \\cap P) = \\frac{30}{100} = 0.30",
            "reason": "El espacio muestral completo tiene $100$ estudiantes equiprobables."
          },
          {
            "title": "Calcular la probabilidad condicional $P(P \\mid F)$",
            "math": "P(P \\mid F) = \\frac{P(P \\cap F)}{P(F)} = \\frac{0.30}{0.60} = \\frac{1}{2} = 0.50",
            "reason": "Entre los $60$ estudiantes de Física, exactamente $30$ también cursan Programación."
          },
          {
            "title": "Comparar $P(P \\mid F)$ con la probabilidad incondicional $P(P)$",
            "math": "P(P \\mid F) = 0.50 = P(P)",
            "reason": "Saber que el estudiante cursa Física NO modifica su probabilidad de cursar Programación."
          },
          {
            "title": "Confirmar mediante la regla del producto $P(F \\cap P) = P(F)\\cdot P(P)$",
            "math": "P(F) \\cdot P(P) = 0.60 \\cdot 0.50 = 0.30 = P(F \\cap P) \\implies \\text{Independientes}",
            "reason": "Ambos criterios equivalentes confirman independencia exacta."
          }
        ],
        "simple": "De los $60$ que llevan Física, justo la mitad ($30$) lleva Programación ($0.50$), que es exactamente la misma mitad que en todo el grupo ($50$ de $100$). Como la proporción no cambia, las dos materias son independientes.",
        "alternativeMethods": [
          {
            "methodId": "probabilidad-condicional-tablas",
            "badge": "Método 2 · Tabla de contingencia $2 \\times 2$",
            "title": "Llenar la tabla completa ($30, 30, 20, 20$)",
            "when": "Te da todas las probabilidades condicionales y marginales de un vistazo.",
            "steps": [
              "Fila Física ($60$): $30$ con Prog y $30$ sin Prog (razón $50\\% / 50\\%$).",
              "Fila No Física ($40$): $20$ con Prog y $20$ sin Prog (razón $50\\% / 50\\%$).",
              "Al ser idénticas las proporciones condicionales en ambas filas, los eventos son independientes."
            ],
            "result": "$P(P \\mid F) = 0.50$, independientes",
            "simple": "Tanto dentro de Física como fuera de Física exactamente el $50\\%$ lleva Programación: eso es independencia perfecta."
          },
          {
            "methodId": "regla-adicion-venn",
            "badge": "Método 3 · Verificar la unión y el complemento",
            "title": "Calcular $P(F \\cup P)$ y comprobar que $F^c$ y $P^c$ también son independientes",
            "when": "Refuerza la consistencia completa del diagrama de Venn.",
            "steps": [
              "$P(F \\cup P) = 0.60 + 0.50 - 0.30 = 0.80$, luego $P(F^c \\cap P^c) = 0.20$.",
              "Calcula $P(F^c)\\cdot P(P^c) = 0.40 \\cdot 0.50 = 0.20$.",
              "Coincide exactamente: si $F$ y $P$ son independientes, sus complementos también lo son."
            ],
            "result": "Independientes ($0.20 = 0.40 \\cdot 0.50$)",
            "simple": "Incluso en los que no llevan ninguna materia ($20\\%$) se cumple exacto $40\\% \\times 50\\% = 20\\%$."
          }
        ]
      },
      {
        "title": "Ley de Probabilidad Total y Teorema de Bayes en control de calidad",
        "problem": "En una planta, la máquina $M_1$ fabrica el $60\\%$ de las piezas con $2\\%$ de defectuosas, y la máquina $M_2$ fabrica el $40\\%$ con $5\\%$ de defectuosas. Si se selecciona una pieza al azar: a) calcula la probabilidad total de que sea defectuosa $P(D)$, y b) dado que resultó defectuosa, calcula la probabilidad $P(M_2 \\mid D)$ de que provenga de $M_2$.",
        "methodId": "probabilidad-total-bayes",
        "finalAnswer": "a) $P(D) = 0.032$ ($3.2\\%$); b) $P(M_2 \\mid D) = \\frac{5}{8} = 0.625$ ($62.5\\%$)",
        "steps": [
          {
            "title": "Registrar probabilidades previas y condicionales del árbol",
            "math": "P(M_1) = 0.60, \\; P(D \\mid M_1) = 0.02 \\quad ; \\quad P(M_2) = 0.40, \\; P(D \\mid M_2) = 0.05",
            "reason": "$M_1$ y $M_2$ forman una partición completa de la producción ($0.60 + 0.40 = 1$)."
          },
          {
            "title": "Calcular las dos ramas conjuntas de pieza defectuosa",
            "math": "P(M_1 \\cap D) = 0.60 \\cdot 0.02 = 0.012 \\quad ; \\quad P(M_2 \\cap D) = 0.40 \\cdot 0.05 = 0.020",
            "reason": "Cada rama multiplica la proporción de producción por su tasa de defecto."
          },
          {
            "title": "Aplicar la Ley de Probabilidad Total para $P(D)$",
            "math": "P(D) = 0.012 + 0.020 = 0.032 \\;(3.2\\%)",
            "reason": "Sumamos todas las formas excluyentes en que una pieza puede salir defectuosa."
          },
          {
            "title": "Aplicar el Teorema de Bayes para $P(M_2 \\mid D)$",
            "math": "P(M_2 \\mid D) = \\frac{P(M_2 \\cap D)}{P(D)} = \\frac{0.020}{0.032} = \\frac{20}{32} = \\frac{5}{8} = 0.625",
            "reason": "Aunque $M_2$ produce menos piezas ($40\\%$), aporta más defectos ($62.5\\%$) debido a su mayor tasa de falla."
          }
        ],
        "simple": "De cada $1000$ piezas, $M_1$ aporta $12$ defectuosas y $M_2$ aporta $20$ defectuosas ($32$ en total, es decir $3.2\\%$). Así que si agarras una defectuosa, la probabilidad de que sea de $M_2$ es $\\frac{20}{32} = \\frac{5}{8} = 62.5\\%$.",
        "alternativeMethods": [
          {
            "methodId": "probabilidad-condicional-tablas",
            "badge": "Método 2 · Frecuencias naturales sobre $1000$ piezas",
            "title": "Convertir porcentajes en una tabla concreta de $1000$ piezas",
            "when": "Elimina decimales pequeños y hace Bayes completamente intuitivo.",
            "steps": [
              "Imagina $1000$ piezas: $600$ de $M_1$ ($2\\%$ de $600 = 12$ defectuosas) y $400$ de $M_2$ ($5\\%$ de $400 = 20$ defectuosas).",
              "Total de piezas defectuosas: $12 + 20 = 32$ de $1000$ ($0.032$).",
              "Entre esas $32$ defectuosas, $20$ son de $M_2$: $\\frac{20}{32} = \\frac{5}{8} = 0.625$."
            ],
            "result": "$P(D) = 0.032$, $P(M_2 \\mid D) = 0.625$",
            "simple": "Pensar en $1000$ piezas reales te ahorra enredarte con decimales: ves directamente $20$ defectuosas de $32$."
          },
          {
            "methodId": "probabilidad-total-bayes",
            "badge": "Método 3 · Razón de momios (Odds de Bayes)",
            "title": "Multiplicar momios previos por razón de verosimilitudes",
            "when": "Muy práctico en inferencia bayesiana rápida.",
            "steps": [
              "Momios previos $M_2 : M_1 = \\frac{0.40}{0.60} = \\frac{2}{3}$.",
              "Razón de tasas de defecto: $\\frac{0.05}{0.02} = \\frac{5}{2}$.",
              "Momios posteriores: $\\frac{2}{3} \\cdot \\frac{5}{2} = \\frac{5}{3}$, lo que equivale a probabilidad $\\frac{5}{5 + 3} = \\frac{5}{8} = 0.625$."
            ],
            "result": "$\\frac{5}{8} = 0.625$",
            "simple": "Los momios pasan de $2:3$ a $5:3$, es decir $5$ partes de $8$ para $M_2$."
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "title": "Confundir $P(A \\mid B)$ con $P(B \\mid A)$ (falacia de la condicional transpuesta)",
        "wrong": "Si el $95\\%$ de los enfermos da positivo, concluir que el $95\\%$ de los positivos está enfermo.",
        "right": "$P(+ \\mid E) = 0.95$ NO es igual a $P(E \\mid +)$; para invertir la condición se requiere el Teorema de Bayes con la prevalencia $P(E)$.",
        "advice": "Revisa siempre qué evento está a la derecha de la barra vertical $|$: el denominador cambia al invertir el orden.",
        "explanation": "Revisa siempre qué evento está a la derecha de la barra vertical $|$: el denominador cambia al invertir el orden.",
        "simple": "Casi todos los futbolistas profesionales tienen dos piernas, pero eso no significa que casi toda persona con dos piernas sea futbolista profesional.",
        "methodId": "probabilidad-total-bayes"
      },
      {
        "title": "Confundir eventos mutuamente excluyentes con eventos independientes",
        "wrong": "Si $A$ y $B$ son independientes, asumir que $P(A \\cap B) = 0$.",
        "right": "Independientes cumplen $P(A \\cap B) = P(A)P(B)$; mutuamente excluyentes cumplen $P(A \\cap B) = 0$.",
        "advice": "Dibuja el contraste: excluyentes son círculos separados sin cruce; independientes son círculos que SÍ se cruzan en proporción exacta $P(A)P(B)$.",
        "explanation": "Dibuja el contraste: excluyentes son círculos separados sin cruce; independientes son círculos que SÍ se cruzan en proporción exacta $P(A)P(B)$.",
        "simple": "Dos sucesos excluyentes jamás pueden pasar juntos; dos independientes sí pueden pasar juntos y su probabilidad conjunta es el producto.",
        "methodId": "multiplicacion-independencia"
      },
      {
        "title": "Sumar probabilidades sin restar la intersección en eventos compatibles",
        "wrong": "Al lanzar un dado, $P(\\text{par o } > 3) = \\frac{3}{6} + \\frac{3}{6} = 1$.",
        "right": "$P(\\text{par o } > 3) = \\frac{3}{6} + \\frac{3}{6} - \\frac{2}{6} = \\frac{4}{6} = \\frac{2}{3}$.",
        "advice": "Antes de sumar $P(A) + P(B)$, pregúntate siempre si ambos eventos pueden ocurrir simultáneamente.",
        "explanation": "Antes de sumar $P(A) + P(B)$, pregúntate siempre si ambos eventos pueden ocurrir simultáneamente.",
        "simple": "Si el dado cae $1$ o $3$ no cumple ninguna condición, así que la respuesta jamás puede ser $1$. Siempre resta lo repetido.",
        "methodId": "regla-adicion-venn"
      },
      {
        "title": "Olvidar actualizar el denominador en extracciones sin reemplazo",
        "wrong": "Sacar $2$ cartas de corazones sin reposición: $\\frac{13}{52} \\cdot \\frac{13}{52}$.",
        "right": "Sin reposición quedan $12$ corazones de $51$ cartas: $\\frac{13}{52} \\cdot \\frac{12}{51} = \\frac{1}{17}$.",
        "advice": "Lee cuidadosamente si el problema dice \"con reposición\" o \"sin reposición\" (sacar simultáneamente equivale a sin reposición).",
        "explanation": "Lee cuidadosamente si el problema dice \"con reposición\" o \"sin reposición\" (sacar simultáneamente equivale a sin reposición).",
        "simple": "Cuando sacas una carta y te la quedas en la mano, en el mazo ya no hay $52$ cartas ni $13$ corazones.",
        "methodId": "multiplicacion-independencia"
      }
    ],
    "exercises": [
      {
        "id": "prob-2-ex1",
        "level": "basico",
        "statement": "Se lanza un dado justo de $6$ caras. ¿Cuál es la probabilidad exacta de obtener un número estrictamente mayor que $4$?",
        "answer": "1/3",
        "alternatives": ["1/3", "\\frac{1}{3}", "2/6"],
        "placeholder": "Ej: 1/3",
        "whyCorrect": "Los casos favorables son $\\{5, 6\\}$ ($2$ de $6$), por lo que $P = \\frac{2}{6} = \\frac{1}{3}$.",
        "reviewTip": "Cuenta los resultados estrictamente mayores que $4$ (no incluyas el $4$) y divide entre $6$.",
        "hints": [
          "El espacio muestral del dado es $\\Omega = \\{1, 2, 3, 4, 5, 6\\}$ ($6$ resultados equiprobables).",
          "Los resultados estrictamente mayores que $4$ son $5$ y $6$ ($2$ favorables).",
          "Aplica Laplace: $\\frac{2}{6}$ y simplifica la fracción."
        ],
        "solutionSteps": [
          "Identificamos el espacio muestral $|\\Omega| = 6$.",
          "El evento $A = \\{5, 6\\}$ tiene $|A| = 2$ resultados favorables.",
          "Por la regla de Laplace, $P(A) = \\frac{2}{6} = \\frac{1}{3}$."
        ],
        "methodId": "regla-laplace-complemento",
        "hintsByMethod": {
          "regla-laplace-complemento": [
            "El espacio muestral del dado es $\\Omega = \\{1, 2, 3, 4, 5, 6\\}$ ($6$ resultados equiprobables).",
            "Los resultados estrictamente mayores que $4$ son $5$ y $6$ ($2$ favorables).",
            "Aplica Laplace: $\\frac{2}{6}$ y simplifica la fracción."
          ],
          "regla-adicion-venn": [
            "El evento es la unión disjunta de sacar $5$ o sacar $6$.",
            "Suma $\\frac{1}{6} + \\frac{1}{6} = \\frac{2}{6}$.",
            "Simplifica a $\\frac{1}{3}$."
          ]
        }
      },
      {
        "id": "prob-2-ex2",
        "level": "basico",
        "statement": "Sean dos eventos $A$ y $B$ tales que $P(A) = 0.5$, $P(B) = 0.4$ y $P(A \\cap B) = 0.15$. Calcula $P(A \\cup B)$.",
        "answer": "0.75",
        "alternatives": ["0.75", "3/4", "\\frac{3}{4}"],
        "placeholder": "Ej: 0.75 o 3/4",
        "whyCorrect": "Aplicando la regla de la adición: $P(A \\cup B) = 0.5 + 0.4 - 0.15 = 0.75$.",
        "reviewTip": "Recuerda restar $P(A \\cap B)$ para no contar la intersección dos veces.",
        "hints": [
          "Escribe la regla general de la adición: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
          "Sustituye los valores dados: $0.5 + 0.4 - 0.15$.",
          "Calcula $0.9 - 0.15$."
        ],
        "solutionSteps": [
          "Planteamos $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
          "Sustituimos: $P(A \\cup B) = 0.5 + 0.4 - 0.15 = 0.9 - 0.15$.",
          "Resultado exacto: $0.75$ (equivalente a $\\frac{3}{4}$)."
        ],
        "methodId": "regla-adicion-venn",
        "hintsByMethod": {
          "regla-adicion-venn": [
            "Escribe la regla general de la adición: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
            "Sustituye los valores dados: $0.5 + 0.4 - 0.15$.",
            "Calcula $0.9 - 0.15$."
          ],
          "regla-laplace-complemento": [
            "Descompón en tres zonas disjuntas de Venn: solo $A = 0.35$, centro $= 0.15$, solo $B = 0.25$.",
            "Suma las tres regiones: $0.35 + 0.15 + 0.25$.",
            "Obtienes $0.75$."
          ]
        }
      },
      {
        "id": "prob-2-ex3",
        "level": "intermedio",
        "statement": "Si $A$ y $B$ son eventos **independientes** con $P(A) = 0.6$ y $P(B) = 0.5$, calcula la probabilidad conjunta $P(A \\cap B)$.",
        "answer": "0.3",
        "alternatives": ["0.3", "0.30", "3/10", "\\frac{3}{10}"],
        "placeholder": "Ej: 0.3",
        "whyCorrect": "Para eventos independientes se cumple $P(A \\cap B) = P(A) \\cdot P(B) = 0.6 \\times 0.5 = 0.3$.",
        "reviewTip": "Cuando dos eventos son independientes, la probabilidad de que ocurran ambos es el producto de sus probabilidades.",
        "hints": [
          "Usa la definición de independencia estadística: $P(A \\cap B) = P(A) \\cdot P(B)$.",
          "Sustituye $P(A) = 0.6$ y $P(B) = 0.5$.",
          "Multiplica $0.6 \\times 0.5$."
        ],
        "solutionSteps": [
          "Por hipótesis, $A$ y $B$ son independientes, así que $P(A \\cap B) = P(A) \\cdot P(B)$.",
          "Sustituimos: $P(A \\cap B) = 0.6 \\times 0.5$.",
          "Obtenemos $0.3$ (equivalente a $\\frac{3}{10}$)."
        ],
        "methodId": "multiplicacion-independencia",
        "hintsByMethod": {
          "multiplicacion-independencia": [
            "Usa la definición de independencia estadística: $P(A \\cap B) = P(A) \\cdot P(B)$.",
            "Sustituye $P(A) = 0.6$ y $P(B) = 0.5$.",
            "Multiplica $0.6 \\times 0.5$."
          ],
          "probabilidad-condicional-tablas": [
            "Como son independientes, $P(A \\mid B) = P(A) = 0.6$.",
            "Despeja de la definición condicional: $P(A \\cap B) = P(B) \\cdot P(A \\mid B) = 0.5 \\times 0.6$.",
            "Resultado: $0.3$."
          ]
        }
      },
      {
        "id": "prob-2-ex4",
        "level": "intermedio",
        "statement": "Para dos eventos $A$ y $B$ se conoce que $P(A \\cap B) = 0.24$ y $P(B) = 0.6$. Calcula la probabilidad condicional $P(A \\mid B)$.",
        "answer": "0.4",
        "alternatives": ["0.4", "2/5", "\\frac{2}{5}"],
        "placeholder": "Ej: 0.4 o 2/5",
        "whyCorrect": "Aplicando la definición $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.24}{0.6} = 0.4$.",
        "reviewTip": "Divide la intersección entre la probabilidad del evento condicionante $B$.",
        "hints": [
          "Aplica la fórmula de probabilidad condicional: $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$.",
          "Sustituye $0.24$ en el numerador y $0.6$ en el denominador.",
          "Calcula $\\frac{0.24}{0.6} = \\frac{24}{60}$."
        ],
        "solutionSteps": [
          "Usamos la definición $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$.",
          "Sustituimos los datos: $P(A \\mid B) = \\frac{0.24}{0.60}$.",
          "Simplificando resulta $0.4$ (o $\\frac{2}{5}$)."
        ],
        "methodId": "probabilidad-condicional-tablas",
        "hintsByMethod": {
          "probabilidad-condicional-tablas": [
            "Aplica la fórmula de probabilidad condicional: $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$.",
            "Sustituye $0.24$ en el numerador y $0.6$ en el denominador.",
            "Calcula $\\frac{0.24}{0.6} = \\frac{24}{60}$."
          ],
          "multiplicacion-independencia": [
            "Plantea la regla del producto $0.24 = 0.6 \\cdot P(A \\mid B)$.",
            "Despeja $P(A \\mid B) = \\frac{0.24}{0.6}$.",
            "Obtienes $0.4$."
          ]
        }
      },
      {
        "id": "prob-2-ex5",
        "level": "avanzado",
        "statement": "Dos fábricas suministran chips en igual cantidad: $F_1$ produce el $50\\%$ con $4\\%$ de fallas, y $F_2$ produce el $50\\%$ con $6\\%$ de fallas. Si se elige un chip al azar y **resulta con falla**, calcula la probabilidad $P(F_2 \\mid \\text{falla})$.",
        "answer": "0.6",
        "alternatives": ["0.6", "3/5", "\\frac{3}{5}"],
        "placeholder": "Ej: 0.6 o 3/5",
        "whyCorrect": "La probabilidad total de falla es $0.5(0.04) + 0.5(0.06) = 0.05$; por Bayes, $P(F_2 \\mid \\text{falla}) = \\frac{0.03}{0.05} = 0.6$.",
        "reviewTip": "Calcula ambas ramas de falla, súmalas para obtener el denominador y divide la rama de $F_2$ entre ese total.",
        "hints": [
          "Calcula las dos ramas de falla: $F_1 \\to 0.50 \\times 0.04 = 0.02$ y $F_2 \\to 0.50 \\times 0.06 = 0.03$.",
          "Suma ambas ramas para hallar la probabilidad total de falla: $P(\\text{falla}) = 0.02 + 0.03 = 0.05$.",
          "Aplica Bayes: $P(F_2 \\mid \\text{falla}) = \\frac{0.03}{0.05}$."
        ],
        "solutionSteps": [
          "Ramas de falla: $P(F_1 \\cap \\text{falla}) = 0.5(0.04) = 0.02$ y $P(F_2 \\cap \\text{falla}) = 0.5(0.06) = 0.03$.",
          "Probabilidad total de falla: $P(\\text{falla}) = 0.02 + 0.03 = 0.05$.",
          "Por Teorema de Bayes: $P(F_2 \\mid \\text{falla}) = \\frac{0.03}{0.05} = \\frac{3}{5} = 0.6$."
        ],
        "methodId": "probabilidad-total-bayes",
        "hintsByMethod": {
          "probabilidad-total-bayes": [
            "Calcula las dos ramas de falla: $F_1 \\to 0.50 \\times 0.04 = 0.02$ y $F_2 \\to 0.50 \\times 0.06 = 0.03$.",
            "Suma ambas ramas para hallar la probabilidad total de falla: $P(\\text{falla}) = 0.02 + 0.03 = 0.05$.",
            "Aplica Bayes: $P(F_2 \\mid \\text{falla}) = \\frac{0.03}{0.05}$."
          ],
          "probabilidad-condicional-tablas": [
            "Imagina $200$ chips: $100$ de $F_1$ ($4$ con falla) y $100$ de $F_2$ ($6$ con falla).",
            "En total hay $4 + 6 = 10$ chips con falla.",
            "De esos $10$, $6$ vienen de $F_2$: $\\frac{6}{10} = 0.6$."
          ]
        }
      },
      {
        "id": "prob-2-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Dados $P(A) = 0.45$, $P(B) = 0.35$ y $P(A \\cap B) = 0.15$, calcula $$P(A \\cup B)$$",
        "answer": "0.65",
        "alternatives": ["0.65", "13/20", "\\frac{13}{20}"],
        "placeholder": "Ej: 0.65",
        "whyCorrect": "¡Correcto! Aplicando la regla general de adición: $P(A \\cup B) = 0.45 + 0.35 - 0.15 = 0.65$.",
        "reviewTip": "Recuerda restar $P(A \\cap B)$ una vez para no contar doblemente la intersección.",
        "hints": [
          "Usa la regla de la adición: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
          "Suma primero $P(A) + P(B) = 0.45 + 0.35 = 0.80$.",
          "Resta la intersección: $0.80 - 0.15$."
        ],
        "solutionSteps": [
          "Planteamos la regla de adición: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
          "Sustituimos los valores conocidos: $P(A \\cup B) = 0.45 + 0.35 - 0.15$.",
          "Simplificamos: $0.80 - 0.15 = 0.65 = \\frac{13}{20}$."
        ],
        "methodId": "regla-adicion-venn",
        "hintsByMethod": {
          "regla-adicion-venn": [
            "Aplica $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
            "Calcula $0.45 + 0.35 = 0.80$.",
            "Resta $0.15$ para obtener $0.65$."
          ],
          "regla-laplace-complemento": [
            "Descompón la unión en tres regiones disjuntas: solo $A$ ($0.30$), intersección ($0.15$) y solo $B$ ($0.20$).",
            "Suma las tres probabilidades disjuntas: $0.30 + 0.15 + 0.20$.",
            "El total es $0.65$ (y el complemento es $0.35$)."
          ]
        }
      },
      {
        "id": "prob-2-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Dados $P(A) = 0.5$, $P(B) = 0.4$ y $P(A \\cup B) = 0.7$, calcula $$P(A \\mid B)$$",
        "answer": "0.5",
        "alternatives": ["0.5", "1/2", "\\frac{1}{2}"],
        "placeholder": "Ej: 0.5",
        "whyCorrect": "¡Muy bien! Primero se despeja $P(A \\cap B) = 0.5 + 0.4 - 0.7 = 0.2$ y luego $P(A \\mid B) = \\frac{0.2}{0.4} = 0.5$.",
        "reviewTip": "Asegúrate de dividir $P(A \\cap B)$ entre $P(B) = 0.4$ (el evento condicionante), no entre $P(A)$.",
        "hints": [
          "Despeja la intersección con la regla de adición: $P(A \\cap B) = P(A) + P(B) - P(A \\cup B)$.",
          "Calcula $P(A \\cap B) = 0.5 + 0.4 - 0.7 = 0.2$.",
          "Divide entre $P(B)$: $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.2}{0.4}$."
        ],
        "solutionSteps": [
          "De la regla de adición despejamos la intersección: $P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = 0.5 + 0.4 - 0.7 = 0.2$.",
          "Aplicamos la definición de probabilidad condicional: $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$.",
          "Sustituimos y simplificamos: $P(A \\mid B) = \\frac{0.2}{0.4} = \\frac{1}{2} = 0.5$."
        ],
        "methodId": "probabilidad-condicional-tablas",
        "hintsByMethod": {
          "probabilidad-condicional-tablas": [
            "Halla primero $P(A \\cap B) = 0.5 + 0.4 - 0.7 = 0.2$.",
            "Aplica $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.2}{0.4}$.",
            "Simplifica a $0.5$ (observa además que $P(A \\mid B) = P(A)$, luego $A$ y $B$ son independientes)."
          ],
          "regla-adicion-venn": [
            "En el diagrama de Venn, la intersección debe valer $0.5 + 0.4 - 0.7 = 0.2$.",
            "Dentro del círculo $B$ (de área $0.4$), la parte perteneciente a $A$ mide $0.2$.",
            "La proporción es $\\frac{0.2}{0.4} = 0.5$."
          ]
        }
      },
      {
        "id": "prob-2-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Dados $P(A) = 0.4$, $P(A^c) = 0.6$, $P(B \\mid A) = 0.3$ y $P(B \\mid A^c) = 0.05$, calcula $$P(A \\mid B)$$ mediante el Teorema de Bayes.",
        "answer": "0.8",
        "alternatives": ["0.8", "4/5", "\\frac{4}{5}"],
        "placeholder": "Ej: 0.8",
        "whyCorrect": "¡Impecable! Con $P(B) = (0.3)(0.4) + (0.05)(0.6) = 0.15$, el Teorema de Bayes entrega $P(A \\mid B) = \\frac{0.12}{0.15} = 0.8$.",
        "reviewTip": "Calcula primero el denominador completo $P(B) = P(B \\mid A)P(A) + P(B \\mid A^c)P(A^c)$ por probabilidad total antes de dividir.",
        "hints": [
          "Calcula el numerador: $P(B \\mid A)P(A) = (0.3)(0.4) = 0.12$.",
          "Calcula $P(B)$ por probabilidad total: $P(B) = (0.3)(0.4) + (0.05)(0.6) = 0.12 + 0.03 = 0.15$.",
          "Divide usando Bayes: $P(A \\mid B) = \\frac{0.12}{0.15}$."
        ],
        "solutionSteps": [
          "Calculamos las ramas conjuntas: $P(A \\cap B) = (0.4)(0.3) = 0.12$ y $P(A^c \\cap B) = (0.6)(0.05) = 0.03$.",
          "Aplicamos la Ley de Probabilidad Total: $P(B) = 0.12 + 0.03 = 0.15$.",
          "Aplicamos el Teorema de Bayes: $P(A \\mid B) = \\frac{P(B \\mid A)P(A)}{P(B)} = \\frac{0.12}{0.15} = \\frac{4}{5} = 0.8$."
        ],
        "methodId": "probabilidad-total-bayes",
        "hintsByMethod": {
          "probabilidad-total-bayes": [
            "Halla las dos ramas hacia $B$: $(0.4)(0.3) = 0.12$ y $(0.6)(0.05) = 0.03$.",
            "Suma ambas ramas: $P(B) = 0.15$.",
            "Divide la rama favorable entre el total: $\\frac{0.12}{0.15} = 0.8$."
          ],
          "probabilidad-condicional-tablas": [
            "Construye una tabla $2 \\times 2$ de probabilidades conjuntas: $P(A \\cap B) = 0.12$ y $P(A^c \\cap B) = 0.03$.",
            "El total de la columna $B$ es $0.12 + 0.03 = 0.15$.",
            "Calcula $P(A \\mid B) = \\frac{0.12}{0.15} = 0.8$."
          ]
        }
      },
      {
        "id": "prob-2-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "multiplicacion-independencia",
        "statement": "Sean $A$ y $B$ dos eventos **independientes** con $P(A) = 0.4$ y $P(B) = 0.5$. Calcula $$P(A \\cup B)$$",
        "placeholder": "Ej: 0.7 o 7/10",
        "answer": "0.7",
        "alternatives": [
          "0.7",
          "7/10"
        ],
        "hints": [
          "No confundas independencia con ser mutuamente excluyentes: si $A$ y $B$ son independientes, entonces $P(A \\cap B) = P(A)\\cdot P(B)$.",
          "Calcula primero $P(A \\cap B) = (0.4)(0.5) = 0.2$.",
          "Aplica la regla de adición $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$."
        ],
        "hintsByMethod": {
          "multiplicacion-independencia": [
            "Usa la definición de independencia: $P(A \\cap B) = P(A)P(B) = 0.4 \\times 0.5 = 0.2$.",
            "Sustituye en la fórmula de la unión: $P(A \\cup B) = 0.4 + 0.5 - 0.2$.",
            "Obtienes $P(A \\cup B) = 0.7$."
          ],
          "regla-adicion-venn": [
            "Alternativamente usa el complemento (De Morgan): $(A \\cup B)^c = A^c \\cap B^c$.",
            "Como $A$ y $B$ son independientes, $A^c$ y $B^c$ también lo son: $P(A^c \\cap B^c) = (0.6)(0.5) = 0.3$.",
            "Por regla del complemento: $P(A \\cup B) = 1 - 0.3 = 0.7$."
          ]
        },
        "solutionSteps": [
          "$\\because A$ y $B$ son eventos independientes, la probabilidad de su intersección es el producto: $P(A \\cap B) = P(A)\\cdot P(B) = (0.4)(0.5) = 0.2$.",
          "Aplicamos la regla general de adición: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
          "Sustituimos los valores: $P(A \\cup B) = 0.4 + 0.5 - 0.2 = 0.7$. $\\therefore P(A \\cup B) = 0.7$. $\\blacksquare$"
        ],
        "whyCorrect": "Por independencia $P(A \\cap B) = 0.2$, de modo que $P(A \\cup B) = 0.4 + 0.5 - 0.2 = 0.7$.",
        "reviewTip": "Dos eventos independientes con probabilidades positivas NUNCA son mutuamente excluyentes, pues $P(A \\cap B) = P(A)P(B) > 0$."
      },
      {
        "id": "prob-2-ex10",
        "level": "avanzado",
        "style": "aplicado",
        "methodId": "probabilidad-total-bayes",
        "statement": "Una prueba diagnóstica evalúa una condición cuya prevalencia en la población es $P(E) = 0.04$. La prueba tiene sensibilidad $P(+ \\mid E) = 0.90$ y tasa de falsos positivos $P(+ \\mid E^c) = 0.15$. Si una persona elegida al azar obtiene resultado positivo ($+$), calcula mediante el Teorema de Bayes la probabilidad exacta $P(E \\mid +)$.",
        "placeholder": "Ej: 0.2 o 1/5",
        "answer": "0.2",
        "alternatives": [
          "0.2",
          "1/5"
        ],
        "hints": [
          "Identifica las probabilidades previas: $P(E) = 0.04$ y $P(E^c) = 1 - 0.04 = 0.96$.",
          "Calcula la probabilidad total de un resultado positivo: $P(+) = P(E)P(+ \\mid E) + P(E^c)P(+ \\mid E^c)$.",
          "Aplica el Teorema de Bayes: $P(E \\mid +) = \\dfrac{P(E)P(+ \\mid E)}{P(+)}$."
        ],
        "hintsByMethod": {
          "probabilidad-total-bayes": [
            "Calcula los verdaderos positivos: $P(E \\cap +) = (0.04)(0.90) = 0.036$.",
            "Calcula los falsos positivos: $P(E^c \\cap +) = (0.96)(0.15) = 0.144$, luego $P(+) = 0.036 + 0.144 = 0.180$.",
            "Divide por Bayes: $P(E \\mid +) = \\dfrac{0.036}{0.180} = \\dfrac{1}{5} = 0.2$."
          ],
          "probabilidad-condicional-tablas": [
            "Imagina una población de $1000$ personas: $40$ tienen la condición ($E$) y $960$ no ($E^c$).",
            "De las $40$ en $E$, dan positivo $0.90 \\times 40 = 36$; de las $960$ en $E^c$, dan positivo $0.15 \\times 960 = 144$.",
            "Entre los $36 + 144 = 180$ resultados positivos, la fracción realmente positiva es $\\frac{36}{180} = \\frac{1}{5} = 0.2$."
          ]
        },
        "solutionSteps": [
          "Notamos que $\\{E, E^c\\}$ particiona el espacio muestral con $P(E) = 0.04$ y $P(E^c) = 0.96$.",
          "Por el Teorema de Probabilidad Total: $P(+) = P(E)P(+ \\mid E) + P(E^c)P(+ \\mid E^c) = (0.04)(0.90) + (0.96)(0.15) = 0.036 + 0.144 = 0.180$.",
          "Aplicamos el Teorema de Bayes ($\\because P(+) = 0.180 > 0$): $P(E \\mid +) = \\dfrac{P(E)P(+ \\mid E)}{P(+)} = \\dfrac{0.036}{0.180} = \\dfrac{1}{5} = 0.2$. $\\therefore P(E \\mid +) = 0.2$. $\\blacksquare$"
        ],
        "whyCorrect": "De una probabilidad total de positivo $P(+) = 0.036 + 0.144 = 0.180$, solo $0.036$ corresponde a verdaderos positivos, dando $\\frac{0.036}{0.180} = 0.2$.",
        "reviewTip": "Cuando la prevalencia base $P(E)$ es baja, incluso una prueba con alta sensibilidad puede tener una proporción notable de falsos positivos (falacia de la tasa base)."
      }
    ],
    "quiz": [
      {
        "methodId": "regla-adicion-venn",
        "question": "Si $A$ y $B$ son eventos mutuamente excluyentes con $P(A) = 0.3$ y $P(B) = 0.45$, ¿cuánto vale $P(A \\cup B)$?",
        "options": ["$0.135$", "$0.615$", "$0.75$", "$0.865$"],
        "correctIndex": 2,
        "explanation": "Al ser mutuamente excluyentes, $P(A \\cap B) = 0$, por lo que $P(A \\cup B) = 0.3 + 0.45 = 0.75$."
      },
      {
        "methodId": "multiplicacion-independencia",
        "question": "¿Cuál condición caracteriza con exactitud a dos eventos independientes $A$ y $B$?",
        "options": [
          "$P(A \\cap B) = 0$",
          "$P(A \\cup B) = P(A) + P(B)$",
          "$P(A \\cap B) = P(A) \\cdot P(B)$",
          "$P(A) + P(B) = 1$"
        ],
        "correctIndex": 2,
        "explanation": "La independencia equivale a que la probabilidad conjunta sea exactamente el producto $P(A \\cap B) = P(A) \\cdot P(B)$."
      },
      {
        "methodId": "regla-laplace-complemento",
        "question": "Si la probabilidad de que llueva mañana es $0.35$, ¿cuál es la probabilidad de que NO llueva?",
        "options": ["$0.35$", "$0.55$", "$0.65$", "$0.75$"],
        "correctIndex": 2,
        "explanation": "Por la regla del complemento, $P(A^c) = 1 - P(A) = 1 - 0.35 = 0.65$."
      },
      {
        "methodId": "probabilidad-condicional-tablas",
        "question": "Si $P(A \\cap B) = 0.12$ y $P(A) = 0.4$, ¿cuál es el valor de $P(B \\mid A)$?",
        "options": ["$0.048$", "$0.3$", "$0.52$", "$3.33$"],
        "correctIndex": 1,
        "explanation": "$P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{0.12}{0.4} = 0.3$."
      },
      {
        "methodId": "probabilidad-total-bayes",
        "question": "En el Teorema de Bayes $P(H \\mid E) = \\frac{P(H)\\,P(E \\mid H)}{P(E)}$, ¿qué representa el denominador $P(E)$?",
        "options": [
          "La probabilidad de la hipótesis antes de ver datos",
          "La probabilidad total de observar la evidencia $E$ sumando todas las hipótesis",
          "La probabilidad de que la hipótesis $H$ sea falsa",
          "El producto $P(H) \\cdot P(E)$"
        ],
        "correctIndex": 1,
        "explanation": "Por la Ley de Probabilidad Total, $P(E) = \\sum_i P(H_i)P(E \\mid H_i)$ normaliza la probabilidad posterior entre todos los caminos que producen $E$."
      }
    ]
  });
})(window.MatInteractiva);
