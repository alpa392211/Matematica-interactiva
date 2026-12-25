# Registro de Cambios por Fase — MateTic

Este archivo documenta de forma acumulativa cada fase ejecutada, sus archivos modificados, hallazgos resueltos, verificaciones realizadas y hash de commit.

> **Nota de marca**: A partir de la Fase 15 el proyecto se llama **MateTic** (*Matemáticas Interactivas*, desarrollado por **ALPA Studio**). Las entradas históricas ya escritas en `docs/CAMBIOS.md` y `docs/CAMBIOS_CONTENIDO.md` conservan la denominación previa al cambio de nombre.

---
## v4.2.4 — Auditoría total: 60 fps, modo oscuro instantáneo, KaTeX/IA/Splash/Cuaderno Imprimible y eliminación de Numerus CAS
  - Rendimiento: eliminadas todas las reglas `transition: all`, transiciones masivas de pintura y todos los `backdrop-filter: blur(...)` en overlays, modales, drawer, barras y toasts; añadido `.theme-switching` con doble `requestAnimationFrame` para cambio instantáneo a modo oscuro; aplicadas `content-visibility: auto` y `contain: layout style paint` en tarjetas largas (`content-visibility: visible !important; contain: none !important;` al imprimir).
  - Re-renders granulares y memoria: actualizadas en sitio las pestañas de tema, pasos de ejemplos, tarjetas de ejercicios (con teclado visual perezoso y vista previa con debounce 150 ms), opciones de quiz, filtros de Inicio, Lobby de Práctica Diaria, Categorías de Resolución Guiada, Estadísticas y Constructor Multi-Rama de PrepMat; corregidas fugas en `ambient-bg`, `scratchpad`, `demo-animations`, `grapher` (eliminado `MutationObserver` duplicado), `calculator` y `lesson-graphs`; arranque no bloqueante en `init()` con caché de `computeProgressStats` y `AmbientBackground` diferido tras el splash.
  - Numerus CAS eliminado por completo de `index.html`, `js/app.js`, CSS, artwork, sonidos y texto de notificaciones, conservando la Calculadora Científica estándar.
  - Motor matemático y KaTeX: caché de `promotePlainMathInProse` y `theory-visuals`; reparado `\operatorname{\operatorname{sen}}`, `\left\left|`, `pi`/`inf` sin convertir y `\lim_{x\to\infty}`/`\int_{0}^{\pi}` en `math-renderer.js` y `math-input.js`; añadida detección de discontinuidades en integrales definidas (`hasIntegralDiscontinuity`) eliminando el resultado erróneo `133337.23812` en `(x+1)/(x-1)` sobre `[0, 2]`; corregidos chips de filtro sin LaTeX crudo, ecuaciones largas en `\begin{aligned}` y la gráfica SVG de *Área Entre Dos Curvas* (`calc-1-hero`).
  - UI/UX y Cuaderno Imprimible: FAB de MateTic AI con `hide-on-scroll` y `padding-bottom` seguro; sub-barra `position: sticky` sólida para *Teoría / Ejemplos / Problemas / Exámenes*; reset de scroll instantáneo y guarda de `find_error` en PrepMat con reporte final fusionado sin duplicidades; marcos de logos cuadrados unificados sin recorte (`48×48` / `42×42` móvil); cuadrícula `2×2` en Inicio; filtros colapsables en Problemas; carrusel de Resolución Guiada sin cortes; encabezado compacto en Calculadora Rápida; Cuaderno Imprimible simplificado con barra horizontal de 5 pestañas, 3 controles esenciales y acordeón `"Opciones avanzadas y selección manual"`.
  - Nuevo logotipo oficial y Splash Screen (v4.2.4): aplicados todos los íconos de Android (`mipmap-mdpi..xxxhdpi`, `ic_launcher_round`, `ic_launcher_foreground` sin costuras y `ic_launcher_background` `#183150`) y web (`icons/` cuantizados a `62.86 KB`), además de trazado SVG Bézier fiel al logo (`∫` blanca, `π` cian→azul→violeta→magenta entrelazada y `✦` morada) sobre `#15284E` (~1.25 s) optimizado para tablets y pantallas grandes (`contain: strict`, fade-out puro de `opacity`, `shape-rendering="geometricPrecision"` y escalado responsivo).
  - MateTic AI: bloqueador en 2 etapas (pase directo para notación, 13 ramas, física/cinemática, seguimientos y saludos cortos; bloqueo solo ante off-topic real o jailbreak), índice estructurado de los 54 temas y botón `📚 Estudiar tema: [Nombre] →` en IA Instantánea e IA Principal.
  - Archivos: `css/*`, `index.html`, `js/app.js`, `js/splash.js`, `js/version.js`, `js/engine/{ambient-bg,sounds,notifications,math-renderer,math-input,math-parser,ai-domain-guard,ai-orchestrator,ai-context-builder}.js`, `js/tools/{tool-artwork,scratchpad,demo-animations,grapher,calculator,formula-sheets,daily-practice,guided-solver,stats-panel,expression-editor,theory-visuals,lesson-graphs,prepmat,printable-worksheets,ai-assistant-ui}.js`, `js/views/{components,dashboard,subject,topic-theory,topic-practice,quiz}.js`, `js/data/topics/{calc-1,int-4,int-6}.js`, `capacitor.config.json`, `android/.../MainActivity.java`, `android/.../res/values*/{colors,styles}.xml`, `android/.../res/drawable/bg_splash_gradient.xml`, `tests/theory-visuals.test.js`, `tests/v424-audit-regressions.test.js`, `package.json`, `android/app/build.gradle`, `MateTicUpdaterPlugin.java`.

## v4.2.3 — Emblemas sin recorte, gliders aislados, botón Detener único en IA y controles MathLive simplificados
  - Corregido `.subject-big-icon` en temas de estudio (`border-radius: 12px` / `10px` en móvil, `overflow: visible` en `.has-artwork`) para que el emblema SVG redondeado no sea recortado por un marco circular.
  - Eliminado el botón `#btn-topic-bookmark` (*Guardar*) de los encabezados de temas de estudio; favoritos permanece únicamente en Formularios.
  - MateTic AI: eliminado el botón duplicado *Detener* dentro de la burbuja de pensamiento (`data-ai-stop-thinking`), dejando únicamente el botón inferior `#btn-ai-send`.
  - Corregido `syncLiquidGlider` y los manejadores de IA, Cuadernos Imprimibles y Formularios para que un deslizador solo anime cuando cambia su propia posición y nunca mueva otros grupos.
  - Restaurados el teclado virtual nativo de MathLive y el menú de tres barras (`☰`) en todos los campos `<math-field>` (incluyendo PrepMat y MateTic AI), eliminando el tercer botón redundante `.mat-native-kb-toggle`.
  - Archivos: `css/components.css`, `css/v5-redesign.css`, `css/tools.css`, `css/responsive.css`, `js/views/subject.js`, `js/views/components.js`, `js/engine/math-input.js`, `js/tools/prepmat.js`, `js/tools/ai-assistant-ui.js`, `js/tools/printable-worksheets.js`, `js/tools/formula-sheets.js`, `tests/v420-features.test.js`, `js/version.js`, `package.json`, `android/app/build.gradle`, `android/app/src/main/java/com/alpastudio/matetic/MateTicUpdaterPlugin.java`.

## v4.2.2 — Liquid Gliders globales, PrepMat MathLive/KaTeX, recarga parcial en imprimibles y MateTic AI minimalista
  - Corregido el estado de la barra inferior móvil al cancelar el aviso de salida de un tema de estudio: permanece en Estudiar y solo desliza el Liquid Glider tras confirmar.
  - Extendida la animación deslizante Liquid Glider (`syncLiquidGlider`) a la barra inferior móvil, selectores de MateTic AI (estilo, pensamiento, longitud y filtros de modelos), Cuadernos Imprimibles y Formularios.
  - PrepMat: expresiones y ejemplos en los nuevos modos envueltos en KaTeX/MathLive; campo de Respuesta Abierta ampliado a todo el ancho con botón expandir/reducir, teclado debajo del campo y desactivación del menú nativo duplicado (Cortar/Copiar/Pegar); incisos y selector multi-rama rediseñados con tarjetas interactivas.
  - Cuadernos imprimibles, hojas milimétricas, hojas de procedimiento, hojas para imprimir y formularios actualizan en sitio únicamente la vista previa y estados activos conservando exactamente `window.scrollY`.
  - MateTic AI: eliminado el banner superior `#ai-bg-generation-banner` en chats nuevos (el estado de carga se muestra únicamente en la lista de conversaciones) y simplificados los emojis decorativos de la interfaz.
  - Archivos: `js/views/components.js`, `css/v5-redesign.css`, `js/engine/math-input.js`, `js/tools/prepmat-modes.js`, `js/tools/prepmat.js`, `css/tools.css`, `js/tools/printable-worksheets.js`, `js/tools/formula-sheets.js`, `js/tools/ai-assistant-ui.js`, `tests/v420-features.test.js`, `js/version.js`, `package.json`, `android/app/build.gradle`, `android/app/src/main/java/com/alpastudio/matetic/MateTicUpdaterPlugin.java`.

## v4.2.1 — Barra inferior móvil de 3 accesos con animación PrepMat, interruptor en Ajustes y pulido de Filtros
  - Eliminado el botón redundante Menú de la barra inferior móvil (#mobile-bottom-nav), dejando 3 accesos rápidos (Inicio, Estudiar y PrepMat).
  - Añadida animación deslizante Liquid Glider (.mbn-glider) con la misma curva elástica de PrepMat en los botones inferiores.
  - Nuevo interruptor en Ajustes → Experiencia (#btn-toggle-mobile-bottom-nav) respaldado por mobileBottomNavEnabled en preferencias locales.
  - Corregido el diseño, padding y ajuste de chips/botones del panel 🎯 Filtros (#study-prep-panel) para evitar desbordes horizontales.
  - Archivos: `index.html`, `js/engine/haptics.js`, `js/views/components.js`, `css/v5-redesign.css`, `js/version.js`, `package.json`, `android/app/build.gradle`, `android/app/src/main/java/com/alpastudio/matetic/MateTicUpdaterPlugin.java`.

## v4.2.0 — PrepMat Pro (5 modos nuevos, bandera y matriz), Pizarrón minimalista, Estadísticas, Diagnóstico ampliado y UI compacta
  - PrepMat Pro renovado: bandera para marcar reactivos y navegador en Simulacro Oficial (sin revelar aciertos por sonido), Matriz Tiempo vs. Precisión, Respuesta Abierta Simbólica (MathLive), modo Detecta el Error en el Procedimiento, modo Ordena los Pasos, Constructor Multi-Rama Personalizado y reto Contra tu Fantasma (Ghost Run).
  - Barra superior optimizada con buscador expandido en escritorio, tablet y móvil, menú lateral contextual, cabeceras de temas compactas con botón Favorito (★) integrado, animación fluida de filtros/índice sin saltos y actualización in-place de métodos sin reiniciar scroll.
  - Notificaciones diarias en Android corregidas: ya no se vuelven a disparar al abrir o usar la aplicación.
  - Cancelación inmediata en MateTic AI tanto al estar pensando como escribiendo, más aviso en vivo si otro chat sigue escribiendo.
  - Práctica Diaria simplificada y Evaluación Diagnóstica ampliada a 12, 20 o 30 reactivos con adaptatividad real en vivo, Mapa Conceptual mejorado y Plan de Estudio por Fases.
  - Pizarrón minimalista Liquid Glass con papel punteado y borrador por bloques/trazos completos optimizado para celular y tablet.
  - Nuevo Panel de Estadísticas con calendario de actividad (30/90 días), Repaso Espaciado Inteligente y Favoritos (★) en temas y fórmulas.
  - Archivos: `js/tools/prepmat-modes.js`, `js/tools/prepmat.js`, `js/tools/scratchpad.js`, `js/tools/stats-panel.js`, `js/engine/storage.js`, `js/engine/gamification.js`, `js/engine/notifications.js`, `js/engine/native-bridge.js`, `js/engine/ai-orchestrator.js`, `js/engine/smart-search.js`, `js/tools/ai-assistant-ui.js`, `js/tools/daily-practice.js`, `js/tools/diagnostic-route.js`, `js/tools/formula-sheets.js`, `js/views/components.js`, `js/views/dashboard.js`, `js/views/subject.js`, `js/views/topic-practice.js`, `js/app.js`, `index.html`, `css/v5-redesign.css`, `css/tools.css`, `css/layout.css`, `css/components.css`, `css/responsive.css`, `android/.../MateTicLLMPlugin.java`.

## v4.1.8 — Píldora del índice siempre centrada y expansión fluida hacia las 4 pestañas
  - Píldora del índice de lección corregida: ahora siempre queda exactamente centrada al bajar (inmune a :hover o toque en móvil).
  - Se corrigió el desplazamiento hacia la derecha que ocurría al anular translateX(-50%) en pantallas táctiles.
  - Al volver a subir, la pastilla se expande suavemente desde el centro hasta el bloque completo de las 4 pestañas.
  - Los 4 apartados (Teoría, Ejemplos, Problemas y Exámenes) aparecen juntos y legibles sin cortes de palabra.
  - El menú desplegable al tocar la píldora también se abre perfectamente centrado sobre el contenido.
  - Actualización incremental consecutiva respecto a la versión anterior sin saltos adicionales de numeración.
  - Verificación completa de consistencia de versión, recursos offline y pruebas matemáticas.
  - Archivos: `css/v5-redesign.css`, `js/views/subject.js`.

## v4.1.7 — Arranque sin parpadeo, tema claro/oscuro restaurado e índice sin reflujo
  - Splash inline en el primer fotograma: CSS crítico completo de #app-splash dentro de <head> para pintarse al instante.
  - Nuevo fondo nativo bg_splash_gradient.xml (#0B1C4F, #124CA3, #0097FB, #5C2AAB) aplicado a windowBackground y MainActivity para eliminar el parpadeo negro y azul sólido.
  - WebView transparente en el arranque y splash nativo reducido al mínimo (duración 0 + ocultación en doble rAF).
  - Se conservaron intactas las curvas, tiempos y separación lateral originales de los símbolos ∫ y π.
  - Restaurado el color de fondo del modo claro/oscuro al quitar el color fijo en html/body del CSS crítico.
  - Índice de lección totalmente fluido (cero reflujo): la barra grande se desplaza con la página y la píldora superior aparece con transición suave.
  - El menú desplegable de apartados se abre flotando sin empujar ni reacomodar el contenido de la lección.
  - Archivos: `android/app/src/main/res/drawable/bg_splash_gradient.xml`, `values/styles.xml`, `values-night/styles.xml`, `MainActivity.java`, `index.html`, `css/splash.css`, `js/splash.js`, `css/v5-redesign.css`.

## v4.1.6 — Splash nativo ∫π, índice sin cortes ni hueco vacío y gestión de historial en PrepMat
  - Animación de apertura nativa (∫π) en Android mediante AnimatedVectorDrawable para verse desde el primer instante.
  - CSS crítico inlineado y degradado unificado en el arranque para evitar saltos entre splash nativo y la app.
  - Índice de lección (Teoría, Ejemplos, Problemas, Exámenes) corregido: ya no corta palabras a la mitad en pantallas pequeñas.
  - Eliminado el bloque vacío del índice al desplazarse: ahora se encoge suavemente en una píldora arriba y se expande al volver.
  - Aviso de reinicio anti-repetición de PrepMat rediseñado como píldora compacta y con mensajes cortos.
  - Historial de exámenes en PrepMat: ahora puedes eliminar exámenes uno por uno o limpiar todo el historial manualmente.
  - Limpieza automática mensual en PrepMat: los registros de exámenes con más de 30 días se eliminan solos.
  - Archivos: `android/app/src/main/res/drawable/avd_splash_matetic.xml`, `splash_matetic_icon.xml`, `splash_bg.xml`, `animator/splash_*.xml`, `values/styles.xml`, `values-night/styles.xml`, `index.html`, `css/splash.css`, `css/v5-redesign.css`, `css/tools.css`, `js/views/subject.js`, `js/tools/prepmat.js`.

## v4.1.5 — Índice de lección suave y motor anti-repetición de PrepMat con aviso
  - Índice de la lección (Teoría, Ejemplos, Problemas, Exámenes) rediseñado: al subir o bajar ya no se expande de golpe ni empuja el contenido.
  - El índice reserva su espacio y aparece/desaparece con un desvanecido suave, sin saltos de pantalla.
  - El menú «Cambiar apartado» ahora se despliega como un panel flotante sobre el contenido.
  - El botón «Reiniciar historial anti-repetición» de PrepMat ahora muestra un aviso con cuántas preguntas se liberaron.
  - Si el banco se agota para un filtro, PrepMat reinicia solo el motor anti-repetición, limpia el historial de vistas y te lo avisa.
  - El aviso de PrepMat es accesible (lector de pantalla) y respeta la opción de reducir animaciones.
  - Se mantienen las correcciones de arranque, notificaciones, Ko-fi y Simulacro Oficial de la versión anterior.
  - Archivos: `css/v5-redesign.css`, `js/views/subject.js`, `js/tools/prepmat.js`, `css/tools.css`.

## v4.1.4 — Arranque limpio, notificaciones fiables y Simulacro Oficial más limpio
  - Arranque más limpio en Android: se eliminó el bloque negro entre el splash y la app, con el mismo azul en tema claro y oscuro.
  - Notificaciones diarias fiables en la APK: se reprograman solas al abrir la app y quedan programadas 14 días con frases variadas.
  - Se añadieron los permisos de alarma exacta y de reinicio para que el aviso llegue aunque la app esté cerrada.
  - Los avisos del sistema ya no muestran código LaTeX crudo y usan un ícono monocromático propio.
  - Aviso de apoyo Ko-fi corregido: entra con animación suave, no gasta el aviso del día si estaba oculto y no aparece sobre el splash, menús ni exámenes.
  - Simulacro Oficial más limpio: se oculta el cambio de tema y el botón Salir pasa a la cabecera superior.
  - En pantallas táctiles se oculta la pista de teclas de PrepMat para dar más espacio al reactivo.
  - Archivos: `android/.../styles.xml`, `values-night/styles.xml`, `MainActivity.java`, `AndroidManifest.xml`, `native-bridge.js`, `notifications.js`, `app.js`, `prepmat.js`, `tools.css`, `v5-redesign.css`, `index.html`.

## v4.1.0 — Splash Screen animado (∫π), 162 visuales con KaTeX sin recortes y Resolución Guiada ampliada a 21 temas
- **Qué cambió**:
  - Implementado Splash Screen animado `∫π` en 5 fases (`css/splash.css`, `js/splash.js`, `index.html`) y eliminado el destello gris nativo en Android (`colors.xml`, `splash_bg.xml`, `splash_transparent_icon.xml`, `styles.xml`, `MainActivity.java`, `capacitor.config.json`) usando fondo `#0B1C4F` y `launchShowDuration: 0`.
  - Actualizado `js/tools/theory-visuals.js`, `js/engine/math-renderer.js`, `js/views/topic-theory.js`, `css/study-flow.css` y `css/print.css` para que los 162 diagramas SVG (incluidos los 54 Mapas de Métodos) rendericen fórmulas en KaTeX real mediante `<foreignObject>` acotado al `viewBox`, sin recortes de títulos/badges ni LaTeX crudo (`_c^d`, `|a|{6}`, `f_{sup`), y conservando HTML KaTeX dentro del Lightbox.
  - Ampliada la herramienta **Resolución Guiada** (`js/engine/step-solver.js`, `js/engine/method-registry.js`) de 12 a 21 temas en 5 categorías agregando: Límites paso a paso, Integrales y Área entre curvas, Inecuaciones e Intervalos, Exponenciales y Logaritmos, Geometría Analítica y Cónicas, Ley de Senos y Cosenos, Sucesiones y Series, Estadística/Normal Z y Matrices 2×2.
  - Ampliadas las pruebas unitarias (`tests/symbolic-engine.test.js`, `tests/theory-visuals.test.js`), regenerado `js/precache-manifest.js` y actualizada la versión a `4.1.0` (`versionCode 40100`).
- **Archivos**: `android/app/src/main/res/values/colors.xml`, `android/app/src/main/res/drawable/splash_bg.xml`, `android/app/src/main/res/drawable/splash_transparent_icon.xml`, `android/app/src/main/res/values/styles.xml`, `android/app/src/main/java/com/alpastudio/matetic/MainActivity.java`, `capacitor.config.json`, `css/splash.css`, `js/splash.js`, `index.html`, `js/engine/math-renderer.js`, `js/tools/theory-visuals.js`, `js/views/topic-theory.js`, `css/study-flow.css`, `css/print.css`, `js/engine/step-solver.js`, `js/engine/method-registry.js`, `tests/symbolic-engine.test.js`, `tests/theory-visuals.test.js`, `js/version.js`, `package.json`, `android/app/build.gradle`, `android/app/src/main/java/com/alpastudio/matetic/MateTicUpdaterPlugin.java`, `js/precache-manifest.js`, `docs/CAMBIOS.md`.

---
## v4.0.1 — Editor matemático ampliable bajo barra superior y Ajustes sin desbordamientos
- **Qué cambió**:
  - En `css/v5-redesign.css`, `#ai-math-composer-panel.is-expanded` ahora se posiciona debajo de `.top-header` (`top: calc(74px + env(safe-area-inset-top, 0px))`) en la vista principal de IA (y `z-index: 10050` dentro del modal), evitando que la barra superior tape `⤡ Reducir` o `✕`, además de compactar el teclado visual móvil.
  - Ampliado `#settings-modal .sheet-modal-window` (`92dvh`, `max-height: 96dvh`) y tarjetas internas; `#settings-study-plan-pills [data-settings-plan]` usa `clamp(0.68rem, 2.7vw, 0.8rem)` sin desbordes en Serif; y `.settings-segmented:not(#settings-study-plan-pills)` usa `flex` adaptable para repartir 2 o 3 opciones sin recortes.
  - Corregido `.topics-bar .topic-selector-btn .topic-extra-badge` (`Avanz.`) y `.subject-title-text` en `css/v5-redesign.css` para que no se partan ni recorten en móvil, y `.matetic-ai-assistant-window > #ai-models-panel` debajo de `.ai-gemini-topbar`.
  - Añadido diálogo de confirmación `¿Salir de MateTic?` exclusivo de la app Android empaquetada (`ns.Native.isNative()`) en `js/engine/native-bridge.js` (`exitApp`) y `js/app.js` (`handleNativeBack`).
  - Cuaderno Imprimible (`js/engine/worksheet-engine.js`, `js/tools/printable-worksheets.js`, `css/print.css`): convertidas todas las expresiones de texto plano en títulos, temas y métodos a KaTeX, divididos dos enunciados anchos en `direct-derivada-polinomio` y `direct-conica-vertice-foco`, garantizada impresión en blanco puro (`#FFFFFF`) incluso desde Modo Oscuro y eliminados desbordamientos en cuadrículas `6/hoja`, `8/hoja` y Solucionario.
  - Promoción automática de notación matemática plana/Unicode a KaTeX en `js/engine/math-renderer.js` (`unicodeMathToLatex` + `promotePlainMathInProse`), `js/tools/theory-visuals.js` y `js/views/*.js` para los 54 temas y 108+ esquemas visuales (incluyendo `[f_sup(x) − g_inf(x)] dx`, `s(t)`, `v(t)`, `a(t)` en `calc-1`).
  - MateTic AI (`js/tools/ai-assistant-ui.js`, `css/v5-redesign.css`): agregado aviso permanente semitransparente `.ai-response-disclaimer` tras cada respuesta y aviso dinámico `.ai-options-precision-note` según nivel de pensamiento y longitud.
  - Actualizada la versión a `4.0.1` en `js/version.js`, `package.json`, `android/app/build.gradle` (`versionCode 40001`), `MateTicUpdaterPlugin.java` y `js/precache-manifest.js`.
- **Archivos**: `css/print.css`, `css/v5-redesign.css`, `js/app.js`, `js/engine/math-renderer.js`, `js/engine/native-bridge.js`, `js/engine/worksheet-engine.js`, `js/tools/ai-assistant-ui.js`, `js/tools/printable-worksheets.js`, `js/tools/theory-visuals.js`, `js/views/dashboard.js`, `js/views/quiz.js`, `js/views/subject.js`, `js/views/topic-practice.js`, `js/views/topic-theory.js`, `js/version.js`, `package.json`, `android/app/build.gradle`, `android/app/src/main/java/com/alpastudio/matetic/MateTicUpdaterPlugin.java`, `js/precache-manifest.js`, `tests/printable-worksheets.test.js`, `tests/smart-search-and-ai-ui.test.js`, `docs/CAMBIOS.md`.

---
## v4.0.0 — Gran rediseño visual MateTic v4, MateTic AI optimizada y lanzamiento APK
- **Qué cambió**:
  - Barra superior simplificada ocultando `#btn-header-back` y `#header-breadcrumb` en `index.html`, `js/app.js` y `css/v5-redesign.css`.
  - Ajustes (`#settings-modal`) con acordeón exclusivo (solo una sección abierta a la vez con desplazamiento suave), botones cuadrados en `#settings-study-plan-pills` y selector de tema sin desbordes.
  - Corregido el espacio vacío inferior en hojas modales móviles (`#whats-new-modal`, `.study-plan-modal`, `#settings-modal`).
  - Editor matemático de MateTic AI (`#ai-math-composer-panel`) con botón `#btn-ai-math-expand` (`Ampliar` / `Reducir`) para escribir cómodamente en pantallas pequeñas.
  - Catálogo de modelos de MateTic AI simplificado sin ícono `🧠`, sin botón `✕` y sin tarjeta de Visión de Imágenes, manteniendo `MateTic IA Instantánea` como modelo predeterminado.
  - Sugerencias iniciales de MateTic AI (`formatSuggestionChipHtml` y `buildEmptyStateMarkup`) reordenadas debajo de la cita célebre y corregidas en KaTeX sin desbordamientos ni palabras pegadas.
  - Sincronizados `package.json`, `android/app/build.gradle` (`versionCode 40000`, `versionName "4.0.0"`), `MateTicUpdaterPlugin.java` y `js/precache-manifest.js`.
- **Archivos**: `index.html`, `js/app.js`, `js/tools/ai-assistant-ui.js`, `css/v5-redesign.css`, `tests/smart-search-and-ai-ui.test.js`, `js/version.js`, `package.json`, `android/app/build.gradle`, `android/app/src/main/java/com/alpastudio/matetic/MateTicUpdaterPlugin.java`, `js/precache-manifest.js`, `docs/CAMBIOS.md`.

---
## v3.4.6 — Cero desbordamientos en temas, cajón lateral en IA, sugerencias KaTeX 100% instantáneas y bienvenida desplegable
- **Qué cambió**:
  - Corregidos desbordamientos en `.topics-bar .topic-selector-btn` (como Aritmética 3 *Sucesiones, Progresiones Aritméticas y Geométricas*), tarjetas de temas y bloques `.katex-display` en `css/v5-redesign.css`.
  - En `js/views/subject.js`, cambiar entre `Teoría`, `Ejemplos`, `Problemas` y `Exámenes` desplaza suavemente al inicio del apartado seleccionado.
  - Corregido el paso 5/14 del recorrido guiado (`js/tools/welcome-tour.js`) apuntando a `.learning-tabs-dock` y asegurando la expansión de pestañas y bienvenida.
  - Ocultado `#header-breadcrumb` en `index.html` y `css/v5-redesign.css` para centralizar la navegación en el menú lateral.
  - Convertida la bienvenida principal (`js/views/dashboard.js`) en panel desplegable `#v5-hero-collapsible` con onda sinusoidal y símbolos matemáticos orbitales continuos.
  - Mejorado `js/engine/ai-orchestrator.js`: integrales definidas con límites en `π`, potencias fraccionarias, `1/(x ± a)`, 5 entradas enciclopédicas adicionales (100% de sugerencias curadas resueltas sin Qwen) y gráficas selectivas.
  - Renovado `js/tools/ai-assistant-ui.js` y `css/v5-redesign.css`: cajón lateral deslizante `#ai-chats-panel` sin desalinear el escritorio, panel de modelos sin recorte superior (`App instalada` visible), confirmación `¿Quieres reiniciar este chat?`, sugerencias en KaTeX, acciones de mensaje solo con íconos SVG e íconos vectoriales de editor matemático y cámara.
- **Archivos**: `index.html`, `css/v5-redesign.css`, `js/views/subject.js`, `js/views/dashboard.js`, `js/tools/welcome-tour.js`, `js/engine/ai-orchestrator.js`, `js/tools/ai-assistant-ui.js`, `tests/ai-instant-eval.test.js`, `js/version.js`, `js/precache-manifest.js`, `docs/CAMBIOS.md`.

---
## v3.4.0 — Ajustes reparados, cero desbordes, menú lateral compacto, AI simplificada, calculadora rápida sin scroll y fórmulas en IA
- **Qué cambió**:
  - Reparado `#settings-modal .sheet-modal-body` y `.settings-section-group` (`flex-shrink: 0; overflow: visible`) en `css/v5-redesign.css` para que Ajustes funcione y se desplace en todos los tamaños.
  - Corregidos desbordes en `subject.js`, burbujas AI (`.ai-topic-jump-btn`), `#ai-math-composer-panel` y encabezados `.dash-tools-group-title`.
  - Eliminado logo repetido en `.sidebar-brand` (`index.html`), movido `#btn-sidebar-matetic-ia` en formato compacto debajo de «Mi Ruta y Diagnóstico», y eliminados los botones redundantes `data-open-matetic-ai="true"` en herramientas.
  - Símbolos matemáticos animados (`@keyframes v5MathFloat`) en `.v5-hero-bento` y clase `.top-header.is-scrolled` suave en scroll (`js/app.js`).
  - Simplificado MateTic AI (`js/tools/ai-assistant-ui.js`): icono SVG de chats, selector compacto `getModelCompactLabel()`, botón fijo «Ajustes», y catálogo por secciones (`Incluidos`, `Rápidos y recomendados`, `Especializados`).
  - Calculadora rápida (`index.html`, `js/tools/calculator.js`, `js/app.js`) con icono SVG en cabecera y botón desplegable `#btn-toggle-quick-history` sin scroll vertical.
  - Añadido `resolveAppFormulasQuery(raw)` en `js/engine/ai-orchestrator.js` + prueba en `tests/ai-instant-eval.test.js`.
- **Archivos**: `index.html`, `js/app.js`, `js/views/dashboard.js`, `js/views/subject.js`, `js/tools/ai-assistant-ui.js`, `js/tools/calculator.js`, `js/tools/daily-practice.js`, `js/tools/expression-editor.js`, `js/tools/grapher.js`, `js/tools/guided-solver.js`, `js/tools/prepmat.js`, `js/engine/ai-orchestrator.js`, `css/v5-redesign.css`, `tests/smart-search-and-ai-ui.test.js`, `tests/ai-instant-eval.test.js`, `js/version.js`, `js/precache-manifest.js`, `docs/CAMBIOS.md`.

---
## v3.3.0 — Ajustes de UX móvil, restauración de cuadro morado, MateTic AI sin duplicados y Mapa Mental vertical
- **Qué cambió**:
  - Eliminado `.v5-header-logo` repetido en la cabecera móvil y retirada `#v5-mobile-bottom-nav` de `index.html`, `js/app.js`, `js/views/components.js` y `css/v5-redesign.css`, restaurando la cabecera sticky original de `css/responsive.css`.
  - Restaurado el degradado morado/índigo oficial en `.v5-hero-bento` (`css/v5-redesign.css`) manteniendo el acceso destacado a MateTic AI dentro del mismo cuadro.
  - Eliminados botones repetidos en `js/tools/ai-assistant-ui.js` (`#btn-ai-catalog-shortcut`, `#btn-ai-welcome-models` y `#ai-v5-quick-prefs-bar`) dejando únicamente `#btn-ai-toggle-models` y `#btn-ai-toggle-options` como controles reales, y aplicando `border-radius: 22px` completo en móvil y escritorio.
  - Implementado mapa mental SVG vertical automático (`isNarrow <= 680px`) en `js/tools/diagnostic-route.js` para apreciarlo completo en pantallas pequeñas.
  - Corregido `transform: none` en `.kofi-daily-toast` móvil.
- **Archivos**: `index.html`, `js/app.js`, `js/views/components.js`, `js/tools/ai-assistant-ui.js`, `js/tools/diagnostic-route.js`, `css/v5-redesign.css`, `js/version.js`, `js/precache-manifest.js`, `docs/CAMBIOS.md`.

---
## v3.2.0 — Rediseño Masivo v5 (MateTic AI P0, Inicio Bento, Navegación Móvil, Sistema de Botones y Herramientas P1/P2)
- **Qué cambió**:
  - **MateTic AI Local (P0)**: estudio de 2 columnas en escritorio con barra lateral persistente de conversaciones, topbar compacta con acceso 1-toque al catálogo de modelos y badge de descarga persistente, bienvenida con tarjeta directa de catálogo, barra rápida de preferencias sobre el compositor y soporte `visualViewport`.
  - **Botón flotante (FAB) de MateTic AI**: restaurado a la esquina inferior derecha en los 14 viewports con apariencia intacta y sin solapamientos con `.kofi-daily-toast` ni `.web-apk-download-fab`.
  - **Inicio y Navegación (P1)**: hero Bento 2 columnas (acción principal del día + MateTic AI Spotlight), cabecera móvil compacta (`52px`) y barra de navegación inferior táctil `#v5-mobile-bottom-nav`.
  - **Sistema unificado de botones (P1)**: 10 variantes con tokens v5, área táctil `≥ 44×44 px` y `focus-visible` WCAG AA.
  - **Calculadora, Práctica Diaria, Mapa Conceptual y módulos P2**: estudios de 2 columnas en escritorio, cabecera compacta en calculadora móvil, panel de detalle sincronizado con barra dedicada y botón `Centrar` en Mapa Conceptual.
- **Archivos**: `css/v5-redesign.css`, `css/components.css`, `index.html`, `js/app.js`, `js/views/dashboard.js`, `js/tools/ai-assistant-ui.js`, `js/tools/calculator.js`, `js/tools/diagnostic-route.js`, `js/version.js`, `js/precache-manifest.js`, `docs/CAMBIOS.md`, `docs/v5/*`, `tools/v5/*`.

---
## v3.1.0 — Rediseño integral, logos oficiales con estrella aislada, calculadora móvil, mapa conceptual y MateTic IA Instantánea ampliada
- **Qué cambió**:
  - **Nuevos logotipos oficiales y estrella aislada**: se integró el nuevo logo principal de MateTic (`icons/matetic-logo.png`, PWA y Android) y el logo completo de MateTic AI (`icons/matetic-ai-logo.png`) restringido exclusivamente al botón del menú lateral (`#btn-sidebar-matetic-ia`). Se extrajo la estrella aislada transparente (`icons/matetic-ai-star.png`) para el botón flotante redondo inferior izquierdo (`#btn-floating-matetic-ai`, sin texto) y como avatar izquierdo sin fondo de cada respuesta en el chat, rotando únicamente la estrella sobre su centro (respetando `prefers-reduced-motion`).
  - **Cero solapamiento Ko-fi / FAB IA**: se reubicó `.floating-ai-fab` en la esquina inferior izquierda y `.kofi-daily-toast` arriba de la franja de botones flotantes (`bottom: 84px`), eliminando colisiones en móvil, tablet y escritorio.
  - **Logos minimalistas de apartados sin desbordamientos**: emblemas vectoriales minimalistas en `js/tools/tool-artwork.js` para herramientas y las 13 materias conservando su color distintivo y `aspect-ratio: 1/1; overflow: hidden`.
  - **Rediseño de MateTic AI, Calculadora móvil, Práctica Diaria y Mapa Conceptual**: chat aireado con bienvenida en cuadrícula 2×2, catálogo con buscador/filtros/detalles, historial «Tus conversaciones» con vista previa y renombrado, calculadora móvil con teclado esencial 4×5 + cajón científico/memoria plegable (`#calc-sci-drawer`), Práctica Diaria con barra de inicio inmediato, y Mapa Conceptual con zoom y vista sincronizada por niveles (`#diag-mindmap-levels`).
  - **MateTic IA Instantánea ampliada (`js/engine/ai-instant-kb.js`)**: base local modular con índice invertido, sinónimos, tolerancia tipográfica y abstención honesta que supera 2,000 entradas únicas verificadas en las 13 materias, evaluada con `tests/ai-instant-eval.test.js`.
  - **Sistema visual y Ajustes**: tokens refinados en tonos menta e índigo (`css/variables.css`), sistema unificado de botones y Ajustes en grupos colapsables (`<details class="settings-section-group">`).
- **Archivos**: `icons/*`, `android/app/src/main/res/mipmap-*/*`, `android/app/src/main/res/drawable*/splash.png`, `index.html`, `js/tools/tool-artwork.js`, `js/tools/ai-assistant-ui.js`, `js/tools/calculator.js`, `js/tools/daily-practice.js`, `js/tools/diagnostic-route.js`, `js/tools/welcome-tour.js`, `js/engine/ai-instant-kb.js`, `js/engine/ai-orchestrator.js`, `js/app.js`, `js/views/dashboard.js`, `js/views/subject.js`, `js/views/legal.js`, `css/variables.css`, `css/layout.css`, `css/components.css`, `css/tools.css`, `tests/ai-instant-eval.test.js`, `tests/gamification-and-notifications.test.js`, `js/version.js`, `js/precache-manifest.js`, `docs/CAMBIOS.md`.

---
## v3.0.6 — Corrección de borde negro al imprimir en modo oscuro
- **Qué cambió**:
  - En `css/print.css`: se agregó `background: #FFFFFF` en `@page`, se ocultaron elementos flotantes (`#btn-floating-matetic-ai`, `#web-apk-download-fab`, `html::before/after`, `body::after`) y se forzó `color-scheme: light !important` junto con fondo blanco puro y variables de tema claro en `:root`, `html[data-theme="dark"]` y `body` dentro de `@media print`.
  - En `js/tools/printable-worksheets.js` y `js/tools/formula-sheets.js`: se añadió `background: #FFFFFF` en la regla dinámica `@page`.
  - En `android/app/src/main/java/com/alpastudio/matetic/MateTicPrintPlugin.java`: se envolvió `PrintDocumentAdapter` para establecer `webView.setBackgroundColor(Color.WHITE)` en `onStart()` y restaurar `Color.TRANSPARENT` en `onFinish()`.
- **Archivos**: `css/print.css`, `js/tools/printable-worksheets.js`, `js/tools/formula-sheets.js`, `android/app/src/main/java/com/alpastudio/matetic/MateTicPrintPlugin.java`, `android/app/build.gradle`, `android/app/src/main/java/com/alpastudio/matetic/MateTicUpdaterPlugin.java`, `tests/printable-worksheets.test.js`, `js/version.js`, `docs/CAMBIOS.md`.

---
## v3.0.5 — IA sin censura sin matemáticas en Modo Libre, impresión nativa Android, modo oscuro en hojas y mejoras UI
- **Qué cambió**:
  - Se añadió `dolphin3.0-llama3.2-3b-q4_k_m` (`MateTic IA Sin Censura · Dolphin 3.0`) y se actualizó `qwen2.5-3b-abliterated-q4_k_m` a `Josiefied-Qwen2.5-3B-Instruct-abliterated-v1.i1-Q4_K_M.gguf` (`MateTic IA Sin Censura · Español`), ambos con `devOnly: true`.
  - En `ai-context-builder.js` y `ai-orchestrator.js`: cuando `freeMode === true`, el `systemPrompt` no menciona MateTic ni matemáticas, no se inyecta `contextBlock` ni `verifiedHint`, y `topicJump` queda en `null`.
  - Se elevó `.ML__keyboard` y `--keyboard-zindex` a `10090` y `.ai-popover-sheet` a `120` (`.ai-math-sheet` a `140`) para que el teclado matemático quede siempre encima de todas las ventanas.
  - Se creó `MateTicPrintPlugin.java` (`@CapacitorPlugin(name = "Printer")`) registrado en `MainActivity.java` e integrado en `native-bridge.js`, `printable-worksheets.js` y `formula-sheets.js`.
  - Se fijó el contraste oscuro `#0F172A` para fórmulas dentro de `.ws-paper-sheet` y `.fs-printable-sheet` en `css/print.css` y se retiró el botón `#btn-ws-toggle-ink-saver` dejando solo Imprimir.
  - Se convirtió `#btn-apk-github-release` en botón sin redirección ni apertura de pestaña externa, se rediseñó `#settings-row-app-updater` como tarjeta `.settings-update-card` y se aplicó borde redondeado unificado a `.ai-length-switch`.
- **Archivos**: `android/app/src/main/java/com/alpastudio/matetic/MateTicLLMPlugin.java`, `android/app/src/main/java/com/alpastudio/matetic/MateTicPrintPlugin.java`, `android/app/src/main/java/com/alpastudio/matetic/MainActivity.java`, `android/app/src/main/java/com/alpastudio/matetic/MateTicUpdaterPlugin.java`, `android/app/build.gradle`, `js/engine/ai-orchestrator.js`, `js/engine/ai-context-builder.js`, `js/engine/native-bridge.js`, `js/engine/app-updater.js`, `js/tools/printable-worksheets.js`, `js/tools/formula-sheets.js`, `css/components.css`, `css/tools.css`, `css/responsive.css`, `css/print.css`, `index.html`, `js/version.js`, `docs/CAMBIOS.md`.

---
## v3.0.4 — Optimización de peso del APK y corrección de descargas colgadas al 100 %
- **Qué cambió**:
  - En `android/app/build.gradle`: se restringió `abiFilters "arm64-v8a"` y se activó `packagingOptions.jniLibs.useLegacyPackaging = true` para comprimir librerías `.so` y eliminar binarios `x86`/`x86_64`/`armeabi-v7a`, reduciendo drásticamente el peso del APK (~150 MB → ~35–45 MB).
  - En `MateTicUpdaterPlugin.java` y `js/engine/app-updater.js`: se implementó seguimiento explícito de redirecciones HTTP, escritura en `.part` con verificación de tamaño y cabecera ZIP (`PK\x03\x04`), renombre atómico, lanzamiento en UI thread y estado explícito `"Verificando paquete y abriendo instalador…"` al llegar al 100 %.
  - En `MateTicLLMPlugin.java` y `js/tools/ai-assistant-ui.js`: manejo limpio de `HTTP 416` en `.part`, verificación de descarga completa y transición visual `"Cargando modelo en memoria…"` al 100 %.
  - En `index.html` y `css/components.css`: se añadió nota informativa en el modal web de descarga sobre la verificación de seguridad del navegador al 100 %.
- **Archivos**: `android/app/build.gradle`, `android/app/src/main/java/com/alpastudio/matetic/MateTicUpdaterPlugin.java`, `android/app/src/main/java/com/alpastudio/matetic/MateTicLLMPlugin.java`, `js/engine/app-updater.js`, `js/tools/ai-assistant-ui.js`, `index.html`, `css/components.css`, `js/version.js`, `docs/CAMBIOS.md`.

---
## v3.0.3 — Descarga directa de MateTic.apk desde la página web sin redirigir a GitHub
- **Qué cambió**:
  - Se renombró el asset oficial del Release en GitHub a `MateTic.apk` y se actualizó el enlace en `index.html` a `https://github.com/alpa392211/Matematica-interactiva/releases/latest/download/MateTic.apk` con atributo `download="MateTic.apk"` y sin `target="_blank"`, iniciando la descarga directa del `.apk` sin abrir GitHub.
  - Se actualizó `tests/no-external-requests.test.js` y `js/version.js` a `3.0.3`.
- **Archivos**: `index.html`, `tests/no-external-requests.test.js`, `js/version.js`, `docs/CAMBIOS.md`.

---
## v3.0.2 — Corrección de z-index/scroll, sonido máquina real, modelo libre Hugging Face, catálogo IA y actualizador in-app
- **Qué cambió**:
  - Se subió el `z-index` de `.ai-confirm-overlay` (`10060`), `.ai-image-lightbox` (`10070`) y `.matetic-instant-notif-toast` (`10080`) por encima de `.matetic-ia-modal` (`10035`).
  - Se corrigió `closeMobileSidebar(opts)` en `js/app.js` para evitar que un evento de clic en el overlay se interprete como `skipScrollLock = true` bloqueando el scroll de la app.
  - Se reparó el sonido `aiTypeTickReal` en `js/engine/sounds.js` con recorte automático de silencio inicial, normalización de ganancia, carga en el primer toque y prevención de clic duplicado en Ajustes.
  - Se agregó el modelo sin límites `qwen2.5-3b-abliterated-q4_k_m` (`MateTic IA Libre (Sin Límites)`) de Hugging Face con `devOnly: true` (exclusivo para el código `77192026`), se incluyó `APP_CATALOG_BRIEF` en `ai-context-builder.js` y `topicJump` en `ai-orchestrator.js` + botón `📖 Ir a: <Tema>` en `ai-assistant-ui.js`.
  - Se implementó `MateTicUpdaterPlugin.java` + `ns.Native.Updater` + `js/engine/app-updater.js` para comprobar, descargar e instalar actualizaciones desde GitHub Releases en Android, y botones web + modal con aviso iPhone/iOS y enlace Ko-fi en navegador.
- **Archivos**: `css/components.css`, `js/app.js`, `js/engine/sounds.js`, `android/app/src/main/java/com/alpastudio/matetic/MateTicLLMPlugin.java`, `android/app/src/main/java/com/alpastudio/matetic/MateTicUpdaterPlugin.java`, `android/app/src/main/java/com/alpastudio/matetic/MainActivity.java`, `android/app/src/main/AndroidManifest.xml`, `android/app/build.gradle`, `js/engine/native-bridge.js`, `js/engine/app-updater.js`, `js/engine/ai-context-builder.js`, `js/engine/ai-orchestrator.js`, `js/tools/ai-assistant-ui.js`, `index.html`, `scripts/build-mobile-www.mjs`, `tests/no-external-requests.test.js`, `tests/ai-natural-language.test.js`, `tests/smart-search-and-ai-ui.test.js`, `js/version.js`, `docs/CAMBIOS.md`.

---
## v3.0.1 — Fluidez móvil, chats en vivo con fotos, cámara nativa, longitud IA y notificaciones inmediatas
- **Qué cambió**:
  - Se optimizó la apertura del menú lateral y Ajustes en móvil eliminando `position: fixed` en `body.has-open-overlay`, pausando el fondo animado ambiental mientras hay overlays abiertos y aplicando `content-visibility: auto` y `contain: layout style paint` en secciones de Ajustes.
  - Se creó `js/engine/ai-chat-store.js` (IndexedDB `matetic_ai_db_v1`) para guardar conversaciones completas y fotos en alta calidad (hasta `2048 px`), con confirmación previa al borrar chats y visor lightbox con zoom para inspeccionar fotos.
  - Se añadió soporte de respuesta en proceso al cerrar y reabrir MateTic AI, selector de longitud (`corta`, `media`, `larga`), menú para tomar foto directa con cámara (`captureCameraPhoto` en `MateTicLLMPlugin.java`) o elegir de galería, y optimización del teclado matemático en pantallas largas/anchas.
  - Se corrigió `extractActiveContext` para respetar `aiFreeModeUnlocked` (Modo IA Libre `77192026`).
  - Se redujo el volumen de `aiTypeTick`, se añadió `assets/audio/typewriter-key.mp3` (CC0) seleccionable desde Ajustes (`suave` / `mecanica`), se corrigió el envío inmediato de notificaciones de prueba en Android y se ampliaron las frases célebres (`>= 200` en notificaciones y `>= 160` citas en `ai-prompts-bank.js`).
  - Se actualizó `docs/POLITICA_VERSIONES.md` y `AGENTS.md` con el criterio estricto SemVer.
- **Archivos**: `assets/audio/typewriter-key.mp3`, `js/engine/ai-chat-store.js`, `js/engine/ai-context-builder.js`, `js/engine/ai-orchestrator.js`, `js/tools/ai-assistant-ui.js`, `js/engine/haptics.js`, `js/engine/sounds.js`, `js/engine/native-bridge.js`, `js/engine/notifications.js`, `js/data/ai-prompts-bank.js`, `js/engine/ambient-bg.js`, `js/app.js`, `index.html`, `css/layout.css`, `css/responsive.css`, `css/components.css`, `android/app/src/main/java/com/alpastudio/matetic/MateTicLLMPlugin.java`, `android/app/src/main/AndroidManifest.xml`, `android/app/build.gradle`, `scripts/update-precache.mjs`, `scripts/build-mobile-www.mjs`, `docs/POLITICA_VERSIONES.md`, `AGENTS.md`, `js/version.js`.

---
## Fase 0 — Limpieza, Red de Seguridad y Pruebas de Caracterización
- **Qué cambió**:
  - Se inicializó repositorio Git local y se creó la etiqueta `respaldo-pre-mejoras` sobre el estado original (`0fa9abc`).
  - Se verificó la ausencia de archivos `.js`/`.css` duplicados en la raíz y la integridad de todos los enlaces en `index.html`.
  - Se creó `docs/` con copias de referencia de `INFORME_ANALISIS.md` y `DISENO_LIQUID_GLASS.md`, además de `docs/PLAN.md`, `docs/DECISIONES.md`, `docs/VERIFICACION_INFORME.md` y `docs/CAMBIOS.md`.
  - Se implementó la suite de pruebas de caracterización en `tests/math-parser.test.js` (6 casos/bloques con `node --test`, todos pasando).
  - Se actualizó `README.md` con instrucciones para ejecutar `node --test tests/` y abrir el servidor local con `python3 -m http.server 8000`.
- **Archivos**: `docs/PLAN.md`, `docs/DECISIONES.md`, `docs/VERIFICACION_INFORME.md`, `docs/CAMBIOS.md`, `docs/INFORME_ANALISIS.md`, `docs/DISENO_LIQUID_GLASS.md`, `tests/math-parser.test.js`, `README.md`.
- **Hallazgos resueltos**: Verificación completa de todos los hallazgos de `INFORME_ANALISIS.md` y creación de red de seguridad automática antes de refactorizar.
- **No verificado en esta fase**: Renderizado visual en navegador (se realizará en Fase 6).
- **Cómo probar en local**: Ejecutar `node --test tests/` en terminal; levantar servidor con `python -m http.server 8000` (o `python3 -m http.server 8000`) y abrir `http://localhost:8000/`.
- **Hash del commit de cierre**: `4de98d7` (`Fase 0: Limpieza, verificacion de informe y pruebas de caracterizacion`)

## Fase 1 — Fundación de Diseño Liquid Glass
- **Qué cambió**:
  - Se renovó `css/variables.css` con la paleta claro/oscuro, atmósfera ambiental fija de tres halos radiales (`body::before`), parámetros ópticos de intensidad Normal (`--lg-blur-nav: 28px`, `--lg-blur-modal: 32px`, `--lg-sat-nav: 190%`, `--lg-sheen-opacity: 0.72`), velos protectores (*scrims*), borde especular degradado de 1px, sombras de elevación y curvas de animación.
  - Se añadieron fallbacks automáticos de accesibilidad (`@supports not backdrop-filter`, `@media (prefers-reduced-transparency: reduce)` y `@media (prefers-reduced-motion: reduce)`).
  - Se incorporó el interruptor manual de modo claro/oscuro (`#btn-theme-toggle`) en `index.html` y su lógica en `js/app.js`, siguiendo `prefers-color-scheme` por defecto y persistiendo la elección manual en `localStorage` bajo la clave nueva `matematica_interactiva_tema_v1` (sin alterar la clave de progreso).
  - Se aplicó el lenguaje visual Liquid Glass a `.sidebar`, `.top-header`, `.search-results-dropdown`, `.quick-modal-backdrop` y `.quick-modal-window` (incluyendo tarjeta flotante móvil con radio `1.75rem` para la barra lateral en `<= 640px`).
- **Archivos**: `css/variables.css`, `css/layout.css`, `css/tools.css`, `css/responsive.css`, `index.html`, `js/app.js`.
- **Hallazgos resueltos**: Implementación de modo oscuro con respeto a `prefers-color-scheme`, fundación de capas flotantes Liquid Glass sin afectar el rendimiento ni las fórmulas.
- **No verificado en esta fase**: Capturas visuales de navegador (se ejecutarán en Fase 6).
- **Cómo probar en local**: Abrir `http://localhost:8000/` en el navegador y alternar el botón de tema `🌙 Oscuro / ☀️ Claro` en la barra superior; comprobar también la barra lateral flotante y el modal de calculadora rápida.
- **Hash del commit de cierre**: `edd6e5e` (`Fase 1: Fundacion de diseno Liquid Glass, modo claro/oscuro y capas flotantes`)

## Fase 2 — Calculadora Científica
- **Qué cambió**:
  - En `js/engine/math-parser.js` se agregó soporte para el símbolo de grados `°` según el modo angular (`DEG` mantiene el valor en grados para evitar doble conversión trigonométrica; `RAD` convierte `v * π / 180`), `autoCloseParens()` para cerrar paréntesis faltantes y mensajes de error descriptivos en español (`Falta el argumento en sin()`, `Falta el argumento de sin`, `Hay un paréntesis vacío ()`, etc.).
  - En `js/tools/calculator.js` se mejoró la calculadora manteniendo el `<input type="text">`: seguimiento e inserción en la posición exacta del cursor (`insertAtCursor`), borrado de tokens completos con `⌫` (`deleteTokenBeforeCursor`), autocierre de paréntesis al evaluar, visualización del error específico del parser, botón `°`, catálogo de funciones por 4 categorías (`Trigonométricas`, `Exp / Log / Raíces`, `Constantes`, `Otras`) con *bottom sheet* en móvil (`<= 640px`), e historial con botón `"Editar"` (clic en fila) y `"Usar res."` para insertar el resultado en el cursor.
  - En `css/tools.css` y `css/responsive.css` se eliminaron los estilos en línea de la calculadora, se adaptó el contraste a claro/oscuro y se garantizó una altura táctil mínima de `44px` en todos los botones en móvil (`<= 480px`).
  - Se añadieron pruebas unitarias en `tests/calculator.test.js` para las nuevas reglas.
- **Archivos**: `js/engine/math-parser.js`, `js/tools/calculator.js`, `js/app.js`, `css/tools.css`, `css/responsive.css`, `tests/calculator.test.js`.
- **Hallazgos resueltos**: Todos los problemas reales de usabilidad de la calculadora (inserción en cursor, borrado de tokens, cierre automático de paréntesis, grados `°`, mensajes específicos del parser, catálogo categorizado / bottom sheet móvil, historial reutilizable y botones `>= 44px`).
- **No verificado en esta fase**: Capturas visuales en navegador (se ejecutarán en Fase 6).
- **Cómo probar en local**: Ejecutar `node --test tests/`; abrir la Calculadora Científica (desde la barra lateral o el botón rápido de cabecera), escribir `sin(30°` en modo `RAD` o `DEG` y pulsar `=`, probar `⌫` tras `arcsen(`, abrir `ƒ(x) Funciones` en ancho de `390px` y `1280px`, y reutilizar un elemento del historial.
- **Hash del commit de cierre**: `f0448ff` (`Fase 2: Mejoras de calculadora cientifica, soporte de grados y panel de funciones`)

## Fase 3 — Experiencia Móvil y Graficador
- **Qué cambió**:
  - Se implementó `findRemovableDiscontinuities` en `js/engine/math-parser.js` para detectar automáticamente discontinuidades removibles (`0/0`) en cualquier expresión con divisiones, diferenciándolas de asíntotas y saltos finitos.
  - En `js/tools/grapher.js` se completó el trazado de círculos abiertos sobre todas las discontinuidades removibles visibles (interrumpiendo la curva en el hueco) sin depender de la posición de `x₀`, y se actualizó el texto de ayuda para reflejar arrastre táctil y pellizco de dos dedos.
  - En `js/tools/lesson-graphs.js` se agregó soporte táctil (`touchstart`/`touchmove`/`touchend`/`touchcancel`), detección automática de huecos removibles y corrección del bug que dibujaba círculos abiertos falsos sobre funciones continuas.
  - En `css/tools.css` y `css/responsive.css` se compactó la cabecera móvil (`<= 480px`), se añadió `touch-action: none` al lienzo de lecciones y se amplió la altura útil de `.canvas-wrapper` y `.lesson-canvas-box` en móvil.
  - Se crearon pruebas unitarias en `tests/discontinuities.test.js`.
- **Archivos**: `js/engine/math-parser.js`, `js/tools/grapher.js`, `js/tools/lesson-graphs.js`, `css/tools.css`, `css/responsive.css`, `tests/discontinuities.test.js`.
- **Hallazgos resueltos**: Cobertura completa de círculos abiertos en discontinuidades removibles, textos táctiles en graficador, gestos táctiles en gráficas de lección, header más compacto y mayor altura útil del canvas en móvil.
- **No verificado en esta fase**: Pruebas en pantalla táctil física y capturas headless (se harán en Fase 6).
- **Cómo probar en local**: Ejecutar `node --test tests/`; abrir el Graficador con `(x^2 - 4)/(x - 2)` o `(x^2 - 9)/(x^2 - x - 6)` y verificar el círculo abierto en `x = 2` y `x = 3` aunque `x₀` sea otro punto; en la lección de Límites 1 alternar entre `(x^2 - 4)/(x - 2)` y `x^2 - 2*x + 1` para confirmar que solo la primera muestra hueco.
- **Hash del commit de cierre**: `202a017` (`Fase 3: Huecos en discontinuidades removibles, gestos tactiles y optimizacion movil`)

## Fase 4 — Rediseño Liquid Glass del Resto de la App
- **Qué cambió**:
  - Se rediseñaron `css/components.css` y `css/tools.css` con la paleta claro/oscuro, bordes amplios (`--radius-glass` / `--radius-xl`), cápsulas (`--radius-full`) y variables semánticas para el Dashboard, tarjetas de materias, lecciones de 9 etapas, bloques de fórmulas KaTeX, ejercicios, evaluaciones, graficador, editor de expresiones y teclado visual de 6 categorías, manteniendo **cero `backdrop-filter`** sobre canvas, fórmulas y tarjetas repetidas.
  - Se adaptó `css/print.css` para que la hoja imprimible `.fs-printable-sheet` fuerce papel blanco sin vidrio, blur ni fondos oscuros tanto en pantalla (incluso con modo oscuro activo) como al imprimir en `@media print` (ocultando también `body::before`).
  - Se corrigieron los dos hallazgos adicionales de UI en `js/app.js` y `css/components.css`: `pt.exDone`/`pt.exTotal` en "Temas Pendientes y Ruta Sugerida" (evitando `undefined/undefined`) y la definición de `.mistake-correct` y `.mistake-why`.
  - Se migraron a clases CSS los estilos en línea estáticos de las plantillas modificadas en `js/app.js`, `js/tools/grapher.js` y `js/tools/lesson-graphs.js`, actualizando los selectores correspondientes en `css/responsive.css`.
- **Archivos**: `css/components.css`, `css/tools.css`, `css/print.css`, `css/responsive.css`, `js/app.js`, `js/tools/grapher.js`, `js/tools/lesson-graphs.js`.
- **Hallazgos resueltos**: Rediseño completo claro/oscuro, corrección de `undefined/undefined` en Temas Pendientes, estilizado real de errores frecuentes (`.mistake-correct`/`.mistake-why`), limpieza de estilos inline en componentes tocados y blindaje de `print.css`.
- **No verificado en esta fase**: Capturas visuales de todas las vistas (se ejecutarán en Fase 6).
- **Cómo probar en local**: Abrir `http://localhost:8000/`, alternar entre modo claro y oscuro y recorrer Dashboard (comprobar Temas Pendientes con conteo real de ejercicios), una lección con tarjetas de errores frecuentes, Formularios Imprimibles y Herramientas.
- **Hash del commit de cierre**: `6d0b886` (`Fase 4: Rediseno Liquid Glass de tarjetas, lecciones, ejercicios y panel de progreso`)

## Fase 5 — Rigor Didáctico y Conexión Teoría ↔ Graficador
- **Qué cambió**:
  - En `js/data/curriculum-part2.js` (`lim-1`): se formalizó la definición $\varepsilon$-$\delta$ con cuantificadores ($\forall \varepsilon > 0, \exists \delta = \delta(\varepsilon) > 0$), dependencia explícita $\delta(\varepsilon)$, entorno perforado y el **Teorema de Unicidad del Límite** en explicación teórica, conceptos y formulario.
  - En `js/data/curriculum-part2.js` (`lim-4`): se precisó la clasificación de discontinuidades en **evitable (removible)**, **de salto finito (primera especie)** y **esencial (segunda especie: divergencia infinita u oscilación)**.
  - En `js/data/curriculum-part3.js` (`der-1`): se ajustó la terminología histórica del cociente incremental (Fermat, Newton y Leibniz), se desarrollaron ejemplos concretos de funciones continuas no derivables ($|x|$ con derivadas laterales $-1$ y $+1$, cúspide $x^{2/3}$ y tangente vertical $\sqrt[3]{x}$), y se añadió el preset de `|x|` en `x₀ = 0` al laboratorio gráfico.
  - En `js/app.js` y temas de Cálculo: se añadieron botones contextuales `"📈 Ver en graficador"` en conceptos, fórmulas y ejemplos resueltos, además de un acceso directo al tema dentro de la Etapa 4.
  - Se documentó cada cambio de texto (archivo, línea, antes y después) en `docs/CAMBIOS_CONTENIDO.md` y se agregaron pruebas de integridad curricular en `tests/curriculum.test.js`.
- **Archivos**: `js/data/curriculum-part2.js`, `js/data/curriculum-part3.js`, `js/app.js`, `docs/CAMBIOS_CONTENIDO.md`, `tests/curriculum.test.js`.
- **Hallazgos resueltos**: Definición $\varepsilon$-$\delta$ rigurosa, unicidad del límite, clasificación completa de discontinuidades, ejemplos de funciones continuas no derivables, precisión histórica y conexión Teoría ↔ Graficador.
- **No verificado en esta fase**: Renderizado KaTeX visual de las nuevas fórmulas en navegador (se verificará en Fase 6).
- **Cómo probar en local**: Ejecutar `node --test tests/`; abrir el módulo **Límites** (temas 1 y 4) y **Derivadas** (tema 1), revisar la Etapa 3 y 4 y pulsar los botones `"📈 Ver en graficador"` en tarjetas de conceptos, fórmulas y pestaña de Ejemplos.
- **Hash del commit de cierre**: `59bc847` (`Fase 5: Rigor didactico en calculo y enlaces Ver en graficador`)

## Fase 6 — Pulido: Accesibilidad, Contraste, Rendimiento y Verificación Visual
- **Qué cambió**:
  - **Atributos ARIA y semántica**: en `index.html`, se añadieron `aria-label`, `aria-expanded` y `aria-controls` en `#btn-open-sidebar`; `aria-hidden="true"` en `.header-search-icon`; `role="combobox"`, `aria-expanded`, `aria-controls="global-search-dropdown"` y `aria-label` en `#global-search-input`; `role="listbox"` en `#global-search-dropdown`; y `role="dialog"`, `aria-modal="true"`, `aria-labelledby="quick-modal-title"` en `#quick-tool-modal`.
  - **Foco visible global**: en `css/variables.css`, se definió `:focus-visible` (`outline: 2.5px solid var(--border-focus); outline-offset: 2px;`) para botones, enlaces, tarjetas interactivas y controles, manteniendo la nitidez en inputs/textarea/select.
  - **Navegación por teclado y Escape**: en `js/app.js`, se añadió el helper `makeKeyboardClickable` (`tabindex="0"`, `role="button"` si aplica, activación con `Enter` y `Espacio`) para tarjetas `.module-card`, `.dash-tool-box` y opciones del buscador `.search-result-item`; se migraron `#bc-home` y `#bc-home-tool` de `<span style="cursor:pointer;">` a `<button type="button" class="breadcrumb-home-btn">` (con estilo en `css/layout.css`); se añadió `role="tablist"` / `role="tab"` / `aria-selected` en `.learning-tabs`; y `Escape` cierra el menú móvil, el buscador y el modal de calculadora rápida.
  - **Accesibilidad en Calculadora**: en `js/tools/calculator.js`, las entradas del historial `.calc-history-item` recibieron `tabindex="0"`, `role="button"` y soporte de teclado `Enter`/`Espacio`, y se añadió cierre con `Escape` en fase de captura para cerrar el catálogo de funciones/bottom sheet antes que el modal padre.
  - **Auditoría de rendimiento (`backdrop-filter`)**: se comprobó con búsqueda en todos los archivos `css/*.css` que `backdrop-filter` solo se aplica en capas flotantes (`.sidebar`, `.top-header`, `.sidebar-overlay`, `.search-results-dropdown`, `.quick-modal-backdrop`, `.quick-modal-window`, `.calc-fn-sheet-backdrop`, `.calc-fn-sheet`) y **nunca** sobre canvas, fórmulas KaTeX ni tarjetas repetidas.
  - **Verificación headless real**: con servidor local `python -m http.server 8000` y Chrome headless via CDP, se comprobaron 0 errores de consola/runtime, `scrollWidth <= innerWidth` en escritorio (1280×800) y móvil (390×844) en claro y oscuro, renderizado de 85 nodos KaTeX en Límites, detección y trazo del hueco en `(2, 4)` para `(x^2 - 4)/(x - 2)`, cálculo de `sin(30°) = 0.5` y altura real de tecla `44px` en el teclado móvil. Se guardaron 6 capturas en `docs/capturas/`.
- **Archivos**: `index.html`, `css/variables.css`, `css/layout.css`, `js/app.js`, `js/tools/calculator.js`, `docs/CAMBIOS.md`, `docs/capturas/*.png`.
- **Hallazgos resueltos**: Navegación por teclado y lectores de pantalla (ARIA/foco visible), limpieza de estilos inline residuales en breadcrumbs, contraste y no-desbordamiento validados en capturas reales a 390 px y 1280 px, y confirmación de uso acotado de `backdrop-filter`.
- **No verificado en esta fase**: Impresión física en impresora real ni navegación manual con lector de pantalla (NVDA/VoiceOver), aunque se verificaron los atributos ARIA, foco `:focus-visible`, `@media print` en CSS y las 6 capturas headless en Chromium.
- **Cómo probar en local**: Ejecutar `node --test tests/`; levantar `python -m http.server 8000`, abrir `http://localhost:8000/` en 1280 px y 390 px (claro y oscuro), recorrer Dashboard/lección/Calculadora/Graficador usando `Tab`, `Enter`, `Espacio` y `Escape`, e inspeccionar las capturas en `docs/capturas/`.
- **Hash del commit de cierre**: `7b827aa` (`Fase 6: Accesibilidad, navegacion por teclado, contraste y verificacion visual`)

---
## Ronda 2 — Expansión Móvil, Atmosférica, Índice Curricular, Animaciones y Rigor Universitario (desde `respaldo-pre-ronda2`)

## Fase 7 — Móvil, Háptica y Botón Ko-fi
- **Qué cambió**:
  - **Cabecera móvil (`css/responsive.css`)**: se reorganizó `.top-header` en 5 columnas y 2 filas en `<= 640px` (`☰ | buscador | 🧮` arriba y `Volver/ruta | racha | XP | tema` abajo), separando el botón de tema del buscador, manteniendo ancho útil del buscador (`220–290 px` según dispositivo) y áreas táctiles de `44×44 px`.
  - **Sistema háptico (`js/engine/haptics.js`)**: se creó `MatInteractiva.Haptics` y `MatInteractiva.Preferences` con patrones cortos y diferenciados (`light`, `confirm`, `correct`, `incorrect`, `achievement`) sobre `navigator.vibrate`, activos únicamente en `(pointer: coarse)` y desactivados cuando `prefers-reduced-motion: reduce` o cuando el usuario apaga `"Vibración"` en la clave separada `matematica_interactiva_preferencias_v1`. Conectado en `js/app.js` y `js/tools/calculator.js`.
  - **Interruptores y Ko-fi (`index.html`, `css/layout.css`, `css/print.css`)**: se añadieron en `.sidebar-footer` los interruptores `role="switch"` para `"Vibración"` y `"Fondo animado"`, más el enlace `"☕ Apóyame en Ko-fi"` a `https://ko-fi.com/edrx_ngl` (`target="_blank" rel="noopener noreferrer"`) con degradado coral WCAG AA (`#D93834 -> #B82824`, `>= 44 px`), ocultos al imprimir en `css/print.css`.
  - **Pruebas**: se añadió `tests/haptics-and-prefs.test.js` (3 pruebas).
- **Archivos**: `docs/PLAN_RONDA2.md`, `docs/DECISIONES.md`, `index.html`, `css/layout.css`, `css/responsive.css`, `css/print.css`, `js/engine/haptics.js`, `js/tools/calculator.js`, `js/app.js`, `tests/haptics-and-prefs.test.js`, `docs/CAMBIOS.md`, `docs/capturas/f7-*.png`.
- **No verificado en esta fase**: Vibración física en hardware táctil (Chromium headless emula la existencia de `navigator.vibrate`, pero la respuesta háptica física depende de un teléfono real; solo se verificó la detección de soporte, filtros de contexto y ausencia de errores).
- **Cómo probar en local**: Ejecutar `node --test tests/`; abrir `http://localhost:8000/` en anchos `360`, `390` y `430 px` (claro y oscuro) y abrir el menú lateral para comprobar los interruptores y el enlace Ko-fi.
- **Hash del commit de cierre**: `14a8cae` (`Fase 7: Header movil reorganizado, sistema haptico y boton Ko-fi`)

## Fase 8 — Fondo Matemático Animado Ambiental
- **Qué cambió**:
  - Se creó `js/engine/ambient-bg.js` (`MatInteractiva.AmbientBackground`) montado sobre `#ambient-math-canvas` fijo (`pointer-events: none; aria-hidden="true"; z-index: 0`) en `index.html` y estilizado en `css/layout.css` (elevando `.app-layout` a `z-index: 1`).
  - Se renderizan fórmulas y símbolos matemáticos (`π`, `∫`, `∑`, `√x`, `∞`, `lím`, `f'(x)`, `dy/dx`, `eˣ`, `sen x`, `2+2=4`, `x²`, `∀ε>0`, `∃δ>0`) en 3 planos de profundidad con velocidades suaves y opacidad entre `0.06` y `0.12`, diferenciando paleta para tema claro y oscuro.
  - Rendimiento y accesibilidad: máximo `14` partículas en móvil y `28` en escritorio, `devicePixelRatio` acotado a `1.5`, sin `blur`, pausa automática en `visibilitychange` cuando la pestaña está oculta y respaldo estático sin bucle `requestAnimationFrame` ante `prefers-reduced-motion: reduce`.
  - Conectado al interruptor `#btn-toggle-ambient` (`"✨ Fondo animado"`) guardado en `matematica_interactiva_preferencias_v1` y oculto en impresión (`css/print.css`).
  - Se añadió prueba unitaria de límites, opacidad y paletas en `tests/haptics-and-prefs.test.js`.
- **Archivos**: `js/engine/ambient-bg.js`, `index.html`, `css/layout.css`, `js/app.js`, `tests/haptics-and-prefs.test.js`, `docs/CAMBIOS.md`.
- **No verificado en esta fase**: Medición de FPS en dispositivo móvil físico de gama media (en Chromium headless se validará en Fase 13 junto al resto de métricas y capturas).
- **Cómo probar en local**: Ejecutar `node --test tests/`; abrir `http://localhost:8000/`, activar/desactivar `"✨ Fondo animado"` en la barra lateral, alternar tema claro/oscuro y comprobar que las fórmulas flotan detrás de la interfaz sin tapar ni restar contraste.
- **Hash del commit de cierre**: `5b25adc` (`Fase 8: Fondo matematico animado ambiental con control y accesibilidad`)

## Fase 9 — Nuevo Índice de Inicio y Mapa Curricular Completo
- **Qué cambió**:
  - Se creó `js/engine/curriculum-index.js` (`MatInteractiva.CurriculumIndex`) que construye dinámicamente desde `window.MatInteractiva.Curriculum` el catálogo de las 9 materias y todos sus temas con bloques formativos, prerrequisitos, estimación de tiempos de estudio, rutas sugeridas y motor de filtrado.
  - Se rediseñó `navigateToDashboard()` en `js/app.js` para incorporar: (1) barra destacada `"Continuar donde lo dejaste"` con progreso global; (2) dos **Rutas de Aprendizaje Sugeridas** con prerrequisitos visibles (Base y Pre-Cálculo / Cálculo Universitario); (3) **Mapa Curricular Completo** con buscador `#dash-map-filter`, filtros por bloque y tarjetas acordeón `<details>` (1 columna colapsable en móvil, cuadrícula de 2–3 columnas abiertas por defecto en `>= 1024 px` con accesos directos por tema a `Teoría`, `Ejemplos`, `Ejercicios` y `Quiz`); y (4) accesos directos a herramientas desde Hero, Mapa y Laboratorio.
  - Se añadió un **Índice interno de la lección** (`.lesson-toc-card`) dentro de `renderTheoryTab()` en `js/app.js` con salto suave hacia cada etapa (`#sec-etapa-1`..`#sec-etapa-7`).
  - Se añadieron estilos en `css/components.css` (sin `backdrop-filter` en tarjetas repetidas) y se registró el script en `index.html`.
  - Se añadieron pruebas unitarias del índice en `tests/curriculum.test.js`.
- **Archivos**: `js/engine/curriculum-index.js`, `js/app.js`, `css/components.css`, `index.html`, `tests/curriculum.test.js`, `docs/CAMBIOS.md`.
- **No verificado en esta fase**: Renderizado visual en capturas a 390 px y 1280 px del nuevo Dashboard (se verificará visualmente en la auditoría final de Fase 13).
- **Cómo probar en local**: Ejecutar `node --test tests/`; abrir `http://localhost:8000/`, revisar la barra "Continuar donde lo dejaste", recorrer las Rutas Sugeridas, escribir términos en el filtro del Mapa Curricular (`"Riemann"`, `"racionalización"`, `"Bloque III"`) y abrir cualquier tema para probar su índice interno.
- **Hash del commit de cierre**: `57b3ae7` (`Fase 9: Nuevo indice de inicio con rutas sugeridas y mapa curricular completo`)

## Fase 10 — Animaciones Demostrativas NO Interactivas
- **Qué cambió**:
  - Se creó `js/tools/demo-animations.js` (`MatInteractiva.DemoAnimations`), componente puramente observacional (sin sliders, inputs ni arrastre): únicamente controles de `Reproducir/Pausar`, `Reiniciar` y barra de progreso accesible.
  - Se separó la lógica matemática pura (`evaluateAnimationModel(id, t)`) del renderizado Canvas 2D HD (`devicePixelRatio`, adaptación automática claro/oscuro, pausa en `visibilitychange`, arranque/pausa mediante `IntersectionObserver`, redibujado con `ResizeObserver` y estado final estático completo cuando `prefers-reduced-motion` está activo).
  - Se implementaron 9 modelos demostrativos: en **Límites** (`lim-aprox-tabla` con hueco y tabla progresiva, `lim-salto-infinito`, `lim-epsilon-banda`), en **Derivadas** (`der-razon-promedio`, `der-secante-tangente`, `der-construccion-fprima` f y f' sincronizadas, `der-velocidad-instantanea`, `der-no-derivable` |x| y ∛x) y en **Integrales** (`int-suma-riemann` de n=2 a 64).
  - Se integró en `index.html`, `css/components.css`, `js/app.js` (Etapa 5 `#sec-etapa-5`) y se enlazó `demoAnimations` en `lim-1..4`, `der-1..2`, `int-1`, `int-3` y `calc-1`.
  - Se añadieron pruebas matemáticas de los 9 modelos en `tests/demo-animations.test.js`.
- **Archivos**: `js/tools/demo-animations.js`, `css/components.css`, `index.html`, `js/app.js`, `js/data/curriculum-part2.js`, `js/data/curriculum-part3.js`, `tests/demo-animations.test.js`, `docs/CAMBIOS.md`.
- **No verificado en esta fase**: Inspección visual en navegador headless de los lienzos montados en pantalla (se validará en Fase 13; el modelo numérico y la ausencia de errores fueron probados por `node --test`).
- **Cómo probar en local**: Ejecutar `node --test tests/`; abrir **Límites 1**, **Derivadas 1**, **Derivadas 2** o **Integrales 1** y desplazarse a la **Etapa 5** para observar el avance automático, tablas vivas, subtítulos y botones de Reproducir/Pausar/Reiniciar.
- **Hash del commit de cierre**: `7f88fef` (`Fase 10: Componente de animaciones demostrativas no interactivas para limites, derivadas e integrales`)

## Fase 11 — Profundización Universitaria: Razón de Cambio y Función Derivada
- **Qué cambió**:
  - En `js/app.js` y `css/components.css`: se agregó el renderizado de bloques estructurados de teoremas y demostraciones (`th.theorems`, `#sec-teoremas`), con hipótesis explícitas, enunciado y `<details class="proof-collapsible">` (colapsable por defecto en móvil `< 1024px` y abierto en `>= 1024px`), además de acceso directo desde el índice interno de la lección.
  - En `js/data/curriculum-part3.js` (`der-1` a `der-4`): ampliación de nivel universitario cubriendo razón promedio vs. instantánea con unidades y aplicaciones (Física, Economía, Biología/Química, Geometría), las dos formas equivalentes de definición y derivadas laterales, $\operatorname{Dom}(f')\subseteq\operatorname{Dom}(f)$, notaciones (Lagrange, Leibniz, Newton, Cauchy), linealización y diferencial, demostración de derivable $\implies$ continua y catálogo completo de 4 casos de no derivabilidad, deducciones paso a paso desde definición ($c, x, x^2, x^n, 1/x, \sqrt{x}, \operatorname{sen} x, e^x$), reglas de linealidad/producto/cociente/cadena con demostraciones e hipótesis, Teorema de Fermat, Teorema del Valor Medio de Lagrange y Corolario de Monotonía. Todos los temas alcanzaron $\ge 3$ ejemplos resueltos y se añadieron ejercicios nuevos con IDs nuevos (`der-1-ex4`, `der-1-ex5`, `der-2-ex4`) sin tocar IDs previos.
  - Se creó `tests/curriculum-math-verification.test.js` verificando con código todos los resultados numéricos/simbólicos y respuestas de ejercicios, y se registró el detalle en `docs/CAMBIOS_CONTENIDO.md`.
- **Archivos**: `js/app.js`, `css/components.css`, `js/data/curriculum-part3.js`, `tests/curriculum-math-verification.test.js`, `docs/CAMBIOS_CONTENIDO.md`, `docs/CAMBIOS.md`.
- **No verificado en esta fase**: Renderizado KaTeX en navegador de las nuevas demostraciones en móvil vs. escritorio (se verificará visualmente en Fase 13).
- **Cómo probar en local**: Ejecutar `node --test tests/`; abrir `http://localhost:8000/`, entrar al módulo **Derivadas** (temas 1 a 4), recorrer las secciones teóricas, desplegar los bloques de demostraciones y comprobar los nuevos ejemplos y ejercicios.
- **Hash del commit de cierre**: `127a9cd` (`Fase 11: Profundizacion universitaria en razon de cambio, funcion derivada, teoremas y demostraciones`)

## Fase 12 — Ampliación de Rigor, Teoremas y Ejemplos en el Resto de Materias
- **Qué cambió**:
  - Se ampliaron los **20 temas restantes** (completando junto a Fase 11 la cobertura del **100 % de los 24 temas** de las 9 materias, sin temas omitidos):
    - **Cálculo y Álgebra** (`lim-1..4`, `int-1..3`, `calc-1..2`, `alg-1..3`): elevados a $\ge 3$ ejemplos resueltos paso a paso por tema, más teoremas formales con hipótesis y demostraciones (Unicidad del límite, Cancelación en entorno perforado, $\lim c/x^k=0$, Sándwich, Constante de integración, Integración por partes, TFC I y II / Barrow, Área entre curvas, Separación de variables, Teorema del Factor, Conjugado y Fórmula General Cuadrática por completación de cuadrados).
    - **Aritmética, Geometría, Trigonometría y Funciones** (`arit-1..2`, `geo-1..2`, `trig-1..2`, `func-1..2`): elevados a $\ge 2\text{–}3$ ejemplos resueltos paso a paso y teoremas con hipótesis y demostraciones (exponentes racionales, equivalencia en $\mathbb{Q}$, Teorema de Pitágoras, ortogonalidad $m_1m_2=-1$, medida en radianes, identidad pitagórica trigonométrica, biyectividad inversa y logaritmos).
  - Se amplió `tests/curriculum-math-verification.test.js` verificando con código todos los ejemplos numéricos/simbólicos nuevos, la presencia de teoremas en los 24 temas y la validez de todas las respuestas de ejercicios.
  - Se documentó cada adición en `docs/CAMBIOS_CONTENIDO.md`.
- **Archivos**: `js/data/curriculum-part1.js`, `js/data/curriculum-part2.js`, `js/data/curriculum-part3.js`, `tests/curriculum-math-verification.test.js`, `docs/CAMBIOS_CONTENIDO.md`, `docs/CAMBIOS.md`.
- **No verificado en esta fase**: Renderizado visual en navegador de los nuevos bloques en pantalla pequeña y escritorio (se comprobará en Fase 13).
- **Cómo probar en local**: Ejecutar `node --test tests/`; abrir cualquier materia en `http://localhost:8000/` y revisar los nuevos bloques de teoremas/demostraciones en Etapa 3 y los ejemplos resueltos adicionales en Etapa 6.
- **Hash del commit de cierre**: `79727eb` (`Fase 12: Ampliacion de rigor, teoremas y ejemplos verificados en todas las materias`)

### Fase 13 — Pulido responsive móvil vs. laptop, accesibilidad y verificación visual 360–1440 px
- **Qué cambió y por qué**:
  - Contención horizontal global para fórmulas largas en pantalla angosta (`max-width: 100%; overflow-x: auto;` en `.katex-display`, `.math-block`, `.formula-expression` y `.step-math-work` en `css/components.css`) evitando desbordes en viewports de 360–430 px.
  - Cuadrícula de dos columnas para tarjetas de teoremas en escritorio (`@media (min-width: 1024px)` sobre `.theorems-grid`) en `css/components.css`, aprovechando el ancho de laptop junto con el layout en columnas de las animaciones y el índice de inicio.
  - Respuesta háptica ligera (`haptic('light')`) al abrir o cerrar `<summary class="proof-summary">` de demostraciones colapsables en `js/app.js`.
  - Verificación cruzada en Chromium headless a `360, 390, 430, 768, 1280 y 1440 px` en modo claro y oscuro (`24` comprobaciones en total, `0` desbordamientos horizontales, `0` errores de consola/runtime) y captura/inspección visual de `7` pantallas clave en `docs/capturas/r2-*.png`.
  - Comprobación estática de reglas: `backdrop-filter` restringido únicamente a capas flotantes (`layout.css`, `tools.css`, más `none !important` en `print.css` y `variables.css`), y cero estilos en línea estáticos añadidos en la Ronda 2.
- **Estado y cobertura**: Completo (`28/28` pruebas en verde con `node --test tests/`, `INDEX_HTML_OK (25 assets)`). En `der-1`, se confirmó `<details class="proof-collapsible">` cerrado por defecto en `360 px` (`0/3` abiertos) y abierto en `1440 px` (`3/3` abiertos), con `4` tarjetas de animación demostrativa y `228` nodos KaTeX renderizados. También se verificó la pausa del fondo animado al desactivar su interruptor (`ambientRunningAfterOff: false, ambientPausedAfterOff: true`).
- **Archivos**: `css/components.css`, `js/app.js`, `docs/capturas/r2-dashboard-1280-claro.png`, `docs/capturas/r2-dashboard-1280-oscuro.png`, `docs/capturas/r2-dashboard-390-claro.png`, `docs/capturas/r2-mapa-390-claro.png`, `docs/capturas/r2-der1-teoremas-1440-claro.png`, `docs/capturas/r2-der1-anim-1440-claro.png`, `docs/capturas/r2-der1-anim-360-oscuro.png`, `docs/CAMBIOS.md`.
- **No verificado en esta fase**: Vibración física real en hardware táctil móvil (solo se verificó detección `navigator.vibrate`, compuerta `pointer: coarse` / `prefers-reduced-motion` y ausencia de errores en Chromium headless), lectores de pantalla externos (NVDA / VoiceOver) ni impresión física en papel.
- **Cómo probar en local**: Ejecutar `node --test tests/`; servir con `npx http-server -p 8000` (o `python -m http.server 8000`) y abrir `http://localhost:8000/` en viewports móviles (`360–430 px`) y de escritorio (`1280–1440 px`), alternando tema claro/oscuro, interruptores del menú lateral y vista de impresión (`Ctrl+P`).
- **Hash del commit de cierre**: pendiente de confirmación inmediata tras este registro (`4b380f2`, etiquetado como `respaldo-pre-ronda3`).

---
## Ronda 3 — MateTic v1.2.3: Versionado, Branding, Offline-First, Ajustes, Precisión y Gráficas Móviles (desde `respaldo-pre-ronda3`)

## Fase 14 — Versionado único y política automática
- **Qué cambió**:
  - Se creó `js/version.js` como única fuente de verdad compartida entre ventana (`window.MatInteractiva.Version`) y Service Worker (`globalThis.MatInteractivaVersion`), exponiendo `APP_NAME = "MateTic"`, `APP_TAGLINE = "Matemáticas Interactivas"`, `APP_VERSION = "1.2.3"`, `APP_RELEASE_DATE = "2026-11-17"`, `STUDIO_NAME = "ALPA Studio"`, `STUDIO_MEANING = ""`, el arreglo ordenado `RELEASE_NOTES` y los helpers puros `isValidSemver`, `compareSemver`, `getCacheName` y `resolveUpdateNoticeState`.
  - Se crearon `docs/POLITICA_VERSIONES.md` y `AGENTS.md` en la raíz documentando la regla obligatoria SemVer y automatización de versión/precache.
  - Se implementaron `scripts/bump-version.mjs` y `scripts/update-precache.mjs`, generando `js/precache-manifest.js` e integrando `sw.js` con derivación automática de caché (`matetic-v1.2.3`).
  - Se cargó `js/version.js` en `index.html` antes que todos los scripts propios y se creó `tests/version-consistency.test.js` (4 pruebas nuevas).
- **Archivos**: `js/version.js`, `js/precache-manifest.js`, `sw.js`, `scripts/bump-version.mjs`, `scripts/update-precache.mjs`, `docs/POLITICA_VERSIONES.md`, `AGENTS.md`, `docs/PLAN_RONDA3.md`, `docs/DECISIONES.md`, `docs/CAMBIOS.md`, `index.html`, `tests/version-consistency.test.js`.
- **No verificado en esta fase**: Despliegue real del Service Worker en navegador (se verificará en Fase 20) y renombrado global a MateTic en plantillas/textos (se ejecutará en Fase 15).
- **Cómo probar en local**: Ejecutar `node --test tests/` y `node scripts/update-precache.mjs`; para futuras versiones, `node scripts/bump-version.mjs patch "Nota de prueba"`.
- **Hash del commit de cierre**: `48754d3` (`Fase 14: Sistema de versionado unico v1.2.3, politica automatica y scripts`)

## Fase 15 — Renombrado integral a MateTic
- **Qué cambió**:
  - Se renombró la plataforma visible a **MateTic** (*Matemáticas Interactivas*, desarrollado por **ALPA Studio**) en `<title>`, `<meta name="description">`, barra lateral (`.brand-title` y `.brand-subtitle`) en `index.html`, saludo principal y `syncAppBrand()` en `js/app.js` (leyendo `APP_NAME` y `APP_TAGLINE` desde `js/version.js`).
  - Se actualizaron los encabezados y pies de página imprimibles de `js/tools/formula-sheets.js` para leer `APP_NAME`, `APP_TAGLINE` y `STUDIO_NAME` dinámicamente.
  - Se actualizaron las cabeceras de comentarios en los `23` archivos de `js/` y `css/`, además de `README.md` y los títulos principales de `docs/` (`DECISIONES.md`, `PLAN.md`, `PLAN_RONDA2.md`, `CAMBIOS.md` con nota de transición conservando las entradas históricas sin editar).
  - Se mantuvieron intactas las claves de `localStorage` (`matematica_interactiva_progreso_v1`, `matematica_interactiva_tema_v1`, `matematica_interactiva_preferencias_v1`) y el namespace interno `window.MatInteractiva`.
  - Se creó `tests/branding.test.js` verificando la ausencia del nombre anterior y la preservación de identificadores internos.
- **Archivos**: `index.html`, `js/app.js`, `js/tools/formula-sheets.js`, archivos `js/**/*.js` y `css/*.css` (cabeceras), `README.md`, `docs/DECISIONES.md`, `docs/PLAN.md`, `docs/PLAN_RONDA2.md`, `docs/CAMBIOS.md`, `tests/branding.test.js`.
- **No verificado en esta fase**: Renderizado visual del nuevo título en navegador ni impresión física de formularios con el membrete renovado (se verificará en Fase 22).
- **Cómo probar en local**: Ejecutar `node --test tests/`; abrir `http://localhost:8000/` y comprobar el título de pestaña, marca lateral y encabezado de formularios imprimibles.
- **Hash del commit de cierre**: `45784ec` (`Fase 15: Renombrado integral de la plataforma a MateTic`)

## Fase 16 — Funcionamiento sin internet: KaTeX y MathLive locales
- **Qué cambió**:
  - Se empaquetaron localmente desde el registro oficial mediante `npm pack` (en carpeta temporal externa) las mismas versiones exactas `katex@0.16.9` y `mathlive@0.101.2`, sin agregar `package.json` ni `node_modules` al proyecto.
  - En `vendor/katex/` se incluyeron `katex.min.js`, `katex.min.css` (con las reglas `@font-face` editadas para conservar únicamente `.woff2`), `LICENSE` (MIT) y `fonts/*.woff2` (`20` fuentes).
  - En `vendor/mathlive/` se incluyeron `mathlive.min.js` (sanitizados `2` literales informativos en mensajes de consola hacia unpkg/npmjs sin alterar comportamiento), `mathlive-static.css`, `LICENSE` (MIT) y `fonts/*.woff2` (`20` fuentes). Se creó `vendor/VENDOR.md` con versiones, origen, licencia y hashes SHA-256 de los `46` archivos (`1,622,839 bytes` / `1.55 MiB`).
  - En `js/engine/math-input.js` se agregó `configureMathLiveGlobals()` (ejecutado al cargar y en `customElements.whenDefined('math-field')` antes de instanciar ningún `<math-field>`) fijando `soundsDirectory = null`, `keypressSound = null`, `plonkSound = null`, `computeEngine = null` y validando rutas locales relativas para fuentes.
  - En `index.html` se sustituyeron los cuatro enlaces CDN de `cdn.jsdelivr.net` por rutas relativas a `vendor/` sin `crossorigin`.
  - Se creó `tests/no-external-requests.test.js` y se regeneró `js/precache-manifest.js` (`73 recursos, 2.63 MiB`).
- **Verificación real sin red (Chromium headless)**:
  - Con bloqueo CDP de toda petición externa (`Fetch.enable`) sirviendo incluso en una subcarpeta simulada (`/matetic-app/`): `EXTERNAL_ATTEMPTS: []`, `FAILED_REQUESTS: []`, `CONSOLE_ERRORS: []`, `<math-field>` definido con Shadow DOM (`mfCount: 5, mfHasShadow: true`), `fontsCount: 40`, `katexNodes: 228` en `der-1`, calculadora `sin(30°) = 0.5` y graficador `(x^2 - 4)/(x - 2)` operativos.
- **Archivos**: `vendor/VENDOR.md`, `vendor/katex/**`, `vendor/mathlive/**`, `index.html`, `js/engine/math-input.js`, `js/precache-manifest.js`, `tests/no-external-requests.test.js`, `docs/DECISIONES.md`, `docs/CAMBIOS.md`.
- **No verificado en esta fase**: Almacenamiento persistente offline mediante Service Worker tras cerrar red en navegador (se completará en Fase 20).
- **Cómo probar en local**: Ejecutar `node --test tests/`; abrir la app en `http://localhost:8000/` con las DevTools en modo *Offline* o bloqueo externo y revisar lecciones, `<math-field>`, Calculadora y Graficador.
- **Hash del commit de cierre**: `e23bb07` (`Fase 16: Integracion local sin internet de KaTeX 0.16.9 y MathLive 0.101.2`)

## Fase 17 — Panel de Ajustes y optimización de cabecera móvil
- **Qué cambió**:
  - Se amplió `MatInteractiva.Preferences` en `js/engine/haptics.js` sobre la clave existente `matematica_interactiva_preferencias_v1` con `showThemeButton`, `lastSeenVersion` y `graphGestureHintSeen`, conservando tolerancia retroactiva a configuraciones guardadas antiguas y añadiendo `resetPreferences()` sin alterar nunca `matematica_interactiva_progreso_v1`.
  - Se retiraron los interruptores sueltos de la barra lateral y se incorporó el botón `⚙️ Ajustes` al final de `.sidebar-footer` en `index.html` y `css/layout.css` para abrir el diálogo accesible `#settings-modal` (bottom sheet en móvil `<= 640 px`, diálogo centrado Liquid Glass en escritorio/tablet, con `role="dialog"`, `aria-modal`, foco atrapado, cierre con `Escape` y retorno de foco).
  - En Ajustes se agruparon **Experiencia** (Vibración con aviso `"No disponible en este dispositivo"` cuando no hay `navigator.vibrate`, Fondo animado y selector `Automático / Claro / Oscuro`), **Interfaz** (interruptor `"Mostrar botón de cambio de tema"` con clase `.is-hidden-by-pref`), **Aplicación** (estado offline, fila de instalación, versión leída de `APP_NAME` y `APP_VERSION`, acceso a novedades y crédito `ALPA Studio`) y `"Restablecer preferencias"` con confirmación.
  - En `css/responsive.css` se movió el header móvil de dos filas a `@media (max-width: 767px)`, ocultando `.header-breadcrumb` de forma accesible sin `display: none` (`visually-hidden`) y reacomodando `Volver`, racha, XP y tema en la fila 2; en `>= 768 px` el header conserva su disposición en una sola fila.
  - Se ocultaron Ajustes y sus disparadores en `css/print.css` y se amplió `tests/haptics-and-prefs.test.js`.
- **Verificación headless (`360, 390, 430, 768 y 1280 px`)**:
  - `0` desbordamientos horizontales (`scrollW <= innerW` en todos los anchos), `0` errores de consola/runtime, botones móviles `>= 44 px`, `bcWidth: 1, bcHeight: 1` en `< 768 px` frente a fila única en `768 px` y `1280 px`, alternancia funcional de `showThemeButton` y cierre con `Escape`.
- **Archivos**: `js/engine/haptics.js`, `index.html`, `js/app.js`, `css/layout.css`, `css/components.css`, `css/responsive.css`, `css/print.css`, `tests/haptics-and-prefs.test.js`, `js/precache-manifest.js`, `docs/CAMBIOS.md`.
- **No verificado en esta fase**: Vibración física real en dispositivo táctil, botón de instalación PWA y visor de novedades (se completarán en Fases 18 y 20).
- **Cómo probar en local**: Ejecutar `node --test tests/`; abrir `http://localhost:8000/` en móvil (`360–430 px`), tablet (`768 px`) y escritorio (`1280 px`), pulsar `⚙️ Ajustes` en el menú lateral y probar los interruptores, tema y teclado (`Tab`, `Shift+Tab`, `Escape`).
- **Hash del commit de cierre**: `92dc345` (`Fase 17: Panel de Ajustes accesible y optimizacion de header movil`)

## Fase 18 — Aviso emergente de actualización por versión
- **Qué cambió**:
  - Se agregó el diálogo accesible `#whats-new-modal` (bottom sheet en móvil, modal Liquid Glass centrado en escritorio, oculto en `css/print.css`) en `index.html`, `css/components.css` y `js/app.js`.
  - Al iniciar, `maybeAutoShowWhatsNew()` consulta `MatInteractiva.Version.resolveUpdateNoticeState` comparando `APP_VERSION` con `lastSeenVersion` en `matematica_interactiva_preferencias_v1`.
  - Se muestra una única vez en primera instalación (guardado vacío) o cuando cambia de versión, listando desde la última vista hasta un máximo de `3` versiones de más nueva a más antigua (con botón `"Ver más en Ajustes"` para ver el historial completo).
  - Si ya hay otro diálogo abierto, espera a que se cierre antes de mostrarse; si `localStorage` falla, la bandera de sesión `whatsNewShownThisSession` evita bucles garantizando máximo una aparición por sesión. Respeta háptica (`confirm`/`light`) y `prefers-reduced-motion`, y guarda `lastSeenVersion` al pulsar `"✓ Entendido"`, `Escape` o el fondo.
  - Se añadieron pruebas en `tests/version-consistency.test.js` cubriendo todos los casos (primera vez, misma versión, salto único, múltiples versiones saltadas y `localStorage` inaccesible).
- **Archivos**: `index.html`, `css/components.css`, `js/app.js`, `tests/version-consistency.test.js`, `js/precache-manifest.js`, `docs/CAMBIOS.md`.
- **No verificado en esta fase**: Renderizado visual en navegador del modal de novedades (se verificará en Fase 22).
- **Cómo probar en local**: Ejecutar `node --test tests/`; en DevTools borrar `matematica_interactiva_preferencias_v1` (o fijar `lastSeenVersion: "1.0.0"`) y recargar `http://localhost:8000/` para ver el aviso automático una sola vez; luego abrirlo manualmente desde `⚙️ Ajustes > ✨ Novedades de esta versión`.
- **Hash del commit de cierre**: `cdf5526` (`Fase 18: Aviso emergente de actualizacion por version y visor de novedades`)

## Fase 19 — Avisos discretos de precisión numérica
- **Qué cambió**:
  - Se diseñó el componente desplegable `<details class="precision-notice no-print">` (cerrado por defecto, resumen `ⓘ Resultados aproximados`, borde y contraste AA, oculto al imprimir en `css/print.css`) con estilos en `css/components.css`.
  - En `js/tools/grapher.js`, `js/tools/calculator.js` (vista completa y calculadora rápida modal) y en Etapa 5 de cada lección (`js/app.js`, un único aviso compartido por lección) se redactaron avisos fieles al comportamiento real leído en `math-parser.js`, `grapher.js` y `lesson-graphs.js`: doble precisión IEEE 754 (~15–16 dígitos) y redondeo `formatNumber` (`3–4` u `8` decimales), derivada numérica centrada de 5 puntos (`h = 10⁻⁵`), integral por regla compuesta de Simpson (`n = 200`), muestreo horizontal cada `1.5 px`, detección aproximada de raíces (bisección en `250` subintervalos) y huecos (`0/0` con límites laterales a `10⁻⁴`/`10⁻⁵`), restricciones de dominio real, revisión del modo `DEG`/`RAD` y verificación analítica en evaluaciones críticas.
- **Archivos**: `css/components.css`, `js/tools/grapher.js`, `js/tools/calculator.js`, `js/app.js`, `js/precache-manifest.js`, `docs/CAMBIOS.md`.
- **No verificado en esta fase**: Capturas visuales de los desplegables abiertos en navegador (se comprobará en Fase 21 y Fase 22).
- **Cómo probar en local**: Ejecutar `node --test tests/`; abrir el Graficador, la Calculadora (vista y modal rápido) y la Etapa 5 de cualquier lección en `http://localhost:8000/` y desplegar `"ⓘ Resultados aproximados"`.
- **Hash del commit de cierre**: `6019c0e` (`Fase 19: Avisos desplegables de precision numerica en graficador, calculadora y lecciones`)

## Fase 20 — PWA instalable y soporte completo sin conexión
- **Qué cambió**:
  - Se creó `scripts/generate-icons.mjs` y se generaron localmente con SVG propio (`∫π`) los 4 iconos PNG en `icons/`: `icon-192.png` (`192×192`), `icon-512.png` (`512×512`), `icon-maskable-512.png` (`512×512`) y `apple-touch-icon.png` (`180×180`).
  - Se creó `manifest.webmanifest` en la raíz con rutas relativas (`./`, `icons/...`, `display: "standalone"`, `lang: "es"`) y se enlazó en `index.html` junto con `<link rel="icon">`, `<meta name="theme-color">` claro/oscuro, `apple-mobile-web-app-capable`, `apple-mobile-web-app-title` (`MateTic`) y `apple-touch-icon`.
  - Se completó `sw.js` con instalación atómica (`cache.addAll` + limpieza automática ante fallo sin `skipWaiting`), purga de cachés antiguos en `activate`, estrategia *cache-first* para `vendor/`, `icons/` y `.woff2`, y *network-first* con respaldo offline (incluyendo respuesta `503` limpia) para HTML/JS/CSS propios del mismo origen sin ninguna URL externa.
  - En `js/app.js` se implementó `initPwaSupport()`: registro seguro de `./sw.js` en contextos seguros (`https`/`localhost`/`127.0.0.1`), sincronización del estado `"Disponible sin conexión"` / `"Preparando uso sin conexión…"` / `"No disponible en este navegador"`, captura de `beforeinstallprompt`, detección `display-mode: standalone` (`"Aplicación instalada"`) e instrucciones para iOS/Safari en Ajustes.
  - Se regeneró `js/precache-manifest.js` (**`78 recursos, 3.40 MiB` totales**) y se creó `tests/pwa-offline.test.js` (validez de manifest, IHDR PNG real, integridad/sincronización del precache y simulación de `sw.js`).
- **Verificación real en Chromium headless**:
  - Activación de Service Worker en `http://127.0.0.1:8125/` (`cacheKeys: ["matetic-v1.2.3"]`, `cachedCount: 78`, estado en Ajustes `"Disponible sin conexión"`).
  - Con servidor HTTP apagado y `Network.emulateNetworkConditions({ offline: true })`, recarga completa (`Page.reload({ ignoreCache: true })`) exitosa con `hasController: true`, `katexNodes: 228`, `<math-field>` (`mfCount: 5`), calculadora `sin(30°) = 0.5` y `0` errores de consola.
- **Archivos**: `scripts/generate-icons.mjs`, `icons/*.png`, `manifest.webmanifest`, `index.html`, `sw.js`, `js/app.js`, `js/precache-manifest.js`, `tests/pwa-offline.test.js`, `docs/DECISIONES.md`, `docs/CAMBIOS.md`.
- **No verificado en esta fase**: Diálogo real de instalación PWA en un teléfono físico (Chromium headless no permite completar la instalación nativa en pantalla de inicio de Android/iOS).
- **Cómo probar en local**: Ejecutar `node --test tests/`; levantar servidor local (`http://localhost:8000/`), esperar unos segundos a que active el Service Worker, verificar `"Disponible sin conexión"` en `⚙️ Ajustes`, activar *Offline* en DevTools y recargar la página.
- **Hash del commit de cierre**: `b9f40b2` (`Fase 20: PWA instalable, Service Worker atomico offline e iconos locales`)

## Fase 21 — Optimización móvil de gráficas interactivas
- **Qué cambió**:
  - En `js/tools/lesson-graphs.js` se incorporó el módulo compartido `MatInteractiva.GraphViewport` (`clampScale`, `mathToScreen`, `screenToMath`, `computeOptimalGridStep`, `shouldSingleFingerPan`, `applyPinchZoom`, `getGraphThemePalette`, `drawPointTooltip`, `hasSeenGestureHint` y `markGestureHintSeen`), y se movieron `.lesson-graph-controls` debajo del lienzo para que no tapen la gráfica ni las pistas al abrir una lección en móvil.
  - En `js/tools/grapher.js` se adoptó `GraphViewport`, se sustituyó el distintivo flotante de esquina `#graph-coords-badge` por la barra fija `.graph-live-bar` (`aria-live="polite"`) sobre el lienzo, se añadieron `"🎯 Restablecer vista"`, `"⛶ Expandir"` / `"✕ Cerrar"`, `ResizeObserver` y `orientationchange`, además de paleta adaptativa claro/oscuro con contraste AA y tooltip desplazado sobre el punto.
  - Gestos táctiles seguros: cuando la gráfica está incrustada en una página, un dedo desplaza el scroll vertical (`touch-action: pan-y pinch-zoom` sin `preventDefault()`) y dos dedos hacen zoom centrado en el punto medio más paneo simultáneo; al pulsar **Expandir**, el lienzo entra en pantalla completa (`role="dialog"`, `aria-modal="true"`, trap de foco `Tab`, cierre con `Escape` y retorno de foco) y habilita el paneo de un dedo (`touch-action: none`). Se añadió una pista de gestos descartable una sola vez (`graphGestureHintSeen` en `matematica_interactiva_preferencias_v1`).
  - En `js/tools/demo-animations.js` se aseguró fuente mínima legible de `12 px` para etiquetas en canvas y redibujado ante `orientationchange`.
  - En `css/tools.css`, `css/components.css`, `css/responsive.css` y `css/print.css` se añadieron estilos oscuro/claro para `.graph-live-bar`, `.graph-gesture-hint`, `.is-graph-expanded`, `.analysis-accent-*`, targets táctiles `>= 44 px`, ocultación al imprimir y `@media (max-height: 520px) and (max-width: 900px)` para teléfono horizontal (`667×375 px`).
  - Se creó `tests/graph-mobile.test.js` (`5` pruebas nuevas).
- **Verificación headless (`360×640`, `390×844`, `430×932`, `667×375` horizontal y `1280×800`, claro y oscuro)**:
  - `20/20` comprobaciones (`grapher` y `lesson-graphs` en los 5 viewports y ambos temas) con `scrollW <= innerW` (`0` desbordamientos), `touchAction === "pan-y pinch-zoom"` embebido, `touchAction === "none"` y `expandDisplay === "none"` al expandir, `0` errores de consola y cierre accesible con `Escape` devolviendo el foco a `#btn-expand-graph`.
- **Archivos**: `js/tools/lesson-graphs.js`, `js/tools/grapher.js`, `js/tools/demo-animations.js`, `css/tools.css`, `css/components.css`, `css/responsive.css`, `css/print.css`, `tests/graph-mobile.test.js`, `js/precache-manifest.js`, `docs/DECISIONES.md`, `docs/CAMBIOS.md`.
- **No verificado en esta fase**: Gestos multitáctiles con dedos físicos reales en un teléfono ni giro físico de acelerómetro (en Chromium headless se validaron los helpers matemáticos puros `applyPinchZoom`/`shouldSingleFingerPan`, las reglas CSS `touch-action` y el redibujado ante cambio de dimensiones a `667×375 px`).
- **Cómo probar en local**: Ejecutar `node --test tests/`; abrir `http://localhost:8000/` en el Graficador o en `Derivadas > der-1` en ancho móvil (`360–430 px`) y horizontal (`667×375 px`), alternando entre temas, **Restablecer vista**, **Expandir**, `Tab`/`Escape`.
- **Hash del commit de cierre**: `24ed66c` (`Fase 21: Optimizacion movil de graficas interactivas, gestos de dos dedos y modo pantalla completa`)

## Fase 22 — Integración final MateTic v1.2.3 y verificación integral offline y responsive
- **Qué cambió**:
  - Se aseguró la ocultación explícita de `#settings-install-row` y `#btn-install-pwa` dentro de `@media print` en `css/print.css` (detectado durante la auditoría computada de impresión, donde `.settings-control-row` mostraba la fila al dispararse `beforeinstallprompt`), además de verificar el recuento actualizado del precaché (`78 recursos, 3.43 MiB` en `js/precache-manifest.js`).
  - Se ejecutó la verificación integral automatizada (`node --test tests/`, `46/46` en verde) cubriendo consistencia SemVer (`version-consistency.test.js`), marca `MateTic` / claves preservadas (`branding.test.js`), cero peticiones externas (`no-external-requests.test.js`), PWA e iconos PNG (`pwa-offline.test.js`), graficación móvil (`graph-mobile.test.js`), preferencias/háptica (`haptics-and-prefs.test.js`), currículo, animaciones, discontinuidades removibles y cálculo científico.
  - Se ejecutó la batería completa en Chromium headless (`360×640`, `390×844`, `430×932`, `768×1024`, `1280×800`, `1440×900` y horizontal `667×375 px`, en modos claro y oscuro):
    - `28/28` vistas del panel principal y `der-1` sin desbordes horizontales (`OVERFLOWS: []`), header de 2 filas debajo de `768 px` (`bcW: 1, bcH: 1`, `themeBtnH: 44`) y 1 fila desde `768 px`, y `0` errores de consola.
    - Navegación con teclado (`Tab`, `Shift+Tab`, `Escape`) y foco atrapado en **Novedades** (`#whats-new-modal`), **Ajustes** (`#settings-modal`) y modo **Expandir** gráfico; confirmación de que **Novedades** aparece una sola vez al instalar o cambiar de versión y no vuelve a abrirse al recargar.
    - Retrocompatibilidad con almacenamiento previo de Ronda 2 (`matematica_interactiva_preferencias_v1` sin campos nuevos + `matematica_interactiva_progreso_v1` con `275 XP` y temas completados + `matematica_interactiva_tema_v1: 'dark'`), conservando todos los avances y aplicando preferencias por defecto seguras.
    - Emulación `@media print`: confirmación computada (`getComputedStyle`) de que `#settings-modal`, `#whats-new-modal`, `#btn-open-settings`, `#settings-install-row`, `#btn-install-pwa`, `.precision-notice`, `.kofi-support-btn`, `.ambient-math-canvas`, `.graph-gesture-hint` y `.lesson-graph-toolbar` permanecen ocultos, mientras el membrete imprimible con `"MateTic"` sigue visible.
    - Prueba 100 % sin internet: activación del Service Worker (`matetic-v1.2.3`, `78` recursos cacheados, estado `"Disponible sin conexión"`), detención completa del servidor HTTP local + `Network.emulateNetworkConditions({ offline: true })` + `Page.reload({ ignoreCache: true })`, verificando KaTeX (`228` nodos), `<math-field>` (`5` campos), calculadora (`sin(30°) = 0.5`), `EXTERNAL_ATTEMPTS: []` y `CONSOLE_ERRORS: []`.
  - Se capturaron e inspeccionaron visualmente `10` pantallas clave en `docs/capturas/r3-*.png`.
- **Archivos**: `css/print.css`, `js/precache-manifest.js`, `docs/capturas/r3-*.png` (`10` capturas), `docs/CAMBIOS.md`.
- **No verificado en esta fase**: Vibración física háptica en hardware móvil, cuadro nativo del sistema operativo al instalar la PWA en Android/iOS reales, gestos multitáctiles con dedos físicos reales, lectores de pantalla externos (NVDA / VoiceOver) ni impresión física en papel.
- **Cómo probar en local**:
  - Suite completa: `node --test tests/`
  - Servidor local estático: `python -m http.server 8000` (o servidor compatible con MIME `.webmanifest` y `.woff2`), visitar `http://localhost:8000/`, comprobar Ajustes (`⚙️`), Novedades (`v1.2.3`), activar *Offline* en DevTools tras registrar el Service Worker y recargar la página.
- **Hash del commit de cierre**: `e50bba0` (`Fase 22: Integracion final MateTic v1.2.3 y verificacion integral offline y responsive`)

---
## v1.2.4 — Animaciones Liquid Glass, difuminado de pasos, Resolución Guiada en KaTeX/MathLive y Novedades rediseñadas
- **Qué cambió**:
  - **Animación de apertura de Ajustes en celular y hojas inferiores Liquid Glass**: se corrigió la prioridad de cascada entre [css/tools.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/tools.css), [css/components.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/components.css) y [css/responsive.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/responsive.css) junto con el reinicio limpio de clase en `openAccessibleDialog` ([js/app.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/app.js)), logrando la animación deslizante elástica desde abajo (`lgSheetSpringUp`) y cascada en secciones (`lgCardCascadeIn`) en móvil (`<= 640 px`) y `lgModalSpringIn` en escritorio.
  - **Difuminado total de pasos siguientes**: en [css/components.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/components.css), `.math-step-item.locked-step .step-body` aplica `blur(16px) contrast(0.25)` y `opacity: 0.12` (sin usar `backdrop-filter`) con sello centrado de bloqueo (`::after`), más transición `lgStepUnlockReveal` al desbloquear cada paso en Resolución Guiada y ejemplos.
  - **Resolución Guiada 100 % en KaTeX y MathLive**: en [js/engine/step-solver.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/engine/step-solver.js) y [js/tools/guided-solver.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/tools/guided-solver.js) se añadieron campos `<math-field>` en todos los formularios de `"1. Configura los Datos del Problema"` e intento del estudiante, constructor visual de fracciones con operadores KaTeX, teclados visuales desplegables, vista previa KaTeX en tiempo real (`#solver-live-config-preview`), fórmulas `problemMath` y notación `$...$` en todos los títulos/justificaciones sin estilos en línea ni asteriscos `*` crudos.
  - **Aviso de Novedades ordenado y visualmente atractivo**: en `classifyWhatsNewItem()` y `renderWhatsNewNotesHtml()` ([js/app.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/app.js)) y [css/components.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/components.css), cada punto de actualización se organiza en tarjetas con ícono temático, título destacado, insignia `"Última versión"`, contador de cambios e escape seguro de HTML.
  - **Animaciones Liquid Glass y mayor respiro visual**: en [css/layout.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/layout.css), [css/components.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/components.css), [css/tools.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/tools.css) y [js/tools/calculator.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/tools/calculator.js) se añadieron transiciones fluidas en menús/pestañas/buscador/vistas, pulsación elástica `.is-pressed` y actualización animada `.is-updating` en la calculadora, además de mayor interlineado (`line-height: 1.82` en párrafos), separación en `.topics-bar` (`gap: 0.72rem`) y márgenes entre tarjetas, respetando `prefers-reduced-motion: reduce`.
  - **Versionado**: versión actualizada a `1.2.4` en [js/version.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/version.js) y precaché regenerado (`78 recursos, 3.47 MiB`) en [js/precache-manifest.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/precache-manifest.js).
- **Verificación**:
  - `node --test tests/`: `47/47` pruebas en verde (incluyendo `v1.2.4 StepSolver`, `version-consistency`, `branding`, `no-external-requests` y `pwa-offline`).
  - Chromium headless (`390×844` y `1280×800`, claro y oscuro): comprobado `winAnim: "lgSheetSpringUp"` en Ajustes y Novedades móviles, `cardCount: 7`, `strayMathFields: 0`, `<math-field>` y `.katex` en Resolución Guiada con `inlineStyled: 0`, `lockedFilter: "blur(16px) contrast(0.25)"` (`opacity: 0.12`), `badBackdrop: []`, `EXTERNAL_ATTEMPTS: []` y `CONSOLE_ERRORS: []`, e inspeccionadas capturas `docs/capturas/r4-*.png`.
- **No verificado**: vibración física en hardware móvil, animación percibida en pantalla real de 60–120 Hz de un teléfono ni lectores de pantalla externos.
- **Hash del commit de cierre**: registrado en `git log` tras el cierre de `v1.2.4`.

---
## v1.3.0 — Módulo PrepMat (Bachillerato y Licenciatura), físicas dinámicas Liquid Glass, bloqueo de scroll y ampliación analítica
- **Qué cambió**:
  - **Integración y evolución del módulo PrepMat ([js/tools/prepmat.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/tools/prepmat.js), [css/tools.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/tools.css), [css/responsive.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/responsive.css), [index.html](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/index.html), [js/app.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/app.js))**:
    - Integrado bajo `window.MatInteractiva.PrepMatTool` con estética Liquid Glass y acceso desde la barra lateral (`PrepMat · Exámenes`), el banner Hero (`#btn-hero-prepmat`), la tarjeta destacada del Dashboard (`#btn-dash-prepmat-train`, `#btn-dash-prepmat-sim`) y el laboratorio de herramientas (`data-dash-tool="prepmat"`).
    - Ampliado a **9 ramas temáticas**: las 7 clásicas de `PrepMat-main` elevadas con diferenciación real **Bachillerato vs. Licenciatura** (congruencias modulares, series geométricas infinitas, combinatoria, discriminante paramétrico, relaciones de Vieta, inecuaciones racionales, fórmula de Herón, potencia de un punto, corona circular, identidades de ángulo doble/compuesto, recta tangente a circunferencia, excentricidad de elipse, asíntotas de hipérbola/oblicuas, límites trigonométricos notables, continuidad paramétrica, derivación implícita, regla de L'Hôpital y polinomio de Maclaurin de grado 2) más **2 ramas completas nuevas**: **`calculo_integral`** (`Cálculo Integral y Series`, 9 fábricas) y **`algebra_lineal_edo`** (`Álgebra Lineal y EDO`, 9 fábricas).
    - Banco estático curado (`STATIC_BANK`, 38 reactivos) embebido 100 % offline sin `fetch` ni URLs externas, signos monetarios limpios (`MXN`) compatibles con `MathRenderer.formatRichText`, persistencia aislada en `matetic_prepmat_v1` (racha, estadísticas por rama, historial y memoria anti-repetición `seenHashes`), modos **Entrenamiento Guiado** y **Simulacro Oficial** (`10`, `15` o `30` reactivos con curva progresiva y doble barajado Fisher-Yates), cronómetro dual (`Total` y `Reactivo`), acceso directo a la calculadora flotante (`ns.App.openQuickCalculator`), atajos `1–4`/`A–D`/`Enter`, recompensa de XP en `ns.Storage` y diagnóstico final con enlaces directos de repaso teórico hacia los 9 módulos curriculares de MateTic.
  - **Físicas dinámicas de botones y desbloqueo de sombras ([css/components.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/components.css), [css/layout.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/layout.css), [css/tools.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/tools.css), [js/app.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/app.js))**:
    - Animación global con resorte (`@keyframes lgBtnPressRebound` y clase delegada `.is-spring-pressed` disparada en `pointerdown` / activación de teclado, respetando `prefers-reduced-motion: reduce`) en botones, pestañas, teclas de calculadora, interruptores, ítems de navegación y opciones de PrepMat.
    - Eliminación de recortes de sombras dando aire vertical en `.topics-bar`, `.learning-tabs`, `.calc-fn-tabs`, `.sidebar-scroll` / `.nav-list`, y cambiando `.settings-group-card` de `overflow: hidden` a `overflow: visible` con radios en primera/última `.settings-control-row`. También se ajustó `.math-inline` (`overflow-y: hidden`) para evitar barras verticales junto a superíndices como $\mathbb{R}^3$.
  - **Bloqueo estricto de scroll en pantallas inferiores ([css/layout.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/layout.css), [js/app.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/app.js), [js/tools/calculator.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/tools/calculator.js))**:
    - `syncModalScrollLock()` fija `html.has-open-overlay` / `body.has-open-overlay` (`position: fixed`, `--scroll-lock-top`, `overflow: hidden`) preservando y restaurando la posición vertical `window.scrollY` al cerrar Ajustes, Novedades, el menú lateral móvil o el catálogo móvil de calculadora, junto con guardia `touchmove` fuera de contenedores desplazables internos.
  - **Arreglo de `"Ver más en Ajustes"` en Novedades ([index.html](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/index.html), [js/app.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/app.js))**:
    - `#btn-whats-new-more` ahora permanece visible y, al pulsarse, cierra `#whats-new-modal`, abre `#settings-modal`, desplaza hacia `#settings-sec-app` y aplica `.is-highlighted-row` (`@keyframes lgRowTargetPulse`) en la fila de versión; además `openWhatsNewModal()` añade el botón in-modal `"📜 Ver historial completo"` cuando hay más versiones disponibles.
  - **Ampliación analítica, gráficas y animaciones del currículum ([js/data/curriculum-part1.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/data/curriculum-part1.js), [js/data/curriculum-part2.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/data/curriculum-part2.js), [js/data/curriculum-part3.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/data/curriculum-part3.js))**:
    - Añadido un 3.er ejemplo resuelto riguroso con `graphPayload` en los 7 temas que contaban con 2 ejemplos (`arit-2`, `geo-1`, `geo-2`, `trig-1`, `trig-2`, `func-1`, `func-2`), `graphPayload` interactivos en `alg-1`, `alg-2`, `alg-3`, `der-3`, `int-1`, `int-2`, `int-3`, `calc-1` y `calc-2`, y `demoAnimations` del catálogo válido en `der-3`, `der-4`, `int-2` y `calc-2`.
  - **Versionado y pruebas ([js/version.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/version.js), [tests/prepmat.test.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/tests/prepmat.test.js), [js/precache-manifest.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/precache-manifest.js), [docs/DECISIONES.md](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/docs/DECISIONES.md))**:
    - Subida de `APP_VERSION` a `1.3.0` con 7 ítems en `RELEASE_NOTES`; creada la suite `tests/prepmat.test.js` y actualizado `js/precache-manifest.js` (`79 recursos, 3.72 MiB`).
- **Verificación**:
  - `node --test tests/`: `50/50` pruebas en verde (incluyendo `prepmat.test.js`, `version-consistency.test.js`, `branding.test.js`, `no-external-requests.test.js`, `pwa-offline.test.js`, `curriculum-math-verification.test.js` y `demo-animations.test.js`).
  - Chromium headless (`390×844` y `1280×800`, claro y oscuro): comprobado `#whats-new-modal` con despliegue de historial (`cardsBefore: 1 -> cardsAfter: 6`), redirección funcional de `"Ver más en Ajustes"` hacia `#settings-modal` + `#settings-sec-app` (`rowHighlighted: true`, `settingsGroupOverflow: "visible"`), bloqueo real de scroll (`scrollY: 0` en sidebar móvil y en Ajustes), clase `.is-spring-pressed` al pulsar botones, `exCards: 3` y `graphBtns: 2` en `arit-2`, `demoAnimations` en `der-3` (`2`) y `calc-2` (`2`), flujo completo de examen PrepMat en Cálculo Integral y Álgebra Lineal / EDO con `katexErrors: 0`, diagnóstico final (`reviewItems: 10`, `+14 XP`), `@media print` ocultando controles, `overflowX: false`, `consoleErrors: []` y `externalAttempts: []`; capturas inspeccionadas en `docs/capturas/r5-*.png`.
- **No verificado**: retroalimentación háptica física de vibración en dispositivo móvil real, inercia/rebote táctil nativo en iOS Safari / Android físicos, pantallas físicas de 60–120 Hz, impresión en papel ni lectores de pantalla externos.
- **Hash del commit de cierre**: registrado en `git log` tras el cierre de `v1.3.0`.

---
## v1.4.0 — Menú lateral en píldoras, transparencia sutil, 6 fondos personalizables, NUMERUS CAS y PrepMat con problemas de enunciado
- **Qué cambió**:
  - **Menú lateral con bordes discretos tipo píldora y transparencia global sutil ([css/variables.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/variables.css), [css/layout.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/layout.css))**:
    - Añadidos tokens `--lg-pill-idle-bg`, `--lg-pill-idle-border` y `--lg-pill-idle-shadow` tanto en modo claro como oscuro para dotar a todos los `.nav-item` de cápsulas discretas constantes (`border-radius: 9999px`) con borde circular en `.nav-icon`, reforzadas en `:hover` y `.active`.
    - Ajustadas las variables de superficie (`--bg-surface`, `--bg-surface-solid`, `--bg-surface-alt`) con transparencia sutil en claro (`rgba(255, 255, 255, 0.75)` / `0.80` / `0.72`) y oscuro (`rgba(15, 23, 42, 0.72)` / `0.78` / `0.70`) manteniendo legibilidad WCAG AA y sin `backdrop-filter` en tarjetas repetidas.
  - **Selector de 3 fondos claros + 3 fondos oscuros y fondo animado con constelaciones ([css/variables.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/variables.css), [css/components.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/components.css), [index.html](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/index.html), [js/engine/haptics.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/engine/haptics.js), [js/engine/ambient-bg.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/engine/ambient-bg.js), [js/app.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/app.js))**:
    - Incorporadas 3 atmósferas en modo claro (`cristal` Índigo Cristal, `esmeralda` Brisa Esmeralda, `aurora` Aurora Cálida) y 3 en modo oscuro (`cosmos` Cosmos, `abismo` Boreal Cian, `nebulosa` Nebulosa) vía atributos `data-bg-light` / `data-bg-dark`, animación suave `@keyframes lgAmbientAura` y persistencia validada en `lightBgPreset` / `darkBgPreset` dentro de `matematica_interactiva_preferencias_v1`.
    - Mejorado `AmbientBackground` con 22 símbolos matemáticos, rotación suave, pulso sutil de escala, líneas tipo constelación dentro de capas cercanas y paletas diferenciadas (`LIGHT_PALETTES` / `DARK_PALETTES`).
  - **Ventana promocional NUMERUS CAS desde el menú lateral ([index.html](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/index.html), [css/layout.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/layout.css), [css/components.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/components.css), [css/print.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/print.css), [js/app.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/app.js))**:
    - Añadido el botón lateral `#btn-sidebar-numerus-cas` (*Calculadora con Álgebra Computacional*) que abre `#numerus-cas-modal` (excluido en `@media print`).
    - Diseñada cuadrícula estética de los **8 módulos** (`Calculadora`, `Cálculo`, `Gráficas`, `Ecuaciones`, `Matrices`, `Estadística`, `Tablas`, `Probabilidad`) con iconos SVG bicolor blanco y dorado animados en levitación escalonada (`numerusLevitate` + `numerusShadowPulse`), vista previa interactiva en `#numerus-module-preview` y botón de donación en Ko-fi (`#btn-numerus-kofi` hacia `https://ko-fi.com/edrx_ngl`).
  - **Más problemas de enunciado en PrepMat y secciones de estudio ([js/tools/prepmat.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/tools/prepmat.js), [css/tools.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/tools.css), [js/data/curriculum-part1.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/data/curriculum-part1.js), [js/data/curriculum-part2.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/data/curriculum-part2.js), [js/data/curriculum-part3.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/data/curriculum-part3.js))**:
    - Añadidas **54 nuevas fábricas parametrizadas de problemas de enunciado** (`6` por rama en las 9 ramas de PrepMat), registro `WORD_PROBLEM_METHODS`, filtro `"4. Estilo de Reactivos"` (`Mixto`, `📖 Enunciado`, `⚡ Directo`) en `renderConfigView()`, cuadrícula 2×2 en `.prepmat-config-grid` e insignia `.prepmat-meta-pill-word` en examen activo.
    - Añadidos **44 nuevos ejercicios contextualizados** en los 23 temas que tenían menos de 5 ejercicios, alcanzando **>= 5 ejercicios en los 24 temas del currículo**.
  - **Versionado y pruebas ([js/version.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/version.js), [tests/prepmat.test.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/tests/prepmat.test.js), [tests/haptics-and-prefs.test.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/tests/haptics-and-prefs.test.js), [js/precache-manifest.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/precache-manifest.js))**:
    - Versión actualizada a `1.4.0` con 7 entradas en `RELEASE_NOTES`; añadidas pruebas unitarias para `styleFilter` / problemas de enunciado en las 9 ramas y validación de paletas/fondos; precaché regenerado (`79 recursos, 3.88 MiB`).
- **Verificación**:
  - `node --test tests/`: suite completa ejecutada tras cambios finales (`52/52` pruebas aprobadas, `0` fallos).
  - Auditoría de currículo en Node: los 24 temas tienen `>= 5` ejercicios (`under5=0`) y todas las respuestas y alternativas cumplen `MathParser.checkStudentAnswer` (`0` fallos).
  - Chromium headless (`1280×800` y `390×844`, claro y oscuro): verificados menú lateral en píldoras (`borderRadius: "9999px"`, `borderWidth: "1px"` solid), transparencia en tarjetas (`rgba(255, 255, 255, 0.75)` / `rgba(15, 23, 42, 0.72)`), 3 fondos claros (`esmeralda`) y 3 oscuros (`abismo`) en Ajustes, modal `#numerus-cas-modal` con 8 iconos SVG y `numerusLevitate`, enlace `https://ko-fi.com/edrx_ngl`, `@media print` ocultando el modal, PrepMat en modo `"📖 Enunciado"`, `arit-1` con 5 ejercicios, `overflowX: false`, `consoleErrors: []` y `externalAttempts: []`; capturas inspeccionadas en `docs/capturas/r6-*.png`.
- **No verificado**: vibración física en dispositivo móvil real, proceso interactivo de pago externo en Ko-fi ni fluidez visual en pantallas físicas de 60–120 Hz.
- **Hash del commit de cierre**: registrado en `git log` tras el cierre de `v1.4.0`.

---
## v1.4.1 — Adaptación de NUMERUS CAS al modo claro, selector líquido en tiempo real en PrepMat, bloqueo inteligente de fondos y documentación de diseño
- **Qué cambió**:
  - **NUMERUS CAS coherente en modo claro y sin botón duplicado ([index.html](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/index.html), [css/components.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/components.css), [js/app.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/app.js))**:
    - Adaptadas las superficies de `.numerus-cas-window`, `.numerus-cas-header`, `.numerus-cas-pitch`, `.numerus-module-preview` y `.numerus-kofi-box` al tema claro Liquid Glass manteniendo intacto el contraste oscuro en `@media (prefers-color-scheme: dark)` / `[data-theme="dark"]` y la vitrina oscura `.numerus-modules-stage` para resaltar los 8 iconos blanco/dorado.
    - Actualizado el mensaje de `.numerus-cas-pitch` para destacar que será una calculadora de álgebra simbólica de alta precisión numérica con opciones avanzadas, y eliminado el pie redundante `#btn-numerus-close-footer` + su listener en `js/app.js`.
  - **Bloqueo cruzado de fondos y aviso en modo Automático ([index.html](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/index.html), [css/components.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/components.css), [js/app.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/app.js))**:
    - En modo Claro fijo se bloquean los 3 botones de fondos oscuros (`disabled`, `.is-locked-bg-row`, aviso `#settings-bg-dark-notice`); en modo Oscuro fijo se bloquean los 3 de fondos claros (`#settings-bg-light-notice`); y en modo Automático permanecen editables ambos con aviso informativo (`.is-auto-notice` / `.is-notice-flash`) indicando que el fondo del modo opuesto se aplicará al cambiar el tema del sistema.
  - **Deslizamiento líquido en tiempo real en PrepMat ([js/tools/prepmat.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/tools/prepmat.js), [css/tools.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/tools.css))**:
    - Implementado `positionLiquidGlider`, `syncSegmentedGliders` y `syncExamOptionGlider` usando `.prepmat-seg-glider` y `.prepmat-opt-glider` con animación elástica `@keyframes prepmatLiquidStretch`, actualizando pestañas, contadores y opciones A–D en tiempo real sin reconstruir todo el DOM al seleccionar.
  - **Documentación técnica de diseño, limpieza y versionado ([docs/DISENO_Y_ARQUITECTURA_ACTUALIZACIONES.md](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/docs/DISENO_Y_ARQUITECTURA_ACTUALIZACIONES.md), [js/version.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/version.js), [js/precache-manifest.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/precache-manifest.js))**:
    - Creado `docs/DISENO_Y_ARQUITECTURA_ACTUALIZACIONES.md` con el detalle de paletas, tokens, animaciones e integración funcional; actualizada la versión a `1.4.1` y regenerado `js/precache-manifest.js`.
- **Verificación**:
  - `node --test tests/`: `52/52` pruebas aprobadas (`0` fallos).
  - Chromium headless (`1280×800` y `390×844`, claro y oscuro): verificados `#numerus-cas-modal` en modo claro sin `#btn-numerus-close-footer`, bloqueo real de botones de fondo opuesto en modos Claro y Oscuro, aviso dinámico en Automático, deslizamiento líquido sin recrear nodos en PrepMat, `overflowX: false`, `consoleErrors: []` y `externalAttempts: []`.
- **Hash del commit de cierre**: registrado en `git log` tras el cierre de `v1.4.1`.

---
## v1.4.2 — Eliminación global del recuadro azul de resalte táctil móvil
- **Qué cambió**:
  - **Eliminación de resalte táctil nativo y contornos residuales ([css/variables.css](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/css/variables.css))**:
    - Añadido `-webkit-tap-highlight-color: transparent;` de forma global en `*, *::before, *::after`, `html` y controles interactivos (`a, button, [role="button"], [role="tab"], summary, label`), junto con `-webkit-touch-callout: none;` para suprimir por completo el cuadro azul traslúcido y los menús emergentes táctiles al presionar elementos en dispositivos móviles.
    - Añadido `-webkit-user-select: none; user-select: none;` en `button, [role="button"], [role="tab"]` para evitar selección accidental de texto al mantener pulsados botones.
    - Añadido `:focus:not(:focus-visible) { outline: none; }` y supresión de `outline` en `@media (pointer: coarse)` para botones, enlaces y elementos con `role="button"` / `role="tab"`, conservando `:focus-visible` para navegación por teclado en escritorio y campos de entrada (`input`, `textarea`, `select`).
    - Sin modificaciones en archivos JavaScript ni en el comportamiento funcional de la aplicación.
  - **Versionado ([js/version.js](file:///c:/Users/user/Documents/PROYECTOS%20ANTIGRAVITY/Matematica-Interactiva/js/version.js))**:
    - Subida de `APP_VERSION` a `1.4.2` mediante `scripts/bump-version.mjs patch` con 7 notas en `RELEASE_NOTES`.
- **Verificación**:
  - `node --test tests/`: `52/52` pruebas aprobadas (`0` fallos).
  - `git diff --name-only`: confirmados únicamente cambios en `css/variables.css`, `js/version.js` y `docs/CAMBIOS.md`.







---
## v1.4.3 — PrepMat: enunciados legibles y ecuaciones sin cortes
- **Qué cambió**:
  - **Plantillas de preguntas ([js/tools/prepmat.js](../js/tools/prepmat.js))**: reparados ~107 casos donde faltaba el `$` de apertura (`${k}$ veces`) y quedaban textos como `vecesladesuaprendiz.Dentrode4` en pantalla; corregido `sin/cos/tan` sin barra invertida y un `$$` mal cerrado en ángulo doble.
  - **Estilos ([css/tools.css](../css/tools.css))**: las fórmulas en línea de enunciados y explicaciones no se parten (`inline-block`, `nowrap`, `overflow-x: auto`); las de bloque se centran con desplazamiento horizontal; se respetan saltos de línea (`white-space: pre-line`).
  - Verificado con auditoría automática de miles de preguntas generadas (sin `$` impares ni texto dentro de matemáticas).
- **Verificación**: `node --test tests/` aprobado.

---
## v1.5.0 — Menú móvil flotante, cabeceras uniformes, borrado total, salida y códigos de desarrollador
- **Qué cambió**:
  - **Botón de menú flotante en celular ([index.html](../index.html), [css/layout.css](../css/layout.css), [js/app.js](../js/app.js))**: agregado `#btn-floating-open-sidebar` que entra deslizándose desde la izquierda al bajar por debajo de la barra superior y se esconde al subir.
  - **Cabeceras de modales uniformes ([css/tools.css](../css/tools.css), [css/components.css](../css/components.css))**: eliminada la barra morada/azul contrastante en `.quick-modal-header` y `.numerus-cas-header` para integrarse con el fondo del propio modal tanto en modo claro como en modo oscuro.
  - **Novedades verticales y enfocadas ([js/app.js](../js/app.js), [css/components.css](../css/components.css))**: el aviso de actualización muestra por defecto solo la última versión en una sola columna vertical y bloquea el desplazamiento horizontal en móvil.
  - **Datos, salida y códigos de desarrollador ([index.html](../index.html), [js/app.js](../js/app.js), [js/engine/storage.js](../js/engine/storage.js), [js/tools/prepmat.js](../js/tools/prepmat.js))**: añadida sección *Datos y sesión* con borrado completo (XP, rachas, progreso, PrepMat y preferencias) y botón *Salir de la app* con diálogo de confirmación (`#app-confirm-modal`) y pantalla de salida (`#app-exited-overlay`); añadida sección colapsable *Códigos de desarrollador* con `06092109` (desbloqueo temporal de sesión para avisos anteriores) y `23410908` (incremento aleatorio de XP y racha `<= 47` días).
- **Verificación**: `node --test tests/*.test.js` aprobado.

---
## v1.5.1 — Scroll instantáneo al cerrar menú móvil, dominio aleatorio en 23410908 y limpieza de Novedades
- **Qué cambió**:
  - **Restauración instantánea de scroll ([js/app.js](../js/app.js))**: al cerrar el menú lateral o un modal se fuerza temporalmente `scrollBehavior = 'auto'` antes de restaurar `lockedScrollY`, evitando la animación desde el inicio de la página hasta abajo causada por `scroll-behavior: smooth`.
  - **Código `23410908` ([js/engine/storage.js](../js/engine/storage.js), [js/app.js](../js/app.js))**: ahora también aumenta o disminuye aleatoriamente el Dominio Global (modificando temas estudiados, ejercicios resueltos y evaluaciones) y lo reporta en el mensaje.
  - **Aviso de actualización ([index.html](../index.html), [js/app.js](../js/app.js))**: eliminado el botón `Ver más en Ajustes` (`#btn-whats-new-more`).
- **Verificación**: `node --test tests/*.test.js` aprobado.

---
## v1.5.2 — Botón flotante de calculadora en móvil y notas limpias
- **Qué cambió**:
  - **Botón flotante de calculadora en celular ([index.html](../index.html), [css/layout.css](../css/layout.css), [js/app.js](../js/app.js))**: agregado `#btn-floating-open-quick-calc` en el lado derecho, sincronizado con el desplazamiento en pantalla igual que `#btn-floating-open-sidebar`.
  - **Notas de actualización ([js/version.js](../js/version.js))**: limpiadas las entradas de `RELEASE_NOTES` para no incluir detalles internos.
- **Verificación**: `node --test tests/*.test.js` aprobado.

---
## v1.6.0 — Barras deslizables con flecha, menú inicial desplegable, gráficas opacas, vista tablet/móvil, háptica universal y guardias de navegación/salida
- **Qué cambió**:
  - **Indicadores en botones deslizables ([js/app.js](../js/app.js), [js/tools/calculator.js](../js/tools/calculator.js), [js/engine/math-input.js](../js/engine/math-input.js), [css/components.css](../css/components.css))**: implementado `enhanceHorizontalScrollStrips()` (`refreshScrollStrips`) con flechas `›` / `‹` sobre `.topics-bar`, `.learning-tabs`, `.mvk-tabs-bar`, `.calc-fn-tabs`, `.map-filter-blocks` y `.lesson-toc-links`.
  - **Texto matemático congruente ([js/engine/math-renderer.js](../js/engine/math-renderer.js), [css/components.css](../css/components.css))**: `formatRichText()` agrupa paréntesis y signos de puntuación adyacentes a `$...$` en `.math-inline-group` (`white-space: nowrap`) para impedir saltos huérfanos.
  - **Menú inicial simplificado ([js/app.js](../js/app.js), [css/components.css](../css/components.css), [css/responsive.css](../css/responsive.css))**: `.hero-actions` prioriza `#btn-hero-continue` y agrupa los demás accesos dentro del desplegable cerrado `#hero-more-menu`.
  - **Opacidad mejorada y gráficas expandidas sin recortes ([css/variables.css](../css/variables.css), [css/layout.css](../css/layout.css), [css/tools.css](../css/tools.css), [css/responsive.css](../css/responsive.css), [js/tools/lesson-graphs.js](../js/tools/lesson-graphs.js), [js/tools/grapher.js](../js/tools/grapher.js))**: incrementada la opacidad de superficies, cabecera, menú lateral y tarjetas en claro/oscuro (`--lg-expanded-graph-bg`), evitado el contexto de apilamiento que atrapaba `position: fixed` en `.is-graph-expanded` (`transform: none`, `body.has-expanded-graph`), ocultados los botones flotantes móviles mientras la gráfica está ampliada y corregido el espaciado de etiquetas numéricas en los ejes para evitar colisiones.
  - **Adaptación en celular y tableta (`768px–1180px`) ([css/layout.css](../css/layout.css), [css/components.css](../css/components.css), [css/responsive.css](../css/responsive.css))**: optimizado el tamaño de cabecera, barra lateral, pestañas `.learning-tab-btn` (`flex: 1 0 auto`) y botones flotantes en parte inferior.
  - **Háptica universal ([js/engine/haptics.js](../js/engine/haptics.js), [js/app.js](../js/app.js))**: añadido `wasRecentlyTriggered()` y respaldo delegado global en `click` para cubrir todos los botones, pestañas, interruptores y `<summary>` sin duplicar vibraciones.
  - **Confirmaciones antes de cambiar o salir ([js/app.js](../js/app.js), [js/tools/prepmat.js](../js/tools/prepmat.js))**: añadidos `guardNavigation()`, `hasActiveExam()`, `abandonActiveExam()` y `bindAppExitGuardEvents()` (`beforeunload` y `popstate`) para pedir confirmación al cambiar desde un examen activo (PrepMat o evaluación final) o desde una sección de estudio, así como al salir de la aplicación.
  - **Pruebas y versionado ([tests/ui-ux-guards.test.js](../tests/ui-ux-guards.test.js), [js/version.js](../js/version.js), [js/precache-manifest.js](../js/precache-manifest.js))**: añadida suite `tests/ui-ux-guards.test.js` y subida la versión a `1.6.0`.
- **Verificación**: `node --test tests/*.test.js` aprobado e inspección visual en Chromium headless en móvil (`390×844`, claro y oscuro) y tableta (`768×1024` y `1024×768`).

---
## v1.6.1 — Auditoría exhaustiva, eliminación de salida de página/app y limpieza de botones deslizables
- **Qué cambió**:
  - **Eliminación completa de salida de página/app ([index.html](../index.html), [js/app.js](../js/app.js), [css/components.css](../css/components.css))**: eliminados `#btn-exit-app` en Ajustes, el diálogo `#app-exited-overlay` ("Has salido de MateTic") y sus estilos `.app-exited-*`, junto con `exitApplication()`, `armExitBackGuard()`, `requestAppExitConfirmation()` y `bindAppExitGuardEvents()` (`beforeunload` y `popstate`), evitando la duplicación visual de la pantalla en el gesto atrás lateral de móvil (ya que el navegador no permite a una web/PWA cerrar su pestaña por código) mientras se mantienen intactas las confirmaciones internas (`guardNavigation()`) al cambiar de sección durante un examen o estudio activo.
  - **Botones de tiras deslizables sin sombras ni recuadros ([css/components.css](../css/components.css), [css/tools.css](../css/tools.css))**: eliminados `.hscroll-arrow::before` y `box-shadow: var(--shadow-md)` (que pintaban franjas rectangulares blancas y sombras sobre tarjetas y pastillas), reemplazados por desvanecido directo con `mask-image` / `-webkit-mask-image` sobre las pistas desplazables, contenedor de `.learning-tabs` trasladado a `.hscroll-shell.is-learning-tabs` y relleno vertical simétrico en `.topics-bar` y `.calc-fn-tabs`.
  - **Derivadas sin `$` desalineados ([js/data/curriculum-part3.js](../js/data/curriculum-part3.js))**: sustituido `$\$ /\text{unidad}$` por `$\text{USD}/\text{unidad}$` en la explicación teórica de `der-1` (evitando la desincronización de `$` en el resto del párrafo, incluida $A'(r) = 2\pi r$) y formateado el paso 3 del ejemplo de costo marginal con `$C'(50) = 32$` y `$C(51)-C(50) = 32.20\text{ USD}$`.
  - **Agrupación matemática sin recorte ([css/components.css](../css/components.css))**: reemplazado `.math-inline-group` (`display: inline`) y `.math-inline-group .math-inline { max-width: calc(100% - 1.35rem); }` por `display: inline-flex; align-items: baseline; max-width: 100%;` con `flex: 0 1 auto; min-width: 0; max-width: 100%;` en `> .math-inline`, evitando que se recorten dígitos finales (como `a = 2` o `a = 0`) dentro de botones y contenedores flexibles.
  - **Gráfica expandida en móvil horizontal ([css/responsive.css](../css/responsive.css))**: en `@media (max-height: 520px) and (max-width: 900px)` se compactó `.lesson-graph-card.is-graph-expanded`, se ocultaron elementos secundarios de cabecera (`.lesson-graph-desc`, `.didactic-step-badge`), se dispuso `.lesson-graph-presets` en fila horizontal deslizable y se fijó `.lesson-canvas-box` (`height: clamp(185px, 52dvh, 250px); min-height: 185px;`) para que el lienzo sea visible de inmediato sin desplazarse.
  - **Pruebas y versionado ([tests/ui-ux-guards.test.js](../tests/ui-ux-guards.test.js), [tests/haptics-and-prefs.test.js](../tests/haptics-and-prefs.test.js), [js/version.js](../js/version.js), [js/precache-manifest.js](../js/precache-manifest.js))**: actualizadas las pruebas para verificar la ausencia de bloqueo de salida/recuadros en flechas, incrementada la versión a `1.6.1` y regenerado el manifiesto de precaché (79 recursos).
- **Verificación**: Auditoría sintáctica (`node --check`), inspección visual en Chromium headless en móvil (`390×844`, claro y oscuro) y tableta, y suite `node --test tests/*.test.js` aprobada.

---
## v1.7.0 — Navegación fluida en misma sección de estudio, rediseño insignia de PrepMat y herramientas divididas
- **Qué cambió**:
  - **Guardia de navegación refinada ([js/app.js](../js/app.js))**: agregado `isSameStudySection(target)` dentro de `guardNavigation()` para permitir cambiar libremente entre pestañas (`Teoría`, `Ejemplos`, `Práctica`, `Formulario`, `Evaluación`) o usar botones internos (`#btn-go-examples`, `#btn-go-exercises`, volver a teoría) dentro del mismo tema y materia sin mostrar el diálogo de confirmación; el aviso se conserva al cambiar a otro tema, otra materia, otro panel/herramienta o al abandonar una evaluación activa.
  - **Encabezado insignia de PrepMat ([js/tools/prepmat.js](../js/tools/prepmat.js), [css/tools.css](../css/tools.css), [css/responsive.css](../css/responsive.css))**: sustituido `.tool-header-card` por `.prepmat-hero-header`, con emblema `🎓`, marca tipográfica `PrepMat`, insignia `Simulador PRO`, distintivo `Bachillerato & Licenciatura`, resumen de sus **9 ramas matemáticas** y cuatro cápsulas de capacidades.
  - **Herramientas divididas y PrepMat destacado ([js/app.js](../js/app.js), [css/layout.css](../css/layout.css), [css/components.css](../css/components.css), [css/responsive.css](../css/responsive.css))**:
    - En **Barra lateral**: `PrepMat · Exámenes` destacado arriba en `.nav-item-prepmat` con insignia dorada `★ PRO` (`.nav-badge-prepmat` con especificidad garantizada en modo activo, claro y oscuro), y herramientas divididas en `Gráficas y Referencia` (`Graficador`, `Formularios`, `Editor`) y `Cálculo y Resolución` (`Calculadora científica`, `Resolución guiada`, `CAS`).
    - En **Menú rápido de inicio (`#hero-more-menu`)**: acceso destacado `.btn-hero-prepmat-featured` con borde dorado sobre `.hero-more-links-grid`.
    - En **Laboratorio de Herramientas Interactivas (Panel Principal)**: tarjeta estelar a ancho completo `.dash-prepmat-spotlight` con botón `Abrir PrepMat →`, seguida de dos grupos `.dash-tools-group` (`Gráficas, Fórmulas y Notación` y `Cálculo y Resolución Guiada`) con íconos en cápsula y contraste adaptado a claro/oscuro.
  - **Pruebas y versionado ([tests/ui-ux-guards.test.js](../tests/ui-ux-guards.test.js), [js/version.js](../js/version.js), [js/precache-manifest.js](../js/precache-manifest.js))**: añadidas aserciones para `isSameStudySection`, `.prepmat-hero-header`, `.dash-prepmat-spotlight` y `.nav-item-prepmat`; actualizada la versión a `1.7.0` y regenerado el manifiesto de precaché (79 recursos).
- **Verificación**: Auditoría sintáctica (`node --check`), comprobación de navegación interna/externa e inspección visual en Chromium headless en móvil (`390×844`, claro y oscuro) y tableta (`768×1024`), y suite `node --test tests/*.test.js` aprobada.

---
## v1.8.0 — Múltiples métodos de resolución, explicación en palabras sencillas, animaciones corregidas, barra móvil minimalista y estilo PrepMat equilibrado
- **Qué cambió**:
  - **Botón `"💬 Explicar en palabras más sencillas"` en cada apunte y múltiples formas de resolver en los 24 temas ([index.html](../index.html), [js/app.js](../js/app.js), [css/components.css](../css/components.css), [js/data/curriculum-enrichment-1.js](../js/data/curriculum-enrichment-1.js), [js/data/curriculum-enrichment-2.js](../js/data/curriculum-enrichment-2.js), [js/data/curriculum-enrichment-3.js](../js/data/curriculum-enrichment-3.js))**:
    - Integrada la capa de enriquecimiento curricular para las 9 materias y los 24 temas del currículo, con enfoque reforzado en **Límites**, **Derivadas**, **Integrales** y **Cálculo Diferencial e Integral**.
    - Agregada la sección `#sec-metodos` (`🧭 Estrategias y Enfoques Múltiples`) con enfoques alternativos de resolución (`solvingApproaches`) en cada tema (incluyendo expresamente la definición de derivada por $t \to x$ con cociente $\frac{f(t)-f(x)}{t-x}$ junto a $h \to 0$ en `der-1`) y acordeones `🔄 Otras formas de resolver este mismo problema` (`alternativeMethods`) en ejemplos resueltos, adaptando `.alt-methods-summary` al tema oscuro (`--primary-800`).
    - Añadido el botón desplegable `.simple-explain-btn` / `.simple-explain-panel` en introducciones, conocimientos previos, conceptos, definiciones formales, teoremas, demostraciones, fórmulas, errores frecuentes, estrategias y ejemplos resueltos.
  - **Corrección geométrica y visual de las 9 animaciones ([js/tools/demo-animations.js](../js/tools/demo-animations.js), [tests/demo-animations.test.js](../tests/demo-animations.test.js))**:
    - Reparada la tangente roja móvil en `der-velocidad-instantanea` trazándola con `drawLineSegmentInRect` sobre el mismo sistema de coordenadas que $s(t) = t^2$ para que pase exactamente por el punto verde de tangencia en todo el recorrido, y separado verticalmente el letrero `"Posición actual"` respecto al marcador rojo de la pista superior.
    - Corregidos el trazo de tangente/referencia en `der-construccion-fprima` y el dominio/escala visible de `lim-salto-infinito`, `der-secante-tangente` y `der-no-derivable`; añadido fondo protector en `drawClampedLabel` (`bgPlateColor`) para evitar que líneas guías o asíntotas atraviesen las etiquetas del lienzo.
  - **Barra superior móvil minimalista y botones laterales al desplazarse ([css/responsive.css](../css/responsive.css), [css/layout.css](../css/layout.css))**:
    - En `< 768 px`, `.top-header` deja de mostrarse como bloque traslúcido en dos filas y pasa a una tira transparente ligera de una sola fila (`36 px` de altura) con `[☰] [↩ Volver] [🔍 Buscar…] [🌙] [🧮]`, conservando intactos los botones laterales flotantes (`#btn-floating-open-sidebar` a la izquierda y `#btn-floating-open-quick-calc` a la derecha) al desplazarse por la página.
  - **Flechas más amplias en tiras deslizables sin desbordar ([css/components.css](../css/components.css))**:
    - Ajustada `.hscroll-arrow` a `height: clamp(28px, calc(100% - 4px), 42px)` con `aspect-ratio: 1 / 1`, `font-size: 1.68rem`, reposicionamiento interno de `.is-right` y acolchado de `3rem` en claro y oscuro sin sombras ni recortes.
  - **Estilo sereno de PrepMat similar a CAS ([css/layout.css](../css/layout.css), [css/components.css](../css/components.css), [css/tools.css](../css/tools.css))**:
    - Unificados `.nav-item-prepmat`, `.nav-badge-prepmat`, `.btn-hero-prepmat-featured`, `.hero-prepmat-tag`, `.dash-prepmat-spotlight`, `.dash-prepmat-star-badge` y `.prepmat-edition-pill` hacia una estética neutra y discreta equivalente a `.nav-item-cas` / `.nav-badge-cas`.
  - **Pruebas, precaché y versionado ([tests/curriculum-methods-and-simple.test.js](../tests/curriculum-methods-and-simple.test.js), [tests/demo-animations.test.js](../tests/demo-animations.test.js), [js/version.js](../js/version.js), [js/precache-manifest.js](../js/precache-manifest.js))**:
    - Creada la suite `tests/curriculum-methods-and-simple.test.js` (validación estructural y compilación KaTeX estricta `throwOnError: true` en todos los enriquecimientos) y ampliada `tests/demo-animations.test.js` con comprobación geométrica Canvas 2D; versión elevada a `1.8.0` y manifiesto de precaché regenerado (`82` recursos).
- **Verificación**: Auditoría sintáctica (`node --check`), inspección visual en Chromium headless (escritorio `1366×900` y móvil `390×844` en modo claro y oscuro cubriendo los botones laterales, barra móvil minimalista, flechas de desplazamiento, sección `#sec-metodos` con `t - x`, tarjetas `"en palabras más sencillas"` y todas las animaciones), y suite completa `node --test tests/*.test.js` aprobada.

---
## v1.9.0 — Animación de bienvenida menú por menú, cierre en teclado virtual oscuro, 3 tipos de letra adicionales y más ejemplos por método
- **Qué cambió**:
  - **Animación de bienvenida y recorrido interactivo menú por menú ([js/tools/welcome-tour.js](../js/tools/welcome-tour.js), [js/app.js](../js/app.js), [css/components.css](../css/components.css), [index.html](../index.html))**:
    - Creado `window.MatInteractiva.WelcomeTour` con 12 pasos dinámicos que recorren en vivo la barra superior, panel principal, menú lateral, lecciones de 9 etapas, PrepMat, Graficador, Formularios, Editor Visual, Resolución Guiada / Calculadora y Ajustes.
    - Incorpora escenario animado de apertura con símbolos matemáticos en órbita, foco *Spotlight* desplazable, diálogos progresivos por bloques, píldoras destacadas, modo de reproducción automática (`▶ Auto` / `⏸ Pausar`), navegación por teclado y guardado del estado `welcomeTourCompleted` en `matematica_interactiva_preferencias_v1`.
    - Se muestra automáticamente en la primera visita y puede repetirse desde Ajustes (`#btn-start-welcome-tour`) o desde el menú rápido de inicio (`#btn-hero-tour`). Las previsualizaciones de lección usan `openSubject(..., { previewOnly: true })` para no alterar XP ni temas estudiados.
  - **Botón `✕ Ocultar` en el teclado virtual oscuro de MathLive ([js/engine/math-input.js](../js/engine/math-input.js), [css/tools.css](../css/tools.css))**:
    - Añadidos `hideVirtualKeyboard()` y `ensureVirtualKeyboardCloseButton()` con observador DOM (`MutationObserver`) y escucha de eventos `virtual-keyboard-toggle` / `geometrychange` de `window.mathVirtualKeyboard` para inyectar un botón táctil `.mat-mlk-close-btn` (`✕ Ocultar`) en cada `.MLK__toolbar` (pestañas `123`, `∞≠∈`, `abc`, `αβγ`), cerrando el teclado de inmediato sin perder el contenido editado.
  - **Tres tipos de letra adicionales en Ajustes ([js/engine/haptics.js](../js/engine/haptics.js), [css/variables.css](../css/variables.css), [css/components.css](../css/components.css), [index.html](../index.html), [js/app.js](../js/app.js))**:
    - Agregada la preferencia `fontFamily` (`moderna`, `academica`, `tecnica`, `lectura`) en `matematica_interactiva_preferencias_v1` con respaldo seguro `'moderna'` y selector visual de 4 tarjetas en Ajustes (`#settings-row-font-family`) sin dependencias ni peticiones externas.
  - **Más ejemplos resueltos por cada forma de resolver ([js/data/curriculum-approach-examples.js](../js/data/curriculum-approach-examples.js), [js/app.js](../js/app.js), [css/components.css](../css/components.css))**:
    - Creado `js/data/curriculum-approach-examples.js` con **192 ejemplos adicionales verificados** (2 extra por cada uno de los 96 métodos de `solvingApproaches` en los 24 temas, logrando 3 ejemplos concretos por método), renderizados en bloques desplegables `.approach-more-examples` dentro de cada tarjeta de estrategia.
  - **Pruebas, precaché y versionado ([tests/curriculum-methods-and-simple.test.js](../tests/curriculum-methods-and-simple.test.js), [tests/welcome-tour-and-v19.test.js](../tests/welcome-tour-and-v19.test.js), [js/version.js](../js/version.js), [js/precache-manifest.js](../js/precache-manifest.js))**:
    - Ampliadas las pruebas para validar los 192 ejemplos extra en KaTeX estricto, el botón de cierre del teclado MathLive, los 4 tipos de letra y el recorrido de bienvenida; versión elevada a `1.9.0` y precaché regenerado (`84` recursos).
- **Verificación**: Auditoría sintáctica (`node --check`), regeneración de precaché (`node scripts/update-precache.mjs`) y ejecución completa de `node --test tests/*.test.js`.

---
## v1.9.1 — Corrección de animación de bienvenida, bloqueo estricto de scroll, diseño amigable en celular y contraste gris en modo claro
- **Qué cambió**:
  - **Bloqueo estricto de scroll durante el recorrido ([js/tools/welcome-tour.js](../js/tools/welcome-tour.js), [css/layout.css](../css/layout.css), [js/app.js](../js/app.js))**: añadidas clases `html.has-welcome-tour` / `body.has-welcome-tour`, bloqueo en fase de captura de eventos `wheel`, `touchmove` y teclas de desplazamiento, e integración con `syncModalScrollLock()` y `scrollPageToTop()` (scroll instantáneo `behavior: 'auto'` durante transiciones del recorrido para evitar desfases).
  - **Encuadre exacto y cero recortes ([js/tools/welcome-tour.js](../js/tools/welcome-tour.js))**: agregado `frameTargetInstantly()` para centrar elementos fuera de pantalla (como el Editor Visual) antes de bloquear el scroll, re-medición tras `transitionend` en paneles animados (menú lateral móvil y Ajustes) y acotamiento estricto del foco y la tarjeta dentro del viewport visible.
  - **Diseño sereno y amigable en celular ([css/components.css](../css/components.css), [js/tools/welcome-tour.js](../js/tools/welcome-tour.js))**: reemplazada la tira de 12 puntos y órbita recargada por una hoja inferior limpia con barra de progreso lineal, diálogos concisos, botones táctiles amplios y ocultación correcta de `.wt-nav-btn[hidden]` en el paso 1.
  - **Mejor contraste en modo claro con tonos grises ([css/variables.css](../css/variables.css), [css/components.css](../css/components.css))**: refinados fondo base (`#e5e7eb`), superficies secundarias, bordes (`rgba(71, 85, 105, 0.24)`), píldoras, tarjetas en celular y paleta neutra del recorrido de bienvenida en modo claro y oscuro.
- **Verificación**: Inspección visual en Chromium headless en escritorio (`1280×720`) y móvil (`390×844`) en modo claro y oscuro, comprobación real de bloqueo `mouseWheel`, auditoría sintáctica y suite `node --test tests/*.test.js` aprobada (`65/65`).

---
## v1.9.2 — Alineación exacta de cuadros luminosos (Spotlight) en los 12 pasos para celular y tableta
- **Qué cambió**:
  - **Scroll estrictamente instantáneo durante el recorrido ([js/tools/welcome-tour.js](../js/tools/welcome-tour.js), [js/app.js](../js/app.js), [css/layout.css](../css/layout.css))**: reemplazado `behavior: 'auto'` (que seguía `scroll-behavior: smooth` del documento y provocaba desfases de hasta +448 px y +1481 px al medir antes de terminar el desplazamiento) por `instantScrollTo()` con `behavior: 'instant'` y `html.scrollTop` síncrono.
  - **Cero corrimiento por animación de vistas ([css/layout.css](../css/layout.css))**: añadida la regla `html.has-welcome-tour .main-content > * { animation: none !important; }` para eliminar el desplazamiento inicial de `10 px` de `lgViewTransitionIn` mientras el recorrido está activo.
  - **Selectores exactos en las 12 etapas y radios sincronizados ([js/tools/welcome-tour.js](../js/tools/welcome-tour.js), [css/components.css](../css/components.css))**: corregidos los objetivos de Graficador, Formularios y Resolución Guiada a `.subject-header-card`, Lecciones a `.hscroll-shell.is-learning-tabs, .learning-tabs` y PrepMat a `.prepmat-hero-header`; añadido `resolveSpotlightRadius()`, margen de borde `edge = 2px` para no cortar el título del menú lateral en tableta y monitor continuo (`startAlignmentMonitor` con `ResizeObserver` + seguimiento por cuadro + `.wt-spotlight.is-tracking`).
- **Verificación**: Auditoría automatizada de los 12 pasos (36 capturas completas) en Chromium headless sobre celular (`390×844`) y tableta (`768×1024` y `1024×768`) confirmando deltas simétricos exactos (`±4px` móvil/tableta vertical, `±6px` tableta horizontal), `lock=true` en los 36 estados y `65/65` pruebas aprobadas en `node --test tests/*.test.js`.

---
## v1.9.3 — Auditoría y perfeccionamiento del responsive móvil (sin alterar tableta ni escritorio)
- **Qué cambió**:
  - **Saneamiento de cascada y eliminación de conflictos CSS ([css/responsive.css](../css/responsive.css), [css/tools.css](../css/tools.css), [css/print.css](../css/print.css))**:
    - Reordenados los breakpoints de `css/responsive.css` en orden descendente estricto (`900px` → `767px` → `640px` → `480px` → `360px`), eliminando reglas muertas/sobrescritas (`<= 430px` y `<= 360px` pisadas por `<= 480px` y `<= 640px`), la reversión contradictoria del modal rápido de calculadora en `<= 480px` y los conflictos de `.calc-keypad-grid` (`4` vs `6` columnas) y `.mvk-tabs-bar` en `css/tools.css`. Reducidos los usos de `!important` en `css/responsive.css` de `63` a `13`.
    - Reubicados los botones flotantes móviles (`#btn-floating-open-sidebar` y `#btn-floating-open-quick-calc`) a las esquinas inferiores seguras en `<= 767px` y ocultados automáticamente mientras el teclado matemático visual está abierto (`.has-vkb-open` / `.exercise-vkb-drawer.is-open` / `.mvk-panel` visible en la franja inferior) para no bloquear ninguna tecla; objetivos táctiles de `44 px` en controles principales y colapsables.
  - **Jerarquía limpia y paneles secundarios contraíbles solo en móvil `< 768px` ([js/app.js](../js/app.js), [js/tools/grapher.js](../js/tools/grapher.js), [js/tools/formula-sheets.js](../js/tools/formula-sheets.js), [css/responsive.css](../css/responsive.css), [css/print.css](../css/print.css))**:
    - **Protección en tableta y escritorio (`>= 768px`)**: los desplegables móviles (`.topic-actions-collapsible`, `.lesson-toc-details`, `.grapher-mobile-details`, `.fs-subject-details`) permanecen abiertos permanentemente y bloquean cualquier colapso accidental por ratón o teclado en `>= 768px`, con sincronización automática de etiquetas al redimensionar.
    - **Inicio**: cuadrícula `2×2` para `.stats-grid` y botones lado a lado en `.continue-actions` (`<= 640px`).
    - **Lecciones**: herramientas del tema e índice de lección contraíbles en `< 768px`; `.learning-tabs` en cuadrícula `2×2` con las 4 etapas siempre visibles en `<= 640px`; `alt-methods-details` contraído por defecto en celular.
    - **Ejercicios y Teclado Matemático**: barra rápida de símbolos `.math-quick-keypad` en 1 fila horizontal deslizable oculta al desplegar el teclado completo (`.has-vkb-open`), acciones secundarias en 2 columnas y `.mvk-tabs-bar` en 1 fila horizontal con cabecera compacta en 1 línea.
    - **Graficador**: presets en fila horizontal deslizable, eliminación del aviso de gestos duplicado en todo `< 768px` (`.grapher-help-text`) y bloques secundarios de cálculo/tabla contraíbles.
    - **Calculadora**: conmutador `DEG / RAD` en 2 columnas horizontales y supresión del título duplicado dentro del modal rápido para que todas las filas (incluido `=`) quepan sin desplazamiento en `360×800`.
    - **Formularios**: modalidad en 2 columnas compactas, selector de 9 módulos contraíble unificado en `<= 767px` con etiquetas responsivas sincronizadas (`.fs-selector-label-desktop` / `.fs-selector-label-mobile`) y sustitución de estilos inline en `.fs-card-actions` por clases CSS limpias (`44 px` táctil en móvil).
  - **Versionado ([js/version.js](../js/version.js), [docs/CAMBIOS.md](../docs/CAMBIOS.md))**: versión elevada a `1.9.3` con notas para el usuario.
- **Verificación**: Auditoría sintáctica (`node --check`), suite completa `node --test tests/*.test.js` (`65/65` aprobadas) y validación visual + funcional interactiva (claro y oscuro) en Chromium headless en las 7 resoluciones (`360×800`, `390×844`, `430×932`, `700×900`, `768×1024`, `1024×768`, `1366×768`) confirmando `0` teclas bloqueadas por botones flotantes, `0` colapsos accidentales en tableta/escritorio, `0` errores de consola y `0` desbordamientos horizontales.

---
## v1.9.4 — Teclado matemático en todas las gráficas, ajuste del botón de cierre MathLive y diálogo contextual difuminado
- **Qué cambió**:
  - **Gráficas interactivas y Graficador con teclado matemático unificado ([js/tools/lesson-graphs.js](../js/tools/lesson-graphs.js), [js/tools/grapher.js](../js/tools/grapher.js), [js/engine/math-input.js](../js/engine/math-input.js), [js/app.js](../js/app.js), [js/tools/expression-editor.js](../js/tools/expression-editor.js), [js/tools/guided-solver.js](../js/tools/guided-solver.js), [css/tools.css](../css/tools.css))**:
    - Reemplazados los `<input type="text">` planos de funciones en `lesson-graphs.js` (`#${widgetId}-fn`) y `grapher.js` (`f(x)`, `g(x)`, `h(x)`) por `createMathFieldController` y `renderVisualKeyboard` (con conmutador `⌨️ Teclado` y sincronización de presets).
    - Añadidas las opciones `hideNativeToggle` y `disableNativeKeyboard` en `createMathFieldController` para impedir la apertura del teclado nativo del teléfono al escribir ecuaciones o funciones, manteniendo intacto el teclado físico en escritorio.
  - **Botón `✕ Ocultar` sin recortes en MathLive ([css/responsive.css](../css/responsive.css))**:
    - Compactados el relleno y tipografía de `.MLK__toolbar`, `.segmented-control button` y `.mat-mlk-close-btn` en `<= 640px` para que `✕ Ocultar` sea completamente visible en `360px`.
  - **Diálogo contextual de confirmación sin cubrir toda la pantalla ([css/responsive.css](../css/responsive.css))**:
    - Excluidos `.app-confirm-backdrop` y `.app-confirm-window` de las reglas de pantalla completa del modal rápido en `<= 640px`, restaurando la tarjeta contextual compacta y centrada (`max-width: 400px`) sobre el fondo difuminado Liquid Glass.
  - **Versionado ([js/version.js](../js/version.js), [docs/CAMBIOS.md](../docs/CAMBIOS.md))**: versión elevada a `1.9.4`.
- **Verificación**: Auditoría sintáctica (`node --check`), suite completa `node --test tests/*.test.js` (`65/65` aprobadas) e inspección visual y funcional en Chromium headless (`360×800`, `390×844` y `1366×768`) confirmando el botón `✕ Ocultar` sin recortes, el diálogo contextual con fondo difuminado y la escritura matemática con el teclado visual en gráficas de lección y Graficador.

---
## v1.10.0 — Actualización integral de los 9 formularios con todos los métodos de resolución de cada rama matemática
- **Qué cambió**:
  - **50 fichas de métodos paso a paso añadidas a los 9 módulos ([js/tools/formula-sheets.js](../js/tools/formula-sheets.js))**: el compendio crece de `104` a `154` fichas (`104` fórmulas + `50` métodos estructurados) cubriendo todos los enfoques de resolución del currículo (`solvingApproaches` y métodos alternativos), del solucionador guiado (`step-solver.js`) y de PrepMat:
    - **1. Aritmética (`1.4`, 5 métodos)**: PEMDAS de adentro hacia afuera, reescritura fraccionaria/negativa y atajo «raíz primero», Algoritmo de Euclides (MCD) + MCM + limpieza de fracciones complejas, proporcionalidad directa/inversa y reducción a la unidad, congruencias modulares y combinatoria básica.
    - **2. Álgebra (`2.5`, 7 métodos)**: árbol de factorización y trinomio $ax^2+bx+c$ (método $ac$ y $a/a$), Teorema del Factor y División Sintética (Ruffini), completar el TCP, racionalización cúbica / factorización inversa / cambio radical, ecuación lineal y producto cero, sistemas $2\times 2$ (reducción, sustitución, igualación y Cramer) e inecuaciones racionales por puntos críticos y tabla de signos.
    - **3. Geometría (`3.4`, 5 métodos)**: ternas pitagóricas escaladas y diferencia de cuadrados en Pitágoras, descomposición por altura vs. Herón, semejanza (Tales) / corona circular / potencia de un punto, construcción de recta (punto-pendiente vs. despeje de $b$ y perpendicular) y distancia mínima por vector normal + excentricidad de cónicas.
    - **4. Trigonometría (`4.5`, 4 métodos)**: triángulo auxiliar (SOH-CAH-TOA) y deducción pitagórica, reducción al cuadrante I (ángulo de referencia y signos), demostración de identidades (senos/cosenos y conjugado trigonométrico) y ecuaciones trigonométricas en $[0, 2\pi)$ por sustitución cuadrática.
    - **5. Funciones (`5.4`, 5 métodos)**: método de los 3 semáforos para dominio, cálculo y verificación de función inversa ($x \leftrightarrow y$), división polinomial para asíntotas oblicuas y huecos removibles, ecuaciones exponenciales (bases iguales vs. $\ln$) y ecuaciones logarítmicas (unificación vs. exponenciación $e^{(\cdot)}$).
    - **6. Límites (`6.4`, 6 métodos)**: definición formal $\varepsilon$-$\delta$ (Cauchy-Weierstrass) + laterales + tabla numérica, cambio racionalizador ($u = \sqrt[n]{g(x)}$) y traslación al origen ($h = x - a$), límites al infinito (división por $x^m$, términos dominantes, $t = -x$ e inversión $u = 1/x$), test de signos para asíntotas verticales vs. huecos, Teorema del Sándwich y ángulo medio para $1 - \cos(kx)$, y protocolo de continuidad por partes.
    - **7. Derivadas (`7.5`, 6 métodos)**: derivadas laterales + diferenciación numérica centrada + linealización $L(x)$, reescritura $a x^n$ + cociente como producto $u\cdot v^{-1}$ + sustitución de Leibniz, expansión previa de logaritmos y atajos de derivación implícita ($-F_x/F_y$), extremos absolutos en $[a, b]$ (competencia de fronteras), protocolo de optimización y MA–MG, y polinomios de Taylor/Maclaurin.
    - **8. Integrales (`8.5`, 6 métodos)**: reescritura algebraica previa + constante $C$ + comprobación por derivada, sustitución radical completa ($t = \sqrt{g(x)}$) y mental, método tabular (DI) de partes y coeficientes indeterminados, cambio de límites y simetría par/impar en $[-a, a]$, área neta vs. total + Trapecio y Regla de Simpson, e integrales impropias y $p$-integrales.
    - **9. Cálculo Aplicado (`9.5`, 6 métodos)**: atajo de Arquímedes y rebanadas horizontales ($dy$), integración en cinemática ($a(t)\to v(t)\to s(t)$, desplazamiento vs. distancia total), EDO separables (indefinida con $+C$ y definida desde $(x_0, y_0)$), crecimiento/decaimiento exponencial y vida media, EDO lineal de 1.º orden (factor integrante) + homogénea de 2.º orden, y álgebra lineal aplicada (determinante, inversa $2\times 2$, ortogonalidad y eigenvalores).
  - **Diseño visual, búsqueda e impresión de fichas de método ([js/tools/formula-sheets.js](../js/tools/formula-sheets.js), [css/print.css](../css/print.css))**:
    - Añadidos la insignia `.fs-formula-kind-badge` (`⚙️ Método`) y el bloque numerado paso a paso `.fs-meta-steps` / `.fs-method-steps` con estilos para pantalla e impresión monocromática en formato Carta (`@media print`).
    - Activado el renderizado KaTeX (`formatRichText`) también en los títulos `.fs-formula-name` e incorporados los pasos (`f.steps`) y tipo (`f.kind`) al filtro de búsqueda instantánea.
  - **Versionado ([js/version.js](../js/version.js), [docs/CAMBIOS.md](../docs/CAMBIOS.md))**: versión elevada a `1.10.0`.
- **Verificación**: Compilación estricta de las `1,448` expresiones KaTeX del formulario (`0` errores), auditoría sintáctica (`node --check`), suite completa `node --test tests/*.test.js` (`65/65` aprobadas) y verificación visual y de búsqueda en Chromium headless (escritorio y móvil `360×800`).

---
## v1.10.1 — Botones flotantes de barra lateral y calculadora en la parte superior en teléfono
- **Qué cambió**:
  - **Reubicación de botones flotantes en móvil ([css/responsive.css](../css/responsive.css))**: movidos `.floating-mobile-menu-btn` (`☰`) y `.floating-mobile-calc-btn` (`🧮`) de la parte inferior a las esquinas superiores (`top: calc(0.75rem + env(safe-area-inset-top, 0px)); bottom: auto;`) en `<= 767px`, eliminando la ocultación innecesaria al abrir el teclado matemático inferior.
  - **Versionado ([js/version.js](../js/version.js), [docs/CAMBIOS.md](../docs/CAMBIOS.md))**: versión elevada a `1.10.1`.
- **Verificación**: Suite completa `node --test tests/*.test.js` (`65/65` aprobadas) y verificación de posición en Chromium headless (`360×800`) confirmando ambos botones en la franja superior (`top = 12px`).

---
## v1.11.0 — Reacomodo Arquitectónico Modular, Flujo «Solo Abrir lo Necesario», Motor Simbólico Propio y 144 Formas de Resolver
- **Qué cambió**:
  - **Fase 0 — Limpieza y red de seguridad**: creada etiqueta Git `respaldo-pre-reacomodo` sobre `fd1b7ac` y eliminados `23` archivos duplicados obsoletos en la raíz (`app.js`, `calculator.js`, `components.css`, `curriculum-part1..3.js`, `DISENO_LIQUID_GLASS.md`, `INFORME_ANALISIS.md`, `expression-editor.js`, `formula-sheets.js`, `grapher.js`, `guided-solver.js`, `layout.css`, `lesson-graphs.js`, `math-input.js`, `math-parser.js`, `math-renderer.js`, `print.css`, `responsive.css`, `step-solver.js`, `storage.js`, `tools.css`, `variables.css`).
  - **Fase 1 — Currículo unificado en 24 temas autónomos ([js/data/curriculum-registry.js](../js/data/curriculum-registry.js), `js/data/topics/*.js`)**:
    - Reemplazados los `7` archivos en cascada (`curriculum-part1..3.js`, `curriculum-enrichment-1..3.js`, `curriculum-approach-examples.js`) por `curriculum-registry.js` (`registerTopic` independiente del orden) y `24` archivos autónomos en `js/data/topics/<topicId>.js`.
    - Unificado el esquema `methods[]` (con alias de compatibilidad `solvingApproaches`), identificador estable `id`, enlace `methodId` en ejemplos, rutas alternativas, errores frecuentes, ejercicios (`hintsByMethod` conservando los `120` IDs originales) y evaluaciones.
  - **Fases 2 y 3 — Vistas modulares, Pantalla de Preparación y Carga Perezosa Real (`js/views/*.js`, [css/study-flow.css](../css/study-flow.css), [js/app.js](../js/app.js), [js/engine/haptics.js](../js/engine/haptics.js))**:
    - Extraídas `6` vistas modulares (`components.js`, `dashboard.js`, `subject.js`, `topic-theory.js`, `topic-practice.js`, `quiz.js`), reduciendo `js/app.js` de `4,103` a `2,183` líneas.
    - Añadidos `methodByTopic` y `levelByTopic` (campos opcionales en `matematica_interactiva_preferencias_v1`) con persistencia automática por tema.
    - Implementada la **Pantalla / Panel de Preparación** (`¿Qué quieres hacer? · ¿Con qué método? · ¿Con qué nivel?`), teoría ligera con carga perezosa real en `<details>` (`#sec-etapa-2`, `#sec-teoria-profunda`, `#sec-etapa-5` con montaje diferido de `<canvas>` y `#sec-etapa-7` filtrado por método), ejemplos priorizados y pistas de ejercicios adaptadas al método elegido.
    - Creado `css/study-flow.css` con tokens semánticos claro/oscuro (WCAG AA/AAA, sin `backdrop-filter` sobre tarjetas repetidas y respeto a `prefers-reduced-motion`). *(Nota: la Fase 4 de adopción visual externa queda lista para aplicarse cuando se proporcione el diseño de referencia).*
  - **Fases 5 y 6 — Motores simbólicos sin dependencias y Solucionador Guiado por Métodos ([js/engine/symbolic-diff.js](../js/engine/symbolic-diff.js), [js/engine/poly.js](../js/engine/poly.js), [js/engine/radicals.js](../js/engine/radicals.js), [js/engine/step-solver.js](../js/engine/step-solver.js), [js/engine/method-registry.js](../js/engine/method-registry.js), [js/tools/guided-solver.js](../js/tools/guided-solver.js))**:
    - `SymbolicDiff`: AST simbólico, simplificador algebraico, derivación con pasos didácticos (potencia, producto, cociente, cadena, trigonométricas, inversas, exponenciales y logaritmos), derivación logarítmica, derivación implícita (`-Fx/Fy`), orden superior (`nthDerivative`) y **Recta Tangente + Recta Normal** (incluyendo casos horizontal y vertical).
    - `Poly`: factorización automática paso a paso (factor común, diferencia de cuadrados, TCP, cubos, método `ac` y raíces racionales + Ruffini), división sintética con tabla LaTeX y Teorema del Residuo, completar cuadrados y expansión.
    - `Radicals`: simplificación de radicales y racionalización completa (monomio, binomio con conjugado, cúbica y numerador para límites `0/0`).
    - `StepSolver` y `MethodRegistry`: agregados `solveFractionsCross`, `solveQuadraticByMethod`, `solveSystem2x2ByMethod`, **Recta Normal** en `solveCalculusFunction` y catálogo dinámico de `12` tipos de problemas con sub-métodos y enlace profundo desde las lecciones.
  - **Fases 7 y 8 — Expansión curricular (`96 → 144` formas de resolver y `40 → 107` preguntas de evaluación)**:
    - Ampliadas las formas de resolver a `144` (`5–7` por cada uno de los `24` temas, todas con ejemplos adicionales verificados en KaTeX estricto).
    - Ampliadas las evaluaciones a `107` preguntas (`4–5` por tema) vinculadas a `methodId`, con respuestas balanceadas y retroalimentación justificada.
  - **Hallazgos corregidos durante la auditoría real en navegador**:
    - Corregido el ida y vuelta MathLive `\operatorname{sen}(x)` / funciones en español tras números o exponentes (`x^3sen(x)`, `2tg(x)`) en `math-input.js`, `math-parser.js` y `symbolic-diff.js` con prueba de regresión dedicada.
    - Formateados en bloques multilínea `\begin{aligned}` los pasos largos de Ruffini y Rectas Tangente/Normal para eliminar recortes visuales.
    - Corregido el desbordamiento horizontal (`+49 px`) del Editor Visual en escritorio (`minmax(0, ...)` en `.two-col-grid` y `.editor-eval-controls-grid`) y el aviso de Chrome en `navigator.vibrate` antes de la activación del usuario (`navigator.userActivation.hasBeenActive`).
  - **Versionado y precaché ([js/version.js](../js/version.js), [js/precache-manifest.js](../js/precache-manifest.js))**: versión elevada a `1.11.0` y manifiesto PWA actualizado (`113` recursos).
- **Verificación**: Auditoría sintáctica (`node --check` en todos los `.js`/`.mjs`), suite completa `node --test tests/*.test.js` (`79/79` pruebas aprobadas, incluidas `symbolic-engine.test.js`, `curriculum-schema.test.js`, `study-flow-and-views.test.js`, `version-consistency.test.js`, `branding.test.js`, `no-external-requests.test.js`, `pwa-offline.test.js` y `ui-ux-guards.test.js`), y auditoría E2E + visual en Chromium real (`1280×800` y `390×844`, claro y oscuro) sobre los `24` temas, los `12` modos del Solucionador y todas las herramientas (`0` errores de consola, `0` excepciones, `0` peticiones externas, `0` errores KaTeX y `0` desbordamientos horizontales).






---

## Versión 1.12.0 (2026-12-01) — Expansión Curricular (12 Materias · 53 Temas), Índice Multiperspectiva y Cuaderno Imprimible (A Lápiz + Solucionario Separado + Hojas Milimétricas)

- **Qué cambió**:
  - **12 Materias en el menú lateral y 53 Temas autónomos (`+29` nuevos)**:
    - Conservando íntegras las 9 materias y 24 temas originales para compatibilidad total con `localStorage`, se añadieron 3 materias dedicadas en el menú lateral agrupado por 4 bloques: **Geometría Analítica y Cónicas** (`ga-1` a `ga-7`), **Álgebra Lineal y Vectores** (`lin-1` a `lin-3`) y **Probabilidad y Estadística** (`prob-1` a `prob-3`).
    - Se ampliaron también Aritmética (`arit-3`), Álgebra (`alg-4`, `alg-5`), Geometría Euclidiana (`geo-3`), Trigonometría (`trig-3`), Funciones (`func-3`), Límites (`lim-5`), Derivadas (`der-5`, `der-6` — *Geometría Analítica con Cálculo Diferencial*), Integrales (`int-4`, `int-5`, `int-6` — *Geometría Analítica con Cálculo Integral*) y Cálculo Avanzado (`calc-3`, `calc-4`, `calc-5`, `calc-6`).
  - **Nuevo apartado `🖨️ Cuaderno Imprimible` (`js/engine/worksheet-engine.js`, `js/tools/printable-worksheets.js`, `css/print.css`)**:
    - Impresión estrictamente separada en 3 pestañas independientes:
      1. **Hojas de Ejercicios a Lápiz**: series reproducibles por semilla de **30 ejercicios** con selector manual individual, densidad configurable de **1, 2, 4 (defecto), 6 u 8 ejercicios por hoja tamaño Carta**, estilos de escritura (blanco, cuadrícula, renglones, cuadrícula + mini plano cartesiano) y membrete de alumno.
      2. **Solucionario Paso a Paso Separado**: procedimiento atómico sin saltarse pasos (*Acción*, *¿Qué hacemos y por qué?*, bloque KaTeX, *Comprobación* y *Respuesta Final*) con límite estricto de **máximo 1 o 2 ejercicios por hoja Carta**.
      3. **Hojas Milimétricas Vectoriales Aparte**: 5 plantillas SVG exactas en milímetros reales (`clásica`, `cartesiana`, `4 planos 2×2`, `polar` e `isométrica 3D`) en 4 colores técnicos y copias configurables.
  - **Índice Principal Multiperspectiva (`js/views/dashboard.js`, `css/layout.css`, `js/engine/curriculum-index.js`)**:
    - Conserva intacta la **Vista Clásica** por materia y agrega selector para cambiar a **Mapa por Niveles/Bloques** y **Catálogo Rápido** (con salto directo a teoría, práctica o impresión a lápiz), más 2 nuevas rutas sugeridas.
  - **Gráficas Interactivas y Formularios**:
    - Nuevos modos nativos en `js/tools/lesson-graphs.js` para cónicas (`conic`), curvas polares (`polar`) y paramétricas (`parametric`).
    - Ampliación de `js/tools/formula-sheets.js` a 12 módulos completos.
- **Verificación**: `node scripts/update-precache.mjs` y suite completa `node --test tests/*.test.js` (incluyendo `tests/printable-worksheets.test.js`, compilación estricta KaTeX sobre los 53 temas y 390 ejercicios generados, y pruebas de versión, marca, cero peticiones externas y PWA offline).

---

## Versión 1.13.0 (2026-12-01) — Ejercicios Puramente Matemáticos en los 53 Temas, Hojas Milimétricas Configurables (Carta/A4/Oficio y Cobertura) y Hoja de Procedimiento Estructurada

- **Qué cambió**:
  - **Ejercicios puramente matemáticos en TODOS los 53 temas (`+159` ejercicios nuevos, `424` en total)**:
    - Conservando intactos todos los ejercicios aplicados y contextuales originales (`ex1..ex5`) y sus IDs en `localStorage`, se agregaron 3 ejercicios de resolución matemática directa (`ex6` básico, `ex7` intermedio, `ex8` avanzado con `style: "directo"`, sin planteamiento verbal) en cada uno de los 53 archivos de `js/data/topics/*.js`.
    - En `js/views/topic-practice.js`, `js/app.js` y `css/components.css`: se añadió filtro rápido por enfoque (`Todos`, `∑ Puramente matemáticos`, `🌍 Aplicados / contextuales`) e insignias claras (`∑ Directo` / `🌍 Aplicado`) en cada tarjeta de ejercicio.
    - En `js/engine/worksheet-engine.js` y `js/tools/printable-worksheets.js`: se añadieron plantillas de cálculo directo y el filtro `styleFilter` (`todos` / `directo` / `aplicado`) en la generación de series de 30 ejercicios a lápiz.
  - **Configuración avanzada de Hojas Milimétricas (`js/engine/worksheet-engine.js`, `js/tools/printable-worksheets.js`, `css/print.css`)**:
    - Conservando las 5 plantillas técnicas existentes (`classic`, `cartesian`, `quad-cartesian`, `polar`, `isometric`), se agregó selector de **tamaño de página** (**Carta**, **A4** y **Oficio**) con inyección dinámica de `@page` al imprimir (`syncDynamicPageSizeStyle`) y preservación de escala física exacta en milímetros.
    - Se agregó selector de **adaptación de la cuadrícula**: **Hoja completa (respetando margen/borde)** o **Área específica** con 4 distribuciones (`Mitad superior`, `Mitad inferior`, `Recuadro central 12 × 12 cm` y `Dimensiones personalizadas en cm`) acompañadas de espacio de notas y tabulación.
  - **Nueva Hoja de Procedimiento Estructurada (`📋 4. Hoja de Procedimiento`)**:
    - 4.ª pestaña independiente en **Cuaderno Imprimible** (`js/engine/worksheet-engine.js`, `js/tools/printable-worksheets.js`, `css/print.css`) más tarjeta de acceso directo en el **Panel Principal** (`js/views/dashboard.js`).
    - Plantilla ordenada para desarrollar a mano cualquier ejercicio o problema: encabezado con datos del alumno, planteamiento/expresión, datos e incógnita, fórmulas/teoremas, tabla de **4, 6 u 8 pasos numerados** con fondo configurable (`cuadrícula`, `renglones` o `blanco`), columna opcional de justificación, mini plano/boceto auxiliar opcional, caja de comprobación y recuadro de respuesta final; disponible en **Carta, A4 y Oficio** (1 bloque amplio o 2 bloques compactos por hoja).
- **Verificación**: `node scripts/update-precache.mjs`, verificación sintáctica `node --check`, suite completa `node --test tests/*.test.js` (incluyendo validación estricta KaTeX y `MathParser.checkStudentAnswer` en los 424 ejercicios, tamaños Carta/A4/Oficio y cobertura de hojas milimétricas, y Hoja de Procedimiento) y comprobación visual E2E en Chromium headless.

---

## Versión 1.14.0 (2026-12-01) — Tema Individual de Expresiones y Notación Matemática Formal + Todos los Métodos y Conectores Formales ($\implies, \iff, \therefore, \because$) en el Cuaderno Imprimible

- **Qué cambió**:
  - **Nuevo tema individual `∴ Expresiones y Notación Matemática` (`js/data/topics/not-1.js`, `js/data/curriculum-registry.js`, `js/engine/curriculum-index.js`, `index.html`)**:
    - Integrado como 13.ª materia individual en el bloque *Fundamentos* del menú lateral y en el Índice Principal (`13` materias · `54` temas autónomos · `432` ejercicios interactivos).
    - Enseña cómo redactar y estructurar respuestas matemáticas correctamente: implicación/entonces ($\implies$) vs. flecha de función/límite ($\to$), equivalencia ($\iff$), conclusión/por lo tanto ($\therefore$), justificación/porque ($\because$), igualdad vs. aproximación ($\approx$) e identidad ($\equiv$), cuantificadores ($\forall, \exists, \in$), intervalos y cierre formal ($\blacksquare$), evitando el encadenamiento falso de signos `=`.
    - Incluye `5` métodos estructurados, `4` ejemplos resueltos comparando redacción incorrecta vs. formal, errores frecuentes, `8` ejercicios verificados (`5` aplicados + `3` directos con `style: "directo"`) y `5` preguntas de evaluación.
    - Incorporado el **13.º módulo** en **Formularios Matemáticos** (`js/tools/formula-sheets.js`) con fichas de conectores deductivos, símbolos de relación y protocolo formal en 5 bloques.
  - **Todos los métodos de solución y notación formal en el Cuaderno Imprimible (`js/engine/worksheet-engine.js`, `js/tools/printable-worksheets.js`, `css/print.css`)**:
    - Todas las plantillas del Cuaderno Imprimible (`47` plantillas, incluidas `2` nuevas para `notacion-matematica`) exponen `primaryMethodName` y `alternativeMethods[]` con el desarrollo completo de las distintas formas de resolver cada problema usando los mismos parámetros generados.
    - Todas las soluciones (pasos principales, métodos alternativos, comprobación y respuesta final) utilizan notación formal con $\implies$, $\iff$, $\because$, $\therefore$ y $\blacksquare$.
    - Añadida la cinta de referencia de notación formal (`FORMAL_NOTATION_LEGEND`) en las hojas de Ejercicios, Solucionario y Hoja de Procedimiento, junto con los controles `Sugerir métodos` y `Incluir todos los métodos`.
- **Verificación**: `node scripts/update-precache.mjs`, `node --check`, suite completa `node --test tests/*.test.js` y verificación E2E en Chromium headless.

---

## Versión 2.0.0 (2026-12-03) — Dinámica Diaria tipo Duolingo, Notificaciones Matutinas, XP Avanzado, 13 Formularios Mejorados, 540 Ejercicios, Centrado Exacto en Hojas Milimétricas, Rigor Matemático y Aviso Legal

- **Qué cambió**:
  - **Dinámica diaria tipo Duolingo y Sistema Avanzado de XP (`js/engine/gamification.js`, `js/tools/daily-practice.js`, `js/engine/storage.js`, `js/views/dashboard.js`, `js/views/topic-practice.js`, `js/app.js`)**:
    - Nueva herramienta `🔥 Práctica Diaria` (`practica-diaria`): sesiones rápidas de 5 u 8 ejercicios (Mixto, Repaso de Errores o Por Materia) con **Modo Reto (5 corazones)** y **Modo Libre (∞)**, barra de progreso animada, combos en vivo y pantalla resumen.
    - Nuevo **Panel Diario** en el Dashboard: meta diaria configurable (`30/60/100/150 XP`), Nivel (`1..60+`), **8 rangos académicos**, **Escudos de Racha (`🛡️`)** que protegen automáticamente ausencias de 1 día, **gráfica semanal de XP de 7 días**, **3 misiones diarias** con bonificación automática y vitrina desplegable de **16 insignias desbloqueables**.
    - Sistema de XP con multiplicadores de combo (`×1.25`, `×1.5`, `×2.0`), bonos por resolver sin pistas (`+5`), al primer intento (`+5`), bono diario de racha, meta diaria (`+20`) y cola inteligente de repaso espaciado (`mistakeQueue`).
    - Nueva 4.ª perspectiva `🛤️ Camino` (`data-index-mode="path"`) en el Índice Principal con nodos secuenciales por materia y coronas de dominio (`0` a `3`).
  - **Notificaciones Matutinas de Motivación Matemática desactivables (`js/engine/notifications.js`, `js/engine/haptics.js`, `sw.js`, `index.html`, `js/views/dashboard.js`)**:
    - Recordatorio 100 % local y desactivable desde Ajustes o el propio banner, con selector de hora matutina (`05:00`–`11:30`, defecto `08:00`), estilo (`Mixto`, `Frase`, `Micro-reto`), botón `Probar ahora` y banco curado de **60 mensajes y micro-retos**.
    - Integración con `Notification API`, `Service Worker` (`notificationclick` y `periodicsync`) y tarjeta matutina dentro de la app como respaldo universal sin servidores externos.
  - **Mejora integral de los 13 Formularios Matemáticos (`js/tools/formula-sheets.js`, `js/engine/haptics.js`, `css/components.css`, `css/print.css`)**:
    - Expansión profunda de los módulos 10 a 13 (*Geometría Analítica y Cónicas*, *Álgebra Lineal y Vectores*, *Probabilidad y Estadística*, y *Notación Formal*) a 12–16+ fichas con tarjetas de `⚙️ Método` paso a paso, y pulido de rigor en módulos 1–9.
    - Filtros rápidos (`Todo`, `Fórmulas`, `Métodos`, `Favoritas`), favoritos persistidos en `matematica_interactiva_preferencias_v1`, **Modo Flashcards** interactivo con volteo y selector de impresión **Carta / A4 / Oficio**.
  - **Más ejercicios matemáticos y plantillas de cuadernillo (`js/data/topics/*.js`, `js/engine/worksheet-engine.js`)**:
    - Incorporación de `ex9` (`style: "directo"`) y `ex10` (integrador avanzado) en los **54 temas** (`+108` ejercicios → **540 ejercicios interactivos**, conservando intactos todos los IDs `ex1..ex8`).
    - Incorporación de **10 nuevas plantillas reproducibles** en el Cuaderno Imprimible (`47 → 57` plantillas: números complejos, logarítmicas/exponenciales, ecuaciones trigonométricas, Taylor/Maclaurin, derivación implícita, integrales impropias, sustitución trigonométrica, Gauss-Jordan 2×2, eigenvalores 2×2 y distribución normal $Z$).
  - **Centrado geométrico exacto (`0.00 mm`) en Hojas Milimétricas y Rediseño Editorial de Impresión (`js/engine/worksheet-engine.js`, `js/tools/printable-worksheets.js`, `css/print.css`)**:
    - Corregido el desplazamiento en `cartesian` y `quad-cartesian` mediante múltiplos pares de `10 mm` (`20 mm`), grupos `<g transform="translate(gx, gy)">` con `<pattern>` anclado en `(0, 0)` local y origen exacto en `(gw/2, gh/2)` para Carta, A4 y Oficio (hoja completa y área específica), más simetría exacta en `polar` e `isometric`.
    - Añadido **Modo Ahorro de Tinta / Alto Contraste B&N** (`#btn-ws-toggle-ink-saver` / `.ws-ink-saver`) y pulido editorial en todas las hojas imprimibles.
  - **Auditoría de rigor matemático (`js/data/topics/*.js`, `js/tools/formula-sheets.js`, `js/engine/worksheet-engine.js`, `tests/math-rigor.test.js`)**:
    - Corrección de antiderivadas logarítmicas con valor absoluto ($\ln|x| + C$), dominios explícitos ($x \neq a$, $a \ge 0$), hipótesis de teoremas (L’Hôpital, Rolle/TVM, TFC) y consistencia formal de conectores ($\implies$ vs. $\iff$).
  - **Apartado de Responsabilidades Legales (`js/views/legal.js`, `index.html`, `js/app.js`, `css/components.css`)**:
    - Nueva vista `⚖️ Aviso y Responsabilidades Legales` accesible desde el menú lateral y Ajustes, cubriendo alcance educativo, descargo de cálculos críticos, privacidad 100 % local, notificaciones voluntarias, propiedad intelectual, licencias MIT locales (`KaTeX` y `MathLive`) y enlace opcional de Ko-fi.
- **Verificación**: `node scripts/update-precache.mjs`, `node --check` sobre todos los archivos JS/MJS, suite completa `node --test tests/*.test.js` (incluyendo `gamification-and-notifications.test.js`, `math-rigor.test.js`, `legal-and-ui.test.js` y aserciones de centrado `0.00 mm` en `printable-worksheets.test.js`) y verificación visual E2E en Chromium headless (escritorio y móvil, claro y oscuro).

---

## Versión 2.1.0 (2026-12-03) — Optimización de Rendimiento Multi-Dispositivo y Preparación para Empaquetado Móvil (Android/iOS)

- **Qué cambió**:
  - **Motor KaTeX optimizado (`js/engine/math-renderer.js`)**: caché LRU de `2,500` entradas en `renderMath()` y `formatRichText()`, más `output: 'html'` en `katex.renderToString()` para eliminar el árbol MathML oculto duplicado (~50 % menos nodos DOM, idéntico visualmente).
  - **Virtualización CSS, delegación y debounce (`css/components.css`, `css/print.css`, `js/tools/formula-sheets.js`, `js/views/dashboard.js`, `js/app.js`)**: `content-visibility: auto` en tarjetas largas fuera del viewport (restablecido a `visible` en `@media print`), delegación única de eventos en `#fs-document-mount` y *debounce* de `140 ms` en los tres buscadores.
  - **Arranque no bloqueante y caché PWA veloz (`index.html`, `sw.js`, `icons/*.png`)**: atributo `defer` en los `92` scripts, estrategia *Cache-First* para recursos versionados (`js/`, `css/`, `vendor/`, `icons/`, `manifest.webmanifest`) y compresión sin pérdida visual de los 4 íconos PNG (`747.5 KB → 31.9 KB`, `-95.7 %`).
  - **Ahorro de batería/GPU (`js/engine/ambient-bg.js`)**: tope de `24 FPS`, paleta cacheada sin lecturas DOM por cuadro y pausa automática bajo modales o gráficas expandidas.
  - **Preparación para empaquetado WebView/Capacitor (`index.html`, `js/app.js`, `css/components.css`, `docs/EMPAQUETADO_MOVIL.md`)**: `viewport-fit=cover`, `apple-mobile-web-app-status-bar-style`, márgenes `env(safe-area-inset-bottom)`, `overscroll-behavior-y: contain`, `touch-action: manipulation`, detección `isNativePackagedWebView()` y hook `ns.App.handleNativeBack()` para el botón Atrás de Android.
- **Verificación**: `node scripts/update-precache.mjs`, `node --check`, suite completa `node --test tests/*.test.js` (incluyendo `tests/performance-and-mobile.test.js`) y benchmark comparativo Antes vs. Después en Chromium headless móvil.





## Fase APK — Auditoría Android WebView y puente nativo (v2.2.0)
- **Qué cambió**:
  - Nuevo `js/engine/native-bridge.js` (`ns.Native`): impresión nativa, enlaces externos al navegador del sistema, notificación diaria con `@capacitor/local-notifications`, vibración con `@capacitor/haptics` y botón Atrás/`pause` conectados. Todo opcional, con respaldo web idéntico.
  - `printable-worksheets.js` y `formula-sheets.js` usan `ns.Native.print()`; `notifications.js` programa/cancela la notificación nativa; `haptics.js` prefiere vibración nativa.
  - Fugas corregidas: `mouseup` global en `grapher.js` y `lesson-graphs.js`, `ResizeObserver` de tiras en `app.js`.
  - `ns.Storage.flush()` y guardado en `pagehide`/`visibilitychange`; `100dvh` de respaldo en CSS; `alert()` del cuestionario reemplazado por aviso en línea.
  - `scripts/build-mobile-www.mjs` (carpeta `www/` limpia, `--minify` con esbuild opcional), `.gitignore` con `www/`, `docs/AUDITORIA_APK.md` (estado + análisis de pendientes: carga diferida de temas, MathLive y herramientas, fuentes duplicadas, ahorro de batería, bundling).
- **Archivos**: `js/engine/native-bridge.js`, `index.html`, `js/app.js`, `js/engine/{haptics,notifications,storage}.js`, `js/tools/{grapher,lesson-graphs,formula-sheets,printable-worksheets}.js`, `js/views/quiz.js`, `css/{layout,variables,components}.css`, `scripts/build-mobile-www.mjs`, `docs/AUDITORIA_APK.md`, `docs/EMPAQUETADO_MOVIL.md`, `tests/native-bridge.test.js`, `js/version.js`, `js/precache-manifest.js`.

## Fase Impresión Exacta y Modo Práctica Diaria v2.3.0
- **Qué cambió**:
  - `css/print.css` y `js/engine/worksheet-engine.js`: fijada altura exacta imprimible en 1 hoja tamaño Carta (`255mm`), A4 (`273mm`) y Oficio (`331mm`) para Ejercicios a Lápiz, Hojas Milimétricas y Hoja de Procedimiento paso a paso (eliminando saltos en blanco y desbordamientos), manteniendo flujo libre en Solucionario.
  - `css/components.css`, `css/responsive.css` y `js/tools/printable-worksheets.js`: estilos responsivos completos para `.subject-header-title-wrap`, `.subject-header-symbol`, `.subject-header-title` y `.subject-header-desc`, evitando desbordamiento del título en celular y escritorio.
  - Eliminadas todas las referencias visibles a la marca registrada Duolingo en `js/tools/daily-practice.js`, `js/app.js` y `js/views/dashboard.js` (ahora **Modo Práctica Diaria** y **Camino de Práctica**).
  - `js/engine/gamification.js` y `js/tools/daily-practice.js`: nuevos filtros por materia (13), tema específico (54, con atajos rápidos para Aritmética, Álgebra, Factorización, Racionalización, Ecuaciones, Fracciones, Límites, Derivadas, Integrales y Probabilidad), dificultad (`basico`, `intermedio`, `avanzado`, `progresivo`) y estilo (`directo`, `aplicado`).
  - Integrado `ns.MathInput.createMathFieldController` y `ns.MathInput.renderVisualKeyboard` (teclado matemático/numérico de 6 categorías) + nuevo diseño de tarjetas de respuesta/retroalimentación con comparación en KaTeX y pasos numerados.
  - Nueva suite de pruebas `tests/print-and-daily-practice.test.js` + verificación PDF real con Playwright (1 hoja = 1 página PDF).
- **Archivos**: `css/print.css`, `css/components.css`, `css/responsive.css`, `js/engine/worksheet-engine.js`, `js/engine/gamification.js`, `js/tools/printable-worksheets.js`, `js/tools/daily-practice.js`, `js/app.js`, `js/views/dashboard.js`, `tests/print-and-daily-practice.test.js`, `js/version.js`, `js/precache-manifest.js`, `docs/CAMBIOS.md`.

## v2.4.0 — Móvil, Práctica Diaria y Legal en Ajustes
- Legal movido a Ajustes (sin botón en barra lateral).
- Práctica Diaria: opciones avanzadas plegables, CTA de ancho completo.
- Guardas anti-desborde en `css/responsive.css`.

## v2.5.0 — Sonidos y diseño responsivo
- `js/engine/sounds.js` (Web Audio, sin archivos): clic/acierto/error/logro; preferencia opcional `soundEnabled`; interruptor en Ajustes.
- Logo/marca y rejillas responsivas en `css/responsive.css`.

## v2.6.0 — Revisión móvil
- Auditoría Playwright 360/414 px: 0 desbordes; fix `.subject-header-title-wrap > div:not(.subject-header-symbol)` (ícono estirado).

## v2.6.1 — Scroll táctil y aviso de actualización sencillo
- Fix scroll táctil: eliminado `html, body { overflow-x: hidden; }` en `css/responsive.css` (restaurado `overflow-x: clip` + `body { overflow-y: visible }`) y retirado `touch-action: none` de los contenedores de modales en `css/layout.css`.
- Aviso de actualización (`#whats-new-modal`) simplificado: título y textos amigables, 4 puntos principales visibles + `<details>` plegable para el resto, botón principal de ancho completo.

## v2.7.0 — Barra superior tipo pastilla, sonidos orgánicos y teclado recuperable
- `.top-header` en móvil y escritorio más grande y con diseño flotante tipo pastilla (`44px` en botones móviles).
- `js/engine/sounds.js` reescrito con síntesis cálida (filtros paso-bajos, armónicos, transitorio táctil suave y variación orgánica).
- Práctica Diaria: corregido el desborde de `.math-quick-keypad-wrap` (`#btn-dp-toggle-vkb`), añadido `#btn-dp-reopen-vkb` al ocultar el teclado y reapertura al tocar el campo.
- Corregido el recorte de texto en `.map-filter-blocks .diff-pill` y guardas `min-width: 0; max-width: 100%` en tarjetas y botones.
## v2.7.1 — Correcciones de referencias en celular e impresión
- Fix botones estirados en `.difficulty-pills` (`.btn` / `#btn-topic-print-worksheet` ahora en fila propia a ancho completo, píldoras con `height: auto; flex-wrap: wrap`).
- Fix desborde de `.exercise-style-pills` (`∑ Puramente matemáticos` / `🌍 Aplicados`) en pantallas de 360 px.
- Fix página 1 en blanco al imprimir el Compendio General de Fórmulas (`.fs-general-toc { break-inside: auto }` en `css/print.css`).
- Ocultados `.floating-mobile-menu-btn` y `.floating-mobile-calc-btn` en móvil al quedar la barra superior tipo pastilla en `position: sticky`.

## v2.8.0 — Sonidos específicos por control, botón Ajustes y barra fija al abrir menú
- `js/engine/sounds.js`: 15 sonidos orgánicos diferenciados (`toggleOn`, `toggleOff`, `slide`, `nav`, `primary`, `close`, `key`, `select`, `expand`, `theme`, `confirm`, `correct`, `incorrect`, `achievement`, `light`) con clasificación automática delegada por tipo de control.
- `.sidebar-footer-btn-row` a `1fr` y `.sidebar-settings-btn` con el mismo ancho/alto exacto que `.kofi-support-btn` (`268 × 44 px`).
- `body.has-open-overlay .top-header` fijada en la parte superior en móvil para evitar que la pastilla desaparezca al abrir el menú lateral estando scrolleado.

## v2.9.0 — Botón discreto «Reportar un problema» en el menú lateral
- Nuevo botón compacto `🐞 Reportar un problema` (`#btn-open-report`) en el pie del menú lateral, debajo de Ajustes, sin alterar el tamaño de Ko-fi ni Ajustes.
- Modal `#report-problem-modal` con categorías (`Error`, `Contenido matemático incorrecto`, `Sugerencia`, `Otro`), contador de caracteres (10–2000), honeypot antispam, cooldown de 60 s y envío voluntario mediante Google Apps Script sin exponer el correo del creador en la app.
- Soporte sin conexión en `js/tools/report-problem.js`: guarda reportes pendientes en `localStorage` (`matetic_reportes_pendientes_v1`) y los reenvía automáticamente al reconectar (`online`).
- Actualizada la sección 6 de `js/views/legal.js` y añadida la excepción explícita del endpoint `/exec` en `tests/no-external-requests.test.js`, junto con pruebas unitarias en `tests/report-problem.test.js` y actualización del manifiesto de precaché (`js/precache-manifest.js`).

## v2.10.0 — Estilo unificado del botón de reporte y aviso de actualización renovado con silenciado
- `.sidebar-report-btn` adopta el mismo diseño de pastilla (`min-height: 44px`, `border-radius: var(--radius-full)`, borde, fondo y física táctil) que `.sidebar-settings-btn` y `.kofi-support-btn`.
- Preferencia opcional `muteUpdateNotices` (por defecto `false`) en `js/engine/haptics.js` (`matematica_interactiva_preferencias_v1`), conectada al botón `#btn-toggle-mute-whats-new` en el modal de novedades y al interruptor `#btn-toggle-update-notices` en Ajustes.
- Aviso de actualización (`#whats-new-modal`) rediseñado con encabezado `.whats-new-hero`, tarjetas con acentos de color dinámicos (`data-accent="0..5"`) e iconos variados por categoría y rotación en `classifyWhatsNewItem`.

## v2.11.0 — Corrección de sonido doble en el recorrido guiado y 29 sonidos diferenciados
- Corregido el doble disparo de audio en el recorrido guiado y modales: `confirm` ya no está en `PRIORITY_SOUNDS` y tanto `light` como `confirm` se suprimen durante 120 ms tras un sonido de UI reciente en `js/engine/sounds.js`; el botón final del recorrido guiado evita superponerse con `achievement`.
- Catálogo ampliado de 15 a 29 sonidos locales diferenciados en Web Audio API (`menu`, `settings`, `report`, `kofi`, `calcOpen`, `tab`, `back`, `tourNext`, `tourPrev`, `print`, `danger`, `font`, `bgPreset`, `secondary` y los previos), con pruebas unitarias en `tests/haptics-and-prefs.test.js`.

## v2.12.0 — Hojas para Imprimir, selector desplegable de tamaño de hoja y adaptación exacta a impresión
- **Nuevo apartado «Hojas para Imprimir» (`js/engine/worksheet-engine.js`, `js/tools/printable-worksheets.js`, `js/views/dashboard.js`, `js/app.js`)**:
  - Agregada la 5.ª pestaña `data-ws-tab="hojas"` en Cuaderno Imprimible y tarjeta de acceso directo en el panel principal (`data-dash-tool-tab="hojas"`), sin alterar el resto de la aplicación ni el menú lateral.
  - Generación 100 % vectorial SVG en milímetros exactos (`WorksheetEngine.buildNotebookSheetSvg` y `buildNotebookSheetsHtml`) para **Con raya (8 mm)**, **Cuadriculado pequeño (5 × 5 mm)** y **Cuadriculado grande (7 × 7 mm)**.
  - **5 diseños combinables** (`clasico`, `margen`, `punteado`, `cornell`, `marco-doble`), **7 colores de líneas y acentos** (`azul`, `gris`, `verde`, `rosa`, `lila`, `turquesa`, `terracota`), **6 tipos de letra locales** (`moderna`, `clasica`, `cursiva`, `manuscrita`, `tecnica`, `escolar`) sin peticiones externas, y encabezado limpio exclusivamente con **Nombre** y **Fecha** (opcionales para rellenar o dejar línea en blanco), además de copias (1, 2, 4, 6) y compatibilidad con Ahorro de Tinta B/N.
- **Menú desplegable de tamaño de hoja (`js/tools/printable-worksheets.js`, `js/tools/formula-sheets.js`)**:
  - Reemplazados los 3 botones sueltos de Carta, A4 y Oficio por un menú desplegable compacto (`#ws-page-size-select` en las 5 pestañas de Cuaderno Imprimible y `#fs-page-size-select` en Formularios Matemáticos), unificando la regla `@page` dinámica en `#ws-dynamic-page-size`.
- **Adaptación de impresión y diseño responsivo (`css/print.css`, `css/responsive.css`, `tests/printable-worksheets.test.js`)**:
  - Alineado `@page` base a `margin: 1cm`, desactivadas animaciones y `transform` de contenedores en `@media print`, añadidas alturas exactas para `.ws-notebook-page` en Carta/A4/Oficio, ajustada la escala de `.katex-display` en `.ws-grid-6`/`.ws-grid-8` y `overflow: visible` en `.ws-step-math`, y adaptada `.ws-tabs-bar` a 5 pestañas sin desbordes de `360 px` a `1440 px`.
  - Ampliadas las pruebas unitarias en `tests/printable-worksheets.test.js` y verificada la salida real PDF en Google Chrome (Carta `612×792 pt`, A4 `595×842 pt`, Oficio `612×1008 pt`) en todas las modalidades.

## v2.12.1 — Cobertura total de impresión sin márgenes grandes, encabezado compacto y color Negro
- **Cobertura completa de hoja en impresión (`js/engine/worksheet-engine.js`, `js/tools/printable-worksheets.js`, `css/print.css`)**:
  - Reducido el margen `@page` a `4mm` para Hojas para Imprimir (`activeTab === 'hojas'`) y ampliadas las dimensiones SVG a toda el área imprimible (`207×260/270 mm` Carta, `201×278/288 mm` A4 y `207×336/346 mm` Oficio), con rayado y cuadrícula de borde a borde (`width: 100%; height: 100%` y `preserveAspectRatio="xMidYMid meet"`).
  - Alturas de `.ws-notebook-page` ajustadas en `@media print` a `270mm` (Carta), `288mm` (A4) y `346mm` (Oficio).
- **Encabezado Nombre y Fecha más compacto (`css/print.css`)**:
  - Reducidos padding, borde y tipografía de `.ws-notebook-header`, `.ws-nb-label` (`8.5pt`) y `.ws-nb-value` (`9pt`) tanto en pantalla como al imprimir.
- **Nuevo color Negro Clásico (`js/engine/worksheet-engine.js`, `tests/printable-worksheets.test.js`)**:
  - Añadido el tema `negro` en `NOTEBOOK_COLORS` y `MILLIMETER_THEMES`, con pruebas unitarias actualizadas y verificación PDF en Carta, A4 y Oficio.

## v2.12.2 — Diseño «Sin marco (solo líneas)» y ajuste adaptable al ras de la hoja (3.5 mm)
- **Nuevo diseño `sin-marco` (`js/engine/worksheet-engine.js`)**:
  - Agregada la opción **Sin marco (solo líneas)** en `NOTEBOOK_DESIGNS` para imprimir puras líneas o cuadrícula de borde a borde sin recuadro perimetral.
- **Ajuste automático al papel físico (`css/print.css`, `js/tools/printable-worksheets.js`, `js/engine/worksheet-engine.js`)**:
  - Margen `@page` reducido a `3.5mm` para Hojas para Imprimir, dimensiones SVG ampliadas a `209×263/272 mm` (Carta), `203×281/290 mm` (A4) y `209×339/348 mm` (Oficio) con `preserveAspectRatio="none"` y altura adaptable `99.5vh` en `@media print` para eliminar espacios blancos sobrantes incluso cuando el diálogo de impresión de Android alterna entre Carta y A4.
  - Pruebas actualizadas en `tests/printable-worksheets.test.js` y verificados 19 PDFs reales (incluyendo alternancia Carta/A4).

## v2.13.0 — Pulido visual y matemático, diagramas explicativos en los 54 temas, PrepMat 100 % completo, corrección de avisos y recordatorio diario Ko-fi
- **Mejoras visuales, tipografía matemática y navegación fluida (`css/components.css`, `css/layout.css`, `css/responsive.css`, `css/study-flow.css`, `js/engine/math-renderer.js`, `js/views/components.js`, `js/views/dashboard.js`, `js/views/subject.js`, `js/views/topic-practice.js`, `js/views/topic-theory.js`)**:
  - Fórmulas matemáticas sin recortes en móvil ni desbordes de página: ecuaciones cortas (`<= 26` caracteres) permanecen indivisibles mientras las largas (`.is-long-math`) hacen salto limpio en operadores KaTeX `.base`; las fórmulas en bloque usan `justify-content: safe center` y desplazamiento horizontal limpio; se eliminó `hyphens: auto` para evitar cortes incómodos de palabras en español.
  - Interfaz más limpia y con menos botones repetidos: `#study-prep-panel` colapsado por defecto (sin fila duplicada de objetivos sobre las pestañas), `#hero-more-menu` simplificado, eliminado el botón redundante `#btn-hub-daily-practice`, cabecera superior compactada a 1280 px y filas de interruptores horizontales en Ajustes móvil.
  - Centrado suave automático al abrir menús desplegables/acordeones y restauración limpia del desplazamiento al cerrar (`Views.Components.initCollapsibleViewportUX`), más `scroll-margin-top: 84px` y animación de entrada respetando `prefers-reduced-motion`.
- **Diagramas y gráficas explicativas integradas en la teoría de los 54 temas (`js/tools/theory-visuals.js`, `js/views/topic-theory.js`, `css/study-flow.css`, `css/print.css`, `tests/theory-visuals.test.js`)**:
  - Nuevo módulo `MatInteractiva.TheoryVisuals` con gráficas y esquemas SVG vectoriales 100 % locales y adaptados a modo claro, modo oscuro e impresión para los 54 temas del currículo (figura principal en `#sec-etapa-1` y figuras complementarias perezosas en `#sec-teoria-profunda`, con enlace directo al laboratorio gráfico interactivo).
- **PrepMat completado al 100 % con las 13 ramas y +52 ejercicios nuevos (`js/tools/prepmat.js`, `js/views/dashboard.js`, `js/tools/welcome-tour.js`, `tests/prepmat.test.js`)**:
  - Ampliado `TOPICS` de 9 a las 13 materias completas de MateTic (incorporando `notacion_matematica`, `limites`, `calculo_avanzado` y `probabilidad_estadistica`, y corrigiendo los enlaces curriculares de `geometria_analitica` y `algebra_lineal_edo`).
  - Añadidos +52 ejercicios curados nuevos en `STATIC_BANK` (26 problemas aplicados con `isWordProblem: true` y 26 ejercicios puramente matemáticos con `isWordProblem: false`, etiquetando todos los existentes y corrigiendo el sistema `alg-03`) más +52 generadores paramétricos nuevos.
- **Corrección del silenciado de avisos de actualización (`js/engine/haptics.js`, `index.html`, `js/version.js`, `js/app.js`, `tests/haptics-and-prefs.test.js`, `tests/version-consistency.test.js`)**:
  - Corregida la omisión de `muteUpdateNotices` en `Preferences.setPreference()` que impedía guardar la preferencia al pulsar «No volver a mostrar avisos» o el interruptor en Ajustes; corregida la clase del interruptor `#btn-toggle-update-notices` (`pref-switch-track` → `pref-switch-pill`), añadido estado dinámico en `#settings-update-notices-note` y soporte directo en `resolveUpdateNoticeState`.
- **Recordatorio diario opcional de apoyo voluntario en Ko-fi (`js/engine/notifications.js`, `js/engine/haptics.js`, `index.html`, `js/app.js`, `css/components.css`, `css/print.css`, `tests/gamification-and-notifications.test.js`)**:
  - Nuevo `MatInteractiva.KofiReminder` con 7 mensajes rotativos distintos (uno por cada día de la semana), mostrado como aviso flotante discreto como máximo una vez por día calendario (guardado en `matematica_interactiva_preferencias_v1` sin claves nuevas), sin URLs externas adicionales en JS (lee `href` desde `#btn-kofi-support`) y con control de activación/desactivación en Ajustes (`#btn-toggle-kofi-reminder`) y en el propio aviso.
- **Precaché y verificación (`js/precache-manifest.js`, `tests/`)**:
  - Regenerado `js/precache-manifest.js` (`153` recursos, incluyendo `js/tools/theory-visuals.js`) y verificada la suite completa `node --test tests/`.

## v2.14.0 — Botones táctiles unificados, meta diaria semanal (7 días), 33 logros en Práctica Diaria y diagramas ampliables en móvil
- **Catálogo ampliado a 33 logros y panel «Logros de Práctica Diaria» (`js/engine/gamification.js`, `js/tools/daily-practice.js`, `js/views/dashboard.js`, `tests/gamification-and-notifications.test.js`, `tests/print-and-daily-practice.test.js`)**:
  - Ampliado `BADGES_CATALOG` de 16 a 33 logros (+17 nuevos) recompensando sesiones de Práctica Diaria (5, 15, 30), sesiones sin errores (1 y 5), dominio de Repaso de Errores (completado y cola despejada), combo ×5, racha de 14 días, hitos de XP (250, 1000, 2500), exploración multidisciplinar (3, 7 y las 13 materias) y constancia de meta diaria (5 días y 7 días consecutivos).
  - Nuevo `Gamification.recordDailyPracticeSessionMeta(...)` persistido dentro de `matematica_interactiva_progreso_v1` sin claves nuevas de `localStorage`, más panel colapsable `#dp-badges-details` («🏆 Logros de Práctica Diaria») con barra de progreso y tarjetas desbloqueadas/bloqueadas.
- **Compromiso semanal (7 días) en la meta diaria y cuadrícula simétrica (`js/engine/gamification.js`, `js/views/dashboard.js`, `js/tools/daily-practice.js`, `css/components.css`, `css/responsive.css`)**:
  - Añadidos `DAILY_GOAL_LOCK_DAYS = 7`, `getDailyGoalLockStatus(now)` y `setDailyGoal(xp, opts)` guardando `dailyGoalLockedUntil` y `dailyGoalSetAt` en `matematica_interactiva_progreso_v1`.
  - En el Panel Principal, al elegir una meta diaria se solicita confirmación (`openAppConfirmDialog`) advirtiendo que quedará fijada por 7 días; al confirmar, desaparecen los 4 botones y se muestra el banner compacto `.duo-goal-locked-banner` hasta que transcurra la semana.
  - Los 4 botones de `.duo-goal-pills` ahora usan cuadrícula 4 columnas en escritorio y 2×2 en móvil (`<= 640px`), eliminando el desborde 3+1.
- **Botones táctiles unificados y diagramas ampliables en móvil (`js/tools/theory-visuals.js`, `js/views/topic-theory.js`, `js/tools/daily-practice.js`, `css/study-flow.css`, `css/tools.css`, `css/components.css`, `css/responsive.css`, `tests/theory-visuals.test.js`)**:
  - Tarjetas de modalidad (`.dp-mode-card`) y `details.dp-advanced > summary` en Práctica Diaria rediseñadas con elevación táctil, indicador explícito (`Seleccionado ✓` / `Elegir →`) y chevron rotatorio `.dp-advanced-chevron`.
  - Diagramas de teoría con márgenes ajustados y tipografía ampliada para lectura nítida en celular, botones compactos `.theory-visual-actions` (`🔍 Ampliar` + `📈 Abrir laboratorio`) y nuevo visor modal ampliable `#theory-visual-lightbox` (zoom `100%`–`240%` y desplazamiento táctil).
- **Precaché y verificación (`js/precache-manifest.js`, `tests/`)**:
  - Regenerado `js/precache-manifest.js` (`153` recursos, `7.66 MiB`) y verificada la suite completa `node --test tests/*.test.js`.

## v2.15.0 — Planes de Estudio (Básico, Medio y Avanzado), 4 sistemas de índice, botones compactos opcionales y bloqueo de scroll en visor de diagramas
- **Motor de Planes de Estudio y selector modal (`js/engine/study-plans.js`, `js/engine/haptics.js`, `index.html`, `js/app.js`, `tests/study-plans.test.js`, `tests/haptics-and-prefs.test.js`)**:
  - Nuevo módulo `MatInteractiva.StudyPlans` con tres planes curriculares verificados contra `CurriculumRegistry`: **Plan Básico · Cálculo Esencial** (8 materias, 23 temas), **Plan Medio · Cálculo Completo** (11 materias, 41 temas) y **Plan Avanzado · Ruta Integral Completa** (13 materias, 54 temas).
  - Selector modal accesible `#study-plan-modal` mostrado al iniciar por primera vez (coordinado con el recorrido de bienvenida y el recordatorio Ko-fi) y reabrible en cualquier momento desde el Panel Principal (`#btn-open-study-plan`) o Configuración (`#settings-study-plan-pills` y `#btn-open-study-plan-modal-settings`), conservando siempre el progreso intacto.
  - Preferencias `studyPlan`, `studyPlanChosen`, `indexMode` y `compactButtons` añadidas con valores por defecto retrocompatibles dentro de la clave existente `matematica_interactiva_preferencias_v1` (sin claves nuevas de `localStorage`).
- **Cuatro sistemas de índice seleccionables (`js/views/dashboard.js`, `js/views/subject.js`, `css/components.css`, `css/responsive.css`)**:
  - Barra de Plan de Estudio (`.dash-study-plan-bar`) y selector de 4 modos de índice (`.dash-index-mode-bar`) en el Panel Principal: **🗺️ Ruta guiada** (`path`), **🗂️ Por módulos** (`modules`), **📑 Temario numerado** (`tree`) y **⚡ Lista compacta** (`compact`), filtrados según el plan activo y sincronizados con la barra lateral y el selector de temas por materia (con opción desplegable para ver temas avanzados fuera del plan).
- **Modo «Botones compactos» opcional (`js/engine/haptics.js`, `js/engine/study-plans.js`, `js/views/components.js`, `css/components.css`, `css/study-flow.css`, `css/tools.css`, `css/responsive.css`)**:
  - Nuevo interruptor `#btn-toggle-compact-buttons` en Configuración (desactivado por defecto) que activa `html.compact-buttons` para acortar etiquetas como `💡 Más sencillo` y compactar botones de acción sin alterar la apariencia predeterminada.
- **Bloqueo total de scroll de fondo en visor ampliable de diagramas (`js/views/topic-theory.js`, `css/study-flow.css`, `tests/theory-visuals.test.js`)**:
  - Al abrir `#theory-visual-lightbox`, se congela el scroll de fondo (`html.has-open-overlay`, `html.tv-lightbox-locked`, `body.tv-lightbox-open`, `body.style.top`) con guardas `wheel`/`touchmove` fuera de `.tv-lightbox-stage` y restauración exacta de `window.scrollY` al cerrar.
- **Precaché y verificación (`js/precache-manifest.js`, `tests/`)**:
  - Regenerado `js/precache-manifest.js` (`154` recursos, `7.71 MiB`, incluyendo `js/engine/study-plans.js`) y verificada la suite completa `node --test tests/*.test.js`.

## v2.16.0 — Navegación táctil en diagramas ampliados, corrección de scroll en modales/menú móvil, alineación de filtros en Práctica y botón lateral MateTic IA
- **Navegación táctil directa y sin recorte izquierdo en visor ampliado (`js/views/topic-theory.js`, `css/study-flow.css`, `tests/theory-visuals.test.js`)**:
  - Eliminado `touch-action: none` de `body.tv-lightbox-open` y `.theory-visual-lightbox`; `.tv-lightbox-stage` usa `display: block; text-align: center; overflow: auto; -webkit-overflow-scrolling: touch; overscroll-behavior: contain; touch-action: pan-x pan-y pinch-zoom;` para permitir deslizar con el dedo en cualquier dirección sin depender de la barra inferior.
  - Restringido `preventDefault()` de `touchmove`/`wheel` únicamente al fondo exterior (`ev.target === ev.currentTarget`), añadido arrastre con ratón (`pointerType === 'mouse'`) y reinicio/ajuste de `scrollLeft` al abrir o hacer zoom para mostrar completo el borde izquierdo, restaurando con precisión `window.scrollY` al cerrar.
- **Desplazamiento fluido en modales y menú lateral móvil (`js/engine/study-plans.js`, `css/components.css`, `css/responsive.css`)**:
  - Corregido el desplazamiento interno en `.study-plan-window` (`max-height: min(88dvh, 760px); overflow-y: auto; touch-action: pan-y;`) y el bloqueo/restauración del fondo (`tv-lightbox-locked` + `has-open-overlay` + `scrollBehavior='auto'`).
  - Habilitado desplazamiento vertical táctil suave en el menú lateral móvil (`.sidebar`/`.sidebar-scroll`) con relleno inferior respetando `env(safe-area-inset-bottom)` en `.sidebar-footer`.
- **Alineación móvil en pestaña de Práctica (`css/responsive.css`, `css/components.css`)**:
  - Reorganizados `.difficulty-pills` en una cuadrícula simétrica 2×2 en móvil (`<= 640px`, con `#btn-topic-print-worksheet` a ancho completo), `.exercise-style-pills` en cuadrícula limpia de 2 columnas (`Todos` a ancho completo) y ajuste limpio de `#study-prep-panel`, `.study-prep-summary` y `.study-prep-status`.
- **Botón lateral izquierdo MateTic IA e incentivo voluntario de donación (`index.html`, `js/engine/notifications.js`, `js/app.js`, `css/components.css`, `css/responsive.css`, `tests/gamification-and-notifications.test.js`)**:
  - Añadido el botón `#btn-sidebar-matetic-ia` (`.sidebar-ia-promo-btn`) en `#app-sidebar .sidebar-footer` sobre `#btn-kofi-support` anunciando **✨ MateTic IA (Próximamente)**.
  - Implementado `window.MatInteractiva.MateticIaPromo` (`openModal`, `closeModal`, `bindTrigger`) que abre el modal accesible `#matetic-ia-modal` explicando el futuro tutor de IA para las 13 materias y 54 temas, copiando dinámicamente el `href` de `#btn-kofi-support` sin hardcodear URLs externas, con bloqueo/restauración limpia de `window.scrollY` y estilos adaptados a modo claro, oscuro y móvil.
- **Precaché y verificación (`js/version.js`, `js/precache-manifest.js`, `tests/`)**:
  - Versión actualizada a `2.16.0` (`2026-12-10`), regenerado `js/precache-manifest.js` (`154` recursos, `7.73 MiB`) y verificada la suite completa `node --test tests/*.test.js`.

## v2.17.0 — Desbloqueo táctil global en overlays, pellizco de 2 dedos en diagramas, pie lateral comprimido, MateTic AI y botones compactos sin solapamiento
- **Desplazamiento táctil desbloqueado en overlays (`js/app.js`, `css/layout.css`)**:
  - Actualizada la lista blanca global de `touchmove` con `html.has-open-overlay` para permitir el desplazamiento táctil nativo dentro de `.tv-lightbox-stage`, `.study-plan-window` y `.matetic-ia-window` mientras el fondo exterior permanece bloqueado.
  - Declarados `touch-action: pan-x pan-y pinch-zoom !important` para `.tv-lightbox-stage` y `touch-action: pan-y !important` para `.study-plan-window` y `.matetic-ia-window`.
- **Zoom táctil con dos dedos (pellizco) en diagramas ampliados (`js/views/topic-theory.js`, `css/study-flow.css`, `tests/theory-visuals.test.js`)**:
  - Implementado gesto de pellizco con 2 dedos (`100%`–`300%`) con preservación del punto focal de desplazamiento y supresión de transiciones durante `.is-pinching`, manteniendo el paneo libre nativo con 1 dedo.
- **Contraste en Planes de Estudio y modo «Botones compactos» sin solapamiento (`css/components.css`, `css/study-flow.css`, `css/tools.css`, `css/responsive.css`)**:
  - Corregido el contraste del botón `.study-plan-close-btn` (`✕ Cerrar`) en modo claro y oscuro usando `var(--text-main)` sobre `var(--bg-surface)` con borde visible `var(--border-medium)`.
  - Endurecidas todas las reglas de `html.compact-buttons` (`height: auto`, `white-space: normal`, `line-height: 1.25`, `max-width: 100%`, `flex-wrap: wrap` y separación mínima) para garantizar cero solapamientos en móvil.
- **Pie lateral comprimido, «Reportar un problema» en Configuración y nueva identidad MateTic AI (`index.html`, `js/engine/notifications.js`, `css/layout.css`, `css/components.css`, `css/responsive.css`, `tests/gamification-and-notifications.test.js`, `tests/report-problem.test.js`)**:
  - Trasladado `#btn-open-report` («Reportar un problema») desde `#app-sidebar .sidebar-footer` hacia `#settings-modal` (sección Aplicación, junto a `#btn-open-legal-settings`), conservando intacto su identificador y lógica offline.
  - Comprimido `#app-sidebar .sidebar-footer` con `.sidebar-footer-compact-row` agrupando `#btn-open-settings` (`⚙️ Ajustes`) y `#btn-kofi-support` (`☕ Apoyar`).
  - Renovada la marca a **MateTic AI** (*Artificial Intelligence*) con emblema SVG inline azul de estrella luminosa (`.matetic-ai-star-svg` con IDs de gradiente únicos entre barra lateral y modal `#matetic-ia-modal`) e invitación voluntaria a apoyar en Ko-fi sin URLs externas fijas en JS.
- **Precaché y verificación (`js/version.js`, `js/precache-manifest.js`, `docs/CAMBIOS.md`, `tests/`)**:
  - Versión actualizada a `2.17.0` (`2026-12-10`), regenerado `js/precache-manifest.js` (`154` recursos) y verificada la suite completa `node --test tests/*.test.js`.

## v2.18.0 — Menú MathLive en un solo toque, corrección integral de botones e impresión, rediseño para tablets en horizontal, MateTic AI local y optimizaciones GPU/CPU sin cambios visuales
- **Corrección del menú `☰` de MathLive (`js/engine/math-input.js`, `css/tools.css`, `css/responsive.css`, `css/layout.css`, `js/app.js`)**:
  - Añadidos listeners en fase de captura (`pointerdown` y `click`) sobre `mf.shadowRoot` para `[part="menu-toggle"]` y `math-field::part(menu-toggle) { pointer-events: auto; touch-action: manipulation; }`, permitiendo abrir el menú con un solo toque suave incluso sin enfocar previamente el campo (eliminando la necesidad de pulsación larga).
  - Reemplazado el menú por defecto de 30 opciones en inglés por un menú conciso en español de 5 acciones (`Cortar`, `Copiar`, `Pegar`, `Seleccionar todo`, `Limpiar`), eliminando el congelamiento al abrirlo.
  - Extendida la protección de posición fija de `.top-header` a `body[style*="overflow: hidden"] .top-header` para que la barra superior nunca desaparezca mientras el menú de MathLive está abierto.
- **Auditoría y corrección integral de botones e impresión (`js/views/topic-practice.js`, `js/app.js`, `js/tools/printable-worksheets.js`, `js/tools/formula-sheets.js`, `js/tools/expression-editor.js`, `js/tools/report-problem.js`, `tests/print-and-daily-practice.test.js`)**:
  - Corregida la desestructuración faltante de `guardNavigation` y `openTool` en `renderExercisesTab` (`js/views/topic-practice.js`), restaurando `#btn-topic-print-worksheet` («Imprimir 30 ejercicios a lápiz») en las 13 materias y 54 temas.
  - Conectado `presetExpr` desde Formularios (`∑ Editor`) hasta `renderExpressionEditorView(container, presetExpr)` para precargar la fórmula seleccionada; normalizado `wsState.topicId` a `'todos'` en Cuaderno cuando un tema no tiene plantilla directa; añadido aviso en línea cuando `ns.Native.print()` devuelve `'unsupported'` en WebView; blindado el respaldo `textarea` + `execCommand('copy')` al copiar fórmulas si la Clipboard API rechaza; cierre limpio de `#settings-modal` al abrir `#report-problem-modal`.
- **Rediseño para tablets grandes en horizontal `1024px–1366px` sin alterar móvil (`js/views/dashboard.js`, `css/components.css`, `css/tools.css`, `css/layout.css`, `css/responsive.css`, `css/print.css`)**:
  - Movido `<details class="duo-badges-details">` fuera de la columna derecha del Duo Hub para ocupar todo el ancho del Panel Principal; configuradas `.duo-badges-grid` y `.dp-badges-grid` en cuadrícula exacta `repeat(3, minmax(0, 1fr))` (`33 ÷ 3 = 11` filas exactas sin tarjetas huérfanas ni huecos blancos).
  - Equilibradas `.dp-mode-grid`, `.dp-missions-grid`, `details.dp-advanced > .dp-options-row`, `.grapher-layout`, `.calc-layout`, `.quiz-options-grid` (`2×2`), `.index-compact-grid`, `.duo-node-row`, `.stats-grid`, `.dash-tools-grid`, `.ws-tabs-bar`, `.ws-controls-grid`, cabecera superior, pie lateral, tarjetas de ejercicios y modal de Ajustes (`.quick-modal-window.sheet-modal-window { max-width: 640px }`), preservando al 100 % las reglas móviles `<= 767px`.
- **Copy actualizado de MateTic AI local en español (`index.html`, `js/engine/notifications.js`, `tests/gamification-and-notifications.test.js`)**:
  - Actualizada la descripción de **MateTic AI** en español como Inteligencia Artificial ejecutada 100 % de manera local en el dispositivo de cada usuario, sin depender de servidores externos ni conexión a internet, manteniendo la copia dinámica del enlace de apoyo voluntario.
- **Optimizaciones internas de rendimiento GPU/CPU sin cambios visuales (`js/app.js`, `js/engine/math-input.js`, `js/engine/math-parser.js`, `js/engine/ambient-bg.js`, `js/tools/grapher.js`, `js/tools/lesson-graphs.js`, `js/tools/demo-animations.js`, `js/tools/theory-visuals.js`, `css/layout.css`, `css/variables.css`, `css/components.css`, `css/print.css`)**:
  - Adjuntado bajo demanda el listener `touchmove` no pasivo únicamente mientras `has-open-overlay` está activo (`js/app.js`, `2,373` líneas `< 2400`), desbloqueando el scroll nativo en hilo compositor GPU en toda la app; coalescido `syncFloatingMenuButton` con `requestAnimationFrame` y evitado reflow forzado `offsetWidth` en `triggerSpringRebound`.
  - Acotado `keyboardDomObserver` en `js/engine/math-input.js` a hijos directos de `document.body` (`subtree: false`) + observador acotado en `.ML__keyboard`.
  - Protegidas las reasignaciones de `canvas.width`/`canvas.height`, activado contexto 2D opaco `{ alpha: false }`, agrupadas líneas de cuadrícula en un solo `stroke()` y coalescidos redibujados en `requestAnimationFrame` en `grapher.js` y `lesson-graphs.js`.
  - Eliminado el reemplazo `innerHTML` a 60–120 FPS y repintados ociosos durante pausas en `demo-animations.js`; añadido caché LRU (`256` entradas) en `parseToAST` y `findRemovableDiscontinuities` más ámbitos reutilizables en `math-parser.js`; agrupadas fuentes y eliminadas asignaciones por cuadro en `ambient-bg.js`; memoizado `getTopicVisuals` en `theory-visuals.js`; añadido aislamiento GPU (`contain: strict`) y virtualización `content-visibility: auto` (con reinicio en `@media print`).
- **Precaché y verificación (`js/version.js`, `js/precache-manifest.js`, `docs/CAMBIOS.md`, `tests/`)**:
  - Versión actualizada a `2.18.0` (`2026-12-10`), regenerado `js/precache-manifest.js` (`154` recursos, `7.77 MiB`) y verificada la suite completa `node --test tests/*.test.js`.

## v2.19.0 — Rediseño Visual Multiformato (Celular y Tablet), Micro-Superficies "Zero Floating Text", Nueva Práctica Diaria, 4 Apartados Claros y Arquitectura Base MateTic AI
- **Tokens y micro-superficies de lectura (`css/variables.css`, `css/components.css`, `css/layout.css`, `css/tools.css`)**:
  - Definidos tokens de micro-superficies (`--text-surface-bg`, `--text-surface-border`, `--text-pill-bg`, `--text-pill-border`, `--interactive-border`, `--interactive-border-hover`) para modo claro, modo oscuro y respaldo sin transparencia (`prefers-reduced-transparency`), escala tipográfica fluida (`--fs-h1`..`--fs-small`) y acentos cromáticos por apartado (`--tab-theory-*`, `--tab-examples-*`, `--tab-practice-*`, `--tab-quiz-*`).
  - Eliminados los textos flotantes sobre el fondo animado: `.section-header`, `.difficulty-filter-bar`, `.lesson-nav-footer`, `.prepmat-section-heading`, `.demo-anim-section-header`, `.nav-section-title`, `.nav-subsection-label`, `.settings-section-title`, `.settings-reset-hint`, `.dash-tools-group-title`, `.dp-topic-pill`, `.dp-step-counter` y `.duo-goal-lock-hint` ahora cuentan con superficie o micro-cápsula propia.
- **Separación clara de 4 apartados por tema (`js/views/subject.js`, `css/components.css`, `css/responsive.css`)**:
  - Rediseñadas las 4 pestañas (`📖 Teoría`, `🔍 Ejemplos`, `✏️ Problemas`, `🏆 Exámenes`) con badge numérico separado (`.tab-count`), barra sticky bajo `.top-header`, acento visual e indicador inferior al estar activas, cuadrícula 2×2 en celular y 4 columnas iguales en tablet/escritorio.
- **Rediseño de Práctica Diaria (`js/tools/daily-practice.js`, `css/components.css`, `css/responsive.css`)**:
  - Vidas grandes y protagonistas en `.dp-hearts-pill` (`.dp-heart-icon` `1.55rem` en tablet/escritorio y `1.35rem` en celular, contador tabular `5/5`, animación `dpHeartShake` al perder vida y cápsula `∞ Modo Libre`).
  - Enunciado protagonista `.dp-question-statement` con borde lateral de acento, pista de progreso de `14px` y lobby de 2 columnas (`.dp-lobby-layout`) en tablet/escritorio.
- **Arquitectura responsiva diferenciada Celular vs Tablet (`css/layout.css`, `css/responsive.css`, `css/components.css`, `js/app.js`)**:
  - Unificado el breakpoint del drawer lateral a `<= 1024px` (`min(86vw, 330px)`), manteniendo `.top-header` sticky y desactivando los botones flotantes intrusivos en todo `<= 1024px`.
  - Celular (`<= 767px`): botones primarios `>= 50px` (`52px` en Práctica Diaria), secundarios `>= 46px`, placeholder corto en buscador, micro-chips en `.hero-badge` y ocultamiento de flechas `.hscroll-arrow` en pantallas táctiles (`pointer: coarse`).
  - Tablet (`768px–1024px`): breadcrumb truncable con micro-fondo, píldoras Racha/XP visibles, 2 columnas en `.duo-hub-grid`, `.modules-map-grid`, `.dash-tools-grid` y `.dp-lobby-layout`, y vista lado a lado en Graficador y Calculadora en `901px–1024px`.
- **Pulido de modales, toasts y textos (`js/engine/study-plans.js`, `js/views/dashboard.js`, `js/tools/welcome-tour.js`, `js/app.js`, `css/components.css`)**:
  - Corregido el scroll/foco inicial del modal de Planes de Estudio para abrir siempre arriba, compactado el toast de Ko-fi en `<= 640px`, corregida la pluralización `"1 tema"` / `"N temas"`, actualizados los conteos dinámicos del *Welcome Tour* (`13 materias · 54 temas`) y corregida la contracción `"al Panel Principal"`.
- **Arquitectura Base MateTic AI (`js/engine/ai-domain-guard.js`, `js/engine/ai-context-builder.js`, `js/engine/ai-orchestrator.js`, `js/engine/native-bridge.js`, `index.html`)**:
  - Implementados `ns.AIDomainGuard` (anti-jailbreak, bloqueo de dominios ajenos, puntuación matemática curricular y verificación post-inferencia), `ns.AIContextBuilder` (contexto `< 350` tokens, `<consulta_estudiante>` y esquema JSON/GBNF), `ns.AIOrchestrator` (perfiles de hardware, límites `2048`/`220`–`380` tokens, historial máx. 2 turnos y motor determinista 100 % offline) y contrato `ns.Native.LLM` en `native-bridge.js` con descarga automática en `pause`.
- **Pruebas, auditoría en vivo y precaché (`tests/ai-domain-guard.test.js`, `tests/ui-ux-guards.test.js`, `tests/performance-and-mobile.test.js`, `js/version.js`, `js/precache-manifest.js`)**:
  - Añadidas pruebas de blindaje MateTic AI, guardas de UI/UX y ergonomía móvil; verificada visualmente la app en Claro y Oscuro en `360×800`, `390×844`, `768×1024`, `1024×768` y `1280×800` sin desbordes ni errores de consola.

## v2.20.0 — Pestaña Comprimible de Lección, MateTic AI en Toda la App, Emblemas SVG, Buscador Inteligente, Aviso Legal Estricto y Optimización Móvil
- **Pestaña comprimible y extraíble al desplazarse (`js/views/subject.js`, `css/components.css`, `css/responsive.css`)**:
  - Añadido `#learning-tabs-dock` con `IntersectionObserver` sobre `#learning-tabs-sentinel`: al bajar en una lección, los 4 apartados se comprimen en una píldora extraíble (`#btn-learning-tabs-toggle`) que muestra el apartado activo y permite desplegar o contraer los 4 botones en un toque.
- **Corrección en Práctica Diaria y Emblemas SVG para herramientas (`js/tools/tool-artwork.js`, `js/tools/daily-practice.js`, `js/tools/prepmat.js`, `js/tools/expression-editor.js`, `js/tools/grapher.js`, `js/tools/calculator.js`, `js/tools/guided-solver.js`, `js/tools/formula-sheets.js`, `js/tools/printable-worksheets.js`, `js/views/dashboard.js`, `js/app.js`, `css/components.css`, `css/tools.css`)**:
  - Corregido el desborde de `.dp-mode-badge` (`Seleccionado ✓` / `Elegir →`) y `.dp-lobby-main .dp-mode-grid` en Práctica Diaria.
  - Creado `ns.ToolArtwork` con emblemas SVG propios (sin URLs externas) para todas las herramientas no teóricas, sustituyendo el ícono de fuego `🔥` en Práctica Diaria.
- **Botón universal de MateTic AI y Aviso de Funcionamiento (`js/tools/ai-assistant-ui.js`, `index.html`, `js/app.js`, `js/engine/notifications.js`, `css/components.css`, `css/responsive.css`)**:
  - Añadido `#btn-open-matetic-ai` en la barra superior y botones contextuales `[data-open-matetic-ai="true"]` en lecciones y herramientas, conectados a `#matetic-ai-assistant-modal` (`ns.AIAssistantUI`) con aviso desplegable *«¿Cómo funciona MateTic AI?»* y ejecución en vivo sobre `ns.AIOrchestrator`.
- **Aviso Legal más estricto y Notificaciones con frases célebres (`js/views/legal.js`, `js/engine/notifications.js`, `index.html`)**:
  - Endurecidas las cláusulas «TAL CUAL» y de responsabilidad en `legal.js`, agregando las secciones `7. Uso de MateTic AI y Sistemas Automatizados` y `8. Integridad Académica, Uso Prohibido y Aceptación Vinculante`.
  - Renovados los mensajes motivacionales de `notifications.js` con citas célebres de matemáticos y físicos históricos y frases ingeniosas.
- **Más diagramas en Teoría y Buscador Global Inteligente (`js/tools/theory-visuals.js`, `js/views/topic-theory.js`, `js/engine/smart-search.js`, `js/app.js`, `css/layout.css`)**:
  - Añadido `buildTopicMethodMapVisual` y `renderMethodsVisual` en `theory-visuals.js` + `topic-theory.js`, mostrando el mapa de métodos directamente en `#sec-metodos` y ampliando los 54 temas a `>= 162` figuras SVG.
  - Creado `ns.SmartSearch` con diccionario de frases coloquiales, sinónimos, tolerancia a errores tipográficos e indicación del tema o herramienta referenciada.
- **Optimización de empaquetado y rendimiento (`scripts/build-mobile-www.mjs`, `js/engine/ambient-bg.js`, `js/app.js`, `css/components.css`)**:
  - Añadido minificador CSS integrado en `build-mobile-www.mjs`, tope de partículas en `ambient-bg.js` para equipos `<= 4 GB RAM`, precalentamiento en `requestIdleCallback` y `contain: layout style` en tarjetas repetitivas.
- **Pruebas y verificación (`tests/smart-search-and-ai-ui.test.js`, `tests/legal-and-ui.test.js`, `tests/ui-ux-guards.test.js`)**:
  - Suite completa `node --test tests/` y auditoría visual en vivo en móvil, tablet y escritorio.

## v2.21.0 — PrepMat PRO, Notificaciones Sin Micro-retos (90 Frases), Chat MateTic AI Rediseñado con Teclado Matemático y FAB Instalado
- **PrepMat PRO (`js/tools/prepmat.js`, `css/tools.css`, `tests/prepmat.test.js`)**:
  - Añadidos 5 perfiles de simulacro oficial (`EXAM_PROFILES`: UNAM, IPN, EXANI-II, PAA/SAT Math y Olimpiada), modo contrarreloj por reactivo (`90s`) o por examen completo con indicador de ritmo (`paceStatus`), **Diagnóstico Adaptativo Inicial** de 12 reactivos con ajuste dinámico de dificultad, **Banco de Errores** (`errorBank` en `matetic_prepmat_v1`) con graduación automática al acertar en Repaso de Errores, y **Ruta de Estudio + acciones post-intento** (Hojas de Fórmulas, Solucionador y explicación con MateTic AI).
- **Notificaciones con 90 citas célebres y frases ingeniosas sin micro-retos (`js/engine/notifications.js`, `js/engine/haptics.js`, `js/views/dashboard.js`, `js/app.js`, `index.html`)**:
  - Eliminados todos los micro-retos (`type: 'reto'` y `answer`) y ampliado el catálogo a `90` mensajes únicos (`60` citas célebres de matemáticos y físicos históricos + `30` frases ingeniosas y humor matemático), actualizando `#settings-morning-style` (`mixto`, `celebre`, `ingeniosa`).
- **Chat de MateTic AI rediseñado + Teclado Matemático integrado (`js/tools/ai-assistant-ui.js`, `css/components.css`)**:
  - Rediseño del diálogo con indicador `● Local`, limpieza de chat (`#btn-ai-clear-chat`), burbujas mejoradas y panel `#ai-math-composer-panel` con `ns.MathInput.createMathFieldController`, vista previa visual KaTeX en vivo, vista previa del texto exacto convertido para la IA, selector de intención y aviso explícito de funcionamiento.
- **Botón circular flotante de MateTic AI para app instalada (`index.html`, `js/app.js`, `js/engine/haptics.js`, `css/components.css`)**:
  - Añadido `#btn-floating-matetic-ai` visible únicamente cuando `isInstalledAppContext()` es verdadero (PWA instalada o WebView nativo) y desactivable desde Ajustes (`#btn-toggle-floating-ai`, preferencia `floatingAiButton`).

## v2.22.0 — Diagnóstico Inicial Opcional y Mi Ruta, Simulacros Temáticos, Buscador Reparado y Chat AI + Teclado Simplificados
- **Corrección de desbordes y menú lateral (`css/components.css`, `css/tools.css`, `js/app.js`)**:
  - Ajustados `.dp-start-row`, `.dp-start-btn` y `.dp-badge-card` para eliminar desbordamientos de botones y traslapes con el candado en Práctica Diaria.
  - Restaurado el ícono limpio `⚡` en el menú lateral para *Práctica Diaria Rápida*, reservando el emblema SVG ilustrado para el apartado propio.
- **PrepMat con 7 simulacros temáticos (`js/tools/prepmat.js`, `tests/prepmat.test.js`)**:
  - Reemplazados los perfiles institucionales por 7 simulacros temáticos sin nombres de instituciones y trasladado el diagnóstico inicial fuera de PrepMat.
- **Evaluación Inicial Opcional y Mi Ruta (`js/tools/diagnostic-route.js`, `js/engine/haptics.js`, `index.html`, `js/app.js`, `js/views/dashboard.js`, `css/tools.css`)**:
  - Creado `ns.DiagnosticRoute` con diálogo opcional de bienvenida (`#diagnostic-welcome-modal`), examen adaptativo de 12 reactivos, almacenamiento en `matetic_diagnostico_v1` y vista dedicada *Mi Ruta y Diagnóstico* accesible desde el menú lateral y el Panel Principal.
- **Buscador global reparado (`js/engine/smart-search.js`, `js/app.js`, `css/layout.css`, `css/responsive.css`)**:
  - Corregido el cacheo con currículo vacío, añadida normalización de símbolos (`√`, `π`, `∫`, `Δ`, `²`, `³`), navegación con teclado (`ArrowUp`/`ArrowDown`/`Enter`/`Escape`) y panel desplegable ancho en escritorio y fijo bajo cabecera en móvil.
- **Teclado matemático deslizable y Chat AI simplificado (`js/engine/math-input.js`, `js/tools/ai-assistant-ui.js`, `css/tools.css`, `css/components.css`)**:
  - Añadido `.mvk-tab-glider` persistente en `renderVisualKeyboard()` para deslizarse suavemente sin destruir `.mvk-tabs-bar` al cambiar de categoría.
  - Simplificado el chat de MateTic AI con cabecera compacta (`ℹ️`, `🧹`, `✕`), compositor unificado `[ ∑ ]` + entrada + `Enviar →` y teclado matemático con botón único `Usar en chat`.

## v2.23.0 — Capacidades Claras de MateTic AI, Mapa Mental en Diagnóstico, Logros Full-Width, Simulacros 25/30/40 y Animación de Retorno
- **Teclado matemático y barra de apartados (`css/components.css`, `js/app.js`, `js/views/subject.js`)**:
  - Centradas verticalmente las flechas `.hscroll-arrow` (`top: 0; bottom: 0; margin: auto 0;`), suavizada la máscara lateral y excluida `.hscroll-arrow` de `triggerSpringRebound`.
  - Añadida `.is-dock-returning` con `@keyframes learningTabsReturnIn` en `#learning-tabs-dock` al regresar hacia arriba.
- **Alcance y respuestas honestas de MateTic AI (`js/engine/ai-orchestrator.js`, `js/tools/ai-assistant-ui.js`, `tests/ai-domain-guard.test.js`)**:
  - Exportado `CAPABILITIES`, añadido soporte a ecuaciones lineales y respuestas honestas (`cannotSolveDirectly: true`) cuando una consulta excede el motor simbólico local actual.
- **Mapa Mental en Mi Ruta y Diagnóstico (`js/tools/diagnostic-route.js`, `css/tools.css`)**:
  - Eliminado el selector de nivel académico para hacerlo general y añadidos `PREREQUISITE_MAP` + `buildDiagnosticMindMapSvg(saved)` con rutas específicas de bases previas.
- **Logros en Práctica Diaria y longitudes de PrepMat (`js/tools/daily-practice.js`, `js/tools/prepmat.js`, `css/tools.css`, `tests/prepmat.test.js`)**:
  - Movidos los Logros de Práctica Diaria debajo de `.dp-lobby-layout` a ancho completo (`.dp-badges-card.is-full-width`).
  - Ampliada la longitud de PrepMat a `10 / 15 / 30 / 45` reactivos y añadido selector modal `#pm-profile-count-modal` (`25`, `30` o `40` reactivos) al iniciar cada simulacro temático.

## v2.24.0 — MateTic AI Dedicado, Bloqueo de Exámenes Oficiales, Mapa Mental Interactivo y Optimización iPhone 16 / Móvil
- **MateTic AI sin botones repetitivos, menú dedicado y FAB universal (`index.html`, `js/app.js`, `js/tools/ai-assistant-ui.js`, `css/components.css`)**:
  - Eliminado `#btn-open-matetic-ai` de la barra superior y habilitado `#btn-floating-matetic-ai` abajo a la derecha en todos los tamaños de pantalla (desactivable en Ajustes).
  - Habilitado `#btn-sidebar-matetic-ia` con insignia `Activo` para abrir la nueva vista estilizada dedicada `renderAiStudioView()` (`toolId: 'matetic-ai'`).
  - Eliminado el `<details>` repetitivo en el chat (solo un botón `ℹ️` en cabecera) y ampliada la altura del hilo `#ai-chat-thread` para visualizar mejor las respuestas.
- **Modo Bloqueo en Exámenes Oficiales (`js/tools/prepmat.js`, `js/tools/calculator.js`, `js/tools/ai-assistant-ui.js`, `js/app.js`, `css/tools.css`)**:
  - Durante simulacros oficiales (`exam.mode === 'simulacro'`), `body.exam-lockdown-active` bloquea barra lateral, buscador, FAB y acceso a MateTic AI, dejando únicamente `#btn-pm-exit-exam` (`✕ Salir`) y `#btn-pm-open-calc` (`🧮 Calculadora`) cuando el reactivo lo permite.
  - `CalculatorTool.renderCalculatorView()` adapta su encabezado en `examLockdown` y oculta el botón `✨ MateTic AI`.
- **Mapa Mental Interactivo en Mi Ruta y Diagnóstico (`js/tools/diagnostic-route.js`, `css/tools.css`, `css/responsive.css`)**:
  - Añadido `buildDiagnosticMindMapData()`, nodos SVG interactivos (`data-diag-node-id`), selector rápido móvil (`.diag-mindmap-chips`) y panel `#diag-mindmap-detail` con accesos directos a Teoría, Fórmulas y PrepMat.
- **Optimización Móvil Integral e iPhone 16 (`css/responsive.css`, `css/components.css`, `css/tools.css`)**:
  - Corregido el encimado/recorte de `.learning-tabs` en pantallas pequeñas (2×2 limpio en `<= 767px`), la alineación del botón `✕` en `#pm-profile-count-modal`, la separación entre bloques en Práctica Diaria y los desbordamientos del índice y apartados en `360px`–`430px`.

## v2.25.0 — Empaquetado APK Android, IA con Texto Natural y Avisos Web/iPhone
- **MateTic AI entiende lenguaje natural (`js/engine/ai-orchestrator.js`, `tests/ai-natural-language.test.js`)**:
  - Añadido `normalizeNaturalMath()` (x a la 5, al cuadrado, cuarta/quinta…, seno/coseno/tangente de, más/menos/por/entre), regla de la potencia para `x^n` simbólica, corrección de la extracción de expresión con signos de interrogación finales y respuesta clara cuando una función no se puede leer.
- **Avisos de plataforma en MateTic AI (`js/tools/ai-assistant-ui.js`, `css/components.css`)**:
  - Versión web: la IA completa funciona instalando la app. iPhone/iPad: aún no existe versión iOS. App instalada: tutor local activo; modelo Qwen aún no incluido.
- **APK (`scripts/build-mobile-www.mjs --apk`, `capacitor.config.json`, `android/`)**:
  - Proyecto Capacitor Android; el modo `--apk` elimina manifest, Service Worker, fila «Instalar» y etiqueta PWA de la carpeta `www/`.
- `js/views/legal.js`: privacidad sin mención a PWA.

## v2.26.0 — Motor Nativo llama.cpp + Instalador Qwen en APK + Selector de Esfuerzo + Motor Matemático Ampliado
- **Motor Nativo Android (ndroid/app/build.gradle, ndroid/variables.gradle, ndroid/app/src/main/java/com/alpastudio/matetic/MateTicLLMPlugin.java, MainActivity.java)**:
  - Integrado 
et.ladenthin:llama-android:6.0.0 (llama.cpp precompilado para rm64-v8a y x86_64, minSdk 28).
  - Plugin Capacitor MateTicLLM con descarga reanudable desde Hugging Face, verificación GGUF, carga/descarga de memoria, inferencia chat y borrado para Qwen2.5-0.5B, Qwen2.5-1.5B y Qwen2.5-3B (Q4_K_M).
- **Selector de Esfuerzo y Panel de Modelos (js/engine/haptics.js, js/engine/native-bridge.js, js/tools/ai-assistant-ui.js, css/components.css)**:
  - Preferencias iEffort (apido, equilibrado, profundo) y iPreferredModelId.
  - Barra de esfuerzo y panel #ai-models-panel con progreso en vivo, activación y liberación de RAM.
- **Motor Matemático Local Ampliado (js/engine/ai-orchestrator.js, 	ests/ai-natural-language.test.js)**:
  - Añadidas derivadas de orden 1–3, recta tangente, integrales indefinidas y definidas (Simpson), límites (directos, infinito, 0/0), sistemas 2×2, inecuaciones, cuadráticas con raíces complejas, radicales, MCD/MCM, factores primos, porcentajes, combinatoria, Pitágoras, geometría analítica, estadística y determinantes 2×2.

## v2.27.0 — Rediseño IA Estilo ChatGPT/Gemini, Streaming Real, Fix Status Bar Android y Pulido Móvil
- **Correcciones Android (MainActivity.java, MateTicLLMPlugin.java, scripts/build-mobile-www.mjs)**:
  - Aplicados WindowInsetsCompat (systemBars | displayCutout | ime) y barra de estado #0B1120 en MainActivity para evitar traslape con reloj/notificaciones.
  - Corregido minifyCssFallback() para preservar espacios alrededor de + en calc(env(safe-area-inset-bottom) + 14px).
  - Añadido streaming token por token (generateChat -> chatStreamChunk) e importación de .gguf locales (importLocalModel).
- **IA Conversacional y Enciclopedia (js/engine/ai-context-builder.js, js/engine/ai-domain-guard.js, js/engine/ai-orchestrator.js)**:
  - Eliminada la petición de JSON crudo al LLM; añadido sanitizeLlmAnswer(), seguimiento conversacional (hasHistory), enciclopedia matemática local y soporte para LaTeX pegado (5^2\sqrt9 -> 75).
- **UI ChatGPT/Gemini y Pulido Móvil (js/tools/ai-assistant-ui.js, css/components.css, css/tools.css, css/responsive.css, index.html)**:
  - Guía automática de bienvenida (iWelcomeSeen), selector de modelo arriba, indicador «Pensando…», streaming en vivo, acciones Copiar/Profundizar, mini-gráficas inline, hero morado renovado, compositor cápsula, botón ✕ Ocultar fijo con position: sticky y opciones móviles sin desbordamiento.
