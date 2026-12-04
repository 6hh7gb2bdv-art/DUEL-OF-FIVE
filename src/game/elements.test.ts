import { describe, expect, it } from "vitest";
import { ELEMENTS } from "./elements";

describe("element catalogue", () => {
  it("contains five unique elements", () => {
    expect(ELEMENTS).toHaveLength(5);
    expect(new Set(ELEMENTS.map((element) => element.id)).size).toBe(5);
  });

  it("defines a name, label, color and asset for every element", () => {
    for (const element of ELEMENTS) {
      expect(element.name.length).toBeGreaterThan(0);
      expect(element.label.length).toBeGreaterThan(0);
      expect(element.color).toMatch(/^#[0-9a-f]{6}$/i);
      expect(element.asset).toMatch(/^\/assets\/elements\/(ignis|aqua|terra|fulgur|sylva)\.webp$/);
    }
  });
});
