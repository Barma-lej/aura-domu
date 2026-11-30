// Języki karty: polski i angielski są w src/aura-domu.js, pozostałe w i18n/<kod>.json.
// Przy budowaniu słowniki trafiają do jednego pliku karty (dist) w miejsce `const I18N = {/*I18N*/};`.
//
//   node scripts/i18n.mjs template        → i18n/TEMPLATE.json: wszystkie teksty do przetłumaczenia (klucz polski, wartość angielska)
//   node scripts/i18n.mjs check [kod]     → braki, zbędne klucze i niezgodne {zmienne} w tłumaczeniach
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const DIR = path.join(root, 'i18n');
const MARK = 'const I18N = {/*I18N*/};';
const FIELDS = ['name', 'locale', 'and', 'wind', 'plural', 'countries', 'strings'];

// słownik angielski z kodu karty: klucz = tekst polski
export function englishStrings(src = fs.readFileSync(path.join(root, 'src', 'aura-domu.js'), 'utf8')) {
  const m = src.indexOf('const EN = {'), e = src.indexOf('\n};', m);
  const out = {};
  const re = /'((?:[^'\\]|\\.)*)'\s*:\s*'((?:[^'\\]|\\.)*)'/g;
  const unq = s => s.replace(/\\(.)/g, '$1');
  for (let x; (x = re.exec(src.slice(m, e)));) out[unq(x[1])] = unq(x[2]);
  return out;
}

// pliki języków (bez szablonu); tylko znane pola, tłumaczenia tylko jako tekst
export function languages() {
  if (!fs.existsSync(DIR)) return {};
  const out = {};
  for (const f of fs.readdirSync(DIR).filter(f => /^[a-z]{2,3}(-[a-z0-9]{2,8})?\.json$/i.test(f)).sort()) {
    const code = f.replace(/\.json$/i, '').toLowerCase();
    if (code === 'pl' || code === 'en') continue;
    const raw = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
    const lang = {};
    for (const k of FIELDS) if (raw[k] != null) lang[k] = raw[k];
    lang.strings = Object.fromEntries(Object.entries(raw.strings || {}).filter(([k, v]) => typeof k === 'string' && typeof v === 'string' && v.trim()));
    out[code] = lang;
  }
  return out;
}

export function inject(src, langs = languages()) {
  if (!src.includes(MARK)) throw new Error(`Brak znacznika ${MARK} w kodzie karty`);
  return src.replace(MARK, `const I18N = ${JSON.stringify(langs)};`);
}

function template() {
  const en = englishStrings();
  const doc = {
    _how_to: [
      'Copy this file to i18n/<language-code>.json (e.g. nl.json, ro.json, de.json).',
      'Fill in name, locale (e.g. nl-NL), the word for "and", and the 8 wind directions (N, NE, E, SE, S, SW, W, NW).',
      'In "strings", replace each English value with your translation. Keep {placeholders} exactly as they are.',
      'Keys are the Polish originals and must not be changed. Leave a value empty to fall back to English.',
      'Optional: "plural": "ro" for Romanian number forms; "countries": {"Netherlands": "Nederland", ...} for the F1 tab.',
    ],
    name: '', locale: '', and: '', wind: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'],
    strings: en,
  };
  fs.mkdirSync(DIR, {recursive: true});
  fs.writeFileSync(path.join(DIR, 'TEMPLATE.json'), JSON.stringify(doc, null, 2) + '\n');
  console.log(`i18n/TEMPLATE.json · ${Object.keys(en).length} tekstów`);
}

function check(only) {
  const en = englishStrings(), langs = languages(), vars = s => [...String(s).matchAll(/\{(\w+)\}/g)].map(x => x[1]).sort().join(',');
  let bad = 0;
  for (const [code, l] of Object.entries(langs)) {
    if (only && code !== only) continue;
    const keys = Object.keys(l.strings), missing = Object.keys(en).filter(k => !(k in l.strings)), extra = keys.filter(k => !(k in en));
    const wrong = keys.filter(k => k in en && vars(k) !== vars(l.strings[k]));
    bad += wrong.length;
    console.log(`${code} (${l.name || '?'}): ${keys.length - extra.length}/${Object.keys(en).length} przetłumaczone · brak ${missing.length} · zbędne ${extra.length} · złe {zmienne} ${wrong.length}`);
    for (const k of wrong.slice(0, 10)) console.log(`  {zmienne}: ${k} → ${l.strings[k]}`);
  }
  if (bad) process.exitCode = 1;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const [cmd, arg] = process.argv.slice(2);
  if (cmd === 'template') template();
  else if (cmd === 'check') check(arg);
  else console.log('node scripts/i18n.mjs template | check [kod]');
}
