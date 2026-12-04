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

## Tests

- Exhaustive tests over all 25 ordered matchups.
- Matrix balance and reciprocity tests.
- Runtime validation for unknown element IDs.
- Match initialization and target-score validation.
- Round resolution, draw scoring, match completion and invalid transition tests.
- AI selection tests for all five element buckets and invalid random values.
- Previous verified run: 42 tests passed and Vite production build succeeded on an earlier engine commit. The new AI tests and solo UI require the current-head CI run to complete before this state is fully validated.

## Current limitations

- The AI is random and does not adapt to player behavior.
- Difficulty levels are not implemented.
- Online matchmaking, server-authoritative state, accounts, persistence and ranked play are not implemented.
- Cloudflare Pages has not been connected to the repository yet.
- npm install previously reported three dependency audit findings (one moderate and two critical); these require a targeted review before release.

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
