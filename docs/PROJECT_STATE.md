# DUEL OF FIVE — Project state

**Last updated:** 2026-12-04  
**Project stage:** design system and technical foundation  
**Repository:** https://github.com/6hh7gb2bdv-art/DUEL-OF-FIVE

## Product summary

DUEL OF FIVE is a simultaneous-selection 1v1 game inspired by rock-paper-scissors. Each player secretly selects one of five elements. Each element defeats exactly two, loses to exactly two, and draws against itself. The primary skill expression is opponent reading, pattern recognition, adaptation and strategic choice.

## Confirmed visual direction

- Element mascots: five color variants of one shared glossy gel/blob creature, with luminous oval eyes.
- Interface: fluffy/furry tactile surfaces; purple, violet, magenta, burgundy, lilac and cream palette.
- Responsive web app, mobile-first.
- Visual references are documented in `docs/DESIGN_SYSTEM.md`.

## Element identifiers

- Ignis — fire — orange.
- Aqua — water — blue/cyan.
- Terra — earth — brown/ochre.
- Fulgur — lightning — violet/electric.
- Sylva — nature — green.

## Repository baseline

At project start, the GitHub repository was public and empty on the `main` branch. The repository owner has push/admin permissions through the connected GitHub integration.

## Technical direction (provisional)

- React + TypeScript + Vite.
- Cloudflare for static hosting and later backend services.
- Vitest for unit tests.
- ESLint + Prettier.
- GitHub Actions for CI.

The exact Cloudflare deployment architecture is not yet implemented. Real-time multiplayer should be added only after the local rules engine and single-device prototype are verified.

## Current milestone

Milestone 0 — design and project foundation.

Completed in this milestone:
- Captured the game identity and product intent.
- Documented the fluffy visual design system and mascot requirements.
- Established initial element color tokens and responsive rules.
- Established initial repository documentation.

Not yet completed:
- Application scaffold and dependencies.
- Game rules implementation and tests.
- UI implementation.
- Cloudflare configuration/deployment.
- Multiplayer.
- Accounts and persistence.

## Working rules

- Preserve working functionality.
- Do not make unrequested visual changes.
- Keep game engine independent from UI.
- Keep all match decisions authoritative on the server once multiplayer exists.
- Keep external services within free-tier constraints; do not enable paid services.
- Test each change before considering it complete.
- Update this document after material project changes.
