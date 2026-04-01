import { Product } from '@/types'

export const products: Product[] = [
  {
    id: 'gt-001',
    slug: 'banana-nutella',
    name: 'Banana Nutella',
    tagline: 'Gooey center, crispy edge, zero regrets.',
    description:
      'Brown butter cookie dough swirled with Nutella and ripe banana, loaded with dark and white chocolate chips, finished with flaky Maldon salt. Gooey center, crispy edge.',
    price: 600,
    images: ['/images/triple-chocolate.jpg'],
    category: 'classic',
    flavors: ['banana', 'nutella', 'dark chocolate', 'white chocolate', 'sea salt'],
    inStock: true,
    featured: true,
  },
  {
    id: 'gt-002',
    slug: 'triple-chocolate',
    name: 'Triple Chocolate',
    tagline: 'The one you come back for.',
    description:
      'Dark cocoa dough loaded with three kinds of chocolate — dark, milk, and semi-sweet. Fudgy, crackle-topped, and finished with a pinch of flaky sea salt.',
    price: 600,
    images: ['/images/banana-nutella.jpg'],
    category: 'classic',
    flavors: ['dark chocolate', 'milk chocolate', 'semi-sweet', 'sea salt'],
    inStock: true,
    featured: true,
  },
  {
    id: 'gt-003',
    slug: 'strawberry-mochi',
    name: 'Strawberry Mochi',
    tagline: 'Earthy, bright, and unlike anything you\'ve tried.',
    description:
      'A chewy matcha cookie studded with freeze-dried strawberry pieces and crushed pistachios. Earthy, bright, and unlike anything you\'ve tried.',
    price: 600,
    images: ['/images/strawberry-mochi.jpg'],
    category: 'limited',
    flavors: ['matcha', 'strawberry', 'mochi'],
    inStock: true,
    featured: true,
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured && p.inStock)
}
