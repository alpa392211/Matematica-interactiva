/* ==========================================================================
   MATETIC - Tema Autónomo: Aritmética — Sucesiones, Progresiones Aritméticas y Geométricas, Sumatorias (Σ) y Combinatoria
   Archivo: js/data/topics/arit-3.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('aritmetica', {
    "id": "arit-3",
    "title": "Sucesiones, Progresiones Aritméticas y Geométricas, Sumatorias (Σ) y Combinatoria",
    "summary": "Patrones numéricos ordenados, progresiones aritméticas y geométricas, series infinitas convergentes, notación sigma y técnicas de conteo combinatorio.",
    "graphPreset": "2*x + 3",
    "interactiveGraph": {
      "mode": "general",
      "title": "Crecimiento Lineal (PA) vs. Exponencial (PG) en Sucesiones",
      "description": "Compara cómo crecen los términos $a_n$ de una progresión aritmética (recta) frente a una progresión geométrica creciente o decreciente (curva exponencial).",
      "fnExpr": "2*x + 3",
      "initialX0": 4,
      "presets": [
        {
          "label": "PA $a_n = 2n + 3$",
          "expr": "2*x + 3",
          "x0": 4
        },
        {
          "label": "PG creciente $a_n = 2^n$",
          "expr": "2^x",
          "x0": 3
        },
        {
          "label": "PG convergente $a_n = 4(0.5)^n$",
          "expr": "4*(0.5)^x",
          "x0": 2
        }
      ]
    },
    "theory": {
      "intro": [
        "Una **sucesión numérica** es una función cuyo dominio son los números naturales $\\mathbb{N} = \\{1, 2, 3, \\dots\\}$, generando una lista ordenada $a_1, a_2, a_3, \\dots, a_n, \\dots$ con una regla de formación precisa. Su estudio es la puerta directa hacia las series infinitas del Cálculo y la matemática discreta.",
        "Cuando sumamos términos consecutivos usamos la **notación sumatoria ($\\Sigma$)**, y cuando contamos arreglos, rutas o selecciones sin listar todos los casos aplicamos la **combinatoria** (principio multiplicativo, permutaciones, combinaciones y el Binomio de Newton)."
      ],
      "prerequisites": [
        "Operaciones con potencias, exponentes fraccionarios y simplificación de fracciones algebraicas.",
        "Despeje de ecuaciones lineales y manejo de la propiedad distributiva y factorización básica.",
        "Comprensión de números naturales y ordenación de elementos en conjuntos finitos."
      ],
      "detailedExplanation": [
        "En una **Progresión Aritmética (PA)** cada término se obtiene sumando una diferencia constante $d$ al anterior: $a_{n+1} = a_n + d$. Por inducción, el término general es $a_n = a_1 + (n - 1)d$ y la suma de los primeros $n$ términos es $S_n = \\frac{n(a_1 + a_n)}{2}$, que equivale a multiplicar el número de términos por el promedio del primero y el último.",
        "En una **Progresión Geométrica (PG)** cada término se obtiene multiplicando el anterior por una razón constante $r \\neq 0$: $a_{n+1} = a_n \\cdot r$, por lo que $a_n = a_1 r^{n-1}$. La suma de los primeros $n$ términos (con $r \\neq 1$) es $S_n = a_1 \\frac{r^n - 1}{r - 1}$. Cuando $|r| < 1$, los términos tienden a cero y la **serie geométrica infinita** converge a $S_\\infty = \\frac{a_1}{1 - r}$.",
        "La **notación sigma** $\\sum_{k=m}^{n} f(k)$ compacta sumas largas y satisface linealidad: $\\sum (c \\cdot a_k + b_k) = c\\sum a_k + \\sum b_k$. Por su parte, la **combinatoria** distingue dos preguntas clave: si el **orden importa** usamos **permutaciones** $P(n, r) = \\frac{n!}{(n-r)!}$; si el **orden NO importa** usamos **combinaciones** $\\binom{n}{r} = \\frac{n!}{r!(n-r)!}$, que además generan los coeficientes del Teorema del Binomio."
      ],
      "simpleIntro": "Una sucesión es una fila de números que sigue una receta fija: si siempre sumas lo mismo es aritmética, y si siempre multiplicas por lo mismo es geométrica. El símbolo $\\Sigma$ sirve para sumar muchos términos en una sola línea, y la combinatoria te enseña a contar opciones sin tener que escribirlas todas a mano.",
      "simplePrereqs": "Solo necesitas dominar sumas, potencias, fracciones básicas y saber despejar una incógnita en una ecuación sencilla.",
      "detailedSimple": [
        "En una progresión aritmética avanzas a pasos iguales ($+d$). Para sumar toda la fila, emparejas el primero con el último (todas las parejas suman igual) y multiplicas por cuántas parejas caben.",
        "En una progresión geométrica cada paso multiplica por $r$. Si $|r| < 1$, los números se encogen tan rápido que incluso al sumar infinitos términos el total se frena en un número exacto.",
        "El símbolo $\\Sigma$ funciona como un bucle que suma desde el valor de abajo hasta el de arriba. En combinatoria, la pregunta decisiva siempre es: ¿importa el orden (podio/contraseña = permutación) o no importa (equipo/comité = combinación)?"
      ],
      "concepts": [
        {
          "title": "Progresión Aritmética (PA)",
          "body": "Sucesión con diferencia constante $d = a_{n+1} - a_n$. Su crecimiento es lineal en $n$: $a_n = a_1 + (n - 1)d$.",
          "simple": "Es como subir una escalera donde todos los escalones miden exactamente lo mismo ($d$)."
        },
        {
          "title": "Progresión Geométrica (PG) y Serie Infinita",
          "body": "Sucesión con razón constante $r = \\frac{a_{n+1}}{a_n}$. Si $|r| < 1$, la suma infinita converge a $S_\\infty = \\frac{a_1}{1 - r}$.",
          "simple": "Cada paso multiplica por el mismo factor $r$. Si cada pedazo es menor que el anterior en proporción fija ($|r| < 1$), la suma infinita nunca explota."
        },
        {
          "title": "Notación Sumatoria ($\\Sigma$) y Telescopía",
          "body": "$\\sum_{k=1}^{n} a_k = a_1 + a_2 + \\dots + a_n$. Si $a_k = b_k - b_{k+1}$, los términos intermedios se cancelan dejando solo $b_1 - b_{n+1}$.",
          "simple": "El signo $\\Sigma$ es una abreviatura elegante para no escribir puntos suspensivos; en una suma telescópica todo lo de en medio se tacha como dominó."
        },
        {
          "title": "Permutaciones vs. Combinaciones",
          "body": "Permutaciones ($P(n,r)$) cuentan arreglos ordenados; Combinaciones ($\\binom{n}{r}$) cuentan subconjuntos sin importar el orden.",
          "simple": "Elegir presidente, secretario y tesorero importa el orden (permutación); elegir a 3 amigos para ir al cine da igual el orden (combinación)."
        }
      ],
      "formulas": [
        {
          "label": "Progresión Aritmética: término general y suma parcial",
          "expr": "a_n = a_1 + (n - 1)d \\quad ; \\quad S_n = \\frac{n(a_1 + a_n)}{2} = \\frac{n\\big(2a_1 + (n-1)d\\big)}{2}",
          "note": "Válida para cualquier diferencia real $d \\in \\mathbb{R}$ y entero positivo $n \\ge 1$.",
          "simple": "El término $n$ da $n-1$ saltos de tamaño $d$; la suma es la cantidad de números por el promedio de los extremos."
        },
        {
          "label": "Progresión Geométrica: término general, suma finita e infinita",
          "expr": "a_n = a_1 r^{n-1} \\quad ; \\quad S_n = a_1 \\frac{r^n - 1}{r - 1} \\;(r \\neq 1) \\quad ; \\quad S_\\infty = \\frac{a_1}{1 - r} \\;(|r| < 1)",
          "note": "Si $r = 1$, todos los términos son iguales y $S_n = n a_1$. Si $|r| \\ge 1$ con $a_1 \\neq 0$, la serie infinita diverge.",
          "simple": "Solo puedes usar la fórmula de suma infinita $\\frac{a_1}{1-r}$ cuando la razón está estrictamente entre $-1$ y $1$."
        },
        {
          "label": "Sumatorias notables de Faulhaber",
          "expr": "\\sum_{k=1}^{n} 1 = n \\quad ; \\quad \\sum_{k=1}^{n} k = \\frac{n(n+1)}{2} \\quad ; \\quad \\sum_{k=1}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6} \\quad ; \\quad \\sum_{k=1}^{n} k^3 = \\left[\\frac{n(n+1)}{2}\\right]^2",
          "note": "Esenciales para calcular sumas de Riemann e integrales definidas desde la definición.",
          "simple": "Son atajos exactos para sumar los primeros $n$ enteros, cuadrados o cubos sin sumarlos uno por uno."
        },
        {
          "label": "Permutaciones, Combinaciones y Teorema del Binomio",
          "expr": "P(n, r) = \\frac{n!}{(n-r)!} \\quad ; \\quad \\binom{n}{r} = \\frac{n!}{r!(n-r)!} \\quad ; \\quad (a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k",
          "note": "Por convenio $0! = 1$ y $0 \\le r \\le n$ son enteros no negativos.",
          "simple": "Las combinaciones dividen las permutaciones entre $r!$ justamente para eliminar los reordenamientos repetidos del mismo grupo."
        }
      ],
      "theorems": [
        {
          "badge": "Teorema de Gauss",
          "title": "Fórmula Cerrada de la Suma de una Progresión Aritmética",
          "hypothesis": "Sea $(a_k)_{k=1}^{n}$ una progresión aritmética de primer término $a_1$ y diferencia constante $d$.",
          "statement": "La suma de los primeros $n$ términos satisface $S_n = \\frac{n(a_1 + a_n)}{2}$.",
          "proofSteps": [
            "Escribimos $S_n$ en orden creciente: $S_n = a_1 + (a_1 + d) + \\dots + (a_n - d) + a_n$.",
            "Escribimos $S_n$ en orden inverso: $S_n = a_n + (a_n - d) + \\dots + (a_1 + d) + a_1$.",
            "Sumamos ambas ecuaciones término a término: cada una de las $n$ columnas vale exactamente $(a_1 + a_n)$ porque $+kd$ y $-kd$ se cancelan.",
            "Obtenemos $2S_n = n(a_1 + a_n)$, y dividiendo entre $2$ resulta $S_n = \\frac{n(a_1 + a_n)}{2}$. $\\blacksquare$"
          ],
          "simple": "Al sumar la lista al derecho y al revés, todas las parejas dan exactamente el mismo total $a_1 + a_n$; luego solo divides entre $2$ porque sumaste la lista dos veces."
        },
        {
          "badge": "Teorema de Convergencia",
          "title": "Suma Finita y Convergencia de la Serie Geométrica",
          "hypothesis": "Sea $(a_k)$ una progresión geométrica con primer término $a_1 \\neq 0$ y razón $r \\neq 1$.",
          "statement": "La suma parcial es $S_n = a_1 \\frac{1 - r^n}{1 - r}$, y si $|r| < 1$ entonces $\\lim_{n \\to \\infty} S_n = \\frac{a_1}{1 - r}$.",
          "proofSteps": [
            "Partimos de $S_n = a_1 + a_1 r + a_1 r^2 + \\dots + a_1 r^{n-1}$.",
            "Multiplicamos ambos miembros por $r$: $r S_n = a_1 r + a_1 r^2 + \\dots + a_1 r^{n-1} + a_1 r^n$.",
            "Restamos la segunda igualdad de la primera; todos los términos intermedios se cancelan y queda $(1 - r) S_n = a_1 (1 - r^n)$.",
            "Dividiendo por $1 - r \\neq 0$ obtenemos $S_n = a_1 \\frac{1 - r^n}{1 - r}$. Si $|r| < 1$, entonces $r^n \\to 0$ cuando $n \\to \\infty$, por lo que $S_\\infty = \\frac{a_1}{1 - r}$. $\\blacksquare$"
          ],
          "simple": "Multiplicar la suma por $r$ corre todos los términos un lugar; al restar se borra casi toda la fila y solo sobreviven el primer término y el último."
        }
      ]
    },
    "methods": [
      {
        "id": "progresion-aritmetica",
        "badge": "Forma 1 · Progresión Aritmética",
        "title": "Término general $a_n$ y suma parcial $S_n$ de una PA",
        "when": "Cuando la diferencia entre términos consecutivos es constante ($a_2 - a_1 = a_3 - a_2 = d$).",
        "idea": "Identifica dos datos cualesquiera entre $a_1, d, n, a_n, S_n$ y enlázalos con las dos ecuaciones fundamentales de la PA.",
        "simple": "Primero revisa cuánto suma de un número al siguiente; con ese paso fijo $d$ puedes saltar directo a cualquier posición sin escribir la lista.",
        "steps": [
          "Verifica constancia de la diferencia: $d = a_2 - a_1 = a_3 - a_2$.",
          "Calcula el término requerido o despeja la incógnita con $a_n = a_1 + (n - 1)d$.",
          "Aplica $S_n = \\frac{n(a_1 + a_n)}{2}$ para obtener la suma acumulada de los primeros $n$ términos."
        ],
        "miniExample": "En $3, 7, 11, \\dots$: $a_1 = 3, d = 4 \\implies a_{10} = 3 + 9(4) = 39$ y $S_{10} = \\frac{10(3 + 39)}{2} = 210$.",
        "moreExamples": [
          {
            "title": "Hallar la diferencia con dos términos no consecutivos",
            "problem": "En una PA, $a_3 = 11$ y $a_8 = 31$. Halla $d$ y $a_1$.",
            "steps": [
              "Usa la relación entre dos posiciones cualesquiera: $a_8 - a_3 = (8 - 3)d$.",
              "Sustituye: $31 - 11 = 5d \\implies 20 = 5d \\implies d = 4$.",
              "Regresa a $a_1$: $a_3 = a_1 + 2d \\implies 11 = a_1 + 8 \\implies a_1 = 3$."
            ],
            "result": "$d = 4$ y $a_1 = 3$"
          },
          {
            "title": "Número de términos para alcanzar una suma dada",
            "problem": "¿Cuántos términos de la PA $2, 4, 6, \\dots$ se requieren para que su suma sea $110$?",
            "steps": [
              "Identifica $a_1 = 2, d = 2$ y sustituye en $S_n = \\frac{n(2a_1 + (n-1)d)}{2} = 110$.",
              "Simplifica: $\\frac{n(4 + 2n - 2)}{2} = n(n + 1) = 110 \\implies n^2 + n - 110 = 0$.",
              "Factoriza $(n + 11)(n - 10) = 0$; como $n > 0$, resulta $n = 10$."
            ],
            "result": "$n = 10$ términos"
          }
        ],
        "tags": ["aritmetica", "sucesiones", "progresion-aritmetica"]
      },
      {
        "id": "progresion-geometrica",
        "badge": "Forma 2 · Progresión Geométrica",
        "title": "Razón $r$, suma finita $S_n$ y serie infinita $S_\\infty$",
        "when": "Cuando el cociente entre términos consecutivos es constante ($a_2/a_1 = a_3/a_2 = r$), incluyendo interés compuesto y decaimiento.",
        "idea": "Encuentra $r = \\frac{a_{k+1}}{a_k}$, usa $a_n = a_1 r^{n-1}$ y revisa si $|r| < 1$ para sumas infinitas.",
        "simple": "Divide un término entre el anterior para descubrir el factor multiplicador $r$; si $|r| < 1$, hasta la suma infinita tiene respuesta exacta.",
        "steps": [
          "Calcula la razón común $r = \\frac{a_2}{a_1}$ y comprueba que coincide con $\\frac{a_3}{a_2}$.",
          "Usa $a_n = a_1 r^{n-1}$ para hallar cualquier término y $S_n = a_1 \\frac{r^n - 1}{r - 1}$ para sumas finitas.",
          "Si la suma es infinita, verifica primero $|r| < 1$ y aplica $S_\\infty = \\frac{a_1}{1 - r}$."
        ],
        "miniExample": "Para $8, 4, 2, \\dots$: $a_1 = 8, r = \\frac{1}{2}$, así que $S_\\infty = \\frac{8}{1 - 1/2} = 16$.",
        "moreExamples": [
          {
            "title": "Convertir un decimal periódico en fracción con serie geométrica",
            "problem": "Expresa $0.\\overline{36} = 0.363636\\dots$ como fracción irreducible.",
            "steps": [
              "Descompón como suma geométrica: $0.36 + 0.0036 + 0.000036 + \\dots$.",
              "Identifica $a_1 = \\frac{36}{100}$ y razón $r = \\frac{1}{100}$ (con $|r| < 1$).",
              "Aplica $S_\\infty = \\frac{36/100}{1 - 1/100} = \\frac{36}{99} = \\frac{4}{11}$."
            ],
            "result": "$\\frac{4}{11}$"
          },
          {
            "title": "Suma finita con razón negativa (alternante)",
            "problem": "Calcula la suma de los primeros $5$ términos de $3, -6, 12, -24, \\dots$",
            "steps": [
              "Identifica $a_1 = 3$ y $r = \\frac{-6}{3} = -2$.",
              "Sustituye en $S_5 = 3 \\cdot \\frac{(-2)^5 - 1}{-2 - 1} = 3 \\cdot \\frac{-32 - 1}{-3}$.",
              "Simplifica: $S_5 = 3 \\cdot \\frac{-33}{-3} = 3 \\cdot 11 = 33$."
            ],
            "result": "$S_5 = 33$"
          }
        ],
        "tags": ["aritmetica", "progresion-geometrica", "series"]
      },
      {
        "id": "propiedades-sumatoria",
        "badge": "Forma 3 · Sumatorias (Σ) y Fórmulas Notables",
        "title": "Linealidad de $\\Sigma$ y sumas de potencias ($k, k^2, k^3$)",
        "when": "Para evaluar sumas polinomiales largas $\\sum_{k=1}^{n} (Ak^2 + Bk + C)$ o con índice inicial distinto de $1$.",
        "idea": "Separa la sumatoria en términos simples sacando las constantes fuera del signo $\\Sigma$ y sustituye las fórmulas de Faulhaber.",
        "simple": "Parte una sumatoria complicada en sumitas pequeñas, saca los números multiplicadores afuera y usa las fórmulas rápidas de $\\sum k$ y $\\sum k^2$.",
        "steps": [
          "Expande el integrando discreto si es un producto y separa usando linealidad: $\\sum (c a_k + b_k) = c\\sum a_k + \\sum b_k$.",
          "Si el índice empieza en $m > 1$, reescribe como $\\sum_{k=1}^{n} - \\sum_{k=1}^{m-1}$ o haz cambio de índice.",
          "Sustituye $\\sum 1 = n$, $\\sum k = \\frac{n(n+1)}{2}$, $\\sum k^2 = \\frac{n(n+1)(2n+1)}{6}$ y simplifica."
        ],
        "miniExample": "$\\sum_{k=1}^{5} (2k + 3) = 2\\cdot\\frac{5\\cdot 6}{2} + 3\\cdot 5 = 30 + 15 = 45$.",
        "moreExamples": [
          {
            "title": "Sumatoria con límite inferior distinto de 1",
            "problem": "Calcula $\\sum_{k=5}^{12} k$.",
            "steps": [
              "Descompón como diferencia desde $k=1$: $\\sum_{k=1}^{12} k - \\sum_{k=1}^{4} k$.",
              "Evalúa cada suma triangular: $\\frac{12 \\cdot 13}{2} - \\frac{4 \\cdot 5}{2} = 78 - 10$.",
              "Resta ambos resultados para obtener $68$."
            ],
            "result": "$68$"
          },
          {
            "title": "Sumatoria con producto algebraico",
            "problem": "Calcula $\\sum_{k=1}^{6} k(k + 1)$.",
            "steps": [
              "Desarrolla el producto: $\\sum_{k=1}^{6} (k^2 + k) = \\sum_{k=1}^{6} k^2 + \\sum_{k=1}^{6} k$.",
              "Aplica las fórmulas con $n = 6$: $\\frac{6 \\cdot 7 \\cdot 13}{6} + \\frac{6 \\cdot 7}{2} = 91 + 21$.",
              "Suma para obtener $112$."
            ],
            "result": "$112$"
          }
        ],
        "tags": ["aritmetica", "sumatoria", "sigma"]
      },
      {
        "id": "sumas-telescopicas",
        "badge": "Forma 4 · Sumas Telescópicas",
        "title": "Cancelación en cascada $\\sum (b_k - b_{k+1})$",
        "when": "Cuando el término general es una fracción racional como $\\frac{1}{k(k+1)}$ o una diferencia de raíces consecutivas.",
        "idea": "Reescribe el término como diferencia de dos expresiones consecutivas para que al desplegar la suma todos los términos intermedios se anulen.",
        "simple": "Es como plegar un telescopio: el negativo de un paréntesis borra al positivo del siguiente y al final solo te quedan el primer y el último extremo.",
        "steps": [
          "Descompón $a_k$ en forma de diferencia $b_k - b_{k+1}$ (usualmente con fracciones parciales o conjugados).",
          "Escribe los primeros tres términos y los últimos dos para observar claramente el patrón de cancelación.",
          "Simplifica los términos sobrevivientes (extremo inicial y extremo final)."
        ],
        "miniExample": "$\\sum_{k=1}^{n} \\frac{1}{k(k+1)} = \\sum_{k=1}^{n} \\left(\\frac{1}{k} - \\frac{1}{k+1}\\right) = 1 - \\frac{1}{n+1} = \\frac{n}{n+1}$.",
        "moreExamples": [
          {
            "title": "Suma telescópica con radicales",
            "problem": "Calcula $\\sum_{k=1}^{15} \\left(\\sqrt{k+1} - \\sqrt{k}\\right)$.",
            "steps": [
              "Identifica la forma telescópica $b_{k+1} - b_k$ con $b_k = \\sqrt{k}$.",
              "Despliega: $(\\sqrt{2}-\\sqrt{1}) + (\\sqrt{3}-\\sqrt{2}) + \\dots + (\\sqrt{16}-\\sqrt{15})$.",
              "Cancela intermedios: queda $\\sqrt{16} - \\sqrt{1} = 4 - 1 = 3$."
            ],
            "result": "$3$"
          },
          {
            "title": "Fracciones parciales con salto de 2 unidades",
            "problem": "Calcula $\\sum_{k=1}^{8} \\frac{2}{k(k+2)}$.",
            "steps": [
              "Reescribe $\\frac{2}{k(k+2)} = \\frac{1}{k} - \\frac{1}{k+2}$.",
              "Despliega observando cancelación con desfase de dos lugares: sobreviven $1 + \\frac{1}{2}$ al inicio y $-\\frac{1}{9} - \\frac{1}{10}$ al final.",
              "Opera: $\\frac{3}{2} - \\frac{19}{90} = \\frac{135 - 19}{90} = \\frac{116}{90} = \\frac{58}{45}$."
            ],
            "result": "$\\frac{58}{45}$"
          }
        ],
        "tags": ["aritmetica", "sumatoria", "telescopica"]
      },
      {
        "id": "principios-conteo-permutaciones",
        "badge": "Forma 5 · Principio Multiplicativo y Permutaciones",
        "title": "Conteo por casillas, factorial y permutaciones $P(n, r)$",
        "when": "Cuando el orden de selección SÍ importa (códigos, contraseñas, podios, anagramas, filas).",
        "idea": "Dibuja una casilla por cada decisión independiente, escribe cuántas opciones caben en cada casilla y multiplica.",
        "simple": "Si cambiar el orden produce un resultado diferente (como $123$ vs $321$), dibuja espacios en blanco y multiplica cuántas opciones caben en cada espacio.",
        "steps": [
          "Determina si se permite repetición y si el orden distingue resultados diferentes.",
          "Sin repetición: usa $P(n, r) = \\frac{n!}{(n-r)!} = n(n-1)\\cdots(n-r+1)$; con repetición: $n^r$.",
          "Si hay elementos idénticos en una palabra de $n$ letras, divide entre los factoriales de las repeticiones: $\\frac{n!}{n_1! n_2! \\cdots}$."
        ],
        "miniExample": "Podio de oro, plata y bronce entre $6$ atletas: $P(6, 3) = 6 \\times 5 \\times 4 = 120$ formas.",
        "moreExamples": [
          {
            "title": "Anagramas con letras repetidas",
            "problem": "¿Cuántas palabras distintas (con o sin sentido) se forman con las letras de `MAMA`?",
            "steps": [
              "Hay $n = 4$ letras en total, con `M` repetida $2$ veces y `A` repetida $2$ veces.",
              "Aplica permutaciones con repetición: $\\frac{4!}{2!\\,2!} = \\frac{24}{2 \\cdot 2}$.",
              "Simplifica: $\\frac{24}{4} = 6$ arreglos distintos."
            ],
            "result": "$6$ anagramas"
          },
          {
            "title": "Códigos con restricción en el primer dígito",
            "problem": "¿Cuántos números pares de $3$ cifras distintas se forman con los dígitos $\\{1, 2, 3, 4, 5\\}$?",
            "steps": [
              "Empieza por la casilla más restringida (unidades): debe ser par ($2$ o $4$), dando $2$ opciones.",
              "Para las centenas quedan $4$ dígitos disponibles; para las decenas quedan $3$ dígitos.",
              "Aplica principio multiplicativo: $4 \\times 3 \\times 2 = 24$ números."
            ],
            "result": "$24$ números"
          }
        ],
        "tags": ["aritmetica", "combinatoria", "permutaciones"]
      },
      {
        "id": "combinaciones-binomio",
        "badge": "Forma 6 · Combinaciones y Binomio de Newton",
        "title": "Subconjuntos $\\binom{n}{r}$ y expansión $(a + b)^n$",
        "when": "Cuando el orden NO importa (comités, manos de cartas, selección de muestras) o al pedir un término específico de $(a + b)^n$.",
        "idea": "Usa $\\binom{n}{r} = \\frac{n!}{r!(n-r)!}$ aprovechando la simetría $\\binom{n}{r} = \\binom{n}{n-r}$ y la fórmula del término general $T_{k+1} = \\binom{n}{k} a^{n-k} b^k$.",
        "simple": "Las combinaciones cuentan grupos sin jerarquía. En el Binomio de Newton, $\\binom{n}{k}$ te dice de cuántas formas elegir $k$ factores $b$ de entre $n$ paréntesis.",
        "steps": [
          "Confirma que cambiar el orden de los elegidos produce el mismo grupo (sin puestos diferenciados).",
          "Calcula $\\binom{n}{r} = \\frac{n(n-1)\\cdots(n-r+1)}{r!}$ cancelando factores antes de multiplicar.",
          "Para $(a + b)^n$, identifica el exponente $k$ buscado y evalúa $\\binom{n}{k} a^{n-k} b^k$."
        ],
        "miniExample": "Elegir $2$ delegados de $7$ estudiantes: $\\binom{7}{2} = \\frac{7 \\times 6}{2 \\times 1} = 21$ grupos.",
        "moreExamples": [
          {
            "title": "Comité mixto con principio multiplicativo",
            "problem": "De $5$ mujeres y $4$ hombres, ¿cuántos comités de $2$ mujeres y $2$ hombres se pueden formar?",
            "steps": [
              "Cuenta las formas de elegir $2$ mujeres de $5$: $\\binom{5}{2} = \\frac{5 \\cdot 4}{2} = 10$.",
              "Cuenta las formas de elegir $2$ hombres de $4$: $\\binom{4}{2} = \\frac{4 \\cdot 3}{2} = 6$.",
              "Multiplica ambas elecciones independientes: $10 \\times 6 = 60$ comités."
            ],
            "result": "$60$ comités"
          },
          {
            "title": "Término específico del Binomio de Newton",
            "problem": "Encuentra el coeficiente de $x^3$ en la expansión de $(x + 2)^5$.",
            "steps": [
              "El término general es $\\binom{5}{k} x^{5-k} 2^k$.",
              "Igualamos exponentes de $x$: $5 - k = 3 \\implies k = 2$.",
              "Evaluamos el coeficiente: $\\binom{5}{2} \\cdot 2^2 = 10 \\cdot 4 = 40$."
            ],
            "result": "Coeficiente $= 40$ (término $40x^3$)"
          }
        ],
        "tags": ["aritmetica", "combinatoria", "binomio"]
      }
    ],
    "examples": [
      {
        "title": "Término vigésimo y suma acumulada de una Progresión Aritmética",
        "problem": "Dada la progresión aritmética $5, 9, 13, 17, \\dots$, determina el término $a_{20}$ y la suma de los primeros $20$ términos $S_{20}$.",
        "methodId": "progresion-aritmetica",
        "finalAnswer": "$a_{20} = 81$ y $S_{20} = 860$",
        "steps": [
          {
            "title": "Identificar el primer término $a_1$ y la diferencia común $d$",
            "math": "a_1 = 5 \\quad ; \\quad d = 9 - 5 = 4 \\quad (\\text{verificación: } 13 - 9 = 4)",
            "reason": "La diferencia entre términos consecutivos es constante e igual a $4$."
          },
          {
            "title": "Plantear la fórmula del término general $a_n$",
            "math": "a_n = a_1 + (n - 1)d = 5 + 4(n - 1) = 4n + 1",
            "reason": "Cualquier término de la PA es una función lineal de su posición $n$."
          },
          {
            "title": "Evaluar en $n = 20$ para hallar $a_{20}$",
            "math": "a_{20} = 5 + (20 - 1)\\cdot 4 = 5 + 76 = 81",
            "reason": "Para llegar al puesto $20$ desde el puesto $1$ se dan exactamente $19$ saltos de $+4$."
          },
          {
            "title": "Calcular la suma $S_{20}$ con la fórmula de Gauss",
            "math": "S_{20} = \\frac{20(a_1 + a_{20})}{2} = 10(5 + 81) = 10 \\cdot 86 = 860",
            "reason": "Los $20$ términos forman $10$ parejas simétricas que suman $86$ cada una."
          }
        ],
        "simple": "La fila sube de $4$ en $4$ empezando en $5$. Tras $19$ saltos llegas a $81$, y como hay $10$ parejas de extremos que suman $5 + 81 = 86$, el total es $860$.",
        "alternativeMethods": [
          {
            "methodId": "propiedades-sumatoria",
            "badge": "Método 2 · Notación Sumatoria Σ",
            "title": "Evaluar $\\sum_{k=1}^{20} (4k + 1)$ por linealidad",
            "when": "Ideal cuando ya expresaste el término general $a_k = 4k + 1$ y prefieres fórmulas de sumatorias.",
            "steps": [
              "Escribe la suma como $\\sum_{k=1}^{20} (4k + 1) = 4\\sum_{k=1}^{20} k + \\sum_{k=1}^{20} 1$.",
              "Sustituye $\\sum_{k=1}^{20} k = \\frac{20 \\cdot 21}{2} = 210$ y $\\sum_{k=1}^{20} 1 = 20$.",
              "Opera: $4(210) + 20 = 840 + 20 = 860$."
            ],
            "result": "$S_{20} = 860$",
            "simple": "Sacas el $4$ de la suma de los primeros $20$ enteros ($210$) y sumas el $1$ veinte veces."
          },
          {
            "methodId": "progresion-aritmetica",
            "badge": "Método 3 · Fórmula sin calcular $a_{20}$",
            "title": "Usar $S_n = \\frac{n(2a_1 + (n-1)d)}{2}$ directamente",
            "when": "Ahorra un paso cuando el enunciado solo pide la suma $S_n$ y no el último término.",
            "steps": [
              "Sustituye $n = 20, a_1 = 5, d = 4$ en $S_{20} = \\frac{20\\big(2(5) + 19(4)\\big)}{2}$.",
              "Calcula el paréntesis interior: $10 + 76 = 86$.",
              "Multiplica por $\\frac{20}{2} = 10$ para obtener $860$."
            ],
            "result": "$S_{20} = 860$",
            "simple": "Metes $a_1$, $d$ y $n$ directo en la fórmula extendida y sale la suma de un golpe."
          }
        ]
      },
      {
        "title": "Suma parcial e infinita de una Progresión Geométrica convergente",
        "problem": "Para la progresión geométrica $12, 6, 3, \\frac{3}{2}, \\dots$, calcula la suma de los primeros $5$ términos $S_5$ y la suma infinita $S_\\infty$.",
        "methodId": "progresion-geometrica",
        "finalAnswer": "$S_5 = \\frac{93}{4} = 23.25$ y $S_\\infty = 24$",
        "steps": [
          {
            "title": "Determinar el primer término $a_1$ y la razón constante $r$",
            "math": "a_1 = 12 \\quad ; \\quad r = \\frac{6}{12} = \\frac{1}{2} \\quad \\left(\\text{verificación: } \\frac{3}{6} = \\frac{1}{2}\\right)",
            "reason": "Cada término es exactamente la mitad del anterior."
          },
          {
            "title": "Calcular la suma parcial $S_5$",
            "math": "S_5 = a_1 \\frac{1 - r^5}{1 - r} = 12 \\cdot \\frac{1 - (1/2)^5}{1 - 1/2} = 12 \\cdot \\frac{31/32}{1/2}",
            "reason": "Usamos la forma $\\frac{1 - r^n}{1 - r}$ porque resulta positiva cuando $0 < r < 1$."
          },
          {
            "title": "Simplificar la fracción exacta de $S_5$",
            "math": "S_5 = 24 \\cdot \\frac{31}{32} = \\frac{3 \\cdot 31}{4} = \\frac{93}{4} = 23.25",
            "reason": "Dividir entre $\\frac{1}{2}$ equivale a multiplicar por $2$, y luego simplificamos $\\frac{24}{32} = \\frac{3}{4}$."
          },
          {
            "title": "Verificar convergencia ($|r| < 1$) y calcular $S_\\infty$",
            "math": "|r| = \\frac{1}{2} < 1 \\implies S_\\infty = \\frac{a_1}{1 - r} = \\frac{12}{1 - 1/2} = 24",
            "reason": "Al ser $|r| < 1$, el residuo $12(1/2)^n$ tiende a $0$ y la suma total se acerca al techo exacto $24$."
          }
        ],
        "simple": "Cada número se parte a la mitad ($r = 1/2$). Con $5$ términos ya sumaste $23.25$, y aunque sigas sumando mitades infinitamente nunca pasarás de $24$.",
        "alternativeMethods": [
          {
            "methodId": "progresion-geometrica",
            "badge": "Método 2 · Suma explícita y resto infinito",
            "title": "Sumar los $5$ términos y verificar $S_\\infty - S_5 = a_6/(1-r)$",
            "when": "Útil para verificar aritméticamente resultados con pocos términos.",
            "steps": [
              "Lista los $5$ términos: $12 + 6 + 3 + \\frac{3}{2} + \\frac{3}{4}$.",
              "Agrupa enteros y fracciones: $21 + \\frac{6 + 3}{4} = 21 + \\frac{9}{4} = \\frac{93}{4} = 23.25$.",
              "Observa que la cola restante empieza en $a_6 = \\frac{3}{8}$, cuya suma infinita es $\\frac{3/8}{1/2} = \\frac{3}{4} = 0.75$, y $23.25 + 0.75 = 24$."
            ],
            "result": "$S_5 = \\frac{93}{4}$, $S_\\infty = 24$",
            "simple": "Sumar los cinco números a mano da $23.25$, y justo lo que falta para $24$ ($0.75$) es la suma infinita de la cola sobrante."
          },
          {
            "methodId": "sumas-telescopicas",
            "badge": "Método 3 · Diferencia telescópica de potencias",
            "title": "Escribir $12(1/2)^{k-1} = 24\\left[(1/2)^{k-1} - (1/2)^k\\right]$",
            "when": "Muestra la conexión profunda entre series geométricas y cancelación telescópica.",
            "steps": [
              "Observa que $(1/2)^{k-1} - (1/2)^k = (1/2)^{k-1}(1 - 1/2) = \\frac{1}{2}(1/2)^{k-1}$.",
              "Multiplica por $24$: cada término vale $24\\left[(1/2)^{k-1} - (1/2)^k\\right]$.",
              "Al sumar de $k=1$ a $5$ todo se cancela salvo $24\\left[1 - (1/2)^5\\right] = 24 \\cdot \\frac{31}{32} = \\frac{93}{4}$, y cuando $n \\to \\infty$ queda $24(1 - 0) = 24$."
            ],
            "result": "$S_5 = \\frac{93}{4}$ y $S_\\infty = 24$",
            "simple": "Como cada término es la diferencia entre dos potencias consecutivas multiplicada por $24$, la suma se colapsa en un solo paso."
          }
        ]
      },
      {
        "title": "Evaluación de una sumatoria cuadrática mediante linealidad",
        "problem": "Calcula el valor exacto de la sumatoria $\\displaystyle \\sum_{k=1}^{10} (3k^2 - 2k + 1)$.",
        "methodId": "propiedades-sumatoria",
        "finalAnswer": "$1055$",
        "steps": [
          {
            "title": "Aplicar la linealidad de la notación sigma",
            "math": "\\sum_{k=1}^{10} (3k^2 - 2k + 1) = 3\\sum_{k=1}^{10} k^2 - 2\\sum_{k=1}^{10} k + \\sum_{k=1}^{10} 1",
            "reason": "La suma de una combinación lineal es la combinación lineal de las sumas individuales."
          },
          {
            "title": "Evaluar la suma de cuadrados $\\sum_{k=1}^{10} k^2$",
            "math": "\\sum_{k=1}^{10} k^2 = \\frac{10(10 + 1)(2\\cdot 10 + 1)}{6} = \\frac{10 \\cdot 11 \\cdot 21}{6} = 385",
            "reason": "Aplicamos la fórmula notable de Faulhaber para $n = 10$."
          },
          {
            "title": "Evaluar la suma lineal y la suma de la constante",
            "math": "\\sum_{k=1}^{10} k = \\frac{10 \\cdot 11}{2} = 55 \\quad ; \\quad \\sum_{k=1}^{10} 1 = 10",
            "reason": "El término constante $1$ se suma diez veces."
          },
          {
            "title": "Combinar los tres resultados parciales",
            "math": "3(385) - 2(55) + 10 = 1155 - 110 + 10 = 1055",
            "reason": "Efectuamos primero los productos y luego las sumas y restas en orden."
          }
        ],
        "simple": "Partes la sumatoria en tres piezas fáciles: los cuadrados suman $385$, los enteros suman $55$ y el $1$ repetido diez veces suma $10$. Luego haces $3(385) - 2(55) + 10 = 1055$.",
        "alternativeMethods": [
          {
            "methodId": "sumas-telescopicas",
            "badge": "Método 2 · Identidad cúbica telescópica",
            "title": "Reconocer $3k^2 - 3k + 1 = k^3 - (k-1)^3$",
            "when": "Brillante cuando notas que $3k^2 - 2k + 1$ está a solo $+k$ de una diferencia de cubos perfecta.",
            "steps": [
              "Reescribe $3k^2 - 2k + 1 = (3k^2 - 3k + 1) + k = \\big[k^3 - (k-1)^3\\big] + k$.",
              "La parte telescópica $\\sum_{k=1}^{10} \\big[k^3 - (k-1)^3\\big]$ colapsa a $10^3 - 0^3 = 1000$.",
              "Suma la parte lineal $\\sum_{k=1}^{10} k = 55$: total $1000 + 55 = 1055$."
            ],
            "result": "$1055$",
            "simple": "Separas la expresión en una diferencia de cubos que se cancela casi entera ($1000$) más la suma de $1$ a $10$ ($55$)."
          },
          {
            "methodId": "progresion-aritmetica",
            "badge": "Método 3 · Separar parte cuadrática y progresión aritmética",
            "title": "Tratar $-2k + 1$ como una PA de $10$ términos",
            "when": "Práctico si prefieres usar la fórmula de PA para la parte lineal.",
            "steps": [
              "Calcula la parte cuadrática: $3\\sum_{k=1}^{10} k^2 = 3(385) = 1155$.",
              "Para $b_k = -2k + 1$, el primero es $b_1 = -1$ y el décimo es $b_{10} = -19$.",
              "La suma de esa PA es $\\frac{10(-1 + (-19))}{2} = -100$; finalmente $1155 - 100 = 1055$."
            ],
            "result": "$1055$",
            "simple": "Juntas los términos $-2k + 1$ en una sola progresión aritmética que suma $-100$ y se la restas a $1155$."
          }
        ]
      },
      {
        "title": "Combinaciones y coeficiente específico del Binomio de Newton",
        "problem": "a) ¿De cuántas maneras se puede elegir un comité de $3$ personas de un grupo de $8$? b) Halla el coeficiente de $x^2$ en el desarrollo de $(2x + 3)^4$.",
        "methodId": "combinaciones-binomio",
        "finalAnswer": "a) $56$ comités; b) coeficiente $= 216$",
        "steps": [
          {
            "title": "Confirmar si el orden importa en la selección del comité",
            "math": "\\binom{8}{3} = \\frac{8!}{3!\\,(8 - 3)!} = \\frac{8!}{3!\\,5!}",
            "reason": "Un comité sin cargos específicos es un subconjunto: elegir {Ana, Luis, Eva} es igual a {Eva, Ana, Luis}."
          },
          {
            "title": "Simplificar el coeficiente binomial $\\binom{8}{3}$",
            "math": "\\binom{8}{3} = \\frac{8 \\cdot 7 \\cdot 6}{3 \\cdot 2 \\cdot 1} = 8 \\cdot 7 = 56",
            "reason": "Cancelamos $5!$ del numerador y denominador, y $3 \\cdot 2 = 6$ se cancela con $6$."
          },
          {
            "title": "Plantear el término general de $(2x + 3)^4$",
            "math": "T_{k+1} = \\binom{4}{k} (2x)^{4-k} (3)^k",
            "reason": "Por el Teorema del Binomio de Newton, el exponente de $x$ es $4 - k$."
          },
          {
            "title": "Igualar exponentes ($4 - k = 2 \\implies k = 2$) y calcular el coeficiente",
            "math": "T_3 = \\binom{4}{2} (2x)^2 (3)^2 = 6 \\cdot 4x^2 \\cdot 9 = 216x^2",
            "reason": "El coeficiente buscado es $\\binom{4}{2} \\cdot 2^2 \\cdot 3^2 = 6 \\cdot 4 \\cdot 9 = 216$."
          }
        ],
        "simple": "Para el comité no importa el orden, así que usamos combinaciones ($56$). En $(2x+3)^4$, para obtener $x^2$ elegimos dos veces $(2x)$ y dos veces $3$, multiplicado por las $6$ formas de combinarlos: $6 \\cdot 4 \\cdot 9 = 216$.",
        "alternativeMethods": [
          {
            "methodId": "principios-conteo-permutaciones",
            "badge": "Método 2 · Permutaciones divididas por ordenamientos",
            "title": "Calcular $P(8, 3)$ y eliminar los $3!$ órdenes repetidos",
            "when": "Ayuda a entender por qué la fórmula de combinaciones divide exactamente entre $r!$.",
            "steps": [
              "Cuenta las filas ordenadas de $3$ personas de $8$: $P(8, 3) = 8 \\times 7 \\times 6 = 336$.",
              "Cada mismo trío aparece ordenado de $3! = 6$ formas distintas dentro de esas $336$.",
              "Divide para eliminar repeticiones: $\\frac{336}{6} = 56$ comités."
            ],
            "result": "$56$ comités",
            "simple": "Primero cuentas como si el orden importara ($336$) y luego divides entre las $6$ formas de revolver a las mismas $3$ personas."
          },
          {
            "methodId": "combinaciones-binomio",
            "badge": "Método 3 · Triángulo de Pascal para $(2x+3)^4$",
            "title": "Leer la fila $n = 4$ de Pascal ($1, 4, 6, 4, 1$)",
            "when": "Rapidísimo para exponentes pequeños ($n \\le 6$) sin calcular factoriales.",
            "steps": [
              "Construye la fila $4$ del Triángulo de Pascal: $1, 4, 6, 4, 1$.",
              "El término central corresponde al coeficiente binomial $6$, con potencias $(2x)^2$ y $3^2$.",
              "Multiplica: $6 \\cdot 4 \\cdot 9 = 216$."
            ],
            "result": "Coeficiente $= 216$",
            "simple": "La fila $4$ de Pascal es $1, 4, 6, 4, 1$; el del medio es $6$, que multiplica a $2^2$ y $3^2$."
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "title": "Usar $n$ en lugar de $n - 1$ en el término general de una progresión",
        "wrong": "$a_n = a_1 + n \\cdot d$ o $a_n = a_1 \\cdot r^n$",
        "right": "$a_n = a_1 + (n - 1)d$ y $a_n = a_1 \\cdot r^{n-1}$",
        "advice": "El primer término $a_1$ corresponde a $0$ pasos desde el inicio, por eso el término $n$-ésimo lleva $(n - 1)$ saltos.",
        "explanation": "El primer término $a_1$ corresponde a $0$ pasos desde el inicio, por eso el término $n$-ésimo lleva $(n - 1)$ saltos.",
        "simple": "Para llegar al escalón $10$ desde el escalón $1$ solo subes $9$ escalones, no $10$. Prueba siempre tu fórmula con $n = 1$ para ver si te devuelve $a_1$.",
        "methodId": "progresion-aritmetica"
      },
      {
        "title": "Aplicar la fórmula de suma infinita $S_\\infty = \\frac{a_1}{1-r}$ cuando $|r| \\ge 1$",
        "wrong": "Para $1 + 2 + 4 + 8 + \\dots$ ($r = 2$), escribir $S_\\infty = \\frac{1}{1 - 2} = -1$.",
        "right": "Como $|r| = 2 \\ge 1$, la serie geométrica diverge a $+\\infty$ y la fórmula no es aplicable.",
        "advice": "Comprueba SIEMPRE la condición de convergencia $|r| < 1$ antes de usar $S_\\infty = \\frac{a_1}{1 - r}$.",
        "explanation": "Comprueba SIEMPRE la condición de convergencia $|r| < 1$ antes de usar $S_\\infty = \\frac{a_1}{1 - r}$.",
        "simple": "Sumar números positivos cada vez más grandes jamás puede dar $-1$. La fórmula infinita solo sirve cuando los términos se achican ($-1 < r < 1$).",
        "methodId": "progresion-geometrica"
      },
      {
        "title": "Confundir permutaciones con combinaciones",
        "wrong": "Calcular el número de equipos de $3$ personas entre $10$ como $10 \\times 9 \\times 8 = 720$.",
        "right": "Como no hay jerarquía ni orden en el equipo, usar $\\binom{10}{3} = \\frac{10 \\times 9 \\times 8}{3!} = 120$.",
        "advice": "Hazte la prueba del intercambio: si cambiar de lugar a dos elegidos genera el mismo resultado, divide entre $r!$ (usa combinaciones).",
        "explanation": "Hazte la prueba del intercambio: si cambiar de lugar a dos elegidos genera el mismo resultado, divide entre $r!$ (usa combinaciones).",
        "simple": "Si intercambias a Juan y María y sigue siendo el mismo comité, estás contando de más si no divides entre $r!$.",
        "methodId": "combinaciones-binomio"
      },
      {
        "title": "Evaluar $\\sum_{k=1}^{n} c$ como $c$ en lugar de $n \\cdot c$",
        "wrong": "$\\sum_{k=1}^{10} (2k + 3) = 2\\sum_{k=1}^{10} k + 3 = 113$",
        "right": "$\\sum_{k=1}^{10} (2k + 3) = 2\\sum_{k=1}^{10} k + \\sum_{k=1}^{10} 3 = 110 + 30 = 140$",
        "advice": "Una constante dentro de una sumatoria de $n$ términos se suma $n$ veces, aportando $n \\cdot c$.",
        "explanation": "Una constante dentro de una sumatoria de $n$ términos se suma $n$ veces, aportando $n \\cdot c$.",
        "simple": "El $+3$ aparece en cada uno de los $10$ renglones que estás sumando, así que aporta $10 \\times 3 = 30$, no solo $3$.",
        "methodId": "propiedades-sumatoria"
      }
    ],
    "exercises": [
      {
        "id": "arit-3-ex1",
        "level": "basico",
        "statement": "En una progresión aritmética el primer término es $a_1 = 4$ y la diferencia común es $d = 3$. Calcula el decimoquinto término $a_{15}$.",
        "answer": "46",
        "alternatives": ["46"],
        "placeholder": "Valor de a_15...",
        "whyCorrect": "Aplicando $a_n = a_1 + (n - 1)d$ con $n = 15$ obtenemos $a_{15} = 4 + 14(3) = 4 + 42 = 46$.",
        "reviewTip": "Recuerda multiplicar la diferencia $d$ por $(n - 1)$ y no por $n$.",
        "hints": [
          "Identifica los datos: $a_1 = 4$, $d = 3$ y posición $n = 15$.",
          "Sustituye en la fórmula del término general: $a_{15} = a_1 + (15 - 1)d$.",
          "Calcula $4 + 14 \\cdot 3$."
        ],
        "solutionSteps": [
          "Escribimos la fórmula general de una PA: $a_n = a_1 + (n - 1)d$.",
          "Sustituimos $a_1 = 4$, $d = 3$ y $n = 15$: $a_{15} = 4 + 14(3)$.",
          "Operamos: $a_{15} = 4 + 42 = 46$."
        ],
        "methodId": "progresion-aritmetica",
        "hintsByMethod": {
          "progresion-aritmetica": [
            "Identifica los datos: $a_1 = 4$, $d = 3$ y posición $n = 15$.",
            "Sustituye en la fórmula del término general: $a_{15} = a_1 + (15 - 1)d$.",
            "Calcula $4 + 14 \\cdot 3$."
          ],
          "propiedades-sumatoria": [
            "Puedes ver $a_{15}$ como $a_1 + \\sum_{k=1}^{14} 3$.",
            "La sumatoria de la constante $3$ catorce veces vale $14 \\cdot 3 = 42$.",
            "Suma el término inicial $4 + 42$."
          ]
        }
      },
      {
        "id": "arit-3-ex2",
        "level": "basico",
        "statement": "Calcula la suma $S_{10}$ de los primeros $10$ términos de la progresión aritmética $2, 5, 8, 11, \\dots$",
        "answer": "155",
        "alternatives": ["155"],
        "placeholder": "Valor de S_10...",
        "whyCorrect": "Tenemos $a_1 = 2$, $d = 3$ y $a_{10} = 2 + 9(3) = 29$, por lo que $S_{10} = \\frac{10(2 + 29)}{2} = 5 \\cdot 31 = 155$.",
        "reviewTip": "Encuentra primero $a_{10}$ y luego aplica $S_n = \\frac{n(a_1 + a_n)}{2}$.",
        "hints": [
          "Halla la diferencia común $d = 5 - 2 = 3$.",
          "Calcula el décimo término: $a_{10} = 2 + 9(3) = 29$.",
          "Aplica $S_{10} = \\frac{10(2 + 29)}{2}$."
        ],
        "solutionSteps": [
          "Identificamos $a_1 = 2$ y $d = 5 - 2 = 3$.",
          "Hallamos el décimo término: $a_{10} = 2 + (10 - 1)(3) = 29$.",
          "Aplicamos la suma de Gauss: $S_{10} = \\frac{10(2 + 29)}{2} = 5 \\cdot 31 = 155$."
        ],
        "methodId": "progresion-aritmetica",
        "hintsByMethod": {
          "progresion-aritmetica": [
            "Halla la diferencia común $d = 5 - 2 = 3$.",
            "Calcula el décimo término: $a_{10} = 2 + 9(3) = 29$.",
            "Aplica $S_{10} = \\frac{10(2 + 29)}{2}$."
          ],
          "propiedades-sumatoria": [
            "El término general es $a_k = 3k - 1$, así que $S_{10} = \\sum_{k=1}^{10} (3k - 1)$.",
            "Separa: $3\\sum_{k=1}^{10} k - \\sum_{k=1}^{10} 1 = 3(55) - 10$.",
            "Calcula $165 - 10$."
          ]
        }
      },
      {
        "id": "arit-3-ex3",
        "level": "intermedio",
        "statement": "Calcula la suma exacta de la serie geométrica infinita $9 + 3 + 1 + \\frac{1}{3} + \\dots$",
        "answer": "27/2",
        "alternatives": ["27/2", "13.5", "\\frac{27}{2}"],
        "placeholder": "Ej: 27/2 o 13.5",
        "whyCorrect": "Con $a_1 = 9$ y $r = \\frac{1}{3}$ ($|r| < 1$), la suma infinita es $S_\\infty = \\frac{9}{1 - 1/3} = \\frac{9}{2/3} = \\frac{27}{2} = 13.5$.",
        "reviewTip": "Verifica que $|r| < 1$ y divide $a_1$ entre $(1 - r)$ cuidadosamente.",
        "hints": [
          "Encuentra la razón constante $r = \\frac{3}{9} = \\frac{1}{3}$.",
          "Como $|r| = \\frac{1}{3} < 1$, la serie converge y aplica $S_\\infty = \\frac{a_1}{1 - r}$.",
          "Calcula $\\frac{9}{1 - 1/3} = \\frac{9}{2/3}$."
        ],
        "solutionSteps": [
          "Identificamos $a_1 = 9$ y razón $r = \\frac{3}{9} = \\frac{1}{3}$.",
          "Verificamos convergencia: $|r| = \\frac{1}{3} < 1$.",
          "Aplicamos la fórmula: $S_\\infty = \\frac{9}{1 - 1/3} = \\frac{9}{2/3} = \\frac{27}{2} = 13.5$."
        ],
        "methodId": "progresion-geometrica",
        "hintsByMethod": {
          "progresion-geometrica": [
            "Encuentra la razón constante $r = \\frac{3}{9} = \\frac{1}{3}$.",
            "Como $|r| = \\frac{1}{3} < 1$, la serie converge y aplica $S_\\infty = \\frac{a_1}{1 - r}$.",
            "Calcula $\\frac{9}{1 - 1/3} = \\frac{9}{2/3}$."
          ],
          "sumas-telescopicas": [
            "Si llamas $S$ a la suma infinita, nota que $\\frac{1}{3}S = 3 + 1 + \\frac{1}{3} + \\dots = S - 9$.",
            "Despeja $\\frac{2}{3}S = 9$.",
            "Multiplica por $\\frac{3}{2}$ para obtener $S = \\frac{27}{2}$."
          ]
        }
      },
      {
        "id": "arit-3-ex4",
        "level": "intermedio",
        "statement": "Evalúa la sumatoria $\\displaystyle \\sum_{k=1}^{8} (2k + 1)$.",
        "answer": "80",
        "alternatives": ["80"],
        "placeholder": "Resultado numérico...",
        "whyCorrect": "Separando por linealidad: $2\\sum_{k=1}^{8} k + \\sum_{k=1}^{8} 1 = 2\\left(\\frac{8 \\cdot 9}{2}\\right) + 8 = 72 + 8 = 80$.",
        "reviewTip": "No olvides que $\\sum_{k=1}^{8} 1 = 8$, no $1$.",
        "hints": [
          "Separa la sumatoria: $2\\sum_{k=1}^{8} k + \\sum_{k=1}^{8} 1$.",
          "Usa $\\sum_{k=1}^{8} k = \\frac{8 \\cdot 9}{2} = 36$.",
          "Evalúa $2(36) + 8$."
        ],
        "solutionSteps": [
          "Aplicamos linealidad: $\\sum_{k=1}^{8} (2k + 1) = 2\\sum_{k=1}^{8} k + \\sum_{k=1}^{8} 1$.",
          "Sustituimos las fórmulas notables: $2\\cdot\\frac{8 \\cdot 9}{2} + 8 = 72 + 8$.",
          "Obtenemos el resultado final: $80$."
        ],
        "methodId": "propiedades-sumatoria",
        "hintsByMethod": {
          "propiedades-sumatoria": [
            "Separa la sumatoria: $2\\sum_{k=1}^{8} k + \\sum_{k=1}^{8} 1$.",
            "Usa $\\sum_{k=1}^{8} k = \\frac{8 \\cdot 9}{2} = 36$.",
            "Evalúa $2(36) + 8$."
          ],
          "progresion-aritmetica": [
            "Los términos forman la PA $3, 5, 7, \\dots, 17$ de $n = 8$ términos.",
            "Usa $S_8 = \\frac{8(a_1 + a_8)}{2} = \\frac{8(3 + 17)}{2}$.",
            "Calcula $4 \\cdot 20 = 80$."
          ],
          "sumas-telescopicas": [
            "Nota que $2k + 1 = (k + 1)^2 - k^2$.",
            "La suma telescópica de $k = 1$ a $8$ se reduce a $(8 + 1)^2 - 1^2$.",
            "Calcula $9^2 - 1 = 81 - 1 = 80$."
          ]
        }
      },
      {
        "id": "arit-3-ex5",
        "level": "avanzado",
        "statement": "¿De cuántas formas distintas se pueden elegir $3$ libros diferentes de una estantería que contiene $10$ libros distintos (sin importar el orden de selección)?",
        "answer": "120",
        "alternatives": ["120"],
        "placeholder": "Número de formas...",
        "whyCorrect": "Como el orden no importa, usamos combinaciones: $\\binom{10}{3} = \\frac{10 \\cdot 9 \\cdot 8}{3 \\cdot 2 \\cdot 1} = 10 \\cdot 3 \\cdot 4 = 120$.",
        "reviewTip": "Cuando el orden de los elementos elegidos no importa, usa $\\binom{n}{r} = \\frac{n!}{r!(n-r)!}$.",
        "hints": [
          "El orden en que eliges los $3$ libros no cambia el conjunto elegido: es una combinación.",
          "Plantea $\\binom{10}{3} = \\frac{10!}{3!\\,7!} = \\frac{10 \\cdot 9 \\cdot 8}{3 \\cdot 2 \\cdot 1}$.",
          "Simplifica $\\frac{9}{3} = 3$ y $\\frac{8}{2} = 4$, luego multiplica $10 \\cdot 3 \\cdot 4$."
        ],
        "solutionSteps": [
          "Al no importar el orden de selección, aplicamos combinaciones $\\binom{10}{3}$.",
          "Expandimos y cancelamos $7!$: $\\binom{10}{3} = \\frac{10 \\cdot 9 \\cdot 8}{3 \\cdot 2 \\cdot 1}$.",
          "Simplificamos: $10 \\cdot 3 \\cdot 4 = 120$ formas distintas."
        ],
        "methodId": "combinaciones-binomio",
        "hintsByMethod": {
          "combinaciones-binomio": [
            "El orden en que eliges los $3$ libros no cambia el conjunto elegido: es una combinación.",
            "Plantea $\\binom{10}{3} = \\frac{10!}{3!\\,7!} = \\frac{10 \\cdot 9 \\cdot 8}{3 \\cdot 2 \\cdot 1}$.",
            "Simplifica $\\frac{9}{3} = 3$ y $\\frac{8}{2} = 4$, luego multiplica $10 \\cdot 3 \\cdot 4$."
          ],
          "principios-conteo-permutaciones": [
            "Primero cuenta selecciones ordenadas: $P(10, 3) = 10 \\cdot 9 \\cdot 8 = 720$.",
            "Cada grupo de $3$ libros se repitió $3! = 6$ veces en distinto orden.",
            "Divide $\\frac{720}{6} = 120$."
          ]
        }
      },
      {
        "id": "arit-3-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Dada la progresión aritmética $a_n = 7 + 4(n - 1)$, calcula la suma parcial $S_{12} = \\displaystyle\\sum_{n=1}^{12} a_n$.",
        "answer": "348",
        "alternatives": [
          "348"
        ],
        "placeholder": "Valor de S_12...",
        "whyCorrect": "El primer término es $a_1 = 7$ y el duodécimo es $a_{12} = 7 + 4(11) = 51$, por lo que $S_{12} = \\frac{12(7 + 51)}{2} = 6 \\cdot 58 = 348$.",
        "reviewTip": "Usa $S_n = \\frac{n(a_1 + a_n)}{2}$ verificando antes $a_1$ y $a_{12}$ con $n - 1 = 11$.",
        "hints": [
          "Evalúa el primer término $a_1 = 7 + 4(0) = 7$ y el último término $a_{12} = 7 + 4(11)$.",
          "Como $a_{12} = 7 + 44 = 51$, aplica la fórmula de suma parcial $S_n = \\frac{n(a_1 + a_n)}{2}$.",
          "Calcula $S_{12} = \\frac{12(7 + 51)}{2} = 6 \\cdot 58$."
        ],
        "solutionSteps": [
          "Calculamos los extremos de la progresión: $a_1 = 7$ y $a_{12} = 7 + 4(12 - 1) = 7 + 44 = 51$.",
          "Aplicamos la fórmula de suma de una progresión aritmética: $S_{12} = \\frac{12(a_1 + a_{12})}{2} = \\frac{12(7 + 51)}{2}$.",
          "Simplificamos: $S_{12} = 6 \\cdot 58 = 348$."
        ],
        "methodId": "progresion-aritmetica",
        "hintsByMethod": {
          "progresion-aritmetica": [
            "Evalúa el primer término $a_1 = 7 + 4(0) = 7$ y el último término $a_{12} = 7 + 4(11)$.",
            "Como $a_{12} = 7 + 44 = 51$, aplica la fórmula de suma parcial $S_n = \\frac{n(a_1 + a_n)}{2}$.",
            "Calcula $S_{12} = \\frac{12(7 + 51)}{2} = 6 \\cdot 58$."
          ],
          "propiedades-sumatoria": [
            "Simplifica el término general: $a_n = 4n + 3$, y aplica linealidad: $\\sum_{n=1}^{12} (4n + 3) = 4\\sum_{n=1}^{12} n + \\sum_{n=1}^{12} 3$.",
            "Usa $\\sum_{n=1}^{12} n = \\frac{12 \\cdot 13}{2} = 78$ y $\\sum_{n=1}^{12} 3 = 36$.",
            "Combina ambos términos: $4(78) + 36 = 312 + 36 = 348$."
          ]
        }
      },
      {
        "id": "arit-3-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Evalúa la sumatoria: $$\\sum_{k=1}^{6} (3k^2 - 2k)$$",
        "answer": "231",
        "alternatives": [
          "231"
        ],
        "placeholder": "Valor exacto...",
        "whyCorrect": "Por linealidad y fórmulas de potencias, $3\\sum_{k=1}^6 k^2 - 2\\sum_{k=1}^6 k = 3(91) - 2(21) = 273 - 42 = 231$.",
        "reviewTip": "Separa la sumatoria en $3\\sum k^2 - 2\\sum k$ y aplica $\\sum_{k=1}^n k^2 = \\frac{n(n+1)(2n+1)}{6}$ y $\\sum_{k=1}^n k = \\frac{n(n+1)}{2}$.",
        "hints": [
          "Aplica la propiedad de linealidad: $\\sum_{k=1}^6 (3k^2 - 2k) = 3\\sum_{k=1}^6 k^2 - 2\\sum_{k=1}^6 k$.",
          "Calcula $\\sum_{k=1}^6 k^2 = \\frac{6 \\cdot 7 \\cdot 13}{6} = 91$ y $\\sum_{k=1}^6 k = \\frac{6 \\cdot 7}{2} = 21$.",
          "Sustituye los valores obtenidos y calcula $3(91) - 2(21)$."
        ],
        "solutionSteps": [
          "Aplicamos linealidad: $\\sum_{k=1}^{6} (3k^2 - 2k) = 3\\sum_{k=1}^{6} k^2 - 2\\sum_{k=1}^{6} k$.",
          "Evaluamos cada suma notable con $n = 6$: $\\sum_{k=1}^{6} k^2 = \\frac{6(7)(13)}{6} = 91$ y $\\sum_{k=1}^{6} k = \\frac{6(7)}{2} = 21$.",
          "Sustituimos y restamos: $3(91) - 2(21) = 273 - 42 = 231$."
        ],
        "methodId": "propiedades-sumatoria",
        "hintsByMethod": {
          "propiedades-sumatoria": [
            "Aplica la propiedad de linealidad: $\\sum_{k=1}^6 (3k^2 - 2k) = 3\\sum_{k=1}^6 k^2 - 2\\sum_{k=1}^6 k$.",
            "Calcula $\\sum_{k=1}^6 k^2 = \\frac{6 \\cdot 7 \\cdot 13}{6} = 91$ y $\\sum_{k=1}^6 k = \\frac{6 \\cdot 7}{2} = 21$.",
            "Sustituye los valores obtenidos y calcula $3(91) - 2(21)$."
          ],
          "progresion-aritmetica": [
            "La parte lineal $-2\\sum_{k=1}^6 k$ es una progresión aritmética de suma $-2 \\cdot 21 = -42$.",
            "Suma los seis cuadrados multiplicados por $3$: $3(1 + 4 + 9 + 16 + 25 + 36) = 3(91) = 273$.",
            "Combina ambos resultados: $273 - 42 = 231$."
          ]
        }
      },
      {
        "id": "arit-3-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Calcula el valor exacto de la suma telescópica: $$\\sum_{k=1}^{9} \\frac{1}{k(k + 1)}$$",
        "answer": "9/10",
        "alternatives": [
          "9/10",
          "0.9",
          "\\frac{9}{10}"
        ],
        "placeholder": "Fracción exacta (ej. a/b)...",
        "whyCorrect": "Descomponiendo $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$, todos los términos intermedios se cancelan en cascada y queda $1 - \\frac{1}{10} = \\frac{9}{10}$.",
        "reviewTip": "Verifica la descomposición en fracciones parciales $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$ y conserva únicamente el primer término positivo y el último negativo.",
        "hints": [
          "Descompón el término general en fracciones parciales: $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$.",
          "Escribe los primeros y últimos términos de la suma: $\\left(1 - \\frac{1}{2}\\right) + \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\dots + \\left(\\frac{1}{9} - \\frac{1}{10}\\right)$.",
          "Cancela los términos intermedios opuestos y evalúa $1 - \\frac{1}{10}$."
        ],
        "solutionSteps": [
          "Aplicamos descomposición en fracciones parciales: $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$.",
          "Expandimos la suma telescópica: $$\\sum_{k=1}^{9} \\left(\\frac{1}{k} - \\frac{1}{k+1}\\right) = \\left(1 - \\frac{1}{2}\\right) + \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\dots + \\left(\\frac{1}{9} - \\frac{1}{10}\\right)$$",
          "Tras la cancelación en cascada sobreviven solo los extremos: $1 - \\frac{1}{10} = \\frac{9}{10}$."
        ],
        "methodId": "sumas-telescopicas",
        "hintsByMethod": {
          "sumas-telescopicas": [
            "Descompón el término general en fracciones parciales: $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$.",
            "Escribe los primeros y últimos términos de la suma: $\\left(1 - \\frac{1}{2}\\right) + \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\dots + \\left(\\frac{1}{9} - \\frac{1}{10}\\right)$.",
            "Cancela los términos intermedios opuestos y evalúa $1 - \\frac{1}{10}$."
          ],
          "propiedades-sumatoria": [
            "Aplica la fórmula telescópica $\\sum_{k=1}^{n} (b_k - b_{k+1}) = b_1 - b_{n+1}$ con $b_k = \\frac{1}{k}$.",
            "Evalúa en los extremos para $n = 9$: $b_1 = 1$ y $b_{10} = \\frac{1}{10}$.",
            "Resta ambos valores: $1 - \\frac{1}{10} = \\frac{9}{10}$."
          ]
        }
      },
      {
        "id": "arit-3-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "sumas-telescopicas",
        "statement": "Calcula el valor exacto de la suma telescópica (como fracción irreducible): $$\\sum_{k=1}^{15} \\frac{2}{(2k - 1)(2k + 1)}$$",
        "answer": "30/31",
        "alternatives": [
          "30/31"
        ],
        "placeholder": "Fracción irreducible (ej. 30/31)...",
        "whyCorrect": "Descomponiendo en fracciones parciales, $\\frac{2}{(2k-1)(2k+1)} = \\frac{1}{2k-1} - \\frac{1}{2k+1}$. Al sumar de $k=1$ a $15$, todos los términos intermedios se cancelan y sobreviven $1 - \\frac{1}{31} = \\frac{30}{31}$.",
        "reviewTip": "Cuando el numerador coincide con la diferencia entre los dos factores del denominador ($(2k+1) - (2k-1) = 2$), la fracción se separa directamente en una resta telescópica.",
        "hints": [
          "Comprueba la identidad de fracciones parciales: $\\frac{1}{2k - 1} - \\frac{1}{2k + 1} = \\frac{(2k + 1) - (2k - 1)}{(2k - 1)(2k + 1)} = \\frac{2}{(2k - 1)(2k + 1)}$.",
          "Escribe los primeros términos: $\\left(1 - \\frac{1}{3}\\right) + \\left(\\frac{1}{3} - \\frac{1}{5}\\right) + \\cdots + \\left(\\frac{1}{29} - \\frac{1}{31}\\right)$.",
          "Cancela los términos opuestos consecutivos y calcula $1 - \\frac{1}{31}$."
        ],
        "solutionSteps": [
          "Descomponemos el término general: $\\frac{2}{(2k - 1)(2k + 1)} = \\frac{1}{2k - 1} - \\frac{1}{2k + 1}$ ($\\because (2k+1)-(2k-1) = 2$ y $2k \\pm 1 \\neq 0$ para $k \\ge 1$).",
          "Aplicamos la propiedad telescópica $\\sum_{k=1}^{n}(b_k - b_{k+1}) = b_1 - b_{n+1}$ con $b_k = \\frac{1}{2k - 1}$ y $n = 15$.",
          "Evaluamos los extremos: $b_1 - b_{16} = \\frac{1}{1} - \\frac{1}{2(15) + 1} = 1 - \\frac{1}{31} = \\frac{30}{31} \\implies \\therefore\\; \\frac{30}{31} \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "sumas-telescopicas": [
            "Comprueba la identidad de fracciones parciales: $\\frac{1}{2k - 1} - \\frac{1}{2k + 1} = \\frac{(2k + 1) - (2k - 1)}{(2k - 1)(2k + 1)} = \\frac{2}{(2k - 1)(2k + 1)}$.",
            "Escribe los primeros términos: $\\left(1 - \\frac{1}{3}\\right) + \\left(\\frac{1}{3} - \\frac{1}{5}\\right) + \\cdots + \\left(\\frac{1}{29} - \\frac{1}{31}\\right)$.",
            "Cancela los términos opuestos consecutivos y calcula $1 - \\frac{1}{31}$."
          ],
          "propiedades-sumatoria": [
            "Reescribe la sumatoria como diferencia de dos sumas: $\\sum_{k=1}^{15} \\frac{1}{2k - 1} - \\sum_{k=1}^{15} \\frac{1}{2k + 1}$.",
            "En la segunda suma desplaza el índice $j = k + 1$ (de $2$ a $16$) para notar que coincide con la primera desde $j = 2$ hasta $15$.",
            "Solo sobreviven el término $k = 1$ de la primera suma ($1$) y el término $j = 16$ de la segunda ($-\\frac{1}{31}$)."
          ]
        }
      },
      {
        "id": "arit-3-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "combinaciones-binomio",
        "statement": "Determina el término independiente de $x$ (constante, donde el exponente de $x$ es $0$) en el desarrollo binomial de $$\\left(x^2 + \\frac{2}{x}\\right)^6 \\quad (x \\neq 0)$$",
        "answer": "240",
        "alternatives": [
          "240"
        ],
        "placeholder": "Valor numérico del término independiente...",
        "whyCorrect": "El término general es $T_{k+1} = \\binom{6}{k}(x^2)^{6-k}(2x^{-1})^k = \\binom{6}{k}2^k x^{12-3k}$. Igualando $12 - 3k = 0 \\iff k = 4$, resulta $\\binom{6}{4} \\cdot 2^4 = 15 \\cdot 16 = 240$.",
        "reviewTip": "No desarrolles todo el binomio: escribe el término general $T_{k+1} = \\binom{n}{k}a^{n-k}b^k$, iguala el exponente total de $x$ a $0$ y evalúa solo ese coeficiente.",
        "hints": [
          "Escribe el término general del binomio de Newton: $T_{k+1} = \\binom{6}{k}(x^2)^{6-k}\\left(\\frac{2}{x}\\right)^k$.",
          "Agrupa las potencias de $x$: $x^{2(6-k)} \\cdot x^{-k} = x^{12 - 3k}$, e iguala $12 - 3k = 0$.",
          "Con $k = 4$, calcula el coeficiente $\\binom{6}{4} \\cdot 2^4 = 15 \\cdot 16$."
        ],
        "solutionSteps": [
          "Por el Teorema del Binomio ($x \\neq 0$), el término general es $T_{k+1} = \\binom{6}{k}(x^2)^{6-k}(2x^{-1})^k = \\binom{6}{k}2^k x^{12 - 3k}$ para $k \\in \\{0, 1, \\dots, 6\\}$.",
          "Imponemos que el exponente de $x$ sea cero: $12 - 3k = 0 \\iff 3k = 12 \\iff k = 4$.",
          "Evaluamos el coeficiente para $k = 4$: $\\binom{6}{4} \\cdot 2^4 = \\frac{6 \\cdot 5}{2} \\cdot 16 = 15 \\cdot 16 = 240$ ($\\because x^0 = 1$ para $x \\neq 0$) $\\implies \\therefore\\; 240 \\;\\blacksquare$"
        ],
        "hintsByMethod": {
          "combinaciones-binomio": [
            "Escribe el término general del binomio de Newton: $T_{k+1} = \\binom{6}{k}(x^2)^{6-k}\\left(\\frac{2}{x}\\right)^k$.",
            "Agrupa las potencias de $x$: $x^{2(6-k)} \\cdot x^{-k} = x^{12 - 3k}$, e iguala $12 - 3k = 0$.",
            "Con $k = 4$, calcula el coeficiente $\\binom{6}{4} \\cdot 2^4 = 15 \\cdot 16$."
          ],
          "principios-conteo-permutaciones": [
            "De los $6$ factores $\\left(x^2 + \\frac{2}{x}\\right)$, necesitas elegir $2$ veces $x^2$ (aporta $x^4$) y $4$ veces $\\frac{2}{x}$ (aporta $2^4 x^{-4}$) para que $x$ se cancele.",
            "El número de formas de escoger cuáles $4$ factores aportan $\\frac{2}{x}$ es $\\binom{6}{4} = 15$.",
            "Multiplica ese conteo por $2^4 = 16$: $15 \\times 16 = 240$."
          ]
        }
      }
    ],
    "quiz": [
      {
        "methodId": "progresion-aritmetica",
        "question": "Si una progresión aritmética tiene $a_1 = 7$ y $a_5 = 23$, ¿cuál es su diferencia común $d$?",
        "options": ["$3$", "$4$", "$5$", "$6$"],
        "correctIndex": 1,
        "explanation": "De $a_5 = a_1 + 4d$ resulta $23 = 7 + 4d \\implies 4d = 16 \\implies d = 4$."
      },
      {
        "methodId": "progresion-geometrica",
        "question": "¿Cuál de las siguientes series geométricas converge a un valor finito?",
        "options": [
          "$\\sum_{n=0}^{\\infty} 3 \\cdot (1.2)^n$",
          "$\\sum_{n=0}^{\\infty} 5 \\cdot (-1)^n$",
          "$\\sum_{n=0}^{\\infty} 4 \\cdot \\left(-\\frac{2}{3}\\right)^n$",
          "$\\sum_{n=0}^{\\infty} 2 \\cdot \\left(\\frac{5}{4}\\right)^n$"
        ],
        "correctIndex": 2,
        "explanation": "Una serie geométrica converge si y solo si $|r| < 1$. Solo $r = -\\frac{2}{3}$ satisface $\\left|-\\frac{2}{3}\\right| = \\frac{2}{3} < 1$."
      },
      {
        "methodId": "propiedades-sumatoria",
        "question": "¿Cuál es el valor exacto de $\\sum_{k=1}^{6} (k + 2)$?",
        "options": ["$21$", "$23$", "$33$", "$36$"],
        "correctIndex": 2,
        "explanation": "$\\sum_{k=1}^{6} k + \\sum_{k=1}^{6} 2 = \\frac{6 \\cdot 7}{2} + 6(2) = 21 + 12 = 33$."
      },
      {
        "methodId": "sumas-telescopicas",
        "question": "Al evaluar la suma telescópica $\\sum_{k=1}^{9} \\left(\\frac{1}{k} - \\frac{1}{k+1}\\right)$, ¿qué valor se obtiene?",
        "options": ["$\\frac{9}{10}$", "$\\frac{8}{9}$", "$\\frac{1}{10}$", "$1$"],
        "correctIndex": 0,
        "explanation": "Todos los términos intermedios se cancelan y queda $1 - \\frac{1}{9 + 1} = 1 - \\frac{1}{10} = \\frac{9}{10}$."
      },
      {
        "methodId": "combinaciones-binomio",
        "question": "¿Cuál es el coeficiente de $x^2 y^2$ en el desarrollo de $(x + y)^4$?",
        "options": ["$4$", "$6$", "$8$", "$12$"],
        "correctIndex": 1,
        "explanation": "Por el Teorema del Binomio, el coeficiente es $\\binom{4}{2} = \\frac{4 \\cdot 3}{2 \\cdot 1} = 6$."
      }
    ]
  });
})(window.MatInteractiva);
