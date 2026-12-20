# PROMPT MAESTRO — REDISEÑO MASIVO DE MATETIC + REDISEÑO COMPLETO DE MATETIC AI LOCAL
## Especificación de ejecución estricta, verificable y sin omisiones | Versión 5

**Proyecto:** MateTic — Matemáticas Interactivas
**Aplicación publicada:** https://alpa392211.github.io/Matematica-interactiva/
**Repositorio:** https://github.com/alpa392211/Matematica-interactiva
**Entorno de trabajo:** repositorio existente de MateTic.
**Objetivo:** transformar de forma profunda, coherente y demostrable el diseño de TODA la aplicación, con **prioridad máxima en MateTic AI (IA local)**, sin romper ninguna función, dato ni contrato existente.

---

# CAMBIOS DE v5 RESPECTO A v4 (LEER PRIMERO)

| Tema | v4 | v5 (vigente) |
|---|---|---|
| Interfaz de MateTic AI | Congelada, prohibido tocarla | **Prioridad P0. Rediseño visual y estructural OBLIGATORIO** |
| Motor, base de conocimiento, modelos, descargas, datos de IA | Congelados | **Siguen congelados** (solo se rediseña la interfaz) |
| Botón flotante (FAB) de IA | Abajo a la derecha, apariencia intacta | **Igual: abajo a la derecha, apariencia intacta** |
| Forma de ejecución | Descriptiva | **Contrato de ejecución con gates, IDs trazables y evidencia obligatoria** |
| Detección de cambios superficiales | Criterio cualitativo | **Umbrales medibles + captura automatizada + declaración de rediseño previa** |
| Contratos de código (IDs, `data-*`, claves) | Recomendación | **Snapshot antes/después con diff obligatorio** |
| Continuidad si se agota el contexto | No definida | **Archivo de progreso persistente y reanudable** |
| Cierre | Lista de aceptación | **Auto-auditoría final sección por sección** |

**Regla de precedencia:** donde este documento contradiga a la v4, manda este documento. La v4 ya no aplica.

---

# 0. CONTRATO DE EJECUCIÓN ESTRICTA

Este documento es una **especificación normativa**, no una sugerencia. Las palabras **DEBES**, **NUNCA**, **OBLIGATORIO** y **PROHIBIDO** son vinculantes. Lo no prohibido ni exigido queda a tu criterio profesional, pero nunca a costa de lo exigido.

## 0.1 Las 12 reglas absolutas

1. **IMPLEMENTA, NO PLANEES.** Tras la fase de inspección, tu siguiente acción es modificar código. Una respuesta que solo contenga plan, auditoría, diagnóstico o recomendaciones es un FALLO.
2. **NO TE SALTES NADA.** Cada requisito marcado con ID (formato corchetes con prefijo y número, p. ej. IA-12) debe terminar con estado y evidencia. Ningún ID puede quedar sin fila en el checklist.
3. **NO CONFÍES EN INFORMES PREVIOS.** Verifica todo contra el repositorio real y la aplicación en ejecución.
4. **NO REDUZCAS EL ALCANCE** para terminar antes. Si el trabajo es grande, hazlo por lotes (sección 0.5), pero hazlo completo.
5. **NO DECLARES TERMINADO** nada sin evidencia (sección 0.4). «Debería funcionar» no es evidencia.
6. **NO PREGUNTES** al usuario durante la ejecución. Decide con criterio y documenta la decisión. Única excepción: falta el archivo original del logo (sección 7); aun así continúas con todo lo demás.
7. **LECTURA LITERAL.** «Todos» significa todos los que encuentres al inspeccionar, enumerados uno por uno, no una muestra.
8. **UN CAMBIO SUPERFICIAL NO CUENTA.** Cambiar solo colores, sombras, bordes, radios, tipografía o espaciado NO es rediseño (sección 20).
9. **NO INVENTES.** Ni capturas, ni métricas, ni resultados de pruebas, ni rutas de archivos. Si no lo mediste, es `NO VERIFICADO`.
10. **NO ROMPAS CONTRATOS.** IDs, clases usadas por JS, atributos `data-*`, eventos, claves de almacenamiento y APIs entre módulos se conservan (sección 18).
11. **NO TOQUES LA ZONA CONGELADA** (sección 3), con las únicas excepciones allí indicadas.
12. **TERMINA SOLO CUANDO PASEN TODOS LOS GATES** (sección 19). Si te quedas sin presupuesto, entrega el estado exacto con `PROGRESS_V5.md` y declara `INCOMPLETO` en tu mensaje final. Nunca disfraces un trabajo incompleto de completo.

## 0.2 Conductas PROHIBIDAS (cada una invalida el trabajo)

- Entregar un plan o resumen en lugar de implementación.
- Reportar «se revisaron todos los botones/módulos/pantallas» sin enumerarlos.
- Marcar un requisito como hecho porque «el código existe» sin haberlo ejecutado en navegador.
- Basarte en el número de pruebas aprobadas como prueba de calidad visual.
- Dejar `TODO`, `FIXME`, placeholders, código comentado como «pendiente», funciones vacías o estilos a medias en el código entregado.
- Ocultar un problema encontrado. Todo problema se reporta con estado y causa.
- Resolver desbordamientos ocultando herramientas, recortando texto o poniendo `overflow: hidden` sin criterio.
- Resolver solapamientos solo subiendo `z-index`.
- Usar `!important` como solución general. Solo se permite si se justifica por escrito en un comentario junto a la regla.
- Añadir dependencias de producción, servicios externos o telemetría.
- Eliminar funciones para «simplificar» el diseño.
- Modificar el comportamiento funcional para solucionar un problema visual.
- Usar la cantidad de archivos, líneas o componentes modificados como indicador de éxito.
- Editar el informe para que coincida con el resultado en lugar de corregir el resultado.
- Hacer `git commit`, `git push`, publicar, instalar o generar APK, o cualquier acción destructiva.

## 0.3 Lenguaje prohibido en el informe final

Estas expresiones sin evidencia adjunta se consideran afirmaciones falsas: «se mejoró la UX», «se modernizó», «debería funcionar», «aparentemente correcto», «se revisó todo», «sin problemas detectados», «pruebas OK». Toda afirmación lleva evidencia (sección 0.4) y toda lista de revisión enumera los elementos.

## 0.4 Estados válidos y evidencia obligatoria

Estados permitidos (y solo estos):

| Estado | Significado | Requiere |
|---|---|---|
| `HECHO-VERIFICADO` | Implementado y comprobado en navegador/pruebas | Evidencia E1, E2 o E3 |
| `PARCIAL` | Implementado en parte | Qué falta y por qué |
| `NO HECHO` | No implementado | Motivo |
| `NO VERIFICADO` | Implementado pero no comprobado | Motivo de no verificar |
| `BLOQUEADO` | Imposible por causa externa | Mínimo 2 intentos documentados |

Tipos de evidencia:

- **E1:** comando ejecutado y extracto literal de su salida.
- **E2:** ruta de captura real en `docs/v5/screenshots/` (el archivo debe existir).
- **E3:** referencia `archivo:línea` del cambio.
- **E4:** nombre de prueba automatizada y su resultado.

Un requisito visual exige como mínimo **E2 + E3**. Un requisito funcional exige como mínimo **E1 o E4 + E3**.

## 0.5 Trabajo por lotes y persistencia de progreso

Debes crear y mantener actualizado, desde la Etapa A, el archivo `docs/v5/PROGRESS_V5.md` con:

- Etapa y gate actuales.
- Lista de IDs completados, parciales y pendientes.
- Archivos modificados hasta el momento y su motivo.
- Siguiente acción concreta.
- Decisiones de diseño tomadas.

Actualízalo **después de cada lote de trabajo** (como mínimo al cerrar cada módulo). Si tu contexto se reinicia, tu primera acción es leer este archivo y continuar exactamente donde quedó, sin repetir ni descartar trabajo hecho.

## 0.6 Orden de prioridad ante conflictos

1. Reglas de seguridad del repositorio y protección de datos (sección 24).
2. Zona congelada (sección 3).
3. Posición del FAB de IA abajo a la derecha (sección 8.12).
4. Integridad funcional y contratos (sección 18).
5. Rediseño estructural.
6. Estética.

---

# 1. CONTEXTO Y MOTIVO DE ESTA VERSIÓN

Las implementaciones anteriores reportaron muchos archivos modificados y muchas pruebas aprobadas, pero el aspecto de la aplicación siguió siendo prácticamente el mismo: ajustes localizados, no una transformación de la experiencia. Además, los intentos previos sobre MateTic AI no satisficieron al usuario.

**Esta vez:**

- El usuario debe abrir MateTic y percibir de inmediato una renovación real, en toda la aplicación.
- La interfaz de MateTic AI (IA local) es la **pieza principal** del rediseño.
- Las mejoras deben ser estructurales: composición, jerarquía, agrupación, navegación y flujos, no solo apariencia.

## 1.1 Qué significa «rediseño masivo»

Debe cambiar de manera perceptible y coordinada:

- Estructura visual y jerarquía de las pantallas.
- Distribución y agrupación de la información.
- Navegación y organización de herramientas.
- Composición de tarjetas, paneles, menús y secciones.
- Sistema completo de botones y controles.
- Experiencia móvil, tablet y escritorio.
- **MateTic AI (interfaz completa).**
- Calculadora, Práctica Diaria y Mapa Conceptual.
- Vistas de estudio, lecciones, ejercicios, gráficas y demás herramientas.
- Identidad visual general e integración del nuevo logo.
- Consistencia entre módulos sin volverlos monótonos.

## 1.2 Principio de producto

La prioridad no es cambiar archivos sino mejorar el producto: más claro, moderno, fácil de usar y funcional. No agregues complejidad decorativa sin utilidad. No conviertas todo en tarjetas, cápsulas, paneles flotantes o gradientes. Diseña jerarquía real.

---

# 2. ALCANCE Y PRIORIDADES

| Prioridad | Área | Exigencia |
|---|---|---|
| **P0** | **MateTic AI (interfaz completa)** y FAB | Rediseño estructural total (sección 8) |
| **P1** | Pantalla principal y navegación | Rediseño estructural (sección 9) |
| **P1** | Sistema de botones y controles | Sistema unificado (sección 10) |
| **P1** | Calculadora | Rediseño ergonómico (sección 11) |
| **P1** | Práctica Diaria | Rediseño de flujo (sección 12) |
| **P1** | Mapa Conceptual | Rediseño de legibilidad (sección 13) |
| **P2** | Resto de módulos activos | Rediseño adecuado a cada propósito (sección 14) |
| **Transversal** | Responsive, solapamientos, rendimiento, integridad | Secciones 15 a 18 |

**Orden de ejecución:** sistema de diseño (G2) → MateTic AI (P0) → navegación/inicio → botones → calculadora → práctica → mapa → resto → responsive → verificación global.

---

# 3. ZONA CONGELADA (LO ÚNICO QUE NO SE TOCA)

La **interfaz** de MateTic AI YA NO está congelada. Lo siguiente SÍ está congelado y no puede modificarse en esta tarea:

1. **Motor de MateTic AI Instantánea:** lógica de respuesta, algoritmos y flujo de generación.
2. **Base de conocimiento** y respuestas educativas de la IA.
3. **Lógica de modelos locales:** carga, inferencia, catálogo de modelos (ids, nombres técnicos, tamaños, URLs, parámetros), selección y activación.
4. **Lógica de descarga:** proceso, reanudación, caché, verificación, borrado.
5. **Persistencia de la IA:** claves de almacenamiento, estructura de chats guardados, historial, preferencias.
6. **Cámara y OCR:** lógica de captura y reconocimiento.
7. **Algoritmos matemáticos, fórmulas, validaciones y reglas de puntuación** de toda la aplicación.
8. **Datos del usuario:** progreso, XP, rachas, preferencias, historiales.
9. **Service Worker, PWA y estrategia offline** (solo se pueden añadir recursos al precaché cuando sea necesario; no cambiar su lógica).

**Aclaración operativa:** puedes (y debes) modificar el HTML, CSS y el JavaScript **de presentación** de la IA (render, estructura del DOM, componentes visuales, interacción de interfaz) **siempre que**: (a) las funciones de motor listadas arriba sigan recibiendo las mismas entradas y produciendo las mismas salidas, (b) se conserven los contratos de la sección 18, y (c) ninguna función existente desaparezca.

Si tienes dudas sobre si algo es «presentación» o «motor», trátalo como motor y no lo cambies; adapta la interfaz a él.

---

# 4. ETAPA A — PREFLIGHT Y DIAGNÓSTICO (GATE G0)

Ejecuta en este orden. No avances hasta cumplir la salida del gate.

1. **[PRE-01]** Lee `AGENTS.md`, `README.md`, documentación técnica y cualquier archivo de instrucciones del proyecto.
2. **[PRE-02]** Ejecuta `git status` y `git log --oneline -20`. Guarda la salida en `docs/v5/baseline/git-status.txt`. Si hay cambios sin commit del usuario, **consérvalos** y guarda un respaldo de solo lectura: `git diff > docs/v5/baseline/user-uncommitted.patch` (y los archivos sin seguimiento listados). Distingue siempre tus cambios de los previos.
3. **[PRE-03]** Identifica la estructura real: archivos HTML/CSS/JS, cómo se cargan, hojas compartidas, tokens CSS existentes, build (si lo hay), comandos de prueba.
4. **[PRE-04]** Ejecuta las pruebas existentes y guarda la línea base (comando, total, aprobadas, falladas) en `docs/v5/baseline/tests-before.txt`.
5. **[PRE-05]** Revisa `INFORME_REDISENO_QA_v3_1_0.md` y cualquier informe previo como **afirmaciones por verificar**.
6. **[PRE-06]** Abre la aplicación real en navegador (servidor local sobre el repositorio) y navega por todas las secciones.
7. **[PRE-07] Contract snapshot (OBLIGATORIO):** genera `docs/v5/baseline/contracts-before.json` con:
   - todos los `id="..."` del HTML y los generados dinámicamente por JS,
   - todos los atributos `data-*` usados por JS o CSS,
   - todas las claves de `localStorage`/`sessionStorage`/IndexedDB/Cache Storage,
   - nombres de eventos personalizados y `postMessage`,
   - funciones/globals expuestos entre módulos.
   Usa `rg`/`grep` y/o un script reproducible guardado en `tools/v5/contracts.mjs` (o equivalente). El mismo script se ejecutará al final (gate G7).
8. **[PRE-08]** Inventario de módulos: crea la tabla 21.1 con TODOS los módulos activos reales del repositorio.
9. **[PRE-09]** Inventario de la interfaz de MateTic AI: lista **cada** componente, control y estado actual (sección 8.2).
10. **[PRE-10]** Localiza el botón flotante de IA, su CSS, su `position`, offsets y la regla que lo movió a la izquierda.

## 4.1 Informe de discrepancias (obligatorio)

| Requisito | Qué se reportó | Qué existe realmente | Qué falta | Acción |
|---|---|---|---|---|

Cubre como mínimo: rediseño general, posición del FAB de IA, MateTic AI, calculadora, Práctica Diaria, Mapa Conceptual, botones, navegación, móvil, logo, solapamientos y errores funcionales.

**Salida de G0:** existen `git-status.txt`, `user-uncommitted.patch` (si aplica), `tests-before.txt`, `contracts-before.json`, tabla 21.1 y tabla de discrepancias, y `docs/v5/PROGRESS_V5.md` está creado.

---

# 5. ETAPA A — LÍNEA BASE VISUAL AUTOMATIZADA (GATE G1)

Las capturas manuales y esporádicas NO bastan. Debes crear un **arnés de captura reproducible**.

## 5.1 Arnés de captura

- **[BAS-01]** Crea `tools/v5/capture.mjs` (o equivalente en la herramienta de navegador que ya use el proyecto; si no hay ninguna, usa Playwright como dependencia **de desarrollo**, indicándolo en el informe). El script debe, para cada pantalla/estado y viewport, cargar la app con un **perfil limpio y aislado**, navegar, esperar estabilidad y guardar un PNG con nombre determinista: `docs/v5/screenshots/{fase}/{pantalla}__{estado}__{ancho}x{alto}__{tema}.png` donde `fase` es `before` o `after`.
- **[BAS-02]** El mismo script debe ejecutarse **sin cambios** antes y después del rediseño para que la comparación sea válida.
- **[BAS-03]** El script debe detectar y reportar, por captura: scroll horizontal de página, elementos con `getBoundingClientRect` fuera del viewport, y botones/controles cuya caja se solape con otro control interactivo. Guarda el resultado en `docs/v5/screenshots/{fase}/layout-report.json`.

## 5.2 Cobertura mínima de capturas «before»

Captura ANTES de modificar nada:

- Todas las pantallas/módulos del inventario 21.1, en estado inicial y en al menos un estado con contenido.
- **MateTic AI, todos los estados** listados en 8.3.
- Menú lateral abierto/cerrado.
- Calculadora (básico y científico), Práctica Diaria (inicio, pregunta, feedback, cierre), Mapa Conceptual (mapa pequeño y grande, nodo seleccionado).
- Modales y paneles desplegables.
- Modo claro y modo oscuro.
- Viewports: los **14** de la sección 15.1, y además móvil y tablet en horizontal.

**Salida de G1:** las capturas `before` existen como archivos reales, el script es reproducible y `layout-report.json` de `before` está generado.

---

# 6. ETAPA B — SISTEMA DE DISEÑO (GATE G2)

Inspecciona primero los tokens existentes. **No dupliques variables ni crees sistemas visuales incompatibles.** Consolida.

## 6.1 Tokens obligatorios

- **[DS-01]** Paleta primaria y secundaria. Conservar la personalidad menta, azul, índigo y morado, refinada.
- **[DS-02]** Colores semánticos: éxito, advertencia, error, información.
- **[DS-03]** Fondos y superficies (al menos 3 niveles diferenciados).
- **[DS-04]** Texto principal, secundario y deshabilitado, con contraste ≥ 4.5:1 en texto normal y ≥ 3:1 en texto grande y componentes de UI.
- **[DS-05]** Tipografía de interfaz y tipografía matemática (máximo 2 familias de interfaz; no mezclar innecesariamente).
- **[DS-06]** Escala tipográfica (títulos, subtítulos, cuerpo, etiquetas, auxiliar) con valores responsive.
- **[DS-07]** Escala de espaciado (base 4 u 8 px).
- **[DS-08]** Escala de radios (3 o 4 valores, no más).
- **[DS-09]** Elevaciones/sombras (máximo 3 niveles).
- **[DS-10]** Estados interactivos: `hover`, `focus-visible`, `active`, `disabled`, `loading`.
- **[DS-11]** Duraciones y curvas de animación, con respeto a `prefers-reduced-motion`.
- **[DS-12]** Breakpoints responsive documentados.
- **[DS-13]** **Modo oscuro diseñado de verdad** (superficies, bordes y énfasis propios), no inversión automática.

## 6.2 Superficies y efectos

- Superficies limpias y bien diferenciadas.
- Liquid Glass/transparencias solo donde mejoren la composición; evita exceso de blur.
- No pongas borde a todo ni conviertas cada elemento en cápsula.
- Reduce sombras excesivas.
- Nunca sacrifiques contraste por estética.

## 6.3 Tipografía y contenido

- Diferencia título, subtítulo, descripción, etiqueta y contenido.
- Evita párrafos largos dentro de botones o tarjetas pequeñas.
- Evita títulos que consuman demasiado espacio en móvil.
- Conserva tipografía matemática adecuada para expresiones.
- Respeta el texto del usuario ampliado (zoom del navegador/200 %) sin romper el diseño.

## 6.4 Aislamiento de hojas compartidas

- **[DS-14]** Si cambias un token compartido, comprueba qué componentes lo consumen (rg del token) y verifica visualmente cada uno.
- **[DS-15]** Documenta el sistema en `docs/v5/design-system.md` (tokens, componentes, variantes, reglas de uso).

**Salida de G2:** tokens implementados y usados (no solo declarados), `design-system.md` creado, el modo oscuro tiene valores propios y la app sigue cargando sin errores de consola.

---

# 7. NUEVO LOGO PRINCIPAL DE MATETIC

- **[LOGO-01]** Usa el recurso original proporcionado por el usuario. Inspecciona `assets/`, `icons/` y recursos PWA para identificar el archivo correcto.
- **[LOGO-02]** No redibujes, deformes, recortes ni reinterpretes el logo.
- **[LOGO-03]** Intégralo en: cabecera, menú principal, pantalla de inicio, icono de aplicación y recursos PWA (manifest, iconos, favicon) cuando corresponda.
- **[LOGO-04]** No lo repitas como decoración indiscriminada.
- **[LOGO-05]** Verifica legibilidad en tamaños pequeños y en fondos claro/oscuro (captura E2).
- **[LOGO-06]** No sustituyas el logo/avatar interno de MateTic AI por el logo principal ni viceversa.
- **[LOGO-07]** Si el recurso original no existe en el repositorio: NO generes una aproximación. Márcalo `BLOQUEADO`, deja el punto de integración preparado (variable/ruta) y continúa con el resto.

---

# 8. ETAPA C — REDISEÑO COMPLETO DE MATETIC AI LOCAL (PRIORIDAD P0)

Esta es la sección de mayor peso del trabajo. Se rediseña la **interfaz completa** de MateTic AI. El motor, los modelos, las descargas y los datos permanecen intactos (sección 3).

## 8.1 Objetivo de experiencia

Un estudiante que abre MateTic AI debe entender en menos de 5 segundos:

1. Qué modelo/motor está activo y si está listo para responder.
2. Qué debe hacer si aún no hay modelo (descargar, activar, usar el motor instantáneo).
3. Dónde escribir su pregunta y cómo insertar matemáticas.
4. Cómo cambiar de modelo, estilo de respuesta, nivel de pensamiento y longitud.
5. Dónde están sus chats anteriores.

La interfaz debe sentirse como un asistente moderno, ordenado y fluido, con una conversación como protagonista y los ajustes organizados por frecuencia de uso, **no** como un panel apilado de controles de igual peso.

## 8.2 Inventario previo y matriz de migración (OBLIGATORIO ANTES DE CODIFICAR)

- **[IA-01]** Enumera **cada** componente, control, texto funcional y estado actual de la interfaz de IA (cabecera, selector de modelos, catálogo, botones grandes de modelos, tarjetas de descarga y activación, selector de estilo de respuesta, nivel de pensamiento, longitud, compositor, botones del compositor, editor matemático visual, teclado matemático, cámara/OCR si existe, chats guardados/historial, tarjetas de bienvenida, avatares/logotipos, acceso flotante, menús, modales, avisos y mensajes de error/estado).
- **[IA-02]** Crea `docs/v5/ai-migration-matrix.md`:

| Control/elemento (antes) | ID/selector actual | Función | Ubicación nueva | Toques para alcanzarlo (antes → después) | Estado |
|---|---|---|---|---|---|

- **[IA-03] Regla de no pérdida:** ningún elemento del inventario puede desaparecer. Todo se reubica, se reorganiza o se rediseña, pero sigue existiendo y funcionando.
- **[IA-04] Regla de acceso:** ninguna función que antes se alcanzaba en ≤ 2 toques puede pasar a requerir más.
- **[IA-05]** Los IDs, `data-*`, clases enlazadas a JS y manejadores de eventos del motor se conservan (sección 18). Si necesitas reestructurar el DOM, mantén los atributos de contrato en los nuevos elementos o crea una capa de adaptación documentada.

## 8.3 Estados que deben diseñarse explícitamente

Cada uno requiere diseño propio y captura E2 (claro y oscuro, móvil y escritorio):

| # | Estado | ID |
|---|---|---|
| 1 | Primer uso: sin modelo descargado | [IA-06] |
| 2 | Motor instantáneo disponible/activo | [IA-07] |
| 3 | Modelo descargado, inactivo | [IA-08] |
| 4 | Descargando (progreso, tamaño, velocidad si existe, pausa/cancelar si existe) | [IA-09] |
| 5 | Descarga fallida / sin espacio / sin conexión (con acción de reintento) | [IA-10] |
| 6 | Modelo cargando en memoria | [IA-11] |
| 7 | Modelo activo y listo | [IA-12] |
| 8 | Generando respuesta (indicador y acción de detener si existe) | [IA-13] |
| 9 | Respuesta completada | [IA-14] |
| 10 | Error de generación / memoria insuficiente / dispositivo no compatible | [IA-15] |
| 11 | Conversación vacía con tarjetas de bienvenida | [IA-16] |
| 12 | Conversación larga con scroll y contenido matemático extenso | [IA-17] |
| 13 | Offline | [IA-18] |
| 14 | Lista de chats guardados (vacía y con elementos) | [IA-19] |
| 15 | Teclado del sistema abierto en móvil | [IA-20] |
| 16 | Editor/teclado matemático abierto | [IA-21] |

## 8.4 Arquitectura de pantalla

- **[IA-22] Jerarquía por zonas** (el orden y la forma exactos los decides tú, pero deben existir y estar claramente diferenciadas):
  1. **Zona de estado:** cabecera compacta con acceso a chats, título, y chip del modelo/motor activo con indicador de estado (listo, descargando, cargando, error).
  2. **Zona de conversación:** protagonista; ocupa la mayor parte de la altura útil.
  3. **Zona de acción:** compositor anclado al borde inferior respetando áreas seguras y teclado.
  4. **Zona de configuración:** modelo, estilo de respuesta, nivel de pensamiento y longitud, organizadas por frecuencia de uso.
- **[IA-23]** El compositor y la conversación nunca deben quedar tapados por el teclado del sistema, por barras fijas ni por el FAB. Usa `visualViewport`/`dvh`/`env(safe-area-inset-*)` según corresponda.
- **[IA-24]** Cero scroll anidado innecesario. La conversación tiene un único contenedor de scroll; los paneles auxiliares se abren como hoja inferior (móvil) o panel lateral (escritorio).
- **[IA-25]** En escritorio, usa el espacio horizontal con criterio: p. ej. lista de chats persistente a un lado y conversación con ancho de lectura cómodo (≈ 65–80 caracteres por línea). En móvil, los chats se abren como panel/drawer.

## 8.5 Selector y catálogo de modelos

**Lección de intentos previos: el usuario rechazó soluciones que escondían los modelos tras un botón de ajustes o los compactaban en exceso.** Por tanto:

- **[IA-26]** El **catálogo completo de modelos permanece accesible con tarjetas grandes, claras y táctiles**, visible directamente en el estado «elegir modelo» (primer uso, sin modelo activo y vista de catálogo dedicada). Nunca queda oculto en un menú genérico de ajustes.
- **[IA-27]** Durante una conversación activa se permite mostrar el modelo activo como chip compacto en la zona de estado, **siempre** con acceso en **1 toque** al catálogo completo. Esto no se considera «ocultar», pero está prohibido eliminar el catálogo o dejarlo a 2 o más niveles de menú.
- **[IA-28]** Cada tarjeta de modelo debe mostrar con jerarquía clara: nombre, tipo/descripción breve en una línea, tamaño de descarga, requisitos o compatibilidad si el catálogo los provee, estado (no descargado / descargando / descargado / activo) y **una sola acción principal contextual** (Descargar / Activar / Usar / Reintentar). Los datos que no existan en el catálogo NO se inventan.
- **[IA-29]** El modelo activo se distingue con señal visual inequívoca (no solo color: icono + texto «Activo»).
- **[IA-30]** El orden del catálogo respeta el orden/lógica actual o mejora la recomendación (p. ej. destacar el más adecuado para el dispositivo) **solo** si los datos ya existen; no cambies la lógica del catálogo.
- **[IA-31]** Los nombres técnicos y ids de modelos no se modifican.

## 8.6 Tarjetas de descarga y activación

- **[IA-32]** Progreso con barra, porcentaje y tamaño descargado/total cuando el dato exista.
- **[IA-33]** Acciones por estado (descargar, pausar, reanudar, cancelar, eliminar, activar) **solo** las que ya existen en la lógica actual. Las destructivas (eliminar) con confirmación y estilo destructivo.
- **[IA-34]** Mensaje de error comprensible con acción de reintento y, cuando aplique, aviso de espacio/conexión.
- **[IA-35]** Aviso claro de tamaño y uso de datos antes de iniciar una descarga grande si la lógica actual ya lo contempla; si no, solo presentación de tamaño.
- **[IA-36]** La descarga en curso sigue visible si el usuario navega a otra parte de la pantalla de IA (indicador persistente en la zona de estado).

## 8.7 Preferencias de respuesta

Selector de estilo de respuesta, nivel de pensamiento y longitud:

- **[IA-37]** Presentar como **controles segmentados o chips** con etiqueta corta, no como listas largas de texto.
- **[IA-38]** Cada opción con una descripción de una línea disponible (visible o mediante detalle al seleccionar), sin párrafos largos.
- **[IA-39]** Acceso en ≤ 2 toques desde la conversación; los de uso frecuente pueden estar en la zona de acción.
- **[IA-40]** El valor actual es siempre visible o inferible de un vistazo (resumen en el compositor o en un chip).
- **[IA-41]** Conserva los valores, claves de almacenamiento y la manera en que el motor los lee.

## 8.8 Conversación y mensajes

- **[IA-42]** Diferenciación clara entre mensaje del usuario y de la IA (alineación, superficie y avatar), sin recargar de bordes.
- **[IA-43]** Renderizado matemático legible: expresiones en línea y en bloque con tipografía matemática, desplazamiento horizontal **contenido en el bloque** si la expresión es larga (nunca desborda la página).
- **[IA-44]** Respuestas con pasos: estructura visual clara (títulos, pasos numerados, resultado final destacado) respetando el contenido que genera el motor; no cambies el texto generado.
- **[IA-45]** Acciones por mensaje que ya existan (copiar, regenerar, etc.) como iconos con nombre accesible, discretas y consistentes.
- **[IA-46]** Bloques de código/fórmulas con scroll horizontal interno, fuente monoespaciada o matemática, y botón de copiar si ya existe.
- **[IA-47]** Indicador de generación sutil (no intrusivo) y desplazamiento automático inteligente: no arrastrar al usuario al final si está leyendo mensajes previos.
- **[IA-48]** Avatares y logotipos internos de IA se conservan como recursos; puedes reubicarlos y redimensionarlos sin deformarlos.

## 8.9 Compositor, editor matemático, teclado y cámara/OCR

- **[IA-49]** Compositor anclado al borde inferior, con campo que crece hasta un máximo razonable y luego hace scroll interno.
- **[IA-50]** Botón de envío como acción primaria inequívoca; estados deshabilitado, cargando y «detener» (si existe).
- **[IA-51]** Acciones secundarias del compositor (editor matemático, teclado matemático, cámara/OCR si existe, adjuntos si existen) agrupadas con iconos de nombre accesible, sin saturar la barra en 320 px.
- **[IA-52]** **Editor matemático visual:** conservar toda su funcionalidad. Presentarlo como panel/hoja que no tape el campo de entrada ni el botón de envío; debe poder cerrarse y insertarse el resultado en el compositor.
- **[IA-53]** **Teclado matemático:** teclas agrupadas por función (números/operadores, funciones, símbolos, navegación), con pestañas o secciones si hay muchas, tamaño táctil ≥ 44×44 px, sin scroll anidado innecesario y sin eliminar ninguna tecla.
- **[IA-54]** Con el teclado del sistema abierto en móvil, el compositor y la última respuesta siguen visibles.
- **[IA-55]** Cámara/OCR: solo cambia la presentación de sus controles; la lógica queda intacta.

## 8.10 Chats guardados e historial

- **[IA-56]** Lista de chats con título, fecha o última actividad y chat activo resaltado.
- **[IA-57]** Acciones existentes (abrir, renombrar, eliminar, nuevo chat, etc.) con iconos accesibles; eliminar con confirmación y estilo destructivo.
- **[IA-58]** Estado vacío diseñado con indicación de qué hacer.
- **[IA-59]** Escritorio: panel lateral persistente o colapsable. Móvil: drawer/hoja con cierre evidente y retorno a la conversación.
- **[IA-60]** No cambies la estructura de datos ni las claves de los chats guardados.

## 8.11 Bienvenida y estado vacío

- **[IA-61]** Tarjetas de bienvenida/sugerencias con jerarquía: saludo breve, estado del motor, 3–4 sugerencias de uso (las existentes o equivalentes en texto), y acceso al catálogo si no hay modelo.
- **[IA-62]** Las sugerencias envían el mismo tipo de consulta que antes (misma lógica).
- **[IA-63]** Nada de relleno decorativo: cada elemento ayuda a actuar.

## 8.12 Botón flotante (FAB) de acceso rápido a MateTic AI

- **[FAB-01]** Debe estar en la **esquina inferior derecha** en **todos** los tamaños de pantalla y orientaciones.
- **[FAB-02]** **No cambies su apariencia**: icono, forma, tamaño, color, sombra, animación y comportamiento permanecen idénticos.
- **[FAB-03]** Respeta áreas seguras: `bottom/right` con `env(safe-area-inset-*)`.
- **[FAB-04]** No tapa contenido, navegación, teclado, avisos ni controles. Resuelve conflictos reorganizando el flujo, no solo con `z-index`.
- **[FAB-05]** No lo confundas con el avatar del chat ni con el acceso del menú lateral.
- **[FAB-06]** Verificación: comparación de píxeles del recorte del FAB `before` vs `after` (diferencia ≤ 0.5 % de píxeles) y comprobación de `getBoundingClientRect` en la mitad inferior derecha del viewport, en los 14 viewports.
- **[FAB-07]** Conserva su comportamiento actual de visibilidad (p. ej. si ya se oculta dentro de la propia pantalla de IA, se mantiene así).

## 8.13 Prohibiciones específicas de MateTic AI

- NO elimines modelos, ajustes, teclas, acciones ni estados.
- NO sustituyas el catálogo por un único botón de ajustes.
- NO ocultes las opciones de modelos tras 2 o más niveles de menú.
- NO modifiques el motor, la base de conocimiento, los ids de modelos ni la lógica de descarga.
- NO cambies claves de almacenamiento ni la estructura de datos de chats y preferencias.
- NO añadas funciones nuevas que exijan cambios en el motor.
- NO inventes datos (tamaños, velocidades, compatibilidades, fechas) que el sistema no provea.
- NO uses el rediseño de IA como excusa para alterar estilos de otros módulos ni viceversa: aísla con un ámbito de selectores (por ejemplo, un contenedor raíz de IA) y revisa los tokens compartidos.

## 8.14 Responsive específico de IA

- Los 14 viewports de la sección 15.1, vertical y horizontal en móvil/tablet.
- En 320 × 568 todo es alcanzable: compositor, envío, selector de modelo y chats.
- En horizontal con altura reducida (≈ 360 px) el compositor y al menos 1 mensaje son visibles con el teclado abierto.
- Escritorio: ancho máximo de lectura y panel lateral funcional.

## 8.15 Pruebas funcionales obligatorias de MateTic AI

Ejecuta en navegador real con perfil aislado y registra resultado (HECHO-VERIFICADO / FALLIDO) de cada una:

1. **[IA-T01]** Abrir IA desde el menú y desde el FAB.
2. **[IA-T02]** Enviar una consulta con el motor instantáneo y recibir respuesta.
3. **[IA-T03]** Cambiar de modelo desde el catálogo (activar un modelo ya disponible).
4. **[IA-T04]** Iniciar una descarga, observar progreso y cancelar/pausar si la función existe (si la red lo impide, `NO VERIFICADO` con motivo).
5. **[IA-T05]** Cambiar estilo de respuesta, nivel de pensamiento y longitud, y comprobar que persisten tras recargar.
6. **[IA-T06]** Insertar una expresión con el editor matemático y enviarla.
7. **[IA-T07]** Usar cada grupo del teclado matemático y comprobar la inserción.
8. **[IA-T08]** Crear, abrir, renombrar y eliminar un chat guardado (según funciones existentes) y comprobar persistencia tras recargar.
9. **[IA-T09]** Respuesta larga con matemáticas largas: sin desbordar la página.
10. **[IA-T10]** Modo offline: comportamiento y mensaje correctos.
11. **[IA-T11]** Teclado del sistema abierto en móvil emulado: compositor visible.
12. **[IA-T12]** Contract snapshot de IA: ningún ID/`data-*`/clave de almacenamiento perdido (sección 18).
13. **[IA-T13]** Cámara/OCR: los controles se muestran y siguen activando su flujo (si el hardware impide la prueba completa, `NO VERIFICADO`).

## 8.16 Criterios de aceptación de MateTic AI (todos obligatorios)

- [ ] Diferencia estructural clara antes/después en todos los estados de 8.3 (umbrales de la sección 20).
- [ ] Matriz de migración completa y sin elementos perdidos.
- [ ] Catálogo con tarjetas grandes accesible según 8.5.
- [ ] Motor, modelos, descargas y datos sin cambios (diff de archivos de motor vacío; ver 18.3).
- [ ] FAB abajo a la derecha con apariencia intacta.
- [ ] Sin solapamientos ni desbordamientos en los 14 viewports.
- [ ] Pruebas IA-T01 a IA-T13 registradas.

---

# 9. PANTALLA PRINCIPAL Y NAVEGACIÓN (PRIORIDAD P1)

Revisa y rediseña estructuralmente: cabecera, identidad, navegación principal, menú lateral, accesos a herramientas, categorías, tarjetas de módulos, jerarquía de acciones, mensajes informativos, bloques de donación, espaciado, pie de página y estados vacíos.

- **[NAV-01]** Un estudiante debe entender en segundos: dónde está, qué puede hacer, cuál es la acción principal, dónde están las demás herramientas y cómo volver o cambiar de sección.
- **[NAV-02]** La pantalla de inicio **agrupa** las herramientas por criterio lógico (por ejemplo: Aprender, Practicar, Herramientas, Asistente IA) con una jerarquía visible; no muestra todos los accesos con el mismo peso.
- **[NAV-03]** Presenta una **acción principal** en inicio (p. ej. continuar donde quedó / práctica del día) y un acceso destacado a MateTic AI.
- **[NAV-04]** Escritorio: navegación lateral persistente o equivalente que aproveche el ancho sin dispersar controles.
- **[NAV-05]** Tablet: navegación adaptada que no compita con el contenido (rail compacto o menú colapsable).
- **[NAV-06]** Móvil: cabecera baja (≤ 56 px de altura efectiva), navegación inferior o menú accesible con pulgar; menús que no ocupan toda la pantalla sin necesidad.
- **[NAV-07]** El menú lateral abierto/cerrado funciona con orientación vertical y horizontal, con cierre evidente, foco gestionado y tecla Escape en escritorio.
- **[NAV-08]** Indicador claro de la sección activa en toda navegación.
- **[NAV-09]** No ocultes herramientas importantes para aparentar minimalismo; todas las herramientas existentes son alcanzables.
- **[NAV-10]** Integración del logo según la sección 7.
- **[NAV-11]** Tarjetas de módulos: icono, título, descripción de una línea y estado/progreso cuando existan datos; evita descripciones largas.
- **[NAV-12]** Pie de página y bloque de donación (Ko-fi) integrados en el flujo sin competir con acciones principales (ver sección 16).

---

# 10. SISTEMA UNIFICADO DE BOTONES Y CONTROLES (PRIORIDAD P1)

## 10.1 Inventario obligatorio

- **[BTN-01]** Enumera **todos** los botones y controles interactivos de **toda** la aplicación, **incluida la interfaz de MateTic AI** (que ahora entra en alcance), en la tabla 21.2. Genera la lista con búsqueda en el código (`button`, `[role=button]`, `a.btn`, `input[type=button|submit]`, `select`, tabs, chips, toggles) y verificación en navegador. «Se revisaron todos» sin lista es FALLO.

## 10.2 Variantes obligatorias

- **[BTN-02]** Primario, secundario, terciario/ghost, destructivo, icon-button, acción contextual, control segmentado, chip/pestaña, estado de carga y estado deshabilitado.

## 10.3 Requisitos

- **[BTN-03]** Alturas, padding, radios, tipografía e iconografía unificados mediante tokens.
- **[BTN-04]** Diferencia clara de jerarquía: en una vista hay **una** acción primaria dominante; las demás son secundarias o terciarias. Prohibido que todos los botones tengan el mismo color y peso.
- **[BTN-05]** Sin botones gigantes que consuman espacio ni controles diminutos.
- **[BTN-06]** Área táctil mínima **44 × 44 px** (puede lograrse con padding invisible).
- **[BTN-07]** Estados `hover`, `focus-visible` (anillo visible con contraste ≥ 3:1), `active`, `disabled` y `loading` cuando corresponda.
- **[BTN-08]** Todo botón de solo icono tiene `aria-label` o texto accesible.
- **[BTN-09]** Etiquetas nunca cortadas ni descentradas, incluso en 320 px y con zoom del 200 %.
- **[BTN-10]** No alteres el comportamiento funcional de ningún botón.

---

# 11. CALCULADORA (PRIORIDAD P1)

La calculadora actual abruma en celular. No basta con encoger botones: rediseña su estructura y organización.

## 11.1 Distribución

- **[CAL-01]** Prioridad visual a la expresión y al resultado (pantalla de expresión con scroll horizontal interno para expresiones largas y resultado grande separado).
- **[CAL-02]** Zona de operación claramente separada del teclado.
- **[CAL-03]** Teclas agrupadas por función: **teclado base** (dígitos, operadores, paréntesis, borrar/limpiar, igual) siempre visible; **funciones científicas/avanzadas** en una zona secundaria (pestañas, hoja inferior o panel desplegable), **sin eliminar ninguna operación existente**.
- **[CAL-04]** Las operaciones más frecuentes quedan accesibles sin abrir la zona secundaria.
- **[CAL-05]** Evita cuadrículas interminables y scroll anidado innecesario.
- **[CAL-06]** Teclas cómodas (≥ 44 × 44 px efectivos) sin que todo el teclado exceda ~55 % de la altura en móvil.
- **[CAL-07]** El teclado del sistema nunca tapa la zona de operación.
- **[CAL-08]** Historial y memoria accesibles con acceso evidente, sin tapar la operación activa.
- **[CAL-09]** Tablet y escritorio: calculadora proporcionada, aprovechando el ancho (p. ej. científico visible junto al teclado base).
- **[CAL-10]** La organización debe ser evidente para alguien que nunca ha visto la interfaz.

## 11.2 Integridad funcional

No modifiques el motor de cálculo. Pruebas obligatorias (registrar resultado de cada una): **[CAL-T01]** números, **[CAL-T02]** operadores, **[CAL-T03]** decimales, **[CAL-T04]** paréntesis, **[CAL-T05]** borrar, **[CAL-T06]** limpiar, **[CAL-T07]** historial, **[CAL-T08]** funciones científicas (una por cada tecla existente), **[CAL-T09]** memoria, **[CAL-T10]** expresiones largas, **[CAL-T11]** entradas inválidas, **[CAL-T12]** encadenamiento, **[CAL-T13]** precedencia.

---

# 12. PRÁCTICA DIARIA (PRIORIDAD P1)

No te limites a cambiar colores de tarjetas. Rediseña el flujo.

## 12.1 Jerarquía de pantalla

- **[PRA-01]** Debe ser identificable de inmediato: objetivo del día, progreso, actividad actual, pregunta/ejercicio, acción para responder, retroalimentación, siguiente paso y cierre.
- **[PRA-02]** Pantalla de inicio de práctica con una sola acción primaria («Comenzar»/«Continuar») y resumen mínimo del día.
- **[PRA-03]** Durante la práctica: una pregunta a la vez, barra de progreso clara, controles de respuesta cómodos y salida segura a mitad de sesión.
- **[PRA-04]** Feedback correcto/incorrecto con explicación ordenada y botón claro de siguiente.
- **[PRA-05]** Cierre de sesión con resumen (aciertos, progreso) y acciones claras (repetir errores si la lógica existente lo permite, volver al inicio).
- **[PRA-06]** Diferencia visual entre actividad pendiente, en curso y completada.
- **[PRA-07]** Rachas, XP y recompensas como información **secundaria**; evita contadores que compitan entre sí.
- **[PRA-08]** Motivadora sin llenar la pantalla de insignias, animaciones y colores.

## 12.2 Persistencia

- **[PRA-09]** Conserva progreso, rachas, puntuaciones y datos existentes sin reiniciar ni cambiar reglas de puntuación.

## 12.3 Pruebas obligatorias

**[PRA-T01]** inicio, **[PRA-T02]** pregunta, **[PRA-T03]** respuesta correcta, **[PRA-T04]** respuesta incorrecta, **[PRA-T05]** explicación, **[PRA-T06]** avance, **[PRA-T07]** finalización, **[PRA-T08]** salida a mitad de sesión, **[PRA-T09]** reanudación, **[PRA-T10]** persistencia tras recargar.

---

# 13. MAPA CONCEPTUAL (PRIORIDAD P1)

## 13.1 Problemas a eliminar

Nodos amontonados, conectores confusos, textos diminutos, colores sin significado, demasiados elementos compitiendo, necesidad de alejar demasiado el zoom, controles que tapan el mapa e información fuera de pantalla.

## 13.2 Nueva experiencia

- **[MAP-01]** Jerarquía visible: tema central, conceptos principales y secundarios con tamaños de nodo coherentes.
- **[MAP-02]** Separación suficiente entre nodos; conectores legibles; texto mínimo ≥ 12 px efectivos sin necesidad de zoom en el encuadre inicial.
- **[MAP-03]** Colores semánticos moderados con **leyenda** cuando existan.
- **[MAP-04]** Controles de zoom, centrar y restablecer fáciles de localizar y que **no tapan** el mapa (barra propia, esquina con margen o fuera del lienzo).
- **[MAP-05]** Panel de detalle al seleccionar un concepto (explicación y relaciones), como panel lateral en escritorio y hoja inferior en móvil, **sincronizado** con la selección en el mapa.
- **[MAP-06]** Móvil: navegación por niveles que **complementa** (no sustituye) la vista gráfica.
- **[MAP-07]** Encuadre inicial que muestra el conjunto relevante sin ajustes manuales; gestos de pellizco y arrastre fluidos.
- **[MAP-08]** No reemplazar el mapa por una lista.

## 13.3 Pruebas

**[MAP-T01]** mapa pequeño, **[MAP-T02]** mapa grande, **[MAP-T03]** etiquetas largas, **[MAP-T04]** muchos nodos, **[MAP-T05]** zoom, **[MAP-T06]** desplazamiento, **[MAP-T07]** centrado, **[MAP-T08]** selección y panel de detalle, **[MAP-T09]** rotación, **[MAP-T10]** pantallas estrechas (320 px).

---

# 14. RESTO DE LA APLICACIÓN (PRIORIDAD P2)

- **[MOD-00]** Inspecciona el repositorio y rediseña **todas** las secciones activas, no solo las que aparecen en esta lista orientativa: Inicio, menús y navegación, materias y categorías, lecciones, teoría, ejercicios, formularios, límites, derivadas, integrales, factorización, racionalización, gráficas, solucionadores, editor de expresiones, herramientas matemáticas, diagnósticos, rutas de aprendizaje, ajustes, historiales, paneles informativos, impresión, PWA y vistas relacionadas.
- **[MOD-01]** Cada módulo recibe una **composición apropiada a su propósito**: no fuerces una plantilla única.
- **[MOD-02]** Para cada módulo, registra en la tabla 21.1 al menos **3 cambios estructurales** (no de color) y la captura antes/después.
- **[MOD-03]** Contenido matemático con espacio suficiente; lecciones con jerarquía de lectura clara (título, objetivo, explicación, ejemplo, práctica).
- **[MOD-04]** Gráficas y solucionadores: controles agrupados, resultado destacado, sin tapar el lienzo.
- **[MOD-05]** Impresión: revisa los estilos `@media print` sin romperlos.
- **[MOD-06]** Ajustes: agrupa por categorías con encabezados claros y controles consistentes con el sistema de botones.

---

# 15. AUDITORÍA RESPONSIVE EXHAUSTIVA

## 15.1 Viewports obligatorios (los 14)

| # | Categoría | Viewport |
|---|---|---:|
| 1 | Móvil pequeño | 320 × 568 |
| 2 | Móvil pequeño | 360 × 640 |
| 3 | Móvil | 375 × 667 |
| 4 | Móvil | 390 × 844 |
| 5 | Móvil | 412 × 915 |
| 6 | Móvil grande | 430 × 932 |
| 7 | Intermedia | 600 × 960 |
| 8 | Tablet | 768 × 1024 |
| 9 | Tablet | 820 × 1180 |
| 10 | Escritorio compacto | 1024 × 768 |
| 11 | Laptop | 1280 × 800 |
| 12 | Laptop | 1366 × 768 |
| 13 | Escritorio | 1440 × 900 |
| 14 | Escritorio amplio | 1920 × 1080 |

Adicionalmente: móvil y tablet en **horizontal**, zoom del navegador al 150 % y 200 %, y alturas reducidas (≈ 360 px).

## 15.2 Qué se inspecciona en cada combinación

Cabecera, menú lateral abierto/cerrado, navegación, contenido, tarjetas, botones, formularios, modales, paneles, **MateTic AI (todos sus estados)**, calculadora, práctica, mapa, lecciones, ejercicios, gráficas, editor matemático, avisos, donación, FAB, pie de página, barras fijas y áreas seguras. Todo en **claro y oscuro**.

## 15.3 Criterios de aprobación

- **[RES-01]** Cero scroll horizontal accidental a nivel de página.
- **[RES-02]** Cero botones fuera de pantalla o cortados.
- **[RES-03]** Cero textos esenciales superpuestos.
- **[RES-04]** Cero colisiones entre FAB y otros elementos.
- **[RES-05]** Cero modales imposibles de cerrar o recorrer.
- **[RES-06]** Ninguna acción importante inaccesible.
- **[RES-07]** Texto no reducido hasta ser ilegible (cuerpo ≥ 14 px, auxiliar ≥ 12 px).
- **[RES-08]** Los desbordamientos no se resuelven ocultando herramientas.
- **[RES-09]** El contenido se **reorganiza** según el espacio, no solo se escala.

Entrega la matriz 21.3 con **APROBADO / FALLIDO / NO VERIFICADO** por vista y viewport. Los resultados de `layout-report.json` (sección 5.1) respaldan la matriz.

---

# 16. SOLAPAMIENTOS Y ELEMENTOS FLOTANTES

- **[FLT-01]** FAB de IA en la esquina inferior derecha (sección 8.12).
- **[FLT-02]** Revisa `position`, `z-index`, márgenes, offsets, safe areas y contenedores.
- **[FLT-03]** Ko-fi no puede tapar controles ni al FAB: reubica el bloque dentro del flujo o en posición secundaria si no hay espacio.
- **[FLT-04]** No resuelvas conflictos solo con `z-index`.
- **[FLT-05]** En pantallas estrechas el mensaje de donación no compite con acciones principales.
- **[FLT-06]** Prueba scroll, zoom, orientación y distintas alturas.
- **[FLT-07]** Ambos elementos (FAB y donación) permanecen visibles y utilizables.

---

# 17. OPTIMIZACIÓN INTEGRAL

Inspecciona y corrige cuando proceda: carga inicial, recursos estáticos, CSS duplicado o sin uso, JavaScript innecesario, operaciones costosas en el hilo principal, eventos duplicados, listeners sin limpiar, renderizados innecesarios, imágenes y fuentes (formato y tamaño), carga diferida, Service Worker, precaché y funcionamiento offline.

- **[OPT-01]** Mide **antes y después** con el mismo procedimiento (p. ej. peso transferido, número de peticiones, tiempo de carga, LCP/CLS si hay herramienta) y guarda las salidas reales en `docs/v5/perf/`. Sin medición, escribe `NO VERIFICADO`.
- **[OPT-02]** Elimina CSS muerto solo si demuestras que no se usa (búsqueda de selectores + captura de que no hay regresión).
- **[OPT-03]** Animaciones solo con `transform`/`opacity` y respetando `prefers-reduced-motion`.
- **[OPT-04]** El rediseño no debe aumentar significativamente el peso de la carga inicial; justifica cualquier aumento.
- **[OPT-05]** Si añades archivos nuevos necesarios para la app offline, inclúyelos en el precaché **sin cambiar la lógica** del Service Worker, y verifica funcionamiento offline.
- **[OPT-06]** Sin dependencias pesadas, servicios externos ni telemetría.

---

# 18. INTEGRIDAD FUNCIONAL Y DATOS

## 18.1 No modificar sin justificación demostrada

Algoritmos matemáticos, fórmulas, respuestas educativas, validaciones, reglas de puntuación, progreso, XP, rachas, preferencias, historiales, chats, descargas, modelos locales, cámara y OCR, impresión, PWA, APK, offline, actualizaciones.

## 18.2 Contratos

- **[INT-01]** Conserva IDs, clases usadas por JS, atributos `data-*`, eventos y claves de almacenamiento.
- **[INT-02]** Ejecuta el contract snapshot **después** del trabajo (`contracts-after.json`) y genera `docs/v5/contracts-diff.md` con lo añadido, lo quitado y lo cambiado. **Todo elemento quitado o renombrado debe tener justificación escrita y todas sus referencias actualizadas**, comprobadas con búsqueda y con prueba en navegador.
- **[INT-03]** No borres datos locales durante las pruebas: usa un perfil de navegador aislado.

## 18.3 Verificación de zona congelada

- **[INT-04]** Ejecuta `git diff --stat` y `git diff` restringido a los archivos de motor, base de conocimiento, catálogo/lógica de modelos, descarga, OCR, Service Worker y reglas de puntuación (identificados en la Etapa A). El diff debe estar **vacío** salvo cambios mínimos de precaché o adaptación documentada. Guarda el resultado en `docs/v5/frozen-zone-diff.txt`.
- **[INT-05]** Si un archivo mezcla motor y presentación, limita tus cambios a las líneas de presentación y documenta el rango de líneas tocadas.

---

# 19. PROCESO OBLIGATORIO POR ETAPAS Y GATES

Cada etapa termina en un **gate**. No puedes iniciar la etapa siguiente hasta que el gate anterior cumpla su salida **con evidencia**. Registra el avance de cada gate en `docs/v5/PROGRESS_V5.md`.

| Gate | Etapa | Salida obligatoria (todas) |
|---|---|---|
| **G0** | Preflight y diagnóstico (sección 4) | Archivos de línea base, snapshot de contratos, inventarios, discrepancias, PROGRESS creado |
| **G1** | Línea base visual (sección 5) | Arnés reproducible, capturas `before` completas, `layout-report.json` before |
| **G2** | Sistema de diseño (sección 6) | Tokens implementados y usados, `design-system.md`, modo oscuro propio, consola sin errores |
| **G3** | **MateTic AI (sección 8)** | Declaración de rediseño de IA, matriz de migración completa, estados 8.3 implementados, IA-T01 a IA-T13 registradas, FAB verificado, diff de zona congelada vacío |
| **G4** | Navegación, inicio y botones (secciones 9–10) | Inventario de botones completo (21.2), navegación en los 3 factores de forma, logo integrado |
| **G5** | Calculadora, Práctica Diaria, Mapa (secciones 11–13) | Todas las pruebas CAL-T, PRA-T y MAP-T registradas |
| **G6** | Resto de módulos (sección 14) | Cada módulo de 21.1 con ≥ 3 cambios estructurales y captura after |
| **G7** | Verificación global (secciones 15–18, 20) | Capturas `after` de los 14 viewports, matriz responsive, umbrales de la sección 20 cumplidos, contract diff, diff de zona congelada, pruebas automatizadas, mediciones de rendimiento |
| **G8** | Entrega (sección 23) | Informe final, checklist 100 % con estado y evidencia, auto-auditoría (sección 25) |

## 19.1 Regla de «Declaración de rediseño» previa

Antes de codificar cada pantalla P0/P1 (y cada módulo P2), escribe en `docs/v5/design-decisions.md` una entrada con:

1. Qué había (descripción estructural, con referencia a la captura `before`).
2. Problemas de uso detectados.
3. **Mínimo 5 cambios estructurales** previstos, de los cuales al menos **1 de composición/distribución** y **1 de jerarquía de información** (no cuentan color, sombra, borde, radio ni tipografía).
4. Cómo se verificará.

Después de implementar, completa cada entrada con lo que realmente se hizo. Si no se cumplen los 5 cambios, la pantalla vuelve a trabajo.

## 19.2 Regla de bucle de corrección

Si cualquier prueba, captura o umbral falla: corrige y **vuelve a ejecutar la verificación completa de esa pantalla y de las dependientes**. Repite hasta pasar. No avances con fallos abiertos; si un fallo es realmente irresoluble, márcalo `BLOQUEADO` con causa y 2 intentos documentados.

---

# 20. VERIFICACIÓN ANTI-SUPERFICIALIDAD (UMBRALES MEDIBLES)

Las pruebas automatizadas funcionales no sustituyen la evaluación visual, y la evaluación visual no es solo opinión.

## 20.1 Comparador

- **[VIS-01]** Crea `tools/v5/compare.mjs` que, para cada par `before/after` con el mismo nombre de captura, calcule el porcentaje de píxeles distintos (p. ej. con `pixelmatch`, umbral por canal razonable) y lo guarde en `docs/v5/screenshots/diff-report.json`. Deshabilita animaciones y congela datos dinámicos (fechas, aleatorios) en el arnés para que la diferencia sea atribuible al diseño.
- **[VIS-02]** Complementa con un reporte de **diferencia estructural**: para los contenedores principales de cada pantalla (cabecera, navegación, contenido, paneles, barra de acción), compara posición y tamaño `before/after` e indica cuántos cambiaron más de 16 px.

## 20.2 Umbrales mínimos (para móvil 390 × 844 y escritorio 1440 × 900, tema claro)

| Prioridad | Diferencia de píxeles mínima | Contenedores principales con cambio > 16 px |
|---|---:|---:|
| P0 (MateTic AI, inicio) | ≥ 30 % | ≥ 4 |
| P1 (calculadora, práctica, mapa, navegación) | ≥ 25 % | ≥ 3 |
| P2 (resto de módulos) | ≥ 15 % | ≥ 2 |

- **[VIS-03]** Una pantalla que no alcance los umbrales **no está rediseñada**: vuelve a trabajarla (regla 19.2).
- **[VIS-04]** Los umbrales son un mínimo, **no una prueba de calidad**. Además, para cada par `before/after` de pantallas P0/P1 redacta un veredicto de 3 líneas en el informe: qué mejoró en jerarquía, qué mejoró en densidad y qué mejoró en legibilidad. Un veredicto genérico se considera inválido.
- **[VIS-05] Excepción del FAB:** el recorte del botón flotante debe tener diferencia ≤ 0.5 %.
- **[VIS-06]** Elementos de marca que deben conservarse sin deformar (logo, avatares) se verifican visualmente en E2.

## 20.3 Criterio de cambio perceptible

Una sección **no** se considera rediseñada si: conserva casi la misma distribución, mantiene la misma densidad de elementos, los controles conservan proporciones y jerarquías, solo cambian colores/sombras/bordes, el usuario debe seguir los mismos recorridos confusos, o los problemas originales siguen visibles.

---

# 21. INVENTARIOS Y MATRICES OBLIGATORIAS

## 21.1 Inventario de módulos

| Módulo | Archivos reales | Estado inicial | Cambios estructurales realizados (≥3) | Pruebas | Captura before | Captura after | Resultado |
|---|---|---|---|---|---|---|---|

## 21.2 Inventario de botones y controles (incluye MateTic AI)

| Selector / ID | Módulo | Función | Variante | Móvil | Tablet | Escritorio | Área táctil ≥ 44 px | Nombre accesible | Resultado |
|---|---|---|---|---|---|---|---|---|---|

## 21.3 Matriz responsive

| Vista | Viewport | Claro | Oscuro | Vertical | Horizontal | Desbordamientos | Resultado |
|---|---:|---|---|---|---|---|---|

## 21.4 Matriz de migración de MateTic AI

Ver 8.2 (`docs/v5/ai-migration-matrix.md`). Debe estar completa y reflejada en el informe.

## 21.5 Matriz de contratos

Resumen de `contracts-diff.md`: elementos conservados, añadidos, quitados (con justificación) y renombrados (con referencias actualizadas).

## 21.6 Matriz del FAB

| Viewport | Posición (`getBoundingClientRect`) | En mitad inferior derecha | Diferencia de píxeles | Solapamientos | Resultado |
|---|---|---|---|---|---|

---

# 22. CONDICIONES DE ACEPTACIÓN FINAL

El trabajo solo está terminado si **todos** los puntos se cumplen con evidencia:

- [ ] Transformación visual sustancial y perceptible en toda la aplicación (umbrales de sección 20 cumplidos).
- [ ] **MateTic AI rediseñada estructuralmente**, con todos los estados de 8.3, matriz de migración sin pérdidas y pruebas IA-T01 a IA-T13 registradas.
- [ ] Catálogo de modelos con tarjetas grandes accesible según 8.5 (nunca oculto tras ajustes genéricos).
- [ ] **Motor, base de conocimiento, modelos, descargas, claves y datos de IA sin cambios** (`frozen-zone-diff.txt`).
- [ ] FAB de IA en la esquina inferior derecha, con apariencia y comportamiento intactos, en los 14 viewports.
- [ ] Pantalla principal con jerarquía y distribución renovadas; navegación más clara y coherente en móvil, tablet y escritorio.
- [ ] Nuevo logo integrado correctamente (o `BLOQUEADO` documentado si falta el recurso).
- [ ] Sistema de botones unificado; inventario completo de botones y controles (incluida IA) sin etiquetas cortadas ni controles < 44 px.
- [ ] Calculadora con experiencia móvil claramente mejorada y pruebas CAL-T completas.
- [ ] Práctica Diaria más clara y fácil de completar, con pruebas PRA-T completas y persistencia comprobada.
- [ ] Mapa Conceptual más legible y explorable, con pruebas MAP-T completas.
- [ ] Todos los módulos activos rediseñados y revisados (tabla 21.1 completa).
- [ ] Cero scroll horizontal, controles cortados o elementos superpuestos en los viewports probados.
- [ ] Ko-fi no tapa controles ni al FAB.
- [ ] Contract diff sin pérdidas injustificadas; progreso, datos y preferencias conservados.
- [ ] Pruebas automatizadas existentes pasan o sus fallos están documentados con causa; pruebas nuevas añadidas para contratos y capturas.
- [ ] Pruebas manuales ejecutadas con resultados verificables.
- [ ] Capturas reales antes/después como archivos accesibles.
- [ ] Rendimiento medido con el mismo procedimiento antes/después, sin inventar métricas.
- [ ] Checklist `docs/v5/CHECKLIST_V5.md` con **todos** los IDs en estado válido y con evidencia.
- [ ] Auto-auditoría de la sección 25 completada.

Un solo punto importante fallido debe quedar reportado como pendiente. No conviertas «no verificado» en «aprobado».

---

# 23. ENTREGA FINAL OBLIGATORIA

Crea `INFORME_REDISENO_MASIVO_MATETIC_v5.md` en la raíz del proyecto con:

1. Resumen de la transformación (por módulo, en términos estructurales).
2. Diagnóstico del estado anterior.
3. Tabla de discrepancias entre informes previos y estado real.
4. Cambios estructurales por módulo, incluido **MateTic AI** (con la matriz de migración).
5. Capturas reales antes/después con veredicto de 3 líneas para P0/P1 y resultados de `diff-report.json`.
6. Inventario de botones y controles.
7. Matriz responsive de los 14 viewports (+ horizontal, zoom, alturas reducidas).
8. Resultados de calculadora, Práctica Diaria y Mapa Conceptual.
9. Resultados de MateTic AI: estados, pruebas IA-T01–IA-T13 y matriz de contratos.
10. Confirmación de zona congelada intacta (`frozen-zone-diff.txt`).
11. Matriz del FAB (21.6).
12. Resultados funcionales y de pruebas automatizadas (comando + salida real).
13. Optimizaciones y métricas reales antes/después.
14. Archivos modificados, creados y eliminados (con razón), separando mis cambios de los previos del usuario.
15. Problemas pendientes.
16. Pruebas no verificadas y motivo.
17. Riesgos antes de publicar.
18. Decisiones de diseño tomadas y alternativas descartadas.

**Estructura de archivos de entrega (todos dentro del repositorio):**

```
docs/v5/
  PROGRESS_V5.md
  CHECKLIST_V5.md
  design-system.md
  design-decisions.md
  ai-migration-matrix.md
  contracts-diff.md
  frozen-zone-diff.txt
  baseline/            (git-status, tests-before, contracts-before.json, patch de cambios previos)
  perf/                (mediciones before/after)
  screenshots/
    before/  after/    (PNG con nombre determinista + layout-report.json)
    diff-report.json
tools/v5/              (capture.mjs, compare.mjs, contracts.mjs)
INFORME_REDISENO_MASIVO_MATETIC_v5.md
```

Las capturas deben ser archivos reales y accesibles con rutas relativas al repositorio. No inventes resultados, capturas, métricas ni pruebas.

---

# 24. REGLAS DE SEGURIDAD DEL REPOSITORIO Y PUBLICACIÓN

- Trabaja sobre la aplicación existente; no crees una aplicación sustituta ni migres de framework.
- No elimines funcionalidades.
- No sobrescribas cambios del usuario; conserva sus modificaciones sin commit y distínguelas de las tuyas.
- No borres archivos sin demostrar que están obsoletos.
- No cambies claves de almacenamiento.
- **No hagas commit. No hagas push. No publiques en GitHub Pages.**
- No generes ni instales APK automáticamente.
- No ejecutes acciones destructivas (`reset --hard`, `clean -fd`, `checkout -- .`, borrados masivos).
- Las herramientas de verificación (`tools/v5/*`) y la documentación (`docs/v5/*`) son aditivas; cualquier dependencia de desarrollo nueva se declara en el informe.
- Deja los cambios listos para que el usuario los revise.

---

# 25. INSTRUCCIÓN FINAL Y AUTO-AUDITORÍA

No respondas con un plan. Inspecciona, implementa, prueba y demuestra con capturas reales que el trabajo se realizó.

## 25.1 Protocolo de auto-auditoría (obligatorio antes de cerrar)

Antes de dar por terminado, ejecuta este protocolo y registra el resultado en el informe:

1. Extrae **todos** los IDs de este documento (copia el prompt a `docs/v5/PROMPT_V5.md` y ejecuta `rg -o "\[[A-Z]+(-T)?-?[0-9]+\]" docs/v5/PROMPT_V5.md | sort -u`). Verifica que **cada ID tiene fila** en `CHECKLIST_V5.md` con estado válido (sección 0.4) y evidencia.
2. Recorre las secciones 3 a 18 una por una y escribe, por sección, una línea: «Cumplida con evidencia X» o «Pendiente por Y».
3. Responde sí/no con evidencia a estas preguntas:
   - ¿Abrir MateTic hoy produce una diferencia visual evidente respecto a la captura `before` en inicio, IA, calculadora, práctica y mapa?
   - ¿Existe alguna función, tecla, modelo, ajuste, acción o estado que antes existía y ahora no?
   - ¿El diff de la zona congelada está vacío (o limitado a lo documentado)?
   - ¿El FAB está abajo a la derecha en los 14 viewports y se ve igual?
   - ¿Hay `TODO`, `FIXME`, `console.log` de depuración, código muerto o estilos a medias que yo introduje? (`rg` lo demuestra)
   - ¿Hay errores o advertencias nuevas en la consola del navegador en cada módulo?
   - ¿Hay algún texto/botón cortado, superpuesto o inalcanzable en 320 × 568?
   - ¿Todo lo que afirmo en el informe tiene un archivo de evidencia que existe?
   - ¿Hay algún IA-/CAL-/PRA-/MAP- ID marcado `HECHO-VERIFICADO` sin captura o prueba?
4. Si **cualquier** respuesta revela un fallo: corrígelo y repite el protocolo desde el paso 1. Solo cierras cuando el protocolo pasa completo, o declaras `INCOMPLETO` con la lista exacta de pendientes.

## 25.2 Formato del mensaje final al usuario

Tu mensaje final debe contener, en este orden y de forma breve:

1. **Estado global:** `COMPLETO` o `INCOMPLETO` (con motivo).
2. Tabla de gates G0–G8 con estado.
3. Conteo de IDs: total / HECHO-VERIFICADO / PARCIAL / NO HECHO / NO VERIFICADO / BLOQUEADO.
4. Los 5 cambios visuales más notables por área (IA, inicio/navegación, calculadora, práctica, mapa).
5. Confirmaciones: zona congelada intacta, FAB abajo a la derecha, contratos conservados (cada una con el nombre del archivo de evidencia).
6. Pendientes, no verificados y riesgos antes de publicar.
7. Ruta del informe y de las capturas.

**La meta:** que el usuario abra MateTic y note una renovación visual real en toda la aplicación, con MateTic AI claramente más moderna, ordenada y fácil de usar, una experiencia móvil mucho mejor y herramientas más fáciles de utilizar, sin haber perdido una sola función ni un solo dato.

Recuerda las tres condiciones más importantes:

1. **Rediseño masivo y estructural** de toda la aplicación, con **MateTic AI como prioridad máxima**.
2. **Zona congelada intacta:** motor, base de conocimiento, modelos, descargas, datos y contratos.
3. **FAB de IA abajo a la derecha, con su apariencia y comportamiento exactos.**

Primero inspecciona. Después implementa. Luego prueba. Finalmente demuestra con evidencia real.
