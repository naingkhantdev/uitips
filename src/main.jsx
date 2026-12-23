import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { IconProvider } from "@builderstack/react";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <IconProvider style="duotone" hover>
      <App />
    </IconProvider>
  </StrictMode>
);
