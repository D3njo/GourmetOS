#!/usr/bin/env node
/**
 * AI Recipe Engine tests — local procedural generator, BYOK LLM schema
 * validation, allergen/diet fail-closed guardrails, and graceful fallback.
 * Run: node scripts/test-ai-recipe-engine.cjs
 */

const path = require('path');
const { pathToFileURL } = require('url');

async function loadEsm(relPath) {
  return import(pathToFileURL(path.join(__dirname, '..', relPath)).href);
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

function stubBrowserEnv() {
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
  return data;
}

async function main() {
  stubBrowserEnv();

  const { generateLocalChefRecipe } = await loadEsm('js/local-recipe-generator.js');
  const { parseAndValidateAiRecipePayload, generateAiRecipe } = await loadEsm('js/ai-recipe-engine.js');
  const { savePreferences, saveAiConfig } = await loadEsm('js/storage.js');
  const { isRecipeAllowed } = await loadEsm('js/exclusions.js');

  // 1. Local generator uniqueness & bilingual output
  const seen = new Set();
  const names = new Set();
  for (let i = 0; i < 12; i++) {
    const r = generateLocalChefRecipe({
      weatherTag: i % 2 === 0 ? 'cold' : 'mild',
      mealType: 'dinner',
      effortLevel: 'medium',
      avoidFamilies: new Set(['soup_stew']),
      excludeSignatures: seen,
      seed: 1000 + i * 73
    });
    assert(r && r.id.startsWith('ai-local-'), 'local recipe should have ai-local- prefix');
    assert(r.dish_family !== 'soup_stew', 'local generator must honor avoidFamilies for soup_stew');
    assert(r.name && r.name_de && r.name_en, 'local recipe must be bilingual EN/DE');
    assert(r.ingredients.length >= 6, 'local recipe must have rich ingredients');
    assert(r.steps.length >= 3, 'local recipe must have coherent steps');
    seen.add(r._signature);
    names.add(r.name);
  }
  assert(names.size >= 10, `expected >= 10 distinct local recipes across 12 runs, got ${names.size}`);

  // 2. Fail-closed diet & allergen compliance on local generator
  savePreferences({
    dietPreferences: ['vegan', 'gluten_free'],
    excludedTags: ['fish', 'shellfish', 'dairy', 'eggs'],
    customExclusions: ['peanuts']
  });
  for (let i = 0; i < 10; i++) {
    const r = generateLocalChefRecipe({
      weatherTag: 'cold',
      mealType: 'dinner',
      seed: 500 + i * 31
    });
    assert(
      isRecipeAllowed(r, { presetTags: ['fish', 'shellfish', 'dairy', 'eggs'] }),
      `vegan + gluten_free local recipe must pass isRecipeAllowed: ${r.name}`
    );
    assert(
      !(r.ingredients || []).some((ing) => /soy\s*sauce|sojasauce/i.test(ing.name || '')),
      `gluten_free local recipe must never include soy sauce: ${r.name}`
    );
  }

  // 3. Schema parser & fail-closed rejection of unsafe LLM payload
  const unsafeLlmPayload = JSON.stringify({
    name: 'Garlic Butter Shrimp Pasta',
    description: 'Rich pasta with shrimp and butter.',
    cuisine: 'Italian',
    dish_family: 'pasta_noodle',
    effort: 'quick',
    ingredients: [
      { amount: 250, unit: 'g', name: 'king prawns' },
      { amount: 40, unit: 'g', name: 'butter' },
      { amount: 200, unit: 'g', name: 'spaghetti' }
    ],
    steps: [
      { text: 'Boil pasta until al dente.', time_minutes: 10 },
      { text: 'Saute prawns in butter and toss.', time_minutes: 6 }
    ]
  });

  const rejected = parseAndValidateAiRecipePayload(unsafeLlmPayload, {
    excludedTags: ['shellfish', 'dairy']
  });
  assert(rejected.ok === false, 'unsafe LLM recipe violating vegan/shellfish/dairy MUST be rejected fail-closed');

  // 4. Valid markdown-fenced LLM payload passes normalization
  const safeLlmPayload = '```json\n' + JSON.stringify({
    name: 'Charred Eggplant & Chickpea Tahini Skillet',
    name_de: 'Geröstete Auberginen-Kichererbsen-Pfanne mit Tahini',
    description: 'Smoky roasted eggplant over spiced chickpeas with lemon-herb tahini.',
    cuisine: 'Levantine',
    dish_family: 'roast_bake',
    effort: 'medium',
    ingredients: [
      { amount: 300, unit: 'g', name: 'eggplant' },
      { amount: 240, unit: 'g', name: 'chickpeas' },
      { amount: 2, unit: 'tbsp', name: 'tahini' },
      { amount: 1, unit: 'pcs', name: 'lemon' }
    ],
    steps: [
      { text: 'Roast cubed eggplant with olive oil and cumin until caramelized.', time_minutes: 20 },
      { text: 'Warm chickpeas and fold in lemon-tahini dressing.', time_minutes: 8 }
    ]
  }) + '\n```';

  const accepted = parseAndValidateAiRecipePayload(safeLlmPayload, {
    excludedTags: ['fish', 'shellfish', 'dairy', 'eggs'],
    provider: 'openai'
  });
  assert(accepted.ok === true, `safe vegan GF LLM payload should pass: ${accepted.error}`);
  assert(accepted.recipe.id.startsWith('ai-'), 'normalized AI recipe should have ai- id');
  assert(accepted.recipe.hasFullData === true && accepted.recipe.onlineOnly === false, 'AI recipe must be offline-capable');

  // 5. Mocked OpenAI fetch success + graceful local fallback on failure
  saveAiConfig({ provider: 'openai', apiKey: 'sk-test-key', model: 'gpt-4o-mini' });
  const originalFetch = global.fetch;
  try {
    global.fetch = async () => ({
      ok: true,
      json: async () => ({
        choices: [{ message: { content: safeLlmPayload } }]
      })
    });
    const resOk = await generateAiRecipe({ persist: false, mealType: 'dinner', weatherTag: 'mild' });
    assert(resOk.provider === 'openai', `mocked OpenAI should report provider=openai, got ${resOk.provider}`);
    assert(resOk.recipe.name.includes('Eggplant'), 'mocked OpenAI recipe should be returned');

    global.fetch = async () => ({ ok: false, status: 503 });
    const resFallback = await generateAiRecipe({ persist: false, mealType: 'dinner', weatherTag: 'cold' });
    assert(resFallback.provider === 'local', 'HTTP 503 should gracefully fall back to local generator');
    assert(Boolean(resFallback.fallbackReason), 'fallbackReason should be populated');
    assert(
      isRecipeAllowed(resFallback.recipe, { presetTags: ['fish', 'shellfish', 'dairy', 'eggs'] }),
      'fallback recipe must remain diet-safe'
    );
  } finally {
    global.fetch = originalFetch;
  }

  console.log('test-ai-recipe-engine: all passed');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
