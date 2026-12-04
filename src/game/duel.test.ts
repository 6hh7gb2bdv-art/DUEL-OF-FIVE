import { describe, expect, it } from "vitest";
import { ELEMENTS, type ElementId } from "./elements";
import {
  MATCHUP_MATRIX,
  resolveMatchRound,
  beginOpponentSelection,
  createMatchState,
  getOutcomeLabel,
  getPlayerLabel,
  isElementId,
  resolveRound,
  startNextRound,
  submitSelection,
  type PlayerId,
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

  it("has the expected 10 wins for each player across all ordered non-draw pairs", () => {
    const outcomes = elementIds.flatMap((player1Choice) =>
      elementIds.map((player2Choice) => resolveRound(player1Choice, player2Choice)),
    );

    expect(outcomes.filter((outcome) => outcome === "player1")).toHaveLength(10);
    expect(outcomes.filter((outcome) => outcome === "player2")).toHaveLength(10);
    expect(outcomes.filter((outcome) => outcome === "draw")).toHaveLength(5);
  });
});

describe("match state machine", () => {
  function playRound(
    initialState: ReturnType<typeof createMatchState>,
    player1Choice: ElementId,
    player2Choice: ElementId,
  ) {
    const first = initialState.activePlayer;
    const firstChoice = first === "player1" ? player1Choice : player2Choice;
    const afterFirst = submitSelection(initialState, first, firstChoice);
    const readyForSecond = beginOpponentSelection(afterFirst);
    const second: PlayerId = readyForSecond.activePlayer;
    return submitSelection(
      readyForSecond,
      second,
      second === "player1" ? player1Choice : player2Choice,
    );
  }

  it("starts with player 1 and a zero score", () => {
    const state = createMatchState();

    expect(state.status).toBe("selecting");
    expect(state.activePlayer).toBe("player1");
    expect(state.score).toEqual({ player1: 0, player2: 0 });
    expect(state.targetScore).toBe(3);
  });

  it("rejects a target score that is not a positive integer", () => {
    expect(() => createMatchState(0)).toThrow();
    expect(() => createMatchState(-1)).toThrow();
    expect(() => createMatchState(1.5)).toThrow();
  });

  it("locks the first choice without resolving or exposing a result", () => {
    const state = createMatchState();
    const next = submitSelection(state, "player1", "ignis");

    expect(next.status).toBe("handoff");
    expect(next.activePlayer).toBe("player2");
    expect(next.lastRound).toBeNull();
    expect(next.score).toEqual({ player1: 0, player2: 0 });
    expect(next.choices).toEqual({ player1: "ignis", player2: null });
  });

  it("requires the handoff before the second player can select", () => {
    const state = submitSelection(createMatchState(), "player1", "ignis");

    expect(() => submitSelection(state, "player2", "aqua")).toThrow();
    expect(beginOpponentSelection(state).status).toBe("selecting");
  });

  it("resolves both choices only after the second player submits", () => {
    const first = submitSelection(createMatchState(), "player1", "ignis");
    const secondTurn = beginOpponentSelection(first);
    const resolved = submitSelection(secondTurn, "player2", "aqua");

    expect(resolved.status).toBe("round-complete");
    expect(resolved.lastRound?.outcome).toBe("player1");
    expect(resolved.score).toEqual({ player1: 1, player2: 0 });
  });

  it("does not award points for a draw", () => {
    const resolved = playRound(createMatchState(), "terra", "terra");

    expect(resolved.status).toBe("round-complete");
    expect(resolved.lastRound?.outcome).toBe("draw");
    expect(resolved.score).toEqual({ player1: 0, player2: 0 });
  });

  it("finishes as soon as a player reaches the target score", () => {
    const resolved = playRound(createMatchState(1), "ignis", "aqua");

    expect(resolved.status).toBe("finished");
    expect(resolved.winner).toBe("player1");
    expect(resolved.score).toEqual({ player1: 1, player2: 0 });
  });

  it("plays to the default target score of three points", () => {
    let state = createMatchState();

    for (let round = 0; round < 3; round += 1) {
      state = playRound(state, "ignis", "fulgur");
      if (round < 2) {
        state = startNextRound(state);
      }
    }

    expect(state.status).toBe("finished");
    expect(state.winner).toBe("player2");
    expect(state.score).toEqual({ player1: 0, player2: 3 });
    expect(state.roundNumber).toBe(3);
  });

  it("alternates the first player on the next round", () => {
    const roundOne = playRound(createMatchState(), "ignis", "aqua");
    const roundTwo = startNextRound(roundOne);

    expect(roundTwo.roundNumber).toBe(2);
    expect(roundTwo.firstPlayer).toBe("player2");
    expect(roundTwo.activePlayer).toBe("player2");
    expect(roundTwo.choices).toEqual({ player1: null, player2: null });
    expect(roundTwo.score).toEqual({ player1: 1, player2: 0 });
  });

  it("rejects duplicate or out-of-phase actions", () => {
    const initial = createMatchState();

    expect(() => beginOpponentSelection(initial)).toThrow();
    expect(() => startNextRound(initial)).toThrow();

    const afterFirst = submitSelection(initial, "player1", "ignis");
    expect(() => submitSelection(afterFirst, "player1", "aqua")).toThrow();
    expect(() => submitSelection(initial, "player1", "unknown" as ElementId)).toThrow();
  });

  it("returns stable player and outcome labels", () => {
    expect(getPlayerLabel("player1")).toBe("Joueur 1");
    expect(getPlayerLabel("player2")).toBe("Joueur 2");
    expect(getOutcomeLabel("draw")).toBe("Égalité");
    expect(getOutcomeLabel("player1")).toBe("Victoire du joueur 1");
    expect(getOutcomeLabel("player2")).toBe("Victoire du joueur 2");
  });
});


describe("simultaneous solo rounds", () => {
  it("resolves the human and AI choices together without a handoff", () => {
    const resolved = resolveMatchRound(createMatchState(), "ignis", "aqua");

    expect(resolved.status).toBe("round-complete");
    expect(resolved.choices).toEqual({ player1: "ignis", player2: "aqua" });
    expect(resolved.lastRound?.outcome).toBe("player1");
    expect(resolved.score).toEqual({ player1: 1, player2: 0 });
  });

  it("awards no points when the human and AI choose the same element", () => {
    const resolved = resolveMatchRound(createMatchState(), "terra", "terra");

    expect(resolved.status).toBe("round-complete");
    expect(resolved.lastRound?.outcome).toBe("draw");
    expect(resolved.score).toEqual({ player1: 0, player2: 0 });
  });

  it("finishes a solo match when either side reaches the target", () => {
    const resolved = resolveMatchRound(createMatchState(1), "ignis", "fulgur");

    expect(resolved.status).toBe("finished");
    expect(resolved.winner).toBe("player2");
    expect(resolved.score).toEqual({ player1: 0, player2: 1 });
  });

  it("rejects resolving a second time before starting the next round", () => {
    const resolved = resolveMatchRound(createMatchState(), "ignis", "aqua");

    expect(() => resolveMatchRound(resolved, "terra", "sylva")).toThrow();
  });
});
