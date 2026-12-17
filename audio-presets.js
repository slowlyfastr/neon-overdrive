(() => {
  'use strict';

  const DEFAULT_AUTOMATION = Object.freeze({
    chordCutoff: { enabled: true, range: 320, cycleBars: 8, shape: 'sine' },
    chordRes: { enabled: false, range: 1.8, cycleBars: 12, shape: 'sine' },
    delayMix: { enabled: true, range: 0.16, cycleBars: 4, shape: 'swell_end' },
    delayFeedback: { enabled: false, range: 0.12, cycleBars: 8, shape: 'sine' },
    timbreAmount: { enabled: true, range: 0.2, cycleBars: 16, shape: 'triangle' }
  });

  const DEFAULT_PRESET = Object.freeze({
    zone: 'DEFAULT',
    bpm: 122,
    rootMidi: 38,
    scale: 'dorian',
    synthEngine: 'dub_stab',
    subWave: 'triangle',
    kickPattern: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
    subPattern: [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0],
    subStepSemitone: 3,
    subLastSkipEvery: 4,
    chordPattern: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    chordAltSemitone: 3,
    chordLastSemitone: 0,
    chordAltQuiet: true,
    chordAltDecay: false,
    chordCutoff: 680,
    chordRes: 4.2,
    timbreAmount: 0.35,
    chordDecay: 0.55,
    delayTimeBeats: 0.75,
    delayFeedback: 0.62,
    delayMix: 0.48,
    subLevel: 0.85,
    kickLevel: 0.90,
    hatDensity: 0.50,
    noiseLevel: 0.08,
    automation: DEFAULT_AUTOMATION
  });

  function normalizePattern16(arr, fallbackArr) {
    const source = Array.isArray(arr) ? arr : fallbackArr;
    const out = source.slice(0, 16).map((v) => (v ? 1 : 0));
    while (out.length < 16) out.push(0);
    return out;
  }

  function cloneAndNormalizePreset(raw = {}) {
    const auto = {};
    Object.keys(DEFAULT_AUTOMATION).forEach((key) => {
      auto[key] = {
        ...DEFAULT_AUTOMATION[key],
        ...(raw.automation && raw.automation[key] ? raw.automation[key] : {})
      };
    });

    return {
      ...DEFAULT_PRESET,
      ...raw,
      kickPattern: normalizePattern16(raw.kickPattern, DEFAULT_PRESET.kickPattern),
      subPattern: normalizePattern16(raw.subPattern, DEFAULT_PRESET.subPattern),
      chordPattern: normalizePattern16(raw.chordPattern, DEFAULT_PRESET.chordPattern),
      automation: auto
    };
  }

  // Indeks tablicy jest indeksem sektora w grze: 0 = sektor 1, ... 7 = sektor 8.
  const SECTOR_PRESETS = [
    {
      zone: 'OUTRUN_SUNSET',
      bpm: 122,
      rootMidi: 38,
      scale: 'minor',
      synthEngine: 'dub_stab',
      subWave: 'triangle',
      kickPattern: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
      subPattern: [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      subStepSemitone: 3,
      subLastSkipEvery: 4,
      chordPattern: [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      chordAltSemitone: 3,
      chordLastSemitone: 2,
      chordAltQuiet: true,
      chordAltDecay: true,
      chordCutoff: 1130,
      chordRes: 4.2,
      timbreAmount: 0.57,
      chordDecay: 0.36,
      delayTimeBeats: 0.75,
      delayFeedback: 0.62,
      delayMix: 0.48,
      subLevel: 0.8,
      kickLevel: 0.58,
      hatDensity: 0.5,
      noiseLevel: 0.06,
      automation: {
        chordCutoff: { enabled: true, range: 420, cycleBars: 7, shape: 'sine' },
        chordRes: { enabled: true, range: 1.8, cycleBars: 13, shape: 'sine' },
        delayMix: { enabled: true, range: 0.16, cycleBars: 9, shape: 'swell_end' },
        delayFeedback: { enabled: true, range: 0.13, cycleBars: 10, shape: 'sine' },
        timbreAmount: { enabled: true, range: 0.22, cycleBars: 16, shape: 'triangle' }
      }
    },
    {
  "zone": "CYBER_METROPOLIS",
  "bpm": 122,
  "rootMidi": 36,
  "scale": "minor",
  "synthEngine": "acid_pluck",
  "subWave": "sine",
  "kickPattern": [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
  "subPattern": [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  "subStepSemitone": 3,
  "subLastSkipEvery": 4,
  "chordPattern": [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
  "chordAltSemitone": 3,
  "chordLastSemitone": 0,
  "chordAltQuiet": true,
  "chordAltDecay": true,
  "chordCutoff": 1210,
  "chordRes": 4.2,
  "timbreAmount": 0.1,
  "chordDecay": 0.55,
  "delayTimeBeats": 0.75,
  "delayFeedback": 0.62,
  "delayMix": 0.48,
  "subLevel": 0.85,
  "kickLevel": 0.71,
  "hatDensity": 0.5,
  "noiseLevel": 0.08,
  "automation": {
    "chordCutoff": { "enabled": true, "range": 740, "cycleBars": 9, "shape": "sine" },
    "chordRes": { "enabled": true, "range": 1.8, "cycleBars": 14, "shape": "sine" },
    "delayMix": { "enabled": true, "range": 0.23, "cycleBars": 7, "shape": "sine" },
    "delayFeedback": { "enabled": true, "range": 0.12, "cycleBars": 6, "shape": "sine" },
    "timbreAmount": { "enabled": true, "range": 0.2, "cycleBars": 16, "shape": "triangle" }
  }
},
{
  "zone": "CRIMSON_CORE",
  "bpm": 116,
  "rootMidi": 36,
  "scale": "minor",
  "synthEngine": "glass_organ",
  "subWave": "sawtooth",
  "kickPattern": [1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0],
  "subPattern": [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0],
  "subStepSemitone": 3,
  "subLastSkipEvery": 4,
  "chordPattern": [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0],
  "chordAltSemitone": 3,
  "chordLastSemitone": 0,
  "chordAltQuiet": true,
  "chordAltDecay": true,
  "chordCutoff": 1210,
  "chordRes": 4.2,
  "timbreAmount": 0.1,
  "chordDecay": 0.55,
  "delayTimeBeats": 0.75,
  "delayFeedback": 0.62,
  "delayMix": 0.48,
  "subLevel": 0.85,
  "kickLevel": 0.71,
  "hatDensity": 0.5,
  "noiseLevel": 0.08,
  "automation": {
    "chordCutoff": { "enabled": true, "range": 740, "cycleBars": 9, "shape": "sine" },
    "chordRes": { "enabled": true, "range": 1.8, "cycleBars": 14, "shape": "sine" },
    "delayMix": { "enabled": true, "range": 0.23, "cycleBars": 7, "shape": "sine" },
    "delayFeedback": { "enabled": true, "range": 0.12, "cycleBars": 6, "shape": "sine" },
    "timbreAmount": { "enabled": true, "range": 0.2, "cycleBars": 16, "shape": "triangle" }
  }
},
    null, // 2: CRIMSON CORE
    null, // 3: SOLAR FLARE
    null, // 4: EMERALD MATRIX
    null, // 5: QUANTUM GRID
    null, // 6: POLICE LOCKDOWN
    null  // 7: ASTRAL VOID
  ];

  function getPreset(zoneIndex) {
    const index = Number.isInteger(zoneIndex) && zoneIndex >= 0 && zoneIndex < 8
      ? zoneIndex
      : -1;
    const preset = index >= 0 ? SECTOR_PRESETS[index] : null;
    if (preset) return cloneAndNormalizePreset(preset);

    return cloneAndNormalizePreset({
      ...DEFAULT_PRESET,
      zone: index >= 0 ? `SECTOR_${index + 1}_DEFAULT` : DEFAULT_PRESET.zone
    });
  }

  window.GameAudioPresets = Object.freeze({
    DEFAULT_PRESET,
    DEFAULT_AUTOMATION,
    SECTOR_PRESETS: Object.freeze(SECTOR_PRESETS),
    getPreset,
    cloneAndNormalizePreset
  });
})();