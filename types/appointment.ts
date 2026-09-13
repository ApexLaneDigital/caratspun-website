// GoldenCraft - Appointment Types

import { z } from "zod";

export type AppointmentService =
  | "general"
  | "bridal"
  | "gift"
  | "consultation"
  | "repair"
  | "exchange";

export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled";

export interface Appointment {
  id: string;
  storeId: string;
  storeName: string;

  // Contact details
  name: string;
  email: string;
  phone: string;

  service: AppointmentService;
  /** ISO date string, e.g. "2026-09-15" */
  date: string;
  /** Time string, e.g. "11:00 AM" */
  time: string;
  notes?: string;

  status: AppointmentStatus;
  /** Linked GCUser uid if the customer is registered */
  userId?: string;
  confirmationSent: boolean;

  createdAt: string;
  updatedAt: string;
}

// ─── Zod Validation Schema ────────────────────

export const AppointmentSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  phone: z
    .string()
    .min(10, { message: "Phone number must be at least 10 digits" })
    .max(15, { message: "Phone number must be at most 15 digits" }),
  storeId: z.string().min(1, { message: "Please select a store" }),
  date: z.string().min(1, { message: "Please select a date" }),
  time: z.string().min(1, { message: "Please select a time" }),
  service: z.enum([
    "general",
    "bridal",
    "gift",
    "consultation",
    "repair",
    "exchange",
  ], { required_error: "Please select a service" }),
  notes: z
    .string()
    .max(500, { message: "Notes must be 500 characters or fewer" })
    .optional(),
});

export type AppointmentFormData = z.infer<typeof AppointmentSchema>;
