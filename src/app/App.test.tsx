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

describe("Puffy two-screen interface", () => {
  beforeEach(() => {
    renderApp();
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("renders the new home screen with the five elements and solo mode", () => {
    expect(container.textContent).toContain("DUEL OF FIVE");
    expect(container.textContent).toContain("Lis ton adversaire.");
    expect(container.textContent).toContain("Choisis ton élément.");
    expect(container.textContent).toContain("Duel classique");
    expect(container.querySelectorAll(".showcase-character")).toHaveLength(5);
    expect(container.querySelector(".preview-chip")).not.toBeNull();
  });

  it("opens the arena without resolving or calculating a round", () => {
    clickButton("Jouer contre l’IA");

    expect(container.textContent).toContain("À toi de jouer !");
    expect(container.textContent).toContain("MANCHE 1");
    expect(container.textContent).toContain("Premier à 3 points");
    expect(container.querySelectorAll(".element-capsule")).toHaveLength(5);
    expect(container.querySelector(".primary-button")?.hasAttribute("disabled")).toBe(true);
    expect(container.textContent).toContain("En attente");
  });

  it("highlights a selected capsule, shows it in the human slot and enables validation", () => {
    clickButton("Jouer contre l’IA");
    clickButton("Ignis");

    const ignis = container.querySelector<HTMLButtonElement>(".element-capsule--ignis");
    const validation = container.querySelector<HTMLButtonElement>(
      ".duel-action-area .primary-button",
    );

    expect(ignis?.getAttribute("aria-pressed")).toBe("true");
    expect(ignis?.classList.contains("is-selected")).toBe(true);
    expect(container.querySelector(".player-slot--selected")).not.toBeNull();
    expect(container.querySelector(".player-slot")?.textContent).not.toContain("?");
    expect(container.querySelector(".slot-caption")?.textContent).toBe("Ignis");
    expect(validation?.disabled).toBe(false);
  });

  it("resolves a selected round, updates the score and starts the next round", () => {
    clickButton("Jouer contre l’IA");
    clickButton("Ignis");
    clickButton("VALIDER MON CHOIX");

    expect(container.querySelector(".ai-slot")?.textContent).not.toContain("?");
    expect(container.textContent).toMatch(/Égalité|Victoire du joueur|Victoire de l'adversaire/);
    expect(container.querySelector(".score-badge--human")?.textContent).toMatch(/^[0-3]$/);
    expect(container.querySelector(".score-badge--ai")?.textContent).toMatch(/^[0-3]$/);
    expect(container.querySelectorAll(".score-pips i.is-filled").length).toBeLessThanOrEqual(3);
    expect(container.querySelector(".element-capsule--ignis")?.hasAttribute("disabled")).toBe(true);

    clickButton("MANCHE SUIVANTE");
    expect(container.textContent).toContain("MANCHE 2");
    expect(container.textContent).toContain("Choisis ton élément, l’IA va choisir le sien.");
    expect(container.querySelector(".score-badge--human")?.textContent).not.toBe("");
    expect(container.querySelector(".ai-slot")?.textContent).toContain("?");
  });

  it("moves the active selection when another capsule is selected", () => {
    clickButton("Jouer contre l’IA");
    clickButton("Ignis");
    clickButton("Aqua");

    expect(container.querySelector(".element-capsule--ignis")?.getAttribute("aria-pressed")).toBe(
      "false",
    );
    expect(container.querySelector(".element-capsule--aqua")?.getAttribute("aria-pressed")).toBe(
      "true",
    );
    expect(container.querySelector(".slot-caption")?.textContent).toBe("Aqua");
  });

  it("returns home and clears the local selection", () => {
    clickButton("Jouer contre l’IA");
    clickButton("Fulgur");
    clickButton("Accueil");

    expect(container.querySelector(".home-frame")).not.toBeNull();
    clickButton("Jouer contre l’IA");
    expect(container.querySelector(".slot-caption")?.textContent).toBe("Choisis ton élément");
    expect(
      container.querySelector<HTMLButtonElement>(".duel-action-area .primary-button")?.disabled,
    ).toBe(true);
  });

  it("opens the game rules from the Preview button and can close them", () => {
    clickButton("PREVIEW");

    expect(container.querySelector('[role="dialog"]')).not.toBeNull();
    expect(container.textContent).toContain("Règles du jeu");
    expect(container.textContent).toContain("chacun en bat deux et perd contre deux autres");
    expect(container.textContent).toContain("aucun point n’est marqué");
    expect(container.textContent).toContain("Le premier joueur à atteindre 3 points");
    clickButton("Compris");
    expect(container.querySelector('[role="dialog"]')).toBeNull();
  });
});
