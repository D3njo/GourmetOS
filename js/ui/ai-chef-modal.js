/**
 * Interactive AI Chef Studio modal — on-demand bespoke recipe generation
 * using configured BYOK LLM or local culinary generator fallback.
 */

import { generateAiRecipe, AI_PROVIDER_DEFAULTS } from '../ai-recipe-engine.js';
import { getAiConfig } from '../storage.js';
import { DISH_FAMILIES, dishFamilyLabelKey } from '../dish-family.js';
import { estimateRecipeNutrition } from '../nutrition-balance.js';
import { getTodayDayKey, DAY_KEYS } from '../plan-engine.js';
import { t, tFmt, getDayLabels } from '../i18n.js';
import { bridge } from '../app-bridge.js';
import { state } from '../app-state.js';
import { $, $$, escapeHtml, escapeAttr } from './dom.js';

let currentGenerated = null;
let aiFocusReturn = null;
let aiBusy = false;

function setShellInert(inert) {
  const shell = $('.app-shell');
  const dock = $('.bottom-dock');
  const bar = $('#portion-bar');
  if (shell) shell.inert = inert;
  if (dock) dock.inert = inert;
  if (bar) bar.inert = inert;
}

function onAiKeydown(e) {
  if (e.key === 'Escape') {
    e.preventDefault();
    closeAiChefModal();
  }
}

function populateSelectors(preset = {}) {
  const familySelect = $('#ai-chef-family');
  if (familySelect) {
    const opts = [
      `<option value="">${escapeHtml(t('aiChefFamilyAuto'))}</option>`,
      ...DISH_FAMILIES.filter((f) => f !== 'other').map(
        (f) => `<option value="${escapeAttr(f)}">${escapeHtml(t(dishFamilyLabelKey(f)))}</option>`
      )
    ];
    familySelect.innerHTML = opts.join('');
    familySelect.value = preset.targetFamily || '';
  }

  const daySelect = $('#ai-chef-target-day');
  if (daySelect) {
    const labels = getDayLabels();
    const todayKey = getTodayDayKey();
    daySelect.innerHTML = DAY_KEYS.map((key, idx) => {
      const label = key === todayKey ? `${labels[idx]} (${t('todayHighlight')})` : labels[idx];
      return `<option value="${escapeAttr(key)}">${escapeHtml(label)}</option>`;
    }).join('');
    daySelect.value = preset.dayKey || todayKey;
  }

  const mealSelect = $('#ai-chef-meal-type');
  if (mealSelect && preset.mealType) mealSelect.value = preset.mealType;

  const effortSelect = $('#ai-chef-effort');
  if (effortSelect && preset.effortLevel) effortSelect.value = preset.effortLevel;

  const providerHint = $('#ai-chef-provider-badge');
  if (providerHint) {
    const cfg = getAiConfig();
    const info = AI_PROVIDER_DEFAULTS[cfg.provider] || AI_PROVIDER_DEFAULTS.local;
    const isExternalReady =
      cfg.provider !== 'local' &&
      (cfg.provider === 'custom' ? Boolean(cfg.endpoint) : Boolean(cfg.apiKey));
    providerHint.textContent = isExternalReady
      ? `${info.label}${cfg.model ? ` · ${cfg.model}` : ''}`
      : t('aiProviderLocalActive');
  }
}

function renderPreview(result) {
  const preview = $('#ai-chef-preview');
  if (!preview) return;

  if (!result?.recipe) {
    preview.hidden = true;
    preview.innerHTML = '';
    return;
  }

  const r = result.recipe;
  const nut = estimateRecipeNutrition(r);
  const fallbackNote = result.fallbackReason
    ? `<p class="text-muted text-xs m-0 mb-2">${escapeHtml(tFmt('aiFallbackNotice', { reason: result.fallbackReason }))}</p>`
    : '';

  preview.hidden = false;
  preview.innerHTML = `
    ${fallbackNote}
    <div class="ai-preview-card">
      <div class="flex items-center justify-between gap-2 mb-1">
        <span class="tag">${escapeHtml(r.cuisine || '')}</span>
        <span class="tag saffron">${escapeHtml(t(dishFamilyLabelKey(r.dish_family)))}</span>
      </div>
      <h4 class="font-serif text-lg m-0 mb-1">${escapeHtml(r.name)}</h4>
      <p class="text-muted text-xs m-0 mb-2">${escapeHtml(r.description || '')}</p>
      <div class="nutrition-pills mb-3">
        <span class="tag tag-sm">${nut.kcal} kcal</span>
        <span class="tag tag-sm">P ${nut.protein_g}g</span>
        <span class="tag tag-sm">C ${nut.carbs_g}g</span>
        <span class="tag tag-sm">F ${nut.fat_g}g</span>
      </div>
      <p class="text-xs font-semibold m-0 mb-1">${escapeHtml(t('ingredients'))}</p>
      <ul class="ai-preview-list text-xs text-muted m-0 mb-3">
        ${(r.ingredients || [])
          .slice(0, 10)
          .map((i) => `<li>${escapeHtml(`${i.amount} ${i.unit} ${i.name}`)}</li>`)
          .join('')}
      </ul>
      <div class="editor-actions">
        <button type="button" id="btn-ai-regenerate" class="slot-expand-btn">${escapeHtml(t('aiChefRegenerate'))}</button>
        <button type="button" id="btn-ai-assign" class="slot-swap-btn">${escapeHtml(t('aiChefAddToPlan'))}</button>
      </div>
    </div>
  `;

  $('#btn-ai-regenerate')?.addEventListener('click', () => {
    void triggerGenerate();
  });

  $('#btn-ai-assign')?.addEventListener('click', async () => {
    if (!currentGenerated?.recipe) return;
    const dayKey = $('#ai-chef-target-day')?.value || getTodayDayKey();
    const targetDay = state.weeklyPlan?.find((d) => d.dayKey === dayKey);
    const slotIndex =
      dayKey === getTodayDayKey()
        ? Math.min(state.todaySlotIndex || 0, Math.max(0, (targetDay?.slots?.length || 1) - 1))
        : Math.max(0, (targetDay?.slots?.length || 1) - 1);

    await bridge.applySlotSelection(dayKey, slotIndex, currentGenerated.recipe.id);
    if (state.view === 'explore') await bridge.renderExploreView();
    closeAiChefModal();
    bridge.showStatusToast(tFmt('aiChefAddedToast', { name: currentGenerated.recipe.name }));
  });
}

async function triggerGenerate() {
  if (aiBusy) return;
  aiBusy = true;
  const genBtn = $('#btn-ai-generate');
  const errorEl = $('#ai-chef-error');
  if (errorEl) {
    errorEl.hidden = true;
    errorEl.textContent = '';
  }
  if (genBtn) {
    genBtn.disabled = true;
    genBtn.textContent = t('aiChefGenerating');
  }

  try {
    const craving = $('#ai-chef-craving')?.value?.trim() || '';
    const mealType = $('#ai-chef-meal-type')?.value || 'dinner';
    const effortLevel = $('#ai-chef-effort')?.value || 'medium';
    const targetFamily = $('#ai-chef-family')?.value || null;
    const useHomeInventory = $('#ai-chef-use-pantry')?.checked ?? true;
    const targetDayKey = $('#ai-chef-target-day')?.value || getTodayDayKey();
    const targetDay = state.weeklyPlan?.find((d) => d.dayKey === targetDayKey);
    const weatherTag = targetDay?.weatherTag || state.weatherTag || 'mild';

    const avoidFamilies = new Set();
    const avoidCuisines = new Set();
    for (const day of state.weeklyPlan || []) {
      for (const r of day.recipes || []) {
        if (r?.dish_family) avoidFamilies.add(r.dish_family);
        if (r?.cuisine) avoidCuisines.add(r.cuisine);
      }
    }

    const result = await generateAiRecipe({
      weatherTag,
      mealType,
      effortLevel,
      targetFamily,
      avoidFamilies,
      avoidCuisines,
      craving,
      useHomeInventory,
      persist: true
    });

    currentGenerated = result;
    renderPreview(result);
    if (state.view === 'explore') await bridge.renderExploreView();
  } catch (err) {
    if (errorEl) {
      errorEl.textContent = err?.message || t('aiChefError');
      errorEl.hidden = false;
    }
  } finally {
    aiBusy = false;
    if (genBtn) {
      genBtn.disabled = false;
      genBtn.textContent = t('aiChefGenerate');
    }
  }
}

export function openAiChefModal(preset = {}) {
  const modal = $('#ai-chef-modal');
  if (!modal) return;
  currentGenerated = null;
  renderPreview(null);
  populateSelectors(preset);

  const cravingInput = $('#ai-chef-craving');
  if (cravingInput) cravingInput.value = preset.craving || '';

  const errorEl = $('#ai-chef-error');
  if (errorEl) {
    errorEl.hidden = true;
    errorEl.textContent = '';
  }

  aiFocusReturn = document.activeElement;
  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
  setShellInert(true);
  document.body.classList.add('no-scroll');
  document.addEventListener('keydown', onAiKeydown);
  cravingInput?.focus();
}

export function closeAiChefModal() {
  const modal = $('#ai-chef-modal');
  if (!modal) return;
  modal.hidden = true;
  modal.setAttribute('aria-hidden', 'true');
  setShellInert(false);
  document.body.classList.remove('no-scroll');
  document.removeEventListener('keydown', onAiKeydown);
  if (aiFocusReturn && typeof aiFocusReturn.focus === 'function') {
    aiFocusReturn.focus();
  }
  aiFocusReturn = null;
}

export function bindAiChefModal() {
  $$('[data-close-ai-chef]').forEach((el) => {
    el.addEventListener('click', closeAiChefModal);
  });

  $('#ai-chef-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    void triggerGenerate();
  });
}
