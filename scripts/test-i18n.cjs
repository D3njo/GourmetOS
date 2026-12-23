#!/usr/bin/env node
/**
 * Bilingual DE/EN i18n parity and switching tests.
 * Run: node scripts/test-i18n.cjs
 */

const path = require('path');
const { pathToFileURL } = require('url');

async function loadEsm(relPath) {
  return import(pathToFileURL(path.join(__dirname, '..', relPath)).href);
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

async function main() {
  const { STRINGS_BY_LOCALE, setLocale, getLocale, t, tFmt, getDayLabels } = await loadEsm('js/i18n.js');

  const enKeys = Object.keys(STRINGS_BY_LOCALE.en);
  const deKeys = Object.keys(STRINGS_BY_LOCALE.de);

  const missingInDe = enKeys.filter((k) => !(k in STRINGS_BY_LOCALE.de));
  const missingInEn = deKeys.filter((k) => !(k in STRINGS_BY_LOCALE.en));

  assert(missingInDe.length === 0, `Missing German keys: ${missingInDe.join(', ')}`);
  assert(missingInEn.length === 0, `Missing English keys: ${missingInEn.join(', ')}`);

  for (const key of enKeys) {
    assert(typeof STRINGS_BY_LOCALE.en[key] === 'string' && STRINGS_BY_LOCALE.en[key].trim().length > 0, `Empty EN string: ${key}`);
    assert(typeof STRINGS_BY_LOCALE.de[key] === 'string' && STRINGS_BY_LOCALE.de[key].trim().length > 0, `Empty DE string: ${key}`);
  }

  setLocale('en');
  assert(getLocale() === 'en', 'locale should be en');
  assert(t('navToday') === 'Today', 'EN navToday should be Today');
  assert(getDayLabels()[0] === 'Mon', 'EN first day should be Mon');

  setLocale('de');
  assert(getLocale() === 'de', 'locale should be de');
  assert(t('navToday') === 'Heute', 'DE navToday should be Heute');
  assert(t('navExplore') === 'Entdecken', 'DE navExplore should be Entdecken');
  assert(getDayLabels()[0] === 'Mo' && getDayLabels()[6] === 'So', 'DE day labels should be Mo..So');
  assert(tFmt('exploreCount', { n: 128 }) === '128 Rezepte', 'tFmt should substitute placeholders in DE');

  setLocale('en');
  console.log(`test-i18n: all passed (${enKeys.length} bilingual keys verified)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
