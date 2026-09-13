// GoldenCraft - User Types

export type UserRole =
  | "customer"
  | "staff"
  | "store_manager"
  | "content_editor"
  | "admin"
  | "super_admin";

export interface Address {
  id: string;
  /** Human-readable label, e.g. "Home", "Office" */
  label?: string;
  firstName: string;
  lastName: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

export interface UserPreferences {
  favouriteCategories?: string[];
  favouriteMaterials?: string[];
  priceMin?: number;
  priceMax?: number;
  occasions?: string[];
}

export interface GCUser {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  phone?: string;
  role: UserRole;
  addresses: Address[];
  preferences?: UserPreferences;
  /** Product IDs saved to wishlist */
  wishlistIds: string[];
  /** Product IDs recently viewed, ordered newest first */
  recentlyViewed: string[];
  loyaltyPoints?: number;
  createdAt: string;
  updatedAt: string;
}
