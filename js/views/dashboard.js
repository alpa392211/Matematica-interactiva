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
    const lastSubj = curriculum.find((s) => s.id === stats.lastVisited.subjectId) || curriculum[0];
    const lastTopic = lastSubj.topics.find((t) => t.id === stats.lastVisited.topicId) || lastSubj.topics[0];

    const idxHelper = ns.CurriculumIndex;
    const allEntries = idxHelper ? idxHelper.buildCurriculumEntries(curriculum, enrichedStats) : [];
    const routes = idxHelper ? idxHelper.buildSuggestedRoutes(curriculum, enrichedStats) : [];
    const blocks = idxHelper ? idxHelper.BLOCKS : [];
    const totalMethodsCount = curriculum.reduce(
      (acc, s) => acc + s.topics.reduce((tAcc, t) => tAcc + (ns.getTopicMethods ? ns.getTopicMethods(t).length : (t.methods || t.solvingApproaches || []).length), 0),
      0
    );

    const isCompactViewport = typeof window !== 'undefined' && window.innerWidth < 768;

    if (!appState.dashboardIndexMode) {
      appState.dashboardIndexMode = 'classic'; // 'classic' | 'levels' | 'catalog'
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
            <p class="theory-paragraph no-margin">No se encontraron materias ni temas que coincidan con "${appState.dashboardMapQuery}".</p>
          </div>
        `;
      }

      const mode = appState.dashboardIndexMode || 'classic';

      /* Perspectiva 2: Mapa Visual por Bloques y Niveles */
      if (mode === 'levels') {
        const grouped = new Map();
        for (const entry of filtered) {
          const bKey = entry.blockId || 'otros';
          if (!grouped.has(bKey)) {
            grouped.set(bKey, { label: entry.blockLabel || 'Bloque', items: [] });
          }
          grouped.get(bKey).items.push(entry);
        }
        return `
          <div class="idx-levels-stack">
            ${Array.from(grouped.entries()).map(([bKey, group]) => {
              const bTopics = group.items.reduce((acc, e) => acc + e.topics.length, 0);
              return `
                <div class="idx-level-band" data-level-block="${bKey}">
                  <div class="idx-level-band-head">
                    <h3 class="idx-level-band-title">${group.label}</h3>
                    <span class="map-meta-pill">${group.items.length} materias · ${bTopics} temas</span>
                  </div>
                  <div class="idx-level-cards-grid">
                    ${group.items.map((entry) => `
                      <article class="idx-level-card" style="--module-color: ${entry.color}">
                        <div class="idx-level-card-top">
                          <span class="module-map-symbol" aria-hidden="true">${entry.symbol}</span>
                          <div class="idx-level-card-titles">
                            <strong>${entry.name}</strong>
                            <small>${entry.levelTag} · ${entry.stats.percentage || 0}% avance</small>
                          </div>
                          <button type="button" class="btn btn-outline btn-sm" data-map-open-subj="${entry.id}" data-map-open-topic="${entry.topics[0] ? entry.topics[0].id : ''}" data-map-open-tab="teoria">
                            Entrar →
                          </button>
                        </div>
                        <div class="idx-level-topic-chips">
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
                </div>
              `;
            }).join('')}
          </div>
        `;
      }

      /* Perspectiva 3: Catálogo / Tabla Rápida Escaneable */
      if (mode === 'catalog') {
        const rows = [];
        for (const entry of filtered) {
          for (const t of entry.topics) {
            rows.push({ entry, t });
          }
        }
        return `
          <div class="idx-catalog-wrap content-card">
            <div class="idx-catalog-meta">
              Mostrando <strong>${rows.length} temas</strong> en <strong>${filtered.length} materias</strong>
            </div>
            <div class="idx-catalog-list">
              ${rows.map(({ entry, t }) => `
                <div class="idx-catalog-row" style="--module-color: ${entry.color}">
                  <div class="idx-catalog-main">
                    <span class="idx-catalog-subj-pill" style="background: ${entry.color};">${entry.symbol} ${entry.name}</span>
                    <button type="button" class="idx-catalog-topic-btn" data-map-open-subj="${entry.id}" data-map-open-topic="${t.id}" data-map-open-tab="teoria">
                      ${t.orderNum}. ${t.title}
                    </button>
                    <span class="map-topic-status ${t.studied ? 'done' : ''}">${t.studied ? '✓ Estudiado' : `~${t.estMinutes} min`}</span>
                  </div>
                  <div class="idx-catalog-actions">
                    <button type="button" class="map-topic-link-btn" data-map-open-subj="${entry.id}" data-map-open-topic="${t.id}" data-map-open-tab="teoria">📖 Teoría</button>
                    <button type="button" class="map-topic-link-btn" data-map-open-subj="${entry.id}" data-map-open-topic="${t.id}" data-map-open-tab="ejemplos">🔍 Ej. (${t.examplesCount})</button>
                    <button type="button" class="map-topic-link-btn" data-map-open-subj="${entry.id}" data-map-open-topic="${t.id}" data-map-open-tab="ejercicios">✏️ Práctica (${t.exercisesCount})</button>
                    <button type="button" class="map-topic-link-btn" data-map-print-subj="${entry.id}" data-map-print-topic="${t.id}">🖨️ A lápiz</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }

      /* Perspectiva 4: Camino Interactivo (Estilo Duolingo con Coronas y Nodos) */
      if (mode === 'path') {
        const storageSt = ns.Storage ? ns.Storage.getState() : {};
        return `
          <div class="duo-path-stack">
            ${filtered.map((entry, uIdx) => {
              const subjObj = curriculum.find((s) => s.id === entry.id);
              const rawTopics = subjObj ? subjObj.topics : [];
              return `
                <section class="duo-unit-card" style="--module-color: ${entry.color}">
                  <header class="duo-unit-head">
                    <div>
                      <span class="duo-unit-kicker">Unidad ${uIdx + 1} · ${entry.blockLabel}</span>
                      <h3 class="duo-unit-title">${entry.symbol} ${entry.name}</h3>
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

      /* Perspectiva 1 (Predeterminada): Vista Clásica Actual por Materia */
      const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
      const forceOpen = Boolean(appState.dashboardMapQuery.trim()) || appState.dashboardBlockFilter !== 'todos';

      return filtered.map((entry) => {
        const shouldOpen = isDesktop || forceOpen || entry.id === lastSubj.id;
        return `
          <details class="module-map-card" style="--module-color: ${entry.color}" data-card-subject="${entry.id}" ${shouldOpen ? 'open' : ''}>
            <summary class="module-map-summary">
              <div class="module-map-summary-top">
                <div class="module-map-summary-left">
                  <div class="module-map-symbol" aria-hidden="true">${entry.symbol}</div>
                  <div class="module-map-title-group">
                    <div class="module-map-title">${entry.name}</div>
                    <div class="module-map-block">${entry.blockLabel}</div>
                  </div>
                </div>
                <span class="module-map-chevron" aria-hidden="true">▾</span>
              </div>

              <div class="module-map-meta-badges">
                <span class="map-meta-pill">${entry.topics.length} temas</span>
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
      }).join('');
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

    const showMorningBanner = Boolean(
      ns.MorningNotifications &&
      typeof ns.MorningNotifications.shouldShowMorningBannerToday === 'function' &&
      ns.MorningNotifications.shouldShowMorningBannerToday()
    );
    const morningMsg = showMorningBanner
      ? ns.MorningNotifications.getDailyMessage(null, ns.MorningNotifications.getSettings().style)
      : null;
    const renderRichSafe = (t) => (ns.MathRenderer && ns.MathRenderer.formatRichText ? ns.MathRenderer.formatRichText(t) : t);

    main.innerHTML = `
      ${morningMsg ? `
        <section class="content-card morning-banner-card" id="dash-morning-banner" aria-label="Motivación matemática matutina">
          <div class="morning-banner-main">
            <div class="morning-banner-title">${morningMsg.title}</div>
            <div class="morning-banner-body">${renderRichSafe(morningMsg.body)}</div>
            ${morningMsg.answer ? `
              <details class="morning-banner-answer">
                <summary>👁️ Ver respuesta del micro-reto</summary>
                <div class="morning-banner-answer-body">${renderRichSafe(morningMsg.answer)}</div>
              </details>
            ` : ''}
          </div>
          <div class="morning-banner-actions">
            <button type="button" class="btn btn-primary btn-sm" id="btn-morning-practice">🔥 Práctica (3 min)</button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-morning-dismiss">✓ Listo hoy</button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-morning-disable" title="Desactivar notificaciones matutinas">🔕 Desactivar</button>
          </div>
        </section>
      ` : ''}

      <!-- Banner de Bienvenida -->
      <section class="hero-banner">
        <div class="hero-content">
          <div class="hero-badge">
            <span>${stats.rank.badge} Nivel ${levelInfo.level} · ${stats.rank.title} · 🔥 Racha: ${stats.streakDays} ${stats.streakDays === 1 ? 'día' : 'días'} · 🛡️ ×${stats.streakFreezes ?? 1}</span>
          </div>
          <h1 class="hero-title">Bienvenido a ${getAppName()}</h1>
          <p class="hero-description">
            Estudia desde Expresiones Formales y Aritmética hasta Cálculo eligiendo tu método (${totalMethodsCount} formas de resolver),
            con modo de práctica diaria, motor simbólico, graficador, PrepMat, formularios y cuadernos imprimibles.
          </p>
          <div class="hero-actions">
            <div class="hero-primary-row">
              <button type="button" class="btn btn-white" id="btn-hero-daily-practice">
                🔥 Práctica Diaria (3 min)
              </button>
              <button type="button" class="btn btn-glass" id="btn-hero-continue">
                ▶ Continuar: ${lastSubj.name} — ${lastTopic.title}
              </button>
            </div>
            <details class="hero-more-menu" id="hero-more-menu">
              <summary class="btn btn-glass hero-more-toggle" id="btn-hero-more-toggle">
                <span>☰ Accesos rápidos y herramientas</span>
                <span class="hero-more-chevron" aria-hidden="true">▾</span>
              </summary>
              <div class="hero-more-panel">
                <button type="button" class="btn btn-hero-prepmat-featured" id="btn-hero-prepmat">
                  <span class="hero-prepmat-label">🎓 PrepMat · Exámenes</span>
                  <span class="hero-prepmat-tag">PRO</span>
                </button>
                <div class="hero-more-divider" aria-hidden="true"></div>
                <div class="hero-more-links-grid">
                  <button type="button" class="btn btn-glass" id="btn-hero-map">
                    🗺️ Mapa Curricular (${curriculum.length} materias · ${stats.totalTopics} temas)
                  </button>
                  <button type="button" class="btn btn-glass" id="btn-hero-cuaderno">
                    🖨️ Cuaderno a Lápiz (30 ej.)
                  </button>
                  <button type="button" class="btn btn-glass" id="btn-hero-solver">
                    🧭 Solucionador Simbólico
                  </button>
                  <button type="button" class="btn btn-glass" id="btn-hero-graph">
                    📈 Graficador
                  </button>
                  <button type="button" class="btn btn-glass" id="btn-hero-calc">
                    🧮 Calculadora
                  </button>
                  <button type="button" class="btn btn-glass" id="btn-hero-formulas">
                    📄 Formularios
                  </button>
                  <button type="button" class="btn btn-glass" id="btn-hero-tour">
                    🎬 Recorrido de bienvenida
                  </button>
                </div>
              </div>
            </details>
          </div>
        </div>
      </section>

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

            <div class="duo-goal-picker" role="group" aria-label="Elegir meta diaria de XP">
              <span class="duo-goal-picker-label">Meta diaria:</span>
              ${[30, 60, 100, 150].map((g) => `
                <button type="button" class="diff-pill ${dailyGoalXp === g ? 'active' : ''}" data-dash-daily-goal="${g}">${g} XP</button>
              `).join('')}
            </div>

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
              <button type="button" class="btn btn-primary btn-sm" id="btn-hub-daily-practice">🚀 Practicar</button>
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
          </div>
        </div>
      </section>

      <!-- Continuar donde lo dejaste + Progreso Global -->
      <section class="continue-learning-bar" aria-label="Continuar aprendizaje">
        <div class="continue-learning-info">
          <span class="continue-kicker">Continuar donde lo dejaste · Progreso Global ${stats.globalPercentage}%</span>
          <div class="continue-topic-title">${lastSubj.name}: ${lastTopic.title}</div>
          <div class="continue-meta-row">
            <span>${stats.studiedTopicsCount}/${stats.totalTopics} temas estudiados</span>
            <span>·</span>
            <span>${stats.totalSolved}/${stats.totalExercises} ejercicios resueltos</span>
            <span>·</span>
            <span>${stats.totalQuizzesDone}/${stats.totalTopics} evaluaciones</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${stats.globalPercentage}%"></div>
          </div>
        </div>
        <div class="continue-actions">
          <button type="button" class="btn btn-primary" id="btn-continue-theory">▶ Ir al Tema</button>
          <button type="button" class="btn btn-outline" id="btn-continue-exercises">✏️ Practicar Ejercicios</button>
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
        <div class="section-header idx-section-header-flex">
          <div>
            <h2 class="section-title">🗺️ Índice Completo de Materias y Temas (${curriculum.length} Materias · ${stats.totalTopics} Temas)</h2>
            <p class="section-subtitle">Conserva el índice clásico o cambia de perspectiva: Por Niveles, Catálogo Rápido o Camino de Práctica.</p>
          </div>
          <div class="idx-perspective-switch" role="group" aria-label="Cambiar perspectiva del índice">
            <button type="button" class="idx-view-btn ${appState.dashboardIndexMode === 'classic' ? 'active' : ''}" data-index-mode="classic" aria-pressed="${appState.dashboardIndexMode === 'classic'}">
              🗂️ Clásico
            </button>
            <button type="button" class="idx-view-btn ${appState.dashboardIndexMode === 'path' ? 'active' : ''}" data-index-mode="path" aria-pressed="${appState.dashboardIndexMode === 'path'}">
              🛤️ Camino
            </button>
            <button type="button" class="idx-view-btn ${appState.dashboardIndexMode === 'levels' ? 'active' : ''}" data-index-mode="levels" aria-pressed="${appState.dashboardIndexMode === 'levels'}">
              🧭 Por Niveles
            </button>
            <button type="button" class="idx-view-btn ${appState.dashboardIndexMode === 'catalog' ? 'active' : ''}" data-index-mode="catalog" aria-pressed="${appState.dashboardIndexMode === 'catalog'}">
              📋 Catálogo Rápido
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

        <div class="${appState.dashboardIndexMode === 'classic' ? 'modules-map-grid' : 'modules-map-alt-wrap'}" id="dash-modules-map-grid">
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
              <span class="dash-prepmat-meta-pill">9 ramas · Bachillerato &amp; Licenciatura</span>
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
                <span class="dash-tool-icon" aria-hidden="true">🖨️</span>
                <div class="concept-box-title">Cuaderno Imprimible (A Lápiz)</div>
              </div>
              <div class="concept-box-body">Selector manual de 30 ejercicios (directos y aplicados · 1, 2, 4, 6 u 8/hoja) + solucionario paso a paso impreso aparte.</div>
              <span class="dash-tool-cta">Abrir cuaderno ›</span>
            </div>
            <div class="concept-box dash-tool-box" data-dash-tool="cuaderno" data-dash-tool-tab="milimetrica">
              <div class="dash-tool-head">
                <span class="dash-tool-icon" aria-hidden="true">📐</span>
                <div class="concept-box-title">Hojas Milimétricas Imprimibles</div>
              </div>
              <div class="concept-box-body">Tamaños Carta, A4 y Oficio; cuadrícula en hoja completa (con margen) o en área específica, con 5 plantillas técnicas.</div>
              <span class="dash-tool-cta">Imprimir milimétricas ›</span>
            </div>
            <div class="concept-box dash-tool-box" data-dash-tool="cuaderno" data-dash-tool-tab="procedimiento">
              <div class="dash-tool-head">
                <span class="dash-tool-icon" aria-hidden="true">📋</span>
                <div class="concept-box-title">Hoja de Procedimiento Paso a Paso</div>
              </div>
              <div class="concept-box-body">Plantilla estructurada y ordenada para desarrollar cualquier ejercicio: datos, fórmulas, pasos numerados, justificación y verificación.</div>
              <span class="dash-tool-cta">Abrir plantilla ›</span>
            </div>
            <div class="concept-box dash-tool-box" data-dash-tool="cuaderno" data-dash-tool-tab="hojas">
              <div class="dash-tool-head">
                <span class="dash-tool-icon" aria-hidden="true">🗒️</span>
                <div class="concept-box-title">Hojas para Imprimir (Raya / Cuadrícula)</div>
              </div>
              <div class="concept-box-body">Hojas listas para imprimir con raya, cuadro pequeño o cuadro grande en varios diseños y colores, con tu nombre, fecha y tipo de letra.</div>
              <span class="dash-tool-cta">Personalizar hojas ›</span>
            </div>
            <div class="concept-box dash-tool-box" data-dash-tool="formularios">
              <div class="dash-tool-head">
                <span class="dash-tool-icon" aria-hidden="true">📄</span>
                <div class="concept-box-title">Formularios Matemáticos</div>
              </div>
              <div class="concept-box-body">Hojas de referencia por tema y compendio general listas para imprimir en tamaño carta o PDF.</div>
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
                <span class="dash-tool-icon" aria-hidden="true">📈</span>
                <div class="concept-box-title">Graficador de Funciones</div>
              </div>
              <div class="concept-box-body">Traza curvas múltiples, rectas tangentes, derivadas e integrales definidas sombreadas.</div>
              <span class="dash-tool-cta">Abrir herramienta ›</span>
            </div>
            <div class="concept-box dash-tool-box" data-dash-tool="editor">
              <div class="dash-tool-head">
                <span class="dash-tool-icon" aria-hidden="true">∑</span>
                <div class="concept-box-title">Editor de Expresiones</div>
              </div>
              <div class="concept-box-body">Construye fórmulas con fracciones, raíces, límites, derivadas e integrales en tiempo real.</div>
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
                <span class="dash-tool-icon" aria-hidden="true">🧭</span>
                <div class="concept-box-title">Resolución Guiada por Métodos</div>
              </div>
              <div class="concept-box-body">Derivada simbólica, tangente y normal, factorización, Ruffini, racionalización y ecuaciones paso a paso.</div>
              <span class="dash-tool-cta">Abrir herramienta ›</span>
            </div>
            <div class="concept-box dash-tool-box" data-dash-tool="calculadora">
              <div class="dash-tool-head">
                <span class="dash-tool-icon" aria-hidden="true">🧮</span>
                <div class="concept-box-title">Calculadora Científica</div>
              </div>
              <div class="concept-box-body">Funciones trigonométricas en DEG/RAD, logaritmos, factoriales, memorias e historial.</div>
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
              <span class="study-accordion-subtitle">Despliega para consultar historial detallado o reiniciar progreso</span>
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
                <span class="dash-storage-note">Progreso guardado en localStorage</span>
                <button class="btn btn-outline btn-sm" id="btn-reset-progress">Reiniciar Progreso</button>
              </div>
            </div>
          </div>
        </div>
      </details>
    `;

    function bindMapEvents() {
      const mapGrid = main.querySelector('#dash-modules-map-grid');
      if (!mapGrid) return;
      mapGrid.querySelectorAll('[data-map-open-subj]').forEach((btn) => {
        btn.addEventListener('click', () => {
          haptic('light');
          const sId = btn.getAttribute('data-map-open-subj');
          const tId = btn.getAttribute('data-map-open-topic') || null;
          const tTab = btn.getAttribute('data-map-open-tab') || 'teoria';
          openSubject(sId, tId, tTab);
        });
      });
      mapGrid.querySelectorAll('[data-map-print-subj]').forEach((btn) => {
        btn.addEventListener('click', () => {
          haptic('light');
          const sId = btn.getAttribute('data-map-print-subj');
          const tId = btn.getAttribute('data-map-print-topic') || 'todos';
          openTool('cuaderno', { subjectId: sId, topicId: tId, tab: 'ejercicios' });
        });
      });
      mapGrid.querySelectorAll('details.module-map-card > summary').forEach((sum) => {
        sum.addEventListener('click', () => haptic('confirm'));
      });
    }

    main.querySelector('#btn-hero-continue')?.addEventListener('click', () => {
      haptic('confirm');
      openSubject(lastSubj.id, lastTopic.id);
    });
    main.querySelector('#btn-hero-daily-practice')?.addEventListener('click', () => openTool('practica-diaria'));
    main.querySelector('#btn-hub-daily-practice')?.addEventListener('click', () => openTool('practica-diaria', { autoStart: true }));
    main.querySelectorAll('[data-dash-daily-goal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        const g = Number(btn.getAttribute('data-dash-daily-goal')) || 60;
        if (ns.Storage && typeof ns.Storage.setDailyGoalXp === 'function') {
          ns.Storage.setDailyGoalXp(g);
        }
        if (typeof onRefreshDashboard === 'function') onRefreshDashboard();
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
    main.querySelector('#btn-hero-cuaderno')?.addEventListener('click', () => openTool('cuaderno'));
    main.querySelector('#btn-hero-prepmat')?.addEventListener('click', () => openTool('prepmat'));
    main.querySelector('#btn-hero-solver')?.addEventListener('click', () => openTool('solucionador'));
    main.querySelector('#btn-hero-graph')?.addEventListener('click', () => openTool('graficador'));
    main.querySelector('#btn-hero-calc')?.addEventListener('click', () => openTool('calculadora'));
    main.querySelector('#btn-hero-formulas')?.addEventListener('click', () => openTool('formularios'));
    main.querySelector('#btn-hero-tour')?.addEventListener('click', () => startWelcomeTour({ manual: true }));
    main.querySelector('#btn-continue-theory')?.addEventListener('click', () => openSubject(lastSubj.id, lastTopic.id, 'teoria'));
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
          bindMapEvents();
        }, 140);
      });
    }

    main.querySelectorAll('[data-index-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        haptic('light');
        const nextMode = btn.getAttribute('data-index-mode') || 'classic';
        appState.dashboardIndexMode = nextMode;
        main.querySelectorAll('[data-index-mode]').forEach((b) => {
          const isAct = b.getAttribute('data-index-mode') === nextMode;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-pressed', isAct ? 'true' : 'false');
        });
        if (mapGridEl) {
          mapGridEl.className = nextMode === 'classic' ? 'modules-map-grid' : 'modules-map-alt-wrap';
          mapGridEl.innerHTML = renderMapCardsHtml();
          bindMapEvents();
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
          bindMapEvents();
        }
      });
    });

    bindMapEvents();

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

    main.querySelector('#btn-reset-progress')?.addEventListener('click', (ev) => {
      openAppConfirmDialog({
        title: 'Reiniciar progreso',
        message: '¿Deseas reiniciar a cero tus estadísticas, ejercicios resueltos y puntos XP?',
        confirmText: 'Sí, reiniciar',
        cancelText: 'Cancelar',
        danger: true,
        returnFocusEl: ev.currentTarget,
        onConfirm: () => {
          ns.Storage.resetAllProgress();
          appState.exerciseFeedback = {};
          appState.quizSelections = {};
          appState.quizSubmitted = {};
          if (typeof onRefreshDashboard === 'function') onRefreshDashboard();
        }
      });
    });

    enhanceHorizontalScrollStrips(main);
    scrollPageToTop();
  }

  ns.Views.Dashboard = {
    renderDashboardView
  };
})(window.MatInteractiva);
