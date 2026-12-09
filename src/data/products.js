/**
 * Kitu Jaba — demonstration catalogue.
 *
 * The three flavour names come from the supplied Kitu Jaba photography. Every
 * price, bundle, reference and product description below is a demonstration
 * placeholder used to show how the storefront works. Nothing here is an offer,
 * and ingredients, volume, packaging and availability are not verified.
 *
 * `price` is stored in whole Kenyan shillings so the cart never has to do
 * floating-point money arithmetic.
 */

import { flavours } from './flavours.js';
import { assetUrl } from '../utils/assetUrl.js';

const flavourMeta = Object.fromEntries(flavours.map((f) => [f.id, f]));

const flavourProducts = flavours.map((flavour) => ({
  id: flavour.productId,
  ref: `KJ-DEMO-${flavour.code.replace(/\D/g, '').padStart(2, '0')}`,
  name: flavour.name,
  flavourId: flavour.id,
  flavourName: flavour.name,
  category: 'single',
  price: flavour.price,
  compareAt: null,
  image: flavour.image,
  imageAlt: flavour.bottleAlt,
  imagePosition: flavour.imagePosition,
  badge: 'Concept single',
  description: `${flavour.description} This is a demonstration product: the price, packaging and order flow are placeholders for the concept storefront.`,
  details: [
    'Flavour name taken from the publicly available Kitu Jaba material supplied for this concept.',
    'Demonstration price in whole Kenyan shillings — not an offer.',
    'Ingredients, volume, nutrition and packaging are not stated because they have not been verified.',
  ],
}));

const rangeImage = {
  src: assetUrl('/images/products/all-flavours.jpg'),
  alt: 'The three Kitu Jaba bottles — Passion Mojito, Pineapple Mint and Cocktail — photographed together on a reflective table',
};

const bundles = [
  {
    id: 'kj-demo-tasting-set',
    ref: 'KJ-DEMO-SET03',
    name: 'Three-flavour tasting set — concept',
    flavourId: null,
    flavourName: 'Mixed range',
    category: 'set',
    price: 1150,
    compareAt: 1185,
    image: rangeImage.src,
    imageAlt: rangeImage.alt,
    imagePosition: 'center 58%',
    badge: 'Concept bundle',
    description:
      'A proposed set of one bottle from each of the three publicly identified flavours, arranged as a tasting flight. The set is a demonstration bundle used to show multi-product pricing.',
    details: [
      'One bottle of each of the three flavours.',
      'Demonstration bundle price in whole Kenyan shillings.',
      'Availability, packaging and delivery coverage are not confirmed by the brand.',
    ],
  },
  {
    id: 'kj-demo-summer-case',
    ref: 'KJ-DEMO-CASE06',
    name: 'Mixed case of six — concept',
    flavourId: null,
    flavourName: 'Mixed range',
    category: 'set',
    price: 2190,
    compareAt: 2340,
    image: rangeImage.src,
    imageAlt: rangeImage.alt,
    imagePosition: 'center 58%',
    badge: 'Concept bundle',
    description:
      'A proposed case built for tables and gatherings, with the flavour mix left to the buyer. A demonstration bundle for showing case pricing in the storefront.',
    details: [
      'Six bottles, mixed flavours.',
      'Demonstration bundle price in whole Kenyan shillings.',
      'Delivery coverage is not yet confirmed by the brand.',
    ],
  },
];

export const products = [...flavourProducts, ...bundles];

export const productById = Object.fromEntries(products.map((p) => [p.id, p]));

export const categories = [
  { id: 'all', label: 'Everything' },
  { id: 'single', label: 'Concept singles' },
  { id: 'set', label: 'Concept sets' },
];

export function productsInCategory(categoryId) {
  if (!categoryId || categoryId === 'all') return products;
  return products.filter((p) => p.category === categoryId);
}

export function searchProducts(query, list = products) {
  const q = query.trim().toLowerCase();
  if (!q) return list;
  return list.filter((p) =>
    [p.name, p.flavourName, p.description, p.ref].join(' ').toLowerCase().includes(q),
  );
}

export function relatedProducts(product_, limit = 3) {
  const sameCategory = products.filter(
    (p) => p.id !== product_.id && p.category === product_.category,
  );
  const others = products.filter((p) => p.id !== product_.id && p.category !== product_.category);
  return [...sameCategory, ...others].slice(0, limit);
}

export function getFlavour(product) {
  return product.flavourId ? flavourMeta[product.flavourId] : null;
}

export default products;
