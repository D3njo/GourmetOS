#!/usr/bin/env node
/**
 * Builds data/recipes-original.json from the modular GourmetOS Original Chef Collection
 * (128 full, bilingual DE/EN, offline-ready, GPLv3-clean recipes).
 * Run: node scripts/build-original-recipes.cjs
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const part1 = require('./lib/original-recipes-breakfast-lunch.cjs');
const part2 = require('./lib/original-recipes-dinners-cold.cjs');
const part3 = require('./lib/original-recipes-dinners-global.cjs');

const PRESET_PATTERNS = {
  fish: /\b(fish|fisch|salmon|lachs|tuna|thunfisch|cod|kabeljau|trout|forelle|anchov|sardine|mackerel|makrele|herring|halibut|haddock|hake|monkfish|sea\s*bass|wolfsbarsch|snapper|swordfish|fish\s*sauce)\b/i,
  shellfish: /\b(shellfish|seafood|prawn|shrimp|garnele|gambas|crab|lobster|mussel|clam|squid|calamari|octopus|oyster|scallop|jakobsmuschel)\b/i,
  beef: /\b(beef|rind|steak|ribeye|flank|brisket|veal|oxtail|meatball|meatloaf|venison)\b/i,
  pork: /\b(pork|schwein|bacon|speck|ham|schinken|chorizo|pancetta|prosciutto|salami|guanciale)\b/i,
  duck: /\b(duck|ente|duck\s*breast|entenbrust)\b/i,
  dairy: /\b(milk|milch|cream|sahne|cheese|käse|butter|yogurt|joghurt|parmesan|pecorino|mozzarella|cheddar|feta|ricotta|mascarpone|ghee|gruyere|gruyère|crème|creme\s*fraiche|paneer|halloumi|quark|skyr|burrata|manchego|honey|honig)\b/i,
  eggs: /\b(eggs?|ei\b|eier|mayonnaise|mayo|omelette|omelet|frittata|tamagoyaki)\b/i,
  gluten: /\b(gluten|wheat|weizen|pasta|noodle|nudeln|bread|brot|flour|mehl|pastry|couscous|bulgur|semolina|spaghetti|penne|rigatoni|linguine|trofie|fusilli|orzo|cannelloni|gnocchi|udon|ramen|baguette|pita|naan|flatbread|fladenbrot|focaccia|brioche|panko|breadcrumbs|brösel|farro|dinkel|barley|graupen|rye|roggen|oats|hafer|cracker|tortilla|wrap)\b/i,
  coriander: /\b(coriander|cilantro|koriander)\b/i
};

const WEATHER_TAGS = {
  hot: ['hot', 'sunny'],
  cold: ['cold', 'rain'],
  mild: ['mild']
};

const WEATHER_MOODS = {
  hot: 'sunny-light',
  cold: 'rain-comfort',
  mild: 'mild-balanced'
};

function inferExcludeTags(item) {
  const blob = [
    item.en,
    item.de,
    ...item.ings.map((i) => `${i[2]} ${i[3]}`)
  ].join(' ');
  const tags = [];
  for (const [tag, rx] of Object.entries(PRESET_PATTERNS)) {
    // Allow corn tortillas & buckwheat/rice/glass noodles to stay gluten-free
    if (tag === 'gluten') {
      const cleaned = blob
        .replace(/corn tortillas?|maistortillas?|buckwheat|buchweizen|rice vermicelli|rice noodles?|reisnudeln|reisbandnudeln|glass noodles?|glasnudeln|chickpea flour|kichererbsenmehl|oat milk|hafermilch|almond milk|mandelmilch|coconut milk|kokosmilch|coconut cream|kokoscreme/gi, ' ');
      if (rx.test(cleaned)) tags.push(tag);
      continue;
    }
    if (tag === 'dairy') {
      const cleaned = blob
        .replace(/oat milk|hafermilch|almond milk|mandelmilch|coconut milk|kokosmilch|coconut cream|kokoscreme|almond butter|mandelmus|butter beans|butternut/gi, ' ');
      if (rx.test(cleaned)) tags.push(tag);
      continue;
    }
    if (rx.test(blob)) tags.push(tag);
  }
  return tags;
}

function buildEditorial(item) {
  const whyEn =
    item.descEn ||
    `${item.cuisine} ${item.techEn.toLowerCase()} with balanced ${item.taste} flavors and ${item.p}g protein per serving.`;
  const whyDe =
    item.descDe ||
    `${item.cuisine}-Küche (${item.techDe}) mit ausgewogener Aromatik und ${item.p} g Protein pro Portion.`;

  const moveEn = `Focus on ${item.techEn.toLowerCase()} and finish with fresh acid or herbs right before serving.`;
  const moveDe = `Achte auf sauberes ${item.techDe} und runde das Gericht kurz vor dem Servieren mit frischer Säure oder Kräutern ab.`;

  const miseEn = item.ings.slice(0, 3).map((i) => `Prep ${i[2]}`);
  const miseDe = item.ings.slice(0, 3).map((i) => `${i[3]} vorbereiten`);

  return {
    description_en: whyEn,
    description_de: whyDe,
    why_this_works_en: whyEn,
    why_this_works_de: whyDe,
    chef_move_en: moveEn,
    chef_move_de: moveDe,
    mise_en_place_en: miseEn,
    mise_en_place_de: miseDe
  };
}

function expandRecipe(item) {
  const totalMinutes = item.steps.reduce((acc, s) => acc + (s[0] || 5), 0);
  const editorial = buildEditorial(item);
  const excludeTags = inferExcludeTags(item);
  const veggieCount = item.ings.filter((i) => i[4] === 'produce').length;

  return {
    id: item.id,
    name: item.en,
    name_en: item.en,
    name_de: item.de,
    description: editorial.description_en,
    description_en: editorial.description_en,
    description_de: editorial.description_de,
    image: `./assets/dishes/${item.family}.svg`,
    technique: item.techEn,
    technique_en: item.techEn,
    technique_de: item.techDe,
    flavor_profile: `${item.cuisine} · ${item.taste}`,
    cuisine: item.cuisine,
    dish_family: item.family,
    primary_protein: item.protein,
    meal_type: item.meals,
    weather_primary: item.weather,
    weather_tags: WEATHER_TAGS[item.weather] || ['mild'],
    weather_mood: WEATHER_MOODS[item.weather] || 'mild-balanced',
    taste_profile: item.taste,
    occasion: item.effort === 'elaborate' ? 'date-night' : item.weather === 'cold' ? 'rainy-evening' : 'solo',
    skill_focus: item.family === 'grill_sear' || item.family === 'seafood_pan' ? 'searing' : item.family === 'curry_braise' ? 'braising' : 'plating',
    why_this_works: editorial.why_this_works_en,
    why_this_works_en: editorial.why_this_works_en,
    why_this_works_de: editorial.why_this_works_de,
    chef_move: editorial.chef_move_en,
    chef_move_en: editorial.chef_move_en,
    chef_move_de: editorial.chef_move_de,
    mise_en_place: editorial.mise_en_place_en,
    mise_en_place_en: editorial.mise_en_place_en,
    mise_en_place_de: editorial.mise_en_place_de,
    effort: item.effort,
    totalMinutes,
    ingredientCount: item.ings.length,
    base_portions: 2,
    tier: 'premium',
    qualityScore: 8.6,
    rating: 4.7,
    chef: 'GourmetOS Kitchen',
    exclude_tags: excludeTags,
    nutrition: {
      kcal: item.kcal,
      protein_g: item.p,
      carbs_g: item.c,
      fat_g: item.f,
      fiber_score: Math.min(10, 4 + veggieCount),
      veggie_rich: veggieCount >= 3,
      legume_plant: item.protein === 'legume' || item.protein === 'tofu',
      omega3_seafood: item.protein === 'fish',
      whole_grain: /\b(quinoa|farro|dinkel|oats|hafer|brown rice|vollkorn|buckwheat|buchweizen|barley|graupen|bulgur|rye|roggen|soba)\b/i.test(
        item.ings.map((i) => `${i[2]} ${i[3]}`).join(' ')
      )
    },
    ingredients: item.ings.map(([amount, unit, nameEn, nameDe, category]) => ({
      amount,
      unit,
      name: nameEn,
      name_en: nameEn,
      name_de: nameDe,
      category: category || 'produce'
    })),
    steps: item.steps.map(([timeMinutes, textEn, textDe]) => ({
      text: textEn,
      text_en: textEn,
      text_de: textDe,
      time_minutes: timeMinutes
    })),
    source: {
      name: 'GourmetOS Original',
      provider: 'GourmetOS',
      category: item.family,
      url: 'https://d3njo.github.io/GourmetOS/'
    },
    source_label_en: 'GourmetOS Original',
    source_label_de: 'GourmetOS Original',
    isOriginal: true,
    hasFullData: true,
    onlineOnly: false,
    external: false
  };
}

function main() {
  const allRaw = [...part1, ...part2, ...part3];
  const seen = new Set();
  const recipes = [];

  for (const item of allRaw) {
    if (seen.has(item.id)) {
      throw new Error(`Duplicate original recipe id: ${item.id}`);
    }
    seen.add(item.id);
    recipes.push(expandRecipe(item));
  }

  const familyStats = {};
  for (const r of recipes) {
    familyStats[r.dish_family] = (familyStats[r.dish_family] || 0) + 1;
  }

  const output = {
    version: 1,
    generatedAt: new Date().toISOString().slice(0, 10),
    count: recipes.length,
    recipes
  };

  fs.writeFileSync(
    path.join(ROOT, 'data', 'recipes-original.json'),
    JSON.stringify(output, null, 2) + '\n',
    'utf8'
  );

  console.log(`Built data/recipes-original.json: ${recipes.length} bilingual offline recipes`);
  console.log('Dish family breakdown:', familyStats);
}

main();
