import {
  emptyPlanSelectionStore,
  isLegacyPlanSelections,
  normalizePlanModeKey,
  normalizePlanSelectionStore
} from './weather-buckets.js';
import { normalizeIngredientName } from './ingredient-normalize.js';

const STORAGE_KEYS = {
  theme: 'gourmetos_theme',
  preferences: 'gourmetos_preferences',
  mealPlan: 'gourmetos_meal_plan',
  planSelections: 'gourmetos_plan_selections',
  effortPlan: 'gourmetos_effort_plan',
  shoppingList: 'gourmetos_shopping_list',
  portions: 'gourmetos_portions',
  weatherMode: 'gourmetos_weather_mode',
  weatherCache: 'gourmetos_weather_cache',
  forecastCache: 'gourmetos_forecast_cache',
  homeInventory: 'gourmetos_home_inventory',
  recentRecipes: 'gourmetos_recent_recipes',
  cookedRecipes: 'gourmetos_cooked_recipes'
};

const RECENT_RECIPE_MAX_ENTRIES = 45;
const RECENT_RECIPE_MAX_AGE_DAYS = 28;

function recentDateKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parseDateKey(dateKey) {
  const [y, m, d] = String(dateKey || '').split('-').map(Number);
  if (!y || !m || !d) return new Date();
  return new Date(y, m - 1, d);
}

function daysSinceDateKey(dateKey, ref = new Date()) {
  const then = parseDateKey(dateKey);
  const start = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate());
  return Math.floor((start - then) / 86400000);
}

const DEFAULT_PREFERENCES = {
  excludedTags: [],
  customExclusions: [],
  dietPreferences: [],
  darkMode: true,
  useGeolocation: true,
  locale: 'en',
  unitSystem: 'metric',
  shoppingScope: 'day',
  spoonacularApiKey: '',
  preferExoticIngredients: false,
  preferHighProtein: false,
  preferHomeIngredients: false,
  aiProvider: 'local',
  aiApiKey: '',
  aiModel: '',
  aiEndpoint: '',
  aiAutoMode: 'smart'
};

const DEFAULT_MEAL_PLAN = {
  monday: 1,
  tuesday: 2,
  wednesday: 2,
  thursday: 2,
  friday: 2,
  saturday: 3,
  sunday: 1
};

const DEFAULT_EFFORT_PLAN = {
  monday: 'quick',
  tuesday: 'quick',
  wednesday: 'medium',
  thursday: 'medium',
  friday: 'medium',
  saturday: 'elaborate',
  sunday: 'elaborate'
};

export function getItem(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function setItem(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getPreferences() {
  return { ...DEFAULT_PREFERENCES, ...getItem(STORAGE_KEYS.preferences, {}) };
}

export function savePreferences(prefs) {
  setItem(STORAGE_KEYS.preferences, { ...getPreferences(), ...prefs });
}

export function getLocale() {
  const loc = getPreferences().locale;
  return loc === 'de' ? 'de' : 'en';
}

export function getUnitSystem() {
  return getPreferences().unitSystem || 'metric';
}

export function getMealPlan() {
  return { ...DEFAULT_MEAL_PLAN, ...getItem(STORAGE_KEYS.mealPlan, {}) };
}

export function saveMealPlan(plan) {
  setItem(STORAGE_KEYS.mealPlan, plan);
}

export function getPlanSelectionsStore() {
  const raw = getItem(STORAGE_KEYS.planSelections, emptyPlanSelectionStore());
  if (isLegacyPlanSelections(raw)) {
    const modeKey = normalizePlanModeKey(getWeatherMode());
    const migrated = emptyPlanSelectionStore();
    migrated[modeKey] = { ...raw };
    savePlanSelectionsStore(migrated);
    return migrated;
  }
  return normalizePlanSelectionStore(raw);
}

export function savePlanSelectionsStore(store) {
  setItem(STORAGE_KEYS.planSelections, normalizePlanSelectionStore(store));
}

export function getActivePlanModeKey() {
  return normalizePlanModeKey(getWeatherMode());
}

export function getPlanSelectionsForMode(mode) {
  const store = getPlanSelectionsStore();
  const modeKey = normalizePlanModeKey(mode);
  return store[modeKey] || {};
}

export function savePlanSelectionsForMode(mode, daySelections) {
  const store = getPlanSelectionsStore();
  store[normalizePlanModeKey(mode)] = daySelections;
  savePlanSelectionsStore(store);
}

/** @deprecated Use getPlanSelectionsForMode(getActivePlanModeKey()) */
export function getPlanSelections() {
  return getPlanSelectionsForMode(getActivePlanModeKey());
}

/** @deprecated Use savePlanSelectionsForMode */
export function savePlanSelections(selections) {
  savePlanSelectionsForMode(getActivePlanModeKey(), selections);
}

export function clearPlanSelections() {
  savePlanSelectionsStore(emptyPlanSelectionStore());
}

export function clearDayPlanSelection(dayKey, mode = null) {
  const modeKey = normalizePlanModeKey(mode ?? getWeatherMode());
  const store = getPlanSelectionsStore();
  delete store[modeKey][dayKey];
  savePlanSelectionsStore(store);
}

export function getEffortPlan() {
  return { ...DEFAULT_EFFORT_PLAN, ...getItem(STORAGE_KEYS.effortPlan, {}) };
}

export function saveEffortPlan(plan) {
  setItem(STORAGE_KEYS.effortPlan, plan);
}

export function setDayEffort(dayKey, effort) {
  const plan = getEffortPlan();
  plan[dayKey] = effort;
  saveEffortPlan(plan);
  return plan[dayKey];
}

export function getDayEffort(dayKey) {
  return getEffortPlan()[dayKey] ?? 'medium';
}

export function getSpoonacularApiKey() {
  return getPreferences().spoonacularApiKey || '';
}

export function saveSpoonacularApiKey(key) {
  savePreferences({ spoonacularApiKey: (key || '').trim() });
}

export function getShoppingScope() {
  return getPreferences().shoppingScope || 'day';
}

export function saveShoppingScope(scope) {
  savePreferences({ shoppingScope: scope === 'week' ? 'week' : 'day' });
}

export function getShoppingListState() {
  return getItem(STORAGE_KEYS.shoppingList, {});
}

export function saveShoppingListState(state) {
  setItem(STORAGE_KEYS.shoppingList, state);
}

export function getPortions() {
  return getItem(STORAGE_KEYS.portions, 2);
}

export function savePortions(n) {
  setItem(STORAGE_KEYS.portions, n);
}

/** 'auto' | 'mild' | 'hot' | 'cold' — auto uses forecast, others are manual overrides */
export function getWeatherMode() {
  return getItem(STORAGE_KEYS.weatherMode, 'auto');
}

export function saveWeatherMode(mode) {
  setItem(STORAGE_KEYS.weatherMode, mode);
}

export function getTheme() {
  return getItem(STORAGE_KEYS.theme, 'dark');
}

export function saveTheme(theme) {
  setItem(STORAGE_KEYS.theme, theme);
}

export function getForecastCache() {
  return getItem(STORAGE_KEYS.forecastCache, null);
}

export function saveForecastCache(data) {
  setItem(STORAGE_KEYS.forecastCache, data);
}

export function getHomeInventory() {
  const raw = getItem(STORAGE_KEYS.homeInventory, []);
  return Array.isArray(raw) ? raw : [];
}

export function saveHomeInventory(items) {
  setItem(STORAGE_KEYS.homeInventory, Array.isArray(items) ? items : []);
}

/**
 * @param {string[]} names - display names to add
 * @param {'manual'|'shopping'} [source]
 */
export function addHomeInventoryItems(names, source = 'manual') {
  const current = getHomeInventory();
  const seen = new Set(current.map((i) => i.normalizedName));
  const added = [];

  for (const raw of names) {
    const name = String(raw || '').trim();
    if (!name) continue;
    const normalizedName = normalizeIngredientName(name);
    if (!normalizedName || seen.has(normalizedName)) continue;
    seen.add(normalizedName);
    const item = {
      id: `${normalizedName}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      normalizedName,
      source: source || 'manual',
      createdAt: Date.now()
    };
    current.push(item);
    added.push(item);
  }

  saveHomeInventory(current);
  return added;
}

export function removeHomeInventoryItem(id) {
  saveHomeInventory(getHomeInventory().filter((item) => item.id !== id));
}

/** Ring buffer of { date, ids[] } for cross-week variety scoring. */
export function getRecentRecipeEntries() {
  const raw = getItem(STORAGE_KEYS.recentRecipes, []);
  return Array.isArray(raw) ? raw : [];
}

function pruneRecentRecipeEntries(entries, ref = new Date()) {
  return entries
    .filter((e) => e?.date && Array.isArray(e.ids) && e.ids.length)
    .filter((e) => daysSinceDateKey(e.date, ref) <= RECENT_RECIPE_MAX_AGE_DAYS)
    .slice(-RECENT_RECIPE_MAX_ENTRIES);
}

/** Record recipe IDs served on a calendar day (merged into one entry per day). */
export function recordPlanRecipeIds(recipeIds, dateStr = recentDateKey(), ref = null) {
  const ids = [...new Set((recipeIds || []).filter(Boolean))];
  if (!ids.length) return;

  const all = getRecentRecipeEntries();
  const existing = all.find((e) => e.date === dateStr);
  const mergedIds = existing ? [...new Set([...(existing.ids || []), ...ids])] : ids;
  const entries = [...all.filter((e) => e.date !== dateStr), { date: dateStr, ids: mergedIds }];
  const pruneRef = ref ?? parseDateKey(dateStr);
  setItem(STORAGE_KEYS.recentRecipes, pruneRecentRecipeEntries(entries, pruneRef));
}

/** Score penalty for recipes served or cooked recently (cross-week fatigue). */
export function getRecentRecipeScorePenalty(recipeId, ref = new Date()) {
  if (!recipeId) return 0;

  let minDays = Infinity;
  let wasCookedRecently = false;

  for (const entry of getRecentRecipeEntries()) {
    if (!entry.ids?.includes(recipeId)) continue;
    const diff = daysSinceDateKey(entry.date, ref);
    if (diff >= -7) minDays = Math.min(minDays, Math.max(0, diff));
  }

  for (const entry of getCookedRecipeEntries()) {
    if (entry.recipeId !== recipeId) continue;
    const diff = daysSinceDateKey(entry.date, ref);
    if (diff >= -1) {
      const clamped = Math.max(0, diff);
      if (clamped <= 14) wasCookedRecently = true;
      minDays = Math.min(minDays, clamped);
    }
  }

  if (!Number.isFinite(minDays)) return 0;
  if (minDays <= 7) return wasCookedRecently ? -20 : -15;
  if (minDays <= 14) return wasCookedRecently ? -12 : -8;
  if (minDays <= 21) return -4;
  return 0;
}

/** Recipe IDs served or cooked within the last N calendar days (for hard exclusion when picking). */
export function getRecentlyServedRecipeIds(withinDays = 7, ref = new Date()) {
  const ids = new Set();
  for (const entry of getRecentRecipeEntries()) {
    const diff = daysSinceDateKey(entry.date, ref);
    if (diff >= -7 && diff <= withinDays) {
      for (const id of entry.ids || []) ids.add(id);
    }
  }
  for (const entry of getCookedRecipeEntries()) {
    const diff = daysSinceDateKey(entry.date, ref);
    if (diff >= -1 && diff <= Math.max(withinDays, 14)) {
      if (entry.recipeId) ids.add(entry.recipeId);
    }
  }
  return ids;
}

/** Cooked history: [{ recipeId, name, dishFamily, date, cookedAt }] */
export function getCookedRecipeEntries() {
  const raw = getItem(STORAGE_KEYS.cookedRecipes, []);
  return Array.isArray(raw) ? raw : [];
}

export function recordCookedRecipe(recipe, dateStr = recentDateKey()) {
  if (!recipe?.id) return getCookedRecipeEntries();
  const entries = getCookedRecipeEntries().filter(
    (e) => !(e.recipeId === recipe.id && e.date === dateStr)
  );
  entries.unshift({
    recipeId: recipe.id,
    name: recipe.name || recipe.id,
    dishFamily: recipe.dish_family || null,
    date: dateStr,
    cookedAt: new Date().toISOString()
  });
  const trimmed = entries.slice(0, 60);
  setItem(STORAGE_KEYS.cookedRecipes, trimmed);
  recordPlanRecipeIds([recipe.id], dateStr);
  return trimmed;
}

export function getRecentlyCookedDishFamilies(withinDays = 3, ref = new Date()) {
  const families = new Set();
  for (const entry of getCookedRecipeEntries()) {
    if (!entry.dishFamily) continue;
    const diff = daysSinceDateKey(entry.date, ref);
    if (diff >= 0 && diff <= withinDays) {
      families.add(entry.dishFamily);
    }
  }
  return families;
}

export function getAiConfig() {
  const p = getPreferences();
  return {
    provider: p.aiProvider || 'local',
    apiKey: p.aiApiKey || '',
    model: p.aiModel || '',
    endpoint: p.aiEndpoint || '',
    autoMode: p.aiAutoMode || 'smart'
  };
}

export function saveAiConfig(cfg) {
  const patch = {};
  if (cfg.provider !== undefined) patch.aiProvider = cfg.provider;
  if (cfg.apiKey !== undefined) patch.aiApiKey = String(cfg.apiKey || '').trim();
  if (cfg.model !== undefined) patch.aiModel = String(cfg.model || '').trim();
  if (cfg.endpoint !== undefined) patch.aiEndpoint = String(cfg.endpoint || '').trim();
  if (cfg.autoMode !== undefined) patch.aiAutoMode = cfg.autoMode;
  savePreferences(patch);
}

export { STORAGE_KEYS, DEFAULT_MEAL_PLAN, DEFAULT_EFFORT_PLAN };
