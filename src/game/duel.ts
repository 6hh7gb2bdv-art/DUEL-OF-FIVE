import { ELEMENTS, type ElementId } from "./elements";

export type PlayerId = "player1" | "player2";
export type RoundOutcome = PlayerId | "draw";
export type MatchStatus = "selecting" | "handoff" | "round-complete" | "finished";

export interface RoundResult {
  roundNumber: number;
  player1Choice: ElementId;
  player2Choice: ElementId;
  outcome: RoundOutcome;
}

export interface MatchScore {
  player1: number;
  player2: number;
}

export interface MatchState {
  targetScore: number;
  roundNumber: number;
  firstPlayer: PlayerId;
  activePlayer: PlayerId;
  status: MatchStatus;
  choices: Record<PlayerId, ElementId | null>;
  score: MatchScore;
  lastRound: RoundResult | null;
  winner: PlayerId | null;
}

/**
 * Each row describes the result from the row element's perspective.
 * Every element wins against two elements, loses against two, and draws against itself.
 */
export const MATCHUP_MATRIX: Record<ElementId, Record<ElementId, RoundOutcome>> = {
  ignis: {
    ignis: "draw",
    aqua: "player1",
    terra: "player1",
    fulgur: "player2",
    sylva: "player2",
  },
  aqua: {
    ignis: "player2",
    aqua: "draw",
    terra: "player1",
    fulgur: "player1",
    sylva: "player2",
  },
  terra: {
    ignis: "player2",
    aqua: "player2",
    terra: "draw",
    fulgur: "player1",
    sylva: "player1",
  },
  fulgur: {
    ignis: "player1",
    aqua: "player2",
    terra: "player2",
    fulgur: "draw",
    sylva: "player1",
  },
  sylva: {
    ignis: "player1",
    aqua: "player1",
    terra: "player2",
    fulgur: "player2",
    sylva: "draw",
  },
};

export function isElementId(value: unknown): value is ElementId {
  return ELEMENTS.some((element) => element.id === value);
}

export function resolveRound(
  player1Choice: ElementId,
  player2Choice: ElementId,
): RoundOutcome {
  if (!isElementId(player1Choice) || !isElementId(player2Choice)) {
    throw new Error("Both selections must be valid element IDs.");
  }

  return MATCHUP_MATRIX[player1Choice][player2Choice];
}

export function createMatchState(targetScore = 3): MatchState {
  if (!Number.isInteger(targetScore) || targetScore < 1) {
    throw new Error("targetScore must be a positive integer.");
  }

  return {
    targetScore,
    roundNumber: 1,
    firstPlayer: "player1",
    activePlayer: "player1",
    status: "selecting",
    choices: {
      player1: null,
      player2: null,
    },
    score: {
      player1: 0,
      player2: 0,
    },
    lastRound: null,
    winner: null,
  };
}

/**
 * Locks one player's selection. The first submitted selection remains hidden
 * from the UI until the other player submits theirs.
 */
export function submitSelection(
  state: MatchState,
  player: PlayerId,
  choice: ElementId,
): MatchState {
  if (state.status !== "selecting") {
    throw new Error("Selections can only be submitted during the selecting phase.");
  }

  if (state.activePlayer !== player) {
    throw new Error("It is not this player's turn to select.");
  }

  if (state.choices[player] !== null) {
    throw new Error("This player has already submitted a selection.");
  }

  if (!isElementId(choice)) {
    throw new Error("The selected element is invalid.");
  }

  const choices = {
    ...state.choices,
    [player]: choice,
  };

  const otherPlayer: PlayerId = player === "player1" ? "player2" : "player1";

  if (choices[otherPlayer] === null) {
    return {
      ...state,
      choices,
      activePlayer: otherPlayer,
      status: "handoff",
    };
  }

  const player1Choice = choices.player1;
  const player2Choice = choices.player2;

  if (player1Choice === null || player2Choice === null) {
    throw new Error("Both players must submit a selection before resolution.");
  }

  const outcome = resolveRound(player1Choice, player2Choice);
  const score: MatchScore = {
    player1: state.score.player1 + (outcome === "player1" ? 1 : 0),
    player2: state.score.player2 + (outcome === "player2" ? 1 : 0),
  };

  const winner: PlayerId | null =
    score.player1 >= state.targetScore
      ? "player1"
      : score.player2 >= state.targetScore
        ? "player2"
        : null;

  return {
    ...state,
    choices,
    score,
    status: winner === null ? "round-complete" : "finished",
    lastRound: {
      roundNumber: state.roundNumber,
      player1Choice,
      player2Choice,
      outcome,
    },
    winner,
  };
}

/** Opens the selection screen for the second player after the handoff. */
export function beginOpponentSelection(state: MatchState): MatchState {
  if (state.status !== "handoff") {
    throw new Error("The handoff phase is not active.");
  }

  return {
    ...state,
    status: "selecting",
  };
}

/** Starts the next round and alternates which player selects first. */
export function startNextRound(state: MatchState): MatchState {
  if (state.status !== "round-complete") {
    throw new Error("A new round can only start after a completed round.");
  }

  const firstPlayer: PlayerId = state.firstPlayer === "player1" ? "player2" : "player1";

  return {
    ...state,
    roundNumber: state.roundNumber + 1,
    firstPlayer,
    activePlayer: firstPlayer,
    status: "selecting",
    choices: {
      player1: null,
      player2: null,
    },
    lastRound: null,
  };
}

/** Returns the display name for a player identifier. */
export function getPlayerLabel(player: PlayerId): string {
  return player === "player1" ? "Joueur 1" : "Joueur 2";
}

/** Returns the display name for a resolved round outcome. */
export function getOutcomeLabel(outcome: RoundOutcome): string {
  if (outcome === "draw") {
    return "Égalité";
  }

  return outcome === "player1" ? "Victoire du joueur 1" : "Victoire du joueur 2";
}

/** All element IDs in stable catalogue order, useful for exhaustive validation. */
export const ELEMENT_ORDER = ELEMENTS.map((element) => element.id);


/**
 * Resolves one simultaneous round for a human-versus-opponent match.
 * Player 1 is the human and Player 2 is the opponent. Both choices are
 * committed together, so no local handoff phase is needed.
 */
export function resolveMatchRound(
  state: MatchState,
  playerChoice: ElementId,
  opponentChoice: ElementId,
): MatchState {
  if (state.status !== "selecting") {
    throw new Error("A round can only be resolved during the selecting phase.");
  }

  if (state.choices.player1 !== null || state.choices.player2 !== null) {
    throw new Error("A selection has already been submitted for this round.");
  }

  if (!isElementId(playerChoice) || !isElementId(opponentChoice)) {
    throw new Error("Both selections must be valid element IDs.");
  }

  const outcome = resolveRound(playerChoice, opponentChoice);
  const score: MatchScore = {
    player1: state.score.player1 + (outcome === "player1" ? 1 : 0),
    player2: state.score.player2 + (outcome === "player2" ? 1 : 0),
  };

  const winner: PlayerId | null =
    score.player1 >= state.targetScore
      ? "player1"
      : score.player2 >= state.targetScore
        ? "player2"
        : null;

  return {
    ...state,
    choices: {
      player1: playerChoice,
      player2: opponentChoice,
    },
    score,
    status: winner === null ? "round-complete" : "finished",
    lastRound: {
      roundNumber: state.roundNumber,
      player1Choice: playerChoice,
      player2Choice: opponentChoice,
      outcome,
    },
    winner,
  };
}
