// GoldenCraft - Gift Types

export type GiftRecipient =
  | "mother"
  | "father"
  | "wife"
  | "husband"
  | "sister"
  | "brother"
  | "partner"
  | "friend"
  | "colleague"
  | "yourself";

export type GiftOccasion =
  | "birthday"
  | "anniversary"
  | "wedding"
  | "engagement"
  | "festival"
  | "mothers_day"
  | "fathers_day"
  | "graduation"
  | "baby_celebration"
  | "milestone"
  | "no_occasion";

export type GiftStyle =
  | "minimal"
  | "classic"
  | "modern"
  | "statement"
  | "traditional";

export interface GiftFinderInput {
  recipient: GiftRecipient;
  occasion: GiftOccasion;
  budgetMax: number;
  style?: GiftStyle;
}

export interface GiftCard {
  id: string;
  /** Unique redeemable code */
  code: string;
  /** Monetary value in INR */
  value: number;
  recipientName: string;
  recipientEmail: string;
  senderName: string;
  message?: string;
  redeemed: boolean;
  /** ISO date string; set when the gift card is used */
  redeemedAt?: string;
  /** ISO date string */
  expiresAt: string;
  createdAt: string;
}
