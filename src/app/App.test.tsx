import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean })
  .IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

function clickButton(name: string) {
  const button = Array.from(container.querySelectorAll("button")).find(
    (candidate) => candidate.textContent?.includes(name),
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

describe("solo AI game interface", () => {
  beforeEach(() => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    renderApp();
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    vi.restoreAllMocks();
  });

  it("starts a solo match against the AI from the home screen", () => {
    expect(container.textContent).toContain("SOLO · CONTRE IA");

    clickButton("Jouer contre l’IA");

    expect(container.textContent).toContain("Intelligence artificielle");
    expect(container.textContent).toContain("CHOISIS TON ÉLÉMENT");
    expect(container.querySelectorAll(".element-choice")).toHaveLength(5);
    expect(container.textContent).not.toContain("Passe l'appareil");
  });

  it("resolves and reveals the human and AI choices after confirmation", () => {
    clickButton("Jouer contre l’IA");

    const ignis = Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent?.includes("Ignis"),
    );

    if (!ignis) {
      throw new Error("Ignis choice was not found.");
    }

    act(() => ignis.click());
    clickButton("Confirmer mon choix");

    expect(container.textContent).toContain("Ignis");
    expect(container.textContent).toContain("Égalité — aucun point.");
    expect(container.textContent).toContain("TOI");
    expect(container.textContent).toContain("IA");
    expect(container.textContent).toContain("0");
  });

  it("updates the score and advances to the next round", () => {
    vi.mocked(Math.random).mockReturnValue(0.2);
    clickButton("Jouer contre l’IA");

    const ignis = Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent?.includes("Ignis"),
    );

    if (!ignis) {
      throw new Error("Ignis choice was not found.");
    }

    act(() => ignis.click());
    clickButton("Confirmer mon choix");

    expect(container.textContent).toContain("Tu remportes la manche.");
    expect(container.textContent).toContain("1");

    clickButton("Manche suivante");

    expect(container.textContent).toContain("MANCHE 2");
    expect(container.querySelectorAll(".element-choice")).toHaveLength(5);
  });
  it("finishes a best-of-five-point match and allows a replay", () => {
    vi.mocked(Math.random).mockReturnValue(0.2);
    clickButton("Jouer contre l’IA");

    for (let round = 0; round < 3; round += 1) {
      const ignis = Array.from(container.querySelectorAll("button")).find(
        (button) => button.textContent?.includes("Ignis"),
      );

      if (!ignis) {
        throw new Error("Ignis choice was not found.");
      }

      act(() => ignis.click());
      clickButton("Confirmer mon choix");

      if (round < 2) {
        clickButton("Manche suivante");
      }
    }

    expect(container.textContent).toContain("Tu remportes le duel.");
    expect(container.textContent).toContain("Rejouer");

    clickButton("Rejouer");

    expect(container.textContent).toContain("MANCHE 1");
    expect(container.textContent).toContain("CHOISIS TON ÉLÉMENT");
    expect(container.querySelectorAll(".element-choice")).toHaveLength(5);
  });

});
