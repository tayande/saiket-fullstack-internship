import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    // While developing (npm run dev), send every /api request to the Express
    // back end on port 3000, so the React app can call "/api/users" directly.
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
});
