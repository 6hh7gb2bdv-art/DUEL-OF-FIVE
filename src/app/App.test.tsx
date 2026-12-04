import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import App from "./App";

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT =
  true;

let container: HTMLDivElement;
let root: Root;

function clickButton(name: string) {
  const button = Array.from(container.querySelectorAll("button")).find((candidate) =>
    candidate.textContent?.includes(name),
  );

  if (!button) {
    throw new Error(`Button containing "${name}" was not found.`);
  }

  act(() => button.click());
}

function renderApp() {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => root.render(<App />));
}

describe("puffy home and duel interface", () => {
  beforeEach(renderApp);

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("renders the home screen and opens the duel arena", () => {
    expect(container.textContent).toContain("DUEL OF FIVE");
    expect(container.textContent).toContain("Lis ton adversaire.");
    expect(container.querySelectorAll(".showcase-item")).toHaveLength(5);

    clickButton("Jouer contre l’IA");

    expect(container.textContent).toContain("À toi de jouer !");
    expect(container.querySelectorAll(".element-capsule")).toHaveLength(5);
    expect(container.querySelector(".primary-button")?.hasAttribute("disabled")).toBe(true);
  });

  it("selects an element, highlights its capsule and reveals it in the player slot", () => {
    clickButton("Jouer contre l’IA");
    clickButton("Ignis");

    const ignis = container.querySelector(".capsule-ignis");
    expect(ignis?.getAttribute("aria-pressed")).toBe("true");
    expect(ignis?.classList.contains("is-selected")).toBe(true);
    expect(container.querySelector(".player-slot")?.textContent).toContain("Ignis");
    expect(container.querySelector(".primary-button")?.hasAttribute("disabled")).toBe(false);
  });

  it("changes the selection without resolving a round and returns home cleanly", () => {
    clickButton("Jouer contre l’IA");
    clickButton("Aqua");
    clickButton("Terra");

    expect(container.querySelector(".capsule-aqua")?.getAttribute("aria-pressed")).toBe("false");
    expect(container.querySelector(".capsule-terra")?.getAttribute("aria-pressed")).toBe("true");
    expect(container.querySelector(".player-slot")?.textContent).toContain("Terra");
    expect(container.textContent).not.toContain("Manche terminée");

    clickButton("Accueil");
    expect(container.textContent).toContain("MODE DE JEU");
    expect(container.querySelector(".element-capsule")).toBeNull();
  });
});
