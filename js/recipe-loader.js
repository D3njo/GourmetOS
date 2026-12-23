/**
 * Lazy recipe resolution: IndexedDB → API fetch → index stub + external link
 */

import { getRecipe, putRecipes } from './recipe-idb.js';
import {
  fetchMealById,
  loadCatalog,
  mapMealToRecipe,
  buildMetaFromMeal
} from './recipe-api.js';
import { loadRecipeIndex } from './pool-sync.js';
import { enrichRecipeComplexity } from './recipe-complexity.js';
import { enrichEditorial } from './editorial-recipe.js';
import { mapSpoonacularRecipe } from './spoonacular-api.js';
import { getSpoonacularApiKey } from './storage.js';
import { getCustomRecipes } from './recipe-store.js';
import { hasStrictFilterActive, isRecipeAllowed } from './exclusions.js';

let indexCache = null;
let indexById = null;
let originalCache = null;
let originalById = null;

function normalizeTitleForMatch(text) {
  return (text || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function titlesMatch(indexName, apiName) {
  const a = normalizeTitleForMatch(indexName);
  const b = normalizeTitleForMatch(apiName);
  if (!a || !b) return true;
  if (a === b || a.includes(b) || b.includes(a)) return true;
  const wa = new Set(a.split(/\s+/).filter((w) => w.length > 2));
  const wb = new Set(b.split(/\s+/).filter((w) => w.length > 2));
  if (!wa.size || !wb.size) return true;
  let overlap = 0;
  for (const w of wa) {
    if (wb.has(w)) overlap++;
  }
  return overlap / Math.min(wa.size, wb.size) >= 0.5;
}

function reconcileRecipeImage(recipe, entry, meal) {
  const indexImage = entry?.image;
  const apiImage = meal?.strMealThumb;
  const namesOk = titlesMatch(entry?.name || entry?.name_en || recipe.name, meal?.strMeal);

  if (indexImage && apiImage && !namesOk) {
    return { ...recipe, image: indexImage, imageSource: 'index' };
  }

  return {
    ...recipe,
    image: (namesOk ? apiImage : null) || indexImage || recipe.image,
    imageSource: namesOk && apiImage ? 'api' : 'index'
  };
}

export function recipeImageUrl(recipe) {
  const base = recipe?.image || '';
  if (!base) return './assets/dishes/other.svg';
  if (base.startsWith('./') || base.startsWith('/') || base.startsWith('data:')) {
    return base;
  }
  const v = recipe.idMeal || recipe.id || '';
  return base.includes('?') ? base : `${base}${v ? `?v=${encodeURIComponent(v)}` : ''}`;
}

export async function ensureIndexLoaded() {
  if (indexCache) return indexCache;
  indexCache = await loadRecipeIndex();
  indexById = new Map(indexCache.entries.map((e) => [e.id, e]));
  return indexCache;
}

export async function ensureOriginalLoaded() {
  if (originalCache) return originalCache;
  try {
    const res = await fetch('./data/recipes-original.json');
    if (res.ok) {
      originalCache = await res.json();
    } else {
      originalCache = { recipes: [] };
    }
  } catch {
    originalCache = { recipes: [] };
  }
  originalById = new Map((originalCache.recipes || []).map((r) => [r.id, r]));
  return originalCache;
}

const EDITORIAL_INDEX_FIELDS = [
  'description',
  'technique',
  'weather_primary',
  'weather_tags',
  'meal_type',
  'exclude_tags',
  'effort',
  'totalMinutes',
  'ingredientCount',
  'rating',
  'tier',
  'qualityScore',
  'chef',
  'fineDiningMeta',
  'taste_profile',
  'why_this_works',
  'chef_move',
  'occasion',
  'skill_focus',
  'mise_en_place',
  'weather_mood'
];

function mergeIndexMeta(recipe, entry) {
  if (!recipe || !entry) return recipe;
  const merged = { ...recipe };
  for (const field of EDITORIAL_INDEX_FIELDS) {
    if (entry[field] != null && entry[field] !== '') {
      merged[field] = entry[field];
    }
  }
  const name = (merged.name || '').trim();
  if (!merged.description || merged.description.trim() === name) {
    merged.description = entry.description || merged.description;
  }
  return merged;
}

function finalizeRecipe(recipe, entry) {
  const merged = entry ? mergeIndexMeta(recipe, entry) : recipe;
  return enrichEditorial(merged, {
    weatherTag: merged.weather_primary,
    effortLevel: merged.effort
  });
}

export function stubFromIndexEntry(entry) {
  const stub = enrichRecipeComplexity({
    id: entry.id,
    idMeal: entry.idMeal,
    spoonacularId: entry.spoonacularId,
    name: entry.name,
    description: entry.description || entry.name,
    image: entry.image,
    technique: entry.technique,
    flavor_profile: entry.cuisine || '',
    weather_tags: entry.weather_tags || ['mild'],
    weather_primary: entry.weather_primary,
    exclude_tags: entry.exclude_tags || [],
    meal_type: entry.meal_type || ['dinner'],
    base_portions: 2,
    rating: entry.rating,
    tier: entry.tier,
    qualityScore: entry.qualityScore,
    chef: entry.chef,
    fineDiningMeta: entry.fineDiningMeta,
    effort: entry.effort,
    totalMinutes: entry.totalMinutes,
    ingredientCount: entry.ingredientCount,
    taste_profile: entry.taste_profile,
    why_this_works: entry.why_this_works,
    chef_move: entry.chef_move,
    occasion: entry.occasion,
    skill_focus: entry.skill_focus,
    mise_en_place: entry.mise_en_place,
    weather_mood: entry.weather_mood,
    source: entry.source,
    external: true,
    ingredients: [],
    steps: [],
    hasFullData: false,
    onlineOnly: true
  });
  return enrichEditorial(stub, { weatherTag: entry.weather_primary, effortLevel: entry.effort });
}

async function fetchSpoonacularById(id) {
  const numId = id.replace(/^spoon-/, '');
  const apiKey = getSpoonacularApiKey();
  if (!apiKey) return null;

  const url = `https://api.spoonacular.com/recipes/${numId}/information?apiKey=${apiKey}&language=en`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) return null;
  const data = await res.json();
  const recipe = mapSpoonacularRecipe(data);
  return enrichRecipeComplexity({ ...recipe, hasFullData: true, onlineOnly: false });
}

/** Resolve full recipe by id */
export async function resolveRecipe(id) {
  await Promise.all([ensureIndexLoaded(), ensureOriginalLoaded()]);

  const custom = getCustomRecipes().find((r) => r.id === id);
  if (custom) return finalizeRecipe(enrichRecipeComplexity(custom), null);

  const original = originalById?.get(id);
  if (original) return finalizeRecipe(enrichRecipeComplexity(original), null);

  let recipe = await getRecipe(id);
  const entry = indexById.get(id);

  if (recipe?.ingredients?.length) {
    if (entry?.idMeal && recipe.idMeal && String(recipe.idMeal) !== String(entry.idMeal)) {
      recipe = null;
    } else {
      const merged = entry?.image ? { ...recipe, image: entry.image } : recipe;
      return finalizeRecipe(enrichRecipeComplexity(merged), entry);
    }
  }

  if (!entry) return recipe ?? null;

  if (entry.idMeal) {
    try {
      const catalog = await loadCatalog();
      const override = (catalog.meals || []).find((m) => m.idMeal === entry.idMeal);
      const meal = await fetchMealById(entry.idMeal);
      const meta = override || buildMetaFromMeal(meal, catalog.discovery || {});
      recipe = mapMealToRecipe(meal, { ...meta, slug: entry.id });
      recipe = reconcileRecipeImage(recipe, entry, meal);
      recipe = {
        ...recipe,
        tier: entry.tier,
        qualityScore: entry.qualityScore,
        hasFullData: true,
        onlineOnly: false
      };
      recipe = finalizeRecipe(enrichRecipeComplexity(recipe), entry);
      if (titlesMatch(entry.name || entry.name_en, meal.strMeal)) {
        await putRecipes([recipe]);
      }
      return recipe;
    } catch {
      /* fall through to stub */
    }
  }

  if (id.startsWith('spoon-')) {
    recipe = await fetchSpoonacularById(id);
    if (recipe) {
      recipe = finalizeRecipe(enrichRecipeComplexity(recipe), entry);
      await putRecipes([recipe]);
      return recipe;
    }
  }

  return stubFromIndexEntry(entry);
}

const RESOLVE_BATCH_SIZE = 10;

function canResolveFromNetwork(recipe) {
  if (!recipe?.id) return false;
  if (recipe.idMeal) return true;
  if (recipe.id.startsWith('spoon-') && getSpoonacularApiKey()) return true;
  return false;
}

/** Resolve stub entries so allergen/diet filters see real ingredients (network required). */
async function resolveStubsForStrictPool(pool) {
  const stubs = pool.filter((r) => !r.ingredients?.length && canResolveFromNetwork(r));
  if (!stubs.length) return pool;

  const byId = new Map(pool.map((r) => [r.id, r]));

  for (let i = 0; i < stubs.length; i += RESOLVE_BATCH_SIZE) {
    const chunk = stubs.slice(i, i + RESOLVE_BATCH_SIZE);
    const settled = await Promise.all(
      chunk.map(async (stub) => {
        try {
          const full = await resolveRecipe(stub.id);
          return full ? [stub.id, full] : null;
        } catch {
          return null;
        }
      })
    );
    for (const item of settled) {
      if (item) byId.set(item[0], item[1]);
    }
  }

  return [...byId.values()];
}

function filterPoolForStrictMode(pool) {
  return pool.filter((r) => r?.ingredients?.length && isRecipeAllowed(r));
}

/**
 * Build planning pool: merge index metadata with IDB full recipes.
 * When exclusions/diet filters are active, stubs are resolved via API first —
 * allergen accuracy over offline planning on empty ingredient lists.
 */
export async function getPlanningPool(options = {}) {
  const strict = options.allergenStrict ?? hasStrictFilterActive();
  await Promise.all([ensureIndexLoaded(), ensureOriginalLoaded()]);

  const { getAllRecipes } = await import('./recipe-idb.js');
  const stored = await getAllRecipes();
  const storedById = new Map(stored.map((r) => [r.id, r]));
  const seenIds = new Set();
  const pool = [];

  // 1. User custom recipes (always full offline data)
  for (const custom of getCustomRecipes()) {
    if (!custom?.id || seenIds.has(custom.id)) continue;
    seenIds.add(custom.id);
    pool.push(finalizeRecipe(enrichRecipeComplexity(custom), null));
  }

  // 2. Original GourmetOS bilingual chef collection (128+ full offline recipes)
  for (const orig of originalCache?.recipes || []) {
    if (!orig?.id || seenIds.has(orig.id)) continue;
    seenIds.add(orig.id);
    pool.push(finalizeRecipe(enrichRecipeComplexity(orig), null));
  }

  // 3. TheMealDB index merged with hydrated IDB bodies
  for (const entry of indexCache.entries) {
    if (seenIds.has(entry.id)) continue;
    seenIds.add(entry.id);
    const full = storedById.get(entry.id);
    if (full?.ingredients?.length) {
      pool.push(
        finalizeRecipe(
          enrichRecipeComplexity({
            ...full,
            hasFullData: true,
            onlineOnly: false
          }),
          entry
        )
      );
    } else {
      pool.push(stubFromIndexEntry(entry));
    }
  }

  // 4. Extra IDB recipes (AI-generated `ai-*` & Spoonacular `spoon-*`)
  for (const r of stored) {
    if (!r?.id || seenIds.has(r.id)) continue;
    seenIds.add(r.id);
    pool.push(enrichRecipeComplexity(r));
  }

  if (strict) {
    // Only hit the network for stubs if local full recipes (original + hydrated IDB + AI) are scarce
    const localAllowedFull = filterPoolForStrictMode(pool);
    if (localAllowedFull.length >= 45) {
      return localAllowedFull;
    }
    const resolved = await resolveStubsForStrictPool(pool);
    return filterPoolForStrictMode(resolved);
  }

  return pool;
}

export async function resolveRecipesForSlots(recipeIds) {
  const unique = [...new Set(recipeIds.filter(Boolean))];
  const resolved = await Promise.all(unique.map((id) => resolveRecipe(id)));
  return new Map(unique.map((id, i) => [id, resolved[i]]));
}

export function isOnlineOnly(recipe) {
  return recipe?.onlineOnly === true || !recipe?.ingredients?.length;
}

export async function getIndexCount() {
  await ensureIndexLoaded();
  return indexCache?.count ?? indexCache?.entries?.length ?? 0;
}
