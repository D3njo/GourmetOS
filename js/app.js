import {
  getTheme,
  saveTheme,
  getPreferences,
  savePreferences,
  getPortions,
  savePortions,
  getShoppingScope
} from './storage.js';
import { invalidateRecipeCache, getActiveRecipeFromPlan, syncRecipePool } from './recipes.js';
import { buildWeeklyPlan, getTodayDay, getTodayDayKey, refreshSlotInPlan, registerAutoAiPlannerHook } from './plan-engine.js';
import { createAutoAiPlannerHook } from './ai-recipe-engine.js';
import { hasStrictFilterActive, isRecipeStub } from './exclusions.js';
import {
  t,
  setLocale,
  onLocaleChange,
  applyStaticI18n
} from './i18n.js';
import { setUnitSystem, getUnitSystem as getStoredUnitSystem } from './units.js';
import { initWeatherEngine } from './weather.js';
import { bridge } from './app-bridge.js';
import { state } from './app-state.js';
import { $, $$ } from './ui/dom.js';
import { maybeAutoRefreshMenu, resetMenuManual, navigate, syncHeaderTitle } from './ui/navigation.js';
import { syncPortionBarVisibility } from './ui/portion-bar.js';
import {
  renderTodayView,
  renderWeatherStatus,
  bindWeatherPills,
  bindRecipeMetaActions,
  bindRecipeEditor,
  bindCustomExclusions,
  openRecipeEditor,
  openNewCustomRecipe
} from './ui/today-view.js';
import { bindCookMode } from './ui/cook-mode.js';
import { bindAiChefModal, openAiChefModal } from './ui/ai-chef-modal.js';
import { renderExploreView, bindExploreView } from './ui/explore-view.js';
import { renderWeekView, bindWeekActions } from './ui/week-view.js';
import {
  renderPreferences,
  bindPreferences,
  updatePoolSyncProgress,
  renderRecipeSourceSettings
} from './ui/preferences-view.js';
import { renderShoppingList } from './ui/shopping-view.js';
import { updateAppStatus, bindConnectivityStatus, showStatusToast } from './ui/app-status.js';

let refreshPlanInFlight = null;
let initPhase = true;
let pendingInitRefresh = false;
let swReloadPending = false;

function markPendingInitRefresh() {
  if (initPhase) pendingInitRefresh = true;
}

function updateThemeToggleA11y(isDark) {
  const toggle = $('#theme-toggle');
  if (!toggle) return;
  toggle.setAttribute('aria-checked', isDark ? 'true' : 'false');
  toggle.setAttribute('aria-label', isDark ? t('themeSwitchToLight') : t('themeSwitchToDark'));
}

function initTheme() {
  const prefs = getPreferences();
  const theme = prefs.darkMode === false ? 'light' : getTheme();
  document.documentElement.setAttribute('data-theme', theme);
  updateThemeToggleA11y(theme === 'dark');
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  saveTheme(next);
  savePreferences({ darkMode: next === 'dark' });
  document.documentElement.setAttribute('data-theme', next);
  updateThemeToggleA11y(next === 'dark');
}

function initLocaleAndUnits() {
  const prefs = getPreferences();
  const initialLocale = prefs.locale === 'de' ? 'de' : 'en';
  setLocale(initialLocale);
  setUnitSystem(getStoredUnitSystem());
  state.shoppingScope = getShoppingScope();
}

function renderStaticUI() {
  applyStaticI18n();
  syncHeaderTitle(state.view);
}

export function getActiveSlot() {
  const today = getTodayDay(state.weeklyPlan);
  if (!today?.slots?.length) return null;
  const idx = Math.min(state.todaySlotIndex, today.slots.length - 1);
  return today.slots[idx];
}

/** Swap alternative without rebuilding the whole week (stable alt list, no loading flash). */
export async function applySlotSelection(dayKey, slotIndex, recipeId) {
  if (!state.weeklyPlan?.length || !recipeId) return;

  await refreshSlotInPlan(state.weeklyPlan, dayKey, slotIndex, recipeId);

  if (dayKey === getTodayDayKey()) {
    if (slotIndex === state.todaySlotIndex) {
      const slot = getActiveSlot();
      state.recipe = slot?.selected ?? state.recipe;
    }
    renderTodayView();
  }

  if (state.view === 'week') renderWeekView();
  renderShoppingList();
}

export async function refreshPlan() {
  if (refreshPlanInFlight) return refreshPlanInFlight;

  refreshPlanInFlight = (async () => {
    state.appLoading = true;
    updateAppStatus();

    try {
      invalidateRecipeCache();
      const prefs = getPreferences();
      state.weeklyPlan = await buildWeeklyPlan(state.forecast, prefs.excludedTags || []);

      if (hasStrictFilterActive()) {
        const hasStubs = state.weeklyPlan?.some((day) =>
          day.slots?.some((slot) => isRecipeStub(slot.selected))
        );
        state.strictFilterPending = !!hasStubs && !state.poolSyncing;
      } else {
        state.strictFilterPending = false;
      }

      const { recipe, weatherTag, categories } = await getActiveRecipeFromPlan(state.weeklyPlan);
      const slot = getActiveSlot();
      state.recipe = slot?.selected ?? recipe;
      state.weatherTag = getTodayDay(state.weeklyPlan)?.weatherTag ?? weatherTag;
      state.categories = categories;

      renderTodayView();
      if (state.view === 'week') renderWeekView();
      if (state.view === 'explore') await renderExploreView();
      renderShoppingList();
    } finally {
      state.appLoading = false;
      updateAppStatus();
    }
  })();

  try {
    await refreshPlanInFlight;
  } finally {
    refreshPlanInFlight = null;
  }
}

function bindAccordions() {
  $$('.accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panel = trigger.nextElementSibling;
      trigger.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      panel?.classList.toggle('open', !expanded);
      syncPortionBarVisibility();
    });
  });
}

function syncPortionDisplay() {
  const text = String(state.portions);
  document.querySelectorAll('[data-portion-display]').forEach((el) => {
    el.textContent = text;
  });
}

function changePortions(delta) {
  state.portions = Math.min(12, Math.max(1, state.portions + delta));
  savePortions(state.portions);
  syncPortionDisplay();
  renderTodayView();
  if (state.view === 'week') renderWeekView();
  renderShoppingList();
  syncPortionBarVisibility();
}

function bindPortions() {
  document.querySelectorAll('[data-portion-delta]').forEach((btn) => {
    btn.addEventListener('click', () => {
      changePortions(Number(btn.dataset.portionDelta) || 0);
    });
  });
  syncPortionDisplay();
}

function bindDock() {
  $$('.dock-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await navigate(btn.dataset.view);
    });
  });
}

function bindRipples() {
  document.addEventListener('click', (e) => {
    const host = e.target.closest('.ripple-host, .pill, .effort-pill, .portion-btn, .dock-btn, .slot-swap-btn');
    if (!host) return;
    const rect = host.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    host.style.position = 'relative';
    host.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
}

function initPwaDisplayMode() {
  const standalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    window.matchMedia('(display-mode: minimal-ui)').matches ||
    window.navigator.standalone === true;

  document.documentElement.classList.toggle('is-pwa-standalone', standalone);
  document.documentElement.dataset.displayMode = standalone ? 'standalone' : 'browser';
}

async function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;

  try {
    const registration = await navigator.serviceWorker.register('./sw.js', {
      scope: './',
      type: 'module',
      updateViaCache: 'none'
    });
    setupServiceWorkerUpdates(registration);
    await registration.update();
  } catch (err) {
    console.warn('[PWA] service worker registration failed', err);
  }
}

function setupServiceWorkerUpdates(registration) {
  const markUpdateReady = () => {
    state.swUpdateReady = true;
    updateAppStatus();
  };

  if (registration.waiting) {
    markUpdateReady();
  }

  registration.addEventListener('updatefound', () => {
    const worker = registration.installing;
    if (!worker) return;
    worker.addEventListener('statechange', () => {
      if (worker.state === 'installed' && navigator.serviceWorker.controller) {
        markUpdateReady();
      }
    });
  });

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!swReloadPending) return;
    swReloadPending = false;
    window.location.reload();
  });
}

function applyServiceWorkerUpdate() {
  if (!('serviceWorker' in navigator)) {
    window.location.reload();
    return;
  }

  swReloadPending = true;

  const reloadNow = () => {
    if (!swReloadPending) return;
    swReloadPending = false;
    window.location.reload();
  };

  navigator.serviceWorker.ready.then((registration) => {
    if (registration.waiting) {
      registration.waiting.postMessage({ type: 'SKIP_WAITING' });
      setTimeout(reloadNow, 2500);
      return;
    }
    reloadNow();
  });
}

function wireBridge() {
  bridge.refreshPlan = refreshPlan;
  bridge.applySlotSelection = applySlotSelection;
  bridge.renderWeekView = renderWeekView;
  bridge.renderTodayView = renderTodayView;
  bridge.renderExploreView = renderExploreView;
  bridge.renderPreferences = renderPreferences;
  bridge.renderShoppingList = renderShoppingList;
  bridge.openRecipeEditor = openRecipeEditor;
  bridge.openNewCustomRecipe = openNewCustomRecipe;
  bridge.openAiChefModal = openAiChefModal;
  bridge.getActiveSlot = getActiveSlot;
  bridge.resetMenuManual = resetMenuManual;
  bridge.showStatusToast = showStatusToast;
}

async function init() {
  initPwaDisplayMode();
  registerAutoAiPlannerHook(createAutoAiPlannerHook());
  wireBridge();
  initLocaleAndUnits();
  initTheme();
  state.portions = getPortions();
  renderStaticUI();
  bindConnectivityStatus();
  updateAppStatus();

  bindDock();
  bindAccordions();
  bindPortions();
  bindWeatherPills();
  bindPreferences();
  bindRecipeMetaActions();
  bindRecipeEditor();
  bindCustomExclusions();
  bindCookMode();
  bindAiChefModal();
  bindExploreView();
  bindWeekActions();
  bindRipples();

  $('#theme-toggle')?.addEventListener('click', toggleTheme);
  $('#btn-sw-reload')?.addEventListener('click', applyServiceWorkerUpdate);

  onLocaleChange(() => {
    renderStaticUI();
    updateThemeToggleA11y(document.documentElement.getAttribute('data-theme') === 'dark');
    if (state.view === 'preferences') renderPreferences();
    if (state.view === 'week') renderWeekView();
    if (state.view === 'explore') renderExploreView();
    renderTodayView();
    renderShoppingList();
    updateAppStatus();
  });

  const refreshed = await maybeAutoRefreshMenu('init');
  if (!refreshed) await refreshPlan();
  else if (!state.weeklyPlan) await refreshPlan();
  await navigate('today', { skipMenuRefresh: true });

  initWeatherEngine(async ({ forecast, error, coordsSource }) => {
    if (forecast) {
      state.forecast = forecast;
      state.coordsSource = coordsSource ?? forecast.coordsSource ?? null;
    }
    state.weatherError = !!error && !state.forecast?.current;
    renderWeatherStatus();
    if (initPhase) {
      markPendingInitRefresh();
    } else {
      await refreshPlan();
    }
  });

  registerServiceWorker();

  initPhase = false;
  if (pendingInitRefresh) {
    pendingInitRefresh = false;
    await refreshPlan();
  }

  state.poolSyncing = true;
  updateAppStatus();

  syncRecipePool({ onProgress: updatePoolSyncProgress })
    .then(async () => {
      state.poolSyncing = false;
      updatePoolSyncProgress({ phase: 'done' });
      invalidateRecipeCache();
      await refreshPlan();
      if (state.view === 'preferences') await renderRecipeSourceSettings();
    })
    .catch(() => {
      state.poolSyncing = false;
      updatePoolSyncProgress({ phase: 'done' });
      updateAppStatus();
    });
}

document.addEventListener('DOMContentLoaded', init);
