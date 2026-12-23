/**
 * Explore & Search view (4th dock tab) — browse, filter, rate, favorite,
 * create custom recipes, launch AI Chef, or assign any dish directly to Today.
 */

import { loadRecipes, invalidateRecipeCache } from '../recipes.js';
import { recipeImageUrl, isOnlineOnly } from '../recipe-loader.js';
import { isRecipeAllowed } from '../exclusions.js';
import { DISH_FAMILIES, inferDishFamily, dishFamilyLabelKey } from '../dish-family.js';
import { estimateRecipeNutrition } from '../nutrition-balance.js';
import { formatEffortBadge } from '../recipe-complexity.js';
import { getTodayDayKey } from '../plan-engine.js';
import {
  isFavorite,
  toggleFavorite,
  getUserRating,
  setUserRating,
  deleteCustomRecipe
} from '../recipe-store.js';
import { getPreferences } from '../storage.js';
import { t, tFmt, effortLabelKey, weatherLabelKey } from '../i18n.js';
import { bridge } from '../app-bridge.js';
import { state } from '../app-state.js';
import { $, escapeHtml, escapeAttr } from './dom.js';

const exploreState = {
  query: '',
  source: 'all',
  family: 'all',
  mealType: 'all',
  effort: 'all',
  weather: 'all',
  limit: 36
};

function matchesSourceFilter(recipe, source) {
  if (source === 'all') return true;
  if (source === 'original') return String(recipe.id || '').startsWith('orig-') || recipe.source?.provider === 'GourmetOS Original';
  if (source === 'ai') return String(recipe.id || '').startsWith('ai-') || recipe.isAiGenerated || recipe.source?.provider === 'GourmetOS AI';
  if (source === 'custom') return String(recipe.id || '').startsWith('custom-') || recipe.isCustom || recipe.source?.provider === 'Custom';
  if (source === 'favorites') return isFavorite(recipe.id);
  if (source === 'offline') return !isOnlineOnly(recipe) && (recipe.ingredients?.length > 0);
  return true;
}

function matchesSearch(recipe, query) {
  if (!query) return true;
  const q = query.toLowerCase();
  if ((recipe.name || '').toLowerCase().includes(q)) return true;
  if ((recipe.description || '').toLowerCase().includes(q)) return true;
  if ((recipe.cuisine || '').toLowerCase().includes(q)) return true;
  if ((recipe.technique || '').toLowerCase().includes(q)) return true;
  if ((recipe.ingredients || []).some((i) => String(i.name || '').toLowerCase().includes(q))) return true;
  return false;
}

function renderStarsHtml(recipeId, rating) {
  return [1, 2, 3, 4, 5]
    .map(
      (n) => `<button type="button" class="star-btn ${n <= rating ? 'active' : ''}" data-rate-id="${escapeAttr(recipeId)}" data-stars="${n}" aria-label="${escapeAttr(tFmt('ratingLabel', { n }))}">${n <= rating ? '★' : '☆'}</button>`
    )
    .join('');
}

function populateFamilySelect() {
  const select = $('#explore-family-filter');
  if (!select) return;
  const prev = exploreState.family;
  select.innerHTML = [
    `<option value="all">${escapeHtml(t('exploreFilterAll'))}</option>`,
    ...DISH_FAMILIES.map(
      (f) => `<option value="${escapeAttr(f)}">${escapeHtml(t(dishFamilyLabelKey(f)))}</option>`
    )
  ].join('');
  select.value = prev;
}

export async function renderExploreView() {
  const listEl = $('#explore-list');
  const countEl = $('#explore-count');
  if (!listEl) return;

  populateFamilySelect();

  const db = await loadRecipes();
  const excluded = getPreferences().excludedTags || [];

  const filtered = (db.recipes || []).filter((r) => {
    if (!isRecipeAllowed(r, { presetTags: excluded })) return false;
    if (!matchesSourceFilter(r, exploreState.source)) return false;
    if (exploreState.family !== 'all' && inferDishFamily(r) !== exploreState.family) return false;
    if (exploreState.mealType !== 'all' && !(r.meal_type || []).includes(exploreState.mealType)) return false;
    if (exploreState.effort !== 'all' && (r.effort || 'medium') !== exploreState.effort) return false;
    if (exploreState.weather !== 'all' && r.weather_primary !== exploreState.weather && !(r.weather_tags || []).includes(exploreState.weather)) return false;
    if (!matchesSearch(r, exploreState.query)) return false;
    return true;
  });

  // Sort: custom & AI & originals with full data first, then high user rating, then alphabetical
  filtered.sort((a, b) => {
    const aOffline = !isOnlineOnly(a) ? 1 : 0;
    const bOffline = !isOnlineOnly(b) ? 1 : 0;
    if (aOffline !== bOffline) return bOffline - aOffline;
    const aRate = getUserRating(a.id);
    const bRate = getUserRating(b.id);
    if (aRate !== bRate) return bRate - aRate;
    const aOrig = String(a.id || '').startsWith('custom-') ? 3 : String(a.id || '').startsWith('ai-') ? 2 : String(a.id || '').startsWith('orig-') ? 1 : 0;
    const bOrig = String(b.id || '').startsWith('custom-') ? 3 : String(b.id || '').startsWith('ai-') ? 2 : String(b.id || '').startsWith('orig-') ? 1 : 0;
    if (aOrig !== bOrig) return bOrig - aOrig;
    return String(a.name || '').localeCompare(String(b.name || ''));
  });

  if (countEl) {
    countEl.textContent = tFmt('exploreCount', { n: filtered.length });
  }

  if (!filtered.length) {
    listEl.innerHTML = `<p class="text-muted text-sm m-0">${escapeHtml(t('exploreEmpty'))}</p>`;
    return;
  }

  const visible = filtered.slice(0, exploreState.limit);
  listEl.innerHTML =
    visible
      .map((r) => {
        const family = inferDishFamily(r);
        const nut = estimateRecipeNutrition(r);
        const fav = isFavorite(r.id);
        const rating = getUserRating(r.id);
        const isCustom = String(r.id || '').startsWith('custom-') || r.isCustom;
        const isAi = String(r.id || '').startsWith('ai-') || r.isAiGenerated;
        const isOrig = String(r.id || '').startsWith('orig-');

        return `
      <article class="explore-card glass-inner">
        <div class="explore-card-top">
          <img class="meal-slot-thumb" src="${escapeAttr(recipeImageUrl(r))}" alt="" loading="lazy">
          <div class="explore-card-info">
            <div class="flex items-center justify-between gap-2">
              <h4 class="meal-slot-title m-0">${escapeHtml(r.name)}</h4>
              <button type="button" class="fav-btn fav-btn-sm ${fav ? 'fav-active' : ''}" data-fav-id="${escapeAttr(r.id)}" aria-label="${escapeAttr(fav ? t('removeFavorite') : t('addFavorite'))}">${fav ? '♥' : '♡'}</button>
            </div>
            <p class="text-muted text-xs m-0 mt-1 line-clamp-2">${escapeHtml(r.description || '')}</p>
            <div class="explore-card-tags mt-2">
              <span class="tag tag-sm">${escapeHtml(t(dishFamilyLabelKey(family)))}</span>
              ${r.cuisine ? `<span class="tag tag-sm">${escapeHtml(r.cuisine)}</span>` : ''}
              <span class="tag tag-sm effort-tag">${escapeHtml(t(effortLabelKey(r.effort || 'medium')))} · ${escapeHtml(formatEffortBadge(r))}</span>
              ${r.weather_primary ? `<span class="tag tag-sm">${escapeHtml(t(weatherLabelKey(r.weather_primary)))}</span>` : ''}
              ${isAi ? `<span class="tag tag-sm saffron">${escapeHtml(t('exploreSourceAi'))}</span>` : ''}
              ${isOrig ? `<span class="tag tag-sm">${escapeHtml(t('sourceCurated'))}</span>` : ''}
              ${isCustom ? `<span class="tag tag-sm saffron">${escapeHtml(t('exploreSourceCustom'))}</span>` : ''}
              <span class="tag tag-sm">${nut.kcal} kcal · ${nut.protein_g}g P</span>
            </div>
          </div>
        </div>
        <div class="explore-card-footer">
          <div class="star-rating" role="group" aria-label="${escapeAttr(t('rateDish'))}">
            ${renderStarsHtml(r.id, rating)}
          </div>
          <div class="explore-card-actions">
            ${!isOnlineOnly(r) ? `<button type="button" class="slot-expand-btn" data-edit-id="${escapeAttr(r.id)}">${escapeHtml(t('editRecipe'))}</button>` : ''}
            ${isCustom ? `<button type="button" class="slot-expand-btn danger-btn" data-delete-custom-id="${escapeAttr(r.id)}">${escapeHtml(t('deleteCustomRecipe'))}</button>` : ''}
            <button type="button" class="slot-swap-btn" data-cook-today-id="${escapeAttr(r.id)}">${escapeHtml(t('exploreCookToday'))}</button>
          </div>
        </div>
      </article>
    `;
      })
      .join('') +
    (filtered.length > visible.length
      ? `<button type="button" id="btn-explore-more" class="slot-expand-btn w-full mt-3">${escapeHtml(tFmt('exploreShowMore', { n: filtered.length - visible.length }))}</button>`
      : '');

  listEl.querySelectorAll('[data-fav-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.favId;
      const active = toggleFavorite(id);
      btn.textContent = active ? '♥' : '♡';
      btn.classList.toggle('fav-active', active);
      btn.setAttribute('aria-label', active ? t('removeFavorite') : t('addFavorite'));
      if (state.recipe?.id === id) bridge.renderTodayView();
    });
  });

  listEl.querySelectorAll('[data-rate-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.rateId;
      const stars = Number(btn.dataset.stars) || 0;
      const current = getUserRating(id);
      setUserRating(id, current === stars ? 0 : stars);
      void renderExploreView();
      if (state.recipe?.id === id) bridge.renderTodayView();
    });
  });

  listEl.querySelectorAll('[data-edit-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      bridge.openRecipeEditor(btn.dataset.editId);
    });
  });

  listEl.querySelectorAll('[data-delete-custom-id]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm(t('deleteCustomConfirm'))) return;
      deleteCustomRecipe(btn.dataset.deleteCustomId);
      invalidateRecipeCache();
      await bridge.refreshPlan();
      await renderExploreView();
    });
  });

  listEl.querySelectorAll('[data-cook-today-id]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.cookTodayId;
      const todayKey = getTodayDayKey();
      const slotIndex = state.todaySlotIndex || 0;
      await bridge.applySlotSelection(todayKey, slotIndex, id);
      const rec = filtered.find((x) => x.id === id);
      bridge.showStatusToast(tFmt('exploreAddedToday', { name: rec?.name || id }));
    });
  });

  $('#btn-explore-more')?.addEventListener('click', () => {
    exploreState.limit += 36;
    void renderExploreView();
  });
}

export function bindExploreView() {
  const searchInput = $('#explore-search');
  let searchTimer = null;
  searchInput?.addEventListener('input', (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      exploreState.query = e.target.value.trim();
      exploreState.limit = 36;
      void renderExploreView();
    }, 120);
  });

  document.querySelectorAll('#explore-source-pills [data-source]').forEach((btn) => {
    btn.addEventListener('click', () => {
      exploreState.source = btn.dataset.source;
      exploreState.limit = 36;
      document.querySelectorAll('#explore-source-pills [data-source]').forEach((b) => {
        const active = b.dataset.source === exploreState.source;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      void renderExploreView();
    });
  });

  $('#explore-family-filter')?.addEventListener('change', (e) => {
    exploreState.family = e.target.value;
    exploreState.limit = 36;
    void renderExploreView();
  });

  $('#explore-meal-filter')?.addEventListener('change', (e) => {
    exploreState.mealType = e.target.value;
    exploreState.limit = 36;
    void renderExploreView();
  });

  $('#explore-effort-filter')?.addEventListener('change', (e) => {
    exploreState.effort = e.target.value;
    exploreState.limit = 36;
    void renderExploreView();
  });

  $('#explore-weather-filter')?.addEventListener('change', (e) => {
    exploreState.weather = e.target.value;
    exploreState.limit = 36;
    void renderExploreView();
  });

  $('#btn-explore-ai-chef')?.addEventListener('click', () => {
    bridge.openAiChefModal();
  });

  $('#btn-explore-new-custom')?.addEventListener('click', () => {
    bridge.openNewCustomRecipe();
  });
}
