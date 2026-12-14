/* ==========================================================================
   MATETIC - Descarga de APK en Web (con aviso iOS) y Actualizador In-App
   Archivo: js/engine/app-updater.js
   - En Web: muestra el botón flotante ocultable sobre el botón de IA y el
     botón permanente al fondo del menú lateral para descargar el APK oficial.
   - En APK Android: muestra en Ajustes el buscador e instalador directo de
     actualizaciones conectado a GitHub Releases.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const FAB_HIDDEN_KEY = 'matetic_web_apk_fab_hidden_v1';
  let latestUpdateInfo = null;
  let downloadedReady = false;
  let unsubUpdateProgress = () => {};

  function isNativeApp() {
    return Boolean(ns.Native && typeof ns.Native.isNative === 'function' && ns.Native.isNative());
  }

  function hasUpdaterPlugin() {
    return Boolean(ns.Native && ns.Native.Updater && typeof ns.Native.Updater.isAvailable === 'function' && ns.Native.Updater.isAvailable());
  }

  function formatMb(bytes) {
    const n = Number(bytes || 0);
    if (!n) return '';
    return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  }

  function isWebFabDismissed() {
    try {
      return Boolean(window.sessionStorage?.getItem(FAB_HIDDEN_KEY) === '1' || window.localStorage?.getItem(FAB_HIDDEN_KEY) === '1');
    } catch (_) {
      return false;
    }
  }

  function dismissWebFab() {
    try {
      window.sessionStorage?.setItem(FAB_HIDDEN_KEY, '1');
      window.localStorage?.setItem(FAB_HIDDEN_KEY, '1');
    } catch (_) {}
    const fab = document.getElementById('web-apk-download-fab');
    if (fab) fab.hidden = true;
  }

  function openApkDownloadModal() {
    const modal = document.getElementById('apk-download-modal');
    if (!modal) return;
    const kofiMain = document.getElementById('btn-kofi-support');
    const kofiModal = document.getElementById('btn-apk-modal-kofi');
    if (kofiMain && kofiModal && kofiMain.href) {
      kofiModal.href = kofiMain.href;
    }
    ns.App?.closeMobileSidebar?.({ skipScrollLock: true });
    modal.hidden = false;
    modal.classList.add('open');
    document.documentElement?.classList?.add('has-open-overlay');
    document.body?.classList?.add('has-open-overlay');
  }

  function closeApkDownloadModal() {
    const modal = document.getElementById('apk-download-modal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.hidden = true;
    ns.App?.syncModalScrollLock?.();
  }

  function syncWebApkUI() {
    const webOnly = !isNativeApp();
    const sidebarBtn = document.getElementById('btn-sidebar-download-apk');
    const fab = document.getElementById('web-apk-download-fab');
    if (sidebarBtn) sidebarBtn.hidden = !webOnly;
    if (fab) fab.hidden = !webOnly || isWebFabDismissed();
  }

  function syncNativeUpdaterUI() {
    const row = document.getElementById('settings-row-app-updater');
    if (!row) return;
    const available = hasUpdaterPlugin();
    row.hidden = !available;
    const verPill = document.getElementById('settings-update-version-pill');
    if (verPill) verPill.textContent = `v${ns.Version?.APP_VERSION || ''}`;
  }

  async function handleCheckForUpdate() {
    const statusEl = document.getElementById('settings-update-status');
    const checkBtn = document.getElementById('btn-check-app-update');
    const installBtn = document.getElementById('btn-install-app-update');
    const progressWrap = document.getElementById('settings-update-progress');
    if (!hasUpdaterPlugin()) return;

    const currentVer = (ns.Version && ns.Version.APP_VERSION) || '';
    if (checkBtn) {
      checkBtn.disabled = true;
      checkBtn.textContent = 'Buscando…';
    }
    if (installBtn) installBtn.hidden = true;
    if (progressWrap) progressWrap.hidden = true;
    if (statusEl) {
      statusEl.className = 'settings-control-note settings-update-status-badge is-checking';
      statusEl.textContent = 'Buscando la versión más reciente…';
    }

    const res = await ns.Native.Updater.checkForUpdate(currentVer);
    if (checkBtn) {
      checkBtn.disabled = false;
      checkBtn.textContent = '🔄 Buscar actualizaciones';
    }

    if (!res || !res.ok) {
      if (statusEl) {
        statusEl.className = 'settings-control-note settings-update-status-badge is-error';
        statusEl.textContent = 'No se pudo comprobar en este momento (verifica tu conexión a internet).';
      }
      return;
    }

    latestUpdateInfo = res;
    if (!res.hasUpdate) {
      if (statusEl) {
        statusEl.className = 'settings-control-note settings-update-status-badge is-uptodate';
        statusEl.textContent = `✓ Tu aplicación ya está en la versión más actualizada (v${res.currentVersion || currentVer}).`;
      }
      return;
    }

    const sizeTxt = res.apkSize ? ` (${formatMb(res.apkSize)})` : '';
    if (statusEl) {
      statusEl.className = 'settings-control-note settings-update-status-badge is-available';
      statusEl.textContent = `🚀 Nueva versión disponible: v${res.latestVersion}${sizeTxt}.`;
    }
    if (installBtn) {
      installBtn.hidden = false;
      installBtn.disabled = false;
      installBtn.textContent = downloadedReady ? '📦 Instalar actualización descargada' : '⬇️ Descargar e instalar';
    }
  }

  async function handleInstallUpdate() {
    const statusEl = document.getElementById('settings-update-status');
    const installBtn = document.getElementById('btn-install-app-update');
    const progressWrap = document.getElementById('settings-update-progress');
    const progressFill = document.getElementById('settings-update-progress-fill');
    const progressLabel = document.getElementById('settings-update-progress-label');
    if (!hasUpdaterPlugin() || !latestUpdateInfo || !latestUpdateInfo.apkUrl) return;

    if (downloadedReady) {
      const instRes = await ns.Native.Updater.installDownloadedUpdate();
      if (instRes && instRes.needsInstallPermission && statusEl) {
        statusEl.textContent = 'Permite "Instalar aplicaciones desconocidas" para MateTic y vuelve a pulsar Instalar.';
      }
      return;
    }

    if (installBtn) {
      installBtn.disabled = true;
      installBtn.textContent = 'Descargando…';
    }
    if (progressWrap) progressWrap.hidden = false;
    if (progressFill) progressFill.style.width = '0%';
    if (progressLabel) progressLabel.textContent = 'Descargando actualización 0%…';

    unsubUpdateProgress();
    unsubUpdateProgress = ns.Native.Updater.onDownloadProgress((ev) => {
      if (!ev) return;
      const pct = Number(ev.percent || 0);
      if (progressFill) progressFill.style.width = `${pct}%`;
      if (progressLabel) {
        progressLabel.textContent = (ev.status === 'installing' || pct >= 100)
          ? '📦 Verificando paquete y abriendo instalador…'
          : `Descargando actualización ${pct}%…`;
      }
    });

    const dlRes = await ns.Native.Updater.downloadAndInstallUpdate(latestUpdateInfo.apkUrl);
    unsubUpdateProgress();

    if (dlRes && dlRes.downloaded) downloadedReady = true;
    if (installBtn) installBtn.disabled = false;

    if (dlRes && dlRes.needsInstallPermission) {
      if (installBtn) installBtn.textContent = '📦 Instalar actualización descargada';
      if (statusEl) statusEl.textContent = 'Activa "Permitir desde esta fuente" y regresa para completar la instalación.';
      return;
    }
    if (dlRes && dlRes.installerLaunched) {
      if (installBtn) installBtn.textContent = '📦 Reabrir instalador';
      if (statusEl) statusEl.textContent = 'Instalador de Android abierto. Confirma la actualización en pantalla.';
      return;
    }
    if (installBtn) installBtn.textContent = '⬇️ Reintentar descarga';
    if (statusEl) statusEl.textContent = 'No se pudo completar la descarga de la actualización.';
  }

  function init() {
    if (typeof document === 'undefined') return;
    syncWebApkUI();
    syncNativeUpdaterUI();

    document.getElementById('btn-web-apk-download')?.addEventListener('click', () => {
      ns.Haptics?.confirm?.();
      openApkDownloadModal();
    });
    document.getElementById('btn-web-apk-dismiss')?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      ns.Haptics?.light?.();
      dismissWebFab();
    });
    document.getElementById('btn-sidebar-download-apk')?.addEventListener('click', () => {
      ns.Haptics?.confirm?.();
      openApkDownloadModal();
    });
    document.getElementById('btn-close-apk-modal')?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      closeApkDownloadModal();
    });
    document.getElementById('apk-download-modal')?.addEventListener('click', (ev) => {
      if (ev.target && ev.target.id === 'apk-download-modal') {
        closeApkDownloadModal();
      }
    });

    document.getElementById('btn-apk-github-release')?.addEventListener('click', (ev) => {
      const btn = ev.currentTarget;
      const apkUrl = btn?.getAttribute('data-apk-url') || '';
      if (!apkUrl) return;
      ns.Haptics?.confirm?.();
      const liveStatus = document.getElementById('apk-download-live-status');
      if (liveStatus) {
        liveStatus.hidden = false;
        liveStatus.textContent = '⬇️ Descarga directa de MateTic.apk iniciada aquí mismo sin cambiar de página. Revisa las descargas de tu navegador.';
      }
      const tmpLink = document.createElement('a');
      tmpLink.href = apkUrl;
      tmpLink.setAttribute('download', 'MateTic.apk');
      tmpLink.style.display = 'none';
      document.body.appendChild(tmpLink);
      tmpLink.click();
      tmpLink.remove();
    });

    document.getElementById('btn-check-app-update')?.addEventListener('click', () => {
      ns.Haptics?.light?.();
      handleCheckForUpdate();
    });
    document.getElementById('btn-install-app-update')?.addEventListener('click', () => {
      ns.Haptics?.confirm?.();
      handleInstallUpdate();
    });
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  }

  ns.AppUpdater = {
    init,
    syncWebApkUI,
    syncNativeUpdaterUI,
    openApkDownloadModal,
    closeApkDownloadModal,
    handleCheckForUpdate
  };
})(window.MatInteractiva);
