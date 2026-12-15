import type { SessionUser } from "@/types";

/** Where each kind of user lands after logging in. */
export function getHomePath(user: SessionUser): string {
  switch (user.role) {
    case "CLINIC_ADMIN":
      return "/clinic";
    case "CLINIC_STAFF":
      return "/clinic/bookings";
    default:
      return "/search";
  }
}

/** Right after verifying an email: a new clinic still has to pay its subscription before using the platform. */
export function getPostVerifyPath(user: SessionUser): string {
  return user.role === "CLINIC_ADMIN" ? "/clinic/subscribe" : getHomePath(user);
}

/** Only allow in-app paths in ?returnTo= so nobody can bounce a user to another site. */
export function safeReturnTo(value: string | null): string | null {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return null;
  return value;
}
