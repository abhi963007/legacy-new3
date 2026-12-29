import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync } from "node:fs";

// The Ananda Homes logo replaces the hero's "by Ananda Homes" text once this file is added.
const hasAnandaLogo = existsSync(new URL("./public/brand/ananda-homes-logo.png", import.meta.url));

export default defineConfig({
  plugins: [react()],
  define: { __ANANDA_LOGO__: JSON.stringify(hasAnandaLogo) },
  server: { port: 3005 },
  preview: { port: 3005 },
  build: {
    rollupOptions: {
      output: {
        // keep the big libraries in their own long-cached chunks
        manualChunks: {
          react: ["react", "react-dom", "react-router-dom"],
          motion: ["motion/react"],
          vendor: ["lenis", "lenis/react", "embla-carousel-react", "clsx", "tailwind-merge"],
        },
      },
    },
  },
});
