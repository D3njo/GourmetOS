/**
 * Original GourmetOS Chef Collection — Part 1:
 * 26 Breakfast & Brunch + 28 Lunch, Bowls, Salads & Wraps (54 recipes, EN + DE)
 * Compact structured format expanded by scripts/build-original-recipes.cjs.
 */

module.exports = [
  // ======================== BREAKFAST & BRUNCH (26) ========================
  {
    id: 'orig-smoky-shakshuka',
    en: 'Smoky Harissa Shakshuka',
    de: 'Rauchige Harissa-Shakshuka',
    descEn: 'Eggs poached in spiced roasted-pepper tomato sauce with herbs and feta.',
    descDe: 'Eier pochiert in würziger Paprika-Tomatensauce mit Kräutern und Feta.',
    cuisine: 'Levantine',
    family: 'egg_breakfast',
    protein: 'egg',
    meals: ['breakfast', 'brunch', 'lunch'],
    weather: 'mild',
    effort: 'quick',
    taste: 'smoky',
    techEn: 'Skillet Poach',
    techDe: 'Pfannen-Pochieren',
    kcal: 420, p: 22, c: 28, f: 24,
    ings: [
      [4, 'pcs', 'eggs', 'Eier', 'butchery'],
      [400, 'g', 'crushed tomatoes', 'gehackte Tomaten', 'produce'],
      [1, 'pcs', 'red bell pepper', 'rote Paprika', 'produce'],
      [1, 'pcs', 'red onion', 'rote Zwiebel', 'produce'],
      [1, 'tbsp', 'harissa paste', 'Harissa-Paste', 'spices'],
      [60, 'g', 'feta cheese', 'Feta', 'dry_goods'],
      [15, 'g', 'fresh parsley', 'frische Petersilie', 'produce']
    ],
    steps: [
      [6, 'Sauté sliced onion and bell pepper in olive oil until softened.', 'Zwiebel und Paprika in Olivenöl weich dünsten.'],
      [10, 'Stir in harissa and crushed tomatoes; simmer until thickened.', 'Harissa und Tomaten einrühren und sämig einkochen.'],
      [6, 'Make wells, crack in eggs, cover until whites set, finish with feta and parsley.', 'Mulden formen, Eier hineingleiten lassen, abgedeckt stocken lassen und mit Feta sowie Petersilie servieren.']
    ]
  },
  {
    id: 'orig-turkish-cilbir',
    en: 'Turkish Çılbır with Chili Brown Butter',
    de: 'Türkisches Çılbır mit Chili-Nussbutter',
    cuisine: 'Turkish',
    family: 'egg_breakfast',
    protein: 'egg',
    meals: ['breakfast', 'brunch'],
    weather: 'mild',
    effort: 'quick',
    taste: 'rich',
    techEn: 'Poach & Infuse',
    techDe: 'Pochieren & Aromatisieren',
    kcal: 450, p: 24, c: 24, f: 28,
    ings: [
      [4, 'pcs', 'eggs', 'Eier', 'butchery'],
      [250, 'g', 'greek yogurt', 'griechischer Joghurt', 'dry_goods'],
      [1, 'clove', 'garlic', 'Knoblauch', 'produce'],
      [25, 'g', 'butter', 'Butter', 'dry_goods'],
      [1, 'tsp', 'aleppo pepper', 'Aleppo-Chiliflocken', 'spices'],
      [2, 'slices', 'sourdough bread', 'Sauerteigbrot', 'dry_goods'],
      [10, 'g', 'fresh dill', 'frischer Dill', 'produce']
    ],
    steps: [
      [4, 'Whisk room-temperature yogurt with grated garlic and sea salt.', 'Joghurt mit geriebenem Knoblauch und Meersalz glatt rühren.'],
      [4, 'Poach eggs in gently simmering water with a splash of vinegar for 3 minutes.', 'Eier in leicht siedendem Essigwasser 3 Minuten pochieren.'],
      [3, 'Brown butter with Aleppo pepper, spoon over yogurt and eggs, top with dill and toast.', 'Butter mit Chili aufschäumen, über Joghurt und Eier träufeln und mit Dill und Brot servieren.']
    ]
  },
  {
    id: 'orig-miso-avocado-sourdough',
    en: 'Miso-Sesame Avocado Sourdough & Soft Eggs',
    de: 'Miso-Sesam-Avocadobrot mit weichen Eiern',
    cuisine: 'Japanese',
    family: 'egg_breakfast',
    protein: 'egg',
    meals: ['breakfast', 'brunch'],
    weather: 'hot',
    effort: 'quick',
    taste: 'umami',
    techEn: 'Toast & Layer',
    techDe: 'Rösten & Schichten',
    kcal: 470, p: 19, c: 38, f: 27,
    ings: [
      [2, 'slices', 'whole-grain sourdough bread', 'Vollkorn-Sauerteigbrot', 'dry_goods'],
      [1, 'pcs', 'ripe avocado', 'reife Avocado', 'produce'],
      [2, 'pcs', 'eggs', 'Eier', 'butchery'],
      [1, 'tsp', 'white miso paste', 'helle Misopaste', 'dry_goods'],
      [1, 'tbsp', 'toasted sesame seeds', 'gerösteter Sesam', 'spices'],
      [0.5, 'pcs', 'lime', 'Limette', 'produce'],
      [20, 'g', 'radishes', 'Radieschen', 'produce']
    ],
    steps: [
      [7, 'Boil eggs for 6.5 minutes for jammy yolks, then chill in cold water.', 'Eier 6,5 Minuten wachsweich kochen und kalt abschrecken.'],
      [4, 'Mash avocado with miso paste and lime juice; toast sourdough until golden.', 'Avocado mit Miso und Limettensaft zerdrücken; Brot goldbraun rösten.'],
      [2, 'Spread avocado on toast, halve eggs on top, finish with sliced radish and sesame.', 'Avocado aufstreichen, halbierte Eier auflegen und mit Radieschen und Sesam bestreuen.']
    ]
  },
  {
    id: 'orig-savory-mushroom-oats',
    en: 'Savory Porcini & Spinach Oatmeal Bowl',
    de: 'Herzhafter Steinpilz-Spinat-Haferbrei',
    cuisine: 'Nordic',
    family: 'egg_breakfast',
    protein: 'plant',
    meals: ['breakfast', 'brunch', 'lunch'],
    weather: 'cold',
    effort: 'quick',
    taste: 'umami',
    techEn: 'Simmer & Sear',
    techDe: 'Köcheln & Anbraten',
    kcal: 410, p: 16, c: 54, f: 14,
    ings: [
      [100, 'g', 'rolled oats', 'Haferflocken', 'dry_goods'],
      [200, 'g', 'cremini mushrooms', 'braune Champignons', 'produce'],
      [80, 'g', 'baby spinach', 'Babyspinat', 'produce'],
      [400, 'ml', 'vegetable broth', 'Gemüsebrühe', 'dry_goods'],
      [1, 'tbsp', 'soy sauce', 'Sojasauce', 'dry_goods'],
      [20, 'g', 'pumpkin seeds', 'Kürbiskerne', 'dry_goods'],
      [1, 'clove', 'garlic', 'Knoblauch', 'produce']
    ],
    steps: [
      [8, 'Simmer rolled oats in vegetable broth until creamy and tender.', 'Haferflocken in Gemüsebrühe cremig einkochen.'],
      [6, 'Sear sliced mushrooms with garlic and soy sauce until deeply browned; wilt spinach.', 'Pilze mit Knoblauch und Sojasauce kräftig anbraten und Spinat kurz zusammenfallen lassen.'],
      [2, 'Spoon mushrooms and spinach over oats and scatter toasted pumpkin seeds.', 'Pilze und Spinat auf dem Haferbrei anrichten und mit Kürbiskernen toppen.']
    ]
  },
  {
    id: 'orig-buckwheat-galette-spinach',
    en: 'Breton Buckwheat Galette with Spinach & Gruyère',
    de: 'Bretonische Buchweizen-Galette mit Spinat & Gruyère',
    cuisine: 'French',
    family: 'egg_breakfast',
    protein: 'egg',
    meals: ['breakfast', 'brunch', 'lunch'],
    weather: 'mild',
    effort: 'medium',
    taste: 'rich',
    techEn: 'Crepe & Fold',
    techDe: 'Crêpe-Pfanne & Falten',
    kcal: 510, p: 24, c: 44, f: 26,
    ings: [
      [120, 'g', 'buckwheat flour', 'Buchweizenmehl', 'dry_goods'],
      [2, 'pcs', 'eggs', 'Eier', 'butchery'],
      [120, 'g', 'fresh spinach', 'frischer Spinat', 'produce'],
      [70, 'g', 'gruyere cheese', 'Gruyère', 'dry_goods'],
      [15, 'g', 'butter', 'Butter', 'dry_goods'],
      [250, 'ml', 'water', 'Wasser', 'dry_goods']
    ],
    steps: [
      [5, 'Whisk buckwheat flour, water, and a pinch of salt into a thin batter.', 'Buchweizenmehl, Wasser und Salz zu einem dünnen Teig verrühren.'],
      [6, 'Cook thin crisp galettes in a lightly buttered pan.', 'Dünne knusprige Galettes in etwas Butter ausbacken.'],
      [5, 'Top with wilted spinach, grated Gruyère, and crack an egg in the center; fold edges and cook until set.', 'Mit Spinat, Gruyère und Ei belegen, Ränder einschlagen und stocken lassen.']
    ]
  },
  {
    id: 'orig-ricotta-lemon-pancakes',
    en: 'Lemon Ricotta Pancakes with Berry Compote',
    de: 'Zitronen-Ricotta-Pancakes mit Beerenkompott',
    cuisine: 'Italian',
    family: 'egg_breakfast',
    protein: 'dairy_veg',
    meals: ['breakfast', 'brunch'],
    weather: 'mild',
    effort: 'quick',
    taste: 'bright',
    techEn: 'Griddle & Compote',
    techDe: 'Pfanne & Kompott',
    kcal: 490, p: 20, c: 58, f: 19,
    ings: [
      [180, 'g', 'ricotta cheese', 'Ricotta', 'dry_goods'],
      [100, 'g', 'whole-wheat flour', 'Vollkornmehl', 'dry_goods'],
      [2, 'pcs', 'eggs', 'Eier', 'butchery'],
      [1, 'pcs', 'organic lemon', 'Bio-Zitrone', 'produce'],
      [180, 'g', 'mixed berries', 'gemischte Beeren', 'produce'],
      [1, 'tbsp', 'maple syrup', 'Ahornsirup', 'dry_goods']
    ],
    steps: [
      [5, 'Warm berries with maple syrup and a squeeze of lemon juice into a quick compote.', 'Beeren mit Ahornsirup und Zitronensaft kurz zu Kompott einkochen.'],
      [5, 'Whisk ricotta, eggs, lemon zest, and flour until just combined.', 'Ricotta, Eier, Zitronenabrieb und Mehl locker verrühren.'],
      [8, 'Cook fluffy pancakes 2–3 minutes per side and serve with warm berry compote.', 'Pancakes je Seite 2–3 Minuten goldbraun backen und mit Kompott servieren.']
    ]
  },
  {
    id: 'orig-ginger-chicken-congee',
    en: 'Ginger Scallion Rice Congee with Crispy Shallots',
    de: 'Ingwer-Frühlingszwiebel-Congee mit knusprigen Schalotten',
    cuisine: 'Chinese',
    family: 'grain_risotto_rice',
    protein: 'chicken',
    meals: ['breakfast', 'brunch', 'lunch'],
    weather: 'cold',
    effort: 'medium',
    taste: 'comforting',
    techEn: 'Slow Simmer',
    techDe: 'Sanftes Köcheln',
    kcal: 430, p: 28, c: 52, f: 11,
    ings: [
      [120, 'g', 'jasmine rice', 'Jasminreis', 'dry_goods'],
      [200, 'g', 'chicken breast', 'Hähnchenbrust', 'butchery'],
      [25, 'g', 'fresh ginger', 'frischer Ingwer', 'produce'],
      [3, 'pcs', 'scallions', 'Frühlingszwiebeln', 'produce'],
      [2, 'pcs', 'shallots', 'Schalotten', 'produce'],
      [1, 'tbsp', 'sesame oil', 'Sesamöl', 'dry_goods'],
      [800, 'ml', 'chicken stock', 'Hühnerbrühe', 'dry_goods']
    ],
    steps: [
      [25, 'Simmer rinsed rice with sliced ginger and stock until velvety and broken down.', 'Reis mit Ingwer und Brühe sämig weich köcheln.'],
      [10, 'Poach chicken in the simmering congee, then shred finely and fold back in.', 'Hähnchen im Congee gar ziehen lassen, zerzupfen und unterheben.'],
      [5, 'Crisp sliced shallots in oil; finish bowls with shallots, scallions, and sesame oil.', 'Schalotten knusprig braten und mit Frühlingszwiebeln und Sesamöl anrichten.']
    ]
  },
  {
    id: 'orig-smoked-salmon-rosti',
    en: 'Crispy Potato Rösti with Smoked Salmon & Horseradish',
    de: 'Knusprige Kartoffelrösti mit Räucherlachs & Meerrettich',
    cuisine: 'Swiss',
    family: 'seafood_pan',
    protein: 'fish',
    meals: ['breakfast', 'brunch', 'lunch'],
    weather: 'cold',
    effort: 'medium',
    taste: 'fresh',
    techEn: 'Crisp Pan-Fry',
    techDe: 'Knusprig Braten',
    kcal: 510, p: 28, c: 44, f: 24,
    ings: [
      [400, 'g', 'waxy potatoes', 'festkochende Kartoffeln', 'produce'],
      [160, 'g', 'smoked salmon', 'Räucherlachs', 'butchery'],
      [80, 'g', 'creme fraiche', 'Crème fraîche', 'dry_goods'],
      [1, 'tbsp', 'grated horseradish', 'geriebener Meerrettich', 'spices'],
      [15, 'g', 'fresh chives', 'Schnittlauch', 'produce'],
      [1, 'tbsp', 'capers', 'Kapern', 'dry_goods']
    ],
    steps: [
      [6, 'Coarsely grate potatoes and squeeze out excess moisture in a clean towel.', 'Kartoffeln grob reiben und im Küchentuch gut ausdrücken.'],
      [12, 'Pan-fry thin rösti cakes in oil until deeply golden and crisp on both sides.', 'Dünne Rösti beidseitig goldbraun und knusprig ausbacken.'],
      [2, 'Top with horseradish crème fraîche, folded smoked salmon, capers, and chives.', 'Mit Meerrettich-Crème-fraîche, Räucherlachs, Kapern und Schnittlauch anrichten.']
    ]
  },
  {
    id: 'orig-black-bean-huevos-rancheros',
    en: 'Huevos Rancheros with Charred Salsa & Black Beans',
    de: 'Huevos Rancheros mit gerösteter Salsa & schwarzen Bohnen',
    cuisine: 'Mexican',
    family: 'flatbread_wrap_taco',
    protein: 'egg',
    meals: ['breakfast', 'brunch', 'lunch'],
    weather: 'hot',
    effort: 'quick',
    taste: 'bright',
    techEn: 'Char & Assemble',
    techDe: 'Rösten & Schichten',
    kcal: 520, p: 25, c: 54, f: 22,
    ings: [
      [4, 'pcs', 'corn tortillas', 'Maistortillas', 'dry_goods'],
      [4, 'pcs', 'eggs', 'Eier', 'butchery'],
      [240, 'g', 'black beans', 'schwarze Bohnen', 'dry_goods'],
      [250, 'g', 'plum tomatoes', 'Strauchtomaten', 'produce'],
      [1, 'pcs', 'avocado', 'Avocado', 'produce'],
      [1, 'pcs', 'lime', 'Limette', 'produce'],
      [1, 'tsp', 'ground cumin', 'Kreuzkümmel', 'spices']
    ],
    steps: [
      [6, 'Char tomatoes in a dry skillet, mash with lime juice and salt into a bright salsa.', 'Tomaten trocken anrösten und mit Limettensaft und Salz zur Salsa zerdrücken.'],
      [5, 'Warm black beans with cumin; lightly toast corn tortillas.', 'Schwarze Bohnen mit Kreuzkümmel erwärmen und Tortillas kurz rösten.'],
      [4, 'Fry eggs sunny-side up and layer tortillas, beans, eggs, salsa, and sliced avocado.', 'Spiegeleier braten und mit Bohnen, Salsa und Avocado auf den Tortillas anrichten.']
    ]
  },
  {
    id: 'orig-tofu-turmeric-scramble',
    en: 'Spiced Turmeric Tofu Scramble & Roasted Tomatoes',
    de: 'Würziges Kurkuma-Tofu-Rührei mit Ofentomaten',
    cuisine: 'Modern Plant',
    family: 'egg_breakfast',
    protein: 'tofu',
    meals: ['breakfast', 'brunch'],
    weather: 'mild',
    effort: 'quick',
    taste: 'umami',
    techEn: 'Pan Scramble',
    techDe: 'Pfannen-Rühren',
    kcal: 390, p: 24, c: 32, f: 18,
    ings: [
      [250, 'g', 'firm tofu', 'fester Tofu', 'dry_goods'],
      [200, 'g', 'cherry tomatoes', 'Kirschtomaten', 'produce'],
      [80, 'g', 'baby kale', 'junger Grünkohl', 'produce'],
      [1, 'tsp', 'turmeric', 'Kurkuma', 'spices'],
      [2, 'tbsp', 'nutritional yeast', 'Hefeflocken', 'spices'],
      [2, 'slices', 'rye bread', 'Roggenbrot', 'dry_goods'],
      [1, 'clove', 'garlic', 'Knoblauch', 'produce']
    ],
    steps: [
      [5, 'Blister cherry tomatoes in olive oil until juicy; set aside.', 'Kirschtomaten in Olivenöl kurz schmoren und beiseitestellen.'],
      [7, 'Crumble tofu into the pan with garlic, turmeric, and nutritional yeast; cook until golden.', 'Tofu zerbröseln, mit Knoblauch, Kurkuma und Hefeflocken anbraten.'],
      [3, 'Fold in baby kale until wilted and serve alongside toasted rye bread and tomatoes.', 'Grünkohl unterheben und mit geröstetem Roggenbrot und Tomaten servieren.']
    ]
  },
  {
    id: 'orig-matcha-chia-berry-bowl',
    en: 'Matcha Chia Pudding with Pistachios & Mango',
    de: 'Matcha-Chia-Pudding mit Pistazien & Mango',
    cuisine: 'Japanese',
    family: 'salad_bowl',
    protein: 'plant',
    meals: ['breakfast', 'snack'],
    weather: 'hot',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'Whisk & Chill',
    techDe: 'Quellen & Anrichten',
    kcal: 380, p: 13, c: 44, f: 17,
    ings: [
      [60, 'g', 'chia seeds', 'Chiasamen', 'dry_goods'],
      [350, 'ml', 'oat milk', 'Hafermilch', 'dry_goods'],
      [1.5, 'tsp', 'matcha powder', 'Matcha-Pulver', 'spices'],
      [1, 'pcs', 'ripe mango', 'reife Mango', 'produce'],
      [30, 'g', 'shelled pistachios', 'Pistazien', 'dry_goods'],
      [1, 'tbsp', 'maple syrup', 'Ahornsirup', 'dry_goods']
    ],
    steps: [
      [5, 'Whisk matcha with a splash of warm oat milk until smooth, then mix in remaining milk, syrup, and chia.', 'Matcha mit etwas Hafermilch glatt rühren, restliche Milch, Sirup und Chia unterrühren.'],
      [15, 'Let thicken until creamy (or chill overnight).', 'Quellen lassen, bis der Pudding cremig ist (oder über Nacht kühlen).'],
      [3, 'Top with diced ripe mango and crushed pistachios.', 'Mit gewürfelter Mango und gehackten Pistazien toppen.']
    ]
  },
  {
    id: 'orig-mediterranean-frittata',
    en: 'Zucchini, Asparagus & Goat Cheese Frittata',
    de: 'Zucchini-Spargel-Frittata mit Ziegenkäse',
    cuisine: 'Italian',
    family: 'egg_breakfast',
    protein: 'egg',
    meals: ['breakfast', 'brunch', 'lunch'],
    weather: 'mild',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'Skillet Bake',
    techDe: 'Ofen-Pfanne',
    kcal: 430, p: 26, c: 14, f: 30,
    ings: [
      [6, 'pcs', 'eggs', 'Eier', 'butchery'],
      [1, 'pcs', 'zucchini', 'Zucchini', 'produce'],
      [180, 'g', 'green asparagus', 'grüner Spargel', 'produce'],
      [80, 'g', 'soft goat cheese', 'Ziegenfrischkäse', 'dry_goods'],
      [1, 'pcs', 'shallot', 'Schalotte', 'produce'],
      [15, 'g', 'fresh basil', 'Basilikum', 'produce']
    ],
    steps: [
      [6, 'Sauté sliced zucchini, trimmed asparagus, and shallot in an ovenproof skillet.', 'Zucchini, Spargel und Schalotte in einer ofenfesten Pfanne anbraten.'],
      [10, 'Pour beaten seasoned eggs over vegetables, dot with goat cheese, and bake at 190°C until puffed.', 'Verquirlte Eier darüber gießen, Ziegenkäse aufsetzen und bei 190 °C stocken lassen.'],
      [2, 'Rest 2 minutes, scatter torn basil leaves, and slice into wedges.', 'Kurz ruhen lassen, mit Basilikum bestreuen und in Stücke schneiden.']
    ]
  },
  {
    id: 'orig-cardamom-bircher-muesli',
    en: 'Nordic Cardamom Apple Bircher Muesli',
    de: 'Nordisches Kardamom-Apfel-Birchermüsli',
    cuisine: 'Swiss',
    family: 'egg_breakfast',
    protein: 'dairy_veg',
    meals: ['breakfast', 'snack'],
    weather: 'hot',
    effort: 'quick',
    taste: 'bright',
    techEn: 'Soak & Grate',
    techDe: 'Quellen & Raspeln',
    kcal: 420, p: 18, c: 56, f: 14,
    ings: [
      [100, 'g', 'rolled oats', 'Haferflocken', 'dry_goods'],
      [200, 'g', 'natural skyr', 'Skyr natur', 'dry_goods'],
      [1, 'pcs', 'crisp apple', 'knackiger Apfel', 'produce'],
      [30, 'g', 'toasted hazelnuts', 'geröstete Haselnüsse', 'dry_goods'],
      [0.5, 'tsp', 'ground cardamom', 'gemahlener Kardamom', 'spices'],
      [100, 'g', 'blueberries', 'Heidelbeeren', 'produce']
    ],
    steps: [
      [5, 'Mix oats, skyr, cardamom, and a splash of water or milk; let soften for 10 minutes.', 'Haferflocken, Skyr, Kardamom und etwas Milch mischen und 10 Minuten quellen lassen.'],
      [3, 'Coarsely grate the apple directly into the muesli and fold gently.', 'Apfel grob hineinraspeln und locker unterheben.'],
      [2, 'Finish with blueberries and chopped toasted hazelnuts.', 'Mit Heidelbeeren und gerösteten Haselnüssen servieren.']
    ]
  },
  {
    id: 'orig-menemen-peppers',
    en: 'Turkish Menemen with Green Peppers & Oregano',
    de: 'Türkisches Menemen mit grüner Paprika & Oregano',
    cuisine: 'Turkish',
    family: 'egg_breakfast',
    protein: 'egg',
    meals: ['breakfast', 'brunch'],
    weather: 'mild',
    effort: 'quick',
    taste: 'comforting',
    techEn: 'Soft Scramble',
    techDe: 'Sanftes Stocken',
    kcal: 400, p: 20, c: 26, f: 24,
    ings: [
      [4, 'pcs', 'eggs', 'Eier', 'butchery'],
      [300, 'g', 'ripe tomatoes', 'reife Tomaten', 'produce'],
      [2, 'pcs', 'green pointed peppers', 'grüne Spitzpaprika', 'produce'],
      [1, 'tsp', 'dried oregano', 'getrockneter Oregano', 'spices'],
      [1, 'tbsp', 'olive oil', 'Olivenöl', 'dry_goods'],
      [2, 'slices', 'crusty bread', 'Bauernbrot', 'dry_goods']
    ],
    steps: [
      [6, 'Sauté finely sliced green peppers in olive oil until sweet and tender.', 'Grüne Spitzpaprika in Olivenöl weich dünsten.'],
      [8, 'Add diced tomatoes and oregano; cook down into a rich, saucy base.', 'Tomatenwürfel und Oregano zugeben und sämig einkochen.'],
      [4, 'Stir in eggs over low heat until softly curded and serve with crusty bread.', 'Eier bei milder Hitze cremig unterrühren und mit Brot servieren.']
    ]
  },
  {
    id: 'orig-quinoa-berry-breakfast-bowl',
    en: 'Warm Cinnamon Quinoa & Roasted Pear Bowl',
    de: 'Warme Zimt-Quinoa-Bowl mit gebratener Birne',
    cuisine: 'Modern Plant',
    family: 'grain_risotto_rice',
    protein: 'plant',
    meals: ['breakfast', 'brunch'],
    weather: 'cold',
    effort: 'quick',
    taste: 'comforting',
    techEn: 'Simmer & Caramelize',
    techDe: 'Köcheln & Karamellisieren',
    kcal: 430, p: 14, c: 62, f: 14,
    ings: [
      [110, 'g', 'quinoa', 'Quinoa', 'dry_goods'],
      [2, 'pcs', 'ripe pears', 'reife Birnen', 'produce'],
      [30, 'g', 'walnuts', 'Walnüsse', 'dry_goods'],
      [250, 'ml', 'almond milk', 'Mandelmilch', 'dry_goods'],
      [1, 'tsp', 'cinnamon', 'Zimt', 'spices'],
      [1, 'tbsp', 'maple syrup', 'Ahornsirup', 'dry_goods']
    ],
    steps: [
      [14, 'Simmer rinsed quinoa in almond milk with cinnamon until fluffy and creamy.', 'Quinoa in Mandelmilch mit Zimt 14 Minuten cremig garen.'],
      [5, 'Pan-roast sliced pears with maple syrup until lightly caramelized.', 'Birnenspalten mit Ahornsirup in der Pfanne goldbraun braten.'],
      [2, 'Serve warm quinoa topped with caramelized pears and toasted walnuts.', 'Warme Quinoa mit karamellisierten Birnen und Walnüssen anrichten.']
    ]
  },
  {
    id: 'orig-chickpea-socca-greens',
    en: 'Niçoise Chickpea Socca with Herbed Greens & Lemon',
    de: 'Kichererbsen-Socca aus Nizza mit Kräutersalat & Zitrone',
    cuisine: 'French',
    family: 'flatbread_wrap_taco',
    protein: 'legume',
    meals: ['breakfast', 'brunch', 'lunch'],
    weather: 'hot',
    effort: 'quick',
    taste: 'bright',
    techEn: 'Cast-Iron Sear',
    techDe: 'Gusseisen-Backen',
    kcal: 420, p: 18, c: 46, f: 18,
    ings: [
      [130, 'g', 'chickpea flour', 'Kichererbsenmehl', 'dry_goods'],
      [80, 'g', 'arugula', 'Rucola', 'produce'],
      [150, 'g', 'cherry tomatoes', 'Kirschtomaten', 'produce'],
      [2, 'tbsp', 'olive oil', 'Olivenöl', 'dry_goods'],
      [1, 'tsp', 'fresh rosemary', 'frischer Rosmarin', 'produce'],
      [1, 'pcs', 'lemon', 'Zitrone', 'produce']
    ],
    steps: [
      [5, 'Whisk chickpea flour with 250 ml water, olive oil, rosemary, and salt.', 'Kichererbsenmehl mit 250 ml Wasser, Olivenöl, Rosmarin und Salz glatt rühren.'],
      [10, 'Bake in a preheated oiled cast-iron pan at 220°C until crisp and blistered.', 'In heißer geölter Gusseisenpfanne bei 220 °C knusprig backen.'],
      [3, 'Top wedges with lemon-dressed arugula and halved cherry tomatoes.', 'Mit Zitronen-Rucola und Kirschtomaten toppen.']
    ]
  },
  {
    id: 'orig-halloumi-zaatar-breakfast',
    en: 'Seared Halloumi & Za’atar Pita Plate',
    de: 'Gebratener Halloumi mit Za’atar-Pita & Tomaten',
    cuisine: 'Levantine',
    family: 'flatbread_wrap_taco',
    protein: 'dairy_veg',
    meals: ['breakfast', 'brunch', 'lunch'],
    weather: 'mild',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'Pan-Sear',
    techDe: 'Anbraten',
    kcal: 510, p: 27, c: 42, f: 26,
    ings: [
      [200, 'g', 'halloumi cheese', 'Halloumi', 'dry_goods'],
      [2, 'pcs', 'whole-wheat pita', 'Vollkorn-Pitabrot', 'dry_goods'],
      [200, 'g', 'cucumber', 'Gurke', 'produce'],
      [200, 'g', 'tomatoes', 'Tomaten', 'produce'],
      [1, 'tbsp', 'zaatar', 'Za’atar', 'spices'],
      [2, 'tbsp', 'olive oil', 'Olivenöl', 'dry_goods'],
      [15, 'g', 'fresh mint', 'frische Minze', 'produce']
    ],
    steps: [
      [5, 'Dice cucumber and tomatoes; toss with mint, olive oil, and lemon.', 'Gurke und Tomaten würfeln, mit Minze und Olivenöl mischen.'],
      [5, 'Sear halloumi slices until golden and crisp on both sides.', 'Halloumi-Scheiben beidseitig goldbraun braten.'],
      [2, 'Warm pita brushed with olive oil and za’atar; serve all together.', 'Pita mit Olivenöl und Za’atar erwärmen und alles zusammen anrichten.']
    ]
  },
  {
    id: 'orig-dutch-baby-savory-herbs',
    en: 'Savory Herb & Mushroom Dutch Baby',
    de: 'Herzhafter Kräuter-Pilz-Ofenpfannkuchen',
    cuisine: 'German',
    family: 'roast_bake',
    protein: 'egg',
    meals: ['breakfast', 'brunch'],
    weather: 'cold',
    effort: 'medium',
    taste: 'comforting',
    techEn: 'Oven Puff',
    techDe: 'Ofen-Soufflieren',
    kcal: 470, p: 20, c: 44, f: 24,
    ings: [
      [3, 'pcs', 'eggs', 'Eier', 'butchery'],
      [90, 'g', 'flour', 'Mehl', 'dry_goods'],
      [180, 'ml', 'milk', 'Milch', 'dry_goods'],
      [200, 'g', 'oyster mushrooms', 'Austernpilze', 'produce'],
      [20, 'g', 'butter', 'Butter', 'dry_goods'],
      [15, 'g', 'fresh thyme', 'Thymian', 'produce']
    ],
    steps: [
      [5, 'Blend eggs, flour, milk, and salt; preheat a cast-iron skillet with butter at 210°C.', 'Eier, Mehl, Milch und Salz verrühren; Pfanne mit Butter bei 210 °C vorheizen.'],
      [18, 'Pour batter into hot skillet and bake until dramatically puffed and golden.', 'Teig einfüllen und goldbraun und luftig backen.'],
      [6, 'Sauté thyme mushrooms separately and pile into the warm puffed pancake.', 'Thymianpilze separat braten und im Ofenpfannkuchen anrichten.']
    ]
  },
  {
    id: 'orig-japanese-tamago-rice',
    en: 'Japanese Tamagoyaki & Edamame Rice Plate',
    de: 'Japanisches Tamagoyaki mit Edamame-Reis',
    cuisine: 'Japanese',
    family: 'egg_breakfast',
    protein: 'egg',
    meals: ['breakfast', 'brunch', 'lunch'],
    weather: 'mild',
    effort: 'quick',
    taste: 'umami',
    techEn: 'Roll Omelette',
    techDe: 'Roll-Omelett',
    kcal: 470, p: 24, c: 56, f: 16,
    ings: [
      [4, 'pcs', 'eggs', 'Eier', 'butchery'],
      [140, 'g', 'short-grain rice', 'Rundkornreis', 'dry_goods'],
      [120, 'g', 'shelled edamame', 'geschälte Edamame', 'produce'],
      [1, 'tbsp', 'mirin', 'Mirin', 'dry_goods'],
      [1, 'tbsp', 'soy sauce', 'Sojasauce', 'dry_goods'],
      [2, 'pcs', 'scallions', 'Frühlingszwiebeln', 'produce']
    ],
    steps: [
      [15, 'Steam rice and fold in blanched edamame and sliced scallions.', 'Reis dämpfen und blanchierte Edamame sowie Frühlingszwiebeln unterheben.'],
      [6, 'Whisk eggs with mirin and soy sauce; cook in thin rolled layers in a pan.', 'Eier mit Mirin und Sojasauce verquirlen und schichtweise aufrollen.'],
      [2, 'Slice rolled omelette into neat rounds and serve over warm edamame rice.', 'Omelett in Scheiben schneiden und auf dem Edamame-Reis servieren.']
    ]
  },
  {
    id: 'orig-breakfast-burrito-sweet-potato',
    en: 'Roasted Sweet Potato & Egg Breakfast Burrito',
    de: 'Frühstücks-Burrito mit Süßkartoffel & Rührei',
    cuisine: 'Mexican',
    family: 'flatbread_wrap_taco',
    protein: 'egg',
    meals: ['breakfast', 'brunch', 'lunch'],
    weather: 'mild',
    effort: 'medium',
    taste: 'smoky',
    techEn: 'Roast & Wrap',
    techDe: 'Rösten & Wickeln',
    kcal: 540, p: 24, c: 60, f: 22,
    ings: [
      [2, 'pcs', 'whole-wheat tortillas', 'Vollkorn-Tortillas', 'dry_goods'],
      [250, 'g', 'sweet potato', 'Süßkartoffel', 'produce'],
      [4, 'pcs', 'eggs', 'Eier', 'butchery'],
      [120, 'g', 'black beans', 'schwarze Bohnen', 'dry_goods'],
      [1, 'tsp', 'smoked paprika', 'geräuchertes Paprikapulver', 'spices'],
      [0.5, 'pcs', 'avocado', 'Avocado', 'produce']
    ],
    steps: [
      [15, 'Roast small sweet potato cubes with smoked paprika and olive oil until crisp.', 'Süßkartoffelwürfel mit Paprika und Olivenöl knusprig rösten.'],
      [4, 'Softly scramble eggs and warm black beans.', 'Eier cremig rühren und schwarze Bohnen erwärmen.'],
      [3, 'Layer sweet potatoes, beans, eggs, and avocado in warm tortillas and roll tightly.', 'Alles in warmen Tortillas schichten und fest aufrollen.']
    ]
  },
  {
    id: 'orig-trout-dill-rye-smorrebrod',
    en: 'Danish Smoked Trout & Dill Rye Smørrebrød',
    de: 'Dänisches Smørrebrød mit geräucherter Forelle & Dill',
    cuisine: 'Nordic',
    family: 'flatbread_wrap_taco',
    protein: 'fish',
    meals: ['breakfast', 'brunch', 'lunch'],
    weather: 'hot',
    effort: 'quick',
    taste: 'clean',
    techEn: 'Open-Faced Assembly',
    techDe: 'Kaltes Anrichten',
    kcal: 450, p: 30, c: 38, f: 19,
    ings: [
      [2, 'slices', 'dark rye bread', 'dunkles Roggenbrot', 'dry_goods'],
      [180, 'g', 'smoked trout fillet', 'geräuchertes Forellenfilet', 'butchery'],
      [80, 'g', 'quark', 'Quark', 'dry_goods'],
      [100, 'g', 'cucumber', 'Gurke', 'produce'],
      [40, 'g', 'radishes', 'Radieschen', 'produce'],
      [15, 'g', 'fresh dill', 'frischer Dill', 'produce'],
      [0.5, 'pcs', 'lemon', 'Zitrone', 'produce']
    ],
    steps: [
      [3, 'Mix quark with lemon zest, black pepper, and half the chopped dill.', 'Quark mit Zitronenabrieb, Pfeffer und Dill verrühren.'],
      [3, 'Thinly ribbon cucumber and slice radishes.', 'Gurke in feine Streifen hobeln und Radieschen scheibeln.'],
      [2, 'Spread quark on rye bread, flake smoked trout on top, and crown with cucumber, radish, and dill.', 'Roggenbrot bestreichen, Forelle auflegen und mit Gurke, Radieschen und Dill garnieren.']
    ]
  },
  {
    id: 'orig-banana-oat-protein-waffles',
    en: 'Crisp Oat-Almond Waffles with Greek Yogurt',
    de: 'Knusprige Hafer-Mandel-Waffeln mit Joghurt',
    cuisine: 'American',
    family: 'egg_breakfast',
    protein: 'dairy_veg',
    meals: ['breakfast', 'brunch'],
    weather: 'mild',
    effort: 'quick',
    taste: 'comforting',
    techEn: 'Waffle Iron',
    techDe: 'Waffeleisen',
    kcal: 480, p: 24, c: 56, f: 18,
    ings: [
      [100, 'g', 'oat flour', 'Hafermehl', 'dry_goods'],
      [1, 'pcs', 'ripe banana', 'reife Banane', 'produce'],
      [2, 'pcs', 'eggs', 'Eier', 'butchery'],
      [180, 'g', 'greek yogurt', 'griechischer Joghurt', 'dry_goods'],
      [30, 'g', 'sliced almonds', 'Mandelblättchen', 'dry_goods'],
      [120, 'g', 'raspberries', 'Himbeeren', 'produce']
    ],
    steps: [
      [4, 'Blend oat flour, banana, eggs, and a splash of milk into a smooth batter.', 'Hafermehl, Banane, Eier und etwas Milch glatt pürieren.'],
      [8, 'Bake in a hot waffle iron until crisp outside and tender inside.', 'Im heißen Waffeleisen goldbraun und knusprig ausbacken.'],
      [2, 'Serve with Greek yogurt, raspberries, and toasted almond flakes.', 'Mit Joghurt, Himbeeren und gerösteten Mandeln anrichten.']
    ]
  },
  {
    id: 'orig-green-shakshuka-leeks',
    en: 'Green Shakshuka with Leeks, Spinach & Mint',
    de: 'Grüne Shakshuka mit Lauch, Spinat & Minze',
    cuisine: 'Levantine',
    family: 'egg_breakfast',
    protein: 'egg',
    meals: ['breakfast', 'brunch', 'lunch'],
    weather: 'mild',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'Braise & Poach',
    techDe: 'Dünsten & Pochieren',
    kcal: 410, p: 23, c: 20, f: 26,
    ings: [
      [4, 'pcs', 'eggs', 'Eier', 'butchery'],
      [1, 'pcs', 'leek', 'Lauch', 'produce'],
      [200, 'g', 'fresh spinach', 'frischer Spinat', 'produce'],
      [100, 'g', 'green peas', 'grüne Erbsen', 'produce'],
      [60, 'g', 'feta cheese', 'Feta', 'dry_goods'],
      [15, 'g', 'fresh mint', 'frische Minze', 'produce'],
      [0.5, 'pcs', 'lemon', 'Zitrone', 'produce']
    ],
    steps: [
      [6, 'Sweat washed sliced leek in olive oil until sweet and silky.', 'Lauchringe in Olivenöl sanft weich dünsten.'],
      [4, 'Add peas and spinach with a splash of water until bright green and wilted.', 'Erbsen und Spinat mit etwas Wasser kurz zusammenfallen lassen.'],
      [6, 'Crack in eggs, cover until set, finish with crumbled feta, lemon zest, and mint.', 'Eier hineinschlagen, abgedeckt stocken lassen und mit Feta, Zitronenabrieb und Minze servieren.']
    ]
  },
  {
    id: 'orig-spiced-lentil-breakfast-hash',
    en: 'Crispy Potato, Lentil & Kale Skillet Hash',
    de: 'Knuspriges Kartoffel-Linsen-Grünkohl-Pfännchen',
    cuisine: 'Modern Plant',
    family: 'stir_fry_wok',
    protein: 'legume',
    meals: ['breakfast', 'brunch', 'lunch'],
    weather: 'cold',
    effort: 'quick',
    taste: 'smoky',
    techEn: 'Skillet Crisp',
    techDe: 'Pfannen-Rösten',
    kcal: 450, p: 19, c: 60, f: 14,
    ings: [
      [300, 'g', 'baby potatoes', 'Drillinge', 'produce'],
      [180, 'g', 'cooked puy lentils', 'gekochte Belugalinsen', 'dry_goods'],
      [100, 'g', 'kale', 'Grünkohl', 'produce'],
      [1, 'pcs', 'red onion', 'rote Zwiebel', 'produce'],
      [1, 'tsp', 'smoked paprika', 'geräuchertes Paprikapulver', 'spices'],
      [1, 'tbsp', 'apple cider vinegar', 'Apfelessig', 'dry_goods']
    ],
    steps: [
      [12, 'Pan-roast diced potatoes in olive oil until crisp and golden.', 'Kartoffelwürfel in Olivenöl goldbraun und knusprig braten.'],
      [5, 'Add sliced red onion, smoked paprika, and lentils until warmed and lightly charred.', 'Zwiebel, Paprikapulver und Linsen zugeben und kurz mitrösten.'],
      [3, 'Toss in shredded kale and a splash of cider vinegar until vibrant green.', 'Grünkohl und Apfelessig unterheben und kurz zusammenfallen lassen.']
    ]
  },
  {
    id: 'orig-cottage-cheese-berry-toast',
    en: 'Whipped Cottage Cheese & Roasted Fig Sourdough',
    de: 'Aufgeschlagener Hüttenkäse mit gerösteten Feigen auf Sauerteig',
    cuisine: 'Mediterranean',
    family: 'egg_breakfast',
    protein: 'dairy_veg',
    meals: ['breakfast', 'snack'],
    weather: 'hot',
    effort: 'quick',
    taste: 'bright',
    techEn: 'Whip & Roast',
    techDe: 'Aufschlagen & Rösten',
    kcal: 410, p: 24, c: 46, f: 14,
    ings: [
      [220, 'g', 'cottage cheese', 'Hüttenkäse', 'dry_goods'],
      [2, 'slices', 'whole-grain sourdough', 'Vollkorn-Sauerteigbrot', 'dry_goods'],
      [4, 'pcs', 'fresh figs', 'frische Feigen', 'produce'],
      [25, 'g', 'walnuts', 'Walnüsse', 'dry_goods'],
      [1, 'tsp', 'thyme leaves', 'Thymianblättchen', 'produce'],
      [1, 'tsp', 'honey', 'Honig', 'dry_goods']
    ],
    steps: [
      [3, 'Blend cottage cheese briefly until silky smooth.', 'Hüttenkäse kurz cremig aufschlagen.'],
      [5, 'Toast sourdough and halve figs; warm figs in a dry pan with thyme.', 'Brot rösten und Feigenhälften mit Thymian kurz erwärmen.'],
      [2, 'Spread whipped cheese, arrange figs, scatter walnuts, and drizzle honey.', 'Creme aufstreichen, Feigen und Walnüsse auflegen und mit Honig beträufeln.']
    ]
  },
  {
    id: 'orig-korean-egg-drop-brioche',
    en: 'Korean Scallion Folded-Egg Brioche Toast',
    de: 'Koreanischer Frühlingszwiebel-Ei-Toast',
    cuisine: 'Korean',
    family: 'flatbread_wrap_taco',
    protein: 'egg',
    meals: ['breakfast', 'brunch'],
    weather: 'mild',
    effort: 'quick',
    taste: 'rich',
    techEn: 'Soft Fold',
    techDe: 'Sanftes Falten',
    kcal: 490, p: 22, c: 46, f: 24,
    ings: [
      [2, 'slices', 'thick brioche bread', 'dickes Briochebrot', 'dry_goods'],
      [4, 'pcs', 'eggs', 'Eier', 'butchery'],
      [2, 'pcs', 'scallions', 'Frühlingszwiebeln', 'produce'],
      [40, 'g', 'cheddar cheese', 'Cheddar', 'dry_goods'],
      [1, 'tsp', 'sriracha', 'Sriracha', 'spices'],
      [15, 'g', 'butter', 'Butter', 'dry_goods']
    ],
    steps: [
      [4, 'Toast thick brioche slices in butter until crisp outside.', 'Briochescheiben in Butter goldbraun rösten.'],
      [5, 'Gently fold beaten eggs with scallions over low heat until silky ribbons form.', 'Eier mit Frühlingszwiebeln bei niedriger Hitze in weichen Falten stocken lassen.'],
      [2, 'Stack folded eggs and melted cheddar onto toast; finish with a light sriracha drizzle.', 'Eier und Cheddar auf dem Toast stapeln und mit etwas Sriracha vollenden.']
    ]
  },

  // ======================== LUNCH, BOWLS, SALADS & WRAPS (28) ========================
  {
    id: 'orig-korean-bibimbap-bowl',
    en: 'Rainbow Vegetable & Crispy Tofu Bibimbap',
    de: 'Buntes Gemüse-Bibimbap mit knusprigem Tofu',
    cuisine: 'Korean',
    family: 'salad_bowl',
    protein: 'tofu',
    meals: ['lunch', 'dinner'],
    weather: 'mild',
    effort: 'medium',
    taste: 'umami',
    techEn: 'Sear & Assemble',
    techDe: 'Braten & Schichten',
    kcal: 550, p: 24, c: 68, f: 19,
    ings: [
      [150, 'g', 'brown rice', 'Vollkornreis', 'dry_goods'],
      [220, 'g', 'firm tofu', 'fester Tofu', 'dry_goods'],
      [120, 'g', 'spinach', 'Spinat', 'produce'],
      [1, 'pcs', 'carrot', 'Karotte', 'produce'],
      [150, 'g', 'shiitake mushrooms', 'Shiitake-Pilze', 'produce'],
      [1.5, 'tbsp', 'gochujang', 'Gochujang', 'spices'],
      [1, 'tbsp', 'sesame oil', 'Sesamöl', 'dry_goods']
    ],
    steps: [
      [20, 'Cook brown rice until fluffy.', 'Vollkornreis locker garen.'],
      [8, 'Pan-sear cubed tofu until crisp; quickly sauté julienned carrot, shiitake, and spinach with sesame oil.', 'Tofuwürfel knusprig braten; Karotten, Shiitake und Spinat kurz in Sesamöl schwenken.'],
      [3, 'Arrange vegetables and tofu over rice and serve with gochujang thinned with warm water.', 'Gemüse und Tofu auf dem Reis anrichten und mit Gochujang-Sauce servieren.']
    ]
  },
  {
    id: 'orig-chilled-soba-edamame-bowl',
    en: 'Sesame-Ginger Buckwheat Soba & Edamame Bowl',
    de: 'Sesam-Ingwer-Soba-Bowl mit Edamame & Gurke',
    cuisine: 'Japanese',
    family: 'pasta_noodle',
    protein: 'legume',
    meals: ['lunch', 'dinner'],
    weather: 'hot',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'Blanch & Toss',
    techDe: 'Blanchieren & Schwenken',
    kcal: 490, p: 21, c: 64, f: 16,
    ings: [
      [160, 'g', 'buckwheat soba noodles', 'Buchweizen-Sobanudeln', 'dry_goods'],
      [160, 'g', 'shelled edamame', 'geschälte Edamame', 'produce'],
      [150, 'g', 'cucumber', 'Gurke', 'produce'],
      [2, 'tbsp', 'tahini', 'Tahin', 'dry_goods'],
      [1.5, 'tbsp', 'rice vinegar', 'Reisessig', 'dry_goods'],
      [15, 'g', 'fresh ginger', 'frischer Ingwer', 'produce'],
      [1, 'tbsp', 'soy sauce', 'Sojasauce', 'dry_goods']
    ],
    steps: [
      [5, 'Boil soba noodles according to pack, rinse cold to keep them springy.', 'Sobanudeln kochen und kalt abschrecken, damit sie bissfest bleiben.'],
      [4, 'Whisk tahini, grated ginger, soy sauce, rice vinegar, and 2 tbsp warm water.', 'Tahin, geriebenen Ingwer, Sojasauce, Reisessig und etwas Wasser glatt rühren.'],
      [3, 'Toss noodles with edamame, crisp cucumber ribbons, and sesame-ginger dressing.', 'Nudeln mit Edamame, Gurkenstreifen und Dressing mischen.']
    ]
  },
  {
    id: 'orig-levantine-falafel-mezze-bowl',
    en: 'Baked Herb Falafel & Tahini Mezze Bowl',
    de: 'Ofen-Kräuterfalafel & Tahin-Mezze-Bowl',
    cuisine: 'Levantine',
    family: 'salad_bowl',
    protein: 'legume',
    meals: ['lunch', 'dinner'],
    weather: 'mild',
    effort: 'medium',
    taste: 'bright',
    techEn: 'Bake & Drizzle',
    techDe: 'Backen & Beträufeln',
    kcal: 540, p: 22, c: 60, f: 23,
    ings: [
      [260, 'g', 'cooked chickpeas', 'gekochte Kichererbsen', 'dry_goods'],
      [100, 'g', 'quinoa', 'Quinoa', 'dry_goods'],
      [150, 'g', 'cucumber', 'Gurke', 'produce'],
      [150, 'g', 'cherry tomatoes', 'Kirschtomaten', 'produce'],
      [2, 'tbsp', 'tahini', 'Tahin', 'dry_goods'],
      [25, 'g', 'fresh parsley', 'Petersilie', 'produce'],
      [1, 'pcs', 'lemon', 'Zitrone', 'produce']
    ],
    steps: [
      [8, 'Pulse chickpeas, parsley, garlic, cumin, and a spoon of flour; shape into small patties.', 'Kichererbsen mit Petersilie, Knoblauch und Kreuzkümmel grob pürieren und formen.'],
      [18, 'Bake falafel brushed with olive oil at 210°C until crisp; cook quinoa.', 'Falafel mit Olivenöl bei 210 °C knusprig backen; Quinoa garen.'],
      [3, 'Assemble bowls with quinoa, cucumber, tomatoes, falafel, and lemon-tahini sauce.', 'Quinoa, Gurke, Tomaten, Falafel und Zitronen-Tahin in Schalen anrichten.']
    ]
  },
  {
    id: 'orig-vietnamese-lemongrass-bun',
    en: 'Vietnamese Lemongrass Chicken Bún Vermicelli',
    de: 'Vietnamesische Bún-Reisnudelbowl mit Zitronengras-Hähnchen',
    cuisine: 'Vietnamese',
    family: 'salad_bowl',
    protein: 'chicken',
    meals: ['lunch', 'dinner'],
    weather: 'hot',
    effort: 'quick',
    taste: 'bright',
    techEn: 'Quick Sear & Dress',
    techDe: 'Kurzbraten & Marinieren',
    kcal: 520, p: 36, c: 62, f: 14,
    ings: [
      [260, 'g', 'chicken thigh', 'Hähnchenschenkel ohne Knochen', 'butchery'],
      [140, 'g', 'rice vermicelli', 'Reis-Vermicelli', 'dry_goods'],
      [1, 'stalk', 'lemongrass', 'Zitronengras', 'produce'],
      [1, 'pcs', 'carrot', 'Karotte', 'produce'],
      [120, 'g', 'cucumber', 'Gurke', 'produce'],
      [20, 'g', 'fresh mint', 'frische Minze', 'produce'],
      [1, 'pcs', 'lime', 'Limette', 'produce']
    ],
    steps: [
      [6, 'Soak rice vermicelli in hot water until tender, then rinse cold.', 'Reisnudeln in heißem Wasser einweichen und kalt abspülen.'],
      [8, 'Sear sliced chicken with minced lemongrass and garlic until caramelized.', 'Hähnchenstreifen mit Zitronengras und Knoblauch kräftig anbraten.'],
      [3, 'Layer noodles, julienned carrot, cucumber, mint, chicken, and lime-soy dressing.', 'Nudeln, Gemüse, Minze und Hähnchen schichten und mit Limetten-Dressing servieren.']
    ]
  },
  {
    id: 'orig-tuscan-panzanella-burrata',
    en: 'Heirloom Tomato Panzanella with Burrata',
    de: 'Toskanische Tomaten-Panzanella mit Burrata',
    cuisine: 'Italian',
    family: 'salad_bowl',
    protein: 'dairy_veg',
    meals: ['lunch', 'dinner'],
    weather: 'hot',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'Toast & Macerate',
    techDe: 'Rösten & Ziehen lassen',
    kcal: 520, p: 20, c: 44, f: 29,
    ings: [
      [450, 'g', 'ripe heirloom tomatoes', 'reife Strauchtomaten', 'produce'],
      [150, 'g', 'burrata cheese', 'Burrata', 'dry_goods'],
      [120, 'g', 'sourdough bread', 'Sauerteigbrot', 'dry_goods'],
      [0.5, 'pcs', 'red onion', 'rote Zwiebel', 'produce'],
      [20, 'g', 'fresh basil', 'frisches Basilikum', 'produce'],
      [2, 'tbsp', 'red wine vinegar', 'Rotweinessig', 'dry_goods'],
      [3, 'tbsp', 'olive oil', 'Olivenöl', 'dry_goods']
    ],
    steps: [
      [8, 'Tear sourdough into chunks and toast in olive oil until crisp croutons.', 'Sauerteigbrot zerzupfen und in Olivenöl knusprig rösten.'],
      [5, 'Toss chopped tomatoes and thin red onion with sea salt, vinegar, and olive oil.', 'Tomaten und Zwiebelringe mit Salz, Essig und Olivenöl mischen.'],
      [3, 'Fold in croutons to soak up juices, tear burrata on top, and scatter basil.', 'Croutons unterheben, Burrata darüber zupfen und mit Basilikum servieren.']
    ]
  },
  {
    id: 'orig-thai-chicken-larb-cups',
    en: 'Thai Lime-Herb Chicken Larb Lettuce Cups',
    de: 'Thailändisches Hähnchen-Larb im Salatblatt',
    cuisine: 'Thai',
    family: 'salad_bowl',
    protein: 'chicken',
    meals: ['lunch', 'dinner'],
    weather: 'hot',
    effort: 'quick',
    taste: 'bright',
    techEn: 'Wok Toss',
    techDe: 'Wok-Schwenken',
    kcal: 410, p: 36, c: 22, f: 19,
    ings: [
      [300, 'g', 'minced chicken', 'Hähnchenhack', 'butchery'],
      [1, 'pcs', 'little gem lettuce', 'Romanasalat', 'produce'],
      [2, 'pcs', 'shallots', 'Schalotten', 'produce'],
      [2, 'pcs', 'limes', 'Limetten', 'produce'],
      [20, 'g', 'fresh mint', 'Minze', 'produce'],
      [1, 'tbsp', 'toasted rice powder', 'geröstetes Reismehl', 'spices'],
      [1, 'pcs', 'red chili', 'rote Chili', 'produce']
    ],
    steps: [
      [7, 'Cook minced chicken in a hot pan with a splash of water until browned and crumbly.', 'Hähnchenhack heiß und krümelig anbraten.'],
      [3, 'Off heat, toss with lime juice, soy sauce, sliced shallots, chili, mint, and toasted rice powder.', 'Abseits der Hitze mit Limettensaft, Sojasauce, Schalotten, Chili, Minze und Reismehl mischen.'],
      [2, 'Spoon into crisp lettuce cups and serve immediately.', 'In knackige Salatblätter füllen und sofort servieren.']
    ]
  },
  {
    id: 'orig-farro-roasted-squash-bowl',
    en: 'Warm Farro, Roasted Squash & Pomegranate Bowl',
    de: 'Warme Dinkel-Kürbis-Bowl mit Granatapfel & Feta',
    cuisine: 'Mediterranean',
    family: 'salad_bowl',
    protein: 'dairy_veg',
    meals: ['lunch', 'dinner'],
    weather: 'cold',
    effort: 'medium',
    taste: 'bright',
    techEn: 'Roast & Toss',
    techDe: 'Rösten & Mischen',
    kcal: 530, p: 19, c: 64, f: 22,
    ings: [
      [140, 'g', 'farro', 'Dinkelkörner', 'dry_goods'],
      [350, 'g', 'butternut squash', 'Butternutkürbis', 'produce'],
      [80, 'g', 'arugula', 'Rucola', 'produce'],
      [70, 'g', 'feta cheese', 'Feta', 'dry_goods'],
      [40, 'g', 'pomegranate seeds', 'Granatapfelkerne', 'produce'],
      [30, 'g', 'pecans', 'Pekannüsse', 'dry_goods']
    ],
    steps: [
      [22, 'Roast cubed squash with olive oil and thyme at 210°C until caramelized; simmer farro until tender.', 'Kürbiswürfel mit Thymian bei 210 °C rösten; Dinkel bissfest kochen.'],
      [3, 'Whisk olive oil, lemon juice, and Dijon mustard into a bright vinaigrette.', 'Olivenöl, Zitronensaft und Dijonsenf zur Vinaigrette verrühren.'],
      [2, 'Toss warm farro, squash, and arugula with dressing; top with feta, pecans, and pomegranate.', 'Dinkel, Kürbis und Rucola mischen, mit Feta, Pekannüssen und Granatapfel toppen.']
    ]
  },
  {
    id: 'orig-salmon-avocado-poke',
    en: 'Citrus-Soy Salmon & Mango Poké Bowl',
    de: 'Zitrus-Soja-Lachs-Poké-Bowl mit Mango',
    cuisine: 'Hawaiian',
    family: 'salad_bowl',
    protein: 'fish',
    meals: ['lunch', 'dinner'],
    weather: 'hot',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'Cure & Bowl',
    techDe: 'Beizen & Anrichten',
    kcal: 560, p: 36, c: 58, f: 20,
    ings: [
      [260, 'g', 'sushi-grade salmon', 'Lachsfilet in Sushi-Qualität', 'butchery'],
      [150, 'g', 'sushi rice', 'Sushireis', 'dry_goods'],
      [1, 'pcs', 'avocado', 'Avocado', 'produce'],
      [0.5, 'pcs', 'mango', 'Mango', 'produce'],
      [100, 'g', 'edamame', 'Edamame', 'produce'],
      [2, 'tbsp', 'soy sauce', 'Sojasauce', 'dry_goods'],
      [1, 'pcs', 'lime', 'Limette', 'produce']
    ],
    steps: [
      [15, 'Cook rice and season lightly with rice vinegar; cool to room temperature.', 'Reis garen, leicht mit Reisessig würzen und abkühlen lassen.'],
      [5, 'Cube salmon and marinate briefly in soy sauce, lime juice, and sesame oil.', 'Lachs würfeln und kurz in Sojasauce, Limette und Sesamöl marinieren.'],
      [3, 'Arrange salmon, sliced avocado, diced mango, and edamame over seasoned rice.', 'Lachs, Avocado, Mango und Edamame auf dem Reis anrichten.']
    ]
  },
  {
    id: 'orig-nicoise-seared-tuna',
    en: 'Modern Seared Tuna Niçoise Salad',
    de: 'Moderner Salade Niçoise mit kurz gebratenem Thunfisch',
    cuisine: 'French',
    family: 'salad_bowl',
    protein: 'fish',
    meals: ['lunch', 'dinner'],
    weather: 'hot',
    effort: 'quick',
    taste: 'clean',
    techEn: 'Flash Sear',
    techDe: 'Kurzbraten',
    kcal: 510, p: 42, c: 32, f: 23,
    ings: [
      [260, 'g', 'tuna steak', 'Thunfischsteak', 'butchery'],
      [220, 'g', 'baby potatoes', 'Drillinge', 'produce'],
      [150, 'g', 'green beans', 'grüne Bohnen', 'produce'],
      [2, 'pcs', 'eggs', 'Eier', 'butchery'],
      [40, 'g', 'kalamata olives', 'Kalamata-Oliven', 'dry_goods'],
      [150, 'g', 'cherry tomatoes', 'Kirschtomaten', 'produce'],
      [1, 'tbsp', 'dijon mustard', 'Dijonsenf', 'dry_goods']
    ],
    steps: [
      [12, 'Boil baby potatoes, blanch green beans for 3 minutes, and soft-boil eggs 7 minutes.', 'Kartoffeln kochen, Bohnen 3 Minuten blanchieren und Eier 7 Minuten kochen.'],
      [3, 'Sear tuna steaks 60 seconds per side in a scorching pan; rest and slice.', 'Thunfischsteaks je Seite 60 Sekunden scharf anbraten und aufschneiden.'],
      [3, 'Arrange everything with tomatoes and olives; drizzle Dijon vinaigrette.', 'Mit Tomaten, Oliven und Dijonsenf-Vinaigrette anrichten.']
    ]
  },
  {
    id: 'orig-greek-souvlaki-flatbread',
    en: 'Charred Lemon-Oregano Chicken Flatbreads',
    de: 'Zitronen-Oregano-Hähnchen-Fladenbrot mit Tzatziki',
    cuisine: 'Greek',
    family: 'flatbread_wrap_taco',
    protein: 'chicken',
    meals: ['lunch', 'dinner'],
    weather: 'mild',
    effort: 'quick',
    taste: 'bright',
    techEn: 'Grill & Wrap',
    techDe: 'Grillen & Füllen',
    kcal: 560, p: 39, c: 54, f: 20,
    ings: [
      [280, 'g', 'chicken breast', 'Hähnchenbrust', 'butchery'],
      [2, 'pcs', 'Greek flatbreads', 'griechische Fladenbrote', 'dry_goods'],
      [150, 'g', 'greek yogurt', 'griechischer Joghurt', 'dry_goods'],
      [150, 'g', 'cucumber', 'Gurke', 'produce'],
      [150, 'g', 'tomatoes', 'Tomaten', 'produce'],
      [1, 'pcs', 'lemon', 'Zitrone', 'produce'],
      [1, 'tbsp', 'oregano', 'Oregano', 'spices']
    ],
    steps: [
      [5, 'Grate half the cucumber, squeeze dry, and mix into yogurt with garlic and lemon for tzatziki.', 'Halbe Gurke raspeln, ausdrücken und mit Joghurt, Knoblauch und Zitrone verrühren.'],
      [8, 'Sear oregano-lemon marinated chicken strips in a hot griddle pan until charred.', 'Marinierte Hähnchenstreifen in der Grillpfanne kross braten.'],
      [2, 'Warm flatbreads and fill with tzatziki, chicken, tomatoes, and cucumber.', 'Fladenbrote erwärmen und mit Tzatziki, Hähnchen und Gemüse füllen.']
    ]
  },
  {
    id: 'orig-crispy-tofu-banh-mi',
    en: 'Crispy Lemongrass Tofu Bánh Mì',
    de: 'Knuspriges Zitronengras-Tofu-Bánh-Mì',
    cuisine: 'Vietnamese',
    family: 'flatbread_wrap_taco',
    protein: 'tofu',
    meals: ['lunch', 'dinner'],
    weather: 'hot',
    effort: 'quick',
    taste: 'bright',
    techEn: 'Pickle & Crisp',
    techDe: 'Pickeln & Braten',
    kcal: 510, p: 21, c: 64, f: 18,
    ings: [
      [2, 'pcs', 'crusty baguettes', 'knusprige Baguettebrötchen', 'dry_goods'],
      [240, 'g', 'firm tofu', 'fester Tofu', 'dry_goods'],
      [1, 'pcs', 'carrot', 'Karotte', 'produce'],
      [100, 'g', 'daikon radish', 'Rettich', 'produce'],
      [100, 'g', 'cucumber', 'Gurke', 'produce'],
      [2, 'tbsp', 'rice vinegar', 'Reisessig', 'dry_goods'],
      [1, 'tbsp', 'soy sauce', 'Sojasauce', 'dry_goods']
    ],
    steps: [
      [5, 'Quick-pickle julienned carrot and radish in rice vinegar with a pinch of sugar and salt.', 'Karotten- und Rettichstifte kurz in Reisessig mit etwas Salz einlegen.'],
      [8, 'Pan-fry glazed tofu slabs with soy sauce and garlic until crisp.', 'Tofuscheiben mit Sojasauce und Knoblauch knusprig ausbraten.'],
      [3, 'Split warm baguettes and pack with tofu, cucumber, pickled vegetables, and herbs.', 'Baguettes aufschneiden und mit Tofu, Gurke, Pickles und Kräutern füllen.']
    ]
  },
  {
    id: 'orig-mediterranean-white-bean-salad',
    en: 'Tuscan Warm White Bean, Fennel & Rosemary Bowl',
    de: 'Warmer toskanischer weiße-Bohnen-Fenchel-Salat',
    cuisine: 'Italian',
    family: 'salad_bowl',
    protein: 'legume',
    meals: ['lunch', 'dinner'],
    weather: 'mild',
    effort: 'quick',
    taste: 'clean',
    techEn: 'Warm Toss',
    techDe: 'Warm Schwenken',
    kcal: 440, p: 19, c: 48, f: 18,
    ings: [
      [360, 'g', 'cannellini beans', 'Cannellini-Bohnen', 'dry_goods'],
      [1, 'pcs', 'fennel bulb', 'Fenchelknolle', 'produce'],
      [150, 'g', 'cherry tomatoes', 'Kirschtomaten', 'produce'],
      [60, 'g', 'baby spinach', 'Babyspinat', 'produce'],
      [1, 'sprig', 'fresh rosemary', 'Rosmarin', 'produce'],
      [2, 'tbsp', 'olive oil', 'Olivenöl', 'dry_goods'],
      [1, 'pcs', 'lemon', 'Zitrone', 'produce']
    ],
    steps: [
      [6, 'Infuse olive oil with rosemary and garlic; warm rinsed cannellini beans gently.', 'Olivenöl mit Rosmarin und Knoblauch aromatisieren und Bohnen darin erwärmen.'],
      [4, 'Thinly shave fennel and halve cherry tomatoes.', 'Fenchel hauchdünn hobeln und Kirschtomaten halbieren.'],
      [2, 'Fold warm beans with fennel, tomatoes, spinach, and lemon juice.', 'Warme Bohnen mit Fenchel, Tomaten, Spinat und Zitronensaft vermengen.']
    ]
  },
  {
    id: 'orig-roasted-beet-lentil-goat-cheese',
    en: 'Roasted Beetroot, Puy Lentil & Walnut Salad',
    de: 'Geröstete Rote-Bete-Linsen-Salat mit Walnüssen',
    cuisine: 'French',
    family: 'salad_bowl',
    protein: 'legume',
    meals: ['lunch', 'dinner'],
    weather: 'cold',
    effort: 'medium',
    taste: 'bright',
    techEn: 'Roast & Dress',
    techDe: 'Rösten & Marinieren',
    kcal: 470, p: 21, c: 44, f: 23,
    ings: [
      [300, 'g', 'beetroot', 'Rote Bete', 'produce'],
      [200, 'g', 'cooked puy lentils', 'gekochte Puy-Linsen', 'dry_goods'],
      [70, 'g', 'goat cheese', 'Ziegenkäse', 'dry_goods'],
      [35, 'g', 'walnuts', 'Walnüsse', 'dry_goods'],
      [80, 'g', 'lambs lettuce', 'Feldsalat', 'produce'],
      [1, 'tbsp', 'balsamic vinegar', 'Balsamico', 'dry_goods']
    ],
    steps: [
      [25, 'Roast wedged beetroot with olive oil and thyme at 200°C until tender.', 'Rote-Bete-Spalten mit Olivenöl und Thymian bei 200 °C garen.'],
      [4, 'Warm lentils with balsamic vinegar and Dijon mustard.', 'Linsen mit Balsamico und Senf anmachen.'],
      [2, 'Plate over lambs lettuce with warm beets, crumbled goat cheese, and toasted walnuts.', 'Auf Feldsalat mit Roter Bete, Ziegenkäse und Walnüssen anrichten.']
    ]
  },
  {
    id: 'orig-mexican-quinoa-avocado-bowl',
    en: 'Chipotle Lime Quinoa & Black Bean Burrito Bowl',
    de: 'Chipotle-Limetten-Quinoa-Bowl mit schwarzen Bohnen',
    cuisine: 'Mexican',
    family: 'salad_bowl',
    protein: 'legume',
    meals: ['lunch', 'dinner'],
    weather: 'hot',
    effort: 'quick',
    taste: 'smoky',
    techEn: 'Simmer & Layer',
    techDe: 'Garen & Schichten',
    kcal: 520, p: 20, c: 66, f: 19,
    ings: [
      [140, 'g', 'quinoa', 'Quinoa', 'dry_goods'],
      [240, 'g', 'black beans', 'schwarze Bohnen', 'dry_goods'],
      [150, 'g', 'sweet corn', 'Mais', 'produce'],
      [1, 'pcs', 'avocado', 'Avocado', 'produce'],
      [1, 'pcs', 'red bell pepper', 'rote Paprika', 'produce'],
      [1, 'tsp', 'chipotle powder', 'Chipotle-Chili', 'spices'],
      [1, 'pcs', 'lime', 'Limette', 'produce']
    ],
    steps: [
      [15, 'Simmer quinoa until fluffy; char corn and diced bell pepper in a hot pan.', 'Quinoa garen; Mais und Paprikawürfel heiß anrösten.'],
      [4, 'Season black beans with chipotle, cumin, and lime juice.', 'Schwarze Bohnen mit Chipotle, Kreuzkümmel und Limette würzen.'],
      [2, 'Build bowls with quinoa, spiced beans, charred corn, and sliced avocado.', 'Alles schichtweise in Bowls mit Avocado anrichten.']
    ]
  },
  {
    id: 'orig-smoked-mackerel-fennel-bowl',
    en: 'Nordic Smoked Mackerel, New Potato & Apple Salad',
    de: 'Nordischer Räuchermakrelen-Kartoffel-Apfel-Salat',
    cuisine: 'Nordic',
    family: 'salad_bowl',
    protein: 'fish',
    meals: ['lunch', 'dinner'],
    weather: 'mild',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'Boil & Toss',
    techDe: 'Kochen & Anmachen',
    kcal: 520, p: 32, c: 38, f: 26,
    ings: [
      [220, 'g', 'smoked mackerel fillet', 'geräuchertes Makrelenfilet', 'butchery'],
      [300, 'g', 'new potatoes', 'neue Kartoffeln', 'produce'],
      [1, 'pcs', 'tart apple', 'säuerlicher Apfel', 'produce'],
      [1, 'pcs', 'fennel bulb', 'Fenchel', 'produce'],
      [60, 'g', 'natural yogurt', 'Naturjoghurt', 'dry_goods'],
      [1, 'tbsp', 'wholegrain mustard', 'körniger Senf', 'dry_goods'],
      [15, 'g', 'fresh dill', 'Dill', 'produce']
    ],
    steps: [
      [14, 'Boil halved new potatoes in salted water until tender.', 'Halbierte Kartoffeln in Salzwasser garen.'],
      [4, 'Whisk yogurt, wholegrain mustard, lemon juice, and dill; thinly slice apple and fennel.', 'Joghurt, Senf, Zitrone und Dill verrühren; Apfel und Fenchel fein schneiden.'],
      [2, 'Toss warm potatoes with dressing, apple, and fennel; flake smoked mackerel over top.', 'Kartoffeln mit Dressing, Apfel und Fenchel mischen und Makrele darüber zupfen.']
    ]
  },
  {
    id: 'orig-chicken-avocado-wrap',
    en: 'Herbed Chicken, Avocado & Crunchy Slaw Wraps',
    de: 'Kräuter-Hähnchen-Wraps mit Avocado & knackigem Slaw',
    cuisine: 'Californian',
    family: 'flatbread_wrap_taco',
    protein: 'chicken',
    meals: ['lunch'],
    weather: 'hot',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'Sear & Roll',
    techDe: 'Braten & Rollen',
    kcal: 530, p: 38, c: 44, f: 22,
    ings: [
      [260, 'g', 'chicken breast', 'Hähnchenbrust', 'butchery'],
      [2, 'pcs', 'whole-wheat wraps', 'Vollkorn-Wraps', 'dry_goods'],
      [1, 'pcs', 'avocado', 'Avocado', 'produce'],
      [150, 'g', 'red cabbage', 'Rotkohl', 'produce'],
      [1, 'pcs', 'carrot', 'Karotte', 'produce'],
      [60, 'g', 'greek yogurt', 'griechischer Joghurt', 'dry_goods'],
      [1, 'pcs', 'lime', 'Limette', 'produce']
    ],
    steps: [
      [8, 'Sear seasoned chicken breast until juicy, rest 3 minutes, and slice thinly.', 'Gewürzte Hähnchenbrust saftig braten, kurz ruhen lassen und in Streifen schneiden.'],
      [4, 'Toss finely shredded cabbage and carrot with yogurt and lime juice.', 'Rotkohl und Karotte mit Joghurt und Limette zum Slaw mischen.'],
      [2, 'Spread mashed avocado on wraps, pile chicken and slaw inside, and roll tightly.', 'Wraps mit Avocado bestreichen, Hähnchen und Slaw einfüllen und aufrollen.']
    ]
  },
  {
    id: 'orig-cauliflower-shawarma-pita',
    en: 'Spiced Roasted Cauliflower Shawarma Pitas',
    de: 'Gewürz-Blumenkohl-Shawarma im Pitabrot',
    cuisine: 'Levantine',
    family: 'flatbread_wrap_taco',
    protein: 'plant',
    meals: ['lunch', 'dinner'],
    weather: 'mild',
    effort: 'medium',
    taste: 'smoky',
    techEn: 'High-Heat Roast',
    techDe: 'Heißrösten',
    kcal: 470, p: 16, c: 58, f: 19,
    ings: [
      [450, 'g', 'cauliflower florets', 'Blumenkohlröschen', 'produce'],
      [2, 'pcs', 'pita breads', 'Pitabrote', 'dry_goods'],
      [140, 'g', 'chickpeas', 'Kichererbsen', 'dry_goods'],
      [2, 'tbsp', 'tahini', 'Tahin', 'dry_goods'],
      [1, 'tbsp', 'shawarma spice blend', 'Shawarma-Gewürz', 'spices'],
      [100, 'g', 'pickled red cabbage', 'eingelegter Rotkohl', 'produce']
    ],
    steps: [
      [22, 'Roast cauliflower and chickpeas with shawarma spices and olive oil at 220°C until charred.', 'Blumenkohl und Kichererbsen mit Gewürzen bei 220 °C rösten.'],
      [3, 'Whisk tahini with lemon juice, garlic, and warm water until pourable.', 'Tahin mit Zitrone, Knoblauch und warmem Wasser glatt rühren.'],
      [2, 'Stuff warm pitas with roasted cauliflower, pickled cabbage, and tahini drizzle.', 'Warme Pitas mit Blumenkohl, Rotkohl und Tahinsauce füllen.']
    ]
  },
  {
    id: 'orig-italian-orzo-pesto-bowl',
    en: 'Basil Pesto Orzo with Charred Courgette & Pine Nuts',
    de: 'Basilikum-Pesto-Orzo mit gegrillter Zucchini & Pinienkernen',
    cuisine: 'Italian',
    family: 'pasta_noodle',
    protein: 'plant',
    meals: ['lunch', 'dinner'],
    weather: 'hot',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'Boil & Toss',
    techDe: 'Kochen & Schwenken',
    kcal: 540, p: 18, c: 62, f: 24,
    ings: [
      [160, 'g', 'orzo pasta', 'Orzo-Nudeln', 'dry_goods'],
      [2, 'pcs', 'courgettes', 'Zucchini', 'produce'],
      [30, 'g', 'fresh basil', 'Basilikum', 'produce'],
      [30, 'g', 'pine nuts', 'Pinienkerne', 'dry_goods'],
      [40, 'g', 'parmesan', 'Parmesan', 'dry_goods'],
      [150, 'g', 'cherry tomatoes', 'Kirschtomaten', 'produce'],
      [2, 'tbsp', 'olive oil', 'Olivenöl', 'dry_goods']
    ],
    steps: [
      [9, 'Boil orzo al dente; char sliced courgettes in a hot skillet.', 'Orzo al dente kochen und Zucchinischeiben heiß anrösten.'],
      [3, 'Blend basil, toasted pine nuts, parmesan, garlic, and olive oil into bright pesto.', 'Basilikum, Pinienkerne, Parmesan, Knoblauch und Öl zu Pesto mixen.'],
      [2, 'Toss warm orzo with pesto, charred courgette, and halved cherry tomatoes.', 'Orzo mit Pesto, Zucchini und Kirschtomaten schwenken.']
    ]
  },
  {
    id: 'orig-moroccan-couscous-harissa-bowl',
    en: 'Moroccan Spiced Couscous with Apricots & Chickpeas',
    de: 'Marokkanischer Gewürz-Couscous mit Aprikosen & Kichererbsen',
    cuisine: 'Moroccan',
    family: 'grain_risotto_rice',
    protein: 'legume',
    meals: ['lunch', 'dinner'],
    weather: 'mild',
    effort: 'quick',
    taste: 'bright',
    techEn: 'Steam & Fluff',
    techDe: 'Quellen & Auflockern',
    kcal: 490, p: 17, c: 72, f: 14,
    ings: [
      [150, 'g', 'whole-wheat couscous', 'Vollkorn-Couscous', 'dry_goods'],
      [240, 'g', 'cooked chickpeas', 'gekochte Kichererbsen', 'dry_goods'],
      [50, 'g', 'dried apricots', 'getrocknete Aprikosen', 'dry_goods'],
      [1, 'pcs', 'zucchini', 'Zucchini', 'produce'],
      [30, 'g', 'toasted almonds', 'geröstete Mandeln', 'dry_goods'],
      [1, 'tsp', 'ras el hanout', 'Ras el Hanout', 'spices'],
      [15, 'g', 'fresh mint', 'Minze', 'produce']
    ],
    steps: [
      [6, 'Steep couscous in hot vegetable broth with ras el hanout for 5 minutes, then fluff.', 'Couscous in heißer Brühe mit Ras el Hanout 5 Minuten quellen lassen.'],
      [7, 'Sauté diced zucchini, chickpeas, and chopped apricots until fragrant.', 'Zucchiniwürfel, Kichererbsen und Aprikosen aromatisch anbraten.'],
      [2, 'Fold into couscous with toasted almonds, mint, and lemon juice.', 'Unter den Couscous heben und mit Mandeln, Minze und Zitrone servieren.']
    ]
  },
  {
    id: 'orig-caprese-focaccia-tartine',
    en: 'Grilled Peach, Mozzarella & Prosciutto Focaccia',
    de: 'Gegrillter Pfirsich-Mozzarella-Focaccia mit Prosciutto',
    cuisine: 'Italian',
    family: 'flatbread_wrap_taco',
    protein: 'pork',
    meals: ['lunch'],
    weather: 'hot',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'Grill & Layer',
    techDe: 'Grillen & Belegen',
    kcal: 540, p: 28, c: 46, f: 27,
    ings: [
      [160, 'g', 'rosemary focaccia', 'Rosmarin-Focaccia', 'dry_goods'],
      [2, 'pcs', 'ripe peaches', 'reife Pfirsiche', 'produce'],
      [125, 'g', 'buffalo mozzarella', 'Büffelmozzarella', 'dry_goods'],
      [60, 'g', 'prosciutto', 'Prosciutto', 'butchery'],
      [50, 'g', 'arugula', 'Rucola', 'produce'],
      [1, 'tbsp', 'balsamic glaze', 'Balsamico-Creme', 'dry_goods']
    ],
    steps: [
      [4, 'Char peach wedges and split focaccia in a hot grill pan.', 'Pfirsichspalten und Focaccia in der Grillpfanne anrösten.'],
      [3, 'Layer arugula, torn mozzarella, prosciutto ribbons, and warm peaches on focaccia.', 'Rucola, Mozzarella, Prosciutto und gegrillte Pfirsiche auflegen.'],
      [1, 'Finish with black pepper and a touch of balsamic glaze.', 'Mit Pfeffer und Balsamico-Creme vollenden.']
    ]
  },
  {
    id: 'orig-seared-halloumi-watermelon-salad',
    en: 'Charred Halloumi, Watermelon & Mint Grain Salad',
    de: 'Gegrillter Halloumi-Wassermelonen-Salat mit Minze',
    cuisine: 'Greek',
    family: 'salad_bowl',
    protein: 'dairy_veg',
    meals: ['lunch'],
    weather: 'hot',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'Griddle & Toss',
    techDe: 'Grillen & Schwenken',
    kcal: 470, p: 24, c: 34, f: 26,
    ings: [
      [200, 'g', 'halloumi cheese', 'Halloumi', 'dry_goods'],
      [350, 'g', 'watermelon', 'Wassermelone', 'produce'],
      [150, 'g', 'cucumber', 'Gurke', 'produce'],
      [30, 'g', 'pumpkin seeds', 'Kürbiskerne', 'dry_goods'],
      [20, 'g', 'fresh mint', 'Minze', 'produce'],
      [1, 'pcs', 'lime', 'Limette', 'produce']
    ],
    steps: [
      [4, 'Cube watermelon and cucumber; toss gently with lime juice and olive oil.', 'Wassermelone und Gurke würfeln und mit Limettensaft und Öl mischen.'],
      [5, 'Sear halloumi until deep golden crusts form on both sides.', 'Halloumi goldbraun und knusprig anbraten.'],
      [2, 'Arrange warm halloumi over chilled salad; scatter mint and toasted pumpkin seeds.', 'Warmen Halloumi auf dem Salat anrichten und mit Minze und Kernen bestreuen.']
    ]
  },
  {
    id: 'orig-teriyaki-salmon-rice-bowl',
    en: 'Glazed Teriyaki Salmon & Broccoli Rice Bowl',
    de: 'Glasierter Teriyaki-Lachs auf Brokkoli-Reisbowl',
    cuisine: 'Japanese',
    family: 'seafood_pan',
    protein: 'fish',
    meals: ['lunch', 'dinner'],
    weather: 'mild',
    effort: 'quick',
    taste: 'umami',
    techEn: 'Pan-Glaze',
    techDe: 'Pfannen-Glasieren',
    kcal: 580, p: 39, c: 56, f: 22,
    ings: [
      [280, 'g', 'salmon fillet', 'Lachsfilet', 'butchery'],
      [150, 'g', 'jasmine rice', 'Jasminreis', 'dry_goods'],
      [250, 'g', 'broccoli florets', 'Brokkoliröschen', 'produce'],
      [2, 'tbsp', 'soy sauce', 'Sojasauce', 'dry_goods'],
      [1.5, 'tbsp', 'mirin', 'Mirin', 'dry_goods'],
      [1, 'tbsp', 'sesame seeds', 'Sesam', 'spices']
    ],
    steps: [
      [14, 'Steam rice and steam-roast broccoli florets until tender-crisp.', 'Reis dämpfen und Brokkoli bissfest garen.'],
      [7, 'Pan-sear salmon skin-side down, then glaze with soy sauce, mirin, and ginger.', 'Lachs auf der Hautseite knusprig braten und mit Soja-Mirin-Ingwer glasieren.'],
      [2, 'Serve glazed salmon over rice and broccoli with toasted sesame seeds.', 'Glasierten Lachs auf Reis und Brokkoli mit Sesam anrichten.']
    ]
  },
  {
    id: 'orig-levantine-fattoush-chickpeas',
    en: 'Crispy Pita Fattoush with Sumac & Spiced Chickpeas',
    de: 'Sumach-Fattoush mit knuspriger Pita & Kichererbsen',
    cuisine: 'Levantine',
    family: 'salad_bowl',
    protein: 'legume',
    meals: ['lunch'],
    weather: 'hot',
    effort: 'quick',
    taste: 'bright',
    techEn: 'Crisp & Toss',
    techDe: 'Rösten & Mischen',
    kcal: 450, p: 16, c: 54, f: 19,
    ings: [
      [1, 'pcs', 'romaine lettuce', 'Romanasalat', 'produce'],
      [200, 'g', 'tomatoes', 'Tomaten', 'produce'],
      [150, 'g', 'cucumber', 'Gurke', 'produce'],
      [180, 'g', 'chickpeas', 'Kichererbsen', 'dry_goods'],
      [2, 'pcs', 'pita breads', 'Pitabrote', 'dry_goods'],
      [1.5, 'tsp', 'sumac', 'Sumach', 'spices'],
      [1, 'tbsp', 'pomegranate molasses', 'Granatapfelsirup', 'dry_goods']
    ],
    steps: [
      [7, 'Toast torn pita pieces and chickpeas with olive oil and sumac until crisp.', 'Pitastücke und Kichererbsen mit Öl und Sumach knusprig rösten.'],
      [4, 'Whisk olive oil, lemon juice, pomegranate molasses, and sumac.', 'Olivenöl, Zitrone, Granatapfelsirup und Sumach zum Dressing verrühren.'],
      [2, 'Toss crisp romaine, tomatoes, cucumber, radishes, and warm pita chips with dressing.', 'Salat, Gemüse und warme Pita-Chips mit dem Dressing mischen.']
    ]
  },
  {
    id: 'orig-korean-tuna-kimbap-bowl',
    en: 'Deconstructed Sesame Tuna Kimbap Rice Bowl',
    de: 'Sesam-Thunfisch-Kimbap-Bowl mit Gurke & Nori',
    cuisine: 'Korean',
    family: 'grain_risotto_rice',
    protein: 'fish',
    meals: ['lunch'],
    weather: 'hot',
    effort: 'quick',
    taste: 'umami',
    techEn: 'Season & Assemble',
    techDe: 'Würzen & Schichten',
    kcal: 510, p: 32, c: 58, f: 16,
    ings: [
      [150, 'g', 'short-grain rice', 'Rundkornreis', 'dry_goods'],
      [200, 'g', 'pole-caught tuna', 'Thunfisch im eigenen Saft', 'butchery'],
      [1, 'pcs', 'carrot', 'Karotte', 'produce'],
      [120, 'g', 'cucumber', 'Gurke', 'produce'],
      [2, 'sheets', 'roasted nori', 'geröstete Nori-Blätter', 'dry_goods'],
      [1, 'tbsp', 'sesame oil', 'Sesamöl', 'dry_goods'],
      [60, 'g', 'kimchi', 'Kimchi', 'produce']
    ],
    steps: [
      [14, 'Cook rice and season lightly with sesame oil and sea salt.', 'Reis kochen und mit Sesamöl und Salz abschmecken.'],
      [4, 'Flake tuna with a spoon of yogurt and sesame; julienne carrot and cucumber.', 'Thunfisch mit etwas Joghurt und Sesam mischen; Karotte und Gurke fein stiften.'],
      [2, 'Serve rice topped with tuna, crunchy vegetables, kimchi, and crumbled nori.', 'Reis mit Thunfisch, Gemüse, Kimchi und zerzupftem Nori anrichten.']
    ]
  },
  {
    id: 'orig-quinoa-tabbouleh-grilled-shrimp',
    en: 'Herb Quinoa Tabbouleh with Garlic Lime Prawns',
    de: 'Kräuter-Quinoa-Taboulé mit Knoblauch-Limetten-Garnelen',
    cuisine: 'Levantine',
    family: 'seafood_pan',
    protein: 'seafood',
    meals: ['lunch', 'dinner'],
    weather: 'hot',
    effort: 'quick',
    taste: 'bright',
    techEn: 'Flash Sear',
    techDe: 'Kurzbraten',
    kcal: 470, p: 34, c: 44, f: 18,
    ings: [
      [260, 'g', 'king prawns', 'Riesengarnelen', 'butchery'],
      [120, 'g', 'quinoa', 'Quinoa', 'dry_goods'],
      [40, 'g', 'flat-leaf parsley', 'glatte Petersilie', 'produce'],
      [15, 'g', 'fresh mint', 'Minze', 'produce'],
      [180, 'g', 'tomatoes', 'Tomaten', 'produce'],
      [2, 'cloves', 'garlic', 'Knoblauch', 'produce'],
      [1, 'pcs', 'lime', 'Limette', 'produce']
    ],
    steps: [
      [14, 'Simmer quinoa and cool slightly; fold in abundant chopped parsley, mint, diced tomatoes, and olive oil.', 'Quinoa garen und mit reichlich Petersilie, Minze, Tomaten und Olivenöl mischen.'],
      [4, 'Flash-sear prawns with garlic and lime juice for 2 minutes per side until pink.', 'Garnelen mit Knoblauch und Limettensaft je Seite 2 Minuten scharf anbraten.'],
      [2, 'Crown herb tabbouleh with sizzling garlic prawns.', 'Garnelen direkt auf dem Kräuter-Taboulé anrichten.']
    ]
  },
  {
    id: 'orig-smoky-black-bean-quesadilla',
    en: 'Charred Corn, Black Bean & Spinach Quesadillas',
    de: 'Knusprige Mais-Bohnen-Spinat-Quesadillas',
    cuisine: 'Mexican',
    family: 'flatbread_wrap_taco',
    protein: 'legume',
    meals: ['lunch', 'dinner'],
    weather: 'mild',
    effort: 'quick',
    taste: 'smoky',
    techEn: 'Griddle Crisp',
    techDe: 'Pfannen-Rösten',
    kcal: 540, p: 24, c: 58, f: 23,
    ings: [
      [2, 'pcs', 'whole-wheat tortillas', 'Vollkorn-Tortillas', 'dry_goods'],
      [200, 'g', 'black beans', 'schwarze Bohnen', 'dry_goods'],
      [120, 'g', 'sweet corn', 'Mais', 'produce'],
      [80, 'g', 'baby spinach', 'Babyspinat', 'produce'],
      [80, 'g', 'grated cheddar', 'geriebener Cheddar', 'dry_goods'],
      [1, 'tsp', 'ground cumin', 'Kreuzkümmel', 'spices'],
      [1, 'pcs', 'lime', 'Limette', 'produce']
    ],
    steps: [
      [5, 'Sauté corn, black beans, spinach, and cumin until wilted and smoky.', 'Mais, schwarze Bohnen, Spinat und Kreuzkümmel kurz anbraten.'],
      [6, 'Fill tortillas with bean mixture and cheese, fold, and toast crisp on both sides.', 'Tortillas mit Bohnenmix und Käse füllen, klappen und beidseitig kross braten.'],
      [2, 'Slice into wedges and serve with fresh lime.', 'In Ecken schneiden und mit Limette servieren.']
    ]
  },
  {
    id: 'orig-roasted-cauliflower-tahini-salad',
    en: 'Warm Za’atar Cauliflower, Lentil & Herb Salad',
    de: 'Warmer Za’atar-Blumenkohl-Linsensalat',
    cuisine: 'Levantine',
    family: 'salad_bowl',
    protein: 'legume',
    meals: ['lunch', 'dinner'],
    weather: 'cold',
    effort: 'medium',
    taste: 'umami',
    techEn: 'Roast & Drizzle',
    techDe: 'Rösten & Beträufeln',
    kcal: 470, p: 20, c: 46, f: 22,
    ings: [
      [400, 'g', 'cauliflower', 'Blumenkohl', 'produce'],
      [200, 'g', 'cooked green lentils', 'gekochte grüne Linsen', 'dry_goods'],
      [2, 'tbsp', 'tahini', 'Tahin', 'dry_goods'],
      [1, 'tbsp', 'zaatar', 'Za’atar', 'spices'],
      [30, 'g', 'pomegranate seeds', 'Granatapfelkerne', 'produce'],
      [25, 'g', 'fresh parsley', 'Petersilie', 'produce']
    ],
    steps: [
      [22, 'Roast cauliflower florets with olive oil and za’atar at 215°C until deeply caramelized.', 'Blumenkohl mit Öl und Za’atar bei 215 °C goldbraun rösten.'],
      [3, 'Warm lentils and toss with chopped parsley and lemon juice.', 'Linsen erwärmen und mit Petersilie und Zitronensaft anmachen.'],
      [2, 'Top lentils with roasted cauliflower, lemon-tahini drizzle, and pomegranate.', 'Blumenkohl auf den Linsen anrichten und mit Tahin und Granatapfel toppen.']
    ]
  },
  {
    id: 'orig-german-flammkuchen-leek',
    en: 'Alsatian Whole-Grain Flammkuchen with Leek & Pear',
    de: 'Elsässer Vollkorn-Flammkuchen mit Lauch, Birne & Walnuss',
    cuisine: 'German',
    family: 'flatbread_wrap_taco',
    protein: 'dairy_veg',
    meals: ['lunch', 'dinner'],
    weather: 'cold',
    effort: 'medium',
    taste: 'comforting',
    techEn: 'High-Heat Bake',
    techDe: 'Steinofen-Backen',
    kcal: 550, p: 18, c: 60, f: 26,
    ings: [
      [180, 'g', 'whole-wheat flour', 'Vollkornmehl', 'dry_goods'],
      [150, 'g', 'creme fraiche', 'Crème fraîche', 'dry_goods'],
      [1, 'pcs', 'leek', 'Lauch', 'produce'],
      [1, 'pcs', 'pear', 'Birne', 'produce'],
      [40, 'g', 'walnuts', 'Walnüsse', 'dry_goods'],
      [10, 'g', 'fresh thyme', 'Thymian', 'produce']
    ],
    steps: [
      [8, 'Knead flour, 90 ml water, 1 tbsp oil, and salt into a thin rolled flatbread.', 'Mehl, Wasser, Öl und Salz zu einem hauchdünnen Fladen ausrollen.'],
      [4, 'Spread crème fraîche, scatter thinly sliced leek, pear, thyme, and walnuts.', 'Mit Crème fraîche bestreichen und mit Lauch, Birne, Thymian und Walnüssen belegen.'],
      [14, 'Bake at 235°C until edges are blistered and crisp.', 'Bei 235 °C knusprig und goldbraun backen.']
    ]
  }
];
