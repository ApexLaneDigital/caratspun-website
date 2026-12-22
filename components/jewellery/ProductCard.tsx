'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag, Star, Award } from 'lucide-react';
import type { Product } from '@/types';
import { useCart } from '@/components/providers/CartProvider';
import { getProductImages } from '@/lib/product-images';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  className?: string;
}

function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

function getFallbackImages(product: Product): { primary: string; hover: string } {
  const category = `${product.categoryName} ${product.shortDescription} ${product.slug}`.toLowerCase();

  if (product.gender === 'men' || category.includes('men')) {
    const image = 'https://images.pexels.com/photos/2002502/pexels-photo-2002502.jpeg?auto=compress&cs=tinysrgb&w=1200';
    return { primary: image, hover: image };
  }

  if (product.diamond || category.includes('diamond')) {
    return {
      primary: 'https://images.pexels.com/photos/5442463/pexels-photo-5442463.jpeg?auto=compress&cs=tinysrgb&w=1200',
      hover: 'https://images.pexels.com/photos/10414972/pexels-photo-10414972.jpeg?auto=compress&cs=tinysrgb&w=1200',
    };
  }

  if (category.includes('bracelet') || category.includes('bangle')) {
    return {
      primary: 'https://images.pexels.com/photos/12194305/pexels-photo-12194305.jpeg?auto=compress&cs=tinysrgb&w=1200',
      hover: 'https://images.pexels.com/photos/32075852/pexels-photo-32075852.jpeg?auto=compress&cs=tinysrgb&w=1200',
    };
  }

  if (category.includes('necklace') || category.includes('pendant') || category.includes('chain')) {
    return {
      primary: 'https://images.pexels.com/photos/32382447/pexels-photo-32382447.jpeg?auto=compress&cs=tinysrgb&w=1200',
      hover: 'https://images.pexels.com/photos/1288178/pexels-photo-1288178.jpeg?auto=compress&cs=tinysrgb&w=1200',
    };
  }

  if (category.includes('earring') || category.includes('stud') || category.includes('hoop')) {
    return {
      primary: 'https://images.pexels.com/photos/12145058/pexels-photo-12145058.jpeg?auto=compress&cs=tinysrgb&w=1200',
      hover: 'https://images.pexels.com/photos/2849743/pexels-photo-2849743.jpeg?auto=compress&cs=tinysrgb&w=1200',
    };
  }

  if (product.material.primaryMetal === 'gold') {
    return {
      primary: 'https://images.pexels.com/photos/6438667/pexels-photo-6438667.jpeg?auto=compress&cs=tinysrgb&w=1200',
      hover: 'https://images.pexels.com/photos/12194305/pexels-photo-12194305.jpeg?auto=compress&cs=tinysrgb&w=1200',
    };
  }

  return {
    primary: 'https://images.pexels.com/photos/6438667/pexels-photo-6438667.jpeg?auto=compress&cs=tinysrgb&w=1200',
    hover: 'https://images.pexels.com/photos/10414972/pexels-photo-10414972.jpeg?auto=compress&cs=tinysrgb&w=1200',
  };
}

export function ProductCard({ product, priority = false, className = '' }: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { addItem } = useCart();

  const fallbackImages = getFallbackImages(product);
  const productImages = getProductImages(product);
  const primaryImage = productImages[0] ?? fallbackImages.primary;
  const hoverImage = product.hoverImage?.trim() || productImages[1] || fallbackImages.hover || primaryImage;

  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100)
    : 0;

  const goldPurity = product.material.goldPurity;
  const metalColor = product.material.metalColor ?? 'yellow';
  const metalLabel = goldPurity
    ? `${goldPurity} ${metalColor.charAt(0).toUpperCase()}${metalColor.slice(1)} Gold`
    : product.material.primaryMetal.charAt(0).toUpperCase() + product.material.primaryMetal.slice(1);

  const gemstoneLabel = product.gemstones && product.gemstones.length > 0
    ? product.gemstones[0]!.name
    : product.diamond
    ? `Diamond · ${product.diamond.carat ? `${product.diamond.carat} ct` : ''}`
    : null;

  return (
    <motion.article
      className={`group relative flex flex-col ${className}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      aria-label={product.name}
    >
      {/* Image container */}
      <div className="product-card-image relative">
        {/* Primary image */}
        <Image
          src={imageError ? fallbackImages.primary : primaryImage}
          alt={`${product.name} — ${metalLabel}${gemstoneLabel ? `, ${gemstoneLabel}` : ''}`}
          fill
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover"
          onError={() => setImageError(true)}
        />

        {/* Hover image */}
        {hoverImage !== primaryImage && (
          <Image
            src={hoverImage}
            alt={`${product.name} — alternate view`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="product-card-hover-image object-cover"
            aria-hidden="true"
          />
        )}

        {/* Keep the product image itself navigable without covering the
            wishlist, quick-view, or Add to Bag controls above it. */}
        <Link
          href={`/product/${product.slug}`}
          className="absolute inset-0 z-[1]"
          aria-label={`View ${product.name}`}
          tabIndex={-1}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
          {product.newArrival && (
            <span className="gc-badge gc-badge-amber text-[0.5rem]">New</span>
          )}
          {product.bestseller && (
            <span className="gc-badge gc-badge-garnet text-[0.5rem]">
              Bestseller
            </span>
          )}
          {hasDiscount && (
            <span className="gc-badge gc-badge-ruby text-[0.5rem]">
              -{discountPercent}%
            </span>
          )}
          {product.certification && (
            <span className="flex items-center gap-1 gc-badge gc-badge-copper text-[0.5rem]">
              <Award size={8} /> Certified
            </span>
          )}
        </div>

        {/* Action buttons — appear on hover */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {/* Wishlist */}
          <button
            onClick={(e) => {
              e.preventDefault();
              setWishlisted(!wishlisted);
            }}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shadow-card ${
              wishlisted
                ? 'bg-[#0D47A1] text-[#FFFFFF] ring-1 ring-[#B8975A]'
                : 'bg-white text-[var(--gc-text)] hover:bg-[#0D47A1] hover:text-[#FFFFFF]'
            }`}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            aria-pressed={wishlisted}
          >
            <Heart
              size={14}
              strokeWidth={1.5}
              className={wishlisted ? 'fill-current' : ''}
            />
          </button>

          {/* Quick view */}
          <Link
            href={`/product/${product.slug}`}
            className="w-9 h-9 rounded-full bg-white text-[var(--gc-text)] flex items-center justify-center hover:bg-[#0D47A1] hover:text-[#FFFFFF] transition-all duration-300 shadow-card"
            aria-label={`Quick view ${product.name}`}
          >
            <Eye size={14} strokeWidth={1.5} />
          </Link>
        </div>

        {/* Quick Add — bottom slide-up on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-luxury z-10">
          <button
            onClick={() => addItem(product)}
            className="btn-garnet w-full text-[0.625rem] py-3 gap-2 shadow-sm"
            aria-label={`Add ${product.name} to bag`}
          >
            <ShoppingBag size={13} strokeWidth={1.5} className="text-[#D8C49A]" />
            Add to Bag
          </button>
        </div>
      </div>

      {/* Product info */}
      <div className="pt-4 pb-2 flex flex-col gap-1">
        {/* Material / category */}
        <p className="text-[0.625rem] font-[400] tracking-[0.1em] uppercase text-[var(--gc-text-muted)]">
          {metalLabel}
          {gemstoneLabel ? ` · ${gemstoneLabel}` : ''}
        </p>

        {/* Product name */}
        <Link
          href={`/product/${product.slug}`}
          className="gc-product-title hover:text-[var(--gc-gold)] transition-colors duration-300 gc-gold-underline"
          tabIndex={0}
        >
          {product.name}
        </Link>

        {/* Rating */}
        {product.rating && product.reviewCount && (
          <div className="flex items-center gap-1 mt-0.5" aria-label={`Rated ${product.rating} out of 5 — ${product.reviewCount} reviews`}>
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={10}
                  strokeWidth={1.5}
                  className={i < Math.round(product.rating!) ? 'fill-[var(--gc-gold)] text-[var(--gc-gold)]' : 'text-[var(--gc-border)]'}
                />
              ))}
            </div>
            <span className="text-[0.5625rem] text-[var(--gc-text-muted)]">
              ({product.reviewCount})
            </span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-center gap-3 mt-1.5">
          <span className="gc-price">{formatPrice(product.price)}</span>
          {hasDiscount && (
            <span className="gc-price-compare">{formatPrice(product.compareAtPrice!)}</span>
          )}
        </div>

        {/* Size availability */}
        {product.sizes && product.sizes.length > 0 && (
          <p className="text-[0.5625rem] text-[var(--gc-text-muted)] mt-1">
            Sizes: {product.sizes.slice(0, 5).join(', ')}
            {product.sizes.length > 5 && ' ...'}
          </p>
        )}
      </div>
    </motion.article>
  );
}
