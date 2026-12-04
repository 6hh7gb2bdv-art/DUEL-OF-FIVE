# DUEL OF FIVE — Game rules

## Core concept

Two players secretly and simultaneously select one of five elements. Each element defeats two others, loses to two others, and draws against itself.

## Elements

- Ignis
- Aqua
- Terra
- Fulgur
- Sylva

## Matchup matrix

The matrix below is one mathematically balanced provisional cycle. It is not yet approved as the final thematic matchup design.

| Element | Beats | Loses to | Draw |
|---|---|---|---|
| Ignis | Aqua, Terra | Fulgur, Sylva | Ignis |
| Aqua | Terra, Fulgur | Ignis, Sylva | Aqua |
| Terra | Fulgur, Sylva | Ignis, Aqua | Terra |
| Fulgur | Sylva, Ignis | Aqua, Terra | Fulgur |
| Sylva | Ignis, Aqua | Terra, Fulgur | Sylva |

### Matrix validation

Each element must have exactly two wins, two losses and one self-draw. Unit tests must validate all 25 ordered matchups before release.

## Round flow

1. Both players enter the same active round.
2. Each submits one element privately.
3. The server locks each submission.
4. No selection is revealed until both are locked or timeout handling is applied.
5. The server resolves the ordered pair using the matrix.
6. A win increments the winning player's score by one.
7. A draw increments neither score.
8. The next round begins unless the match has ended.

## Match formats

- Quick: first to 3 decisive points.
- Ranked: first to 5 decisive points.
- Tournament: configurable format, to be implemented later.

A draw does not award a point and the match continues.

## Timeout

Initial policy proposal:
- A player who does not submit before the deadline loses that round.
- If both fail to submit, the round is void and the match may be abandoned after a defined repeated-failure threshold.
- Automatic outcomes must be marked in match history and statistics.
- The exact timeout duration and abandonment policy remain open.

## Statistics

Track separately:
- Total selections per element.
- Recent selections.
- Match wins/losses/draws.
- Lifetime usage percentages.
- Recent usage percentages.
- Current and best win streaks.

Statistics must not misrepresent automatic/forfeit outcomes as normal player choices.

## Open decisions

- Confirm the final matchup mapping.
- Confirm whether the game uses the names Ignis/Aqua/Terra/Fulgur/Sylva in all UI languages.
- Confirm round deadline.
- Confirm simultaneous double-timeout behavior.
- Confirm whether a player can leave a match without a forfeit.
