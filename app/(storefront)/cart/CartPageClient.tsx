'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '@/components/providers/CartProvider';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const { items, isHydrated, subtotal, removeItem, updateQty } = useCart();

  return (
    <div className="gc-container py-12 lg:py-20">
      <div className="mb-10">
        <p className="gc-eyebrow mb-3" style={{ color: 'var(--gc-gold)' }}>Your selection</p>
        <h1 className="text-4xl lg:text-5xl font-light" style={{ fontFamily: 'var(--font-display)' }}>Shopping Bag</h1>
      </div>

      {!isHydrated ? (
        <div className="min-h-[40vh] flex items-center justify-center border-t border-[var(--gc-border)]">
          <p className="text-sm text-[var(--gc-text-muted)]">Loading your bag...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="min-h-[40vh] flex flex-col items-center justify-center text-center border-t border-[var(--gc-border)]">
          <ShoppingBag size={40} strokeWidth={1} className="mb-5 text-[var(--gc-border)]" />
          <h2 className="text-2xl font-light mb-3" style={{ fontFamily: 'var(--font-display)' }}>Your bag is empty</h2>
          <p className="text-sm text-[var(--gc-text-muted)] mb-7">Discover a piece made to be kept.</p>
          <Link href="/shop" className="btn-primary px-8">Browse Jewellery</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12 border-t border-[var(--gc-border)] pt-8">
          <ul className="divide-y divide-[var(--gc-border)]">
            {items.map((item) => (
              <li key={`${item.productId}-${item.size ?? ''}`} className="flex gap-5 py-6 first:pt-0">
                <div className="relative w-28 h-36 flex-shrink-0 bg-[var(--gc-surface-muted)] rounded-sm overflow-hidden">
                  <Image src={item.productImage} alt={item.productName} fill className="object-cover" sizes="112px" />
                </div>
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between gap-4">
                    <div>
                      <Link href={`/product/${item.slug}`} className="text-lg hover:text-[var(--gc-gold)]" style={{ fontFamily: 'var(--font-display)' }}>{item.productName}</Link>
                      <p className="text-xs text-[var(--gc-text-muted)] mt-1">
                        {item.material.goldPurity ? `${item.material.goldPurity} ${item.material.metalColor ?? ''} Gold` : item.material.primaryMetal}
                        {item.size && ` · Size ${item.size}`}
                      </p>
                    </div>
                    <span className="text-sm font-medium">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-5">
                    <div className="flex items-center border border-[var(--gc-border)] rounded-sm">
                      <button onClick={() => updateQty(item.productId, item.size, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center" aria-label="Decrease quantity"><Minus size={12} /></button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <button onClick={() => updateQty(item.productId, item.size, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center" aria-label="Increase quantity"><Plus size={12} /></button>
                    </div>
                    <button onClick={() => removeItem(item.productId, item.size)} className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)] hover:text-red-600 flex items-center gap-2" aria-label={`Remove ${item.productName}`}><Trash2 size={14} /> Remove</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="h-fit bg-[var(--gc-surface-muted)] p-7">
            <h2 className="text-xl font-light mb-6" style={{ fontFamily: 'var(--font-display)' }}>Order Summary</h2>
            <div className="flex justify-between border-b border-[var(--gc-border)] pb-4 text-sm">
              <span className="text-[var(--gc-text-muted)]">Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <p className="text-xs text-[var(--gc-text-muted)] mt-4 mb-6">Taxes and shipping calculated at checkout.</p>
            <Link href="/checkout" className="btn-primary w-full flex justify-center">Proceed to Checkout</Link>
          </aside>
        </div>
      )}
    </div>
  );
}
