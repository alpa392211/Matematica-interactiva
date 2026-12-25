/* ==========================================================================
   MATETIC - Controlador Principal de la Aplicación
   Archivo: js/app.js
   Implementa la estructura didáctica de 9 etapas por tema, gráficas
   interactivas integradas en cada lección, ejercicios con vista previa
   matemática en vivo y retroalimentación diagnóstica, y panel de progreso.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const THEME_STORAGE_KEY = 'matematica_interactiva_tema_v1';

  const appState = {
    currentView: 'dashboard', // 'dashboard' | 'subject' | 'tool'
    activeSubjectId: 'aritmetica',
    activeTopicId: 'arit-1',
    activeTab: 'teoria',      // 'teoria' | 'ejemplos' | 'ejercicios' | 'evaluacion'
    difficultyFilter: 'todos',// 'todos' | 'basico' | 'intermedio' | 'avanzado'
    exerciseStyleFilter: 'todos', // 'todos' | 'directo' | 'aplicado'
    activeToolId: 'graficador',
    toolPresetExpr: null,
    exampleStepProgress: {},  // { [exampleKey]: visibleStepCount }
    exerciseFeedback: {},     // { [exerciseId]: { type, message, reviewTip, whyCorrect, showSolution, lastInput } }
    exerciseShowGraph: {},    // { [exerciseId]: boolean }
    exerciseShowKeyboard: {}, // { [exerciseId]: boolean }
    quizSelections: {},       // { [topicId]: { [qIdx]: optionIdx } }
    quizSubmitted: {},        // { [topicId]: boolean }
    activeMethodByTopic: {},  // { [topicId]: methodId | 'todos' }
    prepDismissedTopics: {},  // { [topicId]: boolean }
    examplesShowAllOverride: false,
    exercisesShowAllMethods: false,
    dashboardMapQuery: '',
    dashboardBlockFilter: 'todos',
    dashboardIndexMode: 'classic'
  };

  function getSystemPrefersDark() {
    return typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function getActiveTheme() {
    const explicit = document.documentElement.getAttribute('data-theme');
    if (explicit === 'dark' || explicit === 'light') return explicit;
    return getSystemPrefersDark() ? 'dark' : 'light';
  }

  function getSavedThemeMode() {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (_) {
      // Ignorar si localStorage no está disponible
    }
    return 'auto';
  }

  let themeRefreshRafId = null;

  function isElementVisibleInViewport(el) {
    if (!el || typeof el.getBoundingClientRect !== 'function') return false;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;
    const vh = (typeof window !== 'undefined' && window.innerHeight) || 0;
    const vw = (typeof window !== 'undefined' && window.innerWidth) || 0;
    return !(vh > 0 && (rect.bottom <= 0 || rect.top >= vh)) && !(vw > 0 && (rect.right <= 0 || rect.left >= vw));
  }

  function applyThemeVisualRefresh() {
    syncThemeButton(); syncThemeSegmentedControl();
    applySavedBgPresets({ skipAmbientRefresh: true });
    const redrawCanvases = () => {
      themeRefreshRafId = null;
      ns.AmbientBackground?.refreshTheme?.();
      ns.DemoAnimations?.refreshAllThemes?.();
      if (ns.GrapherTool?.drawGraph) {
        const graphCanvas = document.getElementById('math-graph-canvas') || document.getElementById('grapher-canvas');
        if (graphCanvas && isElementVisibleInViewport(graphCanvas)) ns.GrapherTool.drawGraph();
      }
      ns.LessonGraphs?.redrawAllVisible?.();
    };
    if (typeof requestAnimationFrame === 'function') {
      if (themeRefreshRafId !== null && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(themeRefreshRafId);
      themeRefreshRafId = requestAnimationFrame(redrawCanvases);
    } else redrawCanvases();
  }

  function setThemeMode(mode) {
    const normalized = mode === 'dark' || mode === 'light' ? mode : 'auto';
    const html = document.documentElement;
    html.classList.add('theme-switching');
    try {
      if (normalized === 'auto') { html.removeAttribute('data-theme'); window.localStorage.removeItem(THEME_STORAGE_KEY); }
      else { html.setAttribute('data-theme', normalized); window.localStorage.setItem(THEME_STORAGE_KEY, normalized); }
    } catch (_) {}
    applyThemeVisualRefresh();
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(() => requestAnimationFrame(() => html.classList.remove('theme-switching')));
    else html.classList.remove('theme-switching');
  }

  function syncThemeButton() {
    const btn = document.getElementById('btn-theme-toggle');
    if (!btn) return;
    const isDark = getActiveTheme() === 'dark';
    btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    btn.setAttribute('title', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    const iconEl = btn.querySelector('.theme-toggle-icon');
    const textEl = btn.querySelector('.theme-toggle-text');
    if (iconEl) iconEl.textContent = isDark ? '☀️' : '🌙';
    if (textEl) textEl.textContent = isDark ? 'Claro' : 'Oscuro';
  }

  function syncThemeSegmentedControl() {
    const activeMode = getSavedThemeMode();
    document.querySelectorAll('[data-theme-choice]').forEach(btn => {
      const choice = btn.getAttribute('data-theme-choice');
      btn.setAttribute('aria-pressed', choice === activeMode ? 'true' : 'false');
    });
  }

  function flashBgNotice(noticeEl) {
    if (!noticeEl || noticeEl.hidden) return;
    noticeEl.classList.remove('is-notice-flash');
    void noticeEl.offsetWidth;
    noticeEl.classList.add('is-notice-flash');
  }

  function applySavedBgPresets(opts = {}) {
    const prefs = (ns.Preferences && typeof ns.Preferences.getPreferences === 'function')
      ? ns.Preferences.getPreferences()
      : { lightBgPreset: 'cristal', darkBgPreset: 'cosmos' };
    const lightPreset = prefs.lightBgPreset || 'cristal';
    const darkPreset = prefs.darkBgPreset || 'cosmos';
    if (typeof document !== 'undefined') {
      const htmlEl = document.documentElement;
      if (htmlEl.getAttribute('data-bg-light') !== lightPreset) htmlEl.setAttribute('data-bg-light', lightPreset);
      if (htmlEl.getAttribute('data-bg-dark') !== darkPreset) htmlEl.setAttribute('data-bg-dark', darkPreset);

      const savedMode = getSavedThemeMode();
      const activeTheme = getActiveTheme();
      const lightLocked = savedMode === 'dark';
      const darkLocked = savedMode === 'light';

      const lightRow = document.getElementById('settings-row-bg-light');
      const darkRow = document.getElementById('settings-row-bg-dark');
      const lightNotice = document.getElementById('settings-bg-light-notice');
      const darkNotice = document.getElementById('settings-bg-dark-notice');

      document.querySelectorAll('[data-bg-light-choice]').forEach(btn => {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-bg-light-choice') === lightPreset ? 'true' : 'false');
        btn.disabled = lightLocked;
        btn.setAttribute('aria-disabled', lightLocked ? 'true' : 'false');
      });
      document.querySelectorAll('[data-bg-dark-choice]').forEach(btn => {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-bg-dark-choice') === darkPreset ? 'true' : 'false');
        btn.disabled = darkLocked;
        btn.setAttribute('aria-disabled', darkLocked ? 'true' : 'false');
      });

      if (lightRow) lightRow.classList.toggle('is-locked-bg-row', lightLocked);
      if (darkRow) darkRow.classList.toggle('is-locked-bg-row', darkLocked);

      if (lightNotice) {
        lightNotice.classList.remove('is-locked', 'is-auto-notice');
        if (lightLocked) {
          lightNotice.hidden = false;
          lightNotice.classList.add('is-locked');
          lightNotice.textContent = '🔒 Bloqueado en modo Oscuro. Cambia a Claro o Automático para editarlo.';
        } else if (savedMode === 'auto' && activeTheme === 'dark') {
          lightNotice.hidden = false;
          lightNotice.classList.add('is-auto-notice');
          lightNotice.textContent = 'ℹ️ Modo automático: solo se verá cuando el dispositivo cambie a modo claro.';
        } else {
          lightNotice.hidden = true;
          lightNotice.textContent = '';
        }
      }

      if (darkNotice) {
        darkNotice.classList.remove('is-locked', 'is-auto-notice');
        if (darkLocked) {
          darkNotice.hidden = false;
          darkNotice.classList.add('is-locked');
          darkNotice.textContent = '🔒 Bloqueado en modo Claro. Cambia a Oscuro o Automático para editarlo.';
        } else if (savedMode === 'auto' && activeTheme === 'light') {
          darkNotice.hidden = false;
          darkNotice.classList.add('is-auto-notice');
          darkNotice.textContent = 'ℹ️ Modo automático: solo se verá cuando el dispositivo cambie a modo oscuro.';
        } else {
          darkNotice.hidden = true;
          darkNotice.textContent = '';
        }
      }
    }
    if (!opts.skipAmbientRefresh && ns.AmbientBackground && typeof ns.AmbientBackground.refreshTheme === 'function') {
      ns.AmbientBackground.refreshTheme();
    }
  }

  function applySavedFont() {
    const prefs = (ns.Preferences && typeof ns.Preferences.getPreferences === 'function')
      ? ns.Preferences.getPreferences()
      : { fontFamily: 'moderna' };
    const fontId = prefs.fontFamily || 'moderna';
    if (typeof document !== 'undefined') {
      const htmlEl = document.documentElement;
      if (fontId === 'moderna') {
        if (htmlEl.hasAttribute('data-font')) htmlEl.removeAttribute('data-font');
      } else if (htmlEl.getAttribute('data-font') !== fontId) {
        htmlEl.setAttribute('data-font', fontId);
      }
      document.querySelectorAll('[data-font-choice]').forEach((btn) => {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-font-choice') === fontId ? 'true' : 'false');
      });
    }
  }

  function applySavedTheme() {
    const mode = getSavedThemeMode();
    if (mode === 'dark' || mode === 'light') {
      document.documentElement.setAttribute('data-theme', mode);
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    syncThemeButton();
    syncThemeSegmentedControl();
    applySavedBgPresets();
    applySavedFont();
  }

  function haptic(kind) {
    if (ns.Haptics && typeof ns.Haptics[kind] === 'function') {
      ns.Haptics[kind]();
    }
  }

  function syncSettingsMetadata() {
    const v = ns.Version || {};
    const appName = v.APP_NAME || 'MateTic';
    const appVersion = v.APP_VERSION || '';
    const studioName = v.STUDIO_NAME || 'ALPA Studio';
    const studioMeaning = String(v.STUDIO_MEANING || '').trim();

    const verEl = document.getElementById('settings-app-version');
    if (verEl) {
      verEl.textContent = appVersion ? `${appName} v${appVersion}` : appName;
    }

    const studioEl = document.getElementById('settings-app-studio');
    if (studioEl) {
      studioEl.textContent = studioMeaning
        ? `${studioName} — ${studioMeaning}`
        : studioName;
    }
  }

  function syncPreferenceSwitches(opts = {}) {
    const prefs = (ns.Preferences && typeof ns.Preferences.getPreferences === 'function')
      ? ns.Preferences.getPreferences()
      : { hapticsEnabled: true, ambientBgEnabled: true, showThemeButton: true, fontFamily: 'moderna' };

    const hapticsSupported = ns.Haptics && typeof ns.Haptics.isSupported === 'function'
      ? ns.Haptics.isSupported()
      : false;

    const btnHaptics = document.getElementById('btn-toggle-haptics');
    const hapticsNote = document.getElementById('haptics-support-note');
    if (btnHaptics) {
      const on = Boolean(prefs.hapticsEnabled) && hapticsSupported;
      btnHaptics.disabled = !hapticsSupported;
      btnHaptics.setAttribute('aria-checked', on ? 'true' : 'false');
      btnHaptics.classList.toggle('is-on', Boolean(prefs.hapticsEnabled) && hapticsSupported);
    }
    if (hapticsNote) {
      hapticsNote.textContent = hapticsSupported
        ? 'Retroalimentación táctil breve al interactuar'
        : 'No disponible en este dispositivo';
    }

    const btnAmbient = document.getElementById('btn-toggle-ambient');
    if (btnAmbient) {
      const on = Boolean(prefs.ambientBgEnabled);
      btnAmbient.setAttribute('aria-checked', on ? 'true' : 'false');
      btnAmbient.classList.toggle('is-on', on);
    }

    const btnShowTheme = document.getElementById('btn-toggle-show-theme-btn');
    if (btnShowTheme) {
      const showBtn = prefs.showThemeButton !== false;
      btnShowTheme.setAttribute('aria-checked', showBtn ? 'true' : 'false');
      btnShowTheme.classList.toggle('is-on', showBtn);
    }

    const headerThemeBtn = document.getElementById('btn-theme-toggle');
    if (headerThemeBtn) {
      headerThemeBtn.classList.toggle('is-hidden-by-pref', prefs.showThemeButton === false);
    }
    const noticesOn = !prefs.muteUpdateNotices;
    const btnUpd = document.getElementById('btn-toggle-update-notices');
    if (btnUpd) { btnUpd.setAttribute('aria-checked', noticesOn ? 'true' : 'false'); btnUpd.classList.toggle('is-on', noticesOn); }
    const updNote = document.getElementById('settings-update-notices-note');
    if (updNote) updNote.textContent = noticesOn ? 'Activo · Mostrar novedades automáticamente al estrenar versión' : 'Silenciado · No aparecerán avisos automáticos; puedes consultarlas arriba';
    const btnMuteWn = document.getElementById('btn-toggle-mute-whats-new');
    if (btnMuteWn) btnMuteWn.textContent = noticesOn ? '🔕 No volver a mostrar avisos' : '🔔 Volver a activar avisos de actualización';
    ns.KofiReminder?.syncSettingsUI?.();
    ns.StudyPlans?.syncSettingsUI?.();
    ns.AIAssistantUI?.syncAiSettingsUI?.();

    const btnMorning = document.getElementById('btn-toggle-morning-notif');
    const timeMorning = document.getElementById('settings-morning-time');
    const styleMorning = document.getElementById('settings-morning-style');
    const noteMorning = document.getElementById('settings-morning-status');
    const morningOn = Boolean(prefs.morningNotifEnabled);
    if (btnMorning) {
      btnMorning.setAttribute('aria-checked', morningOn ? 'true' : 'false');
      btnMorning.classList.toggle('is-on', morningOn);
    }
    if (timeMorning) timeMorning.value = prefs.morningNotifTime || '08:00';
    if (styleMorning) {
      styleMorning.value = prefs.morningNotifStyle === 'motivacion' ? 'celebre' : (prefs.morningNotifStyle === 'reto' ? 'mixto' : (prefs.morningNotifStyle || 'mixto'));
    }
    if (noteMorning) {
      const perm = ns.MorningNotifications?.getPermissionStatus ? ns.MorningNotifications.getPermissionStatus() : 'default';
      noteMorning.textContent = !morningOn
        ? 'Desactivado · Actívalo para recibir una cita célebre o frase matemática cada mañana (sin servidores externos).'
        : (perm === 'denied'
          ? `Activo en app (${prefs.morningNotifTime || '08:00'}) · Permiso del sistema bloqueado; se mostrará aviso matutino dentro de MateTic.`
          : `Activo cada mañana a las ${prefs.morningNotifTime || '08:00'} (local y desactivable en un clic).`);
    }

    const btnFloatingAi = document.getElementById('btn-toggle-floating-ai');
    const noteFloatingAi = document.getElementById('settings-floating-ai-note');
    const floatingAiOn = prefs.floatingAiButton !== false;
    if (btnFloatingAi) { btnFloatingAi.setAttribute('aria-checked', floatingAiOn ? 'true' : 'false'); btnFloatingAi.classList.toggle('is-on', floatingAiOn); }
    if (noteFloatingAi) noteFloatingAi.textContent = floatingAiOn ? 'Activo · Botón circular visible abajo a la derecha (se oculta en exámenes oficiales)' : 'Desactivado · Oculto el botón flotante; puedes abrir MateTic AI desde el menú lateral';
    syncFloatingAiFab();
    syncThemeSegmentedControl();
    applySavedBgPresets({ skipAmbientRefresh: Boolean(opts && opts.lightweight) });
    applySavedFont();
    syncSettingsMetadata();
  }

  const activeDialogStack = [];
  let whatsNewShownThisSession = false;
  let pendingAutoWhatsNew = false;
  let devOldNoticesUnlocked = false;

  function clearExpandedGraphState() {
    if (typeof document === 'undefined') return;
    document.body.classList.remove('has-expanded-graph');
    document.querySelectorAll('.is-graph-expanded').forEach((el) => {
      el.classList.remove('is-graph-expanded');
    });
  }

  function isWelcomeTourActive() {
    return Boolean(ns.WelcomeTour && typeof ns.WelcomeTour.isActive === 'function' && ns.WelcomeTour.isActive());
  }

  function scrollPageToTop() {
    if (typeof window === 'undefined' || typeof window.scrollTo !== 'function') return;
    if (isWelcomeTourActive()) {
      const htmlEl = typeof document !== 'undefined' ? document.documentElement : null;
      const prev = htmlEl ? htmlEl.style.scrollBehavior : '';
      if (htmlEl) htmlEl.style.scrollBehavior = 'auto';
      try {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      } catch (_) {
        window.scrollTo(0, 0);
      }
      if (htmlEl) {
        htmlEl.scrollTop = 0;
        if (prev) htmlEl.style.scrollBehavior = prev;
        else htmlEl.style.removeProperty('scroll-behavior');
      }
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  let floatingMenuRafPending = false;
  let lastAiFabScrollY = 0;

  function syncFloatingMenuButton() {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;
    const winScroll = window.scrollY || window.pageYOffset || 0;
    const mainContent = document.querySelector('.main-content');
    const mainScroll = mainContent ? mainContent.scrollTop : 0;
    const topHeader = document.querySelector('.top-header');
    if (topHeader) {
      topHeader.classList.toggle('is-scrolled', winScroll > 44 || mainScroll > 44);
    }
    const y = Math.max(winScroll, mainScroll);
    const delta = y - lastAiFabScrollY;
    const aiFab = document.getElementById('btn-floating-matetic-ai');
    if (aiFab && !aiFab.hidden) {
      if (y <= 80) {
        aiFab.classList.remove('is-scroll-hidden');
      } else if (delta > 10) {
        aiFab.classList.add('is-scroll-hidden');
      } else if (delta < -6) {
        aiFab.classList.remove('is-scroll-hidden');
      }
    }
    lastAiFabScrollY = y;
  }

  function scheduleSyncFloatingMenuButton() {
    if (floatingMenuRafPending) return;
    if (typeof requestAnimationFrame !== 'function') { syncFloatingMenuButton(); return; }
    floatingMenuRafPending = true;
    requestAnimationFrame(() => { floatingMenuRafPending = false; syncFloatingMenuButton(); });
  }

  function getFocusableInside(container) {
    if (!container) return [];
    return [...container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])'
    )].filter(el => !el.hasAttribute('hidden') && el.getClientRects().length > 0);
  }

  let lockedScrollY = 0;
  let overlayTouchGuardActive = false;

  function handleOverlayTouchMove(ev) {
    if (!document.documentElement.classList.contains('has-open-overlay')) return;
    if (document.body.classList.contains('has-expanded-graph')) {
      const insideExpandedGraph = ev.target && typeof ev.target.closest === 'function'
        ? ev.target.closest('.is-graph-expanded') : null;
      if (!insideExpandedGraph) ev.preventDefault();
      return;
    }
    const target = ev.target;
    if (!target || typeof target.closest !== 'function') { ev.preventDefault(); return; }
    const insideScrollable = target.closest(
      '.sheet-modal-body, .quick-modal-body, .sidebar-scroll, .calc-fn-sheet, .tv-lightbox-stage, .study-plan-window, .matetic-ia-window, math-field'
    );
    if (!insideScrollable) ev.preventDefault();
  }

  function setOverlayTouchGuard(active) {
    if (typeof document === 'undefined' || active === overlayTouchGuardActive) return;
    overlayTouchGuardActive = active;
    if (active) document.addEventListener('touchmove', handleOverlayTouchMove, { passive: false });
    else document.removeEventListener('touchmove', handleOverlayTouchMove, { passive: false });
  }

  function syncModalScrollLock() {
    if (typeof document === 'undefined') return;
    const sidebarOpen = Boolean(document.getElementById('app-sidebar')?.classList.contains('open'));
    const calcFnSheetOpen = Boolean(document.getElementById('calc-fn-mobile-sheet-backdrop'));
    const expandedGraph = Boolean(document.body.classList.contains('has-expanded-graph'));
    const tourActive = isWelcomeTourActive();
    const hasOverlay = activeDialogStack.length > 0 || sidebarOpen || calcFnSheetOpen || expandedGraph || tourActive;
    const wasLocked = document.documentElement.classList.contains('has-open-overlay');

    if (tourActive) {
      // Durante el recorrido, welcome-tour.js gestiona el bloqueo de scroll sin fijar body con offset stale
      if (wasLocked) {
        const htmlEl = document.documentElement;
        const prevScrollBehavior = htmlEl.style.scrollBehavior;
        htmlEl.style.scrollBehavior = 'auto';
        htmlEl.classList.remove('has-open-overlay');
        document.body.classList.remove('has-open-overlay');
        htmlEl.style.removeProperty('--scroll-lock-top');
        if (prevScrollBehavior) htmlEl.style.scrollBehavior = prevScrollBehavior;
        else htmlEl.style.removeProperty('scroll-behavior');
      }
      setOverlayTouchGuard(false);
      syncFloatingMenuButton();
      syncFloatingAiFab();
      return;
    }

    if (hasOverlay && !wasLocked) {
      document.documentElement.classList.add('has-open-overlay');
      document.body.classList.add('has-open-overlay');
      setOverlayTouchGuard(true);
    } else if (!hasOverlay && wasLocked) {
      document.documentElement.classList.remove('has-open-overlay');
      document.body.classList.remove('has-open-overlay');
      setOverlayTouchGuard(false);
      ns.AmbientBackground?.resumeIfNeeded?.();
    } else {
      setOverlayTouchGuard(hasOverlay);
    }
    syncFloatingMenuButton();
    syncFloatingAiFab();
  }

  const SCROLL_STRIP_SELECTOR = [
    '.topics-bar',
    '.learning-tabs',
    '.mvk-tabs-bar',
    '.calc-fn-tabs',
    '.map-filter-blocks',
    '.lesson-toc-links'
  ].join(', ');

  function syncScrollStripArrows(shell, strip) {
    if (!shell || !strip) return;
    const maxScroll = Math.max(0, strip.scrollWidth - strip.clientWidth);
    const canLeft = strip.scrollLeft > 4;
    const canRight = maxScroll > 6 && (strip.scrollLeft < maxScroll - 4);
    shell.classList.toggle('can-scroll-left', canLeft);
    shell.classList.toggle('can-scroll-right', canRight);
  }

  function enhanceHorizontalScrollStrips(root) {
    if (typeof document === 'undefined') return;
    const scope = root && typeof root.querySelectorAll === 'function' ? root : document;
    const strips = scope.querySelectorAll(SCROLL_STRIP_SELECTOR);
    strips.forEach((strip) => {
      if (!strip || !strip.parentElement) return;
      let shell = strip.parentElement;
      if (!shell.classList.contains('hscroll-shell')) {
        shell = document.createElement('div');
        shell.className = 'hscroll-shell';
        if (strip.classList.contains('learning-tabs')) {
          shell.classList.add('is-learning-tabs');
        }
        strip.parentElement.insertBefore(shell, strip);
        shell.appendChild(strip);

        const leftBtn = document.createElement('button');
        leftBtn.type = 'button';
        leftBtn.className = 'hscroll-arrow is-left';
        leftBtn.setAttribute('aria-label', 'Deslizar opciones a la izquierda');
        leftBtn.tabIndex = -1;
        leftBtn.innerHTML = '‹';

        const rightBtn = document.createElement('button');
        rightBtn.type = 'button';
        rightBtn.className = 'hscroll-arrow is-right';
        rightBtn.setAttribute('aria-label', 'Deslizar opciones a la derecha');
        rightBtn.tabIndex = -1;
        rightBtn.innerHTML = '›';

        leftBtn.addEventListener('click', () => {
          haptic('light');
          const step = Math.max(140, Math.round(strip.clientWidth * 0.65));
          if (typeof strip.scrollBy === 'function') {
            strip.scrollBy({ left: -step, behavior: 'smooth' });
          } else {
            strip.scrollLeft = Math.max(0, strip.scrollLeft - step);
          }
        });

        rightBtn.addEventListener('click', () => {
          haptic('light');
          const step = Math.max(140, Math.round(strip.clientWidth * 0.65));
          if (typeof strip.scrollBy === 'function') {
            strip.scrollBy({ left: step, behavior: 'smooth' });
          } else {
            strip.scrollLeft += step;
          }
        });

        shell.appendChild(leftBtn);
        shell.appendChild(rightBtn);

        strip.addEventListener('scroll', () => syncScrollStripArrows(shell, strip), { passive: true });
        if (typeof ResizeObserver === 'function') {
          const ro = new ResizeObserver(() => {
            if (!document.body.contains(strip)) {
              ro.disconnect();
              return;
            }
            syncScrollStripArrows(shell, strip);
          });
          ro.observe(strip);
          ro.observe(shell);
        }
      }

      syncScrollStripArrows(shell, strip);
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(() => syncScrollStripArrows(shell, strip));
      }
    });
  }

  let overlayListenersBound = false;

  function bindGlobalButtonPhysicsAndScrollGuard() {
    if (overlayListenersBound || typeof document === 'undefined') return;
    overlayListenersBound = true;

    const BTN_SELECTOR = [
      'button, [role="button"], [role="tab"], [role="switch"], summary, .btn, .nav-item, .topic-selector-btn, .learning-tab-btn, .diff-pill, .lesson-toc-btn',
      '.calc-key, .calc-fn-tab, .calc-fn-chip, .quick-tool-btn, .theme-toggle-btn, .sidebar-settings-btn, .sidebar-report-btn, .kofi-support-btn',
      '.prepmat-option-btn, .prepmat-card-btn, .prepmat-mode-tab, .settings-bg-swatch-btn, .mvk-tab-btn, .mvk-key-btn, .mvk-close-btn',
      '.keypad-chip, .solver-op-btn, .solver-example-chip, .editor-mode-btn, .editor-chip, .symbol-insert-btn, .map-topic-name, .map-topic-link-btn, .route-step-btn, .fs-nav-btn, .graph-gesture-dismiss, .hscroll-arrow'
    ].join(', ');

    let prefersReducedMotion = false;
    try {
      const rmQuery = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
      if (rmQuery) {
        prefersReducedMotion = Boolean(rmQuery.matches);
        if (typeof rmQuery.addEventListener === 'function') {
          rmQuery.addEventListener('change', (e) => { prefersReducedMotion = Boolean(e.matches); });
        }
      }
    } catch (_) {}

    const triggerSpringRebound = (el) => {
      if (!el || el.disabled || el.getAttribute('aria-disabled') === 'true' || prefersReducedMotion) return;
      if (el.id === 'btn-open-matetic-ai' || el.id === 'btn-floating-matetic-ai' || el.classList.contains('header-ai-btn') || el.classList.contains('floating-ai-fab') || el.classList.contains('hscroll-arrow')) return;
      if (el.tagName === 'MATH-FIELD' || (typeof el.closest === 'function' && el.closest('math-field'))) return;
      if (el.classList.contains('is-spring-pressed')) {
        el.classList.remove('is-spring-pressed');
        void el.offsetWidth;
      }
      el.classList.add('is-spring-pressed');
      if (el._springTimer) clearTimeout(el._springTimer);
      el._springTimer = setTimeout(() => { el.classList.remove('is-spring-pressed'); }, 410);
    };

    document.addEventListener('pointerdown', (ev) => {
      const target = ev.target;
      if (!target || target.tagName === 'MATH-FIELD' || (typeof target.closest === 'function' && target.closest('math-field'))) return;
      const btn = typeof target.closest === 'function' ? target.closest(BTN_SELECTOR) : null;
      if (btn) triggerSpringRebound(btn);
    }, { passive: true });

    document.addEventListener('click', (ev) => {
      const btn = ev.target && typeof ev.target.closest === 'function' ? ev.target.closest(BTN_SELECTOR) : null;
      if (!btn || btn.disabled || btn.getAttribute('aria-disabled') === 'true') return;
      if (ev.detail === 0) triggerSpringRebound(btn);
      if (!ns.Haptics || typeof ns.Haptics.wasRecentlyTriggered !== 'function' || !ns.Haptics.wasRecentlyTriggered(110)) {
        haptic('light');
      }
    });
  }

  function openAccessibleDialog(modalEl, options = {}) {
    if (!modalEl || activeDialogStack.some(d => d.el === modalEl)) return;
    if (modalEl.id === 'settings-modal') modalEl.querySelectorAll('.settings-section-group').forEach(d => { d.open = false; });
    const returnFocusEl = options.returnFocusEl || document.activeElement;
    modalEl.hidden = false;
    modalEl.classList.add('open');
    const entry = { el: modalEl, returnFocusEl, onClose: typeof options.onClose === 'function' ? options.onClose : null };
    activeDialogStack.push(entry);
    syncModalScrollLock();

    const focusables = getFocusableInside(modalEl);
    const firstFocus = options.initialFocusEl || focusables[0];
    if (firstFocus && typeof firstFocus.focus === 'function') {
      requestAnimationFrame(() => firstFocus.focus());
    }
  }

  function closeAccessibleDialog(modalEl) {
    if (!modalEl) return;
    const idx = activeDialogStack.findIndex(d => d.el === modalEl);
    const entry = idx >= 0 ? activeDialogStack.splice(idx, 1)[0] : null;
    modalEl.classList.remove('open');
    if (modalEl.id === 'settings-modal') modalEl.querySelectorAll('.settings-section-group').forEach(d => { d.open = false; });
    if (modalEl.id === 'quick-tool-modal') {
      document.getElementById('calc-fn-mobile-sheet-backdrop')?.remove();
    } else {
      modalEl.hidden = true;
    }
    syncModalScrollLock();
    if (entry && entry.onClose) {
      entry.onClose();
    }
    if (entry && entry.returnFocusEl && typeof entry.returnFocusEl.focus === 'function' && document.contains(entry.returnFocusEl)) {
      entry.returnFocusEl.focus();
    }
    if (activeDialogStack.length === 0) {
      ns.AmbientBackground?.resumeIfNeeded?.();
      if (pendingAutoWhatsNew && !whatsNewShownThisSession) setTimeout(() => maybeAutoShowWhatsNew(), 60);
      else ns.KofiReminder?.resumePendingToast?.(2500);
    }
  }

  function handleDialogTabTrap(ev) {
    if (ev.key !== 'Tab' || activeDialogStack.length === 0) return;
    const topDialog = activeDialogStack[activeDialogStack.length - 1];
    const focusables = getFocusableInside(topDialog.el);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (ev.shiftKey && (document.activeElement === first || !topDialog.el.contains(document.activeElement))) {
      ev.preventDefault();
      last.focus();
    } else if (!ev.shiftKey && (document.activeElement === last || !topDialog.el.contains(document.activeElement))) {
      ev.preventDefault();
      first.focus();
    }
  }

  let pendingConfirmCallback = null;
  let confirmModalEventsBound = false;

  function closeConfirmModal() {
    pendingConfirmCallback = null;
    closeAccessibleDialog(document.getElementById('app-confirm-modal'));
  }

  function openAppConfirmDialog({
    title = 'Confirmar acción',
    message = '',
    confirmText = 'Confirmar',
    cancelText = 'Cancelar',
    danger = false,
    returnFocusEl = null,
    onConfirm = null
  } = {}) {
    const confirmModal = document.getElementById('app-confirm-modal');
    if (!confirmModal) {
      if (typeof window !== 'undefined' && typeof window.confirm === 'function' && window.confirm(message)) {
        if (typeof onConfirm === 'function') onConfirm();
      }
      return;
    }
    const confirmTitleEl = document.getElementById('app-confirm-title');
    const confirmMsgEl = document.getElementById('app-confirm-message');
    const confirmOkBtn = document.getElementById('btn-app-confirm-ok');
    const confirmCancelBtn = document.getElementById('btn-app-confirm-cancel');

    if (confirmTitleEl) confirmTitleEl.textContent = title;
    if (confirmMsgEl) confirmMsgEl.textContent = message;
    if (confirmOkBtn) {
      confirmOkBtn.textContent = confirmText;
      confirmOkBtn.classList.toggle('btn-danger-solid', Boolean(danger));
      confirmOkBtn.classList.toggle('btn-primary', !danger);
    }
    if (confirmCancelBtn) confirmCancelBtn.textContent = cancelText;
    pendingConfirmCallback = typeof onConfirm === 'function' ? onConfirm : null;
    haptic('confirm');
    openAccessibleDialog(confirmModal, {
      returnFocusEl: returnFocusEl || document.activeElement,
      initialFocusEl: confirmCancelBtn || confirmOkBtn
    });
  }

  function bindConfirmModalEvents() {
    if (confirmModalEventsBound || typeof document === 'undefined') return;
    confirmModalEventsBound = true;
    const confirmModal = document.getElementById('app-confirm-modal');
    const confirmOkBtn = document.getElementById('btn-app-confirm-ok');
    const confirmCancelBtn = document.getElementById('btn-app-confirm-cancel');
    const confirmCloseBtn = document.getElementById('btn-close-confirm-modal');

    confirmCancelBtn?.addEventListener('click', () => {
      haptic('light');
      closeConfirmModal();
    });
    confirmCloseBtn?.addEventListener('click', () => {
      haptic('light');
      closeConfirmModal();
    });
    confirmModal?.addEventListener('click', (ev) => {
      if (ev.target === confirmModal) {
        haptic('light');
        closeConfirmModal();
      }
    });
    confirmOkBtn?.addEventListener('click', () => {
      const cb = pendingConfirmCallback;
      closeConfirmModal();
      if (typeof cb === 'function') cb();
    });
  }

  function refreshCurrentView() {
    invalidateProgressStatsCache();
    updateHeaderStats();
    renderSidebar();
    if (appState.currentView === 'dashboard') {
      navigateToDashboard();
    } else if (appState.currentView === 'subject') {
      openSubject(appState.activeSubjectId, appState.activeTopicId, appState.activeTab);
    } else if (appState.currentView === 'tool') {
      openTool(appState.activeToolId, appState.toolPresetExpr);
    }
  }

  function resetDeveloperSessionState() {
    devOldNoticesUnlocked = false;
    const devInput = document.getElementById('dev-code-input');
    const devFeedback = document.getElementById('settings-dev-feedback');
    const devDetails = document.getElementById('settings-dev-details');
    if (devInput) devInput.value = '';
    if (devFeedback) {
      devFeedback.textContent = '';
      devFeedback.hidden = true;
      devFeedback.classList.remove('is-success', 'is-error');
    }
    if (devDetails) devDetails.open = false;
  }

  function wipeAllAppData() {
    if (ns.Storage && typeof ns.Storage.resetAllProgress === 'function') {
      ns.Storage.resetAllProgress();
    }
    if (ns.PrepMatTool && ns.PrepMatTool.Storage && typeof ns.PrepMatTool.Storage.resetData === 'function') {
      ns.PrepMatTool.Storage.resetData();
    }
    try { window.localStorage.removeItem('mat_interactiva_editor_guide_seen_v1'); } catch (_) {}
    ns.ReportProblem?.clearAllReportStorage?.();
    if (ns.Preferences && typeof ns.Preferences.resetPreferences === 'function') {
      ns.Preferences.resetPreferences({ includeUpdateNotice: true });
    }
    setThemeMode('auto');
    if (ns.AmbientBackground && typeof ns.AmbientBackground.setEnabled === 'function') {
      ns.AmbientBackground.setEnabled(true);
    }
    resetDeveloperSessionState();
    syncPreferenceSwitches();
    refreshCurrentView();
    closeAccessibleDialog(document.getElementById('settings-modal'));
    haptic('confirm');
  }

  const NAV_TOOL_LABELS = {
    prepmat: 'PrepMat · Exámenes',
    cuaderno: 'Cuaderno Imprimible (A Lápiz)',
    formularios: 'Formularios Matemáticos',
    graficador: 'Graficador de Funciones',
    calculadora: 'Calculadora Científica',
    editor: 'Editor de Expresiones',
    solucionador: 'Resolución Guiada'
  };

  function hasActivePrepMatExam() {
    return Boolean(
      appState.currentView === 'tool' &&
      appState.activeToolId === 'prepmat' &&
      ns.PrepMatTool &&
      typeof ns.PrepMatTool.hasActiveExam === 'function' &&
      ns.PrepMatTool.hasActiveExam()
    );
  }

  function hasActiveSubjectQuiz() {
    return Boolean(
      appState.currentView === 'subject' &&
      appState.activeTab === 'evaluacion' &&
      appState.activeTopicId &&
      !appState.quizSubmitted[appState.activeTopicId]
    );
  }

  function isSameStudySection(target = {}) {
    return Boolean(
      appState.currentView === 'subject' &&
      target.view === 'subject' &&
      (!target.subjectId || target.subjectId === appState.activeSubjectId) &&
      (!target.topicId || target.topicId === appState.activeTopicId)
    );
  }

  function willTargetChangeContext(target = {}) {
    if (target.view === 'dashboard') {
      return appState.currentView !== 'dashboard';
    }
    if (target.view === 'tool') {
      if (hasActivePrepMatExam()) return true;
      return appState.currentView !== 'tool' || (target.toolId && target.toolId !== appState.activeToolId);
    }
    if (target.view === 'subject') {
      if (appState.currentView !== 'subject') return true;
      if (target.subjectId && target.subjectId !== appState.activeSubjectId) return true;
      if (target.topicId && target.topicId !== appState.activeTopicId) return true;
      if (target.tab && target.tab !== appState.activeTab) return true;
      return false;
    }
    return true;
  }

  function guardNavigation(target, onProceed, returnFocusEl = null) {
    if (typeof onProceed !== 'function') return;
    if (ns.WelcomeTour && typeof ns.WelcomeTour.isActive === 'function' && ns.WelcomeTour.isActive()) {
      onProceed();
      return;
    }
    if (!willTargetChangeContext(target) || isSameStudySection(target)) {
      onProceed();
      return;
    }

    if (hasActivePrepMatExam()) {
      openAppConfirmDialog({
        title: 'Examen en curso',
        message: 'Estás realizando un examen en PrepMat. Si cambias de menú o sección ahora, perderás el avance de la sesión actual. ¿Deseas salir del examen?',
        confirmText: 'Sí, salir y cambiar',
        cancelText: 'Seguir en el examen',
        danger: true,
        returnFocusEl,
        onConfirm: () => {
          if (ns.PrepMatTool && typeof ns.PrepMatTool.abandonActiveExam === 'function') {
            ns.PrepMatTool.abandonActiveExam();
          }
          onProceed();
        }
      });
      return;
    }

    if (hasActiveSubjectQuiz()) {
      openAppConfirmDialog({
        title: 'Evaluación en curso',
        message: 'Estás realizando la evaluación final de este tema. Si cambias de sección antes de calificar, dejarás esta evaluación sin terminar. ¿Deseas cambiar?',
        confirmText: 'Sí, cambiar',
        cancelText: 'Seguir en la evaluación',
        danger: true,
        returnFocusEl,
        onConfirm: onProceed
      });
      return;
    }

    if (appState.currentView === 'subject') {
      let destDesc = 'otra sección';
      if (target.view === 'dashboard') {
        destDesc = 'el Panel Principal';
      } else if (target.view === 'tool') {
        destDesc = NAV_TOOL_LABELS[target.toolId] || 'otra herramienta';
      } else if (target.view === 'subject') {
        destDesc = 'otro tema o materia de estudio';
      }

      const destPhrase = destDesc.startsWith('el ') ? `al ${destDesc.slice(3)}` : `a ${destDesc}`;

      openAppConfirmDialog({
        title: 'Cambiar de sección de estudio',
        message: `Estás estudiando actualmente en esta sección. ¿Seguro que deseas cambiar ${destPhrase}?`,
        confirmText: 'Sí, cambiar',
        cancelText: 'Seguir estudiando',
        danger: false,
        returnFocusEl,
        onConfirm: onProceed
      });
      return;
    }

    onProceed();
  }

  function bindSettingsEvents() {
    const settingsModal = document.getElementById('settings-modal');
    const btnOpenSettings = document.getElementById('btn-open-settings');
    const btnCloseSettings = document.getElementById('btn-close-settings');

    bindConfirmModalEvents();

    btnOpenSettings?.addEventListener('click', () => { closeMobileSidebar({ skipScrollLock: true }); syncPreferenceSwitches({ lightweight: true }); syncPwaAndOfflineUI(); haptic('confirm'); openAccessibleDialog(settingsModal, { returnFocusEl: btnOpenSettings }); });
    btnCloseSettings?.addEventListener('click', () => { haptic('confirm'); closeAccessibleDialog(settingsModal); });
    settingsModal?.addEventListener('click', (ev) => { if (ev.target === settingsModal) closeAccessibleDialog(settingsModal); });
    const btnHaptics = document.getElementById('btn-toggle-haptics');
    btnHaptics?.addEventListener('click', () => {
      if (!ns.Preferences || btnHaptics.disabled) return;
      const next = !ns.Preferences.getPreferences().hapticsEnabled;
      ns.Preferences.setPreference('hapticsEnabled', next); syncPreferenceSwitches(); if (next) haptic('confirm');
    });
    const btnSound = document.getElementById('btn-toggle-sound');
    if (btnSound && ns.Preferences) {
      const syncSound = () => { const on = ns.Preferences.getPreferences().soundEnabled !== false; btnSound.classList.toggle('is-on', on); btnSound.setAttribute('aria-checked', String(on)); };
      syncSound();
      btnSound.addEventListener('click', () => { const next = ns.Preferences.getPreferences().soundEnabled === false; ns.Preferences.setPreference('soundEnabled', next); syncSound(); if (next && ns.Sounds) ns.Sounds.play('confirm'); });
    }
    document.getElementById('btn-toggle-ambient')?.addEventListener('click', () => {
      if (!ns.Preferences) return;
      const next = !ns.Preferences.getPreferences().ambientBgEnabled;
      ns.Preferences.setPreference('ambientBgEnabled', next); syncPreferenceSwitches(); haptic('light'); ns.AmbientBackground?.setEnabled?.(next);
    });
    document.getElementById('btn-toggle-show-theme-btn')?.addEventListener('click', () => { if (!ns.Preferences) return; ns.Preferences.setPreference('showThemeButton', ns.Preferences.getPreferences().showThemeButton === false); syncPreferenceSwitches(); haptic('light'); });
    document.getElementById('btn-toggle-floating-ai')?.addEventListener('click', () => { if (!ns.Preferences) return; ns.Preferences.setPreference('floatingAiButton', ns.Preferences.getPreferences().floatingAiButton === false); syncPreferenceSwitches(); haptic('light'); });
    document.querySelectorAll('[data-theme-choice]').forEach(btn => btn.addEventListener('click', () => { haptic('light'); setThemeMode(btn.getAttribute('data-theme-choice') || 'auto'); }));

    document.querySelectorAll('[data-bg-light-choice]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        haptic('light');
        const bgId = btn.getAttribute('data-bg-light-choice') || 'cristal';
        if (ns.Preferences && typeof ns.Preferences.setPreference === 'function') {
          ns.Preferences.setPreference('lightBgPreset', bgId);
        }
        applySavedBgPresets();
        flashBgNotice(document.getElementById('settings-bg-light-notice'));
      });
    });

    document.querySelectorAll('[data-bg-dark-choice]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        haptic('light');
        const bgId = btn.getAttribute('data-bg-dark-choice') || 'cosmos';
        if (ns.Preferences && typeof ns.Preferences.setPreference === 'function') {
          ns.Preferences.setPreference('darkBgPreset', bgId);
        }
        applySavedBgPresets();
        flashBgNotice(document.getElementById('settings-bg-dark-notice'));
      });
    });

    document.querySelectorAll('[data-font-choice]').forEach(btn => {
      btn.addEventListener('click', () => {
        haptic('light');
        const fontId = btn.getAttribute('data-font-choice') || 'moderna';
        if (ns.Preferences && typeof ns.Preferences.setPreference === 'function') {
          ns.Preferences.setPreference('fontFamily', fontId);
        }
        applySavedFont();
      });
    });

    document.getElementById('btn-reset-preferences')?.addEventListener('click', (ev) => {
      openAppConfirmDialog({
        title: 'Restablecer preferencias',
        message: '¿Restablecer preferencias de interfaz (vibración, fondo animado, tema automático, tipografía moderna y botón de tema)? Tu progreso y XP permanecerán intactos.',
        confirmText: 'Sí, restablecer',
        cancelText: 'Cancelar',
        danger: false,
        returnFocusEl: ev.currentTarget,
        onConfirm: () => {
          if (ns.Preferences && typeof ns.Preferences.resetPreferences === 'function') {
            ns.Preferences.resetPreferences();
          }
          setThemeMode('auto');
          if (ns.AmbientBackground && typeof ns.AmbientBackground.setEnabled === 'function') {
            ns.AmbientBackground.setEnabled(true);
          }
          syncPreferenceSwitches();
          haptic('confirm');
        }
      });
    });

    document.getElementById('btn-open-whats-new')?.addEventListener('click', () => {
      haptic('confirm'); closeAccessibleDialog(settingsModal);
      openWhatsNewModal({ manual: true, returnFocusEl: document.getElementById('btn-open-settings') });
    });
    document.getElementById('btn-start-welcome-tour')?.addEventListener('click', () => {
      haptic('confirm'); closeAccessibleDialog(settingsModal); startWelcomeTour({ manual: true });
    });
    document.getElementById('btn-open-legal-settings')?.addEventListener('click', (ev) => {
      haptic('confirm'); closeAccessibleDialog(settingsModal);
      guardNavigation({ view: 'tool', toolId: 'legal' }, () => openTool('legal'), ev.currentTarget);
    });


    document.getElementById('btn-toggle-morning-notif')?.addEventListener('click', async () => {
      haptic('light');
      const cur = ns.MorningNotifications?.getSettings ? ns.MorningNotifications.getSettings().enabled : false;
      if (ns.MorningNotifications?.setEnabled) await ns.MorningNotifications.setEnabled(!cur);
      syncPreferenceSwitches();
      if (appState.currentView === 'dashboard') navigateToDashboard();
    });
    document.getElementById('settings-morning-time')?.addEventListener('change', (ev) => {
      if (ns.MorningNotifications?.setTime) ns.MorningNotifications.setTime(ev.target.value);
      syncPreferenceSwitches();
    });
    document.getElementById('settings-morning-style')?.addEventListener('change', (ev) => {
      if (ns.MorningNotifications?.setStyle) ns.MorningNotifications.setStyle(ev.target.value);
      syncPreferenceSwitches();
    });

    document.getElementById('btn-test-morning-notif')?.addEventListener('click', async () => {
      haptic('confirm');
      const noteMorning = document.getElementById('settings-morning-status');
      if (ns.MorningNotifications && typeof ns.MorningNotifications.sendTestNotification === 'function') {
        const res = await ns.MorningNotifications.sendTestNotification();
        if (noteMorning) {
          const preview = ns.MorningNotifications.stripLatexForSystemNotif(res.message.body);
          noteMorning.textContent = res.sentNative
            ? `✓ Notificación enviada: "${preview}"`
            : `☀️ Vista previa matutina: "${preview}" (si el navegador bloquea avisos del sistema, la verás en el Panel Principal).`;
        }
      }
    });

    const whatsNewModal = document.getElementById('whats-new-modal');
    const closeWhatsNew = () => { haptic('confirm'); closeAccessibleDialog(whatsNewModal); };
    document.getElementById('btn-close-whats-new')?.addEventListener('click', closeWhatsNew);
    document.getElementById('btn-ack-whats-new')?.addEventListener('click', closeWhatsNew);
    document.getElementById('btn-toggle-mute-whats-new')?.addEventListener('click', () => {
      if (!ns.Preferences) return;
      const muted = !ns.Preferences.getPreferences().muteUpdateNotices;
      ns.Preferences.setPreference('muteUpdateNotices', muted);
      syncPreferenceSwitches();
      if (muted) closeWhatsNew();
      else haptic('confirm');
    });
    document.getElementById('btn-toggle-update-notices')?.addEventListener('click', () => {
      if (!ns.Preferences) return;
      const muted = !ns.Preferences.getPreferences().muteUpdateNotices;
      ns.Preferences.setPreference('muteUpdateNotices', muted);
      syncPreferenceSwitches();
      haptic('light');
    });
    ns.KofiReminder?.bindSettingsToggle?.({ onPrefsChanged: syncPreferenceSwitches, haptic });
    ns.StudyPlans?.bindSettingsControls?.((ev) => { if (ev && ev.type === 'plan') { renderSidebar(); if (appState.currentView === 'dashboard') navigateToDashboard(); else if (appState.currentView === 'subject' && appState.activeSubjectId) openSubject(appState.activeSubjectId, appState.activeTopicId, appState.activeTab); } });
    whatsNewModal?.addEventListener('click', (ev) => { if (ev.target === whatsNewModal) closeWhatsNew(); });

    document.getElementById('btn-install-pwa')?.addEventListener('click', async () => {
      if (!pwaState.deferredPrompt) return;
      haptic('confirm');
      try {
        await pwaState.deferredPrompt.prompt();
        const choice = await pwaState.deferredPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          pwaState.deferredPrompt = null;
          pwaState.isInstalled = true;
        }
      } catch (_) {}
      syncPwaAndOfflineUI();
    });

    document.getElementById('btn-wipe-all-data')?.addEventListener('click', (ev) => {
      openAppConfirmDialog({
        title: 'Borrar todos los datos',
        message: 'Se eliminarán de este dispositivo tu XP, rachas, temas estudiados, ejercicios, estadísticas de PrepMat y preferencias. Esta acción no se puede deshacer.',
        confirmText: 'Sí, borrar todo',
        cancelText: 'Cancelar',
        danger: true,
        returnFocusEl: ev.currentTarget,
        onConfirm: wipeAllAppData
      });
    });

    const devCodeInput = document.getElementById('dev-code-input');
    const devFeedbackEl = document.getElementById('settings-dev-feedback');

    function showDevFeedback(msg, isSuccess) {
      if (!devFeedbackEl) return;
      devFeedbackEl.textContent = msg;
      devFeedbackEl.hidden = false;
      devFeedbackEl.classList.toggle('is-success', Boolean(isSuccess));
      devFeedbackEl.classList.toggle('is-error', !isSuccess);
    }

    function applyDeveloperCode() {
      const code = String(devCodeInput ? devCodeInput.value : '').trim();
      if (!code) {
        showDevFeedback('Ingresa un código numérico.', false);
        haptic('incorrect');
        return;
      }

      if (code === '06092109') {
        devOldNoticesUnlocked = true;
        if (devCodeInput) devCodeInput.value = '';
        showDevFeedback('Código aceptado: se desbloquearon todos los avisos de actualizaciones anteriores para esta sesión.', true);
        haptic('achievement');
        return;
      }

      if (code === '23410908') {
        let boosted = { xp: 0, streakDays: 1, globalPercentage: 0 };
        if (ns.Storage && typeof ns.Storage.applyDeveloperBoost === 'function') {
          boosted = ns.Storage.applyDeveloperBoost(ns.Curriculum || []);
        }
        if (ns.PrepMatTool && ns.PrepMatTool.Storage && typeof ns.PrepMatTool.Storage.applyDeveloperBoost === 'function') {
          ns.PrepMatTool.Storage.applyDeveloperBoost(boosted.streakDays);
        }
        if (devCodeInput) devCodeInput.value = '';
        refreshCurrentView();
        showDevFeedback(
          `Código aceptado: XP a ${boosted.xp} XP, racha a ${boosted.streakDays} días y dominio a ${boosted.globalPercentage}%.`,
          true
        );
        haptic('achievement');
        return;
      }

      if (code === '77192026') {
        ns.Preferences?.setPreference?.('aiFreeModeUnlocked', true);
        ns.AIAssistantUI?.syncAiSettingsUI?.();
        if (devCodeInput) devCodeInput.value = '';
        showDevFeedback('Código aceptado: Modo IA Libre desbloqueado. Puedes volver a bloquearlo abajo.', true);
        haptic('achievement');
        return;
      }

      showDevFeedback('Código no válido.', false);
      haptic('incorrect');
    }

    document.getElementById('btn-apply-dev-code')?.addEventListener('click', applyDeveloperCode);
    devCodeInput?.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        applyDeveloperCode();
      }
    });

    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('pagehide', () => {
        devOldNoticesUnlocked = false;
      });
    }
  }

  const pwaState = {
    deferredPrompt: null,
    swStatus: 'preparing', // 'preparing' | 'ready' | 'unsupported'
    isInstalled: false
  };

  function isStandaloneApp() {
    try {
      return (typeof window.matchMedia === 'function' && window.matchMedia('(display-mode: standalone)').matches) ||
        window.navigator?.standalone === true;
    } catch (_) {
      return false;
    }
  }

  function isIosSafariDevice() {
    try {
      const ua = window.navigator?.userAgent || '';
      return /iphone|ipad|ipod/i.test(ua) && !window.MSStream;
    } catch (_) {
      return false;
    }
  }

  function isNativePackagedWebView() {
    try {
      const proto = String(window.location?.protocol || '').toLowerCase();
      return proto === 'capacitor:' || proto === 'ionic:' || proto === 'file:' || Boolean(window.Capacitor?.isNativePlatform?.()) || Boolean(window.cordova);
    } catch (_) { return false; }
  }

  function isSecureSwOrigin() {
    try {
      if (isNativePackagedWebView()) return false;
      return Boolean(window.isSecureContext || window.location?.hostname === 'localhost' || window.location?.hostname === '127.0.0.1');
    } catch (_) { return false; }
  }

  function isInstalledAppContext() { return Boolean(pwaState.isInstalled || isStandaloneApp() || isNativePackagedWebView()); }

  function syncFloatingAiFab() {
    if (typeof document === 'undefined') return;
    const fab = document.getElementById('btn-floating-matetic-ai');
    if (!fab) return;
    const prefs = ns.Preferences?.getPreferences ? ns.Preferences.getPreferences() : { floatingAiButton: true };
    const inAiStudio = appState.currentView === 'tool' && appState.activeToolId === 'matetic-ai';
    document.body?.classList?.toggle('is-ai-studio-view', inAiStudio);
    const hasOverlay = activeDialogStack.length > 0 || Boolean(document.getElementById('app-sidebar')?.classList.contains('open')) || Boolean(document.body.classList.contains('has-expanded-graph')) || Boolean(document.body.classList.contains('exam-lockdown-active')) || Boolean(document.getElementById('matetic-ai-assistant-modal')) || isWelcomeTourActive() || hasActivePrepMatExam() || inAiStudio;
    const shouldShow = prefs.floatingAiButton !== false && !hasOverlay;
    fab.hidden = !shouldShow;
    fab.setAttribute('aria-hidden', shouldShow ? 'false' : 'true');
    if (!shouldShow) fab.classList.remove('is-scroll-hidden');
  }

  function syncPwaAndOfflineUI() {
    const statusEl = document.getElementById('settings-offline-status');
    const badgeEl = document.getElementById('settings-offline-badge');
    const installRow = document.getElementById('settings-install-row');
    const installNote = document.getElementById('settings-install-note');
    const installBtn = document.getElementById('btn-install-pwa');

    if (statusEl) {
      if (pwaState.swStatus === 'ready') {
        statusEl.textContent = 'Disponible sin conexión';
      } else if (pwaState.swStatus === 'unsupported') {
        statusEl.textContent = 'No disponible en este navegador';
      } else {
        statusEl.textContent = 'Preparando uso sin conexión…';
      }
    }
    if (badgeEl) {
      badgeEl.classList.toggle('is-offline-ready', pwaState.swStatus === 'ready');
      badgeEl.textContent = pwaState.swStatus === 'ready'
        ? 'Listo'
        : pwaState.swStatus === 'unsupported' ? 'N/D' : 'Cargando';
    }

    if (!installRow || !installBtn) return;
    const standalone = pwaState.isInstalled || isStandaloneApp();
    if (standalone) {
      installRow.hidden = false;
      installBtn.hidden = false;
      installBtn.disabled = true;
      installBtn.textContent = '✓ Aplicación instalada';
      if (installNote) installNote.textContent = 'Ejecutándose en modo aplicación independiente';
    } else if (pwaState.deferredPrompt) {
      installRow.hidden = false;
      installBtn.hidden = false;
      installBtn.disabled = false;
      installBtn.textContent = '📲 Instalar aplicación';
      if (installNote) installNote.textContent = 'Acceso directo e inicio rápido sin internet';
    } else if (isIosSafariDevice()) {
      installRow.hidden = false;
      installBtn.hidden = true;
      if (installNote) installNote.textContent = 'En iOS/Safari: pulsa Compartir > Añadir a pantalla de inicio';
    } else {
      installRow.hidden = true;
    }
    syncFloatingAiFab();
  }

  function initPwaSupport() {
    const nativeBundled = isNativePackagedWebView();
    pwaState.isInstalled = nativeBundled || isStandaloneApp();

    if (nativeBundled) {
      pwaState.swStatus = 'ready';
      syncPwaAndOfflineUI();
      return;
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('beforeinstallprompt', (ev) => {
        ev.preventDefault();
        pwaState.deferredPrompt = ev;
        syncPwaAndOfflineUI();
      });
      window.addEventListener('appinstalled', () => {
        pwaState.deferredPrompt = null;
        pwaState.isInstalled = true;
        syncPwaAndOfflineUI();
      });
    }

    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator) || !isSecureSwOrigin()) {
      pwaState.swStatus = 'unsupported';
      syncPwaAndOfflineUI();
      syncFloatingAiFab();
      return;
    }

    const updateFromRegistration = (reg) => {
      if (navigator.serviceWorker.controller || (reg && reg.active && reg.active.state === 'activated')) {
        pwaState.swStatus = 'ready';
        syncPwaAndOfflineUI();
        return;
      }
      const tracked = reg && (reg.installing || reg.waiting);
      if (tracked) {
        tracked.addEventListener('statechange', () => {
          if (tracked.state === 'activated' || navigator.serviceWorker.controller) {
            pwaState.swStatus = 'ready';
            syncPwaAndOfflineUI();
          }
        });
      }
    };

    try {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        pwaState.swStatus = 'ready';
        syncPwaAndOfflineUI();
      });
      navigator.serviceWorker.register('./sw.js', { scope: './' })
        .then((reg) => {
          updateFromRegistration(reg);
          return navigator.serviceWorker.ready.then(() => {
            pwaState.swStatus = 'ready';
            syncPwaAndOfflineUI();
          });
        })
        .catch(() => {
          pwaState.swStatus = 'unsupported';
          syncPwaAndOfflineUI();
        });
    } catch (_) {
      pwaState.swStatus = 'unsupported';
      syncPwaAndOfflineUI();
    }

    syncPwaAndOfflineUI();
  }

  function escapeSimpleHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function classifyWhatsNewItem(itemText, itemIdx = 0) {
    const raw = String(itemText || '').trim();
    const rules = [
      [/reportar|reporte|error|fallo|bug/i, '🐞'],
      [/silenciar|bloquear|no volver|aviso|anuncio/i, '🔕'],
      [/sonido|audio|timbre|tic|tono/i, '🔊'],
      [/privacidad|legal|seguridad|antispam/i, '🛡️'],
      [/sin conexi[oó]n|offline|pwa|instalable|katex|mathlive/i, '📡'],
      [/dise[nñ]o|bot[oó]n|men[uú]|visual|animaci[oó]n|liquid glass|tema|estil/i, '🎨'],
      [/resoluci[oó]n guiada|tutor|paso a paso/i, '🧭'],
      [/ajustes|preferencias|vibraci[oó]n|h[aá]ptic/i, '⚙️'],
      [/calculadora|grados|tokens|cat[aá]logo/i, '🧮'],
      [/gr[aá]fica|gestos|pantalla completa|precisi[oó]n/i, '📈'],
      [/teorema|c[aá]lculo|curr[ií]culo|ejemplos|m[oó]dulos|f[oó]rmula/i, '📐']
    ];
    const fallbacks = ['🚀', '⚡', '🌟', '🎯', '💡', '🧩', '🎉'];
    const match = rules.find(([re]) => re.test(raw));
    const icon = match ? match[1] : fallbacks[itemIdx % fallbacks.length];
    return { icon };
  }

  function renderWhatsNewNotesHtml(notes, isManual, isFirstInstall) {
    const v = ns.Version || {};
    const appName = v.APP_NAME || 'MateTic';
    const currentVer = (notes[0] && notes[0].version) || v.APP_VERSION || '';
    const heroIcon = isFirstInstall ? '🎉' : (isManual ? '🚀' : '✨');
    const heroKicker = isFirstInstall ? 'Bienvenida' : (isManual ? `Versión ${currentVer}` : `Nueva versión ${currentVer}`);
    const introText = isManual
      ? `Estas son las mejoras más recientes de ${appName}:`
      : isFirstInstall
        ? `¡Bienvenido a ${appName}! Explora lo más reciente:`
        : `¡Estrenas actualización en ${appName}! Mira lo nuevo:`;

    const renderItem = (item, itemIdx) => {
      const parsed = classifyWhatsNewItem(item, itemIdx);
      const text = String(item || '').trim();
      return `
        <li class="whats-new-item-card" data-item-index="${itemIdx}" data-accent="${itemIdx % 6}">
          <span class="whats-new-item-icon" aria-hidden="true">${parsed.icon}</span>
          <span class="whats-new-item-text">${escapeSimpleHtml(text)}</span>
        </li>
      `;
    };

    return `
      <div class="whats-new-hero">
        <span class="whats-new-hero-badge" aria-hidden="true">${heroIcon}</span>
        <div class="whats-new-hero-copy">
          <span class="whats-new-hero-kicker">${escapeSimpleHtml(heroKicker)}</span>
          <p class="whats-new-intro">${introText}</p>
        </div>
      </div>
      <div class="whats-new-release-list">
        ${notes.map((entry, idx) => {
          const items = Array.isArray(entry.items) ? entry.items : [];
          const primaryItems = items.slice(0, 4);
          const extraItems = items.slice(4);
          return `
            <article class="whats-new-release-card ${idx === 0 ? 'is-current' : ''}">
              <div class="whats-new-release-head">
                <span class="whats-new-ver-badge">Versión ${entry.version}</span>
                ${entry.date ? `<span class="whats-new-date">${entry.date}</span>` : ''}
              </div>
              <ul class="whats-new-items whats-new-items-grid">
                ${primaryItems.map((item, itemIdx) => renderItem(item, itemIdx)).join('')}
              </ul>
              ${extraItems.length ? `
                <details class="whats-new-more-details">
                  <summary>Ver ${extraItems.length} mejoras más</summary>
                  <ul class="whats-new-items whats-new-items-grid whats-new-items-more">
                    ${extraItems.map((item, itemIdx) => renderItem(item, itemIdx + 4)).join('')}
                  </ul>
                </details>
              ` : ''}
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  function openWhatsNewModal({ manual = false, returnFocusEl = null, notesOverride = null, hasMore = false, isFirstInstall = false } = {}) {
    const whatsNewModal = document.getElementById('whats-new-modal');
    const titleEl = document.getElementById('whats-new-title');
    const bodyEl = document.getElementById('whats-new-body');
    const ackBtn = document.getElementById('btn-ack-whats-new');
    if (!whatsNewModal || !bodyEl) return;

    const v = ns.Version || {};
    const appName = v.APP_NAME || 'MateTic';
    const currentVer = v.APP_VERSION || '';
    const allNotes = Array.isArray(v.RELEASE_NOTES) ? v.RELEASE_NOTES : [];
    const notesToShow = devOldNoticesUnlocked
      ? allNotes
      : (allNotes.length ? [allNotes[0]] : (notesOverride ? notesOverride.slice(0, 1) : []));

    if (titleEl) {
      titleEl.textContent = manual ? `🚀 Novedades de ${appName}` : `🎉 ¡${appName} se actualizó!`;
    }

    bodyEl.innerHTML = renderWhatsNewNotesHtml(notesToShow, manual, isFirstInstall);
    syncPreferenceSwitches();
    if (bodyEl && typeof bodyEl.scrollTo === 'function') bodyEl.scrollTop = 0;

    haptic('confirm');
    openAccessibleDialog(whatsNewModal, {
      returnFocusEl: returnFocusEl || document.activeElement,
      initialFocusEl: ackBtn,
      onClose: () => {
        whatsNewShownThisSession = true;
        pendingAutoWhatsNew = false;
        if (currentVer && ns.Preferences && typeof ns.Preferences.setPreference === 'function') {
          try { ns.Preferences.setPreference('lastSeenVersion', currentVer); } catch (_) {}
        }
      }
    });
  }

  function maybeAutoShowWhatsNew() {
    const v = ns.Version;
    if (!v || typeof v.resolveUpdateNoticeState !== 'function') return false;
    const prefs = (ns.Preferences && typeof ns.Preferences.getPreferences === 'function')
      ? ns.Preferences.getPreferences()
      : { lastSeenVersion: '', muteUpdateNotices: false };
    if (prefs.muteUpdateNotices) { pendingAutoWhatsNew = false; return false; }

    const notice = v.resolveUpdateNoticeState({
      currentVersion: v.APP_VERSION,
      lastSeenVersion: prefs.lastSeenVersion,
      releaseNotes: v.RELEASE_NOTES,
      maxNotes: 3,
      alreadyShownInSession: whatsNewShownThisSession,
      muteUpdateNotices: prefs.muteUpdateNotices
    });
    if (!notice.shouldShow) return false;

    if (activeDialogStack.length > 0) {
      pendingAutoWhatsNew = true;
      return false;
    }

    whatsNewShownThisSession = true;
    openWhatsNewModal({
      manual: false,
      notesOverride: notice.notes,
      hasMore: notice.hasMore,
      isFirstInstall: notice.isFirstInstall
    });
    return true;
  }

  function toggleTheme() {
    haptic('light');
    const nextTheme = getActiveTheme() === 'dark' ? 'light' : 'dark';
    setThemeMode(nextTheme);
  }

  function getAppName() {
    return (ns.Version && ns.Version.APP_NAME) || 'MateTic';
  }

  function getAppTagline() {
    return (ns.Version && ns.Version.APP_TAGLINE) || 'Matemáticas Interactivas';
  }

  function syncAppBrand() {
    const appName = getAppName();
    const appTagline = getAppTagline();
    if (typeof document === 'undefined') return;
    document.title = `${appName} | ${appTagline}`;
    const brandTitleEl = document.querySelector('.sidebar-brand .brand-title');
    if (brandTitleEl) brandTitleEl.textContent = appName;
    const brandSubtitleEl = document.querySelector('.sidebar-brand .brand-subtitle');
    if (brandSubtitleEl) brandSubtitleEl.textContent = appTagline;
    syncSettingsMetadata();
  }

  function openSettingsForTour() {
    const settingsModal = document.getElementById('settings-modal');
    if (!settingsModal) return;
    closeMobileSidebar();
    syncPreferenceSwitches();
    syncPwaAndOfflineUI();
    openAccessibleDialog(settingsModal);
  }

  function closeSettingsForTour() {
    const settingsModal = document.getElementById('settings-modal');
    if (!settingsModal || settingsModal.hidden) return;
    closeAccessibleDialog(settingsModal);
  }

  function startWelcomeTour(options = {}) {
    if (!ns.WelcomeTour || typeof ns.WelcomeTour.start !== 'function') return false;
    closeMobileSidebar();
    return ns.WelcomeTour.start({
      autoPlay: Boolean(options.autoPlay),
      onComplete: (meta) => {
        if (options.isFirstVisit) {
          const v = ns.Version;
          const prefs = (ns.Preferences && typeof ns.Preferences.getPreferences === 'function')
            ? ns.Preferences.getPreferences()
            : { lastSeenVersion: '' };
          if (v && v.APP_VERSION && !prefs.lastSeenVersion && ns.Preferences && typeof ns.Preferences.setPreference === 'function') {
            try {
              ns.Preferences.setPreference('lastSeenVersion', v.APP_VERSION);
              whatsNewShownThisSession = true;
            } catch (_) {}
          }
        }
        if (typeof options.onComplete === 'function') options.onComplete(meta);
        const onPlanClose = () => {
          if (!ns.DiagnosticRoute?.maybeShowFirstLaunchModal?.({ onStart: () => openTool('diagnostico'), onSkip: () => ns.KofiReminder?.resumePendingToast?.(2500) })) {
            ns.KofiReminder?.resumePendingToast?.(2500);
          }
        };
        if (!ns.StudyPlans?.maybeShowFirstLaunchModal?.({ onSelect: () => { renderSidebar(); if (appState.currentView === 'dashboard') navigateToDashboard(); }, onClose: onPlanClose })) {
          onPlanClose();
        }
      }
    });
  }

  function init() {
    syncAppBrand();
    applySavedTheme();
    syncPreferenceSwitches();
    bindSettingsEvents();
    document.getElementById('btn-sidebar-matetic-ia')?.addEventListener('click', (ev) => {
      haptic('confirm');
      guardNavigation({ view: 'tool', toolId: 'matetic-ai' }, () => { openTool('matetic-ai'); closeMobileSidebar(); }, ev.currentTarget);
    });
    ns.ReportProblem?.initUI?.({ openDialog: openAccessibleDialog, closeDialog: closeAccessibleDialog, closeSidebar: closeMobileSidebar, haptic, getCurrentView: () => (appState && appState.currentView) || '' });
    bindGlobalButtonPhysicsAndScrollGuard();
    initPwaSupport();
    let ambientInitDone = false;
    const startAmbientBg = () => {
      if (ambientInitDone) return;
      ambientInitDone = true;
      const runAmbient = () => {
        try { ns.AmbientBackground?.init?.(); } catch (_) {}
      };
      if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(runAmbient, { timeout: 600 });
      else runAmbient();
    };
    if (!document.getElementById('app-splash')) startAmbientBg();
    else { window.addEventListener('matetic:splash-done', startAmbientBg, { once: true }); setTimeout(startAmbientBg, 1350); }
    ns.refreshGlobalHeaderStats = () => { invalidateProgressStatsCache(); renderSidebar(); updateHeaderStats(); };
    if (ns.MorningNotifications?.initMorningScheduler) ns.MorningNotifications.initMorningScheduler(() => { if (appState.currentView === 'dashboard') navigateToDashboard(); });
    bindGlobalHeaderEvents();
    ns.Views?.Components?.initCollapsibleViewportUX?.();
    navigateToDashboard();
    const prefs = ns.Preferences?.getPreferences?.() || { welcomeTourCompleted: true };
    if (!prefs.welcomeTourCompleted && typeof ns.WelcomeTour?.start === 'function') startWelcomeTour({ isFirstVisit: true });
    else {
      maybeAutoShowWhatsNew();
      if (activeDialogStack.length === 0) {
        const showedPlan = ns.StudyPlans?.maybeShowFirstLaunchModal?.({ onSelect: () => { renderSidebar(); if (appState.currentView === 'dashboard') navigateToDashboard(); }, onClose: () => ns.DiagnosticRoute?.maybeShowFirstLaunchModal?.({ onStart: () => openTool('diagnostico') }) });
        if (!showedPlan) ns.DiagnosticRoute?.maybeShowFirstLaunchModal?.({ onStart: () => openTool('diagnostico') });
      }
    }
    ns.KofiReminder?.scheduleToast?.({
      delayMs: 4500,
      canShow: () => !isWelcomeTourActive() && activeDialogStack.length === 0 && !hasActivePrepMatExam() && !hasActiveSubjectQuiz() && !document.body.classList.contains('has-expanded-graph') && !document.getElementById('study-plan-modal') && !document.getElementById('app-splash') && !document.body.classList.contains('exam-lockdown-active') && !document.body.classList.contains('has-open-overlay') && !document.querySelector('.ai-assistant-composer:focus-within, #app-sidebar.is-open, #app-sidebar.open'),
      onPrefsChanged: syncPreferenceSwitches, haptic
    });
    const warmCachesInIdle = () => { try { ns.SmartSearch?.buildIndex?.(); } catch (_) {} try { ns.AIDomainGuard?.buildMathVocabulary?.(); } catch (_) {} };
    if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(warmCachesInIdle, { timeout: 1500 });
    else setTimeout(warmCachesInIdle, 700);
  }

  /* Menú Lateral y Cabecera Superior */
  let progressStatsCache = null, progressStatsCacheClearScheduled = false;
  function invalidateProgressStatsCache() { progressStatsCache = null; }
  function scheduleProgressStatsCacheClear() {
    if (progressStatsCacheClearScheduled) return;
    progressStatsCacheClearScheduled = true;
    const clear = () => { progressStatsCacheClearScheduled = false; progressStatsCache = null; };
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(clear);
    else if (typeof setTimeout === 'function') setTimeout(clear, 0);
    else clear();
  }
  function getCachedProgressStats(curriculum) {
    const list = Array.isArray(curriculum) ? curriculum : [], key = list.map((s) => s.id).join(',');
    if (progressStatsCache?.has(key)) return progressStatsCache.get(key);
    const stats = ns.Storage.computeProgressStats(list);
    if (!progressStatsCache) progressStatsCache = new Map();
    progressStatsCache.set(key, stats); scheduleProgressStatsCacheClear();
    return stats;
  }

  function renderSidebar() {
    const curriculum = ns.StudyPlans?.filterSubjects ? ns.StudyPlans.filterSubjects(ns.Curriculum || []) : (ns.Curriculum || []);
    const stats = getCachedProgressStats(curriculum);
    const navContainer = document.getElementById('sidebar-nav-container');
    document.getElementById('btn-sidebar-matetic-ia')?.classList.toggle('is-active', appState.currentView === 'tool' && appState.activeToolId === 'matetic-ai');
    if (!navContainer) return;

    const visualToolsList = [
      { id: 'cuaderno', name: 'Cuaderno imprimible (a lápiz)', icon: '🖨️' },
      { id: 'formularios', name: 'Formularios matemáticos', icon: '📄' },
      { id: 'graficador', name: 'Graficador de funciones', icon: '📈' },
      { id: 'editor', name: 'Editor de expresiones', icon: '∑' }
    ];
    const calcToolsList = [
      { id: 'calculadora', name: 'Calculadora científica', icon: '🧮' },
      { id: 'solucionador', name: 'Resolución guiada', icon: '🧭' },
      { id: 'estadisticas', name: 'Estadísticas y actividad', icon: '📈' }
    ];

    const renderToolNavBtn = (t) => {
      const isActive = appState.currentView === 'tool' && appState.activeToolId === t.id;
      const iconHtml = ns.ToolArtwork ? ns.ToolArtwork.getMiniIcon(t.id) : t.icon;
      return `
        <li>
          <button class="nav-item ${isActive ? 'active' : ''}" data-nav-tool="${t.id}">
            <span class="nav-icon has-artwork" aria-hidden="true">${iconHtml}</span>
            <span class="nav-label">${t.name}</span>
          </button>
        </li>
      `;
    };

    const isPrepMatActive = appState.currentView === 'tool' && appState.activeToolId === 'prepmat';

    const idxHelper = ns.CurriculumIndex;
    const sidebarSubjectGroups = [
      { id: 'fundamentos', label: 'Fundamentos' },
      { id: 'precalculo', label: 'Geometría, Cónicas y Pre-Cálculo' },
      { id: 'calculo', label: 'Cálculo Diferencial e Integral' },
      { id: 'complementos', label: 'Álgebra Lineal y Probabilidad' }
    ];

    const renderSubjectItem = (subj) => {
      const subjStat = stats.bySubject[subj.id] || { percentage: 0 };
      const isActive = appState.currentView === 'subject' && appState.activeSubjectId === subj.id;
      const subjIconHtml = ns.ToolArtwork && ns.ToolArtwork.getSubjectMiniIcon
        ? ns.ToolArtwork.getSubjectMiniIcon(subj.id)
        : subj.symbol;
      return `
        <li>
          <button class="nav-item ${isActive ? 'active' : ''}" data-nav-subject="${subj.id}">
            <span class="nav-icon has-artwork" aria-hidden="true">${subjIconHtml}</span>
            <span class="nav-label">${subj.name}</span>
            <span class="nav-badge ${subjStat.percentage === 100 ? 'completed' : ''}">${subjStat.percentage}%</span>
          </button>
        </li>
      `;
    };

    const groupedSubjectsHtml = sidebarSubjectGroups.map((grp) => {
      const items = curriculum.filter((s) => {
        const meta = idxHelper ? idxHelper.getSubjectMeta(s.id) : null;
        return (meta ? meta.blockId : 'calculo') === grp.id;
      });
      if (!items.length) return '';
      const hasActive = appState.currentView === 'subject' && items.some((s) => s.id === appState.activeSubjectId);
      return `
        <details class="nav-group-details" ${hasActive || grp.id === 'fundamentos' ? 'open' : ''}>
          <summary class="nav-subsection-label nav-subsection-toggle">${grp.label}<span class="nav-group-chevron" aria-hidden="true">▾</span></summary>
          <ul class="nav-list">
            ${items.map(renderSubjectItem).join('')}
          </ul>
        </details>
      `;
    }).join('');

    const topHost = document.getElementById('sidebar-nav-top'), restHost = document.getElementById('sidebar-nav-rest');
    const topHtml = `<div><div class="nav-section-title">Inicio</div><ul class="nav-list">
      <li><button class="nav-item ${appState.currentView === 'dashboard' ? 'active' : ''}" data-nav-dashboard="true"><span class="nav-icon has-artwork" aria-hidden="true">${ns.ToolArtwork ? ns.ToolArtwork.getMiniIcon('dashboard') : '📊'}</span><span class="nav-label">Panel Principal</span></button></li>
      <li><button class="nav-item nav-item-daily ${appState.currentView === 'tool' && appState.activeToolId === 'practica-diaria' ? 'active' : ''}" data-nav-tool="practica-diaria"><span class="nav-icon has-artwork" aria-hidden="true">${ns.ToolArtwork ? ns.ToolArtwork.getMiniIcon('practica-diaria') : '⚡'}</span><span class="nav-label">Práctica Diaria Rápida</span><span class="nav-badge nav-badge-daily">${stats.xpToday || 0}/${stats.dailyGoalXp || 60}</span></button></li>
      <li><button class="nav-item ${appState.currentView === 'tool' && appState.activeToolId === 'diagnostico' ? 'active' : ''}" data-nav-tool="diagnostico"><span class="nav-icon has-artwork" aria-hidden="true">${ns.ToolArtwork ? ns.ToolArtwork.getMiniIcon('diagnostico') : '🧭'}</span><span class="nav-label">Mi Ruta y Diagnóstico</span><span class="nav-badge">${ns.DiagnosticRoute?.getSavedResult?.() ? 'Lista' : 'Opcional'}</span></button></li>
    </ul></div>`;
    const restHtml = `<div><div class="nav-section-title">Materias (${curriculum.length} Módulos · ${stats.totalTopics} Temas)</div>${groupedSubjectsHtml}</div>
      <div class="nav-tools-section"><div class="nav-section-title">Herramientas Interactivas</div>
        <div class="nav-prepmat-featured-wrap"><button class="nav-item nav-item-prepmat ${isPrepMatActive ? 'active' : ''}" data-nav-tool="prepmat"><span class="nav-icon has-artwork" aria-hidden="true">${ns.ToolArtwork ? ns.ToolArtwork.getMiniIcon('prepmat') : '🎓'}</span><span class="nav-label">PrepMat · Exámenes</span><span class="nav-badge nav-badge-prepmat">PRO</span></button></div>
        <div class="nav-subsection-label">Impresión, Gráficas y Referencia</div><ul class="nav-list">${visualToolsList.map(renderToolNavBtn).join('')}</ul>
        <div class="nav-subsection-label">Cálculo y Resolución</div><ul class="nav-list">${calcToolsList.map(renderToolNavBtn).join('')}</ul></div>`;
    if (topHost && restHost) { topHost.innerHTML = topHtml; restHost.innerHTML = restHtml; } else { navContainer.innerHTML = topHtml + restHtml; }

    const pctText = document.getElementById('sidebar-global-pct');
    const pctFill = document.getElementById('sidebar-global-fill');
    if (pctText) pctText.textContent = `${stats.globalPercentage}%`;
    if (pctFill) pctFill.style.width = `${stats.globalPercentage}%`;

    navContainer.querySelector('[data-nav-dashboard]')?.addEventListener('click', (ev) => {
      closeMobileSidebar();
      guardNavigation({ view: 'dashboard' }, () => navigateToDashboard(), ev.currentTarget);
    });

    navContainer.querySelectorAll('[data-nav-subject]').forEach(btn => {
      btn.addEventListener('click', (ev) => {
        const subjId = btn.getAttribute('data-nav-subject');
        const subjObj = curriculum.find(s => s.id === subjId);
        const firstTopicId = subjObj && subjObj.topics[0] ? subjObj.topics[0].id : null;
        closeMobileSidebar();
        guardNavigation(
          { view: 'subject', subjectId: subjId, topicId: firstTopicId, tab: 'teoria' },
          () => openSubject(subjId),
          ev.currentTarget
        );
      });
    });

    navContainer.querySelectorAll('[data-nav-tool]').forEach(btn => {
      btn.addEventListener('click', (ev) => {
        const toolId = btn.getAttribute('data-nav-tool');
        closeMobileSidebar();
        guardNavigation({ view: 'tool', toolId }, () => openTool(toolId), ev.currentTarget);
      });
    });
  }

  function updateHeaderStats() {
    const stats = getCachedProgressStats(ns.Curriculum || []);
    const xpEl = document.getElementById('header-xp-pill');
    const streakEl = document.getElementById('header-streak-pill');
    const lvl = stats.levelInfo ? stats.levelInfo.level : 1;
    if (xpEl) {
      xpEl.innerHTML = `${stats.rank.badge} Nv.${lvl} · ${stats.xp} XP`;
      xpEl.setAttribute('title', `${stats.rank.title} · Hoy: ${stats.xpToday || 0}/${stats.dailyGoalXp || 60} XP`);
    }
    if (streakEl) {
      const shieldPart = (stats.streakFreezes || 0) > 0 ? ` · 🛡️${stats.streakFreezes}` : '';
      streakEl.innerHTML = `🔥 ${stats.streakDays} ${stats.streakDays === 1 ? 'día' : 'días'}${shieldPart}`;
    }
  }

  const navHistory = ns.Views?.Components?.createNavHistory ? ns.Views.Components.createNavHistory(15) : (() => { const s = []; return { size: () => s.length, push: (c, n) => { if (c.view !== n.view || c.subjectId !== (n.subjectId || null) || c.topicId !== (n.topicId || null) || c.toolId !== (n.toolId || null)) { s.push(c); if (s.length > 15) s.shift(); } }, pop: () => s.pop() || null }; })();
  function pushNavHistory(nextTarget) {
    navHistory.push({ view: appState.currentView || 'dashboard', subjectId: appState.activeSubjectId || null, topicId: appState.activeTopicId || null, tab: appState.activeTab || 'teoria', toolId: appState.activeToolId || null, presetExpr: appState.toolPresetExpr || null, scrollY: typeof window !== 'undefined' ? (window.scrollY || window.pageYOffset || 0) : 0 }, nextTarget);
  }
  function syncHeaderBackButton() {
    const backBtn = document.getElementById('btn-header-back');
    if (backBtn) backBtn.hidden = true;
  }
  function setBreadcrumb(html) {
    const bc = document.getElementById('header-breadcrumb');
    if (bc) bc.innerHTML = html;
    syncHeaderBackButton();
  }

  function makeKeyboardClickable(container, selector) {
    if (!container) return;
    container.querySelectorAll(selector).forEach(el => {
      const tag = el.tagName;
      if (tag !== 'BUTTON' && tag !== 'A') {
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
        if (!el.hasAttribute('role')) el.setAttribute('role', 'button');
        el.addEventListener('keydown', (ev) => {
          if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            el.click();
          }
        });
      }
    });
  }

  let sidebarAnimTimer = null;
  let sidebarAnimEndHandler = null;

  function markSidebarAnimating(sidebar) {
    if (!sidebar) return;
    sidebar.classList.add('is-animating');
    if (sidebarAnimTimer) clearTimeout(sidebarAnimTimer);
    if (sidebarAnimEndHandler) {
      sidebar.removeEventListener('transitionend', sidebarAnimEndHandler);
    }
    const finish = () => {
      if (sidebarAnimTimer) {
        clearTimeout(sidebarAnimTimer);
        sidebarAnimTimer = null;
      }
      if (sidebarAnimEndHandler) {
        sidebar.removeEventListener('transitionend', sidebarAnimEndHandler);
        sidebarAnimEndHandler = null;
      }
      sidebar.classList.remove('is-animating');
    };
    sidebarAnimEndHandler = (ev) => {
      if (!ev || ev.target === sidebar) finish();
    };
    sidebar.addEventListener('transitionend', sidebarAnimEndHandler);
    sidebarAnimTimer = setTimeout(finish, 320);
  }

  function openMobileSidebar() {
    if (typeof window !== 'undefined' && window.innerWidth > 1024) {
      const collapsed = document.body.classList.toggle('sidebar-desktop-collapsed');
      document.getElementById('btn-open-sidebar')?.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      haptic('light');
      return;
    }
    haptic('confirm');
    const sidebar = document.getElementById('app-sidebar');
    markSidebarAnimating(sidebar);
    sidebar?.classList.add('open');
    document.getElementById('sidebar-overlay')?.classList.add('active');
    document.getElementById('btn-open-sidebar')?.setAttribute('aria-expanded', 'true');
    document.getElementById('btn-floating-open-sidebar')?.setAttribute('aria-expanded', 'true');
    syncModalScrollLock();
  }

  function closeMobileSidebar(opts = null) {
    const sidebar = document.getElementById('app-sidebar');
    if (sidebar && sidebar.classList.contains('open')) {
      markSidebarAnimating(sidebar);
    }
    sidebar?.classList.remove('open');
    document.getElementById('sidebar-overlay')?.classList.remove('active');
    document.getElementById('btn-open-sidebar')?.setAttribute('aria-expanded', 'false');
    document.getElementById('btn-floating-open-sidebar')?.setAttribute('aria-expanded', 'false');
    const skipScrollLock = Boolean(opts && opts.skipScrollLock === true);
    if (!skipScrollLock) {
      syncModalScrollLock();
      ns.AmbientBackground?.resumeIfNeeded?.();
    }
  }

  function bindGlobalHeaderEvents() {
    const sidebar = document.getElementById('app-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const btnOpenSidebar = document.getElementById('btn-open-sidebar');
    const btnFloatingSidebar = document.getElementById('btn-floating-open-sidebar');
    const searchInp = document.getElementById('global-search-input');
    const dropdown = document.getElementById('global-search-dropdown');
    const modal = document.getElementById('quick-tool-modal');
    const modalBody = document.getElementById('quick-tool-modal-body');

    function closeSearchDropdown() {
      dropdown?.classList.remove('open');
      searchInp?.setAttribute('aria-expanded', 'false');
    }

    function closeQuickModal() {
      closeAccessibleDialog(modal);
    }

    btnOpenSidebar?.addEventListener('click', openMobileSidebar);
    btnFloatingSidebar?.addEventListener('click', openMobileSidebar);
    document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && document.getElementById('app-sidebar')?.classList.contains('open')) closeMobileSidebar(); });

    document.getElementById('btn-close-sidebar')?.addEventListener('click', () => {
      haptic('confirm');
      closeMobileSidebar();
    });
    overlay?.addEventListener('click', () => closeMobileSidebar());
    document.getElementById('btn-theme-toggle')?.addEventListener('click', toggleTheme);
    if (typeof window.matchMedia === 'function') {
      const darkMedia = window.matchMedia('(prefers-color-scheme: dark)');
      darkMedia.addEventListener?.('change', () => { try { if (!window.localStorage.getItem(THEME_STORAGE_KEY)) applyThemeVisualRefresh(); } catch (_) { applyThemeVisualRefresh(); } });
    }
    document.getElementById('btn-header-back')?.addEventListener('click', (ev) => {
      closeMobileSidebar();
      guardNavigation({ view: 'dashboard' }, () => navigateBack(), ev.currentTarget);
    });
    ns.Views?.Components?.bindTouchDrawerGestures?.({ closeSidebar: closeMobileSidebar, closeDialog: closeAccessibleDialog });
    ns.Views?.Components?.bindMobileNavAndSearch?.({ haptic, guardNavigation, navigateToDashboard, openSubject, openTool, openMobileSidebar, closeSearchDropdown, searchInp, getLastVisited: () => ns.Storage?.getState?.().lastVisited });
    const settingsGroups = Array.from(document.querySelectorAll('#settings-modal .settings-section-group'));
    settingsGroups.forEach((grp) => {
      grp.addEventListener('toggle', () => {
        if (!grp.open) return;
        settingsGroups.forEach((other) => {
          if (other !== grp && other.open) other.open = false;
        });
        const modalBody = document.querySelector('#settings-modal .sheet-modal-body');
        if (modalBody && typeof modalBody.scrollTo === 'function') {
          const reduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          const topY = Math.max(0, grp.offsetTop - modalBody.offsetTop - 6);
          modalBody.scrollTo({ top: topY, behavior: reduced ? 'auto' : 'smooth' });
        }
      });
    });
    window.addEventListener('scroll', scheduleSyncFloatingMenuButton, { passive: true });
    document.querySelector('.main-content')?.addEventListener('scroll', scheduleSyncFloatingMenuButton, { passive: true });
    const MOBILE_ONLY_DETAILS_SEL = '.topic-actions-collapsible, .lesson-toc-details, .grapher-mobile-details, .fs-subject-details';
    document.addEventListener('click', (ev) => {
      if (window.innerWidth < 768) return;
      const summary = ev.target && typeof ev.target.closest === 'function' ? ev.target.closest('summary') : null;
      if (summary && summary.parentElement && summary.parentElement.matches(MOBILE_ONLY_DETAILS_SEL)) {
        ev.preventDefault();
        summary.parentElement.open = true;
      }
    });
    document.addEventListener('keydown', (ev) => {
      if (window.innerWidth < 768) return;
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      const summary = ev.target && typeof ev.target.closest === 'function' ? ev.target.closest('summary') : null;
      if (summary && summary.parentElement && summary.parentElement.matches(MOBILE_ONLY_DETAILS_SEL)) {
        ev.preventDefault();
        summary.parentElement.open = true;
      }
    });
    const syncSearchPlaceholder = () => {
      if (!searchInp) return;
      searchInp.placeholder = window.innerWidth <= 480 ? 'Buscar…' : 'Buscar tema o fórmula…';
    };
    syncSearchPlaceholder();

    let globalResizeTimer = null;
    window.addEventListener('resize', () => {
      if (globalResizeTimer) clearTimeout(globalResizeTimer);
      globalResizeTimer = setTimeout(() => {
        globalResizeTimer = null;
        if (window.innerWidth > 1024) closeMobileSidebar();
        if (window.innerWidth >= 768) {
          document.querySelectorAll(MOBILE_ONLY_DETAILS_SEL).forEach((el) => {
            el.open = true;
          });
        }
        syncSearchPlaceholder();
        scheduleSyncFloatingMenuButton();
        enhanceHorizontalScrollStrips(document);
      }, 150);
    }, { passive: true });
    syncFloatingMenuButton();
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Tab') {
        handleDialogTabTrap(ev);
        return;
      }
      if (ev.key === 'Escape') {
        if (activeDialogStack.length > 0) {
          const topDialog = activeDialogStack[activeDialogStack.length - 1];
          closeAccessibleDialog(topDialog.el);
          return;
        }
        closeMobileSidebar();
        closeSearchDropdown();
      }
    });

    if (searchInp && dropdown) {
      let globalSearchTimer = null, activeIdx = -1;
      const syncHighlight = (idx) => {
        const items = [...dropdown.querySelectorAll('.search-result-item')];
        if (!items.length) { activeIdx = -1; return; }
        activeIdx = ((idx % items.length) + items.length) % items.length;
        items.forEach((el, i) => { el.classList.toggle('is-highlighted', i === activeIdx); el.setAttribute('aria-selected', i === activeIdx ? 'true' : 'false'); });
      };
      const activateItem = (item) => {
        if (!item) return;
        if (item.hasAttribute('data-search-ai')) { closeSearchDropdown(); ns.AIAssistantUI?.open?.({}); return; }
        const sId = item.getAttribute('data-search-subj'), tId = item.getAttribute('data-search-topic'), toolId = item.getAttribute('data-search-tool');
        closeSearchDropdown();
        if (toolId) guardNavigation({ view: 'tool', toolId }, () => { searchInp.value = ''; openTool(toolId); }, searchInp);
        else if (sId) guardNavigation({ view: 'subject', subjectId: sId, topicId: tId, tab: 'teoria' }, () => { searchInp.value = ''; openSubject(sId, tId); }, searchInp);
      };
      const bindDropdownItems = () => {
        makeKeyboardClickable(dropdown, '.search-result-item');
        dropdown.querySelectorAll('.search-result-item').forEach((item) => { item.addEventListener('mousedown', (ev) => ev.preventDefault()); item.addEventListener('click', () => activateItem(item)); });
        activeIdx = -1; dropdown.classList.add('open'); searchInp.setAttribute('aria-expanded', 'true');
      };
      const showQuickSuggestions = () => {
        const quick = ns.SmartSearch?.getQuickSuggestions?.() || [];
        if (!quick.length) { closeSearchDropdown(); return; }
        dropdown.innerHTML = ns.SmartSearch.formatDropdownHtml(quick, 'Recientes, favoritos y accesos rápidos');
        bindDropdownItems();
      };
      const runGlobalSearch = () => {
        const rawQ = searchInp.value.trim();
        if (!rawQ) { showQuickSuggestions(); return; }
        const results = ns.SmartSearch ? ns.SmartSearch.search(rawQ, { limit: 8 }) : [];
        dropdown.innerHTML = results.length
          ? ns.SmartSearch.formatDropdownHtml(results.slice(0, 8))
          : `<div class="search-result-item" role="option" aria-selected="false" data-search-ai="true"><span class="search-result-title">Sin coincidencia exacta para "${rawQ.replace(/</g, '&lt;')}"</span><span class="search-result-meta">✨ Toca aquí para preguntarle a MateTic AI</span></div>`;
        bindDropdownItems();
      };
      searchInp.addEventListener('input', () => {
        if (globalSearchTimer) clearTimeout(globalSearchTimer);
        if (!searchInp.value.trim()) { showQuickSuggestions(); return; }
        globalSearchTimer = setTimeout(runGlobalSearch, 60);
      });
      searchInp.addEventListener('focus', () => {
        if (searchInp.value.trim()) runGlobalSearch();
        else showQuickSuggestions();
      });
      searchInp.addEventListener('search', () => { if (!searchInp.value.trim()) closeSearchDropdown(); else runGlobalSearch(); });
      searchInp.addEventListener('keydown', (ev) => {
        if (!dropdown.classList.contains('open')) { if (ev.key === 'Enter' && searchInp.value.trim()) { ev.preventDefault(); runGlobalSearch(); } return; }
        if (ev.key === 'ArrowDown') { ev.preventDefault(); syncHighlight(activeIdx + 1); }
        else if (ev.key === 'ArrowUp') { ev.preventDefault(); syncHighlight(activeIdx - 1); }
        else if (ev.key === 'Enter') { ev.preventDefault(); const items = dropdown.querySelectorAll('.search-result-item'); activateItem(items[activeIdx >= 0 ? activeIdx : 0]); }
        else if (ev.key === 'Escape') { closeSearchDropdown(); }
      });
      document.addEventListener('click', (e) => { if (!searchInp.contains(e.target) && !dropdown.contains(e.target)) closeSearchDropdown(); });
    }

    function handleOpenQuickCalc(ev) {
      if (!modal || !modalBody) return;
      haptic('confirm');
      openAccessibleDialog(modal, { returnFocusEl: ev.currentTarget });
      ns.CalculatorTool.renderCalculatorView(modalBody, { compactModal: true });
    }

    document.getElementById('btn-open-quick-calc')?.addEventListener('click', handleOpenQuickCalc);
    document.getElementById('btn-floating-open-quick-calc')?.addEventListener('click', handleOpenQuickCalc);
    ns.AIAssistantUI?.bindTriggers?.();

    document.getElementById('btn-close-quick-modal')?.addEventListener('click', () => {
      haptic('confirm');
      closeQuickModal();
    });

    modal?.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeQuickModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Vista del Panel Principal (Dashboard de Aprendizaje y Progreso)
     ------------------------------------------------------------------------ */
  function getViewContext() {
    return {
      appState,
      getAppName,
      haptic,
      guardNavigation,
      openSubject,
      openTool,
      startWelcomeTour,
      openAppConfirmDialog,
      makeKeyboardClickable,
      enhanceHorizontalScrollStrips,
      scrollPageToTop,
      clearExpandedGraphState,
      syncModalScrollLock,
      renderSidebar: () => { invalidateProgressStatsCache(); renderSidebar(); },
      updateHeaderStats: () => { invalidateProgressStatsCache(); updateHeaderStats(); },
      syncFloatingMenuButton,
      onRefreshDashboard: navigateToDashboard
    };
  }

  function navigateToDashboard(options = {}) {
    if (!options.fromBack && appState.currentView && appState.currentView !== 'dashboard') {
      pushNavHistory({ view: 'dashboard' });
    }
    clearExpandedGraphState();
    syncModalScrollLock();
    appState.currentView = 'dashboard';
    renderSidebar();
    updateHeaderStats();
    setBreadcrumb(`<span>Inicio</span> <span>›</span> <strong>Panel Principal</strong>`);

    if (ns.Views && ns.Views.Dashboard && typeof ns.Views.Dashboard.renderDashboardView === 'function') {
      ns.Views.Dashboard.renderDashboardView(getViewContext());
    }
    syncFloatingAiFab();
    ns.Views?.Components?.syncMobileBottomNav?.(appState);
  }

  /* ------------------------------------------------------------------------
     3. Vista de Materia y Estudio por Métodos (Delegada a js/views/*)
     ------------------------------------------------------------------------ */
  function openSubject(subjectId, topicId = null, tab = 'teoria', options = {}) {
    clearExpandedGraphState();
    syncModalScrollLock();
    const curriculum = ns.Curriculum || [];
    const subj = curriculum.find(s => s.id === subjectId) || curriculum[0];
    const topic = (topicId && subj.topics.find(t => t.id === topicId)) || subj.topics[0];

    if (!options || !options.fromBack) {
      pushNavHistory({ view: 'subject', subjectId: subj.id, topicId: topic.id, tab });
    }

    appState.currentView = 'subject';
    appState.activeSubjectId = subj.id;
    appState.activeTopicId = topic.id;
    appState.activeTab = tab;
    appState.examplesShowAllOverride = false;
    appState.exercisesShowAllMethods = false;

    if (options && options.methodId && ns.Views && ns.Views.Subject) {
      ns.Views.Subject.setActiveTopicMethod(appState, topic.id, options.methodId);
    }

    // Durante el recorrido guiado (previewOnly) mantener la preparación compacta para encuadrar pestañas
    if (options && options.previewOnly) {
      appState.prepDismissedTopics[topic.id] = true;
    }

    if (!options || !options.previewOnly) {
      ns.Storage.markTopicStudied(subj.id, topic.id, topic.title);
      invalidateProgressStatsCache();
    }
    renderSidebar();
    updateHeaderStats();
    setBreadcrumb(`
      <button type="button" class="breadcrumb-home-btn" id="bc-home">Inicio</button>
      <span aria-hidden="true">›</span>
      <span>${subj.name}</span>
      <span aria-hidden="true">›</span>
      <strong>${topic.title}</strong>
    `);
    document.getElementById('bc-home')?.addEventListener('click', (ev) => {
      guardNavigation({ view: 'dashboard' }, () => navigateToDashboard(), ev.currentTarget);
    });

    if (ns.Views && ns.Views.Subject && typeof ns.Views.Subject.renderSubjectWorkspace === 'function') {
      ns.Views.Subject.renderSubjectWorkspace(getViewContext(), subj, topic);
    }
    syncFloatingAiFab();
    ns.Views?.Components?.syncMobileBottomNav?.(appState);
    if (options && options.fromBack && typeof options.restoreScrollY === 'number') {
      const y = options.restoreScrollY;
      requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'auto' }));
    } else {
      scrollPageToTop();
    }
  }

  /* ------------------------------------------------------------------------
     4. Vista de Herramientas Interactivas
     ------------------------------------------------------------------------ */
  function openTool(toolId, presetExpr = null, options = {}) {
    if (!options || !options.fromBack) {
      pushNavHistory({ view: 'tool', toolId });
    }
    clearExpandedGraphState();
    syncModalScrollLock();
    appState.currentView = 'tool';
    appState.activeToolId = toolId;
    appState.toolPresetExpr = presetExpr;

    renderSidebar();
    updateHeaderStats();

    const toolNames = {
      'practica-diaria': 'Modo Práctica Diaria',
      diagnostico: 'Mi Ruta y Diagnóstico Inicial',
      estadisticas: 'Estadísticas y Actividad',
      prepmat: 'PrepMat · Exámenes',
      cuaderno: 'Cuaderno Imprimible (Ejercicios · Solucionario · Milimétricas · Procedimiento · Hojas para Imprimir)',
      formularios: 'Formularios Matemáticos de Estudio e Impresión',
      graficador: 'Graficador Interactivo de Funciones',
      calculadora: 'Calculadora Científica',
      editor: 'Editor de Expresiones Matemáticas',
      solucionador: 'Resolución Guiada por Métodos',
      'matetic-ai': 'MateTic AI · Tutor Matemático Local',
      legal: 'Aviso y Responsabilidades Legales'
    };

    setBreadcrumb(`
      <button type="button" class="breadcrumb-home-btn" id="bc-home-tool">Inicio</button>
      <span aria-hidden="true">›</span>
      <span>${toolId === 'legal' ? 'Información Legal' : 'Herramientas Interactivas'}</span>
      <span aria-hidden="true">›</span>
      <strong>${toolNames[toolId] || toolId}</strong>
    `);
    document.getElementById('bc-home-tool')?.addEventListener('click', (ev) => {
      guardNavigation({ view: 'dashboard' }, () => navigateToDashboard(), ev.currentTarget);
    });

    const main = document.getElementById('main-view-container');
    if (!main) return;

    if (toolId === 'practica-diaria' && ns.DailyPracticeTool) ns.DailyPracticeTool.renderDailyPracticeView(main, presetExpr);
    else if (toolId === 'diagnostico' && ns.DiagnosticRoute) ns.DiagnosticRoute.renderDiagnosticView(main, presetExpr);
    else if (toolId === 'estadisticas' && ns.StatsPanelTool) ns.StatsPanelTool.renderStatsView(main, presetExpr);
    else if (toolId === 'legal' && ns.Views?.Legal) ns.Views.Legal.renderLegalView(main);
    else if (toolId === 'prepmat' && ns.PrepMatTool) ns.PrepMatTool.renderPrepMatView(main, presetExpr);
    else if (toolId === 'cuaderno' && ns.PrintableWorksheetsTool) ns.PrintableWorksheetsTool.renderPrintableWorksheetsView(main, presetExpr);
    else if (toolId === 'formularios') ns.FormulaSheetsTool.renderFormulaSheetsView(main, presetExpr);
    else if (toolId === 'graficador') ns.GrapherTool.renderGrapherView(main, presetExpr);
    else if (toolId === 'calculadora') ns.CalculatorTool.renderCalculatorView(main);
    else if (toolId === 'editor') ns.ExpressionEditorTool.renderExpressionEditorView(main, presetExpr);
    else if (toolId === 'solucionador') ns.GuidedSolverTool.renderGuidedSolverView(main, presetExpr);
    else if (toolId === 'matetic-ai' && ns.AIAssistantUI?.renderAiStudioView) ns.AIAssistantUI.renderAiStudioView(main, presetExpr);

    enhanceHorizontalScrollStrips(main);
    syncFloatingAiFab();
    ns.Views?.Components?.syncMobileBottomNav?.(appState);
    if (options && options.fromBack && typeof options.restoreScrollY === 'number') {
      const y = options.restoreScrollY;
      requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'auto' }));
    } else {
      scrollPageToTop();
    }
  }

  function navigateBack() {
    const prev = navHistory.pop();
    if (!prev) {
      if (appState.currentView !== 'dashboard') { navigateToDashboard({ fromBack: true }); return true; }
      return false;
    }
    if (prev.view === 'subject' && prev.subjectId) openSubject(prev.subjectId, prev.topicId, prev.tab || 'teoria', { fromBack: true, restoreScrollY: prev.scrollY });
    else if (prev.view === 'tool' && prev.toolId) openTool(prev.toolId, prev.presetExpr || null, { fromBack: true, restoreScrollY: prev.scrollY });
    else { navigateToDashboard({ fromBack: true }); if (typeof prev.scrollY === 'number') requestAnimationFrame(() => window.scrollTo({ top: prev.scrollY, behavior: 'auto' })); }
    syncHeaderBackButton();
    return true;
  }

  function refreshOnResume() {
    invalidateProgressStatsCache();
    updateHeaderStats();
    renderSidebar();
  }

  function openQuickCalculator(returnFocusEl = null) {
    const modal = document.getElementById('quick-tool-modal');
    const modalBody = document.getElementById('quick-tool-modal-body');
    if (!modal || !modalBody || !ns.CalculatorTool) return;
    haptic('confirm');
    openAccessibleDialog(modal, { returnFocusEl: returnFocusEl || document.activeElement });
    ns.CalculatorTool.renderCalculatorView(modalBody, { examLockdown: document.body.classList.contains('exam-lockdown-active'), compactModal: true });
  }

  function handleNativeBack() {
    if (ns.Scratchpad && typeof ns.Scratchpad.isOpen === 'function' && ns.Scratchpad.isOpen()) {
      ns.Scratchpad.close();
      return true;
    }
    if (document.getElementById('matetic-ai-assistant-modal')) {
      ns.AIAssistantUI?.close?.();
      return true;
    }
    if (activeDialogStack.length > 0) {
      const topDialog = activeDialogStack[activeDialogStack.length - 1];
      closeAccessibleDialog(topDialog.el);
      return true;
    }
    const sidebar = document.getElementById('app-sidebar');
    if (sidebar && sidebar.classList.contains('open')) {
      closeMobileSidebar();
      return true;
    }
    if (navHistory.size() > 0 || appState.currentView !== 'dashboard') {
      guardNavigation({ view: 'dashboard' }, () => navigateBack(), null);
      return true;
    }
    if (ns.Native && typeof ns.Native.isNative === 'function' && ns.Native.isNative()) {
      openAppConfirmDialog({
        title: '¿Salir de MateTic?',
        message: '¿Seguro que deseas salir de la aplicación o prefieres seguir estudiando?',
        confirmText: 'Sí, salir',
        cancelText: 'Seguir en la app',
        danger: false,
        onConfirm: () => {
          ns.Storage?.flush?.();
          ns.Native?.exitApp?.();
        }
      });
      return true;
    }
    return false;
  }

  ns.openTool = openTool;
  ns.App = {
    init,
    navigateToDashboard,
    openSubject,
    openTool,
    getState: () => appState,
    openQuickCalculator,
    openMobileSidebar,
    closeMobileSidebar,
    openSettingsForTour,
    closeSettingsForTour,
    startWelcomeTour,
    applySavedFont,
    syncModalScrollLock,
    confirmAction: openAppConfirmDialog,
    refreshScrollStrips: enhanceHorizontalScrollStrips,
    guardNavigation,
    handleNativeBack,
    navigateBack,
    refreshOnResume,
    isInstalledAppContext,
    syncFloatingAiFab
  };

  document.addEventListener('DOMContentLoaded', init);
})(window.MatInteractiva);
