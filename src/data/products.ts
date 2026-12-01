import type { Category, Product } from '../types.ts'

export const categories: Category[] = [
  'Ceramics',
  'Textiles',
  'Lighting',
  'Objects',
]

export const featuredSlugs = [
  'paper-shade-lamp',
  'oat-throw',
  'stem-vase',
  'ridge-bowl',
]

export const products: Product[] = [
  {
    slug: 'ridge-bowl',
    name: 'Ridge bowl',
    price: 42,
    category: 'Ceramics',
    blurb:
      'A wide stoneware bowl with a thrown ridge, sized for fruit or one quiet supper.',
    palette: { a: '#c4653a', b: '#ead7c4', c: '#f6efe6' },
  },
  {
    slug: 'day-cups',
    name: 'Day cups, set of two',
    price: 36,
    category: 'Ceramics',
    blurb: 'Two straight-sided cups with a speckled glaze that shows the clay.',
    palette: { a: '#8d5a44', b: '#e7d3c0', c: '#f3e6d4' },
  },
  {
    slug: 'stem-vase',
    name: 'Stem vase',
    price: 68,
    category: 'Ceramics',
    blurb: 'A tall neck for a few branches. The foot is left unglazed.',
    palette: { a: '#6e7c68', b: '#d9d2c3', c: '#f4efe6' },
  },
  {
    slug: 'oat-throw',
    name: 'Oat throw',
    price: 98,
    category: 'Textiles',
    blurb: 'A washed linen throw in oat, with a heavier hem so it stays put.',
    palette: { a: '#cbb892', b: '#e6dcc8', c: '#f7f1e6' },
  },
  {
    slug: 'clay-cushion',
    name: 'Clay cushion',
    price: 54,
    category: 'Textiles',
    blurb: 'A square cushion cover in clay-colored cotton. The insert is not included.',
    palette: { a: '#b85a3d', b: '#e4cbbd', c: '#f6ebe4' },
  },
  {
    slug: 'linen-runner',
    name: 'Linen runner',
    price: 48,
    category: 'Textiles',
    blurb: 'A narrow runner long enough for a table of four, in undyed linen.',
    palette: { a: '#d8cfc2', b: '#efe6d8', c: '#f7f3ec' },
  },
  {
    slug: 'paper-shade-lamp',
    name: 'Paper shade lamp',
    price: 120,
    category: 'Lighting',
    blurb: 'A paper shade on a turned wood stem. It throws a low, warm pool of light.',
    palette: { a: '#e6d7bf', b: '#c9b49a', c: '#3f5c4b' },
  },
  {
    slug: 'brass-desk-lamp',
    name: 'Brass desk lamp',
    price: 145,
    category: 'Lighting',
    blurb: 'An adjustable brass arm with a small shade, meant for a desk or bedside.',
    palette: { a: '#c6a15b', b: '#e7d7b0', c: '#1c1915' },
  },
  {
    slug: 'stone-tray',
    name: 'Stone tray',
    price: 32,
    category: 'Objects',
    blurb: 'A shallow tray in cast stone for keys, a watch, or a bar of soap.',
    palette: { a: '#b7b1a6', b: '#e4dfd6', c: '#f7f4ef' },
  },
  {
    slug: 'walnut-box',
    name: 'Walnut box',
    price: 64,
    category: 'Objects',
    blurb: 'A lidded box in walnut, lined with undyed cloth. The lid sits flush.',
    palette: { a: '#6b4632', b: '#d7c3ae', c: '#f3e8db' },
  },
  {
    slug: 'glass-carafe',
    name: 'Glass carafe',
    price: 58,
    category: 'Objects',
    blurb: 'A clear carafe with a cork stopper, for water on the table.',
    palette: { a: '#d5e2df', b: '#c5d4cf', c: '#f4f7f6' },
  },
  {
    slug: 'ink-cup',
    name: 'Ink cup',
    price: 28,
    category: 'Objects',
    blurb: 'A small cup for pens and pencils, glazed the color of bottled ink.',
    palette: { a: '#24342e', b: '#c9d0cb', c: '#eef2f0' },
  },
]

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug)
}

export function getFeatured(): Product[] {
  return featuredSlugs.flatMap((slug) => {
    const product = getProduct(slug)
    return product ? [product] : []
  })
}
