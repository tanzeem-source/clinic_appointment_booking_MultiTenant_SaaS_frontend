import { Component, type ErrorInfo, type ReactNode } from "react";
import { ErrorState } from "@/components/ui";

interface State {
  error: Error | null;
}

/** Last line of defence: a crash in any component shows this instead of a white screen. */
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Unhandled UI error", error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="mx-auto max-w-xl p-6">
          <ErrorState
            title="Something went wrong"
            message="The page hit an unexpected problem. Reloading usually fixes it."
            onRetry={() => window.location.reload()}
          />
        </div>
      );
    }
    return this.props.children;
  }
}
