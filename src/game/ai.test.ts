import { describe, expect, it } from "vitest";
import { chooseAiElement } from "./ai";

describe("solo AI selection", () => {
  it.each([
    [0, "ignis"],
    [0.2, "aqua"],
    [0.4, "terra"],
    [0.6, "fulgur"],
    [0.8, "sylva"],
    [0.999, "sylva"],
  ] as const)("maps random value %s to %s", (value, expected) => {
    expect(chooseAiElement(() => value)).toBe(expected);
  });

  it.each([-0.01, 1, Number.NaN, Number.POSITIVE_INFINITY])(
    "rejects invalid random value %s",
    (value) => {
      expect(() => chooseAiElement(() => value)).toThrow();
    },
  );
});
