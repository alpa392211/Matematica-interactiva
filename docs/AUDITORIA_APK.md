# Auditoría APK / Android WebView — MateTic

Auditoría de código a profundidad para empaquetar MateTic como APK Android (Capacitor, Cordova o TWA) con rendimiento óptimo.
Base auditada: v2.1.0 (`3f9ec13`). Las correcciones se aplicaron en la versión siguiente (ver `js/version.js` y `docs/CAMBIOS.md`).

Leyenda: ✅ ya implementado en código · 🛠️ pendiente (con análisis de implementación más abajo).

---

## 1. Resumen de mediciones

| Recurso | Tamaño sin comprimir | gzip |
|---|---|---|
| `js/data/topics/` (54 temas, cargados al inicio) | 3,287 KB | 763 KB |
| `vendor/mathlive/mathlive.min.js` | 772 KB | 209 KB |
| `js/engine/worksheet-engine.js` | 341 KB | 78 KB |
| `js/tools/prepmat.js` | 293 KB | 72 KB |
| `js/tools/formula-sheets.js` | 237 KB | 62 KB |
| `vendor/katex/katex.min.js` | 270 KB | 74 KB |
| Fuentes duplicadas (`vendor/katex/fonts` = `vendor/mathlive/fonts`) | 300 KB | — |
| Carpeta `www/` completa (script de build) | ~7.3 MB, 153 archivos | — |

> [!NOTE]
> Dentro de un APK los archivos se leen del disco sin gzip: la WebView procesa el tamaño **sin comprimir**. Por eso el tamaño de JS influye directamente en el arranque en celulares de gama baja.

Ya resuelto en v2.1.0: el DPR de los canvas se limita a 2 (1.5 en el fondo animado), `backdrop-filter` se desactiva en móvil, MathLive no carga sonidos y usa fuentes locales, copiar al portapapeles tiene respaldo con `execCommand`, el temporizador de PrepMat se limpia al salir, `defer` en todos los scripts y caché LRU de KaTeX.

---

## 2. Hallazgos y estado

### 🔴 Crítico para el APK (afecta funciones)
| # | Hallazgo | Estado |
|---|---|---|
| 1 | `window.print()` no hace nada en la WebView de Android, así que las hojas imprimibles y los formularios no se pueden imprimir ni guardar como PDF. | ✅ `ns.Native.print()` en [native-bridge.js](../js/engine/native-bridge.js). Usa el plugin de impresión nativo si existe y, si no, `window.print()`. Conectado en `printable-worksheets.js` y `formula-sheets.js`. |
| 2 | Las notificaciones matutinas no llegan: la WebView no tiene `Notification` ni `periodicSync`. | ✅ `ns.Native.scheduleDailyNotification()` usa `@capacitor/local-notifications` (repetición diaria a la hora elegida). `notifications.js` la programa y la cancela automáticamente al activar o desactivar, o al cambiar la hora. |
| 3 | El enlace de Ko-fi con `target="_blank"` atrapa al usuario dentro de la WebView. | ✅ `ns.Native.bindExternalLinks()` intercepta los enlaces externos **solo en el APK** y los abre en el navegador del sistema (`@capacitor/browser`, AppLauncher o InAppBrowser). |

### 🟠 Rendimiento y RAM
| # | Hallazgo | Estado |
|---|---|---|
| 4 | Los 54 temas (3.3 MB) se cargan y procesan al iniciar. | 🛠️ Ver la sección 3.A |
| 5 | MathLive (772 KB) se carga aunque no se use. | 🛠️ Ver la sección 3.B |
| 6 | `worksheet-engine`, `prepmat` y `formula-sheets` se cargan al inicio. | 🛠️ Ver la sección 3.C |
| 7 | `grapher.js` añadía un `window` `mouseup` en cada apertura (fuga). | ✅ Ahora hay un único listener global. |
| 8 | `lesson-graphs.js` añadía un `window` `mouseup` por widget (fuga). | ✅ Se libera en el propio canvas (`mouseup`/`mouseleave`). |
| 9 | El `ResizeObserver` de las tiras deslizables (`app.js`) nunca se desconectaba. | ✅ Se desconecta cuando la tira sale del DOM. |
| 10 | Android puede cerrar la WebView en segundo plano y perder el último guardado. | ✅ `ns.Storage.flush()` guarda en `pagehide`, en `visibilitychange: hidden` y en el evento nativo `pause`. |

### 🟡 Fluidez y ergonomía en Android
| # | Hallazgo | Estado |
|---|---|---|
| 11 | `100vh` sin `dvh`, lo que causa saltos con el teclado o en modo inmersivo. | ✅ Se añadió `100dvh` como respaldo en `layout.css`, `variables.css` y `components.css`. |
| 12 | `alert()` nativo en el cuestionario (en la WebView muestra la URL interna). | ✅ Se reemplazó por un aviso en línea accesible (`role="alert"`). |
| 13 | `navigator.vibrate` necesita el permiso `VIBRATE`. | ✅ Si existe `@capacitor/haptics` se usa primero. Si no, sigue el método web. |
| 14 | Botón de Atrás de Android. | ✅ `ns.Native.bindAppLifecycle()` conecta `backButton` a `ns.App.handleNativeBack()` y minimiza la app si no hay nada que cerrar. |
| 15 | Hay 19 `@keyframes` y solo 6 bloques `prefers-reduced-motion`. | 🛠️ Ver la sección 3.E |

### 🟢 Tamaño del APK
| # | Hallazgo | Estado |
|---|---|---|
| 16 | Fuentes duplicadas KaTeX/MathLive (20 archivos idénticos, 300 KB). | 🛠️ Ver la sección 3.D |
| 17 | JS/CSS sin minificar. | ✅ `scripts/build-mobile-www.mjs --minify` (usa esbuild si está instalado; el código fuente no se toca). |
| 18 | 92 `<script>` separados. | 🛠️ Ver la sección 3.F |
| 19 | Tests, docs y scripts no deben entrar en el APK. | ✅ `build-mobile-www.mjs` copia solo los archivos que la app sirve. `www/` está en `.gitignore`. |

---

## 3. Análisis de las mejoras pendientes (para implementarlas después)

### A. Carga de temas bajo demanda (mayor impacto)
- **Ganancia estimada:** entre −2.5 y −3 MB de JS al iniciar. El arranque en gama baja podría bajar de 2–5 s a menos de 1.5 s, con unos 30–60 MB menos de RAM.
- **Qué lleva:**
  1. Generar `js/data/topics-index.js` con un script (`scripts/build-topics-index.mjs`) que incluya `id`, `title`, `subject`, `summary`, conteos y palabras clave, para el panel, el buscador, Práctica Diaria y Camino.
  2. `ns.TopicLoader.load(id)`: inyecta `<script src="js/data/topics/<id>.js">` y devuelve una Promise, con caché en memoria.
  3. Adaptar a `async` a quienes leen el tema completo: `topic-practice`, `quiz`, `curriculum-index`, el generador de Práctica Diaria y el solucionario de hojas, mostrando un esqueleto de carga.
  4. Mantener todos los temas en el precache del Service Worker para que siga funcionando sin conexión.
  5. Actualizar las pruebas que hoy cargan todos los temas directamente (en Node no cambia nada; solo hay que añadir pruebas del índice).
- **Riesgo:** medio. Las búsquedas en todo el temario necesitan el índice, y la Práctica Diaria debe cargar 2 o 3 temas antes de armar la sesión.
- **Esfuerzo:** 1–2 días.

### B. MathLive bajo demanda
- **Ganancia:** −772 KB de procesamiento al iniciar.
- **Qué lleva:** quitar la etiqueta de `index.html`, crear `ns.MathInput.ensureLoaded()` que inyecte el script y su CSS la primera vez que se renderiza un `math-field`, y mostrar mientras tanto un `<input>` de respaldo (ya existe la ruta de texto plano). Las pruebas de `no-external-requests` siguen válidas.
- **Riesgo:** bajo-medio. Hay que esperar a `customElements.whenDefined('math-field')`.
- **Esfuerzo:** medio día.

### C. Herramientas pesadas bajo demanda
- **Ganancia:** −870 KB al iniciar (`worksheet-engine` + `prepmat` + `formula-sheets`).
- **Qué lleva:** un registro de rutas en `app.js` (`lazyTools = { 'hojas': [...scripts], ... }`) que cargue los scripts antes de renderizar la vista, con un indicador de carga breve. Antes hay que revisar las dependencias cruzadas (la Práctica Diaria usa `worksheet-engine`).
- **Riesgo:** medio.
- **Esfuerzo:** 1 día.

### D. Eliminar las fuentes duplicadas
- **Ganancia:** −300 KB en el APK.
- **Qué lleva:** apuntar `MathfieldElement.fontsDirectory` a `vendor/katex/fonts`, reescribir `url(fonts/...)` en `vendor/mathlive/mathlive-static.css` hacia `../katex/fonts/`, borrar `vendor/mathlive/fonts`, ajustar `tests/no-external-requests.test.js` (línea 85) y regenerar el precache.
- **Riesgo:** bajo, siempre que se verifique visualmente el teclado virtual.
- **Esfuerzo:** 1–2 horas.

### E. Modo «ahorro de batería»
- **Qué lleva:** una preferencia opcional `batterySaver` (campo nuevo con valor por defecto `false` en preferencias), una clase `body.battery-saver` que pause el fondo animado y las `@keyframes` decorativas, y que se active sola si `navigator.getBattery()` reporta menos del 20 % sin cargar (cuando esté disponible).
- **Esfuerzo:** medio día.

### F. Unir scripts en pocos paquetes para el APK
- **Ganancia:** menos lecturas de disco y una compilación más eficiente de V8 (code cache).
- **Qué lleva:** ampliar `build-mobile-www.mjs` para concatenar, en el orden de `index.html`, 3 o 4 paquetes (`core`, `engine`, `views`, `tools`) y reescribir el `index.html` de `www/`. Encaja bien con A, B y C.
- **Esfuerzo:** medio día.

### G. Otras recomendaciones del proyecto nativo
- `android:hardwareAccelerated="true"` (es el valor por defecto) y `largeHeap` solo si hace falta.
- Para Capacitor: `server.androidScheme: 'https'` y `android.webContentsDebuggingEnabled: false` en producción.
- Permisos: `POST_NOTIFICATIONS` (Android 13+), `SCHEDULE_EXACT_ALARM` (opcional) y `VIBRATE`.
- Plugins recomendados: `@capacitor/app`, `@capacitor/browser`, `@capacitor/local-notifications`, `@capacitor/haptics` y un plugin de impresión.

---

## 4. Orden recomendado
1. **D** (rápido) → **B** → **C** → **A**: carga diferida progresiva.
2. **F**: paquetes en el build del APK.
3. **E**: ahorro de batería.
