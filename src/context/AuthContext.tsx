import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  getSession,
  login as loginRequest,
  logout as logoutRequest,
} from "@/api/auth";
import type { SessionUser } from "@/types";

interface AuthState {
  user: SessionUser | null;
  /** True only during the first check on app start */
  loading: boolean;
  /** Log in and return the user (or null if the session could not be loaded). Throws on wrong credentials. */
  login: (email: string, password: string) => Promise<SessionUser | null>;
  /** Re-check the session (for example after verifying an OTP) */
  refresh: () => Promise<SessionUser | null>;
  /** Clear the local session (used by the 401 handler and after logout) */
  clear: () => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const u = await getSession();
    setUser(u);
    return u;
  }, []);

  useEffect(() => {
    let active = true;
    getSession().then((u) => {
      if (!active) return;
      setUser(u);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    await loginRequest(email, password); // sets the cookie
    const u = await getSession(); // login does not return the user, so ask the server who we are
    setUser(u);
    return u;
  }, []);

  const clear = useCallback(() => {
    setUser(null);
    queryClient.clear();
  }, [queryClient]);

  const logout = useCallback(async () => {
    try {
      await logoutRequest();
    } finally {
      clear();
    }
  }, [clear]);

  const value = useMemo(
    () => ({ user, loading, login, refresh, clear, logout }),
    [user, loading, login, refresh, clear, logout],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
