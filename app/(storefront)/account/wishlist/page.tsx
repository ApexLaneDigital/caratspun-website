import type { Metadata } from 'next';
import WishlistPageClient from './WishlistPageClient';

export const metadata: Metadata = {
  title: 'My Wishlist | Caratspun',
  description: 'Your saved Caratspun jewellery pieces — curated for you.',
  openGraph: {
    title: 'My Wishlist | Caratspun',
    description: 'Your saved Caratspun jewellery pieces — curated for you.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
};

export default function WishlistPage() {
  return <WishlistPageClient />;
}
