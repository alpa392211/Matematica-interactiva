/* ==========================================================================
   MATETIC - Vista Modular del Panel Principal (Dashboard)
   Archivo: js/views/dashboard.js
   Extraído de app.js para mantener el controlador limpio y modular.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};
window.MatInteractiva.Views = window.MatInteractiva.Views || {};

(function (ns) {
  'use strict';

  function renderDashboardView(ctx) {
    const {
      appState,
      getAppName,
      haptic,
      openSubject,
      openTool,
      startWelcomeTour,
      openAppConfirmDialog,
      makeKeyboardClickable,
      enhanceHorizontalScrollStrips,
      scrollPageToTop,
      onRefreshDashboard
    } = ctx;

    const main = document.getElementById('main-view-container');
    if (!main) return;

    const curriculum = ns.Curriculum || [];
    const stats = ns.Storage.computeProgressStats(curriculum);
    const storageRaw = ns.Storage.getState();
    const enrichedStats = Object.assign({}, stats, {
      studiedTopicsMap: storageRaw.studiedTopics || {}
    });
    const studyPlansApi = ns.StudyPlans || null;
    const activePlan = (studyPlansApi && typeof studyPlansApi.getActivePlan === 'function')
      ? studyPlansApi.getActivePlan()
      : {
          id: 'avanzado',
          name: 'Plan Avanzado · Ruta Integral Completa',
          shortName: 'Plan Avanzado',
          badge: 'Completo',
          icon: '🚀',
          tagline: 'Todos los temas completos de la plataforma'
        };
    const planCurriculum = (studyPlansApi && typeof studyPlansApi.filterSubjects === 'function')
      ? studyPlansApi.filterSubjects(curriculum)
      : curriculum;
    const planStats = (studyPlansApi && typeof studyPlansApi.getPlanStats === 'function')
      ? studyPlansApi.getPlanStats(activePlan.id, curriculum)
      : {
          planId: activePlan.id,
          planName: activePlan.name,
          shortName: activePlan.shortName,
          subjectCount: planCurriculum.length,
          topicCount: planCurriculum.reduce((acc, s) => acc + (s.topics ? s.topics.length : 0), 0),
          totalCurriculumSubjects: curriculum.length,
          totalCurriculumTopics: stats.totalTopics,
          completedTopics: stats.studiedTopicsCount,
          percentage: stats.globalPercentage
        };

    const lastSubj = curriculum.find((s) => s.id === stats.lastVisited.subjectId) || planCurriculum[0] || curriculum[0];
    const lastTopic = lastSubj.topics.find((t) => t.id === stats.lastVisited.topicId) || lastSubj.topics[0];

    const idxHelper = ns.CurriculumIndex;
    const plural = (n, singular, pluralWord) => `${n} ${n === 1 ? singular : pluralWord}`;
    const allEntries = idxHelper ? idxHelper.buildCurriculumEntries(planCurriculum, enrichedStats) : [];
    const routes = idxHelper ? idxHelper.buildSuggestedRoutes(curriculum, enrichedStats) : [];
    const blocks = idxHelper ? idxHelper.BLOCKS : [];
    const totalMethodsCount = curriculum.reduce(
      (acc, s) => acc + s.topics.reduce((tAcc, t) => tAcc + (ns.getTopicMethods ? ns.getTopicMethods(t).length : (t.methods || t.solvingApproaches || []).length), 0),
      0
    );

    const isCompactViewport = typeof window !== 'undefined' && window.innerWidth < 768;

    const indexModesList = (studyPlansApi && Array.isArray(studyPlansApi.INDEX_MODES) && studyPlansApi.INDEX_MODES.length)
      ? studyPlansApi.INDEX_MODES
      : [
          { id: 'path', label: 'Ruta guiada', icon: '🗺️', description: 'Camino visual progresivo con nodos interactivos.' },
          { id: 'modules', label: 'Por módulos', icon: '🗂️', description: 'Materias agrupadas por bloques temáticos con progreso.' },
          { id: 'tree', label: 'Temario numerado', icon: '📑', description: 'Índice académico numerado estilo libro para salto directo.' },
          { id: 'compact', label: 'Lista compacta', icon: '⚡', description: 'Cuadrícula rápida y densa para explorar todo el plan.' }
        ];
    const validIndexModeIds = indexModesList.map((m) => m.id);
    const persistedMode = studyPlansApi && typeof studyPlansApi.getIndexMode === 'function'
      ? studyPlansApi.getIndexMode()
      : null;
    if (persistedMode && validIndexModeIds.includes(persistedMode)) {
      appState.dashboardIndexMode = persistedMode;
    } else if (!appState.dashboardIndexMode || !validIndexModeIds.includes(appState.dashboardIndexMode)) {
      appState.dashboardIndexMode = 'path';
    }

    function renderMapCardsHtml() {
      const filtered = idxHelper
        ? idxHelper.filterCurriculumEntries(allEntries, {
            query: appState.dashboardMapQuery,
            blockId: appState.dashboardBlockFilter
          })
        : [];
      if (!filtered.length) {
        return `
          <div class="content-card">
            <p class="theory-paragraph no-margin">No se encontraron materias ni temas en <strong>${activePlan.shortName}</strong> que coincidan con "${appState.dashboardMapQuery || 'el filtro actual'}".</p>
          </div>
        `;
      }

      const mode = appState.dashboardIndexMode || 'path';

      /* Modo 1: Ruta guiada (Camino interactivo con nodos y coronas) */
      if (mode === 'path') {
        const storageSt = ns.Storage ? ns.Storage.getState() : {};
        return `
          <div class="duo-path-stack">
            ${filtered.map((entry, uIdx) => {
              const subjObj = planCurriculum.find((s) => s.id === entry.id) || curriculum.find((s) => s.id === entry.id);
              const rawTopics = subjObj ? subjObj.topics : [];
              return `
                <section class="duo-unit-card" style="--module-color: ${entry.color}">
                  <header class="duo-unit-head">
                    <div class="duo-unit-head-left">
                      <span class="module-map-symbol has-artwork" aria-hidden="true">${ns.ToolArtwork?.getSubjectEmblem ? ns.ToolArtwork.getSubjectEmblem(entry.id, 38) : entry.symbol}</span>
                      <div>
                        <span class="duo-unit-kicker">Unidad ${uIdx + 1} · ${entry.blockLabel}</span>
                        <h3 class="duo-unit-title">${entry.name}</h3>
                      </div>
                    </div>
                    <span class="duo-unit-pct">${entry.stats.percentage || 0}% dominio</span>
                  </header>
                  <div class="duo-nodes-trail">
                    ${entry.topics.map((t, nIdx) => {
                      const rawTopic = rawTopics.find((rt) => rt.id === t.id) || { id: t.id, exercises: [] };
                      const mastery = (ns.Gamification && typeof ns.Gamification.getTopicMastery === 'function')
                        ? ns.Gamification.getTopicMastery(rawTopic, storageSt)
                        : { crowns: t.studied ? 1 : 0, status: t.studied ? 'in-progress' : 'ready', solvedCount: 0, totalExercises: t.exercisesCount };
                      const crownsHtml = Array.from({ length: 3 }, (_, ci) => (ci < mastery.crowns ? '👑' : '○')).join('');
                      const offsetClass = nIdx % 3 === 1 ? 'shift-right' : nIdx % 3 === 2 ? 'shift-left' : '';
                      return `
                        <div class="duo-node-row ${offsetClass}">
                          <button type="button" class="duo-node-btn is-${mastery.status}" data-map-open-subj="${entry.id}" data-map-open-topic="${t.id}" data-map-open-tab="${mastery.studied ? 'ejercicios' : 'teoria'}">
                            <span class="duo-node-circle">${mastery.crowns === 3 ? '★' : t.orderNum}</span>
                            <span class="duo-node-info">
                              <strong>${t.orderNum}. ${t.title}</strong>
                              <small>${crownsHtml} · ${mastery.solvedCount}/${mastery.totalExercises} ej.</small>
                            </span>
                          </button>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </section>
              `;
            }).join('')}
          </div>
        `;
      }

      /* Modo 3: Temario numerado (Índice académico estilo libro con salto directo) */
      if (mode === 'tree') {
        return `
          <div class="index-tree-list content-card" role="navigation" aria-label="Temario numerado del plan activo">
            ${filtered.map((entry, sIdx) => `
              <section class="index-tree-chapter" style="--module-color: ${entry.color}">
                <header class="index-tree-chapter-head">
                  <div class="index-tree-chapter-title-wrap">
                    <span class="index-tree-num">${sIdx + 1}.</span>
                    <span class="index-tree-symbol has-artwork" aria-hidden="true">${ns.ToolArtwork?.getSubjectMiniIcon ? ns.ToolArtwork.getSubjectMiniIcon(entry.id) : entry.symbol}</span>
                    <h3 class="index-tree-chapter-title">${entry.name}</h3>
                    <span class="map-meta-pill">${plural(entry.topics.length, 'tema', 'temas')} · ${entry.stats.percentage || 0}%</span>
                  </div>
                  <button type="button" class="btn btn-outline btn-sm" data-jump-subject="${entry.id}" data-jump-topic="${entry.topics[0] ? entry.topics[0].id : ''}">
                    Abrir →
                  </button>
                </header>
                <ol class="index-tree-topics">
                  ${entry.topics.map((t, tIdx) => `
                    <li class="index-tree-topic-item ${t.studied ? 'is-done' : ''}">
                      <button type="button" class="index-tree-topic-btn" data-jump-subject="${entry.id}" data-jump-topic="${t.id}">
                        <span class="index-tree-status-badge ${t.studied ? 'is-done' : ''}" aria-label="${t.studied ? 'Completado' : 'Pendiente'}">${t.studied ? '✓' : '○'}</span>
                        <span class="index-tree-topic-code">${sIdx + 1}.${tIdx + 1}</span>
                        <span class="index-tree-topic-name">${t.title}</span>
                        <span class="index-tree-topic-meta">~${t.estMinutes} min · ${t.exercisesCount} ej.</span>
                      </button>
                      <div class="index-tree-quick-actions">
                        <button type="button" class="map-topic-link-btn" data-map-open-subj="${entry.id}" data-map-open-topic="${t.id}" data-map-open-tab="teoria">📖 Teoría</button>
                        <button type="button" class="map-topic-link-btn" data-map-open-subj="${entry.id}" data-map-open-topic="${t.id}" data-map-open-tab="ejercicios">✏️ Práctica</button>
                      </div>
                    </li>
                  `).join('')}
                </ol>
              </section>
            `).join('')}
          </div>
        `;
      }

      /* Modo 4: Lista compacta (Cuadrícula rápida y densa de tarjetas con chips) */
      if (mode === 'compact') {
        return `
          <div class="index-compact-grid">
            ${filtered.map((entry) => `
              <article class="index-compact-card" style="--module-color: ${entry.color}">
                <div class="index-compact-card-head">
                  <span class="module-map-symbol index-compact-symbol has-artwork" aria-hidden="true">${ns.ToolArtwork?.getSubjectEmblem ? ns.ToolArtwork.getSubjectEmblem(entry.id, 38) : entry.symbol}</span>
                  <div class="index-compact-titles">
                    <strong>${entry.name}</strong>
                    <small>${plural(entry.topics.length, 'tema', 'temas')} · ${entry.stats.percentage || 0}% avance</small>
                  </div>
                  <button type="button" class="btn btn-outline btn-sm index-compact-enter-btn" data-map-open-subj="${entry.id}" data-map-open-topic="${entry.topics[0] ? entry.topics[0].id : ''}" data-map-open-tab="teoria" aria-label="Abrir ${entry.name}">
                    →
                  </button>
                </div>
                <div class="index-compact-chips">
                  ${entry.topics.map((t) => `
                    <button type="button" class="idx-topic-chip ${t.studied ? 'is-done' : ''}" data-map-open-subj="${entry.id}" data-map-open-topic="${t.id}" data-map-open-tab="teoria">
                      <span class="idx-chip-num">${t.orderNum}</span>
                      <span class="idx-chip-text">${t.title}</span>
                      ${t.studied ? '<span class="idx-chip-check" aria-hidden="true">✓</span>' : ''}
                    </button>
                  `).join('')}
                </div>
              </article>
            `).join('')}
          </div>
        `;
      }

      /* Modo 2: Por módulos (Bloques curriculares agrupados con tarjetas desplegables .module-map-card) */
      const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
      const forceOpen = Boolean(appState.dashboardMapQuery.trim()) || appState.dashboardBlockFilter !== 'todos';
      const groupedBlocks = new Map();
      for (const entry of filtered) {
        const bKey = entry.blockId || 'otros';
        if (!groupedBlocks.has(bKey)) {
          groupedBlocks.set(bKey, { label: entry.blockLabel || 'Bloque', items: [] });
        }
        groupedBlocks.get(bKey).items.push(entry);
      }

      return `
        <div class="idx-levels-stack">
          ${Array.from(groupedBlocks.entries()).map(([bKey, group]) => {
            const bTopics = group.items.reduce((acc, e) => acc + e.topics.length, 0);
            return `
              <div class="idx-level-band" data-level-block="${bKey}">
                <div class="idx-level-band-head">
                  <h3 class="idx-level-band-title">${group.label}</h3>
                  <span class="map-meta-pill">${plural(group.items.length, 'materia', 'materias')} · ${plural(bTopics, 'tema', 'temas')}</span>
                </div>
                <div class="modules-map-grid">
                  ${group.items.map((entry) => {
                    const shouldOpen = isDesktop || forceOpen || entry.id === lastSubj.id;
                    return `
                      <details class="module-map-card" style="--module-color: ${entry.color}" data-card-subject="${entry.id}" ${shouldOpen ? 'open' : ''}>
                        <summary class="module-map-summary">
                          <div class="module-map-summary-top">
                            <div class="module-map-summary-left">
                              <div class="module-map-symbol has-artwork" aria-hidden="true">${ns.ToolArtwork?.getSubjectEmblem ? ns.ToolArtwork.getSubjectEmblem(entry.id, 40) : entry.symbol}</div>
                              <div class="module-map-title-group">
                                <div class="module-map-title">${entry.name}</div>
                                <div class="module-map-block">${entry.blockLabel}</div>
                              </div>
                            </div>
                            <span class="module-map-chevron" aria-hidden="true">▾</span>
                          </div>

                          <div class="module-map-meta-badges">
                            <span class="map-meta-pill">${plural(entry.topics.length, 'tema', 'temas')}</span>
                            <span class="map-meta-pill">⏱ ~${entry.durationLabel}</span>
                            <span class="map-meta-pill">${entry.levelTag}</span>
                            <span class="map-meta-pill">${entry.stats.percentage || 0}% avance</span>
                          </div>

                          <div class="progress-track">
                            <div class="progress-fill" style="width: ${entry.stats.percentage || 0}%"></div>
                          </div>
                        </summary>

                        <div class="module-map-body">
                          <p class="module-map-desc">${entry.shortDesc}</p>
                          <div class="module-map-prereq">
                            <strong>Prerrequisitos:</strong> ${entry.prerequisites.join(', ')} · <strong>Ejercicios:</strong> ${entry.stats.exercisesSolved || 0}/${entry.stats.exercisesTotal || 0}
                          </div>

                          <div class="module-map-topics">
                            ${entry.topics.map((t) => `
                              <div class="map-topic-row">
                                <div class="map-topic-head">
                                  <button type="button" class="map-topic-name" data-map-open-subj="${entry.id}" data-map-open-topic="${t.id}" data-map-open-tab="teoria">
                                    ${t.orderNum}. ${t.title}
                                  </button>
                                  <span class="map-topic-status ${t.studied ? 'done' : ''}">
                                    ${t.studied ? '✓ Estudiado' : `~${t.estMinutes} min`}
                                  </span>
                                </div>
                                <div class="map-topic-quick-links">
                                  <button type="button" class="map-topic-link-btn" data-map-open-subj="${entry.id}" data-map-open-topic="${t.id}" data-map-open-tab="teoria">📖 Teoría</button>
                                  <button type="button" class="map-topic-link-btn" data-map-open-subj="${entry.id}" data-map-open-topic="${t.id}" data-map-open-tab="ejemplos">🔍 Ejemplos (${t.examplesCount})</button>
                                  <button type="button" class="map-topic-link-btn" data-map-open-subj="${entry.id}" data-map-open-topic="${t.id}" data-map-open-tab="ejercicios">✏️ Ejercicios (${t.exercisesCount})</button>
                                  <button type="button" class="map-topic-link-btn" data-map-open-subj="${entry.id}" data-map-open-topic="${t.id}" data-map-open-tab="evaluacion">🏆 Quiz (${t.quizCount})</button>
                                </div>
                              </div>
                            `).join('')}
                          </div>

                          <button type="button" class="btn btn-outline btn-sm" data-map-open-subj="${entry.id}" data-map-open-topic="${entry.topics[0] ? entry.topics[0].id : ''}" data-map-open-tab="teoria">
                            Abrir módulo completo →
                          </button>
                        </div>
                      </details>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    const levelInfo = stats.levelInfo || { level: 1, progressPct: 0, xpToNext: 60 };
    const xpToday = Number(stats.xpToday || 0);
    const dailyGoalXp = Number(stats.dailyGoalXp || 60);
    const dailyGoalPct = Math.min(100, Math.round((xpToday / dailyGoalXp) * 100));
    const weeklyXp = Array.isArray(stats.weeklyXp) ? stats.weeklyXp : [];
    const maxDayXp = Math.max(dailyGoalXp, ...weeklyXp.map((d) => d.xp), 30);
    const dailyMissions = Array.isArray(stats.dailyMissions) ? stats.dailyMissions : [];
    const badgesList = Array.isArray(stats.badges) ? stats.badges : [];
    const unlockedBadgesCount = badgesList.filter((b) => b.unlocked).length;
    const goalLock = (ns.Gamification && typeof ns.Gamification.getDailyGoalLockStatus === 'function')
      ? ns.Gamification.getDailyGoalLockStatus()
      : { locked: false, currentGoal: dailyGoalXp, daysRemaining: 0, unlockDateLabel: '' };

    const showMorningBanner = Boolean(
      ns.MorningNotifications &&
      typeof ns.MorningNotifications.shouldShowMorningBannerToday === 'function' &&
      ns.MorningNotifications.shouldShowMorningBannerToday()
    );
    const morningMsg = showMorningBanner
      ? ns.MorningNotifications.getDailyMessage(null, ns.MorningNotifications.getSettings().style)
      : null;
    const renderRichSafe = (t) => (ns.MathRenderer && ns.MathRenderer.formatRichText ? ns.MathRenderer.formatRichText(t) : t);

    const spacedDue = (ns.Gamification && typeof ns.Gamification.getSpacedRepetitionDue === 'function')
      ? ns.Gamification.getSpacedRepetitionDue(curriculum, storageRaw).slice(0, 4)
      : [];
    const nextDiagStep = (ns.DiagnosticRoute && typeof ns.DiagnosticRoute.getNextPlanStep === 'function')
      ? ns.DiagnosticRoute.getNextPlanStep()
      : null;
    const bookmarks = (ns.Storage && typeof ns.Storage.getBookmarks === 'function')
      ? ns.Storage.getBookmarks().slice(0, 6)
      : [];

    main.innerHTML = `
      <section class="content-card dash-quick-continue-strip" id="dash-quick-continue-strip" aria-label="Acceso rápido de estudio">
        <div class="dash-qc-info">
          <span class="dash-qc-kicker">Continuar donde te quedaste</span>
          <strong class="dash-qc-title">${lastSubj.name} · ${renderRichSafe(lastTopic.title)}</strong>
        </div>
        <div class="dash-qc-actions">
          <button type="button" class="btn btn-primary btn-sm" id="btn-dash-quick-continue">▶ Continuar</button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-dash-quick-stats">📈 Estadísticas</button>
        </div>
      </section>

      ${morningMsg ? `
        <section class="content-card morning-banner-card" id="dash-morning-banner" aria-label="Motivación matemática matutina">
          <div class="morning-banner-main">
            <div class="morning-banner-title">${morningMsg.title}</div>
            <div class="morning-banner-body">${renderRichSafe(morningMsg.body)}</div>
          </div>
          <div class="morning-banner-actions">
            <button type="button" class="btn btn-primary btn-sm" id="btn-morning-practice">⚡ Práctica (3 min)</button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-morning-dismiss">✓ Listo hoy</button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-morning-disable" title="Desactivar notificaciones matutinas">🔕 Desactivar</button>
          </div>
        </section>
      ` : ''}

      <!-- Banner de Bienvenida Desplegable (Cuadro Morado + Símbolos y Onda Animados) -->
      <details class="hero-banner v5-hero-bento v5-hero-collapsible" id="v5-hero-collapsible" ${isCompactViewport ? '' : 'open'}>
        <summary class="v5-hero-summary">
          <div class="v5-hero-float-symbols" aria-hidden="true">
            <svg class="v5-hero-wave-svg" viewBox="0 0 600 120" preserveAspectRatio="none">
              <path d="M0,64 C100,14 200,114 300,64 C400,14 500,114 600,64" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="2.5"/>
              <path d="M0,78 C120,28 240,118 360,68 C460,28 540,98 600,58" fill="none" stroke="rgba(255,255,255,0.10)" stroke-width="1.6"/>
            </svg>
            <span>∫</span><span>π</span><span>∑</span><span>√</span><span>∞</span><span>∂</span><span>Δ</span><span>θ</span>
          </div>
          <div class="v5-hero-summary-top">
            <div class="hero-badge">
              <span class="hero-badge-chip">${stats.rank.badge} Nivel ${levelInfo.level} · ${stats.rank.title}</span>
              <span class="hero-badge-chip">🔥 ${stats.streakDays} ${stats.streakDays === 1 ? 'día' : 'días'}</span>
            </div>
            <span class="v5-hero-toggle-pill" aria-hidden="true">
              <span class="v5-hero-toggle-open">Ver accesos ▾</span>
              <span class="v5-hero-toggle-close">Ocultar ▴</span>
            </span>
          </div>
          <h1 class="hero-title">Tu estudio matemático, en un solo lugar</h1>
        </summary>
        <div class="hero-content v5-hero-primary v5-hero-collapsible-body">
          <p class="hero-description">
            ${totalMethodsCount} métodos paso a paso, práctica diaria, simulador PrepMat, gráficas interactivas e IA local sin conexión.
          </p>
          <div class="hero-actions">
            <div class="hero-primary-row">
              <button type="button" class="btn btn-white v5-hero-cta-main" id="btn-hero-daily-practice">
                ⚡ Práctica Diaria (3 min)
              </button>
              <button type="button" class="btn btn-glass" id="btn-hero-continue">
                ▶ Continuar: ${lastSubj.name} — ${renderRichSafe(lastTopic.title)}
              </button>
            </div>
            <details class="hero-more-menu" id="hero-more-menu">
              <summary class="btn btn-glass hero-more-toggle" id="btn-hero-more-toggle">
                <span>☰ Accesos rápidos</span>
                <span class="hero-more-chevron" aria-hidden="true">▾</span>
              </summary>
              <div class="hero-more-panel">
                <button type="button" class="btn btn-hero-prepmat-featured" id="btn-hero-prepmat">
                  <span class="hero-prepmat-label">🎓 PrepMat · Exámenes</span>
                  <span class="hero-prepmat-tag">PRO</span>
                </button>
                <div class="hero-more-divider" aria-hidden="true"></div>
                <div class="hero-more-links-grid">
                  <button type="button" class="btn btn-glass" id="btn-dash-diagnostic-route">
                    🧭 Mi Ruta y Diagnóstico
                  </button>
                  <button type="button" class="btn btn-glass" id="btn-hero-map">
                    🗺️ Mapa Curricular (${curriculum.length} materias · ${stats.totalTopics} temas)
                  </button>
                  <button type="button" class="btn btn-glass" id="btn-hero-cuaderno">
                    🖨️ Cuaderno a Lápiz (30 ej.)
                  </button>
                  <button type="button" class="btn btn-glass" id="btn-hero-tour">
                    🎬 Recorrido de bienvenida
                  </button>
                </div>
              </div>
            </details>
          </div>
        </div>
      </details>

      ${(spacedDue.length || nextDiagStep || bookmarks.length) ? `
        <section class="dash-smart-grid" aria-label="Recomendaciones y guardados">
          ${nextDiagStep ? `
            <article class="content-card dash-smart-card is-diag" id="dash-diag-next-card">
              <div class="dash-smart-head">
                <span class="dash-smart-kicker">🗺️ Tu Plan Diagnóstico · ${nextDiagStep.phaseLabel}</span>
                <span class="dash-smart-meta">${nextDiagStep.completedCount}/${nextDiagStep.totalCount} completados</span>
              </div>
              <strong class="dash-smart-title">${renderRichSafe(nextDiagStep.topicName)}</strong>
              <p class="dash-smart-sub">${nextDiagStep.actionLabel}</p>
              <button type="button" class="btn btn-primary btn-sm" id="btn-dash-diag-next-step">▶ Empezar siguiente paso</button>
            </article>
          ` : ''}
          ${spacedDue.length ? `
            <article class="content-card dash-smart-card is-spaced" id="dash-spaced-rep-card">
              <div class="dash-smart-head">
                <span class="dash-smart-kicker">🧠 Repaso Espaciado</span>
                <span class="dash-smart-meta">${spacedDue.length} ${spacedDue.length === 1 ? 'tema por refrescar' : 'temas por refrescar'}</span>
              </div>
              <div class="dash-smart-chips">
                ${spacedDue.map((item) => `
                  <button type="button" class="dash-smart-chip ${item.urgency === 'alta' ? 'is-urgent' : ''}" data-dash-spaced-subj="${item.subjectId}" data-dash-spaced-topic="${item.topicId}">
                    <span>${renderRichSafe(item.title)}</span>
                    <small>hace ${item.daysAgo}d</small>
                  </button>
                `).join('')}
              </div>
            </article>
          ` : ''}
          ${bookmarks.length ? `
            <article class="content-card dash-smart-card is-favs" id="dash-bookmarks-card">
              <div class="dash-smart-head">
                <span class="dash-smart-kicker">⭐ Mis Favoritos</span>
                <span class="dash-smart-meta">${bookmarks.length} guardados</span>
              </div>
              <div class="dash-smart-chips">
                ${bookmarks.map((bm) => `
                  <button type="button" class="dash-smart-chip" data-dash-bm-kind="${bm.kind}" data-dash-bm-subj="${bm.subjectId}" data-dash-bm-topic="${bm.topicId}">
                    <span>★ ${renderRichSafe(bm.title)}</span>
                    <small>${bm.kind === 'formula' ? 'Fórmula' : bm.subtitle || 'Tema'}</small>
                  </button>
                `).join('')}
              </div>
            </article>
          ` : ''}
        </section>
      ` : ''}

      <!-- Centro de Progreso Diario (Meta Diaria + Nivel + Misiones + Actividad 7 días) -->
      <section class="content-card duo-dashboard-hub" aria-label="Progreso diario y misiones matemáticas">
        <div class="duo-hub-grid">
          <div class="duo-hub-col">
            <div class="duo-hub-head">
              <div>
                <span class="continue-kicker">🎯 Meta Diaria · ${xpToday} / ${dailyGoalXp} XP (${dailyGoalPct}%)</span>
                <h2 class="duo-hub-title">Nivel ${levelInfo.level} — ${stats.rank.title}</h2>
              </div>
              <span class="duo-combo-chip">🔥 Combo máx. ×${stats.bestCombo || 0}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${dailyGoalPct}%"></div>
            </div>
            <div class="duo-level-sub">
              <span>${levelInfo.progressPct}% hacia Nivel ${levelInfo.level + 1} (faltan ${levelInfo.xpToNext} XP)</span>
              <span>🛡️ Protectores de racha: <strong>${stats.streakFreezes ?? 1}/2</strong></span>
            </div>

            ${goalLock.locked ? `
              <div class="duo-goal-locked-banner" role="status" aria-label="Meta diaria semanal bloqueada">
                <span>🔒 <strong>Meta semanal activa: ${goalLock.currentGoal} XP/día</strong> · Podrás cambiarla en ${goalLock.daysRemaining} ${goalLock.daysRemaining === 1 ? 'día' : 'días'}${goalLock.unlockDateLabel ? ` (${goalLock.unlockDateLabel})` : ''}</span>
              </div>
            ` : `
              <div class="duo-goal-picker" role="group" aria-label="Elegir meta diaria de XP">
                <span class="duo-goal-picker-label">Meta diaria:</span>
                <div class="duo-goal-pills">
                  ${[30, 60, 100, 150].map((g) => `
                    <button type="button" class="diff-pill ${dailyGoalXp === g ? 'active' : ''}" data-dash-daily-goal="${g}">${g} XP</button>
                  `).join('')}
                </div>
                <p class="duo-goal-lock-hint">Al elegir tu meta diaria, quedará fijada durante 7 días.</p>
              </div>
            `}

            ${weeklyXp.length ? `
              <div class="duo-weekly-chart" aria-label="XP ganados en los últimos 7 días">
                ${weeklyXp.map((day) => {
                  const hPct = Math.max(8, Math.round((day.xp / maxDayXp) * 100));
                  return `
                    <div class="duo-bar-col ${day.isToday ? 'is-today' : ''}" title="${day.dateKey}: ${day.xp} XP">
                      <span class="duo-bar-val">${day.xp > 0 ? day.xp : ''}</span>
                      <div class="duo-bar-track"><div class="duo-bar-fill" style="height:${hPct}%"></div></div>
                      <span class="duo-bar-lbl">${day.label}</span>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : ''}
          </div>

          <div class="duo-hub-col">
            <div class="duo-hub-head">
              <div>
                <span class="continue-kicker">⚡ Misiones del Día · Logros ${unlockedBadgesCount}/${badgesList.length}</span>
                <h3 class="duo-hub-title">Retos Activos de Hoy</h3>
              </div>
            </div>

            <div class="duo-missions-list">
              ${dailyMissions.map((m) => `
                <div class="dp-mission-item ${m.completed ? 'is-done' : ''}">
                  <div class="dp-mission-top">
                    <span>${m.icon} <strong>${m.title}</strong></span>
                    <span class="dp-mission-reward">${m.completed ? '✓ Listo' : `+${m.rewardXp} XP`}</span>
                  </div>
                  <div class="progress-track"><div class="progress-fill" style="width:${m.pct}%"></div></div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <details class="duo-badges-details">
          <summary>🏅 Vitrina de Logros e Insignias (${unlockedBadgesCount} de ${badgesList.length} desbloqueados)</summary>
          <div class="duo-badges-grid">
            ${badgesList.map((b) => `
              <div class="duo-badge-card ${b.unlocked ? 'is-unlocked' : 'is-locked'}" title="${b.desc}">
                <span class="duo-badge-icon">${b.icon}</span>
                <div>
                  <strong>${b.title}</strong>
                  <small>${b.desc}</small>
                </div>
              </div>
            `).join('')}
          </div>
        </details>
      </section>

      <!-- Progreso Global y Acceso Directo a Práctica -->
      <section class="continue-learning-bar" aria-label="Resumen de avance y práctica reciente">
        <div class="continue-learning-info">
          <span class="continue-kicker">Progreso Global ${stats.globalPercentage}% · Último tema visitado</span>
          <div class="continue-topic-title">${lastSubj.name}: ${renderRichSafe(lastTopic.title)}</div>
          <div class="continue-meta-row">
            <span>${stats.studiedTopicsCount}/${stats.totalTopics} temas</span>
            <span>·</span>
            <span>${stats.totalSolved}/${stats.totalExercises} ejercicios</span>
            <span>·</span>
            <span>${stats.totalQuizzesDone}/${stats.totalTopics} evaluaciones</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${stats.globalPercentage}%"></div>
          </div>
        </div>
        <div class="continue-actions">
          <button type="button" class="btn btn-outline" id="btn-continue-exercises">✏️ Practicar último tema</button>
        </div>
      </section>

      <!-- Estadísticas de Aprendizaje -->
      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon-box blue">📊</div>
          <div class="stat-info">
            <span class="stat-value">${stats.globalPercentage}%</span>
            <span class="stat-label">Avance Global</span>
            <span class="stat-subtext">${stats.studiedTopicsCount} de ${stats.totalTopics} temas estudiados (${stats.pendingTopics.length} pendientes)</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon-box green">✓</div>
          <div class="stat-info">
            <span class="stat-value">${stats.totalSolved} / ${stats.totalExercises}</span>
            <span class="stat-label">Ejercicios Completados</span>
            <span class="stat-subtext">Básico: ${stats.byLevel.basico} · Interm: ${stats.byLevel.intermedio} · Avanz: ${stats.byLevel.avanzado}</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon-box amber">🏆</div>
          <div class="stat-info">
            <span class="stat-value">${stats.totalQuizzesDone} / ${stats.totalTopics}</span>
            <span class="stat-label">Evaluaciones Superadas</span>
            <span class="stat-subtext">Comprobación formal por tema</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon-box indigo">🧭</div>
          <div class="stat-info">
            <span class="stat-value">${totalMethodsCount}</span>
            <span class="stat-label">Formas de Resolver</span>
            <span class="stat-subtext">Nivel ${levelInfo.level} · Racha: ${stats.streakDays}d · ${stats.xp} XP</span>
          </div>
        </div>
      </section>

      <!-- Mapa Completo de Materias y Temas -->
      <section id="dash-curriculum-map" aria-label="Mapa curricular de materias y temas">
        <!-- Barra de Plan de Estudio Activo -->
        <div class="dash-study-plan-bar" data-active-plan="${activePlan.id}">
          <div class="dash-study-plan-info">
            <span class="dash-study-plan-icon" aria-hidden="true">${activePlan.icon || '🎯'}</span>
            <div class="dash-study-plan-copy">
              <div class="dash-study-plan-title-row">
                <strong class="dash-study-plan-name">${activePlan.shortName || activePlan.name}</strong>
                ${activePlan.badge ? `<span class="dash-study-plan-badge">${activePlan.badge}</span>` : ''}
                <span class="map-meta-pill">${plural(planStats.subjectCount, 'materia', 'materias')} · ${plural(planStats.topicCount, 'tema', 'temas')} · ${planStats.percentage || 0}% avance</span>
              </div>
              <p class="dash-study-plan-tagline">${activePlan.tagline || ''}</p>
            </div>
          </div>
          <div class="dash-study-plan-actions">
            <button type="button" class="btn btn-outline btn-sm" id="btn-open-study-plan">
              🎯 Cambiar plan
            </button>
          </div>
        </div>

        <div class="section-header idx-section-header-flex">
          <div>
            <h2 class="section-title">🗺️ Índice de Materias y Temas (${planStats.subjectCount} Materias · ${planStats.topicCount} Temas)</h2>
            <p class="section-subtitle">Elige cómo explorar tu ${activePlan.shortName}: Ruta guiada, Por módulos, Temario numerado o Lista compacta.</p>
          </div>
          <div class="dash-index-mode-bar idx-perspective-switch" role="group" aria-label="Cambiar sistema de índice">
            <button type="button" class="idx-view-btn ${appState.dashboardIndexMode === 'path' ? 'active' : ''}" data-index-mode="path" data-index-mode-btn="path" aria-pressed="${appState.dashboardIndexMode === 'path'}">
              🗺️ Ruta guiada
            </button>
            <button type="button" class="idx-view-btn ${appState.dashboardIndexMode === 'modules' ? 'active' : ''}" data-index-mode="classic" data-index-mode-btn="modules" aria-pressed="${appState.dashboardIndexMode === 'modules'}">
              🗂️ Por módulos
            </button>
            <button type="button" class="idx-view-btn ${appState.dashboardIndexMode === 'tree' ? 'active' : ''}" data-index-mode="catalog" data-index-mode-btn="tree" aria-pressed="${appState.dashboardIndexMode === 'tree'}">
              📑 Temario numerado
            </button>
            <button type="button" class="idx-view-btn ${appState.dashboardIndexMode === 'compact' ? 'active' : ''}" data-index-mode="levels" data-index-mode-btn="compact" aria-pressed="${appState.dashboardIndexMode === 'compact'}">
              ⚡ Lista compacta
            </button>
          </div>
        </div>

        <div class="curriculum-map-controls">
          <div class="map-filter-input-wrap">
            <input
              type="search"
              id="dash-map-filter"
              class="map-filter-input"
              value="${appState.dashboardMapQuery.replace(/"/g, '&quot;')}"
              placeholder="Filtrar materias o temas en el índice (ej. cónicas, elipse, polar, curvatura, series, matrices)..."
              aria-label="Filtrar materias y temas del índice" />
          </div>
          <div class="map-filter-blocks" role="group" aria-label="Filtrar por bloque formativo">
            ${blocks.map((b) => `
              <button
                type="button"
                class="diff-pill ${appState.dashboardBlockFilter === b.id ? 'active' : ''}"
                data-map-block="${b.id}">
                ${b.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="modules-map-alt-wrap" id="dash-modules-map-grid">
          ${renderMapCardsHtml()}
        </div>
      </section>

      <!-- Laboratorio de Herramientas Interactivas -->
      <section class="content-card dash-section-card">
        <h2>🛠️ Laboratorio de Herramientas Interactivas</h2>
        <p class="theory-paragraph">Instrumentos matemáticos organizados por propósito para estudiar, resolver simbólicamente, imprimir a lápiz, graficar y evaluar:</p>

        <button type="button" class="dash-prepmat-spotlight" data-dash-tool="prepmat">
          <div class="dash-prepmat-spotlight-main">
            <div class="dash-prepmat-spotlight-badges">
              <span class="dash-prepmat-star-badge">PRO · Simulador</span>
              <span class="dash-prepmat-meta-pill">13 ramas · Bachillerato &amp; Licenciatura</span>
            </div>
            <div class="dash-prepmat-spotlight-title">🎓 PrepMat — Simulador Analítico de Exámenes</div>
            <div class="dash-prepmat-spotlight-desc">
              Evaluaciones adaptativas con reactivos únicos anti-repetición, temporizador, diagnóstico por áreas y desarrollo paso a paso.
            </div>
          </div>
          <span class="dash-prepmat-spotlight-cta">Abrir PrepMat →</span>
        </button>

        <div class="dash-tools-group">
          <div class="dash-tools-group-header">
            <span class="dash-tools-group-title">🖨️ Impresión a Lápiz, Hojas Milimétricas y Referencia</span>
            <span class="dash-tools-group-line" aria-hidden="true"></span>
          </div>
          <div class="dash-tools-grid">
            <div class="concept-box dash-tool-box" data-dash-tool="cuaderno">
              <div class="dash-tool-head">
                <span class="dash-tool-icon" aria-hidden="true">${ns.ToolArtwork ? ns.ToolArtwork.getMiniIcon('cuaderno') : '🖨️'}</span>
                <div class="concept-box-title">Cuaderno Imprimible (A Lápiz)</div>
              </div>
              <div class="concept-box-body">Hasta 30 ejercicios directos y aplicados listos para imprimir con solucionario aparte.</div>
              <span class="dash-tool-cta">Abrir cuaderno ›</span>
            </div>
            <div class="concept-box dash-tool-box" data-dash-tool="cuaderno" data-dash-tool-tab="milimetrica">
              <div class="dash-tool-head">
                <span class="dash-tool-icon" aria-hidden="true">${ns.ToolArtwork ? ns.ToolArtwork.getMiniIcon('milimetrica') : '📐'}</span>
                <div class="concept-box-title">Hojas Milimétricas</div>
              </div>
              <div class="concept-box-body">Carta, A4 y Oficio con 5 plantillas técnicas de cuadrícula.</div>
              <span class="dash-tool-cta">Imprimir milimétricas ›</span>
            </div>
            <div class="concept-box dash-tool-box" data-dash-tool="cuaderno" data-dash-tool-tab="procedimiento">
              <div class="dash-tool-head">
                <span class="dash-tool-icon" aria-hidden="true">${ns.ToolArtwork ? ns.ToolArtwork.getMiniIcon('procedimiento') : '📋'}</span>
                <div class="concept-box-title">Hoja de Procedimiento</div>
              </div>
              <div class="concept-box-body">Plantilla paso a paso con datos, fórmulas, desarrollo y verificación.</div>
              <span class="dash-tool-cta">Abrir plantilla ›</span>
            </div>
            <div class="concept-box dash-tool-box" data-dash-tool="cuaderno" data-dash-tool-tab="hojas">
              <div class="dash-tool-head">
                <span class="dash-tool-icon" aria-hidden="true">${ns.ToolArtwork ? ns.ToolArtwork.getMiniIcon('hojas') : '🗒️'}</span>
                <div class="concept-box-title">Hojas Raya / Cuadrícula</div>
              </div>
              <div class="concept-box-body">Hojas imprimibles personalizables con raya o cuadro y encabezado propio.</div>
              <span class="dash-tool-cta">Personalizar hojas ›</span>
            </div>
            <div class="concept-box dash-tool-box" data-dash-tool="formularios">
              <div class="dash-tool-head">
                <span class="dash-tool-icon" aria-hidden="true">${ns.ToolArtwork ? ns.ToolArtwork.getMiniIcon('formularios') : '📄'}</span>
                <div class="concept-box-title">Formularios Matemáticos</div>
              </div>
              <div class="concept-box-body">Referencia rápida por tema y compendio general imprimible.</div>
              <span class="dash-tool-cta">Abrir herramienta ›</span>
            </div>
          </div>
        </div>

        <div class="dash-tools-group">
          <div class="dash-tools-group-header">
            <span class="dash-tools-group-title">📈 Gráficas y Notación Matemática</span>
            <span class="dash-tools-group-line" aria-hidden="true"></span>
          </div>
          <div class="dash-tools-grid">
            <div class="concept-box dash-tool-box" data-dash-tool="graficador">
              <div class="dash-tool-head">
                <span class="dash-tool-icon" aria-hidden="true">${ns.ToolArtwork ? ns.ToolArtwork.getMiniIcon('graficador') : '📈'}</span>
                <div class="concept-box-title">Graficador de Funciones</div>
              </div>
              <div class="concept-box-body">Curvas múltiples, rectas tangentes, derivadas e integrales sombreadas.</div>
              <span class="dash-tool-cta">Abrir herramienta ›</span>
            </div>
            <div class="concept-box dash-tool-box" data-dash-tool="editor">
              <div class="dash-tool-head">
                <span class="dash-tool-icon" aria-hidden="true">${ns.ToolArtwork ? ns.ToolArtwork.getMiniIcon('editor') : '∑'}</span>
                <div class="concept-box-title">Editor de Expresiones</div>
              </div>
              <div class="concept-box-body">Construye fórmulas con fracciones, raíces, límites, derivadas e integrales.</div>
              <span class="dash-tool-cta">Abrir herramienta ›</span>
            </div>
          </div>
        </div>

        <div class="dash-tools-group">
          <div class="dash-tools-group-header">
            <span class="dash-tools-group-title">🧮 Cálculo y Resolución Guiada Simbólica</span>
            <span class="dash-tools-group-line" aria-hidden="true"></span>
          </div>
          <div class="dash-tools-grid">
            <div class="concept-box dash-tool-box" data-dash-tool="solucionador">
              <div class="dash-tool-head">
                <span class="dash-tool-icon" aria-hidden="true">${ns.ToolArtwork ? ns.ToolArtwork.getMiniIcon('solucionador') : '🧭'}</span>
                <div class="concept-box-title">Resolución Guiada por Métodos</div>
              </div>
              <div class="concept-box-body">Derivadas, tangentes, factorización, Ruffini y ecuaciones paso a paso.</div>
              <span class="dash-tool-cta">Abrir herramienta ›</span>
            </div>
            <div class="concept-box dash-tool-box" data-dash-tool="calculadora">
              <div class="dash-tool-head">
                <span class="dash-tool-icon" aria-hidden="true">${ns.ToolArtwork ? ns.ToolArtwork.getMiniIcon('calculadora') : '🧮'}</span>
                <div class="concept-box-title">Calculadora Científica</div>
              </div>
              <div class="concept-box-body">Trigonometría DEG/RAD, logaritmos, factoriales, memorias e historial.</div>
              <span class="dash-tool-cta">Abrir herramienta ›</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Secciones secundarias colapsables para mantener el Panel Principal ligero -->
      <details class="study-accordion dash-secondary-accordion" ${isCompactViewport ? '' : 'open'}>
        <summary class="study-accordion-summary">
          <div class="study-accordion-head">
            <span class="study-accordion-icon" aria-hidden="true">🧭</span>
            <div class="study-accordion-titles">
              <div class="study-accordion-title-line">
                <span class="study-accordion-title">Rutas de Aprendizaje Sugeridas</span>
              </div>
              <span class="study-accordion-subtitle">Itinerarios ordenados con prerrequisitos explícitos</span>
            </div>
          </div>
          <span class="study-accordion-chevron" aria-hidden="true">▾</span>
        </summary>
        <div class="study-accordion-body">
          <div class="routes-grid">
            ${routes.map((route) => `
              <article class="route-card">
                <div class="route-card-header">
                  <span class="route-badge">${route.badge}</span>
                  <h3 class="route-title">${route.title}</h3>
                  <p class="route-desc">${route.description}</p>
                </div>
                <div class="route-steps-chain">
                  ${route.steps.map((st, idx) => `
                    <div class="route-step-wrap">
                      ${idx > 0 ? '<span class="route-step-arrow" aria-hidden="true">→</span>' : ''}
                      <button type="button" class="route-step-btn" data-route-subj="${st.subjectId}">
                        <span class="route-step-top">
                          <span>${st.symbol} ${st.name}</span>
                          <span class="route-step-pct">${st.percentage}%</span>
                        </span>
                        <span class="route-step-prereq">${st.prereqLabel}</span>
                      </button>
                    </div>
                  `).join('')}
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </details>

      <details class="study-accordion dash-secondary-accordion">
        <summary class="study-accordion-summary">
          <div class="study-accordion-head">
            <span class="study-accordion-icon" aria-hidden="true">📌</span>
            <div class="study-accordion-titles">
              <div class="study-accordion-title-line">
                <span class="study-accordion-title">Seguimiento: Temas Pendientes (${stats.pendingTopics.length}), Evaluaciones y Actividad</span>
              </div>
              <span class="study-accordion-subtitle">Despliega para consultar temas pendientes y calificaciones</span>
            </div>
          </div>
          <span class="study-accordion-chevron" aria-hidden="true">▾</span>
        </summary>
        <div class="study-accordion-body">
          <div class="two-col-grid">
            <div class="content-card dash-section-card">
              <h3>📌 Temas Pendientes (${stats.pendingTopics.length})</h3>
              ${stats.pendingTopics.length ? `
                <div class="dash-pending-list">
                  ${stats.pendingTopics.slice(0, 8).map((pt) => `
                    <div class="dash-pending-item">
                      <div>
                        <div class="dash-pending-title">${pt.topicTitle}</div>
                        <div class="dash-pending-meta">
                          <strong>${pt.subjectName}</strong> · Ejercicios: ${pt.exDone ?? pt.solvedCount ?? 0}/${pt.exTotal ?? pt.totalCount ?? 0} · Evaluación: ${pt.quizDone ? '✓ Superada' : 'Pendiente'}
                        </div>
                      </div>
                      <button class="btn btn-outline btn-sm" data-open-pending-subj="${pt.subjectId}" data-open-pending-topic="${pt.topicId}">
                        Estudiar →
                      </button>
                    </div>
                  `).join('')}
                </div>
              ` : `
                <div class="feedback-banner success">
                  🎉 ¡Felicidades! Has completado todos los temas, ejercicios y evaluaciones de la plataforma.
                </div>
              `}
            </div>

            <div class="content-card dash-activity-card">
              <div>
                <h3>🏆 Resultados de Evaluaciones y Actividad</h3>
                ${stats.quizResultsList && stats.quizResultsList.length ? `
                  <div class="dash-subblock">
                    <div class="dash-subblock-label">Calificaciones de Evaluaciones:</div>
                    <div class="dash-quiz-list">
                      ${stats.quizResultsList.map((qr) => `
                        <div class="dash-quiz-item">
                          <span><strong>${qr.subjectName}:</strong> ${qr.topicTitle}</span>
                          <span class="badge-level ${qr.percentage >= 80 ? 'basico' : 'intermedio'}">${qr.percentage}% (${qr.score}/${qr.total})</span>
                        </div>
                      `).join('')}
                    </div>
                  </div>
                ` : `
                  <p class="theory-paragraph">
                    Aún no has enviado evaluaciones de tema. Completa la pestaña Evaluación de cualquier lección para registrar tus calificaciones aquí.
                  </p>
                `}

                ${stats.recentActivity.length ? `
                  <div class="dash-subblock-label muted">Historial Reciente:</div>
                  <ul class="dash-activity-list">
                    ${stats.recentActivity.slice(0, 4).map((act) => `
                      <li class="dash-activity-item">
                        <span class="dash-activity-title">${act.title}</span>
                        <span class="dash-activity-xp">+${act.xp} XP</span>
                      </li>
                    `).join('')}
                  </ul>
                ` : ''}
              </div>

              <div class="dash-reset-bar">
                <span class="dash-storage-note">Progreso guardado localmente en este dispositivo</span>
                <button type="button" class="btn btn-outline btn-sm" id="btn-open-data-settings">⚙️ Gestionar en Ajustes</button>
              </div>
            </div>
          </div>
        </div>
      </details>
    `;

    function bindMapEventsDelegated() {
      const mapGrid = main.querySelector('#dash-modules-map-grid');
      if (!mapGrid || mapGrid.dataset.delegated === '1') return;
      mapGrid.dataset.delegated = '1';
      mapGrid.addEventListener('click', (ev) => {
        const target = ev.target && typeof ev.target.closest === 'function' ? ev.target : null;
        if (!target) return;

        const openBtn = target.closest('[data-map-open-subj]');
        if (openBtn && mapGrid.contains(openBtn)) {
          haptic('light');
          const sId = openBtn.getAttribute('data-map-open-subj');
          const tId = openBtn.getAttribute('data-map-open-topic') || null;
          const tTab = openBtn.getAttribute('data-map-open-tab') || 'teoria';
          openSubject(sId, tId, tTab);
          return;
        }

        const jumpBtn = target.closest('[data-jump-subject]');
        if (jumpBtn && mapGrid.contains(jumpBtn)) {
          haptic('light');
          const sId = jumpBtn.getAttribute('data-jump-subject');
          const tId = jumpBtn.getAttribute('data-jump-topic') || null;
          openSubject(sId, tId, 'teoria');
          return;
        }

        const summaryEl = target.closest('details.module-map-card > summary');
        if (summaryEl && mapGrid.contains(summaryEl)) {
          haptic('confirm');
        }
      });
    }

    main.querySelector('#btn-open-study-plan')?.addEventListener('click', () => {
      haptic('light');
      if (ns.StudyPlans && typeof ns.StudyPlans.openPlanSelectorModal === 'function') {
        ns.StudyPlans.openPlanSelectorModal({
          onSelect: () => {
            if (typeof onRefreshDashboard === 'function') onRefreshDashboard();
          }
        });
      }
    });

    main.querySelector('#btn-dash-quick-continue')?.addEventListener('click', () => {
      haptic('confirm');
      openSubject(lastSubj.id, lastTopic.id, 'teoria');
    });
    main.querySelector('#btn-dash-quick-stats')?.addEventListener('click', () => {
      haptic('light');
      openTool('estadisticas');
    });
    main.querySelector('#btn-dash-diag-next-step')?.addEventListener('click', () => {
      haptic('confirm');
      if (!nextDiagStep) return;
      if (nextDiagStep.subjectId && nextDiagStep.topicId) {
        openSubject(nextDiagStep.subjectId, nextDiagStep.topicId, nextDiagStep.tab || 'teoria');
      } else {
        openTool('diagnostico');
      }
    });
    main.querySelectorAll('[data-dash-spaced-subj]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        openSubject(btn.getAttribute('data-dash-spaced-subj'), btn.getAttribute('data-dash-spaced-topic'), 'ejercicios');
      });
    });
    main.querySelectorAll('[data-dash-bm-kind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        const kind = btn.getAttribute('data-dash-bm-kind');
        const sId = btn.getAttribute('data-dash-bm-subj');
        const tId = btn.getAttribute('data-dash-bm-topic');
        if (kind === 'formula') {
          openTool('formularios', sId || null);
        } else if (sId && tId) {
          openSubject(sId, tId, 'teoria');
        }
      });
    });

    main.querySelector('#btn-hero-continue')?.addEventListener('click', () => {
      haptic('confirm');
      openSubject(lastSubj.id, lastTopic.id);
    });
    main.querySelector('#btn-hero-daily-practice')?.addEventListener('click', () => openTool('practica-diaria'));
    main.querySelectorAll('[data-dash-daily-goal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        const g = Number(btn.getAttribute('data-dash-daily-goal')) || 60;
        const applyGoal = () => {
          if (ns.Gamification && typeof ns.Gamification.setDailyGoal === 'function') {
            ns.Gamification.setDailyGoal(g);
          } else if (ns.Storage && typeof ns.Storage.setDailyGoalXp === 'function') {
            ns.Storage.setDailyGoalXp(g);
          }
          if (typeof onRefreshDashboard === 'function') onRefreshDashboard();
        };
        const confirmMsg = `Tu meta diaria de ${g} XP/día quedará fijada durante 7 días y no podrás cambiarla hasta que pase una semana. ¿Deseas confirmarla?`;
        if (typeof openAppConfirmDialog === 'function') {
          openAppConfirmDialog({
            title: 'Confirmar meta diaria semanal',
            message: confirmMsg,
            confirmText: `Fijar ${g} XP/día`,
            cancelText: 'Cancelar',
            returnFocusEl: btn,
            onConfirm: applyGoal
          });
        } else if (typeof window !== 'undefined' && typeof window.confirm === 'function') {
          if (window.confirm(confirmMsg)) applyGoal();
        } else {
          applyGoal();
        }
      });
    });

    main.querySelector('#btn-morning-practice')?.addEventListener('click', () => {
      if (ns.MorningNotifications) ns.MorningNotifications.markDeliveredToday();
      openTool('practica-diaria', { autoStart: true });
    });
    main.querySelector('#btn-morning-dismiss')?.addEventListener('click', () => {
      haptic('light');
      if (ns.MorningNotifications) ns.MorningNotifications.markDeliveredToday();
      main.querySelector('#dash-morning-banner')?.remove();
    });
    main.querySelector('#btn-morning-disable')?.addEventListener('click', async () => {
      haptic('light');
      if (ns.MorningNotifications) await ns.MorningNotifications.setEnabled(false);
      main.querySelector('#dash-morning-banner')?.remove();
    });

    main.querySelector('#btn-hero-map')?.addEventListener('click', () => {
      haptic('light');
      document.getElementById('dash-curriculum-map')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    main.querySelector('#btn-dash-diagnostic-route')?.addEventListener('click', () => openTool('diagnostico'));
    main.querySelector('#btn-hero-cuaderno')?.addEventListener('click', () => openTool('cuaderno'));
    main.querySelector('#btn-hero-prepmat')?.addEventListener('click', () => openTool('prepmat'));
    main.querySelector('#btn-hero-tour')?.addEventListener('click', () => startWelcomeTour({ manual: true }));
    main.querySelector('#btn-continue-exercises')?.addEventListener('click', () => openSubject(lastSubj.id, lastTopic.id, 'ejercicios'));

    main.querySelectorAll('[data-route-subj]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        openSubject(btn.getAttribute('data-route-subj'));
      });
    });

    const mapFilterInp = main.querySelector('#dash-map-filter');
    const mapGridEl = main.querySelector('#dash-modules-map-grid');
    if (mapFilterInp && mapGridEl) {
      let mapFilterTimer = null;
      mapFilterInp.addEventListener('input', () => {
        appState.dashboardMapQuery = mapFilterInp.value;
        if (mapFilterTimer) clearTimeout(mapFilterTimer);
        mapFilterTimer = setTimeout(() => {
          mapGridEl.innerHTML = renderMapCardsHtml();
        }, 140);
      });
    }

    main.querySelectorAll('[data-index-mode-btn], [data-index-mode]').forEach((btn) => {
      if (btn.dataset.indexModeBound === '1') return;
      btn.dataset.indexModeBound = '1';
      btn.addEventListener('click', () => {
        haptic('light');
        const nextMode = btn.getAttribute('data-index-mode-btn') || btn.getAttribute('data-index-mode') || 'path';
        appState.dashboardIndexMode = nextMode;
        ns.StudyPlans?.setIndexMode?.(nextMode);
        main.querySelectorAll('[data-index-mode-btn], [data-index-mode]').forEach((b) => {
          const bMode = b.getAttribute('data-index-mode-btn') || b.getAttribute('data-index-mode');
          const isAct = bMode === nextMode;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-pressed', isAct ? 'true' : 'false');
        });
        if (mapGridEl) {
          mapGridEl.className = 'modules-map-alt-wrap';
          mapGridEl.innerHTML = renderMapCardsHtml();
        }
      });
    });

    main.querySelectorAll('[data-map-block]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        appState.dashboardBlockFilter = btn.getAttribute('data-map-block') || 'todos';
        main.querySelectorAll('[data-map-block]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        if (mapGridEl) {
          mapGridEl.innerHTML = renderMapCardsHtml();
        }
      });
    });

    bindMapEventsDelegated();

    main.querySelectorAll('[data-open-pending-subj]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openSubject(btn.getAttribute('data-open-pending-subj'), btn.getAttribute('data-open-pending-topic'));
      });
    });

    main.querySelectorAll('[data-dash-tool]').forEach((box) => {
      box.addEventListener('click', () => {
        const toolId = box.getAttribute('data-dash-tool');
        const tabPreset = box.getAttribute('data-dash-tool-tab');
        openTool(toolId, tabPreset ? { tab: tabPreset } : null);
      });
    });
    makeKeyboardClickable(main, '.dash-tool-box[data-dash-tool]');

    main.querySelector('#btn-open-data-settings')?.addEventListener('click', () => {
      haptic('light');
      document.getElementById('btn-open-settings')?.click();
    });

    enhanceHorizontalScrollStrips(main);
    scrollPageToTop();
  }

  ns.Views.Dashboard = {
    renderDashboardView
  };
})(window.MatInteractiva);
