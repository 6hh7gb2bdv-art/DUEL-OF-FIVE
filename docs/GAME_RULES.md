# DUEL OF FIVE — Game rules

## Core concept

DUEL OF FIVE is designed for solo play against an AI and online play against another human. The current development priority is the solo mode: one human chooses an element, the AI chooses one at the same time, and the game resolves the round. There is no local two-player mode on one device.

Each element defeats two others, loses to two others, and draws against itself.

## Elements

- Ignis
- Aqua
- Terra
- Fulgur
- Sylva

## Matchup matrix

The implementation uses the following balanced cycle. The row represents the human player's choice; the column represents the opponent's choice.

| Player \\ Opponent | Ignis | Aqua | Terra | Fulgur | Sylva |
|---|---|---|---|---|---|
| **Ignis** | Draw | Player wins | Player wins | Opponent wins | Opponent wins |
| **Aqua** | Opponent wins | Draw | Player wins | Player wins | Opponent wins |
| **Terra** | Opponent wins | Opponent wins | Draw | Player wins | Player wins |
| **Fulgur** | Player wins | Opponent wins | Opponent wins | Draw | Player wins |
| **Sylva** | Player wins | Player wins | Opponent wins | Opponent wins | Draw |

Each row contains two wins, two losses and one draw. Every non-draw pairing is reciprocal: reversing the two choices reverses the winner.

The single source of truth is `src/game/duel.ts` in `MATCHUP_MATRIX`. The matrix is provisional as a thematic design; its current implementation is mathematically balanced.

## Solo round flow

1. The player selects one element.
2. The AI independently selects one element.
3. Both selections are committed and revealed together.
4. The matrix resolves the round.
5. A win increments the winning side's score by one.
6. A draw increments neither score.
7. The next round begins unless the match has ended.

The AI currently selects uniformly at random from the five elements. Its random source is injectable for deterministic unit tests. Difficulty levels and adaptive strategies are not implemented yet.

## Match formats

- Current solo format: first to 3 decisive points.
- Planned online formats: to be specified separately.
- Tournament: configurable format, to be implemented later.

A draw does not award a point. The match continues.

## Online play (not implemented)

Online play will be human versus human on separate devices. The server must own match state and resolve both submissions. No local pass-and-play mode is planned.

## Statistics (planned)

Track separately:

- Total selections per element.
- Recent selections.
- Match wins/losses/draws.
- Lifetime usage percentages.
- Recent usage percentages.
- Current and best win streaks.

## Open decisions

- Confirm whether this balanced matchup mapping is the final thematic mapping.
- Confirm whether the game uses the names Ignis/Aqua/Terra/Fulgur/Sylva in all UI languages.
- Define online round deadline and disconnect policy.
- Define whether AI difficulty levels are needed and how they should differ.
