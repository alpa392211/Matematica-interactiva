# Declaraciones de Rediseño Estructural y Decisiones — MateTic v5 (Sección 19.1)

---

## P0 — MateTic AI Local (`js/tools/ai-assistant-ui.js` + `css/v5-redesign.css`)
1. **Qué había (`before`):** Vista única apilada sin columna persistente de chats en escritorio; historial y catálogo de modelos ocultos tras botones en topbar tipo popover; barra de compositor con botones `< 44px`; sin layout studio diferenciado para escritorio vs móvil.
2. **Problemas detectados:** En escritorio (`1440×900`) se desperdiciaba espacio lateral y obligaba a abrir popovers para cambiar de chat o ver modelos; en móvil (`390×844`) el catálogo quedaba poco destacado y los botones de envío/teclado estaban apretados.
3. **Cambios estructurales previstos (≥ 5):**
   - **Composición Escritorio (2 columnas):** Columna izquierda persistente/colapsable (`272px`) para `#ai-chats-panel` con `+ Nuevo chat` prominente y columna derecha dedicada al Estudio de Conversación (`max-width: 780px`).
   - **Jerarquía de 4 Zonas:** Estado (`56px` con chip de modelo 1-toque + botón directo «Modelos» + indicador de descarga persistente), Conversación (scroll único sin scroll anidado), Acción (compositor anclado con `visualViewport` + chips rápidos de preferencias arriba), Configuración/Catálogo (tarjetas grandes táctiles).
   - **Catálogo de Modelos en 1 toque:** Tarjetas grandes y claras con jerarquía explícita (nombre, 1 línea, tamaño, estado con icono + texto «Activo», 1 CTA contextual, barra de progreso).
   - **Bienvenida orientada a la acción:** Saludo editorial + tarjeta directa de acceso al catálogo cuando no hay modelo descargado + grid limpio 2×2 de sugerencias accionables.
   - **Editor/Teclado Matemático dockeado sin tapar input/envío:** Pestañas por categoría y teclas `≥ 44×44 px`.
   - **FAB restaurado a esquina inferior derecha** con apariencia intacta (`54×54 px`, `≤ 0.5%` diff).
4. **Verificación:** Capturas `before/after` de los estados AI en `390×844` y `1440×900` (claro/oscuro), pruebas `IA-T01..IA-T13`, diff de zona congelada vacío, pixel diff `≥ 30%` y `≥ 4` contenedores `> 16px`.

---

## P1 — Inicio y Navegación (`js/views/dashboard.js`, `js/app.js`, `index.html`, `css/v5-redesign.css`)
1. **Qué había (`before`):** Cabecera estándar de 66 px sin navegación inferior móvil; hero de inicio en columna única larga con múltiples tarjetas de peso visual similar y rejilla uniforme de herramientas.
2. **Problemas detectados:** En móvil la cabecera ocupaba demasiado espacio y obligaba a abrir el menú lateral para cambiar entre herramientas frecuentes; en escritorio el hero no distinguía claramente la acción principal del día frente al acceso a MateTic AI.
3. **Cambios estructurales previstos (≥ 5):**
   - **Bento Hero 2 columnas en escritorio:** Izquierda (2/3) con **una sola acción primaria** («Continuar» / «Práctica del día») y progreso limpio; Derecha (1/3) con **Spotlight de MateTic AI**.
   - **Agrupación lógica en 3 carriles:** Practicar y Diagnosticar · Herramientas Interactivas · Plan de Estudio y 13 Materias.
   - **Cabecera móvil delgada (`52px ≤ 56px`)** con búsqueda accesible.
   - **Barra de navegación inferior fija en móvil (`#v5-mobile-bottom-nav`)** con 5 accesos cómodos (`Inicio`, `Práctica`, `Calculadora`, `Mapa`, `Menú`), `≥ 44×44 px` y `safe-area-inset-bottom`.
   - **Pie de página editorial integrado** con Ko-fi en el flujo sin colisionar con el FAB.
4. **Verificación:** Capturas `390×844` y `1440×900`, `compare.mjs` (`≥ 30%` inicio / `≥ 25%` navegación), 14 viewports sin overflow ni colisiones.

---

## P1 — Calculadora (`js/tools/calculator.js`, `css/v5-redesign.css`)
1. **Qué había (`before`):** En móvil mostraba una cabecera grande con título y descripción antes del display; en escritorio las funciones científicas y el historial no formaban un estudio 2-columnas equilibrado.
2. **Problemas detectados:** En `390×844` la cabecera empujaba el teclado hacia abajo; faltaba separación nítida entre zona de operación y teclado.
3. **Cambios estructurales previstos (≥ 5):**
   - **Topbar móvil ultra-compacta de 1 línea** (`DEG|RAD`, Historial/Memoria, IA) recuperando espacio vertical.
   - **Display de alto contraste separado** con scroll horizontal para expresiones largas y resultado tabular grande.
   - **Estudio 2 columnas en escritorio (`≥ 1024px`):** Keypad + científicas visibles a la izquierda; panel vivo de Historial y Memoria a la derecha.
   - **Pestañas claras (`Básica` | `Científica`)** y teclado base `4×5` con teclas `≥ 44×44 px` ocupando `≤ 55%` del alto móvil.
   - **Acceso directo a memoria e historial** sin tapar la operación activa.
4. **Verificación:** `CAL-T01..CAL-T13`, `tests/calculator.test.js`, `compare.mjs` (`≥ 25%`, `≥ 3` contenedores).

---

## P1 — Práctica Diaria (`js/tools/daily-practice.js`, `css/v5-redesign.css`)
1. **Qué había (`before`):** Lobby apilado donde racha, XP, modos y recompensas competían visualmente en la parte superior.
2. **Problemas detectados:** Demasiados contadores compitiendo en el arranque; en sesión activa la jerarquía entre pregunta y salida segura podía ser más limpia.
3. **Cambios estructurales previstos (≥ 5):**
   - **Lobby 2 columnas en escritorio:** Izquierda enfocada en objetivo del día + **una sola acción primaria** («Comenzar»/«Continuar»); Derecha con progreso diario y racha/XP como información secundaria serena.
   - **Sesión activa centrada (`max-width: 720px`)** con barra de progreso lineal limpia arriba y salida segura evidente.
   - **Opciones de respuesta táctiles (`≥ 48px`)** y bloque de explicación estructurado con botón primario «Siguiente».
   - **Cierre de sesión ordenado** con resumen de aciertos y acciones claras (repetir errores / volver).
   - **Reducción de ruido decorativo** manteniendo intactas las reglas de puntuación y `.dp-hearts-pill` / `.dp-question-statement`.
4. **Verificación:** `PRA-T01..PRA-T10`, `tests/print-and-daily-practice.test.js`, `compare.mjs` (`≥ 25%`, `≥ 3` contenedores).

---

## P1 — Mapa Conceptual (`js/tools/diagnostic-route.js`, `css/v5-redesign.css`)
1. **Qué había (`before`):** Controles superpuestos o cercanos al lienzo SVG, nodos densos y panel de detalle sin barra superior dedicada.
2. **Problemas detectados:** En móvil algunos nodos se sentían apretados y los controles competían con el mapa.
3. **Cambios estructurales previstos (≥ 5):**
   - **Barra superior dedicada fuera del lienzo (`[MAP-04]`):** Selector `Mapa visual` / `Por niveles`, controles de zoom (`−`, `100%`, `+`, `Centrar`, `Restablecer`) y leyenda semántica.
   - **Estudio 2 columnas en escritorio (`≥ 1024px`):** Lienzo amplio a la izquierda y panel de detalle sincronizado (`320px`) a la derecha.
   - **Hoja inferior sincronizada en móvil** para el concepto seleccionado sin tapar la barra superior.
   - **Nodos y etiquetas legibles (`≥ 12px` efectivos)** con separación clara entre niveles y conectores limpios.
   - **Vista por niveles complementaria** sincronizada con la selección del mapa SVG.
4. **Verificación:** `MAP-T01..MAP-T10`, `compare.mjs` (`≥ 25%`, `≥ 3` contenedores).

---

## P2 — Módulos Restantes (`[MOD-00]`..`[MOD-06]`)

| Módulo | Cambios estructurales realizados (≥ 3) | Verificación |
|---|---|---|
| **Vista de Materia** (`subject.js`) | 1) Cabecera editorial unificada `.subject-header-card`; 2) Jerarquía de tarjetas de tema en cuadrícula limpia; 3) Indicadores de progreso y filtros consistentes con botones v5. | Captura `materia__inicial` + `tests/study-flow-and-views.test.js` |
| **Teoría y Lecciones** (`topic-theory.js`, `components.js`) | 1) Ancho de lectura editorial (`max-width: 76ch`); 2) Separación clara de secciones y bloques matemáticos con scroll interno; 3) Footer de navegación y pestañas con tokens v5. | Captura `teoria__inicial` + `tests/theory-visuals.test.js` |
| **Práctica de Tema y Exámenes** (`topic-practice.js`, `quiz.js`) | 1) Barra de filtros `.difficulty-filter-bar` limpia; 2) Tarjetas de reactivos centradas con una sola acción primaria; 3) Retroalimentación ordenada sin ruido decorativo. | Capturas `practica-tema__inicial`, `examen__inicial` |
| **Graficadora** (`grapher.js`) | 1) Estudio 2 columnas en escritorio (`330px` controles izquierda + lienzo amplio derecha); 2) Controles agrupados sin tapar la gráfica; 3) Adaptación apilada en móvil. | Captura `graficadora__inicial` + `tests/graph-mobile.test.js` |
| **Solucionador Guiado** (`guided-solver.js`) | 1) Estudio 2 columnas en escritorio; 2) Separación entre entrada/métodos y desarrollo paso a paso; 3) Resultado destacado con KaTeX contenido. | Captura `solucionador__inicial` + `tests/symbolic-engine.test.js` |
| **Editor de Expresiones** (`expression-editor.js`) | 1) Estudio 2 columnas en escritorio; 2) Vista previa visual separada del teclado; 3) Botones táctiles `≥ 44px`. | Captura `editor-expresiones__inicial` |
| **Formularios e Imprimibles** (`formula-sheets.js`, `printable-worksheets.js`) | 1) Controles de hoja agrupados en cabecera compacta; 2) Vista previa limpia sobre tarjeta elevada; 3) `@media print` intacto (`css/print.css` al final de cascada). | Capturas `formularios__inicial`, `imprimibles__inicial` + `tests/printable-worksheets.test.js` |
| **PrepMat** (`prepmat.js`) | 1) Tarjeta enfocada de simulador; 2) Controles de áreas/duración unificados al sistema de chips; 3) Acción primaria única de arranque. | Captura `prepmat__inicial` + `tests/prepmat.test.js` |
| **Ajustes y Legal** (`#settings-modal`, `legal.js`) | 1) Categorías colapsables agrupadas con encabezados táctiles `44px`; 2) Controles segmentados e interruptores unificados; 3) Hoja limpia en móvil y modal centrado en escritorio. | Capturas `ajustes__modal`, `legal__inicial` + `tests/legal-and-ui.test.js` |
