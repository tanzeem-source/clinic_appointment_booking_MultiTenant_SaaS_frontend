export const APP_NAME = "Clinic Booking";
export const API_URL: string = import.meta.env.VITE_API_URL || "/api";
export const USE_MOCKS: boolean = import.meta.env.VITE_USE_MOCKS === "true";

/**
 * How long the "send a new code" button stays disabled after a code is requested.
 * Keep this equal to OTP_RESEND_COOLDOWN_SECONDS in the backend .env: the server
 * silently ignores a forgot-password request made inside its cooldown.
 */
export const OTP_RESEND_COOLDOWN_SECONDS = 60;
