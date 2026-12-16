import assert from 'node:assert/strict';
import test from 'node:test';
import { getContrast } from '../src/lib/colorContrast.ts';

const cases = [
  ['#3b82f6', '3.6779', false],
  ['#777777', '4.4781', false],
  ['#767676', '4.5422', true],
  ['#000000', '21.0000', true],
  ['#008580', '4.5000', false], // Display rounds up, but WCAG must still fail.
];
for (const [foreground, displayRatio, normalAA] of cases) {
  test(`${foreground} on white`, () => {
    const r = getContrast(foreground, '#fff');
    assert.equal(r.ratio.toFixed(4), displayRatio);
    assert.equal(r.normalAA, normalAA);
    assert.equal(getContrast('#ffffff', foreground).ratio, r.ratio);
  });
}
test('shorthand and invalid inputs', () => {
  assert.equal(getContrast('#000', '#fff').ratio, 21);
  assert.equal(getContrast('#fff', '#fff').ratio, 1);
  assert.equal(getContrast('#fff', '#1234'), null);
});
