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

## Repository baseline and current content

The public GitHub repository was initially empty. The project documentation and a React + TypeScript + Vite frontend foundation have now been added to the `main` branch.

## Technical stack initialized

- React + TypeScript + Vite.
- Vitest + jsdom for unit tests.
- ESLint + TypeScript ESLint.
- Prettier.
- GitHub Actions CI workflow.
- Central CSS design tokens.
- Typed element catalogue.
- Cloudflare deployment is not yet configured.

## Current milestone

Milestone 1 — repository and frontend foundation.

Added:
- Project README and `.gitignore`.
- Design system, game rules, architecture and roadmap documentation.
- Vite application entry point and placeholder app shell.
- Initial element catalogue and catalogue tests.
- CSS tokens for core palette, element colors, spacing, radii, shadows and motion.
- Initial formatting, lint, test and build scripts.
- GitHub Actions quality workflow.

Not yet completed:
- Dependency lockfile and execution of local checks.
- Full rules engine and matchup matrix tests.
- Final mascot assets.
- Final UI screens and fluffy components.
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