# AI Agent Instructions — NEON OVERDRIVE

Before modifying any code in this repository, **read `PROJECT_SPEC.md` and `AUDIO_AND_SYSTEMS.md` in full** and strictly adhere to all architectural, performance, and gameplay constraints:

1. **No ES Modules (`type="module"`):** Keep classic synchronous `<script src="...">` loading in `index.html` so the game works both on GitHub Pages and via local `file://`.
2. **100% Procedural:** Do not add external audio/image assets or third-party JS dependencies.
3. **Constant Cruising Speed:** Never add passive speed scaling across distance, sectors, or cycles. Speed increases only on player demand (`TURBO` or `Boost Pads`).
4. **Canvas 2D 60 FPS Guardrail:** Never introduce `ctx.shadowBlur` in per-frame entity rendering loops.
5. **Polish UI Text:** Keep all in-game UI labels, HUD indicators, shop items, and sector titles in Polish unless explicitly instructed otherwise.
6. **Keep Docs Updated:** Whenever you add a new sector, ship, shop module, or core mechanic, update `PROJECT_SPEC.md` and `AUDIO_AND_SYSTEMS.md` in the same commit.