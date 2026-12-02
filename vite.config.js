import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { copyFile } from "node:fs/promises";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "root-index",
      closeBundle: async () => {
        await copyFile("dist/app.html", "dist/index.html");
      },
    },
  ],
  publicDir: "public",
  server: { host: "0.0.0.0" },
  build: {
    rollupOptions: {
      input: "app.html",
    },
  },
});
