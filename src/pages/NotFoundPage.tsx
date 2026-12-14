import { Link } from "react-router-dom";
import { EmptyState } from "@/components/ui";

export function NotFoundPage() {
  return (
    <EmptyState
      title="Page not found"
      description="The page you are looking for does not exist or has moved."
      action={
        <Link
          to="/"
          className="tap inline-flex items-center rounded-control bg-brand-600 px-4 font-semibold text-white hover:bg-brand-700"
        >
          Go to home
        </Link>
      }
    />
  );
}
