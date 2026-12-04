# DUEL OF FIVE

A simultaneous-selection 1v1 strategy game built around five elements, opponent reading and adaptive play.

## Product

Each player secretly chooses one of five elements. Every element defeats exactly two others, loses to exactly two and draws against itself.

## Current prototype — UI foundation

The first visual flow contains a home screen with one mode (Duel classique), plus a duel entry screen with local element selection. All five blobs share the same shape and proportions; only their color changes. Matchmaking and live simultaneous play are not connected yet.

## Visual direction

Glossy gel/blob mascots sharing one silhouette across five colors, paired with a tactile fluffy interface. See [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) and [docs/UI_SCREENS.md](docs/UI_SCREENS.md).

## Documentation

- [Design system](docs/DESIGN_SYSTEM.md)
- [Initial UI screens](docs/UI_SCREENS.md)
- [Game rules](docs/GAME_RULES.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Project state](docs/PROJECT_STATE.md)

## Planned stack

React + TypeScript + Vite, with Cloudflare for hosting and future backend services. The next engineering milestone is to verify the visual flow and implement the tested five-element rules engine.

## License

No license has been selected yet. Do not assume the project is open-source licensed solely because the repository is public.