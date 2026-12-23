import { t, tFmt } from '../i18n.js';
import { scaleSteps } from '../portions.js';
import { state } from '../app-state.js';
import { isOnlineOnly } from '../recipe-loader.js';
import { recordCookedRecipe } from '../storage.js';
import { getUserRating, setUserRating } from '../recipe-store.js';
import { bridge } from '../app-bridge.js';
import { $, escapeHtml, escapeAttr } from './dom.js';

let cookRecipe = null;
let cookIndex = 0;
let cookSteps = [];
let cookMise = [];
let cookFocusReturn = null;

// Interactive step timer state
let timerInterval = null;
let timerRemainingSec = 0;
let timerInitialSec = 0;
let timerRunning = false;

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  timerRunning = false;
}

function playTimerChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.14 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.14);
      osc.stop(ctx.currentTime + idx * 0.14 + 0.36);
    });
  } catch {
    /* ignore audio policy errors */
  }
}

function formatTimer(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function updateTimerDisplay() {
  const display = $('#cook-timer-display');
  const toggleBtn = $('#btn-cook-timer-toggle');
  if (display) {
    display.textContent =
      timerRemainingSec === 0 && timerInitialSec > 0 && !timerRunning
        ? t('timerDone')
        : formatTimer(timerRemainingSec);
    display.classList.toggle('timer-done', timerRemainingSec === 0 && timerInitialSec > 0);
  }
  if (toggleBtn) {
    toggleBtn.textContent = timerRunning ? t('timerPause') : t('timerStart');
  }
}

function setupStepTimer(minutes) {
  stopTimer();
  timerInitialSec = minutes > 0 ? Math.round(minutes * 60) : 0;
  timerRemainingSec = timerInitialSec;
}

function toggleStepTimer() {
  if (!timerInitialSec) return;
  if (timerRunning) {
    stopTimer();
    updateTimerDisplay();
    return;
  }
  if (timerRemainingSec <= 0) timerRemainingSec = timerInitialSec;
  timerRunning = true;
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    timerRemainingSec -= 1;
    if (timerRemainingSec <= 0) {
      timerRemainingSec = 0;
      stopTimer();
      playTimerChime();
    }
    updateTimerDisplay();
  }, 1000);
}

function resetStepTimer() {
  stopTimer();
  timerRemainingSec = timerInitialSec;
  updateTimerDisplay();
}

function getFocusableElements(container) {
  return [...container.querySelectorAll(
    'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )].filter((el) => el.offsetParent !== null || el === document.activeElement);
}

function trapCookFocus(e) {
  const panel = document.querySelector('.cook-mode-panel');
  if (!panel || e.key !== 'Tab') return;

  const focusables = getFocusableElements(panel);
  if (!focusables.length) return;

  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function onCookKeydown(e) {
  if (e.key === 'Escape') {
    e.preventDefault();
    closeCookMode();
    return;
  }
  trapCookFocus(e);
}

function renderFinishScreen(body) {
  const rating = cookRecipe ? getUserRating(cookRecipe.id) : 0;
  body.innerHTML = `
    <p class="cook-finish-text mb-3">${escapeHtml(t('cookFinishHint'))}</p>
    ${
      cookRecipe
        ? `
      <div class="cook-finish-box glass-inner">
        <p class="text-xs font-semibold m-0 mb-2">${escapeHtml(t('cookRatePrompt'))}</p>
        <div class="star-rating mb-3" id="cook-finish-stars" role="group" aria-label="${escapeAttr(t('rateDish'))}">
          ${[1, 2, 3, 4, 5]
            .map(
              (n) => `<button type="button" class="star-btn ${n <= rating ? 'active' : ''}" data-cook-star="${n}" aria-label="${escapeAttr(tFmt('ratingLabel', { n }))}">${n <= rating ? '★' : '☆'}</button>`
            )
            .join('')}
        </div>
        <button type="button" id="btn-cook-log-done" class="slot-swap-btn w-full">${escapeHtml(t('cookMarkDone'))}</button>
      </div>
    `
        : ''
    }
  `;

  body.querySelectorAll('[data-cook-star]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!cookRecipe) return;
      const stars = Number(btn.dataset.cookStar) || 0;
      setUserRating(cookRecipe.id, stars);
      renderFinishScreen(body);
      bridge.renderTodayView();
    });
  });

  $('#btn-cook-log-done')?.addEventListener('click', () => {
    if (!cookRecipe) return;
    recordCookedRecipe(cookRecipe);
    bridge.showStatusToast(tFmt('markedCookedToast', { name: cookRecipe.name }));
    closeCookMode();
  });
}

function renderCookBody() {
  const body = $('#cook-mode-body');
  const phase = $('#cook-mode-phase');
  const prev = $('#cook-mode-prev');
  const next = $('#cook-mode-next');
  if (!body) return;

  stopTimer();

  if (cookIndex < 0) {
    phase.textContent = t('cookPhaseMise');
    body.innerHTML = `
      <ul class="cook-mise-list">
        ${cookMise.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
      </ul>
    `;
    if (prev) prev.disabled = true;
    if (next) next.textContent = t('cookStartSteps');
    return;
  }

  if (cookIndex >= cookSteps.length) {
    phase.textContent = t('cookPhaseFinish');
    renderFinishScreen(body);
    if (prev) prev.disabled = false;
    if (next) next.textContent = t('closeCookMode');
    return;
  }

  const step = cookSteps[cookIndex];
  phase.textContent = t('cookPhaseStep')
    .replace('{n}', String(cookIndex + 1))
    .replace('{total}', String(cookSteps.length));

  const minutes = Number(step.time_minutes) || 0;
  setupStepTimer(minutes);

  body.innerHTML = `
    <p class="cook-step-text">${escapeHtml(step.displayText || step.text)}</p>
    ${
      minutes > 0
        ? `
      <div class="cook-timer-box glass-inner">
        <p class="cook-step-timer m-0 mb-2">${escapeHtml(t('cookTimerCue').replace('{min}', String(minutes)))}</p>
        <div class="cook-timer-controls">
          <span id="cook-timer-display" class="cook-timer-display">${formatTimer(timerRemainingSec)}</span>
          <button type="button" id="btn-cook-timer-toggle" class="slot-swap-btn">${escapeHtml(t('timerStart'))}</button>
          <button type="button" id="btn-cook-timer-reset" class="slot-expand-btn">${escapeHtml(t('timerReset'))}</button>
        </div>
      </div>
    `
        : ''
    }
  `;

  $('#btn-cook-timer-toggle')?.addEventListener('click', toggleStepTimer);
  $('#btn-cook-timer-reset')?.addEventListener('click', resetStepTimer);

  if (prev) prev.disabled = cookIndex === 0 && !cookMise.length;
  if (next) next.textContent = cookIndex === cookSteps.length - 1 ? t('cookFinish') : t('cookNext');
}

export function canStartCookMode(recipe) {
  return Boolean(recipe && !isOnlineOnly(recipe) && (recipe.steps || []).length);
}

function setShellInert(inert) {
  const shell = $('.app-shell');
  const dock = $('.bottom-dock');
  const bar = $('#portion-bar');
  if (shell) shell.inert = inert;
  if (dock) dock.inert = inert;
  if (bar) bar.inert = inert;
}

export function openCookMode(recipe) {
  if (!recipe || !state.portions || !canStartCookMode(recipe)) return;

  cookRecipe = recipe;
  cookMise = recipe.mise_en_place || [];
  cookSteps = scaleSteps(recipe.steps || [], recipe.base_portions, state.portions);
  cookIndex = cookMise.length ? -1 : 0;

  const modal = $('#cook-mode');
  const title = $('#cook-mode-title');
  if (title) title.textContent = recipe.name;
  if (modal) {
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
  }
  cookFocusReturn = document.activeElement;
  setShellInert(true);
  document.body.classList.add('no-scroll');
  document.addEventListener('keydown', onCookKeydown);
  renderCookBody();
  $('#cook-mode-close')?.focus();
}

export function closeCookMode() {
  stopTimer();
  const modal = $('#cook-mode');
  if (modal) {
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
  }
  setShellInert(false);
  document.body.classList.remove('no-scroll');
  document.removeEventListener('keydown', onCookKeydown);
  if (cookFocusReturn && typeof cookFocusReturn.focus === 'function') {
    cookFocusReturn.focus();
  }
  cookFocusReturn = null;
  cookRecipe = null;
  cookIndex = 0;
  cookSteps = [];
  cookMise = [];
}

export function bindCookMode() {
  $('#btn-start-cook-mode')?.addEventListener('click', () => {
    if (state.recipe) openCookMode(state.recipe);
  });

  $('#cook-mode-close')?.addEventListener('click', closeCookMode);

  $('#cook-mode')?.addEventListener('click', (e) => {
    if (e.target === $('#cook-mode')) closeCookMode();
  });

  $('#cook-mode-prev')?.addEventListener('click', () => {
    if (cookIndex <= -1) return;
    if (cookIndex === 0 && cookMise.length) {
      cookIndex = -1;
    } else {
      cookIndex -= 1;
    }
    renderCookBody();
  });

  $('#cook-mode-next')?.addEventListener('click', () => {
    if (cookIndex < cookSteps.length) {
      cookIndex += 1;
      renderCookBody();
      if (cookIndex > cookSteps.length) closeCookMode();
    } else {
      closeCookMode();
    }
  });
}

export function syncCookModeButton(recipe) {
  const btn = $('#btn-start-cook-mode');
  if (!btn) return;
  const enabled = canStartCookMode(recipe);
  btn.hidden = !enabled;
  btn.disabled = !enabled;
}
