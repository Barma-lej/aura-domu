import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

test('Kosze na Domu są opcjonalne, korzystają z harmonogramu i otwierają zakładkę', () => {
  const {AuraDomu, storage} = loadCard();
  const c = new AuraDomu();
  c._hass = makeHass();
  c.config = {bins:{schedule:[{name:'Recycling <test>', color:'#48a260', dates:['2099-06-06']}]}};
  c.dayKey = () => '2099-06-05';
  c.queue = () => {};
  c.applyLang();
  const home = () => c.overview([], []);

  assert.doesNotMatch(home(), /data-card="bins"/);
  c.editCards('card-toggle','bins');
  const html = home();
  assert.match(html, /data-card="bins".*data-group="bins"/);
  assert.match(html, /bin-dot.*--bin:#48a260/);
  assert.match(html, /Jutro.*Recycling &lt;test&gt;/);
  assert.equal(JSON.parse(storage.get('aura-domu:cards')).on.bins,true);

  c.navigate = page => assert.equal(page,'bins');
  c.openGroup('bins');
  c.editCards('card-toggle','bins');
  assert.doesNotMatch(home(), /data-card="bins"/);

  storage.clear();
  c.config.overview = ['bins'];
  assert.match(home(), /data-card="bins"/);
  c.config.hidden_tabs = ['bins'];
  assert.doesNotMatch(home(), /data-card="bins"/);
  c.setConfig({overview:['bins']});
  assert.doesNotMatch(home(), /data-card="bins"/);
});
