/** Preset + custom exclusion matching against recipes and ingredients */

import { getPreferences } from './storage.js';
import { recipeMatchesDietPreferences, getActiveDietPreferences } from './diet-preferences.js';

/** Preset checkbox id → pattern on recipe name / ingredients (EN + DE). */
const PRESET_PATTERNS = {
  fish:
    /\b(fish|fisch|salmon|lachs|tuna|thunfisch|cod|kabeljau|trout|forelle|anchov|anchovies?|sardines?|mackerel|hering|herring|herrings?|eel|aal|halibut|seezunge|haddock|hake|monkfish|saltfish|tilapia|pollock|bream|barramundi|pilchard|pilchards?|snapper|swordfish|turbot|sole|perch|whiting|flounder|char|mahi|carp|sea\s*bass|\bbass\b|fish\s*pie|fish\s*sauce|fischsauce|fish\s*stock|fischfond)\b/i,
  shellfish:
    /\b(shellfish|seafood|krustentiere|prawn|prawns|shrimp|shrimps|garnelen|garnele|crab|crabs|krabbe|lobster|hummer|mussel|muschel|clam|squid|calamari|calamar|octopus|oyster|austern|scallop|jakobsmuschel|langoustine|crayfish|scampi|gambas?|surimi|king\s+prawns?|raw\s+king\s+prawns?)\b/i,
  beef:
    /\b(beef|rind|rindfleisch|steak|fillet|mince|brisket|veal|kalb|oxtail|ox\s*tail|short\s*rib|ribeye|sirloin|burger\s*patty|entrecôte|entrecote|meatballs?|meatloaf|\bmeat\b|venison|bison|boar)\b/i,
  pork:
    /\b(pork|schwein|schweinefleisch|bacon|speck|ham|schinken|sausage|wurst|chorizo|pancetta|prosciutto|salami|guanciale|rabbit|kaninchen|goose|gans|quail|wachtel)\b/i,
  duck: /\b(duck|ente|duck\s*breast|entenbrust|canard)\b/i,
  dairy:
    /\b(milk|milch|cream|sahne|cheese|käse|kaese|butter|yogurt|joghurt|parmesan|mozzarella|cheddar|feta|ricotta|mascarpone|ghee|buttermilk|sour\s*cream|crème|creme\s*fraiche|whey|casein|lactose|paneer|halloumi|quark|brie|camembert|honey|honig|gelatin|gelatine)\b/i,
  eggs: /\b(eggs?|ei\b|eier|egg\s*white|egg\s*yolk|mayonnaise|mayo|meringue|omelette|omelet|frittata)\b/i,
  gluten:
    /\b(gluten|wheat|weizen|pasta|noodle|nudeln|bread|brot|flour|mehl|pastry|couscous|bulgur|semolina|spaghetti|penne|udon|ramen|baguette|tortilla|panko|breadcrumbs|brotkrumen|soy\s*sauce|sojasauce|shoyu|teriyaki|hoisin|gochujang|seitan|barley|gerste|rye|roggen|spelt|dinkel|farro|kamut|orzo|gnocchi|macaroni|lasagn[ae]|ravioli|tortellini|fettuccine|tagliatelle|rigatoni|linguine|pappardelle|ciabatta|focaccia|naan|pita|croutons?)\b/i,
  coriander: /\b(coriander|cilantro|koriander)\b/i
};

export const EXCLUSION_PRESET_IDS = Object.keys(PRESET_PATTERNS);

export function getAllExcludedTerms() {
  const prefs = getPreferences();
  return {
    presetTags: prefs.excludedTags || [],
    customTerms: (prefs.customExclusions || []).map((t) => t.toLowerCase().trim()).filter(Boolean)
  };
}

/** True when planning must use full ingredient data (allergen-first, not offline stubs). */
export function hasStrictFilterActive() {
  const { presetTags, customTerms } = getAllExcludedTerms();
  const diets = getActiveDietPreferences();
  return presetTags.length > 0 || customTerms.length > 0 || diets.length > 0;
}

/** Single source for allergen + diet context (allergen checks use this). */
export function getActiveExclusionContext(overrides = {}) {
  const { presetTags, customTerms } = getAllExcludedTerms();
  return {
    presetTags: overrides.presetTags ?? presetTags,
    customTerms: overrides.customTerms ?? customTerms,
    dietPreferences: overrides.dietPreferences ?? getActiveDietPreferences()
  };
}

function normalize(text) {
  return (text || '').toLowerCase().trim();
}

/** Strip technique phrases that mention butter without being a dairy dish. */
function sanitizeExclusionText(text) {
  return (text || '')
    .replace(/sear\s*&\s*butter/gi, ' ')
    .replace(/baste with butter/gi, ' ')
    .replace(/via\s+[\w\s&]+\s+effort/gi, ' ');
}

function isGenericDescription(desc) {
  return desc && /flavors via|suited to .* effort/i.test(desc);
}

export function recipeTextBlob(recipe) {
  const ingredients = (recipe.ingredients || []).map((i) => i.name);
  const parts = [
    recipe.name,
    recipe.name_en,
    recipe.name_de,
    recipe.technique,
    recipe.technique_en,
    recipe.technique_de,
    recipe.fineDiningMeta?.inspiration,
    ...ingredients
  ];

  if (ingredients.length) {
    parts.push(recipe.description, recipe.description_en, recipe.description_de);
  } else {
    if (recipe.description && !isGenericDescription(recipe.description)) parts.push(recipe.description);
    if (recipe.description_en && !isGenericDescription(recipe.description_en)) {
      parts.push(recipe.description_en);
    }
    if (recipe.description_de && !isGenericDescription(recipe.description_de)) {
      parts.push(recipe.description_de);
    }
  }

  const blob = parts
    .filter(Boolean)
    .map((p) => sanitizeExclusionText(normalize(p)))
    .join(' ');

  const chefMove = recipe.chef_move ? normalize(recipe.chef_move) : '';
  return [blob, chefMove].filter(Boolean).join(' ');
}

/**
 * Infer allergen / diet tags from recipe text (not only stored exclude_tags).
 */
export function inferRecipeExcludeTags(recipe) {
  const tags = new Set(recipe?.exclude_tags || []);
  const text = recipeTextBlob(recipe);

  for (const [tag, pattern] of Object.entries(PRESET_PATTERNS)) {
    if (pattern.test(text)) tags.add(tag);
  }

  return [...tags];
}

/** True when recipe is allowed (does not violate any active exclusion). */
export function recipeMatchesExclusions(recipe, presetTags = null, customTerms = null) {
  const { presetTags: presets, customTerms: custom } = getAllExcludedTerms();
  const tags = presetTags ?? presets;
  const terms = customTerms ?? custom;

  const recipeTags = inferRecipeExcludeTags(recipe);

  if (tags.length && tags.some((tag) => recipeTags.includes(tag))) {
    return false;
  }

  if (!terms.length) return true;

  const haystack = `${recipeTextBlob(recipe)} ${recipeTags.join(' ')}`;
  return !terms.some((term) => term.length > 0 && haystack.includes(term));
}

/** True when a single ingredient name violates active allergen/custom rules. */
export function ingredientViolatesExclusions(name, options = {}) {
  const ctx = getActiveExclusionContext(options);
  const trimmed = (name || '').trim();
  if (!trimmed) return false;

  const fakeRecipe = {
    name: trimmed,
    ingredients: [{ name: trimmed }],
    exclude_tags: []
  };
  return !recipeMatchesExclusions(fakeRecipe, ctx.presetTags, ctx.customTerms);
}

/** Filter ingredient list to allergen-safe items only. */
export function filterAllowedIngredients(ingredients, options = {}) {
  return (ingredients || []).filter((ing) => !ingredientViolatesExclusions(ing.name, options));
}

/** True when recipe lacks ingredient data needed to verify diet/allergen rules. */
export function isRecipeStub(recipe) {
  if (!recipe) return true;
  if (recipe.hasFullData === true) return false;
  return !(recipe.ingredients?.length);
}

/** Alias — allergen + diet gate used across plan + UI. */
export function isRecipeAllowed(recipe, options = {}) {
  const ctx = getActiveExclusionContext(options);

  if (hasStrictFilterActive() && isRecipeStub(recipe) && ctx.dietPreferences?.length) {
    return false;
  }

  if (!recipeMatchesExclusions(recipe, ctx.presetTags, ctx.customTerms)) return false;
  if (!recipeMatchesDietPreferences(recipe, ctx.dietPreferences)) return false;
  return true;
}

export { getActiveDietPreferences };

export function filterByExclusions(recipes, presetTags, customTerms) {
  return recipes.filter((r) => recipeMatchesExclusions(r, presetTags, customTerms));
}

/**
 * Remove stored plan recipe IDs that violate current exclusions.
 * @returns {Record<string, string[]>}
 */
export function sanitizePlanSelections(selections, options = {}) {
  const { presetTags = null, customTerms = null, recipesById = null } = options;
  const out = {};

  for (const [dayKey, ids] of Object.entries(selections || {})) {
    if (!Array.isArray(ids)) continue;
    out[dayKey] = ids.filter((id) => {
      const recipe = recipesById?.get?.(id) ?? recipesById?.[id];
      if (!recipe) return recipesById ? false : !hasStrictFilterActive();
      return isRecipeAllowed(recipe, {
        presetTags,
        customTerms,
        dietPreferences: options.dietPreferences
      });
    });
  }

  return out;
}

export function addCustomExclusion(term) {
  const trimmed = term.trim();
  if (!trimmed) return getPreferences().customExclusions || [];

  const prefs = getPreferences();
  const list = [...(prefs.customExclusions || [])];
  const lower = trimmed.toLowerCase();
  if (!list.some((t) => t.toLowerCase() === lower)) {
    list.push(trimmed);
  }
  return list;
}

export function removeCustomExclusion(term) {
  const prefs = getPreferences();
  const lower = term.toLowerCase();
  return (prefs.customExclusions || []).filter((t) => t.toLowerCase() !== lower);
}
