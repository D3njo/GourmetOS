/**
 * Weekly plan composition — dish-family caps, protein/cuisine spread,
 * running nutrition balance, composition score, and story.
 */

import { t, tFmt } from './i18n.js';
import { inferTasteProfile, inferTechnique } from './editorial-recipe.js';
import { inferProtein } from './recipe-meta.js';
import { inferDishFamily, getWeeklyFamilyCap } from './dish-family.js';
import { estimateRecipeNutrition, summarizeWeekNutrition } from './nutrition-balance.js';
import { getRecentlyCookedDishFamilies } from './storage.js';

export function createWeekDiversity() {
  return {
    usedIds: new Set(),
    usedCuisines: new Set(),
    cuisineCounts: new Map(),
    usedProteins: new Set(),
    proteinCounts: new Map(),
    usedTastes: new Set(),
    usedTechniques: new Set(),
    usedDishFamilies: new Set(),
    dishFamilyCounts: new Map(),
    lastDayDishFamilies: new Set(),
    lastDayProteins: new Set(),
    recentCookedFamilies: getRecentlyCookedDishFamilies(3),
    nutrition: {
      meals: 0,
      totalKcal: 0,
      totalProtein: 0,
      totalCarbs: 0,
      totalFat: 0,
      veggieMeals: 0,
      plantMeals: 0,
      seafoodMeals: 0,
      wholeGrainMeals: 0,
      heavyMeals: 0
    }
  };
}

export function trackWeekRecipe(recipe, diversity) {
  if (!recipe || !diversity) return;
  diversity.usedIds.add(recipe.id);

  if (recipe.cuisine) {
    diversity.usedCuisines.add(recipe.cuisine);
    diversity.cuisineCounts?.set(
      recipe.cuisine,
      (diversity.cuisineCounts.get(recipe.cuisine) || 0) + 1
    );
  }

  const protein = inferProtein(recipe);
  diversity.usedProteins.add(protein);
  diversity.proteinCounts?.set(protein, (diversity.proteinCounts.get(protein) || 0) + 1);

  diversity.usedTastes.add(recipe.taste_profile || inferTasteProfile(recipe));

  const technique = recipe.technique || inferTechnique(recipe);
  if (technique) diversity.usedTechniques.add(technique);

  const family = inferDishFamily(recipe);
  diversity.usedDishFamilies?.add(family);
  diversity.dishFamilyCounts?.set(family, (diversity.dishFamilyCounts.get(family) || 0) + 1);

  if (diversity.nutrition) {
    const n = estimateRecipeNutrition(recipe);
    diversity.nutrition.meals += 1;
    diversity.nutrition.totalKcal += n.kcal;
    diversity.nutrition.totalProtein += n.protein_g;
    diversity.nutrition.totalCarbs += n.carbs_g;
    diversity.nutrition.totalFat += n.fat_g;
    if (n.veggie_rich) diversity.nutrition.veggieMeals += 1;
    if (n.legume_plant) diversity.nutrition.plantMeals += 1;
    if (n.omega3_seafood) diversity.nutrition.seafoodMeals += 1;
    if (n.whole_grain) diversity.nutrition.wholeGrainMeals += 1;
    if (n.heavy_rich) diversity.nutrition.heavyMeals += 1;
  }
}

export function commitDayDiversity(diversity, dayRecipes = []) {
  if (!diversity) return;
  diversity.lastDayDishFamilies = new Set(
    dayRecipes.filter(Boolean).map((r) => inferDishFamily(r))
  );
  diversity.lastDayProteins = new Set(
    dayRecipes.filter(Boolean).map((r) => inferProtein(r))
  );
}

/**
 * True when picking `recipe` would exceed hard weekly variety caps
 * (e.g. >1 soup/stew per week, >2 of same cuisine, >2 of same meat/fish).
 */
export function violatesWeeklyCaps(recipe, diversity) {
  if (!recipe || !diversity) return false;
  if (diversity.usedIds?.has(recipe.id)) return true;

  const family = inferDishFamily(recipe);
  const famCount = diversity.dishFamilyCounts?.get(family) || 0;
  if (famCount >= getWeeklyFamilyCap(family)) return true;

  if (recipe.cuisine) {
    const cuisineCount = diversity.cuisineCounts?.get(recipe.cuisine) || 0;
    if (cuisineCount >= 2) return true;
  }

  const protein = inferProtein(recipe);
  if (protein && protein !== 'other') {
    const maxProtein = ['plant', 'legume', 'egg', 'dairy_veg'].includes(protein) ? 3 : 2;
    const protCount = diversity.proteinCounts?.get(protein) || 0;
    if (protCount >= maxProtein) return true;
  }

  return false;
}

export function computeCompositionScore(weeklyPlan) {
  if (!weeklyPlan?.length) {
    return {
      score: 0,
      proteins: 0,
      cuisines: 0,
      tastes: 0,
      families: 0,
      efforts: [],
      nutrition: summarizeWeekNutrition([])
    };
  }

  const proteins = new Set();
  const cuisines = new Set();
  const tastes = new Set();
  const families = new Set();
  const efforts = [];

  for (const day of weeklyPlan) {
    const recipes = day.recipes?.length
      ? day.recipes
      : (day.slots || []).map((s) => s?.selected).filter(Boolean);
    for (const recipe of recipes) {
      if (!recipe) continue;
      proteins.add(inferProtein(recipe));
      if (recipe.cuisine) cuisines.add(recipe.cuisine);
      tastes.add(recipe.taste_profile || inferTasteProfile(recipe));
      families.add(inferDishFamily(recipe));
    }
    if (day.effortLevel) efforts.push(day.effortLevel);
  }

  const nutrition = summarizeWeekNutrition(weeklyPlan);
  const familyScore = Math.min(families.size, 6) * 4; // up to 24
  const proteinScore = Math.min(proteins.size, 5) * 4; // up to 20
  const cuisineScore = Math.min(cuisines.size, 6) * 3; // up to 18
  const tasteScore = Math.min(tastes.size, 5) * 2.4; // up to 12
  const effortVariety = new Set(efforts).size >= 2 ? 6 : 3;
  const nutritionScore = Math.round((nutrition.balanceScore / 100) * 20); // up to 20
  const score = Math.min(
    100,
    Math.round(familyScore + proteinScore + cuisineScore + tasteScore + effortVariety + nutritionScore)
  );

  return {
    score,
    proteins: proteins.size,
    cuisines: cuisines.size,
    tastes: tastes.size,
    families: families.size,
    efforts,
    nutrition
  };
}

export function buildWeekStory(weeklyPlan) {
  if (!weeklyPlan?.length) return '';

  const coldDays = weeklyPlan.filter((d) => d.weatherTag === 'cold').length;
  const hotDays = weeklyPlan.filter((d) => d.weatherTag === 'hot').length;
  const aiCount = weeklyPlan.reduce(
    (n, d) => n + (d.recipes || []).filter((r) => r?.isAiGenerated || r?.id?.startsWith('ai-')).length,
    0
  );
  const families = new Set();
  for (const day of weeklyPlan) {
    for (const r of day.recipes || []) {
      if (r) families.add(inferDishFamily(r));
    }
  }

  const parts = [];
  if (coldDays >= 3) parts.push(t('weekStoryCold'));
  else if (hotDays >= 3) parts.push(t('weekStoryHot'));
  else parts.push(t('weekStoryBalanced'));

  if (families.size >= 4) {
    parts.push(tFmt('weekStoryFamilies', { n: families.size }));
  }
  if (aiCount >= 1) {
    parts.push(tFmt('weekStoryAiPicks', { n: aiCount }));
  }

  const seafoodBreak = weeklyPlan.find((d) =>
    (d.recipes || []).some((r) => inferProtein(r) === 'fish' || inferProtein(r) === 'seafood')
  );
  if (seafoodBreak && coldDays >= 2) {
    parts.push(tFmt('weekStorySeafoodBreak', { day: seafoodBreak.label }));
  }

  return tFmt('weekStoryPrefix', { summary: parts.join(', ') });
}

export function compositionSummary(composition) {
  return tFmt('weekCompositionSummary', {
    score: composition.score,
    proteins: composition.proteins,
    cuisines: composition.cuisines,
    tastes: composition.tastes,
    families: composition.families ?? 0
  });
}
