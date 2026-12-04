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
- [ ] Verify a clean install from a committed lockfile.
- [ ] Verify formatting, lint, test and production build in CI.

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

## Phase 3 — Rules engine and local duel

- [x] Define strongly typed element IDs.
- [x] Implement the full 5 × 5 matchup matrix.
- [x] Add tests for all 25 ordered matchups.
- [x] Test two wins, two losses and one draw per element.
- [x] Test reciprocal outcomes.
- [x] Implement round resolution.
- [x] Implement a first-to-3 local match.
- [x] Implement tie handling.
- [x] Alternate the player who selects first between rounds.
- [x] Reject duplicate and out-of-phase selections.
- [x] Add local two-player pass-and-play flow with hidden first selection.
- [ ] Confirm all tests and build pass in GitHub Actions.

## Phase 4 — Online 1v1

- [ ] Select matchmaking model.
- [ ] Add Cloudflare Worker API.
- [ ] Add authoritative match state using Durable Objects or a justified alternative.
- [ ] Use WebSockets for live events if required.
- [ ] Persist match results only after server resolution.
- [ ] Prevent duplicate submissions and replayed actions.
- [ ] Handle disconnect, reconnect and abandoned games.
- [ ] Test two independent browser sessions.

## Phase 5 — Accounts and persistence

- [ ] Define account/authentication approach.
- [ ] Add D1 schema only when required.
- [ ] Store profiles and public identifiers.
- [ ] Store match summaries.
- [ ] Add data retention and privacy decisions.
- [ ] Keep personal data minimal.

## Phase 6 — Statistics and psychology layer

- [ ] Compute element usage counts.
- [ ] Compute win/loss/draw rates.
- [ ] Keep lifetime and recent statistics separate.
- [ ] Show recent selections with timestamps/round context.
- [ ] Mark automatic or forfeited selections explicitly.
- [ ] Avoid presenting tiny samples as reliable tendencies.

## Phase 7 — Competitive systems

- [ ] Select and test a rating model.
- [ ] Add rating history.
- [ ] Add seasonal rankings.
- [ ] Add streaks and personal records.
- [ ] Add tournament support only after match reliability is established.

## Phase 8 — Quality and release

- [ ] Review dependency audit findings.
- [ ] Test concurrent matches and failure cases.
- [ ] Verify Cloudflare free quotas.
- [ ] Configure production deployment.
- [ ] Perform small closed playtest.
- [ ] Review rematch rate and player comprehension.
- [ ] Publish only after core reliability is demonstrated.

## Release principle

The first public prototype should prove that the core duel is understandable, fair, responsive and replayable. Advanced competition and account features must not delay that proof.