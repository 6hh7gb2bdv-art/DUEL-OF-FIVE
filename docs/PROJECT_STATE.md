# DUEL OF FIVE — Project state

## Current product direction

DUEL OF FIVE has two intended play contexts:

- **Solo:** one human plays against an AI. This is the current development priority.
- **Online:** two humans play against each other on separate devices. This is a later milestone.

There is no local two-player pass-and-play mode on one phone.

## Implemented

- Pure TypeScript rules engine in `src/game/duel.ts`.
- Explicit 5 × 5 matchup matrix covering all 25 ordered pairs.
- Balanced provisional cycle: each element has exactly two wins, two losses and one draw.
- Runtime validation for element identifiers.
- Match scoring, draw handling and first-to-three match completion.
- Simultaneous solo round resolution through `resolveMatchRound`.
- Local AI opponent in `src/game/ai.ts`, currently uniform random selection among the five elements.
- Injectable AI random source for deterministic tests.
- Solo UI: player chooses, AI chooses, both results are revealed and score updates.
- Win, next-round, replay and return-home flows.
- No local two-player handoff UI.
- Existing CSS files were not changed for the solo AI integration.

## Test inventory

The current source defines 58 tests across four test files:

- 42 rules-engine tests, including all 25 ordered matchups and solo match state.
- 10 AI selection tests, including all element buckets and invalid random values.
- 2 element catalogue tests.
- 4 React UI tests, including solo entry, result reveal, score progression, match victory and replay.

## Validation history

- Commit `dc3be9f`: the earlier engine-only version passed 44 tests, lint and a production build in GitHub Actions. This predates the AI integration and React solo UI.
- Commit `03d05b5`: CI failed before lint/tests/build because the workflow requested npm's dependency cache while no lockfile was committed. The logs show the failure occurred during Node setup, not in application code.
- The current workflow removes that cache dependency, generates a temporary lockfile before `npm ci`, runs formatting, lint, tests and build, and uploads short-lived lockfile and npm audit artifacts.
- The current solo UI and its tests have not yet been validated by a completed CI run on the current source head. Do not treat the older green run as validation of this code.

## Current limitations

- The AI is random and does not adapt to player behavior.
- Difficulty levels are not implemented.
- Online matchmaking, server-authoritative state, accounts, persistence and ranked play are not implemented.
- Cloudflare deployment is not connected yet.
- A committed `package-lock.json` is still missing; the generated lockfile must be reviewed and committed before calling dependency installation reproducible.
- npm audit previously reported three findings (one moderate and two critical). The detailed report has not yet been reviewed; no vulnerability is claimed fixed.

## Deployment target

Cloudflare Workers Builds is the intended Git-connected deployment target for this new React + Vite app:

- Repository: `6hh7gb2bdv-art/DUEL-OF-FIVE`
- Production branch: `main`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Initial runtime: static assets with SPA fallback; no backend Worker or database is required for solo mode.

Cloudflare's current guidance recommends Workers Builds for new Git-connected applications. If Wrangler configuration is not present, Wrangler can auto-detect the project and create a configuration change for review. The Cloudflare account connection and GitHub repository authorization require the repository owner to complete the external dashboard step.

## Working rules

- Preserve working functionality.
- Do not make unrequested visual changes.
- Keep the rules engine independent from UI.
- Keep AI selection independent from round resolution.
- Keep all online match decisions authoritative on the server.
- Keep external services within free-tier constraints; do not enable paid services.
- Test each change before considering it complete.
- Update this document after material project changes.
