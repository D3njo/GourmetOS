/**
 * Dish-family taxonomy & weekly repetition caps — prevents "100x same soup" weeks.
 */

export const DISH_FAMILIES = [
  'soup_stew',
  'pasta_noodle',
  'salad_bowl',
  'stir_fry_wok',
  'roast_bake',
  'curry_braise',
  'grill_sear',
  'flatbread_wrap_taco',
  'grain_risotto_rice',
  'egg_breakfast',
  'seafood_pan',
  'dessert_sweet',
  'other'
];

export const WEEKLY_FAMILY_CAPS = {
  soup_stew: 1,
  pasta_noodle: 2,
  salad_bowl: 3,
  stir_fry_wok: 2,
  roast_bake: 2,
  curry_braise: 2,
  grill_sear: 2,
  flatbread_wrap_taco: 2,
  grain_risotto_rice: 2,
  egg_breakfast: 3,
  seafood_pan: 2,
  dessert_sweet: 1,
  other: 3
};

const DESSERT_SWEET_PATTERN =
  /\b(cake|kuchen|torte|tart|tarte|brownie|cookie|keks|cheesecake|mousse|tiramisu|crumble|custard|sorbet|gelato|ice cream|panna cotta|meringue|pavlova|macaron|churro|baklava|strudel|fudge|truffle dessert|parfait|clafoutis|galette sweet|flan|profiterole|eclair|cannoli|scone|shortbread|flapjack|banoffee|trifle)\b/i;

const SAVORY_PUDDING_PATTERN =
  /\b(yorkshire|black|white|blood|kidney|suet|pease|savory)\s+puddings?\b/i;

const SAVORY_DESSERT_CATEGORY_OVERRIDE =
  /\b(steak and kidney|shepherd'?s pie|cottage pie|pot pie|fish pie|meat pie|scotch pie|cumberland pie|rappie pie|yorkshire puddings?)\b/i;

function matchesDessertSweet(text) {
  if (DESSERT_SWEET_PATTERN.test(text)) return true;
  return /\bpuddings?\b/i.test(text) && !SAVORY_PUDDING_PATTERN.test(text);
}

const FAMILY_RULES = [
  [
    'soup_stew',
    /\b(soup|suppe|eintopf|stew|broth|brühe|chowder|bisque|gazpacho|ramen|pho|minestrone|consomm[eé]|bouillabaisse|laksa|velout[eé]|gumbo|mulligatawny|borscht|harira|tom yum|tom kha|sinigang|soto|avgolemono|goulash|gulasch|chili con carne|chili sin carne|potage|rib?ollita|caldo|zuppa|cazuela|hotpot|hot pot|cassoulet|blanquette|bourguignon|ragout|ragù\s+stew|irish stew|beef stew|lamb stew|lentil soup|pumpkin soup|tomato soup|onion soup|chicken soup)\b/i
  ],
  [
    'dessert_sweet',
    DESSERT_SWEET_PATTERN
  ],
  [
    'egg_breakfast',
    /\b(shakshuka|frittata|omelette|omelet|benedict|scrambled egg|poached egg|cilbir|çılbır|huevos|pancake|pfannkuchen|cr[eê]pe|waffle|waffel|french toast|porridge|oatmeal|overnight oats|granola|smoothie bowl|avocado toast|congee|breakfast burrito|breakfast taco|muesli|bircher|chia pudding|dutch baby|hash brown|migas|menemen|tamagoyaki)\b/i
  ],
  [
    'curry_braise',
    /\b(curry|tikka masala|korma|vindaloo|rogan josh|butter chicken|saag|palak|dal|dhal|daal|chana masala|rendang|massaman|panang|tagine|tajine|braised|geschmort|osso\s?buco|coq au vin|adobo|birria|mole|katsu curry|tandoori masala|madras|jalfrezi|balti|matar paneer|shahi paneer|khorma|butter paneer)\b/i
  ],
  [
    'stir_fry_wok',
    /\b(stir[\s-]?fry|wok|pfannengericht|kung pao|pad thai|pad see ew|yakisoba|chow mein|lo mein|teriyaki|bulgogi|japchae|mapo tofu|dan dan|sweet and sour|szechuan|sichuan|general tso|cashew chicken|beef and broccoli|mongolian|bibimbap|nasi goreng|mie goreng|larb|laab|drunken noodle|basil chicken|pad kra pao)\b/i
  ],
  [
    'pasta_noodle',
    /\b(pasta|spaghetti|linguine|penne|rigatoni|tagliatelle|fettuccine|pappardelle|orecchiette|fusilli|farfalle|bucatini|cacio e pepe|carbonara|amatriciana|bolognese|alfredo|puttanesca|arrabbiata|lasagn[ae]|ravioli|tortellini|gnocchi|cannelloni|manicotti|macaroni|mac and cheese|orzo|udon|soba|noodle|nudeln|spätzle|spaetzle|trofie|cavatelli)\b/i
  ],
  [
    'flatbread_wrap_taco',
    /\b(tacos?|burritos?|quesadillas?|enchiladas?|fajitas?|tostadas?|wraps?|flatbreads?|fladenbrot|pizza|focaccia|calzone|khachapuri|lahmacun|pide|pitas?|gyros|shawarma|falafel wrap|banh mi|bánh mì|panini|sandwich(?:es)?|tartines?|bruschetta|arepas?|empanadas?|galettes?|flammkuchen|naan wrap|queso|chimichangas?|souvlaki pita)\b/i
  ],
  [
    'salad_bowl',
    /\b(salad|salat|bowl|poke|pok[eé]|ceviche|carpaccio|tartare|panzanella|fattoush|tabbouleh|ni[cç]oise|caesar|caprese|cobb|waldorf|grain bowl|buddha bowl|power bowl|harvest bowl|mezze|b[uú]n|glass noodle|slaw|burrata salad|warm salad)\b/i
  ],
  [
    'grain_risotto_rice',
    /\b(risotto|paella|pilaf|pilau|plov|biryani|fried rice|gebratener reis|jambalaya|arroz|donburi|katsudon|oyakodon|gyudon|kitchari|khichdi|jollof|tahdig|farrotto|barleyotto|polenta|couscous|quinoa pilaf|bulgur pilaf|mujaddara|kedgeree|dirty rice)\b/i
  ],
  [
    'seafood_pan',
    /\b(salmon|lachs|cod|kabeljau|sea bass|wolfsbarsch|halibut|trout|forelle|mackerel|tuna steak|swordfish|snapper|barramundi|haddock|hake|monkfish|sardine|scallop|prawn|shrimp|garnele|gambas|mussel|clam|calamari|squid|octopus|fish cake|fish pie|fish and chips|crab cake|lobster|seafood)\b/i
  ],
  [
    'roast_bake',
    /\b(shepherd'?s pie|cottage pie|wellington|pot pie|steak and kidney|yorkshire pudding|quiche|strudel savory|stuffed pepper|stuffed zucchini|gefüllte|meatloaf|hackbraten|baked feta|spanakopita|b[oö]rek|pie)\b/i
  ],
  [
    'grill_sear',
    /\b(steak|ribeye|sirloin|entrec[oô]te|fillet mignon|burger|kofta|kebab|kebap|skewer|spie[ßs]|satay|yakitori|souvlaki|chop|kotelett|schnitzel|piccata|escalope|medallion|seared duck|duck breast|entenbrust|grilled chicken|peri[\s-]?peri|chimichurri|bbq|barbecue|cutlet|pork loin|lamb rack|lammkarree)\b/i
  ],
  [
    'roast_bake',
    /\b(roast|braten|baked|gebacken|auflauf|casserole|gratin|parmigiana|moussaka|sheet[\s-]?pan|traybake|tray bake|ofen|ratatouille|tian|shakshuka bake)\b/i
  ]
];

export function inferDishFamily(recipe) {
  if (!recipe) return 'other';
  if (recipe.dish_family && DISH_FAMILIES.includes(recipe.dish_family)) {
    return recipe.dish_family;
  }

  const cat = String(recipe.source?.category || '').toLowerCase();
  const text = [
    recipe.name,
    recipe.name_en,
    recipe.name_de,
    recipe.technique,
    recipe.technique_en,
    recipe.technique_de
  ]
    .filter(Boolean)
    .join(' ');

  if (cat === 'soup') return 'soup_stew';
  if (cat === 'dessert' && !SAVORY_DESSERT_CATEGORY_OVERRIDE.test(text)) return 'dessert_sweet';

  for (const [family, pattern] of FAMILY_RULES) {
    if (family === 'dessert_sweet') {
      if (matchesDessertSweet(text)) return family;
      continue;
    }
    if (pattern.test(text)) return family;
  }
  if (cat === 'pasta') return 'pasta_noodle';
  if (cat === 'seafood') return 'seafood_pan';
  if (cat === 'breakfast') return 'egg_breakfast';
  if (cat === 'starter') return 'salad_bowl';

  const meals = recipe.meal_type || [];
  if (meals.length === 1 && (meals[0] === 'breakfast' || meals[0] === 'brunch')) {
    return 'egg_breakfast';
  }

  return 'other';
}

export function getWeeklyFamilyCap(family) {
  return WEEKLY_FAMILY_CAPS[family] ?? 2;
}

export function isSoupOrStew(recipe) {
  return inferDishFamily(recipe) === 'soup_stew';
}

export function dishFamilyLabelKey(family) {
  return `dishFamily_${DISH_FAMILIES.includes(family) ? family : 'other'}`;
}
