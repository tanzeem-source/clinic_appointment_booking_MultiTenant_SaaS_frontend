import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ApiEventsBridge } from "./ApiEventsBridge";
import { ScrollToTop } from "./ScrollToTop";

/** Header + page + footer. Every route renders inside this. */
export function AppLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-control focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <ApiEventsBridge />
      <ScrollToTop />
      <Header />
      <main
        id="main"
        className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:py-8"
      >
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
