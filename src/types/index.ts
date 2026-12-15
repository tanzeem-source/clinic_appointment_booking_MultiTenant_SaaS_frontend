export type Role = "PATIENT" | "CLINIC_ADMIN" | "CLINIC_STAFF";

/** What the person picks on the register page. */
export type AccountType = "patient" | "clinic";

/** The logged-in user, as returned by GET /api/auth/me. */
export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  tenantId?: string | null;
}

/** What login and verify-otp return (the server also sets the auth cookie). */
export interface AuthResult {
  message: string;
  role: Role;
  tenantId: string | null;
}
