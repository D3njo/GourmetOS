/**
 * Weighted, dish-family-aware recipe selection from ranked candidates —
 * maximizes variety across dish families, cuisines, and proteins.
 */

import { inferDishFamily } from './dish-family.js';
import { inferProtein } from './recipe-meta.js';

const DEFAULT_TOP_N = 28;

function shuffleInPlace(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

/**
 * Keep at most 2 candidates per dish family inside the weighted selection band
 * so a single archetype (like soups) can never dominate the probability mass.
 */
function balanceCandidateFamilies(pool, maxPerFamily = 2) {
  const counts = new Map();
  const balanced = [];
  for (const item of pool) {
    const fam = item._dishFamily || inferDishFamily(item);
    const seen = counts.get(fam) || 0;
    if (seen < maxPerFamily) {
      balanced.push(item);
      counts.set(fam, seen + 1);
    }
  }
  return balanced.length ? balanced : pool;
}

/**
 * @param {Array<{ id: string, _recScore?: number, score?: number }>} candidates
 * @param {{ excludeIds?: Set<string>|string[], topN?: number, slotIndex?: number }} [opts]
 * @returns {string|null} recipe id
 */
export function pickWeightedRecipeId(candidates, opts = {}) {
  const { excludeIds = [], topN = DEFAULT_TOP_N, slotIndex = 0 } = opts;
  const exclude = excludeIds instanceof Set ? excludeIds : new Set(excludeIds);

  const filtered = candidates.filter((c) => c?.id && !exclude.has(c.id));
  if (!filtered.length) return null;
  if (filtered.length === 1) return filtered[0].id;

  const rawPool = balanceCandidateFamilies(filtered.slice(0, topN * 2), 2).slice(0, topN);
  // Prefer candidates that introduce a fresh dish family when enough diverse options exist
  const freshPool = rawPool.filter(
    (c) => !Array.isArray(c._recReasons) || !c._recReasons.includes('repeatDishFamily')
  );
  const pool = freshPool.length >= 4 ? freshPool : rawPool;
  if (pool.length === 1) return pool[0].id;

  const scores = pool.map((c) => {
    const raw = c._recScore ?? c.score ?? 0;
    return typeof raw === 'number' && Number.isFinite(raw) ? raw : 0;
  });
  const minScore = Math.min(...scores);
  // Smooth power weights give top scorers an edge while letting the top ~15 diverse picks rotate genuinely.
  const weights = scores.map((s) => 1 + Math.pow(Math.max(0, s - minScore) + 0.5, 0.45));
  const total = weights.reduce((a, b) => a + b, 0);

  let roll = Math.random() * total;
  for (let i = 0; i < pool.length; i++) {
    roll -= weights[i];
    if (roll <= 0) return pool[i].id;
  }

  return pool[slotIndex % pool.length].id;
}

/**
 * Pick from prepared recipe options (with _recScore from getRecipeOptions).
 */
export function pickFromRankedOptions(options, slotIndex = 0, excludeIds = []) {
  return pickWeightedRecipeId(options, { excludeIds, slotIndex, topN: DEFAULT_TOP_N });
}

/**
 * Pick from rankRecipes output: [{ recipe, score, dishFamily, ... }]
 */
export function pickFromRankedList(ranked, slotIndex = 0, excludeIds = []) {
  const candidates = ranked.map(({ recipe, score, reasons, dishFamily }) => ({
    ...recipe,
    id: recipe.id,
    score,
    _recReasons: reasons,
    _dishFamily: dishFamily
  }));
  return pickWeightedRecipeId(candidates, { excludeIds, slotIndex, topN: DEFAULT_TOP_N });
}

/**
 * Pick diverse swap alternatives prioritizing DIFFERENT dish families and proteins
 * from `selected` (and from each other).
 */
export function pickDiverseAlternatives(
  options,
  { selectedId = null, selectedRecipe = null, count = 2, bandStart = 0, bandEnd = 24 } = {}
) {
  const exclude = new Set(selectedId ? [selectedId] : []);
  const selected =
    selectedRecipe || options.find((o) => o?.id === selectedId) || null;
  const usedFamilies = new Set(selected ? [inferDishFamily(selected)] : []);
  const usedProteins = new Set(selected ? [inferProtein(selected)] : []);

  const band = options.filter((o) => o?.id && !exclude.has(o.id)).slice(bandStart, bandEnd);
  shuffleInPlace(band);

  const picked = [];

  // Pass 1: different dish family AND different protein
  for (const option of band) {
    if (picked.length >= count) break;
    if (exclude.has(option.id)) continue;
    const fam = inferDishFamily(option);
    const prot = inferProtein(option);
    if (!usedFamilies.has(fam) && !usedProteins.has(prot)) {
      picked.push(option);
      exclude.add(option.id);
      usedFamilies.add(fam);
      usedProteins.add(prot);
    }
  }

  // Pass 2: different dish family
  if (picked.length < count) {
    for (const option of band) {
      if (picked.length >= count) break;
      if (exclude.has(option.id)) continue;
      const fam = inferDishFamily(option);
      if (!usedFamilies.has(fam)) {
        picked.push(option);
        exclude.add(option.id);
        usedFamilies.add(fam);
      }
    }
  }

  // Pass 3: any remaining candidate
  if (picked.length < count) {
    for (const option of options) {
      if (picked.length >= count) break;
      if (!option?.id || exclude.has(option.id)) continue;
      picked.push(option);
      exclude.add(option.id);
    }
  }

  return picked;
}
