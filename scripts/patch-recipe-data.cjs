#!/usr/bin/env node
/**
 * Patches committed recipe data with editorial fields and non-generic descriptions.
 * Run: node scripts/patch-recipe-data.js
 */

const fs = require('fs');
const path = require('path');
const { enrichEditorialFields, ensureDescription } = require('./lib/editorial-inference.cjs');
const { inferFromEntry } = require('./lib/exclusions-inference.cjs');

const ROOT = path.join(__dirname, '..');

const CATEGORY_FROM_TECHNIQUE = {
  'Pastry & Bake': 'Dessert',
  Pastry: 'Dessert',
  'Roast & Herb': 'Vegetarian',
  'Vegetarian & Oven': 'Vegetarian',
  'Vegan & Pan': 'Vegan',
  'Sear & Butter': 'Beef',
  'Roast & Braise': 'Beef',
  'Braise & Roast': 'Lamb',
  'Roast & Glaze': 'Chicken',
  'Poultry & Oven': 'Chicken',
  'Pan-Sear & Deglaze': 'Seafood',
  'Fish & Seafood': 'Seafood',
  'Roast & Pan': 'Pork',
  'Simmer & Finish': 'Soup',
  'Soup & Stock': 'Soup',
  'Emulsify & Toss': 'Pasta',
  'Pasta & Sauce': 'Pasta',
  'Gentle Pan': 'Breakfast',
  'Breakfast & Brunch': 'Breakfast',
  'Starter & Salad': 'Starter',
  'Side & Oven': 'Side'
};

const SOUP_PATTERN =
  /\b(soup|suppe|broth|brühe|chowder|bisque|gazpacho|ramen|pho|minestrone|consomm[eé]|bouillabaisse|laksa|velout[eé]|gumbo|mulligatawny|borscht|harira|tom yum|tom kha|sinigang|soto|miso soup|avgolemono)\b/i;

const SAVORY_PIE_OR_PUDDING =
  /\b(steak|kidney|fish|chicken|beef|lamb|pork|shepherd'?s\s+pie|cottage|pot\s+pie|meat\s+pie|mushroom|spinach|leek|cheese\s+and\s+onion|onion\s+pie|yorkshire\s+pudding|black\s+pudding|white\s+pudding|blood\s+pudding|pease\s+pudding|suet\s+pudding)\b/i;

const PLANT_SHEPHERDS_PIE = /\b(vegetable|veggie|vegan|lentil|bean|mushroom)\b/i;

function inferSourceCategory(entry) {
  const existing = entry.source?.category;
  const text = `${entry.name || ''} ${entry.name_en || ''} ${entry.technique || ''}`;
  const lower = text.toLowerCase();
  if (existing && !(existing === 'Dessert' && SAVORY_PIE_OR_PUDDING.test(lower))) {
    return existing;
  }
  if (SOUP_PATTERN.test(text)) return 'Soup';
  if (entry.technique && CATEGORY_FROM_TECHNIQUE[entry.technique]) {
    const fromTech = CATEGORY_FROM_TECHNIQUE[entry.technique];
    if (!(fromTech === 'Dessert' && SAVORY_PIE_OR_PUDDING.test(lower))) {
      return fromTech;
    }
  }
  if (/\b(pasta|spaghetti|linguine|penne|lasagn|tagliatelle|fettuccine|rigatoni|ravioli|gnocchi|macaroni|noodle)\b/.test(lower)) {
    return 'Pasta';
  }
  if (/\b(salmon|cod|tuna|prawn|shrimp|fish|haddock|mackerel|sea bass|clam|mussel|squid|paella|seafood)\b/.test(lower)) {
    return 'Seafood';
  }
  if (/\b(chicken|duck|turkey|poultry)\b/.test(lower)) return 'Chicken';
  if (/\b(beef|steak|brisket|oxtail|veal|kidney)\b/.test(lower)) return 'Beef';
  if (/\b(lamb|mutton)\b/.test(lower)) return 'Lamb';
  if (/\bshepherd'?s\b/.test(lower) && !PLANT_SHEPHERDS_PIE.test(lower)) return 'Lamb';
  if (/\bshepherd'?s\b/.test(lower) && PLANT_SHEPHERDS_PIE.test(lower)) return 'Vegetarian';
  if (/\b(pork|bacon|ham|chorizo|sausage)\b/.test(lower)) return 'Pork';
  if (/\b(breakfast|omelette|shakshuka|granola|porridge|waffle|benedict)\b/.test(lower)) return 'Breakfast';
  if (
    !SAVORY_PIE_OR_PUDDING.test(lower) &&
    /\b(cake|tart|pie|pudding|brownie|cookie|cheesecake|mousse|tiramisu|crumble|custard|sorbet|pancake)\b/.test(lower)
  ) {
    return 'Dessert';
  }
  return 'Miscellaneous';
}

function entryToBundledStub(entry) {
  return {
    id: entry.id,
    idMeal: entry.idMeal,
    name: entry.name,
    description: entry.description,
    image: entry.image,
    technique: entry.technique,
    weather_tags: entry.weather_tags,
    weather_primary: entry.weather_primary,
    meal_type: entry.meal_type,
    exclude_tags: entry.exclude_tags || [],
    effort: entry.effort,
    ingredientCount: entry.ingredientCount,
    totalMinutes: entry.totalMinutes,
    rating: entry.rating,
    tier: entry.tier,
    qualityScore: entry.qualityScore,
    chef: entry.chef,
    cuisine: entry.cuisine,
    fineDiningMeta: entry.fineDiningMeta,
    taste_profile: entry.taste_profile,
    why_this_works: entry.why_this_works,
    chef_move: entry.chef_move,
    occasion: entry.occasion,
    skill_focus: entry.skill_focus,
    mise_en_place: entry.mise_en_place,
    weather_mood: entry.weather_mood,
    source: entry.source,
    flavor_profile: entry.cuisine || '',
    base_portions: 2,
    ingredients: [],
    steps: [],
    hasFullData: false,
    onlineOnly: true,
    external: true
  };
}

function loadJson(rel) {
  const file = path.join(ROOT, rel);
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function saveJson(rel, data) {
  fs.writeFileSync(path.join(ROOT, rel), JSON.stringify(data, null, 2), 'utf8');
}

const catalog = loadJson('data/recipe-catalog.json');
const overrides = {};
for (const m of catalog.meals || []) {
  overrides[m.idMeal] = m;
}

const index = loadJson('data/recipe-index.json');
let indexUpdated = 0;

index.entries = (index.entries || []).map((entry) => {
  const override = overrides[entry.idMeal] || {};
  const merged = {
    ...entry,
    ...override,
    name: entry.name,
    id: entry.id,
    idMeal: entry.idMeal,
    technique: override.technique_en || entry.technique,
    weather_primary: entry.weather_primary || override.weather_primary || 'mild',
    effort: entry.effort || override.effort || 'medium',
    cuisine: entry.cuisine || override.cuisine || null,
    source: {
      ...(entry.source || {}),
      category: inferSourceCategory({ ...entry, ...override })
    }
  };

  const context = {
    weatherTag: merged.weather_primary,
    effortLevel: merged.effort
  };

  const editorial = enrichEditorialFields(merged, context);
  const description = ensureDescription(
    { ...merged, description: override.description_en || entry.description },
    context
  );

  const next = {
    ...merged,
    ...editorial,
    description,
    technique: editorial.technique || merged.technique,
    exclude_tags: inferFromEntry({
      name: merged.name,
      name_en: override.name_en || merged.name_en,
      name_de: override.name_de || merged.name_de,
      description: override.description_en || null,
      exclude_tags: override.exclude_tags || []
    })
  };

  if (JSON.stringify(next) !== JSON.stringify(entry)) indexUpdated++;
  return next;
});

saveJson('data/recipe-index.json', index);

const indexById = new Map(index.entries.map((e) => [e.id, e]));
const bundled = loadJson('data/recipes-bundled.json');
let bundledUpdated = 0;

bundled.recipes = (bundled.recipes || []).map((recipe) => {
  const entry = indexById.get(recipe.id);
  if (!entry) {
    return entryToBundledStub({
      ...recipe,
      ingredients: [],
      steps: [],
      hasFullData: false,
      onlineOnly: true
    });
  }

  const context = {
    weatherTag: entry.weather_primary,
    effortLevel: entry.effort
  };
  const editorial = enrichEditorialFields(entry, context);
  const description = ensureDescription(
    { ...entry, description: entry.description },
    context
  );

  const next = entryToBundledStub({
    ...entry,
    ...editorial,
    description,
    technique: editorial.technique || entry.technique
  });

  if (JSON.stringify(next) !== JSON.stringify(recipe)) bundledUpdated++;
  return next;
});

saveJson('data/recipes-bundled.json', bundled);

console.log(`Patched recipe-index.json (${indexUpdated} entries updated)`);
console.log(`Patched recipes-bundled.json (${bundledUpdated} recipes updated)`);
