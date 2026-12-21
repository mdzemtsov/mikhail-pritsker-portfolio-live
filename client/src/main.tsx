import "@fontsource-variable/fraunces";
import "@fontsource-variable/source-sans-3";
import "./index.css";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";

// Reveal animations apply only when JS runs (prerendered pages stay readable without it).
document.documentElement.classList.add("js");

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root");

// Prerendered pages hydrate; dev and SPA fallbacks mount fresh.
if (root.firstElementChild) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
