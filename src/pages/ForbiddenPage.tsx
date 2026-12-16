import { Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { getHomePath } from "@/lib/routes";

/** Shown when a logged-in person opens a page their role is not allowed to use. */
export function ForbiddenPage() {
  const { user } = useAuth();
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-panel border border-line bg-white px-6 py-12 text-center">
      <ShieldAlert className="text-warn" size={36} aria-hidden="true" />
      <h1 className="text-2xl">You do not have access to this page</h1>
      <p className="text-muted">
        Your account type cannot open this page. If you think this is a mistake,
        contact your clinic administrator.
      </p>
      <Link
        to={user ? getHomePath(user) : "/"}
        className="tap mt-2 inline-flex items-center rounded-control bg-brand-600 px-4 font-semibold text-white hover:bg-brand-700"
      >
        Go to my home page
      </Link>
    </div>
  );
}
