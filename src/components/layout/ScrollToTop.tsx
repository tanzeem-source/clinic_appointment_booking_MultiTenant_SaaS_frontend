import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Scroll to the top on every page change (but not for #hash links). */
export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
