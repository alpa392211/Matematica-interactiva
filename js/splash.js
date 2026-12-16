/* ==========================================================================
   MATETIC - Controlador del Splash Screen Animado (∫π)
   Archivo: js/splash.js
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  function initSplashScreen() {
    if (typeof document === 'undefined') return;
    const splash = document.getElementById('app-splash');
    if (!splash) return;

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
      }, 1800);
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
