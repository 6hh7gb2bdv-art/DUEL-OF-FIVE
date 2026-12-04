# DUEL OF FIVE — Roadmap

## Phase 0 — Product and design foundation

- [x] Define product concept.
- [x] Define five element identities.
- [x] Record fluffy visual direction.
- [x] Define design tokens and component language.
- [x] Define responsive and accessibility constraints.
- [ ] Confirm the final matchup matrix.
- [ ] Confirm match formats and timeout behavior.

## Phase 1 — Repository and frontend scaffold

- [x] Initialize React + TypeScript + Vite.
- [x] Add formatting and linting configuration.
- [x] Add Vitest configuration.
- [x] Add a basic GitHub Actions workflow.
- [x] Create CSS token layer.
- [x] Add a basic app shell placeholder.
- [ ] Add package lockfile and run clean install.
- [ ] Verify development and production build.
- [ ] Verify CI results.

## Phase 2 — Initial visual flow

- [x] Build home screen.
- [x] Show exactly one mode: Duel classique.
- [x] Add one primary action to access the duel.
- [x] Build duel entry / element selection screen.
- [x] Implement local element selection and confirmation preview.
- [x] Add back navigation to home.
- [x] Use one shared blob component with five color variants.
- [x] Add mobile responsive layout and reduced-motion handling.
- [ ] Replace CSS mascot placeholders with final transparent blob assets.
- [ ] Validate screens in a browser at mobile and desktop sizes.

## Phase 3 — Rules engine

- [ ] Confirm and approve a consistent 5-element matchup matrix.
- [ ] Define strongly typed element IDs.
- [ ] Implement matchup matrix in one canonical module.
- [ ] Test all 25 matchup pairs.
- [ ] Assert each element has exactly two wins, two losses and one draw.
- [ ] Implement round resolution.
- [ ] Implement match scoring (first to 3 / first to 5).
- [ ] Implement tie handling.
- [ ] Implement timeout and disconnect policy.
- [ ] Keep engine pure and UI-independent.

## Phase 4 — Local playable prototype

- [ ] Implement full round sequence and simultaneous reveal simulation.
- [ ] Show round outcome and updated score.
- [ ] Show match victory.
- [ ] Add rematch and reset.
- [ ] Test mobile and desktop interaction.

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

- [ ] Complete unit and integration test coverage for core rules.
- [ ] Test concurrent matches and failure cases.
- [ ] Run dependency and security checks.
- [ ] Verify Cloudflare free quotas.
- [ ] Configure production deployment.
- [ ] Perform small closed playtest.
- [ ] Review rematch rate and player comprehension.
- [ ] Publish only after core reliability is demonstrated.

## Release principle

The first public prototype should prove that the core duel is understandable, fair, responsive and replayable. Advanced competition and account features must not delay that proof.