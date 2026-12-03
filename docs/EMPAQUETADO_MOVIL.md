# Guía de Empaquetado Móvil — MateTic (Android / iOS)

**MateTic** es 100 % estática, sin dependencias externas en tiempo de ejecución (`vendor/katex` y `vendor/mathlive` son locales) y ya incluye las optimizaciones necesarias para empaquetarse de forma fluida como aplicación móvil nativa o híbrida.

---

## Preparaciones ya integradas en la aplicación

- **Arranque no bloqueante**: todos los scripts en `index.html` usan `defer` conservando su orden exacto de inicialización.
- **Renderizado matemático optimizado para móviles**: `MathRenderer` usa caché LRU (`2,500` entradas) y `output: 'html'` en KaTeX (~50 % menos nodos DOM), más `content-visibility: auto` en listas largas (desactivado automáticamente al imprimir).
- **Ahorro de batería y GPU**: el fondo matemático ambiental (`js/engine/ambient-bg.js`) está limitado a `24 FPS`, cachea paletas y se pausa automáticamente cuando hay modales o gráficas a pantalla completa.
- **Ergonomía WebView nativa**:
  - `viewport-fit=cover`, `apple-mobile-web-app-status-bar-style="black-translucent"` y márgenes `env(safe-area-inset-*)` para muescas (*notch*), *Dynamic Island* y barras de gestos.
  - `overscroll-behavior-y: contain` y `touch-action: manipulation` para evitar el rebote de goma y el retraso táctil.
  - Detección automática de WebView empaquetado (`capacitor:`, `ionic:`, `file:`, `window.Capacitor`, `window.cordova`) en `js/app.js` para marcar el modo sin conexión como listo sin intentar registrar Service Workers sobre esquemas locales.
  - Hook opcional `window.MatInteractiva.App.handleNativeBack()` listo para conectar al botón físico/gesto **Atrás** de Android en Capacitor/Cordova.
- **Íconos ligeros**: los 4 íconos PNG de `icons/` están comprimidos a ~32 KB en total manteniendo resolución nítida de `512×512`, `192×192` y `180×180`.

---

## Opción 1 (Recomendada): Empaquetado nativo con Capacitor (Android APK/AAB e iOS IPA)

1. Copia los archivos estáticos de la app (`index.html`, `manifest.webmanifest`, `sw.js`, `css/`, `js/`, `icons/`, `vendor/`) a una carpeta `www/` dentro de tu proyecto Capacitor (sin copiar `tests/`, `docs/` ni `scripts/`).
2. Inicializa Capacitor en ese proyecto envolvente:
   ```bash
   npm init -y
   npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/app @capacitor/local-notifications
   npx cap init "MateTic" "com.alpastudio.matetic" --web-dir=www
   npx cap add android
   ```
3. Conecta el botón **Atrás** de Android al hook ya expuesto por MateTic (en un pequeño script puente del envoltorio nativo):
   ```js
   import { App } from '@capacitor/app';
   App.addListener('backButton', ({ canGoBack }) => {
     const handled = window.MatInteractiva?.App?.handleNativeBack?.();
     if (!handled && !canGoBack) {
       App.exitApp();
     }
   });
   ```
4. Opcionalmente, para notificaciones matutinas con la app completamente cerrada en Android/iOS, sincroniza la preferencia `morningNotifEnabled` y `morningNotifTime` (leídas vía `window.MatInteractiva.MorningNotifications.getSettings()`) con `@capacitor/local-notifications`.
5. Sincroniza y abre Android Studio / Xcode:
   ```bash
   npx cap sync
   npx cap open android
   ```

---

## Opción 2 (Más rápida para Google Play): TWA (Trusted Web Activity) / PWABuilder

Si publicas MateTic en HTTPS (por ejemplo, GitHub Pages):
1. Abre la URL HTTPS en **PWABuilder** o usa `@bubblewrap/cli`:
   ```bash
   npx @bubblewrap/cli init --manifest https://<tu-dominio>/manifest.webmanifest
   npx @bubblewrap/cli build
   ```
2. Gracias al Service Worker con estrategia *Cache-First* para recursos versionados (`js/`, `css/`, `vendor/`, `icons/`), las aperturas posteriores serán instantáneas y 100 % funcionales sin internet.


---

## Puente nativo integrado (`js/engine/native-bridge.js`)

MateTic detecta automáticamente Capacitor/Cordova y, si los plugins están instalados, usa:
- **Atrás de Android** → `@capacitor/app` (ya conectado a `ns.App.handleNativeBack()`; no hace falta el snippet manual).
- **Imprimir / PDF** → plugin de impresión nativo (`Printer`) o `cordova.plugins.printer`.
- **Enlaces externos (Ko-fi)** → `@capacitor/browser` (navegador del sistema).
- **Notificación diaria** → `@capacitor/local-notifications` (programada a la hora elegida, incluso con la app cerrada).
- **Vibración** → `@capacitor/haptics`.

```bash
npm i @capacitor/app @capacitor/browser @capacitor/local-notifications @capacitor/haptics
node scripts/build-mobile-www.mjs --minify   # genera www/ limpia (sin tests/docs)
npx cap sync android
```

Consulta `docs/AUDITORIA_APK.md` para el estado de cada optimización y las mejoras pendientes.
