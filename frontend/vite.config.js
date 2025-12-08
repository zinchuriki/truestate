import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command }) => ({
  plugins: [react()],


  base: "/truestate/",

  
  server: command === "serve" ? {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  } : undefined,


  build: {
    outDir: "dist",
    assetsDir: "assets",
  }
}));
