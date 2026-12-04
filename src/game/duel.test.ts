import { describe, expect, it } from "vitest";
import { ELEMENTS, type ElementId } from "./elements";
import {
  MATCHUP_MATRIX,
  createMatchState,
  getOutcomeLabel,
  isElementId,
  resolveMatchRound,
  resolveRound,
  startNextRound,
} from "./duel";

const elementIds = ELEMENTS.map((element) => element.id);

describe("five-element matchup matrix", () => {
  it("recognizes only the five declared element IDs", () => {
    for (const element of elementIds) {
      expect(isElementId(element)).toBe(true);
    }

    expect(isElementId("unknown")).toBe(false);
    expect(isElementId(null)).toBe(false);
  });

  it("rejects invalid IDs at runtime", () => {
    expect(() => resolveRound("unknown" as unknown as ElementId, "ignis")).toThrow();
  });

  it("defines exactly 25 ordered matchups", () => {
    const allMatchups = elementIds.flatMap((player1) =>
      elementIds.map((player2) => MATCHUP_MATRIX[player1][player2]),
    );

    expect(allMatchups).toHaveLength(25);
  });

  it.each(
    elementIds.flatMap((player1Choice) =>
      elementIds.map((player2Choice) => [player1Choice, player2Choice] as const),
    ),
  )("%s versus %s resolves according to the matrix", (player1Choice, player2Choice) => {
    expect(resolveRound(player1Choice, player2Choice)).toBe(
      MATCHUP_MATRIX[player1Choice][player2Choice],
    );
  });

  it("makes every element win twice, lose twice and draw once", () => {
    for (const element of elementIds) {
      const row = Object.values(MATCHUP_MATRIX[element]);

      expect(row.filter((outcome) => outcome === "player1")).toHaveLength(2);
      expect(row.filter((outcome) => outcome === "player2")).toHaveLength(2);
      expect(row.filter((outcome) => outcome === "draw")).toHaveLength(1);
    }
  });

  it("is reciprocal for every pair of different elements", () => {
    for (const player1Choice of elementIds) {
      for (const player2Choice of elementIds) {
        if (player1Choice === player2Choice) {
          expect(MATCHUP_MATRIX[player1Choice][player2Choice]).toBe("draw");
          continue;
        }

        const forward = MATCHUP_MATRIX[player1Choice][player2Choice];
        const reverse = MATCHUP_MATRIX[player2Choice][player1Choice];

        expect(forward).not.toBe("draw");
        expect(reverse).not.toBe("draw");
        expect(forward).not.toBe(reverse);
      }
    }
  });

  it("has 10 wins for each side and 5 draws across all ordered pairs", () => {
    const outcomes = elementIds.flatMap((player1Choice) =>
      elementIds.map((player2Choice) => resolveRound(player1Choice, player2Choice)),
    );

    expect(outcomes.filter((outcome) => outcome === "player1")).toHaveLength(10);
    expect(outcomes.filter((outcome) => outcome === "player2")).toHaveLength(10);
    expect(outcomes.filter((outcome) => outcome === "draw")).toHaveLength(5);
  });
});

describe("solo match state", () => {
  it("starts with a zero score and a selection phase", () => {
    const state = createMatchState();

    expect(state.status).toBe("selecting");
    expect(state.score).toEqual({ player1: 0, player2: 0 });
    expect(state.targetScore).toBe(3);
    expect(state.roundNumber).toBe(1);
  });

  it("rejects a target score that is not a positive integer", () => {
    expect(() => createMatchState(0)).toThrow();
    expect(() => createMatchState(-1)).toThrow();
    expect(() => createMatchState(1.5)).toThrow();
  });

  it("resolves the human and AI choices together", () => {
    const resolved = resolveMatchRound(createMatchState(), "ignis", "aqua");

    expect(resolved.status).toBe("round-complete");
    expect(resolved.choices).toEqual({ player1: "ignis", player2: "aqua" });
    expect(resolved.lastRound?.outcome).toBe("player1");
    expect(resolved.score).toEqual({ player1: 1, player2: 0 });
  });

  it("awards no points when both sides choose the same element", () => {
    const resolved = resolveMatchRound(createMatchState(), "terra", "terra");

    expect(resolved.status).toBe("round-complete");
    expect(resolved.lastRound?.outcome).toBe("draw");
    expect(resolved.score).toEqual({ player1: 0, player2: 0 });
  });

  it("finishes as soon as the human reaches the target score", () => {
    const resolved = resolveMatchRound(createMatchState(1), "ignis", "aqua");

    expect(resolved.status).toBe("finished");
    expect(resolved.winner).toBe("player1");
    expect(resolved.score).toEqual({ player1: 1, player2: 0 });
  });

  it("finishes as soon as the AI reaches the target score", () => {
    const resolved = resolveMatchRound(createMatchState(1), "ignis", "fulgur");

    expect(resolved.status).toBe("finished");
    expect(resolved.winner).toBe("player2");
    expect(resolved.score).toEqual({ player1: 0, player2: 1 });
  });

  it("plays to the default target score of three points", () => {
    let state = createMatchState();

    for (let round = 0; round < 3; round += 1) {
      state = resolveMatchRound(state, "ignis", "fulgur");
      if (round < 2) {
        state = startNextRound(state);
      }
    }

    expect(state.status).toBe("finished");
    expect(state.winner).toBe("player2");
    expect(state.score).toEqual({ player1: 0, player2: 3 });
    expect(state.roundNumber).toBe(3);
  });

  it("starts a clean next round and preserves the score", () => {
    const firstRound = resolveMatchRound(createMatchState(), "ignis", "aqua");
    const nextRound = startNextRound(firstRound);

    expect(nextRound.roundNumber).toBe(2);
    expect(nextRound.status).toBe("selecting");
    expect(nextRound.choices).toEqual({ player1: null, player2: null });
    expect(nextRound.lastRound).toBeNull();
    expect(nextRound.score).toEqual({ player1: 1, player2: 0 });
  });

  it("rejects invalid transitions and duplicate round resolution", () => {
    const initial = createMatchState();

    expect(() => startNextRound(initial)).toThrow();

    const resolved = resolveMatchRound(initial, "ignis", "aqua");
    expect(() => resolveMatchRound(resolved, "terra", "sylva")).toThrow();
  });

  it("rejects invalid element IDs for either side", () => {
    expect(() =>
      resolveMatchRound(createMatchState(), "unknown" as ElementId, "ignis"),
    ).toThrow();
    expect(() =>
      resolveMatchRound(createMatchState(), "ignis", "unknown" as ElementId),
    ).toThrow();
  });

  it("returns stable outcome labels", () => {
    expect(getOutcomeLabel("draw")).toBe("Égalité");
    expect(getOutcomeLabel("player1")).toBe("Victoire du joueur");
    expect(getOutcomeLabel("player2")).toBe("Victoire de l'adversaire");
  });
});
