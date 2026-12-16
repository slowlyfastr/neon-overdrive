'use strict';

// Wspólna funkcja pomocnicza dostępna dla wszystkich modułów gry
function clamp(val, min, max) {
    return val < min ? min : (val > max ? max : val);
}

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
        this.pitchBendNode = null;
        this.noiseBuffer = null;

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

            this.masterGain = this.ctx.createGain();
            this.masterGain.gain.value = this.muted ? 0 : 0.38;

            this.limiter.connect(this.masterGain);
            this.masterGain.connect(this.ctx.destination);

            this.musicFilter = this.ctx.createBiquadFilter();
            this.musicFilter.type = 'lowpass';
            this.musicFilter.frequency.value = 1400;
            this.musicFilter.Q.value = 1.85;

            this.airHighpass = this.ctx.createBiquadFilter();
            this.airHighpass.type = 'highpass';
            this.airHighpass.frequency.value = 18;
            this.airHighpass.Q.value = 0.7;

            this.musicFilter.connect(this.airHighpass);
            this.airHighpass.connect(this.limiter);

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
        this.combo = isPlaying ? combo : 1;
        this.shields = isPlaying ? shields : 3;
        this.speedNorm = isPlaying ? speedNorm : 0;
        this.zoneIndex = zoneIndex || 0;
        this.bossMode = !!bossActive;
        this.bossTier = bossTier || 0;
        this.cycle = cycle || 1;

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

        this.applyFilterTargets();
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

        let targetFreq = this.turboMode
            ? 5400
            : (1250 + comboBoost + speedBoost + bossBoost + buildUpFactor * 1600);
        if (this.zoneIndex % 8 === 7) {
            targetFreq += 1100;
        } else if (this.zoneIndex % 8 === 3) {
            targetFreq += 900;
        } else if (this.zoneIndex % 8 === 0) {
            targetFreq = Math.min(targetFreq + 520, 6200);
        }
        let targetQ = (!this.turboMode && ((this.shields === 1 && !this.overShield) || this.bossMode || buildUpFactor > 0.2))
            ? 3.8
            : 1.85;

        // Zamknięty, rezonansowy filtr wewnątrz Tunelu Świetlnego 3D oraz Tunelu Międzysektorowego
        if (this.tunnelMode && !this.airborneMode) {
            targetFreq = this.turboMode ? 880 : 560;
            targetQ = 5.5;
        }

        if (Math.abs(targetFreq - this._lastFreq) > 16) {
            this._lastFreq = targetFreq;
            this.musicFilter.frequency.cancelScheduledValues(now);
            this.musicFilter.frequency.setTargetAtTime(targetFreq, now, 0.09);
        }
        if (Math.abs(targetQ - this._lastQ) > 0.08) {
            this._lastQ = targetQ;
            this.musicFilter.Q.cancelScheduledValues(now);
            this.musicFilter.Q.setTargetAtTime(targetQ, now, 0.09);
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

    midiToFreq(midi) {
        return 440 * Math.pow(2, (midi - 69) / 12);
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
            const bpmTable = [138, 118, 128, 138, 134, 132, 136, 140];
            const bpm = bpmTable[lvl] + (this.turboMode ? 14 : 0);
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
        const bpmTable = [138, 118, 128, 138, 134, 132, 136, 140];
        let baseBpm = bpmTable[lvl];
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
            } else if (lvl === 0) {
                this.schedulePoliceLockdownStep(this.stepIndex, this.nextNoteTime, stepDur);
            } else if (lvl === 1) {
                this.scheduleStep(this.stepIndex, this.nextNoteTime, stepDur);
            } else if (lvl === 2) {
                this.scheduleZone2Step(this.stepIndex, this.nextNoteTime, stepDur);
            } else if (lvl === 3) {
                this.scheduleSolarFlareStep(this.stepIndex, this.nextNoteTime, stepDur);
            } else if (lvl === 4) {
                this.scheduleZone3Step(this.stepIndex, this.nextNoteTime, stepDur);
            } else if (lvl === 5) {
                this.scheduleZone4Step(this.stepIndex, this.nextNoteTime, stepDur);
            } else if (lvl === 6) {
                this.scheduleZone5Step(this.stepIndex, this.nextNoteTime, stepDur);
            } else if (lvl === 7) {
                this.scheduleQuantumGridStep(this.stepIndex, this.nextNoteTime, stepDur);
            } else {
                this.scheduleStep(this.stepIndex, this.nextNoteTime, stepDur);
            }

            // Zegar ćwierćnutowy napędzający rytmiczne mechaniki toru (Gejzery w Sektorze 3 oraz Bloki Glitch w Sektorze 4)
            if ((this.stepIndex % 4) === 0) {
                this.pushBeatEvent(this.nextNoteTime, 3, 0, 0, null);
            }

            // Wspólne warstwy aranżacyjne zależne od dokonań gracza i ulepszeń (Shaker, Kontrapunkt, Shimmer Pad, Drum Fill)
            this.scheduleDynamicOverlays(this.stepIndex, this.nextNoteTime, stepDur);

            this.nextNoteTime += stepDur;
            this.stepIndex = (this.stepIndex + 1) % 64;
        }
    }

    // Wspólne warstwy interaktywne (shaker, kontrapunkt, shimmer pad Nad-Tarczy, przejścia Drum Fill po Near-Miss)
    scheduleDynamicOverlays(step, time, dur) {
        const barStep = step % 16;
        const root = this.liveRoot;
        const scale = this.liveScale;

        // A. Przejście perkusyjne (Drum Fill) po udanym manewrze "Blisko!" (Near-Miss)
        if (this.drumFillSteps > 0) {
            const fillIdx = 4 - this.drumFillSteps; // 0, 1, 2, 3
            this.drumFillSteps--;

            const tomNotes = [24, 19, 15, 12];
            const tOsc = this.ctx.createOscillator();
            const tGain = this.ctx.createGain();
            tOsc.type = 'triangle';
            const fStart = this.midiToFreq(root + tomNotes[fillIdx]);
            tOsc.frequency.setValueAtTime(fStart * 1.18, time);
            tOsc.frequency.exponentialRampToValueAtTime(fStart * 0.72, time + dur * 0.9);
            tGain.gain.setValueAtTime(0.20, time);
            tGain.gain.exponentialRampToValueAtTime(0.004, time + dur * 0.95);
            tOsc.connect(tGain);
            tGain.connect(this.limiter);
            tOsc.start(time);
            tOsc.stop(time + dur);

            if (this.noiseBuffer && fillIdx >= 2) {
                const sn = this.ctx.createBufferSource();
                sn.buffer = this.noiseBuffer;
                const flt = this.ctx.createBiquadFilter();
                flt.type = 'bandpass';
                flt.frequency.setValueAtTime(2100, time);
                const sg = this.ctx.createGain();
                sg.gain.setValueAtTime(0.16, time);
                sg.gain.exponentialRampToValueAtTime(0.004, time + dur * 0.9);
                sn.connect(flt);
                flt.connect(sg);
                sg.connect(this.limiter);
                sn.start(time);
                sn.stop(time + dur);
            }
        }

        // B. Warstwa 16-tkowego Shakera / Hi-Hatu (odblokowana przez Dopalacz Jonowy lub Combo >= 4 / Turbo / Boost Pad)
        const hasShaker = this.layers.shaker || this.combo >= 4 || this.turboMode || this.boostPadActive;
        if (hasShaker && this.noiseBuffer && (barStep % 2 === 1)) {
            const sh = this.ctx.createBufferSource();
            sh.buffer = this.noiseBuffer;
            const shFlt = this.ctx.createBiquadFilter();
            shFlt.type = 'highpass';
            shFlt.frequency.setValueAtTime(7800, time);
            const shGain = this.ctx.createGain();
            const accent = (barStep % 4 === 3) ? 0.072 : 0.046;
            shGain.gain.setValueAtTime(accent, time);
            shGain.gain.exponentialRampToValueAtTime(0.002, time + 0.045);
            sh.connect(shFlt);
            shFlt.connect(shGain);
            shGain.connect(this.limiter);
            sh.start(time);
            sh.stop(time + 0.05);
        }

        // C. Harmoniczny kontrapunkt syntezatora (odblokowany przez Kondensatory Plazmy lub Combo >= 7 / Trójząb / Turbo)
        const hasCounterpoint = this.layers.counterpoint || this.combo >= 7 || this.tridentActive || this.turboMode;
        if (hasCounterpoint && (barStep % 4 === 2 || barStep === 15)) {
            const deg = (Math.floor(barStep / 4) * 2 + 2) % scale.length;
            const cpNote = root + 24 + scale[deg];
            const cpOsc = this.ctx.createOscillator();
            const cpGain = this.ctx.createGain();
            cpOsc.type = 'triangle';
            this.attachPitchBend(cpOsc);
            cpOsc.frequency.setValueAtTime(this.midiToFreq(cpNote), time);
            cpGain.gain.setValueAtTime(0.095, time);
            cpGain.gain.exponentialRampToValueAtTime(0.003, time + dur * 1.55);
            cpOsc.connect(cpGain);
            cpGain.connect(this.musicFilter);
            cpOsc.start(time);
            cpOsc.stop(time + dur * 1.6);
        }

        // D. Shimmer Pad Nad-Tarczy (odblokowany przez Generator Pancerza lub aktywną Nad-Tarczę)
        const hasShimmer = this.layers.shimmer || this.overShield;
        if (hasShimmer && (barStep === 0 || barStep === 8)) {
            const padInterval = barStep === 0 ? 7 : 12;
            const padOsc = this.ctx.createOscillator();
            const padGain = this.ctx.createGain();
            padOsc.type = 'sine';
            this.attachPitchBend(padOsc);
            padOsc.frequency.setValueAtTime(this.midiToFreq(root + 24 + padInterval), time);
            padGain.gain.setValueAtTime(0.001, time);
            padGain.gain.linearRampToValueAtTime(0.064, time + dur * 1.5);
            padGain.gain.exponentialRampToValueAtTime(0.002, time + dur * 7.2);
            padOsc.connect(padGain);
            padGain.connect(this.musicFilter);
            padOsc.start(time);
            padOsc.stop(time + dur * 7.4);
        }
    }

    // Poziom 3 (CRIMSON CORE): Cyber-Metal / Trance Core 138 BPM (skala frygijska dominanta + tryb lokrycki przy 1 osłonie + Build-Up przed Bossem)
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
            gain.connect(this.limiter);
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
                hatGain.connect(this.limiter);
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
            g.connect(this.limiter);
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
                hGain.connect(this.limiter);
                hat.start(time);
                hat.stop(time + 0.055);
            }
        }
    }

    // Poziom 4 (EMERALD MATRIX): Acid / Goa Cyber-Synthwave 132 BPM (puls linii 303 w skali doryckiej + kaskady kodu)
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
            kick.connect(gain); gain.connect(this.limiter);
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
            gain.connect(this.limiter);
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
            g.connect(this.limiter);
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
                hGain.connect(this.limiter);
                hat.start(time);
                hat.stop(time + 0.048);
            }
        }
    }

    // Poziom 5 (ASTRAL VOID): Epicki Space-Synthwave Finale 136 BPM (hymniczna progresja F#m -> D -> A -> E)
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
            g.connect(this.limiter);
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
                hGain.connect(this.limiter);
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
        const root = baseRoot + ((this.cycle - 1) % 3);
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
            g.connect(this.limiter);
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
                hGain.connect(this.limiter);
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
            g.connect(this.limiter);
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
                hGain.connect(this.limiter);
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
            g.connect(this.limiter);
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
                hGain.connect(this.limiter);
                hat.start(time);
                hat.stop(time + hatDur + 0.01);
            }
        }
    }

    playCollect(combo) {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        // Seria zbieranych złotych monet wygrywa rosnący pasaż w skali i tonacji aktualnego taktu!
        if (now - this.lastCoinSfxTime > 1.35) {
            this.coinStreakIdx = 0;
        } else {
            this.coinStreakIdx = (this.coinStreakIdx + 1) % 8;
        }
        this.lastCoinSfxTime = now;

        const scale = this.liveScale || [0, 3, 7, 10, 12, 15, 19, 24];
        const deg = Math.min(scale.length - 1, this.coinStreakIdx);
        const harmDeg = Math.min(scale.length - 1, deg + 2);
        const octaveLift = (combo >= 8 ? 36 : 24);

        const midiA = this.liveRoot + octaveLift + scale[deg];
        const midiB = this.liveRoot + octaveLift + scale[harmDeg];
        const notes = [midiA, midiB];

        for (let idx = 0; idx < 2; idx++) {
            const t0 = now + idx * 0.036;
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = idx === 0 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(this.midiToFreq(notes[idx]), t0);
            g.gain.setValueAtTime(idx === 0 ? 0.17 : 0.13, t0);
            g.gain.exponentialRampToValueAtTime(0.003, t0 + 0.16);
            osc.connect(g);
            g.connect(this.limiter);
            osc.start(t0);
            osc.stop(t0 + 0.17);
        }
    }

    playPowerup(kindIdx) {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const chords = [
            [523.25, 659.25, 783.99, 1046.5, 1318.5], // Trójząb
            [440, 554.37, 659.25, 880, 1108.7],       // Nano-Tarcza
            [493.88, 622.25, 739.99, 987.77, 1244.5]  // Magnes + Turbo
        ];
        const notes = chords[kindIdx % chords.length];
        notes.forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = idx % 2 === 0 ? 'triangle' : 'sawtooth';
            osc.frequency.setValueAtTime(freq, now + idx * 0.042);
            g.gain.setValueAtTime(0.17, now + idx * 0.042);
            g.gain.exponentialRampToValueAtTime(0.003, now + idx * 0.042 + 0.24);
            osc.connect(g);
            g.connect(this.limiter);
            osc.start(now + idx * 0.042);
            osc.stop(now + idx * 0.042 + 0.26);
        });
    }

    playNearMiss() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        // Wyzwala 4-krokowe przejście perkusyjne (Drum Fill) w sekwencerze + świst przelotu
        this.drumFillSteps = 4;

        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(920, now);
        osc.frequency.exponentialRampToValueAtTime(280, now + 0.16);
        g.gain.setValueAtTime(0.18, now);
        g.gain.exponentialRampToValueAtTime(0.004, now + 0.17);
        osc.connect(g);
        g.connect(this.limiter);
        osc.start(now);
        osc.stop(now + 0.18);
    }

    playTurbo() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.42);
        g.gain.setValueAtTime(0.26, now);
        g.gain.exponentialRampToValueAtTime(0.005, now + 0.45);
        osc.connect(g);
        g.connect(this.limiter);
        osc.start(now);
        osc.stop(now + 0.46);
    }

    playJumpLaunch() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const f0 = this.midiToFreq(this.liveRoot + 12);
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f0, now);
        osc.frequency.exponentialRampToValueAtTime(f0 * 2.5, now + 0.28);
        g.gain.setValueAtTime(0.18, now);
        g.gain.exponentialRampToValueAtTime(0.003, now + 0.30);
        osc.connect(g);
        g.connect(this.limiter);
        osc.start(now);
        osc.stop(now + 0.31);
    }

    playAirRing(ringIdx) {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const scale = this.liveScale || [0, 3, 7, 10, 12, 15, 19, 24];
        const stepA = scale[Math.min(scale.length - 1, (ringIdx || 0) * 2)];
        const stepB = scale[Math.min(scale.length - 1, (ringIdx || 0) * 2 + 2)];
        [stepA, stepB].forEach((st, idx) => {
            const t0 = now + idx * 0.035;
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(this.midiToFreq(this.liveRoot + 24 + st), t0);
            g.gain.setValueAtTime(0.17, t0);
            g.gain.exponentialRampToValueAtTime(0.003, t0 + 0.22);
            osc.connect(g);
            g.connect(this.limiter);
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
        sub.frequency.setValueAtTime(148, now);
        sub.frequency.exponentialRampToValueAtTime(31, now + 0.42);
        punch.frequency.setValueAtTime(98, now);
        punch.frequency.exponentialRampToValueAtTime(28, now + 0.32);
        g.gain.setValueAtTime(0.46, now);
        g.gain.exponentialRampToValueAtTime(0.004, now + 0.45);
        sub.connect(g);
        punch.connect(g);
        g.connect(this.limiter);
        sub.start(now);
        punch.start(now);
        sub.stop(now + 0.46);
        punch.stop(now + 0.46);
    }

    playWarpTransition() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        [0, 7, 12, 19].forEach((iv, idx) => {
            const t0 = now + idx * 0.055;
            const fStart = this.midiToFreq(this.liveRoot + 12 + iv);
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = idx % 2 === 0 ? 'triangle' : 'sawtooth';
            osc.frequency.setValueAtTime(fStart * 0.5, t0);
            osc.frequency.exponentialRampToValueAtTime(fStart * 1.5, t0 + 0.65);
            g.gain.setValueAtTime(0.12, t0);
            g.gain.exponentialRampToValueAtTime(0.003, t0 + 0.72);
            osc.connect(g);
            g.connect(this.limiter);
            osc.start(t0);
            osc.stop(t0 + 0.74);
        });
    }

    playBoostRiser() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        [0, 7].forEach((iv, idx) => {
            const startF = this.midiToFreq(this.liveRoot + 12 + iv);
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = idx === 0 ? 'sawtooth' : 'triangle';
            osc.frequency.setValueAtTime(startF, now);
            osc.frequency.exponentialRampToValueAtTime(startF * 2.0, now + 0.38);
            g.gain.setValueAtTime(0.15, now);
            g.gain.exponentialRampToValueAtTime(0.003, now + 0.42);
            osc.connect(g);
            g.connect(this.musicFilter);
            osc.start(now);
            osc.stop(now + 0.43);
        });
    }

    playShieldRegen() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        [440, 554, 659, 880].forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + idx * 0.05);
            g.gain.setValueAtTime(0.18, now + idx * 0.05);
            g.gain.exponentialRampToValueAtTime(0.003, now + idx * 0.05 + 0.22);
            osc.connect(g);
            g.connect(this.limiter);
            osc.start(now + idx * 0.05);
            osc.stop(now + idx * 0.05 + 0.24);
        });
    }

    playShieldHit() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        // Efekt DJ Tape-Stop na całej muzyce w tle przy utracie segmentu osłony
        this.triggerTapeStop();

        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(58, now + 0.32);
        g.gain.setValueAtTime(0.32, now);
        g.gain.exponentialRampToValueAtTime(0.005, now + 0.34);
        osc.connect(g);
        g.connect(this.limiter);
        osc.start(now);
        osc.stop(now + 0.35);
    }

    playSmash() {
        if (!this.ctx || this.muted || !this.noiseBuffer) return;
        const now = this.ctx.currentTime;
        const noise = this.ctx.createBufferSource();
        noise.buffer = this.noiseBuffer;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2400, now);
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
        // Kwantyzacja do najbliższej szesnastki sekwencera -> salwy plazmy wygrywają solówkę zestrojoną ze skalą utworu!
        const tSnap = Math.max(now, Math.min(this.nextNoteTime, now + 0.065));
        const scale = this.liveScale || [0, 3, 7, 10, 12, 15, 19, 24];
        const pattern = [0, 2, 4, 5, 4, 2, 3, 1];
        const deg = pattern[this.laserPluckIdx % pattern.length];
        this.laserPluckIdx++;
        const pluckFreq = this.midiToFreq(this.liveRoot + 24 + scale[deg % scale.length]);

        // 1. Harmoniczny Synth-Pluck zestrojony ze skalą aktualnego taktu
        const pOsc = this.ctx.createOscillator();
        const pGain = this.ctx.createGain();
        pOsc.type = 'triangle';
        this.attachPitchBend(pOsc);
        pOsc.frequency.setValueAtTime(pluckFreq, tSnap);
        pGain.gain.setValueAtTime(0.115, tSnap);
        pGain.gain.exponentialRampToValueAtTime(0.003, tSnap + 0.14);
        pOsc.connect(pGain);
        pGain.connect(this.musicFilter);
        pOsc.start(tSnap);
        pOsc.stop(tSnap + 0.15);

        // 2. Krótki impuls energetyczny działka plazmowego
        const lOsc = this.ctx.createOscillator();
        const lGain = this.ctx.createGain();
        lOsc.type = 'sawtooth';
        lOsc.frequency.setValueAtTime(1120, now);
        lOsc.frequency.exponentialRampToValueAtTime(145, now + 0.10);
        lGain.gain.setValueAtTime(0.11, now);
        lGain.gain.exponentialRampToValueAtTime(0.003, now + 0.11);
        lOsc.connect(lGain);
        lGain.connect(this.limiter);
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
            filter.frequency.setValueAtTime(2600, now);
            filter.frequency.exponentialRampToValueAtTime(380, now + 0.20);
            filter.Q.value = 1.6;
            const ng = this.ctx.createGain();
            ng.gain.setValueAtTime(0.25, now);
            ng.gain.exponentialRampToValueAtTime(0.004, now + 0.21);
            noise.connect(filter);
            filter.connect(ng);
            ng.connect(this.limiter);
            noise.start(now);
            noise.stop(now + 0.22);
        }
        // Rozbicie zielonego reaktora wygrywa harmoniczny trójdźwięk / arpeggio w tonacji aktualnego taktu!
        const scale = this.liveScale || [0, 3, 7, 10, 12, 15, 19, 24];
        const cBoost = (combo || this.combo || 1) >= 6 ? 1 : 0;
        const chordSteps = [
            scale[0 + cBoost],
            scale[2 + cBoost],
            scale[4 + cBoost]
        ];
        for (let idx = 0; idx < 3; idx++) {
            const t0 = now + idx * 0.028;
            const noteFreq = this.midiToFreq(this.liveRoot + 24 + chordSteps[idx]);
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = idx === 2 ? 'sawtooth' : 'triangle';
            osc.frequency.setValueAtTime(noteFreq, t0);
            osc.frequency.exponentialRampToValueAtTime(noteFreq * 0.992, t0 + 0.18);
            g.gain.setValueAtTime(idx === 2 ? 0.11 : 0.145, t0);
            g.gain.exponentialRampToValueAtTime(0.003, t0 + 0.19);
            osc.connect(g);
            g.connect(this.limiter);
            osc.start(t0);
            osc.stop(t0 + 0.20);
        }
    }

    playRicochet() {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(1650, now);
        osc.frequency.exponentialRampToValueAtTime(2450, now + 0.045);
        osc.frequency.exponentialRampToValueAtTime(620, now + 0.12);
        g.gain.setValueAtTime(0.13, now);
        g.gain.exponentialRampToValueAtTime(0.003, now + 0.13);
        osc.connect(g);
        g.connect(this.limiter);
        osc.start(now);
        osc.stop(now + 0.14);
    }

    playShipSelect(shipIdx) {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const roots = [520, 660, 410];
        const base = roots[shipIdx % roots.length];
        [1, 1.5].forEach((mult, i) => {
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = shipIdx === 2 ? 'sawtooth' : 'triangle';
            osc.frequency.setValueAtTime(base * mult, now + i * 0.04);
            g.gain.setValueAtTime(0.15, now + i * 0.04);
            g.gain.exponentialRampToValueAtTime(0.003, now + i * 0.04 + 0.14);
            osc.connect(g);
            g.connect(this.limiter);
            osc.start(now + i * 0.04);
            osc.stop(now + i * 0.04 + 0.15);
        });
    }

    playCountdown(isGo) {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        if (!isGo) {
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.exponentialRampToValueAtTime(415, now + 0.16);
            g.gain.setValueAtTime(0.22, now);
            g.gain.exponentialRampToValueAtTime(0.003, now + 0.18);
            osc.connect(g);
            g.connect(this.limiter);
            osc.start(now);
            osc.stop(now + 0.19);
        } else {
            [587.33, 880, 1174.66].forEach((freq, idx) => {
                const osc = this.ctx.createOscillator();
                const g = this.ctx.createGain();
                osc.type = idx === 0 ? 'sawtooth' : 'triangle';
                osc.frequency.setValueAtTime(freq, now + idx * 0.025);
                g.gain.setValueAtTime(0.20, now + idx * 0.025);
                g.gain.exponentialRampToValueAtTime(0.004, now + idx * 0.025 + 0.34);
                osc.connect(g);
                g.connect(this.limiter);
                osc.start(now + idx * 0.025);
                osc.stop(now + idx * 0.025 + 0.36);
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
        filter.frequency.setValueAtTime(1800, now);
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
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(290, t0);
            osc.frequency.linearRampToValueAtTime(520, t0 + 0.11);
            osc.frequency.linearRampToValueAtTime(240, t0 + 0.21);
            g.gain.setValueAtTime(0.22, t0);
            g.gain.exponentialRampToValueAtTime(0.004, t0 + 0.22);
            osc.connect(g);
            g.connect(this.limiter);
            osc.start(t0);
            osc.stop(t0 + 0.23);
        }
    }

    playBossHit(isArmorDown) {
        if (!this.ctx || this.muted || this.paused) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(isArmorDown ? 740 : 420, now);
        osc.frequency.exponentialRampToValueAtTime(isArmorDown ? 140 : 165, now + 0.16);
        g.gain.setValueAtTime(isArmorDown ? 0.28 : 0.17, now);
        g.gain.exponentialRampToValueAtTime(0.003, now + 0.17);
        osc.connect(g);
        g.connect(this.limiter);
        osc.start(now);
        osc.stop(now + 0.18);
    }

    playVaultJackpot() {
        if (!this.ctx || this.muted || this.paused) return;
        const now = this.ctx.currentTime;
        const notes = [0, 4, 7, 12, 16];
        notes.forEach((iv, idx) => {
            const t0 = now + idx * 0.038;
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(this.midiToFreq(this.liveRoot + 24 + iv), t0);
            g.gain.setValueAtTime(0.18, t0);
            g.gain.exponentialRampToValueAtTime(0.003, t0 + 0.24);
            osc.connect(g);
            g.connect(this.limiter);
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
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(840, now);
        osc.frequency.exponentialRampToValueAtTime(145, now + 0.24);
        g.gain.setValueAtTime(0.18, now);
        g.gain.exponentialRampToValueAtTime(0.003, now + 0.26);
        osc.connect(g);
        g.connect(this.limiter);
        osc.start(now);
        osc.stop(now + 0.27);
    }

    playChainExplosion() {
        if (!this.ctx || this.muted || this.paused) return;
        const now = this.ctx.currentTime;
        const sub = this.ctx.createOscillator();
        const sg = this.ctx.createGain();
        sub.type = 'sine';
        sub.frequency.setValueAtTime(155, now);
        sub.frequency.exponentialRampToValueAtTime(32, now + 0.38);
        sg.gain.setValueAtTime(0.42, now);
        sg.gain.exponentialRampToValueAtTime(0.003, now + 0.40);
        sub.connect(sg);
        sg.connect(this.limiter);
        sub.start(now);
        sub.stop(now + 0.41);

        [0, 7, 12].forEach((iv, idx) => {
            const t0 = now + idx * 0.03;
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(this.midiToFreq(this.liveRoot + 12 + iv), t0);
            g.gain.setValueAtTime(0.13, t0);
            g.gain.exponentialRampToValueAtTime(0.003, t0 + 0.28);
            osc.connect(g);
            g.connect(this.musicFilter);
            osc.start(t0);
            osc.stop(t0 + 0.29);
        });
    }

    playPhaseTeleport() {
        if (!this.ctx || this.muted || this.paused) return;
        const now = this.ctx.currentTime;
        [0, 12].forEach((iv, idx) => {
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = idx === 0 ? 'sine' : 'triangle';
            const f0 = this.midiToFreq(this.liveRoot + 12 + iv);
            osc.frequency.setValueAtTime(f0, now);
            osc.frequency.exponentialRampToValueAtTime(f0 * 2.0, now + 0.19);
            g.gain.setValueAtTime(0.18, now);
            g.gain.exponentialRampToValueAtTime(0.003, now + 0.21);
            osc.connect(g);
            g.connect(this.limiter);
            osc.start(now);
            osc.stop(now + 0.22);
        });
    }

    playPhasePass() {
        if (!this.ctx || this.muted || this.paused) return;
        const now = this.ctx.currentTime;
        const scale = this.liveScale || [0, 3, 7, 10, 12, 15, 19, 24];
        [0, 3].forEach((deg, idx) => {
            const t0 = now + idx * 0.03;
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(this.midiToFreq(this.liveRoot + 24 + scale[deg]), t0);
            g.gain.setValueAtTime(0.14, t0);
            g.gain.exponentialRampToValueAtTime(0.003, t0 + 0.18);
            osc.connect(g);
            g.connect(this.limiter);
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
        sub.frequency.setValueAtTime(190, now);
        sub.frequency.exponentialRampToValueAtTime(28, now + 0.55);
        sg.gain.setValueAtTime(0.55, now);
        sg.gain.exponentialRampToValueAtTime(0.004, now + 0.58);
        sub.connect(sg);
        sg.connect(this.limiter);
        sub.start(now);
        sub.stop(now + 0.59);

        [0, 7, 12].forEach((iv, idx) => {
            const t0 = now + idx * 0.025;
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'sawtooth';
            const fTop = this.midiToFreq(this.liveRoot + 36 + iv);
            osc.frequency.setValueAtTime(fTop, t0);
            osc.frequency.exponentialRampToValueAtTime(fTop * 0.25, t0 + 0.45);
            g.gain.setValueAtTime(0.14, t0);
            g.gain.exponentialRampToValueAtTime(0.003, t0 + 0.48);
            osc.connect(g);
            g.connect(this.limiter);
            osc.start(t0);
            osc.stop(t0 + 0.49);
        });
    }

    playBossLaser() {
        if (!this.ctx || this.muted || this.paused) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(620, now);
        osc.frequency.exponentialRampToValueAtTime(105, now + 0.36);
        g.gain.setValueAtTime(0.25, now);
        g.gain.exponentialRampToValueAtTime(0.004, now + 0.38);
        osc.connect(g);
        g.connect(this.limiter);
        osc.start(now);
        osc.stop(now + 0.39);
    }
}

const audio = new SynthwaveAudio();
