/* ==========================================================================
   MATETIC - Puente Nativo Opcional (APK Android / iOS con Capacitor o Cordova)
   Archivo: js/engine/native-bridge.js
   - En navegador/PWA: todo se comporta exactamente igual que antes
     (window.print, enlaces target=_blank, Notification API, navigator.vibrate).
   - Dentro de un APK: usa los plugins nativos SI están instalados
     (sin dependencias obligatorias; nada se descarga de internet).
   Plugins opcionales detectados en tiempo de ejecución:
     @capacitor/browser, @capacitor/app, @capacitor/local-notifications,
     @capacitor/haptics, impresión nativa (Printer / cordova.plugins.printer).
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const DAILY_NOTIFICATION_ID = 7301;

  function getCapacitor() {
    return (typeof window !== 'undefined' && window.Capacitor) || null;
  }

  function getPlugin(name) {
    const cap = getCapacitor();
    return (cap && cap.Plugins && cap.Plugins[name]) || null;
  }

  /** true si la app corre empaquetada (Capacitor nativo, Cordova o file://). */
  function isNative() {
    try {
      const cap = getCapacitor();
      if (cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform()) return true;
      if (window.cordova) return true;
      const proto = String(window.location?.protocol || '').toLowerCase();
      return proto === 'capacitor:' || proto === 'ionic:' || proto === 'file:';
    } catch (_) {
      return false;
    }
  }

  function getPlatform() {
    const cap = getCapacitor();
    if (cap && typeof cap.getPlatform === 'function') return cap.getPlatform();
    return isNative() ? 'native' : 'web';
  }

  /* ---------------- Impresión / PDF ---------------- */
  /**
   * Imprime la vista actual. En WebView Android window.print() es un no-op,
   * por eso se intenta primero un plugin nativo de impresión.
   * @returns {Promise<'native'|'web'|'unsupported'>}
   */
  async function print(options = {}) {
    const title = options.title || document.title || 'MateTic';
    const pageSize = options.pageSize || 'letter';
    if (isNative()) {
      try {
        const printer = getPlugin('Printer') || getPlugin('Print');
        if (printer && typeof printer.print === 'function') {
          const res = await printer.print({ name: title, pageSize });
          if (!res || res.ok !== false) return 'native';
        }
        const cordovaPrinter = window.cordova?.plugins?.printer;
        if (cordovaPrinter && typeof cordovaPrinter.print === 'function') {
          cordovaPrinter.print(document.documentElement.outerHTML, { name: title });
          return 'native';
        }
      } catch (_) { /* cae al respaldo web */ }
    }
    if (typeof window.print === 'function') {
      window.print();
      return isNative() ? 'unsupported' : 'web';
    }
    return 'unsupported';
  }

  /* ---------------- Enlaces externos ---------------- */
  /** Abre una URL fuera de la WebView (navegador del sistema) cuando es APK. */
  async function openExternal(url) {
    if (!url) return false;
    if (isNative()) {
      try {
        const browser = getPlugin('Browser');
        if (browser && typeof browser.open === 'function') {
          await browser.open({ url });
          return true;
        }
        const appLauncher = getPlugin('AppLauncher');
        if (appLauncher && typeof appLauncher.openUrl === 'function') {
          await appLauncher.openUrl({ url });
          return true;
        }
        if (window.cordova?.InAppBrowser?.open) {
          window.cordova.InAppBrowser.open(url, '_system');
          return true;
        }
      } catch (_) { /* respaldo */ }
    }
    window.open(url, '_blank', 'noopener,noreferrer');
    return true;
  }

  /** Intercepta enlaces target=_blank externos solo dentro del APK. */
  function bindExternalLinks(rootEl) {
    const root = rootEl || document;
    if (!root || root.__mtExternalLinksBound) return;
    root.__mtExternalLinksBound = true;
    root.addEventListener('click', (ev) => {
      if (!isNative()) return;
      const a = ev.target && typeof ev.target.closest === 'function' ? ev.target.closest('a[href]') : null;
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (/^https?:\/\//i.test(href) && (a.target === '_blank' || a.hostname !== window.location.hostname)) {
        ev.preventDefault();
        openExternal(href);
      }
    }, true);
  }

  /* ---------------- Notificaciones locales diarias ---------------- */
  const ALERT_CHANNEL_ID = 'matetic_alerts';
  let channelCreated = false;

  function hasNativeNotifications() {
    const ln = getPlugin('LocalNotifications');
    return Boolean(isNative() && ln && typeof ln.schedule === 'function');
  }

  async function ensureNotificationChannel(ln) {
    if (channelCreated || !ln || typeof ln.createChannel !== 'function') return;
    try {
      await ln.createChannel({
        id: ALERT_CHANNEL_ID,
        name: 'MateTic · Motivación y Avisos',
        description: 'Frases matemáticas diarias y notificaciones de prueba',
        importance: 4,
        visibility: 1,
        vibration: true
      });
      channelCreated = true;
    } catch (_) {}
  }

  let notifListenersBound = false;

  function bindNativeNotificationListeners(ln) {
    if (notifListenersBound || !ln || typeof ln.addListener !== 'function') return;
    notifListenersBound = true;
    try {
      ln.addListener('localNotificationReceived', (notif) => {
        const nId = Number(notif && notif.id);
        if (nId >= DAILY_NOTIFICATION_ID && nId <= DAILY_NOTIFICATION_ID + 20) {
          ns.MorningNotifications?.markDeliveredToday?.(new Date());
        }
      });
      ln.addListener('localNotificationActionPerformed', (action) => {
        const nId = Number(action && action.notification && action.notification.id);
        if (nId >= DAILY_NOTIFICATION_ID && nId <= DAILY_NOTIFICATION_ID + 20) {
          ns.MorningNotifications?.markDeliveredToday?.(new Date());
        }
      });
    } catch (_) {}
  }

  /**
   * Programa (o reprograma) una notificación diaria nativa a hh:mm.
   * @returns {Promise<boolean>} true si quedó programada de forma nativa.
   */
  async function scheduleDailyNotification({ hour = 8, minute = 0, title, body, queue } = {}) {
    if (!hasNativeNotifications()) return false;
    const ln = getPlugin('LocalNotifications');
    try {
      if (typeof ln.requestPermissions === 'function') {
        const perm = await ln.requestPermissions();
        if (perm && perm.display && perm.display !== 'granted') return false;
      }
      bindNativeNotificationListeners(ln);
      await ensureNotificationChannel(ln);
      await cancelDailyNotification();
      const safeBody = body || 'Dedica 10 minutos a las matemáticas hoy y cuida tu racha.';
      const nowMs = Date.now();
      const notifications = [{
        id: DAILY_NOTIFICATION_ID,
        title: title || '☀️ Buenos días · MateTic',
        body: safeBody,
        largeBody: safeBody,
        channelId: ALERT_CHANNEL_ID,
        smallIcon: 'ic_stat_matetic',
        schedule: { on: { hour, minute }, repeats: true, allowWhileIdle: true }
      }];
      if (Array.isArray(queue) && queue.length) {
        // Cola de 14 días con frases variadas; reemplaza a la repetitiva para no duplicar
        notifications.length = 0;
        queue.forEach((q, i) => {
          const at = new Date();
          at.setDate(at.getDate() + i);
          at.setHours(hour, minute, 0, 0);
          // Solo programar alarmas estrictamente futuras (> 60s) para evitar disparos al abrir la app
          if (at.getTime() <= nowMs + 60000) return;
          const b = (q && q.body) || safeBody;
          notifications.push({
            id: DAILY_NOTIFICATION_ID + 1 + i,
            title: (q && q.title) || title || '☀️ Buenos días · MateTic',
            body: b,
            largeBody: b,
            channelId: ALERT_CHANNEL_ID,
            smallIcon: 'ic_stat_matetic',
            schedule: { at, allowWhileIdle: true }
          });
        });
      }
      if (!notifications.length) return true;
      await ln.schedule({ notifications });
      return true;
    } catch (err) {
      try { console.warn('[MateTic] No se pudo programar la notificación nativa', err); } catch (_) {}
      return false;
    }
  }

  async function cancelDailyNotification() {
    const ln = getPlugin('LocalNotifications');
    if (!ln || typeof ln.cancel !== 'function') return false;
    try {
      const ids = [];
      for (let i = 0; i <= 15; i++) ids.push({ id: DAILY_NOTIFICATION_ID + i });
      await ln.cancel({ notifications: ids });
      return true;
    } catch (_) {
      return false;
    }
  }

  async function sendImmediateNotification({ title, body } = {}) {
    if (!hasNativeNotifications()) return false;
    const ln = getPlugin('LocalNotifications');
    try {
      if (typeof ln.requestPermissions === 'function') {
        const perm = await ln.requestPermissions();
        if (perm && perm.display && perm.display !== 'granted') return false;
      }
      await ensureNotificationChannel(ln);
      const safeBody = body || 'Dedica unos minutos a las matemáticas hoy.';
      await ln.schedule({
        notifications: [{
          id: Math.floor(Date.now() % 1000000) + 100,
          title: title || '☀️ MateTic',
          body: safeBody,
          largeBody: safeBody,
          channelId: ALERT_CHANNEL_ID,
          foreground: true
        }]
      });
      return true;
    } catch (_) {
      return false;
    }
  }

  /* ---------------- Vibración háptica ---------------- */
  /** Vibración nativa si existe @capacitor/haptics; devuelve false si no. */
  function nativeVibrate(durationMs = 15) {
    const haptics = getPlugin('Haptics');
    if (!isNative() || !haptics) return false;
    try {
      if (typeof haptics.vibrate === 'function') {
        haptics.vibrate({ duration: Math.max(1, Math.round(durationMs)) });
        return true;
      }
    } catch (_) {}
    return false;
  }

  /* ---------------- Ciclo de vida (Atrás / segundo plano) ---------------- */
  let idleUnloadTimerId = null;
  const IDLE_UNLOAD_DELAY_MS = 10 * 60 * 1000;

  function exitApp() {
    const app = getPlugin('App');
    if (!isNative() || !app) return false;
    try {
      if (typeof app.exitApp === 'function') {
        app.exitApp();
        return true;
      }
      if (typeof app.minimizeApp === 'function') {
        app.minimizeApp();
        return true;
      }
    } catch (_) {}
    return false;
  }

  function bindAppLifecycle() {
    const app = getPlugin('App');
    if (!isNative() || !app || typeof app.addListener !== 'function') return false;
    try {
      app.addListener('backButton', () => {
        const handled = ns.App && typeof ns.App.handleNativeBack === 'function' && ns.App.handleNativeBack();
        if (!handled && typeof app.minimizeApp === 'function') app.minimizeApp();
      });
      app.addListener('pause', () => {
        if (ns.Storage && typeof ns.Storage.flush === 'function') ns.Storage.flush();
        if (idleUnloadTimerId) clearTimeout(idleUnloadTimerId);
        if (LLM.isAvailable() && LLM.isModelLoaded()) {
          idleUnloadTimerId = setTimeout(() => {
            idleUnloadTimerId = null;
            try { LLM.unloadModel(); } catch (_) {}
          }, IDLE_UNLOAD_DELAY_MS);
        }
      });
      app.addListener('resume', () => {
        if (idleUnloadTimerId) {
          clearTimeout(idleUnloadTimerId);
          idleUnloadTimerId = null;
        }
        try {
          if (ns.Storage && typeof ns.Storage.refreshDayState === 'function') {
            ns.Storage.refreshDayState();
          }
          if (ns.App && typeof ns.App.refreshOnResume === 'function') {
            ns.App.refreshOnResume();
          }
        } catch (_) {}
      });
      return true;
    } catch (_) {
      return false;
    }
  }

  /* ---------------- MateTic AI (LLM Local Opcional en APK/IPA) ---------------- */
  function getLLMPlugin() {
    return getPlugin('MateTicLLM');
  }

  let activeModelId = null;

  const LLM = {
    isAvailable() {
      const plugin = getLLMPlugin();
      return Boolean(isNative() && plugin);
    },

    isModelLoaded() {
      return Boolean(this.isAvailable() && activeModelId);
    },

    getLoadedModelId() {
      return activeModelId;
    },

    async getCapabilities() {
      const plugin = getLLMPlugin();
      const ramGb = (typeof navigator !== 'undefined' && typeof navigator.deviceMemory === 'number')
        ? navigator.deviceMemory
        : null;
      if (isNative() && plugin && typeof plugin.getCapabilities === 'function') {
        try {
          const caps = await plugin.getCapabilities();
          if (caps && caps.loadedModelId !== undefined) {
            activeModelId = caps.loadedModelId || null;
          }
          return caps;
        } catch (_) {}
      }
      return {
        available: false,
        backend: 'deterministic-fallback',
        platform: getPlatform(),
        ramGb,
        gpu: 'none',
        loadedModelId: null,
        models: []
      };
    },

    onDownloadProgress(callback) {
      const plugin = getLLMPlugin();
      if (!isNative() || !plugin || typeof plugin.addListener !== 'function' || typeof callback !== 'function') {
        return () => {};
      }
      let handle = null;
      try {
        const res = plugin.addListener('downloadProgress', callback);
        if (res && typeof res.then === 'function') {
          res.then((h) => { handle = h; }).catch(() => {});
        } else {
          handle = res;
        }
      } catch (_) {}
      return () => {
        try { handle?.remove?.(); } catch (_) {}
      };
    },

    onChatStreamChunk(callback) {
      const plugin = getLLMPlugin();
      if (!isNative() || !plugin || typeof plugin.addListener !== 'function' || typeof callback !== 'function') {
        return () => {};
      }
      let handle = null;
      try {
        const res = plugin.addListener('chatStreamChunk', callback);
        if (res && typeof res.then === 'function') {
          res.then((h) => { handle = h; }).catch(() => {});
        } else {
          handle = res;
        }
      } catch (_) {}
      return () => {
        try { handle?.remove?.(); } catch (_) {}
      };
    },

    async importLocalModel() {
      const plugin = getLLMPlugin();
      if (!isNative() || !plugin || typeof plugin.importLocalModel !== 'function') {
        return { ok: false, reason: 'native-plugin-unavailable' };
      }
      try {
        return await plugin.importLocalModel();
      } catch (err) {
        return { ok: false, reason: String(err && err.message ? err.message : 'import-failed') };
      }
    },

    async downloadModel(modelId, onProgress = null) {
      const plugin = getLLMPlugin();
      if (!isNative() || !plugin || typeof plugin.downloadModel !== 'function') {
        return { ok: false, reason: 'native-plugin-unavailable' };
      }
      const unsub = typeof onProgress === 'function' ? this.onDownloadProgress(onProgress) : () => {};
      try {
        return await plugin.downloadModel({ modelId });
      } catch (err) {
        return { ok: false, reason: String(err && err.message ? err.message : 'download-failed') };
      } finally {
        unsub();
      }
    },

    async cancelDownload() {
      const plugin = getLLMPlugin();
      if (!isNative() || !plugin || typeof plugin.cancelDownload !== 'function') {
        return { ok: false, reason: 'native-plugin-unavailable' };
      }
      try {
        return await plugin.cancelDownload();
      } catch (_) {
        return { ok: false, reason: 'cancel-failed' };
      }
    },

    async loadModel(modelId, options = {}) {
      const plugin = getLLMPlugin();
      if (!isNative() || !plugin || typeof plugin.loadModel !== 'function') {
        return { ok: false, reason: 'native-plugin-unavailable' };
      }
      try {
        const res = await plugin.loadModel(Object.assign({ modelId }, options));
        if (res && res.ok) activeModelId = res.modelId || modelId;
        return res;
      } catch (err) {
        return { ok: false, reason: String(err && err.message ? err.message : 'load-failed') };
      }
    },

    async generateStructured(payload, options = {}) {
      const plugin = getLLMPlugin();
      if (!isNative() || !plugin || typeof plugin.generateStructured !== 'function') {
        return { ok: false, reason: 'native-plugin-unavailable' };
      }
      return plugin.generateStructured(Object.assign({}, payload, options));
    },

    async generateConceptual(payload, options = {}) {
      const plugin = getLLMPlugin();
      if (!isNative() || !plugin || typeof plugin.generateConceptual !== 'function') {
        return { ok: false, reason: 'native-plugin-unavailable' };
      }
      return plugin.generateConceptual(Object.assign({}, payload, options));
    },

    async stopGeneration() {
      const plugin = getLLMPlugin();
      if (!isNative() || !plugin || typeof plugin.stopGeneration !== 'function') {
        return { ok: false, reason: 'native-plugin-unavailable' };
      }
      try {
        return await plugin.stopGeneration();
      } catch (_) {
        return { ok: false, reason: 'stop-failed' };
      }
    },

    async unloadModel() {
      const plugin = getLLMPlugin();
      if (!isNative() || !plugin || typeof plugin.unloadModel !== 'function') {
        activeModelId = null;
        return { ok: false, reason: 'native-plugin-unavailable' };
      }
      try {
        const res = await plugin.unloadModel();
        activeModelId = null;
        return res;
      } catch (_) {
        activeModelId = null;
        return { ok: false, reason: 'unload-failed' };
      }
    },

    async deleteModel(modelId) {
      const plugin = getLLMPlugin();
      if (!isNative() || !plugin || typeof plugin.deleteModel !== 'function') {
        return { ok: false, reason: 'native-plugin-unavailable' };
      }
      try {
        const res = await plugin.deleteModel({ modelId });
        if (res && res.ok && activeModelId === modelId) activeModelId = null;
        return res;
      } catch (_) {
        return { ok: false, reason: 'delete-failed' };
      }
    },

    async analyzeImage(base64DataUrl) {
      const plugin = getLLMPlugin();
      if (!isNative() || !plugin || typeof plugin.analyzeImage !== 'function') {
        return { ok: false, reason: 'native-only', extractedText: '' };
      }
      try {
        return await plugin.analyzeImage({ base64: String(base64DataUrl || '') });
      } catch (err) {
        return { ok: false, reason: String(err && err.message ? err.message : 'ocr-failed'), extractedText: '' };
      }
    },

    async captureCameraPhoto() {
      const plugin = getLLMPlugin();
      if (!isNative() || !plugin || typeof plugin.captureCameraPhoto !== 'function') {
        return { ok: false, reason: 'native-only' };
      }
      try {
        return await plugin.captureCameraPhoto();
      } catch (err) {
        return { ok: false, reason: String(err && err.message ? err.message : 'camera-failed') };
      }
    }
  };

  const Updater = {
    isAvailable() {
      const plugin = getPlugin('MateTicUpdater');
      return Boolean(isNative() && plugin);
    },

    async checkForUpdate(currentVersion) {
      const plugin = getPlugin('MateTicUpdater');
      if (!isNative() || !plugin || typeof plugin.checkForUpdate !== 'function') {
        return { ok: false, reason: 'native-only' };
      }
      try {
        return await plugin.checkForUpdate({ currentVersion: String(currentVersion || '') });
      } catch (err) {
        return { ok: false, reason: String(err && err.message ? err.message : 'check-failed') };
      }
    },

    async downloadAndInstallUpdate(apkUrl) {
      const plugin = getPlugin('MateTicUpdater');
      if (!isNative() || !plugin || typeof plugin.downloadAndInstallUpdate !== 'function') {
        return { ok: false, reason: 'native-only' };
      }
      try {
        return await plugin.downloadAndInstallUpdate({ apkUrl: String(apkUrl || '') });
      } catch (err) {
        return { ok: false, reason: String(err && err.message ? err.message : 'download-failed') };
      }
    },

    async installDownloadedUpdate() {
      const plugin = getPlugin('MateTicUpdater');
      if (!isNative() || !plugin || typeof plugin.installDownloadedUpdate !== 'function') {
        return { ok: false, reason: 'native-only' };
      }
      try {
        return await plugin.installDownloadedUpdate();
      } catch (err) {
        return { ok: false, reason: String(err && err.message ? err.message : 'install-failed') };
      }
    },

    onDownloadProgress(callback) {
      const plugin = getPlugin('MateTicUpdater');
      if (!isNative() || !plugin || typeof plugin.addListener !== 'function' || typeof callback !== 'function') {
        return () => {};
      }
      let handle = null;
      try {
        const res = plugin.addListener('updateDownloadProgress', callback);
        if (res && typeof res.then === 'function') {
          res.then((h) => { handle = h; }).catch(() => {});
        } else {
          handle = res;
        }
      } catch (_) {}
      return () => {
        try { handle?.remove?.(); } catch (_) {}
      };
    }
  };

  ns.Native = {
    isNative,
    getPlatform,
    print,
    openExternal,
    bindExternalLinks,
    hasNativeNotifications,
    scheduleDailyNotification,
    cancelDailyNotification,
    sendImmediateNotification,
    nativeVibrate,
    bindAppLifecycle,
    exitApp,
    LLM,
    Updater,
    DAILY_NOTIFICATION_ID
  };

  if (typeof document !== 'undefined') {
    const boot = () => {
      bindExternalLinks(document);
      bindAppLifecycle();
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
  }
})(window.MatInteractiva);
