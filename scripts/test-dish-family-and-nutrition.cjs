#!/usr/bin/env node
/**
 * Dish-family taxonomy, weekly cap enforcement, and nutrition-balance tests.
 * Run: node scripts/test-dish-family-and-nutrition.cjs
 */

const path = require('path');
const { pathToFileURL } = require('url');

async function loadEsm(relPath) {
  return import(pathToFileURL(path.join(__dirname, '..', relPath)).href);
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

async function main() {
  const { inferDishFamily, WEEKLY_FAMILY_CAPS } = await loadEsm('js/dish-family.js');
  const { estimateRecipeNutrition, nutritionBalanceBoost, summarizeWeekNutrition } = await loadEsm(
    'js/nutrition-balance.js'
  );
  const { createWeekDiversity, trackWeekRecipe, violatesWeeklyCaps } = await loadEsm(
    'js/week-composition.js'
  );

  // 1. Taxonomy classification checks
  assert(inferDishFamily({ name: 'French Onion Soup' }) === 'soup_stew', 'soup should be soup_stew');
  assert(inferDishFamily({ name: 'Beef Bourguignon Stew' }) === 'soup_stew', 'stew should be soup_stew');
  assert(inferDishFamily({ name: 'Rigatoni alla Norma' }) === 'pasta_noodle', 'rigatoni should be pasta_noodle');
  assert(inferDishFamily({ name: 'Mediterranean Quinoa Bowl' }) === 'salad_bowl', 'bowl should be salad_bowl');
  assert(inferDishFamily({ name: 'Sichuan Tofu Wok Stir-Fry' }) === 'stir_fry_wok', 'stir-fry should be stir_fry_wok');
  assert(inferDishFamily({ name: 'Thai Green Curry' }) === 'curry_braise', 'curry should be curry_braise');
  assert(inferDishFamily({ name: 'Baja Fish Tacos' }) === 'flatbread_wrap_taco', 'tacos should be flatbread_wrap_taco');
  assert(inferDishFamily({ name: 'Saffron Mushroom Risotto' }) === 'grain_risotto_rice', 'risotto should be grain_risotto_rice');
  assert(inferDishFamily({ name: 'Shakshuka with Poached Eggs' }) === 'egg_breakfast', 'shakshuka should be egg_breakfast');
  assert(inferDishFamily({ name: 'Pan-Seared Black Cod' }) === 'seafood_pan', 'seared cod should be seafood_pan');
  assert(inferDishFamily({ name: 'Harissa Roasted Chicken Traybake' }) === 'roast_bake', 'roast should be roast_bake');
  assert(
    inferDishFamily({ name: 'Steak and Kidney Pie', source: { category: 'Dessert' } }) === 'roast_bake',
    'savory pie must not be classified as dessert even if source.category is Dessert'
  );
  assert(
    inferDishFamily({ name: 'Yorkshire Pudding' }) === 'roast_bake',
    'Yorkshire pudding must be roast_bake, not dessert_sweet'
  );
  assert(WEEKLY_FAMILY_CAPS.soup_stew === 1, 'soup_stew weekly cap must be 1');

  // 2. Weekly cap enforcement
  const div = createWeekDiversity();
  const soup1 = { id: 's1', name: 'Tomato Soup', cuisine: 'French', dish_family: 'soup_stew', ingredients: [{ name: 'tomato' }] };
  const soup2 = { id: 's2', name: 'Potato Leek Soup', cuisine: 'German', dish_family: 'soup_stew', ingredients: [{ name: 'leek' }] };
  const roast1 = { id: 'r1', name: 'Roast Chicken', cuisine: 'Italian', dish_family: 'roast_bake', ingredients: [{ name: 'chicken' }] };

  assert(!violatesWeeklyCaps(soup1, div), 'first soup should be allowed');
  trackWeekRecipe(soup1, div);
  assert(violatesWeeklyCaps(soup2, div), 'second soup in same week must violate weekly cap');
  assert(!violatesWeeklyCaps(roast1, div), 'different family/cuisine/protein should pass caps');

  // 3. Nutrition estimation & active balancing
  const richPasta = {
    id: 'rich-1',
    name: 'Truffle Cream Pasta',
    dish_family: 'pasta_noodle',
    ingredients: [
      { name: 'pasta', amount: 220, unit: 'g' },
      { name: 'heavy cream', amount: 150, unit: 'ml' },
      { name: 'butter', amount: 40, unit: 'g' },
      { name: 'parmesan', amount: 50, unit: 'g' }
    ]
  };
  const veggieSalmon = {
    id: 'bal-1',
    name: 'Seared Salmon & Lentil Greens Bowl',
    dish_family: 'seafood_pan',
    ingredients: [
      { name: 'salmon fillet', amount: 280, unit: 'g' },
      { name: 'green lentils', amount: 120, unit: 'g' },
      { name: 'spinach', amount: 100, unit: 'g' },
      { name: 'broccoli', amount: 150, unit: 'g' },
      { name: 'cherry tomatoes', amount: 120, unit: 'g' },
      { name: 'quinoa', amount: 100, unit: 'g' }
    ]
  };

  const nutRich = estimateRecipeNutrition(richPasta);
  const nutBal = estimateRecipeNutrition(veggieSalmon);
  assert(nutRich.kcal > 300, 'rich pasta should have realistic kcal estimate');
  assert(nutBal.omega3_seafood === true, 'salmon should set omega3_seafood');
  assert(nutBal.veggie_rich === true, 'spinach + broccoli should set veggie_rich');
  assert(nutBal.legume_plant === true, 'lentils should set legume_plant');

  const heavyWeek = createWeekDiversity();
  trackWeekRecipe(richPasta, heavyWeek);
  trackWeekRecipe({ ...richPasta, id: 'rich-2' }, heavyWeek);
  trackWeekRecipe({ ...richPasta, id: 'rich-3' }, heavyWeek);

  const boostForBalanced = nutritionBalanceBoost(veggieSalmon, heavyWeek);
  const boostForAnotherRich = nutritionBalanceBoost(richPasta, heavyWeek);
  assert(
    boostForBalanced.boost > boostForAnotherRich.boost,
    `balanced veggie/seafood dish (${boostForBalanced.boost}) must outscore another rich pasta (${boostForAnotherRich.boost})`
  );

  const summary = summarizeWeekNutrition([
    { slots: [{ selected: richPasta }] },
    { slots: [{ selected: veggieSalmon }] }
  ]);
  assert(summary.mealCount === 2, 'summary mealCount should be 2');
  assert(summary.proteinPct + summary.carbsPct + summary.fatPct >= 99, 'macro percentages should sum near 100');
  assert(summary.seafoodMeals === 1, 'summary should count 1 omega-3 seafood meal');

  console.log('test-dish-family-and-nutrition: all passed');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
