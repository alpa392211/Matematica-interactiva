/* ==========================================================================
   MATETIC - Herramienta: Estadísticas, Calendario de Actividad y Favoritos
   Archivo: js/tools/stats-panel.js
   Mapa de calor de actividad (30 / 90 días), dominio por materia,
   evolución en PrepMat y gestor de temas/fórmulas favoritas.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};

(function (ns) {
  'use strict';

  const statsUiState = {
    daysWindow: 30
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getDateKey(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function buildHeatmapData(xpByDate = {}, days = 30, endDate = new Date()) {
    const totalDays = Math.max(7, Math.min(120, Number(days) || 30));
    const map = xpByDate && typeof xpByDate === 'object' ? xpByDate : {};
    const cells = [];
    let activeDays = 0;
    let totalXpWindow = 0;

    for (let i = totalDays - 1; i >= 0; i--) {
      const d = new Date(endDate);
      d.setDate(d.getDate() - i);
      const key = getDateKey(d);
      const xp = Math.max(0, Number(map[key] || 0));
      if (xp > 0) activeDays += 1;
      totalXpWindow += xp;
      let level = 0;
      if (xp >= 120) level = 4;
      else if (xp >= 60) level = 3;
      else if (xp >= 25) level = 2;
      else if (xp > 0) level = 1;
      cells.push({ key, xp, level, dayNum: d.getDate() });
    }

    return { cells, activeDays, totalXpWindow, totalDays };
  }

  function buildPrepMatSparkline(exams) {
    const list = Array.isArray(exams) ? exams.slice(0, 8).reverse() : [];
    if (list.length < 2) return '';
    const w = 260;
    const h = 64;
    const pad = 8;
    const stepX = (w - pad * 2) / Math.max(1, list.length - 1);
    const pts = list.map((ex, idx) => {
      const x = Math.round(pad + idx * stepX);
      const pct = Math.max(0, Math.min(100, Number(ex.percentage || 0)));
      const y = Math.round(h - pad - (pct / 100) * (h - pad * 2));
      return { x, y, pct };
    });
    const poly = pts.map((p) => `${p.x},${p.y}`).join(' ');
    return `
      <svg class="stats-sparkline-svg" viewBox="0 0 ${w} ${h}" aria-label="Evolución de puntajes en PrepMat">
        <polyline fill="none" stroke="var(--primary-500, #4f46e5)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${poly}" />
        ${pts.map((p) => `<circle cx="${p.x}" cy="${p.y}" r="3.5" fill="var(--primary-500, #4f46e5)"><title>${p.pct}%</title></circle>`).join('')}
      </svg>
    `;
  }

  function renderStatsView(container) {
    if (!container) return;
    const curriculum = ns.StudyPlans?.filterSubjects ? ns.StudyPlans.filterSubjects(ns.Curriculum || []) : (ns.Curriculum || []);
    const st = ns.Storage ? ns.Storage.getState() : {};
    const stats = ns.Storage ? ns.Storage.computeProgressStats(curriculum) : { globalPercentage: 0, totalTopics: 0, studiedCount: 0, bySubject: {}, xp: 0, streakDays: 1, bestCombo: 0 };
    const heatmap = buildHeatmapData(st.xpByDate || {}, statsUiState.daysWindow);
    const pmData = ns.PrepMatTool && ns.PrepMatTool.Storage ? ns.PrepMatTool.Storage.getData() : { recentExams: [], totalAnswered: 0, totalCorrect: 0 };
    const recentExams = Array.isArray(pmData.recentExams) ? pmData.recentExams : [];
    const pmAcc = pmData.totalAnswered ? Math.round((pmData.totalCorrect / pmData.totalAnswered) * 100) : 0;
    const bookmarks = ns.Storage && typeof ns.Storage.getBookmarks === 'function' ? ns.Storage.getBookmarks() : [];
    const solvedTotal = Object.keys(st.solvedExercises || {}).length;

    const subjectRows = curriculum.map((s) => {
      const sStat = stats.bySubject[s.id] || { percentage: 0 };
      return { id: s.id, name: s.name, symbol: s.symbol, pct: Number(sStat.percentage || 0) };
    }).sort((a, b) => a.pct - b.pct);

    container.innerHTML = `
      <div class="stats-workspace">
        <header class="subject-header-card">
          <div class="subject-header-top">
            <div class="subject-title-group">
              <div class="subject-big-icon" style="background:var(--primary-600,#4f46e5)">📈</div>
              <div class="subject-title-text">
                <h1>Estadísticas y Actividad</h1>
                <p>Tu calendario de estudio, dominio por materia, evolución en PrepMat y favoritos guardados.</p>
              </div>
            </div>
          </div>
        </header>

        <section class="stats-kpi-grid" aria-label="Resumen de rendimiento">
          <div class="content-card stats-kpi-card">
            <strong>🔥 ${stats.streakDays || 1}</strong>
            <span>Días de racha</span>
          </div>
          <div class="content-card stats-kpi-card">
            <strong>⚡ ${stats.xp || 0} XP</strong>
            <span>Experiencia total</span>
          </div>
          <div class="content-card stats-kpi-card">
            <strong>✓ ${solvedTotal}</strong>
            <span>Ejercicios resueltos</span>
          </div>
          <div class="content-card stats-kpi-card">
            <strong>🎯 ${stats.globalPercentage || 0}%</strong>
            <span>Dominio global</span>
          </div>
        </section>

        <section class="content-card stats-heatmap-card" aria-label="Calendario de actividad">
          <div class="stats-card-head">
            <div>
              <h2>🗓️ Calendario de Actividad</h2>
              <p class="theory-paragraph no-margin" id="stats-heatmap-summary">${heatmap.activeDays} días activos · ${heatmap.totalXpWindow} XP en los últimos ${heatmap.totalDays} días</p>
            </div>
            <div class="ws-density-pills">
              <button type="button" class="ws-pill-btn ${statsUiState.daysWindow === 30 ? 'active is-active' : ''}" data-stats-days="30">30 días</button>
              <button type="button" class="ws-pill-btn ${statsUiState.daysWindow === 90 ? 'active is-active' : ''}" data-stats-days="90">90 días</button>
            </div>
          </div>
          <div class="stats-heatmap-grid" id="stats-heatmap-grid">
            ${heatmap.cells.map((c) => `
              <span class="stats-heat-cell is-l${c.level}" title="${escapeHtml(c.key)}: ${c.xp} XP" aria-label="${escapeHtml(c.key)}: ${c.xp} XP"></span>
            `).join('')}
          </div>
          <div class="stats-heat-legend">
            <span>Menos</span>
            <i class="stats-heat-cell is-l0"></i>
            <i class="stats-heat-cell is-l1"></i>
            <i class="stats-heat-cell is-l2"></i>
            <i class="stats-heat-cell is-l3"></i>
            <i class="stats-heat-cell is-l4"></i>
            <span>Más XP</span>
          </div>
        </section>

        <div class="stats-two-col">
          <section class="content-card stats-subjects-card">
            <h2>📚 Dominio por Materia</h2>
            <div class="stats-subject-bars">
              ${subjectRows.map((row) => `
                <div class="stats-subj-row">
                  <div class="stats-subj-head">
                    <span>${escapeHtml(row.symbol)} ${escapeHtml(row.name)}</span>
                    <strong>${row.pct}%</strong>
                  </div>
                  <div class="stats-subj-bar-row">
                    <div class="progress-track"><div class="progress-fill" style="width:${row.pct}%"></div></div>
                    <button type="button" class="btn btn-outline btn-sm" data-stats-open-subj="${escapeHtml(row.id)}">Estudiar</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>

          <div class="stats-side-stack">
            <section class="content-card stats-prepmat-card">
              <h2>🎓 Evolución en PrepMat</h2>
              ${recentExams.length ? `
                <p class="theory-paragraph no-margin">Precisión histórica: <strong>${pmAcc}%</strong> (${pmData.totalCorrect}/${pmData.totalAnswered} reactivos)</p>
                ${buildPrepMatSparkline(recentExams)}
                <div class="stats-recent-exams">
                  ${recentExams.slice(0, 4).map((ex) => `
                    <div class="stats-exam-mini">
                      <span>${escapeHtml(ex.title)}</span>
                      <strong>${ex.percentage}%</strong>
                    </div>
                  `).join('')}
                </div>
              ` : `
                <p class="theory-paragraph">Aún no realizas simulacros en PrepMat. Cuando completes uno verás tu curva de avance aquí.</p>
                <button type="button" class="btn btn-primary btn-sm" id="btn-stats-open-prepmat">Ir a PrepMat</button>
              `}
            </section>

            <section class="content-card stats-bookmarks-card" id="stats-bookmarks-section">
              <h2>⭐ Mis Favoritos (${bookmarks.length})</h2>
              ${bookmarks.length ? `
                <div class="stats-bookmarks-list">
                  ${bookmarks.map((bm) => `
                    <div class="stats-bm-row">
                      <button type="button" class="stats-bm-open" data-stats-bm-kind="${escapeHtml(bm.kind)}" data-stats-bm-subj="${escapeHtml(bm.subjectId)}" data-stats-bm-topic="${escapeHtml(bm.topicId)}">
                        <strong>★ ${escapeHtml(bm.title)}</strong>
                        <small>${escapeHtml(bm.subtitle || (bm.kind === 'formula' ? 'Fórmula' : 'Tema'))}</small>
                      </button>
                      <button type="button" class="prepmat-history-del-btn" data-stats-bm-del="${escapeHtml(bm.id)}" aria-label="Quitar favorito" title="Quitar de favoritos">✕</button>
                    </div>
                  `).join('')}
                </div>
              ` : `
                <p class="theory-paragraph no-margin">Marca cualquier tema o fórmula con la estrella <strong>☆</strong> para acceder rápido antes de un examen.</p>
              `}
            </section>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-stats-days]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ns.Haptics?.light?.();
        const nextDays = Number(btn.getAttribute('data-stats-days')) || 30;
        if (statsUiState.daysWindow === nextDays) return;
        statsUiState.daysWindow = nextDays;
        container.querySelectorAll('[data-stats-days]').forEach((b) => {
          const isMatch = (Number(b.getAttribute('data-stats-days')) || 30) === nextDays;
          b.classList.toggle('active', isMatch);
          b.classList.toggle('is-active', isMatch);
        });
        const nextHeatmap = buildHeatmapData((ns.Storage ? ns.Storage.getState().xpByDate : {}) || {}, nextDays);
        const summaryEl = container.querySelector('#stats-heatmap-summary');
        if (summaryEl) {
          summaryEl.textContent = `${nextHeatmap.activeDays} días activos · ${nextHeatmap.totalXpWindow} XP en los últimos ${nextHeatmap.totalDays} días`;
        }
        const gridEl = container.querySelector('#stats-heatmap-grid');
        if (gridEl) {
          gridEl.innerHTML = nextHeatmap.cells.map((c) => `
            <span class="stats-heat-cell is-l${c.level}" title="${escapeHtml(c.key)}: ${c.xp} XP" aria-label="${escapeHtml(c.key)}: ${c.xp} XP"></span>
          `).join('');
        }
      });
    });

    container.querySelectorAll('[data-stats-open-subj]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ns.Haptics?.light?.();
        ns.App?.openSubject?.(btn.getAttribute('data-stats-open-subj'));
      });
    });

    container.querySelector('#btn-stats-open-prepmat')?.addEventListener('click', () => {
      ns.Haptics?.confirm?.();
      ns.openTool?.('prepmat');
    });

    container.querySelectorAll('[data-stats-bm-kind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ns.Haptics?.light?.();
        const kind = btn.getAttribute('data-stats-bm-kind');
        const sId = btn.getAttribute('data-stats-bm-subj');
        const tId = btn.getAttribute('data-stats-bm-topic');
        if (kind === 'formula') {
          ns.openTool?.('formularios', sId || null);
        } else if (sId && tId) {
          ns.App?.openSubject?.(sId, tId, 'teoria');
        }
      });
    });

    container.querySelectorAll('[data-stats-bm-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ns.Haptics?.light?.();
        ns.Storage?.toggleBookmark?.({ id: btn.getAttribute('data-stats-bm-del') });
        renderStatsView(container);
      });
    });
  }

  ns.StatsPanelTool = {
    buildHeatmapData,
    renderStatsView
  };
})(window.MatInteractiva);
