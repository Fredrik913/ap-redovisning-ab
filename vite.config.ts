import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  ssgOptions: {
    // Varje sida blir en mapp med index.html (t.ex. /integritetspolicy/index.html),
    // så att adressen fungerar utan .html på vanliga webbhotell som one.com
    dirStyle: "nested",
  },
  define: {
    // Året då sidan byggdes. Används så att förrenderad HTML och React visar samma år vid hydrering
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
});
