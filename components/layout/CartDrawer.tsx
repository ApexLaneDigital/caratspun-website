'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';
import { useCart } from '@/components/providers/CartProvider';
import { formatPrice } from '@/lib/utils';

export function CartDrawer() {
  const { items, isOpen, itemCount, subtotal, removeItem, updateQty, closeCart } = useCart();

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') closeCart(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [closeCart]);

  const shippingThreshold = 50000;
  const freeShippingRemaining = Math.max(0, shippingThreshold - subtotal);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[400] bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.div
            className="fixed inset-y-0 right-0 z-[500] w-full max-w-[420px] flex flex-col overscroll-contain shadow-2xl bg-white/94 backdrop-blur-xl border-l border-[#90CAF9]/40"
            style={{ paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)' }}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--gc-border)] bg-white/60 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <ShoppingBag size={18} strokeWidth={1.5} className="text-[#0D47A1]" />
                <h2
                  className="text-lg font-light"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--gc-text)' }}
                >
                  Your Bag
                </h2>
                {itemCount > 0 && (
                  <span className="gc-badge gc-badge-amber text-[0.625rem] px-2 py-0.5">
                    {itemCount}
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                className="w-9 h-9 flex items-center justify-center rounded-sm hover:bg-[#E3F2FD] text-[#0D47A1] transition-colors"
                aria-label="Close bag"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            {/* Free shipping progress */}
            {subtotal > 0 && (
              <div className="px-6 py-3.5 bg-gradient-to-r from-white to-[#E3F2FD]/80 border-b border-[var(--gc-border)]">
                {freeShippingRemaining > 0 ? (
                  <p className="text-xs text-[var(--gc-text-muted)]">
                    Add <strong className="text-[#0D47A1] font-semibold">{formatPrice(freeShippingRemaining)}</strong> more for complimentary delivery
                  </p>
                ) : (
                  <p className="text-xs font-[600] text-[#0D47A1] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2196F3] animate-pulse" />
                    You qualify for complimentary insured delivery!
                  </p>
                )}
                <div className="mt-2 h-1.5 bg-[#E3F2FD] rounded-full overflow-hidden border border-[#90CAF9]/30">
                  <div
                    className="h-full bg-gradient-to-r from-[#0D47A1] via-[#2196F3] to-[#90CAF9] rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (subtotal / shippingThreshold) * 100)}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <ShoppingBag size={40} strokeWidth={1} style={{ color: 'var(--gc-border)' }} className="mb-4" />
                  <p className="text-sm text-[var(--gc-text-muted)] mb-6">Your bag is empty</p>
                  <button onClick={closeCart} className="btn-secondary text-xs py-3 px-8">
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <ul className="space-y-6">
                  {items.map((item, idx) => (
                    <li key={`${item.productId}-${item.size}-${idx}`} className="flex gap-4">
                      {/* Image */}
                      <div className="relative w-20 h-24 flex-shrink-0 bg-[var(--gc-surface-muted)] rounded-sm overflow-hidden">
                        <Image
                          src={item.productImage || '/images/placeholder-product.jpg'}
                          alt={item.productName || (item as any).name || 'Caratspun cart item'}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeCart}
                          className="text-sm font-[450] text-[var(--gc-text)] hover:text-[var(--gc-gold)] transition-colors line-clamp-2 gc-gold-underline"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {item.productName}
                        </Link>

                        <p className="text-xs text-[var(--gc-text-muted)] mt-0.5">
                          {item.material.goldPurity ? `${item.material.goldPurity} ${item.material.metalColor || ''} Gold` : item.material.primaryMetal}
                          {item.size && ` · Size ${item.size}`}
                        </p>

                        <div className="flex items-center justify-between mt-3">
                          {/* Quantity controls */}
                          <div className="flex items-center border border-[var(--gc-border)] rounded-sm">
                            <button
                              onClick={() => updateQty(item.productId, item.size, item.quantity - 1)}
                              className="w-8 h-8 flex items-center justify-center hover:bg-[var(--gc-surface-muted)] transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-8 text-center text-sm">{item.quantity}</span>
                            <button
                              onClick={() => updateQty(item.productId, item.size, item.quantity + 1)}
                              className="w-8 h-8 flex items-center justify-center hover:bg-[var(--gc-surface-muted)] transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-sm font-[500] text-[var(--gc-text)]">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                            <button
                              onClick={() => removeItem(item.productId, item.size)}
                              className="text-[var(--gc-text-muted)] hover:text-red-500 transition-colors"
                              aria-label={`Remove ${item.productName} from bag`}
                            >
                              <Trash2 size={14} strokeWidth={1.5} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer — subtotal + checkout */}
            {items.length > 0 && (
              <div className="px-6 py-6 border-t border-[var(--gc-border)] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[var(--gc-text-muted)]">Subtotal</span>
                  <span className="text-lg font-[500] text-[var(--gc-text)]">{formatPrice(subtotal)}</span>
                </div>
                <p className="text-xs text-[var(--gc-text-muted)]">Taxes and shipping calculated at checkout</p>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="btn-garnet w-full flex items-center justify-center gap-2"
                >
                  Proceed to Checkout
                  <ArrowRight size={14} />
                </Link>
                <button
                  onClick={closeCart}
                  className="btn-secondary w-full text-xs"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
