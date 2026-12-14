import { Link } from "react-router-dom";
import { APP_NAME } from "@/lib/config";

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {YEAR} {APP_NAME}
        </p>
        <nav aria-label="Footer" className="flex gap-4">
          <Link to="/search" className="hover:text-ink">
            Find clinics
          </Link>
          <Link to="/register?role=clinic" className="hover:text-ink">
            Register your clinic
          </Link>
        </nav>
      </div>
    </footer>
  );
}
