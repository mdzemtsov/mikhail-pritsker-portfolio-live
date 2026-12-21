import { jsxLocPlugin } from "@builder.io/vite-plugin-jsx-loc";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "path";
import { defineConfig } from "vite";
import { vitePluginManusRuntime } from "vite-plugin-manus-runtime";

// The Manus runtime is only needed inside the Manus preview/editor. On Vercel it
// would inline ~360 KB of runtime code into index.html, so it is skipped there.
// Both plugins are editor-only; they are skipped on Vercel to keep the HTML small.
const plugins = [
  react(),
  tailwindcss(),
  ...(process.env.VERCEL ? [] : [jsxLocPlugin(), vitePluginManusRuntime()]),
];

export default defineConfig(({ isSsrBuild }) => ({
  plugins,
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  envDir: path.resolve(import.meta.dirname),
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    // Client build -> dist/public (served by Vercel). SSR build -> client/dist/server for prerendering.
    outDir: isSsrBuild
      ? path.resolve(import.meta.dirname, "client", "dist", "server")
      : path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    port: 3000,
    strictPort: false, // Will find next available port if 3000 is busy
    host: true,
    allowedHosts: [
      ".manuspre.computer",
      ".manus.computer",
      ".manus-asia.computer",
      ".manuscomputer.ai",
      ".manusvm.computer",
      "localhost",
      "127.0.0.1",
    ],
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
}));
