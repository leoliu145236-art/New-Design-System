import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ["@next-design/tokens", "@next-design/react", "@next-design/patterns"],
  },
});
