import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],

  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/index.js"),

      formats: ["es", "cjs"],

      fileName: (format) =>
        format === "es" ? "index.js" : "index.cjs",

      cssFileName: "style",
    },

    rolldownOptions: {
      external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
      ],
    },
  },
});