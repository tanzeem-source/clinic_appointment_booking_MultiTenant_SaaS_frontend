import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { USE_MOCKS } from "@/lib/config";

async function start() {
  // Optional: fake endpoints that are not built yet (VITE_USE_MOCKS=true)
  if (import.meta.env.DEV && USE_MOCKS) {
    const { worker } = await import("./mocks/browser");
    await worker.start();
  }

  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

start();
