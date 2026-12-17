# NEON OVERDRIVE — Project Specification & System Architecture

> **Build Version:** v5 (Modular Architecture, 5-Sector Campaign, Warblade Armory, Reactive Synthwave)  
> **Tech Stack:** Vanilla JavaScript (ES6+), HTML5 Canvas 2D (Custom Pseudo-3D Software Renderer), Web Audio API (Zero external assets or libraries).  
> **Hosting:** Static hosting (fully compatible with GitHub Pages and local `file://` execution).

---

## 1. Core Design Pillars & Non-Negotiable Constraints

Any future code changes or feature additions **must** adhere to these architectural principles:

1. **Zero External Assets (100% Procedural):** Do not introduce external `.mp3`, `.wav`, `.png`, `.obj` files, or third-party libraries (such as Three.js). All 3D geometry is mathematically projected onto a 2D Canvas, and all music/SFX are synthesized in real time via the Web Audio API.
2. **Classic Script Loading (No `type="module"`):** JavaScript files are loaded synchronously in `index.html` via standard `<script src="...">` tags sharing the global namespace. This ensures compatibility with both GitHub Pages (relative paths without leading `/`) and direct local double-click execution (`file://`) without CORS errors.
3. **On-Demand Speed Control:** The ship's base cruising speed (`cruising speed`) **must not** passively scale up with distance traveled, sector progression, or loop cycles (`CYKL 2+`). Burst acceleration is triggered exclusively on player demand via **TURBO** or **Boost Pads**. Difficulty scales tactically through wave patterns, sector mechanics, and Boss HP.
4. **Unified Soundtrack Across All Ships:** Selecting a ship in the Hangar changes 3D mesh geometry, flight stats, and weapon configuration, but **does not** alter the background music track. Music is driven strictly by the **Sector** and **Armory upgrades**.
5. **Deep Audio-Gameplay Coupling:** In-game events (plasma fire, banking turns, near-misses, critical shield state, collisions, and shop purchases) directly alter the synthesizer's arrangement, harmony, rhythm, and filters.
6. **UI Language Preservation:** All player-facing UI strings, HUD labels, shop descriptions, and sector titles are written in **Polish** (e.g., *"Zbrojownia Orbitalna"*, *"Dopalacz Jonowy"*, *"Brama Fazowa"*). Keep all UI text in Polish unless explicitly asked to localize the game.

---

## 2. File Structure & Responsibilities

Runtime files reside in the root directory alongside these Markdown specs:

| File | Approx. Size | Role & Contents |
| :--- | :--- | :--- |
| `index.html` | ~15 KB | DOM skeleton: game Canvas, HUD (score, credits `₵`, shields, plasma energy, turbo, EMP `[Q]`), 3D Hangar, Inter-Level Armory (Shop), Pause menu, Game Over screen (Ranks + TOP 5). Loads classic scripts in strict order: `audio-presets.js` → `audio.js` → `models.js` → `game-config.js` → `game-state.js` → `game.js` → `game-debug.js`. |
| `style.css` | ~32 KB | Neon UI styling (CSS Variables), mobile touch controls responsiveness, 5×2 Armory grid layout, HUD animations. |
| `audio-presets.js` | — | Procedural, data-only sector presets and shared defaults in `window.GameAudioPresets`; no external assets or modules. |
| `audio.js` | ~86 KB | `SynthwaveAudio` class — Web Audio API engine, 16-step sequencer, procedural SFX generator, reactive music layers, and preset-driven synthesis. |
| `models.js` | ~18 KB | `SHIPS` configuration (`INTERCEPTOR`, `PHANTOM`, `TITAN`) and 3D polygon mesh builders for each fighter. |
| `game.js` | ~371 KB | Main `requestAnimationFrame` loop, state machine (`state.mode`), 3D projection renderer, track physics, `ZONES` definitions, Boss AI, Armory (`SHOP_ITEMS`), and wave director. |

---

## 3. State Machine (`state.mode` in `game.js`)

The game operates on a finite state machine:
* `'HANGAR'` — Start screen featuring a rotating 3D preview of the selected ship and ship selection controls.
* `'PLAYING'` — Active highway run or Sector Guardian (Boss) battle.
* `'PAUSED'` — Pauses simulation logic and filters/mutes audio (`[P]` or `[Esc]`).
* `'BOSS_CLEAR'` — Brief (`1.15s`) post-boss explosion and track-clearing sequence before docking at the shop.
* `'SHOP'` — Inter-level Orbital Armory (*"Zbrojownia Orbitalna"*). The ship cruises on autopilot in the background while the synthesizer plays the clean backing track of the upcoming sector.
* `'WARP'` — `3.5s` Hyperspace Tunnel transition after leaving the Armory, introducing the next sector.
* `'GAMEOVER'` — Run summary, Rank calculation (`D` through `S`), and `localStorage` TOP 5 high-score persistence.

---

## 4. 8-Sector Campaign & Unique Mechanics (`ZONES` in `game.js`)

**Campaign order:** OUTRUN SUNSET → CYBER METROPOLIS → CRIMSON CORE → SOLAR FLARE → EMERALD MATRIX → QUANTUM GRID → POLICE LOCKDOWN → ASTRAL VOID.

### Sector 7: `POLICE LOCKDOWN`
* **Status:** `ZONES[6]`; Slot 7 in the current 8-sector campaign.
* **Aesthetics:** Ciemny granat/grafit z błękitnymi sygnaturami i ostrzegawczą czerwienią/pomarańczem; ostre policyjne pryzmaty i skanery bez `ctx.shadowBlur`.
* **Mechanics:** Skanery Policyjne i Laserowe Bariery, plus lokalne strefy przegrzania po kolizjach/trafieniach.
* **Audio:** Nowa twarda baza pościgowa 138 BPM, zsynchronizowana z `quarterBeat`, z zachowanymi warstwami `shaker/counterpoint/shimmer`.

### Sector 4 reskin: `SOLAR FLARE`
* **Status:** `ZONES[3]` (Slot 4).
* **Aesthetics & Audio:** Dark gold, deep brown and warm amber palette with high contrast. The sector uses the CRIMSON CORE Reactors/Geysers mechanic, a 138 BPM reactive soundtrack and sharper/slimmer procedural geometry.
* **Visual finish:** The horizon includes a gold synthwave sun with horizontal cutouts and a serrated amber corona. Obstacles use slim solar prisms, spiked pylons and double warm outlines; geysers render as narrow golden light columns with coronal bursts.
* **Unique Mechanic — Solar Chain Reactors:** Compact unstable crystal reactors trigger chain explosions across neighboring obstacles. Slim gold monoliths and sharp wedge barriers replace the heavier Crimson Core silhouettes.
* **Unique Mechanic — Solar Geysers:** Vertical amber flare pillars and warning bubbles remain synchronized to `audio.quarterBeat`.
* **Boss — `FLARE-0`:** Dedicated gold/amber Solar Boss variant with a bright core and narrow flaring wing modules.

### Sector 6 reskin: `QUANTUM GRID`
* **Status:** `ZONES[5]` (Slot 6).
* **Aesthetics & Audio:** Głęboki kobalt i ciemny fiolet z jasnymi akcentami cyjanu i magentowej purpury. W tle horyzontu widoczna jest cyfrowa brama z rombową siatką.
* **Unique Mechanic — Quantum Phase Gates:** Bramy aktywują fazowy tryb przenikania i współpracują z szybkimi blokami Glitch ustawianymi na quarter-beat.
* **Unique Mechanic — Quantum Glitch Blocks:** Przeszkody są rombami/sześcianami w siatce, przełączającymi stan otwarty i zaszyfrowany wraz z pulsem utworu.
* **Audio:** 140 BPM, baza EMERALD MATRIX z ostrzejszym filtrem, przebiegami kwadratowymi i krótszymi obwiedniami.

After clearing Sector 8 (`ASTRAL VOID`), `state.cycle` increments (`CYKL 2`, `CYKL 3`...) and the campaign loops back to Sector 1 with increased obstacle/Boss durability (while keeping base cruising speed constant).

### Sector 1: `OUTRUN SUNSET`
* **Aesthetics & Audio:** Classic OutRun sunset (magenta/cyan/orange), 118 BPM.
* **Unique Mechanic — Vault Drones (UI: `💰 SKARBIEC`):** Armored gold convoy drones weaving ahead of the player at `66%` of player cruising speed. Each plasma hit spills collectible gold coins onto the track (`+8 ₵`), and destroying the drone awards a jackpot (`+65 ₵ × cycle`).
* **Boss 1:** Sector 1 Guardian (standard projectile volleys and lane shifts).

### Sector 2: `CYBER METROPOLIS`
* **Aesthetics & Audio:** Nocturnal neon metropolis (purple/cyan/skyscrapers), 128 BPM.
* **Unique Mechanic A — Laser Barriers (UI: `◈ EMITER BARIERY ◈`):** Horizontal laser beams spanning 2 adjacent lanes. Center shots ricochet; shooting either of the **2 green side emitters** disables the entire barrier (`+38 ₵`).
* **Unique Mechanic B — Police Scanners (UI: `📡 SKANER`):** Sweeping overhead searchlight cones. Entering a beam drains `-38%` plasma energy and `-15%` Turbo charge (unless plowing through with active `TURBO`).
* **Boss 2:** Sector 2 Guardian.

### Sector 3: `CRIMSON CORE`
* **Aesthetics & Audio:** Volcanic core (crimson/ember/lava fissures), 132 BPM.
* **Unique Mechanic A — Chain-Reaction Reactors (UI: `💥 ŁAŃCUCH`):** Shooting an unstable crystal triggers a shockwave that destroys all nearby obstacles (including gray armored monoliths) for bonus credits.
* **Unique Mechanic B — Beat-Synced Magma Geysers:** Synchronized to `audio.quarterBeat`. Dormant/safe for 2 beats, flashing warning on beat 3, erupting into a vertical fire pillar on beat 4.
* **Boss:** `OMEGA-III` (multi-module dreadnought with destructible wing generators).

### Sector 5: `EMERALD MATRIX`
* **Aesthetics & Audio:** Digital matrix (emerald green/black/Cybersphere), 132 BPM Acid/Goa Synthwave with a `303` bassline.
* **Unique Mechanic A — Phase-Shift Gates (UI: `🌀 BRAMA FAZOWA`):** Flying through a gate activates **Matrix Ghost Mode (`state.phaseShiftTimer`)** for `2.6s` — the ship turns translucent, gains a slight speed boost, and passes collision-free through *Firewall* walls and obstacles, earning bonus score and `+10 ₵` per phased object.
* **Unique Mechanic B — Beat-Synced Glitch Blocks:** Toggle every 2 quarter-beats in sync with the `303` bassline between **open/vulnerable (green)** and **armored/encrypted (red)**.
* **Boss:** `VIPER-IV • FANTOM MATRYCY` (agile interceptor performing double lane-dashes).

### Sector 8: `ASTRAL VOID` (Cycle Finale)
* **Aesthetics & Audio:** Cosmic void (gold/violet/Black Hole with accretion disk), 136 BPM Space-Synthwave.
* **Unique Mechanic A — Gravity Wells (UI: `🌀 WIR GRAWITACJI`):** Lateral mini-singularities pulling the ship sideways. Counter-steering out of the pull awards a **Gravity Assist** (`+30 ₵`, `+18%` Turbo); activating `TURBO` negates gravitational pull completely.
* **Unique Mechanic B — Astral Meteors:** Fall diagonally from the sky toward a marked target ring on the asphalt; shooting a meteor mid-air awards `+22 ₵`.
* **Cycle Finale Boss:** `CHRONOS PRIME • WŁADCA OSOBLIWOŚCI` (3-module final boss protected by orbiting Spacetime Pylons).

---

## 5. Orbital Armory (Warblade-Style Shop — `SHOP_ITEMS`)

5×2 grid layout (10 cards, hotkeys `[1]`–`[0]`). Economy is balanced around a fixed base coin value (`6 ₵`) scaled exclusively by Magnet and Collector upgrades.

| Key | Module Name (UI Polish) | Max Lvl | Costs (`₵`) | Gameplay & Audio Effect |
| :--- | :--- | :---: | :--- | :--- |
| **`[1]`** | Kondensatory Plazmy | 5 | `450, 900, 1600, 2600, 4000` | Increases plasma damage, fire rate, and energy regen. **Lvl 1 permanently unlocks audio layer `counterpoint`.** Lvl 3+ adds a central Hyper-Barrel. |
| **`[2]`** | Dopalacz Jonowy | 5 | `420, 860, 1500, 2450, 3800` | Increases handling (`+12%/lvl`), Turbo duration, and recharge speed. **Lvl 1 permanently unlocks audio layer `shaker`.** |
| **`[3]`** | Generator Pancerza | 5 | `520, 1050, 1850, 2900, 4400` | Adds `+1` permanent max Shield segment per level + Over-Shield. **Lvl 1 permanently unlocks audio layer `shimmer`.** |
| **`[4]`** | Rdzeń Magnetyczny | 5 | `380, 780, 1400, 2250, 3500` | Passive coin magnet range across adjacent lanes + coin credit multiplier. |
| **`[5]`** | Rozszczepiacz Wiązki | 3 | `650, 1350, 2400` | Lvl 1: angled side cannons; Lvl 2: permanent Trident; Lvl 3: 4-beam fan (Trident Power-Up upgrades to 5 beams). |
| **`[6]`** | Głowice Przebijające | 3 | `600, 1250, 2200` | Lvl 1: pierces green reactors; Lvl 2: **Armor-Breaker** (destroys gray monoliths); Lvl 3: Hyper-Pierce (2 targets). |
| **`[7]`** | Kolektor Kredytów | 3 | `500, 1100, 2000` | `+25% / +50% / +75%` bonus to all earned credits `₵` and extended Combo timer. |
| **`[8]`** | Pełny Serwis & Tarcza | ∞ | `240` (scaled) | Restores all damaged Shield segments to 100% and applies a fresh Over-Shield. |
| **`[9]`** | Bomba EMP / Super-Nova | Max 2 | `600` | Purchases a tactical charge triggered mid-flight via **`[Q]`** (clears all obstacles ahead and heavily damages Bosses). |
| **`[0]`** | Transfer na Wynik | ∞ | `500` | Converts surplus `500 ₵` into an immediate **`+7 500 × cycle PKT`** score boost (for chasing Rank S). |