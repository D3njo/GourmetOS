import { getPreferences, getLocale as getStoredLocale } from './storage.js';
import { filterByExclusions, getAllExcludedTerms, isRecipeAllowed } from './exclusions.js';
import { applyRecipeOverride } from './recipe-store.js';
import { getPlanningPool } from './recipe-loader.js';
import { syncRecipePool, getSyncStatus } from './pool-sync.js';
import { migrateFromLocalStorage } from './recipe-idb.js';
import { bootstrapFromBundledIfEmpty } from './recipe-bootstrap.js';
import {
  enrichRecipeComplexity,
  effortMatchesFilter
} from './recipe-complexity.js';
import { toDateKey } from './menu-refresh.js';
import { getRecipeWeatherPrimary } from './weather-buckets.js';
import { enrichEditorial } from './editorial-recipe.js';
import { inferDishFamily, isSoupOrStew } from './dish-family.js';
import { violatesWeeklyCaps } from './week-composition.js';
import { rankRecipes } from './recommendation-engine.js';
import { pickFromRankedList } from './recipe-picker.js';
import { t } from './i18n.js';

let recipeDatabase = null;

function localizeCategories() {
  return {
    produce: { label: t('cat_produce'), emoji: '🥕' },
    butchery: { label: t('cat_butchery'), emoji: '🥩' },
    dry_goods: { label: t('cat_dry_goods'), emoji: '🥫' },
    spices: { label: t('cat_spices'), emoji: '🥣' }
  };
}

function localizeRecipe(recipe, locale = getStoredLocale()) {
  if (!recipe) return recipe;
  const isDe = locale === 'de';

  const name = isDe
    ? recipe.name_de || recipe._de?.name || recipe.name || recipe.name_en
    : recipe.name_en || recipe._en?.name || recipe.name;

  const description = isDe
    ? recipe.description_de || recipe._de?.description || recipe.description || recipe.description_en
    : recipe.description_en || recipe._en?.description || recipe.description;

  const technique = isDe
    ? recipe.technique_de || recipe._de?.technique || recipe.technique || recipe.technique_en
    : recipe.technique_en || recipe._en?.technique || recipe.technique;

  const ingredients = Array.isArray(recipe.ingredients)
    ? recipe.ingredients.map((ing) => ({
        ...ing,
        name: isDe ? ing.name_de || ing.name : ing.name_en || ing.name
      }))
    : recipe.ingredients;

  const steps = Array.isArray(recipe.steps)
    ? recipe.steps.map((step) => ({
        ...step,
        text: isDe ? step.text_de || step.text : step.text_en || step.text
      }))
    : recipe.steps;

  const why_this_works = isDe
    ? recipe.why_this_works_de || recipe.why_this_works
    : recipe.why_this_works_en || recipe.why_this_works;

  const chef_move = isDe
    ? recipe.chef_move_de || recipe.chef_move
    : recipe.chef_move_en || recipe.chef_move;

  const mise_en_place = isDe
    ? recipe.mise_en_place_de || recipe.mise_en_place
    : recipe.mise_en_place_en || recipe.mise_en_place;

  return {
    ...recipe,
    name: name ?? recipe.name,
    description: description ?? recipe.description,
    technique: technique ?? recipe.technique,
    ingredients,
    steps,
    why_this_works,
    chef_move,
    mise_en_place,
    dish_family: recipe.dish_family || inferDishFamily(recipe),
    source: recipe.source
      ? {
          ...recipe.source,
          name: isDe
            ? recipe.source_label_de ?? recipe.source.name
            : recipe._en?.source_name ?? recipe.source_label_en ?? recipe.source.name
        }
      : recipe.source
  };
}

export function prepareRecipe(recipe, context = {}) {
  const locale = context.locale || getStoredLocale();
  const base = enrichRecipeComplexity(applyRecipeOverride(localizeRecipe(recipe, locale)));
  const editorial = enrichEditorial(base, context);
  return {
    ...editorial,
    dish_family: editorial.dish_family || inferDishFamily(editorial)
  };
}

async function buildCatalog(locale) {
  await migrateFromLocalStorage();
  await bootstrapFromBundledIfEmpty();
  const recipes = await getPlanningPool();
  return recipes.map((r) => prepareRecipe(r, { locale }));
}

export async function loadRecipes() {
  const locale = getStoredLocale();
  if (recipeDatabase && recipeDatabase._locale === locale) {
    return recipeDatabase;
  }

  const recipes = await buildCatalog(locale);

  recipeDatabase = {
    version: '5.0',
    recipes,
    categories: localizeCategories(),
    _locale: locale
  };
  return recipeDatabase;
}

export async function refreshRecipeCatalog(onProgress) {
  await syncRecipePool({ force: true, onProgress });
  invalidateRecipeCache();
  return loadRecipes();
}

export async function clearRecipePool() {
  const { clearRecipes, setSyncMeta } = await import('./recipe-idb.js');
  await clearRecipes();
  await setSyncMeta('pool_sync', { tmdComplete: false, spoonOffset: 0, lastRun: null });
  invalidateRecipeCache();
}

export { syncRecipePool, getSyncStatus };

export function invalidateRecipeCache() {
  recipeDatabase = null;
}

export function getRecipeById(recipes, id) {
  const found = recipes.find((r) => r.id === id) ?? null;
  return found ? prepareRecipe(found) : null;
}

function filterByEffort(pool, effortLevel) {
  if (!effortLevel) return pool;

  const strict = pool.filter((r) => r.effort === effortLevel);
  if (strict.length >= 4) return strict;

  const relaxed = pool.filter((r) => effortMatchesFilter(r.effort, effortLevel));
  return relaxed.length ? relaxed : pool;
}

/**
 * Weather bucket match.
 * When `softBlend` is enabled, cold/hot days also welcome `mild` dishes
 * (excluding extra cold soups when already capped) so rainy weeks get roasts,
 * stir-fries, curries, bowls, pasta, and fish rather than 7 soups.
 */
export function matchesWeatherBucket(recipe, weatherTag, { softBlend = false } = {}) {
  const primary = getRecipeWeatherPrimary(recipe);
  if (primary === weatherTag) return true;
  if (!softBlend) return false;
  if (weatherTag === 'cold') return primary === 'mild' && !isSoupOrStew(recipe);
  if (weatherTag === 'hot') return primary === 'mild' && !isSoupOrStew(recipe);
  if (weatherTag === 'mild') return true;
  return false;
}

export function filterRecipes(
  recipes,
  { weatherTag, excludedTags = null, mealType = null, effortLevel = null, softWeather = true }
) {
  const { presetTags, customTerms } = getAllExcludedTerms();
  const tags = excludedTags ?? presetTags;

  let pool = recipes.filter((recipe) => {
    const weatherMatch = matchesWeatherBucket(recipe, weatherTag, { softBlend: softWeather });
    const mealMatch = !mealType || (recipe.meal_type || []).includes(mealType);
    return weatherMatch && mealMatch;
  });

  pool = filterByExclusions(pool, tags, customTerms);
  pool = pool.filter((r) => isRecipeAllowed(r, { presetTags: tags, customTerms }));
  pool = filterByEffort(pool, effortLevel);
  return pool;
}

function buildDiversityFromContext(opts) {
  return opts.diversity || {
    usedIds: opts.usedIds,
    usedCuisines: opts.usedCuisines,
    cuisineCounts: opts.cuisineCounts,
    usedProteins: opts.usedProteins,
    proteinCounts: opts.proteinCounts,
    usedTastes: opts.usedTastes,
    usedTechniques: opts.usedTechniques,
    usedDishFamilies: opts.usedDishFamilies,
    dishFamilyCounts: opts.dishFamilyCounts,
    lastDayDishFamilies: opts.lastDayDishFamilies,
    lastDayProteins: opts.lastDayProteins,
    recentCookedFamilies: opts.recentCookedFamilies,
    nutrition: opts.weekNutrition
  };
}

function rankingContext(opts, diversity) {
  return {
    weatherTag: opts.weatherTag,
    mealType: opts.mealType,
    effortLevel: opts.effortLevel,
    dayIndex: opts.dayIndex || 0,
    usedIds: diversity.usedIds,
    usedCuisines: diversity.usedCuisines,
    cuisineCounts: diversity.cuisineCounts,
    usedProteins: diversity.usedProteins,
    proteinCounts: diversity.proteinCounts,
    usedTastes: diversity.usedTastes,
    usedTechniques: diversity.usedTechniques,
    usedDishFamilies: diversity.usedDishFamilies,
    dishFamilyCounts: diversity.dishFamilyCounts,
    lastDayDishFamilies: diversity.lastDayDishFamilies,
    lastDayProteins: diversity.lastDayProteins,
    recentCookedFamilies: diversity.recentCookedFamilies,
    weekNutrition: diversity.nutrition
  };
}

/** First allowed recipe from ranked pool (allergen + diet + weekly caps), with relaxed fallbacks. */
export function findAllowedRecipe(recipes, opts = {}) {
  const {
    weatherTag,
    mealType = null,
    excludedTags = null,
    effortLevel = null,
    dayIndex = 0,
    excludeRecipeIds = null
  } = opts;
  const { presetTags, customTerms } = getAllExcludedTerms();
  const tags = excludedTags ?? presetTags;
  const allowOpts = { presetTags: tags, customTerms };
  const diversity = buildDiversityFromContext(opts);
  const hardExclude = new Set([
    ...(excludeRecipeIds instanceof Set ? excludeRecipeIds : excludeRecipeIds || []),
    ...(diversity.usedIds || [])
  ]);

  const pools = [
    filterRecipes(recipes, { weatherTag, excludedTags: tags, mealType, effortLevel, softWeather: true }),
    filterRecipes(recipes, { weatherTag, excludedTags: tags, effortLevel: null, mealType, softWeather: true }),
    filterRecipes(recipes, { weatherTag, excludedTags: tags, softWeather: true }),
    recipes.filter((r) => isRecipeAllowed(r, allowOpts))
  ];

  // Pass A: respect both hardExclude AND weekly family/cuisine/protein caps
  for (const pool of pools) {
    if (!pool.length) continue;
    const ranked = rankRecipes(pool, rankingContext(opts, diversity));
    const freshCapped = ranked.filter(
      ({ recipe }) =>
        isRecipeAllowed(recipe, allowOpts) &&
        !hardExclude.has(recipe.id) &&
        !violatesWeeklyCaps(recipe, diversity)
    );
    if (freshCapped.length) {
      const pickedId = pickFromRankedList(freshCapped, dayIndex);
      const match = freshCapped.find(({ recipe }) => recipe.id === pickedId) || freshCapped[0];
      if (match) return prepareRecipe(match.recipe);
    }
  }

  // Pass B: relax caps, still avoid intra-week usedIds & recent hardExclude
  for (const pool of pools) {
    if (!pool.length) continue;
    const ranked = rankRecipes(pool, rankingContext(opts, diversity));
    const fresh = ranked.filter(
      ({ recipe }) => isRecipeAllowed(recipe, allowOpts) && !hardExclude.has(recipe.id)
    );
    if (fresh.length) {
      const pickedId = pickFromRankedList(fresh, dayIndex);
      const match = fresh.find(({ recipe }) => recipe.id === pickedId) || fresh[0];
      if (match) return prepareRecipe(match.recipe);
    }
  }

  // Pass C: avoid intra-week duplicates even if recent-history relaxed
  const intraWeekOnly = diversity.usedIds || new Set();
  const nonDup = recipes.find(
    (r) => isRecipeAllowed(r, allowOpts) && !intraWeekOnly.has(r.id)
  );
  if (nonDup) return prepareRecipe(nonDup);

  const fallback = recipes.find((r) => isRecipeAllowed(r, allowOpts));
  return fallback ? prepareRecipe(fallback) : null;
}

export { inferProtein } from './recipe-meta.js';

export function getRecipeOptions(recipes, opts = {}) {
  const {
    weatherTag,
    mealType = null,
    excludedTags = null,
    effortLevel = null,
    limit = 3,
    excludeRecipeIds = null
  } = opts;
  const { presetTags, customTerms } = getAllExcludedTerms();
  const tags = excludedTags ?? presetTags;
  const allowOpts = { presetTags: tags, customTerms };
  const diversity = buildDiversityFromContext(opts);
  const recentExclude =
    excludeRecipeIds instanceof Set ? excludeRecipeIds : new Set(excludeRecipeIds || []);
  const intraWeekIds = diversity.usedIds || new Set();

  let pool = filterRecipes(recipes, {
    weatherTag,
    excludedTags: tags,
    mealType,
    effortLevel,
    softWeather: true
  });

  if (pool.length < Math.min(limit, 6)) {
    const broader = filterRecipes(recipes, {
      weatherTag,
      excludedTags: tags,
      effortLevel: null,
      mealType,
      softWeather: true
    });
    if (broader.length > pool.length) pool = broader;
  }
  if (pool.length < Math.min(limit, 4)) {
    const weatherOnly = filterRecipes(recipes, {
      weatherTag,
      excludedTags: tags,
      softWeather: true
    });
    if (weatherOnly.length > pool.length) pool = weatherOnly;
  }
  if (!pool.length) {
    pool = recipes.filter((r) => isRecipeAllowed(r, allowOpts));
  }

  const ranked = rankRecipes(pool, rankingContext(opts, diversity));

  const seen = new Set();
  const result = [];

  const pushRanked = ({ allowRecent = false, allowCapViolation = false, allowIntraWeek = false } = {}) => {
    for (const { recipe, reasons, score, dishFamily } of ranked) {
      if (seen.has(recipe.id)) continue;
      if (!allowIntraWeek && intraWeekIds.has(recipe.id)) continue;
      if (!allowRecent && recentExclude.has(recipe.id)) continue;
      if (!allowCapViolation && violatesWeeklyCaps(recipe, diversity)) continue;
      seen.add(recipe.id);
      result.push({
        ...prepareRecipe(recipe),
        _recScore: score,
        _recReasons: reasons,
        _dishFamily: dishFamily
      });
      if (result.length >= limit) break;
    }
  };

  // Strict pass: fresh, non-duplicate, within weekly dish-family/protein/cuisine caps
  pushRanked({ allowRecent: false, allowCapViolation: false, allowIntraWeek: false });

  // Only relax caps if fewer than 4 fresh capped options exist
  const minHealthy = Math.min(limit, 4);
  if (result.length < minHealthy) {
    pushRanked({ allowRecent: false, allowCapViolation: true, allowIntraWeek: false });
  }
  // Only relax recent cooldown if still thin
  if (result.length < minHealthy && recentExclude.size) {
    pushRanked({ allowRecent: true, allowCapViolation: false, allowIntraWeek: false });
  }
  if (result.length < minHealthy && recentExclude.size) {
    pushRanked({ allowRecent: true, allowCapViolation: true, allowIntraWeek: false });
  }
  if (result.length === 0) {
    pushRanked({ allowRecent: true, allowCapViolation: true, allowIntraWeek: true });
  }

  return result;
}

export async function getActiveRecipeFromPlan(weeklyPlan) {
  const db = await loadRecipes();
  const todayStr = toDateKey();
  const todayDay = weeklyPlan?.find((d) => d.dateStr === todayStr);

  const slot = todayDay?.slots?.[0];
  const candidate = slot?.selected ?? todayDay?.recipes?.[0];
  const allowed =
    (candidate && isRecipeAllowed(candidate) ? candidate : null) ||
    db.recipes.find((r) => isRecipeAllowed(r)) ||
    null;
  const recipe = allowed ? prepareRecipe(allowed) : candidate ? prepareRecipe(candidate) : null;
  const weatherTag = todayDay?.weatherTag ?? 'mild';

  return {
    recipe,
    weatherTag,
    categories: db.categories,
    todayDay,
    primarySlot: slot
  };
}

export { loadRecipes as getRecipeDatabase };
export { inferWeatherPrimary, getRecipeWeatherPrimary } from './weather-buckets.js';
