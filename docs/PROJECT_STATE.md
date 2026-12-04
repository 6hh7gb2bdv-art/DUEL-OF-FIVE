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
- No local two-player handoff UI.
- Existing CSS files were not changed for the solo AI integration.

## Validation gate

The current-main quality gate must pass formatting, lint, unit tests and the production build before the solo prototype is considered validated. Dependency audit findings are tracked separately and must be reviewed before release.

## Tests

- Exhaustive tests over all 25 ordered matchups.
- Matrix balance and reciprocity tests.
- Runtime validation for unknown element IDs.
- Match initialization and target-score validation.
- Round resolution, draw scoring, match completion and invalid transition tests.
- AI selection tests for all five element buckets and invalid random values.
- React UI tests for starting a solo match, resolving a round, revealing choices and advancing the score.
- Previous verified run: 44 tests passed, lint and production build succeeded on commit `dc3be9f`; that run predates the latest solo UI test additions.
- Current-head CI has not yet been observed. The workflow now generates a temporary lockfile before `npm ci`, and captures the npm audit report and lockfile as short-lived artifacts so they can be reviewed and committed deliberately.

## Current limitations

- The AI is random and does not adapt to player behavior.
- Difficulty levels are not implemented.
- Online matchmaking, server-authoritative state, accounts, persistence and ranked play are not implemented.
- Cloudflare Pages has not been connected to the repository yet.
- npm install previously reported three dependency audit findings (one moderate and two critical). The detailed audit report has not yet been retrieved; no vulnerability is claimed fixed.
- A committed `package-lock.json` is still missing. Reproducible installation is not complete until the generated lockfile is reviewed and committed.

## Deployment target

Cloudflare Pages is the intended static frontend host:

- Build command: `npm run build`
- Output directory: `dist`
- Production branch: `main`

The Cloudflare account connection and deployment authorization require the repository owner to complete the external dashboard step.

## Working rules

- Preserve working functionality.
- Do not make unrequested visual changes.
- Keep the rules engine independent from UI.
- Keep AI selection independent from round resolution.
- Keep all online match decisions authoritative on the server.
- Keep external services within free-tier constraints; do not enable paid services.
- Test each change before considering it complete.
- Update this document after material project changes.
