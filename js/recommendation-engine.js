/**
 * Explainable recommendation scoring v3 — weather mood, dish-family diversity,
 * active nutritional balance, personal ratings, taste, occasion, and history.
 */

import { getPreferences, getHomeInventory, getRecentRecipeScorePenalty } from './storage.js';
import { highProteinBoost } from './protein-preferences.js';
import { homeIngredientBoost } from './home-inventory.js';
import { isFavorite, getUserRating } from './recipe-store.js';
import { effortScoreBoost } from './recipe-complexity.js';
import { inferProtein } from './recipe-meta.js';
import { inferDishFamily, getWeeklyFamilyCap } from './dish-family.js';
import { nutritionBalanceBoost } from './nutrition-balance.js';
import {
  inferTasteProfile,
  inferWeatherMood,
  inferOccasion,
  inferTechnique
} from './editorial-recipe.js';

export function scoreRecipe(recipe, context = {}) {
  const wd = context.weekDiversity || null;
  const {
    weatherTag = 'mild',
    mealType = null,
    effortLevel = null,
    dayIndex = 0,
    listIndex = 0,
    usedIds = wd?.usedIds ?? null,
    usedCuisines = wd?.usedCuisines ?? null,
    cuisineCounts = wd?.cuisineCounts ?? null,
    usedProteins = wd?.usedProteins ?? null,
    proteinCounts = wd?.proteinCounts ?? null,
    usedTastes = wd?.usedTastes ?? null,
    usedTechniques = wd?.usedTechniques ?? null,
    usedDishFamilies = wd?.usedDishFamilies ?? null,
    dishFamilyCounts = wd?.dishFamilyCounts ?? null,
    lastDayDishFamilies = wd?.lastDayDishFamilies ?? null,
    lastDayProteins = wd?.lastDayProteins ?? null,
    recentCookedFamilies = wd?.recentCookedFamilies ?? null,
    weekNutrition = wd?.nutrition ?? null
  } = context;

  const prefs = getPreferences();
  const reasons = [];
  let score = 0;

  if (mealType && (recipe.meal_type || []).includes(mealType)) {
    score += 3;
    reasons.push('mealTypeMatch');
  }

  const effortBoost = effortScoreBoost(recipe.effort, effortLevel);
  if (effortBoost > 0) {
    score += effortBoost;
    reasons.push('effortMatch');
  }

  const recipeMood = recipe.weather_mood || inferWeatherMood(recipe.weather_primary || weatherTag);
  const targetMood = inferWeatherMood(weatherTag);
  if (recipeMood === targetMood) {
    score += 2.2;
    reasons.push('weatherMood');
  } else if (recipe.weather_primary === 'mild') {
    score += 0.8;
  }

  const taste = recipe.taste_profile || inferTasteProfile(recipe);
  if (weatherTag === 'hot' && ['bright', 'fresh', 'clean'].includes(taste)) {
    score += 1.4;
    reasons.push('tasteWeather');
  } else if (weatherTag === 'cold' && ['comforting', 'rich', 'umami', 'smoky'].includes(taste)) {
    score += 1.2;
    reasons.push('tasteWeather');
  }

  const occasion = recipe.occasion || inferOccasion(recipe, weatherTag);
  if (effortLevel === 'elaborate' && occasion === 'date-night') {
    score += 1;
    reasons.push('occasionFit');
  }
  if (effortLevel === 'quick' && occasion === 'solo') {
    score += 0.8;
    reasons.push('occasionFit');
  }

  if (recipe.tier === 'premium') {
    score += 1.4;
    reasons.push('premium');
  }
  if (recipe.qualityScore) score += Math.min(8, recipe.qualityScore * 0.7);
  if (recipe.rating) score += recipe.rating * 0.7;
  if (recipe.chef) score += 0.8;
  if (recipe.fineDiningMeta?.style === 'haute-cuisine') {
    score += 0.8;
    reasons.push('hauteCuisine');
  }
  if (recipe.hasFullData !== false && recipe.ingredients?.length) score += 0.8;
  if (recipe.isOriginal) score += 0.7;
  if (recipe.isAiGenerated) {
    score += 1.0;
    reasons.push('aiCreation');
  }
  if (recipe.external) score += 0.3;
  if (prefs.preferExoticIngredients && recipe.exoticScore) score += recipe.exoticScore * 0.8;

  if (isFavorite(recipe.id)) {
    score += 3;
    reasons.push('favorite');
  }

  const userStars = getUserRating(recipe.id);
  if (userStars >= 5) score += 3.5;
  else if (userStars === 4) score += 2.0;
  else if (userStars === 2) score -= 4.0;
  else if (userStars === 1) score -= 9.0;

  if (prefs.preferHighProtein) {
    const proteinBoost = highProteinBoost(recipe);
    if (proteinBoost > 0) {
      score += proteinBoost;
      reasons.push('highProtein');
    }
  }

  if (prefs.preferHomeIngredients) {
    const inventory = context.homeInventory ?? getHomeInventory();
    const { boost, missing, total } = homeIngredientBoost(recipe, inventory);
    if (boost > 0) {
      score += boost;
      reasons.push('usesHomeIngredients');
      if (total > 0 && missing.length <= 2) reasons.push('minimalShopping');
    }
  }

  // Active weekly nutrition balancing
  const nut = nutritionBalanceBoost(recipe, weekNutrition);
  if (nut.boost !== 0) {
    score += nut.boost;
    for (const r of nut.reasons) {
      if (!reasons.includes(r)) reasons.push(r);
    }
  }

  const recentPenalty = getRecentRecipeScorePenalty(recipe.id);
  if (recentPenalty < 0) {
    score += recentPenalty;
    reasons.push('recentlyServed');
  }

  // Intra-week dish-ID hard penalty
  if (usedIds?.has(recipe.id)) {
    score -= 25;
    reasons.push('repeatDish');
  }

  // Dish-family diversity & hard cap penalty (eliminates "100x soup")
  const family = inferDishFamily(recipe);
  const familyCount =
    dishFamilyCounts?.get(family) ?? (usedDishFamilies?.has(family) ? 1 : 0);
  const familyCap = getWeeklyFamilyCap(family);

  if (familyCount === 0 && usedDishFamilies?.size > 0 && family !== 'other') {
    score += 3.5;
    reasons.push('freshDishFamily');
  } else if (familyCount >= familyCap) {
    score -= family === 'soup_stew' ? 24 : 18;
    reasons.push('repeatDishFamily');
  } else if (familyCount > 0) {
    score -= family === 'soup_stew' ? 16 : 8 * familyCount;
    reasons.push('repeatDishFamily');
  }

  if (lastDayDishFamilies?.has(family)) {
    score -= 9;
    reasons.push('consecutiveDishFamily');
  }

  if (recentCookedFamilies?.has(family)) {
    score -= 5;
  }

  // Cuisine diversity (scaled by repeat count)
  if (recipe.cuisine) {
    const cCount =
      cuisineCounts?.get(recipe.cuisine) ?? (usedCuisines?.has(recipe.cuisine) ? 1 : 0);
    if (cCount > 0) {
      score -= 4.5 * cCount;
      reasons.push('repeatCuisine');
    }
  }

  // Protein diversity + no consecutive-day protein repeats
  const protein = inferProtein(recipe);
  const pCount =
    proteinCounts?.get(protein) ?? (usedProteins?.has(protein) ? 1 : 0);
  if (pCount > 0 && protein !== 'other') {
    score -= 5 * pCount;
    reasons.push('repeatProtein');
  }
  if (lastDayProteins?.has(protein) && protein !== 'other') {
    score -= 6;
  }

  if (usedTastes?.has(taste)) {
    score -= 2.5;
    reasons.push('repeatTaste');
  }

  const technique = recipe.technique || inferTechnique(recipe);
  if (technique && usedTechniques?.has(technique)) {
    score -= 2.5;
    reasons.push('repeatTechnique');
  }

  score -= (listIndex + dayIndex) * 0.004;

  return { score, reasons, taste, occasion, technique, dishFamily: family };
}

export function rankRecipes(recipes, context = {}) {
  return recipes
    .map((recipe, i) => {
      const result = scoreRecipe(recipe, { ...context, listIndex: i });
      return { recipe, ...result };
    })
    .sort((a, b) => b.score - a.score);
}
