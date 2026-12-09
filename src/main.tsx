import { StrictMode } from "react";
import { ViteReactSSG } from "vite-react-ssg";
import type { RouteRecord } from "vite-react-ssg";
// Typsnitten byggs in och serveras från egen domän (inga anrop till Google Fonts). Måste ligga före index.css
import "@fontsource-variable/source-sans-3";
import "@fontsource-variable/lora";
import "./index.css";
import App from "./App";
import PrivacyPage from "./pages/PrivacyPage";

// Sidorna på sajten. Varje sida förrenderas till en egen HTML-fil vid build
const routes: RouteRecord[] = [
  {
    path: "/",
    element: (
      <StrictMode>
        <App />
      </StrictMode>
    ),
    entry: "src/App.tsx",
  },
  {
    path: "/integritetspolicy",
    element: (
      <StrictMode>
        <PrivacyPage />
      </StrictMode>
    ),
    entry: "src/pages/PrivacyPage.tsx",
  },
];

// Förrenderar sidorna till färdig HTML vid build, och tar över i webbläsaren efteråt
export const createRoot = ViteReactSSG({ routes });
