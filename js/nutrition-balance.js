/**
 * Nutritional balance estimator & weekly active optimization signals.
 * Uses explicit nutrition metadata when available (original/AI recipes) and
 * ingredient/family heuristics for external/stub recipes.
 */

import { inferProtein } from './recipe-meta.js';
import { inferDishFamily } from './dish-family.js';

const VEGGIE_PATTERN =
  /\b(spinach|spinat|kale|grünkohl|broccoli|brokkoli|cauliflower|blumenkohl|zucchini|courgettes?|aubergines?|eggplants?|peppers?|paprika|tomato(?:es)?|tomaten?|carrots?|karotten?|möhren?|fennel|fenchel|asparagus|spargel|green beans?|bok choy|pak choi|cabbage|kohl|chard|mangold|arugula|rucola|lettuce|salat|cucumbers?|gurken?|radish(?:es)?|beetroot|rote bete|mushrooms?|pilze?|champignons?|shiitake|squash|kürbis|pumpkin|artichokes?|leeks?|lauch|celery|sellerie|peas|erbsen|edamame|avocados?|brussels sprouts?|rosenkohl|sweet potato(?:es)?|süßkartoffeln?)\b/i;

const LEGUME_PATTERN =
  /\b(lentils?|linsen?|chickpeas?|kichererbsen?|black beans?|white beans?|kidney beans?|cannellini|borlotti|pinto|edamame|tofu|tempeh|hummus|falafel|dal|dhal|fava|broad beans?|lupin|bohnen|split peas?)\b/i;

const OMEGA3_PATTERN =
  /\b(salmon|lachs|mackerel|makrele|sardines?|herring|hering|trout|forelle|anchov\w*|tuna|thunfisch|sea bass|wolfsbarsch|cod|kabeljau|halibut|chia|flax|leinsamen|walnuts?|waln[uü]ss\w*|hemp)\b/i;

const WHOLE_GRAIN_PATTERN =
  /\b(quinoa|farro|dinkel|spelt|barley|gerste|bulgur|buckwheat|buchweizen|brown rice|vollkorn|whole[\s-]?wheat|whole[\s-]?grain|oats|hafer|millet|hirse|rye|roggen|soba|freekeh|wild rice)\b/i;

const HEAVY_REFINED_PATTERN =
  /\b(deep[\s-]?fried|heavy cream|double cream|mascarpone|cheddar|bacon|sausage|pastry|puff pastry|cake|brownie|fudge|frosting|sugar|butter sauce|alfredo|mac and cheese)\b/i;

const FAMILY_MACRO_DEFAULTS = {
  soup_stew: { kcal: 420, protein_g: 22, carbs_g: 42, fat_g: 16, fiber_score: 6 },
  pasta_noodle: { kcal: 610, protein_g: 24, carbs_g: 76, fat_g: 21, fiber_score: 5 },
  salad_bowl: { kcal: 460, protein_g: 24, carbs_g: 42, fat_g: 20, fiber_score: 8 },
  stir_fry_wok: { kcal: 540, protein_g: 30, carbs_g: 54, fat_g: 20, fiber_score: 7 },
  roast_bake: { kcal: 590, protein_g: 30, carbs_g: 48, fat_g: 28, fiber_score: 6 },
  curry_braise: { kcal: 560, protein_g: 28, carbs_g: 54, fat_g: 24, fiber_score: 7 },
  grill_sear: { kcal: 550, protein_g: 40, carbs_g: 28, fat_g: 28, fiber_score: 5 },
  flatbread_wrap_taco: { kcal: 540, protein_g: 26, carbs_g: 58, fat_g: 21, fiber_score: 6 },
  grain_risotto_rice: { kcal: 580, protein_g: 22, carbs_g: 74, fat_g: 20, fiber_score: 6 },
  egg_breakfast: { kcal: 440, protein_g: 22, carbs_g: 38, fat_g: 21, fiber_score: 5 },
  seafood_pan: { kcal: 490, protein_g: 38, carbs_g: 26, fat_g: 24, fiber_score: 6 },
  dessert_sweet: { kcal: 460, protein_g: 7, carbs_g: 62, fat_g: 20, fiber_score: 2 },
  other: { kcal: 520, protein_g: 26, carbs_g: 48, fat_g: 22, fiber_score: 6 }
};

function ingredientText(recipe) {
  return [
    recipe.name,
    recipe.name_en,
    recipe.name_de,
    recipe.description,
    recipe.description_en,
    recipe.description_de,
    ...(recipe.ingredients || []).map((i) => `${i.name || ''} ${i.name_de || ''}`)
  ]
    .filter(Boolean)
    .join(' ');
}

function countDistinctVeggies(recipe) {
  const names = (recipe.ingredients || []).map((i) => `${i.name || ''} ${i.name_de || ''}`);
  if (!names.length) {
    return VEGGIE_PATTERN.test(ingredientText(recipe)) ? 2 : 1;
  }
  let count = 0;
  for (const n of names) {
    if (VEGGIE_PATTERN.test(n)) count += 1;
  }
  return count;
}

export function estimateRecipeNutrition(recipe) {
  if (!recipe) {
    return {
      kcal: 500,
      protein_g: 25,
      carbs_g: 48,
      fat_g: 20,
      fiber_score: 5,
      veggie_rich: false,
      legume_plant: false,
      omega3_seafood: false,
      whole_grain: false,
      heavy_rich: false,
      plant_count: 1
    };
  }

  const text = ingredientText(recipe);
  const family = inferDishFamily(recipe);
  const protein = inferProtein(recipe);
  const base = FAMILY_MACRO_DEFAULTS[family] || FAMILY_MACRO_DEFAULTS.other;
  const plantCount = countDistinctVeggies(recipe);

  const legumePlant = LEGUME_PATTERN.test(text) || protein === 'legume' || protein === 'tofu';
  const omega3Seafood = OMEGA3_PATTERN.test(text) || protein === 'fish';
  const wholeGrain = WHOLE_GRAIN_PATTERN.test(text);
  const veggieRich = plantCount >= 3 || (family === 'salad_bowl' && plantCount >= 2);
  const heavyRich = HEAVY_REFINED_PATTERN.test(text) || family === 'dessert_sweet';

  const explicit = recipe.nutrition;
  if (explicit && typeof explicit.kcal === 'number') {
    return {
      kcal: Math.round(explicit.kcal),
      protein_g: Math.round(explicit.protein_g ?? base.protein_g),
      carbs_g: Math.round(explicit.carbs_g ?? base.carbs_g),
      fat_g: Math.round(explicit.fat_g ?? base.fat_g),
      fiber_score: explicit.fiber_score ?? Math.min(10, base.fiber_score + (veggieRich ? 2 : 0) + (wholeGrain ? 1 : 0)),
      veggie_rich: explicit.veggie_rich ?? veggieRich,
      legume_plant: explicit.legume_plant ?? legumePlant,
      omega3_seafood: explicit.omega3_seafood ?? omega3Seafood,
      whole_grain: explicit.whole_grain ?? wholeGrain,
      heavy_rich: explicit.heavy_rich ?? heavyRich,
      plant_count: plantCount
    };
  }

  let protein_g = base.protein_g;
  let carbs_g = base.carbs_g;
  let fat_g = base.fat_g;
  let fiber_score = base.fiber_score;

  if (['chicken', 'poultry', 'beef', 'fish', 'seafood'].includes(protein)) {
    protein_g += 8;
  } else if (protein === 'legume' || protein === 'tofu') {
    protein_g += 4;
    fiber_score += 2;
  } else if (protein === 'plant') {
    fiber_score += 2;
    fat_g -= 2;
  }

  if (veggieRich) fiber_score += 2;
  if (wholeGrain) fiber_score += 1;
  if (heavyRich) {
    fat_g += 8;
    fiber_score = Math.max(1, fiber_score - 2);
  }

  const kcal = Math.round(protein_g * 4 + carbs_g * 4 + fat_g * 9);
  return {
    kcal,
    protein_g: Math.round(protein_g),
    carbs_g: Math.round(carbs_g),
    fat_g: Math.round(fat_g),
    fiber_score: Math.max(1, Math.min(10, fiber_score)),
    veggie_rich: veggieRich,
    legume_plant: legumePlant,
    omega3_seafood: omega3Seafood,
    whole_grain: wholeGrain,
    heavy_rich: heavyRich,
    plant_count: plantCount
  };
}

/**
 * Active nutrition balance adjustment during weekly plan scoring.
 * Rewards recipes that fill current weekly gaps (greens, fiber, legumes, omega-3, protein).
 */
export function nutritionBalanceBoost(recipe, weekNutritionInput = null) {
  const weekNutrition = weekNutritionInput?.nutrition || weekNutritionInput;
  if (!recipe || !weekNutrition || weekNutrition.meals < 1) {
    return { boost: 0, reasons: [] };
  }

  const n = estimateRecipeNutrition(recipe);
  const meals = weekNutrition.meals;
  let boost = 0;
  const reasons = [];

  const veggieRatio = weekNutrition.veggieMeals / meals;
  if (meals >= 1 && veggieRatio < 0.5 && n.veggie_rich) {
    boost += 2.2;
    reasons.push('balancesNutrition');
  }

  if (meals >= 2 && weekNutrition.plantMeals === 0 && n.legume_plant) {
    boost += 2.0;
    if (!reasons.includes('balancesNutrition')) reasons.push('balancesNutrition');
  }

  if (meals >= 3 && weekNutrition.seafoodMeals === 0 && n.omega3_seafood) {
    boost += 1.6;
    if (!reasons.includes('balancesNutrition')) reasons.push('balancesNutrition');
  }

  if (meals >= 2 && weekNutrition.wholeGrainMeals === 0 && n.whole_grain) {
    boost += 1.2;
  }

  const avgProtein = weekNutrition.totalProtein / meals;
  if (meals >= 2 && avgProtein < 25 && n.protein_g >= 30) {
    boost += 1.5;
  }

  const avgCarbsKcal = (weekNutrition.totalCarbs / meals) * 4;
  const avgTotalKcal = Math.max(1, weekNutrition.totalKcal / meals);
  if (meals >= 2 && avgCarbsKcal / avgTotalKcal > 0.52) {
    if (n.carbs_g <= 38) boost += 1.2;
    else if (n.carbs_g >= 70) boost -= 1.4;
  }

  if (weekNutrition.heavyMeals >= 2 && n.heavy_rich) {
    boost -= 2.2;
  }

  return { boost: Math.max(-3, Math.min(4.5, boost)), reasons };
}

export function summarizeWeekNutrition(weeklyPlan) {
  let totalMeals = 0;
  let totalKcal = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFat = 0;
  let totalFiber = 0;
  let veggieMeals = 0;
  let plantMeals = 0;
  let seafoodMeals = 0;
  let wholeGrainMeals = 0;
  const families = new Set();

  for (const day of weeklyPlan || []) {
    const recipes = day.recipes?.length
      ? day.recipes
      : (day.slots || []).map((s) => s?.selected).filter(Boolean);
    for (const recipe of recipes) {
      if (!recipe) continue;
      const n = estimateRecipeNutrition(recipe);
      totalMeals += 1;
      totalKcal += n.kcal;
      totalProtein += n.protein_g;
      totalCarbs += n.carbs_g;
      totalFat += n.fat_g;
      totalFiber += n.fiber_score;
      if (n.veggie_rich) veggieMeals += 1;
      if (n.legume_plant) plantMeals += 1;
      if (n.omega3_seafood) seafoodMeals += 1;
      if (n.whole_grain) wholeGrainMeals += 1;
      families.add(inferDishFamily(recipe));
    }
  }

  if (!totalMeals) {
    return {
      totalMeals: 0,
      mealCount: 0,
      avgKcal: 0,
      avgProtein: 0,
      avgProteinG: 0,
      avgCarbs: 0,
      avgFat: 0,
      proteinPct: 0,
      carbsPct: 0,
      fatPct: 0,
      avgFiber: 0,
      veggieMeals: 0,
      plantMeals: 0,
      seafoodMeals: 0,
      wholeGrainMeals: 0,
      distinctFamilies: 0,
      balanceScore: 0
    };
  }

  const avgKcal = Math.round(totalKcal / totalMeals);
  const avgProtein = Math.round(totalProtein / totalMeals);
  const avgCarbs = Math.round(totalCarbs / totalMeals);
  const avgFat = Math.round(totalFat / totalMeals);
  const macroKcal = Math.max(1, avgProtein * 4 + avgCarbs * 4 + avgFat * 9);
  const proteinPct = Math.round(((avgProtein * 4) / macroKcal) * 100);
  const carbsPct = Math.round(((avgCarbs * 4) / macroKcal) * 100);
  const fatPct = Math.max(0, 100 - proteinPct - carbsPct);
  const avgFiber = Math.round((totalFiber / totalMeals) * 10) / 10;

  let balanceScore = 40;
  if (proteinPct >= 18 && proteinPct <= 36) balanceScore += 15;
  else if (proteinPct >= 14) balanceScore += 8;
  if (carbsPct >= 30 && carbsPct <= 52) balanceScore += 12;
  else balanceScore += 5;
  if (veggieMeals / totalMeals >= 0.45) balanceScore += 15;
  else balanceScore += Math.round((veggieMeals / totalMeals) * 20);
  if (plantMeals >= 1) balanceScore += 8;
  if (wholeGrainMeals >= 1 || seafoodMeals >= 1) balanceScore += 5;
  if (families.size >= Math.min(totalMeals, 5)) balanceScore += 5;

  return {
    totalMeals,
    mealCount: totalMeals,
    avgKcal,
    avgProtein,
    avgProteinG: avgProtein,
    avgCarbs,
    avgFat,
    proteinPct,
    carbsPct,
    fatPct,
    avgFiber,
    veggieMeals,
    plantMeals,
    seafoodMeals,
    wholeGrainMeals,
    distinctFamilies: families.size,
    balanceScore: Math.min(100, balanceScore)
  };
}
