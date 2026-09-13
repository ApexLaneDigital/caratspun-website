// GoldenCraft - Offer & Coupon Types

export type OfferType =
  | "exchange"
  | "first_purchase"
  | "free_shipping"
  | "gift_packaging"
  | "seasonal"
  | "birthday"
  | "anniversary"
  | "custom";

export interface Offer {
  id: string;
  title: string;
  description: string;
  shortText?: string;
  type: OfferType;
  /** Percentage off the order */
  discountPercent?: number;
  /** Fixed rupee amount off the order */
  discountAmount?: number;
  minimumOrderValue?: number;
  ctaText: string;
  ctaHref: string;
  image?: string;
  /** ISO date string */
  startDate: string;
  /** ISO date string; absent = no expiry */
  endDate?: string;
  active: boolean;
  /** Display sort order */
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Coupon {
  id: string;
  /** Uppercase coupon code, e.g. "GOLD20" */
  code: string;
  type: "percent" | "fixed";
  /** Percentage or fixed rupee value */
  value: number;
  minimumOrderValue?: number;
  /** Maximum discount cap for percentage coupons */
  maximumDiscount?: number;
  usageLimit?: number;
  usageCount?: number;
  /** ISO date string */
  validFrom: string;
  /** ISO date string */
  validUntil: string;
  active: boolean;
  /** If set, coupon applies only to these product IDs */
  productIds?: string[];
  /** If set, coupon applies only to these category IDs */
  categoryIds?: string[];
}
