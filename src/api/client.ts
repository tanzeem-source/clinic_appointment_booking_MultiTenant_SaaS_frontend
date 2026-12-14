import axios from "axios";
import { API_URL } from "@/lib/config";
import { emitApiEvent } from "@/lib/apiEvents";

/**
 * The only Axios instance in the app. Components never import axios directly:
 * they call functions from the other files in /api.
 */
export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // send the httpOnly auth cookie
  timeout: 20000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!axios.isAxiosError(error)) return Promise.reject(error);

    // Calls that opt out (for example the "who am I" check on app start)
    const silent = (error.config as { silent?: boolean } | undefined)?.silent;
    if (!silent) {
      const status = error.response?.status;
      if (!error.response) emitApiEvent("network-error");
      else if (status === 401) emitApiEvent("unauthorized");
      else if (status === 402) emitApiEvent("payment-required");
      else if (status === 429) emitApiEvent("rate-limited");
      else if (status && status >= 500) emitApiEvent("server-error");
    }
    return Promise.reject(error);
  },
);

declare module "axios" {
  interface AxiosRequestConfig {
    /** When true, the global 401/402/429/5xx handlers are skipped for this call. */
    silent?: boolean;
  }
}
