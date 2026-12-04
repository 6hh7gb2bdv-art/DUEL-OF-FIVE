# DUEL OF FIVE — Technical architecture

## Current implementation

- React + TypeScript + Vite frontend.
- Element metadata in `src/game/elements.ts`.
- Pure rules and match state machine in `src/game/duel.ts`.
- Explicit 5 × 5 result matrix with all 25 ordered matchups.
- Solo mode: one human versus a local AI opponent.
- AI element selection in `src/game/ai.ts`, currently uniformly random.
- Vitest tests for the rules engine and AI selection.
- CSS design tokens and fluffy visual styles in `src/styles/`.
- No backend or online multiplayer is configured.

## Architecture principles

1. The rules engine is pure and independent from React.
2. Element identifiers and matchup data have one canonical source.
3. UI components receive typed data and callbacks; they do not decide winners.
4. AI selection is separate from round resolution and the presentation layer.
5. In online play, the server must own match state and resolve both submissions.
6. Persistent storage is introduced only when accounts or durable history require it.
7. Keep the first build small and free-tier compatible.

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
    ai.ts
    ai.test.ts
  styles/
    tokens.css
    global.css
```

## Solo match flow

- The human selects one element.
- The AI selects one element independently.
- Both choices are committed together through `resolveMatchRound`.
- The pure engine resolves the outcome, updates the score and determines whether the match is complete.
- The match ends when either side reaches the target score.
- A draw awards no points.

The AI currently uses uniform random selection. The random source is injectable so tests can cover all five outcomes deterministically. AI difficulty is intentionally separate from the matchup matrix.

## Online trust boundaries (future)

- Never trust a client-provided winner or score.
- Accept one selection per player per round.
- Do not reveal either submitted choice until both are locked or the round times out.
- Validate match membership on every command.
- Validate submitted element IDs on the server.
- Make commands idempotent where possible.
- Use server time for deadlines.
- Do not allow clients to overwrite opponent selection.
- Persist completed results from server-resolved state only.

## Proposed Cloudflare services

### Static frontend

Cloudflare Pages is a suitable host for the Vite frontend. Build command: `npm run build`; output directory: `dist`.

### Online API and authoritative match state

Cloudflare Workers for API entry points. Durable Objects are a candidate for one authoritative state object per live match. WebSockets can carry state updates where realtime interaction is required.

### Persistence

Cloudflare D1 is a candidate for account/profile metadata, match summaries and aggregate statistics. Do not store live ephemeral state in D1 when an authoritative in-memory match object is more appropriate.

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
- AI difficulty model.
- Final rating algorithm.
- Data retention and account deletion behavior.
