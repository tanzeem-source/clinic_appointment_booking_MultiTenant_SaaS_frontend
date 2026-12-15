import { useCallback, useEffect, useState } from "react";

/** Counts down in whole seconds. start(60) begins a 60-second countdown. */
export function useCountdown(initial = 0) {
  const [seconds, setSeconds] = useState(initial);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = window.setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [seconds]);

  const start = useCallback((from: number) => setSeconds(from), []);
  return { seconds, start };
}
