/**
 * AI Recipe Generation Engine — BYOK LLM (OpenAI, Gemini, OpenRouter, Custom OpenAI-compatible)
 * with zero-key local procedural chef generator fallback and fail-closed allergen/diet guardrails.
 */

import {
  getAiConfig,
  getHomeInventory,
  getItem,
  setItem,
  getLocale as getStoredLocale
} from './storage.js';
import {
  getActiveExclusionContext,
  inferRecipeExcludeTags,
  isRecipeAllowed
} from './exclusions.js';
import { DISH_FAMILIES, inferDishFamily } from './dish-family.js';
import { estimateRecipeNutrition } from './nutrition-balance.js';
import { enrichRecipeComplexity } from './recipe-complexity.js';
import { putRecipes, getAllRecipes } from './recipe-idb.js';
import { generateLocalChefRecipe } from './local-recipe-generator.js';
import { invalidateRecipeCache, prepareRecipe } from './recipes.js';
import { trackWeekRecipe } from './week-composition.js';
import { toDateKey } from './menu-refresh.js';

const AI_WEEK_STAMP_KEY = 'gourmetos_ai_week_stamp';

export const AI_PROVIDER_DEFAULTS = {
  local: { label: 'Local Culinary AI (Offline, Free)', model: 'procedural-v1', endpoint: '' },
  openai: {
    label: 'OpenAI (BYOK)',
    model: 'gpt-4o-mini',
    endpoint: 'https://api.openai.com/v1/chat/completions'
  },
  gemini: {
    label: 'Google Gemini (BYOK)',
    model: 'gemini-2.5-flash',
    endpoint: 'https://generativelanguage.googleapis.com/v1beta/models'
  },
  openrouter: {
    label: 'OpenRouter (BYOK)',
    model: 'openai/gpt-4o-mini',
    endpoint: 'https://openrouter.ai/api/v1/chat/completions'
  },
  custom: {
    label: 'Custom OpenAI-Compatible Endpoint',
    model: 'llama3.1',
    endpoint: 'http://localhost:11434/v1/chat/completions'
  }
};

function stripJsonFences(raw) {
  const text = String(raw || '').trim();
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced) return fenced[1].trim();
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start >= 0 && end > start) return text.slice(start, end + 1);
  return text;
}

function normalizeIngredient(ing) {
  if (!ing) return null;
  const nameEn = String(ing.name_en || ing.name || '').trim();
  const nameDe = String(ing.name_de || ing.name || nameEn).trim();
  if (!nameEn) return null;
  const rawAmt = Number(ing.amount);
  const amount = Number.isFinite(rawAmt) && rawAmt > 0 ? Math.round(rawAmt * 100) / 100 : 1;
  const unit = String(ing.unit || 'g').trim().slice(0, 16) || 'g';
  const validCats = new Set(['produce', 'butchery', 'dry_goods', 'spices']);
  const category = validCats.has(ing.category) ? ing.category : 'produce';
  return { amount, unit, name: nameEn, name_en: nameEn, name_de: nameDe, category };
}

function normalizeStep(step) {
  if (!step) return null;
  const textEn = String(step.text_en || step.text || '').trim();
  const textDe = String(step.text_de || step.text || textEn).trim();
  if (!textEn) return null;
  const rawMin = Number(step.time_minutes);
  const time_minutes = Number.isFinite(rawMin) && rawMin > 0 ? Math.min(180, Math.round(rawMin)) : 6;
  return { text: textEn, text_en: textEn, text_de: textDe, time_minutes };
}

/**
 * Strictly validate, normalize, and allergen-check a JSON payload returned by any LLM.
 * Returns `{ recipe }` on success or `{ error }` on failure (fail-closed).
 */
export function parseAndValidateAiRecipePayload(rawText, options = {}) {
  const {
    weatherTag = 'mild',
    mealType = 'dinner',
    effortLevel = 'medium',
    provider = 'llm',
    exclusionContext = null,
    excludedTags = null
  } = options;

  let parsed;
  try {
    parsed = typeof rawText === 'string' ? JSON.parse(stripJsonFences(rawText)) : rawText;
  } catch (err) {
    return { ok: false, error: `Invalid JSON from AI provider: ${err.message}` };
  }

  if (!parsed || typeof parsed !== 'object') {
    return { ok: false, error: 'AI payload is not an object' };
  }

  const nameEn = String(parsed.name_en || parsed.name || '').trim();
  const nameDe = String(parsed.name_de || nameEn).trim();
  if (nameEn.length < 3) return { ok: false, error: 'AI recipe missing valid name' };

  const ingredients = (Array.isArray(parsed.ingredients) ? parsed.ingredients : [])
    .map(normalizeIngredient)
    .filter(Boolean);
  if (ingredients.length < 3) return { ok: false, error: 'AI recipe must include at least 3 ingredients' };

  const steps = (Array.isArray(parsed.steps) ? parsed.steps : [])
    .map(normalizeStep)
    .filter(Boolean);
  if (steps.length < 2) return { ok: false, error: 'AI recipe must include at least 2 steps' };

  const descEn = String(parsed.description_en || parsed.description || nameEn).trim();
  const descDe = String(parsed.description_de || descEn).trim();
  const cuisine = String(parsed.cuisine || 'International').trim();
  const techEn = String(parsed.technique_en || parsed.technique || 'Chef Technique').trim();
  const techDe = String(parsed.technique_de || techEn).trim();
  const rawFamily = String(parsed.dish_family || '').trim();
  const dishFamily = DISH_FAMILIES.includes(rawFamily)
    ? rawFamily
    : inferDishFamily({ name: nameEn, technique: techEn, ingredients });

  const slug = nameEn
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 36);
  const id = `ai-${slug || 'dish'}-${Date.now().toString(36).slice(-5)}`;

  const recipe = {
    id,
    name: nameEn,
    name_en: nameEn,
    name_de: nameDe,
    description: descEn,
    description_en: descEn,
    description_de: descDe,
    image: `./assets/dishes/${dishFamily === 'other' ? 'ai_chef' : dishFamily}.svg`,
    technique: techEn,
    technique_en: techEn,
    technique_de: techDe,
    flavor_profile: `${cuisine} · ${parsed.taste_profile || 'balanced'}`,
    cuisine,
    dish_family: dishFamily,
    meal_type: Array.isArray(parsed.meal_type) && parsed.meal_type.length ? parsed.meal_type : [mealType],
    weather_primary: ['hot', 'cold', 'mild'].includes(parsed.weather_primary)
      ? parsed.weather_primary
      : weatherTag,
    weather_tags: [weatherTag],
    taste_profile: parsed.taste_profile || 'bright',
    why_this_works: String(parsed.why_this_works_en || parsed.why_this_works || descEn).trim(),
    why_this_works_en: String(parsed.why_this_works_en || parsed.why_this_works || descEn).trim(),
    why_this_works_de: String(parsed.why_this_works_de || descDe).trim(),
    chef_move: String(parsed.chef_move_en || parsed.chef_move || '').trim(),
    chef_move_en: String(parsed.chef_move_en || parsed.chef_move || '').trim(),
    chef_move_de: String(parsed.chef_move_de || '').trim(),
    mise_en_place: Array.isArray(parsed.mise_en_place_en || parsed.mise_en_place)
      ? (parsed.mise_en_place_en || parsed.mise_en_place).map(String).slice(0, 4)
      : ingredients.slice(0, 3).map((i) => `Prep ${i.name_en}`),
    mise_en_place_en: Array.isArray(parsed.mise_en_place_en || parsed.mise_en_place)
      ? (parsed.mise_en_place_en || parsed.mise_en_place).map(String).slice(0, 4)
      : ingredients.slice(0, 3).map((i) => `Prep ${i.name_en}`),
    mise_en_place_de: Array.isArray(parsed.mise_en_place_de)
      ? parsed.mise_en_place_de.map(String).slice(0, 4)
      : ingredients.slice(0, 3).map((i) => `${i.name_de} vorbereiten`),
    effort: ['quick', 'medium', 'elaborate'].includes(parsed.effort) ? parsed.effort : effortLevel,
    base_portions: 2,
    tier: 'premium',
    qualityScore: 9.0,
    rating: 4.8,
    chef: 'GourmetOS AI Chef',
    ingredients,
    steps,
    exclude_tags: [],
    nutrition: parsed.nutrition && typeof parsed.nutrition.kcal === 'number' ? parsed.nutrition : null,
    source: {
      name: 'GourmetOS AI Chef',
      provider: `AI (${provider})`,
      category: dishFamily,
      url: ''
    },
    source_label_en: `AI Chef (${provider})`,
    source_label_de: `KI-Chef (${provider})`,
    isAiGenerated: true,
    aiMode: provider,
    hasFullData: true,
    onlineOnly: false,
    external: false
  };

  recipe.exclude_tags = inferRecipeExcludeTags(recipe);
  recipe.nutrition = estimateRecipeNutrition(recipe);

  const ctx =
    exclusionContext ||
    getActiveExclusionContext(excludedTags ? { presetTags: excludedTags } : {});
  if (!isRecipeAllowed(recipe, ctx)) {
    return { ok: false, error: 'Generated recipe violated active allergen or diet exclusions' };
  }

  return { ok: true, recipe: enrichRecipeComplexity(recipe) };
}

function buildLlmPrompt(options, ctx) {
  const {
    weatherTag = 'mild',
    mealType = 'dinner',
    effortLevel = 'medium',
    targetFamily = null,
    avoidFamilies = new Set(),
    avoidCuisines = new Set(),
    craving = '',
    homeInventory = []
  } = options;

  const forbiddenFamilies = [...avoidFamilies];
  if (!targetFamily && !forbiddenFamilies.includes('soup_stew')) {
    forbiddenFamilies.push('soup_stew');
  }

  const pantryNames = (homeInventory || [])
    .map((i) => i?.name || i)
    .filter(Boolean)
    .slice(0, 10);

  return `You are a Michelin-trained culinary nutritionist creating ONE original, vibrant, balanced 2-serving recipe for GourmetOS.
Return ONLY valid JSON (no prose outside JSON) matching this exact schema:
{
  "name_en": "string",
  "name_de": "string",
  "description_en": "1-2 appetizing sentences",
  "description_de": "1-2 appetitliche Sätze auf Deutsch",
  "cuisine": "string (e.g. Japanese, Levantine, Mexican, Italian, Thai, Nordic, Indian, Korean, French, Peruvian)",
  "dish_family": "one of: ${DISH_FAMILIES.join(', ')}",
  "taste_profile": "one of: bright, rich, fresh, smoky, comforting, clean, umami",
  "technique_en": "short 2-3 word technique",
  "technique_de": "kurze Technik auf Deutsch",
  "effort": "${effortLevel}",
  "meal_type": ["${mealType}"],
  "weather_primary": "${weatherTag}",
  "why_this_works_en": "1 sentence",
  "why_this_works_de": "1 Satz auf Deutsch",
  "chef_move_en": "1 practical chef tip",
  "chef_move_de": "1 praktischer Kochtipp auf Deutsch",
  "mise_en_place_en": ["step 1", "step 2", "step 3"],
  "mise_en_place_de": ["Schritt 1", "Schritt 2", "Schritt 3"],
  "nutrition": { "kcal": 520, "protein_g": 30, "carbs_g": 48, "fat_g": 20 },
  "ingredients": [
    { "amount": 250, "unit": "g", "name_en": "string", "name_de": "string", "category": "produce|butchery|dry_goods|spices" }
  ],
  "steps": [
    { "text_en": "clear instruction", "text_de": "klare Anweisung auf Deutsch", "time_minutes": 8 }
  ]
}

STRICT CONSTRAINTS:
- Weather mood: ${weatherTag} | Meal: ${mealType} | Effort: ${effortLevel}
- Active diet requirements (MANDATORY): ${(ctx.dietPreferences || []).join(', ') || 'none'}
- Strictly FORBIDDEN allergens/exclusions (NEVER use): ${[...(ctx.presetTags || []), ...(ctx.customTerms || [])].join(', ') || 'none'}
- Target dish_family: ${targetFamily || 'pick a creative non-soup family'}
- Avoid repeating these dish families: ${forbiddenFamilies.join(', ') || 'none'}
- Avoid repeating these cuisines: ${[...avoidCuisines].join(', ') || 'none'}
- Prioritize nutritional balance (abundant vegetables, quality protein, fiber, whole foods).
${pantryNames.length ? `- Try to naturally incorporate 1-3 of these ingredients already at home: ${pantryNames.join(', ')}` : ''}
${craving ? `- User craving / theme: ${craving}` : ''}
- Include 6 to 10 realistic metric ingredients and 3 to 5 concise steps.`;
}

async function callLlmProvider(config, prompt, fetchImpl = globalThis.fetch) {
  const provider = config.provider;
  const defaults = AI_PROVIDER_DEFAULTS[provider] || AI_PROVIDER_DEFAULTS.openai;
  const model = config.model || defaults.model;
  const apiKey = config.apiKey || '';

  if (provider === 'gemini') {
    if (!apiKey) throw new Error('Missing Gemini API key');
    const url = `${defaults.endpoint}/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetchImpl(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.9,
          responseMimeType: 'application/json'
        }
      })
    });
    if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('Empty Gemini response');
    return text;
  }

  const endpoint = config.endpoint || defaults.endpoint;
  if (!endpoint) throw new Error('Missing AI endpoint');
  if (provider !== 'custom' && !apiKey) throw new Error(`Missing ${provider} API key`);

  const headers = { 'Content-Type': 'application/json' };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
  if (provider === 'openrouter') {
    headers['X-Title'] = 'GourmetOS';
  }

  const res = await fetchImpl(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model,
      temperature: 0.9,
      messages: [
        { role: 'system', content: 'You output strict JSON recipes only.' },
        { role: 'user', content: prompt }
      ]
    })
  });
  if (!res.ok) throw new Error(`${provider} HTTP ${res.status}`);
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error(`Empty ${provider} response`);
  return text;
}

/**
 * Generate a fresh AI recipe using configured BYOK LLM or local culinary fallback.
 * Optionally persists directly into IndexedDB.
 */
export async function generateAiRecipe(options = {}) {
  const {
    persist = true,
    useHomeInventory = true,
    fetchImpl = globalThis.fetch,
    configOverride = null
  } = options;

  const config = configOverride || getAiConfig();
  const ctx = options.exclusionContext || getActiveExclusionContext();
  const homeInventory = useHomeInventory ? options.homeInventory ?? getHomeInventory() : [];
  const fullOptions = { ...options, homeInventory, exclusionContext: ctx };

  let recipe = null;
  let usedProvider = 'local';
  let fallbackReason = null;

  const wantsExternal =
    config.provider &&
    config.provider !== 'local' &&
    (config.provider === 'custom' ? Boolean(config.endpoint) : Boolean(config.apiKey));

  if (wantsExternal && typeof fetchImpl === 'function') {
    const prompt = buildLlmPrompt(fullOptions, ctx);
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const raw = await callLlmProvider(config, prompt, fetchImpl);
        const validated = parseAndValidateAiRecipePayload(raw, {
          ...fullOptions,
          provider: config.provider
        });
        if (validated.recipe) {
          recipe = validated.recipe;
          usedProvider = config.provider;
          break;
        }
        fallbackReason = validated.error;
      } catch (err) {
        fallbackReason = err?.message || 'LLM request failed';
        break;
      }
    }
  }

  if (!recipe) {
    let existingSigs = new Set();
    try {
      const stored = await getAllRecipes();
      existingSigs = new Set(stored.map((r) => r.aiSignature).filter(Boolean));
    } catch {
      /* node tests without IDB */
    }
    recipe = generateLocalChefRecipe({
      ...fullOptions,
      existingSignatures: existingSigs
    });
    usedProvider = 'local';
  }

  if (!recipe) {
    throw new Error('Could not generate a recipe matching all active exclusions');
  }

  if (persist) {
    try {
      await putRecipes([recipe]);
      invalidateRecipeCache();
    } catch {
      /* ignore if IDB unavailable in test environment */
    }
  }

  return {
    recipe: prepareRecipe(recipe, { locale: getStoredLocale(), weatherTag: options.weatherTag }),
    provider: usedProvider,
    fallbackReason
  };
}

/**
 * Automatic weekly AI variety planner hook.
 * Injects 1–2 fresh AI-generated dishes into a week when `aiAutoMode` is 'smart' or 'always'
 * and the current week hasn't already received its automatic AI creations.
 */
export function createAutoAiPlannerHook() {
  return async ({ days, diversity, excludedTags, updatedSelections }) => {
    const config = getAiConfig();
    if (!config.autoMode || config.autoMode === 'off') return;
    if (!days?.length) return;

    const weekId = days[0]?.dateStr || toDateKey();
    const stamp = getItem(AI_WEEK_STAMP_KEY, null);
    const alreadyHasAiInPlan = days.some((d) =>
      (d.slots || []).some((s) => s.selected?.isAiGenerated || s.recipeId?.startsWith('ai-'))
    );
    if (alreadyHasAiInPlan) return;

    // Smart mode: generate 1 fresh AI dish per week (or 2 when 'always' or diversity is tight)
    const distinctFamilies = diversity?.usedDishFamilies?.size || 0;
    const desiredCount =
      config.autoMode === 'always' ? 2 : distinctFamilies < 5 || stamp?.weekId !== weekId ? 1 : 0;

    if (desiredCount <= 0) return;

    // On initial fast render, if user configured external BYOK LLM, only invoke it when online and not already stamped for this week
    const useExternal =
      config.provider !== 'local' &&
      (typeof navigator === 'undefined' || navigator.onLine) &&
      stamp?.weekId !== weekId;

    const effectiveConfig = useExternal
      ? config
      : { ...config, provider: 'local' };

    // Choose mid-week / weekend dinner slots so AI creations shine without overwriting today's pinned slot if already set
    const candidateDayIndices = [2, 4, 1, 5, 3, 0, 6].filter((idx) => days[idx]?.slots?.length);
    let injected = 0;

    for (const dayIdx of candidateDayIndices) {
      if (injected >= desiredCount) break;
      const day = days[dayIdx];
      const slotIdx = day.slots.length - 1;
      const slot = day.slots[slotIdx];
      if (!slot) continue;

      const { recipe } = await generateAiRecipe({
        weatherTag: day.weatherTag,
        mealType: slot.mealType,
        effortLevel: day.effortLevel,
        avoidFamilies: diversity?.usedDishFamilies || new Set(),
        avoidCuisines: diversity?.usedCuisines || new Set(),
        avoidProteins: diversity?.usedProteins || new Set(),
        useHomeInventory: true,
        persist: true,
        configOverride: effectiveConfig
      });

      if (!recipe || !isRecipeAllowed(recipe, { presetTags: excludedTags })) continue;

      slot.selected = {
        ...recipe,
        _recReasons: ['aiCreation', 'freshDishFamily', 'balancesNutrition']
      };
      slot.recipeId = recipe.id;
      slot.alternatives = [slot.selected, ...(slot.alternatives || []).filter((a) => a.id !== recipe.id)].slice(0, 3);
      day.recipes = day.slots.map((s) => s.selected).filter(Boolean);
      updatedSelections[day.dayKey] = day.slots.map((s) => s.recipeId).filter(Boolean);
      trackWeekRecipe(recipe, diversity);
      injected += 1;
    }

    if (injected > 0) {
      setItem(AI_WEEK_STAMP_KEY, { weekId, count: injected, updatedAt: new Date().toISOString() });
    }
  };
}
