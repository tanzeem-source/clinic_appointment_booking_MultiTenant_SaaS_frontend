import { api } from "./client";
import type { AuthResult, SessionUser } from "@/types";

/** Every auth URL in one place. Mounted at /api/auth on the server. */
const PATHS = {
  me: "/auth/me",
  login: "/auth/login",
  logout: "/auth/logout",
  logoutAll: "/auth/logout-all",
  registerPatient: "/auth/register-patient",
  registerClinic: "/auth/register-clinic",
  verifyOtp: "/auth/verify-otp",
  resendOtp: "/auth/resend-otp",
  forgotPassword: "/auth/forgot-password",
  resetPassword: "/auth/reset-password",
};

/*
 * silent: true on these calls turns off the global 401/429/5xx handlers.
 * The auth pages show their own messages, and a wrong password (401) must not
 * be mistaken for "your session expired".
 */

/** Who is logged in right now? Returns null when nobody is. */
export async function getSession(): Promise<SessionUser | null> {
  try {
    const { data } = await api.get<{ user: SessionUser }>(PATHS.me, {
      silent: true,
    });
    return data.user ?? null;
  } catch {
    // 401 = no cookie, expired cookie or session ended
    return null;
  }
}

export interface PatientRegisterInput {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

export async function registerPatient(
  input: PatientRegisterInput,
): Promise<void> {
  await api.post(PATHS.registerPatient, input, { silent: true });
}

export interface ClinicRegisterInput {
  clinicName: string;
  city: string;
  address: string;
  contactInfo: string;
  adminName: string;
  email: string;
  password: string;
}

export async function registerClinic(
  input: ClinicRegisterInput,
): Promise<void> {
  await api.post(PATHS.registerClinic, input, { silent: true });
}

/** Verifies the email. On success the server also logs the person in (sets the cookie). */
export async function verifyOtp(
  email: string,
  otp: string,
): Promise<AuthResult> {
  const { data } = await api.post<AuthResult>(
    PATHS.verifyOtp,
    { email, otp },
    { silent: true },
  );
  return data;
}

export async function resendOtp(email: string): Promise<void> {
  await api.post(PATHS.resendOtp, { email }, { silent: true });
}

/** Logs in (the server sets the cookie). It does not return the user; call getSession() after. */
export async function login(
  email: string,
  password: string,
): Promise<AuthResult> {
  const { data } = await api.post<AuthResult>(
    PATHS.login,
    { email, password },
    { silent: true },
  );
  return data;
}

/** Ends the session on this device. */
export async function logout(): Promise<void> {
  await api.post(PATHS.logout, undefined, { silent: true });
}

/** Ends every session on every device (used on the profile page, Day 8). */
export async function logoutAll(): Promise<void> {
  await api.post(PATHS.logoutAll);
}

/** Always answers 200 with the same message, whether or not the email has an account. */
export async function forgotPassword(email: string): Promise<string> {
  const { data } = await api.post<{ message: string }>(
    PATHS.forgotPassword,
    { email },
    { silent: true },
  );
  return data.message;
}

export interface ResetPasswordInput {
  email: string;
  otp: string;
  newPassword: string;
}

/** Sets a new password. This ends every session on every device and does NOT log the person in. */
export async function resetPassword(
  input: ResetPasswordInput,
): Promise<string> {
  const { data } = await api.post<{ message: string }>(
    PATHS.resetPassword,
    input,
    { silent: true },
  );
  return data.message;
}
