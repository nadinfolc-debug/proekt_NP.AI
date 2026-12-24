import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles/tokens.css";
import "./styles/global.css";
import "./styles/desktop-fit.css";
import "./styles/desktop-snap.css";
import "./styles/mobile-header.css";
import "./styles/mobile-hero.css";

const root = document.getElementById("root");
if (!root) throw new Error("Не найден корневой элемент");
root.removeAttribute("data-prerender");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
import "./styles/mobile-layout.css";
