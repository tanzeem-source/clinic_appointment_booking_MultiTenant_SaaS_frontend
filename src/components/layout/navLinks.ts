import type { Role } from "@/types";

export interface NavLinkItem {
  to: string;
  label: string;
}

/** Links shown in the main header, by who is looking. */
export function getNavLinks(role: Role | undefined): NavLinkItem[] {
  if (role === "CLINIC_ADMIN") {
    return [
      { to: "/clinic", label: "Dashboard" },
      { to: "/clinic/bookings", label: "Bookings" },
      { to: "/clinic/doctors", label: "Doctors" },
    ];
  }
  if (role === "CLINIC_STAFF") {
    return [{ to: "/clinic/bookings", label: "Bookings" }];
  }
  if (role === "PATIENT") {
    return [
      { to: "/search", label: "Find clinics" },
      { to: "/my/bookings", label: "My bookings" },
    ];
  }
  return [
    { to: "/search", label: "Find clinics" },
    { to: "/register?role=clinic", label: "For clinics" },
  ];
}
