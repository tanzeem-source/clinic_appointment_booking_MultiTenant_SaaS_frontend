import { z } from "zod";

/*
 * These rules copy the backend's Zod schemas (auth.schemas.ts) so a form
 * rejects exactly what the server would reject.
 */

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Enter your email")
  .pipe(z.email("Enter a valid email address"));
const email = emailSchema;

export const password = z
  .string()
  .min(8, "Use at least 8 characters")
  .regex(/[A-Z]/, "Include at least one uppercase letter")
  .regex(/[0-9]/, "Include at least one number");

const PHONE_PATTERN = /^[0-9+\-\s()]{7,20}$/;
const phoneError = "Enter a valid phone number";

const requiredPhone = z.string().trim().regex(PHONE_PATTERN, phoneError);
const optionalPhone = z
  .string()
  .trim()
  .refine((v) => v === "" || PHONE_PATTERN.test(v), phoneError);

export const patientRegisterSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email,
  password,
  phone: optionalPhone,
});
export type PatientRegisterForm = z.infer<typeof patientRegisterSchema>;

export const clinicRegisterSchema = z.object({
  clinicName: z.string().trim().min(2, "Enter the clinic name"),
  city: z.string().trim().min(2, "Enter the city"),
  address: z.string().trim().min(5, "Enter the full address"),
  contactInfo: requiredPhone,
  adminName: z.string().trim().min(2, "Enter your name"),
  email,
  password,
});
export type ClinicRegisterForm = z.infer<typeof clinicRegisterSchema>;

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password"),
});
export type LoginForm = z.infer<typeof loginSchema>;

export const forgotPasswordSchema = z.object({ email });
export type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z.object({
  email,
  otp: z.string().regex(/^\d{6}$/, "Enter the 6-digit code"),
  newPassword: password,
});
export type ResetPasswordForm = z.infer<typeof resetPasswordSchema>;
