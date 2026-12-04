# DUEL OF FIVE

A five-element competitive duel built around secret choices, anticipation and adaptive play.

## Current prototype

The current development priority is solo play: one player competes against an AI on a single device. The player selects one element, the AI selects one independently, both choices are revealed together, and the first to three points wins.

There is no local two-player pass-and-play mode. Online human-versus-human matches on separate devices are planned for a later milestone.

The current AI selects uniformly at random from the five elements. Difficulty levels and adaptive strategies are not implemented yet.

## Rules and engine

Each element defeats exactly two others, loses to exactly two, and draws against itself. The full 25-pair matrix and typed match state live in `src/game/duel.ts`. AI selection is isolated in `src/game/ai.ts`.

## Visual direction

Five blobs share one silhouette and proportions, differentiated by color. The interface uses a tactile fluffy visual language. See [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) and [docs/UI_SCREENS.md](docs/UI_SCREENS.md).

## Documentation

- [Design system](docs/DESIGN_SYSTEM.md)
- [Initial UI screens](docs/UI_SCREENS.md)
- [Game rules](docs/GAME_RULES.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Project state](docs/PROJECT_STATE.md)

## Planned stack

React + TypeScript + Vite. The solo frontend is deployed as static assets on Cloudflare Workers; Cloudflare services may support a future online backend.

## Cloudflare deployment

The current production Worker has already been deployed manually. To enable automatic Git-connected deployments, connect that existing Worker through Cloudflare Workers Builds rather than creating a second Worker:

1. Open Cloudflare Dashboard → Workers & Pages → select the existing production Worker.
2. Open Settings → Builds → Connect and authorize the GitHub integration if prompted.
3. Select repository `6hh7gb2bdv-art/DUEL-OF-FIVE` and production branch `main`.
4. Set build command `npm run build` and deploy command `npx wrangler deploy`.

The committed `wrangler.jsonc` serves Vite's `dist/` output as static assets and enables SPA fallback. Its Worker name is currently `duel-of-five`. Cloudflare requires this value to match the existing Worker's name exactly; if the deployed Worker has a different name, update the `name` field before connecting Builds. Do not create a duplicate Worker to work around a name mismatch.

The repository does not need Cloudflare account IDs, API tokens or deployment secrets for this Git integration. The repository owner must authorize the GitHub app in Cloudflare's dashboard.

## License

No license has been selected yet. Do not assume the project is open-source licensed solely because the repository is public.
