import type { Product } from '@/types';

const PREMIUM_IMAGES = {
  ring: ['/images/hero-ring.jpg', '/images/hero-ring.jpg'],
  pendant: ['/images/collection-necklace.jpg', '/images/earrings-sapphire.jpg'],
  bracelet: ['/images/bracelet-gold.jpg', '/images/hero-ring.jpg'],
  earring: ['/images/earrings-sapphire.jpg', '/images/collection-necklace.jpg'],
  default: ['/images/hero-ring.jpg', '/images/collection-necklace.jpg'],
};

function getPremiumFallbacks(product: Product): string[] {
  const category = `${product.categoryName} ${product.shortDescription} ${product.slug}`.toLowerCase();

  if (category.includes('ring')) return PREMIUM_IMAGES.ring;
  if (category.includes('pendant') || category.includes('necklace') || category.includes('chain')) {
    return PREMIUM_IMAGES.pendant;
  }
  if (category.includes('bracelet') || category.includes('bangle')) return PREMIUM_IMAGES.bracelet;
  if (category.includes('earring') || category.includes('stud') || category.includes('hoop')) {
    return PREMIUM_IMAGES.earring;
  }
  return PREMIUM_IMAGES.default;
}

export function getProductImages(product: Product): string[] {
  const validImages = (product.images ?? []).filter(
    (image): image is string => typeof image === 'string' && image.trim().length > 0,
  );
  const fallbacks = getPremiumFallbacks(product);

  if (validImages.length >= 2) return validImages;
  if (validImages.length === 1) return [validImages[0]!, ...fallbacks.filter((image) => image !== validImages[0])];
  return fallbacks;
}

export function getPrimaryProductImage(product: Product): string {
  return getProductImages(product)[0]!;
}
