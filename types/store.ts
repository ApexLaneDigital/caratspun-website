// GoldenCraft - Store Types

export type StoreService =
  | "general"
  | "bridal"
  | "gift_consultation"
  | "repair"
  | "cleaning"
  | "valuation"
  | "exchange";

export interface StoreHours {
  open: string;
  close: string;
  /** If true the store is closed on this day */
  closed?: boolean;
}

export interface Store {
  id: string;
  slug: string;
  name: string;
  description?: string;
  address: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  phone: string;
  email?: string;
  /** Keys are lowercase day names: "monday" … "sunday" */
  hours: Record<string, StoreHours>;
  services: StoreService[];
  images: string[];
  featured: boolean;
  active: boolean;
  appointmentEnabled: boolean;
  createdAt: string;
  updatedAt: string;
}
