import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { copyFile } from "node:fs/promises";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "darxan-pages",
      closeBundle: async () => {
        await copyFile("dist/index-react.html", "dist/index.html");
      },
    },
  ],
  server: { host: "0.0.0.0" },
  build: {
    rollupOptions: {
      input: "index-react.html",
    },
  },
});
