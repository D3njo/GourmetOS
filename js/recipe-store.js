/** Favorites, ratings, user-generated recipes, and per-recipe customization overrides */

import { getItem, setItem } from './storage.js';

const KEYS = {
  favorites: 'gourmetos_favorites',
  overrides: 'gourmetos_recipe_overrides',
  ratings: 'gourmetos_recipe_ratings',
  customRecipes: 'gourmetos_custom_recipes'
};

export function getFavorites() {
  return getItem(KEYS.favorites, []);
}

export function isFavorite(recipeId) {
  return getFavorites().includes(recipeId);
}

export function toggleFavorite(recipeId) {
  const list = getFavorites();
  const idx = list.indexOf(recipeId);
  if (idx >= 0) list.splice(idx, 1);
  else list.push(recipeId);
  setItem(KEYS.favorites, list);
  return list.includes(recipeId);
}

export function getRatings() {
  const raw = getItem(KEYS.ratings, {});
  return raw && typeof raw === 'object' ? raw : {};
}

export function getUserRating(recipeId) {
  const val = getRatings()[recipeId];
  return typeof val === 'number' && val >= 1 && val <= 5 ? val : 0;
}

export function setUserRating(recipeId, stars) {
  if (!recipeId) return 0;
  const all = getRatings();
  const clamped = Math.max(0, Math.min(5, Math.round(Number(stars) || 0)));
  if (clamped === 0) {
    delete all[recipeId];
  } else {
    all[recipeId] = clamped;
  }
  setItem(KEYS.ratings, all);
  return clamped;
}

export function getCustomRecipes() {
  const raw = getItem(KEYS.customRecipes, []);
  return Array.isArray(raw) ? raw : [];
}

export function saveCustomRecipe(recipe) {
  if (!recipe?.id) return null;
  const all = getCustomRecipes().filter((r) => r.id !== recipe.id);
  const record = {
    ...recipe,
    isCustom: true,
    hasFullData: true,
    onlineOnly: false,
    updatedAt: new Date().toISOString()
  };
  all.unshift(record);
  setItem(KEYS.customRecipes, all);
  return record;
}

export function deleteCustomRecipe(recipeId) {
  const all = getCustomRecipes().filter((r) => r.id !== recipeId);
  setItem(KEYS.customRecipes, all);
}

export function getRecipeOverrides() {
  return getItem(KEYS.overrides, {});
}

export function getRecipeOverride(recipeId) {
  return getRecipeOverrides()[recipeId] ?? null;
}

export function saveRecipeOverride(recipeId, override) {
  const all = getRecipeOverrides();
  all[recipeId] = { ...override, updatedAt: new Date().toISOString() };
  setItem(KEYS.overrides, all);
}

export function clearRecipeOverride(recipeId) {
  const all = getRecipeOverrides();
  delete all[recipeId];
  setItem(KEYS.overrides, all);
}

export function hasRecipeOverride(recipeId) {
  return !!getRecipeOverride(recipeId);
}

/** Apply stored override on top of base recipe (deep merge for editable fields) */
export function applyRecipeOverride(recipe) {
  if (!recipe?.id) return recipe;
  const override = getRecipeOverride(recipe.id);
  if (!override) return { ...recipe, isCustomized: false };

  return {
    ...recipe,
    name: override.name ?? recipe.name,
    description: override.description ?? recipe.description,
    technique: override.technique ?? recipe.technique,
    flavor_profile: override.flavor_profile ?? recipe.flavor_profile,
    ingredients: override.ingredients ?? recipe.ingredients,
    steps: override.steps ?? recipe.steps,
    base_portions: override.base_portions ?? recipe.base_portions,
    isCustomized: true
  };
}

/** Clone recipe fields safe for editing */
export function cloneRecipeForEdit(recipe) {
  return {
    name: recipe.name,
    description: recipe.description,
    technique: recipe.technique,
    flavor_profile: recipe.flavor_profile,
    base_portions: recipe.base_portions,
    ingredients: recipe.ingredients.map((i) => ({ ...i })),
    steps: recipe.steps.map((s) => ({ ...s, text: s.text }))
  };
}

export { KEYS as RECIPE_STORE_KEYS };
