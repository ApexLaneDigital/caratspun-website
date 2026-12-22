'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  Shield,
  Award,
  RefreshCw,
  Truck,
  MessageCircle,
  ChevronDown,
  Star,
  ZoomIn,
  ArrowRight,
} from 'lucide-react';
import type { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/components/providers/CartProvider';
import { getProductImages } from '@/lib/product-images';

interface ProductDetailClientProps {
  product: Product & {
    diamond?: {
      carat?: number;
      cut?: string;
      colour?: string;
      clarity?: string;
      shape?: string;
      certification?: string;
      certificationNumber?: string;
    };
    story: {
      title: string;
      description: string;
      sections: { heading: string; body: string }[];
    };
  };
}

const specLabels: Record<string, string> = {
  carat: 'Diamond Carat',
  cut: 'Cut Grade',
  colour: 'Colour Grade',
  clarity: 'Clarity Grade',
  shape: 'Diamond Shape',
  certification: 'Certification',
  certificationNumber: 'Certificate No.',
};

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(product.sizes?.[0] ?? null);
  const [wishlisted, setWishlisted] = useState(false);
  const [addedToBag, setAddedToBag] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>('story');
  const router = useRouter();
  const { addItem } = useCart();
  const productImages = getProductImages(product);

  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;
  const discountPct = hasDiscount
    ? Math.round(((product.compareAtPrice! - product.price) / product.compareAtPrice!) * 100)
    : 0;

  const metalLabel = product.material.goldPurity
    ? `${product.material.goldPurity} ${product.material.metalColor === 'yellow' ? 'Yellow' : product.material.metalColor === 'white' ? 'White' : 'Rose'} Gold`
    : product.material.primaryMetal;

  const handleAddToBag = () => {
    if (product.sizes && product.sizes.length > 0 && !selectedSize) return;
    addItem(product, selectedSize ?? undefined);
    setAddedToBag(true);
    setTimeout(() => setAddedToBag(false), 2500);
  };

  const handleBuyNow = () => {
    if (product.sizes && product.sizes.length > 0 && !selectedSize) return;
    addItem(product, selectedSize ?? undefined);
    router.push('/checkout');
  };

  return (
    <div style={{ backgroundColor: 'var(--gc-background)' }}>
      {/* Breadcrumb */}
      <div className="gc-container pt-6 pb-2">
        <nav className="flex items-center gap-2 text-[0.625rem] tracking-[0.12em] uppercase text-[var(--gc-text-muted)]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[var(--gc-gold)] transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[var(--gc-gold)] transition-colors">Shop</Link>
          <span>/</span>
          <Link href={`/shop?category=${product.categoryId}`} className="hover:text-[var(--gc-gold)] transition-colors">{product.categoryName}</Link>
          <span>/</span>
          <span className="text-[var(--gc-text)]">{product.name}</span>
        </nav>
      </div>

      {/* Main product layout */}
      <div className="gc-container py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-20">

          {/* ── Image Gallery ── */}
          <div className="flex gap-4">
            {/* Thumbnails */}
            {productImages.length > 1 && (
              <div className="hidden md:flex flex-col gap-3 w-20 flex-shrink-0">
                {productImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative aspect-square overflow-hidden rounded-sm border-2 transition-all ${
                      selectedImage === i
                        ? 'border-[var(--gc-gold)]'
                        : 'border-transparent hover:border-[var(--gc-border)]'
                    }`}
                    aria-label={`View image ${i + 1}`}
                  >
                    <Image src={img} alt={`${product.name} - view ${i + 1}`} fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            )}

            {/* Main image */}
            <div className="flex-1">
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-[var(--gc-surface-muted)] group">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedImage}
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <Image
                      src={productImages[selectedImage] ?? productImages[0]!}
                      alt={`${product.name} - view ${selectedImage + 1}`}
                      fill
                      priority
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Zoom hint */}
                <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn size={16} className="text-[var(--gc-text)]" />
                </div>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.newArrival && <span className="gc-badge gc-badge-amber text-[0.5rem] shadow-xs">New</span>}
                  {product.bestseller && <span className="gc-badge gc-badge-garnet text-[0.5rem] shadow-xs">Bestseller</span>}
                  {hasDiscount && <span className="gc-badge gc-badge-ruby text-[0.5rem] shadow-xs">-{discountPct}%</span>}
                </div>

                {/* Nav arrows for mobile */}
                {productImages.length > 1 && (
                  <>
                    <button
                      onClick={() => setSelectedImage((i) => (i === 0 ? productImages.length - 1 : i - 1))}
                      className="md:hidden absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      onClick={() => setSelectedImage((i) => (i === productImages.length - 1 ? 0 : i + 1))}
                      className="md:hidden absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </>
                )}
              </div>

              {/* Mobile dots */}
              {productImages.length > 1 && (
                <div className="flex md:hidden justify-center gap-1.5 mt-3">
                  {productImages.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`w-1.5 h-1.5 rounded-full transition-all ${selectedImage === i ? 'bg-gc-garnet w-4' : 'bg-[var(--gc-border)]'}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ── Product Info ── */}
          <div className="flex flex-col">
            {/* Category & collection */}
            <p className="gc-eyebrow mb-3 text-gc-ruby font-semibold tracking-[0.14em]">
              {product.categoryName}
              {product.collectionIds?.[0] && ` · ${product.collectionIds[0].replace(/-/g, ' ')} Collection`}
            </p>

            {/* Name */}
            <h1
              className="text-3xl md:text-4xl lg:text-5xl font-light text-[var(--gc-text)] mb-4 leading-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {product.name}
            </h1>

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-2 mb-5">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={13}
                      className={i < Math.round(product.rating!) ? 'fill-gc-amber text-gc-amber' : 'text-[var(--gc-border)]'}
                    />
                  ))}
                </div>
                <span className="text-xs text-[var(--gc-text-muted)]">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>
            )}

            {/* Material specs */}
            <p className="text-sm text-[var(--gc-text-muted)] mb-6">
              {metalLabel}
              {product.diamond?.carat && ` · ${product.diamond.carat}ct Diamond`}
              {product.diamond?.certification && ` · ${product.diamond.certification} Certified`}
            </p>

            {/* Price */}
            <div className="flex items-center gap-4 mb-8">
              <span className="text-2xl font-[500] text-[var(--gc-text)]">
                {formatPrice(product.price)}
              </span>
              {hasDiscount && (
                <span className="text-base text-[var(--gc-text-subtle)] line-through">
                  {formatPrice(product.compareAtPrice!)}
                </span>
              )}
              {hasDiscount && (
                <span className="text-sm text-gc-ruby font-[600] gc-badge-ruby px-2 py-0.5 rounded-sm">{discountPct}% off</span>
              )}
            </div>

            {/* Size selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-7">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-[500] tracking-[0.1em] uppercase text-[var(--gc-text)]">
                    Ring Size {selectedSize && <span className="text-gc-garnet font-semibold">— {selectedSize}</span>}
                  </p>
                  <Link href="/guides#sizing" className="text-xs text-gc-garnet hover:text-gc-ruby hover:underline font-medium">
                    Size Guide
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-10 text-sm border rounded-sm font-medium transition-all ${
                        selectedSize === size
                          ? 'border-gc-garnet bg-gc-garnet text-white shadow-garnet'
                          : 'border-[var(--gc-border)] text-[var(--gc-text)] hover:border-gc-garnet hover:text-gc-garnet'
                      }`}
                      aria-pressed={selectedSize === size}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                {product.sizes && product.sizes.length > 0 && !selectedSize && (
                  <p className="text-xs text-[var(--gc-text-muted)] mt-2">Please select a size to continue.</p>
                )}
              </div>
            )}

            {/* Add to bag + Buy now + Wishlist */}
            <div className="flex gap-3 mb-6">
              <motion.button
                onClick={handleAddToBag}
                disabled={!!(product.sizes && product.sizes.length > 0 && !selectedSize)}
                className={`flex-1 flex items-center justify-center gap-2 py-4 text-xs font-[500] tracking-[0.14em] uppercase transition-all duration-400 ${
                  addedToBag
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : product.sizes && product.sizes.length > 0 && !selectedSize
                    ? 'bg-[var(--gc-border)] text-[var(--gc-text-muted)] border-[var(--gc-border)] cursor-not-allowed'
                    : 'btn-garnet shadow-garnet'
                }`}
                whileTap={{ scale: 0.98 }}
                aria-label="Add to shopping bag"
              >
                <ShoppingBag size={16} strokeWidth={1.5} />
                {addedToBag ? 'Added to Bag ✓' : 'Add to Bag'}
              </motion.button>

              <button
                onClick={handleBuyNow}
                disabled={!!(product.sizes && product.sizes.length > 0 && !selectedSize)}
                className={`flex-1 flex items-center justify-center gap-2 py-4 text-xs font-[500] tracking-[0.14em] uppercase border transition-all duration-300 ${
                  product.sizes && product.sizes.length > 0 && !selectedSize
                    ? 'bg-[var(--gc-border)] text-[var(--gc-text-muted)] border-[var(--gc-border)] cursor-not-allowed'
                    : 'border-gc-garnet text-gc-garnet hover:bg-gc-garnet hover:text-white'
                }`}
                aria-label="Buy now"
              >
                Buy Now
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>

              <button
                onClick={() => setWishlisted(!wishlisted)}
                className={`w-14 h-14 border rounded-sm flex items-center justify-center transition-all ${
                  wishlisted
                    ? 'border-gc-ruby bg-gc-ruby text-white shadow-ruby'
                    : 'border-[var(--gc-border)] hover:border-gc-ruby hover:text-gc-ruby text-[var(--gc-text)]'
                }`}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                aria-pressed={wishlisted}
              >
                <Heart size={18} strokeWidth={1.5} className={wishlisted ? 'fill-current' : ''} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-3 mb-8 p-4 gc-callout-ivory border rounded-sm">
              {[
                { icon: Shield, label: 'Certified Authenticity' },
                { icon: Award, label: 'Hand Made' },
                { icon: RefreshCw, label: 'Easy Customization' },
                { icon: Truck, label: 'Free Shipping ₹50K+' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon size={14} strokeWidth={1.5} className="text-gc-garnet" />
                  <span className="text-[0.625rem] tracking-[0.08em] text-[var(--gc-text-muted)] uppercase">{label}</span>
                </div>
              ))}
            </div>

            {/* Book consultation */}
            <Link
              href="/appointments"
              className="flex items-center gap-2 text-xs tracking-[0.1em] uppercase text-[var(--gc-text-muted)] hover:text-gc-garnet font-medium transition-colors mb-8"
            >
              <MessageCircle size={14} strokeWidth={1.5} />
              Book a Private Consultation
            </Link>

            {/* Accordion sections */}
            <div className="border-t border-[var(--gc-border)] divide-y divide-[var(--gc-border)]">
              {[
                {
                  id: 'story',
                  label: 'The Story',
                  content: (
                    <div className="space-y-4">
                      <p className="text-sm text-[var(--gc-text-muted)] leading-relaxed">
                        {product.story.description}
                      </p>
                      {product.story.sections.map((sec) => (
                        <div key={sec.heading}>
                          <h4 className="text-xs font-[500] tracking-[0.1em] uppercase text-[var(--gc-text)] mb-1">{sec.heading}</h4>
                          <p className="text-sm text-[var(--gc-text-muted)] leading-relaxed">{sec.body}</p>
                        </div>
                      ))}
                    </div>
                  ),
                },
                {
                  id: 'specs',
                  label: 'Specifications',
                  content: (
                    <table className="w-full text-sm">
                      <tbody className="divide-y divide-[var(--gc-border)]">
                        {[
                          ['Metal', metalLabel],
                          ['Metal Weight', product.material.metalWeight ? `${product.material.metalWeight}g` : null],
                          ...(product.diamond
                            ? Object.entries(product.diamond).map(([k, v]) => [specLabels[k] ?? k, v])
                            : []),
                        ].filter(([, v]) => v != null).map(([label, value]) => (
                          <tr key={String(label)}>
                            <td className="py-2.5 pr-4 text-[var(--gc-text-muted)] w-1/2">{String(label)}</td>
                            <td className="py-2.5 text-[var(--gc-text)] font-[450]">{String(value)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ),
                },
                {
                  id: 'care',
                  label: 'Care Guide',
                  content: (
                    <div className="space-y-3 text-sm text-[var(--gc-text-muted)] leading-relaxed">
                      <p>Store your jewellery in the provided Caratspun box or pouch to prevent scratching.</p>
                      <p>Remove before swimming, bathing, or exercise. Chlorine and salt water can damage precious metals and stones.</p>
                      <p>Clean gently with a soft, lint-free cloth. For diamonds, a mild soap solution and soft brush may be used.</p>
                      <p>Visit any Caratspun store for professional cleaning and inspection — we recommend this annually.</p>
                    </div>
                  ),
                },
                {
                  id: 'shipping',
                  label: 'Shipping & Returns',
                  content: (
                    <div className="space-y-3 text-sm text-[var(--gc-text-muted)] leading-relaxed">
                      <p><span className="font-[500] text-[var(--gc-text)]">Free shipping</span> on orders above ₹50,000. Standard orders: 3–5 business days.</p>
                      <p>All jewellery is insured during transit and delivered in Caratspun signature packaging.</p>
                      <p><span className="font-[500] text-[var(--gc-text)]">Easy Customization</span> — make your piece uniquely yours with support from our jewellery experts.</p>
                      <p>Custom and personalised pieces cannot be returned but may be exchanged under our standard policy.</p>
                    </div>
                  ),
                },
              ].map(({ id, label, content }) => (
                <div key={id}>
                  <button
                    onClick={() => setOpenSection(openSection === id ? null : id)}
                    className="w-full flex items-center justify-between py-4 text-left"
                    aria-expanded={openSection === id}
                  >
                    <span className="text-sm font-[500] tracking-[0.08em] uppercase text-[var(--gc-text)]">{label}</span>
                    <ChevronDown
                      size={16}
                      className={`text-[var(--gc-text-muted)] transition-transform duration-300 ${openSection === id ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <AnimatePresence>
                    {openSection === id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5">{content}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
