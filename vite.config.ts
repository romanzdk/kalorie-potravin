import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// Added at build only: the dev server needs inline scripts that this policy blocks.
const csp = (): Plugin => ({
  name: "csp",
  apply: "build",
  transformIndexHtml: () => [
    {
      tag: "meta",
      attrs: {
        "http-equiv": "Content-Security-Policy",
        content:
          "default-src 'self'; script-src 'self' https://gc.zgo.at; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://kaloriepotravin.goatcounter.com; font-src 'self' data:; connect-src 'self' https://kaloriepotravin.goatcounter.com; object-src 'none'; base-uri 'none'; form-action 'none'",
      },
      injectTo: "head-prepend",
    },
  ],
});

export default defineConfig({
  base: "/kalorie-potravin/",
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), csp()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
