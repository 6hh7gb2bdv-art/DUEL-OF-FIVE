# DUEL OF FIVE — Project state

**Last updated:** 2026-12-04  
**Project stage:** frontend foundation initialized  
**Repository:** https://github.com/6hh7gb2bdv-art/DUEL-OF-FIVE

## Product summary

DUEL OF FIVE is a simultaneous-selection 1v1 game inspired by rock-paper-scissors. Each player secretly selects one of five elements. Each element defeats exactly two, loses to exactly two, and draws against itself. The primary skill expression is opponent reading, pattern recognition, adaptation and strategic choice.

## Confirmed visual direction

- Element mascots: five color variants of one shared glossy gel/blob creature, with luminous oval eyes.
- Interface: fluffy/furry tactile surfaces; purple, violet, magenta, burgundy, lilac and cream palette.
- Responsive web app, mobile-first.
- Visual references are documented in `docs/DESIGN_SYSTEM.md`.

## Repository status

The repository began empty. Documentation and an initial React + TypeScript + Vite frontend scaffold are now committed to `main`.

## Technical foundation committed

- React + TypeScript + Vite.
- Vitest + jsdom test configuration.
- ESLint + TypeScript ESLint.
- Prettier configuration and scripts.
- GitHub Actions quality workflow.
- Central CSS tokens and global styles.
- Typed catalogue for the five elements.
- Placeholder application shell.
- Mascot asset naming and consistency requirements.

## Not yet verified or completed

- No dependency lockfile has been generated.
- Dependencies have not been installed in a real Node environment in this session.
- CI has not yet been observed to pass.
- The production build and test commands have not yet been executed.
- Mascot production assets have not yet been added.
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