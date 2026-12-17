import { z } from "zod";

/**
 * Shared lead schema — used by the client form for validation and by the
 * API route to validate the incoming payload. Keep this the single source
 * of truth for the lead shape.
 */

export const PHONE_COUNTRY_CODES = ["+91", "+971", "+1", "+44"] as const;

export const OUTLET_BUCKETS = ["1", "2 to 5", "6 to 10", "More than 10"] as const;

export const RESTAURANT_ROLES = [
  "Restaurant owner",
  "Outlet manager",
  "Operations head",
  "Chef / kitchen head",
  "Accountant",
  "Others",
] as const;

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Enter a valid email").max(200),
  phoneCountryCode: z.enum(PHONE_COUNTRY_CODES).default("+91"),
  phone: z
    .string()
    .trim()
    .min(6, "Enter a valid phone number")
    .max(20)
    .regex(/^[0-9 ()-]+$/, "Digits only"),
  city: z.string().trim().min(2, "Enter your city").max(80),
  pincode: z
    .string()
    .trim()
    .min(4, "Enter a valid pincode")
    .max(10)
    .regex(/^[0-9A-Za-z -]+$/, "Enter a valid pincode"),
  restaurantName: z.string().trim().min(2, "Enter your restaurant name").max(160),
  outlets: z.enum(OUTLET_BUCKETS).default("1"),
  role: z.enum(RESTAURANT_ROLES, {
    errorMap: () => ({ message: "Please choose your role" }),
  }),
  // Honeypot: must stay empty. Bots fill it; humans never see it.
  company_website: z.string().max(0).optional().default(""),
});

export type LeadInput = z.infer<typeof leadSchema>;

/** A lead after server-side enrichment (what sinks receive). */
export interface Lead extends Omit<LeadInput, "company_website"> {
  id: string;
  submittedAt: string; // ISO timestamp
  source: string; // e.g. "website:home-demo-form"
  ip?: string;
  userAgent?: string;
}
