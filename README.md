# DUEL OF FIVE

A five-element competitive duel built around secret choices, anticipation and adaptive play.

## Current prototype

The home screen offers one mode: Duel classique. The current playable build supports two players passing one device: each selects an element privately, the choices are revealed after both submissions, and the first player to three points wins. The player who starts first alternates each round.

Online matchmaking and secure server-authoritative multiplayer are not connected yet.

## Rules and engine

Each element defeats exactly two others, loses to exactly two, and draws against itself. The full 25-pair matrix and typed match state machine live in `src/game/duel.ts`.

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

React + TypeScript + Vite, with Cloudflare for hosting and future backend services.

## License

No license has been selected yet. Do not assume the project is open-source licensed solely because the repository is public.