# NEON OVERDRIVE — Audio Engine (`audio.js`) & Extension Guide

## 1. `SynthwaveAudio` Engine Architecture (`audio.js`)

The audio engine runs on the browser's dedicated real-time Web Audio thread using a lookahead scheduler (`lookahead = 25ms`, `scheduleAheadTime = 0.12s`).

### Signal Routing & Performance Constraints

To maintain a locked **60 FPS** without audio crackling or garbage-collection spikes, audio nodes are shared:

* **Shared Buses:** Oscillators and noise buffers route into a shared master lowpass filter (`this.musicFilter`, `BiquadFilterNode`) or directly into the summing bus.
* **Music Level:** `audio.musicVolume` (default `0.42`) controls `this._musicVolumeGain` immediately before the limiter. Dry music, preset kick/sub/chords, hats, and delay return share this gain, preserving their relative balance; SFX routed through the music filter receive makeup gain, while direct SFX and snare fills remain unaffected. Set `audio.musicVolume = 0.5` to raise it smoothly.
* **Master Limiter (`DynamicsCompressorNode`):** Inserted immediately before `this.masterGain` (`threshold: -14dB, ratio: 12:1`) to prevent clipping when all musical layers, Boss explosions, and plasma volleys fire simultaneously.
* **Shared Pitch-Bend (`ConstantSourceNode`):** Rather than automating dozens of individual oscillators every frame, a single `detuneSource` connects to the `.detune` input of active melodic voices—driving smooth pitch-bends during sharp turns and the **DJ Tape-Stop** effect on collisions.

### Preset Library & Runtime Switching

`index.html` loads `audio-presets.js` immediately before `audio.js`. The data-only library exposes `window.GameAudioPresets`; register presets in `SECTOR_PRESETS` by zero-based sector index (`0` = Sector 1). `getPreset(zoneIndex)` returns that slot's preset or a normalized default when the slot is empty, and `setZone()` selects exclusively by index.

* `audio.setPreset(preset)` normalizes and activates a preset without resetting the sequencer step or `quarterBeat`.
* `audio.setZone(zoneIndex, cycle)` selects the registered preset for that sector; `syncDynamics()` invokes it automatically when the game sector or NG+ cycle changes.
* Supported `synthEngine` values are `dub_stab`, `fm_rhodes`, `warm_pad`, `acid_pluck`, and `glass_organ`. `subWave`, 16-step kick/sub/chord patterns, end-of-loop semitone/skip variations, and `automation` are synthesized procedurally.
* Preset chord voices play only on `chordPattern` steps. First/last active hits determine `chordAltSemitone`, `chordLastSemitone`, `chordAltQuiet`, and alternating-loop `chordAltDecay`; the selected synth engine controls oscillator, filter, envelope, and saturation character. Kick/sub patterns use the lab's pitch/envelope behavior, while `kickLevel`, `subLevel`, and `hatDensity` control their respective layers. Chords pass through a preset-specific drive stage and the filtered delay bus; automation follows fractional sequencer time using the lab's `shape * range` mapping.
* Gameplay overlays are quieter and use unoccupied preset steps where possible.
* `getShapeValue()` and `getEffectiveParam()` evaluate preset automation for chord cutoff/resonance, delay mix/feedback, and timbre. Delay feedback is bounded to keep the shared bus stable.

### Interactive Music Mechanics

1. **Vertical Layering (Upgrade & Combo Driven):**
   * `shaker` (16th-note hi-hat/shaker) — permanently unlocked by *Dopalacz Jonowy Lvl 1* or temporarily active at `Combo >= 4` / `Turbo`.
   * `counterpoint` (secondary synth voice in thirds/fifths) — permanently unlocked by *Kondensatory Plazmy Lvl 1* or temporarily active at `Combo >= 7` / `Trident`.
   * `shimmer` (ambient shimmer pad) — plays whenever an *Over-Shield* or *Generator Pancerza Lvl 1+* is active.
2. **Player Rhythm Interaction:**
   * **Plasma Fire Solo:** Each volley triggers a 16th-note quantized percussive *synth-pluck* tuned to the active chord scale (`this.liveScale`).
   * **Near-Miss Drum Fill:** Grazing an obstacle triggers a 4-step tom-and-snare fill (`this.drumFillSteps = 4`).
   * **Track Beat Clock (`this.quarterBeat`):** Every 4 sixteenth-notes, the sequencer emits a beat event consumed by `game.js` to synchronize **Magma Geysers** (Sectors 3-4) and **Glitch Blocks** (Sectors 5-6).
3. **Combat Dramaturgy:**
   * **Pre-Boss Build-Up:** During the final 15% of sector distance, the kick drops out, snare rolls accelerate to 16th notes, and the bass root rises in semitones.
   * **Boss Combat Phases:** Destroying Boss wing generators adds an urgent alarm arpeggiator; exposing the core switches drums to *Double-Time*.
   * **Critical Shields (`shields === 1`):** Scale shifts to the dark **Locrian mode** and the kick switches to a heartbeat pulse.
   * **Collision (`triggerTapeStop()`):** `0.38s` downward pitch and tempo tape-stop sweep.
   * **Preset Reactions:** Shield count scales preset hats, sub and chord layers while keeping upgrade overlays; obstacle contacts add a short filter/delay pulse; boss approach smoothly raises filter/delay tension; NG+ transposes preset roots by semitones within a bounded register.
   * **Preset-Tuned SFX:** Tonal gameplay cues use the active root and safe scale intervals (tonic, third, fifth, octave), including the NG+ transpose. When a preset is active, short tones pass through a restrained low-pass filter shaped by its cutoff/resonance; existing noise impacts retain their dedicated filtered envelopes.

---

## 2. Key Extension Points for AI Agents

The audio zone indices follow campaign order: OUTRUN (118), CYBER (128), CRIMSON (132), SOLAR (138), EMERALD (132), QUANTUM (140), POLICE (138), ASTRAL (136 BPM).

### POLICE LOCKDOWN — Sector 7
* Campaign order places POLICE LOCKDOWN at Slot 7 (`ZONES[6]`).
* `game.js`: `ZONES[6]` contains the police pursuit palette, scanners, heat zones and procedural Boss `ENFORCER-0`.
* `game.js`: `spawnSectorSignatureSetPiece(6, ...)` alternates scanner sets and laser barriers.
* `audio.js`: `schedulePoliceLockdownStep()` provides a 138 BPM chase pulse with square bass/lead, sharp filtering and quarter-beat snare events.

### SOLAR FLARE — Sector 4
* `game.js`: `ZONES[3]` contains the procedural dark-gold/deep-brown/warm-amber palette.
* `game.js`: `spawnSectorSignatureSetPiece(3, ...)` reuses CRIMSON CORE chain-reactor/geyser beats with slimmer radii, taller flares and sharper obstacle proportions.
* `game.js`: `spawnWaveAtZ()` identifies SOLAR FLARE as `lvl === 3`, adds `SOLAR_CROWN` arches and Solaris chain-reactor wave variants.
* `game.js`: Boss tier `3` renders `FLARE-0` in `enqueueSectorBoss3D()`, with matching AI behavior in `updateBoss()`.
* `audio.js`: `scheduleSolarFlareStep()` reuses the CRIMSON CORE roots, progression and step scheme at 138 BPM. It uses brighter filter targets, square/saw-to-triangle accents and shorter percussive envelopes while preserving quarter-beat events and upgrade layers.

### QUANTUM GRID — Sector 6
* Campaign order places QUANTUM GRID at Slot 6 (`ZONES[5]`).
* `game.js`: `ZONES[5]` contains the cobalt/violet procedural palette.
* `game.js`: `spawnSectorSignatureSetPiece(5, ...)` reuses EMERALD MATRIX Phase-Gate and quarter-beat Glitch mechanics with diamond/cube geometry.
* `game.js`: `spawnWaveAtZ()` identifies QUANTUM GRID as `lvl === 5`; `enqueueSectorBoss3D()` and `updateBoss()` use the stable tier-7 `GRID-0` quantum boss variant.
* `audio.js`: `scheduleQuantumGridStep()` reuses EMERALD MATRIX roots and step structure at 140 BPM, with a brighter/cyber filter, square 303-like bass and short glitch envelopes. It retains `quarterBeat` and `shaker/counterpoint/shimmer` behavior.

When expanding the game, hook new features into these exact locations:

### A. Adding a New Sector (Sector 9+)
1. **`game.js` -> `ZONES` array:** Append a new zone definition object (sky/grid/horizon RGB colors, `bpm`, `bossTier`, Polish mechanic description).
2. **`audio.js` -> `scheduleStep()`:** Add bassline, chord progression, and lead patterns for the new `zoneIndex`.
3. **`game.js` -> `updateBoss()` & `drawBoss()`:** Assign a stable Boss tier and implement its AI behavior and 3D rendering.
4. **`game.js` -> `spawnWave()`:** Add dedicated obstacle/mechanic wave patterns for the new `state.zoneIndex`.

### B. Adding a New Ship to the Hangar
1. **`models.js` -> `SHIPS`:** Add a new ship entry (`speed`, `handling`, `maxShields`, `fireRate`, `color`, `meshBuilder`).
2. **`models.js`:** Write a 3D mesh builder returning local-space `vertices` and `faces` polygon arrays.
3. **`index.html`:** Add a selection card button inside `#shipSelector`.

### C. Adding a New Armory Upgrade
1. **`game.js` -> `SHOP_ITEMS`:** Add a module definition (`key`, Polish `name`, `maxLevel`, `costs` array, Polish `desc`).
2. **`game.js` -> `buyShopItem()` & `applyUpgradesToPlayer()`:** Implement purchase logic and stat recalculation.
3. **`index.html` & `style.css`:** Update the `#shopGrid` layout (currently `grid-template-columns: repeat(5, 1fr)` for 10 modules).

---

## 3. Performance Guardrails & Gotchas

* **Canvas 2D Performance:** Never use `ctx.shadowBlur` inside loops rendering dozens of entities per frame (causes severe frame drops on integrated GPUs). Simulate neon glow using wider semi-transparent strokes (`lineWidth`) or radial gradients.
* **Mouse Steering vs. Forced Lateral Movement:** In `game.js`, mouse steering maps cursor X directly to `player.targetX`. Whenever a mechanic moves the ship automatically, set `state.mouseLockTimer > 0` temporarily so mouse polling does not overwrite the ship's position on the next frame.
* **LocalStorage Persistence:** The TOP 5 leaderboard uses `localStorage`. Maintain backward compatibility when parsing stored JSON records if adding new fields.