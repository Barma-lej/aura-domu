// Okienko wyboru z listy w stylu Aury (język) zamiast listy przeglądarki
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

function setup({rooms = [{id:'a', name:'Salon'}, {id:'b', name:'<b>Kuchnia</b>'}]} = {}) {
  const k = loadCard(), c = new k.AuraDomu();
  for (const m of ['queue','toast','render']) c[m] = () => {};
  c.config = {rooms};
  c._hass = makeHass({entities:[{id:'switch.relay', name:'Relay', state:'off'}]});
  c.applyLang();
  c.invalidate();
  const dlg = {open:false, innerHTML:'', showModal() { this.open = true; }, close() { this.open = false; }, querySelector:()=>null};
  c.$ = sel => sel === '.pick-dialog' ? dlg : null;
  return {c, dlg, storage:k.storage, run:k.run};
}

test('karta nie używa już list przeglądarki', () => {
  const {run} = setup();
  assert.equal(run('AuraDomu.toString()').includes('<select'), false);
});

test('język: przycisk pokazuje wybór, okienko ma wszystkie języki, a wybór się zapisuje', () => {
  const {c, dlg, storage} = setup();
  assert.match(c.pickButton('lang','lang-pick'), /Jak w Home Assistant/);
  c.openPicker('lang');
  assert.equal(dlg.open, true);
  assert.equal((dlg.innerHTML.match(/data-act="pick-set"/g) || []).length, 4);
  assert.match(dlg.innerHTML, /data-val="auto" aria-pressed="true"/);
  assert.equal((dlg.innerHTML.match(/aria-pressed="true"/g) || []).length, 1);
  c.choosePicked('ro');
  assert.equal(dlg.open, false);
  assert.equal(storage.get('aura-domu:lang'), 'ro');
  assert.match(c.pickButton('lang','lang-pick'), /Română/);
  c.openPicker('lang');
  c.choosePicked('auto');
  assert.equal(storage.has('aura-domu:lang'), false);
});

test('strzałki, Home i End przechodzą po opcjach', () => {
  const {c, dlg} = setup();
  const list = [0, 1, 2].map(i => ({i, focus() { c.shadowRoot.activeElement = this; }}));
  dlg.querySelectorAll = () => list;
  const press = key => { let stopped = false; c.pickerKey({key, preventDefault() { stopped = true; }}); return [c.shadowRoot.activeElement?.i, stopped]; };
  assert.deepEqual(press('ArrowDown'), [0, true]);
  assert.deepEqual(press('ArrowDown'), [1, true]);
  assert.deepEqual(press('End'), [2, true]);
  assert.deepEqual(press('ArrowDown'), [0, true]);
  assert.deepEqual(press('ArrowUp'), [2, true]);
  assert.deepEqual(press('Home'), [0, true]);
  assert.deepEqual(press('Tab'), [0, false]);
});

test('wartość spoza listy i ponowny ten sam wybór niczego nie zapisują', () => {
  const {c, storage} = setup();
  for (const val of ['xx', 'auto', undefined]) { c.openPicker('lang'); c.choosePicked(val); }
  c.choosePicked('ro');
  assert.equal(storage.has('aura-domu:lang'), false);
  c.openPicker('inne');
  assert.equal(c.pickButton('inne',''), '');
});
