# GourmetOS

Weather-adaptive haute cuisine meal planner — Progressive Web App for GitHub Pages with **bilingual English / German (EN/DE)** UI, **128+ original offline recipes**, an **anti-repetition variety & nutrition-balance engine**, and an **AI Chef** (BYOK LLM + zero-key local generator).

## Highlights

- **Anti-Repetition Variety & Nutrition Engine**: Canonical dish-family taxonomy (`js/dish-family.js`), weekly caps (max 1 soup/stew per week, max 2 pasta, max 2 per cuisine/protein), soft weather blending, consecutive-day cooldowns, 14-day cooked-dish repeat protection, and active weekly macro/plant/seafood nutrition balancing (`js/nutrition-balance.js`).
- **128 Original Bilingual Offline Recipes**: Full ingredients, step-by-step preparation, nutrition metadata, editorial rationale, and local SVG dish artwork in `data/recipes-original.json` + `assets/dishes/`, alongside TheMealDB sync and optional Spoonacular expansion.
- **AI Chef Studio & Auto-AI Weekly Variety**: Bring your own API key (OpenAI, Google Gemini, OpenRouter, or custom OpenAI-compatible/Ollama endpoint, stored only in `localStorage`) with automatic fail-closed allergen/diet guardrails and a zero-key offline procedural culinary generator fallback (`js/ai-recipe-engine.js`, `js/local-recipe-generator.js`).
- **Explore Tab, Custom Recipes, Ratings & Cook History**: Search and filter the entire library, create/delete custom recipes, rate dishes 1–5 stars, log cooked meals, and jump straight into Today's plan.
- **Cook Mode with Interactive Timers**: Step-by-step mise en place, per-step countdown timers with completion chime, and post-cook rating + history logging.

## Structure

```
GourmetOS/
├── index.html
├── manifest.json
├── sw.js                         # Service worker (see js/config.js → SW_CACHE_VERSION)
├── css/app.css
├── assets/dishes/                # Offline editorial SVG dish artwork
├── js/
│   ├── app.js                    # Thin orchestrator
│   ├── dish-family.js            # 13 dish families + weekly caps
│   ├── nutrition-balance.js      # Macro/plant/seafood estimator + week balance boost
│   ├── ai-recipe-engine.js       # BYOK LLM + auto-AI weekly hook + fail-closed parser
│   ├── local-recipe-generator.js # Zero-key bilingual procedural culinary engine
│   ├── recommendation-engine.js  # Multi-axis variety, nutrition, pantry & rating scoring
│   ├── plan-engine.js            # 7-day builder with anti-repetition & auto-AI fill
│   ├── exclusions.js             # Allergen exclusions + plan sanitize
│   ├── diet-preferences.js       # Vegetarian, vegan, low carb, high protein, …
│   ├── i18n.js                   # Full EN / DE localization
│   ├── ui/                       # Today, Week, Explore, Preferences, AI Chef, Cook Mode
│   └── …
├── scripts/
│   ├── build-original-recipes.cjs
│   ├── validate-data.cjs
│   ├── test-plan-variety.cjs
│   ├── test-dish-family-and-nutrition.cjs
│   ├── test-ai-recipe-engine.cjs
│   ├── test-i18n.cjs
│   └── release-smoke.cjs
└── data/
    ├── recipes-original.json     # 128 GPLv3-authored full bilingual offline recipes
    ├── recipe-catalog.json       # Curated premium seeds
    ├── recipe-index.json         # External metadata index
    └── recipes-bundled.json      # Offline metadata stubs (planning only)
```

## Scripts

```bash
npm test                     # Full automated test & validation suite
npm run test:syntax          # ES module syntax check (all js/ files)
npm run test:data            # Validate JSON data + compliance rules + weather buckets
npm run test:measures        # Measure parsing (no NaN in formatAmount)
npm run test:exclusions      # Allergen filter + plan sanitize
npm run test:diet            # Diet-style filters
npm run test:inventory       # Home inventory matching
npm run test:variety         # Weighted pick + 7-day cold rainy week anti-repetition simulation
npm run test:dish-nutrition  # Dish-family taxonomy, weekly caps & nutrition balance
npm run test:ai              # Local generator, BYOK schema & allergen fail-closed tests
npm run test:i18n            # EN/DE translation key parity & switching
npm run test:release-smoke   # SW precache, manifest, cache version & shell checks
npm run build:original       # Regenerate assets/dishes/*.svg & data/recipes-original.json
```

## Local dev

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

After a service worker update, use the in-app **Reload** banner or hard-reload the page (current cache version in `js/config.js`: **v36**).

## License

GourmetOS application code and `data/recipes-original.json` are licensed under **GNU GPL v3.0 or later** — see [LICENSE](LICENSE).

External recipe metadata in `data/recipe-index.json` and `data/recipes-bundled.json` is planning information with links to original publishers; full third-party instructions are fetched at runtime via TheMealDB. Third-party components are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
