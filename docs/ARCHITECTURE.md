# DUEL OF FIVE — Technical architecture

## Current implementation

- React + TypeScript + Vite frontend.
- Element metadata in `src/game/elements.ts`.
- Pure rules and match state machine in `src/game/duel.ts`.
- Explicit 5 × 5 result matrix with all 25 ordered matchups.
- First-to-3 local pass-and-play mode on one device.
- Vitest tests in `src/game/duel.test.ts` and `src/game/elements.test.ts`.
- CSS design tokens and fluffy visual styles in `src/styles/`.
- The local match is client-side only; no Cloudflare backend is configured.

## Architecture principles

1. The rules engine is pure and independent from React.
2. Element identifiers and matchup data have one canonical source.
3. UI components receive typed data and callbacks; they do not decide winners.
4. In online play, the server must own match state and resolve both submissions.
5. Persistent storage is introduced only when accounts or durable history require it.
6. Keep the first build small and free-tier compatible.

## Current source layout

```text
src/
  app/
    App.tsx
  components/
    BlobMascot.tsx
  game/
    elements.ts
    elements.test.ts
    duel.ts
    duel.test.ts
  styles/
    tokens.css
    global.css
```

## Local match state machine

- `selecting`: the active local player chooses one element.
- `handoff`: the first choice is stored but not rendered; the device is passed to the other player.
- `round-complete`: both choices are revealed, the matrix resolves the round, and the score updates.
- `finished`: a player reaches the target score.

The first player alternates between rounds. Draws do not increment the score. The engine rejects invalid IDs, duplicate submissions and invalid phase transitions.

### Local trust boundary

The handoff hides the first choice from ordinary on-screen view, but both choices and the match state exist in the browser's memory. This is acceptable only for a local prototype. It is not secure against browser inspection or client tampering.

## Proposed Cloudflare services

### Static frontend

Cloudflare Pages or Workers Static Assets. Pick one deployment model and document it before configuring CI.

### API and authoritative match state

Cloudflare Workers for API entry points. Durable Objects are a candidate for one authoritative state object per live match. WebSockets can carry state updates where realtime interaction is required.

Do not introduce a separate realtime service until a prototype shows it is necessary.

### Persistence

Cloudflare D1 is a candidate for account/profile metadata, match summaries and aggregate statistics. Do not store live ephemeral state in D1 when an authoritative in-memory match object is more appropriate.

## Online trust boundaries

- Never trust a client-provided winner or score.
- Accept one selection per player per round.
- Do not reveal either submitted choice until both are locked or the round times out.
- Validate match membership on every command.
- Validate submitted element IDs on the server.
- Make commands idempotent where possible.
- Use server time for deadlines.
- Do not allow clients to overwrite opponent selection.
- Persist completed results from server-resolved state only.

## Deployment and configuration

- No production secrets in the repository.
- Keep local environment examples free of credentials.
- Configure Cloudflare secrets using the dashboard or Wrangler secret mechanism.
- Avoid paid plan upgrades or paid add-ons.
- Document quota assumptions and alert before any paid resource is enabled.

## Open decisions

- Authentication provider/flow.
- Matchmaking queue architecture.
- Durable Object lifecycle and pricing/quotas.
- Match reconnect policy.
- Final thematic matchup mapping.
- Final rating algorithm.
- Data retention and account deletion behavior.