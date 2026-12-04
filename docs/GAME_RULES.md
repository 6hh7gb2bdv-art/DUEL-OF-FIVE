# DUEL OF FIVE — Game rules

## Core concept

Two players commit one hidden choice each from five elements. In online play the choices are submitted simultaneously. The current local prototype uses a private device handoff: the first choice is locked and hidden while the second player selects, then both are revealed together. Each element defeats two others, loses to two others, and draws against itself.

## Elements

- Ignis
- Aqua
- Terra
- Fulgur
- Sylva

## Matchup matrix

The implementation uses the following balanced cycle. The row represents Player 1's choice; the column represents Player 2's choice.

| Player 1 \\ Player 2 | Ignis | Aqua | Terra | Fulgur | Sylva |
|---|---|---|---|---|---|
| **Ignis** | Draw | P1 wins | P1 wins | P2 wins | P2 wins |
| **Aqua** | P2 wins | Draw | P1 wins | P1 wins | P2 wins |
| **Terra** | P2 wins | P2 wins | Draw | P1 wins | P1 wins |
| **Fulgur** | P1 wins | P2 wins | P2 wins | Draw | P1 wins |
| **Sylva** | P1 wins | P1 wins | P2 wins | P2 wins | Draw |

Each row contains two Player 1 wins, two Player 1 losses and one draw. Every non-draw pairing is reciprocal: reversing the two choices reverses the winner.

The single source of truth is `src/game/duel.ts` in `MATCHUP_MATRIX`. The matrix is provisional as a thematic design; its current implementation is mathematically balanced.

## Round flow

1. Player 1 selects one element and locks it.
2. The first selection remains hidden in the interface.
3. The device is handed to Player 2; Player 2 selects and locks one element.
4. Once both choices are locked, the application reveals both choices and resolves the round.
5. A win increments the winning player's score by one.
6. A draw increments neither score.
7. The next round begins unless the match has ended.

The current prototype supports local pass-and-play on one device. The client-side state machine is not a secure substitute for an authoritative server in online play.

## Match formats

- Current local prototype: first to 3 decisive points.
- Planned ranked format: first to 5 decisive points.
- Tournament: configurable format, to be implemented later.

A draw does not award a point. The match continues, and the player who starts the next round alternates.

## Local match state machine

- `selecting`: the active player can choose and submit one element.
- `handoff`: the first choice is locked; the device is passed to the other player. The UI must not display the stored choice.
- `round-complete`: both choices are revealed, the outcome is displayed and the score is updated.
- `finished`: one player has reached the target score.

Invalid transitions, duplicate submissions and selections by the wrong active player are rejected by the pure game engine.

## Online timeout policy (not implemented)

- A player who does not submit before the deadline loses that round.
- If both fail to submit, the round is void and the match may be abandoned after a defined repeated-failure threshold.
- Automatic outcomes must be marked in match history and statistics.
- The exact timeout duration and abandonment policy remain open.

## Statistics (planned)

Track separately:

- Total selections per element.
- Recent selections.
- Match wins/losses/draws.
- Lifetime usage percentages.
- Recent usage percentages.
- Current and best win streaks.

Statistics must not misrepresent automatic/forfeit outcomes as normal player choices.

## Open decisions

- Confirm whether this balanced matchup mapping is the final thematic mapping.
- Confirm whether the game uses the names Ignis/Aqua/Terra/Fulgur/Sylva in all UI languages.
- Confirm online round deadline.
- Confirm simultaneous double-timeout behavior.
- Confirm whether a player can leave an online match without a forfeit.