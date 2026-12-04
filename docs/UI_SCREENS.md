# DUEL OF FIVE — UI screens

## Initial scope

Only two screens are in the first UI increment:

1. Home screen.
2. Classic duel entry / element selection.

There is one visible game mode: **Duel classique**. Do not add a mode carousel, shop, profile hub, social feed or other navigation at this stage.

## Home screen

- Compact brand header.
- Five identical blob mascots displayed together; same markup, silhouette, proportions and eye placement, with color as the only identity change.
- Short product headline and one-line explanation.
- One mode card: Duel classique (1v1, simultaneous choice, first to 3).
- One primary action: Accéder au duel.
- Small footer listing the five element names.

The mode card is informational. The primary CTA is the only action that enters the duel screen.

## Duel entry screen

- Back-to-home control.
- Mode label.
- Short instruction to choose one of five elements.
- Clear status panel explaining that online matchmaking is not implemented yet.
- Five selectable element tiles, each with the same blob component and the relevant color.
- Selected state is visibly outlined and exposed through the aria-pressed attribute.
- Local lock-choice interaction is only a UI preview. It must not be presented as a real server submission or an active multiplayer match.
- User can unlock and change the local selection.

## Visual implementation

- Mobile-first, responsive.
- Soft plum/purple background with restrained magenta ambient light.
- Fluffy surfaces are approximated in CSS with layered gradients, fiber-like lines, inset highlights and diffuse shadows.
- Mascots are currently a shared CSS component with color tokens. They are placeholders for final transparent rendered assets, not final 3D art.
- Reduced-motion preferences and visible keyboard focus are included.

## Acceptance criteria

- Home shows exactly one mode.
- One CTA opens the duel entry screen.
- Back returns to home.
- Five blobs share exactly the same geometry and are only recolored.
- One element can be selected at a time.
- Confirming a local selection changes the UI state only.
- Layout does not horizontally overflow at 320 px viewport width.
- No network, matchmaking or result is simulated.