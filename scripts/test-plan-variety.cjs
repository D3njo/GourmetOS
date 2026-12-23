#!/usr/bin/env node
/**
 * Plan variety tests — weighted pick + recent-recipe penalties.
 * Run: node scripts/test-plan-variety.cjs
 */

const path = require('path');
const { pathToFileURL } = require('url');

async function loadEsm(relPath) {
  return import(pathToFileURL(path.join(__dirname, '..', relPath)).href);
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

function stubLocalStorage() {
  const data = {};
  global.localStorage = {
    getItem(key) {
      return data[key] ?? null;
    },
    setItem(key, value) {
      data[key] = String(value);
    },
    removeItem(key) {
      delete data[key];
    }
  };
}

function makeRecipe(id, overrides = {}) {
  return {
    id,
    name: id,
    weather_primary: 'mild',
    meal_type: ['dinner'],
    effort: 'medium',
    ingredients: [{ name: 'Salt' }],
    exclude_tags: [],
    ...overrides
  };
}

async function main() {
  stubLocalStorage();

  const { pickWeightedRecipeId, pickFromRankedList, pickDiverseAlternatives } =
    await loadEsm('js/recipe-picker.js');
  const { rankRecipes, scoreRecipe } = await loadEsm('js/recommendation-engine.js');
  const { recordPlanRecipeIds, getRecentRecipeScorePenalty, getRecentlyServedRecipeIds } =
    await loadEsm('js/storage.js');

  const candidates = [
    { id: 'premium-top', _recScore: 20 },
    { id: 'premium-second', _recScore: 18 },
    { id: 'standard-a', _recScore: 12 },
    { id: 'standard-b', _recScore: 11 },
    { id: 'standard-c', _recScore: 10 }
  ];

  const picks = new Set();
  for (let i = 0; i < 40; i++) {
    const id = pickWeightedRecipeId(candidates);
    if (id) picks.add(id);
  }
  assert(picks.size > 1, 'weighted pick should not always return the same recipe');
  assert(picks.has('premium-top'), 'top scorer should still appear sometimes');

  const pool = [
    makeRecipe('french-onion-soup', {
      tier: 'premium',
      qualityScore: 9.4,
      rating: 4.8,
      fineDiningMeta: { style: 'haute-cuisine' },
      weather_primary: 'cold'
    }),
    makeRecipe('pasta-a', { weather_primary: 'cold', qualityScore: 6, rating: 4 }),
    makeRecipe('pasta-b', { weather_primary: 'cold', qualityScore: 5.5, rating: 3.9 }),
    makeRecipe('stew-a', { weather_primary: 'cold', qualityScore: 5, rating: 4 }),
    makeRecipe('stew-b', { weather_primary: 'cold', qualityScore: 4.8, rating: 3.8 }),
    makeRecipe('soup-a', { weather_primary: 'cold' }),
    makeRecipe('soup-b', { weather_primary: 'cold' }),
    makeRecipe('roast-a', { weather_primary: 'cold' }),
    makeRecipe('roast-b', { weather_primary: 'cold' }),
    makeRecipe('grain-a', { weather_primary: 'cold' }),
    makeRecipe('grain-b', { weather_primary: 'cold' }),
    makeRecipe('salad-a', { weather_primary: 'cold' }),
    makeRecipe('salad-b', { weather_primary: 'cold' }),
    makeRecipe('fish-a', { weather_primary: 'cold' }),
    makeRecipe('fish-b', { weather_primary: 'cold' })
  ];

  const rankedPicks = new Set();
  for (let i = 0; i < 30; i++) {
    const ranked = rankRecipes(pool, {
      weatherTag: 'cold',
      mealType: 'dinner',
      effortLevel: 'medium',
      dayIndex: 0
    });
    const id = pickFromRankedList(ranked, 0);
    if (id) rankedPicks.add(id);
  }
  assert(rankedPicks.size > 1, 'ranked weighted pick should vary across runs');

  const altOptions = pool.map((recipe, i) => ({ ...recipe, id: recipe.id, _recScore: 20 - i }));
  const diverse = pickDiverseAlternatives(altOptions, { selectedId: 'french-onion-soup', count: 2 });
  assert(diverse.length === 2, 'should pick two diverse alternatives');
  assert(!diverse.some((d) => d.id === 'french-onion-soup'), 'alternatives should exclude selected');

  recordPlanRecipeIds(['french-onion-soup'], '2026-06-10');
  const penalty = getRecentRecipeScorePenalty('french-onion-soup', new Date('2026-06-12'));
  assert(penalty === -15, `expected -15 recent penalty within 7 days, got ${penalty}`);

  recordPlanRecipeIds(['ramen-noodles'], '2026-06-11');
  const recent = getRecentlyServedRecipeIds(7, new Date('2026-06-12'));
  assert(recent.has('french-onion-soup'), 'recent ids should include french-onion-soup');
  assert(recent.has('ramen-noodles'), 'recent ids should include ramen-noodles');

  stubLocalStorage();
  const { recordPlanRecipeIds: recordFresh, getRecentRecipeScorePenalty: penaltyFresh } =
    await loadEsm('js/storage.js');
  const { scoreRecipe: scoreFresh } = await loadEsm('js/recommendation-engine.js');

  const recipe = makeRecipe('thai-green-curry', {
    tier: 'premium',
    qualityScore: 9,
    rating: 4.5,
    weather_primary: 'mild'
  });
  const ctx = { weatherTag: 'mild', mealType: 'dinner', effortLevel: 'medium' };
  const before = scoreFresh(recipe, ctx).score;
  assert(penaltyFresh('thai-green-curry') === 0, 'fresh recipe should have no recent penalty');
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  recordFresh(['thai-green-curry'], todayStr);
  const after = scoreFresh(recipe, ctx).score;
  assert(after < before, 'recently served recipe should score lower after recordPlanRecipeIds');
  assert(penaltyFresh('thai-green-curry', today) === -15, 'same-day penalty is -15');

  // 7-day all-cold rainy week simulation against the full 128-recipe original catalog
  const fs = require('fs');
  const originalData = JSON.parse(
    fs.readFileSync(path.join(__dirname, '..', 'data', 'recipes-original.json'), 'utf8')
  );
  const { inferDishFamily } = await loadEsm('js/dish-family.js');
  const {
    createWeekDiversity,
    trackWeekRecipe,
    commitDayDiversity,
    violatesWeeklyCaps,
    computeCompositionScore
  } = await loadEsm('js/week-composition.js');

  const coldWeekRecipes = (originalData.recipes || []).map((r) => ({
    ...r,
    dish_family: r.dish_family || inferDishFamily(r)
  }));

  for (let run = 0; run < 5; run++) {
    stubLocalStorage();
    const diversity = createWeekDiversity();
    const weeklyPlan = [];
    const families = new Set();
    const cuisines = new Set();
    const usedIds = new Set();
    let soupCount = 0;

    for (let dayIdx = 0; dayIdx < 7; dayIdx++) {
      const effortLevel = dayIdx >= 5 ? 'elaborate' : dayIdx % 2 === 0 ? 'quick' : 'medium';
      const candidates = coldWeekRecipes.filter((r) => {
        if (usedIds.has(r.id)) return false;
        if (!(r.meal_type || []).includes('dinner')) return false;
        // Soft cold blending: allow cold OR mild non-soup
        const isCold = r.weather_primary === 'cold' || (r.weather_tags || []).includes('cold');
        const isMildNonSoup =
          (r.weather_primary === 'mild' || (r.weather_tags || []).includes('mild')) &&
          r.dish_family !== 'soup_stew';
        if (!isCold && !isMildNonSoup) return false;
        if (violatesWeeklyCaps(r, diversity)) return false;
        return true;
      });
      const ranked = rankRecipes(candidates, {
        weatherTag: 'cold',
        mealType: 'dinner',
        effortLevel,
        dayIndex: dayIdx,
        weekDiversity: diversity
      });
      const pickedId = pickFromRankedList(ranked, dayIdx);
      const picked = candidates.find((c) => c.id === pickedId) || ranked[0];
      assert(picked, `day ${dayIdx} must select a recipe`);
      assert(!usedIds.has(picked.id), `duplicate recipe ${picked.id} in same cold week`);
      usedIds.add(picked.id);
      const fam = inferDishFamily(picked);
      if (fam === 'soup_stew') soupCount += 1;
      families.add(fam);
      if (picked.cuisine) cuisines.add(picked.cuisine);
      trackWeekRecipe(picked, diversity);
      commitDayDiversity(diversity, [picked]);
      weeklyPlan.push({ dayKey: `d${dayIdx}`, slots: [{ selected: picked }] });
    }

    assert(soupCount <= 1, `cold rainy week must have at most 1 soup_stew, got ${soupCount}`);
    assert(usedIds.size === 7, `7-day week must have 7 unique recipes, got ${usedIds.size}`);
    assert(families.size >= 5, `cold rainy week should have >= 5 distinct dish families, got ${families.size}`);
    assert(cuisines.size >= 4, `cold rainy week should have >= 4 distinct cuisines, got ${cuisines.size}`);
    const comp = computeCompositionScore(weeklyPlan);
    assert(comp.score >= 65, `expected composition score >= 65, got ${comp.score}`);
  }

  console.log('test-plan-variety: all passed');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
