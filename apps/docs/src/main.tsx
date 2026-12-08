import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@next-design/tokens/tokens.css";
import "@next-design/react/style.css";
import "@next-design/patterns/style.css";
import "./styles.css";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
