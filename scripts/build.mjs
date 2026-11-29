// Copies src/aura-domu.js to dist/ after checking that the version in the header matches package/CHANGELOG.
// Usage: node scripts/build.mjs
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';

const src = fs.readFileSync('src/aura-domu.js', 'utf8');
const version = (src.match(/· v(\d+\.\d+\.\d+)/) || [])[1];
if (!version) throw new Error('No version in the src header');
if (!fs.readFileSync('CHANGELOG.md', 'utf8').includes(`## ${version}`)) throw new Error(`CHANGELOG.md has no entry for ${version}`);
execFileSync(process.execPath, ['--check', 'src/aura-domu.js'], {stdio: 'inherit'});
fs.mkdirSync('dist', {recursive: true});
fs.writeFileSync('dist/aura-domu.js', src);
// demo: adres pliku karty z numerem wersji, żeby GitHub Pages nie podawał starej kopii z pamięci podręcznej
const demo = 'demo/index.html';
if (fs.existsSync(demo)) {
  const html = fs.readFileSync(demo, 'utf8'), next = html.replace(/'\.\.\/dist\/aura-domu\.js(\?v=[^']*)?'/, `'../dist/aura-domu.js?v=${version}'`);
  if (next !== html) fs.writeFileSync(demo, next);
}
console.log(`dist/aura-domu.js · v${version} · ${src.length} B`);
