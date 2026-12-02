// Uwagi testerów 0.18.0 (2 grudnia): kierunek magazynu, próg mocy kotła, „Zaryglowane” na Domu, słabe baterie w stanie
// domu, sekcje Ochrony (kolejność, ukrycie, kamery na żywo, tylko słabe baterie), kolejność pokoi, wybór czujników energii.
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith, loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const pw = (id, state) => ({id, name:id, state:String(state), attrs:{device_class:'power', unit_of_measurement:'W'}});
const pct = (id, state, extra = {}) => ({id, name:id, state:String(state), attrs:{device_class:'battery', unit_of_measurement:'%'}, ...extra});
const plain = v => JSON.parse(JSON.stringify(v));

test('magazyn liczący odwrotnie (EMMA): ⇅ w Ustawieniach albo `energy_page.invert` odwraca kierunek', () => {
  const c = cardWith(makeHass({entities:[pw('sensor.luna', -821), pct('sensor.luna_soc', 100)]}), {energy_page:{battery_power:'sensor.luna', battery_soc:'sensor.luna_soc'}});
  c.energyPrefs = {energy_sources:[], device_consumption:[]};
  assert.equal(c.energyNow().battery, -821);
  c.setPrefs(p=>{ p.energy.invert = ['sensor.luna']; });
  assert.equal(c.energyNow().battery, 821);
  c.setPrefs(p=>{ delete p.energy.invert; });
  c.config = {energy_page:{battery_power:'sensor.luna', invert:['sensor.luna']}}; c.invalidate();
  assert.equal(c.energyNow().battery, 821);
  // czujnik z panelu HA, który już ma „odwrócony” kierunek, przełącznik odwraca jeszcze raz
  const d = cardWith(makeHass({entities:[pw('sensor.luna', 500)]}), {});
  d.energyPrefs = {energy_sources:[{type:'battery', stat_energy_from:'a', stat_energy_to:'b', power_config:{stat_rate_inverted:'sensor.luna'}}], device_consumption:[]};
  assert.equal(d.energyNow().battery, -500);
  d.setPrefs(p=>{ p.energy.invert = ['sensor.luna']; });
  assert.equal(d.energyNow().battery, 500);
});

test('kocioł z czujnikiem mocy (Shelly 1PM): grzeje dopiero od progu, domyślnie 30 W', () => {
  const c = cardWith(makeHass({entities:[{id:'climate.t', state:'heat', attrs:{hvac_action:'idle'}}, pw('sensor.boiler_power', 8)]}), {heating_page:{source:'climate.t', boiler:'sensor.boiler_power'}});
  assert.equal(c.heatOn(), false);
  c._hass.states['sensor.boiler_power'].state = '120'; c.invalidate();
  assert.equal(c.heatOn(), true);
  assert.equal(c.heatOnState('sensor','0.05',{unit_of_measurement:'kW'}), true);
  c.config = {heating_page:{source:'climate.t', boiler:'sensor.boiler_power', boiler_on_power:200}}; c.invalidate();
  assert.equal(c.heatOn(), false);
  // czujnik bez jednostki mocy (np. stopień modulacji) działa jak dotąd: powyżej zera = grzeje
  assert.equal(c.heatOnState('sensor','3',{unit_of_measurement:'%'}), true);
});

test('Dom: kafelek Ochrona pokazuje „Zaryglowane”, gdy alarm rozbrojony, a zamki i bramy zamknięte', () => {
  const ents = lock => [{id:'alarm_control_panel.home', state:'disarmed'}, {id:'lock.front', state:lock}, {id:'cover.garage', state:'closed', attrs:{device_class:'garage'}}];
  const tile = lock => { const c = cardWith(makeHass({entities:ents(lock)}), {security_page:{alarm:'alarm_control_panel.home', locks:['lock.front','cover.garage']}}); return c.overview(c.getModel().rows, c.getModel().rooms); };
  assert.match(tile('locked'), /<span class="value">Zaryglowane<\/span>/);
  assert.match(tile('locked'), /Alarm: rozbrojony/);
  assert.match(tile('unlocked'), /<span class="value">Rozbrojony<\/span>/);
});

test('stan domu: słabe baterie i czujniki bez odczytu (bez telefonów)', () => {
  const c = cardWith(makeHass({entities:[pct('sensor.door_battery', 9), pct('sensor.window_battery', 80), pct('sensor.phone_battery', 5, {platform:'mobile_app'}),
    {id:'binary_sensor.door', state:'unavailable', attrs:{device_class:'door'}}]}), {});
  c.overview(c.getModel().rows, c.getModel().rooms);
  const s = c.snapshot;
  assert.deepEqual(plain(c.lowBatteries(c.getModel().rows).map(r=>r.id)), ['sensor.door_battery']);
  assert.ok(s.chips.some(([g, t]) => g === 'bolt' && /1 słaba bateria/.test(t)), JSON.stringify(s.chips));
  assert.match(s.brief, /1 słaba bateria: sensor\.door_battery/);
  assert.match(s.brief, /Brak odczytu: binary_sensor\.door/);
});

function security(extra = {}) {
  const {AuraDomu, storage} = loadCard();
  const c = new AuraDomu();
  c._hass = makeHass({entities:[{id:'person.a', state:'home'}, {id:'camera.front', state:'idle', attrs:{entity_picture:'/api/camera_proxy/camera.front?token=abc'}},
    pct('sensor.b1', 9), pct('sensor.b2', 90), pct('sensor.b3', 95)]});
  c.config = {security_page:{cameras:[{entity:'camera.front'}], batteries:['sensor.b1','sensor.b2','sensor.b3'], ...extra}};
  c.applyLang();
  const html = {};
  c.setHTML = (sel, v) => { html[sel] = v; };
  return {c, html, storage};
}

test('Ochrona: kamery przed domownikami, sekcje można przesuwać i ukrywać na tym urządzeniu', () => {
  const {c, html} = security();
  c.renderSecurity();
  assert.match(html['#security-cams'], /Kamery/);
  assert.match(html['#security-rest'], /Domownicy/);
  assert.doesNotMatch(html['#security-body'], /Domownicy/);
  c.editSec('sec-toggle', 'people'); c.renderSecurity();
  assert.doesNotMatch(html['#security-rest'], /Domownicy/);
  c.editSec('sec-down', 'cameras'); c.editSec('sec-down', 'cameras'); c.renderSecurity();
  assert.deepEqual(c.secSections().slice(0,4).map(x=>x.key).join(), 'guard,locks,windows,cameras');
  c.editSec('sec-toggle', 'cameras'); c.renderSecurity();
  assert.equal(html['#security-cams'], '', 'ukryte kamery: pusto, bez obrazu');
  c.secEdit = true; c.renderSecurity();
  assert.match(html['#security-body'], /data-act="sec-toggle" data-val="people" aria-pressed="false"/);
});

test('Ochrona: baterie domyślnie tylko słabe, „Pokaż wszystkie” rozwija listę', () => {
  const {c, html} = security();
  c.renderSecurity();
  const all = Object.values(html).join('');
  assert.match(all, /data-id="sensor\.b1"/);
  assert.doesNotMatch(all, /data-id="sensor\.b2"/);
  assert.match(all, /Pokaż wszystkie \(3\)/);
  c.batAll = true; c.renderSecurity();
  assert.match(Object.values(html).join(''), /data-id="sensor\.b3"/);
});

test('kamery na żywo: strumień z HA tylko po włączeniu, ze stałym adresem', () => {
  const {c, html, storage} = security();
  c.renderSecurity();
  assert.match(html['#security-cams'], /camera_proxy\/camera\.front\?token=abc&amp;t=\d+/);
  storage.set('aura-domu:camlive', 'on');
  c.renderSecurity();
  assert.match(html['#security-cams'], /camera_proxy_stream\/camera\.front\?token=abc"/);
});

test('kolejność pokoi z Ustawień: przesunięcie zapisuje pozycje, reszta zostaje w swojej kolejności', () => {
  const c = cardWith(makeHass({entities:[{id:'light.a', state:'off'}]}), {rooms:[{id:'bath', name:'Bathroom'}, {id:'dress', name:'Dressing'}, {id:'master', name:'Master'}]});
  assert.deepEqual(plain(c.getModel().rooms.map(r=>r.id)), ['bath','dress','master']);
  c.moveRoom('room-up', 'master'); c.moveRoom('room-up', 'master');
  assert.deepEqual(plain(c.getModel().rooms.map(r=>r.id)), ['master','bath','dress']);
  c.moveRoom('room-up', 'master');
  assert.deepEqual(plain(c.getModel().rooms.map(r=>r.id)), ['master','bath','dress']);
  assert.equal(c.prefs().rooms.master.pos, 0);
});

test('Ustawienia: wybór czujników mocy i stanu magazynu, bez już wybranych', () => {
  const c = cardWith(makeHass({entities:[pw('sensor.anker', 300), pw('sensor.huawei', 400), pct('sensor.anker_soc', 50), {id:'sensor.temp', state:'20', attrs:{unit_of_measurement:'°C'}}]}), {});
  const ids = kind => plain(c.pickOptions('energy', kind).options.map(([v])=>v).filter(Boolean));
  assert.deepEqual(ids('battery_power'), ['sensor.anker','sensor.huawei']);
  assert.deepEqual(ids('battery_soc'), ['sensor.anker_soc']);
  c.picking = {kind:'energy', id:'battery_power'}; c.closePicker = () => {};
  c.choosePicked('sensor.anker');
  c.picking = {kind:'energy', id:'battery_power'};
  c.choosePicked('sensor.huawei');
  assert.deepEqual(plain(c.prefs().energy.battery_power), ['sensor.anker','sensor.huawei']);
  assert.deepEqual(ids('battery_power'), []);
  assert.equal(c.pickOptions('energy', 'nope'), null);
});
