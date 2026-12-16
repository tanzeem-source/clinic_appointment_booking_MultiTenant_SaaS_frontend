import { Link, useRouteError } from "react-router-dom";
import { ErrorState } from "@/components/ui";

/** Shown inside the normal layout when a page crashes, so the header stays usable. */
export function RouteErrorPage() {
  const error = useRouteError();
  console.error("Route error", error);
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <ErrorState
        title="This page ran into a problem"
        message="Something went wrong while showing this page. Reloading usually fixes it."
        onRetry={() => window.location.reload()}
      />
      <p className="text-center">
        <Link to="/" className="font-semibold text-brand-700 hover:underline">
          Go to the home page
        </Link>
      </p>
    </div>
  );
}
