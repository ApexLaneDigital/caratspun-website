import type { Product } from '@/types';

export const FALLBACK_PRODUCTS: Product[] = [
  {
    id: 'aurelia-ring-001', slug: 'aurelia-solitaire-ring', name: 'Aurelia Solitaire Ring',
    shortDescription: 'A modern solitaire in 18K yellow gold with a naturally brilliant diamond.',
    categoryId: 'rings', categoryName: 'Rings', collectionIds: ['signature'], gender: 'women',
    material: { primaryMetal: 'gold', goldPurity: '18K', metalColor: 'yellow', metalWeight: 3.8 },
    diamond: { carat: 0.32, certification: 'GIA' }, price: 68500, compareAtPrice: 75000,
    images: ['/images/hero-ring.jpg', '/images/hero-ring.jpg'], sizes: ['5', '5.5', '6', '6.5', '7', '7.5', '8'],
    story: { title: 'Aurelia - Light Bearer', description: 'A classic solitaire designed to capture light from every angle.', sections: [] },
    certification: { type: 'GIA' }, stock: 3, availableOnline: true, availableInStore: true,
    featured: true, bestseller: false, newArrival: true, tags: ['ring', 'diamond'],
    seo: { title: 'Aurelia Solitaire Ring', description: '18K yellow gold solitaire ring.' }, status: 'active', rating: 4.9, reviewCount: 47,
    createdAt: '2026-01-15T00:00:00Z', updatedAt: '2026-08-01T00:00:00Z',
  },
  {
    id: 'celeste-pendant-001', slug: 'celeste-diamond-pendant', name: 'Celeste Diamond Pendant',
    shortDescription: 'A luminous diamond pendant in 18K white gold.', categoryId: 'pendants', categoryName: 'Pendants',
    collectionIds: ['signature'], gender: 'women', material: { primaryMetal: 'gold', goldPurity: '18K', metalColor: 'white', metalWeight: 2.1 },
    diamond: { carat: 0.18 }, price: 42000, images: ['/images/collection-necklace.jpg', '/images/earrings-sapphire.jpg'],
    story: { title: 'Celeste - A Star to Wear', description: 'A brilliant diamond suspended on a fine gold chain.', sections: [] },
    stock: 8, availableOnline: true, availableInStore: true, featured: true, bestseller: true, newArrival: false,
    tags: ['pendant', 'diamond'], seo: { title: 'Celeste Diamond Pendant', description: '18K white gold diamond pendant.' }, status: 'active', rating: 4.8, reviewCount: 31,
    createdAt: '2026-02-10T00:00:00Z', updatedAt: '2026-07-15T00:00:00Z',
  },
  {
    id: 'solenne-bracelet-001', slug: 'solenne-diamond-bracelet', name: 'Solenne Diamond Bracelet',
    shortDescription: 'A full-set diamond tennis bracelet in 18K yellow gold.', categoryId: 'bracelets', categoryName: 'Bracelets',
    collectionIds: ['signature'], gender: 'women', material: { primaryMetal: 'gold', goldPurity: '18K', metalColor: 'yellow', metalWeight: 8.4 },
    diamond: { carat: 1.2 }, price: 124000, images: ['/images/bracelet-gold.jpg', '/images/hero-ring.jpg'],
    story: { title: 'Solenne - Quiet Opulence', description: 'Thirty-six diamonds linked in an elegant gold bracelet.', sections: [] },
    stock: 2, availableOnline: true, availableInStore: true, featured: true, bestseller: false, newArrival: false,
    tags: ['bracelet', 'diamond'], seo: { title: 'Solenne Diamond Bracelet', description: '18K yellow gold tennis bracelet.' }, status: 'active', rating: 5, reviewCount: 12,
    createdAt: '2026-03-01T00:00:00Z', updatedAt: '2026-08-10T00:00:00Z',
  },
];
