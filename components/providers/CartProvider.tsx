'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem } from '@/types/order';
import type { Product } from '@/types/product';
import { getPrimaryProductImage } from '@/lib/product-images';

interface CartContextValue {
  items: CartItem[];
  isHydrated: boolean;
  isOpen: boolean;
  itemCount: number;
  totalItems: number;
  subtotal: number;
  addItem: (product: Product, size?: string) => void;
  removeItem: (productId: string, size?: string) => void;
  updateQty: (productId: string, size: string | undefined, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

export const CartContext = createContext<CartContextValue | undefined>(undefined);
const CART_STORAGE_KEY = 'caratspun-cart';

function itemKey(productId: string, size?: string): string {
  return `${productId}-${size ?? ''}`;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    try {
      const storedItems = window.localStorage.getItem(CART_STORAGE_KEY);
      if (storedItems) setItems(JSON.parse(storedItems) as CartItem[]);
    } catch {
      // Ignore malformed or unavailable local storage.
    } finally {
      setHasHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (hasHydrated) {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    }
  }, [hasHydrated, items]);

  const addItem = (product: Product, size?: string) => {
    setItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => itemKey(item.productId, item.size) === itemKey(product.id, size),
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item === existingItem ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [
        ...currentItems,
        {
          productId: product.id,
          productName: product.name,
          productImage: getPrimaryProductImage(product),
          slug: product.slug,
          price: product.price,
          size,
          quantity: 1,
          material: product.material,
        },
      ];
    });
    setIsOpen(true);
  };

  const removeItem = (productId: string, size?: string) => {
    setItems((currentItems) =>
      currentItems.filter((item) => itemKey(item.productId, item.size) !== itemKey(productId, size)),
    );
  };

  const updateQty = (productId: string, size: string | undefined, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId, size);
      return;
    }

    setItems((currentItems) =>
      currentItems.map((item) =>
        itemKey(item.productId, item.size) === itemKey(productId, size)
          ? { ...item, quantity }
          : item,
      ),
    );
  };

  const clearCart = () => setItems([]);
  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const value = useMemo<CartContextValue>(() => ({
    items,
    isHydrated: hasHydrated,
    isOpen,
    itemCount: items.reduce((count, item) => count + item.quantity, 0),
    totalItems: items.reduce((count, item) => count + item.quantity, 0),
    subtotal: items.reduce((total, item) => total + item.price * item.quantity, 0),
    addItem,
    removeItem,
    updateQty,
    clearCart,
    openCart,
    closeCart,
  }), [items, isOpen, hasHydrated]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}
