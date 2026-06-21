import { z } from "zod";

export const passengerSchema = z.object({
  first_name: z.string().min(1, "First name is required").max(50),
  last_name: z.string().min(1, "Last name is required").max(50),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  passport_number: z.string().min(1, "Passport number is required").max(20),
  date_of_birth: z.string().min(1, "Date of birth is required"),
  nationality: z.string().min(1, "Nationality is required"),
});

export const paymentSchema = z.object({
  card_number: z
    .string()
    .min(16, "Valid card number is required")
    .max(19)
    .regex(/^[\d\s]+$/, "Invalid card number"),
  expiry_date: z
    .string()
    .min(5, "Valid expiry date is required")
    .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Format: MM/YY"),
  cvv: z.string().min(3, "Valid CVV is required").max(4).regex(/^\d+$/, "Invalid CVV"),
  cardholder_name: z.string().min(1, "Cardholder name is required"),
});

export const loginSchema = z.object({
  email: z.string().email("Valid email is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Valid email is required"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const searchSchema = z.object({
  origin: z.string().min(1, "Origin is required"),
  destination: z.string().min(1, "Destination is required"),
  departure_date: z.string().min(1, "Departure date is required"),
  return_date: z.string().optional(),
  passengers: z.number().min(1).max(9),
  cabin_class: z.enum(["economy", "premium_economy", "business", "first"]),
});

export const travelerSchema = z.object({
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  date_of_birth: z.string().min(1, "Date of birth is required"),
  passport_number: z.string().optional(),
  nationality: z.string().optional(),
  gender: z.enum(["male", "female", "other"]).optional(),
});

export type PassengerFormData = z.infer<typeof passengerSchema>;
export type PaymentFormData = z.infer<typeof paymentSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type SearchFormData = z.infer<typeof searchSchema>;
export type TravelerFormData = z.infer<typeof travelerSchema>;
