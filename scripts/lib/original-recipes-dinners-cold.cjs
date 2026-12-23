/**
 * Original GourmetOS Chef Collection — Part 2:
 * 34 Cold-Weather Dinners (rich variety of roasts, curries, braises, wok, pasta, fish, grains — only 3 signature soups)
 */

module.exports = [
  {
    id: 'orig-miso-black-cod-bokchoy',
    en: 'Caramelized Miso Black Cod with Ginger Bok Choy',
    de: 'Karamellisierter Miso-Kabeljau mit Ingwer-Pak-Choi',
    cuisine: 'Japanese',
    family: 'seafood_pan',
    protein: 'fish',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'medium',
    taste: 'umami',
    techEn: 'Broil & Glaze',
    techDe: 'Gratinieren & Glasieren',
    kcal: 510, p: 42, c: 42, f: 18,
    ings: [
      [320, 'g', 'cod fillet', 'Kabeljaufilet', 'butchery'],
      [2, 'tbsp', 'white miso paste', 'helle Misopaste', 'dry_goods'],
      [1.5, 'tbsp', 'mirin', 'Mirin', 'dry_goods'],
      [250, 'g', 'baby bok choy', 'Pak Choi', 'produce'],
      [140, 'g', 'jasmine rice', 'Jasminreis', 'dry_goods'],
      [15, 'g', 'fresh ginger', 'Ingwer', 'produce']
    ],
    steps: [
      [5, 'Brush cod with whisked miso, mirin, and a splash of sake or water.', 'Kabeljau mit verrührtem Miso und Mirin bestreichen.'],
      [12, 'Roast or broil cod at 220°C until lacquered and flaky; steam jasmine rice.', 'Fisch bei 220 °C goldbraun glasieren und Jasminreis dämpfen.'],
      [5, 'Flash-sauté halved bok choy with grated ginger and sesame oil; plate together.', 'Pak Choi mit Ingwer und Sesamöl kurz anbraten und zusammen servieren.']
    ]
  },
  {
    id: 'orig-japanese-katsu-curry',
    en: 'Crispy Chicken Katsu with Aromatic Japanese Curry',
    de: 'Knuspriges Hähnchen-Katsu mit japanischem Curry',
    cuisine: 'Japanese',
    family: 'curry_braise',
    protein: 'chicken',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'medium',
    taste: 'comforting',
    techEn: 'Panko-Crisp & Simmer',
    techDe: 'Panko-Panieren & Köcheln',
    kcal: 640, p: 40, c: 68, f: 22,
    ings: [
      [280, 'g', 'chicken breast', 'Hähnchenbrust', 'butchery'],
      [60, 'g', 'panko breadcrumbs', 'Panko-Paniermehl', 'dry_goods'],
      [1, 'pcs', 'carrot', 'Karotte', 'produce'],
      [1, 'pcs', 'onion', 'Zwiebel', 'produce'],
      [1.5, 'tbsp', 'mild curry powder', 'mildes Currypulver', 'spices'],
      [140, 'g', 'short-grain rice', 'Rundkornreis', 'dry_goods'],
      [1, 'pcs', 'apple', 'Apfel', 'produce']
    ],
    steps: [
      [15, 'Simmer sautéed onion, diced carrot, grated apple, curry powder, and broth into a glossy sauce.', 'Zwiebel, Karotte, geriebenen Apfel, Curry und Brühe zur sämigen Sauce einkochen.'],
      [10, 'Coat flattened chicken in panko and bake or pan-fry until deeply crisp.', 'Flach geklopftes Hähnchen in Panko panieren und knusprig ausbacken.'],
      [3, 'Slice katsu over steamed rice and ladle warm curry alongside.', 'Katsu auf Reis schneiden und mit Currysauce servieren.']
    ]
  },
  {
    id: 'orig-mushroom-bourguignon-polenta',
    en: 'Red Wine Mushroom Bourguignon over Creamy Polenta',
    de: 'Rotwein-Pilz-Bourguignon auf cremiger Polenta',
    cuisine: 'French',
    family: 'curry_braise',
    protein: 'plant',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'elaborate',
    taste: 'rich',
    techEn: 'Deep Braise',
    techDe: 'Schmoren',
    kcal: 550, p: 17, c: 66, f: 20,
    ings: [
      [450, 'g', 'cremini and king oyster mushrooms', 'braune Champignons & Kräuterseitlinge', 'produce'],
      [200, 'ml', 'dry red wine', 'trockener Rotwein', 'dry_goods'],
      [140, 'g', 'polenta', 'Polenta', 'dry_goods'],
      [2, 'pcs', 'carrots', 'Karotten', 'produce'],
      [150, 'g', 'pearl onions', 'Perlzwiebeln', 'produce'],
      [2, 'tbsp', 'tomato paste', 'Tomatenmark', 'dry_goods'],
      [15, 'g', 'fresh thyme', 'Thymian', 'produce']
    ],
    steps: [
      [10, 'Brown mushrooms hard in batches so they sear instead of steam.', 'Pilze portionsweise kräftig anbraten.'],
      [25, 'Caramelize carrots, pearl onions, and tomato paste; deglaze with red wine, thyme, and stock; braise.', 'Karotten, Zwiebeln und Tomatenmark anrösten, mit Rotwein und Brühe ablöschen und schmoren.'],
      [10, 'Whisk polenta in salted water until silky and spoon mushroom ragout on top.', 'Polenta cremig rühren und das Pilz-Bourguignon darauf anrichten.']
    ]
  },
  {
    id: 'orig-brown-butter-sage-gnocchi',
    en: 'Pan-Crisped Gnocchi with Sage Brown Butter & Pumpkin',
    de: 'Knusprige Gnocchi mit Salbei-Nussbutter & Hokkaido',
    cuisine: 'Italian',
    family: 'pasta_noodle',
    protein: 'dairy_veg',
    meals: ['dinner', 'lunch'],
    weather: 'cold',
    effort: 'quick',
    taste: 'rich',
    techEn: 'Pan-Crisp',
    techDe: 'Pfannen-Rösten',
    kcal: 610, p: 18, c: 72, f: 27,
    ings: [
      [350, 'g', 'potato gnocchi', 'Kartoffel-Gnocchi', 'dry_goods'],
      [250, 'g', 'hokkaido pumpkin', 'Hokkaido-Kürbis', 'produce'],
      [35, 'g', 'butter', 'Butter', 'dry_goods'],
      [12, 'leaves', 'fresh sage', 'Salbeiblätter', 'produce'],
      [50, 'g', 'parmesan', 'Parmesan', 'dry_goods'],
      [30, 'g', 'toasted hazelnuts', 'Haselnüsse', 'dry_goods'],
      [60, 'g', 'baby spinach', 'Babyspinat', 'produce']
    ],
    steps: [
      [12, 'Roast or sauté diced pumpkin until caramelized and tender.', 'Kürbiswürfel weich und karamellisiert anbraten.'],
      [8, 'Pan-fry gnocchi directly in olive oil until golden and pillowy.', 'Gnocchi direkt in der Pfanne goldbraun und knusprig braten.'],
      [4, 'Foam butter with sage leaves until nutty, toss in gnocchi, pumpkin, spinach, hazelnuts, and parmesan.', 'Butter mit Salbei bräunen, Gnocchi, Kürbis, Spinat, Haselnüsse und Parmesan schwenken.']
    ]
  },
  {
    id: 'orig-korean-beef-bulgogi',
    en: 'Pear-Marinated Korean Beef Bulgogi with Kimchi Rice',
    de: 'Koreanisches Rindfleisch-Bulgogi mit Kimchi-Reis',
    cuisine: 'Korean',
    family: 'stir_fry_wok',
    protein: 'beef',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'medium',
    taste: 'umami',
    techEn: 'High-Heat Sear',
    techDe: 'Scharfes Anbraten',
    kcal: 610, p: 39, c: 60, f: 23,
    ings: [
      [300, 'g', 'thinly sliced ribeye beef', 'dünn geschnittenes Rindersteak', 'butchery'],
      [0.5, 'pcs', 'ripe pear', 'reife Birne', 'produce'],
      [2, 'tbsp', 'soy sauce', 'Sojasauce', 'dry_goods'],
      [1, 'tbsp', 'sesame oil', 'Sesamöl', 'dry_goods'],
      [140, 'g', 'jasmine rice', 'Jasminreis', 'dry_goods'],
      [100, 'g', 'kimchi', 'Kimchi', 'produce'],
      [3, 'pcs', 'scallions', 'Frühlingszwiebeln', 'produce']
    ],
    steps: [
      [10, 'Marinate sliced beef with grated pear, garlic, ginger, soy sauce, and sesame oil.', 'Rindfleisch mit geriebener Birne, Knoblauch, Ingwer, Sojasauce und Sesamöl marinieren.'],
      [14, 'Steam rice; sear beef in a smoking-hot skillet in 2 minutes so edges caramelize.', 'Reis dämpfen; Rindfleisch extrem heiß 2 Minuten karamellisieren.'],
      [2, 'Serve with scallions, sesame seeds, and tangy kimchi.', 'Mit Frühlingszwiebeln, Sesam und Kimchi servieren.']
    ]
  },
  {
    id: 'orig-moroccan-chickpea-lamb-tagine',
    en: 'Moroccan Spiced Lamb & Apricot Tagine',
    de: 'Marokkanische Lamm-Aprikosen-Tajine mit Kichererbsen',
    cuisine: 'Moroccan',
    family: 'curry_braise',
    protein: 'lamb',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'elaborate',
    taste: 'rich',
    techEn: 'Slow Tagine',
    techDe: 'Sanftes Schmoren',
    kcal: 630, p: 38, c: 56, f: 28,
    ings: [
      [320, 'g', 'diced lamb shoulder', 'Lammschulter gewürfelt', 'butchery'],
      [200, 'g', 'chickpeas', 'Kichererbsen', 'dry_goods'],
      [60, 'g', 'dried apricots', 'getrocknete Aprikosen', 'dry_goods'],
      [1, 'pcs', 'onion', 'Zwiebel', 'produce'],
      [1.5, 'tbsp', 'ras el hanout', 'Ras el Hanout', 'spices'],
      [120, 'g', 'couscous', 'Couscous', 'dry_goods'],
      [30, 'g', 'toasted almonds', 'geröstete Mandeln', 'dry_goods']
    ],
    steps: [
      [8, 'Sear lamb shoulder until browned; soften onion with ras el hanout and ginger.', 'Lamm scharf anbraten; Zwiebel mit Ras el Hanout und Ingwer andünsten.'],
      [45, 'Add broth, chickpeas, and apricots; cover and braise slowly until fork-tender.', 'Brühe, Kichererbsen und Aprikosen zugeben und abgedeckt butterweich schmoren.'],
      [6, 'Serve over steamed couscous topped with toasted almonds and herbs.', 'Auf gedämpftem Couscous mit Mandeln und Kräutern servieren.']
    ]
  },
  {
    id: 'orig-harissa-sheetpan-chicken',
    en: 'Sheet-Pan Harissa Roast Chicken & Root Vegetables',
    de: 'Ofenblech-Harissa-Hähnchen mit Wurzelgemüse',
    cuisine: 'North African',
    family: 'roast_bake',
    protein: 'chicken',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'quick',
    taste: 'smoky',
    techEn: 'Sheet-Pan Roast',
    techDe: 'Ofenblech-Rösten',
    kcal: 580, p: 42, c: 42, f: 26,
    ings: [
      [350, 'g', 'chicken thighs', 'Hähnchenschenkel', 'butchery'],
      [250, 'g', 'carrots', 'Karotten', 'produce'],
      [250, 'g', 'parsnips', 'Pastinaken', 'produce'],
      [1, 'pcs', 'red onion', 'rote Zwiebel', 'produce'],
      [2, 'tbsp', 'rose harissa', 'Rosen-Harissa', 'spices'],
      [100, 'g', 'greek yogurt', 'griechischer Joghurt', 'dry_goods'],
      [1, 'pcs', 'lemon', 'Zitrone', 'produce']
    ],
    steps: [
      [6, 'Toss chicken thighs and wedged roots with harissa, olive oil, lemon zest, and salt.', 'Hähnchen und Wurzelgemüse mit Harissa, Öl, Zitronenabrieb und Salz mischen.'],
      [32, 'Roast on a single sheet pan at 210°C until chicken skin is crisp and roots caramelize.', 'Auf einem Blech bei 210 °C knusprig und karamellisiert rösten.'],
      [2, 'Serve with cool lemon-swirled Greek yogurt.', 'Mit frischem Zitronen-Joghurt servieren.']
    ]
  },
  {
    id: 'orig-dal-makhani-jeera-rice',
    en: 'Velvety Black Lentil Dal Makhani & Cumin Rice',
    de: 'Samtiges Dal Makhani aus schwarzen Linsen mit Kreuzkümmelreis',
    cuisine: 'Indian',
    family: 'curry_braise',
    protein: 'legume',
    meals: ['dinner', 'lunch'],
    weather: 'cold',
    effort: 'elaborate',
    taste: 'comforting',
    techEn: 'Slow Simmer',
    techDe: 'Langes Schmoren',
    kcal: 570, p: 24, c: 72, f: 20,
    ings: [
      [200, 'g', 'black urad or beluga lentils', 'schwarze Belugalinsen', 'dry_goods'],
      [300, 'g', 'crushed tomatoes', 'passierte Tomaten', 'produce'],
      [140, 'g', 'basmati rice', 'Basmatireis', 'dry_goods'],
      [20, 'g', 'fresh ginger', 'Ingwer', 'produce'],
      [2, 'tsp', 'garam masala', 'Garam Masala', 'spices'],
      [1, 'tsp', 'cumin seeds', 'Kreuzkümmelsamen', 'spices'],
      [60, 'ml', 'coconut cream', 'Kokoscreme', 'dry_goods']
    ],
    steps: [
      [25, 'Simmer black lentils until tender with bay leaf and salt.', 'Schwarze Linsen mit Lorbeer weich kochen.'],
      [20, 'Bloom ginger, garlic, and garam masala; simmer with tomatoes and lentils, then enrich with coconut cream.', 'Ingwer, Knoblauch und Garam Masala anrösten, mit Tomaten und Linsen einkochen und cremig verfeinern.'],
      [12, 'Toast cumin seeds in oil and steam basmati rice; serve together.', 'Kreuzkümmel rösten, Basmatireis darin garen und zusammen anrichten.']
    ]
  },
  {
    id: 'orig-eggplant-parmigiana-bake',
    en: 'Roasted Aubergine Parmigiana with Basil Marinara',
    de: 'Gebackene Auberginen-Parmigiana mit Basilikum-Marinara',
    cuisine: 'Italian',
    family: 'roast_bake',
    protein: 'dairy_veg',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'elaborate',
    taste: 'rich',
    techEn: 'Layer & Bake',
    techDe: 'Schichten & Überbacken',
    kcal: 560, p: 24, c: 34, f: 36,
    ings: [
      [2, 'pcs', 'aubergines', 'Auberginen', 'produce'],
      [400, 'g', 'san marzano tomatoes', 'San-Marzano-Tomaten', 'produce'],
      [150, 'g', 'mozzarella', 'Mozzarella', 'dry_goods'],
      [50, 'g', 'parmesan', 'Parmesan', 'dry_goods'],
      [20, 'g', 'fresh basil', 'Basilikum', 'produce'],
      [2, 'cloves', 'garlic', 'Knoblauch', 'produce']
    ],
    steps: [
      [20, 'Slice aubergines lengthwise, brush with olive oil, and roast at 215°C until golden.', 'Auberginenscheiben ölen und bei 215 °C goldbraun vorrösten.'],
      [12, 'Simmer crushed tomatoes with garlic and basil into a bright marinara.', 'Tomaten mit Knoblauch und Basilikum zur Marinara einkochen.'],
      [20, 'Layer aubergine, sauce, mozzarella, and parmesan; bake at 200°C until bubbling and browned.', 'Schichtweise mit Sauce und Käse bei 200 °C goldbraun überbacken.']
    ]
  },
  {
    id: 'orig-spinach-ricotta-cannelloni',
    en: 'Baked Spinach & Ricotta Cannelloni with Nutmeg',
    de: 'Überbackene Spinat-Ricotta-Cannelloni mit Muskat',
    cuisine: 'Italian',
    family: 'pasta_noodle',
    protein: 'dairy_veg',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'elaborate',
    taste: 'comforting',
    techEn: 'Stuff & Bake',
    techDe: 'Füllen & Überbacken',
    kcal: 610, p: 28, c: 64, f: 26,
    ings: [
      [160, 'g', 'cannelloni tubes', 'Cannelloni', 'dry_goods'],
      [250, 'g', 'ricotta', 'Ricotta', 'dry_goods'],
      [250, 'g', 'fresh spinach', 'frischer Spinat', 'produce'],
      [400, 'g', 'tomato passata', 'Tomatenpassata', 'produce'],
      [50, 'g', 'parmesan', 'Parmesan', 'dry_goods'],
      [0.25, 'tsp', 'grated nutmeg', 'Muskatnuss', 'spices']
    ],
    steps: [
      [6, 'Wilt spinach, squeeze dry, chop, and mix with ricotta, nutmeg, lemon zest, and half the parmesan.', 'Spinat dünsten, ausdrücken und mit Ricotta, Muskat und Parmesan verrühren.'],
      [6, 'Pipe filling into cannelloni tubes and nestle in passata inside a baking dish.', 'Cannelloni füllen und in Tomatenpassata in eine Auflaufform legen.'],
      [30, 'Top with remaining passata and parmesan; bake at 195°C until golden and bubbling.', 'Mit Passata und Parmesan bedecken und bei 195 °C 30 Minuten backen.']
    ]
  },
  {
    id: 'orig-crispy-duck-cherry-jus',
    en: 'Crispy Duck Breast with Sour Cherry Jus & Celeriac Mash',
    de: 'Knusprige Entenbrust mit Sauerkirsch-Jus & Selleriepüree',
    cuisine: 'French',
    family: 'grill_sear',
    protein: 'poultry',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'elaborate',
    taste: 'rich',
    techEn: 'Cold-Pan Render',
    techDe: 'Kalt-Anbraten & Glasieren',
    kcal: 620, p: 38, c: 34, f: 36,
    ings: [
      [320, 'g', 'duck breast', 'Entenbrust', 'butchery'],
      [350, 'g', 'celeriac', 'Knollensellerie', 'produce'],
      [120, 'g', 'sour cherries', 'Sauerkirschen', 'produce'],
      [100, 'ml', 'red wine', 'Rotwein', 'dry_goods'],
      [15, 'g', 'butter', 'Butter', 'dry_goods'],
      [10, 'g', 'fresh thyme', 'Thymian', 'produce']
    ],
    steps: [
      [18, 'Simmer diced celeriac until soft and blend with butter into silky puree.', 'Selleriewürfel weich kochen und mit Butter samtig pürieren.'],
      [12, 'Score duck skin, render slowly in a cold pan until crisp, flip briefly to medium-rare, and rest.', 'Entenhaut einschneiden, langsam knusprig auslassen, kurz wenden und ruhen lassen.'],
      [6, 'Reduce red wine, cherries, and thyme into glossy jus; slice duck over celeriac mash.', 'Rotwein, Kirschen und Thymian einreduzieren und zur aufgeschnittenen Ente servieren.']
    ]
  },
  {
    id: 'orig-braised-fennel-white-beans',
    en: 'Caramelized Fennel, White Bean & Lemon Pangrattato Skillet',
    de: 'Geschmorter Fenchel mit weißen Bohnen & Zitronen-Bröseln',
    cuisine: 'Italian',
    family: 'roast_bake',
    protein: 'legume',
    meals: ['dinner', 'lunch'],
    weather: 'cold',
    effort: 'quick',
    taste: 'bright',
    techEn: 'Braise & Crisp',
    techDe: 'Schmoren & Rösten',
    kcal: 470, p: 19, c: 56, f: 18,
    ings: [
      [2, 'pcs', 'fennel bulbs', 'Fenchelknollen', 'produce'],
      [360, 'g', 'butter beans', 'weiße Riesenbohnen', 'dry_goods'],
      [50, 'g', 'sourdough breadcrumbs', 'Sauerteig-Brösel', 'dry_goods'],
      [1, 'pcs', 'lemon', 'Zitrone', 'produce'],
      [2, 'cloves', 'garlic', 'Knoblauch', 'produce'],
      [150, 'ml', 'vegetable broth', 'Gemüsebrühe', 'dry_goods']
    ],
    steps: [
      [12, 'Sear fennel wedges in olive oil until golden, then braise with garlic and broth.', 'Fenchelspalten goldbraun anbraten und mit Knoblauch und Brühe schmoren.'],
      [6, 'Fold in butter beans until saucy and creamy.', 'Weiße Bohnen unterheben und sämig ziehen lassen.'],
      [4, 'Toast breadcrumbs with lemon zest and olive oil; scatter over the skillet.', 'Brösel mit Zitronenabrieb knusprig rösten und darüber streuen.']
    ]
  },
  {
    id: 'orig-sichuan-mapo-tofu',
    en: 'Aromatic Sichuan Mapo Tofu with Shiitake & Greens',
    de: 'Aromatisches Sichuan-Mapo-Tofu mit Shiitake & Pak Choi',
    cuisine: 'Chinese',
    family: 'stir_fry_wok',
    protein: 'tofu',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'quick',
    taste: 'umami',
    techEn: 'Wok Simmer',
    techDe: 'Wok-Schmoren',
    kcal: 510, p: 24, c: 60, f: 19,
    ings: [
      [350, 'g', 'silken or soft tofu', 'Seidentofu', 'dry_goods'],
      [180, 'g', 'shiitake mushrooms', 'Shiitake-Pilze', 'produce'],
      [1.5, 'tbsp', 'doubanjiang chili bean paste', 'Chili-Bohnenpaste', 'spices'],
      [1, 'tsp', 'sichuan peppercorns', 'Sichuan-Pfeffer', 'spices'],
      [140, 'g', 'jasmine rice', 'Jasminreis', 'dry_goods'],
      [180, 'g', 'bok choy', 'Pak Choi', 'produce'],
      [3, 'pcs', 'scallions', 'Frühlingszwiebeln', 'produce']
    ],
    steps: [
      [14, 'Steam jasmine rice and finely dice shiitake mushrooms.', 'Reis dämpfen und Shiitake fein würfeln.'],
      [6, 'Stir-fry shiitake, garlic, ginger, doubanjiang, and toasted ground Sichuan pepper until fragrant.', 'Shiitake, Knoblauch, Ingwer, Bohnenpaste und Sichuan-Pfeffer aromatisch anbraten.'],
      [6, 'Simmer cubed tofu gently in broth thickened with a splash of starch; serve with blanched bok choy.', 'Tofu sanft in der würzigen Sauce ziehen lassen und mit Pak Choi und Reis servieren.']
    ]
  },
  {
    id: 'orig-herb-crusted-salmon-lentils',
    en: 'Mustard-Herb Crusted Salmon on Warm Puy Lentils',
    de: 'Senf-Kräuter-Lachs auf warmen Puy-Linsen',
    cuisine: 'French',
    family: 'seafood_pan',
    protein: 'fish',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'medium',
    taste: 'rich',
    techEn: 'Roast & Simmer',
    techDe: 'Ofenrösten & Köcheln',
    kcal: 580, p: 44, c: 38, f: 27,
    ings: [
      [300, 'g', 'salmon fillet', 'Lachsfilet', 'butchery'],
      [150, 'g', 'puy lentils', 'Puy-Linsen', 'dry_goods'],
      [1, 'pcs', 'carrot', 'Karotte', 'produce'],
      [1, 'pcs', 'shallot', 'Schalotte', 'produce'],
      [1, 'tbsp', 'dijon mustard', 'Dijonsenf', 'dry_goods'],
      [20, 'g', 'fresh dill and parsley', 'Dill & Petersilie', 'produce'],
      [80, 'g', 'baby spinach', 'Babyspinat', 'produce']
    ],
    steps: [
      [20, 'Simmer lentils with diced carrot, shallot, and bay leaf until tender; fold in spinach and Dijon.', 'Linsen mit Karotte und Schalotte garen, dann Spinat und Senf unterheben.'],
      [12, 'Spread salmon with mustard and chopped herbs; bake at 200°C until flaky and moist.', 'Lachs mit Senf und Kräutern bestreichen und bei 200 °C saftig backen.'],
      [2, 'Plate salmon over warm lentils with a squeeze of lemon.', 'Lachs auf den warmen Linsen mit Zitrone servieren.']
    ]
  },
  {
    id: 'orig-cacio-e-pepe-roasted-broccoli',
    en: 'Rigatoni Cacio e Pepe with Charred Tenderstem Broccoli',
    de: 'Rigatoni Cacio e Pepe mit geröstetem Brokkolini',
    cuisine: 'Italian',
    family: 'pasta_noodle',
    protein: 'dairy_veg',
    meals: ['dinner', 'lunch'],
    weather: 'cold',
    effort: 'quick',
    taste: 'umami',
    techEn: 'Pasta Emulsion',
    techDe: 'Pasta-Emulsion',
    kcal: 590, p: 24, c: 74, f: 22,
    ings: [
      [180, 'g', 'rigatoni pasta', 'Rigatoni', 'dry_goods'],
      [250, 'g', 'tenderstem broccoli', 'Brokkolini', 'produce'],
      [70, 'g', 'pecorino romano', 'Pecorino Romano', 'dry_goods'],
      [1.5, 'tsp', 'cracked black pepper', 'grob geschroteter Pfeffer', 'spices'],
      [1, 'pcs', 'lemon', 'Zitrone', 'produce']
    ],
    steps: [
      [10, 'Boil rigatoni al dente, reserving a mug of starchy pasta water; roast broccoli in olive oil.', 'Rigatoni kochen (Kochwasser auffangen) und Brokkolini rösten.'],
      [3, 'Toast cracked pepper in a dry skillet, add pasta water, then toss in rigatoni off heat with finely grated pecorino.', 'Pfeffer rösten, mit Nudelwasser ablöschen und Rigatoni samt Pecorino cremig emulgieren.'],
      [2, 'Fold in charred broccoli and fresh lemon zest.', 'Gerösteten Brokkolini und Zitronenabrieb unterheben.']
    ]
  },
  {
    id: 'orig-massaman-tofu-sweet-potato',
    en: 'Thai Massaman Curry with Roasted Sweet Potato & Peanuts',
    de: 'Thai-Massaman-Curry mit Süßkartoffel, Tofu & Erdnüssen',
    cuisine: 'Thai',
    family: 'curry_braise',
    protein: 'tofu',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'medium',
    taste: 'comforting',
    techEn: 'Aromatic Simmer',
    techDe: 'Aromatisches Köcheln',
    kcal: 600, p: 22, c: 68, f: 26,
    ings: [
      [240, 'g', 'firm tofu', 'fester Tofu', 'dry_goods'],
      [300, 'g', 'sweet potato', 'Süßkartoffel', 'produce'],
      [250, 'ml', 'coconut milk', 'Kokosmilch', 'dry_goods'],
      [2, 'tbsp', 'massaman curry paste', 'Massaman-Currypaste', 'spices'],
      [35, 'g', 'roasted peanuts', 'geröstete Erdnüsse', 'dry_goods'],
      [140, 'g', 'jasmine rice', 'Jasminreis', 'dry_goods'],
      [1, 'pcs', 'lime', 'Limette', 'produce']
    ],
    steps: [
      [5, 'Fry massaman paste in the thick top of coconut milk until fragrant.', 'Massaman-Paste im oberen Teil der Kokosmilch aromatisch anrösten.'],
      [18, 'Simmer cubed sweet potato and seared tofu in remaining coconut milk until tender.', 'Süßkartoffel und angebratenen Tofu in der Kokosmilch weich köcheln.'],
      [2, 'Finish with lime juice and roasted peanuts; serve over steamed jasmine rice.', 'Mit Limette und Erdnüssen über Jasminreis servieren.']
    ]
  },
  {
    id: 'orig-wild-mushroom-barley-risotto',
    en: 'Porcini & Thyme Pearl Barley Risotto',
    de: 'Steinpilz-Thymian-Graupenrisotto mit Parmesan',
    cuisine: 'Italian',
    family: 'grain_risotto_rice',
    protein: 'plant',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'elaborate',
    taste: 'umami',
    techEn: 'Slow Ladle Stir',
    techDe: 'Risotto-Rühren',
    kcal: 540, p: 18, c: 74, f: 18,
    ings: [
      [160, 'g', 'pearl barley', 'Perlgraupen', 'dry_goods'],
      [250, 'g', 'wild mushrooms', 'Waldpilze', 'produce'],
      [700, 'ml', 'vegetable stock', 'Gemüsebrühe', 'dry_goods'],
      [1, 'pcs', 'shallot', 'Schalotte', 'produce'],
      [50, 'g', 'parmesan', 'Parmesan', 'dry_goods'],
      [15, 'g', 'fresh thyme', 'Thymian', 'produce'],
      [100, 'ml', 'dry white wine', 'trockener Weißwein', 'dry_goods']
    ],
    steps: [
      [6, 'Sauté shallot and barley in olive oil, deglaze with white wine.', 'Schalotte und Graupen anschwitzen und mit Weißwein ablöschen.'],
      [28, 'Add warm stock ladle by ladle until barley is tender and creamy.', 'Warme Brühe schöpfkellenweise zugeben, bis die Graupen cremig sind.'],
      [6, 'Sauté wild mushrooms with thyme, fold half into risotto with parmesan, and crown with the rest.', 'Pilze mit Thymian braten, mit Parmesan unterheben und den Rest als Topping setzen.']
    ]
  },
  {
    id: 'orig-pork-tenderloin-apple-cider',
    en: 'Seared Pork Tenderloin with Cider-Mustard Apples & Kale',
    de: 'Schweinefilet mit Apfel-Cidre-Senfsauce & Grünkohl',
    cuisine: 'German',
    family: 'grill_sear',
    protein: 'pork',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'medium',
    taste: 'rich',
    techEn: 'Pan-Sear & Deglaze',
    techDe: 'Anbraten & Ablöschen',
    kcal: 560, p: 44, c: 34, f: 24,
    ings: [
      [320, 'g', 'pork tenderloin', 'Schweinefilet', 'butchery'],
      [2, 'pcs', 'firm apples', 'feste Äpfel', 'produce'],
      [150, 'g', 'kale', 'Grünkohl', 'produce'],
      [150, 'ml', 'dry apple cider', 'trockener Apfelcidre', 'dry_goods'],
      [1, 'tbsp', 'wholegrain mustard', 'körniger Senf', 'dry_goods'],
      [250, 'g', 'baby potatoes', 'Drillinge', 'produce']
    ],
    steps: [
      [15, 'Roast halved baby potatoes; sear seasoned pork tenderloin medallions until golden and juicy.', 'Kartoffeln rösten; Schweinefilet-Medaillons saftig anbraten und ruhen lassen.'],
      [6, 'Caramelize apple wedges in the pan, deglaze with cider and mustard into a bright pan sauce.', 'Apfelspalten anbraten, mit Cidre und Senf zur Sauce reduzieren.'],
      [3, 'Wilt kale quickly in the pan juices and plate with pork and potatoes.', 'Grünkohl kurz im Fond schwenken und mit Filet und Kartoffeln servieren.']
    ]
  },
  {
    id: 'orig-georgian-khachapuri-spinach',
    en: 'Georgian Spinach & Herb Cheese Khachapuri Boats',
    de: 'Georgisches Spinat-Kräuter-Khachapuri aus dem Ofen',
    cuisine: 'Georgian',
    family: 'flatbread_wrap_taco',
    protein: 'dairy_veg',
    meals: ['dinner', 'brunch'],
    weather: 'cold',
    effort: 'elaborate',
    taste: 'comforting',
    techEn: 'Bake & Set Egg',
    techDe: 'Ofenbacken',
    kcal: 620, p: 28, c: 62, f: 28,
    ings: [
      [200, 'g', 'bread flour', 'Weizenmehl', 'dry_goods'],
      [150, 'g', 'mozzarella and feta blend', 'Mozzarella & Feta', 'dry_goods'],
      [120, 'g', 'fresh spinach', 'Spinat', 'produce'],
      [2, 'pcs', 'eggs', 'Eier', 'butchery'],
      [1, 'tsp', 'instant yeast', 'Trockenhefe', 'dry_goods'],
      [15, 'g', 'fresh dill and parsley', 'Dill & Petersilie', 'produce']
    ],
    steps: [
      [25, 'Knead flour, yeast, warm water, and olive oil; let rise briefly and shape two boats.', 'Hefeteig kneten, kurz gehen lassen und zu zwei Schiffchen formen.'],
      [15, 'Fill with chopped spinach, herbs, mozzarella, and feta; bake at 220°C until golden.', 'Mit Spinat, Kräutern und Käse füllen und bei 220 °C goldbraun backen.'],
      [4, 'Crack an egg into the center of each boat and bake 3–4 minutes until just set.', 'Je ein Ei in die Mitte setzen und 3–4 Minuten fertig backen.']
    ]
  },
  {
    id: 'orig-spanish-chorizo-chickpea-bake',
    en: 'Smoky Spanish Chickpea, Roasted Pepper & Cod Bake',
    de: 'Spanischer Kabeljau-Kichererbsen-Paprika-Auflauf',
    cuisine: 'Spanish',
    family: 'roast_bake',
    protein: 'fish',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'quick',
    taste: 'smoky',
    techEn: 'One-Dish Bake',
    techDe: 'Ofen-Schmoren',
    kcal: 520, p: 42, c: 42, f: 18,
    ings: [
      [300, 'g', 'cod loin', 'Kabeljaurückenfilet', 'butchery'],
      [300, 'g', 'cooked chickpeas', 'gekochte Kichererbsen', 'dry_goods'],
      [2, 'pcs', 'roasted red peppers', 'geröstete rote Paprika', 'produce'],
      [300, 'g', 'crushed tomatoes', 'gehackte Tomaten', 'produce'],
      [1.5, 'tsp', 'smoked pimenton', 'geräuchertes Paprikapulver', 'spices'],
      [15, 'g', 'fresh parsley', 'Petersilie', 'produce']
    ],
    steps: [
      [8, 'Simmer chickpeas, sliced peppers, garlic, smoked paprika, and tomatoes in an ovenproof dish.', 'Kichererbsen, Paprika, Knoblauch, Pimentón und Tomaten kurz einkochen.'],
      [14, 'Nestle seasoned cod into the sauce and bake at 200°C until fish flakes cleanly.', 'Kabeljau in die Sauce setzen und bei 200 °C 14 Minuten garen.'],
      [1, 'Finish with olive oil, lemon zest, and parsley.', 'Mit Olivenöl, Zitronenabrieb und Petersilie servieren.']
    ]
  },
  {
    id: 'orig-chicken-piccata-green-beans',
    en: 'Lemon-Caper Chicken Piccata with Garlic Green Beans',
    de: 'Zitronen-Kapern-Hähnchen-Piccata mit Knoblauchbohnen',
    cuisine: 'Italian',
    family: 'grill_sear',
    protein: 'chicken',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'quick',
    taste: 'bright',
    techEn: 'Sauté & Pan Sauce',
    techDe: 'Braten & Pfannensauce',
    kcal: 510, p: 44, c: 30, f: 22,
    ings: [
      [300, 'g', 'chicken breast cutlets', 'Hähnchenschnitzel', 'butchery'],
      [250, 'g', 'green beans', 'grüne Bohnen', 'produce'],
      [2, 'tbsp', 'capers', 'Kapern', 'dry_goods'],
      [1, 'pcs', 'lemon', 'Zitrone', 'produce'],
      [20, 'g', 'butter', 'Butter', 'dry_goods'],
      [100, 'ml', 'white wine or broth', 'Weißwein oder Brühe', 'dry_goods'],
      [200, 'g', 'mashed potatoes', 'Kartoffelpüree', 'produce']
    ],
    steps: [
      [6, 'Dust thin chicken cutlets lightly in flour and sear golden on both sides; set aside.', 'Dünne Hähnchenfilets leicht mehlieren und beidseitig goldbraun braten.'],
      [5, 'Deglaze pan with wine, lemon juice, capers, and cold butter to create a glossy sauce.', 'Pfanne mit Wein, Zitronensaft, Kapern und Butter zur Sauce binden.'],
      [5, 'Sauté blanched green beans with garlic and serve with chicken and sauce.', 'Blanchierte Bohnen mit Knoblauch schwenken und zusammen anrichten.']
    ]
  },
  {
    id: 'orig-dan-dan-mushroom-noodles',
    en: 'Crispy Shiitake & Sesame Dan Dan Noodles',
    de: 'Sichuan-Dan-Dan-Nudeln mit knusprigen Shiitake & Sesam',
    cuisine: 'Chinese',
    family: 'pasta_noodle',
    protein: 'plant',
    meals: ['dinner', 'lunch'],
    weather: 'cold',
    effort: 'quick',
    taste: 'umami',
    techEn: 'Sauce & Toss',
    techDe: 'Wok & Schwenken',
    kcal: 570, p: 20, c: 72, f: 22,
    ings: [
      [180, 'g', 'wheat noodles', 'asiatische Weizennudeln', 'dry_goods'],
      [220, 'g', 'shiitake mushrooms', 'Shiitake-Pilze', 'produce'],
      [2, 'tbsp', 'chinese sesame paste or tahini', 'Sesampaste / Tahin', 'dry_goods'],
      [1, 'tbsp', 'chili crisp oil', 'Chili-Crisp-Öl', 'spices'],
      [200, 'g', 'bok choy', 'Pak Choi', 'produce'],
      [2, 'tbsp', 'soy sauce', 'Sojasauce', 'dry_goods'],
      [30, 'g', 'crushed peanuts', 'gehackte Erdnüsse', 'dry_goods']
    ],
    steps: [
      [7, 'Fry finely chopped shiitake with soy sauce and five-spice until crispy and savory.', 'Fein gehackte Shiitake mit Sojasauce kross braten.'],
      [5, 'Whisk sesame paste, chili oil, black vinegar, soy sauce, and noodle water in bowls.', 'Sesampaste, Chiliöl, Essig, Sojasauce und Nudelwasser verrühren.'],
      [4, 'Boil noodles and bok choy; toss into sauce and top with crispy shiitake and peanuts.', 'Nudeln und Pak Choi garen, in der Sauce wenden und mit Pilzen und Erdnüssen toppen.']
    ]
  },
  {
    id: 'orig-shepherds-pie-lentil-sweet-potato',
    en: 'Smoky Puy Lentil & Sweet Potato Shepherd’s Pie',
    de: 'Herzhafter Linsen-Shepherd’s-Pie mit Süßkartoffelkruste',
    cuisine: 'British',
    family: 'roast_bake',
    protein: 'legume',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'elaborate',
    taste: 'comforting',
    techEn: 'Simmer & Gratinate',
    techDe: 'Schmoren & Überbacken',
    kcal: 540, p: 21, c: 76, f: 16,
    ings: [
      [200, 'g', 'green or puy lentils', 'grüne Linsen', 'dry_goods'],
      [450, 'g', 'sweet potatoes', 'Süßkartoffeln', 'produce'],
      [2, 'pcs', 'carrots', 'Karotten', 'produce'],
      [150, 'g', 'mushrooms', 'Champignons', 'produce'],
      [100, 'g', 'green peas', 'Erbsen', 'produce'],
      [2, 'tbsp', 'tomato paste', 'Tomatenmark', 'dry_goods'],
      [10, 'g', 'fresh rosemary', 'Rosmarin', 'produce']
    ],
    steps: [
      [18, 'Boil and mash sweet potatoes with olive oil and nutmeg.', 'Süßkartoffeln kochen und mit Olivenöl und Muskat stampfen.'],
      [16, 'Simmer sautéed carrots, mushrooms, lentils, tomato paste, rosemary, and peas in broth.', 'Gemüse, Linsen, Tomatenmark, Rosmarin und Erbsen sämig einkochen.'],
      [18, 'Spread mash over lentil filling and bake at 205°C until peaks brown.', 'Püree auf der Füllung verteilen und bei 205 °C goldbraun überbacken.']
    ]
  },
  {
    id: 'orig-thai-red-curry-prawns',
    en: 'Fragrant Thai Red Curry with Prawns & Pumpkin',
    de: 'Duftendes Thai-Rot-Curry mit Garnelen & Kürbis',
    cuisine: 'Thai',
    family: 'curry_braise',
    protein: 'seafood',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'quick',
    taste: 'rich',
    techEn: 'Simmer & Poach',
    techDe: 'Curry-Köcheln',
    kcal: 560, p: 32, c: 58, f: 22,
    ings: [
      [260, 'g', 'king prawns', 'Riesengarnelen', 'butchery'],
      [250, 'g', 'butternut pumpkin', 'Butternutkürbis', 'produce'],
      [250, 'ml', 'coconut milk', 'Kokosmilch', 'dry_goods'],
      [2, 'tbsp', 'red curry paste', 'rote Currypaste', 'spices'],
      [120, 'g', 'green beans', 'grüne Bohnen', 'produce'],
      [140, 'g', 'jasmine rice', 'Jasminreis', 'dry_goods'],
      [1, 'pcs', 'lime', 'Limette', 'produce']
    ],
    steps: [
      [5, 'Sauté red curry paste in coconut cream until aromatic.', 'Rote Currypaste in Kokoscreme duftend anrösten.'],
      [12, 'Simmer diced pumpkin and green beans in coconut milk until tender.', 'Kürbis und grüne Bohnen in Kokosmilch garen.'],
      [4, 'Poach prawns in the curry for 3 minutes, add lime juice, and serve with jasmine rice.', 'Garnelen 3 Minuten im Curry gar ziehen lassen und mit Limette und Reis servieren.']
    ]
  },
  {
    id: 'orig-beef-broccoli-ginger-wok',
    en: 'Velveted Beef & Ginger Broccoli Stir-Fry',
    de: 'Zartes Rindfleisch-Brokkoli-Wokgericht mit Ingwer',
    cuisine: 'Chinese',
    family: 'stir_fry_wok',
    protein: 'beef',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'quick',
    taste: 'umami',
    techEn: 'Wok Flash-Sear',
    techDe: 'Wok-Kurzbraten',
    kcal: 550, p: 40, c: 54, f: 18,
    ings: [
      [280, 'g', 'flank steak', 'Flanksteak', 'butchery'],
      [300, 'g', 'broccoli florets', 'Brokkoli', 'produce'],
      [20, 'g', 'fresh ginger', 'Ingwer', 'produce'],
      [2, 'cloves', 'garlic', 'Knoblauch', 'produce'],
      [2, 'tbsp', 'soy sauce', 'Sojasauce', 'dry_goods'],
      [1, 'tbsp', 'oyster or mushroom sauce', 'Austern- oder Pilzsauce', 'dry_goods'],
      [140, 'g', 'brown rice', 'Vollkornreis', 'dry_goods']
    ],
    steps: [
      [16, 'Cook brown rice; slice flank steak thinly against the grain and toss with a pinch of cornstarch.', 'Reis garen; Steak gegen die Faser fein schneiden und leicht mit Stärke wenden.'],
      [4, 'Flash-sear beef in a scorching wok for 90 seconds; remove.', 'Rindfleisch im heißen Wok 90 Sekunden scharf anbraten und herausnehmen.'],
      [5, 'Stir-fry broccoli, ginger, and garlic; return beef with glossy sauce and serve over rice.', 'Brokkoli, Ingwer und Knoblauch braten, Fleisch und Sauce zugeben und auf Reis anrichten.']
    ]
  },
  {
    id: 'orig-roasted-cauliflower-palak-paneer',
    en: 'Creamy Spinach Palak Paneer with Garlic Naan',
    de: 'Cremiges Spinat-Palak-Paneer mit Knoblauch-Naan',
    cuisine: 'Indian',
    family: 'curry_braise',
    protein: 'dairy_veg',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'medium',
    taste: 'umami',
    techEn: 'Blanch & Simmer',
    techDe: 'Blanchieren & Schmoren',
    kcal: 590, p: 28, c: 48, f: 31,
    ings: [
      [220, 'g', 'paneer cheese', 'Paneer', 'dry_goods'],
      [350, 'g', 'fresh spinach', 'frischer Spinat', 'produce'],
      [1, 'pcs', 'onion', 'Zwiebel', 'produce'],
      [2, 'cloves', 'garlic', 'Knoblauch', 'produce'],
      [15, 'g', 'fresh ginger', 'Ingwer', 'produce'],
      [1.5, 'tsp', 'garam masala', 'Garam Masala', 'spices'],
      [2, 'pcs', 'whole-wheat naan', 'Vollkorn-Naan', 'dry_goods']
    ],
    steps: [
      [5, 'Blanch spinach 1 minute, plunge into cold water, and blend into emerald puree.', 'Spinat kurz blanchieren, abschrecken und leuchtend grün pürieren.'],
      [10, 'Sear paneer cubes golden; sauté onion, garlic, ginger, cumin, and garam masala.', 'Paneer goldbraun braten; Zwiebel, Knoblauch, Ingwer und Gewürze anschwitzen.'],
      [6, 'Simmer spinach puree with spices, fold in golden paneer, and serve with warm naan.', 'Spinatpüree kurz köcheln, Paneer unterheben und mit warmem Naan servieren.']
    ]
  },
  {
    id: 'orig-baked-ziti-roasted-peppers',
    en: 'Smoky Roasted-Pepper & Turkey Sausage Rigatoni Bake',
    de: 'Rigatoni-Ofenauflauf mit Röstpaprika & Geflügelwurst',
    cuisine: 'Italian',
    family: 'roast_bake',
    protein: 'poultry',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'medium',
    taste: 'comforting',
    techEn: 'Oven Gratin',
    techDe: 'Ofen-Überbacken',
    kcal: 620, p: 36, c: 68, f: 22,
    ings: [
      [180, 'g', 'whole-wheat rigatoni', 'Vollkorn-Rigatoni', 'dry_goods'],
      [240, 'g', 'fennel turkey sausage', 'Fenchel-Geflügelbratwurst', 'butchery'],
      [2, 'pcs', 'red bell peppers', 'rote Paprika', 'produce'],
      [400, 'g', 'crushed tomatoes', 'gehackte Tomaten', 'produce'],
      [100, 'g', 'mozzarella', 'Mozzarella', 'dry_goods'],
      [80, 'g', 'baby spinach', 'Spinat', 'produce']
    ],
    steps: [
      [10, 'Brown crumbled sausage with sliced peppers; simmer with crushed tomatoes and oregano.', 'Wurstbrät mit Paprika anbraten und mit Tomaten und Oregano einkochen.'],
      [8, 'Par-boil rigatoni, fold into sauce with spinach, and transfer to baking dish.', 'Rigatoni bissfest vorkochen, mit Spinat und Sauce mischen und einfüllen.'],
      [16, 'Top with mozzarella and bake at 205°C until bubbling and golden.', 'Mit Mozzarella bestreuen und bei 205 °C 16 Minuten überbacken.']
    ]
  },
  {
    id: 'orig-stuffed-bell-peppers-quinoa',
    en: 'Mediterranean Quinoa, Olive & Feta Stuffed Peppers',
    de: 'Gefüllte Paprika mit Quinoa, Oliven & Feta',
    cuisine: 'Greek',
    family: 'roast_bake',
    protein: 'dairy_veg',
    meals: ['dinner', 'lunch'],
    weather: 'cold',
    effort: 'medium',
    taste: 'bright',
    techEn: 'Stuff & Roast',
    techDe: 'Füllen & Rösten',
    kcal: 490, p: 20, c: 56, f: 20,
    ings: [
      [4, 'pcs', 'bell peppers', 'Paprikaschoten', 'produce'],
      [140, 'g', 'quinoa', 'Quinoa', 'dry_goods'],
      [180, 'g', 'chickpeas', 'Kichererbsen', 'dry_goods'],
      [80, 'g', 'feta cheese', 'Feta', 'dry_goods'],
      [40, 'g', 'kalamata olives', 'Kalamata-Oliven', 'dry_goods'],
      [200, 'g', 'diced tomatoes', 'Tomatenwürfel', 'produce'],
      [1, 'tsp', 'oregano', 'Oregano', 'spices']
    ],
    steps: [
      [14, 'Cook quinoa and mix with chickpeas, tomatoes, chopped olives, oregano, and half the feta.', 'Quinoa garen und mit Kichererbsen, Tomaten, Oliven, Oregano und Feta mischen.'],
      [25, 'Stuff halved bell peppers, top with remaining feta, and bake covered then uncovered at 200°C.', 'Halbierte Paprika füllen, mit Feta toppen und bei 200 °C 25 Minuten backen.'],
      [2, 'Finish with olive oil and fresh herbs.', 'Mit Olivenöl und frischen Kräutern servieren.']
    ]
  },
  {
    id: 'orig-seared-scallops-cauliflower-puree',
    en: 'Golden Seared Scallops over Brown-Butter Cauliflower Puree',
    de: 'Gebratene Jakobsmuscheln auf Blumenkohlpüree',
    cuisine: 'French',
    family: 'seafood_pan',
    protein: 'seafood',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'elaborate',
    taste: 'rich',
    techEn: 'High-Heat Sear',
    techDe: 'Scharfes Braten',
    kcal: 470, p: 34, c: 28, f: 24,
    ings: [
      [280, 'g', 'king scallops', 'Jakobsmuscheln', 'butchery'],
      [400, 'g', 'cauliflower', 'Blumenkohl', 'produce'],
      [30, 'g', 'butter', 'Butter', 'dry_goods'],
      [100, 'g', 'green peas', 'Erbsen', 'produce'],
      [1, 'pcs', 'lemon', 'Zitrone', 'produce'],
      [15, 'g', 'fresh chives', 'Schnittlauch', 'produce']
    ],
    steps: [
      [15, 'Simmer cauliflower until very tender and blend with browned butter into velvet puree.', 'Blumenkohl weich kochen und mit Nussbutter samtig pürieren.'],
      [4, 'Pat scallops bone-dry and sear 90 seconds per side until a caramelized crust forms.', 'Jakobsmuscheln gut trockentupfen und je Seite 90 Sekunden kross anbraten.'],
      [2, 'Swoosh puree on warm plates, top with scallops, sweet blanched peas, lemon, and chives.', 'Püree auf Teller streichen, Muscheln, Erbsen, Zitrone und Schnittlauch anrichten.']
    ]
  },
  {
    id: 'orig-lamb-kofta-roasted-aubergine',
    en: 'Spiced Lamb Kofta with Charred Aubergine & Mint Yogurt',
    de: 'Gewürz-Lamm-Kofta mit gerösteter Aubergine & Minzjoghurt',
    cuisine: 'Levantine',
    family: 'grill_sear',
    protein: 'lamb',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'medium',
    taste: 'smoky',
    techEn: 'Griddle & Roast',
    techDe: 'Grillen & Rösten',
    kcal: 580, p: 38, c: 34, f: 32,
    ings: [
      [300, 'g', 'minced lamb', 'Lammhackfleisch', 'butchery'],
      [1, 'pcs', 'aubergine', 'Aubergine', 'produce'],
      [150, 'g', 'greek yogurt', 'griechischer Joghurt', 'dry_goods'],
      [1, 'tsp', 'ground cumin', 'Kreuzkümmel', 'spices'],
      [1, 'tsp', 'cinnamon', 'Zimt', 'spices'],
      [20, 'g', 'fresh mint and parsley', 'Minze & Petersilie', 'produce'],
      [2, 'pcs', 'flatbreads', 'Fladenbrote', 'dry_goods']
    ],
    steps: [
      [20, 'Roast halved scored aubergine with olive oil until silky inside.', 'Eingeschnittene Auberginenhälften im Ofen weich rösten.'],
      [8, 'Mix lamb with cumin, cinnamon, garlic, and herbs; form koftas and sear in a hot griddle pan.', 'Lamm mit Gewürzen und Kräutern formen und in der Grillpfanne kross braten.'],
      [2, 'Serve over roasted aubergine with mint yogurt and warm flatbread.', 'Mit Minzjoghurt und warmem Fladenbrot servieren.']
    ]
  },
  {
    id: 'orig-pad-see-ew-tofu-kale',
    en: 'Smoky Thai Pad See Ew with Crispy Tofu & Gai Lan',
    de: 'Rauchiges Thai-Pad-See-Ew mit Tofu & Grünkohl',
    cuisine: 'Thai',
    family: 'stir_fry_wok',
    protein: 'tofu',
    meals: ['dinner', 'lunch'],
    weather: 'cold',
    effort: 'quick',
    taste: 'umami',
    techEn: 'Wok Char',
    techDe: 'Wok-Anrösten',
    kcal: 560, p: 24, c: 72, f: 18,
    ings: [
      [180, 'g', 'wide rice noodles', 'breite Reisbandnudeln', 'dry_goods'],
      [240, 'g', 'firm tofu', 'fester Tofu', 'dry_goods'],
      [200, 'g', 'chinese broccoli or kale', 'Brokkolini oder Grünkohl', 'produce'],
      [2, 'pcs', 'eggs', 'Eier', 'butchery'],
      [2, 'tbsp', 'dark soy sauce', 'dunkle Sojasauce', 'dry_goods'],
      [1, 'tbsp', 'rice vinegar', 'Reisessig', 'dry_goods'],
      [2, 'cloves', 'garlic', 'Knoblauch', 'produce']
    ],
    steps: [
      [6, 'Soak wide rice noodles until pliable.', 'Reisbandnudeln einweichen, bis sie biegsam sind.'],
      [6, 'Sear tofu crisp in a hot wok, scramble eggs beside it, then add garlic and greens.', 'Tofu im Wok anbraten, Eier daneben stocken lassen, Knoblauch und Grünzeug zugeben.'],
      [4, 'Toss in noodles, dark soy sauce, and rice vinegar until lightly charred and glossy.', 'Nudeln mit dunkler Sojasauce und Reisessig rauchig schwenken.']
    ]
  },
  // Only 3 signature cold-weather soups across the entire 128-recipe collection!
  {
    id: 'orig-roasted-pumpkin-ginger-veloute',
    en: 'Roasted Hokkaido & Lemongrass Velouté with Pepitas',
    de: 'Geröstete Hokkaido-Zitronengras-Velouté mit Kürbiskernen',
    cuisine: 'Austrian',
    family: 'soup_stew',
    protein: 'plant',
    meals: ['dinner', 'lunch'],
    weather: 'cold',
    effort: 'quick',
    taste: 'comforting',
    techEn: 'Roast & Puree',
    techDe: 'Rösten & Pürieren',
    kcal: 420, p: 13, c: 48, f: 19,
    ings: [
      [600, 'g', 'hokkaido pumpkin', 'Hokkaido-Kürbis', 'produce'],
      [20, 'g', 'fresh ginger', 'Ingwer', 'produce'],
      [1, 'stalk', 'lemongrass', 'Zitronengras', 'produce'],
      [200, 'ml', 'coconut milk', 'Kokosmilch', 'dry_goods'],
      [500, 'ml', 'vegetable broth', 'Gemüsebrühe', 'dry_goods'],
      [30, 'g', 'toasted pumpkin seeds', 'geröstete Kürbiskerne', 'dry_goods'],
      [1, 'tbsp', 'pumpkin seed oil', 'Kürbiskernöl', 'dry_goods']
    ],
    steps: [
      [20, 'Roast pumpkin wedges with olive oil at 210°C for deep sweetness.', 'Kürbisspalten bei 210 °C aromatisch rösten.'],
      [10, 'Simmer roasted pumpkin with ginger, bruised lemongrass, broth, and coconut milk; remove lemongrass and blend silky.', 'Mit Ingwer, Zitronengras, Brühe und Kokosmilch köcheln und samtig pürieren.'],
      [2, 'Finish with Styrian pumpkin seed oil and toasted pepitas.', 'Mit Kürbiskernöl und gerösteten Kernen servieren.']
    ]
  },
  {
    id: 'orig-miso-shiitake-ramen',
    en: 'Rich White-Miso Shiitake Ramen with Jammy Egg',
    de: 'Aromatisches Miso-Shiitake-Ramen mit wachsweichem Ei',
    cuisine: 'Japanese',
    family: 'soup_stew',
    protein: 'egg',
    meals: ['dinner'],
    weather: 'cold',
    effort: 'medium',
    taste: 'umami',
    techEn: 'Dashi & Simmer',
    techDe: 'Brühe & Einlage',
    kcal: 540, p: 25, c: 64, f: 20,
    ings: [
      [160, 'g', 'ramen noodles', 'Ramen-Nudeln', 'dry_goods'],
      [200, 'g', 'shiitake mushrooms', 'Shiitake-Pilze', 'produce'],
      [3, 'tbsp', 'white miso paste', 'helle Misopaste', 'dry_goods'],
      [2, 'pcs', 'eggs', 'Eier', 'butchery'],
      [150, 'g', 'bok choy', 'Pak Choi', 'produce'],
      [100, 'g', 'sweet corn', 'Mais', 'produce'],
      [750, 'ml', 'kombu vegetable broth', 'Kombu-Gemüsebrühe', 'dry_goods']
    ],
    steps: [
      [7, 'Soft-boil eggs 6.5 minutes and chill; sear sliced shiitake mushrooms.', 'Eier 6,5 Minuten wachsweich kochen; Shiitake goldbraun braten.'],
      [8, 'Simmer broth with ginger and garlic, then whisk in miso off the boil.', 'Brühe mit Ingwer und Knoblauch ziehen lassen und Miso unterrühren.'],
      [4, 'Boil ramen and bok choy; assemble bowls with mushrooms, corn, scallions, and halved eggs.', 'Nudeln und Pak Choi garen und mit allen Toppings in Schalen anrichten.']
    ]
  },
  {
    id: 'orig-tuscan-ribollita-kale',
    en: 'Tuscan Cavolo Nero & Cannellini Ribollita',
    de: 'Toskanische Ribollita mit Schwarzkohl & Cannellini-Bohnen',
    cuisine: 'Italian',
    family: 'soup_stew',
    protein: 'legume',
    meals: ['dinner', 'lunch'],
    weather: 'cold',
    effort: 'medium',
    taste: 'comforting',
    techEn: 'Rustic Simmer',
    techDe: 'Rustikales Schmoren',
    kcal: 470, p: 20, c: 62, f: 15,
    ings: [
      [360, 'g', 'cannellini beans', 'Cannellini-Bohnen', 'dry_goods'],
      [200, 'g', 'cavolo nero kale', 'Schwarzkohl', 'produce'],
      [2, 'pcs', 'carrots', 'Karotten', 'produce'],
      [2, 'stalks', 'celery', 'Staudensellerie', 'produce'],
      [300, 'g', 'crushed tomatoes', 'gehackte Tomaten', 'produce'],
      [100, 'g', 'day-old sourdough', 'altbackenes Sauerteigbrot', 'dry_goods'],
      [1, 'sprig', 'rosemary', 'Rosmarin', 'produce']
    ],
    steps: [
      [8, 'Sweat diced carrots, celery, onion, garlic, and rosemary in olive oil.', 'Karotten, Sellerie, Zwiebel, Knoblauch und Rosmarin andünsten.'],
      [18, 'Simmer tomatoes, broth, shredded kale, and half mashed / half whole cannellini beans.', 'Tomaten, Brühe, Schwarzkohl und Bohnen sämig einkochen.'],
      [5, 'Fold in torn sourdough chunks to thicken and finish with peppery olive oil.', 'Brotstücke kurz ziehen lassen und mit bestem Olivenöl servieren.']
    ]
  }
];
