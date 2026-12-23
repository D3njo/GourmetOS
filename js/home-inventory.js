/**
 * Home pantry inventory — name-based matching for ranking and shopping hints.
 */

import { normalizeIngredientName, isPantryBasic, formatIngredientDisplayName } from './ingredient-normalize.js';
import {
  getHomeInventory,
  saveHomeInventory,
  addHomeInventoryItems,
  removeHomeInventoryItem
} from './storage.js';

export { getHomeInventory, saveHomeInventory, addHomeInventoryItems, removeHomeInventoryItem };

export const COMMON_HOME_INGREDIENTS = [
  'eggs',
  'milk',
  'rice',
  'pasta',
  'onions',
  'garlic',
  'tofu',
  'chicken',
  'yogurt',
  'beans'
];

export function normalizeHomeIngredientName(name) {
  return normalizeIngredientName(name);
}

function inventoryNameSet(inventory) {
  return new Set(
    (inventory || [])
      .map((item) => item.normalizedName || normalizeHomeIngredientName(item.name))
      .filter(Boolean)
  );
}

function singularizeToken(token) {
  if (token.length <= 3) return token;
  if (token.endsWith('ies') && token.length > 4) return `${token.slice(0, -3)}y`;
  if (token.endsWith('es') && /(ches|shes|xes|zes|ses|oes)$/.test(token)) return token.slice(0, -2);
  if (token.endsWith('s') && !token.endsWith('ss')) return token.slice(0, -1);
  return token;
}

function tokenizeName(norm) {
  return norm
    .split(/[^a-z0-9äöüß]+/i)
    .filter(Boolean)
    .map(singularizeToken);
}

const DERIVATIVE_NOUNS = new Set([
  'stock', 'broth', 'fond', 'bouillon', 'sauce', 'paste', 'oil', 'vinegar',
  'powder', 'flour', 'milk', 'cream', 'butter', 'cheese', 'water', 'juice',
  'extract', 'syrup', 'jam', 'jelly', 'bread', 'noodle', 'chip', 'flake',
  'seed', 'tea', 'wine', 'beer', 'cider', 'soda', 'meal', 'starch'
]);

const CUT_OR_PART = new Set([
  'breast', 'thigh', 'fillet', 'filet', 'loin', 'wing', 'drumstick',
  'tenderloin', 'leg', 'shoulder', 'belly', 'chop', 'rib', 'cutlet',
  'steak', 'mince'
]);

const DISTINCT_COMPOUND_MODIFIERS = new Set([
  'peanut', 'coconut', 'almond', 'oat', 'soy', 'cashew', 'hazelnut',
  'cocoa', 'cacao', 'shea'
]);

const BENIGN_MODIFIERS = new Set([
  'greek', 'plain', 'natural', 'organic', 'bio', 'fresh', 'frozen', 'dried',
  'whole', 'skim', 'low', 'fat', 'unsweetened', 'extra', 'virgin', 'salted',
  'unsalted', 'brown', 'white', 'red', 'yellow', 'green', 'sweet', 'baby',
  'cherry', 'roma', 'basmati', 'jasmine', 'arborio', 'wild', 'long', 'short',
  'grain', 'rolled', 'steel', 'cut', 'firm', 'silken', 'smoked', 'raw',
  'cooked', 'canned', 'tinned', 'ripe', 'large', 'medium', 'small', 'free',
  'range', 'boneles', 'skinles', 'lean', 'ground', 'minced', 'chopped',
  'sliced', 'diced', 'grated', 'shredded', 'roasted', 'toasted', 'black'
]);

function matchesInventoryName(ingredientNorm, names) {
  const ingTokens = tokenizeName(ingredientNorm);
  if (!ingTokens.length) return false;
  const ingTokenSet = new Set(ingTokens);

  for (const inv of names) {
    if (ingredientNorm === inv) return true;
    const invTokens = tokenizeName(inv);
    if (!invTokens.length) continue;

    // All inventory tokens appear as whole tokens in ingredient
    // (e.g. "onions" -> "red onion", "chicken" -> "chicken breast")
    if (invTokens.every((tok) => ingTokenSet.has(tok))) {
      const extraIngTokens = ingTokens.filter((tok) => !invTokens.includes(tok));
      // Reject distinct compound greens ("green onion" / "spring onion") when user only has "onion"
      if (
        invTokens.length === 1 &&
        invTokens[0] === 'onion' &&
        (ingTokenSet.has('green') || ingTokenSet.has('spring'))
      ) {
        continue;
      }
      // Reject derivative products (e.g. "chicken" must not satisfy "chicken stock",
      // "butter" must not satisfy "peanut butter", "milk" must not satisfy "coconut milk")
      const invHasDerivative = invTokens.some((tok) => DERIVATIVE_NOUNS.has(tok));
      const extraHasDerivative = extraIngTokens.some((tok) => DERIVATIVE_NOUNS.has(tok));
      if (extraHasDerivative && !invHasDerivative) continue;
      if (invHasDerivative && extraIngTokens.some((tok) => DISTINCT_COMPOUND_MODIFIERS.has(tok))) continue;
      return true;
    }

    // All ingredient tokens appear in inventory (e.g. recipe asks for "yogurt", user has "greek yogurt")
    // Only allow when every extra token in inventory is a benign modifier, NOT a different base ingredient
    // (prevents "peanut butter" satisfying "butter" or "coconut milk" satisfying "milk").
    if (ingTokens.length >= 1 && ingTokens.every((tok) => invTokens.includes(tok))) {
      const extraInvTokens = invTokens.filter((tok) => !ingTokenSet.has(tok));
      if (extraInvTokens.every((tok) => BENIGN_MODIFIERS.has(tok) || CUT_OR_PART.has(tok))) {
        return true;
      }
    }
  }
  return false;
}

export function isIngredientAtHome(ingredientName, inventory = null) {
  const norm = normalizeHomeIngredientName(ingredientName);
  if (!norm) return false;
  const names = inventoryNameSet(inventory ?? getHomeInventory());
  return matchesInventoryName(norm, names);
}

function countableIngredients(recipe) {
  return (recipe?.ingredients || []).filter((ing) => ing?.name && !isPantryBasic(ing.name));
}

/**
 * @returns {{ matched: number, total: number, missing: object[], coverage: number }}
 */
export function recipeInventoryCoverage(recipe, inventory = null) {
  const ingredients = countableIngredients(recipe);
  if (!ingredients.length) {
    return { matched: 0, total: 0, missing: [], coverage: 0 };
  }

  const names = inventoryNameSet(inventory ?? getHomeInventory());
  const missing = [];
  let matched = 0;

  for (const ing of ingredients) {
    const norm = normalizeHomeIngredientName(ing.name);
    if (matchesInventoryName(norm, names)) matched += 1;
    else missing.push(ing);
  }

  const total = ingredients.length;
  return {
    matched,
    total,
    missing,
    coverage: total ? matched / total : 0
  };
}

export function missingIngredientsForRecipe(recipe, inventory = null) {
  return recipeInventoryCoverage(recipe, inventory).missing;
}

/**
 * @returns {{ boost: number, coverage: number, matched: number, total: number, missing: object[] }}
 */
export function homeIngredientBoost(recipe, inventory = null) {
  const { matched, total, missing, coverage } = recipeInventoryCoverage(recipe, inventory);
  if (!total) return { boost: 0, coverage, matched, total, missing };

  let boost = 0;
  if (coverage >= 0.75) boost = 3;
  else if (coverage >= 0.5) boost = 2;
  else if (coverage >= 0.25) boost = 1;

  if (missing.length <= 2 && total >= 3) boost += 1;

  return { boost, coverage, matched, total, missing };
}

export function formatInventoryChipLabel(item) {
  return formatIngredientDisplayName(item.name || item.normalizedName);
}
