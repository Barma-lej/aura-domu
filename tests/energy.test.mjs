// Etap 7: Energia z panelu Energia HA (sieć, fotowoltaika, magazyny, dom) + ręczne przypisania
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const pw = (id, state, unit = 'W') => ({id, name:id, state:String(state), attrs:{device_class:'power', unit_of_measurement:unit}});
const pct = (id, state) => ({id, name:id, state:String(state), attrs:{device_class:'battery', unit_of_measurement:'%'}});
function card(entities, sources, config = {}) {
  const c = cardWith(makeHass({entities}), config);
  c.energyPrefs = sources ? {energy_sources:sources, device_consumption:[]} : null;
  c._hass.callWS = async () => ({change:null});
  c.invalidate();
  return c;
}

test('fotowoltaika bez magazynu (np. Enphase): dom = sieć + PV, kW na W, kierunek z konwencji HA', () => {
  const c = card([pw('sensor.grid_power', 500), pw('sensor.envoy_production', 3.2, 'kW')], [
    {type:'grid', stat_energy_from:'sensor.grid_in', stat_energy_to:'sensor.grid_out', stat_rate:'sensor.grid_power', cost_adjustment_day:0},
    {type:'solar', stat_energy_from:'sensor.envoy_today', stat_rate:'sensor.envoy_production'},
  ]);
  const n = c.energyNow();
  assert.equal(n.grid, 500);
  assert.equal(n.solar, 3200);
  assert.equal(n.home, 3700);
  assert.equal(n.battery, undefined);
});

test('PV + dwa magazyny (odwrócony znak i para od/do): SOC ważony pojemnością, eksport, dom bez zgadywania', () => {
  const c = card([pw('sensor.grid', -2000), pw('sensor.pv', 5000), pw('sensor.b1_inv', 1000), pw('sensor.b2_out', 0), pw('sensor.b2_in', 500), pct('sensor.b1_soc', 80), pct('sensor.b2_soc', 40)], [
    {type:'grid', stat_energy_from:'s.gi', stat_energy_to:'s.go', power_config:{stat_rate:'sensor.grid'}, cost_adjustment_day:0},
    {type:'solar', stat_energy_from:'s.pv', stat_rate:'sensor.pv'},
    {type:'battery', stat_energy_from:'s.b1d', stat_energy_to:'s.b1c', power_config:{stat_rate_inverted:'sensor.b1_inv'}, stat_soc:'sensor.b1_soc', capacity:13.5},
    {type:'battery', stat_energy_from:'s.b2d', stat_energy_to:'s.b2c', power_config:{stat_rate_from:'sensor.b2_out', stat_rate_to:'sensor.b2_in'}, stat_soc:'sensor.b2_soc', capacity:10},
  ]);
  const n = c.energyNow();
  assert.equal(n.battery, -1500);
  assert.equal(n.home, 1500);
  assert.equal(Math.round(n.soc * 100) / 100, 62.98);
});

test('brak odczytu fotowoltaiki: dom „—” (null), nie fałszywe zero', () => {
  const c = card([pw('sensor.grid', 300), {id:'sensor.pv', state:'unavailable', attrs:{device_class:'power', unit_of_measurement:'W'}}], [
    {type:'grid', stat_energy_from:'s.gi', stat_rate:'sensor.grid', cost_adjustment_day:0},
    {type:'solar', stat_energy_from:'s.pv', stat_rate:'sensor.pv'},
  ]);
  const n = c.energyNow();
  assert.equal(n.solar, null);
  assert.equal(n.home, null);
});

test('fotowoltaika bez czujnika mocy: domu nie liczymy (nie wiadomo, ile daje PV)', () => {
  const c = card([pw('sensor.grid', 300)], [
    {type:'grid', stat_energy_from:'s.gi', stat_rate:'sensor.grid', cost_adjustment_day:0},
    {type:'solar', stat_energy_from:'s.pv'},
  ]);
  assert.equal(c.energyNow().home, null);
  assert.equal(c.energyNow().solar, undefined);
});

test('jednostki: kW i MW na W, nieznana jednostka = brak odczytu', () => {
  const c = card([pw('sensor.a', 1.5, 'kW'), pw('sensor.b', 0.002, 'MW'), pw('sensor.c', 7, 'A')], null);
  assert.equal(c.watts('sensor.a'), 1500);
  assert.equal(c.watts('sensor.b'), 2000);
  assert.equal(c.watts('sensor.c'), null);
});

test('bez panelu Energia i bez konfiguracji: brak zakładki; z panelem: zakładka sama się pojawia', () => {
  assert.equal(card([], null).tabAvailable('energy'), false);
  assert.equal(card([], [{type:'grid', stat_energy_from:'s.gi', cost_adjustment_day:0}]).tabAvailable('energy'), true);
});

test('ręczne przypisania w energy_page nadpisują czujniki mocy z panelu', () => {
  const c = card([pw('sensor.grid', 100), pw('sensor.my_grid', 250), pw('sensor.batt', -300), pct('sensor.soc', 55)], [
    {type:'grid', stat_energy_from:'s.gi', stat_rate:'sensor.grid', cost_adjustment_day:0},
  ], {energy_page:{grid_power:'sensor.my_grid', battery_power:'sensor.batt', battery_soc:'sensor.soc'}});
  const n = c.energyNow();
  assert.equal(n.grid, 250);
  assert.equal(n.battery, -300);
  assert.equal(n.soc, 55);
  assert.equal(n.home, -50);
});

test('energia dziś: dom = pobór − oddanie + PV + rozładowanie − ładowanie; brak jednej statystyki = „—”', () => {
  const sources = [
    {type:'grid', stat_energy_from:'s.gi', stat_energy_to:'s.go', cost_adjustment_day:0},
    {type:'solar', stat_energy_from:'s.pv'},
    {type:'battery', stat_energy_from:'s.bd', stat_energy_to:'s.bc'},
  ];
  const c = card([], sources);
  c.energyDayFor = c.dayKey(Date.now()); c.energyDayAt = Date.now();
  c.energyDay = {'s.gi':10, 's.go':4, 's.pv':12, 's.bd':2, 's.bc':3};
  assert.equal(c.energyToday().home, 17);
  c.energyDay = {...c.energyDay, 's.go':null};
  assert.equal(c.energyToday().home, null);
});

test('kafle przepływu tylko dla posiadanych źródeł', () => {
  const c = card([pw('sensor.grid', 500)], [{type:'grid', stat_energy_from:'s.gi', stat_rate:'sensor.grid', cost_adjustment_day:0}]);
  const html = c.energyFlowTiles((g, label)=>`[${label}]`);
  assert.match(html, /\[Sieć\]/);
  assert.match(html, /\[Dom\]/);
  assert.doesNotMatch(html, /Fotowoltaika|Magazyn/);
});
