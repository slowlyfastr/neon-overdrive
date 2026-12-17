'use strict';

// Wspólna funkcja pomocnicza dostępna dla wszystkich modułów gry
function clamp(val, min, max) {
    return val < min ? min : (val > max ? max : val);
}

const GAME_AUDIO_PRESETS = window.GameAudioPresets;
const LEGACY_ZONE_BPM = [118, 128, 132, 138, 132, 140, 138, 136];
const PRESET_SCALES = {
    dorian: [0, 2, 3, 5, 7, 9, 10, 12],
    minor: [0, 2, 3, 5, 7, 8, 10, 12],
    aeolian: [0, 2, 3, 5, 7, 8, 10, 12],
    phrygian: [0, 1, 3, 5, 7, 8, 10, 12],
    locrian: [0, 1, 3, 5, 6, 8, 10, 12],
    major: [0, 2, 4, 5, 7, 9, 11, 12],
    ionian: [0, 2, 4, 5, 7, 9, 11, 12],
    mixolydian: [0, 2, 4, 5, 7, 9, 10, 12]
};
const CRITICAL_PRESET_SCALE = [0, 1, 3, 5, 6, 8, 10, 12];

/* ====================================================================
   1. INTERAKTYWNY SYNTEZATOR MUZYKI I EFEKTÓW WEB AUDIO API
   ==================================================================== */
class SynthwaveAudio {
    constructor() {
        this.ctx = null;
        this.masterGain = null;
        this.limiter = null;
        this.musicFilter = null;
        this.airHighpass = null;
        this._musicVolumeGain = null;
        this._musicVolume = 0.42;
        this._presetDriveInput = null;
        this._presetDrive = null;
        this.delayNode = null;
        this._delayFilter = null;
        this.delayFeedbackGain = null;
        this.delayWetGain = null;
        this.pitchBendNode = null;
        this.noiseBuffer = null;
        this.preset = null;
        this.presetActive = false;
        this.currentPresetName = 'OUTRUN_SUNSET';
        this._zoneInitialized = false;
        this.obstaclePulseUntil = 0;
        this._lastDelayTime = -1;
        this._lastDelayFeedback = -1;
        this._lastDelayMix = -1;
        this._lastPresetDriveGain = -1;

        this.muted = false;
        this.paused = false;
        this.turboMode = false;
        this.airborneMode = false;
        this.tunnelMode = false;

        // Stan dynamiczny rozgrywki (jeden spójny soundtrack dla wszystkich statków, reagujący na akcję na ekranie)
        this.combo = 1;
        this.shields = 3;
        this.overShield = false;
        this.tridentActive = false;
        this.boostPadActive = false;
        this.speedNorm = 0;
        this.laneNorm = 0; // [-1..1] przechył na pasach -> subtelny pitch-bend melodii
        this.zoneIndex = 0;
        this.bossMode = false;
        this.bossTier = 0;
        this.bossPhase = 0;      // 0: normalna, 1: <60% HP / 1 generator, 2: <30% HP / odsłonięty rdzeń (Double-Time)
        this.bossProgress = 0;   // [0..1] postęp do Bossa -> Build-Up na ostatnich 15% trasy
        this.cycle = 1;

        // Warstwy aranżacji gotowe pod przyszły sklep między poziomami (odblokowywane też przez Combo/Power-Upy)
        this.layers = {
            shaker: false,       // 16-tkowy shaker / hi-hat (np. ulepszenie silników)
            counterpoint: false, // Drugi głos syntezatora w tercji/kwincie (np. ulepszenie działek)
            shimmer: false       // Przestrzenny pad harmoniczny (np. ulepszenie osłon)
        };

        // Efekty wykonawcze w czasie rzeczywistym
        this.stepIndex = 0;
        this.absoluteStep = 0;
        this.nextNoteTime = 0;
        this.tempo = 120;
        this.drumFillSteps = 0;     // Licznik kroków przejścia perkusyjnego po Near-Miss
        this.tapeStopUntil = 0;     // Znacznik czasu końca efektu DJ Tape-Stop po kolizji
        this.laserPluckIdx = 0;     // Indeks nuty riffu wygrywanego strzałami plazmy

        // Synchronizacja pulsu wizualnego (stopa / werbel) oraz harmonii taktu bez użycia ciężkiego FFT
        this.beatEvents = [];
        this.kickPulse = 0;
        this.snarePulse = 0;
        this.quarterBeat = 0;
        this.fallbackClock = 0;
        this._lastDrainSfxTime = 0;
        this.liveRoot = 45;
        this.liveScale = [0, 3, 7, 10, 12, 15, 19, 24];
        this.coinStreakIdx = 0;
        this.lastCoinSfxTime = 0;

        this._lastFreq = -1;
        this._lastQ = -1;
        this._lastHpFreq = -1;
        this._lastHpQ = -1;
        this._lastBend = 9999;
    }

    get musicVolume() {
        return this._musicVolume;
    }

    set musicVolume(value) {
        const volume = Number(value);
        if (!Number.isFinite(volume)) {
            throw new TypeError('Głośność muzyki musi być liczbą.');
        }
        this._musicVolume = clamp(volume, 0, 1);
        if (this.ctx && this._musicVolumeGain) {
            const now = this.ctx.currentTime;
            this._musicVolumeGain.gain.cancelScheduledValues(now);
            this._musicVolumeGain.gain.setTargetAtTime(this._musicVolume, now, 0.04);
        }
    }

    init() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            this.ctx = new AudioCtx();

            // Studyjny limiter (DynamicsCompressorNode) chroniący przed przesterowaniem przy pełnej aranżacji
            this.limiter = this.ctx.createDynamicsCompressor();
            this.limiter.threshold.value = -10;
            this.limiter.knee.value = 12;
            this.limiter.ratio.value = 6;
            this.limiter.attack.value = 0.004;
            this.limiter.release.value = 0.14;

            this._musicVolumeGain = this.ctx.createGain();
            this._musicVolumeGain.gain.value = this.musicVolume;
            this._musicVolumeGain.connect(this.limiter);

            this.masterGain = this.ctx.createGain();
            this.masterGain.gain.value = this.muted ? 0 : 0.38;

            this.limiter.connect(this.masterGain);
            this.masterGain.connect(this.ctx.destination);

            this.musicFilter = this.ctx.createBiquadFilter();
            this.musicFilter.type = 'lowpass';
            this.musicFilter.frequency.value = 1400;
            this.musicFilter.Q.value = 1.85;

            this._presetDriveInput = this.ctx.createGain();
            this._presetDrive = this.ctx.createWaveShaper();
            const driveCurve = new Float32Array(513);
            const driveAmount = 2.4;
            const driveNormalization = Math.tanh(driveAmount);
            for (let i = 0; i < driveCurve.length; i++) {
                const x = (i * 2) / (driveCurve.length - 1) - 1;
                driveCurve[i] = Math.tanh(x * driveAmount) / driveNormalization;
            }
            this._presetDrive.curve = driveCurve;
            this._presetDrive.oversample = '2x';
            this._presetDriveInput.connect(this._presetDrive);
            this._presetDrive.connect(this.musicFilter);

            this.airHighpass = this.ctx.createBiquadFilter();
            this.airHighpass.type = 'highpass';
            this.airHighpass.frequency.value = 18;
            this.airHighpass.Q.value = 0.7;

            this.musicFilter.connect(this.airHighpass);
            this.airHighpass.connect(this._musicVolumeGain);

            this.delayNode = this.ctx.createDelay(2);
            this._delayFilter = this.ctx.createBiquadFilter();
            this._delayFilter.type = 'lowpass';
            this._delayFilter.frequency.value = 1900;
            this.delayFeedbackGain = this.ctx.createGain();
            this.delayWetGain = this.ctx.createGain();
            this.delayNode.delayTime.value = 0.28;
            this.delayFeedbackGain.gain.value = 0;
            this.delayWetGain.gain.value = 0;
            this.musicFilter.connect(this.delayNode);
            this.delayNode.connect(this._delayFilter);
            this._delayFilter.connect(this.delayWetGain);
            this.delayWetGain.connect(this._musicVolumeGain);
            this._delayFilter.connect(this.delayFeedbackGain);
            this.delayFeedbackGain.connect(this.delayNode);

            // Wspólny węzeł detune dla pitch-bendu na zakrętach i efektu DJ Tape-Stop przy kolizji
            if (typeof this.ctx.createConstantSource === 'function') {
                this.pitchBendNode = this.ctx.createConstantSource();
                this.pitchBendNode.offset.value = 0;
                this.pitchBendNode.start();
            }

            // Bufor białego szumu dla perkusji i wybuchów
            const sr = this.ctx.sampleRate;
            const len = Math.floor(sr * 1.0);
            this.noiseBuffer = this.ctx.createBuffer(1, len, sr);
            const data = this.noiseBuffer.getChannelData(0);
            for (let i = 0; i < len; i++) {
                data[i] = Math.random() * 2 - 1;
            }

            this.nextNoteTime = this.ctx.currentTime + 0.05;
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        this.applyFilterTargets();
    }

    attachPitchBend(osc) {
        if (this.pitchBendNode && osc && osc.detune) {
            this.pitchBendNode.connect(osc.detune);
        }
    }

    setUpgradeLayer(layerName, enabled) {
        if (Object.prototype.hasOwnProperty.call(this.layers, layerName)) {
            this.layers[layerName] = !!enabled;
        }
    }

    resetUpgradeLayers() {
        this.layers.shaker = false;
        this.layers.counterpoint = false;
        this.layers.shimmer = false;
        this.drumFillSteps = 0;
        this.tapeStopUntil = 0;
        this.laserPluckIdx = 0;
        this.quarterBeat = 0;
        this._lastBend = 9999;
        if (this.ctx && this.pitchBendNode) {
            const now = this.ctx.currentTime;
            this.pitchBendNode.offset.cancelScheduledValues(now);
            this.pitchBendNode.offset.setValueAtTime(0, now);
        }
    }

    toggleMute() {
        this.muted = !this.muted;
        if (this.ctx && this.masterGain) {
            const target = (this.muted || this.paused) ? 0 : 0.38;
            this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.04);
        }
        return this.muted;
    }

    setPaused(flag) {
        this.paused = !!flag;
        if (!this.ctx || !this.masterGain) return;
        const now = this.ctx.currentTime;
        if (this.paused) {
            this.masterGain.gain.setTargetAtTime(0, now, 0.04);
        } else {
            this.nextNoteTime = Math.max(this.nextNoteTime, now + 0.05);
            if (!this.muted) {
                this.masterGain.gain.setTargetAtTime(0.38, now, 0.05);
            }
        }
    }

    setTurbo(active) {
        this.turboMode = !!active;
        this.applyFilterTargets();
    }

    setAirborne(active) {
        const flag = !!active;
        if (this.airborneMode === flag) return;
        this.airborneMode = flag;
        this.applyFilterTargets();
    }

    setTunnel(active) {
        const flag = !!active;
        if (this.tunnelMode === flag) return;
        this.tunnelMode = flag;
        this.applyFilterTargets();
    }

    // Synchronizacja aranżacji muzycznej ze stanem rozgrywki (niezależnie od wybranego myśliwca)
    syncDynamics(combo, shields, speedNorm, zoneIndex, isPlaying, bossActive, bossTier, cycle, extra) {
        const nextZoneIndex = Number.isFinite(zoneIndex) ? Math.max(0, Math.floor(zoneIndex)) : 0;
        const nextCycle = Number.isFinite(cycle) ? Math.max(1, Math.floor(cycle)) : 1;
        const zoneChanged = !this._zoneInitialized || nextZoneIndex !== this.zoneIndex || nextCycle !== this.cycle;
        this.combo = isPlaying ? combo : 1;
        this.shields = isPlaying ? shields : 3;
        this.speedNorm = isPlaying ? speedNorm : 0;
        this.zoneIndex = nextZoneIndex;
        this.bossMode = !!bossActive;
        this.bossTier = bossTier || 0;
        this.cycle = nextCycle;

        if (extra && isPlaying) {
            this.overShield = !!extra.overShield;
            this.tridentActive = !!extra.tridentActive;
            this.boostPadActive = !!extra.boostPadActive;
            this.laneNorm = clamp(extra.laneNorm || 0, -1, 1);
            this.bossProgress = clamp(extra.bossProgress || 0, 0, 1);
            this.bossPhase = extra.bossPhase || 0;
        } else {
            this.overShield = false;
            this.tridentActive = false;
            this.boostPadActive = false;
            this.laneNorm = 0;
            this.bossProgress = 0;
            this.bossPhase = 0;
        }

        if (zoneChanged) this.setZone(nextZoneIndex, nextCycle);
        this.applyFilterTargets();
    }

    setPreset(preset) {
        if (!preset || typeof preset !== 'object') {
            throw new TypeError('Preset audio musi być obiektem.');
        }
        if (!GAME_AUDIO_PRESETS || typeof GAME_AUDIO_PRESETS.cloneAndNormalizePreset !== 'function') {
            throw new Error('Nie załadowano biblioteki GameAudioPresets.');
        }

        const normalized = GAME_AUDIO_PRESETS.cloneAndNormalizePreset(preset);
        const bpm = Number(normalized.bpm);
        const rootMidi = Number(normalized.rootMidi);
        if (!Number.isFinite(bpm) || bpm <= 0 || !Number.isFinite(rootMidi)) {
            throw new TypeError('Preset audio wymaga poprawnych bpm i rootMidi.');
        }

        this.preset = normalized;
        this.presetActive = true;
        this.currentPresetName = normalized.zone || 'CUSTOM';
        this.tempo = clamp(bpm, 60, 220);
        this.absoluteStep = 0;
        this.liveRoot = this.getPresetRootMidi();
        this.liveScale = this.getPresetScale(false);
        this._lastFreq = -1;
        this._lastQ = -1;
        this._lastDelayTime = -1;
        this._lastDelayFeedback = -1;
        this._lastDelayMix = -1;
        this._lastPresetDriveGain = -1;
        this.applyFilterTargets();
        return this.preset;
    }

    setZone(zoneIndex, cycle) {
        const gameApp = window.GameApp;
        const zones = gameApp && gameApp.config && gameApp.config.ZONES;
        if (!Array.isArray(zones) || zones.length === 0) {
            throw new Error('Nie załadowano konfiguracji sektorów GameApp.');
        }
        if (!GAME_AUDIO_PRESETS || typeof GAME_AUDIO_PRESETS.getPreset !== 'function') {
            throw new Error('Nie załadowano biblioteki GameAudioPresets.');
        }

        const index = Number(zoneIndex);
        if (!Number.isInteger(index) || index < 0 || index >= zones.length) {
            throw new RangeError(`Nieprawidłowy indeks sektora audio: ${zoneIndex}`);
        }

        const zone = zones[index];
        const zoneKey = zone.kind || zone.name;
        const nextCycle = Number.isFinite(cycle) ? Math.max(1, Math.floor(cycle)) : 1;

        this.zoneIndex = index;
        this.cycle = nextCycle;
        this.currentPresetName = zoneKey;
        this._zoneInitialized = true;
        this.setPreset(GAME_AUDIO_PRESETS.getPreset(index));
        return this.preset;
    }

    getPresetScale(critical) {
        if (critical) return CRITICAL_PRESET_SCALE;
        const key = this.preset && String(this.preset.scale || '').toLowerCase();
        return PRESET_SCALES[key] || PRESET_SCALES.dorian;
    }

    getPresetRootMidi() {
        if (!this.preset) return this.liveRoot;
        const base = Number(this.preset.rootMidi) || 38;
        const newGamePlusShift = ((Math.max(1, this.cycle) - 1) % 4) * 2;
        return clamp(base + newGamePlusShift, 28, 54);
    }

    getShapeValue(shape, phase) {
        const numericPhase = Number(phase);
        const p = Number.isFinite(numericPhase) ? ((numericPhase % 1) + 1) % 1 : 0;
        const normalizedShape = String(shape || '').trim().toLowerCase().replace(/-/g, '_');
        if (normalizedShape === 'sine') return Math.sin(p * Math.PI * 2);
        if (normalizedShape === 'triangle') {
            return 1 - 4 * Math.abs(Math.round(p - 0.25) - (p - 0.25));
        }
        if (normalizedShape === 'swell_end' || normalizedShape === 'swell') {
            return p < 0.65 ? -0.35 : ((p - 0.65) / 0.35) * 1.35 - 0.35;
        }
        if (normalizedShape === 'saw' || normalizedShape === 'sawtooth' ||
            normalizedShape === 'ramp_up') return p * 2 - 1;
        if (normalizedShape === 'ramp_down') return 1 - p * 2;
        if (normalizedShape === 'square') return p < 0.5 ? -1 : 1;
        return Math.sin(p * Math.PI * 2);
    }

    getEffectiveParam(name) {
        const atTime = arguments.length > 1 ? arguments[1] : undefined;
        const preset = this.preset;
        if (!preset) return 0;
        const base = Number(preset[name]);
        if (!Number.isFinite(base)) return 0;
        const automation = preset.automation && preset.automation[name];
        let value = base;
        if (automation && automation.enabled) {
            const cycleBarsValue = Number(automation.cycleBars);
            const cycleBars = Number.isFinite(cycleBarsValue) && cycleBarsValue !== 0
                ? cycleBarsValue
                : 4;
            const cycleSteps = Math.max(16, cycleBars * 16);
            const stepDuration = 15 / Math.max(1, this.tempo);
            let stepPosition = this.absoluteStep;
            if (this.ctx && Number.isFinite(this.nextNoteTime) && stepDuration > 0) {
                const sampleTime = Number.isFinite(atTime) ? atTime : this.ctx.currentTime;
                stepPosition += (sampleTime - this.nextNoteTime) / stepDuration;
                stepPosition = Math.max(0, stepPosition);
            }
            const phase = (stepPosition % cycleSteps) / cycleSteps;
            const shape = this.getShapeValue(automation.shape, phase);
            const rangeValue = Number(automation.range);
            const range = Number.isFinite(rangeValue) ? rangeValue : 0;
            value = base + shape * range;
        }
        if (name === 'chordCutoff') return clamp(value, 150, 4200);
        if (name === 'chordRes') return clamp(value, 0.5, 16);
        if (name === 'delayMix') return clamp(value, 0, 1);
        if (name === 'delayFeedback') return clamp(value, 0, 0.88);
        if (name === 'timbreAmount') return clamp(value, 0, 1);
        return value;
    }

    applyFilterTargets() {
        if (!this.ctx || !this.musicFilter) return;
        const now = this.ctx.currentTime;
        const comboBoost = Math.min(10, Math.max(0, this.combo - 1)) * 175;
        const speedBoost = this.speedNorm * 320;
        const bossBoost = this.bossMode ? (850 + this.bossPhase * 320) : 0;
        const buildUpFactor = (!this.bossMode && this.bossProgress > 0.85)
            ? clamp((this.bossProgress - 0.85) / 0.15, 0, 1)
            : 0;

        const bossTension = this.bossMode ? 1 : clamp((this.bossProgress - 0.7) / 0.3, 0, 1);
        const pulseStrength = this.obstaclePulseUntil > now
            ? clamp((this.obstaclePulseUntil - now) / 0.24, 0, 1)
            : 0;
        const presetCutoff = this.presetActive ? this.getEffectiveParam('chordCutoff', now) : 1250;
        let targetFreq = this.turboMode
            ? 5400
            : (presetCutoff + comboBoost + speedBoost + bossBoost + buildUpFactor * 1600 + bossTension * 260);
        if (!this.presetActive) {
            if (this.zoneIndex % 8 === 5) {
                targetFreq += 1100;
            } else if (this.zoneIndex % 8 === 3) {
                targetFreq += 900;
            } else if (this.zoneIndex % 8 === 6) {
                targetFreq = Math.min(targetFreq + 520, 6200);
            }
        }
        targetFreq += pulseStrength * 150;
        let targetQ = this.presetActive
            ? this.getEffectiveParam('chordRes', now) + (this.bossMode ? 0.25 : 0)
            : ((!this.turboMode && ((this.shields === 1 && !this.overShield) || this.bossMode || buildUpFactor > 0.2))
                ? 3.8
                : 1.85);

        // Zamknięty, rezonansowy filtr wewnątrz Tunelu Świetlnego 3D oraz Tunelu Międzysektorowego
        if (this.tunnelMode && !this.airborneMode) {
            targetFreq = this.turboMode ? 880 : 560;
            targetQ = 5.5;
        }

        if (Math.abs(targetFreq - this._lastFreq) > 1.5) {
            this._lastFreq = targetFreq;
            this.musicFilter.frequency.cancelScheduledValues(now);
            this.musicFilter.frequency.setTargetAtTime(targetFreq, now, 0.09);
        }
        if (Math.abs(targetQ - this._lastQ) > 0.005) {
            this._lastQ = targetQ;
            this.musicFilter.Q.cancelScheduledValues(now);
            this.musicFilter.Q.setTargetAtTime(targetQ, now, 0.09);
        }

        if (this._presetDriveInput) {
            const engine = this.presetActive && this.preset ? this.preset.synthEngine : '';
            const engineDrive = engine === 'acid_pluck'
                ? 1.5
                : engine === 'dub_stab'
                    ? 1.3
                    : engine === 'warm_pad'
                        ? 0.82
                        : engine === 'glass_organ'
                            ? 0.92
                            : engine === 'fm_rhodes'
                                ? 1.02
                                : 1;
            const timbre = this.presetActive ? this.getEffectiveParam('timbreAmount', now) : 0;
            const driveGain = this.presetActive ? engineDrive * (0.75 + timbre * 0.55) : 1;
            if (Math.abs(driveGain - this._lastPresetDriveGain) > 0.01) {
                this._lastPresetDriveGain = driveGain;
                this._presetDriveInput.gain.cancelScheduledValues(now);
                this._presetDriveInput.gain.setTargetAtTime(driveGain, now, 0.12);
            }
        }

        if (this.delayNode && this.delayFeedbackGain && this.delayWetGain) {
            const requestedDelayBeats = Number(this.preset && this.preset.delayTimeBeats);
            const delayBeats = this.presetActive && Number.isFinite(requestedDelayBeats)
                ? requestedDelayBeats
                : 0.75;
            const delayTime = this.presetActive ? clamp(delayBeats * 60 / this.tempo, 0.06, 1.9) : 0.28;
            const delayMix = this.presetActive
                ? clamp(this.getEffectiveParam('delayMix', now) + bossTension * 0.045 + pulseStrength * 0.025, 0, 1)
                : 0;
            const delayFeedback = this.presetActive
                ? clamp(this.getEffectiveParam('delayFeedback', now) + bossTension * 0.035, 0, 0.88)
                : 0;
            if (Math.abs(delayTime - this._lastDelayTime) > 0.01) {
                this._lastDelayTime = delayTime;
                this.delayNode.delayTime.cancelScheduledValues(now);
                this.delayNode.delayTime.setTargetAtTime(delayTime, now, 0.12);
            }
            if (Math.abs(delayMix - this._lastDelayMix) > 0.001) {
                this._lastDelayMix = delayMix;
                this.delayWetGain.gain.cancelScheduledValues(now);
                this.delayWetGain.gain.setTargetAtTime(delayMix, now, 0.16);
            }
            if (Math.abs(delayFeedback - this._lastDelayFeedback) > 0.001) {
                this._lastDelayFeedback = delayFeedback;
                this.delayFeedbackGain.gain.cancelScheduledValues(now);
                this.delayFeedbackGain.gain.setTargetAtTime(delayFeedback, now, 0.16);
            }
        }

        if (this.airHighpass) {
            const hpFreq = this.airborneMode ? 680 : (buildUpFactor > 0.35 ? (18 + buildUpFactor * 260) : 18);
            const hpQ = this.airborneMode ? 2.6 : 0.7;
            if (Math.abs(hpFreq - this._lastHpFreq) > 5) {
                this._lastHpFreq = hpFreq;
                this.airHighpass.frequency.cancelScheduledValues(now);
                this.airHighpass.frequency.setTargetAtTime(hpFreq, now, this.airborneMode ? 0.08 : 0.03);
            }
            if (Math.abs(hpQ - this._lastHpQ) > 0.05) {
                this._lastHpQ = hpQ;
                this.airHighpass.Q.cancelScheduledValues(now);
                this.airHighpass.Q.setTargetAtTime(hpQ, now, 0.05);
            }
        }

        // Subtelny pitch-bend melodii na skrajnych pasach (aktywny poza efektem Tape-Stop)
        if (this.pitchBendNode && now >= this.tapeStopUntil) {
            const bendCents = Math.round(Math.abs(this.laneNorm) * 28);
            if (Math.abs(bendCents - this._lastBend) >= 3) {
                this._lastBend = bendCents;
                this.pitchBendNode.offset.cancelScheduledValues(now);
                this.pitchBendNode.offset.setTargetAtTime(bendCents, now, 0.06);
            }
        }
    }

    triggerTapeStop() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        this.tapeStopUntil = now + 0.38;
        this._lastBend = -1200;
        if (this.pitchBendNode) {
            this.pitchBendNode.offset.cancelScheduledValues(now);
            this.pitchBendNode.offset.setValueAtTime(0, now);
            this.pitchBendNode.offset.linearRampToValueAtTime(-1250, now + 0.24);
            this.pitchBendNode.offset.setTargetAtTime(0, now + 0.26, 0.04);
        }
    }

    triggerObstaclePulse() {
        if (!this.ctx || this.muted) return;
        this.obstaclePulseUntil = this.ctx.currentTime + 0.24;
        this.applyFilterTargets();
    }

    midiToFreq(midi) {
        return 440 * Math.pow(2, (midi - 69) / 12);
    }

    _getSfxMidi(interval, octave) {
        const root = this.presetActive ? this.getPresetRootMidi() : this.liveRoot;
        const scale = this.liveScale || [0, 3, 7, 10, 12, 15, 19, 24];
        const chordIntervalScale = scale[1] === 3 && scale[2] === 7;
        let semitone = 0;
        if (interval === 'fifth') {
            semitone = scale[4] === 7 || chordIntervalScale ? 7 : 0;
        } else if (interval === 'third') {
            semitone = chordIntervalScale ? 3 : (scale[2] || 3);
        } else if (interval === 'octave') {
            semitone = 12;
        }
        return clamp(root + (Number(octave) || 0) + semitone, 12, 96);
    }

    _routeSfxTone(oscillator, gain, time, maxCutoff, destination) {
        if (this.presetActive) {
            const filter = this.ctx.createBiquadFilter();
            const presetCutoff = this.getEffectiveParam('chordCutoff', time);
            const cutoffLimit = Number.isFinite(maxCutoff) ? maxCutoff : 3600;
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(
                clamp(Math.min(presetCutoff * 1.15, cutoffLimit), 650, cutoffLimit),
                time
            );
            filter.Q.setValueAtTime(
                clamp(this.getEffectiveParam('chordRes', time) * 0.12, 0.7, 1.6),
                time
            );
            oscillator.connect(filter);
            filter.connect(gain);
        } else {
            oscillator.connect(gain);
        }
        if (destination === this.musicFilter && this.musicVolume > 0) {
            const makeupGain = this.ctx.createGain();
            makeupGain.gain.setValueAtTime(1 / this.musicVolume, time);
            gain.connect(makeupGain);
            makeupGain.connect(destination);
        } else {
            gain.connect(destination === this.musicFilter ? this.limiter : (destination || this.limiter));
        }
    }

    pushBeatEvent(time, kind, strength, root, scale) {
        if (this.beatEvents.length > 32) this.beatEvents.shift();
        this.beatEvents.push({ time, kind, strength, root, scale });
    }

    pollAudioPulses(dt) {
        this.kickPulse = Math.max(0, this.kickPulse - dt * 5.0);
        this.snarePulse = Math.max(0, this.snarePulse - dt * 5.8);

        if (this.ctx && this.ctx.state === 'running' && !this.muted && !this.paused) {
            const now = this.ctx.currentTime + 0.008;
            while (this.beatEvents.length > 0 && this.beatEvents[0].time <= now) {
                const ev = this.beatEvents.shift();
                if (ev.root) this.liveRoot = ev.root;
                if (ev.scale) this.liveScale = ev.scale;
                if (ev.kind === 1) {
                    this.kickPulse = Math.max(this.kickPulse, ev.strength);
                } else if (ev.kind === 2) {
                    this.snarePulse = Math.max(this.snarePulse, ev.strength);
                } else if (ev.kind === 3) {
                    this.quarterBeat++;
                }
            }
        } else if (!this.paused) {
            this.beatEvents.length = 0;
            const lvl = this.zoneIndex % 8;
            let baseBpm = this.presetActive ? this.tempo : LEGACY_ZONE_BPM[lvl];
            if (this.bossMode) {
                baseBpm += (this.bossTier === 6 ? 10 : (this.bossTier === 4 ? 8 : 6)) + this.bossPhase * 3;
            }
            const bpm = baseBpm + (this.turboMode ? 14 : 0);
            const prevBeat = Math.floor(this.fallbackClock);
            this.fallbackClock += dt * (bpm / 60);
            const curBeat = Math.floor(this.fallbackClock);
            if (curBeat > prevBeat) {
                this.quarterBeat = curBeat;
                this.kickPulse = 0.85;
                if ((curBeat & 1) === 1) this.snarePulse = 0.85;
            }
        }
    }

    update() {
        if (!this.ctx || this.ctx.state !== 'running' || this.muted || this.paused) return;
        const lvl = this.zoneIndex % 8;
        let baseBpm = this.presetActive ? this.tempo : LEGACY_ZONE_BPM[lvl];
        if (this.bossMode) {
            baseBpm += (this.bossTier === 6 ? 10 : (this.bossTier === 4 ? 8 : 6)) + this.bossPhase * 3;
        }
        const turboBpm = baseBpm + 14;
        // Stałe tempo utworu dla danego sektora (przyspiesza muzycznie tylko na żądanie w trybie TURBO!)
        let dynamicTempo = this.turboMode ? turboBpm : baseBpm;

        // Chwilowe zwolnienie tempa podczas efektu DJ Tape-Stop po kolizji
        if (this.ctx.currentTime < this.tapeStopUntil) {
            dynamicTempo *= 0.62;
        }

        const stepDur = 60 / dynamicTempo / 4; // szesnastki
        while (this.nextNoteTime < this.ctx.currentTime + 0.12) {
            if (this.bossMode) {
                this.scheduleBossStep(this.stepIndex, this.nextNoteTime, stepDur);
            } else if (this.presetActive) {
                this.schedulePresetStep(this.stepIndex, this.nextNoteTime, stepDur);
            } else if (lvl === 0) {
                this.scheduleStep(this.stepIndex, this.nextNoteTime, stepDur);
            } else if (lvl === 1) {
                this.scheduleZone2Step(this.stepIndex, this.nextNoteTime, stepDur);
            } else if (lvl === 2) {
                this.scheduleZone3Step(this.stepIndex, this.nextNoteTime, stepDur);
            } else if (lvl === 3) {
                this.scheduleSolarFlareStep(this.stepIndex, this.nextNoteTime, stepDur);
            } else if (lvl === 4) {
                this.scheduleZone4Step(this.stepIndex, this.nextNoteTime, stepDur);
            } else if (lvl === 5) {
                this.scheduleQuantumGridStep(this.stepIndex, this.nextNoteTime, stepDur);
            } else if (lvl === 6) {
                this.schedulePoliceLockdownStep(this.stepIndex, this.nextNoteTime, stepDur);
            } else if (lvl === 7) {
                this.scheduleZone5Step(this.stepIndex, this.nextNoteTime, stepDur);
            } else {
                this.scheduleStep(this.stepIndex, this.nextNoteTime, stepDur);
            }

            // Zegar ćwierćnutowy napędza Gejzery w Sektorach 3-4 i Bloki Glitch w Sektorach 5-6.
            if ((this.stepIndex % 4) === 0) {
                this.pushBeatEvent(this.nextNoteTime, 3, 0, 0, null);
            }

            // Wspólne warstwy aranżacyjne zależne od dokonań gracza i ulepszeń (Shaker, Kontrapunkt, Shimmer Pad, Drum Fill)
            this.scheduleDynamicOverlays(this.stepIndex, this.nextNoteTime, stepDur);

            this.nextNoteTime += stepDur;
            this.stepIndex = (this.stepIndex + 1) % 64;
            this.absoluteStep++;
        }
    }

    getPresetShieldScale() {
        if (this.shields <= 1 && !this.overShield) return 0.62;
        if (this.shields === 2) return 0.82;
        return 1;
    }

    playPresetVoice(engine, midi, time, dur, level, chordDecay, timbreAmount, voiceIndex, quiet) {
        const freq = this.midiToFreq(clamp(midi, 24, 96));
        const duration = clamp(chordDecay, dur * 0.8, 2.4);
        const timbre = clamp(
            Number.isFinite(Number(timbreAmount)) ? Number(timbreAmount) : 0.35,
            0,
            1
        );
        const rawCutoff = clamp(this.getEffectiveParam('chordCutoff', time), 150, 4200);
        const cutoff = quiet ? Math.max(120, rawCutoff * 0.65) : rawCutoff;
        const resonance = clamp(this.getEffectiveParam('chordRes', time), 0.5, 16);
        const attack = engine === 'warm_pad'
            ? Math.min(duration * 0.8, 0.04 + timbre * 0.14)
            : Math.min(duration * 0.8, 0.008);
        const outputGain = this.ctx.createGain();
        outputGain.gain.setValueAtTime(0.001, time);
        outputGain.gain.linearRampToValueAtTime(Math.max(0.001, level), time + attack);
        outputGain.gain.exponentialRampToValueAtTime(0.001, time + duration);

        const voiceFilter = this.ctx.createBiquadFilter();
        voiceFilter.type = engine === 'glass_organ' ? 'highpass' : 'lowpass';
        if (voiceFilter.type === 'lowpass') {
            voiceFilter.frequency.setValueAtTime(Math.min(9000, cutoff * (1.4 + timbre * 1.4)), time);
            voiceFilter.frequency.exponentialRampToValueAtTime(
                Math.max(110, cutoff * (engine === 'acid_pluck' ? 0.25 : 0.45)),
                time + duration * 0.8
            );
        } else {
            voiceFilter.frequency.setValueAtTime(Math.max(180, cutoff * 0.6), time);
        }
        voiceFilter.Q.setValueAtTime(resonance, time);

        outputGain.connect(voiceFilter);
        const shaper = this.ctx.createWaveShaper();
        const driveAmount = engine === 'acid_pluck' || engine === 'dub_stab'
            ? timbre
            : timbre * 0.35;
        const k = driveAmount * 60;
        const curve = new Float32Array(256);
        for (let i = 0; i < curve.length; i++) {
            const x = (i * 2) / (curve.length - 1) - 1;
            curve[i] = ((3 + k) * x * 20 * (Math.PI / 180)) /
                (Math.PI + k * Math.abs(x));
        }
        shaper.curve = curve;
        shaper.oversample = '2x';
        voiceFilter.connect(shaper);
        shaper.connect(this._presetDriveInput || this.musicFilter);

        const oscillator = this.ctx.createOscillator();
        const index = Number.isFinite(voiceIndex) ? voiceIndex : 0;
        let modulator = null;
        if (engine === 'fm_rhodes') {
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(freq, time);
            modulator = this.ctx.createOscillator();
            const modGain = this.ctx.createGain();
            modulator.type = 'sine';
            modulator.frequency.setValueAtTime(freq * 2, time);
            modGain.gain.setValueAtTime(freq * (0.3 + timbre * 2.2), time);
            modGain.gain.exponentialRampToValueAtTime(0.5, time + Math.min(duration, 0.28));
            modulator.connect(modGain);
            modGain.connect(oscillator.frequency);
            modulator.start(time);
            modulator.stop(time + duration + 0.04);
        } else {
            oscillator.frequency.setValueAtTime(freq, time);
            if (engine === 'warm_pad') {
                oscillator.type = index % 2 === 0 ? 'sine' : 'triangle';
                oscillator.detune.setValueAtTime((index - 1.5) * (4 + timbre * 12), time);
            } else if (engine === 'acid_pluck') {
                oscillator.type = 'sawtooth';
                oscillator.detune.setValueAtTime((index - 2) * 3, time);
            } else if (engine === 'glass_organ') {
                oscillator.type = 'sine';
                oscillator.detune.setValueAtTime((index - 1.5) * 2, time);
            } else {
                oscillator.type = index % 2 === 0 ? 'sawtooth' : 'triangle';
                oscillator.detune.setValueAtTime((index - 2) * (3 + timbre * 7), time);
            }
        }
        this.attachPitchBend(oscillator);
        oscillator.connect(outputGain);
        oscillator.start(time);
        oscillator.stop(time + duration + 0.05);
    }

    schedulePresetStep(step, time, dur) {
        const preset = this.preset;
        if (!preset || !this.ctx) return;

        const barStep = step % 16;
        const bar = Math.floor(step / 16);
        const absoluteBar = Math.floor(this.absoluteStep / 16);
        const root = this.getPresetRootMidi();
        const critical = this.shields === 1 && !this.overShield;
        const scale = this.getPresetScale(critical);
        const shieldScale = this.getPresetShieldScale();
        const engine = preset.synthEngine;
        const timbre = this.getEffectiveParam('timbreAmount', time);
        const chordDecayValue = Number(preset.chordDecay);
        const chordDecay = clamp(Number.isFinite(chordDecayValue) ? chordDecayValue : 0.45, 0.08, 2.4);

        if (barStep === 0) this.pushBeatEvent(time, 0, 0, root, scale);

        const kickLevelValue = Number(preset.kickLevel);
        const kickLevel = clamp(Number.isFinite(kickLevelValue) ? kickLevelValue : 0.5, 0, 1);
        if (preset.kickPattern[barStep] && kickLevel > 0) {
            this.pushBeatEvent(time, 1, 1, root, scale);
            const kick = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            kick.type = 'sine';
            kick.frequency.setValueAtTime(125, time);
            kick.frequency.exponentialRampToValueAtTime(38, time + 0.14);
            gain.gain.setValueAtTime(kickLevel * 0.9, time);
            gain.gain.exponentialRampToValueAtTime(0.001, time + 0.36);
            kick.connect(gain);
            gain.connect(this._musicVolumeGain);
            kick.start(time);
            kick.stop(time + 0.38);
        }

        const subPattern = preset.subPattern;
        let lastSubStep = -1;
        for (let i = 0; i < subPattern.length; i++) {
            if (subPattern[i]) {
                lastSubStep = i;
            }
        }
        const skipEvery = Math.max(0, Math.floor(Number(preset.subLastSkipEvery) || 0));
        const isLastSubStep = barStep === lastSubStep;
        const skipSub = skipEvery > 0 && ((absoluteBar + 1) % skipEvery === 0) && isLastSubStep;
        const subLevelValue = Number(preset.subLevel);
        const subLevel = clamp(Number.isFinite(subLevelValue) ? subLevelValue : 0.5, 0, 1);
        if (subPattern[barStep] && !skipSub && subLevel > 0) {
            const interval = isLastSubStep ? (Number(preset.subStepSemitone) || 0) : 0;
            const sub = this.ctx.createOscillator();
            const subFilter = this.ctx.createBiquadFilter();
            const subGain = this.ctx.createGain();
            const waves = ['sine', 'square', 'sawtooth', 'triangle'];
            sub.type = waves.indexOf(preset.subWave) >= 0 ? preset.subWave : 'triangle';
            sub.frequency.setValueAtTime(this.midiToFreq(root + interval), time);
            subFilter.type = 'lowpass';
            const subBaseCutoff = preset.subWave === 'sawtooth' ? 260 : 185;
            subFilter.frequency.setValueAtTime(subBaseCutoff + (isLastSubStep && interval !== 0 ? 70 : 0), time);
            subGain.gain.setValueAtTime(0.001, time);
            subGain.gain.linearRampToValueAtTime(subLevel * shieldScale * 0.45, time + 0.035);
            subGain.gain.exponentialRampToValueAtTime(0.001, time + 0.48);
            sub.connect(subFilter);
            subFilter.connect(subGain);
            subGain.connect(this.musicFilter);
            sub.start(time);
            sub.stop(time + 0.5);
        }

        const chordOn = !!preset.chordPattern[barStep];
        if (chordOn) {
            let firstChordStep = -1;
            let lastChordStep = -1;
            for (let i = 0; i < preset.chordPattern.length; i++) {
                if (preset.chordPattern[i]) {
                    if (firstChordStep < 0) firstChordStep = i;
                    lastChordStep = i;
                }
            }
            const isFirstChord = barStep === firstChordStep;
            const isLastChord = barStep === lastChordStep && lastChordStep !== firstChordStep;
            const lastSemitone = Number(preset.chordLastSemitone) || 0;
            const chordShift = isLastChord && lastSemitone !== 0
                ? lastSemitone
                : (isFirstChord ? 0 : (Number(preset.chordAltSemitone) || 0));
            const quiet = !!preset.chordAltQuiet && !isFirstChord;
            const decayScale = preset.chordAltDecay ? (absoluteBar % 2 === 1 ? 0.75 : 1.18) : 1;
            const decay = chordDecay * decayScale;
            const scaleName = String(preset.scale || '').toLowerCase();
            const intervals = critical
                ? [0, scale[2], scale[4], scale[6], scale[2] + 12]
                : engine === 'glass_organ'
                    ? [0, 7, 12, 19]
                    : scaleName === 'phrygian'
                        ? [0, 1, 7, 10, 12]
                        : scaleName === 'minor' || scaleName === 'aeolian'
                            ? [0, 3, 7, 10, 12]
                            : [0, 3, 7, 10, 14];
            const chordLevel = shieldScale * (engine === 'warm_pad' ? 0.15 : 0.17);
            for (let i = 0; i < intervals.length; i++) {
                this.playPresetVoice(
                    engine,
                    root + 12 + intervals[i] + chordShift,
                    time,
                    dur,
                    chordLevel,
                    decay,
                    timbre,
                    i,
                    quiet
                );
            }
        }

        const hatDensity = clamp((Number(preset.hatDensity) || 0) * shieldScale, 0, 1);
        const noiseLevelValue = Number(preset.noiseLevel);
        const noiseLevel = clamp(Number.isFinite(noiseLevelValue) ? noiseLevelValue : 0.04, 0, 0.2);
        const hatRoll = ((barStep * 37 + bar * 19) % 100) / 100;
        if (this.noiseBuffer && noiseLevel > 0 && barStep % 2 === 1 && hatRoll < hatDensity) {
            const hat = this.ctx.createBufferSource();
            const filter = this.ctx.createBiquadFilter();
            const gain = this.ctx.createGain();
            hat.buffer = this.noiseBuffer;
            filter.type = 'highpass';
            filter.frequency.setValueAtTime(7200, time);
            gain.gain.setValueAtTime(noiseLevel, time);
            gain.gain.exponentialRampToValueAtTime(0.002, time + 0.045);
            hat.connect(filter);
            filter.connect(gain);
            gain.connect(this._musicVolumeGain);
            hat.start(time);
            hat.stop(time + 0.05);
        }
    }

    // Wspólne warstwy interaktywne (shaker, kontrapunkt, shimmer pad Nad-Tarczy, przejścia Drum Fill po Near-Miss)
    scheduleDynamicOverlays(step, time, dur) {
        const barStep = step % 16;
        const bar = Math.floor(step / 16);
        const root = this.liveRoot;
        const scale = this.liveScale;
        const presetLayerScale = this.presetActive ? this.getPresetShieldScale() : 1;
        const preset = this.presetActive ? this.preset : null;
        const overlayScale = preset ? 0.35 * presetLayerScale : presetLayerScale;
        const presetHatDensity = preset
            ? clamp((Number(preset.hatDensity) || 0) * presetLayerScale, 0, 1)
            : 0;
        const hatRoll = ((barStep * 37 + bar * 19) % 100) / 100;
        const presetHasHat = !!preset && barStep % 2 === 1 && hatRoll < presetHatDensity;
        const presetHasMainHit = !!preset && (
            preset.kickPattern[barStep] ||
            preset.subPattern[barStep] ||
            preset.chordPattern[barStep] ||
            presetHasHat
        );
        const presetOpenStep = !preset || !presetHasMainHit;
        const hasCounterpoint = this.layers.counterpoint || this.combo >= 7 || this.tridentActive || this.turboMode;
        const presetCounterpointStep = !!preset && barStep % 4 === 3 && presetOpenStep;
        let presetFillPlayed = false;

        // A. Przejście perkusyjne (Drum Fill) po udanym manewrze "Blisko!" (Near-Miss)
        if (this.drumFillSteps > 0) {
            const fillIdx = 4 - this.drumFillSteps; // 0, 1, 2, 3
            this.drumFillSteps--;
            if (presetOpenStep) {
                const tomNotes = [24, 19, 15, 12];
                const tOsc = this.ctx.createOscillator();
                const tGain = this.ctx.createGain();
                tOsc.type = 'triangle';
                const fStart = this.midiToFreq(root + tomNotes[fillIdx]);
                tOsc.frequency.setValueAtTime(fStart * 1.18, time);
                tOsc.frequency.exponentialRampToValueAtTime(fStart * 0.72, time + dur * 0.9);
                tGain.gain.setValueAtTime((preset ? 0.07 : 0.20) * presetLayerScale, time);
                tGain.gain.exponentialRampToValueAtTime(0.004, time + dur * 0.95);
                tOsc.connect(tGain);
                tGain.connect(this.limiter);
                tOsc.start(time);
                tOsc.stop(time + dur);
                presetFillPlayed = !!preset;

                if (this.noiseBuffer && fillIdx >= 2) {
                    const sn = this.ctx.createBufferSource();
                    sn.buffer = this.noiseBuffer;
                    const flt = this.ctx.createBiquadFilter();
                    flt.type = 'bandpass';
                    flt.frequency.setValueAtTime(2100, time);
                    const sg = this.ctx.createGain();
                    sg.gain.setValueAtTime((preset ? 0.056 : 0.16) * presetLayerScale, time);
                    sg.gain.exponentialRampToValueAtTime(0.004, time + dur * 0.9);
                    sn.connect(flt);
                    flt.connect(sg);
                    sg.connect(this.limiter);
                    sn.start(time);
                    sn.stop(time + dur);
                }
            }
        }

        // B. Warstwa 16-tkowego Shakera / Hi-Hatu (odblokowana przez Dopalacz Jonowy lub Combo >= 4 / Turbo / Boost Pad)
        const hasShaker = this.layers.shaker || this.combo >= 4 || this.turboMode || this.boostPadActive;
        const presetShakerStep = !preset || (
            !presetFillPlayed &&
            !(hasCounterpoint && presetCounterpointStep) &&
            !presetHasMainHit
        );
        if (hasShaker && this.noiseBuffer && (barStep % 2 === 1) && presetShakerStep) {
            const sh = this.ctx.createBufferSource();
            sh.buffer = this.noiseBuffer;
            const shFlt = this.ctx.createBiquadFilter();
            shFlt.type = 'highpass';
            shFlt.frequency.setValueAtTime(7800, time);
            const shGain = this.ctx.createGain();
            const accent = ((barStep % 4 === 3) ? 0.072 : 0.046) * overlayScale;
            shGain.gain.setValueAtTime(accent, time);
            shGain.gain.exponentialRampToValueAtTime(0.002, time + 0.045);
            sh.connect(shFlt);
            shFlt.connect(shGain);
            shGain.connect(this._musicVolumeGain);
            sh.start(time);
            sh.stop(time + 0.05);
        }

        // C. Harmoniczny kontrapunkt syntezatora (odblokowany przez Kondensatory Plazmy lub Combo >= 7 / Trójząb / Turbo)
        const counterpointStep = preset
            ? (presetCounterpointStep && !presetFillPlayed)
            : (barStep % 4 === 2 || barStep === 15);
        if (hasCounterpoint && counterpointStep) {
            const deg = (Math.floor(barStep / 4) * 2 + 2) % scale.length;
            const cpNote = root + 24 + scale[deg];
            const cpOsc = this.ctx.createOscillator();
            const cpGain = this.ctx.createGain();
            cpOsc.type = 'triangle';
            this.attachPitchBend(cpOsc);
            cpOsc.frequency.setValueAtTime(this.midiToFreq(cpNote), time);
            cpGain.gain.setValueAtTime(0.095 * overlayScale, time);
            cpGain.gain.exponentialRampToValueAtTime(0.003, time + dur * 1.55);
            cpOsc.connect(cpGain);
            cpGain.connect(this.musicFilter);
            cpOsc.start(time);
            cpOsc.stop(time + dur * 1.6);
        }

        // D. Shimmer Pad Nad-Tarczy (odblokowany przez Generator Pancerza lub aktywną Nad-Tarczę)
        const hasShimmer = this.layers.shimmer || this.overShield;
        if (hasShimmer && (barStep === 0 || barStep === 8) &&
            (!preset || (presetOpenStep && !presetFillPlayed))) {
            const padInterval = barStep === 0 ? 7 : 12;
            const padOsc = this.ctx.createOscillator();
            const padGain = this.ctx.createGain();
            padOsc.type = 'sine';
            this.attachPitchBend(padOsc);
            padOsc.frequency.setValueAtTime(this.midiToFreq(root + 24 + padInterval), time);
            const padGainLevel = 0.064 * overlayScale;
            const padDurationScale = preset ? 3.6 : 7.2;
            padGain.gain.setValueAtTime(0.001, time);
            padGain.gain.linearRampToValueAtTime(padGainLevel, time + dur * 1.5);
            padGain.gain.exponentialRampToValueAtTime(0.002, time + dur * padDurationScale);
            padOsc.connect(padGain);
            padGain.connect(this.musicFilter);
            padOsc.start(time);
            padOsc.stop(time + dur * (padDurationScale + 0.2));
        }
    }

    // Poziom 3 (CRIMSON CORE): Cyber-Metal / Trance Core 132 BPM (skala frygijska dominanta + tryb lokrycki przy 1 osłonie + Build-Up przed Bossem)
    // SOLAR FLARE (138 BPM): baza nutowa i kroków CRIMSON CORE, jaśniejszy
    // filtr, ostrzejszy lead i krótsze obwiednie perkusji.
    scheduleSolarFlareStep(step, time, dur) {
        const bar = Math.floor(step / 16);
        const barStep = step % 16;
        const cycleShift = ((this.cycle - 1) % 4) * 2;
        const isCritical = (this.shields === 1 && !this.overShield);
        const buildUp = (!this.bossMode && this.bossProgress > 0.85)
            ? clamp((this.bossProgress - 0.85) / 0.15, 0, 1)
            : 0;
        const pitchClimb = buildUp > 0 ? Math.floor(buildUp * 4) : 0;

        const solarRoots = [40, 41, 43, 41];
        const root = solarRoots[bar] + cycleShift + pitchClimb;
        const solarScale = isCritical
            ? [0, 1, 3, 5, 6, 8, 10, 12]
            : (bar === 0
                ? [0, 1, 4, 7, 10, 12, 16, 19]
                : (bar === 2 ? [0, 3, 7, 10, 12, 15, 19, 24] : [0, 4, 7, 11, 12, 16, 19, 24]));
        if (barStep === 0) this.pushBeatEvent(time, 0, 0, root, solarScale);

        let playKick = false;
        let kickStrength = 1.0;
        if (isCritical) {
            playKick = (barStep === 0 || barStep === 2 || barStep === 8 || barStep === 10);
            kickStrength = (barStep === 0 || barStep === 8) ? 1.0 : 0.72;
        } else if (buildUp > 0.45) {
            playKick = (barStep === 0);
        } else {
            playKick = (barStep % 4 === 0 || barStep === 14);
            kickStrength = barStep === 14 ? 0.68 : 1.0;
        }
        if (playKick) {
            this.pushBeatEvent(time, 1, kickStrength, root, solarScale);
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(178, time);
            osc.frequency.exponentialRampToValueAtTime(42, time + 0.075);
            gain.gain.setValueAtTime(0.52 * kickStrength, time);
            gain.gain.exponentialRampToValueAtTime(0.001, time + 0.10);
            osc.connect(gain);
            gain.connect(this._musicVolumeGain);
            osc.start(time);
            osc.stop(time + 0.11);
        }

        if (barStep % 4 !== 1) {
            const oct = (barStep === 3 || barStep === 7 || barStep === 11 || barStep === 15) ? 12 : 0;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'square';
            this.attachPitchBend(osc);
            osc.frequency.setValueAtTime(this.midiToFreq(root - 12 + oct), time);
            gain.gain.setValueAtTime(0.18, time);
            gain.gain.exponentialRampToValueAtTime(0.004, time + dur * 0.68);
            osc.connect(gain);
            gain.connect(this.musicFilter);
            osc.start(time);
            osc.stop(time + dur * 0.72);
        }

        const solarArp = isCritical
            ? [12, 13, 15, 18, 17, 15, 13, 12]
            : [12, 13, 16, 17, 19, 17, 16, 13];
        const note = root + solarArp[barStep % solarArp.length];
        const lead = this.ctx.createOscillator();
        const leadGain = this.ctx.createGain();
        lead.type = 'triangle';
        this.attachPitchBend(lead);
        lead.frequency.setValueAtTime(this.midiToFreq(note + (this.turboMode ? 12 : 0)), time);
        leadGain.gain.setValueAtTime(0.118, time);
        leadGain.gain.exponentialRampToValueAtTime(0.003, time + dur * 0.72);
        lead.connect(leadGain);
        leadGain.connect(this.musicFilter);
        lead.start(time);
        lead.stop(time + dur * 0.76);

        if (barStep === 0 || barStep === 6) {
            const chordIv = isCritical ? [0, 6] : [0, 7];
            chordIv.forEach((iv) => {
                const pOsc = this.ctx.createOscillator();
                const pGain = this.ctx.createGain();
                pOsc.type = 'square';
                this.attachPitchBend(pOsc);
                pOsc.frequency.setValueAtTime(this.midiToFreq(root + iv), time);
                pGain.gain.setValueAtTime(0.058, time);
                pGain.gain.exponentialRampToValueAtTime(0.002, time + dur * 2.1);
                pOsc.connect(pGain);
                pGain.connect(this.musicFilter);
                pOsc.start(time);
                pOsc.stop(time + dur * 2.2);
            });
        }

        if (this.noiseBuffer) {
            const isRollSnare = buildUp > 0.25 && (
                (buildUp > 0.72 && barStep % 2 === 0) ||
                (buildUp > 0.45 && barStep % 4 === 0)
            );
            if (barStep === 4 || barStep === 12 || isRollSnare) {
                this.pushBeatEvent(time, 2, isRollSnare ? 0.62 : 1.0, root, solarScale);
                const noise = this.ctx.createBufferSource();
                noise.buffer = this.noiseBuffer;
                const filter = this.ctx.createBiquadFilter();
                filter.type = 'bandpass';
                filter.frequency.setValueAtTime(2200 + buildUp * 700, time);
                const gain = this.ctx.createGain();
                gain.gain.setValueAtTime(isRollSnare ? 0.16 : 0.23, time);
                gain.gain.exponentialRampToValueAtTime(0.003, time + 0.11);
                noise.connect(filter);
                filter.connect(gain);
                gain.connect(this.limiter);
                noise.start(time);
                noise.stop(time + 0.12);
            } else if (barStep % 2 === 1) {
                const hat = this.ctx.createBufferSource();
                hat.buffer = this.noiseBuffer;
                const hatFilter = this.ctx.createBiquadFilter();
                hatFilter.type = 'highpass';
                hatFilter.frequency.setValueAtTime(8200, time);
                const hatGain = this.ctx.createGain();
                hatGain.gain.setValueAtTime(0.052, time);
                hatGain.gain.exponentialRampToValueAtTime(0.002, time + 0.035);
                hat.connect(hatFilter);
                hatFilter.connect(hatGain);
                hatGain.connect(this._musicVolumeGain);
                hat.start(time);
                hat.stop(time + 0.040);
            }
        }
    }

    scheduleZone3Step(step, time, dur) {
        const bar = Math.floor(step / 16);
        const barStep = step % 16;
        const cycleShift = ((this.cycle - 1) % 4) * 2;
        const isCritical = (this.shields === 1 && !this.overShield);
        const buildUp = (!this.bossMode && this.bossProgress > 0.85)
            ? clamp((this.bossProgress - 0.85) / 0.15, 0, 1)
            : 0;
        const pitchClimb = buildUp > 0 ? Math.floor(buildUp * 4) : 0;

        const coreRoots = [40, 41, 43, 41];
        const root = coreRoots[bar] + cycleShift + pitchClimb;
        const z3Scale = isCritical
            ? [0, 1, 3, 5, 6, 8, 10, 12] // Mroczna skala lokrycka w stanie krytycznym
            : (bar === 0
                ? [0, 1, 4, 7, 10, 12, 16, 19]
                : (bar === 2 ? [0, 3, 7, 10, 12, 15, 19, 24] : [0, 4, 7, 11, 12, 16, 19, 24]));
        if (barStep === 0) this.pushBeatEvent(time, 0, 0, root, z3Scale);

        // 1. Stopa: puls "bicia serca" przy 1 osłonie, wyciszenie w drugiej połowie Build-Upu, normalnie podwójna stopa Cyber-Metal
        let playKick = false;
        let kickStrength = 1.0;
        if (isCritical) {
            playKick = (barStep === 0 || barStep === 2 || barStep === 8 || barStep === 10);
            kickStrength = (barStep === 0 || barStep === 8) ? 1.0 : 0.72;
        } else if (buildUp > 0.45) {
            playKick = (barStep === 0);
        } else {
            playKick = (barStep % 4 === 0 || barStep === 14 || barStep === 15);
            kickStrength = barStep >= 14 ? 0.72 : 1.0;
        }

        if (playKick) {
            this.pushBeatEvent(time, 1, kickStrength, root, z3Scale);
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(165, time);
            osc.frequency.exponentialRampToValueAtTime(38, time + 0.10);
            g.gain.setValueAtTime(0.58 * kickStrength, time);
            g.gain.exponentialRampToValueAtTime(0.001, time + 0.13);
            osc.connect(g);
            g.connect(this._musicVolumeGain);
            osc.start(time);
            osc.stop(time + 0.14);
        }

        // 2. Galopujący szesnastkowy bas E-Core
        if (barStep % 4 !== 1) {
            const oct = (barStep === 3 || barStep === 7 || barStep === 11 || barStep === 15) ? 12 : 0;
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'sawtooth';
            this.attachPitchBend(osc);
            osc.frequency.setValueAtTime(this.midiToFreq(root - 12 + oct), time);
            g.gain.setValueAtTime(0.22, time);
            g.gain.exponentialRampToValueAtTime(0.005, time + dur * 0.82);
            osc.connect(g);
            g.connect(this.musicFilter);
            osc.start(time);
            osc.stop(time + dur * 0.86);
        }

        // 3. Hipnotyczny Trance-Core Lead
        const phrygianArp = isCritical
            ? [12, 13, 15, 18, 17, 15, 13, 12, 12, 15, 18, 20, 18, 15, 13, 12]
            : [12, 13, 16, 17, 19, 17, 16, 13, 12, 16, 19, 20, 19, 17, 16, 13];
        const note = root + phrygianArp[barStep];
        const lOsc = this.ctx.createOscillator();
        const lGain = this.ctx.createGain();
        lOsc.type = 'sawtooth';
        this.attachPitchBend(lOsc);
        lOsc.frequency.setValueAtTime(this.midiToFreq(note + (this.turboMode ? 12 : 0)), time);
        lGain.gain.setValueAtTime(0.105, time);
        lGain.gain.exponentialRampToValueAtTime(0.004, time + dur * 0.88);
        lOsc.connect(lGain);
        lGain.connect(this.musicFilter);
        lOsc.start(time);
        lOsc.stop(time + dur * 0.92);

        // Power-chord kwintowy (lub tryton przy 1 osłonie)
        if (barStep === 0 || barStep === 6) {
            const chordIv = isCritical ? [0, 6] : [0, 7];
            chordIv.forEach((iv) => {
                const pOsc = this.ctx.createOscillator();
                const pGain = this.ctx.createGain();
                pOsc.type = 'square';
                this.attachPitchBend(pOsc);
                pOsc.frequency.setValueAtTime(this.midiToFreq(root + iv), time);
                pGain.gain.setValueAtTime(0.065, time);
                pGain.gain.exponentialRampToValueAtTime(0.003, time + dur * 2.6);
                pOsc.connect(pGain);
                pGain.connect(this.musicFilter);
                pOsc.start(time);
                pOsc.stop(time + dur * 2.7);
            });
        }

        // 4. Ciężki werbel (z narastającą rolką Build-Up przed Bossem) + talerze
        if (this.noiseBuffer) {
            const isRollSnare = buildUp > 0.25 && (
                (buildUp > 0.72 && barStep % 2 === 0) ||
                (buildUp > 0.45 && barStep % 4 === 0)
            );
            if (barStep === 4 || barStep === 12 || isRollSnare) {
                this.pushBeatEvent(time, 2, isRollSnare ? 0.65 : 1.0, root, z3Scale);
                const noise = this.ctx.createBufferSource();
                noise.buffer = this.noiseBuffer;
                const filter = this.ctx.createBiquadFilter();
                filter.type = 'bandpass';
                filter.frequency.setValueAtTime(1950 + buildUp * 600, time);
                const nGain = this.ctx.createGain();
                nGain.gain.setValueAtTime(isRollSnare ? (0.14 + buildUp * 0.14) : 0.26, time);
                nGain.gain.exponentialRampToValueAtTime(0.004, time + 0.15);
                noise.connect(filter);
                filter.connect(nGain);
                nGain.connect(this.limiter);
                noise.start(time);
                noise.stop(time + 0.16);
            } else if (barStep % 2 === 1) {
                const hat = this.ctx.createBufferSource();
                hat.buffer = this.noiseBuffer;
                const hFilter = this.ctx.createBiquadFilter();
                hFilter.type = 'highpass';
                hFilter.frequency.setValueAtTime(7200, time);
                const hGain = this.ctx.createGain();
                hGain.gain.setValueAtTime(0.055, time);
                hGain.gain.exponentialRampToValueAtTime(0.002, time + 0.05);
                hat.connect(hFilter);
                hFilter.connect(hGain);
                hGain.connect(this._musicVolumeGain);
                hat.start(time);
                hat.stop(time + 0.055);
            }
        }
    }

    // POLICE LOCKDOWN (138 BPM): twardy puls pościgowy, ostrzejszy filtr i krótkie obwiednie.
    schedulePoliceLockdownStep(step, time, dur) {
        const bar = Math.floor(step / 16);
        const barStep = step % 16;
        const root = [43, 41, 48, 40][bar] + ((this.cycle - 1) % 3);
        const scale = (this.shields === 1 && !this.overShield)
            ? [0,1,3,6,7,10,12,15]
            : [0,3,7,10,12,15,19,22];
        if (barStep === 0) this.pushBeatEvent(time, 0, 0, root, scale);

        if (barStep % 2 === 0 || barStep === 10 || barStep === 14) {
            this.pushBeatEvent(time, 1, barStep === 10 ? 0.82 : 1.0, root, scale);
            const kick = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            kick.type = 'square';
            kick.frequency.setValueAtTime(158, time);
            kick.frequency.exponentialRampToValueAtTime(34, time + 0.07);
            gain.gain.setValueAtTime(0.46, time);
            gain.gain.exponentialRampToValueAtTime(0.001, time + 0.095);
            kick.connect(gain); gain.connect(this._musicVolumeGain);
            kick.start(time); kick.stop(time + 0.105);
        }

        if (barStep % 2 === 0) {
            const bass = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            bass.type = 'sawtooth';
            this.attachPitchBend(bass);
            bass.frequency.setValueAtTime(this.midiToFreq(root - 12 + (barStep % 8 === 6 ? 12 : 0)), time);
            gain.gain.setValueAtTime(0.19, time);
            gain.gain.exponentialRampToValueAtTime(0.003, time + dur * 0.68);
            bass.connect(gain); gain.connect(this.musicFilter);
            bass.start(time); bass.stop(time + dur * 0.72);
        }

        const siren = [12,15,19,15,12,10,15,17][barStep % 8];
        const lead = this.ctx.createOscillator();
        const leadGain = this.ctx.createGain();
        lead.type = 'square';
        this.attachPitchBend(lead);
        lead.frequency.setValueAtTime(this.midiToFreq(root + siren + (this.turboMode ? 12 : 0)), time);
        leadGain.gain.setValueAtTime(0.085, time);
        leadGain.gain.exponentialRampToValueAtTime(0.002, time + dur * 0.62);
        lead.connect(leadGain); leadGain.connect(this.musicFilter);
        lead.start(time); lead.stop(time + dur * 0.66);

        if (this.noiseBuffer && (barStep === 4 || barStep === 12 || (this.combo >= 8 && barStep % 4 === 2))) {
            this.pushBeatEvent(time, 2, 0.88, root, scale);
            const noise = this.ctx.createBufferSource();
            noise.buffer = this.noiseBuffer;
            const filter = this.ctx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(3200, time);
            const gain = this.ctx.createGain();
            gain.gain.setValueAtTime(0.16, time);
            gain.gain.exponentialRampToValueAtTime(0.002, time + 0.08);
            noise.connect(filter); filter.connect(gain); gain.connect(this.limiter);
            noise.start(time); noise.stop(time + 0.09);
        }
    }

    // QUANTUM GRID (140 BPM): baza nutowa EMERALD MATRIX, cyfrowy filtr
    // i krótsze, bardziej geometryczne obwiednie bez zmiany quarterBeat.
    scheduleQuantumGridStep(step, time, dur) {
        const bar = Math.floor(step / 16);
        const barStep = step % 16;
        const cycleShift = ((this.cycle - 1) % 4) * 2;
        const isCritical = (this.shields === 1 && !this.overShield);
        const buildUp = (!this.bossMode && this.bossProgress > 0.85)
            ? clamp((this.bossProgress - 0.85) / 0.15, 0, 1)
            : 0;
        const quantumRoots = [45, 43, 48, 41];
        const root = quantumRoots[bar] + cycleShift + (buildUp > 0 ? Math.floor(buildUp * 4) : 0);
        const scale = isCritical
            ? [0, 1, 3, 6, 7, 10, 12, 15]
            : [0, 3, 7, 10, 12, 15, 19, 22];
        if (barStep === 0) this.pushBeatEvent(time, 0, 0, root, scale);

        const playKick = isCritical
            ? (barStep === 0 || barStep === 8)
            : (barStep % 4 === 0);
        if (playKick) {
            this.pushBeatEvent(time, 1, isCritical ? 0.9 : 1.0, root, scale);
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(152, time);
            osc.frequency.exponentialRampToValueAtTime(36, time + 0.09);
            gain.gain.setValueAtTime(0.50, time);
            gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);
            osc.connect(gain);
            gain.connect(this._musicVolumeGain);
            osc.start(time);
            osc.stop(time + 0.13);
        }

        const bass303 = [0, 0, 12, 7, 3, 12, 10, 7];
        if (barStep % 2 === 0) {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'square';
            this.attachPitchBend(osc);
            osc.frequency.setValueAtTime(this.midiToFreq(root - 12 + bass303[(barStep / 2) % bass303.length]), time);
            gain.gain.setValueAtTime(0.15, time);
            gain.gain.exponentialRampToValueAtTime(0.004, time + dur * 0.72);
            osc.connect(gain);
            gain.connect(this.musicFilter);
            osc.start(time);
            osc.stop(time + dur * 0.76);
        }

        const arp = [12, 15, 19, 22, 15, 12, 19, 24];
        const lead = this.ctx.createOscillator();
        const leadGain = this.ctx.createGain();
        lead.type = 'sawtooth';
        this.attachPitchBend(lead);
        lead.frequency.setValueAtTime(this.midiToFreq(root + arp[barStep % arp.length] + (this.turboMode ? 12 : 0)), time);
        leadGain.gain.setValueAtTime(0.09, time);
        leadGain.gain.exponentialRampToValueAtTime(0.003, time + dur * 0.76);
        lead.connect(leadGain);
        leadGain.connect(this.musicFilter);
        lead.start(time);
        lead.stop(time + dur * 0.8);

        if (this.noiseBuffer && (barStep === 4 || barStep === 12 || (buildUp > 0.45 && barStep % 4 === 0))) {
            this.pushBeatEvent(time, 2, 0.82, root, scale);
            const noise = this.ctx.createBufferSource();
            noise.buffer = this.noiseBuffer;
            const filter = this.ctx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(3600 + buildUp * 1400, time);
            const gain = this.ctx.createGain();
            gain.gain.setValueAtTime(0.17, time);
            gain.gain.exponentialRampToValueAtTime(0.003, time + 0.09);
            noise.connect(filter);
            filter.connect(gain);
            gain.connect(this.limiter);
            noise.start(time);
            noise.stop(time + 0.10);
        }
    }

    // Poziom 5 (EMERALD MATRIX): Acid / Goa Cyber-Synthwave 132 BPM.
    scheduleZone4Step(step, time, dur) {
        const bar = Math.floor(step / 16);
        const barStep = step % 16;
        const cycleShift = ((this.cycle - 1) % 4) * 2;
        const isCritical = (this.shields === 1 && !this.overShield);
        const buildUp = (!this.bossMode && this.bossProgress > 0.85)
            ? clamp((this.bossProgress - 0.85) / 0.15, 0, 1)
            : 0;
        const pitchClimb = buildUp > 0 ? Math.floor(buildUp * 4) : 0;

        // D Dorian / Matrix: Dm -> F -> G -> Bb
        const matrixRoots = [38, 41, 43, 46];
        const root = matrixRoots[bar] + cycleShift + pitchClimb;
        const z4Scale = isCritical
            ? [0, 1, 3, 5, 6, 8, 10, 12]
            : [0, 2, 3, 5, 7, 9, 10, 12, 15, 19];
        if (barStep === 0) this.pushBeatEvent(time, 0, 0, root, z4Scale);

        let playKick = false;
        let kickStrength = 1.0;
        if (isCritical) {
            playKick = (barStep === 0 || barStep === 2 || barStep === 8 || barStep === 10);
            kickStrength = (barStep === 0 || barStep === 8) ? 1.0 : 0.72;
        } else if (buildUp > 0.45) {
            playKick = (barStep === 0);
        } else {
            playKick = (barStep % 4 === 0 || (bar % 2 === 1 && barStep === 14));
            kickStrength = barStep === 14 ? 0.76 : 1.0;
        }

        if (playKick) {
            this.pushBeatEvent(time, 1, kickStrength, root, z4Scale);
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(158, time);
            osc.frequency.exponentialRampToValueAtTime(36, time + 0.11);
            g.gain.setValueAtTime(0.58 * kickStrength, time);
            g.gain.exponentialRampToValueAtTime(0.001, time + 0.14);
            osc.connect(g);
            g.connect(this._musicVolumeGain);
            osc.start(time);
            osc.stop(time + 0.15);
        }

        // Bulgoczący, skaczący o oktawę bas Acid-303 na każdej szesnastce
        const acidOct = [0, 12, 0, 12, 7, 0, 12, 10, 0, 12, 0, 15, 12, 7, 10, 12];
        const bPitch = root - 12 + (isCritical && acidOct[barStep] === 7 ? 6 : acidOct[barStep]);
        const bOsc = this.ctx.createOscillator();
        const bGain = this.ctx.createGain();
        bOsc.type = (barStep % 3 === 0) ? 'sawtooth' : 'square';
        this.attachPitchBend(bOsc);
        bOsc.frequency.setValueAtTime(this.midiToFreq(bPitch), time);
        const accent = (barStep % 4 === 2) ? 0.23 : 0.17;
        bGain.gain.setValueAtTime(accent, time);
        bGain.gain.exponentialRampToValueAtTime(0.005, time + dur * 0.78);
        bOsc.connect(bGain);
        bGain.connect(this.musicFilter);
        bOsc.start(time);
        bOsc.stop(time + dur * 0.82);

        // Kaskadowy cyfrowy motyw Matrix-Arp
        const codeArp = isCritical
            ? [12, 15, 18, 24, 18, 15, 13, 12, 15, 18, 23, 18, 15, 13, 12, -1]
            : [12, 15, 19, 24, 21, 19, 15, 14, 15, 19, 22, 26, 24, 19, 15, -1];
        const cNote = codeArp[barStep];
        if (cNote !== -1) {
            const lOsc = this.ctx.createOscillator();
            const lGain = this.ctx.createGain();
            lOsc.type = 'triangle';
            this.attachPitchBend(lOsc);
            lOsc.frequency.setValueAtTime(this.midiToFreq(root + cNote + (this.turboMode ? 12 : 0)), time);
            lGain.gain.setValueAtTime(0.115, time);
            lGain.gain.exponentialRampToValueAtTime(0.003, time + dur * 0.92);
            lOsc.connect(lGain);
            lGain.connect(this.musicFilter);
            lOsc.start(time);
            lOsc.stop(time + dur * 0.96);
        }

        if (this.noiseBuffer) {
            const isRollSnare = buildUp > 0.25 && ((buildUp > 0.72 && barStep % 2 === 0) || (buildUp > 0.45 && barStep % 4 === 0));
            if (barStep === 4 || barStep === 12 || isRollSnare) {
                this.pushBeatEvent(time, 2, isRollSnare ? 0.65 : 1.0, root, z4Scale);
                const noise = this.ctx.createBufferSource();
                noise.buffer = this.noiseBuffer;
                const filter = this.ctx.createBiquadFilter();
                filter.type = 'bandpass';
                filter.frequency.setValueAtTime(2100 + buildUp * 550, time);
                const nGain = this.ctx.createGain();
                nGain.gain.setValueAtTime(isRollSnare ? (0.14 + buildUp * 0.12) : 0.24, time);
                nGain.gain.exponentialRampToValueAtTime(0.004, time + 0.14);
                noise.connect(filter);
                filter.connect(nGain);
                nGain.connect(this.limiter);
                noise.start(time);
                noise.stop(time + 0.15);
            } else if (barStep % 2 === 1) {
                const hat = this.ctx.createBufferSource();
                hat.buffer = this.noiseBuffer;
                const hFilter = this.ctx.createBiquadFilter();
                hFilter.type = 'highpass';
                hFilter.frequency.setValueAtTime(7900, time);
                const hGain = this.ctx.createGain();
                hGain.gain.setValueAtTime(0.05, time);
                hGain.gain.exponentialRampToValueAtTime(0.002, time + 0.042);
                hat.connect(hFilter);
                hFilter.connect(hGain);
                hGain.connect(this._musicVolumeGain);
                hat.start(time);
                hat.stop(time + 0.048);
            }
        }
    }

    // Poziom 8 (ASTRAL VOID): Epicki Space-Synthwave Finale 136 BPM (hymniczna progresja F#m -> D -> A -> E)
    scheduleZone5Step(step, time, dur) {
        const bar = Math.floor(step / 16);
        const barStep = step % 16;
        const cycleShift = ((this.cycle - 1) % 4) * 2;
        const isCritical = (this.shields === 1 && !this.overShield);
        const buildUp = (!this.bossMode && this.bossProgress > 0.85)
            ? clamp((this.bossProgress - 0.85) / 0.15, 0, 1)
            : 0;
        const pitchClimb = buildUp > 0 ? Math.floor(buildUp * 4) : 0;

        // Epicka progresja finału: F#m -> D -> A -> E
        const astralRoots = [42, 38, 45, 40];
        const root = astralRoots[bar] + cycleShift + pitchClimb;
        const z5Scale = isCritical
            ? [0, 1, 3, 5, 6, 8, 10, 12]
            : (bar === 0 ? [0, 3, 7, 10, 12, 15, 19, 24] : [0, 4, 7, 11, 12, 16, 19, 24]);
        if (barStep === 0) this.pushBeatEvent(time, 0, 0, root, z5Scale);

        let playKick = false;
        let kickStrength = 1.0;
        if (isCritical) {
            playKick = (barStep === 0 || barStep === 2 || barStep === 8 || barStep === 10);
            kickStrength = (barStep === 0 || barStep === 8) ? 1.0 : 0.72;
        } else if (buildUp > 0.45) {
            playKick = (barStep === 0);
        } else {
            playKick = (barStep % 4 === 0 || barStep === 10);
            kickStrength = barStep === 10 ? 0.82 : 1.0;
        }

        if (playKick) {
            this.pushBeatEvent(time, 1, kickStrength, root, z5Scale);
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(160, time);
            osc.frequency.exponentialRampToValueAtTime(34, time + 0.13);
            g.gain.setValueAtTime(0.60 * kickStrength, time);
            g.gain.exponentialRampToValueAtTime(0.001, time + 0.15);
            osc.connect(g);
            g.connect(this._musicVolumeGain);
            osc.start(time);
            osc.stop(time + 0.16);
        }

        // Galopujący kosmiczny bas oktawowy
        const spaceBass = [0, 0, 12, 0, 0, 12, 7, 0, 0, 0, 12, 0, 7, 12, 15, 12];
        const sbOff = isCritical && spaceBass[barStep] === 7 ? 6 : spaceBass[barStep];
        const bOsc = this.ctx.createOscillator();
        const bGain = this.ctx.createGain();
        bOsc.type = 'sawtooth';
        this.attachPitchBend(bOsc);
        bOsc.frequency.setValueAtTime(this.midiToFreq(root - 12 + sbOff), time);
        bGain.gain.setValueAtTime(0.22, time);
        bGain.gain.exponentialRampToValueAtTime(0.005, time + dur * 0.86);
        bOsc.connect(bGain);
        bGain.connect(this.musicFilter);
        bOsc.start(time);
        bOsc.stop(time + dur * 0.9);

        // Szerokie akordy kosmiczne na początku i w połowie taktu
        if (barStep === 0 || barStep === 8) {
            const chordIv = isCritical ? [0, 6, 12] : (bar === 0 ? [0, 3, 7] : [0, 4, 7]);
            for (let c = 0; c < chordIv.length; c++) {
                const cOsc = this.ctx.createOscillator();
                const cGain = this.ctx.createGain();
                cOsc.type = 'sawtooth';
                this.attachPitchBend(cOsc);
                cOsc.detune.setValueAtTime((c - 1) * 8, time);
                cOsc.frequency.setValueAtTime(this.midiToFreq(root + 12 + chordIv[c]), time);
                cGain.gain.setValueAtTime(0.052, time);
                cGain.gain.exponentialRampToValueAtTime(0.003, time + dur * 4.2);
                cOsc.connect(cGain);
                cGain.connect(this.musicFilter);
                cOsc.start(time);
                cOsc.stop(time + dur * 4.3);
            }
        }

        // Szybujący motyw przewodni Astral Lead
        const astralLead = isCritical
            ? [24, -1, 23, 18, -1, 15, 18, -1, 24, -1, 25, 23, -1, 18, 15, -1]
            : [24, -1, 19, 22, -1, 24, 27, -1, 26, -1, 24, 19, -1, 22, 24, -1];
        const lNote = astralLead[barStep];
        if (lNote !== -1) {
            const lOsc = this.ctx.createOscillator();
            const lGain = this.ctx.createGain();
            lOsc.type = 'sawtooth';
            this.attachPitchBend(lOsc);
            lOsc.frequency.setValueAtTime(this.midiToFreq(root + lNote + (this.turboMode ? 12 : 0)), time);
            lGain.gain.setValueAtTime(0.115, time);
            lGain.gain.exponentialRampToValueAtTime(0.004, time + dur * 1.45);
            lOsc.connect(lGain);
            lGain.connect(this.musicFilter);
            lOsc.start(time);
            lOsc.stop(time + dur * 1.5);
        }

        if (this.noiseBuffer) {
            const isRollSnare = buildUp > 0.25 && ((buildUp > 0.72 && barStep % 2 === 0) || (buildUp > 0.45 && barStep % 4 === 0));
            if (barStep === 4 || barStep === 12 || isRollSnare) {
                this.pushBeatEvent(time, 2, isRollSnare ? 0.65 : 1.0, root, z5Scale);
                const noise = this.ctx.createBufferSource();
                noise.buffer = this.noiseBuffer;
                const filter = this.ctx.createBiquadFilter();
                filter.type = 'bandpass';
                filter.frequency.setValueAtTime(1850 + buildUp * 650, time);
                const nGain = this.ctx.createGain();
                nGain.gain.setValueAtTime(isRollSnare ? (0.15 + buildUp * 0.13) : 0.27, time);
                nGain.gain.exponentialRampToValueAtTime(0.004, time + 0.16);
                noise.connect(filter);
                filter.connect(nGain);
                nGain.connect(this.limiter);
                noise.start(time);
                noise.stop(time + 0.17);
            } else if (barStep % 2 === 1) {
                const hat = this.ctx.createBufferSource();
                hat.buffer = this.noiseBuffer;
                const hFilter = this.ctx.createBiquadFilter();
                hFilter.type = 'highpass';
                hFilter.frequency.setValueAtTime(7500, time);
                const hGain = this.ctx.createGain();
                hGain.gain.setValueAtTime(0.054, time);
                hGain.gain.exponentialRampToValueAtTime(0.002, time + 0.048);
                hat.connect(hFilter);
                hFilter.connect(hGain);
                hGain.connect(this._musicVolumeGain);
                hat.start(time);
                hat.stop(time + 0.052);
            }
        }
    }

    // Wielofazowa muzyka walki z Bossem (reaguje na zbijanie generatorów OMEGI i HP Bossa)
    scheduleBossStep(step, time, dur) {
        const bar = Math.floor(step / 16);
        const barStep = step % 16;
        const isOverlord = (this.bossTier === 4 || this.bossTier === 6);
        const phase = this.bossPhase; // 0, 1 lub 2 (Double-Time)
        const baseRoot = this.bossTier === 6
            ? [37, 38, 40, 35][bar]
            : (this.bossTier === 4 ? [38, 39, 41, 37][bar] : (this.bossTier === 5 ? [40, 43, 41, 45][bar] : (this.bossTier === 0 ? [43, 42, 45, 40][bar] : (this.bossTier === 3 ? [43, 42, 45, 40][bar] : [43, 44, 46, 42][bar]))));
        const cycleTranspose = this.presetActive
            ? this.getPresetRootMidi() - Number(this.preset.rootMidi)
            : ((this.cycle - 1) % 3);
        const root = baseRoot + cycleTranspose;
        const bossScale = [0, 3, 6, 7, 10, 12, 15, 19];
        if (barStep === 0) this.pushBeatEvent(time, 0, 0, root, bossScale);

        // 1. Stopa bojowa (w Fazie 2 przechodzi w gęsty Double-Time!)
        const isDoubleTimeKick = (phase >= 2 && (barStep % 2 === 0));
        if (barStep % 4 === 0 || barStep === 6 || (isOverlord && barStep === 14) || isDoubleTimeKick) {
            this.pushBeatEvent(time, 1, barStep % 4 === 0 ? 1.0 : 0.78, root, bossScale);
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(185, time);
            osc.frequency.exponentialRampToValueAtTime(34, time + 0.12);
            g.gain.setValueAtTime(isDoubleTimeKick && barStep % 4 !== 0 ? 0.45 : 0.62, time);
            g.gain.exponentialRampToValueAtTime(0.001, time + 0.14);
            osc.connect(g);
            g.connect(this._musicVolumeGain);
            osc.start(time);
            osc.stop(time + 0.15);
        }

        // 2. Ciężki, pulsujący bas oktawowy Bossa
        const bossBass = [0, 0, 12, 0, 1, 0, 12, 0, 0, 0, 12, 7, 6, 7, 12, 0];
        const bNote = root - 12 + bossBass[barStep];
        const bOsc = this.ctx.createOscillator();
        const bGain = this.ctx.createGain();
        bOsc.type = isOverlord ? 'sawtooth' : 'square';
        this.attachPitchBend(bOsc);
        bOsc.frequency.setValueAtTime(this.midiToFreq(bNote), time);
        bGain.gain.setValueAtTime(0.24, time);
        bGain.gain.exponentialRampToValueAtTime(0.006, time + dur * 0.85);
        bOsc.connect(bGain);
        bGain.connect(this.musicFilter);
        bOsc.start(time);
        bOsc.stop(time + dur * 0.9);

        // 3. Alarmowy motyw melodyczny Bossa
        const bossLead = isOverlord
            ? [12, 15, 18, 19, 24, 19, 18, 15, 13, 16, 19, 22, 25, 22, 19, 16]
            : [12, -1, 15, 13, 12, -1, 18, 19, 12, -1, 15, 13, 19, 18, 15, -1];
        const lOff = bossLead[barStep];
        if (lOff !== -1) {
            const lOsc = this.ctx.createOscillator();
            const lGain = this.ctx.createGain();
            lOsc.type = 'sawtooth';
            this.attachPitchBend(lOsc);
            lOsc.frequency.setValueAtTime(this.midiToFreq(root + lOff + (this.turboMode ? 12 : 0)), time);
            lGain.gain.setValueAtTime(0.12, time);
            lGain.gain.exponentialRampToValueAtTime(0.004, time + dur * 1.1);
            lOsc.connect(lGain);
            lGain.connect(this.musicFilter);
            lOsc.start(time);
            lOsc.stop(time + dur * 1.15);
        }

        // 3b. Faza 1+ Bossa (po zbiciu 1. generatora lub <60% HP): szybki arpeggiator alarmowy
        if (phase >= 1 && barStep % 2 === 1) {
            const arpStep = bossScale[(barStep + bar) % bossScale.length];
            const aOsc = this.ctx.createOscillator();
            const aGain = this.ctx.createGain();
            aOsc.type = 'square';
            this.attachPitchBend(aOsc);
            aOsc.frequency.setValueAtTime(this.midiToFreq(root + 24 + arpStep), time);
            aGain.gain.setValueAtTime(0.065, time);
            aGain.gain.exponentialRampToValueAtTime(0.003, time + dur * 0.85);
            aOsc.connect(aGain);
            aGain.connect(this.musicFilter);
            aOsc.start(time);
            aOsc.stop(time + dur * 0.9);
        }

        if (this.noiseBuffer) {
            if (barStep === 4 || barStep === 12 || (phase >= 2 && barStep === 14)) {
                this.pushBeatEvent(time, 2, 1.0, root, bossScale);
                const noise = this.ctx.createBufferSource();
                noise.buffer = this.noiseBuffer;
                const filter = this.ctx.createBiquadFilter();
                filter.type = 'bandpass';
                filter.frequency.setValueAtTime(2000, time);
                const nGain = this.ctx.createGain();
                nGain.gain.setValueAtTime(0.28, time);
                nGain.gain.exponentialRampToValueAtTime(0.004, time + 0.16);
                noise.connect(filter);
                filter.connect(nGain);
                nGain.connect(this.limiter);
                noise.start(time);
                noise.stop(time + 0.17);
            } else if (phase >= 1 && barStep % 2 === 1) {
                const hat = this.ctx.createBufferSource();
                hat.buffer = this.noiseBuffer;
                const hFilter = this.ctx.createBiquadFilter();
                hFilter.type = 'highpass';
                hFilter.frequency.setValueAtTime(7400, time);
                const hGain = this.ctx.createGain();
                hGain.gain.setValueAtTime(0.05, time);
                hGain.gain.exponentialRampToValueAtTime(0.002, time + 0.04);
                hat.connect(hFilter);
                hFilter.connect(hGain);
                hGain.connect(this._musicVolumeGain);
                hat.start(time);
                hat.stop(time + 0.045);
            }
        }
    }

    // Poziom 2 (CYBER METROPOLIS): Darksynth / Industrial Cyber-Breakbeat
    scheduleZone2Step(step, time, dur) {
        const bar = Math.floor(step / 16);
        const barStep = step % 16;
        const cycleShift = ((this.cycle - 1) % 4) * 2;
        const isCritical = (this.shields === 1 && !this.overShield);
        const buildUp = (!this.bossMode && this.bossProgress > 0.85)
            ? clamp((this.bossProgress - 0.85) / 0.15, 0, 1)
            : 0;
        const pitchClimb = buildUp > 0 ? Math.floor(buildUp * 4) : 0;

        const darkRoots = [40, 43, 46, 42];
        const root = darkRoots[bar] + cycleShift + pitchClimb;
        const z2Scale = isCritical
            ? [0, 1, 3, 5, 6, 8, 10, 12]
            : ((bar === 1 || bar === 2)
                ? [0, 4, 7, 10, 12, 16, 19, 24]
                : [0, 3, 7, 10, 12, 15, 19, 24]);
        if (barStep === 0) this.pushBeatEvent(time, 0, 0, root, z2Scale);
        const highIntensity = this.turboMode || this.combo >= 7;

        // 1. Synkopowana stopa Cyber-Breakbeat (lub puls serca przy 1 osłonie)
        let playKick = false;
        let kickStrength = 1.0;
        if (isCritical) {
            playKick = (barStep === 0 || barStep === 2 || barStep === 8 || barStep === 10);
            kickStrength = (barStep === 0 || barStep === 8) ? 1.0 : 0.72;
        } else if (buildUp > 0.45) {
            playKick = (barStep === 0);
        } else {
            playKick = (barStep === 0 || barStep === 3 || barStep === 6 || barStep === 10 || (this.turboMode && barStep === 14));
            kickStrength = (barStep === 0 || barStep === 6) ? 1.0 : 0.84;
        }

        if (playKick) {
            this.pushBeatEvent(time, 1, kickStrength, root, z2Scale);
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(170, time);
            osc.frequency.exponentialRampToValueAtTime(34, time + 0.12);
            g.gain.setValueAtTime(0.60 * kickStrength, time);
            g.gain.exponentialRampToValueAtTime(0.001, time + 0.15);
            osc.connect(g);
            g.connect(this._musicVolumeGain);
            osc.start(time);
            osc.stop(time + 0.16);
        }

        // 2. Agresywny, cięty bas Darksynth
        const bassPattern = [0, -1, 12, 0, -1, 7, 0, -1, 0, -1, 12, 7, -1, 0, 12, -1];
        const bOffset = bassPattern[barStep];
        if (bOffset !== -1 || highIntensity) {
            const pitchOff = bOffset === -1 ? 0 : (isCritical && bOffset === 7 ? 6 : bOffset);
            const osc = this.ctx.createOscillator();
            const sub = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'square';
            sub.type = 'sawtooth';
            this.attachPitchBend(osc);
            this.attachPitchBend(sub);
            const freq = this.midiToFreq(root - 12 + pitchOff);
            osc.frequency.setValueAtTime(freq, time);
            sub.frequency.setValueAtTime(freq * 0.5, time);
            g.gain.setValueAtTime(bOffset === 12 ? 0.19 : 0.23, time);
            g.gain.exponentialRampToValueAtTime(0.006, time + dur * 0.85);
            osc.connect(g);
            sub.connect(g);
            g.connect(this.musicFilter);
            osc.start(time);
            sub.start(time);
            osc.stop(time + dur * 0.9);
            sub.stop(time + dur * 0.9);
        }

        // 3. Riff melodii Cyber-Lead
        const leadHook = isCritical
            ? [12, -1, 15, 13, -1, 12, -1, 18, 17, -1, 15, -1, 13, 15, 18, -1]
            : [12, -1, 15, 14, -1, 12, -1, 19, 17, -1, 15, -1, 14, 15, 19, -1];
        const hookNote = leadHook[barStep];
        if (hookNote !== -1) {
            const lOsc = this.ctx.createOscillator();
            const lGain = this.ctx.createGain();
            lOsc.type = 'sawtooth';
            this.attachPitchBend(lOsc);
            const targetF = this.midiToFreq(root + hookNote + (this.turboMode ? 12 : 0));
            lOsc.frequency.setValueAtTime(targetF * 0.97, time);
            lOsc.frequency.exponentialRampToValueAtTime(targetF, time + 0.025);
            lGain.gain.setValueAtTime(0.115, time);
            lGain.gain.exponentialRampToValueAtTime(0.004, time + dur * 1.35);
            lOsc.connect(lGain);
            lGain.connect(this.musicFilter);
            lOsc.start(time);
            lOsc.stop(time + dur * 1.4);
        }

        // 3b. Metaliczny kontrapunkt FM przy wyższym Combo (>= 4) lub TURBO
        if ((this.combo >= 4 || this.turboMode) && (barStep === 2 || barStep === 8 || barStep === 14)) {
            const bellOsc = this.ctx.createOscillator();
            const bellGain = this.ctx.createGain();
            bellOsc.type = 'square';
            this.attachPitchBend(bellOsc);
            bellOsc.frequency.setValueAtTime(this.midiToFreq(root + 24 + (barStep === 8 ? (isCritical ? 6 : 7) : 3)), time);
            bellGain.gain.setValueAtTime(0.06, time);
            bellGain.gain.exponentialRampToValueAtTime(0.002, time + dur * 1.5);
            bellOsc.connect(bellGain);
            bellGain.connect(this.musicFilter);
            bellOsc.start(time);
            bellOsc.stop(time + dur * 1.55);
        }

        // 4. Industrialny werbel (z narastającą rolką Build-Up przed Bossem) + hi-haty
        if (this.noiseBuffer) {
            const isRollSnare = buildUp > 0.25 && (
                (buildUp > 0.72 && barStep % 2 === 0) ||
                (buildUp > 0.45 && barStep % 4 === 0)
            );
            if (barStep === 4 || barStep === 12 || (bar % 2 === 1 && barStep === 15) || isRollSnare) {
                const isGhost = (barStep === 15 && !isRollSnare);
                this.pushBeatEvent(time, 2, isGhost ? 0.55 : (isRollSnare ? 0.7 : 1.0), root, z2Scale);
                const noise = this.ctx.createBufferSource();
                noise.buffer = this.noiseBuffer;
                const filter = this.ctx.createBiquadFilter();
                filter.type = 'bandpass';
                filter.frequency.setValueAtTime(2200 + buildUp * 550, time);
                const nGain = this.ctx.createGain();
                nGain.gain.setValueAtTime(isGhost ? 0.12 : (isRollSnare ? 0.15 + buildUp * 0.12 : 0.26), time);
                nGain.gain.exponentialRampToValueAtTime(0.003, time + (isGhost ? 0.08 : 0.16));
                noise.connect(filter);
                filter.connect(nGain);
                nGain.connect(this.limiter);
                noise.start(time);
                noise.stop(time + 0.17);

                if (!isGhost && !isRollSnare) {
                    const bodyOsc = this.ctx.createOscillator();
                    const bodyGain = this.ctx.createGain();
                    bodyOsc.type = 'triangle';
                    bodyOsc.frequency.setValueAtTime(240, time);
                    bodyOsc.frequency.exponentialRampToValueAtTime(95, time + 0.08);
                    bodyGain.gain.setValueAtTime(0.18, time);
                    bodyGain.gain.exponentialRampToValueAtTime(0.003, time + 0.09);
                    bodyOsc.connect(bodyGain);
                    bodyGain.connect(this.limiter);
                    bodyOsc.start(time);
                    bodyOsc.stop(time + 0.095);
                }
            } else if (barStep % 2 === 1 || barStep === 14) {
                const hat = this.ctx.createBufferSource();
                hat.buffer = this.noiseBuffer;
                const hFilter = this.ctx.createBiquadFilter();
                hFilter.type = 'highpass';
                hFilter.frequency.setValueAtTime(7600, time);
                const hGain = this.ctx.createGain();
                hGain.gain.setValueAtTime(barStep === 14 ? 0.068 : 0.048, time);
                hGain.gain.exponentialRampToValueAtTime(0.002, time + 0.042);
                hat.connect(hFilter);
                hFilter.connect(hGain);
                hGain.connect(this._musicVolumeGain);
                hat.start(time);
                hat.stop(time + 0.05);
            }
        }
    }

    // Poziom 1 (OUTRUN SUNSET): Klasyczny Synthwave (Am -> F -> C -> G + skala lokrycka i puls serca przy 1 osłonie + Build-Up)
    scheduleStep(step, time, dur) {
        const bar = Math.floor(step / 16);
        const barStep = step % 16;
        const bassRoots = [45, 41, 48, 43];
        const cycleTranspose = ((this.cycle - 1) % 4) * 2;
        const isCritical = (this.shields === 1 && !this.overShield);
        const buildUp = (!this.bossMode && this.bossProgress > 0.85)
            ? clamp((this.bossProgress - 0.85) / 0.15, 0, 1)
            : 0;
        const pitchClimb = buildUp > 0 ? Math.floor(buildUp * 4) : 0;

        const root = bassRoots[bar] + cycleTranspose + pitchClimb;
        const z1Scale = isCritical
            ? [0, 1, 3, 5, 6, 8, 10, 12] // Mroczna skala lokrycka w stanie krytycznym
            : (bar === 0
                ? [0, 3, 7, 10, 12, 15, 19, 24]
                : [0, 4, 7, 11, 12, 16, 19, 24]);
        if (barStep === 0) this.pushBeatEvent(time, 0, 0, root, z1Scale);
        const highIntensity = this.turboMode || this.combo >= 8;

        // 1. Stopa perkusyjna: puls "bicia serca" przy 1 osłonie lub standardowy 4/4
        let playKick = false;
        let kickStrength = 1.0;
        if (isCritical) {
            playKick = (barStep === 0 || barStep === 2 || barStep === 8 || barStep === 10);
            kickStrength = (barStep === 0 || barStep === 8) ? 1.0 : 0.72;
        } else if (buildUp > 0.45) {
            playKick = (barStep === 0);
        } else {
            playKick = (step % 4 === 0);
        }

        if (playKick) {
            this.pushBeatEvent(time, 1, kickStrength, root, z1Scale);
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(this.turboMode ? 148 : 135, time);
            osc.frequency.exponentialRampToValueAtTime(36, time + 0.13);
            g.gain.setValueAtTime(0.56 * kickStrength, time);
            g.gain.exponentialRampToValueAtTime(0.001, time + 0.16);
            osc.connect(g);
            g.connect(this._musicVolumeGain);
            osc.start(time);
            osc.stop(time + 0.17);
        }

        // 2. Pulsujący bas Sawtooth
        if (step % 2 === 0 || highIntensity) {
            const octaveShift = (highIntensity && step % 2 === 1) ? 12 : 0;
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'sawtooth';
            this.attachPitchBend(osc);
            osc.frequency.setValueAtTime(this.midiToFreq(root - 12 + octaveShift), time);
            g.gain.setValueAtTime(0.22, time);
            g.gain.exponentialRampToValueAtTime(0.008, time + dur * 0.9);
            osc.connect(g);
            g.connect(this.musicFilter);
            osc.start(time);
            osc.stop(time + dur * 0.95);
        }

        // 3. Arpeggio Synthwave (z trytonem i półtonem lokryckim w stanie krytycznym)
        const arpOffsets = isCritical
            ? [0, 1, 6, 12, 6, 3, 10, 6]
            : [0, 3, 7, 12, 7, 3, 10, 7];
        const note = root + 12 + arpOffsets[step % 8];
        const arpOsc = this.ctx.createOscillator();
        const arpGain = this.ctx.createGain();
        arpOsc.type = (this.turboMode || this.combo >= 6) ? 'sawtooth' : 'triangle';
        this.attachPitchBend(arpOsc);
        arpOsc.frequency.setValueAtTime(this.midiToFreq(note), time);
        arpGain.gain.setValueAtTime(0.11, time);
        arpGain.gain.exponentialRampToValueAtTime(0.004, time + dur * 0.85);
        arpOsc.connect(arpGain);
        arpGain.connect(this.musicFilter);
        arpOsc.start(time);
        arpOsc.stop(time + dur * 0.9);

        // 3b. Dodatkowa warstwa oktawowa Lead (+12 półtonów od Combo >= 5, +24 półtony w TURBO)
        if ((this.combo >= 5 || this.turboMode) && step % 2 === 0) {
            const leadOctave = this.turboMode ? 24 : 12;
            const leadOsc = this.ctx.createOscillator();
            const leadGain = this.ctx.createGain();
            leadOsc.type = 'triangle';
            this.attachPitchBend(leadOsc);
            leadOsc.frequency.setValueAtTime(this.midiToFreq(note + leadOctave), time);
            leadGain.gain.setValueAtTime(this.turboMode ? 0.085 : 0.065, time);
            leadGain.gain.exponentialRampToValueAtTime(0.003, time + dur * 1.6);
            leadOsc.connect(leadGain);
            leadGain.connect(this.musicFilter);
            leadOsc.start(time);
            leadOsc.stop(time + dur * 1.7);
        }

        // 3c. Akordowy Synth Stab na początek taktu przy wysokim Combo (>= 6) lub TURBO
        if ((this.combo >= 6 || this.turboMode) && barStep === 0) {
            const chordIntervals = isCritical ? [0, 3, 6] : [0, 3, 7];
            for (let c = 0; c < chordIntervals.length; c++) {
                const chOsc = this.ctx.createOscillator();
                const chGain = this.ctx.createGain();
                chOsc.type = 'sawtooth';
                this.attachPitchBend(chOsc);
                chOsc.detune.setValueAtTime((c - 1) * 9, time);
                chOsc.frequency.setValueAtTime(this.midiToFreq(root + 12 + chordIntervals[c]), time);
                chGain.gain.setValueAtTime(0.052, time);
                chGain.gain.exponentialRampToValueAtTime(0.003, time + dur * 3.5);
                chOsc.connect(chGain);
                chGain.connect(this.musicFilter);
                chOsc.start(time);
                chOsc.stop(time + dur * 3.6);
            }
        }

        // 4. Werbel (z narastającą rolką Build-Up przed Bossem) + dynamiczny Hi-hat
        if (this.noiseBuffer) {
            const isRollSnare = buildUp > 0.25 && (
                (buildUp > 0.72 && barStep % 2 === 0) ||
                (buildUp > 0.45 && barStep % 4 === 0)
            );
            if (barStep === 4 || barStep === 12 || isRollSnare) {
                this.pushBeatEvent(time, 2, isRollSnare ? 0.65 : 1.0, root, z1Scale);
                const noise = this.ctx.createBufferSource();
                noise.buffer = this.noiseBuffer;
                const filter = this.ctx.createBiquadFilter();
                filter.type = 'bandpass';
                filter.frequency.setValueAtTime(1650 + buildUp * 650, time);
                const nGain = this.ctx.createGain();
                nGain.gain.setValueAtTime(isRollSnare ? (0.14 + buildUp * 0.14) : 0.22, time);
                nGain.gain.exponentialRampToValueAtTime(0.004, time + 0.14);
                noise.connect(filter);
                filter.connect(nGain);
                nGain.connect(this.limiter);
                noise.start(time);
                noise.stop(time + 0.15);
            } else if (step % 2 === 1 || ((this.combo >= 3 || this.turboMode) && step % 4 === 2)) {
                const isOpenHat = (step % 4 === 2);
                const hatDur = isOpenHat ? 0.095 : 0.045;
                const hat = this.ctx.createBufferSource();
                hat.buffer = this.noiseBuffer;
                const hFilter = this.ctx.createBiquadFilter();
                hFilter.type = 'highpass';
                hFilter.frequency.setValueAtTime(isOpenHat ? 5600 : 6800, time);
                const hGain = this.ctx.createGain();
                const baseHatVol = this.turboMode ? 0.078 : (isOpenHat ? 0.052 : 0.042);
                hGain.gain.setValueAtTime(baseHatVol, time);
                hGain.gain.exponentialRampToValueAtTime(0.003, time + hatDur);
                hat.connect(hFilter);
                hFilter.connect(hGain);
                hGain.connect(this._musicVolumeGain);
                hat.start(time);
                hat.stop(time + hatDur + 0.01);
            }
        }
    }

    playCollect(combo) {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        // Zbierane monety naprzemiennie akcentują tonikę i czystą kwintę aktualnego presetu.
        if (now - this.lastCoinSfxTime > 1.35) {
            this.coinStreakIdx = 0;
        } else {
            this.coinStreakIdx = (this.coinStreakIdx + 1) % 8;
        }
        this.lastCoinSfxTime = now;

        const octaveLift = combo >= 8 ? 24 : 12;
        const interval = this.coinStreakIdx % 2 === 0 ? 'root' : 'fifth';
        const midiA = this._getSfxMidi(interval, octaveLift);
        const midiB = this._getSfxMidi(interval, octaveLift + 7);
        const notes = [midiA, midiB];

        for (let idx = 0; idx < 2; idx++) {
            const t0 = now + idx * 0.036;
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = idx === 0 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(this.midiToFreq(notes[idx]), t0);
            g.gain.setValueAtTime(idx === 0 ? 0.12 : 0.09, t0);
            g.gain.exponentialRampToValueAtTime(0.003, t0 + 0.18);
            this._routeSfxTone(osc, g, t0, 3000);
            osc.start(t0);
            osc.stop(t0 + 0.19);
        }
    }

    playPowerup(kindIdx) {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const rootOctave = 12 + (kindIdx % 3 === 2 ? 12 : 0);
        const notes = [
            this._getSfxMidi('root', rootOctave),
            this._getSfxMidi('fifth', rootOctave),
            this._getSfxMidi('octave', rootOctave)
        ];
        notes.forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            const time = now + idx * 0.05;
            osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(this.midiToFreq(freq), time);
            g.gain.setValueAtTime(0.13 - idx * 0.02, time);
            g.gain.exponentialRampToValueAtTime(0.003, time + 0.24);
            this._routeSfxTone(osc, g, time, 3200);
            osc.start(time);
            osc.stop(time + 0.25);
        });
    }

    playNearMiss() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        // Wyzwala 4-krokowe przejście perkusyjne (Drum Fill) w sekwencerze + świst przelotu
        this.drumFillSteps = 4;
        this.triggerObstaclePulse();

        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(this.midiToFreq(this._getSfxMidi('fifth', 12)), now);
        osc.frequency.exponentialRampToValueAtTime(this.midiToFreq(this._getSfxMidi('root', 12)), now + 0.16);
        g.gain.setValueAtTime(0.12, now);
        g.gain.exponentialRampToValueAtTime(0.004, now + 0.17);
        this._routeSfxTone(osc, g, now, 2800);
        osc.start(now);
        osc.stop(now + 0.18);
    }

    playTurbo() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(this.midiToFreq(this._getSfxMidi('root', 12)), now);
        osc.frequency.exponentialRampToValueAtTime(this.midiToFreq(this._getSfxMidi('fifth', 12)), now + 0.42);
        g.gain.setValueAtTime(0.18, now);
        g.gain.exponentialRampToValueAtTime(0.005, now + 0.45);
        this._routeSfxTone(osc, g, now, 3000);
        osc.start(now);
        osc.stop(now + 0.46);
    }

    playJumpLaunch() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const f0 = this.midiToFreq(this._getSfxMidi('root', 12));
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f0, now);
        osc.frequency.exponentialRampToValueAtTime(this.midiToFreq(this._getSfxMidi('fifth', 12)), now + 0.28);
        g.gain.setValueAtTime(0.14, now);
        g.gain.exponentialRampToValueAtTime(0.003, now + 0.30);
        this._routeSfxTone(osc, g, now, 2800);
        osc.start(now);
        osc.stop(now + 0.31);
    }

    playAirRing(ringIdx) {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const oddRing = Math.floor(Number(ringIdx) || 0) % 2 !== 0;
        const intervalA = oddRing ? 'fifth' : 'root';
        const intervalB = oddRing ? 'octave' : 'fifth';
        const midiA = this._getSfxMidi(intervalA, 12);
        const midiB = this._getSfxMidi(intervalB, 12);
        [midiA, midiB].forEach((midi, idx) => {
            const t0 = now + idx * 0.035;
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(this.midiToFreq(midi), t0);
            g.gain.setValueAtTime(0.12, t0);
            g.gain.exponentialRampToValueAtTime(0.003, t0 + 0.22);
            this._routeSfxTone(osc, g, t0, 2800);
            osc.start(t0);
            osc.stop(t0 + 0.23);
        });
    }

    playBassDrop() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const sub = this.ctx.createOscillator();
        const punch = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        sub.type = 'sine';
        punch.type = 'triangle';
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(520, now);
        filter.frequency.exponentialRampToValueAtTime(150, now + 0.4);
        sub.frequency.setValueAtTime(this.midiToFreq(this._getSfxMidi('root', -12)), now);
        sub.frequency.exponentialRampToValueAtTime(this.midiToFreq(this._getSfxMidi('root', -24)), now + 0.42);
        punch.frequency.setValueAtTime(this.midiToFreq(this._getSfxMidi('fifth', -12)), now);
        punch.frequency.exponentialRampToValueAtTime(this.midiToFreq(this._getSfxMidi('root', -12)), now + 0.32);
        g.gain.setValueAtTime(0.32, now);
        g.gain.exponentialRampToValueAtTime(0.004, now + 0.45);
        sub.connect(filter);
        punch.connect(filter);
        filter.connect(g);
        g.connect(this.limiter);
        sub.start(now);
        punch.start(now);
        sub.stop(now + 0.46);
        punch.stop(now + 0.46);
    }

    playWarpTransition() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        ['root', 'fifth', 'octave', 'fifth'].forEach((interval, idx) => {
            const t0 = now + idx * 0.055;
            const fStart = this.midiToFreq(this._getSfxMidi(interval, 12));
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(fStart * 0.8, t0);
            osc.frequency.exponentialRampToValueAtTime(fStart * 1.2, t0 + 0.65);
            g.gain.setValueAtTime(0.09, t0);
            g.gain.exponentialRampToValueAtTime(0.003, t0 + 0.72);
            this._routeSfxTone(osc, g, t0, 3000);
            osc.start(t0);
            osc.stop(t0 + 0.74);
        });
    }

    playBoostRiser() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        ['root', 'fifth'].forEach((interval, idx) => {
            const startF = this.midiToFreq(this._getSfxMidi(interval, 12));
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = idx === 0 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(startF, now);
            osc.frequency.exponentialRampToValueAtTime(startF * 1.25, now + 0.38);
            g.gain.setValueAtTime(0.11, now);
            g.gain.exponentialRampToValueAtTime(0.003, now + 0.42);
            this._routeSfxTone(osc, g, now, 3000, this.musicFilter);
            osc.start(now);
            osc.stop(now + 0.43);
        });
    }

    playShieldRegen() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        ['root', 'third', 'fifth', 'octave'].forEach((interval, idx) => {
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'sine';
            const time = now + idx * 0.05;
            osc.frequency.setValueAtTime(this.midiToFreq(this._getSfxMidi(interval, 12)), time);
            g.gain.setValueAtTime(0.12 - idx * 0.015, time);
            g.gain.exponentialRampToValueAtTime(0.003, time + 0.22);
            this._routeSfxTone(osc, g, time, 2800);
            osc.start(time);
            osc.stop(time + 0.24);
        });
    }

    playShieldHit() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        // Efekt DJ Tape-Stop na całej muzyce w tle przy utracie segmentu osłony
        this.triggerTapeStop();
        this.triggerObstaclePulse();

        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(this.midiToFreq(this._getSfxMidi('root', 12)), now);
        osc.frequency.exponentialRampToValueAtTime(this.midiToFreq(this._getSfxMidi('root', 0)), now + 0.32);
        g.gain.setValueAtTime(0.22, now);
        g.gain.exponentialRampToValueAtTime(0.005, now + 0.34);
        this._routeSfxTone(osc, g, now, 2600);
        osc.start(now);
        osc.stop(now + 0.35);
    }

    playSmash() {
        if (!this.ctx || this.muted || !this.noiseBuffer) return;
        const now = this.ctx.currentTime;
        this.triggerObstaclePulse();
        const noise = this.ctx.createBufferSource();
        noise.buffer = this.noiseBuffer;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        const presetCutoff = this.presetActive ? this.getEffectiveParam('chordCutoff', now) : 2400;
        filter.frequency.setValueAtTime(clamp(presetCutoff * 1.4, 900, 2400), now);
        filter.frequency.exponentialRampToValueAtTime(180, now + 0.24);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.32, now);
        g.gain.exponentialRampToValueAtTime(0.005, now + 0.25);
        noise.connect(filter);
        filter.connect(g);
        g.connect(this.limiter);
        noise.start(now);
        noise.stop(now + 0.26);
    }

    playLaser() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        // Kwantyzacja do najbliższej szesnastki utrzymuje strzał w tonice, kwincie lub oktawie presetu.
        const tSnap = Math.max(now, Math.min(this.nextNoteTime, now + 0.065));
        const pattern = ['root', 'fifth', 'root', 'octave', 'fifth', 'root'];
        const interval = pattern[this.laserPluckIdx % pattern.length];
        this.laserPluckIdx++;
        const pluckFreq = this.midiToFreq(this._getSfxMidi(interval, 12));

        // 1. Cichy Synth-Pluck zestrojony z toniką / kwintą / oktawą utworu
        const pOsc = this.ctx.createOscillator();
        const pGain = this.ctx.createGain();
        pOsc.type = 'triangle';
        this.attachPitchBend(pOsc);
        pOsc.frequency.setValueAtTime(pluckFreq, tSnap);
        pGain.gain.setValueAtTime(0.085, tSnap);
        pGain.gain.exponentialRampToValueAtTime(0.003, tSnap + 0.14);
        this._routeSfxTone(pOsc, pGain, tSnap, 2800, this.musicFilter);
        pOsc.start(tSnap);
        pOsc.stop(tSnap + 0.15);

        // 2. Krótki impuls energetyczny działka plazmowego
        const lOsc = this.ctx.createOscillator();
        const lGain = this.ctx.createGain();
        lOsc.type = 'triangle';
        lOsc.frequency.setValueAtTime(this.midiToFreq(this._getSfxMidi('octave', 12)), now);
        lOsc.frequency.exponentialRampToValueAtTime(this.midiToFreq(this._getSfxMidi('root', 12)), now + 0.10);
        lGain.gain.setValueAtTime(0.075, now);
        lGain.gain.exponentialRampToValueAtTime(0.003, now + 0.11);
        this._routeSfxTone(lOsc, lGain, now, 2600);
        lOsc.start(now);
        lOsc.stop(now + 0.12);
    }

    playShatter(combo) {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        if (this.noiseBuffer) {
            const noise = this.ctx.createBufferSource();
            noise.buffer = this.noiseBuffer;
            const filter = this.ctx.createBiquadFilter();
            filter.type = 'bandpass';
            const presetCutoff = this.presetActive ? this.getEffectiveParam('chordCutoff', now) : 1800;
            filter.frequency.setValueAtTime(clamp(presetCutoff * 1.5, 800, 2800), now);
            filter.frequency.exponentialRampToValueAtTime(380, now + 0.20);
            filter.Q.value = 1.2;
            const ng = this.ctx.createGain();
            ng.gain.setValueAtTime(0.18, now);
            ng.gain.exponentialRampToValueAtTime(0.004, now + 0.21);
            noise.connect(filter);
            filter.connect(ng);
            ng.connect(this.limiter);
            noise.start(now);
            noise.stop(now + 0.22);
        }
        // Rozbicie zielonego reaktora wygrywa harmoniczny trójdźwięk / arpeggio w tonacji aktualnego taktu!
        const octave = (combo || this.combo || 1) >= 6 ? 24 : 12;
        const intervals = ['root', 'third', 'fifth'];
        for (let idx = 0; idx < intervals.length; idx++) {
            const t0 = now + idx * 0.028;
            const noteFreq = this.midiToFreq(this._getSfxMidi(intervals[idx], octave));
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = idx === 2 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(noteFreq, t0);
            osc.frequency.exponentialRampToValueAtTime(noteFreq * 0.998, t0 + 0.18);
            g.gain.setValueAtTime(idx === 2 ? 0.085 : 0.11, t0);
            g.gain.exponentialRampToValueAtTime(0.003, t0 + 0.19);
            this._routeSfxTone(osc, g, t0, 2800);
            osc.start(t0);
            osc.stop(t0 + 0.20);
        }
    }

    playRicochet() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(this.midiToFreq(this._getSfxMidi('octave', 12)), now);
        osc.frequency.exponentialRampToValueAtTime(this.midiToFreq(this._getSfxMidi('fifth', 12)), now + 0.045);
        osc.frequency.exponentialRampToValueAtTime(this.midiToFreq(this._getSfxMidi('root', 12)), now + 0.12);
        g.gain.setValueAtTime(0.1, now);
        g.gain.exponentialRampToValueAtTime(0.003, now + 0.13);
        this._routeSfxTone(osc, g, now, 2400);
        osc.start(now);
        osc.stop(now + 0.14);
    }

    playShipSelect(shipIdx) {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const interval = shipIdx % 3 === 1 ? 'fifth' : 'root';
        const notes = [
            this._getSfxMidi(interval, 12),
            this._getSfxMidi('fifth', 12)
        ];
        notes.forEach((note, i) => {
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            const time = now + i * 0.04;
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(this.midiToFreq(note), time);
            g.gain.setValueAtTime(0.11, time);
            g.gain.exponentialRampToValueAtTime(0.003, time + 0.14);
            this._routeSfxTone(osc, g, time, 2800);
            osc.start(time);
            osc.stop(time + 0.15);
        });
    }

    playCountdown(isGo) {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        if (!isGo) {
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(this.midiToFreq(this._getSfxMidi('root', 12)), now);
            osc.frequency.exponentialRampToValueAtTime(this.midiToFreq(this._getSfxMidi('third', 12)), now + 0.16);
            g.gain.setValueAtTime(0.15, now);
            g.gain.exponentialRampToValueAtTime(0.003, now + 0.18);
            this._routeSfxTone(osc, g, now, 2600);
            osc.start(now);
            osc.stop(now + 0.19);
        } else {
            ['root', 'fifth', 'octave'].forEach((interval, idx) => {
                const osc = this.ctx.createOscillator();
                const g = this.ctx.createGain();
                const time = now + idx * 0.025;
                osc.type = idx === 0 ? 'triangle' : 'sine';
                osc.frequency.setValueAtTime(this.midiToFreq(this._getSfxMidi(interval, 12)), time);
                g.gain.setValueAtTime(0.16, time);
                g.gain.exponentialRampToValueAtTime(0.004, time + 0.34);
                this._routeSfxTone(osc, g, time, 3000);
                osc.start(time);
                osc.stop(time + 0.36);
            });
        }
    }

    playCrash() {
        if (!this.ctx || this.muted || !this.noiseBuffer) return;
        const now = this.ctx.currentTime;
        this.triggerTapeStop();

        const noise = this.ctx.createBufferSource();
        noise.buffer = this.noiseBuffer;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        const presetCutoff = this.presetActive ? this.getEffectiveParam('chordCutoff', now) : 1800;
        filter.frequency.setValueAtTime(clamp(presetCutoff * 1.1, 700, 1800), now);
        filter.frequency.exponentialRampToValueAtTime(75, now + 0.75);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.5, now);
        g.gain.exponentialRampToValueAtTime(0.004, now + 0.78);
        noise.connect(filter);
        filter.connect(g);
        g.connect(this.limiter);
        noise.start(now);
        noise.stop(now + 0.8);
    }

    playThunder() {
        if (!this.ctx || this.muted || this.paused || !this.noiseBuffer) return;
        const now = this.ctx.currentTime;
        const noise = this.ctx.createBufferSource();
        noise.buffer = this.noiseBuffer;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(110, now);
        filter.frequency.linearRampToValueAtTime(340, now + 0.08);
        filter.frequency.exponentialRampToValueAtTime(52, now + 0.85);
        filter.Q.value = 2.2;

        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.16, now + 0.05);
        g.gain.exponentialRampToValueAtTime(0.003, now + 0.88);

        noise.connect(filter);
        filter.connect(g);
        g.connect(this.limiter);
        noise.start(now);
        noise.stop(now + 0.9);
    }

    playBossAlarm() {
        if (!this.ctx || this.muted || this.paused) return;
        const now = this.ctx.currentTime;
        for (let i = 0; i < 3; i++) {
            const t0 = now + i * 0.24;
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            const interval = i === 1 ? 'fifth' : 'root';
            const root = this.midiToFreq(this._getSfxMidi('root', 12));
            const crest = this.midiToFreq(this._getSfxMidi(interval, 12));
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(root, t0);
            osc.frequency.linearRampToValueAtTime(crest, t0 + 0.11);
            osc.frequency.linearRampToValueAtTime(root, t0 + 0.21);
            g.gain.setValueAtTime(0.15, t0);
            g.gain.exponentialRampToValueAtTime(0.004, t0 + 0.22);
            this._routeSfxTone(osc, g, t0, 2600);
            osc.start(t0);
            osc.stop(t0 + 0.23);
        }
    }

    playBossHit(isArmorDown) {
        if (!this.ctx || this.muted || this.paused) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        const hitInterval = isArmorDown ? 'fifth' : 'root';
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(this.midiToFreq(this._getSfxMidi(hitInterval, 12)), now);
        osc.frequency.exponentialRampToValueAtTime(this.midiToFreq(this._getSfxMidi('root', 0)), now + 0.16);
        g.gain.setValueAtTime(isArmorDown ? 0.2 : 0.14, now);
        g.gain.exponentialRampToValueAtTime(0.003, now + 0.17);
        this._routeSfxTone(osc, g, now, 2600);
        osc.start(now);
        osc.stop(now + 0.18);
    }

    playVaultJackpot() {
        if (!this.ctx || this.muted || this.paused) return;
        const now = this.ctx.currentTime;
        const notes = ['root', 'fifth', 'octave', 'fifth', 'root'];
        notes.forEach((interval, idx) => {
            const t0 = now + idx * 0.038;
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(this.midiToFreq(this._getSfxMidi(interval, 12)), t0);
            g.gain.setValueAtTime(0.12, t0);
            g.gain.exponentialRampToValueAtTime(0.003, t0 + 0.24);
            this._routeSfxTone(osc, g, t0, 3000);
            osc.start(t0);
            osc.stop(t0 + 0.25);
        });
    }

    playScannerDrain() {
        if (!this.ctx || this.muted || this.paused) return;
        const now = this.ctx.currentTime;
        if (now - this._lastDrainSfxTime < 0.35) return;
        this._lastDrainSfxTime = now;

        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(this.midiToFreq(this._getSfxMidi('fifth', 12)), now);
        osc.frequency.exponentialRampToValueAtTime(this.midiToFreq(this._getSfxMidi('root', 12)), now + 0.24);
        g.gain.setValueAtTime(0.12, now);
        g.gain.exponentialRampToValueAtTime(0.003, now + 0.26);
        this._routeSfxTone(osc, g, now, 2400);
        osc.start(now);
        osc.stop(now + 0.27);
    }

    playChainExplosion() {
        if (!this.ctx || this.muted || this.paused) return;
        const now = this.ctx.currentTime;
        const sub = this.ctx.createOscillator();
        const sg = this.ctx.createGain();
        sub.type = 'sine';
        sub.frequency.setValueAtTime(this.midiToFreq(this._getSfxMidi('root', -12)), now);
        sub.frequency.exponentialRampToValueAtTime(this.midiToFreq(this._getSfxMidi('root', -24)), now + 0.38);
        sg.gain.setValueAtTime(0.28, now);
        sg.gain.exponentialRampToValueAtTime(0.003, now + 0.40);
        sub.connect(sg);
        sg.connect(this.limiter);
        sub.start(now);
        sub.stop(now + 0.41);

        ['root', 'fifth', 'octave'].forEach((interval, idx) => {
            const t0 = now + idx * 0.03;
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = idx === 2 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(this.midiToFreq(this._getSfxMidi(interval, 12)), t0);
            g.gain.setValueAtTime(0.09, t0);
            g.gain.exponentialRampToValueAtTime(0.003, t0 + 0.28);
            this._routeSfxTone(osc, g, t0, 2800, this.musicFilter);
            osc.start(t0);
            osc.stop(t0 + 0.29);
        });
    }

    playPhaseTeleport() {
        if (!this.ctx || this.muted || this.paused) return;
        const now = this.ctx.currentTime;
        ['root', 'octave'].forEach((interval, idx) => {
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = idx === 0 ? 'sine' : 'triangle';
            const f0 = this.midiToFreq(this._getSfxMidi(interval, 12));
            osc.frequency.setValueAtTime(f0, now);
            osc.frequency.exponentialRampToValueAtTime(f0 * 1.12, now + 0.19);
            g.gain.setValueAtTime(0.13, now);
            g.gain.exponentialRampToValueAtTime(0.003, now + 0.21);
            this._routeSfxTone(osc, g, now, 2800);
            osc.start(now);
            osc.stop(now + 0.22);
        });
    }

    playPhasePass() {
        if (!this.ctx || this.muted || this.paused) return;
        const now = this.ctx.currentTime;
        ['root', 'fifth'].forEach((interval, idx) => {
            const t0 = now + idx * 0.03;
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(this.midiToFreq(this._getSfxMidi(interval, 12)), t0);
            g.gain.setValueAtTime(0.11, t0);
            g.gain.exponentialRampToValueAtTime(0.003, t0 + 0.18);
            this._routeSfxTone(osc, g, t0, 2400);
            osc.start(t0);
            osc.stop(t0 + 0.19);
        });
    }

    playEmpBlast() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        // Sub-basowy impuls EMP + wysoka fala elektromagnetyczna
        const sub = this.ctx.createOscillator();
        const sg = this.ctx.createGain();
        sub.type = 'sine';
        sub.frequency.setValueAtTime(this.midiToFreq(this._getSfxMidi('root', -12)), now);
        sub.frequency.exponentialRampToValueAtTime(this.midiToFreq(this._getSfxMidi('root', -24)), now + 0.55);
        sg.gain.setValueAtTime(0.38, now);
        sg.gain.exponentialRampToValueAtTime(0.004, now + 0.58);
        sub.connect(sg);
        sg.connect(this.limiter);
        sub.start(now);
        sub.stop(now + 0.59);

        ['root', 'fifth', 'octave'].forEach((interval, idx) => {
            const t0 = now + idx * 0.025;
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = idx === 2 ? 'sine' : 'triangle';
            const fTop = this.midiToFreq(this._getSfxMidi(interval, 24));
            osc.frequency.setValueAtTime(fTop, t0);
            osc.frequency.exponentialRampToValueAtTime(this.midiToFreq(this._getSfxMidi(interval, 12)), t0 + 0.45);
            g.gain.setValueAtTime(0.1, t0);
            g.gain.exponentialRampToValueAtTime(0.003, t0 + 0.48);
            this._routeSfxTone(osc, g, t0, 3000);
            osc.start(t0);
            osc.stop(t0 + 0.49);
        });
    }

    playBossLaser() {
        if (!this.ctx || this.muted || this.paused) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(this.midiToFreq(this._getSfxMidi('fifth', 12)), now);
        osc.frequency.exponentialRampToValueAtTime(this.midiToFreq(this._getSfxMidi('root', 12)), now + 0.36);
        g.gain.setValueAtTime(0.17, now);
        g.gain.exponentialRampToValueAtTime(0.004, now + 0.38);
        this._routeSfxTone(osc, g, now, 2600);
        osc.start(now);
        osc.stop(now + 0.39);
    }
}

const audio = new SynthwaveAudio();
