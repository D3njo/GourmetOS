/**
 * Original GourmetOS Chef Collection — Part 3:
 * 30 Mild & Warm-Weather Global Dinners + 10 Balanced Snacks (40 recipes, EN + DE)
 */

module.exports = [
  // ======================== MILD & WARM GLOBAL DINNERS (30) ========================
  {
    id: 'orig-peruvian-sea-bass-ceviche',
    en: 'Peruvian Lime-Cured Sea Bass Ceviche with Sweet Potato',
    de: 'Peruanisches Wolfsbarsch-Ceviche mit Süßkartoffel',
    cuisine: 'Peruvian',
    family: 'salad_bowl',
    protein: 'fish',
    meals: ['dinner', 'lunch'],
    weather: 'hot',
    effort: 'quick',
    taste: 'bright',
    techEn: 'Citrus Cure',
    techDe: 'Zitrus-Beizen',
    kcal: 450, p: 36, c: 44, f: 12,
    ings: [
      [300, 'g', 'very fresh sea bass fillet', 'frisches Wolfsbarschfilet', 'butchery'],
      [4, 'pcs', 'limes', 'Limetten', 'produce'],
      [250, 'g', 'sweet potato', 'Süßkartoffel', 'produce'],
      [0.5, 'pcs', 'red onion', 'rote Zwiebel', 'produce'],
      [1, 'pcs', 'red chili', 'rote Chili', 'produce'],
      [100, 'g', 'sweet corn', 'Mais', 'produce'],
      [15, 'g', 'fresh coriander or parsley', 'Koriander oder Petersilie', 'produce']
    ],
    steps: [
      [14, 'Boil sliced sweet potato and corn until tender; cool slightly.', 'Süßkartoffelscheiben und Mais garen und leicht abkühlen lassen.'],
      [8, 'Cube chilled sea bass, toss with sea salt, sliced red onion, chili, and fresh lime juice; cure 6–8 minutes.', 'Wolfsbarsch würfeln, mit Salz, Zwiebel, Chili und Limettensaft 6–8 Minuten beizen.'],
      [2, 'Plate immediately with sweet potato, corn, and herbs.', 'Sofort mit Süßkartoffel, Mais und Kräutern servieren.']
    ]
  },
  {
    id: 'orig-sicilian-caponata-rigatoni',
    en: 'Sicilian Sweet-Sour Caponata Rigatoni with Pine Nuts',
    de: 'Sizilianische Caponata-Rigatoni mit Pinienkernen',
    cuisine: 'Italian',
    family: 'pasta_noodle',
    protein: 'plant',
    meals: ['dinner', 'lunch'],
    weather: 'mild',
    effort: 'medium',
    taste: 'bright',
    techEn: 'Braise & Toss',
    techDe: 'Schmoren & Schwenken',
    kcal: 560, p: 17, c: 76, f: 20,
    ings: [
      [180, 'g', 'rigatoni', 'Rigatoni', 'dry_goods'],
      [1, 'pcs', 'aubergine', 'Aubergine', 'produce'],
      [2, 'stalks', 'celery', 'Staudensellerie', 'produce'],
      [300, 'g', 'plum tomatoes', 'Tomaten', 'produce'],
      [2, 'tbsp', 'capers', 'Kapern', 'dry_goods'],
      [40, 'g', 'green olives', 'grüne Oliven', 'dry_goods'],
      [25, 'g', 'pine nuts', 'Pinienkerne', 'dry_goods']
    ],
    steps: [
      [12, 'Sauté diced aubergine and celery in olive oil until caramelized.', 'Aubergine und Sellerie in Olivenöl goldbraun braten.'],
      [10, 'Add tomatoes, olives, capers, and a splash of red wine vinegar; simmer agrodolce.', 'Tomaten, Oliven, Kapern und Rotweinessig süß-sauer einkochen.'],
      [8, 'Toss al dente rigatoni with caponata, basil, and toasted pine nuts.', 'Rigatoni al dente mit Caponata, Basilikum und Pinienkernen schwenken.']
    ]
  },
  {
    id: 'orig-thai-green-curry-veg-tofu',
    en: 'Vibrant Thai Green Curry with Crispy Tofu & Snap Peas',
    de: 'Grünes Thai-Curry mit knusprigem Tofu & Zuckerschoten',
    cuisine: 'Thai',
    family: 'curry_braise',
    protein: 'tofu',
    meals: ['dinner'],
    weather: 'mild',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'Fragrant Simmer',
    techDe: 'Aromatisches Köcheln',
    kcal: 560, p: 24, c: 58, f: 25,
    ings: [
      [260, 'g', 'firm tofu', 'fester Tofu', 'dry_goods'],
      [250, 'ml', 'coconut milk', 'Kokosmilch', 'dry_goods'],
      [2, 'tbsp', 'green curry paste', 'grüne Currypaste', 'spices'],
      [150, 'g', 'sugar snap peas', 'Zuckerschoten', 'produce'],
      [1, 'pcs', 'courgette', 'Zucchini', 'produce'],
      [140, 'g', 'jasmine rice', 'Jasminreis', 'dry_goods'],
      [15, 'g', 'thai basil', 'Thai-Basilikum', 'produce']
    ],
    steps: [
      [6, 'Sear tofu cubes crisp; bloom green curry paste in coconut cream.', 'Tofu kross braten; grüne Currypaste in Kokoscreme anrösten.'],
      [8, 'Simmer remaining coconut milk, sliced courgette, and tofu until tender.', 'Kokosmilch, Zucchini und Tofu kurz köcheln lassen.'],
      [3, 'Fold in crisp snap peas, lime juice, and Thai basil; serve over jasmine rice.', 'Zuckerschoten, Limettensaft und Thai-Basilikum unterheben und mit Reis servieren.']
    ]
  },
  {
    id: 'orig-grilled-seabass-salsa-verde',
    en: 'Crispy-Skin Sea Bass with Herb Salsa Verde & Fennel',
    de: 'Knuspriger Wolfsbarsch mit Kräuter-Salsa-Verde & Fenchel',
    cuisine: 'Italian',
    family: 'seafood_pan',
    protein: 'fish',
    meals: ['dinner'],
    weather: 'hot',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'Skin-Crisp Sear',
    techDe: 'Auf der Haut Braten',
    kcal: 490, p: 40, c: 24, f: 25,
    ings: [
      [300, 'g', 'sea bass fillets', 'Wolfsbarschfilets', 'butchery'],
      [1, 'pcs', 'fennel bulb', 'Fenchel', 'produce'],
      [25, 'g', 'parsley and basil', 'Petersilie & Basilikum', 'produce'],
      [1, 'tbsp', 'capers', 'Kapern', 'dry_goods'],
      [200, 'g', 'baby potatoes', 'Drillinge', 'produce'],
      [1, 'pcs', 'lemon', 'Zitrone', 'produce']
    ],
    steps: [
      [12, 'Boil baby potatoes; chop herbs, capers, garlic, lemon, and olive oil into bright salsa verde.', 'Kartoffeln kochen; Kräuter, Kapern, Knoblauch, Zitrone und Öl zur Salsa Verde mischen.'],
      [5, 'Pan-sear sea bass skin-side down pressing gently until shatteringly crisp, then flip 1 minute.', 'Wolfsbarsch auf der Hautseite knusprig braten, kurz wenden.'],
      [2, 'Plate with shaved fennel salad, warm potatoes, and generous salsa verde.', 'Mit Fenchelsalat, Kartoffeln und Salsa Verde anrichten.']
    ]
  },
  {
    id: 'orig-tandoori-cauliflower-steaks',
    en: 'Tandoori Spiced Cauliflower Steaks & Mint Raita',
    de: 'Tandoori-Blumenkohlsteaks mit Minz-Raita & Kichererbsen',
    cuisine: 'Indian',
    family: 'roast_bake',
    protein: 'plant',
    meals: ['dinner', 'lunch'],
    weather: 'mild',
    effort: 'medium',
    taste: 'smoky',
    techEn: 'Char & Roast',
    techDe: 'Anrösten & Backen',
    kcal: 460, p: 19, c: 48, f: 21,
    ings: [
      [1, 'pcs', 'large cauliflower head', 'großer Blumenkohl', 'produce'],
      [150, 'g', 'greek yogurt', 'griechischer Joghurt', 'dry_goods'],
      [180, 'g', 'chickpeas', 'Kichererbsen', 'dry_goods'],
      [1.5, 'tbsp', 'tandoori spice mix', 'Tandoori-Gewürz', 'spices'],
      [100, 'g', 'cucumber', 'Gurke', 'produce'],
      [15, 'g', 'fresh mint', 'Minze', 'produce'],
      [1, 'pcs', 'lime', 'Limette', 'produce']
    ],
    steps: [
      [5, 'Cut cauliflower into thick steaks; brush with yogurt, tandoori spice, and oil.', 'Blumenkohl in dicke Scheiben schneiden und mit Gewürz-Joghurt bestreichen.'],
      [24, 'Roast cauliflower steaks and chickpeas at 215°C until charred at edges.', 'Blumenkohlsteaks und Kichererbsen bei 215 °C kross rösten.'],
      [3, 'Serve with cool grated-cucumber mint raita and lime wedges.', 'Mit Gurken-Minz-Raita und Limette servieren.']
    ]
  },
  {
    id: 'orig-baja-grilled-fish-tacos',
    en: 'Charred Lime Cod Tacos with Mango Slaw',
    de: 'Gegrillte Limetten-Kabeljau-Tacos mit Mango-Slaw',
    cuisine: 'Mexican',
    family: 'flatbread_wrap_taco',
    protein: 'fish',
    meals: ['dinner', 'lunch'],
    weather: 'hot',
    effort: 'quick',
    taste: 'bright',
    techEn: 'Sear & Assemble',
    techDe: 'Braten & Belegen',
    kcal: 500, p: 36, c: 54, f: 16,
    ings: [
      [280, 'g', 'cod fillet', 'Kabeljaufilet', 'butchery'],
      [6, 'pcs', 'corn tortillas', 'Maistortillas', 'dry_goods'],
      [0.5, 'pcs', 'ripe mango', 'reife Mango', 'produce'],
      [150, 'g', 'red cabbage', 'Rotkohl', 'produce'],
      [1, 'pcs', 'avocado', 'Avocado', 'produce'],
      [2, 'pcs', 'limes', 'Limetten', 'produce'],
      [1, 'tsp', 'smoked paprika', 'geräuchertes Paprikapulver', 'spices']
    ],
    steps: [
      [5, 'Toss shredded red cabbage and diced mango with lime juice and a pinch of salt.', 'Rotkohl und Mangowürfel mit Limettensaft zum Slaw mischen.'],
      [6, 'Sear cumin-paprika dusted cod until flaky; warm corn tortillas.', 'Gewürzten Kabeljau braten und Maistortillas kurz erwärmen.'],
      [2, 'Fill tortillas with flaked fish, mango slaw, and sliced avocado.', 'Tortillas mit Fisch, Mango-Slaw und Avocado belegen.']
    ]
  },
  {
    id: 'orig-vietnamese-lemongrass-tofu-stirfry',
    en: 'Caramelized Lemongrass & Chili Tofu Wok',
    de: 'Karamellisierter Zitronengras-Chili-Tofu aus dem Wok',
    cuisine: 'Vietnamese',
    family: 'stir_fry_wok',
    protein: 'tofu',
    meals: ['dinner', 'lunch'],
    weather: 'hot',
    effort: 'quick',
    taste: 'bright',
    techEn: 'Wok Glaze',
    techDe: 'Wok-Glasieren',
    kcal: 520, p: 24, c: 64, f: 18,
    ings: [
      [280, 'g', 'extra-firm tofu', 'extra fester Tofu', 'dry_goods'],
      [2, 'stalks', 'lemongrass', 'Zitronengras', 'produce'],
      [150, 'g', 'green beans', 'grüne Bohnen', 'produce'],
      [1, 'pcs', 'red bell pepper', 'rote Paprika', 'produce'],
      [140, 'g', 'jasmine rice', 'Jasminreis', 'dry_goods'],
      [2, 'tbsp', 'soy sauce', 'Sojasauce', 'dry_goods'],
      [1, 'pcs', 'lime', 'Limette', 'produce']
    ],
    steps: [
      [14, 'Steam jasmine rice; press and cube tofu.', 'Jasminreis dämpfen und Tofu würfeln.'],
      [8, 'Crisp tofu in a hot wok, then toss with minced lemongrass, garlic, chili, green beans, and pepper.', 'Tofu kross braten, mit Zitronengras, Knoblauch, Chili, Bohnen und Paprika schwenken.'],
      [2, 'Glaze with soy sauce and lime juice; serve over steamed rice.', 'Mit Sojasauce und Limette glasieren und auf Reis anrichten.']
    ]
  },
  {
    id: 'orig-chimichurri-flank-steak',
    en: 'Seared Chimichurri Flank Steak & Charred Peppers',
    de: 'Gegrilltes Flanksteak mit Chimichurri & Röstpaprika',
    cuisine: 'Argentinian',
    family: 'grill_sear',
    protein: 'beef',
    meals: ['dinner'],
    weather: 'hot',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'High-Heat Grill',
    techDe: 'Scharfes Grillen',
    kcal: 560, p: 44, c: 24, f: 32,
    ings: [
      [320, 'g', 'flank steak', 'Flanksteak', 'butchery'],
      [30, 'g', 'flat-leaf parsley', 'glatte Petersilie', 'produce'],
      [2, 'pcs', 'sweet pointed peppers', 'Spitzpaprika', 'produce'],
      [200, 'g', 'sweet corn', 'Maiskolben', 'produce'],
      [2, 'cloves', 'garlic', 'Knoblauch', 'produce'],
      [1, 'tbsp', 'red wine vinegar', 'Rotweinessig', 'dry_goods'],
      [3, 'tbsp', 'olive oil', 'Olivenöl', 'dry_goods']
    ],
    steps: [
      [5, 'Finely chop parsley, oregano, garlic, chili flakes, red wine vinegar, and olive oil for chimichurri.', 'Petersilie, Oregano, Knoblauch, Chili, Essig und Öl zum Chimichurri hacken.'],
      [8, 'Sear steak 3–4 minutes per side to medium-rare alongside peppers and corn; rest 5 minutes.', 'Steak je Seite 3–4 Minuten braten, Gemüse mitrösten und Fleisch ruhen lassen.'],
      [2, 'Slice steak thinly against the grain and spoon vibrant chimichurri over top.', 'Gegen die Faser aufschneiden und mit Chimichurri servieren.']
    ]
  },
  {
    id: 'orig-lemon-artichoke-linguine',
    en: 'Amalfi Lemon, Artichoke & Pistachio Linguine',
    de: 'Amalfi-Zitronen-Artischocken-Linguine mit Pistazien',
    cuisine: 'Italian',
    family: 'pasta_noodle',
    protein: 'plant',
    meals: ['dinner', 'lunch'],
    weather: 'hot',
    effort: 'quick',
    taste: 'bright',
    techEn: 'Emulsify & Toss',
    techDe: 'Emulgieren & Schwenken',
    kcal: 560, p: 18, c: 74, f: 21,
    ings: [
      [180, 'g', 'linguine', 'Linguine', 'dry_goods'],
      [200, 'g', 'artichoke hearts', 'Artischockenherzen', 'produce'],
      [1, 'pcs', 'organic lemon', 'Bio-Zitrone', 'produce'],
      [30, 'g', 'pistachios', 'Pistazien', 'dry_goods'],
      [40, 'g', 'parmesan', 'Parmesan', 'dry_goods'],
      [60, 'g', 'arugula', 'Rucola', 'produce'],
      [2, 'tbsp', 'olive oil', 'Olivenöl', 'dry_goods']
    ],
    steps: [
      [9, 'Boil linguine al dente; sauté quartered artichokes with garlic in olive oil.', 'Linguine al dente kochen und Artischocken mit Knoblauch anbraten.'],
      [3, 'Toss pasta with artichokes, lemon zest, juice, pasta water, and parmesan until silky.', 'Pasta mit Artischocken, Zitrone, Kochwasser und Parmesan cremig schwenken.'],
      [1, 'Fold in arugula and crushed toasted pistachios.', 'Rucola und geröstete Pistazien unterheben.']
    ]
  },
  {
    id: 'orig-garlic-prawn-saffron-paella',
    en: 'Saffron Prawn & Artichoke Skillet Paella',
    de: 'Safran-Garnelen-Paella mit Artischocken & Erbsen',
    cuisine: 'Spanish',
    family: 'grain_risotto_rice',
    protein: 'seafood',
    meals: ['dinner'],
    weather: 'hot',
    effort: 'elaborate',
    taste: 'smoky',
    techEn: 'Socarrat Pan',
    techDe: 'Paella-Pfanne',
    kcal: 580, p: 34, c: 72, f: 16,
    ings: [
      [180, 'g', 'bomba or arborio rice', 'Paellareis', 'dry_goods'],
      [260, 'g', 'king prawns', 'Riesengarnelen', 'butchery'],
      [150, 'g', 'artichoke hearts', 'Artischockenherzen', 'produce'],
      [100, 'g', 'green peas', 'Erbsen', 'produce'],
      [1, 'pinch', 'saffron threads', 'Safranfäden', 'spices'],
      [1, 'tsp', 'smoked paprika', 'geräuchertes Paprikapulver', 'spices'],
      [500, 'ml', 'seafood or vegetable stock', 'Fisch- oder Gemüsefond', 'dry_goods']
    ],
    steps: [
      [6, 'Steep saffron in warm stock; sauté soffritto of onion, garlic, grated tomato, and smoked paprika.', 'Safran im Fond ziehen lassen; Zwiebel, Knoblauch, Tomate und Paprika anschwitzen.'],
      [16, 'Spread rice evenly, pour in saffron stock, and simmer undisturbed until absorbed.', 'Reis gleichmäßig verteilen, Fond angießen und ohne Rühren garen.'],
      [5, 'Nestle prawns, artichokes, and peas on top until pink and bottom crisps into socarrat.', 'Garnelen, Artischocken und Erbsen auflegen und kurz fertig garen.']
    ]
  },
  {
    id: 'orig-greek-grilled-octopus-beans',
    en: 'Mediterranean Grilled Prawns, Fava Puree & Capers',
    de: 'Gegrillte Mittelmeer-Garnelen auf gelbem Erbsenpüree',
    cuisine: 'Greek',
    family: 'seafood_pan',
    protein: 'seafood',
    meals: ['dinner'],
    weather: 'hot',
    effort: 'medium',
    taste: 'bright',
    techEn: 'Simmer & Grill',
    techDe: 'Pürieren & Grillen',
    kcal: 510, p: 38, c: 46, f: 18,
    ings: [
      [280, 'g', 'king prawns', 'Riesengarnelen', 'butchery'],
      [150, 'g', 'yellow split peas', 'gelbe Schälerbsen', 'dry_goods'],
      [1, 'pcs', 'red onion', 'rote Zwiebel', 'produce'],
      [1, 'tbsp', 'capers', 'Kapern', 'dry_goods'],
      [1, 'pcs', 'lemon', 'Zitrone', 'produce'],
      [150, 'g', 'cherry tomatoes', 'Kirschtomaten', 'produce']
    ],
    steps: [
      [25, 'Simmer split peas with onion and thyme until soft; blend with olive oil and lemon into Santorini fava.', 'Schälerbsen weich kochen und mit Olivenöl und Zitrone zu Fava pürieren.'],
      [4, 'Sear prawns and cherry tomatoes on high heat with garlic and oregano.', 'Garnelen und Kirschtomaten mit Knoblauch und Oregano heiß braten.'],
      [2, 'Top warm fava puree with prawns, blistered tomatoes, capers, and red onion.', 'Garnelen, Tomaten und Kapern auf der warmen Fava anrichten.']
    ]
  },
  {
    id: 'orig-korean-gochujang-chicken-rice',
    en: 'Sticky Gochujang Glazed Chicken & Pickled Cucumber',
    de: 'Gochujang-Hähnchen mit Sesam-Gurkensalat & Reis',
    cuisine: 'Korean',
    family: 'stir_fry_wok',
    protein: 'chicken',
    meals: ['dinner'],
    weather: 'mild',
    effort: 'quick',
    taste: 'umami',
    techEn: 'Pan-Glaze',
    techDe: 'Pfannen-Glasieren',
    kcal: 570, p: 40, c: 60, f: 18,
    ings: [
      [300, 'g', 'chicken thigh', 'Hähnchenschenkel', 'butchery'],
      [1.5, 'tbsp', 'gochujang', 'Gochujang', 'spices'],
      [1, 'tbsp', 'honey', 'Honig', 'dry_goods'],
      [200, 'g', 'cucumber', 'Gurke', 'produce'],
      [140, 'g', 'jasmine rice', 'Jasminreis', 'dry_goods'],
      [1, 'tbsp', 'rice vinegar', 'Reisessig', 'dry_goods'],
      [1, 'tbsp', 'sesame seeds', 'Sesam', 'spices']
    ],
    steps: [
      [14, 'Steam rice; toss smashed cucumber with rice vinegar, salt, and sesame.', 'Reis dämpfen; Gurke mit Reisessig, Salz und Sesam marinieren.'],
      [8, 'Sear diced chicken until crisp, then glaze with gochujang, soy sauce, garlic, and honey.', 'Hähnchen kross anbraten und mit Gochujang, Sojasauce, Knoblauch und Honig glasieren.'],
      [2, 'Serve over rice alongside chilled crunchy cucumber.', 'Auf Reis mit kaltem Gurkensalat anrichten.']
    ]
  },
  {
    id: 'orig-french-ratatouille-halloumi',
    en: 'Provençal Tian Ratatouille with Crispy Herb Halloumi',
    de: 'Provenzalischer Ratatouille-Tian mit Kräuter-Halloumi',
    cuisine: 'French',
    family: 'roast_bake',
    protein: 'dairy_veg',
    meals: ['dinner'],
    weather: 'hot',
    effort: 'medium',
    taste: 'fresh',
    techEn: 'Oven Tian',
    techDe: 'Ofen-Tian',
    kcal: 490, p: 24, c: 32, f: 29,
    ings: [
      [1, 'pcs', 'courgette', 'Zucchini', 'produce'],
      [1, 'pcs', 'aubergine', 'Aubergine', 'produce'],
      [3, 'pcs', 'plum tomatoes', 'Strauchtomaten', 'produce'],
      [200, 'g', 'halloumi', 'Halloumi', 'dry_goods'],
      [1, 'tbsp', 'herbes de provence', 'Kräuter der Provence', 'spices'],
      [2, 'tbsp', 'olive oil', 'Olivenöl', 'dry_goods']
    ],
    steps: [
      [6, 'Thinly slice courgette, aubergine, and tomatoes and shingle tightly in a baking dish.', 'Gemüse dünn scheibeln und fächerförmig in einer Auflaufform schichten.'],
      [28, 'Drizzle with olive oil, garlic, and Provençal herbs; roast at 200°C until jammy.', 'Mit Olivenöl, Knoblauch und Kräutern bei 200 °C weich und aromatisch backen.'],
      [5, 'Pan-sear halloumi golden and serve alongside crusty bread or grains.', 'Halloumi goldbraun braten und zum Tian servieren.']
    ]
  },
  {
    id: 'orig-levantine-mujaddara-yogurt',
    en: 'Caramelized-Onion Lentil Mujaddara with Cucumber Yogurt',
    de: 'Levante-Mujaddara aus Linsen, Reis & knusprigen Zwiebeln',
    cuisine: 'Levantine',
    family: 'grain_risotto_rice',
    protein: 'legume',
    meals: ['dinner', 'lunch'],
    weather: 'mild',
    effort: 'medium',
    taste: 'umami',
    techEn: 'Caramelize & Steam',
    techDe: 'Karamellisieren & Dämpfen',
    kcal: 530, p: 22, c: 76, f: 15,
    ings: [
      [140, 'g', 'green lentils', 'grüne Linsen', 'dry_goods'],
      [120, 'g', 'basmati rice', 'Basmatireis', 'dry_goods'],
      [2, 'pcs', 'large yellow onions', 'große Zwiebeln', 'produce'],
      [150, 'g', 'natural yogurt', 'Naturjoghurt', 'dry_goods'],
      [100, 'g', 'cucumber', 'Gurke', 'produce'],
      [1.5, 'tsp', 'ground cumin and allspice', 'Kreuzkümmel & Piment', 'spices']
    ],
    steps: [
      [18, 'Fry thinly sliced onions slowly in olive oil until deeply golden and crisp.', 'Zwiebelringe langsam goldbraun und knusprig braten.'],
      [18, 'Simmer lentils 10 minutes, add basmati rice and warm spices, and steam covered until fluffy.', 'Linsen vorkochen, Reis und Gewürze zugeben und abgedeckt locker dämpfen.'],
      [3, 'Crown mujaddara with crispy onions and serve with cool cucumber-mint yogurt.', 'Mit Röstzwiebeln toppen und mit Gurkenjoghurt servieren.']
    ]
  },
  {
    id: 'orig-indian-chana-masala-greens',
    en: 'Punjabi Chana Masala with Blistered Spinach & Basmati',
    de: 'Punjabi Chana Masala mit Spinat & Basmatireis',
    cuisine: 'Indian',
    family: 'curry_braise',
    protein: 'legume',
    meals: ['dinner', 'lunch'],
    weather: 'mild',
    effort: 'quick',
    taste: 'smoky',
    techEn: 'Spice Bloom',
    techDe: 'Gewürz-Anrösten',
    kcal: 530, p: 20, c: 78, f: 14,
    ings: [
      [360, 'g', 'cooked chickpeas', 'gekochte Kichererbsen', 'dry_goods'],
      [300, 'g', 'crushed tomatoes', 'gehackte Tomaten', 'produce'],
      [120, 'g', 'baby spinach', 'Babyspinat', 'produce'],
      [140, 'g', 'basmati rice', 'Basmatireis', 'dry_goods'],
      [15, 'g', 'fresh ginger', 'Ingwer', 'produce'],
      [2, 'tsp', 'garam masala and cumin', 'Garam Masala & Kreuzkümmel', 'spices'],
      [1, 'pcs', 'lemon', 'Zitrone', 'produce']
    ],
    steps: [
      [14, 'Steam basmati rice; sauté onion, ginger, garlic, cumin, and garam masala.', 'Reis dämpfen; Zwiebel, Ingwer, Knoblauch und Gewürze anrösten.'],
      [12, 'Simmer tomatoes and chickpeas until thick and fragrant; fold in baby spinach.', 'Tomaten und Kichererbsen sämig einkochen und Spinat unterheben.'],
      [2, 'Brighten with lemon juice and serve over fluffy basmati rice.', 'Mit Zitrone abschmecken und auf Basmatireis servieren.']
    ]
  },
  {
    id: 'orig-japanese-yaki-udon',
    en: 'Sizzling Vegetable & Edamame Yaki Udon',
    de: 'Gebratene Yaki-Udon-Nudeln mit Gemüse & Edamame',
    cuisine: 'Japanese',
    family: 'pasta_noodle',
    protein: 'legume',
    meals: ['dinner', 'lunch'],
    weather: 'mild',
    effort: 'quick',
    taste: 'umami',
    techEn: 'Wok Toss',
    techDe: 'Wok-Schwenken',
    kcal: 540, p: 21, c: 78, f: 15,
    ings: [
      [300, 'g', 'thick udon noodles', 'dicke Udon-Nudeln', 'dry_goods'],
      [150, 'g', 'shelled edamame', 'Edamame', 'produce'],
      [150, 'g', 'shiitake mushrooms', 'Shiitake-Pilze', 'produce'],
      [150, 'g', 'pointed cabbage', 'Spitzkohl', 'produce'],
      [2, 'tbsp', 'soy sauce', 'Sojasauce', 'dry_goods'],
      [1, 'tbsp', 'mirin', 'Mirin', 'dry_goods'],
      [2, 'pcs', 'scallions', 'Frühlingszwiebeln', 'produce']
    ],
    steps: [
      [5, 'Loosen udon noodles briefly in hot water and drain.', 'Udon-Nudeln kurz in heißem Wasser lockern und abgießen.'],
      [6, 'Stir-fry shredded cabbage, shiitake, garlic, and edamame over high heat.', 'Spitzkohl, Shiitake, Knoblauch und Edamame heiß im Wok braten.'],
      [3, 'Toss in udon, soy sauce, mirin, and rice vinegar until glossy; scatter scallions.', 'Nudeln mit Sojasauce, Mirin und Essig glänzend schwenken.']
    ]
  },
  {
    id: 'orig-mediterranean-stuffed-zucchini',
    en: 'Herb-Spiced Turkey & Pine Nut Stuffed Courgettes',
    de: 'Gefüllte Zucchini mit Kräuter-Putenhack & Pinienkernen',
    cuisine: 'Mediterranean',
    family: 'roast_bake',
    protein: 'poultry',
    meals: ['dinner'],
    weather: 'mild',
    effort: 'medium',
    taste: 'fresh',
    techEn: 'Hollow & Bake',
    techDe: 'Füllen & Backen',
    kcal: 490, p: 38, c: 28, f: 24,
    ings: [
      [3, 'pcs', 'medium courgettes', 'mittelgroße Zucchini', 'produce'],
      [280, 'g', 'minced turkey', 'Putenhackfleisch', 'butchery'],
      [200, 'g', 'diced tomatoes', 'Tomatenwürfel', 'produce'],
      [30, 'g', 'pine nuts', 'Pinienkerne', 'dry_goods'],
      [50, 'g', 'feta cheese', 'Feta', 'dry_goods'],
      [15, 'g', 'fresh oregano and mint', 'Oregano & Minze', 'produce']
    ],
    steps: [
      [6, 'Halve courgettes lengthwise and scoop out centers; chop scooped flesh.', 'Zucchini halbieren, aushöhlen und das Fruchtfleisch hacken.'],
      [8, 'Brown turkey with garlic, chopped zucchini, tomatoes, pine nuts, and herbs.', 'Putenhack mit Knoblauch, Zucchini, Tomaten, Pinienkernen und Kräutern braten.'],
      [20, 'Fill courgette boats, crumble feta on top, and bake at 200°C until tender and golden.', 'Schiffchen füllen, mit Feta bestreuen und bei 200 °C 20 Minuten backen.']
    ]
  },
  {
    id: 'orig-nordic-baked-trout-dill',
    en: 'Nordic Lemon-Dill Baked Trout with Roasted Asparagus',
    de: 'Nordische Ofenforelle mit Zitrone, Dill & grünem Spargel',
    cuisine: 'Nordic',
    family: 'seafood_pan',
    protein: 'fish',
    meals: ['dinner'],
    weather: 'mild',
    effort: 'quick',
    taste: 'clean',
    techEn: 'Parchment Bake',
    techDe: 'Ofen-Garen',
    kcal: 480, p: 42, c: 26, f: 22,
    ings: [
      [300, 'g', 'rainbow trout fillets', 'Regenbogenforellenfilets', 'butchery'],
      [250, 'g', 'green asparagus', 'grüner Spargel', 'produce'],
      [250, 'g', 'new potatoes', 'neue Kartoffeln', 'produce'],
      [1, 'pcs', 'lemon', 'Zitrone', 'produce'],
      [20, 'g', 'fresh dill', 'Dill', 'produce'],
      [15, 'g', 'butter', 'Butter', 'dry_goods']
    ],
    steps: [
      [14, 'Boil halved new potatoes until tender.', 'Neue Kartoffeln in Salzwasser garen.'],
      [12, 'Bake trout fillets and trimmed asparagus on one tray with lemon slices, dill, and butter at 200°C.', 'Forelle und Spargel mit Zitrone, Dill und Butter bei 200 °C 12 Minuten backen.'],
      [2, 'Plate fish, asparagus, and dill-tossed potatoes with pan juices.', 'Fisch, Spargel und Dillkartoffeln mit dem Sud servieren.']
    ]
  },
  {
    id: 'orig-mexican-crispy-cauliflower-tacos',
    en: 'Smoky Chipotle Cauliflower & Avocado Crema Tacos',
    de: 'Rauchige Chipotle-Blumenkohl-Tacos mit Avocado-Crema',
    cuisine: 'Mexican',
    family: 'flatbread_wrap_taco',
    protein: 'plant',
    meals: ['dinner', 'lunch'],
    weather: 'hot',
    effort: 'quick',
    taste: 'smoky',
    techEn: 'High-Heat Roast',
    techDe: 'Heißrösten',
    kcal: 490, p: 15, c: 58, f: 22,
    ings: [
      [400, 'g', 'cauliflower florets', 'Blumenkohlröschen', 'produce'],
      [6, 'pcs', 'corn tortillas', 'Maistortillas', 'dry_goods'],
      [1, 'pcs', 'avocado', 'Avocado', 'produce'],
      [100, 'g', 'pickled red onion', 'eingelegte rote Zwiebeln', 'produce'],
      [1, 'tsp', 'chipotle chili', 'Chipotle-Chili', 'spices'],
      [2, 'pcs', 'limes', 'Limetten', 'produce']
    ],
    steps: [
      [18, 'Roast cauliflower florets tossed in olive oil, cumin, and chipotle at 220°C until crisp.', 'Blumenkohl mit Öl, Kreuzkümmel und Chipotle bei 220 °C kross rösten.'],
      [3, 'Blend avocado with lime juice, salt, and a splash of water into smooth crema.', 'Avocado mit Limettensaft und Wasser cremig pürieren.'],
      [2, 'Pile cauliflower onto warm corn tortillas with crema and pickled red onion.', 'Auf warmen Maistortillas mit Crema und roten Zwiebeln servieren.']
    ]
  },
  {
    id: 'orig-italian-trofie-genovese',
    en: 'Ligurian Pesto Trofie with Green Beans & Potatoes',
    de: 'Ligurische Pesto-Pasta mit grünen Bohnen & Kartoffeln',
    cuisine: 'Italian',
    family: 'pasta_noodle',
    protein: 'plant',
    meals: ['dinner', 'lunch'],
    weather: 'hot',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'One-Pot Boil & Toss',
    techDe: 'Klassisch Kochen',
    kcal: 590, p: 18, c: 76, f: 24,
    ings: [
      [180, 'g', 'trofie or fusilli pasta', 'Trofie oder Fusilli', 'dry_goods'],
      [150, 'g', 'waxy potatoes', 'festkochende Kartoffeln', 'produce'],
      [150, 'g', 'green beans', 'grüne Bohnen', 'produce'],
      [40, 'g', 'fresh basil', 'Basilikum', 'produce'],
      [30, 'g', 'pine nuts', 'Pinienkerne', 'dry_goods'],
      [45, 'g', 'parmesan', 'Parmesan', 'dry_goods'],
      [3, 'tbsp', 'olive oil', 'Olivenöl', 'dry_goods']
    ],
    steps: [
      [10, 'Boil pasta, cubed potatoes, and trimmed green beans together in salted water.', 'Pasta, Kartoffelwürfel und Bohnen zusammen in Salzwasser garen.'],
      [4, 'Pound or blend basil, pine nuts, garlic, parmesan, and olive oil into bright pesto.', 'Basilikum, Pinienkerne, Knoblauch, Parmesan und Öl zu Pesto verarbeiten.'],
      [2, 'Toss drained pasta and vegetables with pesto and a splash of pasta water.', 'Mit Pesto und etwas Nudelwasser samtig vermengen.']
    ]
  },
  {
    id: 'orig-greek-grilled-chicken-orzo',
    en: 'One-Pan Lemon Oregano Chicken & Spinach Orzo',
    de: 'Zitronen-Oregano-Hähnchen mit Spinat-Orzo aus einer Pfanne',
    cuisine: 'Greek',
    family: 'grain_risotto_rice',
    protein: 'chicken',
    meals: ['dinner'],
    weather: 'mild',
    effort: 'quick',
    taste: 'bright',
    techEn: 'One-Skillet Simmer',
    techDe: 'Ein-Pfannen-Garen',
    kcal: 570, p: 42, c: 56, f: 19,
    ings: [
      [280, 'g', 'chicken breast', 'Hähnchenbrust', 'butchery'],
      [150, 'g', 'orzo pasta', 'Orzo-Nudeln', 'dry_goods'],
      [150, 'g', 'baby spinach', 'Babyspinat', 'produce'],
      [150, 'g', 'cherry tomatoes', 'Kirschtomaten', 'produce'],
      [60, 'g', 'feta cheese', 'Feta', 'dry_goods'],
      [1, 'pcs', 'lemon', 'Zitrone', 'produce'],
      [400, 'ml', 'chicken stock', 'Hühnerbrühe', 'dry_goods']
    ],
    steps: [
      [6, 'Sear oregano-seasoned chicken pieces golden; set aside.', 'Gewürzte Hähnchenstücke goldbraun braten und beiseitestellen.'],
      [10, 'Toast orzo in the pan with garlic and cherry tomatoes, add stock, and simmer until creamy.', 'Orzo mit Knoblauch und Tomaten anrösten und in Brühe cremig garen.'],
      [3, 'Return chicken, fold in spinach, lemon zest, and crumbled feta.', 'Hähnchen, Spinat, Zitronenabrieb und Feta unterheben.']
    ]
  },
  {
    id: 'orig-indonesian-nasi-goreng-shrimp',
    en: 'Indonesian Spiced Prawn Nasi Goreng with Fried Egg',
    de: 'Indonesisches Garnelen-Nasi-Goreng mit Spiegelei',
    cuisine: 'Indonesian',
    family: 'grain_risotto_rice',
    protein: 'seafood',
    meals: ['dinner', 'lunch'],
    weather: 'mild',
    effort: 'quick',
    taste: 'umami',
    techEn: 'High-Heat Wok',
    techDe: 'Wok-Braten',
    kcal: 570, p: 34, c: 64, f: 19,
    ings: [
      [300, 'g', 'cooked chilled jasmine rice', 'gekochter kalter Jasminreis', 'dry_goods'],
      [220, 'g', 'prawns', 'Garnelen', 'butchery'],
      [2, 'pcs', 'eggs', 'Eier', 'butchery'],
      [100, 'g', 'green beans', 'grüne Bohnen', 'produce'],
      [2, 'tbsp', 'kecap manis sweet soy', 'Kecap Manis (süße Sojasauce)', 'dry_goods'],
      [2, 'pcs', 'shallots', 'Schalotten', 'produce'],
      [100, 'g', 'cucumber', 'Gurke', 'produce']
    ],
    steps: [
      [5, 'Stir-fry minced shallots, garlic, chili, green beans, and prawns in a scorching wok.', 'Schalotten, Knoblauch, Chili, Bohnen und Garnelen heiß anbraten.'],
      [4, 'Toss in chilled rice and kecap manis until smoky and caramelized.', 'Kalten Reis und Kecap Manis rauchig mitbraten.'],
      [3, 'Top each plate with a crisp-edged fried egg and fresh cucumber slices.', 'Mit krossem Spiegelei und Gurkenscheiben servieren.']
    ]
  },
  {
    id: 'orig-turkish-imam-bayildi',
    en: 'Turkish Olive-Oil Braised Aubergines (İmam Bayıldı)',
    de: 'Türkische gefüllte Auberginen (İmam Bayıldı) mit Kräuterreis',
    cuisine: 'Turkish',
    family: 'roast_bake',
    protein: 'plant',
    meals: ['dinner', 'lunch'],
    weather: 'hot',
    effort: 'medium',
    taste: 'rich',
    techEn: 'Olive-Oil Braise',
    techDe: 'Olivenöl-Schmoren',
    kcal: 480, p: 13, c: 56, f: 23,
    ings: [
      [2, 'pcs', 'medium aubergines', 'mittelgroße Auberginen', 'produce'],
      [2, 'pcs', 'onions', 'Zwiebeln', 'produce'],
      [300, 'g', 'ripe tomatoes', 'reife Tomaten', 'produce'],
      [120, 'g', 'bulgur wheat', 'Bulgur', 'dry_goods'],
      [3, 'cloves', 'garlic', 'Knoblauch', 'produce'],
      [20, 'g', 'flat-leaf parsley', 'Petersilie', 'produce'],
      [3, 'tbsp', 'olive oil', 'Olivenöl', 'dry_goods']
    ],
    steps: [
      [12, 'Slit aubergines lengthwise and roast until softened; cook bulgur separately.', 'Auberginen längs einschneiden und vorrösten; Bulgur garen.'],
      [10, 'Slowly caramelize sliced onions, garlic, diced tomatoes, and a pinch of cinnamon in olive oil.', 'Zwiebeln, Knoblauch, Tomaten und etwas Zimt in Olivenöl schmoren.'],
      [15, 'Stuff aubergines with onion-tomato confit, bake 15 minutes, and serve warm or room-temp with parsley and bulgur.', 'Auberginen füllen, 15 Minuten backen und mit Petersilie und Bulgur servieren.']
    ]
  },
  {
    id: 'orig-thai-basil-chicken-pad-krapao',
    en: 'Thai Holy Basil Chicken (Pad Kra Pao) with Crispy Egg',
    de: 'Thai-Basilikum-Hähnchen (Pad Kra Pao) mit knusprigem Ei',
    cuisine: 'Thai',
    family: 'stir_fry_wok',
    protein: 'chicken',
    meals: ['dinner', 'lunch'],
    weather: 'hot',
    effort: 'quick',
    taste: 'umami',
    techEn: 'Wok Flash-Fry',
    techDe: 'Wok-Kurzbraten',
    kcal: 550, p: 40, c: 56, f: 18,
    ings: [
      [300, 'g', 'minced chicken', 'Hähnchenhack', 'butchery'],
      [2, 'pcs', 'eggs', 'Eier', 'butchery'],
      [140, 'g', 'jasmine rice', 'Jasminreis', 'dry_goods'],
      [120, 'g', 'green beans', 'grüne Bohnen', 'produce'],
      [30, 'g', 'thai or sweet basil', 'Thai-Basilikum', 'produce'],
      [2, 'tbsp', 'soy sauce', 'Sojasauce', 'dry_goods'],
      [1, 'pcs', 'red chili', 'rote Chili', 'produce']
    ],
    steps: [
      [14, 'Steam jasmine rice; fry two eggs in hot oil until edges lace crisp.', 'Reis dämpfen und zwei Spiegeleier mit knusprigem Rand braten.'],
      [6, 'Stir-fry garlic, chili, chopped green beans, and minced chicken on blazing heat.', 'Knoblauch, Chili, Bohnen und Hähnchenhack sehr heiß anbraten.'],
      [2, 'Splash in soy sauce and oyster/mushroom sauce, fold in abundant basil leaves, and serve over rice with egg.', 'Mit Sauce ablöschen, reichlich Basilikum unterheben und mit Ei auf Reis anrichten.']
    ]
  },
  {
    id: 'orig-seared-tuna-sesame-noodles',
    en: 'Sesame-Crusted Tuna with Mango & Cucumber Glass Noodles',
    de: 'Sesam-Thunfisch mit Mango-Gurken-Glasnudeln',
    cuisine: 'Japanese',
    family: 'seafood_pan',
    protein: 'fish',
    meals: ['dinner'],
    weather: 'hot',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'Sesame Flash-Sear',
    techDe: 'Sesam-Kurzbraten',
    kcal: 520, p: 42, c: 52, f: 16,
    ings: [
      [280, 'g', 'tuna steak', 'Thunfischsteak', 'butchery'],
      [130, 'g', 'glass noodles', 'Glasnudeln', 'dry_goods'],
      [0.5, 'pcs', 'mango', 'Mango', 'produce'],
      [150, 'g', 'cucumber', 'Gurke', 'produce'],
      [2, 'tbsp', 'sesame seeds', 'Sesam', 'spices'],
      [1, 'pcs', 'lime', 'Limette', 'produce'],
      [1.5, 'tbsp', 'soy sauce', 'Sojasauce', 'dry_goods']
    ],
    steps: [
      [5, 'Soak glass noodles in hot water, rinse cold, and toss with lime-soy-ginger dressing, mango, and cucumber.', 'Glasnudeln einweichen, abschrecken und mit Dressing, Mango und Gurke mischen.'],
      [3, 'Press tuna into toasted sesame seeds and sear 60 seconds per side.', 'Thunfisch in Sesam drücken und je Seite 60 Sekunden anbraten.'],
      [1, 'Slice rare-center tuna over chilled glass noodle salad.', 'Thunfisch aufschneiden und auf dem Glasnudelsalat anrichten.']
    ]
  },
  {
    id: 'orig-spanish-garlic-mushroom-flatbread',
    en: 'Sherry Garlic Mushroom & Manchego Flatbreads',
    de: 'Sherry-Knoblauch-Pilz-Fladenbrot mit Manchego',
    cuisine: 'Spanish',
    family: 'flatbread_wrap_taco',
    protein: 'dairy_veg',
    meals: ['dinner', 'lunch'],
    weather: 'mild',
    effort: 'quick',
    taste: 'umami',
    techEn: 'Sear & Crisp',
    techDe: 'Braten & Überbacken',
    kcal: 540, p: 22, c: 56, f: 25,
    ings: [
      [2, 'pcs', 'artisan flatbreads', 'Fladenbrote', 'dry_goods'],
      [320, 'g', 'mixed mushrooms', 'gemischte Pilze', 'produce'],
      [70, 'g', 'manchego cheese', 'Manchego', 'dry_goods'],
      [3, 'cloves', 'garlic', 'Knoblauch', 'produce'],
      [60, 'g', 'arugula', 'Rucola', 'produce'],
      [2, 'tbsp', 'sherry vinegar or dry sherry', 'Sherryessig oder Sherry', 'dry_goods']
    ],
    steps: [
      [8, 'Sear sliced mushrooms with garlic and thyme until browned; deglaze with sherry.', 'Pilze mit Knoblauch und Thymian braten und mit Sherry ablöschen.'],
      [6, 'Pile onto flatbreads with shaved Manchego and bake at 220°C until crisp and melted.', 'Auf Fladenbroten mit Manchego bei 220 °C knusprig überbacken.'],
      [1, 'Top with lemon-dressed arugula and black pepper.', 'Mit frischem Rucola und Pfeffer servieren.']
    ]
  },
  {
    id: 'orig-pesto-ricotta-courgette-galette',
    en: 'Rustic Courgette, Ricotta & Herb Whole-Grain Galette',
    de: 'Rustikale Vollkorn-Galette mit Zucchini, Ricotta & Kräutern',
    cuisine: 'French',
    family: 'roast_bake',
    protein: 'dairy_veg',
    meals: ['dinner', 'lunch'],
    weather: 'mild',
    effort: 'elaborate',
    taste: 'fresh',
    techEn: 'Freeform Tart',
    techDe: 'Galette-Backen',
    kcal: 560, p: 20, c: 56, f: 28,
    ings: [
      [180, 'g', 'whole-wheat pastry flour', 'Dinkelvollkornmehl', 'dry_goods'],
      [2, 'pcs', 'courgettes', 'Zucchini', 'produce'],
      [180, 'g', 'ricotta', 'Ricotta', 'dry_goods'],
      [50, 'g', 'cold butter', 'kalte Butter', 'dry_goods'],
      [1, 'pcs', 'lemon', 'Zitrone', 'produce'],
      [15, 'g', 'fresh thyme and basil', 'Thymian & Basilikum', 'produce']
    ],
    steps: [
      [10, 'Rub cold butter into flour with ice water to form a flaky galette dough; roll into a circle.', 'Kalte Butter in Mehl einarbeiten, mit kaltem Wasser zum Teig fügen und rund ausrollen.'],
      [5, 'Spread lemon-herb ricotta in the center, shingle sliced courgettes, and fold pastry edges over.', 'Zitronen-Ricotta aufstreichen, Zucchini schichten und Teigrand umschlagen.'],
      [28, 'Bake at 200°C until pastry is golden and courgettes blister.', 'Bei 200 °C 28 Minuten goldbraun backen.']
    ]
  },
  {
    id: 'orig-korean-japchae-glass-noodles',
    en: 'Korean Sweet-Potato Glass Noodles (Japchae) with Spinach',
    de: 'Koreanisches Japchae aus Süßkartoffel-Glasnudeln mit Spinat',
    cuisine: 'Korean',
    family: 'stir_fry_wok',
    protein: 'plant',
    meals: ['dinner', 'lunch'],
    weather: 'mild',
    effort: 'medium',
    taste: 'umami',
    techEn: 'Wok Toss',
    techDe: 'Wok-Schwenken',
    kcal: 510, p: 15, c: 78, f: 15,
    ings: [
      [160, 'g', 'sweet potato glass noodles', 'Süßkartoffel-Glasnudeln', 'dry_goods'],
      [150, 'g', 'spinach', 'Spinat', 'produce'],
      [150, 'g', 'shiitake mushrooms', 'Shiitake-Pilze', 'produce'],
      [1, 'pcs', 'carrot', 'Karotte', 'produce'],
      [1, 'pcs', 'red bell pepper', 'rote Paprika', 'produce'],
      [2, 'tbsp', 'soy sauce', 'Sojasauce', 'dry_goods'],
      [1.5, 'tbsp', 'sesame oil', 'Sesamöl', 'dry_goods']
    ],
    steps: [
      [7, 'Boil glass noodles until bouncy, drain, and toss with sesame oil.', 'Glasnudeln bissfest kochen, abgießen und mit Sesamöl mischen.'],
      [7, 'Stir-fry julienned carrot, bell pepper, onion, shiitake, and spinach quickly.', 'Gemüsestreifen, Shiitake und Spinat kurz und knackig anbraten.'],
      [3, 'Combine everything in the wok with soy sauce, garlic, and toasted sesame seeds.', 'Alles mit Sojasauce, Knoblauch und Sesam im Wok schwenken.']
    ]
  },
  {
    id: 'orig-grilled-lamb-chops-tabbouleh',
    en: 'Rosemary-Garlic Lamb Chops with Warm Herbed Bulgur',
    de: 'Rosmarin-Lammkoteletts mit warmem Kräuter-Bulgur',
    cuisine: 'Greek',
    family: 'grill_sear',
    protein: 'lamb',
    meals: ['dinner'],
    weather: 'mild',
    effort: 'quick',
    taste: 'rich',
    techEn: 'Sear & Rest',
    techDe: 'Scharf Braten',
    kcal: 590, p: 40, c: 42, f: 29,
    ings: [
      [320, 'g', 'lamb chops', 'Lammkoteletts', 'butchery'],
      [130, 'g', 'bulgur wheat', 'Bulgur', 'dry_goods'],
      [150, 'g', 'cherry tomatoes', 'Kirschtomaten', 'produce'],
      [20, 'g', 'parsley and mint', 'Petersilie & Minze', 'produce'],
      [1, 'sprig', 'rosemary', 'Rosmarin', 'produce'],
      [1, 'pcs', 'lemon', 'Zitrone', 'produce']
    ],
    steps: [
      [12, 'Simmer bulgur; fold in halved tomatoes, herbs, olive oil, and lemon juice.', 'Bulgur garen und mit Tomaten, Kräutern, Öl und Zitrone anmachen.'],
      [6, 'Sear rosemary-garlic rubbed lamb chops 3 minutes per side to rosy pink; rest 3 minutes.', 'Lammkoteletts je Seite 3 Minuten rosa braten und kurz ruhen lassen.'],
      [1, 'Plate lamb over warm herbed bulgur with resting juices.', 'Auf warmem Kräuter-Bulgur servieren.']
    ]
  },
  {
    id: 'orig-saffron-fennel-risotto-prawns',
    en: 'Lemon-Saffron Risotto with Seared Garlic Prawns',
    de: 'Zitronen-Safran-Risotto mit Knoblauch-Garnelen',
    cuisine: 'Italian',
    family: 'grain_risotto_rice',
    protein: 'seafood',
    meals: ['dinner'],
    weather: 'mild',
    effort: 'elaborate',
    taste: 'rich',
    techEn: 'Mantecatura',
    techDe: 'Risotto-Mantecatura',
    kcal: 590, p: 34, c: 70, f: 18,
    ings: [
      [170, 'g', 'carnaroli or arborio rice', 'Carnaroli-Risottoreis', 'dry_goods'],
      [240, 'g', 'king prawns', 'Riesengarnelen', 'butchery'],
      [1, 'pinch', 'saffron threads', 'Safranfäden', 'spices'],
      [1, 'pcs', 'shallot', 'Schalotte', 'produce'],
      [100, 'ml', 'dry white wine', 'trockener Weißwein', 'dry_goods'],
      [650, 'ml', 'hot vegetable stock', 'heiße Gemüsebrühe', 'dry_goods'],
      [1, 'pcs', 'lemon', 'Zitrone', 'produce']
    ],
    steps: [
      [20, 'Toast rice with shallot, deglaze with wine, and stir in hot saffron stock ladle by ladle.', 'Reis anschwitzen, mit Wein ablöschen und mit heißer Safranbrühe cremig rühren.'],
      [4, 'Sear prawns quickly with garlic and lemon zest until pink.', 'Garnelen mit Knoblauch und Zitronenabrieb kurz braten.'],
      [2, 'Finish risotto off heat with olive oil and parmesan; top with sizzling prawns.', 'Risotto vollenden und mit Garnelen anrichten.']
    ]
  },

  // ======================== BALANCED SNACKS & LIGHT PLATES (10) ========================
  {
    id: 'orig-whipped-feta-roasted-grapes',
    en: 'Whipped Feta, Roasted Grapes & Pistachio Dip',
    de: 'Aufgeschlagener Feta mit gerösteten Trauben & Pistazien',
    cuisine: 'Greek',
    family: 'salad_bowl',
    protein: 'dairy_veg',
    meals: ['snack'],
    weather: 'mild',
    effort: 'quick',
    taste: 'bright',
    techEn: 'Whip & Roast',
    techDe: 'Aufschlagen & Rösten',
    kcal: 360, p: 15, c: 30, f: 21,
    ings: [
      [150, 'g', 'feta cheese', 'Feta', 'dry_goods'],
      [60, 'g', 'greek yogurt', 'griechischer Joghurt', 'dry_goods'],
      [180, 'g', 'red grapes', 'rote Trauben', 'produce'],
      [25, 'g', 'pistachios', 'Pistazien', 'dry_goods'],
      [1, 'pcs', 'whole-grain pita', 'Vollkorn-Pita', 'dry_goods']
    ],
    steps: [
      [10, 'Roast grapes with thyme and olive oil at 210°C until jammy.', 'Trauben mit Thymian bei 210 °C rösten.'],
      [3, 'Whip feta and yogurt until cloud-smooth.', 'Feta und Joghurt samtig aufschlagen.'],
      [2, 'Swirl in a bowl, top with roasted grapes and pistachios, serve with warm pita.', 'In eine Schale streichen, mit Trauben und Pistazien toppen und mit Pita servieren.']
    ]
  },
  {
    id: 'orig-spiced-edamame-sea-salt',
    en: 'Charred Garlic-Chili Edamame Pods',
    de: 'Geröstete Knoblauch-Chili-Edamame',
    cuisine: 'Japanese',
    family: 'stir_fry_wok',
    protein: 'legume',
    meals: ['snack'],
    weather: 'hot',
    effort: 'quick',
    taste: 'umami',
    techEn: 'Wok Blister',
    techDe: 'Wok-Rösten',
    kcal: 280, p: 22, c: 22, f: 11,
    ings: [
      [300, 'g', 'edamame in pods', 'Edamame in der Schote', 'produce'],
      [2, 'cloves', 'garlic', 'Knoblauch', 'produce'],
      [1, 'tsp', 'sesame oil', 'Sesamöl', 'dry_goods'],
      [0.5, 'tsp', 'chili flakes', 'Chiliflocken', 'spices'],
      [1, 'pcs', 'lime', 'Limette', 'produce']
    ],
    steps: [
      [4, 'Steam edamame pods 4 minutes until bright green and tender.', 'Edamame 4 Minuten dämpfen.'],
      [3, 'Blister in a hot pan with sesame oil, garlic, chili flakes, and flaky sea salt.', 'In der heißen Pfanne mit Sesamöl, Knoblauch, Chili und Meersalz schwenken.'],
      [1, 'Serve with fresh lime wedges.', 'Mit Limettenspalten servieren.']
    ]
  },
  {
    id: 'orig-smoky-beetroot-hummus-crudites',
    en: 'Ruby Beetroot Hummus with Crisp Market Crudités',
    de: 'Rote-Bete-Hummus mit knackigem Gemüsesticks',
    cuisine: 'Levantine',
    family: 'salad_bowl',
    protein: 'legume',
    meals: ['snack'],
    weather: 'hot',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'Blend & Plate',
    techDe: 'Pürieren & Anrichten',
    kcal: 330, p: 13, c: 38, f: 14,
    ings: [
      [240, 'g', 'cooked chickpeas', 'gekochte Kichererbsen', 'dry_goods'],
      [120, 'g', 'roasted beetroot', 'gekochte Rote Bete', 'produce'],
      [2, 'tbsp', 'tahini', 'Tahin', 'dry_goods'],
      [1, 'pcs', 'lemon', 'Zitrone', 'produce'],
      [200, 'g', 'carrots and cucumber', 'Karotten & Gurke', 'produce']
    ],
    steps: [
      [4, 'Blend chickpeas, beetroot, tahini, garlic, cumin, and lemon juice until vibrant and velvety.', 'Kichererbsen, Rote Bete, Tahin, Knoblauch, Kreuzkümmel und Zitrone glatt pürieren.'],
      [3, 'Cut carrots, cucumber, and radish into crisp batons.', 'Gemüse in knackige Sticks schneiden.'],
      [1, 'Drizzle hummus with olive oil and serve with crudités.', 'Hummus mit Olivenöl beträufeln und mit Gemüsesticks servieren.']
    ]
  },
  {
    id: 'orig-crispy-rosemary-chickpeas',
    en: 'Crunchy Rosemary-Smoked Paprika Roasted Chickpeas',
    de: 'Knusprige Rosmarin-Paprika-Kichererbsen',
    cuisine: 'Spanish',
    family: 'roast_bake',
    protein: 'legume',
    meals: ['snack'],
    weather: 'cold',
    effort: 'quick',
    taste: 'smoky',
    techEn: 'Crisp Roast',
    techDe: 'Knusper-Rösten',
    kcal: 310, p: 15, c: 40, f: 10,
    ings: [
      [320, 'g', 'cooked chickpeas', 'gekochte Kichererbsen', 'dry_goods'],
      [1, 'tbsp', 'olive oil', 'Olivenöl', 'dry_goods'],
      [1, 'tsp', 'smoked paprika', 'geräuchertes Paprikapulver', 'spices'],
      [1, 'sprig', 'fresh rosemary', 'Rosmarin', 'produce'],
      [0.5, 'pcs', 'lemon', 'Zitrone', 'produce']
    ],
    steps: [
      [3, 'Pat chickpeas completely dry and toss with olive oil, smoked paprika, and rosemary.', 'Kichererbsen gut abtrocknen und mit Öl, Paprika und Rosmarin mischen.'],
      [22, 'Roast at 210°C shaking once until deeply crunchy.', 'Bei 210 °C 22 Minuten knusprig rösten.'],
      [1, 'Finish with sea salt and fresh lemon zest.', 'Mit Meersalz und Zitronenabrieb servieren.']
    ]
  },
  {
    id: 'orig-salmon-cucumber-bites',
    en: 'Smoked Salmon, Dill Cream & Cucumber Rounds',
    de: 'Räucherlachs-Dill-Gurkenhäppchen',
    cuisine: 'Nordic',
    family: 'seafood_pan',
    protein: 'fish',
    meals: ['snack'],
    weather: 'hot',
    effort: 'quick',
    taste: 'clean',
    techEn: 'Cold Assembly',
    techDe: 'Kaltes Anrichten',
    kcal: 290, p: 24, c: 12, f: 16,
    ings: [
      [1, 'pcs', 'cucumber', 'Salatgurke', 'produce'],
      [140, 'g', 'smoked salmon', 'Räucherlachs', 'butchery'],
      [80, 'g', 'cream cheese or quark', 'Frischkäse oder Quark', 'dry_goods'],
      [10, 'g', 'fresh dill', 'Dill', 'produce'],
      [1, 'tsp', 'capers', 'Kapern', 'dry_goods']
    ],
    steps: [
      [3, 'Slice cucumber into thick rounds and stir chopped dill and lemon zest into cream cheese.', 'Gurke in dicke Scheiben schneiden und Frischkäse mit Dill und Zitrone rühren.'],
      [3, 'Top rounds with dill cream, folded smoked salmon, and a caper.', 'Gurkenscheiben mit Creme, Lachs und Kapern belegen.'],
      [1, 'Crack fresh black pepper over top and serve chilled.', 'Mit schwarzem Pfeffer gekühlt servieren.']
    ]
  },
  {
    id: 'orig-caprese-skewers-balsamic',
    en: 'Heirloom Tomato, Mozzarella & Basil Skewers',
    de: 'Caprese-Spieße mit Kirschtomaten, Mozzarella & Basilikum',
    cuisine: 'Italian',
    family: 'salad_bowl',
    protein: 'dairy_veg',
    meals: ['snack'],
    weather: 'hot',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'Cold Assembly',
    techDe: 'Anrichten',
    kcal: 310, p: 18, c: 10, f: 22,
    ings: [
      [200, 'g', 'cherry tomatoes', 'Kirschtomaten', 'produce'],
      [150, 'g', 'mini mozzarella balls', 'Mini-Mozzarella', 'dry_goods'],
      [20, 'g', 'fresh basil', 'Basilikum', 'produce'],
      [1, 'tbsp', 'olive oil', 'Olivenöl', 'dry_goods'],
      [1, 'tsp', 'aged balsamic', 'gereifter Balsamico', 'dry_goods']
    ],
    steps: [
      [4, 'Thread cherry tomatoes, folded basil leaves, and mini mozzarella onto skewers.', 'Kirschtomaten, Basilikum und Mini-Mozzarella aufspießen.'],
      [1, 'Drizzle with olive oil, aged balsamic, and flaky sea salt.', 'Mit Olivenöl, Balsamico und Meersalz vollenden.']
    ]
  },
  {
    id: 'orig-apple-almond-butter-crunch',
    en: 'Crisp Apple Wedges with Roasted Almond Butter & Cacao Nibs',
    de: 'Apfelspalten mit Mandelmus, Zimt & Kakaonibs',
    cuisine: 'Modern Plant',
    family: 'salad_bowl',
    protein: 'plant',
    meals: ['snack'],
    weather: 'mild',
    effort: 'quick',
    taste: 'bright',
    techEn: 'Slice & Drizzle',
    techDe: 'Anrichten',
    kcal: 320, p: 9, c: 34, f: 17,
    ings: [
      [2, 'pcs', 'crisp apples', 'knackige Äpfel', 'produce'],
      [2, 'tbsp', 'roasted almond butter', 'geröstetes Mandelmus', 'dry_goods'],
      [1, 'tbsp', 'cacao nibs', 'Kakaonibs', 'dry_goods'],
      [1, 'tbsp', 'hemp seeds', 'Hanfsamen', 'dry_goods'],
      [0.5, 'tsp', 'cinnamon', 'Zimt', 'spices']
    ],
    steps: [
      [3, 'Core and slice apples cleanly onto a plate.', 'Äpfel entkernen und in Spalten schneiden.'],
      [2, 'Drizzle with almond butter and dust with cinnamon, hemp seeds, and cacao nibs.', 'Mit Mandelmus beträufeln und mit Zimt, Hanfsamen und Kakaonibs bestreuen.']
    ]
  },
  {
    id: 'orig-avocado-ricotta-bruschetta',
    en: 'Charred Sourdough Bruschetta with Ricotta & Pea Mash',
    de: 'Geröstete Sauerteig-Bruschetta mit Erbsen-Minz-Ricotta',
    cuisine: 'Italian',
    family: 'flatbread_wrap_taco',
    protein: 'dairy_veg',
    meals: ['snack', 'lunch'],
    weather: 'mild',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'Toast & Smash',
    techDe: 'Rösten & Stampfen',
    kcal: 360, p: 16, c: 42, f: 14,
    ings: [
      [4, 'slices', 'sourdough baguette', 'Sauerteigbaguette', 'dry_goods'],
      [150, 'g', 'green peas', 'grüne Erbsen', 'produce'],
      [100, 'g', 'ricotta', 'Ricotta', 'dry_goods'],
      [10, 'g', 'fresh mint', 'Minze', 'produce'],
      [0.5, 'pcs', 'lemon', 'Zitrone', 'produce']
    ],
    steps: [
      [4, 'Blanch peas 2 minutes, coarsely mash with mint, lemon zest, and olive oil.', 'Erbsen blanchieren und mit Minze, Zitronenabrieb und Öl grob zerdrücken.'],
      [4, 'Toast sourdough brushed with garlic; spread ricotta and top with bright pea mash.', 'Brot rösten, mit Ricotta bestreichen und Erbsen-Minz-Stampf auflegen.']
    ]
  },
  {
    id: 'orig-spiced-walnut-stuffed-dates',
    en: 'Tahini-Pistachio Stuffed Medjool Dates',
    de: 'Gefüllte Medjool-Datteln mit Tahin, Pistazien & Meersalz',
    cuisine: 'Levantine',
    family: 'dessert_sweet',
    protein: 'plant',
    meals: ['snack'],
    weather: 'cold',
    effort: 'quick',
    taste: 'rich',
    techEn: 'Stuff & Garnish',
    techDe: 'Füllen',
    kcal: 310, p: 8, c: 46, f: 12,
    ings: [
      [8, 'pcs', 'medjool dates', 'Medjool-Datteln', 'produce'],
      [2, 'tbsp', 'tahini', 'Tahin', 'dry_goods'],
      [25, 'g', 'shelled pistachios', 'Pistazien', 'dry_goods'],
      [0.25, 'tsp', 'ground cardamom', 'Kardamom', 'spices']
    ],
    steps: [
      [3, 'Slit dates and remove pits; mix tahini with a pinch of cardamom.', 'Datteln entsteinen und Tahin mit Kardamom verrühren.'],
      [2, 'Fill each date with spiced tahini, press chopped pistachios on top, and finish with sea salt.', 'Datteln füllen, Pistazien aufdrücken und mit einer Prise Meersalz servieren.']
    ]
  },
  {
    id: 'orig-turkish-cacik-herb-bowl',
    en: 'Chilled Cucumber-Walnut Cacık & Seeded Crackers',
    de: 'Gekühlter Gurken-Walnuss-Cacık mit Saaten-Cräckern',
    cuisine: 'Turkish',
    family: 'salad_bowl',
    protein: 'dairy_veg',
    meals: ['snack'],
    weather: 'hot',
    effort: 'quick',
    taste: 'fresh',
    techEn: 'Chill & Swirl',
    techDe: 'Kalt Anrichten',
    kcal: 330, p: 17, c: 24, f: 19,
    ings: [
      [240, 'g', 'greek yogurt', 'griechischer Joghurt', 'dry_goods'],
      [150, 'g', 'cucumber', 'Gurke', 'produce'],
      [25, 'g', 'walnuts', 'Walnüsse', 'dry_goods'],
      [15, 'g', 'fresh dill and mint', 'Dill & Minze', 'produce'],
      [40, 'g', 'seeded whole-grain crackers', 'Vollkorn-Saaten-Cräcker', 'dry_goods']
    ],
    steps: [
      [4, 'Finely dice cucumber and fold into yogurt with garlic, dill, mint, and olive oil.', 'Gurke fein würfeln und mit Knoblauch, Dill, Minze und Öl in den Joghurt rühren.'],
      [1, 'Scatter toasted walnuts and serve chilled with seeded crackers.', 'Mit Walnüssen und Saaten-Cräckern gekühlt servieren.']
    ]
  }
];
