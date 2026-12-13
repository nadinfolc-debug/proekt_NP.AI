import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { Shell } from "./App";

/** Public copy only. No effects, API calls, client records or credentials are rendered. */
export function render() {
  return renderToString(<MemoryRouter><Shell /></MemoryRouter>)
    .replace(/<form(?=\s|>)/g, '<form inert=""');
}
