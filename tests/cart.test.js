import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addLine,
  cartCount,
  cartLines,
  cartSubtotal,
  cartTotal,
  removeLine,
  setLineQuantity,
} from '../src/utils/cart.js';

const COCKTAIL = 'kj-cocktail';
const PASSION = 'kj-passion-mojito';

test('adding a line keeps quantities as integers and merges duplicates', () => {
  const one = addLine([], COCKTAIL, 2);
  assert.deepEqual(one, [{ id: COCKTAIL, quantity: 2 }]);

  const merged = addLine(one, COCKTAIL, 3);
  assert.deepEqual(merged, [{ id: COCKTAIL, quantity: 5 }]);
});

test('quantities are clamped to the 99-per-line cap and one unit minimum', () => {
  assert.equal(addLine([], COCKTAIL, 140)[0].quantity, 99);
  assert.equal(addLine([], COCKTAIL, 0)[0].quantity, 1);
  assert.equal(setLineQuantity([{ id: COCKTAIL, quantity: 1 }], COCKTAIL, 120)[0].quantity, 99);
});

test('removing a line and setting quantity to zero both drop it', () => {
  const lines = addLine([], COCKTAIL, 2);
  assert.deepEqual(setLineQuantity(lines, COCKTAIL, 0), []);
  assert.deepEqual(removeLine(lines, COCKTAIL), []);
});

test('subtotal, count and delivery total use whole shillings', () => {
  const lines = addLine(addLine([], COCKTAIL, 2), PASSION, 1);
  const detailed = cartLines(lines);
  const subtotal = cartSubtotal(detailed);

  assert.equal(cartCount(lines), 3);
  assert.equal(subtotal, 380 * 2 + 410);
  assert.equal(cartTotal(detailed, 250), subtotal + 250);
  assert.equal(cartTotal([], 250), 0);
  assert.ok(Number.isInteger(cartTotal(detailed, 250)));
});
