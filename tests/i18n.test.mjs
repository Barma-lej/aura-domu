// Języki z i18n/*.json: wykrywanie języka HA, zapas angielski, przyciski w Ustawieniach, liczba mnoga i „i” po rumuńsku
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';
import {englishStrings, languages, inject} from '../scripts/i18n.mjs';

function card(language, stored) {
  const k = loadCard();
  if (stored) k.storage.set('aura-domu:lang', stored);
  const c = new k.AuraDomu();
  c.config = {}; c._hass = {...makeHass({}), locale:{language}};
  c.applyLang();
  return {...k, c};
}

test('kod języka HA trafia do dostępnego języka karty, nieznany do angielskiego', () => {
  for (const [ha, want] of [['ro','ro'],['ro_RO','ro'],['ro-RO','ro'],['pl','pl'],['en-US','en'],['nl-BE','en'],['de','en']]) {
    assert.equal(card(ha).c.lang, want, ha);
  }
});

test('ręcznie wybrany język ma pierwszeństwo, nieznany zapisany wraca do „jak w HA”', () => {
  assert.equal(card('pl', 'ro').c.lang, 'ro');
  const {c} = card('pl', 'xx');
  assert.equal(c.langPref(), 'auto');
  assert.equal(c.lang, 'pl');
});

test('po rumuńsku: własne tłumaczenie, a brakujący tekst po angielsku (nigdy po polsku)', () => {
  const {run} = card('ro');
  const ro = languages().ro.strings, en = englishStrings();
  const have = Object.keys(ro)[0], missing = Object.keys(en).find(k => !(k in ro) && !/\{/.test(k));
  assert.equal(run(`T(${JSON.stringify(have)})`), ro[have]);
  assert.equal(run(`T(${JSON.stringify(missing)})`), en[missing]);
});

test('rumuńska liczba mnoga („de” od 20), spójnik „și”, kierunki wiatru i daty po rumuńsku', () => {
  const {run} = card('ro');
  assert.doesNotMatch(run(`plN(3,'minuta','minuty','minut')`), / de /);
  assert.match(run(`plN(25,'minuta','minuty','minut')`), /^25 de /);
  assert.doesNotMatch(run(`plN(105,'minuta','minuty','minut')`), / de /);
  assert.match(run(`andList(['A','B','C'])`), /^A, B și C$/);
  assert.equal(run(`windNames()[6]`), 'V');
  assert.equal(run(`loc()`), 'ro-RO');
  assert.equal(run(`decSep()`), ',');
});

test('Ustawienia pokazują przycisk każdego dostępnego języka', () => {
  const {run} = card('pl');
  assert.equal(run(`langCodes().join()`), ['pl','en',...Object.keys(languages())].join());
  assert.equal(run(`langName('ro')`), 'Română');
});

test('pliki języków: zmienne {…} zgodne z oryginałem, plik karty bez znacznika po wklejeniu', () => {
  const en = englishStrings(), vars = s => [...s.matchAll(/\{(\w+)\}/g)].map(x => x[1]).sort().join(',');
  for (const [code, l] of Object.entries(languages())) {
    for (const [k, v] of Object.entries(l.strings)) if (k in en) assert.equal(vars(v), vars(k), `${code}: ${k}`);
    if (l.wind) assert.equal(l.wind.length, 8, code);
  }
  assert.doesNotMatch(inject('const I18N = {/*I18N*/};', {}), /\/\*I18N\*\//);
  assert.throws(() => inject('nic', {}));
});

test('wybór języka z listy: zapis na tym ekranie, „jak w HA” czyści wybór, nieznany kod nie jest zapisywany', () => {
  const {c, storage} = card('pl');
  c.queue = () => {};
  c.setLangPref('ro');
  assert.equal(storage.get('aura-domu:lang'), 'ro');
  assert.equal(c.lang, 'ro');
  c.setLangPref('xx');
  assert.equal(storage.has('aura-domu:lang'), false);
  c.setLangPref('auto');
  assert.equal(c.lang, 'pl');
});
