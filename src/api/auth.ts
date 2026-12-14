import { api } from "./client";
import type { SessionUser } from "@/types";

/*
 * IMPORTANT: confirm these paths against your Postman collection.
 * Every auth call lives in this one file, so fixing a path is a one-line change.
 */

/** Who is logged in right now? Returns null when nobody is. */
export async function getSession(): Promise<SessionUser | null> {
  try {
    const { data } = await api.get("/auth/me", { silent: true });
    return (data?.user ?? data) as SessionUser;
  } catch {
    // 401 = logged out. 404 = the backend does not have this endpoint yet.
    return null;
  }
}

export async function logout(): Promise<void> {
  await api.post("/auth/logout");
}
