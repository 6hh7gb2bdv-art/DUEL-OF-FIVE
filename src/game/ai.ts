import { ELEMENTS, type ElementId } from "./elements";

/**
 * Returns one uniformly selected element for the solo opponent.
 * The random source is injectable so selection can be tested deterministically.
 */
export function chooseAiElement(random: () => number = Math.random): ElementId {
  const value = random();

  if (!Number.isFinite(value) || value < 0 || value >= 1) {
    throw new Error("The random source must return a number in [0, 1).");
  }

  return ELEMENTS[Math.floor(value * ELEMENTS.length)].id;
}
