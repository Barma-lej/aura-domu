// Reset ustawień tego ekranu (sugestia z issue #2): przycisk w Ustawieniach, awaryjny adres #reset, nieprawidłowy motyw
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

function card() {
  const {AuraDomu, storage} = loadCard();
  for (const [k, v] of [['theme','dark'],['lang','en'],['nav','bottom'],['anim','off'],['tabs','{"f1":true}'],['track:x','zostaje']]) storage.set(`aura-domu:${k}`, v);
  const c = new AuraDomu();
  const toasts = [];
  c.toast = m => toasts.push(m); c.queue = () => {}; c.render = () => {};
  c.config = {}; c._hass = makeHass({});
  return {c, storage, toasts};
}

test('przycisk: drugie stuknięcie przywraca motyw, język, menu, animacje i zakładki; pamięć toru F1 zostaje', () => {
  const {c, storage, toasts} = card();
  const btn = {dataset:{act:'screen-reset'}, closest:()=>null};
  const ev = {target:{closest:sel => sel === 'button' ? btn : null}, preventDefault(){}, stopPropagation(){}};
  c.click(ev);
  assert.equal(storage.get('aura-domu:anim'), 'off');
  assert.match(toasts.at(-1), /ponownie/);
  c.click(ev);
  for (const k of ['theme','lang','nav','anim','tabs']) assert.equal(storage.has(`aura-domu:${k}`), false, k);
  assert.equal(storage.get('aura-domu:track:x'), 'zostaje');
  assert.equal(c.themeMode, 'auto');
  assert.equal(c.animMode(), 'idle');
  clearTimeout(c.lockArmTimer); clearTimeout(c.idleTimer);
});

test('adres #reset przywraca ustawienia ekranu i otwiera Dom (gdy Ustawień nie widać)', () => {
  const {AuraDomu, storage, location} = loadCard();
  storage.set('aura-domu:anim', 'off'); storage.set('aura-domu:nav', 'side');
  const c = new AuraDomu();
  c.toast = () => {}; c.queue = () => {}; c.render = () => {};
  c.config = {}; c._hass = makeHass({});
  c.ui = {page:'settings', area:''};
  location.hash = '#reset';
  c.fromHash();
  assert.equal(storage.has('aura-domu:anim'), false);
  assert.equal(storage.has('aura-domu:nav'), false);
  assert.equal(c.ui.page, 'home');
  clearTimeout(c.idleTimer);
});

test('nieprawidłowy zapisany motyw daje motyw automatyczny, a nie zepsute kolory', () => {
  const {AuraDomu, storage} = loadCard();
  storage.set('aura-domu:theme', 'xyz');
  assert.equal(new AuraDomu().themeMode, 'auto');
  storage.set('aura-domu:theme', 'dark');
  assert.equal(new AuraDomu().themeMode, 'dark');
});
