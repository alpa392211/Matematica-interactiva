/* ==========================================================================
   MATETIC - Controlador del Splash Screen Animado (∫π✦)
   Archivo: js/splash.js
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  function initSplashScreen() {
    if (typeof document === 'undefined') return;
    const splash = document.getElementById('app-splash');
    if (!splash) return;

    // Oculta el splash nativo (si existe) en el doble rAF posterior al render de #app-splash
    const hideNativeSplash = () => {
      try {
        window.Capacitor?.Plugins?.SplashScreen?.hide?.();
      } catch (_) {}
    };
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => requestAnimationFrame(hideNativeSplash));
    } else {
      hideNativeSplash();
    }

    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      splash.style.pointerEvents = 'none';
      if (typeof splash.remove === 'function') {
        splash.remove();
      } else if (splash.parentNode) {
        splash.parentNode.removeChild(splash);
      }
      try {
        if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
          window.dispatchEvent(new CustomEvent('matetic:splash-done'));
        }
      } catch (_) {}
    };

    splash.addEventListener('animationend', (event) => {
      if (event.target === splash && event.animationName === 'splashFadeOut') {
        cleanup();
      }
    });

    if (typeof window !== 'undefined' && typeof window.setTimeout === 'function') {
      window.setTimeout(() => {
        if (document.body && document.body.contains(splash)) {
          cleanup();
        }
      }, 1550);
    }
  }

  ns.Splash = {
    initSplashScreen
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initSplashScreen, { once: true });
    } else {
      initSplashScreen();
    }
  }
})(window.MatInteractiva);
