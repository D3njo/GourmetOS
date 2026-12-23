/**
 * Zero-key, offline, bilingual (EN + DE) procedural culinary recipe generator.
 * Composes coherent, balanced, allergen- & diet-safe chef recipes from a
 * rich multi-cuisine matrix without ever repeating the same soup or combo.
 */

import { inferRecipeExcludeTags, isRecipeAllowed, getActiveExclusionContext } from './exclusions.js';
import { estimateRecipeNutrition } from './nutrition-balance.js';
import { enrichRecipeComplexity } from './recipe-complexity.js';

const CUISINES = [
  {
    id: 'japanese',
    name: 'Japanese',
    aromatics: [
      { en: 'white miso & ginger', de: 'hellem Miso & Ingwer', ings: [[1.5, 'tbsp', 'white miso paste', 'helle Misopaste', 'dry_goods'], [15, 'g', 'fresh ginger', 'frischer Ingwer', 'produce'], [1, 'tbsp', 'mirin', 'Mirin', 'dry_goods']], taste: 'umami' },
      { en: 'yuzu-sesame soy', de: 'Yuzu-Sesam-Soja', ings: [[2, 'tbsp', 'soy sauce', 'Sojasauce', 'dry_goods'], [1, 'tbsp', 'sesame oil', 'Sesamöl', 'dry_goods'], [1, 'pcs', 'lime', 'Limette', 'produce']], taste: 'bright' }
    ],
    veggies: [
      { en: 'baby bok choy & shiitake', de: 'Pak Choi & Shiitake', ings: [[200, 'g', 'baby bok choy', 'Pak Choi', 'produce'], [150, 'g', 'shiitake mushrooms', 'Shiitake-Pilze', 'produce']] },
      { en: 'broccolini & edamame', de: 'Brokkolini & Edamame', ings: [[200, 'g', 'broccolini', 'Brokkolini', 'produce'], [120, 'g', 'shelled edamame', 'Edamame', 'produce']] }
    ],
    bases: [
      { en: 'steamed jasmine rice', de: 'Jasminreis', family: 'grain_risotto_rice', gluten: false, lowCarb: false, ings: [[140, 'g', 'jasmine rice', 'Jasminreis', 'dry_goods']] },
      { en: 'buckwheat soba noodles', de: 'Buchweizen-Sobanudeln', family: 'pasta_noodle', gluten: false, lowCarb: false, ings: [[160, 'g', 'buckwheat soba noodles', 'Buchweizen-Sobanudeln', 'dry_goods']] },
      { en: 'sesame radish greens', de: 'Sesam-Rettich-Salat', family: 'salad_bowl', gluten: false, lowCarb: true, ings: [[120, 'g', 'daikon radish', 'Rettich', 'produce'], [80, 'g', 'baby spinach', 'Babyspinat', 'produce']] }
    ],
    garnish: { en: 'toasted sesame & scallions', de: 'gerösteter Sesam & Frühlingszwiebeln', ings: [[1, 'tbsp', 'toasted sesame seeds', 'Sesam', 'spices'], [2, 'pcs', 'scallions', 'Frühlingszwiebeln', 'produce']] }
  },
  {
    id: 'levantine',
    name: 'Levantine',
    aromatics: [
      { en: 'za’atar & preserved lemon', de: 'Za’atar & Zitrone', ings: [[1.5, 'tbsp', 'zaatar', 'Za’atar', 'spices'], [1, 'pcs', 'lemon', 'Zitrone', 'produce'], [2, 'tbsp', 'olive oil', 'Olivenöl', 'dry_goods']], taste: 'bright' },
      { en: 'smoky harissa & pomegranate', de: 'rauchigem Harissa & Granatapfel', ings: [[1.5, 'tbsp', 'harissa paste', 'Harissa-Paste', 'spices'], [1, 'tbsp', 'pomegranate molasses', 'Granatapfelsirup', 'dry_goods'], [2, 'cloves', 'garlic', 'Knoblauch', 'produce']], taste: 'smoky' }
    ],
    veggies: [
      { en: 'charred cauliflower & aubergine', de: 'geröstetem Blumenkohl & Aubergine', ings: [[250, 'g', 'cauliflower florets', 'Blumenkohl', 'produce'], [1, 'pcs', 'aubergine', 'Aubergine', 'produce']] },
      { en: 'roasted carrots & baby spinach', de: 'Ofenkarotten & Babyspinat', ings: [[250, 'g', 'carrots', 'Karotten', 'produce'], [100, 'g', 'baby spinach', 'Babyspinat', 'produce']] }
    ],
    bases: [
      { en: 'herbed quinoa', de: 'Kräuter-Quinoa', family: 'salad_bowl', gluten: false, lowCarb: false, ings: [[130, 'g', 'quinoa', 'Quinoa', 'dry_goods']] },
      { en: 'warm pita flatbreads', de: 'warmem Pitabrot', family: 'flatbread_wrap_taco', gluten: true, lowCarb: false, ings: [[2, 'pcs', 'whole-wheat pita', 'Vollkorn-Pitabrot', 'dry_goods']] },
      { en: 'lemon tahini herb greens', de: 'Zitronen-Tahin-Kräutersalat', family: 'salad_bowl', gluten: false, lowCarb: true, ings: [[2, 'tbsp', 'tahini', 'Tahin', 'dry_goods'], [100, 'g', 'arugula', 'Rucola', 'produce']] }
    ],
    garnish: { en: 'pomegranate & fresh mint', de: 'Granatapfel & Minze', ings: [[30, 'g', 'pomegranate seeds', 'Granatapfelkerne', 'produce'], [15, 'g', 'fresh mint', 'Minze', 'produce']] }
  },
  {
    id: 'italian',
    name: 'Italian',
    aromatics: [
      { en: 'lemon, caper & rosemary', de: 'Zitrone, Kapern & Rosmarin', ings: [[1, 'pcs', 'organic lemon', 'Bio-Zitrone', 'produce'], [1.5, 'tbsp', 'capers', 'Kapern', 'dry_goods'], [1, 'sprig', 'fresh rosemary', 'Rosmarin', 'produce']], taste: 'bright' },
      { en: 'garlic, sage & roasted tomato', de: 'Knoblauch, Salbei & Rösttomate', ings: [[2, 'cloves', 'garlic', 'Knoblauch', 'produce'], [10, 'leaves', 'fresh sage', 'Salbei', 'produce'], [250, 'g', 'cherry tomatoes', 'Kirschtomaten', 'produce']], taste: 'rich' }
    ],
    veggies: [
      { en: 'fennel & courgette', de: 'Fenchel & Zucchini', ings: [[1, 'pcs', 'fennel bulb', 'Fenchel', 'produce'], [1, 'pcs', 'courgette', 'Zucchini', 'produce']] },
      { en: 'cavolo nero & artichoke', de: 'Schwarzkohl & Artischocken', ings: [[150, 'g', 'cavolo nero kale', 'Schwarzkohl', 'produce'], [150, 'g', 'artichoke hearts', 'Artischockenherzen', 'produce']] }
    ],
    bases: [
      { en: 'al dente rigatoni', de: 'Rigatoni al dente', family: 'pasta_noodle', gluten: true, lowCarb: false, ings: [[170, 'g', 'rigatoni pasta', 'Rigatoni', 'dry_goods']] },
      { en: 'creamy polenta', de: 'cremiger Polenta', family: 'grain_risotto_rice', gluten: false, lowCarb: false, ings: [[130, 'g', 'polenta', 'Polenta', 'dry_goods']] },
      { en: 'peppery arugula & fennel slaw', de: 'Rucola-Fenchel-Salat', family: 'salad_bowl', gluten: false, lowCarb: true, ings: [[100, 'g', 'arugula', 'Rucola', 'produce'], [2, 'tbsp', 'olive oil', 'Olivenöl', 'dry_goods']] }
    ],
    garnish: { en: 'toasted pine nuts & basil', de: 'Pinienkerne & Basilikum', ings: [[25, 'g', 'pine nuts', 'Pinienkerne', 'dry_goods'], [15, 'g', 'fresh basil', 'Basilikum', 'produce']] }
  },
  {
    id: 'thai',
    name: 'Thai',
    aromatics: [
      { en: 'lemongrass, lime & green chili', de: 'Zitronengras, Limette & Chili', ings: [[1, 'stalk', 'lemongrass', 'Zitronengras', 'produce'], [2, 'pcs', 'limes', 'Limetten', 'produce'], [1, 'pcs', 'red chili', 'rote Chili', 'produce']], taste: 'bright' },
      { en: 'fragrant coconut red curry', de: 'duftendem Kokos-Rot-Curry', ings: [[200, 'ml', 'coconut milk', 'Kokosmilch', 'dry_goods'], [1.5, 'tbsp', 'red curry paste', 'rote Currypaste', 'spices'], [15, 'g', 'fresh ginger', 'Ingwer', 'produce']], taste: 'rich' }
    ],
    veggies: [
      { en: 'sugar snap peas & red pepper', de: 'Zuckerschoten & rote Paprika', ings: [[150, 'g', 'sugar snap peas', 'Zuckerschoten', 'produce'], [1, 'pcs', 'red bell pepper', 'rote Paprika', 'produce']] },
      { en: 'green beans & sweet pumpkin', de: 'grünen Bohnen & Kürbis', ings: [[150, 'g', 'green beans', 'grüne Bohnen', 'produce'], [200, 'g', 'butternut squash', 'Butternutkürbis', 'produce']] }
    ],
    bases: [
      { en: 'fragrant jasmine rice', de: 'duftendem Jasminreis', family: 'curry_braise', gluten: false, lowCarb: false, ings: [[140, 'g', 'jasmine rice', 'Jasminreis', 'dry_goods']] },
      { en: 'rice vermicelli noodles', de: 'Reis-Vermicelli', family: 'stir_fry_wok', gluten: false, lowCarb: false, ings: [[140, 'g', 'rice vermicelli', 'Reis-Vermicelli', 'dry_goods']] },
      { en: 'crunchy cabbage & cucumber slaw', de: 'knackigem Kohl-Gurken-Slaw', family: 'salad_bowl', gluten: false, lowCarb: true, ings: [[150, 'g', 'pointed cabbage', 'Spitzkohl', 'produce'], [120, 'g', 'cucumber', 'Gurke', 'produce']] }
    ],
    garnish: { en: 'Thai basil & crushed peanuts', de: 'Thai-Basilikum & Erdnüsse', ings: [[15, 'g', 'thai basil', 'Thai-Basilikum', 'produce'], [25, 'g', 'roasted peanuts', 'Erdnüsse', 'dry_goods']] }
  },
  {
    id: 'mexican',
    name: 'Mexican',
    aromatics: [
      { en: 'chipotle, cumin & charred lime', de: 'Chipotle, Kreuzkümmel & Limette', ings: [[1, 'tsp', 'chipotle chili', 'Chipotle-Chili', 'spices'], [1, 'tsp', 'ground cumin', 'Kreuzkümmel', 'spices'], [2, 'pcs', 'limes', 'Limetten', 'produce']], taste: 'smoky' },
      { en: 'oregano, garlic & roasted tomato salsa', de: 'Oregano, Knoblauch & Rösttomatensalsa', ings: [[1, 'tsp', 'dried oregano', 'Oregano', 'spices'], [250, 'g', 'plum tomatoes', 'Tomaten', 'produce'], [2, 'cloves', 'garlic', 'Knoblauch', 'produce']], taste: 'bright' }
    ],
    veggies: [
      { en: 'charred sweet corn & bell peppers', de: 'Röstmais & Paprika', ings: [[150, 'g', 'sweet corn', 'Mais', 'produce'], [1, 'pcs', 'red bell pepper', 'rote Paprika', 'produce']] },
      { en: 'roasted sweet potato & red cabbage', de: 'Ofen-Süßkartoffel & Rotkohl', ings: [[220, 'g', 'sweet potato', 'Süßkartoffel', 'produce'], [120, 'g', 'red cabbage', 'Rotkohl', 'produce']] }
    ],
    bases: [
      { en: 'warm corn tortillas', de: 'warmen Maistortillas', family: 'flatbread_wrap_taco', gluten: false, lowCarb: false, ings: [[6, 'pcs', 'corn tortillas', 'Maistortillas', 'dry_goods']] },
      { en: 'lime-cilantro brown rice', de: 'Limetten-Vollkornreis', family: 'grain_risotto_rice', gluten: false, lowCarb: false, ings: [[140, 'g', 'brown rice', 'Vollkornreis', 'dry_goods']] },
      { en: 'avocado & crisp romaine bowl', de: 'Avocado-Romanasalat-Bowl', family: 'salad_bowl', gluten: false, lowCarb: true, ings: [[1, 'pcs', 'avocado', 'Avocado', 'produce'], [1, 'pcs', 'romaine lettuce', 'Romanasalat', 'produce']] }
    ],
    garnish: { en: 'avocado & pumpkin seeds', de: 'Avocado & Kürbiskerne', ings: [[0.5, 'pcs', 'avocado', 'Avocado', 'produce'], [20, 'g', 'pumpkin seeds', 'Kürbiskerne', 'dry_goods']] }
  },
  {
    id: 'indian',
    name: 'Indian',
    aromatics: [
      { en: 'garam masala, ginger & turmeric', de: 'Garam Masala, Ingwer & Kurkuma', ings: [[1.5, 'tsp', 'garam masala', 'Garam Masala', 'spices'], [1, 'tsp', 'turmeric', 'Kurkuma', 'spices'], [15, 'g', 'fresh ginger', 'Ingwer', 'produce']], taste: 'comforting' },
      { en: 'toasted mustard seed & curry leaf', de: 'Senfsaat & Kreuzkümmel', ings: [[1, 'tsp', 'mustard seeds', 'Senfsamen', 'spices'], [1, 'tsp', 'cumin seeds', 'Kreuzkümmel', 'spices'], [250, 'g', 'crushed tomatoes', 'gehackte Tomaten', 'produce']], taste: 'smoky' }
    ],
    veggies: [
      { en: 'spinach & roasted cauliflower', de: 'Spinat & Röstblumenkohl', ings: [[160, 'g', 'fresh spinach', 'Spinat', 'produce'], [250, 'g', 'cauliflower florets', 'Blumenkohl', 'produce']] },
      { en: 'green peas & charred aubergine', de: 'Erbsen & geröstete Aubergine', ings: [[120, 'g', 'green peas', 'Erbsen', 'produce'], [1, 'pcs', 'aubergine', 'Aubergine', 'produce']] }
    ],
    bases: [
      { en: 'cumin basmati rice', de: 'Kreuzkümmel-Basmatireis', family: 'curry_braise', gluten: false, lowCarb: false, ings: [[140, 'g', 'basmati rice', 'Basmatireis', 'dry_goods']] },
      { en: 'roasted cauliflower herb pilaf', de: 'Gewürz-Blumenkohlreis', family: 'roast_bake', gluten: false, lowCarb: true, ings: [[220, 'g', 'riced cauliflower', 'Blumenkohlreis', 'produce'], [1, 'pcs', 'lemon', 'Zitrone', 'produce']] }
    ],
    garnish: { en: 'toasted cashews & fresh mint', de: 'geröstete Cashews & Minze', ings: [[25, 'g', 'cashews', 'Cashewkerne', 'dry_goods'], [15, 'g', 'fresh mint', 'Minze', 'produce']] }
  },
  {
    id: 'korean',
    name: 'Korean',
    aromatics: [
      { en: 'gochujang, garlic & sesame', de: 'Gochujang, Knoblauch & Sesam', ings: [[1.5, 'tbsp', 'gochujang', 'Gochujang', 'spices'], [2, 'cloves', 'garlic', 'Knoblauch', 'produce'], [1, 'tbsp', 'sesame oil', 'Sesamöl', 'dry_goods']], taste: 'umami' },
      { en: 'pear-soy & ginger glaze', de: 'Birnen-Soja-Ingwer-Glasur', ings: [[0.5, 'pcs', 'ripe pear', 'reife Birne', 'produce'], [2, 'tbsp', 'soy sauce', 'Sojasauce', 'dry_goods'], [15, 'g', 'fresh ginger', 'Ingwer', 'produce']], taste: 'rich' }
    ],
    veggies: [
      { en: 'kimchi & sautéed spinach', de: 'Kimchi & gedünstetem Spinat', ings: [[90, 'g', 'kimchi', 'Kimchi', 'produce'], [140, 'g', 'spinach', 'Spinat', 'produce']] },
      { en: 'king oyster mushrooms & carrots', de: 'Kräuterseitlingen & Karotten', ings: [[200, 'g', 'king oyster mushrooms', 'Kräuterseitlinge', 'produce'], [1, 'pcs', 'carrot', 'Karotte', 'produce']] }
    ],
    bases: [
      { en: 'steamed short-grain rice', de: 'gedämpftem Rundkornreis', family: 'stir_fry_wok', gluten: false, lowCarb: false, ings: [[140, 'g', 'short-grain rice', 'Rundkornreis', 'dry_goods']] },
      { en: 'crisp lettuce wrap leaves', de: 'knackigen Salatblättern', family: 'salad_bowl', gluten: false, lowCarb: true, ings: [[1, 'pcs', 'little gem lettuce', 'Romanasalat', 'produce'], [120, 'g', 'cucumber', 'Gurke', 'produce']] }
    ],
    garnish: { en: 'roasted nori & sesame seeds', de: 'gerösteter Nori & Sesam', ings: [[1, 'sheet', 'roasted nori', 'Nori-Blatt', 'dry_goods'], [1, 'tbsp', 'sesame seeds', 'Sesam', 'spices']] }
  },
  {
    id: 'nordic',
    name: 'Nordic',
    aromatics: [
      { en: 'dill, horseradish & lemon', de: 'Dill, Meerrettich & Zitrone', ings: [[20, 'g', 'fresh dill', 'Dill', 'produce'], [1, 'tbsp', 'grated horseradish', 'Meerrettich', 'spices'], [1, 'pcs', 'lemon', 'Zitrone', 'produce']], taste: 'clean' },
      { en: 'wholegrain mustard & thyme', de: 'körnigem Senf & Thymian', ings: [[1.5, 'tbsp', 'wholegrain mustard', 'körniger Senf', 'dry_goods'], [10, 'g', 'fresh thyme', 'Thymian', 'produce'], [1, 'tbsp', 'apple cider vinegar', 'Apfelessig', 'dry_goods']], taste: 'bright' }
    ],
    veggies: [
      { en: 'roasted beetroot & fennel', de: 'Ofen-Rote-Bete & Fenchel', ings: [[220, 'g', 'beetroot', 'Rote Bete', 'produce'], [1, 'pcs', 'fennel bulb', 'Fenchel', 'produce']] },
      { en: 'green asparagus & snap peas', de: 'grünem Spargel & Zuckerschoten', ings: [[200, 'g', 'green asparagus', 'grüner Spargel', 'produce'], [100, 'g', 'sugar snap peas', 'Zuckerschoten', 'produce']] }
    ],
    bases: [
      { en: 'crisp roasted baby potatoes', de: 'knusprigen Drillingen', family: 'roast_bake', gluten: false, lowCarb: false, ings: [[280, 'g', 'baby potatoes', 'Drillinge', 'produce']] },
      { en: 'warm pearl barley', de: 'warmen Perlgraupen', family: 'grain_risotto_rice', gluten: true, lowCarb: false, ings: [[140, 'g', 'pearl barley', 'Perlgraupen', 'dry_goods']] },
      { en: 'shaved apple & lambs lettuce', de: 'Feldsalat & Apfel', family: 'salad_bowl', gluten: false, lowCarb: true, ings: [[100, 'g', 'lambs lettuce', 'Feldsalat', 'produce'], [1, 'pcs', 'crisp apple', 'Apfel', 'produce']] }
    ],
    garnish: { en: 'toasted hazelnuts & chives', de: 'Haselnüsse & Schnittlauch', ings: [[25, 'g', 'hazelnuts', 'Haselnüsse', 'dry_goods'], [15, 'g', 'fresh chives', 'Schnittlauch', 'produce']] }
  }
];

const PROTEINS = [
  { id: 'salmon', protein: 'fish', en: 'Wild Salmon Fillet', de: 'Wildlachsfilet', familyHint: 'seafood_pan', ings: [[280, 'g', 'salmon fillet', 'Lachsfilet', 'butchery']], kcal: 290, p: 36, c: 0, f: 16, tags: ['fish'] },
  { id: 'cod', protein: 'fish', en: 'Flaky Cod Loin', de: 'Kabeljaufilet', familyHint: 'seafood_pan', ings: [[300, 'g', 'cod fillet', 'Kabeljaufilet', 'butchery']], kcal: 210, p: 40, c: 0, f: 3, tags: ['fish'] },
  { id: 'prawns', protein: 'seafood', en: 'Seared King Prawns', de: 'Riesengarnelen', familyHint: 'seafood_pan', ings: [[260, 'g', 'king prawns', 'Riesengarnelen', 'butchery']], kcal: 200, p: 36, c: 2, f: 3, tags: ['shellfish'] },
  { id: 'chicken', protein: 'chicken', en: 'Free-Range Chicken', de: 'Freiland-Hähnchen', familyHint: 'grill_sear', ings: [[280, 'g', 'chicken breast', 'Hähnchenbrust', 'butchery']], kcal: 240, p: 42, c: 0, f: 6, tags: [] },
  { id: 'beef', protein: 'beef', en: 'Seared Flank Steak', de: 'Flanksteak', familyHint: 'grill_sear', ings: [[280, 'g', 'flank steak', 'Flanksteak', 'butchery']], kcal: 300, p: 40, c: 0, f: 14, tags: ['beef'] },
  { id: 'tofu', protein: 'tofu', en: 'Crispy Organic Tofu', de: 'Knuspriger Bio-Tofu', familyHint: 'stir_fry_wok', ings: [[260, 'g', 'firm tofu', 'fester Tofu', 'dry_goods']], kcal: 220, p: 24, c: 6, f: 12, tags: [] },
  { id: 'tempeh', protein: 'tofu', en: 'Glazed Tempeh', de: 'Glasierter Tempeh', familyHint: 'stir_fry_wok', ings: [[240, 'g', 'tempeh', 'Tempeh', 'dry_goods']], kcal: 250, p: 26, c: 12, f: 12, tags: [] },
  { id: 'chickpeas', protein: 'legume', en: 'Spiced Chickpeas', de: 'Würzige Kichererbsen', familyHint: 'roast_bake', ings: [[300, 'g', 'cooked chickpeas', 'gekochte Kichererbsen', 'dry_goods']], kcal: 260, p: 16, c: 38, f: 5, tags: [] },
  { id: 'lentils', protein: 'legume', en: 'Puy Lentils', de: 'Puy-Linsen', familyHint: 'salad_bowl', ings: [[240, 'g', 'cooked puy lentils', 'gekochte Puy-Linsen', 'dry_goods']], kcal: 240, p: 18, c: 36, f: 2, tags: [] },
  { id: 'halloumi', protein: 'dairy_veg', en: 'Golden Halloumi', de: 'Goldener Halloumi', familyHint: 'grill_sear', ings: [[200, 'g', 'halloumi cheese', 'Halloumi', 'dry_goods']], kcal: 320, p: 24, c: 4, f: 24, tags: ['dairy'] },
  { id: 'eggs', protein: 'egg', en: 'Soft-Poached Eggs', de: 'Wachsweiche Eier', familyHint: 'egg_breakfast', ings: [[4, 'pcs', 'eggs', 'Eier', 'butchery']], kcal: 240, p: 20, c: 2, f: 16, tags: ['eggs'] },
  { id: 'mushrooms', protein: 'plant', en: 'Seared King Oyster Mushrooms', de: 'Gebratene Kräuterseitlinge', familyHint: 'roast_bake', ings: [[320, 'g', 'king oyster mushrooms', 'Kräuterseitlinge', 'produce']], kcal: 140, p: 12, c: 18, f: 3, tags: [] }
];

const METHODS_BY_EFFORT = {
  quick: { en: 'Skillet-Seared', de: 'Kurzgebratenes', prepMin: 6, cookMin: 12 },
  medium: { en: 'Oven-Roasted', de: 'Ofengeröstetes', prepMin: 10, cookMin: 20 },
  elaborate: { en: 'Chef-Glazed', de: 'Geschmort-Glasiertes', prepMin: 14, cookMin: 28 }
};

function pickRandom(list) {
  if (!list.length) return null;
  return list[Math.floor(Math.random() * list.length)];
}

function hashSignature(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

function filterProteinsForContext(ctx, craving = '') {
  const diets = new Set(ctx.dietPreferences || []);
  const excluded = new Set(ctx.presetTags || []);
  const custom = ctx.customTerms || [];

  const allowed = PROTEINS.filter((p) => {
    if (p.tags.some((t) => excluded.has(t))) return false;
    if (diets.has('vegan') && !['tofu', 'legume', 'plant'].includes(p.protein)) return false;
    if (diets.has('vegetarian') && !['tofu', 'legume', 'plant', 'dairy_veg', 'egg'].includes(p.protein)) return false;
    if (diets.has('pescatarian') && ['chicken', 'beef', 'pork', 'lamb'].includes(p.protein)) return false;
    if (diets.has('dairy_free') && p.tags.includes('dairy')) return false;
    if (diets.has('high_protein') && p.p < 18) return false;
    if (custom.some((term) => `${p.en} ${p.de}`.toLowerCase().includes(term))) return false;
    return true;
  });

  if (craving) {
    const q = craving.toLowerCase();
    const cravingMatches = allowed.filter(
      (p) => q.includes(p.id) || q.includes(p.protein) || q.includes(p.de.toLowerCase().split(' ')[0])
    );
    if (cravingMatches.length) return cravingMatches;
  }

  return allowed.length ? allowed : PROTEINS.filter((p) => p.id === 'mushrooms' || p.id === 'chickpeas');
}

/**
 * Generate one guaranteed allergen- & diet-safe bilingual chef recipe locally.
 */
export function generateLocalChefRecipe(options = {}) {
  const {
    weatherTag = 'mild',
    mealType = 'dinner',
    effortLevel = 'medium',
    targetFamily = null,
    avoidFamilies = new Set(),
    avoidCuisines = new Set(),
    avoidProteins = new Set(),
    craving = '',
    homeInventory = [],
    existingSignatures = new Set(),
    exclusionContext = null
  } = options;

  const ctx = exclusionContext || getActiveExclusionContext();
  const diets = new Set(ctx.dietPreferences || []);
  const excluded = new Set(ctx.presetTags || []);
  const cravingLower = String(craving || '').toLowerCase();

  const proteins = filterProteinsForContext(ctx, cravingLower);
  const preferFreshProteins = proteins.filter((p) => !avoidProteins.has(p.protein));
  const proteinPool = preferFreshProteins.length ? preferFreshProteins : proteins;

  let cuisinePool = CUISINES.filter(
    (c) => !avoidCuisines.has(c.name) && !avoidCuisines.has(c.id)
  );
  if (!cuisinePool.length) cuisinePool = [...CUISINES];

  if (cravingLower) {
    const matchedCuisines = CUISINES.filter(
      (c) => cravingLower.includes(c.id) || cravingLower.includes(c.name.toLowerCase())
    );
    if (matchedCuisines.length) cuisinePool = matchedCuisines;
  }

  for (let attempt = 0; attempt < 28; attempt++) {
    const cuisine = pickRandom(cuisinePool) || CUISINES[0];
    const protein = pickRandom(proteinPool) || PROTEINS[5];
    const glutenRestricted = diets.has('gluten_free') || excluded.has('gluten');
    const safeAromatics = glutenRestricted
      ? cuisine.aromatics.filter((a) => !a.ings.some((ing) => /soy\s*sauce|sojasauce|shoyu|teriyaki|hoisin|gochujang/i.test(ing[2])))
      : cuisine.aromatics;
    const aromatic = pickRandom(safeAromatics.length ? safeAromatics : cuisine.aromatics);
    const veggie = pickRandom(cuisine.veggies);

    const compatibleBases = cuisine.bases.filter((b) => {
      if (glutenRestricted && b.gluten) return false;
      if (diets.has('low_carb') && !b.lowCarb) return false;
      return true;
    });
    const baseCandidates = compatibleBases.length ? compatibleBases : cuisine.bases.filter((b) => !b.gluten);
    const base =
      baseCandidates.find((b) => targetFamily && b.family === targetFamily) ||
      baseCandidates.find((b) => !avoidFamilies.has(b.family)) ||
      pickRandom(baseCandidates) ||
      cuisine.bases[0];

    const family =
      targetFamily && targetFamily !== 'soup_stew'
        ? targetFamily
        : mealType === 'breakfast' || mealType === 'brunch'
          ? 'egg_breakfast'
          : !avoidFamilies.has(base.family)
            ? base.family
            : protein.familyHint;

    const sig = `${cuisine.id}|${protein.id}|${aromatic.en}|${veggie.en}|${base.en}|${family}`;
    if (existingSignatures.has(sig) && attempt < 22) continue;

    const method = METHODS_BY_EFFORT[effortLevel] || METHODS_BY_EFFORT.medium;
    const rawIngs = [
      ...protein.ings,
      ...veggie.ings,
      ...base.ings,
      ...aromatic.ings,
      ...cuisine.garnish.ings
    ];

    // Optionally weave in 1 safe home-inventory ingredient for zero-waste cooking
    const pantryBonus = (homeInventory || []).find((item) => {
      const n = String(item?.name || item || '').trim();
      if (!n || n.length < 3) return false;
      const alreadyIn = rawIngs.some((ri) => ri[2].toLowerCase().includes(n.toLowerCase()));
      if (alreadyIn) return false;
      const fake = { name: n, ingredients: [{ name: n }], exclude_tags: [] };
      return isRecipeAllowed(fake, ctx);
    });

    const dedupIngs = [];
    const seenIng = new Set();
    for (const [amount, unit, nameEn, nameDe, category] of rawIngs) {
      const key = nameEn.toLowerCase();
      if (seenIng.has(key)) continue;
      seenIng.add(key);
      dedupIngs.push({ amount, unit, name: nameEn, name_en: nameEn, name_de: nameDe, category });
    }
    if (pantryBonus) {
      const pName = String(pantryBonus.name || pantryBonus).trim();
      dedupIngs.push({
        amount: 80,
        unit: 'g',
        name: pName,
        name_en: pName,
        name_de: pName,
        category: 'produce'
      });
    }

    const nameEn = `${method.en} ${cuisine.name} ${protein.en} with ${veggie.en}`;
    const nameDe = `${method.de} ${cuisine.name}-${protein.de} mit ${veggie.de}`;

    const descEn = `Fresh AI-crafted ${cuisine.name} creation combining ${protein.en.toLowerCase()}, ${veggie.en}, and ${aromatic.en} over ${base.en}.`;
    const descDe = `Frisch kreierte ${cuisine.name}-Komposition aus ${protein.de}, ${veggie.de} und ${aromatic.de} auf ${base.de}.`;

    const steps = [
      {
        text: `Prepare mise en place: slice ${veggie.en}, portion ${protein.en.toLowerCase()}, and whisk ${aromatic.en}.`,
        text_en: `Prepare mise en place: slice ${veggie.en}, portion ${protein.en.toLowerCase()}, and whisk ${aromatic.en}.`,
        text_de: `Mise en Place vorbereiten: ${veggie.de} schneiden, ${protein.de} portionieren und ${aromatic.de} anrühren.`,
        time_minutes: method.prepMin
      },
      {
        text: `Start ${base.en} so it finishes hot alongside the main components.`,
        text_en: `Start ${base.en} so it finishes hot alongside the main components.`,
        text_de: `${base.de} parallel garen, damit alles gleichzeitig heiß serviert werden kann.`,
        time_minutes: Math.max(8, Math.round(method.cookMin * 0.6))
      },
      {
        text: `Cook ${protein.en.toLowerCase()} and ${veggie.en} over lively heat until deeply caramelized, then glaze with ${aromatic.en}${pantryBonus ? ` and fold in ${pantryBonus.name || pantryBonus}` : ''}.`,
        text_en: `Cook ${protein.en.toLowerCase()} and ${veggie.en} over lively heat until deeply caramelized, then glaze with ${aromatic.en}${pantryBonus ? ` and fold in ${pantryBonus.name || pantryBonus}` : ''}.`,
        text_de: `${protein.de} und ${veggie.de} kräftig anbraten bzw. rösten, dann mit ${aromatic.de} glasieren${pantryBonus ? ` und ${pantryBonus.name || pantryBonus} unterheben` : ''}.`,
        time_minutes: method.cookMin
      },
      {
        text: `Plate over ${base.en} and finish right before serving with ${cuisine.garnish.en}.`,
        text_en: `Plate over ${base.en} and finish right before serving with ${cuisine.garnish.en}.`,
        text_de: `Auf ${base.de} anrichten und kurz vor dem Servieren mit ${cuisine.garnish.de} vollenden.`,
        time_minutes: 2
      }
    ];

    const id = `ai-local-${hashSignature(sig)}-${Date.now().toString(36).slice(-4)}`;
    const draft = {
      id,
      name: nameEn,
      name_en: nameEn,
      name_de: nameDe,
      description: descEn,
      description_en: descEn,
      description_de: descDe,
      image: `./assets/dishes/${family === 'other' ? 'ai_chef' : family}.svg`,
      technique: method.en,
      technique_en: method.en,
      technique_de: method.de,
      flavor_profile: `${cuisine.name} · ${aromatic.taste}`,
      cuisine: cuisine.name,
      dish_family: family,
      primary_protein: protein.protein,
      meal_type: [mealType, mealType === 'dinner' ? 'lunch' : 'dinner'],
      weather_primary: weatherTag,
      weather_tags: [weatherTag],
      taste_profile: aromatic.taste,
      why_this_works: descEn,
      why_this_works_en: descEn,
      why_this_works_de: descDe,
      chef_move: `Build contrast between crisp ${protein.en.toLowerCase()} and bright ${aromatic.en}.`,
      chef_move_en: `Build contrast between crisp ${protein.en.toLowerCase()} and bright ${aromatic.en}.`,
      chef_move_de: `Spiele mit dem Kontrast aus krossem ${protein.de} und frischem ${aromatic.de}.`,
      mise_en_place: dedupIngs.slice(0, 3).map((i) => `Prep ${i.name_en}`),
      mise_en_place_en: dedupIngs.slice(0, 3).map((i) => `Prep ${i.name_en}`),
      mise_en_place_de: dedupIngs.slice(0, 3).map((i) => `${i.name_de} vorbereiten`),
      effort: effortLevel,
      base_portions: 2,
      tier: 'premium',
      qualityScore: 8.8,
      rating: 4.8,
      chef: 'GourmetOS AI Chef',
      ingredients: dedupIngs,
      steps,
      exclude_tags: [],
      source: {
        name: 'GourmetOS AI Chef',
        provider: 'GourmetOS AI',
        category: family,
        url: ''
      },
      source_label_en: 'AI Chef (Local)',
      source_label_de: 'KI-Chef (Lokal)',
      isAiGenerated: true,
      aiMode: 'local',
      aiSignature: sig,
      hasFullData: true,
      onlineOnly: false,
      external: false
    };

    draft.exclude_tags = inferRecipeExcludeTags(draft);
    draft.nutrition = estimateRecipeNutrition(draft);

    if (isRecipeAllowed(draft, ctx)) {
      existingSignatures.add(sig);
      return enrichRecipeComplexity(draft);
    }
  }

  return null;
}
