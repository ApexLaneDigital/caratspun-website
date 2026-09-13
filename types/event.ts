// GoldenCraft - Event Types

export type EventStatus = "upcoming" | "live" | "completed" | "cancelled";

export interface Event {
  id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription?: string;
  /** Physical location name or address */
  location?: string;
  /** Store where the event is held, if applicable */
  storeId?: string;
  /** ISO date-time string */
  startDate: string;
  /** ISO date-time string; absent for single-day events */
  endDate?: string;
  heroImage: string;
  images?: string[];
  registrationRequired: boolean;
  capacity?: number;
  registeredCount?: number;
  status: EventStatus;
  tags?: string[];
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}
