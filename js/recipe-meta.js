/** Shared recipe metadata helpers (no circular imports). */

const PROTEIN_HINTS = [
  ['chicken', 'chicken'],
  ['hähnchen', 'chicken'],
  ['huhn', 'chicken'],
  ['turkey', 'poultry'],
  ['pute', 'poultry'],
  ['duck', 'poultry'],
  ['ente', 'poultry'],
  ['beef', 'beef'],
  ['rind', 'beef'],
  ['steak', 'beef'],
  ['brisket', 'beef'],
  ['oxtail', 'beef'],
  ['veal', 'beef'],
  ['lamb', 'lamb'],
  ['lamm', 'lamb'],
  ['pork', 'pork'],
  ['schwein', 'pork'],
  ['bacon', 'pork'],
  ['speck', 'pork'],
  ['chorizo', 'pork'],
  ['pancetta', 'pork'],
  ['prosciutto', 'pork'],
  ['venison', 'beef'],
  ['rabbit', 'pork'],
  ['meatball', 'beef'],
  ['meatloaf', 'beef'],
  ['salmon', 'fish'],
  ['lachs', 'fish'],
  ['tuna', 'fish'],
  ['thunfisch', 'fish'],
  ['cod', 'fish'],
  ['kabeljau', 'fish'],
  ['haddock', 'fish'],
  ['hake', 'fish'],
  ['bass', 'fish'],
  ['wolfsbarsch', 'fish'],
  ['barramundi', 'fish'],
  ['monkfish', 'fish'],
  ['saltfish', 'fish'],
  ['sardine', 'fish'],
  ['pilchard', 'fish'],
  ['herring', 'fish'],
  ['anchovy', 'fish'],
  ['anchovies', 'fish'],
  ['mackerel', 'fish'],
  ['trout', 'fish'],
  ['forelle', 'fish'],
  ['snapper', 'fish'],
  ['swordfish', 'fish'],
  ['halibut', 'fish'],
  ['seafood', 'fish'],
  ['prawn', 'seafood'],
  ['shrimp', 'seafood'],
  ['garnele', 'seafood'],
  ['gambas', 'seafood'],
  ['calamar', 'seafood'],
  ['squid', 'seafood'],
  ['scallop', 'seafood'],
  ['mussel', 'seafood'],
  ['clam', 'seafood'],
  ['lobster', 'seafood'],
  ['crab', 'seafood'],
  ['tofu', 'tofu'],
  ['tempeh', 'tofu'],
  ['seitan', 'plant'],
  ['edamame', 'legume'],
  ['lentil', 'legume'],
  ['linse', 'legume'],
  ['chickpea', 'legume'],
  ['kichererbse', 'legume'],
  ['black bean', 'legume'],
  ['white bean', 'legume'],
  ['kidney bean', 'legume'],
  ['cannellini', 'legume'],
  ['fava', 'legume'],
  ['bohnen', 'legume'],
  ['halloumi', 'dairy_veg'],
  ['paneer', 'dairy_veg'],
  ['ricotta', 'dairy_veg'],
  ['feta', 'dairy_veg'],
  ['burrata', 'dairy_veg'],
  ['mozzarella', 'dairy_veg'],
  ['egg', 'egg'],
  ['eier', 'egg'],
  ['shakshuka', 'egg'],
  ['frittata', 'egg'],
  ['omelette', 'egg'],
  ['mushroom', 'plant'],
  ['pilz', 'plant'],
  ['cauliflower', 'plant'],
  ['aubergine', 'plant'],
  ['eggplant', 'plant'],
  ['quinoa', 'plant'],
  ['farro', 'plant']
];

export function inferProtein(recipe) {
  if (!recipe) return 'other';
  if (recipe.primary_protein) return recipe.primary_protein;
  const text = [
    recipe.name,
    recipe.name_en,
    recipe.name_de,
    recipe.technique,
    recipe.technique_en,
    recipe.technique_de,
    recipe.source?.category,
    ...(recipe.ingredients || []).map((i) => i.name)
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  if (/\bmeat\b/.test(text) && !/\bno\s+meat\b/.test(text)) return 'meat';

  for (const [hint, protein] of PROTEIN_HINTS) {
    if (text.includes(hint)) return protein;
  }

  const cat = String(recipe.source?.category || '').toLowerCase();
  if (cat === 'vegetarian' || cat === 'vegan' || cat === 'side') return 'plant';
  if (cat === 'dessert') return 'dessert';
  return 'other';
}
