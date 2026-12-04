# DUEL OF FIVE — Technical architecture

## Current stage

This document describes the intended architecture. It is not evidence that the services have been provisioned or deployed.

## Architecture principles

1. The rules engine is pure and independent from React.
2. Element identifiers and matchup data have one canonical source.
3. UI components receive typed data and callbacks; they do not decide winners.
4. In online play, the server owns match state and resolves both submissions.
5. Persistent storage is introduced only when accounts or durable history require it.
6. Keep the first build small and free-tier compatible.

## Proposed frontend

- React
- TypeScript
- Vite
- CSS variables for visual tokens
- Vitest for rules and component-adjacent tests

Suggested structure:

```text
src/
  app/
  components/
    fluffy/
    mascot/
  features/
    match/
    lobby/
    profile/
  game/
    elements.ts
    matchup.ts
    resolve-round.ts
    score-match.ts
  styles/
    tokens.css
    global.css
```

## Proposed Cloudflare services

### Static frontend

Cloudflare Pages or Workers Static Assets. Pick one deployment model and document it before configuring CI.

### API and authoritative match state

Cloudflare Workers for API entry points. Durable Objects are a candidate for one authoritative state object per live match. WebSockets can carry state updates where realtime interaction is required.

Do not introduce a separate realtime service until a prototype shows it is necessary.

### Persistence

Cloudflare D1 is a candidate for account/profile metadata, match summaries and aggregate statistics. Do not store live ephemeral state in D1 when an authoritative in-memory match object is more appropriate.

## Trust boundaries

- Never trust a client-provided winner or score.
- Accept one selection per player per round.
- Do not reveal either submitted choice until both are locked or the round times out.
- Validate match membership on every command.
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
- Final rating algorithm.
- Data retention and account deletion behavior.
