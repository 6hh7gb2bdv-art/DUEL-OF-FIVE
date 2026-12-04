# DUEL OF FIVE — Project state

**Last updated:** 2026-12-04  
**Project stage:** first visual flow implemented; gameplay engine not yet started  
**Repository:** https://github.com/6hh7gb2bdv-art/DUEL-OF-FIVE

## Product summary

DUEL OF FIVE is a simultaneous-selection 1v1 game inspired by rock-paper-scissors. Each player secretly selects one of five elements. Each element defeats exactly two, loses to exactly two, and draws against itself. The primary skill expression is opponent reading, pattern recognition, adaptation and strategic choice.

## Confirmed visual direction

- Five identical gel/blob mascots, sharing the same silhouette and eye placement; the color is the only identity change.
- Fluffy/furry interface surfaces inspired by the supplied modular widget references.
- Plum, violet, magenta, burgundy, pink and cream color family.
- Responsive web app, mobile-first.
- Full specification: `docs/DESIGN_SYSTEM.md`.
- Screen flow: `docs/UI_SCREENS.md`.

## Current UI implementation

- Home screen with compact brand header and five same-shape color variants.
- Exactly one available mode: Duel classique.
- One primary CTA opens the duel entry screen.
- Duel entry screen with five selectable elements.
- Local selection and local lock/unlock preview only.
- Back navigation to home.
- No matchmaking, online opponent, simultaneous reveal or real match submission is implemented.

## Technical foundation committed

- React + TypeScript + Vite.
- Vitest + jsdom test configuration.
- ESLint + TypeScript ESLint.
- Prettier configuration and scripts.
- GitHub Actions quality workflow.
- Central CSS tokens and global styles.
- Typed catalogue for the five elements.
- Shared CSS blob component and responsive screen styles.

## Not yet verified or completed

- No dependency lockfile has been committed.
- Dependencies were installed by GitHub Actions on earlier runs, but a successful full CI result for the latest screen changes has not yet been confirmed.
- Browser preview has not yet been inspected at real device sizes.
- CSS blobs are placeholders, not final transparent 3D mascot assets.
- The complete matchup engine has not yet been implemented.
- Cloudflare configuration/deployment has not yet been done.
- Multiplayer, accounts and persistence remain future phases.

## Working rules

- Preserve working functionality.
- Do not make unrequested visual changes.
- Keep game engine independent from UI.
- Keep all match decisions authoritative on the server once multiplayer exists.
- Keep external services within free-tier constraints; do not enable paid services.
- Test each change before considering it complete.
- Update this document after material project changes.