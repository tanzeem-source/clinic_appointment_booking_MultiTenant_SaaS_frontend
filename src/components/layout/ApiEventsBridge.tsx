import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { onApiEvent } from "@/lib/apiEvents";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui";

const AUTH_PATHS = [
  "/login",
  "/register",
  "/verify-otp",
  "/forgot-password",
  "/reset-password",
];

/**
 * Turns global API events (401, 402, 429, network and server errors) into
 * navigation and toasts. Renders nothing.
 */
export function ApiEventsBridge() {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const { user, clear } = useAuth();

  useEffect(() => {
    return onApiEvent((event) => {
      switch (event) {
        case "unauthorized": {
          // Only act if we thought someone was logged in (their session ended or was revoked)
          if (!user) return;
          clear();
          toast.error("Your session has ended. Please log in again.");
          if (!AUTH_PATHS.includes(location.pathname)) {
            navigate(
              `/login?returnTo=${encodeURIComponent(location.pathname + location.search)}`,
            );
          }
          break;
        }
        case "payment-required":
          if (user?.role === "CLINIC_ADMIN") {
            toast.error(
              "Your clinic subscription is not active. Renew it to continue.",
            );
            if (location.pathname !== "/clinic/subscribe")
              navigate("/clinic/subscribe");
          } else {
            // Staff cannot pay: tell them who can
            toast.error(
              "Your clinic's subscription is not active. Please ask your clinic admin to renew it.",
            );
          }
          break;
        case "rate-limited":
          toast.error("Too many attempts. Please wait a moment and try again.");
          break;
        case "network-error":
          toast.error("Cannot reach the server. Check your connection.");
          break;
        case "server-error":
          toast.error("The server had a problem. Please try again shortly.");
          break;
      }
    });
  }, [user, clear, toast, navigate, location.pathname, location.search]);

  return null;
}
