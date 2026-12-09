import test from 'node:test';
import assert from 'node:assert/strict';
import {
  productById,
  relatedProducts,
  productsInCategory,
  searchProducts,
} from '../src/data/products.js';
import { flavours } from '../src/data/flavours.js';

test('the catalogue exposes the three publicly identified flavours', () => {
  assert.deepEqual(
    flavours.map((flavour) => flavour.name),
    ['Cocktail', 'Passion Mojito', 'Pineapple Mint'],
  );
  assert.equal(productsInCategory('single').length, 3);
  assert.equal(productsInCategory('set').length, 2);
});

test('each flavour product points at its supplied photograph', () => {
  for (const flavour of flavours) {
    const product = productById[flavour.productId];
    assert.ok(product, `missing product for ${flavour.id}`);
    assert.equal(product.image, flavour.image);
    assert.match(product.image, /^\/images\/products\/[a-z-]+-450ml\.jpg$/);
    assert.match(product.imageAlt, /Kitu Jaba/);
    assert.ok(Number.isInteger(product.price));
  }
});

test('relatedProducts excludes the current product (regression for products_ typo)', () => {
  const current = productById['kj-cocktail'];
  const related = relatedProducts(current, 3);

  assert.doesNotThrow(() => relatedProducts(current));
  assert.equal(related.length, 3);
  assert.ok(related.every((product) => product.id !== current.id));
  assert.deepEqual(
    related.slice(0, 2).map((product) => product.id),
    ['kj-passion-mojito', 'kj-pineapple-mint'],
  );
});

test('search still matches flavour names and references', () => {
  assert.deepEqual(
    searchProducts('pineapple').map((product) => product.id),
    ['kj-pineapple-mint'],
  );
  assert.equal(searchProducts('KJ-DEMO-SET03')[0].id, 'kj-demo-tasting-set');
});
