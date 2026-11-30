// Benchmark: koszt przebudowy modelu przy zmianie stanu (node tests/bench.mjs)
import {cardWith} from './harness.mjs';
import {sized} from './fixtures.mjs';

for (const n of [50, 400, 1000, 3000]) {
  const hass = sized(n);
  const card = cardWith(hass);
  card.getModel();
  const runs = 30;
  const t0 = performance.now();
  for (let k = 0; k < runs; k++) {
    const states = {...card._hass.states};
    states['sensor.e1'] = {...states['sensor.e1'], state:String(100 + k)};
    card._hass = {...card._hass, states};
    card.invalidate();
    card.getModel();
  }
  console.log(`${String(n).padStart(5)} encji: ${((performance.now() - t0) / runs).toFixed(2)} ms na zmianę stanu (model)`);
}
