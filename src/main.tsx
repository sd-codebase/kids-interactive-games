import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { registerSW } from "virtual:pwa-register";
// Shared styles load first. Each game's own style.css loads after, so it can win.
import "./styles.css";
import { App } from "./app/App";

// The app saves its files for offline use.
// When a new version is online, reload once so the child gets it.
registerSW({
  immediate: true,
  onRegisteredSW(_url, reg) {
    if (!reg) return;
    // Tablets keep apps open for days. Check for a new version each time the app comes back to the front.
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") void reg.update().catch(() => undefined);
    });
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
