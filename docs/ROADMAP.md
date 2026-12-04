# DUEL OF FIVE — Roadmap

## Phase 0 — Product and design foundation

- [x] Define product concept.
- [x] Define five element identities.
- [x] Record fluffy visual direction.
- [x] Define design tokens and component language.
- [x] Define responsive and accessibility constraints.
- [ ] Confirm the final thematic matchup mapping.
- [x] Define the provisional balanced matchup matrix.

## Phase 1 — Repository and frontend scaffold

- [x] Initialize React + TypeScript + Vite.
- [x] Add formatting and linting configuration.
- [x] Add Vitest configuration.
- [x] Add a GitHub Actions workflow.
- [x] Create CSS token layer.
- [x] Add a basic app shell.
- [ ] Commit and verify a reproducible dependency lockfile.
- [ ] Verify formatting, lint, tests and production build on the current main commit.

## Phase 2 — Initial visual flow

- [x] Build home screen.
- [x] Show exactly one mode: Duel classique.
- [x] Add one primary action to access the duel.
- [x] Build duel entry / element selection screen.
- [x] Use one shared blob component with five color variants.
- [x] Keep all five hero blobs identical in scale and geometry.
- [x] Add mobile responsive layout and reduced-motion handling.
- [ ] Replace CSS mascot placeholders with final transparent blob assets.
- [x] Preserve the existing visual system while adding game interactions.

## Phase 3 — Solo mode against AI

- [x] Define strongly typed element IDs.
- [x] Implement the full 5 × 5 matchup matrix.
- [x] Add tests for all 25 ordered matchups.
- [x] Test two wins, two losses and one draw per element.
- [x] Test reciprocal outcomes.
- [x] Implement simultaneous round resolution.
- [x] Implement a first-to-3 solo match.
- [x] Implement tie handling.
- [x] Add a local AI opponent with uniform random selection.
- [x] Keep AI selection independent from the rules engine.
- [x] Reveal both choices only after the player confirms.
- [x] Add score, next round and replay flows.
- [x] Remove local two-player pass-and-play.
- [x] Add unit tests for AI selection and solo UI flow.
- [ ] Verify all checks on the current main commit.
- [ ] Decide whether AI difficulty levels are required.

## Phase 4 — Cloudflare Workers deployment

- [ ] Connect the GitHub repository to Cloudflare Workers Builds.
- [ ] Select `main` as the production branch.
- [ ] Configure build command `npm run build` and deploy command `npx wrangler deploy`.
- [ ] Review the generated Wrangler configuration and ensure SPA fallback is enabled.
- [ ] Deploy the static solo app to its `workers.dev` preview/production URL.
- [ ] Verify production build and mobile access.
- [ ] Confirm free-tier limits; do not enable paid services.

## Phase 5 — Online 1v1

- [ ] Select matchmaking model.
- [ ] Add Cloudflare Worker API.
- [ ] Add authoritative match state using Durable Objects or a justified alternative.
- [ ] Use WebSockets for live events if required.
- [ ] Persist match results only after server resolution.
- [ ] Prevent duplicate submissions and replayed actions.
- [ ] Handle disconnect, reconnect and abandoned games.
- [ ] Test two independent browser sessions.

## Phase 6 — Accounts and persistence

- [ ] Define account/authentication approach.
- [ ] Add D1 schema only when required.
- [ ] Store profiles and public identifiers.
- [ ] Store match summaries.
- [ ] Add data retention and privacy decisions.
- [ ] Keep personal data minimal.

## Phase 7 — Statistics and psychology layer

- [ ] Compute element usage counts.
- [ ] Compute win/loss/draw rates.
- [ ] Keep lifetime and recent statistics separate.
- [ ] Show recent selections with timestamps/round context.
- [ ] Mark automatic or forfeited selections explicitly.
- [ ] Avoid presenting tiny samples as reliable tendencies.

## Phase 8 — Competitive systems

- [ ] Select and test a rating model.
- [ ] Add rating history.
- [ ] Add seasonal rankings.
- [ ] Add streaks and personal records.
- [ ] Add tournament support only after match reliability is established.

## Phase 9 — Quality and release

- [ ] Review dependency audit findings.
- [ ] Test concurrent matches and failure cases.
- [ ] Verify Cloudflare free quotas.
- [ ] Perform small closed playtest.
- [ ] Review rematch rate and player comprehension.
- [ ] Publish only after core reliability is demonstrated.

## Release principle

The first public prototype should prove that the solo duel is understandable, fair, responsive and replayable. Online competition and account features must not delay that proof.
