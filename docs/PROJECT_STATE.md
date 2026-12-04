# DUEL OF FIVE — Project state

**Last updated:** 2026-12-04  
**Project stage:** local two-player duel implemented; CI verification pending  
**Repository:** https://github.com/6hh7gb2bdv-art/DUEL-OF-FIVE

## Product summary

DUEL OF FIVE is a five-element simultaneous-choice duel built around opponent reading and adaptive play. Each element defeats two others, loses to two others, and draws against itself.

## Confirmed visual direction

- Five identical gel/blob mascots, sharing the same silhouette and eye placement; the color is the only identity change.
- Fluffy/furry interface surfaces inspired by the supplied modular widget references.
- Plum, violet, magenta, burgundy, pink and cream color family.
- Responsive web app, mobile-first.
- Full specification: `docs/DESIGN_SYSTEM.md`.
- Screen flow: `docs/UI_SCREENS.md`.

## Current gameplay implementation

- Pure TypeScript rules engine in `src/game/duel.ts`.
- Explicit 5 × 5 matchup matrix covering all 25 ordered pairs.
- Balanced provisional cycle: each element has exactly two wins, two losses and one draw.
- Round resolution and match scoring.
- First-to-3 local match.
- Hidden first selection followed by device handoff to the second player.
- Reveal only after both players submit.
- Draws award no points.
- Starter alternates between rounds.
- Invalid duplicate and out-of-phase submissions are rejected.
- UI uses the pre-existing component classes; no CSS file was changed for gameplay integration.

## Tests added

- Exhaustive tests over all 25 ordered matchups.
- Matrix balance and reciprocity tests.
- Runtime validation tests for unknown element IDs.
- Match initialization and target-score validation.
- Hidden first-choice / handoff transition tests.
- Runtime validation for unknown element IDs.
- Round resolution, draw scoring, match completion and alternating starter tests.
- Invalid action tests.

## Limitations

- The current playable mode is local pass-and-play on one device, not online multiplayer.
- The local handoff hides the first selection in the UI but is not a security boundary against a technically sophisticated user inspecting browser state.
- Matchmaking, server-authoritative state, accounts, persistence and ranked play are not implemented.
- CSS blobs are placeholders, not final transparent 3D mascot assets.
- Cloudflare configuration/deployment has not yet been done.
- The isolated game engine passed a strict TypeScript check and a standalone runtime check of all 25 matchups, reciprocity, draws and first-to-three scoring.
- The full Vitest suite and Vite production build have not yet been confirmed green in GitHub Actions. The earlier CI runs failed in the obsolete auto-format/auto-push step before reaching lint, tests or build.
- Earlier npm install output reported three dependency audit findings (one moderate and two critical); these require a targeted review before release.

## Working rules

- Preserve working functionality.
- Do not make unrequested visual changes.
- Keep game engine independent from UI.
- Keep all online match decisions authoritative on the server.
- Keep external services within free-tier constraints; do not enable paid services.
- Test each change before considering it complete.
- Update this document after material project changes.