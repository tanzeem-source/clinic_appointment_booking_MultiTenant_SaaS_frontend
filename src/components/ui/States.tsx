import type { ReactNode } from "react";
import { AlertTriangle, Inbox } from "lucide-react";
import { Button } from "./Button";

/** Shown when a list or page has nothing to show. Tell the person what to do next. */
export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-panel border border-dashed border-line bg-white px-6 py-12 text-center">
      <Inbox className="text-muted" size={32} aria-hidden="true" />
      <h3 className="text-lg">{title}</h3>
      {description && <p className="max-w-md text-muted">{description}</p>}
      {action}
    </div>
  );
}

/** Shown when a request failed. Says what happened and offers a retry. */
export function ErrorState({
  title = "Could not load this page",
  message,
  onRetry,
}: {
  title?: string;
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-3 rounded-panel border border-danger/20 bg-danger-bg px-6 py-12 text-center"
    >
      <AlertTriangle className="text-danger" size={32} aria-hidden="true" />
      <h3 className="text-lg">{title}</h3>
      {message && <p className="max-w-md text-ink/80">{message}</p>}
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
