// GoldenCraft - Order Types

import type { Address, Material } from "./";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded"
  | "exchange_initiated";

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  size?: string;
  material: Material;
  price: number;
  quantity: number;
  totalPrice: number;
}

/** Shipping address is a snapshot of an Address at order time */
export interface ShippingAddress extends Address {}

export interface Order {
  id: string;
  /** Human-readable order number, e.g. GC-2026-AB123 */
  orderNumber: string;

  // Customer info
  userId: string;
  userEmail: string;
  userPhone: string;

  // Line items
  items: OrderItem[];

  // Financials
  subtotal: number;
  discount: number;
  shippingCharge: number;
  tax: number;
  total: number;
  couponCode?: string;
  couponDiscount?: number;

  // Status
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: string;
  paymentId?: string;

  // Fulfilment
  shippingAddress: ShippingAddress;
  giftPackaging: boolean;
  giftMessage?: string;
  estimatedDelivery?: string;
  trackingNumber?: string;
  notes?: string;

  createdAt: string;
  updatedAt: string;
}

/** Cart item stored client-side (Zustand / localStorage) */
export interface CartItem {
  productId: string;
  productName: string;
  productImage: string;
  slug: string;
  price: number;
  size?: string;
  quantity: number;
  material: Material;
}
