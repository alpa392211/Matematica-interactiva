/* ==========================================================================
   MATETIC - Tema Autónomo: Álgebra Lineal y Vectores — Determinantes, Matriz Inversa, Regla de Cramer y Valores/Vectores Propios
   Archivo: js/data/topics/lin-3.js
   ========================================================================== */

(function (ns) {
  'use strict';

  ns.registerTopic('algebra-lineal', {
    "id": "lin-3",
    "title": "Determinantes, Matriz Inversa, Regla de Cramer y Valores/Vectores Propios",
    "summary": "Determinantes 2×2 y 3×3 por Sarrus, cofactores y reducción triangular; matriz inversa por Gauss-Jordan y adjunta; Regla de Cramer; ecuación característica, valores propios (eigenvalores), vectores propios y diagonalización.",
    "graphPreset": "x^2 - 5*x + 6",
    "interactiveGraph": {
      "mode": "general",
      "title": "Polinomio Característico y Raíces (Valores Propios λ)",
      "description": "Los valores propios (eigenvalores) de una matriz cuadrada $A$ son exactamente los cruces por cero de su polinomio característico $p(\\lambda) = \\det(A - \\lambda I) = 0$.",
      "fnExpr": "x^2 - 5*x + 6",
      "initialX0": 2,
      "presets": [
        {
          "label": "Característico $\\lambda^2 - 5\\lambda + 6$ (raíces $2, 3$)",
          "expr": "x^2 - 5*x + 6",
          "x0": 2
        },
        {
          "label": "Eigenvalor doble $(\\lambda - 3)^2$",
          "expr": "(x - 3)^2",
          "x0": 3
        },
        {
          "label": "Cúbico $(\\lambda - 1)(\\lambda - 2)(\\lambda - 3)$",
          "expr": "(x - 1)*(x - 2)*(x - 3)",
          "x0": 2
        }
      ]
    },
    "theory": {
      "intro": [
        "El **determinante** asigna a cada matriz cuadrada $A$ un único número $\\det(A)$ que encierra información crucial: mide cuánto escala áreas o volúmenes la transformación lineal y decide al instante si $A$ es **invertible** ($\\det(A) \\neq 0$) o **singular** ($\\det(A) = 0$).",
        "Sobre esa base se construyen tres herramientas centrales del Álgebra Lineal aplicada: la **matriz inversa** $A^{-1}$, la **Regla de Cramer** para sistemas cuadrados, y el análisis espectral de **valores y vectores propios** ($A\\mathbf{v} = \\lambda\\mathbf{v}$), pilar de las vibraciones mecánicas, mecánica cuántica, sistemas de EDO y ciencia de datos (PCA)."
      ],
      "prerequisites": [
        "Multiplicación matricial, matriz identidad $I_n$ y reducción por Gauss-Jordan.",
        "Resolución de ecuaciones polinomiales (cuadráticas y cúbicas factorizables) y sistemas homogéneos $M\\mathbf{v} = \\mathbf{0}$.",
        "Concepto de rango e independencia lineal."
      ],
      "detailedExplanation": [
        "**1. Determinantes (Sarrus, cofactores y reducción triangular):** Para $2 \\times 2$, $\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc$. Para $3 \\times 3$ puede aplicarse la **Regla de Sarrus** (solo válida en $3 \\times 3$) o la **expansión por cofactores** a lo largo de la fila o columna con más ceros: $\\det(A) = \\sum_j a_{ij}(-1)^{i+j}M_{ij}$. Para cualquier tamaño $n \\times n$, la reducción triangular recuerda tres efectos: intercambiar dos filas cambia el signo de $\\det$; multiplicar una fila por $k$ multiplica $\\det$ por $k$; y sumar un múltiplo de una fila a otra NO altera $\\det$.",
        "**2. Matriz inversa $A^{-1}$:** Una matriz cuadrada $A$ tiene **inversa** $A^{-1}$ (tal que $AA^{-1} = A^{-1}A = I_n$) si y solo si $\\det(A) \\neq 0$. Para $2 \\times 2$ existe la fórmula directa $A^{-1} = \\frac{1}{ad-bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$. En general $A^{-1}$ se calcula eficientemente por **Gauss-Jordan** llevando $[A \\mid I_n] \\to [I_n \\mid A^{-1}]$, o teóricamente mediante la **matriz adjunta**: $A^{-1} = \\frac{1}{\\det(A)}\\operatorname{adj}(A)$.",
        "**3. Regla de Cramer:** Si $A$ es $n \\times n$ con $D = \\det(A) \\neq 0$, el sistema $A\\mathbf{x} = \\mathbf{b}$ tiene solución única dada explícitamente por $x_i = \\frac{\\det(A_i)}{\\det(A)}$, donde $A_i$ se obtiene reemplazando la columna $i$ de $A$ por el vector de términos independientes $\\mathbf{b}$. Es especialmente valiosa cuando solo interesa una incógnita o cuando $A$ contiene parámetros simbólicos.",
        "**4. Valores propios (eigenvalores), vectores propios (eigenvectores) y diagonalización:** Un vector no nulo $\\mathbf{v} \\neq \\mathbf{0}$ es **vector propio** de $A$ asociado al **valor propio** $\\lambda$ si $A\\mathbf{v} = \\lambda\\mathbf{v}$, lo que equivale a $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$. Para que exista solución no trivial debe anularse el determinante: $\\det(A - \\lambda I) = 0$ (**ecuación característica**). Si $A$ posee $n$ vectores propios linealmente independientes, entonces es **diagonalizable**: $A = P D P^{-1}$, facilitando potencias $A^k = P D^k P^{-1}$."
      ],
      "simpleIntro": "El determinante es el termómetro de una matriz cuadrada: si vale $0$, la matriz colapsa el espacio y no tiene inversa; si es distinto de $0$, puedes invertirla y resolver sistemas con Cramer. Por su parte, los vectores propios son las direcciones privilegiadas que la matriz solo estira o encoge (por un factor $\\lambda$) sin girarlas.",
      "simplePrereqs": "Necesitas saber multiplicar matrices, hacer eliminación de Gauss-Jordan y factorizar polinomios cuadráticos.",
      "detailedSimple": [
        "Para un determinante $3 \\times 3$, elige siempre la fila o columna que tenga más ceros: te ahorra la mitad de las cuentas con cofactores.",
        "La inversa $A^{-1}$ deshace lo que hace $A$; con Gauss-Jordan pones la identidad al lado de $A$ y, al convertir la izquierda en $I$, la derecha se convierte automáticamente en $A^{-1}$.",
        "La Regla de Cramer despeja cada variable $x_i$ dividiendo dos determinantes: arriba sustituyes la columna de esa variable por el vector de respuestas $\\mathbf{b}$, y abajo va $\\det(A)$.",
        "Para hallar valores propios restas $\\lambda$ en la diagonal principal, calculas el determinante igualado a $0$ y resuelves el polinomio; luego sustituyes cada $\\lambda$ para encontrar su vector propio."
      ],
      "concepts": [
        {
          "title": "1. Propiedades Multiplicativas del Determinante",
          "body": "$$\\det(AB) = \\det(A)\\det(B), \\qquad \\det(A^T) = \\det(A), \\qquad \\det(A^{-1}) = \\frac{1}{\\det(A)}, \\qquad \\det(kA_{n\\times n}) = k^n \\det(A)$$",
          "simple": "Ojo con la última regla: si multiplicas toda una matriz $3 \\times 3$ por $2$, su determinante se multiplica por $2^3 = 8$, no por $2$."
        },
        {
          "title": "2. Criterio de Invertibilidad",
          "body": "Para una matriz $A$ de orden $n \\times n$, las siguientes condiciones son equivalentes: $A$ es invertible $\\iff \\det(A) \\neq 0 \\iff \\operatorname{rango}(A) = n \\iff A\\mathbf{x} = \\mathbf{0}$ solo tiene la solución trivial $\\iff \\lambda = 0$ no es valor propio.",
          "simple": "Todas esas frases significan exactamente lo mismo: si el determinante no es cero, la matriz es invertible y todo sistema $A\\mathbf{x} = \\mathbf{b}$ tiene solución única."
        },
        {
          "title": "3. Traza, Determinante y Espectro",
          "body": "La suma de los valores propios (con multiplicidad) es siempre la **traza** de $A$, y su producto es siempre el **determinante**: $$\\sum_{i=1}^n \\lambda_i = \\operatorname{tr}(A), \\qquad \\prod_{i=1}^n \\lambda_i = \\det(A)$$ En $2 \\times 2$: $\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = 0$.",
          "simple": "Atajo de oro en matrices $2 \\times 2$: los dos valores propios siempre suman lo mismo que la diagonal y multiplican lo mismo que el determinante."
        },
        {
          "title": "4. Diagonalización $A = P D P^{-1}$",
          "body": "Si las columnas de $P$ son $n$ vectores propios linealmente independientes de $A$ y $D = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_n)$, entonces $A = P D P^{-1}$ y $A^k = P D^k P^{-1}$.",
          "simple": "Diagonalizar convierte a $A$ en una matriz diagonal $D$ facilísima de elevar a la potencia $k$: solo elevas cada $\\lambda_i$ a la $k$."
        }
      ],
      "formulas": [
        {
          "label": "Inversa $2 \\times 2$ y Fórmula General con Adjunta",
          "expr": "\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}, \\qquad A^{-1} = \\frac{1}{\\det(A)}\\operatorname{adj}(A)",
          "note": "La adjunta adj(A) es la transpuesta de la matriz de cofactores Cᵀ.",
          "simple": "En $2 \\times 2$: intercambias la diagonal principal, cambias de signo la otra diagonal y divides todo entre el determinante."
        },
        {
          "label": "Regla de Cramer",
          "expr": "x_i = \\frac{\\det(A_i)}{\\det(A)} \\qquad (i = 1, 2, \\dots, n; \\quad \\det(A) \\neq 0)",
          "note": "Si det(A) = 0, la Regla de Cramer no puede aplicarse y debe usarse Gauss-Jordan.",
          "simple": "Divides el determinante obtenido al meter $\\mathbf{b}$ en la columna $i$ entre el determinante original de $A$."
        },
        {
          "label": "Ecuación Característica y Espacio Propio",
          "expr": "p(\\lambda) = \\det(A - \\lambda I) = 0, \\qquad E_{\\lambda} = \\ker(A - \\lambda I) = \\{\\mathbf{v} : (A - \\lambda I)\\mathbf{v} = \\mathbf{0}\\}",
          "note": "Todo vector propio debe ser distinto del vector cero (v ≠ 0); el espacio propio sí incluye al 0.",
          "simple": "Primero hallas $\\lambda$ anulando el determinante; después resuelves el sistema homogéneo $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$ para sacar los vectores propios."
        },
        {
          "label": "Polinomio Característico Rápido para $2 \\times 2$",
          "expr": "\\lambda^2 - \\operatorname{tr}(A)\\,\\lambda + \\det(A) = 0",
          "note": "Evita errores de signos al expandir (a - λ)(d - λ) - bc.",
          "simple": "Anota directamente $\\lambda^2 - (\\text{suma diagonal})\\lambda + (\\text{determinante}) = 0$."
        }
      ],
      "theorems": [
        {
          "badge": "Teorema Clásico de Sistemas",
          "title": "Demostración de la Regla de Cramer",
          "hypothesis": "Sea $A$ una matriz cuadrada $n \\times n$ con $\\det(A) \\neq 0$, y sea $\\mathbf{x} = (x_1, \\dots, x_n)^T$ la solución única de $A\\mathbf{x} = \\mathbf{b}$.",
          "statement": "Para cada índice $i \\in \\{1, \\dots, n\\}$, se cumple $$x_i = \\frac{\\det(A_i)}{\\det(A)}$$ donde $A_i$ es la matriz que resulta de reemplazar la columna $i$ de $A$ por $\\mathbf{b}$.",
          "proofSteps": [
            "Define la matriz $I_i(\\mathbf{x})$ que coincide con la identidad $I_n$ salvo en su columna $i$, la cual contiene al vector $\\mathbf{x}$.",
            "Por la definición del producto matricial por columnas, las columnas $j \\neq i$ de $A \\cdot I_i(\\mathbf{x})$ son las columnas $\\mathbf{a}_j$ de $A$, y su columna $i$ es $A\\mathbf{x} = \\mathbf{b}$; luego $A \\cdot I_i(\\mathbf{x}) = A_i$.",
            "Por otro lado, expandiendo $\\det(I_i(\\mathbf{x}))$ por cofactores a lo largo de la fila $i$, la única entrada no nula fuera de la diagonal o en ella da $\\det(I_i(\\mathbf{x})) = x_i \\cdot \\det(I_{n-1}) = x_i$.",
            "Aplicando la multiplicatividad del determinante: $\\det(A_i) = \\det(A)\\det(I_i(\\mathbf{x})) = \\det(A) \\cdot x_i$; al ser $\\det(A) \\neq 0$, se despeja $x_i = \\frac{\\det(A_i)}{\\det(A)}$. $\\blacksquare$"
          ],
          "simple": "Al multiplicar $A$ por la matriz identidad modificada con $\\mathbf{x}$ en la columna $i$ aparece justo $A_i$, y al tomar determinantes sale directo $\\det(A) x_i = \\det(A_i)$."
        },
        {
          "badge": "Teorema Espectral Fundamental",
          "title": "Independencia Lineal de Vectores Propios de Valores Propios Distintos",
          "hypothesis": "Sean $\\lambda_1, \\lambda_2, \\dots, \\lambda_k$ valores propios **distintos dos a dos** de una matriz cuadrada $A$, con vectores propios asociados $\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k$ ($\\mathbf{v}_j \\neq \\mathbf{0}$).",
          "statement": "El conjunto $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k\\}$ es linealmente independiente. En particular, si $A_{n\\times n}$ tiene $n$ valores propios distintos, entonces $A$ es diagonalizable.",
          "proofSteps": [
            "Procede por inducción sobre $k$. Para $k = 1$, $\\{\\mathbf{v}_1\\}$ es independiente porque $\\mathbf{v}_1 \\neq \\mathbf{0}$.",
            "Suponga el resultado cierto para $k - 1$ vectores y considere una relación $c_1\\mathbf{v}_1 + \\cdots + c_k\\mathbf{v}_k = \\mathbf{0}$ (ecuación 1).",
            "Aplica $A$ a ambos miembros usando $A\\mathbf{v}_j = \\lambda_j\\mathbf{v}_j$: $c_1\\lambda_1\\mathbf{v}_1 + \\cdots + c_k\\lambda_k\\mathbf{v}_k = \\mathbf{0}$ (ecuación 2). Resta $\\lambda_k$ veces la ecuación 1 de la ecuación 2 para eliminar $\\mathbf{v}_k$: $c_1(\\lambda_1 - \\lambda_k)\\mathbf{v}_1 + \\cdots + c_{k-1}(\\lambda_{k-1} - \\lambda_k)\\mathbf{v}_{k-1} = \\mathbf{0}$.",
            "Por hipótesis inductiva todos los coeficientes son cero: $c_j(\\lambda_j - \\lambda_k) = 0$. Como $\\lambda_j \\neq \\lambda_k$, resulta $c_1 = \\cdots = c_{k-1} = 0$, y de la ecuación 1 también $c_k = 0$. $\\blacksquare$"
          ],
          "simple": "Dos vectores propios con factores de estiramiento distintos nunca pueden apuntar en la misma dirección; si una matriz $n\\times n$ tiene $n$ valores propios diferentes, su diagonalización está 100 % garantizada."
        }
      ]
    },
    "methods": [
      {
        "id": "determinante-sarrus-cofactores",
        "badge": "Forma 1 · Sarrus y Expansión por Cofactores",
        "title": "Calcular $\\det(A)$ en $2 \\times 2$ y $3 \\times 3$ eligiendo la fila/columna con más ceros",
        "when": "Para determinantes $2 \\times 2$ y $3 \\times 3$, o matrices con filas/columnas dispersas (muchos ceros).",
        "idea": "En $3 \\times 3$, la expansión por cofactores a lo largo de una fila o columna con ceros reduce el cálculo a uno o dos determinantes $2 \\times 2$, y Sarrus sirve de comprobación.",
        "simple": "Antes de hacer cuentas, busca la fila o columna que tenga más ceros y expande por ahí respetando el tablero de signos $+, -, +$.",
        "steps": [
          "Elige la fila o columna con mayor cantidad de ceros.",
          "Recuerda el tablero de signos $(-1)^{i+j}$ y multiplica cada entrada no nula por su menor $2 \\times 2$ (tachando su fila y columna).",
          "Suma los resultados (o comprueba con la Regla de Sarrus en matrices $3 \\times 3$)."
        ],
        "miniExample": "$\\det\\begin{pmatrix} 2 & 0 & 1 \\\\ 3 & 4 & 0 \\\\ 0 & 5 & 2 \\end{pmatrix} = 2(8 - 0) - 0 + 1(15 - 0) = 16 + 15 = 31$.",
        "moreExamples": [
          {
            "title": "Determinante $3 \\times 3$ expandiendo por columna con cero",
            "problem": "Calcula $\\det\\begin{pmatrix} 3 & 1 & 2 \\\\ 0 & 5 & -1 \\\\ 2 & 0 & 4 \\end{pmatrix}$.",
            "steps": [
              "Expande por la fila 3 (tiene un cero en $(3,2)$): signos $(+, -, +)$.",
              "$+2\\det\\begin{pmatrix} 1 & 2 \\\\ 5 & -1 \\end{pmatrix} - 0 + 4\\det\\begin{pmatrix} 3 & 1 \\\\ 0 & 5 \\end{pmatrix}$.",
              "Opera: $2(-1 - 10) + 4(15 - 0) = -22 + 60 = 38$."
            ],
            "result": "$38$"
          },
          {
            "title": "Determinante $3 \\times 3$ por Regla de Sarrus",
            "problem": "Verifica $\\det\\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 4 \\\\ 5 & 6 & 0 \\end{pmatrix}$ con Sarrus.",
            "steps": [
              "Diagonales descendentes: $(1)(1)(0) + (2)(4)(5) + (3)(0)(6) = 0 + 40 + 0 = 40$.",
              "Diagonales ascendentes: $(5)(1)(3) + (6)(4)(1) + (0)(0)(2) = 15 + 24 + 0 = 39$.",
              "Resta: $\\det = 40 - 39 = 1$."
            ],
            "result": "$1$"
          }
        ],
        "tags": ["algebra-lineal", "determinantes", "sarrus", "cofactores"]
      },
      {
        "id": "propiedades-reduccion-det",
        "badge": "Forma 2 · Reducción Triangular y Propiedades de $\\det$",
        "title": "Llevar $A$ a forma triangular superior rastreando signos y factores",
        "when": "Imprescindible para matrices $4 \\times 4$ o mayores, o cuando piden $\\det(2A^3 B^{-1})$ sin calcular las matrices.",
        "idea": "El determinante de una matriz triangular es simplemente el producto de su diagonal principal; solo debes rastrear cambios de signo por permutaciones y factores comunes.",
        "simple": "Escalonando como en Gauss, las sumas de filas NO cambian el determinante; al llegar a triangular solo multiplicas la diagonal principal.",
        "steps": [
          "Aplica operaciones $R_i \\leftarrow R_i + kR_j$ (no cambian $\\det$) para hacer ceros bajo la diagonal.",
          "Si intercambias dos filas, multiplica el factor de ajuste por $-1$; si sacas un factor común $c$ de una fila, multiplícalo afuera.",
          "Multiplica las entradas de la diagonal principal y ajusta con los factores acumulados."
        ],
        "miniExample": "Si $A$ es $3\\times 3$ con $\\det(A) = 4$, entonces $\\det(2A^{-1}) = 2^3 \\cdot \\frac{1}{4} = 8/4 = 2$.",
        "moreExamples": [
          {
            "title": "Determinante $4 \\times 4$ por reducción triangular",
            "problem": "Calcula $\\det\\begin{pmatrix} 1 & 2 & 0 & 1 \\\\ 0 & 3 & 1 & 2 \\\\ 0 & 0 & -2 & 5 \\\\ 0 & 0 & 0 & 4 \\end{pmatrix}$.",
            "steps": [
              "Reconoce que la matriz ya es triangular superior (todos ceros debajo de la diagonal).",
              "Multiplica directamente la diagonal principal: $(1)(3)(-2)(4)$.",
              "Resultado: $-24$."
            ],
            "result": "$-24$"
          },
          {
            "title": "Cálculo algebraico con propiedades de determinantes",
            "problem": "Si $A$ y $B$ son matrices $3 \\times 3$ con $\\det(A) = 2$ y $\\det(B) = -5$, halla $\\det(3 A^2 B^T)$.",
            "steps": [
              "Saca el escalar $3$ elevado al orden $n = 3$: $3^3 \\det(A^2 B^T) = 27\\det(A^2)\\det(B^T)$.",
              "Usa $\\det(A^2) = (\\det A)^2 = 4$ y $\\det(B^T) = \\det(B) = -5$.",
              "Multiplica: $27 \\cdot 4 \\cdot (-5) = -540$."
            ],
            "result": "$-540$"
          }
        ],
        "tags": ["algebra-lineal", "determinantes", "propiedades", "triangular"]
      },
      {
        "id": "inversa-gauss-adjunta",
        "badge": "Forma 3 · Matriz Inversa (Gauss-Jordan y Adjunta)",
        "title": "Hallar $A^{-1}$ mediante $[A \\mid I] \\to [I \\mid A^{-1}]$ o la fórmula $2 \\times 2$",
        "when": "Para resolver sistemas $A\\mathbf{x} = \\mathbf{b}$ como $\\mathbf{x} = A^{-1}\\mathbf{b}$, despejar ecuaciones matriciales o diagonalizar $P D P^{-1}$.",
        "idea": "Para $2 \\times 2$ usa la fórmula instantánea; para $3 \\times 3$ o mayor aumenta $[A \\mid I]$ y aplica Gauss-Jordan hasta que la izquierda sea $I$.",
        "simple": "Verifica primero $\\det(A) \\neq 0$. En $2 \\times 2$ voltea la diagonal, cambia signos de la otra y divide por $\\det$; en $3 \\times 3$ usa Gauss-Jordan pegando $I_3$ a la derecha.",
        "steps": [
          "Comprueba que $\\det(A) \\neq 0$ (si es $0$, concluye que $A$ es singular y no tiene inversa).",
          "Aplica la fórmula $2 \\times 2$ o reduce $[A \\mid I_n]$ mediante operaciones elementales de fila hasta $[I_n \\mid B]$.",
          "Comprueba siempre multiplicando $A \\cdot A^{-1} = I_n$."
        ],
        "miniExample": "Para $A = \\begin{pmatrix} 4 & 7 \\\\ 1 & 2 \\end{pmatrix}$: $\\det = 8 - 7 = 1 \\implies A^{-1} = \\begin{pmatrix} 2 & -7 \\\\ -1 & 4 \\end{pmatrix}$.",
        "moreExamples": [
          {
            "title": "Inversa $3 \\times 3$ por Gauss-Jordan $[A \\mid I_3]$",
            "problem": "Halla la inversa de $A = \\begin{pmatrix} 1 & 0 & 2 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$.",
            "steps": [
              "Arma $[A \\mid I_3]$ con $R_1 = [1, 0, 2 \\mid 1, 0, 0]$, $R_2 = [0, 1, 0 \\mid 0, 1, 0]$, $R_3 = [0, 0, 1 \\mid 0, 0, 1]$.",
              "Aplica una sola operación $R_1 \\leftarrow R_1 - 2R_3$: $R_1 = [1, 0, 0 \\mid 1, 0, -2]$.",
              "Lee la mitad derecha: $A^{-1} = \\begin{pmatrix} 1 & 0 & -2 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$."
            ],
            "result": "$A^{-1} = \\begin{pmatrix} 1 & 0 & -2 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$"
          },
          {
            "title": "Resolver $A\\mathbf{x} = \\mathbf{b}$ usando $A^{-1}$",
            "problem": "Resuelve $\\begin{pmatrix} 4 & 7 \\\\ 1 & 2 \\end{pmatrix}\\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 1 \\end{pmatrix}$ mediante $A^{-1}$.",
            "steps": [
              "Con $\\det(A) = 1$, $A^{-1} = \\begin{pmatrix} 2 & -7 \\\\ -1 & 4 \\end{pmatrix}$.",
              "Multiplica $\\mathbf{x} = A^{-1}\\mathbf{b} = \\begin{pmatrix} 2 & -7 \\\\ -1 & 4 \\end{pmatrix}\\begin{pmatrix} 5 \\\\ 1 \\end{pmatrix}$.",
              "Opera: $x = 10 - 7 = 3$ e $y = -5 + 4 = -1$."
            ],
            "result": "$(x, y) = (3, -1)$"
          }
        ],
        "tags": ["algebra-lineal", "matriz-inversa", "adjunta", "gauss-jordan"]
      },
      {
        "id": "regla-de-cramer",
        "badge": "Forma 4 · Regla de Cramer",
        "title": "Despejar cada incógnita directamente con $x_i = \\frac{\\det(A_i)}{\\det(A)}$",
        "when": "Ideal en sistemas $2 \\times 2$ o $3 \\times 3$ cuando solo te piden UNA variable (p. ej. solo $y$) o cuando hay parámetros literales.",
        "idea": "Calcula primero $D = \\det(A)$; si $D \\neq 0$, sustituye la columna de la incógnita buscada por el vector $\\mathbf{b}$, saca su determinante y divide por $D$.",
        "simple": "Para sacar $x$, tapas la columna de $x$ con el vector de resultados $\\mathbf{b}$, calculas ese determinante y lo divides entre el determinante principal $D$.",
        "steps": [
          "Calcula el determinante principal $D = \\det(A)$ y verifica $D \\neq 0$.",
          "Para cada variable requerida $x_i$, forma $A_i$ reemplazando la columna $i$ por $\\mathbf{b}$ y calcula $D_i = \\det(A_i)$.",
          "Divide $x_i = D_i / D$ y comprueba sustituyendo en una ecuación original."
        ],
        "miniExample": "Para $2x + y = 5$, $x - y = 1$: $D = -3$, $D_x = -6$, $D_y = -3 \\implies x = 2, y = 1$.",
        "moreExamples": [
          {
            "title": "Hallar solo una incógnita en un sistema $3 \\times 3$",
            "problem": "Usa Cramer para hallar únicamente $y$ en $x + y + z = 6$, $2x - y = 0$, $x + 2z = 7$.",
            "steps": [
              "Determinante principal: $D = \\det\\begin{pmatrix} 1 & 1 & 1 \\\\ 2 & -1 & 0 \\\\ 1 & 0 & 2 \\end{pmatrix} = 1(-2) - 1(4) + 1(1) = -5$.",
              "Reemplaza la columna 2 por $(6, 0, 7)^T$: $D_y = \\det\\begin{pmatrix} 1 & 6 & 1 \\\\ 2 & 0 & 0 \\\\ 1 & 7 & 2 \\end{pmatrix} = -2(12 - 7) = -10$.",
              "Divide: $y = \\frac{-10}{-5} = 2$ (sin necesidad de calcular $x$ ni $z$)."
            ],
            "result": "$y = 2$"
          },
          {
            "title": "Sistema $2 \\times 2$ con parámetro simbólico",
            "problem": "Resuelve para $x$ en términos de $k$: $x + y = k$ y $2x - y = 3$.",
            "steps": [
              "$D = \\det\\begin{pmatrix} 1 & 1 \\\\ 2 & -1 \\end{pmatrix} = -1 - 2 = -3 \\neq 0$.",
              "$D_x = \\det\\begin{pmatrix} k & 1 \\\\ 3 & -1 \\end{pmatrix} = -k - 3$.",
              "$x = \\frac{-k - 3}{-3} = \\frac{k + 3}{3}$."
            ],
            "result": "$x = \\frac{k + 3}{3}$"
          }
        ],
        "tags": ["algebra-lineal", "cramer", "determinantes", "sistemas"]
      },
      {
        "id": "valores-propios-caracteristico",
        "badge": "Forma 5 · Valores Propios (Ecuación Característica)",
        "title": "Resolver $\\det(A - \\lambda I) = 0$ y verificar con traza y determinante",
        "when": "Para encontrar las frecuencias naturales, tasas de crecimiento o ejes principales de una matriz cuadrada.",
        "idea": "Resta $\\lambda$ a los elementos de la diagonal principal, plantea $\\det(A - \\lambda I) = 0$ (o usa $\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = 0$ en $2\\times 2$) y halla sus raíces.",
        "simple": "Le restas $\\lambda$ a la diagonal, sacas el determinante igualado a cero y resuelves el polinomio; luego verificas que las raíces sumen la traza y multipliquen el determinante.",
        "steps": [
          "Forma $A - \\lambda I$ restando $\\lambda$ únicamente en la diagonal principal.",
          "Expande $p(\\lambda) = \\det(A - \\lambda I) = 0$ (en matrices triangulares, los valores propios son directo las entradas de la diagonal).",
          "Factoriza para hallar $\\lambda_1, \\dots, \\lambda_n$ y comprueba $\\sum \\lambda_i = \\operatorname{tr}(A)$ y $\\prod \\lambda_i = \\det(A)$."
        ],
        "miniExample": "$A = \\begin{pmatrix} 3 & 1 \\\\ 0 & 5 \\end{pmatrix}$ es triangular $\\implies \\lambda_1 = 3, \\lambda_2 = 5$ (traza $8$, det $15$).",
        "moreExamples": [
          {
            "title": "Valores propios de una matriz simétrica $2 \\times 2$",
            "problem": "Halla los valores propios de $A = \\begin{pmatrix} 6 & 2 \\\\ 2 & 3 \\end{pmatrix}$.",
            "steps": [
              "Calcula $\\operatorname{tr}(A) = 6 + 3 = 9$ y $\\det(A) = 18 - 4 = 14$.",
              "Plantea $\\lambda^2 - 9\\lambda + 14 = 0 \\implies (\\lambda - 7)(\\lambda - 2) = 0$.",
              "Los valores propios son $\\lambda_1 = 7$ y $\\lambda_2 = 2$ (verificación: $7+2=9$ y $7\\cdot 2=14$)."
            ],
            "result": "$\\lambda_1 = 7,\\; \\lambda_2 = 2$"
          },
          {
            "title": "Valores propios de una matriz $3 \\times 3$ triangular por bloques",
            "problem": "Encuentra los valores propios de $A = \\begin{pmatrix} 2 & 0 & 0 \\\\ 1 & 4 & 1 \\\\ 0 & 2 & 3 \\end{pmatrix}$.",
            "steps": [
              "Expande $\\det(A - \\lambda I)$ por la primera fila: $(2 - \\lambda)\\det\\begin{pmatrix} 4 - \\lambda & 1 \\\\ 2 & 3 - \\lambda \\end{pmatrix} = 0$.",
              "El bloque $2 \\times 2$ da $(4-\\lambda)(3-\\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 5)(\\lambda - 2)$.",
              "Raíces: $\\lambda = 5$ (simple) y $\\lambda = 2$ (multiplicidad algebraica $2$)."
            ],
            "result": "$\\lambda_1 = 5,\\; \\lambda_2 = \\lambda_3 = 2$"
          }
        ],
        "tags": ["algebra-lineal", "eigenvalores", "caracteristico"]
      },
      {
        "id": "vectores-propios-diagonalizacion",
        "badge": "Forma 6 · Vectores Propios y Diagonalización $P D P^{-1}$",
        "title": "Resolver $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$ y construir $P$ y $D$",
        "when": "Cuando necesitas las direcciones invariantes $\\mathbf{v}_i$ o calcular potencias altas $A^{10}$ mediante $P D^{10} P^{-1}$.",
        "idea": "Para cada $\\lambda_i$ encontrado, resuelve el sistema homogéneo $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$ (siempre tendrá al menos una variable libre) y coloca los vectores propios como columnas de $P$.",
        "simple": "Sustituyes cada $\\lambda$ en $A - \\lambda I$, resuelves igualado a cero (una fila siempre será múltiplo de otra; si no, revisa tu $\\lambda$) y armas $P$ con los vectores resultantes.",
        "steps": [
          "Para cada $\\lambda_i$, construye la matriz singular $A - \\lambda_i I$ y resuelve $(A - \\lambda_i I)\\mathbf{v} = \\mathbf{0}$ (elige una base limpia sin fracciones).",
          "Comprueba cada vector propio verificando directamente $A\\mathbf{v}_i = \\lambda_i \\mathbf{v}_i$.",
          "Si tienes $n$ vectores propios independientes, arma $P = [\\mathbf{v}_1 \\cdots \\mathbf{v}_n]$ y $D = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_n)$ en el MISMO orden."
        ],
        "miniExample": "Si $A\\mathbf{v}_1 = 5\\mathbf{v}_1$ y $A\\mathbf{v}_2 = 2\\mathbf{v}_2$, entonces $A^k = P\\begin{pmatrix} 5^k & 0 \\\\ 0 & 2^k \\end{pmatrix}P^{-1}$.",
        "moreExamples": [
          {
            "title": "Cálculo de $A^4$ mediante diagonalización",
            "problem": "Sabiendo que $A = P D P^{-1}$ con $P = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$ y $D = \\begin{pmatrix} 2 & 0 \\\\ 0 & -1 \\end{pmatrix}$, calcula $A^4$.",
            "steps": [
              "Eleva la matriz diagonal a la cuarta potencia: $D^4 = \\begin{pmatrix} 2^4 & 0 \\\\ 0 & (-1)^4 \\end{pmatrix} = \\begin{pmatrix} 16 & 0 \\\\ 0 & 1 \\end{pmatrix}$.",
              "Halla $P^{-1} = -\\frac{1}{2}\\begin{pmatrix} -1 & -1 \\\\ -1 & 1 \\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$.",
              "Multiplica $A^4 = P D^4 P^{-1} = \\frac{1}{2}\\begin{pmatrix} 16 & 1 \\\\ 16 & -1 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix} 17 & 15 \\\\ 15 & 17 \\end{pmatrix}$."
            ],
            "result": "$A^4 = \\begin{pmatrix} 8.5 & 7.5 \\\\ 7.5 & 8.5 \\end{pmatrix}$"
          },
          {
            "title": "Detección de una matriz NO diagonalizable",
            "problem": "Verifica si $A = \\begin{pmatrix} 3 & 1 \\\\ 0 & 3 \\end{pmatrix}$ es diagonalizable.",
            "steps": [
              "Al ser triangular, su único valor propio es $\\lambda = 3$ (multiplicidad algebraica $2$).",
              "Resuelve $(A - 3I)\\mathbf{v} = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}\\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\mathbf{0} \\implies y = 0$, $x = t$.",
              "Solo hay $1$ vector propio independiente $\\langle 1, 0 \\rangle$ (multiplicidad geométrica $1 < 2$), luego $A$ NO es diagonalizable."
            ],
            "result": "No diagonalizable (solo 1 vector propio independiente)"
          }
        ],
        "tags": ["algebra-lineal", "eigenvectores", "diagonalizacion"]
      }
    ],
    "examples": [
      {
        "methodId": "determinante-sarrus-cofactores",
        "title": "Ejemplo 1: Determinante $3 \\times 3$ por cofactores (columna con cero) y Sarrus",
        "problem": "Calcula el determinante de la matriz $A = \\begin{pmatrix} 2 & -1 & 3 \\\\ 0 & 4 & 1 \\\\ 1 & 2 & -2 \\end{pmatrix}$ e indica si es invertible.",
        "steps": [
          {
            "title": "Paso 1: Elegir la columna 1 por contener un cero",
            "math": "\\text{Columna 1} = \\begin{pmatrix} 2 \\\\ 0 \\\\ 1 \\end{pmatrix}, \\qquad \\text{signos de cofactores: } (+, -, +)",
            "reason": "Al tener un cero en la posición $(2, 1)$, solo necesitamos evaluar dos menores $2 \\times 2$."
          },
          {
            "title": "Paso 2: Plantear la expansión por cofactores en la columna 1",
            "math": "\\det(A) = +2\\begin{vmatrix} 4 & 1 \\\\ 2 & -2 \\end{vmatrix} - 0 + 1\\begin{vmatrix} -1 & 3 \\\\ 4 & 1 \\end{vmatrix}",
            "reason": "Cada menor se forma eliminando la fila y la columna del elemento pivote correspondiente."
          },
          {
            "title": "Paso 3: Evaluar los determinantes $2 \\times 2$",
            "math": "\\det(A) = 2\\big[(4)(-2) - (1)(2)\\big] + 1\\big[(-1)(1) - (3)(4)\\big] = 2(-8 - 2) + (-1 - 12)",
            "reason": "Cuidamos especialmente los signos en $(-1)(1) - (3)(4) = -13$."
          },
          {
            "title": "Paso 4: Sumar y concluir sobre la invertibilidad",
            "math": "\\det(A) = 2(-10) - 13 = -20 - 13 = -33 \\neq 0 \\implies A \\text{ es invertible}",
            "reason": "Al ser $\\det(A) = -33 \\neq 0$, existe la matriz inversa $A^{-1}$."
          }
        ],
        "finalAnswer": "$\\det(A) = -33$ (matriz invertible).",
        "simple": "Al expandir por la primera columna nos ahorramos el término del $0$; salen $2(-10) + 1(-13) = -33$, y como no da cero, la matriz sí tiene inversa.",
        "alternativeMethods": [
          {
            "methodId": "determinante-sarrus-cofactores",
            "badge": "Método 2 · Comprobación por Regla de Sarrus",
            "title": "Sumar las tres diagonales descendentes y restar las tres ascendentes",
            "when": "Excelente verificación cruzada exclusiva para matrices $3 \\times 3$.",
            "simple": "Multiplicas las tres diagonales hacia abajo y restas las tres hacia arriba; debe volver a salir $-33$.",
            "steps": [
              "Descendentes: $(2)(4)(-2) + (-1)(1)(1) + (3)(0)(2) = -16 - 1 + 0 = -17$.",
              "Ascendentes: $(1)(4)(3) + (2)(1)(2) + (-2)(0)(-1) = 12 + 4 + 0 = 16$.",
              "Resta: $\\det(A) = -17 - 16 = -33$ (confirmado)."
            ],
            "result": "$\\det(A) = -33$"
          },
          {
            "methodId": "propiedades-reduccion-det",
            "badge": "Método 3 · Reducción a Matriz Triangular Superior",
            "title": "Intercambiar $R_1 \\leftrightarrow R_3$ y escalonar sin cambiar el valor salvo el signo",
            "when": "El método más escalable cuando pasas a matrices $4 \\times 4$ o más grandes.",
            "simple": "Cambias la fila 1 con la 3 (poniendo un signo menos afuera), haces ceros abajo y multiplicas la diagonal.",
            "steps": [
              "Intercambia $R_1 \\leftrightarrow R_3$ (factor $-1$): filas $[1, 2, -2]$, $[0, 4, 1]$, $[2, -1, 3]$.",
              "$R_3 \\leftarrow R_3 - 2R_1$: $[0, -5, 7]$; luego $R_3 \\leftarrow R_3 + \\frac{5}{4}R_2$: $[0, 0, 7 + \\frac{5}{4}] = [0, 0, \\frac{33}{4}]$.",
              "Producto diagonal con factor $-1$: $(-1)(1)(4)\\left(\\frac{33}{4}\\right) = -33$."
            ],
            "result": "$\\det(A) = -33$"
          }
        ]
      },
      {
        "methodId": "inversa-gauss-adjunta",
        "title": "Ejemplo 2: Matriz inversa $A^{-1}$ por Gauss-Jordan y fórmula adjunta",
        "problem": "Halla la matriz inversa de $A = \\begin{pmatrix} 3 & 2 \\\\ 5 & 4 \\end{pmatrix}$ y verifica que $A A^{-1} = I_2$.",
        "steps": [
          {
            "title": "Paso 1: Calcular el determinante para confirmar que $A^{-1}$ existe",
            "math": "\\det(A) = (3)(4) - (2)(5) = 12 - 10 = 2 \\neq 0",
            "reason": "Como $\\det(A) = 2 \\neq 0$, la matriz es no singular (invertible)."
          },
          {
            "title": "Paso 2: Aplicar la fórmula de la inversa $2 \\times 2$ con adjunta",
            "math": "A^{-1} = \\frac{1}{\\det(A)}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix} 4 & -2 \\\\ -5 & 3 \\end{pmatrix}",
            "reason": "Intercambiamos $3 \\leftrightarrow 4$ en la diagonal principal y cambiamos de signo a $2$ y $5$."
          },
          {
            "title": "Paso 3: Distribuir el factor $\\frac{1}{2}$",
            "math": "A^{-1} = \\begin{pmatrix} 2 & -1 \\\\ -\\frac{5}{2} & \\frac{3}{2} \\end{pmatrix}",
            "reason": "Simplificamos las entradas divisibles por $2$ y dejamos las demás en fracción exacta."
          },
          {
            "title": "Paso 4: Verificar mediante multiplicación $A A^{-1} = I_2$",
            "math": "\\begin{pmatrix} 3 & 2 \\\\ 5 & 4 \\end{pmatrix}\\begin{pmatrix} 2 & -1 \\\\ -\\frac{5}{2} & \\frac{3}{2} \\end{pmatrix} = \\begin{pmatrix} 6 - 5 & -3 + 3 \\\\ 10 - 10 & -5 + 6 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}",
            "reason": "El producto entrega exactamente la matriz identidad $I_2$."
          }
        ],
        "finalAnswer": "$A^{-1} = \\begin{pmatrix} 2 & -1 \\\\ -\\frac{5}{2} & \\frac{3}{2} \\end{pmatrix}$.",
        "simple": "El determinante vale $12 - 10 = 2$. Intercambiamos $3$ y $4$, cambiamos el signo a $2$ y $5$, y dividimos todo entre $2$.",
        "alternativeMethods": [
          {
            "methodId": "inversa-gauss-adjunta",
            "badge": "Método 2 · Algoritmo de Gauss-Jordan $[A \\mid I_2] \\to [I_2 \\mid A^{-1}]$",
            "title": "Reducir la matriz aumentada $\\left(\\begin{array}{cc|cc} 3 & 2 & 1 & 0 \\\\ 5 & 4 & 0 & 1 \\end{array}\\right)$",
            "when": "El método estándar que se generaliza sin cambios a matrices $3 \\times 3$ y $4 \\times 4$.",
            "simple": "Aplicas operaciones de fila hasta transformar el lado izquierdo en $I_2$; lo que queda a la derecha es automáticamente $A^{-1}$.",
            "steps": [
              "$R_2 \\leftarrow 3R_2 - 5R_1$: $[0, 2 \\mid -5, 3]$; divide $R_2$ entre $2$: $[0, 1 \\mid -5/2, 3/2]$.",
              "$R_1 \\leftarrow R_1 - 2R_2$: $[3, 0 \\mid 6, -3]$.",
              "Divide $R_1$ entre $3$: $[1, 0 \\mid 2, -1]$, obteniendo $A^{-1} = \\begin{pmatrix} 2 & -1 \\\\ -5/2 & 3/2 \\end{pmatrix}$."
            ],
            "result": "$A^{-1} = \\begin{pmatrix} 2 & -1 \\\\ -\\frac{5}{2} & \\frac{3}{2} \\end{pmatrix}$"
          },
          {
            "methodId": "valores-propios-caracteristico",
            "badge": "Método 3 · Teorema de Cayley–Hamilton ($A^2 - 7A + 2I = 0$)",
            "title": "Despejar $A^{-1} = \\frac{1}{2}(7I - A)$ directamente del polinomio característico",
            "when": "Truco elegante que expresa $A^{-1}$ como combinación lineal de $I$ y $A$.",
            "simple": "Como toda matriz cumple su propia ecuación característica ($A^2 - 7A + 2I = 0$), despejas $I$ y sacas factor común $A$.",
            "steps": [
              "Traza $= 7$, determinante $= 2 \\implies A^2 - 7A + 2I = 0 \\implies A(7I - A) = 2I$.",
              "Despeja $A^{-1} = \\frac{1}{2}(7I - A)$.",
              "Evalúa: $\\frac{1}{2}\\begin{pmatrix} 7-3 & 0-2 \\\\ 0-5 & 7-4 \\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix} 4 & -2 \\\\ -5 & 3 \\end{pmatrix}$."
            ],
            "result": "$A^{-1} = \\frac{1}{2}\\begin{pmatrix} 4 & -2 \\\\ -5 & 3 \\end{pmatrix}$"
          }
        ]
      },
      {
        "methodId": "regla-de-cramer",
        "title": "Ejemplo 3: Resolución de un sistema $3 \\times 3$ mediante la Regla de Cramer",
        "problem": "Resuelve el sistema $3 \\times 3$ usando la Regla de Cramer: $$\\begin{cases} x + y = 5 \\\\ 2x - z = 1 \\\\ y + 2z = 9 \\end{cases}$$",
        "steps": [
          {
            "title": "Paso 1: Calcular el determinante principal $D = \\det(A)$",
            "math": "D = \\begin{vmatrix} 1 & 1 & 0 \\\\ 2 & 0 & -1 \\\\ 0 & 1 & 2 \\end{vmatrix} = 1(0 - (-1)) - 1(4 - 0) + 0 = 1 - 4 = -3 \\neq 0",
            "reason": "Como $D = -3 \\neq 0$, el sistema tiene solución única y Cramer es aplicable."
          },
          {
            "title": "Paso 2: Calcular $D_x$ reemplazando la columna 1 por $\\mathbf{b} = (5, 1, 9)^T$",
            "math": "D_x = \\begin{vmatrix} 5 & 1 & 0 \\\\ 1 & 0 & -1 \\\\ 9 & 1 & 2 \\end{vmatrix} = 5(0 + 1) - 1(2 + 9) = 5 - 11 = -6 \\implies x = \\frac{-6}{-3} = 2",
            "reason": "Expandimos por la primera fila aprovechando el $0$ en $(1, 3)$."
          },
          {
            "title": "Paso 3: Calcular $D_y$ reemplazando la columna 2 por $\\mathbf{b}$",
            "math": "D_y = \\begin{vmatrix} 1 & 5 & 0 \\\\ 2 & 1 & -1 \\\\ 0 & 9 & 2 \\end{vmatrix} = 1(2 + 9) - 5(4 - 0) = 11 - 20 = -9 \\implies y = \\frac{-9}{-3} = 3",
            "reason": "De nuevo el cero en la fila 1 reduce el cálculo a dos determinantes $2 \\times 2$."
          },
          {
            "title": "Paso 4: Calcular $D_z$ reemplazando la columna 3 por $\\mathbf{b}$",
            "math": "D_z = \\begin{vmatrix} 1 & 1 & 5 \\\\ 2 & 0 & 1 \\\\ 0 & 1 & 9 \\end{vmatrix} = 1(0 - 1) - 1(18 - 0) + 5(2 - 0) = -1 - 18 + 10 = -9 \\implies z = \\frac{-9}{-3} = 3",
            "reason": "Verificación: $2+3=5$, $2(2)-3=1$ y $3+2(3)=9$."
          }
        ],
        "finalAnswer": "$(x, y, z) = (2, 3, 3)$.",
        "simple": "El determinante principal da $-3$. Sustituyendo la columna de resultados en cada variable salen $-6, -9, -9$, que al dividirse por $-3$ dan $(2, 3, 3)$.",
        "alternativeMethods": [
          {
            "methodId": "regla-de-cramer",
            "badge": "Método 2 · Cramer Parcial + Sustitución Rápida",
            "title": "Hallar solo $x = 2$ con Cramer y despejar $y, z$ de las ecuaciones originales",
            "when": "Ahorra calcular $D_y$ y $D_z$ cuando el sistema tiene ecuaciones cortas.",
            "simple": "En cuanto Cramer te entrega $x = 2$, lo metes en $x + y = 5$ para tener $y = 3$ y en $2x - z = 1$ para tener $z = 3$.",
            "steps": [
              "Calcula solo $D = -3$ y $D_x = -6 \\implies x = 2$.",
              "De $x + y = 5 \\implies y = 5 - 2 = 3$.",
              "De $2x - z = 1 \\implies z = 4 - 1 = 3$ (comprobación en Ec. 3: $3 + 6 = 9$)."
            ],
            "result": "$(x, y, z) = (2, 3, 3)$"
          },
          {
            "methodId": "inversa-gauss-adjunta",
            "badge": "Método 3 · Sustitución Directa por Encadenamiento",
            "title": "Expresar $y = 5 - x$ y $z = 2x - 1$ y sustituir en $y + 2z = 9$",
            "when": "Ideal para verificar un sistema disperso en pocos segundos.",
            "simple": "Como las dos primeras ecuaciones relacionan $y$ y $z$ con $x$, las sustituyes en la tercera.",
            "steps": [
              "Despeja $y = 5 - x$ y $z = 2x - 1$.",
              "Sustituye en $y + 2z = 9$: $(5 - x) + 2(2x - 1) = 9 \\implies 3x + 3 = 9 \\implies x = 2$.",
              "Recupera $y = 3$ y $z = 3$."
            ],
            "result": "$(x, y, z) = (2, 3, 3)$"
          }
        ]
      },
      {
        "methodId": "valores-propios-caracteristico",
        "title": "Ejemplo 4: Valores propios, vectores propios y diagonalización de una matriz $2 \\times 2$",
        "problem": "Halla los valores propios, los vectores propios y una diagonalización $A = P D P^{-1}$ de la matriz $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$.",
        "steps": [
          {
            "title": "Paso 1: Plantear y resolver la ecuación característica $\\det(A - \\lambda I) = 0$",
            "math": "\\det\\begin{pmatrix} 4 - \\lambda & 1 \\\\ 2 & 3 - \\lambda \\end{pmatrix} = (4 - \\lambda)(3 - \\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 5)(\\lambda - 2) = 0",
            "reason": "Obtenemos dos valores propios reales distintos: $\\lambda_1 = 5$ y $\\lambda_2 = 2$ (suma $7 = \\operatorname{tr}(A)$, producto $10 = \\det(A)$)."
          },
          {
            "title": "Paso 2: Hallar un vector propio para $\\lambda_1 = 5$",
            "math": "(A - 5I)\\mathbf{v} = \\begin{pmatrix} -1 & 1 \\\\ 2 & -2 \\end{pmatrix}\\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix} \\implies x = y \\implies \\mathbf{v}_1 = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}",
            "reason": "Ambas filas dan la misma ecuación $-x + y = 0$; elegimos $y = 1$ para obtener el vector propio más simple."
          },
          {
            "title": "Paso 3: Hallar un vector propio para $\\lambda_2 = 2$",
            "math": "(A - 2I)\\mathbf{v} = \\begin{pmatrix} 2 & 1 \\\\ 2 & 1 \\end{pmatrix}\\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix} \\implies y = -2x \\implies \\mathbf{v}_2 = \\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}",
            "reason": "Al elegir $x = 1$ resulta $y = -2$; comprobamos $A\\mathbf{v}_2 = \\begin{pmatrix} 2 \\\\ -4 \\end{pmatrix} = 2\\mathbf{v}_2$."
          },
          {
            "title": "Paso 4: Construir las matrices $P$ y $D$ para $A = P D P^{-1}$",
            "math": "P = \\begin{pmatrix} 1 & 1 \\\\ 1 & -2 \\end{pmatrix}, \\qquad D = \\begin{pmatrix} 5 & 0 \\\\ 0 & 2 \\end{pmatrix}, \\qquad P^{-1} = \\frac{1}{3}\\begin{pmatrix} 2 & 1 \\\\ 1 & -1 \\end{pmatrix}",
            "reason": "Colocamos $\\mathbf{v}_1$ en la columna 1 (asociado a $\\lambda_1 = 5$) y $\\mathbf{v}_2$ en la columna 2 (asociado a $\\lambda_2 = 2$)."
          }
        ],
        "finalAnswer": "$\\lambda_1 = 5$ con $\\mathbf{v}_1 = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$, $\\lambda_2 = 2$ con $\\mathbf{v}_2 = \\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}$; $P = \\begin{pmatrix} 1 & 1 \\\\ 1 & -2 \\end{pmatrix}$, $D = \\begin{pmatrix} 5 & 0 \\\\ 0 & 2 \\end{pmatrix}$.",
        "simple": "La cuadrática $\\lambda^2 - 7\\lambda + 10 = 0$ da $\\lambda = 5$ y $\\lambda = 2$. Sustituyendo cada valor en $A - \\lambda I = 0$ obtenemos las direcciones invariantes $(1, 1)$ y $(1, -2)$, que forman las columnas de $P$.",
        "alternativeMethods": [
          {
            "methodId": "valores-propios-caracteristico",
            "badge": "Método 2 · Atajo Suma de Filas Constante + Traza",
            "title": "Reconocer que ambas filas suman $5 \\implies \\lambda_1 = 5$ con $\\mathbf{v}_1 = (1, 1)^T$",
            "when": "Truco súper útil en cadenas de Markov y matrices con filas de suma constante.",
            "simple": "Si cada fila suma el mismo número $S$ ($4+1=5$ y $2+3=5$), ese $S$ es siempre un valor propio con vector $(1, 1)^T$, y el otro sale directo de la traza.",
            "steps": [
              "Observa que $4 + 1 = 5$ y $2 + 3 = 5$: inmediato $A\\begin{pmatrix}1\\\\1\\end{pmatrix} = 5\\begin{pmatrix}1\\\\1\\end{pmatrix}$, luego $\\lambda_1 = 5$.",
              "Usa la traza $\\lambda_1 + \\lambda_2 = 4 + 3 = 7 \\implies \\lambda_2 = 7 - 5 = 2$.",
              "Resuelve solo $(A - 2I)\\mathbf{v}_2 = \\mathbf{0}$ para obtener $\\mathbf{v}_2 = (1, -2)^T$."
            ],
            "result": "$\\lambda_1 = 5, \\lambda_2 = 2$"
          },
          {
            "methodId": "vectores-propios-diagonalizacion",
            "badge": "Método 3 · Verificación Directa $AP = PD$",
            "title": "Confirmar la diagonalización sin invertir $P$ comprobando $AP = PD$",
            "when": "Mucho más rápido que calcular $P^{-1}$ para verificar que $P$ y $D$ están correctamente emparejadas.",
            "simple": "Multiplicar $A \\cdot P$ debe dar exactamente lo mismo que $P \\cdot D$ (cada columna de $P$ escalada por su $\\lambda$).",
            "steps": [
              "Calcula $AP = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ 1 & -2 \\end{pmatrix} = \\begin{pmatrix} 5 & 2 \\\\ 5 & -4 \\end{pmatrix}$.",
              "Calcula $PD = \\begin{pmatrix} 1 & 1 \\\\ 1 & -2 \\end{pmatrix}\\begin{pmatrix} 5 & 0 \\\\ 0 & 2 \\end{pmatrix} = \\begin{pmatrix} 5 & 2 \\\\ 5 & -4 \\end{pmatrix}$.",
              "Como $AP = PD$ y $\\det(P) = -3 \\neq 0$, queda verificado $A = P D P^{-1}$."
            ],
            "result": "$AP = PD$ verificado"
          }
        ]
      }
    ],
    "commonMistakes": [
      {
        "wrong": "Aplicar la Regla de Sarrus a matrices $4 \\times 4$ multiplicando cuatro diagonales hacia abajo y restando cuatro hacia arriba.",
        "right": "La Regla de Sarrus SOLO funciona para matrices $3 \\times 3$; para $4 \\times 4$ o mayores usa siempre reducción triangular o expansión por cofactores.",
        "correct": "La Regla de Sarrus SOLO funciona para matrices $3 \\times 3$; para $4 \\times 4$ o mayores usa siempre reducción triangular o expansión por cofactores.",
        "explanation": "Un determinante $4 \\times 4$ tiene $4! = 24$ términos de permutación, mientras que las diagonales tipo Sarrus solo suman $8$ términos.",
        "why": "Un determinante $4 \\times 4$ tiene $4! = 24$ términos de permutación, mientras que las diagonales tipo Sarrus solo suman $8$ términos.",
        "simple": "Sarrus es un atajo exclusivo para $3 \\times 3$; en $4 \\times 4$ o más grande, escalona a matriz triangular.",
        "methodId": "determinante-sarrus-cofactores"
      },
      {
        "wrong": "Escribir $\\det(2A) = 2\\det(A)$ para una matriz $A$ de orden $3 \\times 3$.",
        "right": "Saca el escalar una vez por cada fila: para una matriz $n \\times n$, $\\det(kA) = k^n \\det(A)$ (en $3 \\times 3$: $\\det(2A) = 8\\det(A)$).",
        "correct": "Saca el escalar una vez por cada fila: para una matriz $n \\times n$, $\\det(kA) = k^n \\det(A)$ (en $3 \\times 3$: $\\det(2A) = 8\\det(A)$).",
        "explanation": "El determinante es multilineal en las filas: multiplicar las $n$ filas por $k$ multiplica el volumen por $k^n$.",
        "why": "El determinante es multilineal en las filas: multiplicar las $n$ filas por $k$ multiplica el volumen por $k^n$.",
        "simple": "Si duplicas las tres dimensiones de un cubo, su volumen se multiplica por $2^3 = 8$, no por $2$; lo mismo pasa con $\\det(2A)$.",
        "methodId": "propiedades-reduccion-det"
      },
      {
        "wrong": "Aceptar el vector nulo $\\mathbf{v} = \\mathbf{0}$ como vector propio o confundir el orden de las columnas de $P$ respecto a las entradas de $D$.",
        "right": "Un vector propio siempre es NO NULO ($\\mathbf{v} \\neq \\mathbf{0}$), y la columna $j$ de $P$ debe corresponder exactamente al valor propio $\\lambda_j$ en la posición $(j, j)$ de $D$.",
        "correct": "Un vector propio siempre es NO NULO ($\\mathbf{v} \\neq \\mathbf{0}$), y la columna $j$ de $P$ debe corresponder exactamente al valor propio $\\lambda_j$ en la posición $(j, j)$ de $D$.",
        "explanation": "El vector $\\mathbf{0}$ cumple $A\\mathbf{0} = \\lambda\\mathbf{0}$ trivialmente para cualquier $\\lambda$ y no define ninguna dirección; además, desordenar $P$ respecto a $D$ rompe $AP = PD$.",
        "why": "El vector $\\mathbf{0}$ cumple $A\\mathbf{0} = \\lambda\\mathbf{0}$ trivialmente para cualquier $\\lambda$ y no define ninguna dirección; además, desordenar $P$ respecto a $D$ rompe $AP = PD$.",
        "simple": "Si al resolver $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$ solo te sale $\\mathbf{v} = \\mathbf{0}$, revisa tu $\\lambda$: cometiste un error al hallar las raíces del polinomio característico.",
        "methodId": "vectores-propios-diagonalizacion"
      },
      {
        "wrong": "Afirmar que $\\det(A + B) = \\det(A) + \\det(B)$.",
        "right": "El determinante NO es lineal respecto a la suma de matrices: en general $\\det(A + B) \\neq \\det(A) + \\det(B)$ (solo es multiplicativo: $\\det(AB) = \\det(A)\\det(B)$).",
        "correct": "El determinante NO es lineal respecto a la suma de matrices: en general $\\det(A + B) \\neq \\det(A) + \\det(B)$ (solo es multiplicativo: $\\det(AB) = \\det(A)\\det(B)$).",
        "explanation": "Contraejemplo inmediato: $\\det(I_2 + I_2) = \\det(2I_2) = 4$, mientras que $\\det(I_2) + \\det(I_2) = 1 + 1 = 2$.",
        "why": "Contraejemplo inmediato: $\\det(I_2 + I_2) = \\det(2I_2) = 4$, mientras que $\\det(I_2) + \\det(I_2) = 1 + 1 = 2$.",
        "simple": "Puedes repartir $\\det$ sobre un PRODUCTO ($\\det(AB) = \\det A\\det B$), pero jamás sobre una SUMA.",
        "methodId": "propiedades-reduccion-det"
      }
    ],
    "exercises": [
      {
        "id": "lin-3-ex1",
        "level": "basico",
        "methodId": "determinante-sarrus-cofactores",
        "statement": "Calcula el determinante de la matriz $A = \\begin{pmatrix} 3 & -2 \\\\ 4 & 5 \\end{pmatrix}$.",
        "answer": "23",
        "alternatives": ["23", "23.0"],
        "placeholder": "Ej: 23",
        "hints": [
          "Usa la fórmula del determinante $2 \\times 2$: $\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc$.",
          "Calcula $ad = (3)(5) = 15$ y $bc = (-2)(4) = -8$.",
          "Resta cuidando el doble signo negativo: $15 - (-8)$."
        ],
        "hintsByMethod": {
          "determinante-sarrus-cofactores": [
            "Usa la fórmula del determinante $2 \\times 2$: $\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc$.",
            "Calcula $ad = (3)(5) = 15$ y $bc = (-2)(4) = -8$.",
            "Resta cuidando el doble signo negativo: $15 - (-8)$."
          ],
          "propiedades-reduccion-det": [
            "Si escalonas con $R_2 \\leftarrow R_2 - \\frac{4}{3}R_1$, la diagonal queda $(3, 5 + \\frac{8}{3}) = (3, \\frac{23}{3})$.",
            "Multiplica los dos elementos diagonales."
          ]
        },
        "solutionSteps": [
          "Aplicamos $\\det(A) = ad - bc = (3)(5) - (-2)(4)$.",
          "Operamos: $15 - (-8) = 15 + 8$.",
          "Obtenemos $\\det(A) = 23$."
        ],
        "reviewTip": "Si obtuviste $7$, restaste $15 - 8$ en lugar de $15 - (-8) = 15 + 8$.",
        "whyCorrect": "¡Correcto! $(3)(5) - (-2)(4) = 15 + 8 = 23$."
      },
      {
        "id": "lin-3-ex2",
        "level": "intermedio",
        "methodId": "determinante-sarrus-cofactores",
        "statement": "Calcula el determinante de la matriz $B = \\begin{pmatrix} 1 & 2 & 0 \\\\ 3 & -1 & 2 \\\\ 0 & 4 & 1 \\end{pmatrix}$.",
        "answer": "-15",
        "alternatives": ["-15", "-15.0"],
        "placeholder": "Ej: -15",
        "hints": [
          "Expande por la primera fila aprovechando el $0$ en $(1, 3)$: signos $(+, -, +)$.",
          "Obtienes $+1\\det\\begin{pmatrix} -1 & 2 \\\\ 4 & 1 \\end{pmatrix} - 2\\det\\begin{pmatrix} 3 & 2 \\\\ 0 & 1 \\end{pmatrix} + 0$.",
          "Evalúa $1(-1 - 8) - 2(3 - 0) = -9 - 6$."
        ],
        "hintsByMethod": {
          "determinante-sarrus-cofactores": [
            "Expande por la primera fila aprovechando el $0$ en $(1, 3)$: signos $(+, -, +)$.",
            "Obtienes $+1\\det\\begin{pmatrix} -1 & 2 \\\\ 4 & 1 \\end{pmatrix} - 2\\det\\begin{pmatrix} 3 & 2 \\\\ 0 & 1 \\end{pmatrix} + 0$.",
            "Evalúa $1(-1 - 8) - 2(3 - 0) = -9 - 6$."
          ],
          "propiedades-reduccion-det": [
            "Con $R_2 \\leftarrow R_2 - 3R_1$: $[0, -7, 2]$; luego con Sarrus: $(-1 + 0 + 0) - (0 + 8 + 6) = -1 - 14$.",
            "Suma los términos negativos."
          ]
        },
        "solutionSteps": [
          "Expandimos por la fila 1: $\\det(B) = 1\\begin{vmatrix} -1 & 2 \\\\ 4 & 1 \\end{vmatrix} - 2\\begin{vmatrix} 3 & 2 \\\\ 0 & 1 \\end{vmatrix} + 0$.",
          "Calculamos cada menor: $1(-1 - 8) - 2(3 - 0) = 1(-9) - 2(3)$.",
          "Sumamos: $-9 - 6 = -15$."
        ],
        "reviewTip": "Verifica el signo negativo del segundo cofactor ($-2$) y que $(-1)(1) - (2)(4) = -9$.",
        "whyCorrect": "¡Exacto! Tanto por cofactores como por Sarrus el determinante vale $-15$."
      },
      {
        "id": "lin-3-ex3",
        "level": "intermedio",
        "methodId": "inversa-gauss-adjunta",
        "statement": "Determina el valor de $k$ para que la matriz $M = \\begin{pmatrix} 2 & k \\\\ 3 & 6 \\end{pmatrix}$ sea **singular** (es decir, NO tenga matriz inversa).",
        "answer": "4",
        "alternatives": ["4", "4.0"],
        "placeholder": "Ej: 4",
        "hints": [
          "Una matriz cuadrada es singular (no invertible) si y solo si $\\det(M) = 0$.",
          "Calcula $\\det(M) = (2)(6) - 3k = 12 - 3k$.",
          "Iguala $12 - 3k = 0$ y despeja $k$."
        ],
        "hintsByMethod": {
          "inversa-gauss-adjunta": [
            "Una matriz cuadrada es singular (no invertible) si y solo si $\\det(M) = 0$.",
            "Calcula $\\det(M) = (2)(6) - 3k = 12 - 3k$.",
            "Iguala $12 - 3k = 0$ y despeja $k$."
          ],
          "propiedades-reduccion-det": [
            "Una matriz $2 \\times 2$ es singular cuando una fila es múltiplo de la otra: la fila 2 es $\\frac{3}{2}$ veces la fila 1.",
            "Impón $\\frac{3}{2}k = 6$ para despejar $k$."
          ]
        },
        "solutionSteps": [
          "Condición de singularidad: $\\det(M) = 0$.",
          "Expandimos: $(2)(6) - (3)(k) = 12 - 3k = 0$.",
          "Despejamos: $3k = 12 \\implies k = 4$."
        ],
        "reviewTip": "Recuerda que \"singular\" significa $\\det(M) = 0$ (no invertible).",
        "whyCorrect": "¡Muy bien! Con $k = 4$, $\\det(M) = 12 - 12 = 0$ y las columnas son proporcionales."
      },
      {
        "id": "lin-3-ex4",
        "level": "intermedio",
        "methodId": "regla-de-cramer",
        "statement": "Usa la Regla de Cramer para hallar el valor de $x$ en el sistema lineal $3x + 2y = 12$, $x - y = -1$.",
        "answer": "2",
        "alternatives": ["2", "2.0"],
        "placeholder": "Valor de x...",
        "hints": [
          "Calcula el determinante principal: $D = \\begin{vmatrix} 3 & 2 \\\\ 1 & -1 \\end{vmatrix} = -3 - 2 = -5$.",
          "Reemplaza la columna 1 por $(12, -1)^T$: $D_x = \\begin{vmatrix} 12 & 2 \\\\ -1 & -1 \\end{vmatrix} = -12 - (-2) = -10$.",
          "Divide $x = \\frac{D_x}{D} = \\frac{-10}{-5}$."
        ],
        "hintsByMethod": {
          "regla-de-cramer": [
            "Calcula el determinante principal: $D = \\begin{vmatrix} 3 & 2 \\\\ 1 & -1 \\end{vmatrix} = -3 - 2 = -5$.",
            "Reemplaza la columna 1 por $(12, -1)^T$: $D_x = \\begin{vmatrix} 12 & 2 \\\\ -1 & -1 \\end{vmatrix} = -12 - (-2) = -10$.",
            "Divide $x = \\frac{D_x}{D} = \\frac{-10}{-5}$."
          ],
          "inversa-gauss-adjunta": [
            "También puedes comprobar sumando $2(\\text{Ec. 2})$ a la Ec. 1: $5x = 10$.",
            "Despeja $x$."
          ]
        },
        "solutionSteps": [
          "Determinante principal: $D = (3)(-1) - (2)(1) = -3 - 2 = -5$.",
          "Determinante para $x$: $D_x = (12)(-1) - (2)(-1) = -12 + 2 = -10$.",
          "Regla de Cramer: $x = \\frac{D_x}{D} = \\frac{-10}{-5} = 2$ (con $y = 3$)."
        ],
        "reviewTip": "Revisa los signos en $D_x$: $(12)(-1) - (2)(-1) = -12 + 2 = -10$.",
        "whyCorrect": "¡Exacto! $x = -10/(-5) = 2$ (y sustituyendo sale $y = 3$, cumpliendo $6+6=12$ y $2-3=-1$)."
      },
      {
        "id": "lin-3-ex5",
        "level": "avanzado",
        "methodId": "valores-propios-caracteristico",
        "statement": "Halla el **mayor** valor propio (eigenvalor) de la matriz simétrica $A = \\begin{pmatrix} 5 & 2 \\\\ 2 & 2 \\end{pmatrix}$.",
        "answer": "6",
        "alternatives": ["6", "6.0"],
        "placeholder": "Ej: 6",
        "hints": [
          "Usa la fórmula rápida $\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = 0$.",
          "Calcula $\\operatorname{tr}(A) = 5 + 2 = 7$ y $\\det(A) = (5)(2) - (2)(2) = 6$.",
          "Factoriza $\\lambda^2 - 7\\lambda + 6 = (\\lambda - 6)(\\lambda - 1) = 0$ y elige la raíz mayor."
        ],
        "hintsByMethod": {
          "valores-propios-caracteristico": [
            "Usa la fórmula rápida $\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = 0$.",
            "Calcula $\\operatorname{tr}(A) = 5 + 2 = 7$ y $\\det(A) = (5)(2) - (2)(2) = 6$.",
            "Factoriza $\\lambda^2 - 7\\lambda + 6 = (\\lambda - 6)(\\lambda - 1) = 0$ y elige la raíz mayor."
          ],
          "vectores-propios-diagonalizacion": [
            "Plantea directamente $\\det\\begin{pmatrix} 5-\\lambda & 2 \\\\ 2 & 2-\\lambda \\end{pmatrix} = (5-\\lambda)(2-\\lambda) - 4 = 0$.",
            "Expande a $\\lambda^2 - 7\\lambda + 6 = 0$ y toma la raíz mayor."
          ]
        },
        "solutionSteps": [
          "Ecuación característica: $(5 - \\lambda)(2 - \\lambda) - 2^2 = \\lambda^2 - 7\\lambda + 10 - 4 = \\lambda^2 - 7\\lambda + 6 = 0$.",
          "Factorizamos: $(\\lambda - 6)(\\lambda - 1) = 0 \\implies \\lambda_1 = 6,\\; \\lambda_2 = 1$.",
          "El mayor valor propio es $\\lambda_{\\max} = 6$."
        ],
        "reviewTip": "Comprueba siempre que tus raíces sumen la traza ($6 + 1 = 7$) y multipliquen el determinante ($6 \\cdot 1 = 6$).",
        "whyCorrect": "¡Impecable! Los valores propios son $6$ y $1$, por lo que el mayor es $6$ (con vector propio $\\langle 2, 1 \\rangle$)."
      },
      {
        "id": "lin-3-ex6",
        "level": "basico",
        "style": "directo",
        "statement": "Calcula $$\\det\\begin{pmatrix} 4 & 3 \\\\ 2 & 5 \\end{pmatrix}$$",
        "answer": "14",
        "alternatives": ["14", "14.0"],
        "placeholder": "Ej: 14",
        "whyCorrect": "¡Correcto! Para una matriz $2 \\times 2$, $\\det = ad - bc = (4)(5) - (3)(2) = 20 - 6 = 14$.",
        "reviewTip": "Multiplica primero la diagonal principal ($4 \\cdot 5$) y resta el producto de la antidiagonal ($3 \\cdot 2$).",
        "hints": [
          "Aplica la fórmula del determinante $2 \\times 2$: $\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc$.",
          "Calcula el producto principal $4 \\cdot 5 = 20$ y el secundario $3 \\cdot 2 = 6$.",
          "Resta ambos resultados: $20 - 6$."
        ],
        "solutionSteps": [
          "Identificamos las entradas $a = 4$, $b = 3$, $c = 2$ y $d = 5$.",
          "Aplicamos $\\det(A) = ad - bc = (4)(5) - (3)(2)$.",
          "Simplificamos: $20 - 6 = 14$."
        ],
        "methodId": "determinante-sarrus-cofactores",
        "hintsByMethod": {
          "determinante-sarrus-cofactores": [
            "Usa la regla $ad - bc$ con $a = 4, b = 3, c = 2, d = 5$.",
            "Evalúa $4(5) - 3(2) = 20 - 6$.",
            "El determinante es $14$."
          ],
          "propiedades-reduccion-det": [
            "Aplica la operación elemental $R_2 \\leftarrow R_2 - \\frac{1}{2}R_1$ (no altera el determinante).",
            "Obtienes la matriz triangular superior $\\begin{pmatrix} 4 & 3 \\\\ 0 & 7/2 \\end{pmatrix}$.",
            "Multiplica la diagonal: $4 \\cdot \\frac{7}{2} = 14$."
          ]
        }
      },
      {
        "id": "lin-3-ex7",
        "level": "intermedio",
        "style": "directo",
        "statement": "Sea $A$ una matriz $3 \\times 3$ con $\\det(A) = 4$. Calcula $$\\det(2A^T)$$",
        "answer": "32",
        "alternatives": ["32", "32.0"],
        "placeholder": "Ej: 32",
        "whyCorrect": "¡Excelente! Por las propiedades de determinantes en orden $n = 3$, $\\det(2A^T) = 2^3 \\det(A^T) = 8 \\det(A) = 8 \\cdot 4 = 32$.",
        "reviewTip": "Al sacar un escalar $c$ de un determinante $n \\times n$, el factor sale elevado a la potencia $n$: $\\det(cA) = c^n \\det(A)$.",
        "hints": [
          "Aplica la propiedad del escalar en una matriz $n \\times n$: $\\det(cM) = c^n \\det(M)$ con $c = 2$ y $n = 3$.",
          "Aplica la propiedad de la transpuesta: $\\det(A^T) = \\det(A) = 4$.",
          "Calcula $2^3 \\cdot 4 = 8 \\cdot 4$."
        ],
        "solutionSteps": [
          "Como $A^T$ es una matriz $3 \\times 3$, al extraer el factor escalar $2$ de las $3$ filas obtenemos $\\det(2A^T) = 2^3 \\det(A^T)$.",
          "Usamos la invarianza del determinante bajo transposición: $\\det(A^T) = \\det(A) = 4$.",
          "Multiplicamos: $\\det(2A^T) = 8 \\cdot 4 = 32$."
        ],
        "methodId": "propiedades-reduccion-det",
        "hintsByMethod": {
          "propiedades-reduccion-det": [
            "Aplica $\\det(2A^T) = 2^3 \\det(A^T)$ por ser de tamaño $3 \\times 3$.",
            "Sustituye $\\det(A^T) = \\det(A) = 4$.",
            "Evalúa $8 \\cdot 4 = 32$."
          ],
          "determinante-sarrus-cofactores": [
            "Cada una de las $3$ filas de $2A^T$ está multiplicada por $2$, aportando un factor $2$ por fila.",
            "El factor total es $2 \\cdot 2 \\cdot 2 = 8$, y transponer no cambia el determinante.",
            "Multiplica $8 \\cdot 4 = 32$."
          ]
        }
      },
      {
        "id": "lin-3-ex8",
        "level": "avanzado",
        "style": "directo",
        "statement": "Calcula el menor valor propio de la matriz $$A = \\begin{pmatrix} 3 & 2 \\\\ 4 & 1 \\end{pmatrix}$$",
        "answer": "-1",
        "alternatives": ["-1", "-1.0"],
        "placeholder": "Ej: -1",
        "whyCorrect": "¡Impecable! La ecuación característica $\\lambda^2 - 4\\lambda - 5 = (\\lambda - 5)(\\lambda + 1) = 0$ da los eigenvalores $5$ y $-1$; el menor es $-1$.",
        "reviewTip": "Verifica siempre que los eigenvalores cumplan $\\lambda_1 + \\lambda_2 = \\operatorname{tr}(A) = 4$ y $\\lambda_1 \\lambda_2 = \\det(A) = -5$.",
        "hints": [
          "Plantea la ecuación característica: $\\det(A - \\lambda I) = (3 - \\lambda)(1 - \\lambda) - (2)(4) = 0$.",
          "Expande y simplifica: $\\lambda^2 - 4\\lambda + 3 - 8 = \\lambda^2 - 4\\lambda - 5 = 0$.",
          "Factoriza $(\\lambda - 5)(\\lambda + 1) = 0$ y elige la raíz menor."
        ],
        "solutionSteps": [
          "Planteamos $\\det(A - \\lambda I) = \\begin{vmatrix} 3 - \\lambda & 2 \\\\ 4 & 1 - \\lambda \\end{vmatrix} = 0$.",
          "Desarrollamos el polinomio característico: $(3 - \\lambda)(1 - \\lambda) - 8 = \\lambda^2 - 4\\lambda - 5 = 0$.",
          "Factorizamos $(\\lambda - 5)(\\lambda + 1) = 0 \\implies \\lambda_1 = 5$ y $\\lambda_2 = -1$; el menor valor propio es $-1$."
        ],
        "methodId": "valores-propios-caracteristico",
        "hintsByMethod": {
          "valores-propios-caracteristico": [
            "Calcula $\\operatorname{tr}(A) = 3 + 1 = 4$ y $\\det(A) = 3 - 8 = -5$.",
            "Resuelve $\\lambda^2 - 4\\lambda - 5 = (\\lambda - 5)(\\lambda + 1) = 0$.",
            "Identifica el menor valor propio: $\\lambda = -1$."
          ],
          "vectores-propios-diagonalizacion": [
            "Busca dos números cuya suma sea la traza $4$ y cuyo producto sea el determinante $-5$.",
            "Esos eigenvalores son $5$ y $-1$, que generan la matriz diagonal $D = \\operatorname{diag}(5, -1)$.",
            "El menor valor propio de la diagonal es $-1$."
          ]
        }
      },
      {
        "id": "lin-3-ex9",
        "level": "intermedio",
        "style": "directo",
        "methodId": "inversa-gauss-adjunta",
        "statement": "Dada la matriz invertible $$A = \\begin{pmatrix} 5 & 2 \\\\ 7 & 3 \\end{pmatrix}$$ calcula la **suma de las cuatro entradas** de su matriz inversa $A^{-1}$.",
        "placeholder": "Ej: -1",
        "answer": "-1",
        "alternatives": [
          "-1",
          "-1.0"
        ],
        "hints": [
          "Calcula primero el determinante $\\det(A) = 5(3) - 2(7)$ para confirmar que $A$ es invertible.",
          "Aplica la fórmula de la inversa $2 \\times 2$: $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^{-1} = \\dfrac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$.",
          "Obtienes $A^{-1} = \\begin{pmatrix} 3 & -2 \\\\ -7 & 5 \\end{pmatrix}$ y sumas sus cuatro entradas."
        ],
        "hintsByMethod": {
          "inversa-gauss-adjunta": [
            "Calcula $\\det(A) = 15 - 14 = 1 \\neq 0$.",
            "Intercambia la diagonal principal y cambia el signo de la secundaria: $A^{-1} = \\begin{pmatrix} 3 & -2 \\\\ -7 & 5 \\end{pmatrix}$.",
            "Suma las entradas: $3 + (-2) + (-7) + 5 = -1$."
          ],
          "determinante-sarrus-cofactores": [
            "Halla $\\det(A) = 5(3) - 2(7) = 1$.",
            "Construye la matriz de cofactores $\\begin{pmatrix} 3 & -7 \\\\ -2 & 5 \\end{pmatrix}$ y transpónla para obtener $\\operatorname{adj}(A) = \\begin{pmatrix} 3 & -2 \\\\ -7 & 5 \\end{pmatrix}$.",
            "Como $A^{-1} = \\frac{1}{1}\\operatorname{adj}(A)$, la suma de sus cuatro entradas es $3 - 2 - 7 + 5 = -1$."
          ]
        },
        "solutionSteps": [
          "Calculamos el determinante: $\\det(A) = 5(3) - 2(7) = 15 - 14 = 1$. $\\because \\det(A) \\neq 0$, la matriz $A$ es invertible.",
          "Aplicamos la fórmula de la matriz inversa $2 \\times 2$: $A^{-1} = \\dfrac{1}{1}\\begin{pmatrix} 3 & -2 \\\\ -7 & 5 \\end{pmatrix} = \\begin{pmatrix} 3 & -2 \\\\ -7 & 5 \\end{pmatrix}$.",
          "Verificamos $A A^{-1} = \\begin{pmatrix} 15 - 14 & -10 + 10 \\\\ 21 - 21 & -14 + 15 \\end{pmatrix} = I_2$.",
          "Sumamos todas las entradas de $A^{-1}$: $3 + (-2) + (-7) + 5 = -1$. $\\therefore$ La suma es $-1$. $\\blacksquare$"
        ],
        "whyCorrect": "Como $\\det(A) = 1$, la inversa es $A^{-1} = \\begin{pmatrix} 3 & -2 \\\\ -7 & 5 \\end{pmatrix}$, cuyas entradas suman $3 - 2 - 7 + 5 = -1$.",
        "reviewTip": "Al invertir una matriz $2 \\times 2$, recuerda cambiar de signo la diagonal secundaria e intercambiar la diagonal principal, dividiendo por $\\det(A)$."
      },
      {
        "id": "lin-3-ex10",
        "level": "avanzado",
        "style": "directo",
        "methodId": "vectores-propios-diagonalizacion",
        "statement": "La matriz $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$ es diagonalizable como $A = P D P^{-1}$. Calcula la **traza** de $A^3$, sabiendo que $\\operatorname{tr}(A^3) = \\lambda_1^3 + \\lambda_2^3$.",
        "placeholder": "Ej: 133",
        "answer": "133",
        "alternatives": [
          "133",
          "133.0"
        ],
        "hints": [
          "Plantea la ecuación característica $\\det(A - \\lambda I) = (4 - \\lambda)(3 - \\lambda) - 2 = 0$.",
          "Resuelve la cuadrática $\\lambda^2 - 7\\lambda + 10 = (\\lambda - 5)(\\lambda - 2) = 0$ para hallar los valores propios $\\lambda_1 = 5$ y $\\lambda_2 = 2$.",
          "Como $A^3 = P D^3 P^{-1}$ y la traza es invariante bajo semejanza, evalúa $\\operatorname{tr}(A^3) = 5^3 + 2^3$."
        ],
        "hintsByMethod": {
          "vectores-propios-diagonalizacion": [
            "Halla los valores propios de $A$ resolviendo $\\lambda^2 - 7\\lambda + 10 = 0 \\implies \\lambda_1 = 5,\\; \\lambda_2 = 2$.",
            "Como los dos valores propios son distintos, $A$ es diagonalizable con $D = \\operatorname{diag}(5, 2)$ y $A^3 = P D^3 P^{-1}$.",
            "Usa la invariancia de la traza: $\\operatorname{tr}(A^3) = \\operatorname{tr}(D^3) = 5^3 + 2^3 = 125 + 8 = 133$."
          ],
          "valores-propios-caracteristico": [
            "Recuerda la fórmula rápida $2 \\times 2$: $\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = 0$.",
            "Con $\\operatorname{tr}(A) = 7$ y $\\det(A) = 12 - 2 = 10$, factoriza $(\\lambda - 5)(\\lambda - 2) = 0$.",
            "Eleva ambos valores propios al cubo y súmalos: $5^3 + 2^3 = 133$."
          ]
        },
        "solutionSteps": [
          "Planteamos el polinomio característico de $A$: $\\det(A - \\lambda I) = (4 - \\lambda)(3 - \\lambda) - (1)(2) = \\lambda^2 - 7\\lambda + 10$.",
          "Factorizamos: $(\\lambda - 5)(\\lambda - 2) = 0 \\iff \\lambda_1 = 5,\\; \\lambda_2 = 2$. $\\because$ Los dos valores propios son reales y distintos, $A$ es diagonalizable: $A = P D P^{-1}$ con $D = \\begin{pmatrix} 5 & 0 \\\\ 0 & 2 \\end{pmatrix}$.",
          "Por semejanza matricial, $A^3 = P D^3 P^{-1}$, y como $\\operatorname{tr}(P D^3 P^{-1}) = \\operatorname{tr}(D^3)$, resulta $\\operatorname{tr}(A^3) = 5^3 + 2^3 = 125 + 8 = 133$. $\\therefore \\operatorname{tr}(A^3) = 133$. $\\blacksquare$"
        ],
        "whyCorrect": "Los valores propios de $A$ son $\\lambda_1 = 5$ y $\\lambda_2 = 2$, por lo que $\\operatorname{tr}(A^3) = 5^3 + 2^3 = 125 + 8 = 133$.",
        "reviewTip": "Diagonalizar te evita multiplicar matrices a potencias altas: si $A$ tiene eigenvalores $\\lambda_i$, entonces $A^k$ tiene eigenvalores $\\lambda_i^k$."
      }
    ],
    "quiz": [
      {
        "methodId": "propiedades-reduccion-det",
        "question": "Si $A$ es una matriz $3 \\times 3$ con $\\det(A) = 5$, ¿cuánto vale $\\det(2A)$?",
        "options": [
          "$10$",
          "$20$",
          "$40$",
          "$125$"
        ],
        "correctIndex": 2,
        "explanation": "Para una matriz $n \\times n$, $\\det(kA) = k^n \\det(A)$; aquí $2^3 \\cdot 5 = 8 \\cdot 5 = 40$."
      },
      {
        "methodId": "inversa-gauss-adjunta",
        "question": "¿Cuál es la inversa de la matriz $A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}$?",
        "options": [
          "$\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$",
          "$\\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$",
          "$\\begin{pmatrix} -2 & 1 \\\\ 5 & -3 \\end{pmatrix}$",
          "$\\begin{pmatrix} 2 & -5 \\\\ -1 & 3 \\end{pmatrix}$"
        ],
        "correctIndex": 0,
        "explanation": "$\\det(A) = 6 - 5 = 1$, luego $A^{-1} = \\frac{1}{1}\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$."
      },
      {
        "methodId": "regla-de-cramer",
        "question": "¿Cuándo NO es aplicable la Regla de Cramer a un sistema cuadrado $A\\mathbf{x} = \\mathbf{b}$?",
        "options": [
          "Cuando $\\mathbf{b} = \\mathbf{0}$",
          "Cuando $\\det(A) = 0$",
          "Cuando $\\det(A) < 0$",
          "Cuando alguna entrada de $A$ es cero"
        ],
        "correctIndex": 1,
        "explanation": "La Regla de Cramer divide entre $\\det(A)$, por lo que exige $\\det(A) \\neq 0$ (matriz no singular)."
      },
      {
        "methodId": "valores-propios-caracteristico",
        "question": "¿Cuáles son los valores propios de la matriz triangular $A = \\begin{pmatrix} -2 & 7 & 4 \\\\ 0 & 3 & -1 \\\\ 0 & 0 & 5 \\end{pmatrix}$?",
        "options": [
          "$7, -1, 4$",
          "$-2, 3, 5$",
          "$2, -3, -5$",
          "$0, 3, 5$"
        ],
        "correctIndex": 1,
        "explanation": "En toda matriz triangular (superior o inferior), los valores propios se leen directamente en su diagonal principal: $-2, 3, 5$."
      },
      {
        "methodId": "vectores-propios-diagonalizacion",
        "question": "Si $\\mathbf{v} = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$ es vector propio de $A$ con valor propio $\\lambda = 3$, ¿cuánto vale $A^2 \\mathbf{v}$?",
        "options": [
          "$\\begin{pmatrix} 3 \\\\ 6 \\end{pmatrix}$",
          "$\\begin{pmatrix} 6 \\\\ 12 \\end{pmatrix}$",
          "$\\begin{pmatrix} 9 \\\\ 18 \\end{pmatrix}$",
          "$\\begin{pmatrix} 1 \\\\ 4 \\end{pmatrix}$"
        ],
        "correctIndex": 2,
        "explanation": "$A^2\\mathbf{v} = A(A\\mathbf{v}) = A(3\\mathbf{v}) = 3(A\\mathbf{v}) = 3^2\\mathbf{v} = 9\\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 9 \\\\ 18 \\end{pmatrix}$."
      }
    ]
  });
})(window.MatInteractiva);
