import { StrictMode } from "react";
import { ViteReactSSG } from "vite-react-ssg";
import type { RouteRecord } from "vite-react-ssg";
import "@fontsource-variable/source-sans-3";
import "@fontsource-variable/lora";
import "./index.css";
import App from "./App";
import PrivacyPage from "./pages/PrivacyPage";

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

export const createRoot = ViteReactSSG({ routes });
