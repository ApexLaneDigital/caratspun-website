import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductDetailClient } from '@/components/product/ProductDetailClient';

// Sample product data — will be replaced by Firestore queries
const sampleProducts = [
  {
    id: 'aurelia-ring-001',
    slug: 'aurelia-solitaire-ring',
    name: 'Aurelia Solitaire Ring',
    shortDescription: 'A modern solitaire in 18K yellow gold with a naturally brilliant diamond.',
    categoryId: 'rings',
    categoryName: 'Rings',
    collectionIds: ['signature'],
    gender: 'women' as const,
    material: {
      primaryMetal: 'gold' as const,
      goldPurity: '18K' as const,
      metalColor: 'yellow' as const,
      metalWeight: 3.8,
    },
    diamond: {
      carat: 0.32,
      cut: 'Ideal',
      colour: 'F',
      clarity: 'VS1',
      shape: 'Round Brilliant',
      certification: 'GIA',
      certificationNumber: 'GIA-2196545321',
    },
    price: 68500,
    compareAtPrice: 75000,
    images: ['/images/hero-ring.jpg', '/images/hero-ring.jpg'],
    story: {
      title: 'Aurelia — Light Bearer',
      description: 'Named after the Latin word for golden, the Aurelia ring is designed to capture light from every angle.',
      sections: [
        { heading: 'The Design', body: 'A classic round brilliant diamond is set in a four-claw 18K yellow gold setting, elevated on a delicate band that allows the stone to breathe and capture light.' },
        { heading: 'The Stone', body: 'Each Aurelia ring features a naturally occurring round brilliant diamond with a minimum cut grade of Very Good. The diamond is GIA-certified.' },
      ],
    },
    certification: { type: 'GIA', issuedBy: 'Gemological Institute of America' },
    stock: 3,
    availableOnline: true,
    availableInStore: true,
    featured: true,
    bestseller: false,
    newArrival: true,
    tags: ['ring', 'diamond', 'gold', 'solitaire', 'engagement'],
    seo: {
      title: 'Aurelia Solitaire Ring — 18K Yellow Gold, GIA Diamond | GoldenCraft',
      description: 'A modern solitaire ring in 18K yellow gold with a 0.32ct GIA-certified round brilliant diamond.',
    },
    status: 'active' as const,
    rating: 4.9,
    reviewCount: 47,
    createdAt: '2026-01-15T00:00:00Z',
    updatedAt: '2026-08-01T00:00:00Z',
    sizes: ['5', '5.5', '6', '6.5', '7', '7.5', '8'],
  },
  {
    id: 'celeste-pendant-001',
    slug: 'celeste-diamond-pendant',
    name: 'Celeste Diamond Pendant',
    shortDescription: 'A luminous diamond pendant in 18K white gold — light made wearable.',
    categoryId: 'pendants',
    categoryName: 'Pendants',
    collectionIds: ['signature', 'diamond-icons'],
    gender: 'women' as const,
    material: {
      primaryMetal: 'gold' as const,
      goldPurity: '18K' as const,
      metalColor: 'white' as const,
      metalWeight: 2.1,
    },
    diamond: { carat: 0.18, cut: 'Excellent', colour: 'E', clarity: 'VVS2', shape: 'Round Brilliant' },
    price: 42000,
    images: ['/images/collection-necklace.jpg'],
    story: {
      title: 'Celeste — A Star to Wear',
      description: 'Celeste captures the brilliance of a star in a single diamond, suspended on a fine 18K white gold chain.',
      sections: [
        { heading: 'The Pendant', body: 'A single brilliant-cut diamond in a minimalist bezel setting. Clean lines. Pure light.' },
      ],
    },
    stock: 8,
    availableOnline: true,
    availableInStore: true,
    featured: true,
    bestseller: true,
    newArrival: false,
    tags: ['pendant', 'necklace', 'diamond', 'white-gold', 'minimal'],
    seo: {
      title: 'Celeste Diamond Pendant — 18K White Gold | GoldenCraft',
      description: 'Luminous diamond pendant in 18K white gold with a 0.18ct excellent-cut diamond.',
    },
    status: 'active' as const,
    rating: 4.8,
    reviewCount: 31,
    createdAt: '2026-02-10T00:00:00Z',
    updatedAt: '2026-07-15T00:00:00Z',
  },
  {
    id: 'solenne-bracelet-001',
    slug: 'solenne-diamond-bracelet',
    name: 'Solenne Diamond Bracelet',
    shortDescription: 'A full-set diamond tennis bracelet in 18K yellow gold. 1.2 carats total weight.',
    categoryId: 'bracelets',
    categoryName: 'Bracelets',
    collectionIds: ['signature'],
    gender: 'women' as const,
    material: {
      primaryMetal: 'gold' as const,
      goldPurity: '18K' as const,
      metalColor: 'yellow' as const,
      metalWeight: 8.4,
    },
    diamond: { carat: 1.2, cut: 'Very Good', colour: 'G', clarity: 'VS2' },
    price: 124000,
    images: ['/images/bracelet-gold.jpg'],
    story: {
      title: 'Solenne — Quiet Opulence',
      description: 'The Solenne bracelet is for those who wear their luxury quietly. Thirty-six diamonds in eighteen-karat gold.',
      sections: [
        { heading: 'The Bracelet', body: '36 round brilliant-cut diamonds, each individually set in four-claw gold mounts, linked together on a flexible 18K yellow gold bracelet with a hidden safety clasp.' },
      ],
    },
    stock: 2,
    availableOnline: true,
    availableInStore: true,
    featured: true,
    bestseller: false,
    newArrival: false,
    tags: ['bracelet', 'tennis', 'diamond', 'gold'],
    seo: {
      title: 'Solenne Diamond Tennis Bracelet — 18K Gold, 1.2ct | GoldenCraft',
      description: 'A full-set diamond tennis bracelet in 18K yellow gold with 1.2ct total diamond weight.',
    },
    status: 'active' as const,
    rating: 5.0,
    reviewCount: 12,
    createdAt: '2026-03-01T00:00:00Z',
    updatedAt: '2026-08-10T00:00:00Z',
    sizes: ['6.5 inches', '7 inches', '7.5 inches'],
  },
];

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = sampleProducts.find((p) => p.slug === slug);
  if (!product) return { title: 'Product Not Found' };
  return {
    title: product.seo.title,
    description: product.seo.description,
    openGraph: {
      title: product.seo.title,
      description: product.seo.description,
      images: product.images[0] ? [{ url: product.images[0] }] : [],
    },
  };
}

export async function generateStaticParams() {
  return sampleProducts.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = sampleProducts.find((p) => p.slug === slug);

  if (!product) notFound();

  // Structured data
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDescription,
    image: product.images,
    brand: { '@type': 'Brand', name: 'GoldenCraft' },
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'INR',
      availability: product.stock > 0
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
    ...(product.rating && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: product.rating,
        reviewCount: product.reviewCount,
      },
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <ProductDetailClient product={product as any} />
    </>
  );
}
