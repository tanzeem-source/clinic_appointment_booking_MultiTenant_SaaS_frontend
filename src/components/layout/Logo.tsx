import { Link } from "react-router-dom";
import { APP_NAME } from "@/lib/config";

export function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2 rounded-control font-bold text-brand-900"
      aria-label={`${APP_NAME} home`}
    >
      <span
        className="grid size-8 place-items-center rounded-lg bg-brand-600"
        aria-hidden="true"
      >
        <svg viewBox="0 0 32 32" className="size-5">
          <path d="M13 7h6v6h6v6h-6v6h-6v-6H7v-6h6z" fill="#fff" />
        </svg>
      </span>
      <span className="text-lg tracking-tight">{APP_NAME}</span>
    </Link>
  );
}
