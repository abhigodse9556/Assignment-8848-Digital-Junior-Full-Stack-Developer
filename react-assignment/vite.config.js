import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "https://assignment.8848digitalerp.com",
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path,
      },
    },
  },
});
