/**
 * Kitu Jaba — flavour configuration.
 *
 * The scroll-driven showcase reads this array directly. Adding or removing a
 * flavour requires no change to the animation system: the showcase derives its
 * scroll length, colour interpolation and copy from this list.
 *
 * Only the three flavours that appear in the supplied Kitu Jaba photography are
 * listed here: Cocktail, Passion Mojito and Pineapple Mint. Recipes, volume,
 * packaging and nutritional information have not been verified by the brand and
 * are deliberately not stated.
 */

import { assetUrl } from '../utils/assetUrl.js';

const rawFlavours = [
  {
    id: 'cocktail',
    code: 'Flavour 01',
    name: 'Cocktail',
    bottleAlt:
      'Three bottles of Kitu Jaba Cocktail in deep red, photographed with lime, pineapple, passion fruit and tomato on a pale green background',
    image: '/images/products/cocktail-450ml.jpg',
    /** Keeps the bottle group centred when the square artwork is cropped. */
    imagePosition: 'center 56%',
    cutout: '/images/products/cutouts/cocktail.webp',
    cutoutWidth: 288,
    cutoutHeight: 810,
    cutoutAlt:
      'The Kitu Jaba Cocktail bottle, cut out from the supplied range photograph',
    /** Cropped transparent PNG — tight bounds around bottle, preserves proportions. */
    transparent: '/images/products/cocktail-transparent-cropped.png',
    transparentWidth: 310,
    transparentHeight: 949,
    transparentAlt:
      'The Kitu Jaba Cocktail bottle on transparent background, from the supplied photography',
    /** Brand palette: deep burgundy */
    background: '#3E1F23',
    backgroundEnd: '#2D1519',
    text: '#FBF7EF',
    accent: '#B8F04A',
    description:
      'A deep crimson pour and the boldest colour in the range. The Kitu Jaba Cocktail bottle is shown here in the supplied campaign photograph; its recipe is not verified in this concept.',
    productId: 'kj-cocktail',
    price: 380,
  },
  {
    id: 'passion-mojito',
    code: 'Flavour 02',
    name: 'Passion Mojito',
    bottleAlt:
      'Three bottles of Kitu Jaba Passion Mojito in warm amber, surrounded by passion fruit on a deep burgundy background',
    image: '/images/products/passion-mojito-450ml.jpg',
    imagePosition: 'center 56%',
    cutout: '/images/products/cutouts/passion-mojito.webp',
    cutoutWidth: 321,
    cutoutHeight: 812,
    cutoutAlt:
      'The Kitu Jaba Passion Mojito bottle, cut out from the supplied range photograph',
    /** Cropped transparent PNG — tight bounds around bottle, preserves proportions. */
    transparent: '/images/products/passion-mojito-transparent-cropped.png',
    transparentWidth: 146,
    transparentHeight: 460,
    transparentAlt:
      'The Kitu Jaba Passion Mojito bottle on transparent background, from the supplied photography',
    /** Brand palette: lime */
    background: '#B8F04A',
    backgroundEnd: '#A0D83E',
    text: '#3E1F23',
    accent: '#3E1F23',
    description:
      'A warm amber pour with a name that points to passion fruit and mint. The bottle photograph is supplied for the concept; ingredients and nutrition are not confirmed here.',
    productId: 'kj-passion-mojito',
    price: 410,
  },
  {
    id: 'pineapple-mint',
    code: 'Flavour 03',
    name: 'Pineapple Mint',
    bottleAlt:
      'Three bottles of Kitu Jaba Pineapple Mint in golden yellow, photographed with pineapple, lime and mint on an ochre background',
    image: '/images/products/pineapple-mint-450ml.jpg',
    imagePosition: 'center 56%',
    cutout: '/images/products/cutouts/pineapple-mint.webp',
    cutoutWidth: 278,
    cutoutHeight: 808,
    cutoutAlt:
      'The Kitu Jaba Pineapple Mint bottle, cut out from the supplied range photograph',
    /** Cropped transparent PNG — tight bounds around bottle, preserves proportions. */
    transparent: '/images/products/pineapple-mint-transparent-cropped.png',
    transparentWidth: 148,
    transparentHeight: 452,
    transparentAlt:
      'The Kitu Jaba Pineapple Mint bottle on transparent background, from the supplied photography',
    /** Brand palette: warm ivory */
    background: '#FBF7EF',
    backgroundEnd: '#F4EFE3',
    text: '#3E1F23',
    accent: '#3E1F23',
    description:
      'A golden pour with a name that points to pineapple and mint. The supplied photograph shows the bottle; the recipe, volume and packaging remain unverified.',
    productId: 'kj-pineapple-mint',
    price: 395,
  },
];

/** Public-folder paths are prefixed with the deployment base at runtime. */
export const flavours = rawFlavours.map((flavour) => ({
  ...flavour,
  image: assetUrl(flavour.image),
  cutout: assetUrl(flavour.cutout),
  transparent: assetUrl(flavour.transparent),
}));

export const flavourById = Object.fromEntries(flavours.map((f) => [f.id, f]));

export default flavours;
