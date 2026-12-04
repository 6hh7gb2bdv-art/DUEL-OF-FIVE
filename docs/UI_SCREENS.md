# DUEL OF FIVE — UI screens

## Initial scope

Two screens only:

1. Home screen.
2. Classic duel screen.

There is one game mode: **Duel classique**. Do not add a mode carousel, shop, profile hub, social feed or other navigation at this stage.

## Home screen

- Compact brand header.
- Five identical blob mascots; same markup, silhouette, proportions and eye placement, with color as the only identity change.
- Short product headline and one-line explanation.
- One mode card: Duel classique (1v1, hidden choices, first to 3).
- One primary action: Accéder au duel.
- Small footer listing the five element names.

The mode card is informational. The primary CTA is the only action that enters the duel screen.

## Duel screen

The same duel screen renders the local match state without introducing a new visual theme.

- Back-to-home control.
- Match label, round number and score.
- Five selectable element tiles, each using the shared blob component and its element color.
- The active player selects one element and locks it.
- After the first lock, the UI enters a handoff state. The first choice is not rendered; the device is passed to the other player.
- The second player selects and locks one element.
- Only after the second lock are both choices shown and the outcome resolved.
- A draw awards no point.
- The score is first to 3 decisive points.
- The player who selects first alternates each round.
- The next-round action appears after a completed non-final round.
- The replay action appears after a winner is determined.
- Back navigation returns to home and clears the local match.

## Visual implementation

- Reuse the pre-existing CSS classes and fluffy surfaces.
- No new CSS or visual theme is required for the local match flow.
- Mobile-first and responsive layout remain unchanged.
- Mascots are currently shared CSS placeholders for final transparent rendered assets.
- Reduced-motion preference and visible keyboard focus remain in place.

## Scope boundary

- The current match is local pass-and-play on one device.
- The hidden handoff is a usability convention, not a security boundary: the first choice remains in client memory.
- No matchmaking, online opponent, server authority, account, persistence or network action is implemented.

## Acceptance criteria

- Home shows exactly one mode.
- One CTA starts a new local match.
- Back returns to home.
- Five blobs share exactly the same geometry and are only recolored.
- One element can be selected at a time.
- The first selection is not displayed during handoff.
- The round resolves only after both selections are submitted.
- All 25 ordered matchups are resolved by the engine.
- Draws do not change the score.
- Match ends at three points and supports replay.
- The first player alternates between rounds.
- No CSS file changes are required for gameplay integration.