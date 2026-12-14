export type Role = "PATIENT" | "CLINIC_ADMIN" | "CLINIC_STAFF";

/** The logged-in user as returned by the session endpoint. Adjust to match your backend. */
export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  tenantId?: string | null;
  /** Only for clinic users */
  subscriptionStatus?: "ACTIVE" | "EXPIRED" | "PENDING" | string;
}
