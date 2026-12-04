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

React + TypeScript + Vite, with Cloudflare Pages for hosting and Cloudflare services considered for future online backend functionality.

## Cloudflare deployment

The production target is Cloudflare Workers Builds. Connect this repository in the Cloudflare dashboard and configure:

- Production branch: `main`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Preview command: `npx wrangler versions upload` (only configure if the project preview workflow is enabled and verified)

The committed `wrangler.jsonc` serves the Vite `dist/` output as static assets and enables SPA fallback. The first deployment requires the repository owner to authorize GitHub and select the Cloudflare account in the dashboard. Do not add account IDs, API tokens or other secrets to this repository.

## License

No license has been selected yet. Do not assume the project is open-source licensed solely because the repository is public.
