/* ==========================================================================
   MATETIC - Tema Autónomo: Álgebra Lineal y Vectores — Matrices, Operaciones Matriciales, Eliminación de Gauss-Jordan y Sistemas 3×3
   Archivo: js/data/topics/lin-2.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('algebra-lineal', {
    "id": "lin-2",
    "title": "Matrices, Operaciones Matriciales, Eliminación de Gauss-Jordan y Sistemas 3×3",
    "summary": "Álgebra de matrices, multiplicación matricial y transpuesta, matriz aumentada, operaciones elementales de fila, eliminación Gaussiana, reducción de Gauss-Jordan (RREF), rango y sistemas lineales 3×3.",
    "graphPreset": "4 - x",
    "interactiveGraph": {
      "mode": "general",
      "title": "Interpretación Geométrica de Sistemas Lineales",
      "description": "Cada ecuación lineal en dos variables representa una recta; resolver $A\\mathbf{x} = \\mathbf{b}$ equivale a hallar la intersección común (solución única, paralelas incompatibles o coincidentes con infinitas soluciones).",
      "fnExpr": "4 - x",
      "initialX0": 2,
      "presets": [
        {
          "label": "Ecuación 1: $x + y = 4 \\Rightarrow y = 4 - x$",
          "expr": "4 - x",
          "x0": 2
        },
        {
          "label": "Ecuación 2: $2x - y = 2 \\Rightarrow y = 2x - 2$",
          "expr": "2*x - 2",
          "x0": 2
        },
        {
          "label": "Paralela incompatible: $y = 6 - x$",
          "expr": "6 - x",
          "x0": 2
        }
      ]
    },
    "theory": {
      "intro": [
        "Las **matrices** son arreglos rectangulares de números que representan tanto sistemas de ecuaciones lineales como transformaciones geométricas, redes de flujo, circuitos eléctricos y capas de redes neuronales.",
        "Al traducir un sistema lineal $3 \\times 3$ (o $m \\times n$) a una **matriz aumentada** $[A \\mid \\mathbf{b}]$, la **eliminación de Gauss** y la **reducción de Gauss-Jordan** convierten la resolución de sistemas grandes en un algoritmo limpio, infalible y completamente sistemático."
      ],
      "prerequisites": [
        "Resolución de sistemas lineales $2 \\times 2$ por reducción y sustitución.",
        "Operaciones con fracciones y signos al combinar múltiplos de ecuaciones.",
        "Concepto de producto punto entre filas y columnas."
      ],
      "detailedExplanation": [
        "**1. Álgebra de matrices y transpuesta:** Una matriz $A$ de orden $m \\times n$ tiene $m$ filas y $n$ columnas, con entradas $a_{ij}$. La **suma** $A + B$ solo existe si ambas tienen exactamente el mismo tamaño; el **producto por escalar** $cA$ multiplica cada entrada por $c$; y la **transpuesta** $A^T$ intercambia filas por columnas: $(A^T)_{ij} = a_{ji}$. La **traza** de una matriz cuadrada es la suma de su diagonal principal: $\\operatorname{tr}(A) = \\sum a_{ii}$.",
        "**2. Multiplicación matricial $AB$:** El producto $C = AB$ está definido únicamente cuando el número de columnas de $A$ coincide con el número de filas de $B$: si $A$ es $m \\times p$ y $B$ es $p \\times n$, entonces $C$ es $m \\times n$ y su entrada $(i, j)$ es el producto punto de la fila $i$ de $A$ con la columna $j$ de $B$: $c_{ij} = \\sum_{k=1}^p a_{ik} b_{kj}$. A diferencia de los números reales, en general **$AB \\neq BA$** (no es conmutativo).",
        "**3. Operaciones elementales de fila, Gauss y Gauss-Jordan:** Todo sistema $A\\mathbf{x} = \\mathbf{b}$ se representa mediante $[A \\mid \\mathbf{b}]$. Las tres **operaciones elementales de fila** —intercambiar dos filas ($R_i \\leftrightarrow R_j$), multiplicar una fila por un escalar $k \\neq 0$ ($R_i \\leftarrow kR_i$), y sumar a una fila un múltiplo de otra ($R_i \\leftarrow R_i + kR_j$)— producen sistemas equivalentes con exactamente el mismo conjunto solución. **Gauss** llega a la forma escalonada (REF) y aplica sustitución regresiva; **Gauss-Jordan** continúa eliminando hacia arriba y normalizando pivotes a $1$ hasta alcanzar la **forma escalonada reducida por filas (RREF)**.",
        "**4. Rango y clasificación de sistemas (Teorema de Rouché–Frobenius):** El **rango** $\\operatorname{rango}(A)$ es el número de filas no nulas (o pivotes) en la forma escalonada. Un sistema $A\\mathbf{x} = \\mathbf{b}$ con $n$ incógnitas es: (a) **incompatible** si aparece una fila contradictoria $[0\\;\\cdots\\;0 \\mid c]$ con $c \\neq 0$ ($\\operatorname{rango}(A) < \\operatorname{rango}(A\\mid\\mathbf{b})$); (b) **compatible determinado** (solución única) si $\\operatorname{rango}(A) = \\operatorname{rango}(A\\mid\\mathbf{b}) = n$; y (c) **compatible indeterminado** (infinitas soluciones con $n - r$ variables libres) si $\\operatorname{rango}(A) = \\operatorname{rango}(A\\mid\\mathbf{b}) = r < n$."
      ],
      "simpleIntro": "Una matriz es una tabla ordenada de números. Para multiplicar matrices cruzas filas de la izquierda con columnas de la derecha; y para resolver sistemas $3 \\times 3$, Gauss-Jordan limpia la tabla haciendo ceros debajo y encima de la diagonal hasta leer directo $x = \\dots$, $y = \\dots$, $z = \\dots$.",
      "simplePrereqs": "Necesitas soltura sumando y restando ecuaciones con fracciones y no perder de vista los signos negativos.",
      "detailedSimple": [
        "Sumar matrices es sumar casilla por casilla (del mismo tamaño). Transponer una matriz es voltearla: las filas pasan a ser columnas.",
        "Para multiplicar $A \\cdot B$, primero revisa que las dimensiones internas encajen ($m \\times p$ con $p \\times n$); cada casilla es un producto punto de una fila de $A$ contra una columna de $B$.",
        "Las 3 jugadas legales de Gauss-Jordan son: cambiar filas de lugar, multiplicar una fila por un número distinto de cero y sumarle a una fila un múltiplo de otra.",
        "Al terminar la escalera, si sale $[0\\;0\\;0 \\mid 5]$ no hay solución; si hay un pivote por cada incógnita la solución es única; y si sobra alguna columna sin pivote esa letra es una variable libre con infinitas soluciones."
      ],
      "concepts": [
        {
          "title": "1. Compatibilidad de Dimensiones en $AB$",
          "body": "$$A_{m \\times p} \\cdot B_{p \\times n} = C_{m \\times n}, \\qquad c_{ij} = \\sum_{k=1}^{p} a_{ik} b_{kj}$$ Si los índices internos no coinciden, el producto NO existe. Además, $(AB)^T = B^T A^T$ (el orden se invierte al transponer).",
          "simple": "Fíjate en los dos números del medio: si son iguales, se \"cancelan\" y te quedan los dos números de afuera como tamaño final."
        },
        {
          "title": "2. Matriz Identidad $I_n$ y Matrices Especiales",
          "body": "La **matriz identidad** $I_n$ tiene $1$ en la diagonal principal y $0$ fuera de ella, cumpliendo $A I_n = I_n A = A$. Una matriz es **simétrica** si $A^T = A$ y **triangular superior** si todas las entradas debajo de la diagonal son cero.",
          "simple": "La matriz identidad $I$ funciona exactamente como el número $1$ en las matrices: multiplicar por $I$ deja todo igual."
        },
        {
          "title": "3. Forma Escalonada (REF) vs Escalonada Reducida (RREF)",
          "body": "En **REF** cada pivote está a la derecha del pivote de la fila superior y tiene ceros **debajo**. En **RREF** (Gauss-Jordan) cada pivote vale $1$ y es la única entrada no nula de toda su columna (ceros debajo y **arriba**).",
          "simple": "Gauss forma una escalera de ceros solo debajo de la diagonal; Gauss-Jordan deja unos en la diagonal y ceros arriba y abajo para leer la respuesta sin despejar nada."
        },
        {
          "title": "4. Variables Pivote y Variables Libres",
          "body": "En la RREF de $[A \\mid \\mathbf{b}]$, las columnas con pivote corresponden a **variables básicas** y las columnas sin pivote a **variables libres** (parámetros $t, s \\in \\mathbb{R}$). Un sistema homogéneo $A\\mathbf{x} = \\mathbf{0}$ siempre tiene al menos la solución trivial $\\mathbf{x} = \\mathbf{0}$.",
          "simple": "Cada columna sin pivote es una letra libre a la que le pones nombre $t$, y luego expresas las demás letras en función de $t$."
        }
      ],
      "formulas": [
        {
          "label": "Producto Matricial Entrada a Entrada",
          "expr": "(AB)_{ij} = \\sum_{k=1}^{p} a_{ik} b_{kj} = a_{i1}b_{1j} + a_{i2}b_{2j} + \\cdots + a_{ip}b_{pj}",
          "note": "Asociativo: (AB)C = A(BC); distributivo: A(B+C) = AB + AC; NO conmutativo en general.",
          "simple": "Para la posición fila $i$, columna $j$, recorres la fila $i$ de $A$ y la columna $j$ de $B$ multiplicando parejas y sumando."
        },
        {
          "label": "Propiedades de la Transpuesta",
          "expr": "(A^T)^T = A, \\qquad (A + B)^T = A^T + B^T, \\qquad (AB)^T = B^T A^T",
          "note": "La regla del \"calcetín y zapato\" invierte el orden en la transpuesta de un producto.",
          "simple": "Transponer dos veces te devuelve al inicio, pero al transponer un producto $AB$ debes voltear el orden a $B^T A^T$."
        },
        {
          "label": "Teorema de Rouché–Frobenius",
          "expr": "\\text{Compatible} \\iff \\operatorname{rango}(A) = \\operatorname{rango}(A \\mid \\mathbf{b}), \\qquad \\text{Variables libres} = n - \\operatorname{rango}(A)",
          "note": "Si rango(A) = rango(A|b) = n, la solución es única; si es menor que n, hay infinitas soluciones.",
          "simple": "Compara el número de pivotes de $A$ con el de la matriz aumentada: si el último pivote cae en la columna de resultados, no hay solución."
        },
        {
          "label": "Forma Matricial de un Sistema Lineal",
          "expr": "A\\mathbf{x} = \\mathbf{b} \\iff x_1\\mathbf{a}_1 + x_2\\mathbf{a}_2 + \\cdots + x_n\\mathbf{a}_n = \\mathbf{b}",
          "note": "Resolver Ax = b equivale a expresar el vector b como combinación lineal de las columnas de A.",
          "simple": "Cada incógnita $x_j$ multiplica a su columna correspondiente de $A$ para intentar reconstruir el vector $\\mathbf{b}$."
        }
      ],
      "theorems": [
        {
          "badge": "Teorema de Invariancia",
          "title": "Equivalencia de Sistemas bajo Operaciones Elementales de Fila",
          "hypothesis": "Sea $A\\mathbf{x} = \\mathbf{b}$ un sistema lineal de $m$ ecuaciones con $n$ incógnitas, y sea $[A' \\mid \\mathbf{b}']$ la matriz obtenida al aplicar una secuencia finita de operaciones elementales de fila a $[A \\mid \\mathbf{b}]$.",
          "statement": "Ambos sistemas $A\\mathbf{x} = \\mathbf{b}$ y $A'\\mathbf{x} = \\mathbf{b}'$ poseen exactamente el mismo conjunto solución.",
          "proofSteps": [
            "Cada operación elemental de fila equivale a multiplicar por la izquierda por una matriz elemental invertible $E$: $E_1$ (permutación), $E_2$ (escalado por $k \\neq 0$) o $E_3$ (suma de múltiplo de otra fila).",
            "Si $\\mathbf{x}$ satisface $A\\mathbf{x} = \\mathbf{b}$, multiplicando a la izquierda por $E$ resulta $(EA)\\mathbf{x} = E\\mathbf{b}$, luego $\\mathbf{x}$ es solución del nuevo sistema.",
            "Recíprocamente, toda operación elemental es reversible (su inversa es también elemental: misma permutación, dividir por $k \\neq 0$ o restar $k$ veces la misma fila), es decir existe $E^{-1}$.",
            "Por tanto, si $(EA)\\mathbf{x} = E\\mathbf{b}$, multiplicando por $E^{-1}$ se recupera $A\\mathbf{x} = \\mathbf{b}$; por inducción sobre el número de pasos, el conjunto solución no cambia jamás. $\\blacksquare$"
          ],
          "simple": "Como cada jugada de fila se puede deshacer exactamente (por eso no permitimos multiplicar una fila por $0$), nunca agregamos soluciones falsas ni perdemos soluciones verdaderas."
        },
        {
          "badge": "Teorema de Unicidad",
          "title": "Unicidad de la Forma Escalonada Reducida por Filas (RREF)",
          "hypothesis": "Sea $A$ cualquier matriz real de orden $m \\times n$.",
          "statement": "Independientemente del orden en que se apliquen las operaciones elementales de fila, la forma escalonada reducida $\\operatorname{RREF}(A)$ es **única**.",
          "proofSteps": [
            "La demostración procede por inducción sobre el número de columnas $n$ de $A$. Para $n = 1$, una columna nula tiene RREF nula y una columna no nula tiene pivote $1$ en la fila $1$ y ceros debajo (única).",
            "Suponga que dos matrices en RREF, $R$ y $S$, son equivalentes por filas a $A$. Por hipótesis inductiva, sus primeras $n - 1$ columnas coinciden completamente.",
            "Como $R$ y $S$ son equivalentes por filas, los sistemas homogéneos $R\\mathbf{x} = \\mathbf{0}$ y $S\\mathbf{x} = \\mathbf{0}$ tienen idéntico espacio solución.",
            "Si la columna $n$ es pivote en $R$, no existe solución con $x_n = 1$, luego también debe ser pivote en $S$ en la misma fila. Si no es pivote, las entradas de la columna $n$ quedan determinadas unívocamente por la solución con $x_n = 1$ y demás variables libres en $0$, obligando a $R = S$. $\\blacksquare$"
          ],
          "simple": "No importa qué atajo de operaciones de fila elijas ni qué filas intercambies primero: si llegas bien a la RREF, siempre aterrizarás exactamente en la misma tabla final."
        }
      ]
    },
    "methods": [
      {
        "id": "operaciones-basicas-transpuesta",
        "badge": "Forma 1 · Suma, Escalar, Traza y Transpuesta",
        "title": "Operar $aA + bB^T$ entrada a entrada y calcular la traza",
        "when": "Cuando combinas matrices del mismo tamaño, resuelves ecuaciones matriciales lineales $2X - A = B$ o verificas simetría.",
        "idea": "Comprueba primero que las dimensiones coincidan (después de transponer si aparece $B^T$) y opera posición por posición.",
        "simple": "Aplica primero la transpuesta (vuelca filas a columnas), multiplica por escalares y suma casilla con casilla.",
        "steps": [
          "Calcula las transpuestas necesarias intercambiando $(i, j) \\leftrightarrow (j, i)$.",
          "Verifica que todas las matrices a sumar tengan el mismo orden $m \\times n$.",
          "Opera cada entrada $c_{ij} = a\\,A_{ij} + b\\,B_{ij}$ y suma la diagonal si piden la traza."
        ],
        "miniExample": "Si $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$, $A^T = \\begin{pmatrix} 1 & 3 \\\\ 2 & 4 \\end{pmatrix}$ y $A + A^T = \\begin{pmatrix} 2 & 5 \\\\ 5 & 8 \\end{pmatrix}$ (siempre simétrica).",
        "moreExamples": [
          {
            "title": "Ecuación matricial lineal $2X + A = 3B$",
            "problem": "Halla $X$ si $A = \\begin{pmatrix} 2 & -4 \\\\ 0 & 6 \\end{pmatrix}$ y $B = \\begin{pmatrix} 4 & 0 \\\\ 2 & 4 \\end{pmatrix}$.",
            "steps": [
              "Despeja matricialmente: $2X = 3B - A \\implies X = \\frac{1}{2}(3B - A)$.",
              "Calcula $3B - A = \\begin{pmatrix} 12 & 0 \\\\ 6 & 12 \\end{pmatrix} - \\begin{pmatrix} 2 & -4 \\\\ 0 & 6 \\end{pmatrix} = \\begin{pmatrix} 10 & 4 \\\\ 6 & 6 \\end{pmatrix}$.",
              "Divide entre $2$: $X = \\begin{pmatrix} 5 & 2 \\\\ 3 & 3 \\end{pmatrix}$."
            ],
            "result": "$X = \\begin{pmatrix} 5 & 2 \\\\ 3 & 3 \\end{pmatrix}$"
          },
          {
            "title": "Traza de una combinación con transpuesta",
            "problem": "Calcula $\\operatorname{tr}(3A - B^T)$ para $A = \\begin{pmatrix} 2 & 5 \\\\ -1 & 4 \\end{pmatrix}$ y $B = \\begin{pmatrix} 1 & 7 \\\\ 3 & 2 \\end{pmatrix}$.",
            "steps": [
              "Usa la linealidad y que $\\operatorname{tr}(B^T) = \\operatorname{tr}(B)$.",
              "Calcula $\\operatorname{tr}(A) = 2 + 4 = 6$ y $\\operatorname{tr}(B) = 1 + 2 = 3$.",
              "Combina: $\\operatorname{tr}(3A - B^T) = 3(6) - 3 = 15$."
            ],
            "result": "$15$"
          }
        ],
        "tags": ["algebra-lineal", "matrices", "transpuesta", "traza"]
      },
      {
        "id": "multiplicacion-matricial",
        "badge": "Forma 2 · Multiplicación Matricial (Fila × Columna)",
        "title": "Calcular $C = AB$ verificando dimensiones $m \\times p$ por $p \\times n$",
        "when": "Para componer transformaciones lineales, calcular potencias $A^2, A^3$ o evaluar sistemas $A\\mathbf{x}$.",
        "idea": "Recorre horizontalmente la fila $i$ de la primera matriz y verticalmente la columna $j$ de la segunda matriz, multiplicando pares y sumando.",
        "simple": "Con tu dedo izquierdo recorres una fila de $A$ y con el derecho bajas por una columna de $B$: multiplicas parejas y sumas todo para llenar una sola casilla.",
        "steps": [
          "Verifica que columnas de $A$ $=$ filas de $B$; anota la dimensión resultante $m \\times n$.",
          "Para cada celda $(i, j)$, calcula $c_{ij} = \\text{fila}_i(A) \\cdot \\text{col}_j(B)$.",
          "Comprueba casos especiales: si $A$ y $B$ son cuadradas, recuerda que $AB$ y $BA$ suelen ser diferentes."
        ],
        "miniExample": "$\\begin{pmatrix} 1 & 2 \\\\ 0 & 3 \\end{pmatrix}\\begin{pmatrix} 4 & -1 \\\\ 2 & 5 \\end{pmatrix} = \\begin{pmatrix} 4+4 & -1+10 \\\\ 0+6 & 0+15 \\end{pmatrix} = \\begin{pmatrix} 8 & 9 \\\\ 6 & 15 \\end{pmatrix}$.",
        "moreExamples": [
          {
            "title": "Comprobación de no conmutatividad $AB \\neq BA$",
            "problem": "Compara $AB$ y $BA$ para $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$ y $B = \\begin{pmatrix} 2 & 0 \\\\ 1 & 3 \\end{pmatrix}$.",
            "steps": [
              "Calcula $AB = \\begin{pmatrix} 1(2)+2(1) & 1(0)+2(3) \\\\ 0(2)+1(1) & 0(0)+1(3) \\end{pmatrix} = \\begin{pmatrix} 4 & 6 \\\\ 1 & 3 \\end{pmatrix}$.",
              "Calcula $BA = \\begin{pmatrix} 2(1)+0(0) & 2(2)+0(1) \\\\ 1(1)+3(0) & 1(2)+3(1) \\end{pmatrix} = \\begin{pmatrix} 2 & 4 \\\\ 1 & 5 \\end{pmatrix}$.",
              "Concluye que $AB \\neq BA$ (aunque ambos tienen la misma traza $7$)."
            ],
            "result": "$AB = \\begin{pmatrix} 4 & 6 \\\\ 1 & 3 \\end{pmatrix} \\neq BA = \\begin{pmatrix} 2 & 4 \\\\ 1 & 5 \\end{pmatrix}$"
          },
          {
            "title": "Potencia de una matriz $A^2$",
            "problem": "Calcula $A^2$ para $A = \\begin{pmatrix} 2 & 1 \\\\ -1 & 3 \\end{pmatrix}$.",
            "steps": [
              "Escribe $A^2 = A \\cdot A$ (nunca eleves cada entrada al cuadrado por separado).",
              "Fila 1: $(2)(2)+(1)(-1) = 3$ y $(2)(1)+(1)(3) = 5$.",
              "Fila 2: $(-1)(2)+(3)(-1) = -5$ y $(-1)(1)+(3)(3) = 8$, dando $A^2 = \\begin{pmatrix} 3 & 5 \\\\ -5 & 8 \\end{pmatrix}$."
            ],
            "result": "$A^2 = \\begin{pmatrix} 3 & 5 \\\\ -5 & 8 \\end{pmatrix}$"
          }
        ],
        "tags": ["algebra-lineal", "matrices", "producto-matricial"]
      },
      {
        "id": "eliminacion-gaussiana",
        "badge": "Forma 3 · Eliminación Gaussiana + Sustitución Regresiva",
        "title": "Escalonar $[A \\mid \\mathbf{b}]$ con ceros debajo de los pivotes y despejar de abajo hacia arriba",
        "when": "El método más rápido a mano (menos operaciones aritméticas) para resolver un sistema $3 \\times 3$ con solución única.",
        "idea": "Consigue un pivote cómodo (idealmente $1$) en la fila 1, anula todo debajo en la columna 1, repite en la columna 2 y despeja $z$, luego $y$, luego $x$.",
        "simple": "Haces un triángulo de ceros en la esquina inferior izquierda de la matriz; la última fila te da directo $z$, subes a la segunda para sacar $y$, y a la primera para $x$.",
        "steps": [
          "Construye la matriz aumentada $[A \\mid \\mathbf{b}]$; si alguna fila empieza en $1$ o $-1$, súbela a la fila 1 para evitar fracciones.",
          "Elimina las entradas debajo del pivote $1$ con $R_2 \\leftarrow R_2 - m_{21}R_1$ y $R_3 \\leftarrow R_3 - m_{31}R_1$, y luego elimina debajo del pivote $2$ en la fila 3.",
          "Reescribe el sistema triangular y aplica sustitución regresiva ($z \\to y \\to x$)."
        ],
        "miniExample": "Sistema triangular $z = 2$, $y + 2z = 5 \\implies y = 1$, $x - y + z = 4 \\implies x = 3$.",
        "moreExamples": [
          {
            "title": "Sistema $3 \\times 3$ con pivoteo para evitar fracciones",
            "problem": "Resuelve $2x + 3y - z = 5$, $x + y + z = 6$, $3x - y + 2z = 7$.",
            "steps": [
              "Intercambia $R_1 \\leftrightarrow R_2$ para tener pivote $1$ arriba: $[1,1,1\\mid 6]$, $[2,3,-1\\mid 5]$, $[3,-1,2\\mid 7]$.",
              "$R_2 \\leftarrow R_2 - 2R_1$: $[0, 1, -3 \\mid -7]$; $R_3 \\leftarrow R_3 - 3R_1$: $[0, -4, -1 \\mid -11]$.",
              "$R_3 \\leftarrow R_3 + 4R_2$: $[0, 0, -13 \\mid -39] \\implies z = 3$; luego $y = -7 + 9 = 2$ y $x = 6 - 2 - 3 = 1$."
            ],
            "result": "$(x, y, z) = (1, 2, 3)$"
          },
          {
            "title": "Detección rápida de sistema incompatible en Gauss",
            "problem": "Clasifica $x + y + z = 2$, $2x + 2y + 2z = 5$, $x - y + z = 0$.",
            "steps": [
              "Aplica $R_2 \\leftarrow R_2 - 2R_1$: la segunda fila se convierte en $[0, 0, 0 \\mid 1]$.",
              "Esa fila traduce la contradicción $0x + 0y + 0z = 1$.",
              "El sistema es incompatible (no existe ninguna solución real)."
            ],
            "result": "Sistema incompatible (sin solución)"
          }
        ],
        "tags": ["algebra-lineal", "gauss", "sistemas-3x3"]
      },
      {
        "id": "gauss-jordan-rref",
        "badge": "Forma 4 · Reducción Completa de Gauss-Jordan (RREF)",
        "title": "Llevar $[A \\mid \\mathbf{b}]$ hasta $[I \\mid \\mathbf{x}]$ con pivotes $1$ y ceros arriba y abajo",
        "when": "Cuando quieres leer directamente la solución sin sustitución regresiva, resolver varios lados derechos a la vez o invertir matrices.",
        "idea": "Después de escalonar hacia abajo, normaliza los pivotes a $1$ y elimina hacia arriba desde el último pivote hasta el primero.",
        "simple": "Es Gauss llevado hasta el final: también limpias los ceros de ARRIBA de la diagonal para que la matriz izquierda quede convertida en la identidad $I$.",
        "steps": [
          "Lleva $[A \\mid \\mathbf{b}]$ a forma escalonada (ceros debajo de cada pivote).",
          "Divide cada fila no nula por su pivote para que todos los pivotes valgan $1$.",
          "Trabajando de derecha a izquierda (desde el último pivote hacia el primero), anula todas las entradas por encima de cada pivote."
        ],
        "miniExample": "$\\left(\\begin{array}{cc|c} 1 & 2 & 5 \\\\ 0 & 1 & 2 \\end{array}\\right) \\xrightarrow{R_1 - 2R_2} \\left(\\begin{array}{cc|c} 1 & 0 & 1 \\\\ 0 & 1 & 2 \\end{array}\\right) \\implies x = 1, y = 2$.",
        "moreExamples": [
          {
            "title": "Gauss-Jordan completo en sistema $2 \\times 2$",
            "problem": "Resuelve por Gauss-Jordan: $2x + 4y = 10$ y $3x + 5y = 13$.",
            "steps": [
              "$R_1 \\leftarrow \\frac{1}{2}R_1$: $[1, 2 \\mid 5]$. Luego $R_2 \\leftarrow R_2 - 3R_1$: $[0, -1 \\mid -2]$.",
              "Normaliza pivote 2 ($R_2 \\leftarrow -R_2$): $[0, 1 \\mid 2]$.",
              "Elimina hacia arriba ($R_1 \\leftarrow R_1 - 2R_2$): $[1, 0 \\mid 1]$, leyendo $x = 1, y = 2$."
            ],
            "result": "$(x, y) = (1, 2)$"
          },
          {
            "title": "Gauss-Jordan en un sistema $3 \\times 3$ diagonalizable al paso",
            "problem": "Lleva a RREF: $x + z = 4$, $y - z = 1$, $2z = 6$.",
            "steps": [
              "Divide $R_3$ por $2$: $[0, 0, 1 \\mid 3]$.",
              "Elimina arriba del pivote $3$: $R_2 \\leftarrow R_2 + R_3 \\implies [0, 1, 0 \\mid 4]$ y $R_1 \\leftarrow R_1 - R_3 \\implies [1, 0, 0 \\mid 1]$.",
              "La matriz izquierda ya es $I_3$, luego $(x, y, z) = (1, 4, 3)$."
            ],
            "result": "$(x, y, z) = (1, 4, 3)$"
          }
        ],
        "tags": ["algebra-lineal", "gauss-jordan", "rref"]
      },
      {
        "id": "rango-rouche-frobenius",
        "badge": "Forma 5 · Rango y Clasificación con Parámetros",
        "title": "Analizar $\\operatorname{rango}(A)$ vs $\\operatorname{rango}(A \\mid \\mathbf{b})$ según un parámetro $k$",
        "when": "En problemas clásicos de examen que preguntan \"¿para qué valor de $k$ el sistema tiene única, ninguna o infinitas soluciones?\".",
        "idea": "Escalona la matriz aumentada conservando $k$ simbólicamente hasta aislarlo en la última fila y analiza cuándo se anula el pivote y cuándo se anula el término independiente.",
        "simple": "Escalonando con la letra $k$, la última fila te queda algo como $[0\\;0\\;(k-2) \\mid (k-2)]$: miras qué pasa cuando $k = 2$ y cuando $k \\neq 2$.",
        "steps": [
          "Escalona $[A \\mid \\mathbf{b}]$ evitando dividir por expresiones que contengan $k$ (o separando el caso donde ese divisor vale $0$).",
          "Examina la última fila: si el coeficiente pivote es distinto de $0$, hay solución única.",
          "En los valores críticos de $k$ donde el pivote se anula, evalúa el término independiente: si vale $0$ hay infinitas soluciones; si es $\\neq 0$, es incompatible."
        ],
        "miniExample": "Última fila $[0\\;0\\;(k-3) \\mid (k^2-9)]$: si $k \\neq 3$ única solución; si $k = 3$ da $[0\\;0\\;0 \\mid 0]$ (infinitas soluciones).",
        "moreExamples": [
          {
            "title": "Clasificación completa según parámetro $k$",
            "problem": "Clasifica según $k$: $x + 2y = 4$ y $2x + ky = 8$.",
            "steps": [
              "Aplica $R_2 \\leftarrow R_2 - 2R_1$: $[1, 2 \\mid 4]$ y $[0, k - 4 \\mid 0]$.",
              "Si $k \\neq 4$: pivote no nulo $\\implies \\operatorname{rango}(A) = \\operatorname{rango}(A\\mid\\mathbf{b}) = 2$ (solución única $x = 4, y = 0$).",
              "Si $k = 4$: la fila 2 es $[0, 0 \\mid 0] \\implies \\operatorname{rango} = 1 < 2$ (infinitas soluciones: $y = t, x = 4 - 2t$)."
            ],
            "result": "$k \\neq 4$: única; $k = 4$: infinitas"
          },
          {
            "title": "Cálculo del rango de una matriz $3 \\times 3$",
            "problem": "Determina el rango de $A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\\\ 1 & 3 & 4 \\end{pmatrix}$.",
            "steps": [
              "$R_2 \\leftarrow R_2 - 2R_1$ da $[0, 0, 0]$; $R_3 \\leftarrow R_3 - R_1$ da $[0, 1, 1]$.",
              "Intercambia $R_2 \\leftrightarrow R_3$: quedan dos filas no nulas $[1, 2, 3]$ y $[0, 1, 1]$, y una fila nula.",
              "Al haber exactamente $2$ pivotes, $\\operatorname{rango}(A) = 2$."
            ],
            "result": "$\\operatorname{rango}(A) = 2$"
          }
        ],
        "tags": ["algebra-lineal", "rango", "rouche-frobenius", "parametros"]
      },
      {
        "id": "sistemas-homogeneos-parametros",
        "badge": "Forma 6 · Sistemas Homogéneos y Forma Vectorial Paramétrica",
        "title": "Expresar soluciones infinitas como $\\mathbf{x} = \\mathbf{x}_p + t\\mathbf{v}_1 + s\\mathbf{v}_2$",
        "when": "Para describir el espacio nulo de $A$ ($A\\mathbf{x} = \\mathbf{0}$) o escribir el conjunto solución completo cuando hay variables libres.",
        "idea": "Lleva a RREF, asigna parámetros $t, s$ a las variables libres, despeja las variables pivote y separa los términos constantes de los coeficientes de cada parámetro.",
        "simple": "En la RREF despejas cada letra con pivote en función de las letras libres ($t$) y luego factorizas $t$ para ver el vector dirección de la recta o plano de soluciones.",
        "steps": [
          "Lleva $[A \\mid \\mathbf{b}]$ a RREF e identifica variables pivote y variables libres.",
          "Asigna parámetros ($t, s, \\dots$) a las variables libres y despeja cada variable pivote.",
          "Agrupa las coordenadas en forma vectorial $\\mathbf{x} = \\mathbf{x}_p + t\\mathbf{v}$ y verifica que $A\\mathbf{v} = \\mathbf{0}$."
        ],
        "miniExample": "RREF $[1, 0, 2 \\mid 3]$ y $[0, 1, -1 \\mid 1]$ con $z = t$: $\\mathbf{x} = \\langle 3, 1, 0 \\rangle + t\\langle -2, 1, 1 \\rangle$.",
        "moreExamples": [
          {
            "title": "Espacio nulo de un sistema homogéneo $2 \\times 3$",
            "problem": "Halla la solución general de $x + 2y - z = 0$ y $2x + 5y + z = 0$.",
            "steps": [
              "$R_2 \\leftarrow R_2 - 2R_1$: $[0, 1, 3 \\mid 0]$; luego $R_1 \\leftarrow R_1 - 2R_2$: $[1, 0, -7 \\mid 0]$.",
              "Variable libre $z = t \\implies x = 7t$ e $y = -3t$.",
              "Forma vectorial: $\\mathbf{x} = t\\langle 7, -3, 1 \\rangle$ ($t \\in \\mathbb{R}$), una recta por el origen."
            ],
            "result": "$\\mathbf{x} = t\\langle 7, -3, 1 \\rangle$"
          },
          {
            "title": "Solución no trivial en sistema homogéneo",
            "problem": "Justifica por qué $x - y + 2z = 0$ y $3x + y - z = 0$ tiene infinitas soluciones.",
            "steps": [
              "El sistema es homogéneo con $m = 2$ ecuaciones y $n = 3$ incógnitas.",
              "Como $\\operatorname{rango}(A) \\le m = 2 < 3 = n$, existe al menos $3 - 2 = 1$ variable libre.",
              "Por tanto, todo sistema homogéneo con más incógnitas que ecuaciones siempre posee infinitas soluciones no triviales."
            ],
            "result": "Infinitas soluciones (al menos $1$ variable libre)"
          }
        ],
        "tags": ["algebra-lineal", "homogeneos", "espacio-nulo", "parametricas"]
      }
    ],
    "examples": [
      {
        "methodId": "multiplicacion-matricial",
        "title": "Ejemplo 1: Multiplicación de matrices rectangulares $A_{2\\times 3} B_{3\\times 2}$",
        "problem": "Dadas $A = \\begin{pmatrix} 1 & 2 & -1 \\\\ 3 & 0 & 2 \\end{pmatrix}$ y $B = \\begin{pmatrix} 2 & 1 \\\\ -1 & 3 \\\\ 4 & 0 \\end{pmatrix}$, verifica la compatibilidad de dimensiones y calcula el producto $C = AB$.",
        "steps": [
          {
            "title": "Paso 1: Verificar las dimensiones de $A$ y $B$",
            "math": "A \\text{ es } 2 \\times 3, \\qquad B \\text{ es } 3 \\times 2 \\implies C = AB \\text{ existe y es } 2 \\times 2",
            "reason": "El número de columnas de $A$ ($3$) coincide con el número de filas de $B$ ($3$)."
          },
          {
            "title": "Paso 2: Calcular la primera fila de $C$ ($c_{11}$ y $c_{12}$)",
            "math": "c_{11} = (1)(2) + (2)(-1) + (-1)(4) = 2 - 2 - 4 = -4, \\qquad c_{12} = (1)(1) + (2)(3) + (-1)(0) = 1 + 6 + 0 = 7",
            "reason": "Multiplicamos la fila 1 de $A$ por cada una de las dos columnas de $B$."
          },
          {
            "title": "Paso 3: Calcular la segunda fila de $C$ ($c_{21}$ y $c_{22}$)",
            "math": "c_{21} = (3)(2) + (0)(-1) + (2)(4) = 6 + 0 + 8 = 14, \\qquad c_{22} = (3)(1) + (0)(3) + (2)(0) = 3 + 0 + 0 = 3",
            "reason": "Multiplicamos la fila 2 de $A$ por la columna 1 y la columna 2 de $B$."
          },
          {
            "title": "Paso 4: Ensamblar la matriz resultante $C = AB$",
            "math": "AB = \\begin{pmatrix} -4 & 7 \\\\ 14 & 3 \\end{pmatrix}",
            "reason": "Observa que $BA$ sería una matriz $3 \\times 3$, lo cual demuestra de inmediato que $AB \\neq BA$."
          }
        ],
        "finalAnswer": "$AB = \\begin{pmatrix} -4 & 7 \\\\ 14 & 3 \\end{pmatrix}$.",
        "simple": "Una matriz $2\\times 3$ por una $3\\times 2$ produce una $2\\times 2$. Cada casilla es el producto punto de una fila de $A$ con una columna de $B$, dando $\\begin{pmatrix} -4 & 7 \\\\ 14 & 3 \\end{pmatrix}$.",
        "alternativeMethods": [
          {
            "methodId": "multiplicacion-matricial",
            "badge": "Método 2 · Combinación Lineal de las Columnas de $A$",
            "title": "Construir cada columna de $AB$ pesando las columnas de $A$ con la columna de $B$",
            "when": "Perspectiva fundamental de Álgebra Lineal para visualizar $A\\mathbf{b}_j$.",
            "simple": "La columna 1 de $AB$ es $2$ veces la col. 1 de $A$, menos $1$ vez la col. 2, más $4$ veces la col. 3.",
            "steps": [
              "Columna 1 de $AB$: $2\\begin{pmatrix}1\\\\3\\end{pmatrix} - 1\\begin{pmatrix}2\\\\0\\end{pmatrix} + 4\\begin{pmatrix}-1\\\\2\\end{pmatrix} = \\begin{pmatrix}2-2-4\\\\6+0+8\\end{pmatrix} = \\begin{pmatrix}-4\\\\14\\end{pmatrix}$.",
              "Columna 2 de $AB$: $1\\begin{pmatrix}1\\\\3\\end{pmatrix} + 3\\begin{pmatrix}2\\\\0\\end{pmatrix} + 0\\begin{pmatrix}-1\\\\2\\end{pmatrix} = \\begin{pmatrix}7\\\\3\\end{pmatrix}$.",
              "Junta ambas columnas para obtener $\\begin{pmatrix}-4 & 7 \\\\ 14 & 3\\end{pmatrix}$."
            ],
            "result": "$AB = \\begin{pmatrix} -4 & 7 \\\\ 14 & 3 \\end{pmatrix}$"
          },
          {
            "methodId": "operaciones-basicas-transpuesta",
            "badge": "Método 3 · Verificación mediante Transpuesta $(AB)^T = B^T A^T$",
            "title": "Comprobar la identidad $(AB)^T = B^T A^T$",
            "when": "Verifica doblemente que no hubo ningún intercambio erróneo de índices.",
            "simple": "Transpones ambas matrices, multiplicas al revés ($B^T A^T$) y confirmas que sale la transpuesta de tu respuesta.",
            "steps": [
              "$B^T = \\begin{pmatrix} 2 & -1 & 4 \\\\ 1 & 3 & 0 \\end{pmatrix}$ y $A^T = \\begin{pmatrix} 1 & 3 \\\\ 2 & 0 \\\\ -1 & 2 \\end{pmatrix}$.",
              "Multiplica $B^T A^T = \\begin{pmatrix} 2-2-4 & 6+0+8 \\\\ 1+6+0 & 3+0+0 \\end{pmatrix} = \\begin{pmatrix} -4 & 14 \\\\ 7 & 3 \\end{pmatrix}$.",
              "Coincide exactamente con $(AB)^T = \\begin{pmatrix} -4 & 14 \\\\ 7 & 3 \\end{pmatrix}$."
            ],
            "result": "$(AB)^T = B^T A^T$ verificado"
          }
        ]
      },
      {
        "methodId": "eliminacion-gaussiana",
        "title": "Ejemplo 2: Sistema $3 \\times 3$ por Eliminación Gaussiana y sustitución regresiva",
        "problem": "Resuelve el sistema lineal $3 \\times 3$: $$\\begin{cases} x + y + z = 6 \\\\ 2x - y + z = 3 \\\\ x + 2y - z = 2 \\end{cases}$$",
        "steps": [
          {
            "title": "Paso 1: Escribir la matriz aumentada y eliminar bajo el primer pivote ($x$)",
            "math": "\\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 2 & -1 & 1 & 3 \\\\ 1 & 2 & -1 & 2 \\end{array}\\right) \\xrightarrow{\\substack{R_2 - 2R_1 \\\\ R_3 - R_1}} \\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 0 & -3 & -1 & -9 \\\\ 0 & 1 & -2 & -4 \\end{array}\\right)",
            "reason": "Usamos el pivote $1$ en la fila 1 para anular los coeficientes de $x$ en las filas 2 y 3."
          },
          {
            "title": "Paso 2: Intercambiar $R_2 \\leftrightarrow R_3$ para colocar un pivote $1$ en la fila 2",
            "math": "\\xrightarrow{R_2 \\leftrightarrow R_3} \\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 0 & 1 & -2 & -4 \\\\ 0 & -3 & -1 & -9 \\end{array}\\right)",
            "reason": "El intercambio de filas evita trabajar con fracciones como $1/3$."
          },
          {
            "title": "Paso 3: Eliminar bajo el segundo pivote para alcanzar la forma escalonada",
            "math": "\\xrightarrow{R_3 + 3R_2} \\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 0 & 1 & -2 & -4 \\\\ 0 & 0 & -7 & -21 \\end{array}\\right)",
            "reason": "La matriz ya es triangular superior y permite despejar de abajo hacia arriba."
          },
          {
            "title": "Paso 4: Aplicar sustitución regresiva ($z \\to y \\to x$)",
            "math": "-7z = -21 \\implies z = 3; \\qquad y - 2(3) = -4 \\implies y = 2; \\qquad x + 2 + 3 = 6 \\implies x = 1",
            "reason": "Verificación en las tres ecuaciones originales: $1+2+3=6$, $2-2+3=3$, $1+4-3=2$."
          }
        ],
        "finalAnswer": "Solución única: $(x, y, z) = (1, 2, 3)$.",
        "simple": "Primero anulamos la $x$ en las filas 2 y 3, subimos la fila con $1$ en $y$, anulamos el $-3$ de abajo y nos queda $-7z = -21$, de donde salen directo $z = 3$, $y = 2$ y $x = 1$.",
        "alternativeMethods": [
          {
            "methodId": "gauss-jordan-rref",
            "badge": "Método 2 · Continuar hasta Gauss-Jordan (RREF)",
            "title": "Normalizar $R_3$ y eliminar hacia arriba para leer $[I_3 \\mid (1,2,3)^T]$",
            "when": "Elimina la sustitución regresiva y deja la respuesta visible en la última columna.",
            "simple": "Divides la última fila entre $-7$ para tener $z = 3$ y limpias los números encima de los pivotes.",
            "steps": [
              "Divide $R_3$ entre $-7$: $[0, 0, 1 \\mid 3]$.",
              "Elimina arriba del pivote $3$: $R_2 \\leftarrow R_2 + 2R_3 \\implies [0, 1, 0 \\mid 2]$ y $R_1 \\leftarrow R_1 - R_3 \\implies [1, 1, 0 \\mid 3]$.",
              "Elimina arriba del pivote $2$: $R_1 \\leftarrow R_1 - R_2 \\implies [1, 0, 0 \\mid 1]$, leyendo $(1, 2, 3)$."
            ],
            "result": "$(x, y, z) = (1, 2, 3)$"
          },
          {
            "methodId": "eliminacion-gaussiana",
            "badge": "Método 3 · Eliminación Algebraica Directa de $z$",
            "title": "Sumar la Ec. 1 con la Ec. 3 y la Ec. 2 con la Ec. 3 para bajar a un $2 \\times 2$",
            "when": "Aprovecha que los coeficientes de $z$ son $+1, +1, -1$.",
            "simple": "Como $z$ tiene signos opuestos en la tercera ecuación, al sumarla con las otras dos desaparece de golpe.",
            "steps": [
              "Ec. 1 $+$ Ec. 3: $2x + 3y = 8$.",
              "Ec. 2 $+$ Ec. 3: $3x + y = 5 \\implies y = 5 - 3x$.",
              "Sustituye: $2x + 3(5 - 3x) = 8 \\implies -7x = -7 \\implies x = 1$, luego $y = 2$ y $z = 6 - 1 - 2 = 3$."
            ],
            "result": "$(x, y, z) = (1, 2, 3)$"
          }
        ]
      },
      {
        "methodId": "gauss-jordan-rref",
        "title": "Ejemplo 3: Reducción completa de Gauss-Jordan (RREF) de un sistema $3 \\times 3$",
        "problem": "Resuelve completamente mediante Gauss-Jordan (RREF): $$\\begin{cases} x + 2y - z = 3 \\\\ 2x + 5y - 3z = 6 \\\\ -x - y + 2z = -1 \\end{cases}$$",
        "steps": [
          {
            "title": "Paso 1: Anular debajo del pivote $1$ en la columna 1",
            "math": "\\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 2 & 5 & -3 & 6 \\\\ -1 & -1 & 2 & -1 \\end{array}\\right) \\xrightarrow{\\substack{R_2 - 2R_1 \\\\ R_3 + R_1}} \\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & 1 & -1 & 0 \\\\ 0 & 1 & 1 & 2 \\end{array}\\right)",
            "reason": "La columna 1 ya tiene pivote $1$ y ceros debajo."
          },
          {
            "title": "Paso 2: Anular debajo del pivote $2$ y normalizar el pivote $3$",
            "math": "\\xrightarrow{R_3 - R_2} \\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & 1 & -1 & 0 \\\\ 0 & 0 & 2 & 2 \\end{array}\\right) \\xrightarrow{\\frac{1}{2}R_3} \\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & 1 & -1 & 0 \\\\ 0 & 0 & 1 & 1 \\end{array}\\right)",
            "reason": "Todos los pivotes de la diagonal ya valen $1$."
          },
          {
            "title": "Paso 3: Fase ascendente — anular sobre el pivote de la columna 3",
            "math": "\\xrightarrow{\\substack{R_2 + R_3 \\\\ R_1 + R_3}} \\left(\\begin{array}{ccc|c} 1 & 2 & 0 & 4 \\\\ 0 & 1 & 0 & 1 \\\\ 0 & 0 & 1 & 1 \\end{array}\\right)",
            "reason": "La tercera columna quedó limpia con un $1$ en la fila 3 y ceros arriba."
          },
          {
            "title": "Paso 4: Anular sobre el pivote de la columna 2 y leer la RREF",
            "math": "\\xrightarrow{R_1 - 2R_2} \\left(\\begin{array}{ccc|c} 1 & 0 & 0 & 2 \\\\ 0 & 1 & 0 & 1 \\\\ 0 & 0 & 1 & 1 \\end{array}\\right) \\implies x = 2,\\; y = 1,\\; z = 1",
            "reason": "Comprobación: $2 + 2 - 1 = 3$, $4 + 5 - 3 = 6$ y $-2 - 1 + 2 = -1$."
          }
        ],
        "finalAnswer": "$(x, y, z) = (2, 1, 1)$.",
        "simple": "Primero limpiamos hacia abajo hasta obtener la diagonal de unos, y luego limpiamos hacia arriba con dos restas hasta dejar la matriz identidad a la izquierda y leer $(2, 1, 1)$ a la derecha.",
        "alternativeMethods": [
          {
            "methodId": "eliminacion-gaussiana",
            "badge": "Método 2 · Detenerse en el Paso 2 con Sustitución Regresiva",
            "title": "Despejar directamente desde la forma escalonada sin fase ascendente",
            "when": "Ahorra 3 operaciones de fila si solo necesitas el vector solución.",
            "simple": "En cuanto llegas a $z = 1$ en la fila 3, subes despejando $y - 1 = 0$ y $x + 2 - 1 = 3$.",
            "steps": [
              "De la fila 3 escalonada: $z = 1$.",
              "De la fila 2: $y - z = 0 \\implies y = z = 1$.",
              "De la fila 1: $x + 2(1) - 1 = 3 \\implies x = 2$."
            ],
            "result": "$(x, y, z) = (2, 1, 1)$"
          },
          {
            "methodId": "multiplicacion-matricial",
            "badge": "Método 3 · Verificación Vectorial $A\\mathbf{x} = \\mathbf{b}$",
            "title": "Comprobar que $2\\mathbf{a}_1 + 1\\mathbf{a}_2 + 1\\mathbf{a}_3 = \\mathbf{b}$",
            "when": "Verifica la solución de una sola pasada usando multiplicación matriz-vector.",
            "simple": "Multiplicas la matriz original por la columna $(2, 1, 1)^T$ y confirmas que da exactamente $(3, 6, -1)^T$.",
            "steps": [
              "Primera fila: $1(2) + 2(1) + (-1)(1) = 2 + 2 - 1 = 3$.",
              "Segunda fila: $2(2) + 5(1) + (-3)(1) = 4 + 5 - 3 = 6$.",
              "Tercera fila: $(-1)(2) + (-1)(1) + 2(1) = -2 - 1 + 2 = -1$ (verificación exacta)."
            ],
            "result": "$A\\begin{pmatrix}2\\\\1\\\\1\\end{pmatrix} = \\begin{pmatrix}3\\\\6\\\\-1\\end{pmatrix}$"
          }
        ]
      },
      {
        "methodId": "rango-rouche-frobenius",
        "title": "Ejemplo 4: Sistema con infinitas soluciones, rango y forma vectorial paramétrica",
        "problem": "Resuelve y clasifica el sistema: $$\\begin{cases} x + y + 2z = 5 \\\\ 2x + 3y + 5z = 12 \\\\ 3x + 4y + 7z = 17 \\end{cases}$$",
        "steps": [
          {
            "title": "Paso 1: Escalonar la matriz aumentada eliminando la columna 1",
            "math": "\\left(\\begin{array}{ccc|c} 1 & 1 & 2 & 5 \\\\ 2 & 3 & 5 & 12 \\\\ 3 & 4 & 7 & 17 \\end{array}\\right) \\xrightarrow{\\substack{R_2 - 2R_1 \\\\ R_3 - 3R_1}} \\left(\\begin{array}{ccc|c} 1 & 1 & 2 & 5 \\\\ 0 & 1 & 1 & 2 \\\\ 0 & 1 & 1 & 2 \\end{array}\\right)",
            "reason": "Observamos que las filas 2 y 3 quedaron idénticas (la tercera ecuación era suma de las dos primeras)."
          },
          {
            "title": "Paso 2: Completar la RREF y calcular los rangos",
            "math": "\\xrightarrow{\\substack{R_3 - R_2 \\\\ R_1 - R_2}} \\left(\\begin{array}{ccc|c} 1 & 0 & 1 & 3 \\\\ 0 & 1 & 1 & 2 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right) \\implies \\operatorname{rango}(A) = \\operatorname{rango}(A \\mid \\mathbf{b}) = 2 < 3",
            "reason": "Al coincidir los rangos y ser menores que el número de incógnitas ($3$), el sistema es compatible indeterminado con $3 - 2 = 1$ variable libre."
          },
          {
            "title": "Paso 3: Asignar parámetro $z = t$ y despejar las variables pivote",
            "math": "\\begin{cases} x + z = 3 \\implies x = 3 - t \\\\ y + z = 2 \\implies y = 2 - t \\\\ z = t \\quad (t \\in \\mathbb{R}) \\end{cases}",
            "reason": "La columna 3 no tiene pivote, así que $z$ es la variable libre."
          },
          {
            "title": "Paso 4: Escribir la solución en forma vectorial paramétrica",
            "math": "\\mathbf{x} = \\begin{pmatrix} 3 \\\\ 2 \\\\ 0 \\end{pmatrix} + t \\begin{pmatrix} -1 \\\\ -1 \\\\ 1 \\end{pmatrix}, \\qquad t \\in \\mathbb{R}",
            "reason": "Geométricamente, los tres planos se cortan a lo largo de una recta en $\\mathbb{R}^3$."
          }
        ],
        "finalAnswer": "Infinitas soluciones: $(x, y, z) = (3 - t,\\; 2 - t,\\; t)$ con $t \\in \\mathbb{R}$ (rango $2$).",
        "simple": "La tercera ecuación era redundante (suma de las dos primeras) y se vuelve toda ceros. Quedan $2$ pivotes para $3$ letras, así que $z = t$ queda libre y obtenemos una recta entera de soluciones.",
        "alternativeMethods": [
          {
            "methodId": "sistemas-homogeneos-parametros",
            "badge": "Método 2 · Estructura Particular + Homogénea ($\\mathbf{x}_p + \\mathbf{x}_h$)",
            "title": "Verificar que $\\mathbf{x}_p = (3, 2, 0)^T$ resuelve $A\\mathbf{x} = \\mathbf{b}$ y $\\mathbf{v} = (-1, -1, 1)^T$ resuelve $A\\mathbf{x} = \\mathbf{0}$",
            "when": "Aplica el teorema fundamental de los sistemas lineales: solución general $=$ particular $+$ espacio nulo.",
            "simple": "Compruebas un punto solución cualquiera ($t = 0$) y verificas que el vector dirección anula las tres ecuaciones homogéneas.",
            "steps": [
              "Particular ($t = 0$): $(3, 2, 0)$ cumple $3+2+0 = 5$, $6+6+0 = 12$ y $9+8+0 = 17$.",
              "Dirección homogénea $\\mathbf{v} = (-1, -1, 1)$: $-1 - 1 + 2 = 0$, $-2 - 3 + 5 = 0$, $-3 - 4 + 7 = 0$.",
              "Por linealidad, $(3, 2, 0) + t(-1, -1, 1)$ resuelve el sistema para todo $t \\in \\mathbb{R}$."
            ],
            "result": "$\\mathbf{x} = (3, 2, 0) + t(-1, -1, 1)$ verificado"
          },
          {
            "methodId": "rango-rouche-frobenius",
            "badge": "Método 3 · Detección Directa de Dependencia Lineal",
            "title": "Observar que $\\text{Ec. 3} = \\text{Ec. 1} + \\text{Ec. 2}$ antes de escalonar",
            "when": "Ahorra cálculos cuando una ecuación es combinación lineal evidente de las demás.",
            "simple": "Si sumas la fila 1 y la fila 2 te da exactamente la fila 3, así que puedes tachar la fila 3 desde el principio.",
            "steps": [
              "Suma Ec. 1 $+$ Ec. 2: $(1+2)x + (1+3)y + (2+5)z = 5 + 12 \\implies 3x + 4y + 7z = 17$ (idéntica a Ec. 3).",
              "Descarta Ec. 3 y resuelve solo las dos primeras pasando $z = t$ a la derecha: $x + y = 5 - 2t$ y $2x + 3y = 12 - 5t$.",
              "Resta $2(\\text{Ec. 1})$ de Ec. 2: $y = 2 - t$, luego $x = 3 - t$."
            ],
            "result": "$(x, y, z) = (3 - t, 2 - t, t)$"
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Multiplicar matrices entrada por entrada ($c_{ij} = a_{ij} b_{ij}$) como si fuera suma de matrices.",
        "right": "Usa siempre el producto punto de la fila $i$ de $A$ por la columna $j$ de $B$: $c_{ij} = \\sum_k a_{ik} b_{kj}$.",
        "correct": "Usa siempre el producto punto de la fila $i$ de $A$ por la columna $j$ de $B$: $c_{ij} = \\sum_k a_{ik} b_{kj}$.",
        "explanation": "El producto matricial representa la composición de transformaciones lineales, por lo que acopla cada fila de $A$ con cada columna de $B$.",
        "why": "El producto matricial representa la composición de transformaciones lineales, por lo que acopla cada fila de $A$ con cada columna de $B$.",
        "simple": "Para elevar una matriz al cuadrado $A^2$, nunca eleves cada número al cuadrado: debes multiplicar $A \\cdot A$ fila por columna.",
        "methodId": "multiplicacion-matricial"
      },
      {
        "wrong": "Aplicar una operación elemental solo a la matriz de coeficientes $A$ olvidando transformar la columna derecha $\\mathbf{b}$ en $[A \\mid \\mathbf{b}]$.",
        "right": "Aplica cada operación de fila a TODA la fila completa, incluyendo la entrada después de la barra vertical.",
        "correct": "Aplica cada operación de fila a TODA la fila completa, incluyendo la entrada después de la barra vertical.",
        "explanation": "Modificar el lado izquierdo de una ecuación sin hacer exactamente lo mismo en el lado derecho rompe la igualdad y altera la solución.",
        "why": "Modificar el lado izquierdo de una ecuación sin hacer exactamente lo mismo en el lado derecho rompe la igualdad y altera la solución.",
        "simple": "La barra vertical es el signo \"$=$\": todo lo que hagas a la izquierda de la barra tienes que hacerlo igual a la derecha.",
        "methodId": "eliminacion-gaussiana"
      },
      {
        "wrong": "Confundir una fila de ceros $[0\\;0\\;0 \\mid 0]$ con un sistema incompatible sin solución.",
        "right": "$[0\\;0\\;0 \\mid 0]$ significa $0 = 0$ (siempre verdadero, indica redundancia/infinitas soluciones si faltan pivotes); lo incompatible es $[0\\;0\\;0 \\mid c]$ con $c \\neq 0$.",
        "correct": "$[0\\;0\\;0 \\mid 0]$ significa $0 = 0$ (siempre verdadero, indica redundancia/infinitas soluciones si faltan pivotes); lo incompatible es $[0\\;0\\;0 \\mid c]$ con $c \\neq 0$.",
        "explanation": "La identidad $0 = 0$ no contradice nada, solo indica que una ecuación era combinación lineal de las otras; en cambio $0 = 5$ es imposible.",
        "why": "La identidad $0 = 0$ no contradice nada, solo indica que una ecuación era combinación lineal de las otras; en cambio $0 = 5$ es imposible.",
        "simple": "Todo ceros ($0 = 0$) es buena noticia (ecuación repetida); ceros a la izquierda y número distinto de cero a la derecha ($0 = 5$) significa sin solución.",
        "methodId": "rango-rouche-frobenius"
      },
      {
        "wrong": "Asumir que $AB = BA$ o aplicar identidades como $(A + B)^2 = A^2 + 2AB + B^2$ con matrices generales.",
        "right": "Respeta estrictamente el orden de los factores: $(A + B)^2 = A^2 + AB + BA + B^2$.",
        "correct": "Respeta estrictamente el orden de los factores: $(A + B)^2 = A^2 + AB + BA + B^2$.",
        "explanation": "Como el producto matricial no es conmutativo, $AB + BA$ solo puede juntarse en $2AB$ cuando se sabe que $AB = BA$.",
        "why": "Como el producto matricial no es conmutativo, $AB + BA$ solo puede juntarse en $2AB$ cuando se sabe que $AB = BA$.",
        "simple": "Con matrices el orden de multiplicación manda siempre: nunca cambies $BA$ por $AB$ sin comprobarlo.",
        "methodId": "multiplicacion-matricial"
      }
    ],
    "exercises": [
      {
        "id": "lin-2-ex1",
        "level": "basico",
        "methodId": "multiplicacion-matricial",
        "statement": "Dadas $A = \\begin{pmatrix} 2 & -1 \\\\ 3 & 4 \\end{pmatrix}$ y $B = \\begin{pmatrix} 5 & 2 \\\\ -1 & 3 \\end{pmatrix}$, calcula el valor de la entrada $(1, 2)$ del producto $C = AB$.",
        "answer": "1",
        "alternatives": ["1", "1.0"],
        "placeholder": "Ej: 1",
        "hints": [
          "La entrada $c_{12}$ se obtiene multiplicando la **fila 1** de $A$ por la **columna 2** de $B$.",
          "Fila 1 de $A$: $(2, -1)$; columna 2 de $B$: $(2, 3)^T$.",
          "Calcula $2(2) + (-1)(3)$."
        ],
        "hintsByMethod": {
          "multiplicacion-matricial": [
            "La entrada $c_{12}$ se obtiene multiplicando la **fila 1** de $A$ por la **columna 2** de $B$.",
            "Fila 1 de $A$: $(2, -1)$; columna 2 de $B$: $(2, 3)^T$.",
            "Calcula $2(2) + (-1)(3)$."
          ],
          "operaciones-basicas-transpuesta": [
            "Recuerda que el primer índice ($1$) siempre selecciona la fila de la matriz izquierda y el segundo ($2$) la columna de la matriz derecha.",
            "Evalúa $2 \\cdot 2 + (-1) \\cdot 3$."
          ]
        },
        "solutionSteps": [
          "Identificamos la fila 1 de $A$: $\\begin{pmatrix} 2 & -1 \\end{pmatrix}$ y la columna 2 de $B$: $\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$.",
          "Aplicamos el producto punto: $c_{12} = (2)(2) + (-1)(3) = 4 - 3$.",
          "Obtenemos $c_{12} = 1$."
        ],
        "reviewTip": "No confundas $c_{12}$ (fila 1 de $A$ por columna 2 de $B$) con $c_{21}$ (fila 2 de $A$ por columna 1 de $B$).",
        "whyCorrect": "¡Correcto! El producto punto de $(2, -1)$ con $(2, 3)$ da $4 - 3 = 1$."
      },
      {
        "id": "lin-2-ex2",
        "level": "basico",
        "methodId": "operaciones-basicas-transpuesta",
        "statement": "Dadas $A = \\begin{pmatrix} 4 & -2 \\\\ 1 & 5 \\end{pmatrix}$ y $B = \\begin{pmatrix} 3 & 1 \\\\ -2 & 6 \\end{pmatrix}$, calcula la traza (suma de los elementos de la diagonal principal) de la matriz $2A - B^T$.",
        "answer": "9",
        "alternatives": ["9", "9.0"],
        "placeholder": "Ej: 9",
        "hints": [
          "La transpuesta $B^T = \\begin{pmatrix} 3 & -2 \\\\ 1 & 6 \\end{pmatrix}$ conserva intacta la diagonal principal $(3, 6)$.",
          "La diagonal principal de $2A$ es $(8, 10)$, así que la de $2A - B^T$ es $(8 - 3,\\; 10 - 6) = (5, 4)$.",
          "Suma los elementos de la diagonal: $5 + 4$."
        ],
        "hintsByMethod": {
          "operaciones-basicas-transpuesta": [
            "La transpuesta $B^T = \\begin{pmatrix} 3 & -2 \\\\ 1 & 6 \\end{pmatrix}$ conserva intacta la diagonal principal $(3, 6)$.",
            "La diagonal principal de $2A$ es $(8, 10)$, así que la de $2A - B^T$ es $(8 - 3,\\; 10 - 6) = (5, 4)$.",
            "Suma los elementos de la diagonal: $5 + 4$."
          ],
          "multiplicacion-matricial": [
            "Usa la propiedad de linealidad: $\\operatorname{tr}(2A - B^T) = 2\\operatorname{tr}(A) - \\operatorname{tr}(B)$.",
            "Calcula $2(4 + 5) - (3 + 6) = 18 - 9$."
          ]
        },
        "solutionSteps": [
          "Calculamos $2A = \\begin{pmatrix} 8 & -4 \\\\ 2 & 10 \\end{pmatrix}$ y $B^T = \\begin{pmatrix} 3 & -2 \\\\ 1 & 6 \\end{pmatrix}$.",
          "Restamos: $2A - B^T = \\begin{pmatrix} 5 & -2 \\\\ 1 & 4 \\end{pmatrix}$.",
          "Sumamos la diagonal principal: $\\operatorname{tr}(2A - B^T) = 5 + 4 = 9$."
        ],
        "reviewTip": "Recuerda que la traza es la suma de las entradas $c_{11} + c_{22}$ de la diagonal principal.",
        "whyCorrect": "¡Exacto! La diagonal de $2A - B^T$ es $(5, 4)$, cuya suma es $9$ (también verificable como $2\\cdot 9 - 9 = 9$)."
      },
      {
        "id": "lin-2-ex3",
        "level": "intermedio",
        "methodId": "eliminacion-gaussiana",
        "statement": "Resuelve el sistema $3 \\times 3$: $x + y + z = 6$, $2x + y - z = 1$, $x - y + 2z = 5$. Indica el valor numérico de $z$.",
        "answer": "3",
        "alternatives": ["3", "3.0"],
        "placeholder": "Valor de z...",
        "hints": [
          "Elimina $x$ en filas 2 y 3 usando $R_2 \\leftarrow R_2 - 2R_1$ y $R_3 \\leftarrow R_3 - R_1$.",
          "Obtienes $[0, -1, -3 \\mid -11]$ y $[0, -2, 1 \\mid -1]$.",
          "Elimina $y$ con $R_3 \\leftarrow R_3 - 2R_2$ para obtener $7z = 21$."
        ],
        "hintsByMethod": {
          "eliminacion-gaussiana": [
            "Elimina $x$ en filas 2 y 3 usando $R_2 \\leftarrow R_2 - 2R_1$ y $R_3 \\leftarrow R_3 - R_1$.",
            "Obtienes $[0, -1, -3 \\mid -11]$ y $[0, -2, 1 \\mid -1]$.",
            "Elimina $y$ con $R_3 \\leftarrow R_3 - 2R_2$ para obtener $7z = 21$."
          ],
          "gauss-jordan-rref": [
            "Con Gauss-Jordan llegarás a $x = 1, y = 2, z = 3$.",
            "Verifica sustituyendo $(1, 2, 3)$ en las tres ecuaciones originales."
          ]
        },
        "solutionSteps": [
          "Eliminamos $x$: $R_2 - 2R_1 \\to [0, -1, -3 \\mid -11]$ y $R_3 - R_1 \\to [0, -2, 1 \\mid -1]$.",
          "Eliminamos $y$: $R_3 - 2R_2 \\to [0, 0, 1 - (-6) \\mid -1 - (-22)] = [0, 0, 7 \\mid 21]$.",
          "Despejamos $z = \\frac{21}{7} = 3$ (con $y = 2$ y $x = 1$)."
        ],
        "reviewTip": "Cuida los signos al restar $-2(-3) = +6$ y $-2(-11) = +22$ en el último paso.",
        "whyCorrect": "¡Muy bien! La solución completa es $(x, y, z) = (1, 2, 3)$, cumpliendo las tres ecuaciones."
      },
      {
        "id": "lin-2-ex4",
        "level": "intermedio",
        "methodId": "gauss-jordan-rref",
        "statement": "Resuelve por Gauss-Jordan el sistema $3 \\times 3$: $x + 2y + z = 8$, $2x + 5y + 3z = 19$, $x + 3y + 3z = 12$. Indica el valor numérico de $x$.",
        "answer": "3",
        "alternatives": ["3", "3.0"],
        "placeholder": "Valor de x...",
        "hints": [
          "Aplica $R_2 \\leftarrow R_2 - 2R_1$ y $R_3 \\leftarrow R_3 - R_1$: obtienes $[0, 1, 1 \\mid 3]$ y $[0, 1, 2 \\mid 4]$.",
          "Aplica $R_3 \\leftarrow R_3 - R_2$: resulta $[0, 0, 1 \\mid 1] \\implies z = 1$.",
          "Sube eliminando: $y = 3 - 1 = 2$, y finalmente $x = 8 - 2(2) - 1$."
        ],
        "hintsByMethod": {
          "gauss-jordan-rref": [
            "Aplica $R_2 \\leftarrow R_2 - 2R_1$ y $R_3 \\leftarrow R_3 - R_1$: obtienes $[0, 1, 1 \\mid 3]$ y $[0, 1, 2 \\mid 4]$.",
            "Aplica $R_3 \\leftarrow R_3 - R_2$: resulta $[0, 0, 1 \\mid 1] \\implies z = 1$.",
            "Sube eliminando: $y = 3 - 1 = 2$, y finalmente $x = 8 - 2(2) - 1$."
          ],
          "eliminacion-gaussiana": [
            "Una vez que obtienes $z = 1$, usa sustitución regresiva en $y + z = 3$ y $x + 2y + z = 8$.",
            "Despeja $x$ y comprueba en la tercera ecuación."
          ]
        },
        "solutionSteps": [
          "Eliminamos columna 1: $R_2 - 2R_1 \\to [0, 1, 1 \\mid 3]$ y $R_3 - R_1 \\to [0, 1, 2 \\mid 4]$.",
          "Eliminamos columna 2 hacia abajo: $R_3 - R_2 \\to [0, 0, 1 \\mid 1]$ (pivote $z = 1$).",
          "Fase ascendente: $R_2 - R_3 \\to [0, 1, 0 \\mid 2]$ ($y = 2$), $R_1 - R_3 - 2R_2 \\to [1, 0, 0 \\mid 3]$, luego $x = 3$."
        ],
        "reviewTip": "Verifica la terna $(3, 2, 1)$ en las tres ecuaciones: $3+4+1=8$, $6+10+3=19$ y $3+6+3=12$.",
        "whyCorrect": "¡Excelente! La RREF entrega $(x, y, z) = (3, 2, 1)$, por lo que $x = 3$."
      },
      {
        "id": "lin-2-ex5",
        "level": "avanzado",
        "methodId": "rango-rouche-frobenius",
        "statement": "Determina el valor de la constante $k$ para que el sistema lineal $x + 2y = 3$, $2x + 4y = k$ tenga **infinitas soluciones**.",
        "answer": "6",
        "alternatives": ["6", "6.0"],
        "placeholder": "Ej: 6",
        "hints": [
          "Forma la matriz aumentada $\\left(\\begin{array}{cc|c} 1 & 2 & 3 \\\\ 2 & 4 & k \\end{array}\\right)$.",
          "Aplica $R_2 \\leftarrow R_2 - 2R_1$ para obtener $[0, 0 \\mid k - 6]$.",
          "Para tener infinitas soluciones (compatible indeterminado) debe cumplirse $k - 6 = 0$."
        ],
        "hintsByMethod": {
          "rango-rouche-frobenius": [
            "Forma la matriz aumentada $\\left(\\begin{array}{cc|c} 1 & 2 & 3 \\\\ 2 & 4 & k \\end{array}\\right)$.",
            "Aplica $R_2 \\leftarrow R_2 - 2R_1$ para obtener $[0, 0 \\mid k - 6]$.",
            "Para tener infinitas soluciones (compatible indeterminado) debe cumplirse $k - 6 = 0$."
          ],
          "sistemas-homogeneos-parametros": [
            "Las dos ecuaciones deben representar la misma recta para que coincidan en infinitos puntos.",
            "Multiplica la primera ecuación por $2$ y compara el término independiente con $k$."
          ]
        },
        "solutionSteps": [
          "Escalonamos la matriz aumentada con $R_2 \\leftarrow R_2 - 2R_1$: la fila 2 queda $[0, 0 \\mid k - 6]$.",
          "El rango de $A$ es $1$. Para que $\\operatorname{rango}(A \\mid \\mathbf{b})$ también sea $1$, la entrada $k - 6$ debe anularse.",
          "Por tanto $k - 6 = 0 \\implies k = 6$ (para cualquier $k \\neq 6$ el sistema sería incompatible)."
        ],
        "reviewTip": "Si $k \\neq 6$, la fila $[0, 0 \\mid k - 6]$ produce contradicción; solo $k = 6$ produce infinitas soluciones.",
        "whyCorrect": "¡Impecable! Con $k = 6$ la segunda ecuación es exactamente el doble de la primera y $\\operatorname{rango}(A) = \\operatorname{rango}(A\\mid\\mathbf{b}) = 1 < 2$."
      },
      {
        "id": "lin-2-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Dadas $$A = \\begin{pmatrix} 3 & -2 \\\\ 1 & 4 \\end{pmatrix}, \\qquad B = \\begin{pmatrix} -1 & 5 \\\\ 2 & 3 \\end{pmatrix}$$ calcula la entrada $(2, 1)$ de la matriz $2A - B^T$.",
        "answer": "-3",
        "alternatives": ["-3", "-3.0"],
        "placeholder": "Ej: -3",
        "whyCorrect": "¡Correcto! Como $(2A)_{2,1} = 2(1) = 2$ y $(B^T)_{2,1} = B_{1,2} = 5$, la entrada pedida es $2 - 5 = -3$.",
        "reviewTip": "Recuerda que la transposición intercambia índices: la entrada $(2, 1)$ de $B^T$ es la entrada $(1, 2)$ de $B$.",
        "hints": [
          "Calcula la transpuesta de $B$ intercambiando filas y columnas: $B^T = \\begin{pmatrix} -1 & 2 \\\\ 5 & 3 \\end{pmatrix}$.",
          "Multiplica $A$ por $2$: $2A = \\begin{pmatrix} 6 & -4 \\\\ 2 & 8 \\end{pmatrix}$.",
          "Resta en la posición fila $2$, columna $1$: $2 - 5$."
        ],
        "solutionSteps": [
          "Calculamos $2A = \\begin{pmatrix} 6 & -4 \\\\ 2 & 8 \\end{pmatrix}$ y $B^T = \\begin{pmatrix} -1 & 2 \\\\ 5 & 3 \\end{pmatrix}$.",
          "Restamos entrada a entrada: $2A - B^T = \\begin{pmatrix} 7 & -6 \\\\ -3 & 5 \\end{pmatrix}$.",
          "Leemos la entrada en fila $2$, columna $1$: $(2A - B^T)_{2,1} = 2 - 5 = -3$."
        ],
        "methodId": "operaciones-basicas-transpuesta",
        "hintsByMethod": {
          "operaciones-basicas-transpuesta": [
            "Usa la regla $(2A - B^T)_{2,1} = 2A_{2,1} - B_{1,2}$.",
            "Identifica $A_{2,1} = 1$ y $B_{1,2} = 5$.",
            "Evalúa $2(1) - 5 = -3$."
          ],
          "multiplicacion-matricial": [
            "Forma primero $2A$ multiplicando todas las entradas de $A$ por el escalar $2$.",
            "Transpón $B$ convirtiendo su primera fila $(-1, 5)$ en su primera columna.",
            "Resta ambas matrices en la posición $(2, 1)$: $2 - 5 = -3$."
          ]
        }
      },
      {
        "id": "lin-2-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Dadas $$A = \\begin{pmatrix} 1 & 3 \\\\ -2 & 4 \\end{pmatrix}, \\qquad B = \\begin{pmatrix} 2 & -1 \\\\ 5 & 0 \\end{pmatrix}$$ calcula la traza $\\operatorname{tr}(AB)$.",
        "answer": "19",
        "alternatives": ["19", "19.0"],
        "placeholder": "Ej: 19",
        "whyCorrect": "¡Muy bien! Las entradas diagonales de $AB$ son $(AB)_{1,1} = 17$ y $(AB)_{2,2} = 2$, cuya suma es $\\operatorname{tr}(AB) = 19$.",
        "reviewTip": "La traza es la suma de los elementos de la diagonal principal; no necesitas calcular las entradas fuera de la diagonal.",
        "hints": [
          "Calcula la entrada $(1, 1)$ de $AB$ (fila 1 de $A$ por columna 1 de $B$): $(1)(2) + (3)(5) = 17$.",
          "Calcula la entrada $(2, 2)$ de $AB$ (fila 2 de $A$ por columna 2 de $B$): $(-2)(-1) + (4)(0) = 2$.",
          "Suma ambos elementos diagonales: $17 + 2$."
        ],
        "solutionSteps": [
          "Calculamos el producto fila $\\times$ columna para $(AB)_{1,1}$: $(1)(2) + (3)(5) = 2 + 15 = 17$.",
          "Calculamos el producto fila $\\times$ columna para $(AB)_{2,2}$: $(-2)(-1) + (4)(0) = 2 + 0 = 2$.",
          "Sumamos la diagonal principal: $\\operatorname{tr}(AB) = 17 + 2 = 19$."
        ],
        "methodId": "multiplicacion-matricial",
        "hintsByMethod": {
          "multiplicacion-matricial": [
            "Calcula $(AB)_{1,1} = 1(2) + 3(5) = 17$.",
            "Calcula $(AB)_{2,2} = (-2)(-1) + 4(0) = 2$.",
            "Suma la diagonal: $17 + 2 = 19$."
          ],
          "operaciones-basicas-transpuesta": [
            "Recuerda la propiedad cíclica $\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$ para comprobar tu resultado.",
            "En $BA$: $(BA)_{1,1} = 2(1) + (-1)(-2) = 4$ y $(BA)_{2,2} = 5(3) + 0(4) = 15$.",
            "Suma $4 + 15 = 19$, confirmando el valor exacto."
          ]
        }
      },
      {
        "id": "lin-2-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Resuelve el sistema lineal $$\\begin{cases} x + y + z = 9 \\\\ 2x - y + z = 5 \\\\ x + 2y - z = 4 \\end{cases}$$ e indica el valor de $x$.",
        "answer": "2",
        "alternatives": ["2", "2.0"],
        "placeholder": "Ej: 2",
        "whyCorrect": "¡Impecable! La solución única del sistema es $(x, y, z) = (2, 3, 4)$, por lo que $x = 2$.",
        "reviewTip": "Comprueba tu terna $(x, y, z) = (2, 3, 4)$ en las tres ecuaciones originales para garantizar cero errores de signo.",
        "hints": [
          "Elimina $z$ sumando la ecuación 1 con la 3 ($2x + 3y = 13$) y la ecuación 2 con la 3 ($3x + y = 9$).",
          "Despeja $y = 9 - 3x$ de la segunda ecuación reducida.",
          "Sustituye en $2x + 3(9 - 3x) = 13$ para hallar $x$."
        ],
        "solutionSteps": [
          "Eliminamos $z$ sumando $E_1 + E_3$ y $E_2 + E_3$: obtenemos el sistema $2 \\times 2$ dado por $2x + 3y = 13$ y $3x + y = 9$.",
          "Multiplicamos la segunda por $3$ ($9x + 3y = 27$) y restamos la primera: $(9x - 2x) = 27 - 13 \\implies 7x = 14 \\implies x = 2$.",
          "Verificamos el resto de variables: $y = 9 - 3(2) = 3$ y $z = 9 - 2 - 3 = 4$ (cumple las tres ecuaciones)."
        ],
        "methodId": "eliminacion-gaussiana",
        "hintsByMethod": {
          "eliminacion-gaussiana": [
            "Reduce la matriz aumentada con $R_2 \\leftarrow R_2 - 2R_1$ y $R_3 \\leftarrow R_3 - R_1$.",
            "Obtienes $-3y - z = -13$ y $y - 2z = -5$, de donde $z = 4$ e $y = 3$.",
            "Por sustitución regresiva en $x + y + z = 9$: $x = 9 - 3 - 4 = 2$."
          ],
          "gauss-jordan-rref": [
            "Lleva la matriz aumentada hasta la forma escalonada reducida $I_3 \\mid \\mathbf{s}$.",
            "Las tres filas finales leen directamente $x = 2$, $y = 3$ y $z = 4$.",
            "Indica el valor de $x = 2$."
          ]
        }
      },
      {
        "id": "lin-2-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "sistemas-homogeneos-parametros",
        "statement": "Determina el valor de $k \\in \\mathbb{R}$ para el cual el sistema homogéneo admite **infinitas soluciones** (soluciones no triviales): $$\\begin{cases} x + 2y + z = 0 \\\\ 2x + 5y + 4z = 0 \\\\ x + 3y + kz = 0 \\end{cases}$$",
        "placeholder": "Ej: 3",
        "answer": "3",
        "alternatives": [
          "3",
          "3.0"
        ],
        "hints": [
          "Un sistema homogéneo cuadrado $A\\mathbf{x} = \\mathbf{0}$ tiene soluciones no triviales si y solo si $\\operatorname{rango}(A) < 3$ (equivalentemente, si al escalonar aparece una fila de ceros).",
          "Aplica operaciones de fila a la matriz de coeficientes: $F_2 \\leftarrow F_2 - 2F_1$ y $F_3 \\leftarrow F_3 - F_1$.",
          "Realiza $F_3 \\leftarrow F_3 - F_2$ para obtener el pivote final $k - 3$ e iguálalo a $0$."
        ],
        "hintsByMethod": {
          "sistemas-homogeneos-parametros": [
            "Reduce $F_2 \\leftarrow F_2 - 2F_1$ obteniendo $[0, 1, 2]$, y $F_3 \\leftarrow F_3 - F_1$ obteniendo $[0, 1, k - 1]$.",
            "Aplica $F_3 \\leftarrow F_3 - F_2$ para llegar a la tercera fila $[0, 0, k - 3]$.",
            "Para que exista variable libre ($\\operatorname{rango}(A) < 3$), exige $k - 3 = 0 \\implies k = 3$."
          ],
          "rango-rouche-frobenius": [
            "Por Rouché-Frobenius en un sistema homogéneo con $n = 3$ incógnitas, hay infinitas soluciones $\\iff \\operatorname{rango}(A) < 3$.",
            "Escalonando $A$ se obtiene la matriz triangular superior con diagonal $(1, 1, k - 3)$.",
            "El rango cae a $2$ únicamente cuando $k - 3 = 0$, es decir $k = 3$."
          ]
        },
        "solutionSteps": [
          "Un sistema homogéneo $3 \\times 3$ posee infinitas soluciones $\\iff \\operatorname{rango}(A) < 3$. Escalonamos la matriz de coeficientes $A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 5 & 4 \\\\ 1 & 3 & k \\end{pmatrix}$.",
          "Aplicamos $F_2 \\leftarrow F_2 - 2F_1$ y $F_3 \\leftarrow F_3 - F_1$: obtenemos $\\begin{pmatrix} 1 & 2 & 1 \\\\ 0 & 1 & 2 \\\\ 0 & 1 & k - 1 \\end{pmatrix}$.",
          "Aplicamos $F_3 \\leftarrow F_3 - F_2$: resulta la matriz escalonada $\\begin{pmatrix} 1 & 2 & 1 \\\\ 0 & 1 & 2 \\\\ 0 & 0 & k - 3 \\end{pmatrix}$.",
          "$\\operatorname{rango}(A) < 3 \\iff k - 3 = 0 \\iff k = 3$. $\\therefore$ El sistema tiene soluciones no triviales exactamente cuando $k = 3$. $\\blacksquare$"
        ],
        "whyCorrect": "Al escalonar por Gauss, la tercera fila se reduce a $[0, 0, k - 3]$, por lo que el rango es menor que $3$ solo si $k = 3$.",
        "reviewTip": "Todo sistema homogéneo es siempre compatible (tiene al menos la solución trivial $\\mathbf{0}$); tiene infinitas soluciones exactamente cuando pierde al menos un pivote."
      },
      {
        "id": "lin-2-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "gauss-jordan-rref",
        "statement": "Resuelve por eliminación de Gauss-Jordan el sistema lineal $$\\begin{cases} x - y + 2z = 7 \\\\ 2x + y - z = 2 \\\\ 3x + 2y + z = 11 \\end{cases}$$ e indica el valor de la suma $x + y + z$.",
        "placeholder": "Ej: 6",
        "answer": "6",
        "alternatives": [
          "6",
          "6.0"
        ],
        "hints": [
          "Escribe la matriz aumentada y elimina la primera columna debajo del pivote $1$ con $F_2 \\leftarrow F_2 - 2F_1$ y $F_3 \\leftarrow F_3 - 3F_1$.",
          "Obtendrás el subsistema reducido $3y - 5z = -12$ y $5y - 5z = -10$ (esta última se simplifica a $y - z = -2$).",
          "Resuelve el sistema completo obteniendo $(x, y, z) = (2, 1, 3)$, comprueba en las tres ecuaciones y suma $x + y + z$."
        ],
        "hintsByMethod": {
          "gauss-jordan-rref": [
            "Aplica $F_2 \\leftarrow F_2 - 2F_1$ ($[0, 3, -5 \\mid -12]$) y $F_3 \\leftarrow F_3 - 3F_1$ ($[0, 5, -5 \\mid -10]$).",
            "Divide $F_3$ entre $5$ ($[0, 1, -1 \\mid -2]$), intercambia $F_2 \\leftrightarrow F_3$ y reduce hasta obtener $z = 3, y = 1, x = 2$.",
            "Suma las tres coordenadas de la solución única: $2 + 1 + 3 = 6$."
          ],
          "eliminacion-gaussiana": [
            "Resta las ecuaciones reducidas $5y - 5z = -10$ y $3y - 5z = -12$ para eliminar $z$: $2y = 2 \\implies y = 1$.",
            "Sustituye hacia atrás: $y - z = -2 \\implies z = 3$, y en la primera ecuación $x - 1 + 6 = 7 \\implies x = 2$.",
            "Calcula $x + y + z = 2 + 1 + 3 = 6$."
          ]
        },
        "solutionSteps": [
          "Partimos de la matriz aumentada $\\left(\\begin{array}{ccc|c} 1 & -1 & 2 & 7 \\\\ 2 & 1 & -1 & 2 \\\\ 3 & 2 & 1 & 11 \\end{array}\\right)$ y aplicamos $F_2 \\leftarrow F_2 - 2F_1$ y $F_3 \\leftarrow F_3 - 3F_1$, obteniendo $\\left(\\begin{array}{ccc|c} 1 & -1 & 2 & 7 \\\\ 0 & 3 & -5 & -12 \\\\ 0 & 5 & -5 & -10 \\end{array}\\right)$.",
          "Restamos $F_2$ de $F_3$ ($F_3 \\leftarrow F_3 - F_2$): obtenemos $2y = 2 \\implies y = 1$. Sustituyendo en $5y - 5z = -10$ resulta $5 - 5z = -10 \\implies z = 3$.",
          "Finalmente, en la primera ecuación $x - 1 + 2(3) = 7 \\iff x = 2$. Comprobación en las tres ecuaciones: $2 - 1 + 6 = 7$, $4 + 1 - 3 = 2$ y $6 + 2 + 3 = 11$.",
          "Sumamos las tres componentes: $x + y + z = 2 + 1 + 3 = 6$. $\\therefore x + y + z = 6$. $\\blacksquare$"
        ],
        "whyCorrect": "La solución única del sistema es $(x, y, z) = (2, 1, 3)$, cuya suma de componentes es $2 + 1 + 3 = 6$.",
        "reviewTip": "Sustituye siempre $(x, y, z)$ en las tres ecuaciones originales antes de responder; tarda unos segundos y garantiza cero errores aritméticos."
      }
    ],
    "quiz": [
      {
        "methodId": "multiplicacion-matricial",
        "question": "Si $A$ es una matriz de orden $3 \\times 5$ y $B$ es de orden $5 \\times 2$, ¿cuál es el orden del producto $AB$?",
        "options": [
          "$5 \\times 5$",
          "$3 \\times 2$",
          "$2 \\times 3$",
          "El producto no está definido"
        ],
        "correctIndex": 1,
        "explanation": "Al coincidir los índices internos ($5 = 5$), el producto $AB$ existe y adopta los índices externos: $3 \\times 2$."
      },
      {
        "methodId": "operaciones-basicas-transpuesta",
        "question": "¿A qué es igual la transpuesta de un producto de matrices $(AB)^T$?",
        "options": [
          "$A^T B^T$",
          "$B^T A^T$",
          "$(BA)^T$",
          "$A B^T$"
        ],
        "correctIndex": 1,
        "explanation": "La transpuesta de un producto invierte el orden de los factores: $(AB)^T = B^T A^T$."
      },
      {
        "methodId": "gauss-jordan-rref",
        "question": "¿Cuál de las siguientes operaciones NO es una operación elemental de fila válida?",
        "options": [
          "Intercambiar $R_1 \\leftrightarrow R_3$",
          "Multiplicar una fila por $-\\frac{1}{2}$",
          "Sumar $3R_1$ a la fila $R_2$",
          "Multiplicar toda la fila $R_2$ por $0$"
        ],
        "correctIndex": 3,
        "explanation": "Multiplicar una fila por $0$ borra información de manera irreversible y altera el conjunto solución; solo se permiten escalares $k \\neq 0$."
      },
      {
        "methodId": "rango-rouche-frobenius",
        "question": "Al reducir $[A \\mid \\mathbf{b}]$ de un sistema $3 \\times 3$, la última fila queda $[0\\;0\\;0 \\mid 4]$. ¿Qué se concluye?",
        "options": [
          "Tiene solución única con $z = 4$",
          "Tiene infinitas soluciones",
          "El sistema es incompatible (no tiene solución)",
          "Falta dividir la última fila por $4$"
        ],
        "correctIndex": 2,
        "explanation": "La fila $[0\\;0\\;0 \\mid 4]$ equivale a $0 = 4$, una contradicción que demuestra $\\operatorname{rango}(A) < \\operatorname{rango}(A\\mid\\mathbf{b})$ (incompatible)."
      },
      {
        "methodId": "sistemas-homogeneos-parametros",
        "question": "Un sistema lineal **homogéneo** $A\\mathbf{x} = \\mathbf{0}$ con $3$ ecuaciones y $4$ incógnitas tiene siempre:",
        "options": [
          "Ninguna solución",
          "Únicamente la solución trivial $\\mathbf{x} = \\mathbf{0}$",
          "Infinitas soluciones (al menos una variable libre)",
          "Exactamente $4$ soluciones"
        ],
        "correctIndex": 2,
        "explanation": "Todo sistema homogéneo es compatible, y como $\\operatorname{rango}(A) \\le 3 < 4$, siempre queda al menos $4 - \\operatorname{rango}(A) \\ge 1$ variable libre."
      }
    ]
  });
})(window.MatInteractiva);
