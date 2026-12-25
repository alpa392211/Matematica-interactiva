/* ==========================================================================
   MATETIC - Vista Modular de Evaluación Final (Quiz)
   Archivo: js/views/quiz.js
   Renderiza las 4-5 preguntas por tema con etiqueta de método y retroalimentación.
   ========================================================================== */

window.MatInteractiva = window.MatInteractiva || {};
window.MatInteractiva.Views = window.MatInteractiva.Views || {};

(function (ns) {
  'use strict';

  function getMethodShortName(topic, methodId) {
    if (!methodId || methodId === 'todos') return '';
    const methods = ns.getTopicMethods ? ns.getTopicMethods(topic) : (topic.methods || topic.solvingApproaches || []);
    const m = methods.find((x) => x.id === methodId);
    if (!m) return '';
    return String(m.badge || m.title || '').replace(/^Forma\s+\d+\s*·\s*/i, '').trim();
  }

  function renderQuizTab(box, ctx, subj, topic) {
    const {
      appState,
      haptic,
      renderSidebar,
      updateHeaderStats,
      onSwitchTab
    } = ctx;

    const Comp = ns.Views.Components;
    const selections = appState.quizSelections[topic.id] || {};
    const isSubmitted = Boolean(appState.quizSubmitted[topic.id]);
    const savedQuiz = ns.Storage.getState().quizScores[topic.id];
    const letters = ['A', 'B', 'C', 'D'];

    const totalQuestions = topic.quiz.length;
    const answeredCount = Object.keys(selections).length;
    let correctCount = 0;
    if (isSubmitted) {
      topic.quiz.forEach((q, idx) => {
        if (selections[idx] === q.correctIndex) correctCount++;
      });
    }

    box.innerHTML = `
      <div class="content-card">
        <div class="quiz-header-row">
          <div>
            <div class="didactic-step-badge"><span>🏆</span> Evaluación Final del Tema (${topic.quiz.length} preguntas)</div>
            <h2 class="dash-formulas-title">🏆 Evaluación de Comprobación: ${Comp.rich(topic.title)}</h2>
            <p class="difficulty-subtitle">
              Responde las preguntas conceptuales y de método para certificar tu dominio del tema.
            </p>
          </div>
          ${savedQuiz ? `
            <span class="badge-level basico">Mejor calificación registrada: ${savedQuiz.percentage}% (${savedQuiz.score}/${savedQuiz.total})</span>
          ` : ''}
        </div>

        ${topic.quiz.map((q, qIdx) => {
          const chosen = selections[qIdx];
          const methodTag = getMethodShortName(topic, q.methodId);
          return `
            <div class="quiz-question-card">
              <div class="quiz-question-head">
                <div class="quiz-question-text">
                  ${qIdx + 1}. ${Comp.rich(q.question)}
                </div>
                ${methodTag ? `<span class="method-inline-tag">🧭 ${Comp.rich(methodTag)}</span>` : ''}
              </div>

              <div class="quiz-options-grid">
                ${q.options.map((opt, oIdx) => {
                  let statusClass = '';
                  if (!isSubmitted && chosen === oIdx) statusClass = 'selected';
                  if (isSubmitted) {
                    if (oIdx === q.correctIndex) statusClass = 'correct';
                    else if (chosen === oIdx) statusClass = 'wrong';
                  }

                  return `
                    <button type="button" class="quiz-option-btn ${statusClass}" data-quiz-q="${qIdx}" data-quiz-opt="${oIdx}" aria-pressed="${chosen === oIdx ? 'true' : 'false'}" ${isSubmitted ? 'disabled' : ''}>
                      <span class="option-letter">${letters[oIdx] || (oIdx + 1)}</span>
                      <span>${Comp.rich(opt)}</span>
                    </button>
                  `;
                }).join('')}
              </div>

              ${isSubmitted ? `
                <div class="feedback-banner ${chosen === q.correctIndex ? 'success' : 'info'}">
                  <div>
                    <strong>${chosen === q.correctIndex ? '✓ ¡Respuesta Correcta!' : 'ℹ️ Justificación académica:'}</strong>
                    ${Comp.rich(q.explanation)}
                  </div>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}

        <div class="quiz-footer-actions">
          ${!isSubmitted ? `
            <button class="btn btn-outline" id="btn-back-exercises">← Volver a Ejercicios</button>
            <span id="quiz-answered-counter" class="quiz-answered-counter" aria-live="polite">${answeredCount}/${totalQuestions} respondidas</span>
            <button class="btn btn-primary" id="btn-submit-quiz" ${answeredCount < totalQuestions ? 'disabled' : ''}>
              ✓ Calificar Evaluación Final
            </button>
          ` : `
            <div class="feedback-banner ${correctCount === topic.quiz.length ? 'success' : 'info'}">
              <div>
                Has obtenido <strong>${correctCount} de ${topic.quiz.length}</strong> respuestas correctas
                (<strong>${Math.round((correctCount / topic.quiz.length) * 100)}%</strong>). Tu calificación ha quedado registrada en tu progreso.
              </div>
            </div>
            <button class="btn btn-outline" id="btn-retry-quiz">
              ↺ Intentar de Nuevo
            </button>
          `}
        </div>
      </div>
    `;

    if (box._quizClickHandler) {
      box.removeEventListener('click', box._quizClickHandler);
    }

    box._quizClickHandler = (ev) => {
      const target = ev.target && typeof ev.target.closest === 'function' ? ev.target : null;
      if (!target) return;

      const backBtn = target.closest('#btn-back-exercises');
      if (backBtn && box.contains(backBtn)) {
        onSwitchTab('ejercicios', backBtn);
        return;
      }

      const optBtn = target.closest('[data-quiz-q]');
      if (optBtn && box.contains(optBtn)) {
        if (appState.quizSubmitted[topic.id]) return;
        haptic('light');
        const qIdx = Number(optBtn.getAttribute('data-quiz-q'));
        const oIdx = Number(optBtn.getAttribute('data-quiz-opt'));
        if (!appState.quizSelections[topic.id]) {
          appState.quizSelections[topic.id] = {};
        }
        appState.quizSelections[topic.id][qIdx] = oIdx;

        box.querySelectorAll(`[data-quiz-q="${qIdx}"]`).forEach((b) => {
          const isChosen = Number(b.getAttribute('data-quiz-opt')) === oIdx;
          b.classList.toggle('selected', isChosen);
          b.setAttribute('aria-pressed', isChosen ? 'true' : 'false');
        });

        const count = Object.keys(appState.quizSelections[topic.id]).length;
        const counterEl = box.querySelector('#quiz-answered-counter');
        if (counterEl) counterEl.textContent = `${count}/${totalQuestions} respondidas`;
        const submitBtn = box.querySelector('#btn-submit-quiz');
        if (submitBtn) submitBtn.disabled = count < totalQuestions;
        if (count >= totalQuestions) {
          box.querySelector('#quiz-incomplete-warning')?.remove();
        }
        return;
      }

      const submitBtn = target.closest('#btn-submit-quiz');
      if (submitBtn && box.contains(submitBtn)) {
        const sel = appState.quizSelections[topic.id] || {};
        if (Object.keys(sel).length < totalQuestions) {
          const quizMsg = 'Por favor selecciona una respuesta en todas las preguntas antes de calificar.';
          // Aviso en línea (sin alert nativo, que en WebView Android muestra la URL interna)
          let warn = box.querySelector('#quiz-incomplete-warning');
          if (!warn) {
            warn = document.createElement('p');
            warn.id = 'quiz-incomplete-warning';
            warn.className = 'quiz-incomplete-warning';
            warn.setAttribute('role', 'alert');
            warn.style.cssText = 'margin:0.75rem 0;padding:0.6rem 0.9rem;border-radius:10px;border:1px solid var(--warning, #f59e0b);color:var(--text-primary, inherit);';
            if (submitBtn.parentNode) submitBtn.parentNode.insertBefore(warn, submitBtn);
            else box.appendChild(warn);
          }
          warn.textContent = '⚠️ ' + quizMsg;
          if (ns.Haptics && typeof ns.Haptics.light === 'function') ns.Haptics.light();
          return;
        }
        let score = 0;
        topic.quiz.forEach((q, idx) => {
          if (sel[idx] === q.correctIndex) score++;
        });
        appState.quizSubmitted[topic.id] = true;
        const quizRes = ns.Storage.recordQuizCompleted(topic.id, topic.title, score, totalQuestions);
        if (quizRes.percentage >= 60 || quizRes.xpEarned > 0) {
          haptic('achievement');
        } else {
          haptic('incorrect');
        }
        renderSidebar();
        updateHeaderStats();
        renderQuizTab(box, ctx, subj, topic);
        return;
      }

      const retryBtn = target.closest('#btn-retry-quiz');
      if (retryBtn && box.contains(retryBtn)) {
        haptic('light');
        appState.quizSelections[topic.id] = {};
        appState.quizSubmitted[topic.id] = false;
        renderQuizTab(box, ctx, subj, topic);
      }
    };

    box.addEventListener('click', box._quizClickHandler);
  }

  ns.Views.Quiz = {
    renderQuizTab
  };
})(window.MatInteractiva);
