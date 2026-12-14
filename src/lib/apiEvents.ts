/**
 * Tiny event bus so the Axios interceptor (plain code, no React) can tell the
 * React app that something global happened. <ApiEventsBridge /> listens.
 */
export type ApiEvent =
  | "unauthorized"
  | "payment-required"
  | "rate-limited"
  | "network-error"
  | "server-error";

type Listener = (event: ApiEvent) => void;
const listeners = new Set<Listener>();

export function onApiEvent(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function emitApiEvent(event: ApiEvent) {
  listeners.forEach((l) => l(event));
}
