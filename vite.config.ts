import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [reactRouter(), tailwindcss()],

  resolve: {
    alias: {
      "~": path.resolve(__dirname, "app"),

      // Fuerza a usar el bundle correcto durante build
      "react-router/dist/development": "react-router/dist/production",
    },
  },

  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-router",
      "react-router/dom",
      "axios",
    ],
    force: true,
  },
});
