import axios from "axios";

/**
 * Turn anything thrown by an API call into a message a person can read.
 * Looks for { message } or { error } in the backend response body.
 */
export function getErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string {
  if (axios.isAxiosError(error)) {
    if (!error.response)
      return "Cannot reach the server. Check your connection and try again.";
    const data = error.response.data as
      | { message?: unknown; error?: unknown }
      | undefined;
    if (typeof data?.message === "string" && data.message) return data.message;
    if (typeof data?.error === "string" && data.error) return data.error;
    if (error.response.status === 429)
      return "Too many attempts. Please wait a moment and try again.";
    if (error.response.status >= 500)
      return "The server had a problem. Please try again shortly.";
  }
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}

export function getStatus(error: unknown): number | undefined {
  return axios.isAxiosError(error) ? error.response?.status : undefined;
}
