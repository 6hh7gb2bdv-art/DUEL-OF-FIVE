# DUEL OF FIVE — UI screens

## Initial scope

Two screens only:

1. Home screen.
2. Solo duel screen.

There is one game mode: **Duel classique — Solo contre IA**. Do not add a mode carousel, shop, profile hub, social feed or other navigation at this stage.

## Home screen

- Compact brand header.
- Five identical blob mascots; same markup, silhouette, proportions and eye placement, with color as the only identity change.
- Short product headline and one-line explanation.
- One mode card: Duel classique (solo contre IA, first to 3).
- One primary action: Jouer contre l'IA.
- Small footer listing the five element names.

The mode card is informational. The primary CTA is the only action that enters the duel screen.

## Solo duel screen

The solo duel screen uses the existing visual system.

- Back-to-home control.
- Match label, round number and score.
- Opponent label: Intelligence artificielle.
- Five selectable element tiles, each using the shared blob component and its element color.
- The player selects one element.
- The AI independently selects one element when the player confirms.
- Both choices are revealed together after confirmation.
- The round result and score are displayed.
- A draw awards no point.
- The score is first to 3 decisive points.
- The next-round action appears after a completed non-final round.
- The replay action appears after a winner is determined.
- Back navigation returns to home and clears the local match.

## Visual implementation

- Reuse the pre-existing CSS classes and fluffy surfaces.
- No new CSS or visual theme is required for solo gameplay.
- Mobile-first and responsive layout remain unchanged.
- Mascots are currently shared CSS placeholders for final transparent rendered assets.
- Reduced-motion preference and visible keyboard focus remain in place.

## Scope boundary

- Current mode: one human against a local AI on one device.
- The AI currently chooses uniformly at random; adaptive strategy and difficulty levels are not implemented.
- No local two-player mode is planned.
- No matchmaking, online opponent, server authority, account, persistence or network action is implemented.

## Acceptance criteria

- Home shows exactly one solo mode.
- One CTA starts a new match against the AI.
- Back returns to home.
- Five blobs share exactly the same geometry and are only recolored.
- One element can be selected at a time.
- The AI chooses one element after player confirmation.
- Both choices are revealed together after confirmation.
- All 25 ordered matchups are resolved by the engine.
- Draws do not change the score.
- Match ends at three points and supports replay.
- Next round resets choices and preserves the score.
- No CSS file changes are required for gameplay integration.
