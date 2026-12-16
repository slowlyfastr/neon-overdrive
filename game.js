(function() {
    'use strict';

/* ====================================================================
       2. KONFIGURACJA 3 UNIKALNYCH POZIOMÓW + ROTACJA WARIACJI (CYKLI)
       ==================================================================== */
    const ZONES = [
        // POLICE LOCKDOWN — szybki test sektora pościgowego; docelowo Slot 7 w kampanii 10 sektorów.
        {
            kind: 'POLICE_LOCKDOWN',
            name: 'POLICE LOCKDOWN',
            length: 4300,
            skyTopRgb: [2, 8, 24],
            skyMidRgb: [9, 18, 45],
            skyHorizonRgb: [72, 105, 155],
            fogRgb: [8, 16, 32],
            sunLightRgb: [105, 190, 255],
            specRgb: [220, 238, 255],
            ambientRgb: [12, 24, 48],
            bounceRgb: [70, 170, 255],
            terrainBaseRgb: [18, 26, 38],
            roadDeckRgb: [6, 10, 18],
            gridRgb: [70, 180, 255],
            mountainEdgeRgb: [95, 120, 150],
            sunTopRgb: [235, 245, 255],
            sunBottomRgb: [40, 110, 180],
            obstacleRgb: [255, 70, 45]
        },
        {
            kind: 'OUTRUN_SUNSET',
            name: 'STREFA 1: OUTRUN SUNSET',
            length: 2500,
            skyTopRgb: [6, 1, 18],
            skyMidRgb: [31, 6, 56],
            skyHorizonRgb: [255, 0, 127],
            fogRgb: [28, 6, 52],
            sunLightRgb: [255, 95, 155],
            specRgb: [255, 230, 150],
            ambientRgb: [26, 10, 56],
            bounceRgb: [0, 210, 255],
            terrainBaseRgb: [46, 14, 86],
            roadDeckRgb: [16, 5, 34],
            gridRgb: [255, 0, 160],
            mountainEdgeRgb: [195, 45, 255],
            sunTopRgb: [255, 243, 82],
            sunBottomRgb: [255, 0, 106],
            obstacleRgb: [235, 24, 85]
        },
        {
            kind: 'CYBER_METROPOLIS',
            name: 'STREFA 2: CYBER METROPOLIS',
            length: 3100,
            skyTopRgb: [2, 3, 14],
            skyMidRgb: [10, 10, 42],
            skyHorizonRgb: [132, 42, 255],
            fogRgb: [9, 10, 34],
            sunLightRgb: [110, 195, 255],
            specRgb: [220, 245, 255],
            ambientRgb: [16, 16, 54],
            bounceRgb: [148, 55, 255],
            terrainBaseRgb: [12, 18, 48],
            roadDeckRgb: [6, 8, 22],
            gridRgb: [0, 215, 255],
            mountainEdgeRgb: [145, 80, 255],
            sunTopRgb: [0, 238, 255],
            sunBottomRgb: [124, 24, 255],
            obstacleRgb: [255, 50, 135]
        },
        // SOLAR FLARE — szybki reskin CRIMSON CORE; docelowo slot 4 w kampanii 10 sektorów.
        {
            kind: 'SOLAR_FLARE',
            name: 'SOLAR FLARE',
            length: 2800,
            skyTopRgb: [18, 8, 2],
            skyMidRgb: [72, 36, 8],
            skyHorizonRgb: [255, 170, 45],
            fogRgb: [62, 34, 12],
            sunLightRgb: [255, 196, 72],
            specRgb: [255, 238, 170],
            ambientRgb: [48, 24, 8],
            bounceRgb: [255, 145, 25],
            terrainBaseRgb: [74, 42, 14],
            roadDeckRgb: [24, 12, 5],
            gridRgb: [255, 188, 56],
            mountainEdgeRgb: [255, 126, 20],
            sunTopRgb: [255, 236, 130],
            sunBottomRgb: [255, 120, 15],
            obstacleRgb: [255, 168, 28]
        },
        {
            kind: 'CRIMSON_CORE',
            name: 'STREFA 3: CRIMSON CORE',
            length: 3600, // Poziom 3: Wulkaniczne iglice bazaltowe, Cyber-Metal i Pancernik OMEGA-III
            skyTopRgb: [14, 2, 4],
            skyMidRgb: [56, 8, 12],
            skyHorizonRgb: [255, 68, 20],
            fogRgb: [38, 6, 10],
            sunLightRgb: [255, 165, 55],
            specRgb: [255, 240, 175],
            ambientRgb: [42, 10, 14],
            bounceRgb: [255, 145, 0],
            terrainBaseRgb: [48, 10, 16],
            roadDeckRgb: [18, 5, 7],
            gridRgb: [255, 136, 0],
            mountainEdgeRgb: [255, 70, 30],
            sunTopRgb: [255, 238, 120],
            sunBottomRgb: [255, 18, 0],
            obstacleRgb: [255, 140, 20]
        },
        {
            kind: 'EMERALD_MATRIX',
            name: 'STREFA 4: EMERALD MATRIX',
            length: 4000, // Poziom 4: Cyfrowa Matryca Kodu, tarasy danych, Acid Synthwave i Boss VIPER-IV
            skyTopRgb: [1, 10, 8],
            skyMidRgb: [4, 32, 24],
            skyHorizonRgb: [0, 215, 130],
            fogRgb: [3, 24, 18],
            sunLightRgb: [110, 255, 185],
            specRgb: [215, 255, 235],
            ambientRgb: [8, 34, 26],
            bounceRgb: [0, 245, 155],
            terrainBaseRgb: [8, 36, 28],
            roadDeckRgb: [4, 14, 12],
            gridRgb: [0, 240, 145],
            mountainEdgeRgb: [40, 255, 170],
            sunTopRgb: [175, 255, 210],
            sunBottomRgb: [0, 155, 95],
            obstacleRgb: [255, 75, 45]
        },
        {
            kind: 'ASTRAL_VOID',
            name: 'STREFA 5: ASTRAL VOID',
            length: 4500, // Poziom 5: Horyzont Osobliwości, złoto-fioletowa otchłań i Finałowy Boss CHRONOS PRIME
            skyTopRgb: [3, 2, 14],
            skyMidRgb: [18, 8, 50],
            skyHorizonRgb: [255, 195, 55],
            fogRgb: [14, 7, 36],
            sunLightRgb: [255, 220, 140],
            specRgb: [255, 250, 220],
            ambientRgb: [22, 14, 58],
            bounceRgb: [120, 215, 255],
            terrainBaseRgb: [24, 14, 58],
            roadDeckRgb: [9, 5, 24],
            gridRgb: [255, 205, 65],
            mountainEdgeRgb: [130, 225, 255],
            sunTopRgb: [255, 248, 190],
            sunBottomRgb: [148, 55, 255],
            obstacleRgb: [255, 95, 55]
        },
        // QUANTUM GRID — przeniesiony z indeksu 0 na koniec szybkiej listy; docelowo Slot 6.
        {
            kind: 'QUANTUM_GRID',
            name: 'QUANTUM GRID',
            length: 4200,
            skyTopRgb: [3, 4, 18],
            skyMidRgb: [12, 10, 58],
            skyHorizonRgb: [142, 72, 255],
            fogRgb: [8, 7, 38],
            sunLightRgb: [170, 205, 255],
            specRgb: [235, 225, 255],
            ambientRgb: [18, 14, 72],
            bounceRgb: [90, 230, 255],
            terrainBaseRgb: [16, 12, 64],
            roadDeckRgb: [7, 5, 28],
            gridRgb: [126, 92, 255],
            mountainEdgeRgb: [185, 105, 255],
            sunTopRgb: [225, 210, 255],
            sunBottomRgb: [88, 48, 210],
            obstacleRgb: [160, 90, 255]
        }
    ];

    const SECTOR_MECHANIC_TAGS = [
        'SKANERY POLICYJNE & STREFY PRZEGRZANIA',
        'DRONY SKARBCOWE (KONWOJE ZŁOTA)',
        'BARIERY LASEROWE & SKANERY POLICYJNE',
        'REAKTORY ŁAŃCUCHOWE & GEJZERY SŁONECZNE',
        'REAKCJE ŁAŃCUCHOWE & RYTMICZNE GEJZERY',
        'BRAMY PRZENIKANIA FAZOWEGO & BLOKI GLITCH',
        'STUDNIE GRAWITACYJNE & METEORYTY ASTRALNE',
        'BRAMY FAZOWE & BLOKI KWANTOWE'
    ];

    function getSectorMechanicTag(idx) {
        return SECTOR_MECHANIC_TAGS[(idx || 0) % SECTOR_MECHANIC_TAGS.length];
    }

    function getZoneKind(idx) {
        const zone = ZONES[clamp(idx || 0, 0, ZONES.length - 1)];
        return zone.kind || '';
    }

    function isSolarOrCrimsonSector(idx) {
        const kind = getZoneKind(idx);
        return kind === 'SOLAR_FLARE' || kind === 'CRIMSON_CORE';
    }

    function isSectorHazardEntity(kind) {
        return kind === 'OBSTACLE' || kind === 'RAMP' || kind === 'TUNNEL_RIB' ||
               kind === 'VAULT_DRONE' || kind === 'LASER_BARRIER' || kind === 'POLICE_SCANNER' ||
               kind === 'MAGMA_GEYSER' || kind === 'PHASE_GATE' || kind === 'GRAVITY_WELL' ||
               kind === 'ASTRAL_METEOR';
    }

    const ZONE_RGB_KEYS = [
        'skyTopRgb', 'skyMidRgb', 'skyHorizonRgb', 'fogRgb',
        'sunLightRgb', 'specRgb', 'ambientRgb', 'bounceRgb',
        'terrainBaseRgb', 'roadDeckRgb', 'gridRgb', 'mountainEdgeRgb',
        'sunTopRgb', 'sunBottomRgb', 'obstacleRgb'
    ];

    // W kolejnych cyklach (CYKL 2, 3...) delikatnie rotujemy składowe RGB palety, tworząc świeże wariacje poziomów!
    function shiftRgbForCycle(rgb, cycle) {
        const c = ((cycle || 1) - 1) % 3;
        if (c === 0) return [rgb[0], rgb[1], rgb[2]];
        if (c === 1) {
            return [
                clamp((rgb[0] * 0.72 + rgb[2] * 0.34) | 0, 0, 255),
                clamp((rgb[1] * 0.85 + rgb[0] * 0.20) | 0, 0, 255),
                clamp((rgb[2] * 0.78 + rgb[1] * 0.28) | 0, 0, 255)
            ];
        }
        return [
            clamp((rgb[0] * 0.80 + rgb[1] * 0.26) | 0, 0, 255),
            clamp((rgb[1] * 0.72 + rgb[2] * 0.32) | 0, 0, 255),
            clamp((rgb[2] * 0.84 + rgb[0] * 0.20) | 0, 0, 255)
        ];
    }

    const activeZone = { name: ZONES[0].name };
    function snapActiveZone(idx, cycle) {
        const src = ZONES[idx % ZONES.length];
        activeZone.name = src.name;
        for (let i = 0; i < ZONE_RGB_KEYS.length; i++) {
            const k = ZONE_RGB_KEYS[i];
            activeZone[k] = shiftRgbForCycle(src[k], cycle || 1);
        }
    }
    snapActiveZone(0, 1);

    function lerpActiveZone(targetIdx, cycle, dt) {
        const dst = ZONES[targetIdx % ZONES.length];
        const t = Math.min(1, dt * 1.35);
        activeZone.name = dst.name;
        for (let i = 0; i < ZONE_RGB_KEYS.length; i++) {
            const k = ZONE_RGB_KEYS[i];
            const cur = activeZone[k];
            const tgt = shiftRgbForCycle(dst[k], cycle || 1);
            cur[0] += (tgt[0] - cur[0]) * t;
            cur[1] += (tgt[1] - cur[1]) * t;
            cur[2] += (tgt[2] - cur[2]) * t;
        }
    }

    function rgbCss(rgb) {
        return `rgb(${rgb[0] | 0},${rgb[1] | 0},${rgb[2] | 0})`;
    }

    function rgbaCss(rgb, alpha) {
        return `rgba(${rgb[0] | 0},${rgb[1] | 0},${rgb[2] | 0},${alpha})`;
    }

    /* ====================================================================
       3. INICJALIZACJA CANVASU, INTERFEJSU HUD ORAZ REKORDU
       ==================================================================== */
    const canvas = document.getElementById('game-canvas');
    const ctx = canvas.getContext('2d', { alpha: false });
    let W = window.innerWidth;
    let H = window.innerHeight;

    function resizeCanvas() {
        // Limit DPR do 1.25 redukuje koszt wypełniania pikseli o >55% na ekranach HiDPI przy zachowaniu ostrości
        const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
        W = window.innerWidth;
        H = window.innerHeight;
        canvas.width = Math.floor(W * dpr);
        canvas.height = Math.floor(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener('resize', resizeCanvas);
    // Pełna odporność na ewentualny reset kontekstu GPU przeglądarki (brak znikania skali lub sprite'ów)
    canvas.addEventListener('contextlost', (e) => {
        e.preventDefault();
    });
    canvas.addEventListener('contextrestored', () => {
        for (const k in GLOW_SPRITES) delete GLOW_SPRITES[k];
        resizeCanvas();
    });
    resizeCanvas();

    const ui = {
        score: document.getElementById('hud-score'),
        dist: document.getElementById('hud-dist'),
        speed: document.getElementById('hud-speed'),
        combo: document.getElementById('hud-combo'),
        credits: document.getElementById('hud-credits'),
        shields: document.getElementById('hud-shields'),
        powerups: document.getElementById('hud-powerups'),
        bpBox: document.getElementById('boss-progress-box'),
        bpStartLabel: document.getElementById('bp-start-label'),
        bpFill: document.getElementById('bp-fill'),
        bpShip: document.getElementById('bp-ship'),
        bpBossLabel: document.getElementById('bp-boss-label'),
        bossHud: document.getElementById('boss-hud'),
        bossCard: document.getElementById('boss-card'),
        bossName: document.getElementById('boss-name'),
        bossHpPct: document.getElementById('boss-hp-pct'),
        bossFill: document.getElementById('boss-fill'),
        bossSubparts: document.getElementById('boss-subparts'),
        bossWingL: document.getElementById('boss-wing-l'),
        bossWingR: document.getElementById('boss-wing-r'),
        zone: document.getElementById('hud-zone'),
        pauseBtn: document.getElementById('pause-btn'),
        muteBtn: document.getElementById('mute-btn'),
        turboBox: document.getElementById('turbo-box'),
        turboLabel: document.getElementById('turbo-label'),
        turboPct: document.getElementById('turbo-pct'),
        turboFill: document.getElementById('turbo-fill'),
        plasmaBox: document.getElementById('plasma-box'),
        plasmaLabel: document.getElementById('plasma-label'),
        plasmaPct: document.getElementById('plasma-pct'),
        plasmaFill: document.getElementById('plasma-fill'),
        startScreen: document.getElementById('start-screen'),
        shopScreen: document.getElementById('shop-screen'),
        shopNextSector: document.getElementById('shop-next-sector'),
        shopWalletBox: document.getElementById('shop-wallet-box'),
        shopCredits: document.getElementById('shop-credits'),
        shopMuteBtn: document.getElementById('shop-mute-btn'),
        shopStatusLine: document.getElementById('shop-status-line'),
        shopGrid: document.getElementById('shop-grid'),
        shopShipSummary: document.getElementById('shop-ship-summary'),
        shopLaunchBtn: document.getElementById('shop-launch-btn'),
        pauseScreen: document.getElementById('pause-screen'),
        pauseScore: document.getElementById('pause-score'),
        pauseDist: document.getElementById('pause-dist'),
        resumeBtn: document.getElementById('resume-btn'),
        pauseRestartBtn: document.getElementById('pause-restart-btn'),
        pauseHangarBtn: document.getElementById('pause-hangar-btn'),
        gameOverScreen: document.getElementById('gameover-screen'),
        gameOverSubtitle: document.getElementById('gameover-subtitle'),
        startBtn: document.getElementById('start-btn'),
        restartBtn: document.getElementById('restart-btn'),
        hangarBtn: document.getElementById('hangar-btn'),
        prevShipBtn: document.getElementById('prev-ship-btn'),
        nextShipBtn: document.getElementById('next-ship-btn'),
        shipTabs: document.querySelectorAll('.ship-tab'),
        hangarShipTitle: document.getElementById('hangar-ship-title'),
        hangarShipPerk: document.getElementById('hangar-ship-perk'),
        stValSpeed: document.getElementById('st-val-speed'),
        stBarSpeed: document.getElementById('st-bar-speed'),
        stValAgility: document.getElementById('st-val-agility'),
        stBarAgility: document.getElementById('st-bar-agility'),
        stValPlasma: document.getElementById('st-val-plasma'),
        stBarPlasma: document.getElementById('st-bar-plasma'),
        stValArmor: document.getElementById('st-val-armor'),
        stBarArmor: document.getElementById('st-bar-armor'),
        resScore: document.getElementById('res-score'),
        resBest: document.getElementById('res-best'),
        resDist: document.getElementById('res-dist'),
        resCombo: document.getElementById('res-combo'),
        resBosses: document.getElementById('res-bosses'),
        resRankLetter: document.getElementById('res-rank-letter'),
        resRankTitle: document.getElementById('res-rank-title'),
        resRankDesc: document.getElementById('res-rank-desc'),
        leaderboardBody: document.getElementById('leaderboard-body'),
        zoneBanner: document.getElementById('zone-banner'),
        bannerSub: document.getElementById('banner-sub'),
        bannerMain: document.getElementById('banner-main'),
        countdownOverlay: document.getElementById('countdown-overlay'),
        cdSub: document.getElementById('cd-sub'),
        cdMain: document.getElementById('cd-main')
    };

    const LEADERBOARD_KEY = 'neon_overdrive_top5';
    let highScore = 0;
    let topRecords = [];

    function loadLeaderboard() {
        try {
            highScore = parseInt(localStorage.getItem('neon_overdrive_best') || '0', 10) || 0;
            const raw = localStorage.getItem(LEADERBOARD_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) topRecords = parsed.slice(0, 5);
            }
            if (topRecords.length > 0 && topRecords[0].score > highScore) {
                highScore = topRecords[0].score;
            }
        } catch (err) {
            highScore = 0;
            topRecords = [];
        }
    }
    loadLeaderboard();

    function computeRunRank(score, maxCombo, bossesDefeated) {
        const ratingPts = score + maxCombo * 1500 + bossesDefeated * 12000;
        if (ratingPts >= 65000) {
            return { letter: 'S', css: 'rank-s', pillBg: 'rgba(255,213,79,0.22)', pillCol: '#ffee58', title: 'RANGA S • LEGENDA SYNTHWAVE' };
        }
        if (ratingPts >= 32000) {
            return { letter: 'A', css: 'rank-a', pillBg: 'rgba(255,77,166,0.24)', pillCol: '#ff80ab', title: 'RANGA A • AS PRZESTWORZY' };
        }
        if (ratingPts >= 14000) {
            return { letter: 'B', css: 'rank-b', pillBg: 'rgba(0,243,255,0.22)', pillCol: '#80f8ff', title: 'RANGA B • PILOT SZTURMOWY' };
        }
        return { letter: 'C', css: 'rank-c', pillBg: 'rgba(255,255,255,0.12)', pillCol: '#cfd8dc', title: 'RANGA C • KADET SEKTORA' };
    }

    function saveRunAndRenderLeaderboard(finalPts, finalDist, shipName, rankInfo) {
        const runId = Date.now() + Math.floor(Math.random() * 1000);
        const entry = {
            id: runId,
            score: finalPts,
            dist: finalDist,
            ship: shipName,
            rank: rankInfo.letter
        };
        topRecords.push(entry);
        topRecords.sort((a, b) => (b.score - a.score) || (b.dist - a.dist));
        if (topRecords.length > 5) topRecords.length = 5;

        if (topRecords[0] && topRecords[0].score > highScore) {
            highScore = topRecords[0].score;
        }
        try {
            localStorage.setItem('neon_overdrive_best', String(highScore));
            localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(topRecords));
        } catch (err) {
            // Ignorujemy blokadę localStorage w trybie prywatnym / iframe
        }

        const rankColors = {
            S: { bg: 'rgba(255,213,79,0.22)', col: '#ffee58' },
            A: { bg: 'rgba(255,77,166,0.24)', col: '#ff80ab' },
            B: { bg: 'rgba(0,243,255,0.22)', col: '#80f8ff' },
            C: { bg: 'rgba(255,255,255,0.12)', col: '#cfd8dc' }
        };

        let rowsHtml = '';
        for (let i = 0; i < topRecords.length; i++) {
            const rec = topRecords[i];
            const isCur = rec.id === runId;
            const rc = rankColors[rec.rank] || rankColors.C;
            const shipCol = rec.ship === 'PHANTOM' ? '#32ff6e' : (rec.ship === 'TITAN' ? '#ffb900' : '#00f3ff');
            rowsHtml += `<tr class="${isCur ? 'is-current' : ''}">` +
                `<td class="lb-pos">#${i + 1}</td>` +
                `<td><span class="lb-rank-pill" style="background:${rc.bg};color:${rc.col};">${rec.rank}</span></td>` +
                `<td class="lb-ship" style="color:${shipCol};">${rec.ship}</td>` +
                `<td class="lb-right">${rec.dist} m</td>` +
                `<td class="lb-right" style="color:${isCur ? '#ffee58' : '#ffffff'};">${rec.score.toLocaleString('pl-PL')}</td>` +
                `</tr>`;
        }
        ui.leaderboardBody.innerHTML = rowsHtml;
    }

    let bannerTimeout = null;
    function showZoneBanner(subText, mainText) {
        ui.bannerSub.textContent = subText;
        ui.bannerMain.textContent = mainText;
        ui.zoneBanner.classList.add('visible');
        if (bannerTimeout) clearTimeout(bannerTimeout);
        bannerTimeout = setTimeout(() => {
            ui.zoneBanner.classList.remove('visible');
        }, 2600);
    }

    /* ====================================================================
       4. GEOMETRIA KRZYWIZNY TRASY 3D (ZAKRĘTY, WZNIESIENIA I RAMKA STYCZNA)
       ==================================================================== */
    const NEAR_Z = 24;
    const FAR_Z = 2550;
    const ROAD_HALF_WIDTH = 520;
    // Zoptymalizowana liczba segmentów pod stałe 60 FPS (zamiast ciężkich efektów cząsteczkowych - proceduralne detale powierzchni!)
    const MOUNTAIN_SEGMENTS = 16;
    const SEGMENT_LEN = FAR_Z / MOUNTAIN_SEGMENTS;
    const SHIP_REL_Z = 160;
    const CAM_BACK_DIST = 165;
    const CAM_LOOK_DIST = 125;

    // Pre-renderowane lekkie sprite'y poświaty (zastępują kosztowne wywołania createRadialGradient w każdej klatce!)
    const GLOW_SPRITES = {};
    function getGlowSprite(colorInner, colorMid) {
        const key = colorInner + '|' + colorMid;
        if (GLOW_SPRITES[key]) return GLOW_SPRITES[key];
        const sz = 64;
        const c = document.createElement('canvas');
        c.width = sz;
        c.height = sz;
        const gctx = c.getContext('2d');
        const grad = gctx.createRadialGradient(sz * 0.5, sz * 0.5, 2, sz * 0.5, sz * 0.5, sz * 0.5);
        grad.addColorStop(0, colorInner);
        grad.addColorStop(0.42, colorMid);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        gctx.fillStyle = grad;
        gctx.fillRect(0, 0, sz, sz);
        GLOW_SPRITES[key] = c;
        return c;
    }

    function getRoadX(absZ) {
        if (absZ <= 0) return 0;
        const ramp = clamp(absZ / 900, 0, 1);
        const r2 = ramp * ramp * (3 - 2 * ramp);
        const baseCurve =
            Math.sin(absZ * 0.00046) * 1050 +
            Math.sin(absZ * 0.00108 + 1.2) * 460 +
            Math.cos(absZ * 0.00023) * 680 - 680;
        // Po przekroczeniu Poziomu 1 (~2750 m ≈ 40 400 jedn. Z) trasa przechodzi w dynamiczniejsze szykany estakady Metropolis
        const metroRamp = clamp((absZ - 39500) / 4500, 0, 1);
        const m2 = metroRamp * metroRamp * (3 - 2 * metroRamp);
        const metroChicane = Math.sin(absZ * 0.00175) * 340 + Math.cos(absZ * 0.00082) * 290;
        return r2 * (baseCurve + m2 * metroChicane);
    }

    function getRoadY(absZ) {
        if (absZ <= 0) return 0;
        const ramp = clamp(absZ / 900, 0, 1);
        const r2 = ramp * ramp * (3 - 2 * ramp);
        const baseHill =
            Math.sin(absZ * 0.00072) * 145 +
            Math.cos(absZ * 0.00155) * 68 - 68;
        const metroRamp = clamp((absZ - 39500) / 4500, 0, 1);
        const m2 = metroRamp * metroRamp * (3 - 2 * metroRamp);
        const metroOverpass = Math.sin(absZ * 0.00118 + 0.7) * 85;
        return r2 * (baseHill + m2 * metroOverpass);
    }

    // Wyznacza ortonormalną ramkę styczną drogi (R - w prawo, U - pionowo nad asfaltem, T - stycznie w przód)
    function getRoadFrame(absZ, out) {
        const eps = 8;
        const x = getRoadX(absZ);
        const y = getRoadY(absZ);
        const slopeX = (getRoadX(absZ + eps) - getRoadX(absZ - eps)) / (eps * 2);
        const slopeY = (getRoadY(absZ + eps) - getRoadY(absZ - eps)) / (eps * 2);

        const invTLen = 1 / Math.hypot(slopeX, slopeY, 1);
        const tx = slopeX * invTLen;
        const ty = slopeY * invTLen;
        const tz = invTLen;

        const rLen = Math.hypot(tz, tx) || 1;
        const rx = tz / rLen;
        const ry = 0;
        const rz = -tx / rLen;

        // U = T x R (zwrócone dodatnio w górę +Y nad powierzchnię jezdni)
        const ux = ty * rz - tz * ry;
        const uy = tz * rx - tx * rz;
        const uz = tx * ry - ty * rx;

        out.x = x; out.y = y; out.z = absZ;
        out.slopeX = slopeX; out.slopeY = slopeY;
        out.rx = rx; out.ry = ry; out.rz = rz;
        out.ux = ux; out.uy = uy; out.uz = uz;
        out.tx = tx; out.ty = ty; out.tz = tz;
        return out;
    }

    // Przelicza punkt z lokalnym przesunięciem także wzdłuż stycznej T (dla brył 3D na łukach)
    function frameToWorld(fr, lx, ly, lz) {
        return [
            fr.x + fr.rx * lx + fr.ux * ly + fr.tx * lz,
            fr.y + fr.ry * lx + fr.uy * ly + fr.ty * lz,
            fr.z + fr.rz * lx + fr.uz * ly + fr.tz * lz
        ];
    }

    const tmpRoadHelperFrame = {
        x: 0, y: 0, z: 0, slopeX: 0, slopeY: 0,
        rx: 1, ry: 0, rz: 0, ux: 0, uy: 1, uz: 0, tx: 0, ty: 0, tz: 1
    };

    function roadToWorld(lx, ly, relZ) {
        getRoadFrame(state.worldZ + relZ, tmpRoadHelperFrame);
        return frameToWorld(tmpRoadHelperFrame, lx, ly, 0);
    }

    /* ====================================================================
       5. POTOK RENDEROWANIA I MACIERZ POŚCIGOWA LOOK-AT 3D
       ==================================================================== */
    const camera = {
        x: 0,
        y: 116,
        z: -5,
        targetX: 0,
        targetY: 36,
        targetZ: 285,
        fov: 455,
        baseFov: 455,
        roll: 0,
        shake: 0,
        // Ortonormalna baza Look-At (Right, Up, Forward)
        rx: 1, ry: 0, rz: 0,
        ux: 0, uy: 1, uz: 0,
        fx: 0, fy: 0, fz: 1
    };

    const SUN_DIR = (() => {
        const lx = 0.14, ly = 0.44, lz = 0.887;
        const len = Math.hypot(lx, ly, lz);
        return { x: lx / len, y: ly / len, z: lz / len };
    })();

    // Zoptymalizowany zasięg odbić planarnych (tylko najbliższe obiekty i Boss dla idealnej płynności)
    const REFLECTION_MAX_DIST = 420;
    const REFLECT_DEPTH_BIAS = 95;

    // Lekka pula świateł punktowych (max 4 kluczowe źródła + wyłączone dla dalekiego tła)
    const MAX_FRAME_LIGHTS = 2;
    const frameLights = new Array(MAX_FRAME_LIGHTS);
    for (let i = 0; i < MAX_FRAME_LIGHTS; i++) {
        frameLights[i] = { x: 0, y: 0, z: 0, r: 0, g: 0, b: 0, rad: 100, rad2: 10000, invRad2: 0.0001, intensity: 1 };
    }
    let frameLightCount = 0;
    const transientLights3D = [];

    function pushFramePointLight(wx, wy, wz, r, g, b, radius, intensity) {
        if (frameLightCount >= MAX_FRAME_LIGHTS) return;
        const L = frameLights[frameLightCount++];
        L.x = wx;
        L.y = wy;
        L.z = wz;
        L.r = r;
        L.g = g;
        L.b = b;
        L.rad = radius;
        L.rad2 = radius * radius;
        L.invRad2 = 1 / (radius * radius);
        L.intensity = intensity;
    }

    function spawnTransientLight3D(lx, ly, relZ, rgb, radius, intensity, duration) {
        if (transientLights3D.length >= 3) transientLights3D.shift();
        transientLights3D.push({
            lx,
            ly,
            absZ: state.worldZ + relZ,
            r: rgb[0],
            g: rgb[1],
            b: rgb[2],
            radius: radius || 380,
            intensity: intensity || 1.1,
            life: duration || 0.32,
            maxLife: duration || 0.32
        });
    }

    function sampleDeckPointLights(wx, wy, wz, outRgb) {
        let lr = 0, lg = 0, lb = 0;
        for (let i = 0; i < frameLightCount; i++) {
            const L = frameLights[i];
            const dz = L.z - wz;
            if (dz > L.rad || dz < -L.rad) continue;
            const dx = L.x - wx;
            if (dx > L.rad || dx < -L.rad) continue;
            const dy = L.y - wy;
            const d2 = dx * dx + dy * dy + dz * dz;
            if (d2 >= L.rad2) continue;
            const fall = 1 - d2 * L.invRad2;
            const att = fall * fall * L.intensity * 0.55;
            lr += L.r * att;
            lg += L.g * att;
            lb += L.b * att;
        }
        outRgb[0] = lr;
        outRgb[1] = lg;
        outRgb[2] = lb;
    }

    // Prealokowana pula poligonów 3D
    const MAX_FACES = 6000;
    const facePool = new Array(MAX_FACES);
    const activeFaces = new Array(MAX_FACES);
    let faceCount = 0;

    for (let i = 0; i < MAX_FACES; i++) {
        facePool[i] = {
            n: 3,
            wx: [0, 0, 0, 0],
            wy: [0, 0, 0, 0],
            wz: [0, 0, 0, 0],
            depth: 0,
            fill: '',
            stroke: '',
            lineWidth: 1,
            additive: false,
            noAutoStroke: false
        };
    }

    const clipInX = new Float64Array(8);
    const clipInY = new Float64Array(8);
    const clipInZ = new Float64Array(8);
    const clipOutX = new Float64Array(8);
    const clipOutY = new Float64Array(8);
    const clipOutZ = new Float64Array(8);

    let camCosR = 1, camSinR = 0;
    function updateCameraMatrices() {
        let fx = camera.targetX - camera.x;
        let fy = camera.targetY - camera.y;
        let fz = camera.targetZ - camera.z;
        const fLen = Math.hypot(fx, fy, fz) || 1;
        fx /= fLen;
        fy /= fLen;
        fz /= fLen;

        // Right = normalize(Forward x WorldUp(0,1,0)) -> przy F=+Z daje R=+X w prawo na ekranie
        // Dla układu ekranowego (X w prawo, Y w górę, Z w głąb): Right = WorldUp_x_Forward? Sprawdzamy:
        // F = (0, 0, 1), Up_w = (0, 1, 0) -> (-fz, 0, fx) miałoby -1. Chcemy R = (+1, 0, 0) dla F=(0,0,1):
        // R = normalize(fz, 0, -fx)!
        let rx = fz;
        let ry = 0;
        let rz = -fx;
        const rLen = Math.hypot(rx, rz) || 1;
        rx /= rLen;
        rz /= rLen;

        // Up = R x F -> dla R=(1,0,0), F=(0,0,1): (0*1 - 0*0, 0*0 - 1*1, 1*0 - 0*0) = (0, -1, 0), więc Up = F x R!
        // Sprawdzamy F x R dla F=(0,0,1), R=(1,0,0):
        // ux = fy*rz - fz*ry = 0 - 1*0 = 0
        // uy = fz*rx - fx*rz = 1*1 - 0 = +1 (w górę!)
        // uz = fx*ry - fy*rx = 0
        const ux = fy * rz - fz * ry;
        const uy = fz * rx - fx * rz;
        const uz = fx * ry - fy * rx;

        camera.fx = fx; camera.fy = fy; camera.fz = fz;
        camera.rx = rx; camera.ry = ry; camera.rz = rz;
        camera.ux = ux; camera.uy = uy; camera.uz = uz;

        camCosR = Math.cos(camera.roll);
        camSinR = Math.sin(camera.roll);
    }

    function worldToCameraFast(wx, wy, wz, out) {
        const dx = wx - camera.x;
        const dy = wy - camera.y;
        const dz = wz - camera.z;

        const cx0 = dx * camera.rx + dy * camera.ry + dz * camera.rz;
        const cy0 = dx * camera.ux + dy * camera.uy + dz * camera.uz;
        const cz0 = dx * camera.fx + dy * camera.fy + dz * camera.fz;

        // Przechył (roll) wokół osi optycznej kamery
        out.x = cx0 * camCosR - cy0 * camSinR;
        out.y = cx0 * camSinR + cy0 * camCosR;
        out.z = cz0;
        return out;
    }

    function projectCamPoint(cp, cx, cy) {
        const invZ = camera.fov / cp.z;
        return {
            x: cx + cp.x * invZ,
            y: cy - cp.y * invZ,
            scale: invZ
        };
    }

    const tmpP1 = { x: 0, y: 0, z: 0 };

    function pushFlatFace(verts, fill, stroke, lineWidth, depthBias, additive, noAutoStroke) {
        if (faceCount >= MAX_FACES) return;
        const n = verts.length;
        const f = facePool[faceCount];
        f.n = n;

        let sumCamZ = 0;
        let anyFront = false;
        for (let i = 0; i < n; i++) {
            const v = verts[i];
            f.wx[i] = v[0];
            f.wy[i] = v[1];
            f.wz[i] = v[2];
            const dx = v[0] - camera.x;
            const dy = v[1] - camera.y;
            const dz = v[2] - camera.z;
            const cz = dx * camera.fx + dy * camera.fy + dz * camera.fz;
            if (cz > NEAR_Z) anyFront = true;
            sumCamZ += cz;
        }
        if (!anyFront) return;

        f.depth = (sumCamZ / n) + (depthBias || 0);
        f.fill = fill;
        f.stroke = stroke || '';
        f.lineWidth = lineWidth || 1;
        f.additive = !!additive;
        f.noAutoStroke = !!noAutoStroke;
        activeFaces[faceCount++] = f;
    }

    function pushShadedFace(verts, baseRgb, edgeRgb, opts, zone, depthBiasOverride) {
        if (faceCount >= MAX_FACES) return;
        const n = verts.length;
        const v0 = verts[0], v1 = verts[1], v2 = verts[2];

        const e1x = v1[0] - v0[0], e1y = v1[1] - v0[1], e1z = v1[2] - v0[2];
        const e2x = v2[0] - v0[0], e2y = v2[1] - v0[1], e2z = v2[2] - v0[2];

        let nx = e1y * e2z - e1z * e2y;
        let ny = e1z * e2x - e1x * e2z;
        let nz = e1x * e2y - e1y * e2x;
        const nLen = Math.hypot(nx, ny, nz);
        if (nLen < 1e-5) return;
        nx /= nLen; ny /= nLen; nz /= nLen;

        let cxW = 0, cyW = 0, czW = 0;
        let sumCamZ = 0;
        let anyFront = false;
        for (let i = 0; i < n; i++) {
            const v = verts[i];
            cxW += v[0]; cyW += v[1]; czW += v[2];
            const dx = v[0] - camera.x;
            const dy = v[1] - camera.y;
            const dz = v[2] - camera.z;
            const cz = dx * camera.fx + dy * camera.fy + dz * camera.fz;
            if (cz > NEAR_Z) anyFront = true;
            sumCamZ += cz;
        }
        if (!anyFront) return;
        cxW /= n; cyW /= n; czW /= n;

        let vx = camera.x - cxW;
        let vy = camera.y - cyW;
        let vz = camera.z - czW;
        const vDist = Math.hypot(vx, vy, vz) || 1;
        vx /= vDist; vy /= vDist; vz /= vDist;

        let ndotv = nx * vx + ny * vy + nz * vz;
        if (ndotv <= 0) {
            if (opts && opts.doubleSided) {
                nx = -nx; ny = -ny; nz = -nz;
                ndotv = -ndotv;
            } else {
                return;
            }
        }

        // Oświetlenie Synthwave: Słońce (Diffuse + Blinn-Phong Specular), Ambient nieba, Bounce szosy + Rim + Mgła głębi
        const ndotl = Math.max(0, nx * SUN_DIR.x + ny * SUN_DIR.y + nz * SUN_DIR.z);
        let hx = SUN_DIR.x + vx, hy = SUN_DIR.y + vy, hz = SUN_DIR.z + vz;
        const hLen = Math.hypot(hx, hy, hz) || 1;
        hx /= hLen; hy /= hLen; hz /= hLen;
        const ndoth = Math.max(0, nx * hx + ny * hy + nz * hz);

        const specStrength = (opts && opts.specular) || 0.4;
        const shininess = (opts && opts.shininess) || 20;
        const spec = Math.pow(ndoth, shininess) * specStrength;

        const skyFactor = clamp(ny * 0.5 + 0.5, 0, 1);
        const bounceFactor = clamp(-ny * 0.55 + 0.2, 0, 1) * 0.36;
        const rimStrength = (opts && opts.rim) || 0.25;
        const rim = Math.pow(1 - clamp(ndotv, 0, 1), 2.3) * rimStrength;
        const emissive = (opts && opts.emissive) || 0;

        // Zoptymalizowane oświetlenie dynamiczne (pomijane dla dalekich gór z opcją skipPointLights)
        let dynR = 0, dynG = 0, dynB = 0;
        if (!(opts && opts.skipPointLights)) {
            for (let li = 0; li < frameLightCount; li++) {
                const L = frameLights[li];
                const ldz = L.z - czW;
                if (ldz > L.rad || ldz < -L.rad) continue;
                const ldx = L.x - cxW;
                if (ldx > L.rad || ldx < -L.rad) continue;
                const ldy = L.y - cyW;
                const dist2 = ldx * ldx + ldy * ldy + ldz * ldz;
                if (dist2 >= L.rad2) continue;

                const invDist = 1 / (Math.sqrt(dist2) + 0.001);
                const ndotpl = Math.max(0, (nx * ldx + ny * ldy + nz * ldz) * invDist);
                const falloff = 1 - dist2 * L.invRad2;
                const atten = falloff * falloff * L.intensity * (0.30 + 0.70 * ndotpl);
                dynR += L.r * atten;
                dynG += L.g * atten;
                dynB += L.b * atten;
            }
        }

        if (state.skyLightningFlash > 0.005) {
            const stormCatch = state.skyLightningFlash * (0.22 + 0.78 * skyFactor);
            dynR += state.lightningRgb[0] * stormCatch;
            dynG += state.lightningRgb[1] * stormCatch;
            dynB += state.lightningRgb[2] * stormCatch;
        }

        const sunCol = zone.sunLightRgb;
        const ambCol = zone.ambientRgb;
        const bncCol = zone.bounceRgb;
        const spcCol = zone.specRgb;
        const fogCol = zone.fogRgb;

        const diffAmt = 0.22 + ndotl * 0.82 + emissive;
        let r = baseRgb[0] * (diffAmt * (sunCol[0] / 255) + (ambCol[0] / 255) * (0.45 + 0.55 * skyFactor))
              + bncCol[0] * bounceFactor + spcCol[0] * spec + (edgeRgb ? edgeRgb[0] : 0) * rim + dynR;
        let g = baseRgb[1] * (diffAmt * (sunCol[1] / 255) + (ambCol[1] / 255) * (0.45 + 0.55 * skyFactor))
              + bncCol[1] * bounceFactor + spcCol[1] * spec + (edgeRgb ? edgeRgb[1] : 220) * rim + dynG;
        let b = baseRgb[2] * (diffAmt * (sunCol[2] / 255) + (ambCol[2] / 255) * (0.45 + 0.55 * skyFactor))
              + bncCol[2] * bounceFactor + spcCol[2] * spec + (edgeRgb ? edgeRgb[2] : 255) * rim + dynB;

        const avgCamZ = sumCamZ / n;
        const fogT = Math.pow(clamp(avgCamZ / FAR_Z, 0, 1), 1.48);
        const reflAlpha = (opts && opts.alpha) ? opts.alpha : 1;

        r = clamp((r * (1 - fogT) + fogCol[0] * fogT) | 0, 0, 255);
        g = clamp((g * (1 - fogT) + fogCol[1] * fogT) | 0, 0, 255);
        b = clamp((b * (1 - fogT) + fogCol[2] * fogT) | 0, 0, 255);

        const f = facePool[faceCount];
        f.n = n;
        for (let i = 0; i < n; i++) {
            f.wx[i] = verts[i][0];
            f.wy[i] = verts[i][1];
            f.wz[i] = verts[i][2];
        }
        f.depth = avgCamZ + (depthBiasOverride || 0);
        f.fill = reflAlpha < 0.995 ? `rgba(${r},${g},${b},${reflAlpha.toFixed(3)})` : `rgb(${r},${g},${b})`;

        if (edgeRgb && fogT < 0.64) {
            const eAlpha = ((opts && opts.edgeAlpha) || 0.55) * (1 - fogT) * reflAlpha;
            const er = clamp((edgeRgb[0] * (1 - fogT * 0.65) + fogCol[0] * fogT * 0.65) | 0, 0, 255);
            const eg = clamp((edgeRgb[1] * (1 - fogT * 0.65) + fogCol[1] * fogT * 0.65) | 0, 0, 255);
            const eb = clamp((edgeRgb[2] * (1 - fogT * 0.65) + fogCol[2] * fogT * 0.65) | 0, 0, 255);
            f.stroke = `rgba(${er},${eg},${eb},${eAlpha.toFixed(3)})`;
            f.lineWidth = (opts && opts.lineWidth) || 1.05;
            f.noAutoStroke = false;
        } else {
            f.stroke = '';
            f.lineWidth = 0.8;
            f.noAutoStroke = fogT > 0.45;
        }
        f.additive = false;
        activeFaces[faceCount++] = f;
    }

    // Odbicie punktu 3D względem lokalnej płaszczyzny stycznej drogi (R, U, T)
    function mirrorWorldPoint(pt, planeFrame) {
        const dx = pt[0] - planeFrame.x;
        const dy = pt[1] - planeFrame.y;
        const dz = pt[2] - planeFrame.z;
        const dist = dx * planeFrame.ux + dy * planeFrame.uy + dz * planeFrame.uz;
        return [
            pt[0] - 2 * dist * planeFrame.ux,
            pt[1] - 2 * dist * planeFrame.uy,
            pt[2] - 2 * dist * planeFrame.uz
        ];
    }

    function pushReflectedFlatFace(verts, planeFrame, fill, stroke, lineWidth, additive) {
        const n = verts.length;
        const rev = new Array(n);
        for (let i = 0; i < n; i++) {
            rev[i] = mirrorWorldPoint(verts[n - 1 - i], planeFrame);
        }
        pushFlatFace(rev, fill, stroke, lineWidth, REFLECT_DEPTH_BIAS, additive, true);
    }

    const reflTmpOpts = { specular: 0.4, shininess: 20, rim: 0.2, emissive: 0, edgeAlpha: 0.3, lineWidth: 0.9, doubleSided: false, alpha: 0.52 };
    function pushReflectedShadedFace(verts, planeFrame, baseRgb, edgeRgb, opts, zone) {
        const n = verts.length;
        const rev = new Array(n);
        for (let i = 0; i < n; i++) {
            rev[i] = mirrorWorldPoint(verts[n - 1 - i], planeFrame);
        }
        reflTmpOpts.specular = (opts && opts.specular) || 0.4;
        reflTmpOpts.shininess = (opts && opts.shininess) || 20;
        reflTmpOpts.rim = (opts && opts.rim) || 0.25;
        reflTmpOpts.emissive = (opts && opts.emissive) || 0;
        reflTmpOpts.edgeAlpha = ((opts && opts.edgeAlpha) || 0.45) * 0.55;
        reflTmpOpts.lineWidth = 0.85;
        reflTmpOpts.doubleSided = !!(opts && opts.doubleSided);
        reflTmpOpts.alpha = 0.56;
        pushShadedFace(rev, baseRgb, edgeRgb, reflTmpOpts, zone, REFLECT_DEPTH_BIAS);
    }

    // Sutherland-Hodgman near-plane clipping (z >= NEAR_Z w przestrzeni kamery)
    function clipPolygonNearPlane(inCount) {
        let outCount = 0;
        let px = clipInX[inCount - 1];
        let py = clipInY[inCount - 1];
        let pz = clipInZ[inCount - 1];
        let prevInside = pz >= NEAR_Z;

        for (let i = 0; i < inCount; i++) {
            const cx = clipInX[i];
            const cy = clipInY[i];
            const cz = clipInZ[i];
            const currInside = cz >= NEAR_Z;

            if (currInside !== prevInside) {
                const denom = cz - pz;
                const t = Math.abs(denom) > 1e-6 ? clamp((NEAR_Z - pz) / denom, 0, 1) : 0.5;
                clipOutX[outCount] = px + (cx - px) * t;
                clipOutY[outCount] = py + (cy - py) * t;
                clipOutZ[outCount] = NEAR_Z;
                outCount++;
            }
            if (currInside) {
                clipOutX[outCount] = cx;
                clipOutY[outCount] = cy;
                clipOutZ[outCount] = cz;
                outCount++;
            }
            px = cx; py = py; pz = cz;
            prevInside = currInside;
        }
        return outCount;
    }

    const renderQueueScratch = [];
    const projScreenX = new Float64Array(8);
    const projScreenY = new Float64Array(8);

    function flushFacesQueue(cx, cy) {
        if (faceCount === 0) return;

        // Sortowanie Painter's Algorithm bez alokacji nowej tablicy w każdej klatce (zero GC!)
        renderQueueScratch.length = faceCount;
        for (let i = 0; i < faceCount; i++) renderQueueScratch[i] = activeFaces[i];
        renderQueueScratch.sort((a, b) => b.depth - a.depth);
        const slice = renderQueueScratch;

        const fov = camera.fov;
        const guardMinX = -1800, guardMaxX = W + 1800;
        const guardMinY = -1800, guardMaxY = H + 1800;
        let currentAdditive = false;
        ctx.save();
        // 'bevel' + miterLimit eliminuje kosztowną teselację łuków i zawieszanie sterownika GPU na ostrych kątach perspektywy!
        ctx.lineJoin = 'bevel';
        ctx.miterLimit = 2;

        for (let i = 0; i < slice.length; i++) {
            const f = slice[i];
            const n = f.n;
            for (let k = 0; k < n; k++) {
                worldToCameraFast(f.wx[k], f.wy[k], f.wz[k], tmpP1);
                clipInX[k] = tmpP1.x;
                clipInY[k] = tmpP1.y;
                clipInZ[k] = tmpP1.z;
            }

            const outCount = clipPolygonNearPlane(n);
            if (outCount < 3) continue;

            // 2D Frustum Bounding-Box Culling + bezpieczny clamp chroniący proces GPU przed gigantycznymi współrzędnymi
            let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
            let validPoly = true;
            for (let k = 0; k < outCount; k++) {
                const invZ = fov / Math.max(NEAR_Z, clipOutZ[k]);
                const rawX = cx + clipOutX[k] * invZ;
                const rawY = cy - clipOutY[k] * invZ;
                if (!Number.isFinite(rawX) || !Number.isFinite(rawY)) {
                    validPoly = false;
                    break;
                }
                const sx = clamp(rawX, guardMinX, guardMaxX);
                const sy = clamp(rawY, guardMinY, guardMaxY);
                projScreenX[k] = sx;
                projScreenY[k] = sy;
                if (sx < minX) minX = sx;
                if (sx > maxX) maxX = sx;
                if (sy < minY) minY = sy;
                if (sy > maxY) maxY = sy;
            }
            if (!validPoly || maxX < -32 || minX > W + 32 || maxY < -32 || minY > H + 32) continue;

            if (f.additive !== currentAdditive) {
                currentAdditive = f.additive;
                ctx.globalCompositeOperation = currentAdditive ? 'lighter' : 'source-over';
            }

            ctx.beginPath();
            ctx.moveTo(projScreenX[0], projScreenY[0]);
            for (let k = 1; k < outCount; k++) {
                ctx.lineTo(projScreenX[k], projScreenY[k]);
            }
            ctx.closePath();

            if (f.fill) {
                ctx.fillStyle = f.fill;
                ctx.fill();
            }

            if (f.stroke) {
                ctx.strokeStyle = f.stroke;
                ctx.lineWidth = f.lineWidth;
                ctx.stroke();
            } else if (!f.noAutoStroke && !f.additive && f.fill) {
                ctx.strokeStyle = f.fill;
                ctx.lineWidth = 0.65;
                ctx.stroke();
            }
        }

        ctx.restore();
    }

    /* ====================================================================
       6. GEOMETRIA PROCEDURALNA: GÓRY LOW-POLY, 20-ŚCIAN ORAZ 3 MYŚLIWCE 3D
       ==================================================================== */
    const MNT_OFFSETS = [0, 165, 430, 940];

    function getMountainHeight(side, colIdx, rowIdx) {
        if (colIdx === 0) return 0;
        const profile = [0, 95, 255, 375][colIdx] || 160;
        const seed = rowIdx * 0.52 + side * 3.7 + colIdx * 1.91;
        const wave = Math.sin(seed) * 0.42 + Math.cos(rowIdx * 0.27 - colIdx * 1.3 + side) * 0.34 + Math.sin(rowIdx * 1.13 + colIdx * 2.4) * 0.24;
        const organicH = Math.max(8, profile * (0.78 + wave * 0.56));

        let h = organicH;
        if (state.metroBlend > 0.005) {
            const blockGroup = Math.floor(rowIdx / 2);
            const bHash = Math.sin(blockGroup * 12.9898 + colIdx * 78.233 + side * 37.719) * 43758.5453;
            const bFrac = bHash - Math.floor(bHash);
            const isStreetAlley = (Math.abs(rowIdx % 4) === 0);
            const towerBase = [0, 155, 330, 445][colIdx] || 180;
            const cityH = isStreetAlley ? 20 : Math.max(32, towerBase * (0.48 + Math.floor(bFrac * 4) * 0.24));
            h = h * (1 - state.metroBlend) + cityH * state.metroBlend;
        }

        if (state.coreBlend > 0.005) {
            const spikeWave = Math.abs(Math.sin(rowIdx * 0.95 + colIdx * 2.1 + side * 1.7));
            const spireBase = [0, 130, 345, 500][colIdx] || 190;
            const spireH = Math.max(14, spireBase * (0.28 + Math.pow(spikeWave, 1.65) * 1.05));
            h = h * (1 - state.coreBlend) + spireH * state.coreBlend;
        }

        if (state.matrixBlend > 0.005) {
            // Sektor 4 (Emerald Matrix): Schodkowe, skwantowane tarasy cyfrowych bloków danych
            const qHash = Math.abs(Math.sin(Math.floor(rowIdx * 0.5) * 17.13 + colIdx * 41.7 + side * 11.3));
            const stepTier = 1 + Math.floor(qHash * 4);
            const matrixBase = [0, 72, 165, 240][colIdx] || 120;
            const matrixH = (rowIdx % 5 === 0) ? 24 : (matrixBase * 0.45 * stepTier);
            h = h * (1 - state.matrixBlend) + matrixH * state.matrixBlend;
        }

        if (state.voidBlend > 0.005) {
            // Sektor 5 (Astral Void): Strzeliste monolity osobliwości z gwiezdnymi dolinami
            const astralWave = Math.abs(Math.cos(rowIdx * 0.68 - colIdx * 1.85 + side * 2.3));
            const astralBase = [0, 145, 360, 520][colIdx] || 200;
            const voidH = Math.max(18, astralBase * (0.32 + Math.pow(astralWave, 1.35) * 0.98));
            h = h * (1 - state.voidBlend) + voidH * state.voidBlend;
        }

        return h;
    }

    // Zorientowany na zewnątrz 20-ścian foremny (Icosahedron) dla kryształów i reaktorów plazmowych
    const ICOSAHEDRON = (() => {
        const t = (1 + Math.sqrt(5)) / 2;
        const raw = [
            [-1,  t,  0], [ 1,  t,  0], [-1, -t,  0], [ 1, -t,  0],
            [ 0, -1,  t], [ 0,  1,  t], [ 0, -1, -t], [ 0,  1, -t],
            [ t,  0, -1], [ t,  0,  1], [-t,  0, -1], [-t,  0,  1]
        ];
        const verts = raw.map(v => {
            const len = Math.hypot(v[0], v[1], v[2]);
            return [v[0] / len, v[1] / len, v[2] / len];
        });
        const rawFaces = [
            [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
            [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
            [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
            [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
        ];
        const faces = rawFaces.map(f => {
            const a = verts[f[0]], b = verts[f[1]], c = verts[f[2]];
            const e1x = b[0] - a[0], e1y = b[1] - a[1], e1z = b[2] - a[2];
            const e2x = c[0] - a[0], e2y = c[1] - a[1], e2z = c[2] - a[2];
            const nx = e1y * e2z - e1z * e2y;
            const ny = e1z * e2x - e1x * e2z;
            const nz = e1x * e2y - e1y * e2x;
            const cx = a[0] + b[0] + c[0];
            const cy = a[1] + b[1] + c[1];
            const cz = a[2] + b[2] + c[2];
            return (nx * cx + ny * cy + nz * cz >= 0) ? f : [f[0], f[2], f[1]];
        });
        return { verts, faces };
    })();


    /* ====================================================================
       7. STAN GRY, HANGAR 3D, MYŚLIWIEC, STEROWANIE I EFEKTY CZĄSTECZKOWE
       ==================================================================== */
    const hangar = {
        selectedShip: 0,
        turntableAngle: 0.55,
        dragging: false,
        lastPointerX: 0,
        idleSpinTimer: 0
    };

    function getCurrentShip() {
        return SHIPS[hangar.selectedShip] || SHIPS[0];
    }

    // Ulepszenia kupowane w Zbrojowni Międzysektorowej (10 modułów w układzie 5x2 w stylu Warblade)
    const upgrades = {
        plasma: 0,    // 0..5 -> moc/szybkostrzelność/Hyper-Lufa + odblokowuje 'counterpoint'
        engine: 0,    // 0..5 -> zwrotność + czas/ładowanie/moc TURBO na żądanie + odblokowuje 'shaker'
        armor: 0,     // 0..5 -> +1..+5 stałych segmentów Osłon + odblokowuje 'shimmer'
        magnet: 0,    // 0..5 -> pasywny magnes monet + wartość monet (+20%/poz.)
        spread: 0,    // 0..3 -> skośne lufy (1) -> stały Trójząb (2) -> 4-wiązkowy wachlarz (3)
        pierce: 0,    // 0..3 -> przebicie 1 reaktora (1) -> Łamacz Pancerza (2) -> Hyper-Przebicie x2 (3)
        collector: 0  // 0..3 -> +25%/+50%/+75% kredytów bojowych + dłuższe okno Combo
    };

    function getEffectiveMaxShields() {
        return getCurrentShip().maxShields + upgrades.armor;
    }
    function getCruisingSpeed() {
        // Komfortowa, stała prędkość przelotowa przez całą grę — szybszy lot wyłącznie na żądanie (TURBO / Boost Pad)!
        return 660 * getCurrentShip().speedMult;
    }
    function getEffectiveTurboSpeedMult() {
        return 1.56 + upgrades.engine * 0.05;
    }
    function getEffectiveSteerMult() {
        return getCurrentShip().steerMult * (1 + upgrades.engine * 0.09);
    }
    function getEffectiveTurboDuration() {
        return getCurrentShip().turboDuration + upgrades.engine * 0.90;
    }
    function getEffectiveTurboGainMult() {
        return 1 + upgrades.engine * 0.18;
    }
    function getEffectiveComboDuration() {
        return 5.0 + upgrades.collector * 1.0;
    }
    function getEffectivePlasmaCost() {
        return getCurrentShip().plasmaCost * Math.pow(0.90, upgrades.plasma);
    }
    function getEffectivePlasmaCooldown() {
        return getCurrentShip().plasmaCooldown * Math.pow(0.87, upgrades.plasma);
    }
    function getEffectivePlasmaRegen() {
        return getCurrentShip().plasmaRegen * (1 + upgrades.plasma * 0.18);
    }
    function getEffectiveBoltDmg() {
        return (getCurrentShip().boltDmg || 1) * (1 + upgrades.plasma * 0.18);
    }
    function getEffectiveBoltScale() {
        return getCurrentShip().boltScale * (1 + upgrades.plasma * 0.05);
    }

    const state = {
        mode: 'MENU', // 'MENU' | 'PLAYING' | 'SHOP' | 'PAUSED' | 'GAMEOVER'
        credits: 0,
        totalCreditsEarned: 0,
        shopOpenTimer: 0,
        pendingWarp: null,
        worldZ: 0,
        distance: 0,
        score: 0,
        speed: 420,
        baseSpeed: 630,
        combo: 1,
        maxCombo: 1,
        comboTimer: 0,
        comboShieldAwarded: false,
        shields: 3,
        invulnTimer: 0,
        turboCharge: 40,
        turboActive: false,
        turboTimer: 0,
        plasmaCharge: 100,
        fireCooldown: 0,
        muzzleFlash: 0,
        zoneIndex: 0,
        cycle: 1,
        rawZoneCount: 0,
        zoneStartDistance: 0,
        nextZoneDistance: ZONES[0].length,
        kickPulse: 0,
        snarePulse: 0,
        metroBlend: 0,
        coreBlend: 0,
        matrixBlend: 0,
        voidBlend: 0,
        spawnTimer: 0,
        archCounter: 0,
        flashAlpha: 0,
        flashColor: '#00f3ff',
        curbSparkTimer: 0,
        countdownTimer: 0,
        countdownStage: 0,
        goBannerTimer: 0,
        camIntroBlend: 0,
        lockedTarget: null,
        aimWarningArmor: false,
        tridentTimer: 0,
        magnetTimer: 0,
        overShield: false,
        policeOverheat: 0,
        powerupWaveCooldown: 9,
        mechanicWaveCooldown: 3,
        phaseShiftTimer: 0,
        empCharges: 0,
        inGravityField: false,
        sectorEvents: [],
        nextEventIdx: 0,
        activeTunnels: [],
        inTunnel: false,
        boostPadTimer: 0,
        warpTransitionTimer: 0,
        bossesDefeated: 0,
        skyLightningFlash: 0,
        lightningRgb: [165, 235, 255],
        lightningTimer: 3.4
    };

    // Stan Aktywnego Bossa (Strażnika Sektora 1-2 oraz Finałowego Władcy Rdzenia OMEGA OVERLORD na końcu Poziomu 3)
    const boss = {
        active: false,
        tier: 0, // 0 = HELIOS-I, 1 = AEGIS-II, 2 = OMEGA OVERLORD
        name: '',
        x: 0,
        targetX: 0,
        y: 78,
        relZ: 680,
        targetRelZ: 470,
        roll: 0,
        rot: 0,
        hp: 100,
        maxHp: 100,
        leftWingHp: 0,
        leftWingMax: 0,
        rightWingHp: 0,
        rightWingMax: 0,
        hitFlash: 0,
        leftFlash: 0,
        rightFlash: 0,
        moveTimer: 0,
        mineTimer: 2.0,
        laserState: 'IDLE', // 'IDLE' | 'WARN' | 'FIRE'
        laserTimer: 2.6,
        laserLanes: []
    };

    const player = {
        alive: true,
        laneX: 0,
        vx: 0,
        z: SHIP_REL_Z,
        roll: 0,
        pitch: 0,
        yaw: 0,
        hoverPhase: 0,
        airborne: false,
        jumpY: 0,
        jumpStartZ: 0,
        jumpSpanZ: 820,
        airRingsHit: 0,
        worldX: 0,
        worldY: 18,
        worldZ: SHIP_REL_Z,
        bxX: 1, bxY: 0, bxZ: 0,
        byX: 0, byY: 1, byZ: 0,
        bzX: 0, bzY: 0, bzZ: 1
    };

    const input = {
        left: false,
        right: false,
        fire: false,
        pointerActive: false,
        pointerTargetX: 0
    };

    const stars = [];
    for (let i = 0; i < 55; i++) {
        stars.push({
            angle: Math.random() * Math.PI,
            radius: 0.12 + Math.random() * 0.95,
            z: 40 + Math.random() * 980,
            size: 1.0 + Math.random() * 1.6
        });
    }

    const entities = [];
    const particles3D = [];
    const debris3D = [];
    const floatingTexts = [];
    const projectiles3D = [];
    const shockwaves3D = [];
    const lightnings3D = [];

    // Twarde limity lekkich efektów geometrycznych (gwarancja wysokiego FPS bez przycięć przeglądarki)
    const MAX_PARTICLES = 10;
    const MAX_DEBRIS = 8;
    const MAX_SHOCKWAVES = 1;

    function spawnShockwave3D(lx, relZ, rgb, maxRadius, duration, crestHeight) {
        if (shockwaves3D.length >= MAX_SHOCKWAVES) shockwaves3D.shift();
        shockwaves3D.push({
            laneX: lx,
            absZ: state.worldZ + relZ,
            r: rgb[0],
            g: rgb[1],
            b: rgb[2],
            startRadius: 24,
            maxRadius: maxRadius || 195,
            width: 22,
            crestH: crestHeight || 14,
            life: duration || 0.36,
            maxLife: duration || 0.36
        });
    }

    function spawnLightningBolt3D(withSound) {
        const relZ = 1050 + Math.random() * 1500;
        const absZ = state.worldZ + relZ;
        const side = Math.random() < 0.5 ? -1 : 1;
        const strikeX = side * (ROAD_HALF_WIDTH + 240 + Math.random() * 760);
        const groundY = 125 + Math.random() * 170;
        const topY = 840 + Math.random() * 220;

        getRoadFrame(absZ, tmpRoadHelperFrame);

        const mainNodes = [];
        const segs = 6;
        let curX = strikeX + (Math.random() - 0.5) * 240;
        let curZ = (Math.random() - 0.5) * 90;

        for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const y = topY + (groundY - topY) * t;
            const jitter = (i === 0 || i === segs) ? 0 : (1 - Math.abs(t - 0.5)) * 95;
            const nx = curX * (1 - t) + strikeX * t + (Math.random() - 0.5) * jitter;
            const nz = curZ * (1 - t) + (Math.random() - 0.5) * jitter * 0.45;
            mainNodes.push(frameToWorld(tmpRoadHelperFrame, nx, y, nz));
        }

        // 1-2 boczne rozwidlenia pioruna 3D
        const branches = [];
        const branchCount = 1;
        for (let b = 0; b < branchCount; b++) {
            const startIdx = 2 + Math.floor(Math.random() * 4);
            const origin = mainNodes[startIdx];
            const bNodes = [origin];
            const dirSide = (Math.random() < 0.5 ? -1 : 1) * (65 + Math.random() * 85);
            for (let k = 1; k <= 4; k++) {
                bNodes.push([
                    origin[0] + dirSide * k + (Math.random() - 0.5) * 35,
                    origin[1] - k * (55 + Math.random() * 30),
                    origin[2] + (Math.random() - 0.5) * 35
                ]);
            }
            branches.push(bNodes);
        }

        // Kolor pioruna dopasowany do atmosfery aktywnej strefy
        const zRgb = activeZone.gridRgb;
        const boltRgb = [
            clamp(120 + zRgb[0] * 0.6, 0, 255) | 0,
            clamp(140 + zRgb[1] * 0.6, 0, 255) | 0,
            clamp(185 + zRgb[2] * 0.5, 0, 255) | 0
        ];

        lightnings3D.push({
            mainNodes,
            branches,
            rgb: boltRgb,
            life: 0.30,
            maxLife: 0.30
        });

        state.skyLightningFlash = Math.max(state.skyLightningFlash, 0.28);
        state.lightningRgb = boltRgb;

// Pominięto ciężkie światło punktowe pioruna o promieniu 780 dla stałych 60 FPS

        if (withSound) {
            audio.playThunder();
        }
    }

    const RIBBON_MAX_NODES = 16;
    const leftWingTrail = [];
    const rightWingTrail = [];
    const extraWingTrailA = [];
    const extraWingTrailB = [];
    const allWingTrails = [leftWingTrail, rightWingTrail, extraWingTrailA, extraWingTrailB];
    let trailSampleAccum = 0;

    // Oblicza bazę orientacji myśliwca (bx, by, bz) względem ramki stycznej drogi (R, U, T)
    function updateShipBasisFromFrame(fr, hoverHeight) {
        const pos = frameToWorld(fr, player.laneX, hoverHeight, 0);
        player.worldX = pos[0];
        player.worldY = pos[1];
        player.worldZ = pos[2];

        const cy = Math.cos(player.yaw), sy = Math.sin(player.yaw);
        const cp = Math.cos(player.pitch), sp = Math.sin(player.pitch);
        const cr = Math.cos(player.roll), sr = Math.sin(player.roll);

        // Lokalne osie (Yaw wokół U, Pitch wokół R, Roll wokół T)
        const lxR = cy * cr + sy * sp * sr;
        const lxU = cp * sr;
        const lxT = -sy * cr + cy * sp * sr;

        const lyR = -cy * sr + sy * sp * cr;
        const lyU = cp * cr;
        const lyT = sy * sr + cy * sp * cr;

        const lzR = sy * cp;
        const lzU = -sp;
        const lzT = cy * cp;

        player.bxX = fr.rx * lxR + fr.ux * lxU + fr.tx * lxT;
        player.bxY = fr.ry * lxR + fr.uy * lxU + fr.ty * lxT;
        player.bxZ = fr.rz * lxR + fr.uz * lxU + fr.tz * lxT;

        player.byX = fr.rx * lyR + fr.ux * lyU + fr.tx * lyT;
        player.byY = fr.ry * lyR + fr.uy * lyU + fr.ty * lyT;
        player.byZ = fr.rz * lyR + fr.uz * lyU + fr.tz * lyT;

        player.bzX = fr.rx * lzR + fr.ux * lzU + fr.tx * lzT;
        player.bzY = fr.ry * lzR + fr.uy * lzU + fr.ty * lzT;
        player.bzZ = fr.rz * lzR + fr.uz * lzU + fr.tz * lzT;
    }

    function transformShipPoint(lx, ly, lz) {
        return [
            player.worldX + player.bxX * lx + player.byX * ly + player.bzX * lz,
            player.worldY + player.bxY * lx + player.byY * ly + player.bzY * lz,
            player.worldZ + player.bxZ * lx + player.byZ * ly + player.bzZ * lz
        ];
    }

    // Kamera ekspozycyjna Hangaru 3D z obrotem 360° nad platformą holograficzną
    function syncHangarCamera(dt) {
        if (!hangar.dragging) {
            if (hangar.idleSpinTimer > 0) {
                hangar.idleSpinTimer = Math.max(0, hangar.idleSpinTimer - dt);
            } else {
                hangar.turntableAngle += dt * 0.58;
            }
        }

        player.alive = true;
        player.airborne = false;
        player.jumpY = 0;
        player.laneX = 0;
        player.vx = 0;
        player.z = SHIP_REL_Z;
        player.hoverPhase += dt * 3.8;
        player.yaw = hangar.turntableAngle;
        player.pitch = 0.04 + Math.sin(player.hoverPhase * 0.7) * 0.025;
        player.roll = Math.sin(player.hoverPhase * 0.55) * 0.06;

        getRoadFrame(SHIP_REL_Z, shipFrame);
        const hoverH = 22 + Math.sin(player.hoverPhase) * 3.2;
        updateShipBasisFromFrame(shipFrame, hoverH);

        camera.x = 0;
        camera.y = 58;
        camera.z = SHIP_REL_Z - 138;
        camera.targetX = 0;
        camera.targetY = 20;
        camera.targetZ = SHIP_REL_Z + 6;
        camera.roll = 0;
        camera.fov = 470;
        state.speed = 240;
    }

    // Styczna kamera pościgowa Look-At + kinowy przelot z ujęcia Hangaru za rufę myśliwca na starcie
    function syncShipAndTangentCamera(dt, snap) {
        const shipAbsZ = state.worldZ + SHIP_REL_Z;
        getRoadFrame(shipAbsZ, shipFrame);

        const hoverH = 17 + player.jumpY + Math.sin(player.hoverPhase) * 2.2 + (state.turboActive ? 3.5 : 0);
        updateShipBasisFromFrame(shipFrame, hoverH);

        const camLateral = player.laneX * 0.62;
        const chasePos = frameToWorld(shipFrame, camLateral, 96 + player.jumpY * 0.72, -CAM_BACK_DIST);
        const lookFrameZ = shipAbsZ + CAM_LOOK_DIST;
        getRoadFrame(lookFrameZ, tmpRoadHelperFrame);
        const chaseTarget = frameToWorld(tmpRoadHelperFrame, camLateral, 38 + player.jumpY * 0.88, 0);

        // Kinowy przelot (Cinematic Sweep) podczas procedury odliczania 3... 2... 1...
        if (state.camIntroBlend > 0.001) {
            const b = state.camIntroBlend;
            const smoothB = b * b * (3 - 2 * b);
            const sweepAngle = smoothB * Math.PI * 0.78;
            const sweepSide = Math.sin(sweepAngle) * 145;
            const sweepDist = -CAM_BACK_DIST * Math.cos(sweepAngle);
            const sweepHeight = 96 - smoothB * 34;

            const introPos = frameToWorld(shipFrame, player.laneX + sweepSide, sweepHeight, sweepDist);
            const introTgt = frameToWorld(shipFrame, player.laneX, hoverH + 4, 18 * (1 - smoothB));

            chasePos[0] = chasePos[0] * (1 - smoothB) + introPos[0] * smoothB;
            chasePos[1] = chasePos[1] * (1 - smoothB) + introPos[1] * smoothB;
            chasePos[2] = chasePos[2] * (1 - smoothB) + introPos[2] * smoothB;

            chaseTarget[0] = chaseTarget[0] * (1 - smoothB) + introTgt[0] * smoothB;
            chaseTarget[1] = chaseTarget[1] * (1 - smoothB) + introTgt[1] * smoothB;
            chaseTarget[2] = chaseTarget[2] * (1 - smoothB) + introTgt[2] * smoothB;
        }

        if (snap) {
            camera.x = chasePos[0];
            camera.y = chasePos[1];
            camera.z = chasePos[2];
            camera.targetX = chaseTarget[0];
            camera.targetY = chaseTarget[1];
            camera.targetZ = chaseTarget[2];
        } else {
            const k = Math.min(1, dt * 18);
            camera.x = chasePos[0];
            camera.y += (chasePos[1] - camera.y) * k;
            camera.z = chasePos[2];
            camera.targetX = chaseTarget[0];
            camera.targetY += (chaseTarget[1] - camera.targetY) * k;
            camera.targetZ = chaseTarget[2];
        }

        // Delikatny przechył horyzontu wynikający wyłącznie z krzywizny zakrętu (zero kiwania obiektami przy A/D!)
        const s1 = getRoadX(shipAbsZ + 90) - getRoadX(shipAbsZ);
        const s0 = getRoadX(shipAbsZ) - getRoadX(shipAbsZ - 90);
        const roadCurve = (s1 - s0) / 90;
        const targetCamRoll = clamp(-roadCurve * 0.085, -0.11, 0.11) * (1 - state.camIntroBlend);
        camera.roll += (targetCamRoll - camera.roll) * Math.min(1, dt * 7);
    }

    function addCredits(amount) {
        const collectorMult = 1 + upgrades.collector * 0.25;
        const gain = Math.max(1, Math.round(amount * collectorMult));
        state.credits += gain;
        state.totalCreditsEarned += gain;
        return gain;
    }

    function resetUpgradesAndCredits() {
        upgrades.plasma = 0;
        upgrades.engine = 0;
        upgrades.armor = 0;
        upgrades.magnet = 0;
        upgrades.spread = 0;
        upgrades.pierce = 0;
        upgrades.collector = 0;
        state.credits = 0;
        state.totalCreditsEarned = 0;
        state.empCharges = 0;
        state.policeOverheat = 0;
        state.phaseShiftTimer = 0;
        state.shopOpenTimer = 0;
        state.pendingWarp = null;
    }

    function updateShieldsUI() {
        const maxSh = getEffectiveMaxShields();
        let html = '';
        for (let i = 0; i < maxSh; i++) {
            const isActive = i < state.shields;
            const isLow = state.shields === 1 && isActive && !state.overShield;
            html += `<div class="shield-seg${isActive ? ' active' : ''}${isLow ? ' low' : ''}"></div>`;
        }
        if (state.overShield) {
            html += '<div class="shield-seg active overshield" title="Nad-Tarcza aktywna"></div>';
        }
        ui.shields.innerHTML = html;
    }

    function updateZoneBadge() {
        const cycSuffix = state.cycle > 1 ? ` • CYKL ${state.cycle}` : '';
        ui.zone.textContent = ZONES[state.zoneIndex].name + cycSuffix;
    }

    function regenerateOneShield(bannerMsg) {
        const maxSh = getEffectiveMaxShields();
        if (state.shields >= maxSh) return;
        state.shields++;
        updateShieldsUI();
        audio.playShieldRegen();
        state.flashAlpha = 0.25;
        state.flashColor = '#00ffaa';
        addFloatingText(player.laneX, 62, player.z + 18, bannerMsg || '+1 OSŁONA!', '#00ffaa');
    }

    function selectShip(idx, playSfx) {
        const count = SHIPS.length;
        hangar.selectedShip = ((idx % count) + count) % count;
        const ship = getCurrentShip();

        ui.shipTabs.forEach((tab, i) => {
            tab.classList.toggle('active', i === hangar.selectedShip);
        });
        ui.hangarShipTitle.textContent = ship.title;
        ui.hangarShipPerk.textContent = ship.perk;

        ui.stValSpeed.textContent = ship.stats.speedText;
        ui.stBarSpeed.style.width = `${ship.stats.speedPct}%`;
        ui.stValAgility.textContent = ship.stats.agilityText;
        ui.stBarAgility.style.width = `${ship.stats.agilityPct}%`;
        ui.stValPlasma.textContent = ship.stats.plasmaText;
        ui.stBarPlasma.style.width = `${ship.stats.plasmaPct}%`;
        ui.stValArmor.textContent = ship.stats.armorText;
        ui.stBarArmor.style.width = `${ship.stats.armorPct}%`;

        state.shields = ship.maxShields;
        updateShieldsUI();

        if (playSfx) {
            audio.init();
            audio.playShipSelect(hangar.selectedShip);
        }
    }
    selectShip(0, false);

    function triggerCountdownStage(stage) {
        ui.countdownOverlay.classList.remove('hidden');
        // Restart animacji CSS pop-in
        ui.cdMain.style.animation = 'none';
        void ui.cdMain.offsetWidth;
        ui.cdMain.style.animation = '';

        if (stage >= 1) {
            ui.cdSub.textContent = 'PROCEDURA STARTOWA • SPRAWDŹ STERY';
            ui.cdMain.textContent = String(stage);
            ui.cdMain.style.color = '#ffffff';
            audio.playCountdown(false);
        } else {
            ui.cdSub.textContent = 'SEKTOR 1 • POLUJ NA ZŁOTE DRONY SKARBCOWE!';
            ui.cdMain.textContent = 'OGIEŃ!';
            ui.cdMain.style.color = '#00ff88';
            state.flashAlpha = 0.24;
            state.flashColor = '#00ff88';
            audio.playCountdown(true);
        }
    }

    function startGame() {
        audio.init();
        const ship = getCurrentShip();

        audio.setPaused(false);
        document.body.classList.remove('in-hangar');
        ui.startScreen.classList.add('hidden');
        ui.shopScreen.classList.add('hidden');
        ui.pauseScreen.classList.add('hidden');
        ui.gameOverScreen.classList.add('hidden');
        resetUpgradesAndCredits();

        entities.length = 0;
        particles3D.length = 0;
        debris3D.length = 0;
        floatingTexts.length = 0;
        projectiles3D.length = 0;
        shockwaves3D.length = 0;
        lightnings3D.length = 0;
        transientLights3D.length = 0;
        leftWingTrail.length = 0;
        rightWingTrail.length = 0;
        extraWingTrailA.length = 0;
        extraWingTrailB.length = 0;

        state.mode = 'PLAYING';
        state.worldZ = 0;
        state.distance = 0;
        state.score = 0;
        state.baseSpeed = getCruisingSpeed();
        state.speed = 260;
        state.combo = 1;
        state.maxCombo = 1;
        state.comboTimer = 0;
        state.comboShieldAwarded = false;
        state.shields = getEffectiveMaxShields();
        state.invulnTimer = 0;
        state.turboCharge = 40;
        state.turboActive = false;
        state.turboTimer = 0;
        state.plasmaCharge = 100;
        state.fireCooldown = 0;
        state.muzzleFlash = 0;
        state.zoneIndex = 0;
        state.cycle = 1;
        state.rawZoneCount = 0;
        state.zoneStartDistance = 0;
        state.nextZoneDistance = ZONES[0].length;
        state.kickPulse = 0;
        state.snarePulse = 0;
        state.metroBlend = 0;
        state.coreBlend = 0;
        state.matrixBlend = 0;
        state.voidBlend = 0;
        state.archCounter = 0;
        state.lockedTarget = null;
        state.aimWarningArmor = false;
        state.tridentTimer = 0;
        state.magnetTimer = 0;
        state.overShield = false;
        state.powerupWaveCooldown = 9;
        state.mechanicWaveCooldown = 3;
        state.phaseShiftTimer = 0;
        state.empCharges = 0;
        state.policeOverheat = 0;
        state.inGravityField = false;
        state.skyLightningFlash = 0;
        state.lightningTimer = 7.5;
        state.activeTunnels.length = 0;
        state.inTunnel = false;
        state.boostPadTimer = 0;
        state.warpTransitionTimer = 0;
        state.bossesDefeated = 0;
        player.airborne = false;
        player.jumpY = 0;
        player.airRingsHit = 0;
        audio.setAirborne(false);
        audio.setTunnel(false);
        audio.resetUpgradeLayers();
        planSectorEvents();

        boss.active = false;
        boss.laserState = 'IDLE';
        boss.laserLanes.length = 0;
        ui.bossHud.classList.add('hidden');

        // 2.4s odliczania 3... 2... 1... OGIEŃ! + kinowy najazd kamery z Hangaru za rufę
        state.countdownTimer = 2.4;
        state.countdownStage = 3;
        state.goBannerTimer = 0;
        state.camIntroBlend = 1.0;
        state.spawnTimer = 2.15;

        snapActiveZone(0, 1);
        updateZoneBadge();
        updateShieldsUI();
        audio.setTurbo(false);

        player.alive = true;
        player.laneX = 0;
        player.vx = 0;
        player.roll = 0;
        player.pitch = 0;
        player.yaw = 0;
        player.z = SHIP_REL_Z;

        // Powitalne mega-bramy świetlne na czystym odcinku rozbiegowym
        for (let g = 1; g <= 3; g++) {
            const archZ = Math.round((g * 680) / SEGMENT_LEN) * SEGMENT_LEN;
            entities.push({
                kind: 'ARCH',
                x: 0,
                y: 0,
                absZ: archZ,
                z: archZ,
                rot: 0
            });
        }

        syncShipAndTangentCamera(0.016, true);
        triggerCountdownStage(3);
        updateHUD();
        window.focus();
    }

    function returnToHangar() {
        state.mode = 'MENU';
        state.turboActive = false;
        state.tridentTimer = 0;
        state.magnetTimer = 0;
        state.overShield = false;
        state.metroBlend = 0;
        state.coreBlend = 0;
        state.matrixBlend = 0;
        state.voidBlend = 0;
        boss.active = false;
        boss.laserLanes.length = 0;
        ui.bossHud.classList.add('hidden');
        audio.setPaused(false);
        audio.setTurbo(false);
        audio.setAirborne(false);
        audio.setTunnel(false);
        audio.resetUpgradeLayers();
        state.activeTunnels.length = 0;
        state.inTunnel = false;
        state.boostPadTimer = 0;
        state.warpTransitionTimer = 0;
        state.phaseShiftTimer = 0;
        state.empCharges = 0;
        state.policeOverheat = 0;
        state.inGravityField = false;
        player.airborne = false;
        player.jumpY = 0;
        entities.length = 0;
        particles3D.length = 0;
        debris3D.length = 0;
        floatingTexts.length = 0;
        projectiles3D.length = 0;
        shockwaves3D.length = 0;
        lightnings3D.length = 0;
        transientLights3D.length = 0;
        leftWingTrail.length = 0;
        rightWingTrail.length = 0;
        extraWingTrailA.length = 0;
        extraWingTrailB.length = 0;

        state.zoneIndex = 0;
        state.cycle = 1;
        snapActiveZone(0, 1);
        document.body.classList.add('in-hangar');
        resetUpgradesAndCredits();
        ui.shopScreen.classList.add('hidden');
        ui.pauseScreen.classList.add('hidden');
        ui.gameOverScreen.classList.add('hidden');
        ui.countdownOverlay.classList.add('hidden');
        ui.startScreen.classList.remove('hidden');
        selectShip(hangar.selectedShip, false);
    }

    function pauseGame() {
        if (state.mode !== 'PLAYING') return;
        state.mode = 'PAUSED';
        input.left = false;
        input.right = false;
        input.fire = false;
        input.pointerActive = false;
        audio.setPaused(true);
        ui.pauseScore.textContent = Math.floor(state.score).toLocaleString('pl-PL');
        ui.pauseDist.textContent = `${Math.floor(state.distance)} m`;
        ui.pauseScreen.classList.remove('hidden');
    }

    function resumeGame() {
        if (state.mode !== 'PAUSED') return;
        state.mode = 'PLAYING';
        ui.pauseScreen.classList.add('hidden');
        audio.setPaused(false);
        window.focus();
    }

    function togglePause() {
        if (state.mode === 'PLAYING') pauseGame();
        else if (state.mode === 'PAUSED') resumeGame();
    }

    function tryActivateTurbo() {
        if (state.mode !== 'PLAYING' || !player.alive) return;
        if (state.turboActive || state.turboCharge < 100) return;

        state.turboActive = true;
        state.turboTimer = getEffectiveTurboDuration();
        state.flashAlpha = 0.36;
        state.flashColor = '#00f3ff';
        camera.shake = 10;
        audio.setTurbo(true);
        audio.playTurbo();
        spawnShockwave3D(player.laneX, player.z, [0, 243, 255], 235, 0.48, 18);
        spawnTransientLight3D(player.laneX, 26, player.z, [0, 243, 255], 460, 1.4, 0.45);
        addFloatingText(player.laneX, 54, player.z + 24, 'HIPERNAPĘD TURBO!', '#ffcc00');
    }

    function tryActivateEmp() {
        if (state.mode !== 'PLAYING' || !player.alive) return;
        if (state.empCharges <= 0) return;

        state.empCharges--;
        state.invulnTimer = Math.max(state.invulnTimer, 1.35);
        state.flashAlpha = 0.44;
        state.flashColor = '#00f3ff';
        camera.shake = 18;
        audio.playEmpBlast();
        spawnShockwave3D(player.laneX, player.z, [0, 243, 255], 540, 0.65, 34);
        spawnTransientLight3D(player.laneX, 40, player.z + 80, [0, 243, 255], 760, 2.0, 0.6);

        let cleared = 0;
        let empCreds = 0;
        const turboMult = state.turboActive ? 2 : 1;

        for (let i = entities.length - 1; i >= 0; i--) {
            const e = entities[i];
            if (!e) continue;
            if (e.kind === 'OBSTACLE' || e.kind === 'LASER_BARRIER' || e.kind === 'POLICE_SCANNER' ||
                e.kind === 'MAGMA_GEYSER' || e.kind === 'ASTRAL_METEOR') {
                if (e.z >= player.z - 40 && e.z <= player.z + 2050) {
                    spawnDebris3D(e.x, 54, e.z, 12, [0, 225, 255], [255, 255, 255], 1.2);
                    entities.splice(i, 1);
                    cleared++;
                    state.score += 160 * state.combo * turboMult;
                    empCreds += addCredits(8);
                }
            }
        }

        if (boss.active) {
            if (bossHasWingGenerators(boss.tier) && (boss.leftWingHp > 0 || boss.rightWingHp > 0)) {
                const wOff = getBossWingOffset(boss.tier);
                if (boss.leftWingHp > 0) {
                    boss.leftWingHp = Math.max(0, boss.leftWingHp - 10);
                    boss.leftFlash = 1.0;
                    if (boss.leftWingHp === 0) {
                        spawnDebris3D(boss.x - wOff, boss.y, boss.relZ, 18, [255, 70, 30], [0, 255, 136], 1.35);
                        empCreds += addCredits((boss.tier === 6 ? 110 : 80) * state.cycle);
                    }
                }
                if (boss.rightWingHp > 0) {
                    boss.rightWingHp = Math.max(0, boss.rightWingHp - 10);
                    boss.rightFlash = 1.0;
                    if (boss.rightWingHp === 0) {
                        spawnDebris3D(boss.x + wOff, boss.y, boss.relZ, 18, [255, 70, 30], [0, 255, 136], 1.35);
                        empCreds += addCredits((boss.tier === 6 ? 110 : 80) * state.cycle);
                    }
                }
                syncBossHUD();
                if (boss.leftWingHp === 0 && boss.rightWingHp === 0 && boss.hp === boss.maxHp) {
                    showZoneBanner('TARCZA PRZEŁAMANA IMPULSEM EMP!', 'RDZEŃ ODSŁONIĘTY • PEŁNY OGIEŃ!');
                }
            } else {
                boss.hp = Math.max(0, boss.hp - 12);
                boss.hitFlash = 1.0;
                state.score += 950 * state.combo;
                syncBossHUD();
                if (boss.hp <= 0) {
                    defeatSectorBoss();
                }
            }
        }

        addFloatingText(
            player.laneX,
            66,
            player.z + 28,
            cleared > 0 ? `💣 IMPULS EMP! (${cleared} CELÓW) +${empCreds} ₵` : '💣 IMPULS EMP WYZWOLONY!',
            '#00f3ff'
        );
        updateHUD();
    }

    function tryFirePlasma() {
        if (state.mode !== 'PLAYING' || !player.alive) return;
        if (state.fireCooldown > 0) return;

        const ship = getCurrentShip();
        const effCost = getEffectivePlasmaCost();
        const freeFire = state.turboActive || state.tridentTimer > 0;
        if (!freeFire && state.plasmaCharge < effCost) return;

        if (!freeFire) {
            state.plasmaCharge = Math.max(0, state.plasmaCharge - effCost);
        }

        const cdMult = state.turboActive ? 0.65 : (state.tridentTimer > 0 ? 0.72 : 1.0);
        state.fireCooldown = getEffectivePlasmaCooldown() * cdMult;
        state.muzzleFlash = 0.085;

        const shipAbsZ = state.worldZ + player.z;
        const boltSpeed = state.speed + 2350 + upgrades.plasma * 140;
        const bRgb = ship.boltRgb || null;
        const effScale = getEffectiveBoltScale();
        const perBoltDmg = getEffectiveBoltDmg();

        const basePierce = upgrades.pierce >= 3 ? 2 : (upgrades.pierce >= 1 ? 1 : 0);

        if (state.tridentTimer > 0) {
            // Fioletowy Power-Up TRÓJZĄB (0 kosztu energii): 3, 5 lub 7 wiązek z Rozszczepiaczem!
            const prongs = upgrades.spread >= 3
                ? [
                    { ox: 0, vx: 0 },
                    { ox: -14, vx: -155 },
                    { ox: 14, vx: 155 },
                    { ox: -22, vx: -310 },
                    { ox: 22, vx: 310 },
                    { ox: -30, vx: -465 },
                    { ox: 30, vx: 465 }
                ]
                : (upgrades.spread >= 1
                    ? [
                        { ox: 0, vx: 0 },
                        { ox: -16, vx: -205 },
                        { ox: 16, vx: 205 },
                        { ox: -26, vx: -410 },
                        { ox: 26, vx: 410 }
                    ]
                    : [
                        { ox: 0, vx: 0 },
                        { ox: -18, vx: -255 },
                        { ox: 18, vx: 255 }
                    ]);
            for (let p = 0; p < prongs.length; p++) {
                projectiles3D.push({
                    laneX: player.laneX + prongs[p].ox,
                    vx: prongs[p].vx,
                    heightY: 22 + player.jumpY,
                    absZ: shipAbsZ + 30,
                    prevAbsZ: shipAbsZ,
                    speed: boltSpeed,
                    scale: effScale * 1.08,
                    dmg: Math.max(1, perBoltDmg),
                    pierceLeft: basePierce,
                    boltRgb: bRgb,
                    isOverclock: state.turboActive,
                    isTrident: true,
                    life: 1.45
                });
            }
        } else {
            const hoverH = 17 + player.jumpY + Math.sin(player.hoverPhase) * 2.2 + (state.turboActive ? 3.5 : 0);
            const cr = Math.cos(player.roll), sr = Math.sin(player.roll);

            for (let m = 0; m < ship.muzzles.length; m++) {
                const muz = ship.muzzles[m];
                const isVec = Array.isArray(muz);
                const ox = isVec ? muz[0] : muz;
                const oy = isVec ? muz[1] : 3;
                const oz = isVec ? muz[2] : 28;

                const mx = player.laneX + ox * cr - oy * sr;
                const my = clamp(hoverH + ox * sr + oy * cr, 8, 195);

                projectiles3D.push({
                    laneX: mx,
                    vx: 0,
                    heightY: my,
                    absZ: shipAbsZ + oz,
                    prevAbsZ: shipAbsZ,
                    speed: boltSpeed,
                    scale: effScale,
                    dmg: perBoltDmg,
                    pierceLeft: basePierce,
                    boltRgb: bRgb,
                    isOverclock: state.turboActive,
                    isTrident: false,
                    life: 1.45
                });
            }

            // Poz. 3 Kondensatorów Plazmy (MAX): Hyper-Lufa dziobowa!
            if (upgrades.plasma >= 3 && ship.muzzles.length <= 2) {
                projectiles3D.push({
                    laneX: player.laneX,
                    vx: 0,
                    heightY: clamp(hoverH + 4, 10, 195),
                    absZ: shipAbsZ + 38,
                    prevAbsZ: shipAbsZ,
                    speed: boltSpeed + 180,
                    scale: effScale * 0.95,
                    dmg: perBoltDmg * 0.55,
                    pierceLeft: basePierce,
                    boltRgb: [0, 243, 255],
                    isOverclock: state.turboActive,
                    isTrident: false,
                    life: 1.45
                });
            }

            // Rozszczepiacz Wiązki (Poz. 1 = Działka Skośne, Poz. 2 = Stały Trójząb, Poz. 3 = 4-wiązkowy wachlarz!)
            if (upgrades.spread >= 1) {
                const isFullTrident = upgrades.spread >= 2;
                const sideVx = isFullTrident ? 250 : 200;
                const sideDmg = isFullTrident ? Math.max(0.95, perBoltDmg) : (perBoltDmg * 0.72);
                const sideScale = isFullTrident ? (effScale * 1.04) : (effScale * 0.88);
                for (const sDir of [-1, 1]) {
                    projectiles3D.push({
                        laneX: player.laneX + sDir * 18,
                        vx: sDir * sideVx,
                        heightY: clamp(hoverH + 2, 10, 195),
                        absZ: shipAbsZ + 28,
                        prevAbsZ: shipAbsZ,
                        speed: boltSpeed,
                        scale: sideScale,
                        dmg: sideDmg,
                        pierceLeft: basePierce,
                        boltRgb: bRgb,
                        isOverclock: state.turboActive,
                        isTrident: isFullTrident,
                        life: 1.45
                    });
                    if (upgrades.spread >= 3) {
                        projectiles3D.push({
                            laneX: player.laneX + sDir * 26,
                            vx: sDir * 410,
                            heightY: clamp(hoverH + 2, 10, 195),
                            absZ: shipAbsZ + 24,
                            prevAbsZ: shipAbsZ,
                            speed: boltSpeed,
                            scale: sideScale * 0.94,
                            dmg: sideDmg * 0.85,
                            pierceLeft: basePierce,
                            boltRgb: [0, 243, 255],
                            isOverclock: state.turboActive,
                            isTrident: true,
                            life: 1.45
                        });
                    }
                }
            }
        }

        camera.shake = Math.max(camera.shake, 1.6);
        audio.playLaser();
    }

    function spawnDebris3D(lx, ly, rz, count, baseRgb, edgeRgb, scale) {
        const sc = scale || 1;
        const bCopy = [baseRgb[0], baseRgb[1], baseRgb[2]];
        const eCopy = [edgeRgb[0], edgeRgb[1], edgeRgb[2]];
        // Zredukowana liczba odłamków (maks. 5-7 wyraźnych fasetowanych brył na eksplozję dla idealnej płynności)
        const capped = Math.min(7, Math.max(2, Math.ceil(count * 0.28)));

        for (let i = 0; i < capped; i++) {
            if (debris3D.length >= MAX_DEBRIS) debris3D.shift();
            const angle = (i / capped) * Math.PI * 2 + Math.random() * 0.5;
            const spread = (95 + Math.random() * 240) * sc;
            const up = (115 + Math.random() * 230) * sc;
            const sz = (12 + Math.random() * 16) * sc;
            const a1 = Math.random() * 2.0;
            const a2 = a1 + 2.1 + (Math.random() - 0.5) * 0.4;
            const a3 = a2 + 2.1 + (Math.random() - 0.5) * 0.4;

            debris3D.push({
                lx: lx + (Math.random() - 0.5) * 16,
                ly: Math.max(6, ly + (Math.random() - 0.5) * 16),
                z: rz + (Math.random() - 0.5) * 16,
                vx: Math.cos(angle) * spread,
                vy: up,
                vz: Math.sin(angle) * spread - state.speed * 0.16,
                rx: Math.random() * Math.PI * 2,
                ry: Math.random() * Math.PI * 2,
                rz: Math.random() * Math.PI * 2,
                vrx: (Math.random() - 0.5) * 12,
                vry: (Math.random() - 0.5) * 12,
                vrz: (Math.random() - 0.5) * 12,
                pts: [
                    [Math.cos(a1) * sz, Math.sin(a1) * sz, (Math.random() - 0.5) * sz * 0.45],
                    [Math.cos(a2) * sz, Math.sin(a2) * sz, (Math.random() - 0.5) * sz * 0.45],
                    [Math.cos(a3) * sz, Math.sin(a3) * sz, (Math.random() - 0.5) * sz * 0.45]
                ],
                baseRgb: bCopy,
                edgeRgb: eCopy,
                life: 0.72 + Math.random() * 0.4
            });
        }
    }

    // Obsługa klawiatury, myszy/dotyku oraz przycisków Hangaru 3D i HUD
    window.addEventListener('keydown', (e) => {
        if (state.mode === 'MENU') {
            if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
                e.preventDefault();
                selectShip(hangar.selectedShip - 1, true);
            } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
                e.preventDefault();
                selectShip(hangar.selectedShip + 1, true);
            } else if (e.code === 'Enter' || e.code === 'Space') {
                e.preventDefault();
                startGame();
            }
            return;
        }

        if (state.mode === 'GAMEOVER') {
            if (e.code === 'Enter' || e.code === 'Space') {
                e.preventDefault();
                startGame();
            }
            return;
        }

        if (state.mode === 'SHOP') {
            if (e.code === 'Digit1' || e.code === 'Numpad1') { e.preventDefault(); buyShopItem('plasma'); }
            else if (e.code === 'Digit2' || e.code === 'Numpad2') { e.preventDefault(); buyShopItem('engine'); }
            else if (e.code === 'Digit3' || e.code === 'Numpad3') { e.preventDefault(); buyShopItem('armor'); }
            else if (e.code === 'Digit4' || e.code === 'Numpad4') { e.preventDefault(); buyShopItem('magnet'); }
            else if (e.code === 'Digit5' || e.code === 'Numpad5') { e.preventDefault(); buyShopItem('spread'); }
            else if (e.code === 'Digit6' || e.code === 'Numpad6') { e.preventDefault(); buyShopItem('pierce'); }
            else if (e.code === 'Digit7' || e.code === 'Numpad7') { e.preventDefault(); buyShopItem('collector'); }
            else if (e.code === 'Digit8' || e.code === 'Numpad8') { e.preventDefault(); buyShopItem('repair'); }
            else if (e.code === 'Digit9' || e.code === 'Numpad9') { e.preventDefault(); buyShopItem('emp'); }
            else if (e.code === 'Digit0' || e.code === 'Numpad0') { e.preventDefault(); buyShopItem('score_transfer'); }
            else if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); closeShopAndLaunch(); }
            return;
        }

        if (e.code === 'Escape' || e.code === 'KeyP') {
            e.preventDefault();
            togglePause();
            return;
        }

        if (state.mode === 'PAUSED') {
            return;
        }

        if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
            input.left = true;
            input.pointerActive = false;
        } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
            input.right = true;
            input.pointerActive = false;
        } else if (e.code === 'KeyW' || e.code === 'ArrowUp' || e.code === 'KeyF') {
            e.preventDefault();
            input.fire = true;
            tryFirePlasma();
        } else if (e.code === 'KeyQ') {
            e.preventDefault();
            tryActivateEmp();
        } else if (e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
            e.preventDefault();
            tryActivateTurbo();
        }
    });

    window.addEventListener('keyup', (e) => {
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') input.left = false;
        if (e.code === 'ArrowRight' || e.code === 'KeyD') input.right = false;
        if (e.code === 'KeyW' || e.code === 'ArrowUp' || e.code === 'KeyF') input.fire = false;
    });

    function updatePointerLane(clientX) {
        const norm = (clientX / Math.max(1, W)) * 2 - 1;
        const limitX = ROAD_HALF_WIDTH - 62;
        input.pointerTargetX = clamp(norm * (limitX * 1.18), -limitX, limitX);
    }

    window.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button') || e.target.closest('.hangar-console') || e.target.closest('.modal-card') || e.target.closest('.turbo-container') || e.target.closest('.plasma-container')) {
            return;
        }
        if (state.mode === 'MENU') {
            hangar.dragging = true;
            hangar.lastPointerX = e.clientX;
            hangar.idleSpinTimer = 1.8;
        } else if (state.mode === 'PLAYING') {
            input.pointerActive = true;
            updatePointerLane(e.clientX);
        }
    });

    window.addEventListener('pointermove', (e) => {
        if (state.mode === 'MENU' && hangar.dragging) {
            const dx = e.clientX - hangar.lastPointerX;
            hangar.lastPointerX = e.clientX;
            hangar.turntableAngle += dx * 0.011;
            hangar.idleSpinTimer = 1.8;
        } else if (state.mode === 'PLAYING' && input.pointerActive) {
            updatePointerLane(e.clientX);
        }
    });

    window.addEventListener('pointerup', () => {
        hangar.dragging = false;
        input.pointerActive = false;
        input.fire = false;
    });

    ui.prevShipBtn.addEventListener('click', () => selectShip(hangar.selectedShip - 1, true));
    ui.nextShipBtn.addEventListener('click', () => selectShip(hangar.selectedShip + 1, true));
    ui.shipTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const idx = parseInt(tab.getAttribute('data-ship') || '0', 10);
            selectShip(idx, true);
        });
    });

    ui.startBtn.addEventListener('click', startGame);
    ui.restartBtn.addEventListener('click', startGame);
    ui.hangarBtn.addEventListener('click', returnToHangar);
    ui.pauseBtn.addEventListener('click', togglePause);
    ui.resumeBtn.addEventListener('click', resumeGame);
    ui.pauseRestartBtn.addEventListener('click', startGame);
    ui.pauseHangarBtn.addEventListener('click', returnToHangar);

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            if (state.mode === 'PLAYING') pauseGame();
            else if (state.mode === 'SHOP') audio.setPaused(true);
        } else if (state.mode === 'SHOP') {
            audio.setPaused(false);
        }
    });

    function handleToggleMute() {
        audio.init();
        const isMuted = audio.toggleMute();
        ui.muteBtn.textContent = isMuted ? '🔇 WYCISZONO' : '🔊 DŹWIĘK';
        ui.shopMuteBtn.textContent = isMuted ? '🔇' : '🔊';
    }

    ui.muteBtn.addEventListener('click', handleToggleMute);
    ui.shopMuteBtn.addEventListener('click', handleToggleMute);

    ui.shopGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-buy-id]');
        if (!btn || btn.disabled) return;
        buyShopItem(btn.getAttribute('data-buy-id'));
    });
    ui.shopLaunchBtn.addEventListener('click', closeShopAndLaunch);
    ui.powerups.addEventListener('click', (e) => {
        if (e.target.closest('[data-action="emp"]')) {
            tryActivateEmp();
        }
    });

    ui.turboBox.addEventListener('click', () => {
        tryActivateTurbo();
    });

    ui.plasmaBox.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        input.fire = true;
        tryFirePlasma();
    });

    function spawnParticles3D(lx, ly, rz, count, color, scale) {
        const sc = scale || 1;
        // Cząsteczki zredukowane do absolutnego minimum (2-5 ostrych iskier zamiast dziesiątek kółek obciążających CPU)
        const capped = Math.min(5, Math.max(1, Math.ceil(count * 0.18)));
        for (let i = 0; i < capped; i++) {
            if (particles3D.length >= MAX_PARTICLES) particles3D.shift();
            const angle = Math.random() * Math.PI * 2;
            const spd = (80 + Math.random() * 230) * sc;
            const maxLife = 0.28 + Math.random() * 0.28;
            particles3D.push({
                lx: lx + (Math.random() - 0.5) * 12,
                ly: Math.max(4, ly + (Math.random() - 0.5) * 12),
                z: rz + (Math.random() - 0.5) * 12,
                vx: Math.cos(angle) * spd,
                vy: (60 + Math.random() * 190) * sc,
                vz: Math.sin(angle) * spd - state.speed * 0.1,
                size: (4.0 + Math.random() * 5.0) * sc,
                color: color || '#00f3ff',
                life: maxLife,
                maxLife
            });
        }
    }

    function addFloatingText(lx, ly, rz, text, color) {
        if (floatingTexts.length >= 3) floatingTexts.shift();
        floatingTexts.push({
            lx,
            ly,
            z: rz,
            text,
            color,
            life: 0.78
        });
    }

    /* ====================================================================
       7B. SYSTEM BOSSÓW SEKTOROWYCH I WIELKIEGO BOSSA OMEGA OVERLORD
       ==================================================================== */
    const BOSS_LANES = [-360, -180, 0, 180, 360];

    function bossHasWingGenerators(tier) {
        return tier === 4 || tier === 6;
    }
    function getBossWingOffset(tier) {
        return tier === 6 ? 155 : 145;
    }

    function spawnSectorBoss() {
        const tier = state.zoneIndex % ZONES.length; // 0 Police, 1 Outrun, 2 Cyber, 3 Solar, 4 Crimson, 5 Emerald, 6 Astral, 7 Quantum
        const cycleMult = 1 + (state.cycle - 1) * 0.45;
        const isOverlord = bossHasWingGenerators(tier);
        boss.active = true;
        boss.tier = tier;
        boss.x = 0;
        boss.targetX = 0;
        boss.y = tier === 6 ? 98 : (tier === 4 ? 92 : 78);
        boss.relZ = 1450;
        boss.targetRelZ = tier === 6 ? 535 : (tier === 4 ? 515 : 465);
        boss.roll = 0;
        boss.rot = 0;
        boss.hitFlash = 0;
        boss.leftFlash = 0;
        boss.rightFlash = 0;
        boss.moveTimer = 1.1;
        boss.mineTimer = 2.0;
        boss.laserState = 'IDLE';
        boss.laserTimer = 2.4;
        boss.laserLanes.length = 0;

        if (tier === 0) {
            boss.name = `🚨 INTERCEPTOR LOCKDOWN • ENFORCER-0${state.cycle > 1 ? ' [MK-' + state.cycle + ']' : ''}`;
            boss.maxHp = Math.round(24 * cycleMult);
            boss.hp = boss.maxHp;
            boss.leftWingMax = 0; boss.leftWingHp = 0;
            boss.rightWingMax = 0; boss.rightWingHp = 0;
        } else if (tier === 1) {
            boss.name = `⚠ STRAŻNIK SEKTORA 1 • HELIOS-I${state.cycle > 1 ? ' [MK-' + state.cycle + ']' : ''}`;
            boss.maxHp = Math.round(14 * cycleMult);
            boss.hp = boss.maxHp;
            boss.leftWingMax = 0; boss.leftWingHp = 0;
            boss.rightWingMax = 0; boss.rightWingHp = 0;
        } else if (tier === 2) {
            boss.name = `⚠ EGZEKUTOR METROPOLIS • AEGIS-II${state.cycle > 1 ? ' [MK-' + state.cycle + ']' : ''}`;
            boss.maxHp = Math.round(20 * cycleMult);
            boss.hp = boss.maxHp;
            boss.leftWingMax = 0; boss.leftWingHp = 0;
            boss.rightWingMax = 0; boss.rightWingHp = 0;
        } else if (tier === 3) {
            boss.name = `☀ SOLAR PROCESOR • FLARE-0${state.cycle > 1 ? ' [MK-' + state.cycle + ']' : ''}`;
            boss.maxHp = Math.round(16 * cycleMult);
            boss.hp = boss.maxHp;
            boss.leftWingMax = 0; boss.leftWingHp = 0;
            boss.rightWingMax = 0; boss.rightWingHp = 0;
        } else if (tier === 4) {
            boss.name = `⚠ PANCERNIK RDZENIA • OMEGA-III${state.cycle > 1 ? ' [MK-' + state.cycle + ']' : ''}`;
            boss.maxHp = Math.round(20 * cycleMult);
            boss.hp = boss.maxHp;
            boss.leftWingMax = Math.round(8 * cycleMult);
            boss.leftWingHp = boss.leftWingMax;
            boss.rightWingMax = Math.round(8 * cycleMult);
            boss.rightWingHp = boss.rightWingMax;
        } else if (tier === 5) {
            boss.name = `⚠ FANTOM MATRYCY • VIPER-IV${state.cycle > 1 ? ' [MK-' + state.cycle + ']' : ''}`;
            boss.maxHp = Math.round(28 * cycleMult);
            boss.hp = boss.maxHp;
            boss.leftWingMax = 0; boss.leftWingHp = 0;
            boss.rightWingMax = 0; boss.rightWingHp = 0;
        } else if (tier === 6) {
            boss.name = `☠ WŁADCA OSOBLIWOŚCI • CHRONOS PRIME${state.cycle > 1 ? ' [CYKL ' + state.cycle + ']' : ''}`;
            boss.maxHp = Math.round(32 * cycleMult);
            boss.hp = boss.maxHp;
            boss.leftWingMax = Math.round(12 * cycleMult);
            boss.leftWingHp = boss.leftWingMax;
            boss.rightWingMax = Math.round(12 * cycleMult);
            boss.rightWingHp = boss.rightWingMax;
        } else {
            boss.name = `◈ RDZEŃ KWANTOWY • GRID-0${state.cycle > 1 ? ' [MK-' + state.cycle + ']' : ''}`;
            boss.maxHp = Math.round(24 * cycleMult);
            boss.hp = boss.maxHp;
            boss.leftWingMax = 0; boss.leftWingHp = 0;
            boss.rightWingMax = 0; boss.rightWingHp = 0;
        }

        for (let i = entities.length - 1; i >= 0; i--) {
            const e = entities[i];
            if (isSectorHazardEntity(e.kind) && e.z > 340) {
                entities.splice(i, 1);
            }
        }

        ui.bossCard.classList.toggle('omega', isOverlord);
        ui.bossSubparts.classList.toggle('hidden', !isOverlord);
        ui.bossHud.classList.remove('hidden');
        syncBossHUD();

        state.flashAlpha = 0.28;
        state.flashColor = tier === 6 ? '#ffd54f' : (tier === 5 ? '#00ff99' : (tier === 4 ? '#ff6d00' : (tier === 3 ? '#ffd54f' : (tier === 0 ? '#b69cff' : '#ff1744'))));
        camera.shake = 10;
        audio.playBossAlarm();
        showZoneBanner(
            tier === 6 ? 'FINAŁ CYKLU • ZNISZCZ PYLONY I RDZEŃ OSOBLIWOŚCI!' : (isOverlord ? 'ALARM • ZNISZCZ GENERATORY SKRZYDEŁ!' : 'ALARM BOJOWY • ZBIJ PANCERZ PLAZMĄ!'),
            boss.name
        );
    }

    function syncBossHUD() {
        if (!boss.active) return;
        ui.bossName.textContent = boss.name;
        const totalMax = boss.maxHp + boss.leftWingMax + boss.rightWingMax;
        const totalCur = Math.max(0, boss.hp) + Math.max(0, boss.leftWingHp) + Math.max(0, boss.rightWingHp);
        const pct = Math.max(0, Math.ceil((totalCur / Math.max(1, totalMax)) * 100));
        ui.bossHpPct.textContent = `${pct}%`;
        ui.bossFill.style.width = `${pct}%`;

        if (bossHasWingGenerators(boss.tier)) {
            const lAlive = boss.leftWingHp > 0;
            const rAlive = boss.rightWingHp > 0;
            const partLbl = boss.tier === 6 ? 'PYLON' : 'GENERATOR';
            ui.bossWingL.textContent = lAlive ? `${partLbl} L: ${Math.ceil(boss.leftWingHp)}/${boss.leftWingMax}` : `${partLbl} L: ZNISZCZONY`;
            ui.bossWingR.textContent = rAlive ? `${partLbl} P: ${Math.ceil(boss.rightWingHp)}/${boss.rightWingMax}` : `${partLbl} P: ZNISZCZONY`;
            ui.bossWingL.classList.toggle('destroyed', !lAlive);
            ui.bossWingR.classList.toggle('destroyed', !rAlive);
        }
    }

    function spawnInterLevelWarpTunnel(fromZoneIdx, fromCycle, toZoneIdx, toCycle) {
        for (let i = entities.length - 1; i >= 0; i--) {
            const e = entities[i];
            if ((isSectorHazardEntity(e.kind) || e.kind === 'ARCH') && e.z > player.z + 20) {
                entities.splice(i, 1);
            }
        }

        const rgbFrom = shiftRgbForCycle(ZONES[fromZoneIdx % ZONES.length].gridRgb, fromCycle);
        const rgbTo   = shiftRgbForCycle(ZONES[toZoneIdx % ZONES.length].gridRgb, toCycle);

        const startAbsZ = state.worldZ + player.z + 280;
        const ribCount = 13;
        const ribStep = 225;
        const endAbsZ = startAbsZ + (ribCount - 1) * ribStep;

        state.activeTunnels.push({ startZ: startAbsZ - 60, endZ: endAbsZ + 80 });
        state.warpTransitionTimer = 3.5;
        state.spawnTimer = Math.max(state.spawnTimer, 1.1);

        for (let r = 0; r < ribCount; r++) {
            const t = r / (ribCount - 1);
            const rAbsZ = startAbsZ + r * ribStep;
            const mixRgb = [
                (rgbFrom[0] + (rgbTo[0] - rgbFrom[0]) * t) | 0,
                (rgbFrom[1] + (rgbTo[1] - rgbFrom[1]) * t) | 0,
                (rgbFrom[2] + (rgbTo[2] - rgbFrom[2]) * t) | 0
            ];
            entities.push({
                kind: 'WARP_GATE_RIB',
                x: 0,
                y: 0,
                absZ: rAbsZ,
                z: rAbsZ - state.worldZ,
                nextAbsZ: r < ribCount - 1 ? (rAbsZ + ribStep) : 0,
                rgb: mixRgb,
                rot: r * 0.28
            });
        }

        for (let c = 0; c < 8; c++) {
            const cAbsZ = startAbsZ + 180 + c * 290;
            entities.push({
                kind: 'COIN',
                x: Math.round(Math.sin(c * 0.8)) * 180,
                y: 38,
                absZ: cAbsZ,
                z: cAbsZ - state.worldZ,
                radius: 38,
                rot: c * 0.45
            });
        }

        audio.playWarpTransition();
    }

    /* ====================================================================
       7C. ZBROJOWNIA ORBITALNA (8 MODUŁÓW W STYLU WARBLADE • BEZ AUTO-FIRE)
       ==================================================================== */
    const SHOP_ITEMS = [
        {
            id: 'plasma',
            hotkey: '1',
            icon: '⚡',
            name: 'Kondensatory Plazmy',
            costs: [450, 900, 1600, 2600, 4000],
            maxTier: 5,
            musicLayer: 'counterpoint',
            musicLabel: '♫ +WARSTWA: KONTRAPUNKT',
            getDesc(tier) {
                if (tier >= 5) return 'MAKS (5/5): +90% mocy i szybkostrzelności + Hyper-Lufa dziobowa.';
                if (tier === 2) return 'Poz. 3 odblokuje dodatkową centralną Hyper-Lufę dziobową oraz +18% mocy!';
                return '+18% mocy i szybkostrzelności, -10% kosztu energii na poziom.';
            }
        },
        {
            id: 'engine',
            hotkey: '2',
            icon: '🚀',
            name: 'Dopalacz Jonowy',
            costs: [420, 860, 1500, 2450, 3800],
            maxTier: 5,
            musicLayer: 'shaker',
            musicLabel: '♪ +WARSTWA: SHAKER 16TH',
            getDesc(tier) {
                if (tier >= 5) return 'MAKS (5/5): +45% zwrotności oraz +4.5s dłuższego i mocniejszego TURBO.';
                return '+9% zwrotności, +0.9s dłuższego i +18% szybszego TURBO (stały przelot!).';
            }
        },
        {
            id: 'armor',
            hotkey: '3',
            icon: '🛡️',
            name: 'Generator Pancerza',
            costs: [520, 1050, 1850, 2900, 4400],
            maxTier: 5,
            musicLayer: 'shimmer',
            musicLabel: '✦ +WARSTWA: SHIMMER PAD',
            getDesc(tier) {
                if (tier >= 5) return 'MAKS (5/5): Kadłub wzmocniony o +5 stałych segmentów Osłon.';
                return 'Dodaje na stałe +1 maks. segment Osłon oraz ładuje Nad-Tarczę.';
            }
        },
        {
            id: 'magnet',
            hotkey: '4',
            icon: '🧲',
            name: 'Rdzeń Magnetyczny',
            costs: [380, 780, 1400, 2250, 3500],
            maxTier: 5,
            musicLayer: null,
            utilityLabel: '₵ PASYWNY MAGNES & MONETY',
            getDesc(tier) {
                if (tier >= 5) return 'MAKS (5/5): Szeroki magnes (700 m) oraz +100% wartości złotych monet.';
                return 'Stałe przyciąganie monet z sąsiednich pasów oraz +20% kredytów z monet.';
            }
        },
        {
            id: 'spread',
            hotkey: '5',
            icon: '🔱',
            name: 'Rozszczepiacz Wiązki',
            costs: [650, 1350, 2400],
            maxTier: 3,
            musicLayer: null,
            utilityLabel: '🔥 STAŁE POSZERZENIE OGNIA',
            getDesc(tier) {
                if (tier >= 3) return 'MAKS (3/3): Stały 4-wiązkowy wachlarz (Power-Up na trasie daje 7 wiązek!).';
                if (tier === 2) return 'Poz. 3 rozbudowuje Trójząb do stałego 4-wiązkowego wachlarza!';
                if (tier === 1) return 'Poz. 2 rozbudowuje skośne lufy do pełnego, stałego Trójzębu!';
                return 'Poz. 1 dokłada na stałe 2 skośne działka boczne pokrywające sąsiednie pasy.';
            }
        },
        {
            id: 'pierce',
            hotkey: '6',
            icon: '💥',
            name: 'Głowice Przebijające',
            costs: [580, 1200, 2200],
            maxTier: 3,
            musicLayer: null,
            utilityLabel: '🎯 PRZEBICIE & ŁAMACZ PANCERZA',
            getDesc(tier) {
                if (tier >= 3) return 'MAKS (3/3): Hyper-Przebicie (2 cele) + podwójne obrażenia pancerza!';
                if (tier === 2) return 'Poz. 3: wiązki przebijają 2 cele na wylot i kruszą pancerz 2x szybciej!';
                if (tier === 1) return 'Poz. 2 (Łamacz Pancerza): pozwala rozbijać ogniem szare pancerne monolity!';
                return 'Poz. 1: Wiązki plazmy przebijają zielone reaktory na wylot, rażąc cele za nimi.';
            }
        },
        {
            id: 'collector',
            hotkey: '7',
            icon: '💎',
            name: 'Kolektor Kredytów',
            costs: [460, 950, 1750],
            maxTier: 3,
            musicLayer: null,
            utilityLabel: '📈 MNOŻNIK EKONOMII & COMBO',
            getDesc(tier) {
                if (tier >= 3) return 'MAKS (3/3): +75% do wszystkich Kredytów Bojowych oraz +3.0s czasu Combo.';
                return '+25% do wszystkich zdobywanych Kredytów Bojowych (₵) oraz +1.0s okna Combo.';
            }
        },
        {
            id: 'repair',
            hotkey: '8',
            icon: '🔧',
            name: 'Pełny Serwis & Tarcza',
            cost: 280,
            tactical: true,
            utilityLabel: '🛠️ DOK NAPRAWCZY KADŁUBA',
            getDesc() {
                return 'Naprawia wszystkie uszkodzone segmenty Osłon do 100% i zakłada Nad-Tarczę.';
            }
        },
        {
            id: 'emp',
            hotkey: '9',
            icon: '💣',
            name: 'Bomba EMP [Q]',
            cost: 600,
            tactical: true,
            utilityLabel: '⚡ SUPER-NOVA (MAKS. 2 ŁADUNKI)',
            getDesc() {
                return 'Niszczy przeszkody przed statkiem i razi Bossa falą EMP. Odpal klawiszem [Q].';
            }
        },
        {
            id: 'score_transfer',
            hotkey: '0',
            icon: '🏆',
            name: 'Transfer na Wynik',
            cost: 500,
            tactical: true,
            utilityLabel: '⭐ KREDYTY → PUNKTY RANGI S',
            getDesc() {
                const ptsGain = (7500 * state.cycle).toLocaleString('pl-PL');
                return `Zamienia 500 ₵ na natychmiastową premię +${ptsGain} PKT do Tabeli Rekordów.`;
            }
        }
    ];

    function isMusicLayerUnlocked(layer) {
        if (layer === 'counterpoint') return upgrades.plasma >= 1;
        if (layer === 'shaker') return upgrades.engine >= 1;
        if (layer === 'shimmer') return upgrades.armor >= 1;
        return false;
    }

    function syncAudioUpgradeLayers() {
        audio.setUpgradeLayer('counterpoint', upgrades.plasma >= 1);
        audio.setUpgradeLayer('shaker', upgrades.engine >= 1);
        audio.setUpgradeLayer('shimmer', upgrades.armor >= 1);
    }

    function flashWalletDeny(msg) {
        audio.playRicochet();
        ui.shopStatusLine.textContent = msg;
        ui.shopWalletBox.classList.remove('wallet-deny');
        void ui.shopWalletBox.offsetWidth;
        ui.shopWalletBox.classList.add('wallet-deny');
        setTimeout(() => ui.shopWalletBox.classList.remove('wallet-deny'), 260);
    }

    function renderShopUI() {
        const ship = getCurrentShip();
        const maxSh = getEffectiveMaxShields();
        ui.shopCredits.textContent = `${state.credits.toLocaleString('pl-PL')} ₵`;

        const cycSuffix = state.cycle > 1 ? ` • CYKL ${state.cycle}` : '';
        ui.shopNextSector.textContent = `CEL (${state.zoneIndex + 1}/${ZONES.length}): ${ZONES[state.zoneIndex].name}${cycSuffix} • [${getSectorMechanicTag(state.zoneIndex)}]`;
        ui.shopShipSummary.textContent =
            `${ship.name} • Osłony: ${state.shields}/${maxSh}${state.overShield ? ' (+TARCZA)' : ''} • EMP: ${state.empCharges}/2 [Q] • Wynik: ${Math.floor(state.score).toLocaleString('pl-PL')} PKT`;

        syncAudioUpgradeLayers();

        let gridHtml = '';
        for (let i = 0; i < SHOP_ITEMS.length; i++) {
            const it = SHOP_ITEMS[i];
            let isMaxed = false;
            let price = 0;
            let pipsHtml = '';

            if (!it.tactical) {
                const curTier = upgrades[it.id] || 0;
                isMaxed = curTier >= it.maxTier;
                price = isMaxed ? 0 : it.costs[curTier];
                pipsHtml = '<div class="shop-pips">';
                for (let p = 0; p < it.maxTier; p++) {
                    pipsHtml += `<span class="shop-pip${p < curTier ? ' filled' : ''}"></span>`;
                }
                pipsHtml += '</div>';
            } else {
                price = it.cost;
                if (it.id === 'repair') {
                    isMaxed = state.shields >= maxSh && state.overShield;
                    pipsHtml = `<span class="shop-tactical-tag">${isMaxed ? 'PEŁNE' : 'SERWIS'}</span>`;
                } else if (it.id === 'emp') {
                    isMaxed = state.empCharges >= 2;
                    pipsHtml = `<span class="shop-tactical-tag">${state.empCharges}/2</span>`;
                } else {
                    pipsHtml = `<span class="shop-tactical-tag">RANKING</span>`;
                }
            }

            const canAfford = !isMaxed && state.credits >= price;
            let badgeHtml = '';
            if (it.musicLayer) {
                const unlocked = isMusicLayerUnlocked(it.musicLayer);
                badgeHtml = `<div class="shop-music-tag${unlocked ? ' music-unlocked' : ''}">${unlocked ? '✓ ŚCIEŻKA AUDIO AKTYWNA' : it.musicLabel}</div>`;
            } else if (it.utilityLabel) {
                badgeHtml = `<div class="shop-music-tag utility-tag">${it.utilityLabel}</div>`;
            }

            const curTierVal = it.tactical ? 0 : (upgrades[it.id] || 0);
            const btnText = isMaxed
                ? (it.id === 'emp' ? 'ZAPAS PEŁNY (2/2)' : (it.tactical ? 'OSŁONY PEŁNE ✓' : 'MAKS. POZIOM ✓'))
                : `KUP • ${price} ₵`;

            gridHtml +=
                `<div class="shop-item${canAfford ? ' can-afford' : ''}${isMaxed ? ' is-maxed' : ''}">` +
                    `<div>` +
                        `<div class="shop-item-top">` +
                            `<span class="shop-hotkey">[${it.hotkey}]</span>` +
                            pipsHtml +
                        `</div>` +
                        `<div class="shop-item-name">${it.icon} ${it.name}</div>` +
                        badgeHtml +
                        `<div class="shop-item-desc">${it.getDesc(curTierVal)}</div>` +
                    `</div>` +
                    `<button type="button" class="shop-buy-btn${isMaxed ? ' btn-maxed' : ''}" data-buy-id="${it.id}" ${(!canAfford || isMaxed) ? 'disabled' : ''}>${btnText}</button>` +
                `</div>`;
        }
        ui.shopGrid.innerHTML = gridHtml;
        updateHUD();
    }

    function buyShopItem(itemId) {
        if (state.mode !== 'SHOP') return;
        const it = SHOP_ITEMS.find(x => x.id === itemId);
        if (!it) return;

        const maxSh = getEffectiveMaxShields();
        if (!it.tactical) {
            const curTier = upgrades[it.id] || 0;
            if (curTier >= it.maxTier) {
                flashWalletDeny(`${it.name} osiągnął już maksymalny poziom rozbudowy!`);
                return;
            }
            const cost = it.costs[curTier];
            if (state.credits < cost) {
                flashWalletDeny(`Za mało kredytów na ${it.name} (potrzeba ${cost} ₵).`);
                return;
            }

            state.credits -= cost;
            upgrades[it.id] = curTier + 1;

            if (it.id === 'plasma') {
                state.plasmaCharge = 100;
                audio.playPowerup(0);
                ui.shopStatusLine.textContent = upgrades.plasma === 1
                    ? '⚡ Kondensatory Plazmy Poz. 1 zainstalowane • Słyszysz nowy ♫ Kontrapunkt Synth w tle!'
                    : (upgrades.plasma === 3
                        ? '⚡ Kondensatory Plazmy Poz. 3! Odblokowano centralną Hyper-Lufę dziobową!'
                        : `⚡ Kondensatory Plazmy rozbudowane do Poz. ${upgrades.plasma}/${it.maxTier}!`);
            } else if (it.id === 'engine') {
                state.turboCharge = Math.min(100, state.turboCharge + 45);
                audio.playPowerup(2);
                ui.shopStatusLine.textContent = upgrades.engine === 1
                    ? '🚀 Dopalacz Jonowy Poz. 1 (+zwrotność i mocniejsze TURBO na żądanie) • Wchodzi ♪ Shaker 16-tkowy!'
                    : `🚀 Dopalacz Jonowy Poz. ${upgrades.engine}/${it.maxTier}: jeszcze ostrzejsze stery i dłuższe TURBO!`;
            } else if (it.id === 'armor') {
                state.shields = Math.min(getEffectiveMaxShields(), state.shields + 1);
                state.overShield = true;
                updateShieldsUI();
                audio.playPowerup(1);
                ui.shopStatusLine.textContent = upgrades.armor === 1
                    ? '🛡️ Generator Pancerza Poz. 1 (+1 maks. Osłona + Nad-Tarcza) • W tle brzmi ✦ Shimmer Pad!'
                    : `🛡️ Generator Pancerza Poz. ${upgrades.armor}/${it.maxTier}: +1 maks. Osłona i świeża Nad-Tarcza!`;
            } else if (it.id === 'magnet') {
                audio.playCollect(10);
                ui.shopStatusLine.textContent = `🧲 Rdzeń Magnetyczny Poz. ${upgrades.magnet}/${it.maxTier}: szerszy magnes i +${upgrades.magnet * 20}% wartości monet!`;
            } else if (it.id === 'spread') {
                state.plasmaCharge = 100;
                audio.playPowerup(0);
                ui.shopStatusLine.textContent = upgrades.spread === 1
                    ? '🔱 Rozszczepiacz Wiązki Poz. 1: odblokowano 2 stałe skośne działka boczne!'
                    : (upgrades.spread === 2
                        ? '🔱 Rozszczepiacz Wiązki Poz. 2: każdy strzał to teraz pełny, stały Trójząb Plazmowy!'
                        : '🔱 Rozszczepiacz Wiązki MAKS: stały 4-wiązkowy wachlarz plazmy!');
            } else if (it.id === 'pierce') {
                audio.playPowerup(2);
                ui.shopStatusLine.textContent = upgrades.pierce === 1
                    ? '💥 Głowice Przebijające Poz. 1: wiązki przebijają zielone reaktory na wylot!'
                    : (upgrades.pierce === 2
                        ? '💥 ŁAMACZ PANCERZA AKTYWNY! Możesz rozbijać ogniem szare pancerne monolity!'
                        : '💥 HYPER-PRZEBICIE MAKS! Wiązki przebijają 2 cele i zadają podwójne obrażenia pancerzowi!');
            } else if (it.id === 'collector') {
                audio.playCollect(12);
                ui.shopStatusLine.textContent = `💎 Kolektor Kredytów Poz. ${upgrades.collector}/${it.maxTier}: +${upgrades.collector * 25}% więcej Kredytów Bojowych!`;
            }
        } else if (it.id === 'repair') {
            if (state.shields >= maxSh && state.overShield) {
                flashWalletDeny('Kadłub ma już pełne Osłony oraz aktywną Nad-Tarczę!');
                return;
            }
            if (state.credits < it.cost) {
                flashWalletDeny(`Za mało kredytów na Pełny Serwis (potrzeba ${it.cost} ₵).`);
                return;
            }
            state.credits -= it.cost;
            state.shields = maxSh;
            state.overShield = true;
            updateShieldsUI();
            audio.playShieldRegen();
            ui.shopStatusLine.textContent = '🔧 Kadłub w pełni naprawiony (100% Osłon) + aktywowano Nad-Tarczę!';
        } else if (it.id === 'emp') {
            if (state.empCharges >= 2) {
                flashWalletDeny('Wyrzutnia mieści maksymalnie 2 ładunki Bomby EMP!');
                return;
            }
            if (state.credits < it.cost) {
                flashWalletDeny(`Za mało kredytów na Bombę EMP (potrzeba ${it.cost} ₵).`);
                return;
            }
            state.credits -= it.cost;
            state.empCharges++;
            audio.playPowerup(1);
            ui.shopStatusLine.textContent = `💣 Załadowano Bombę EMP (${state.empCharges}/2)! Naciśnij [Q] podczas lotu, aby oczyścić tor.`;
        } else if (it.id === 'score_transfer') {
            if (state.credits < it.cost) {
                flashWalletDeny(`Potrzeba ${it.cost} ₵, aby wykonać Transfer na Wynik.`);
                return;
            }
            state.credits -= it.cost;
            const ptsBonus = 7500 * state.cycle;
            state.score += ptsBonus;
            audio.playVaultJackpot();
            ui.shopStatusLine.textContent = `🏆 Transfer zakończony: +${ptsBonus.toLocaleString('pl-PL')} PKT dodano do Twojego wyniku!`;
        }

        renderShopUI();
    }

    function openInterLevelShop() {
        if (state.mode !== 'PLAYING') return;
        state.mode = 'SHOP';

        if (state.turboActive) {
            const remPct = (state.turboTimer / Math.max(1, getEffectiveTurboDuration())) * 100;
            state.turboCharge = Math.max(state.turboCharge, remPct);
            state.turboActive = false;
            audio.setTurbo(false);
        }

        player.airborne = false;
        player.jumpY = 0;
        audio.setAirborne(false);
        state.activeTunnels.length = 0;
        state.inTunnel = false;
        audio.setTunnel(false);

        input.left = false;
        input.right = false;
        input.fire = false;
        input.pointerActive = false;

        entities.length = 0;
        projectiles3D.length = 0;

        ui.shopStatusLine.textContent = 'Wybierz ulepszenia systemów lub naciśnij klawisze [1]–[8] • Ulepszenia [1–3] rozbudowują również ścieżkę muzyczną!';
        renderShopUI();
        ui.shopScreen.classList.remove('hidden');
    }

    function closeShopAndLaunch() {
        if (state.mode !== 'SHOP') return;
        ui.shopScreen.classList.add('hidden');
        state.mode = 'PLAYING';

        state.mechanicWaveCooldown = 2;
        const pw = state.pendingWarp;
        state.pendingWarp = null;
        if (pw) {
            spawnInterLevelWarpTunnel(pw.fromZoneIdx, pw.fromCycle, pw.toZoneIdx, pw.toCycle);
            const mechHint = getSectorMechanicTag(state.zoneIndex);
            if (pw.completedCycle) {
                showZoneBanner(`CYKL ${state.cycle} • ${mechHint}`, `${ZONES[0].name} • CYKL ${state.cycle}`);
            } else {
                showZoneBanner(`NOWA MECHANIKA: ${mechHint}`, ZONES[state.zoneIndex].name);
            }
        }
        updateShieldsUI();
        updateHUD();
        window.focus();
    }

    function defeatSectorBoss() {
        const defeatedTier = boss.tier;
        const prevZoneIdx = state.zoneIndex;
        const prevCycle = state.cycle;
        const relZ = boss.relZ;
        const bx = boss.x;

        boss.active = false;
        boss.laserState = 'IDLE';
        boss.laserLanes.length = 0;
        ui.bossHud.classList.add('hidden');

        state.bossesDefeated++;
        const bonusTable = [6200, 5000, 7500, 5500, 10500, 13500, 18000, 6200];
        const bountyTable = [260, 220, 320, 240, 440, 580, 780, 260];
        const bonus = (bonusTable[defeatedTier] || 6000) * state.cycle;
        const bossBounty = addCredits((bountyTable[defeatedTier] || 350) * state.cycle);
        state.score += bonus;
        state.turboCharge = Math.min(100, state.turboCharge + 55);
        state.plasmaCharge = 100;
        state.invulnTimer = 2.5;

        for (let i = entities.length - 1; i >= 0; i--) {
            const e = entities[i];
            if (isSectorHazardEntity(e.kind) && e.z > player.z - 30) {
                entities.splice(i, 1);
            }
        }

        const isFinalCycleBoss = getZoneKind(defeatedTier) === 'ASTRAL_VOID';
        camera.shake = isFinalCycleBoss ? 24 : 16;
        state.flashAlpha = isFinalCycleBoss ? 0.48 : 0.32;
        state.flashColor = isFinalCycleBoss ? '#ffcc00' : '#00ff88';
        audio.playShatter(state.combo);
        audio.playSmash();

        spawnDebris3D(bx, 75, relZ, 22, [255, 180, 40], [255, 255, 220], 1.5);
        if (bossHasWingGenerators(defeatedTier)) {
            spawnDebris3D(bx - 135, 70, relZ, 14, [255, 50, 30], [255, 220, 120], 1.3);
            spawnDebris3D(bx + 135, 70, relZ, 14, [255, 50, 30], [255, 220, 120], 1.3);
        }
        spawnShockwave3D(bx, relZ, [255, 210, 60], 290, 0.5, 22);
        spawnTransientLight3D(bx, 80, relZ, [255, 200, 70], 560, 1.6, 0.5);
        addFloatingText(bx, 110, relZ, `BOSS ZNISZCZONY! +${bonus} PKT • +${bossBounty} ₵`, '#ffcc00');

        const maxSh = getEffectiveMaxShields();
        state.rawZoneCount++;
        const completedCycle = isFinalCycleBoss;
        if (completedCycle) {
            state.cycle++;
            state.zoneIndex = 0;
            state.shields = maxSh;
            updateShieldsUI();
            audio.playShieldRegen();
        } else {
            state.zoneIndex = state.rawZoneCount % ZONES.length;
            if (state.shields < maxSh) {
                regenerateOneShield('BOSS POKONANY: +1 OSŁONA!');
            }
        }

        state.zoneStartDistance = state.distance;
        state.nextZoneDistance = state.distance + ZONES[state.zoneIndex].length;
        planSectorEvents();
        updateZoneBadge();

        state.pendingWarp = {
            fromZoneIdx: prevZoneIdx,
            fromCycle: prevCycle,
            toZoneIdx: state.zoneIndex,
            toCycle: state.cycle,
            completedCycle
        };
        state.shopOpenTimer = 1.15;
        state.spawnTimer = 4.0;
        showZoneBanner(`STRAŻNIK ZNISZCZONY! +${bossBounty} ₵`, 'DOKOWANIE W ZBROJOWNI ORBITALNEJ...');
    }

    function updateBoss(dt) {
        if (!boss.active) return;

        const isOverlord = bossHasWingGenerators(boss.tier);
        boss.rot += dt * (isOverlord ? 1.85 : (boss.tier === 5 ? 3.2 : 2.5));
        if (boss.hitFlash > 0) boss.hitFlash = Math.max(0, boss.hitFlash - dt * 5.5);
        if (boss.leftFlash > 0) boss.leftFlash = Math.max(0, boss.leftFlash - dt * 5.5);
        if (boss.rightFlash > 0) boss.rightFlash = Math.max(0, boss.rightFlash - dt * 5.5);

        boss.relZ += (boss.targetRelZ - boss.relZ) * Math.min(1, dt * 2.4);

        boss.moveTimer -= dt;
        if (boss.moveTimer <= 0) {
            if (isOverlord && (boss.leftWingHp > 0 || boss.rightWingHp > 0)) {
                const centerLanes = [-180, 0, 180];
                boss.targetX = centerLanes[Math.floor(Math.random() * centerLanes.length)];
                boss.moveTimer = 1.85 + Math.random() * 0.85;
            } else {
                boss.targetX = BOSS_LANES[Math.floor(Math.random() * BOSS_LANES.length)];
                boss.moveTimer = (boss.tier === 5 ? 0.95 : (boss.tier === 1 ? 1.7 : 1.35)) + Math.random() * 0.7;
            }
        }

        const prevX = boss.x;
        const moveRate = boss.tier === 5 ? 5.4 : (boss.tier === 2 ? 4.2 : (isOverlord ? 2.85 : 3.4));
        boss.x += (boss.targetX - boss.x) * Math.min(1, dt * moveRate);
        const latVel = (boss.x - prevX) / Math.max(0.001, dt);
        const targetRoll = clamp(-latVel * 0.0011, -0.42, 0.42);
        boss.roll += (targetRoll - boss.roll) * Math.min(1, dt * 8);

        const curLvl = state.zoneIndex % ZONES.length;
        boss.mineTimer -= dt;
        if (boss.mineTimer <= 0) {
            const bossAbsZ = state.worldZ + boss.relZ - 35;
            const dropLane = Math.round(boss.x / 180) * 180;
            entities.push({
                kind: 'OBSTACLE',
                type: 'SPIKED',
                lvl: curLvl,
                destructible: true,
                armorHp: 1,
                hitFlash: 0,
                x: clamp(dropLane, -360, 360),
                baseX: clamp(dropLane, -360, 360),
                y: 0,
                absZ: bossAbsZ,
                z: boss.relZ - 35,
                radius: 48,
                height: 118,
                rot: Math.random() * Math.PI * 2,
                phase: 0,
                nearMissed: false
            });

            if (boss.tier >= 2 && Math.random() < (boss.tier >= 5 ? 0.58 : 0.44)) {
                const sideShift = Math.random() < 0.5 ? -180 : 180;
                const secondLane = clamp(dropLane + sideShift, -360, 360);
                if (secondLane !== dropLane) {
                    entities.push({
                        kind: 'OBSTACLE',
                        type: 'CRYSTAL_BARRIER',
                        lvl: curLvl,
                        destructible: true,
                        armorHp: 1,
                        hitFlash: 0,
                        x: secondLane,
                        baseX: secondLane,
                        y: 0,
                        absZ: bossAbsZ + 20,
                        z: boss.relZ - 15,
                        radius: 52,
                        height: 132,
                        rot: 0,
                        phase: 0,
                        nearMissed: false
                    });
                }
            }
            boss.mineTimer = (boss.tier >= 5 ? 1.55 : (isOverlord ? 1.7 : 2.1)) + Math.random() * 0.7;
        }

        boss.laserTimer -= dt;
        if (boss.laserState === 'IDLE') {
            if (boss.laserTimer <= 0) {
                boss.laserState = 'WARN';
                boss.laserTimer = boss.tier >= 5 ? 1.2 : 1.32;
                boss.laserLanes.length = 0;

                const playerNearestLane = clamp(Math.round(player.laneX / 180) * 180, -360, 360);
                boss.laserLanes.push(playerNearestLane);

                if (boss.tier >= 2) {
                    const candidates = BOSS_LANES.filter(l => l !== playerNearestLane);
                    const extra = candidates[Math.floor(Math.random() * candidates.length)];
                    boss.laserLanes.push(extra);
                }
                // Finałowy CHRONOS PRIME w Fazie 2 (po zbiciu obu pylonów) potrafi namierzyć 3 z 5 pasów (2 bezpieczne!)
                if ((boss.tier === 6 && boss.leftWingHp <= 0 && boss.rightWingHp <= 0) ||
                    (boss.tier === 4 && boss.leftWingHp <= 0 && boss.rightWingHp <= 0 && state.cycle >= 2)) {
                    const rem = BOSS_LANES.filter(l => !boss.laserLanes.includes(l));
                    boss.laserLanes.push(rem[Math.floor(Math.random() * rem.length)]);
                }
            }
        } else if (boss.laserState === 'WARN') {
            if (boss.laserTimer <= 0) {
                boss.laserState = 'FIRE';
                boss.laserTimer = 0.46;
                camera.shake = Math.max(camera.shake, 7);
                audio.playBossLaser();
            }
        } else if (boss.laserState === 'FIRE') {
            if (player.alive && !state.turboActive && state.invulnTimer <= 0) {
                for (let k = 0; k < boss.laserLanes.length; k++) {
                    if (Math.abs(player.laneX - boss.laserLanes[k]) < 56) {
                        handleObstacleHit({ x: player.laneX, z: player.z + 25 });
                        break;
                    }
                }
            }
            if (boss.laserTimer <= 0) {
                boss.laserState = 'IDLE';
                boss.laserLanes.length = 0;
                boss.laserTimer = (boss.tier >= 5 ? 1.95 : (isOverlord ? 2.15 : 2.7)) + Math.random() * 0.75;
            }
        }
    }

    function planSectorEvents() {
        state.sectorEvents.length = 0;
        state.nextEventIdx = 0;
        const lvl = state.zoneIndex % ZONES.length;
        const secLen = Math.max(1200, state.nextZoneDistance - state.zoneStartDistance);

        // Maksymalnie 3 rzadkie wydarzenia w Strefie 1 oraz 4 w dłuższych Strefach 2 i 3 (zero spamu!)
        const pool = ['BOOST_PAD', 'RAMP', 'TUNNEL'];
        for (let i = pool.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
        }
        const fractions = lvl === 0 ? [0.24, 0.52, 0.78] : [0.19, 0.41, 0.62, 0.81];
        if (fractions.length === 4) {
            pool.push(pool[2] === 'RAMP' ? 'BOOST_PAD' : 'RAMP');
        }

        for (let i = 0; i < fractions.length; i++) {
            state.sectorEvents.push({
                dist: state.zoneStartDistance + secLen * fractions[i],
                type: pool[i]
            });
        }
    }

    function spawnRareEventAtZ(evType, spawnRelZ) {
        const baseAbsZ = state.worldZ + spawnRelZ;
        const lvl = state.zoneIndex % ZONES.length;

        if (evType === 'RAMP') {
            // 1) SKOCZNIA 3D WYBIJAJĄCA MYŚLIWIEC NAD PRZESZKODAMI + 4 POWIETRZNE PIERŚCIENIE
            const rampLane = [-180, 0, 180][Math.floor(Math.random() * 3)];
            entities.push({
                kind: 'RAMP',
                x: rampLane,
                y: 0,
                absZ: baseAbsZ,
                z: spawnRelZ,
                radius: 72,
                triggered: false
            });

            const ringOffsetsZ = [165, 315, 465, 615];
            const ringHeightsY = [104, 136, 134, 98];
            for (let k = 0; k < 4; k++) {
                const rZ = baseAbsZ + ringOffsetsZ[k];
                entities.push({
                    kind: 'AIR_RING',
                    ringIdx: k,
                    x: rampLane,
                    y: ringHeightsY[k],
                    absZ: rZ,
                    z: rZ - state.worldZ,
                    radius: 56,
                    rot: k * 0.5
                });
            }

            // Przeszkody pod parabolą skoku (boczny pas pozostaje otwarty, jeśli gracz ominie skocznię)
            const groundLanes = [rampLane - 180, rampLane, rampLane + 180];
            for (let b = 0; b < groundLanes.length; b++) {
                const gl = groundLanes[b];
                if (Math.abs(gl) > 360) continue;
                const oZ = baseAbsZ + (b === 1 ? 310 : 455);
                const isDestr = (b !== 1);
                entities.push({
                    kind: 'OBSTACLE',
                    type: isDestr ? 'CRYSTAL_BARRIER' : 'MONOLITH',
                    lvl,
                    destructible: isDestr,
                    hitFlash: 0,
                    x: gl,
                    baseX: gl,
                    y: 0,
                    absZ: oZ,
                    z: oZ - state.worldZ,
                    radius: isDestr ? 54 : 48,
                    height: isDestr ? 136 : 182,
                    rot: 0,
                    phase: 0,
                    nearMissed: false
                });
            }
            return 960;
        }

        if (evType === 'TUNNEL') {
            // 2) KRÓTKA SEKCJA TUNELU ŚWIETLNEGO 3D Z REZONANSOWYM FILTREM AUDIO
            const ribCount = 7;
            const ribStep = 180;
            const tunnelEndZ = baseAbsZ + (ribCount - 1) * ribStep;
            state.activeTunnels.push({ startZ: baseAbsZ - 50, endZ: tunnelEndZ + 60 });

            for (let r = 0; r < ribCount; r++) {
                const rAbsZ = baseAbsZ + r * ribStep;
                entities.push({
                    kind: 'TUNNEL_RIB',
                    x: 0,
                    y: 0,
                    absZ: rAbsZ,
                    z: rAbsZ - state.worldZ,
                    nextAbsZ: r < ribCount - 1 ? (rAbsZ + ribStep) : 0
                });
            }

            const slalomSide = Math.random() < 0.5 ? 1 : -1;
            for (let c = 0; c < 5; c++) {
                const cAbsZ = baseAbsZ + 140 + c * 200;
                entities.push({
                    kind: 'COIN',
                    x: Math.round(Math.sin(c * 0.9) * slalomSide) * 180,
                    y: 36,
                    absZ: cAbsZ,
                    z: cAbsZ - state.worldZ,
                    radius: 36,
                    rot: c * 0.4
                });
            }
            for (const ozOff of [320, 760]) {
                const ox = (ozOff === 320 ? -360 : 360) * slalomSide;
                entities.push({
                    kind: 'OBSTACLE',
                    type: 'MONOLITH',
                    lvl,
                    destructible: false,
                    hitFlash: 0,
                    x: ox,
                    baseX: ox,
                    y: 0,
                    absZ: baseAbsZ + ozOff,
                    z: (baseAbsZ + ozOff) - state.worldZ,
                    radius: 48,
                    height: 180,
                    rot: 0,
                    phase: 0,
                    nearMissed: false
                });
            }
            return 1340;
        }

        // 3) PASY PRZYSPIESZENIA (BOOST PADS) WBUDOWANE W ASFALT
        const mainLane = [-180, 0, 180][Math.floor(Math.random() * 3)];
        const altLane = mainLane === 0 ? (Math.random() < 0.5 ? -360 : 360) : 0;
        for (const lx of [mainLane, altLane]) {
            entities.push({
                kind: 'BOOST_PAD',
                x: lx,
                y: 0,
                absZ: baseAbsZ,
                z: spawnRelZ,
                radius: 62,
                triggered: false
            });
        }
        for (let c = 1; c <= 4; c++) {
            const cZ = baseAbsZ + c * 85;
            entities.push({
                kind: 'COIN',
                x: mainLane,
                y: 36,
                absZ: cZ,
                z: cZ - state.worldZ,
                radius: 36,
                rot: c * 0.45
            });
        }
        return 600;
    }

    function triggerChainDetonation(originObs, turboMult, turboGainMult) {
        let chained = 0;
        let bonusCreds = 0;
        for (let j = entities.length - 1; j >= 0; j--) {
            const other = entities[j];
            if (other === originObs) continue;
            if (other.kind !== 'OBSTACLE' && other.kind !== 'MAGMA_GEYSER') continue;
            if (Math.abs(other.absZ - originObs.absZ) <= 320 && Math.abs(other.x - originObs.x) <= 440) {
                const oRelZ = other.absZ - state.worldZ;
                spawnDebris3D(other.x, 52, oRelZ, 14, [255, 165, 35], [0, 255, 160], 1.25);
                spawnParticles3D(other.x, 45, oRelZ, 12, '#ffd54f', 1.1);
                entities.splice(j, 1);
                chained++;
                state.score += 220 * state.combo * turboMult;
                bonusCreds += addCredits(10);
            }
        }
        spawnShockwave3D(originObs.x, originObs.absZ - state.worldZ, [255, 210, 55], 390, 0.52, 24);
        audio.playChainExplosion();
        if (!state.turboActive) {
            state.turboCharge = Math.min(100, state.turboCharge + (10 + chained * 7) * turboGainMult);
        }
        return { chained, bonusCreds };
    }

    function spawnSectorSignatureSetPiece(lvl, spawnRelZ) {
        const baseAbsZ = state.worldZ + spawnRelZ;

        if (lvl === 0) {
            // POLICE LOCKDOWN: skanery policyjne i strefy przegrzania.
            state.metroMechToggle = ((state.metroMechToggle || 0) + 1) % 2;
            if (state.metroMechToggle === 1) {
                const lane = [-360, -180, 0, 180, 360][Math.floor(Math.random()*5)];
                entities.push({ kind:'POLICE_SCANNER', x:lane, y:0, absZ:baseAbsZ, z:spawnRelZ,
                    radius:70, height:210, phase:Math.random()*Math.PI*2, drained:false, policeZone:true });
                entities.push({ kind:'POLICE_SCANNER', x:-lane, y:0, absZ:baseAbsZ+180, z:spawnRelZ+180,
                    radius:58, height:180, phase:Math.random()*Math.PI*2, drained:false, policeZone:true });
                return 560;
            }
            const pairLane = [-180, 0, 180][Math.floor(Math.random()*3)];
            entities.push({ kind:'LASER_BARRIER', leftX:pairLane-224, rightX:pairLane+224,
                x:pairLane, y:0, absZ:baseAbsZ, z:spawnRelZ, radius:48, height:92, hitFlash:0, policeZone:true });
            return 540;
        }

        if (lvl === 7) {
            // QUANTUM GRID: brama fazowa i rytmiczne bloki glitch.
            const entryX = [-180, 0, 180][Math.floor(Math.random() * 3)];
            const gateZ = baseAbsZ - 170;
            entities.push({ kind:'PHASE_GATE', x:entryX, y:0, absZ:gateZ, z:gateZ-state.worldZ, radius:62, rot:0, triggered:false, quantumGrid:true });
            const wallLanes = [entryX - 180, entryX, entryX + 180];
            for (let w=0; w<wallLanes.length; w++) {
                const wx = wallLanes[w];
                if (Math.abs(wx) > 360) continue;
                entities.push({
                    kind:'OBSTACLE', type:'CRYSTAL_BARRIER', lvl, destructible:true, isGlitch:true,
                    armorHp:1, hitFlash:0, x:wx, baseX:wx, y:0, absZ:baseAbsZ+55,
                    z:spawnRelZ+55, radius:50, height:148, rot:0, phase:Math.random()*Math.PI*2, nearMissed:false
                });
            }
            for (let c=0; c<4; c++) {
                const cZ = baseAbsZ+165+c*74;
                entities.push({ kind:'COIN', x:entryX, y:36, absZ:cZ, z:cZ-state.worldZ, radius:36, rot:c*0.45 });
            }
            return 720;
        }

        if (lvl === 1) {
            // SEKTOR 1 (OUTRUN SUNSET): Opancerzony Dron Skarbcowy (Konwój Złota)
            const alreadyActive = entities.some(e => e.kind === 'VAULT_DRONE');
            if (alreadyActive) return 0;
            const droneZ = state.worldZ + Math.min(spawnRelZ * 0.72, 1820);
            const maxHp = 3 + state.cycle;
            entities.push({
                kind: 'VAULT_DRONE',
                x: 0,
                y: 44,
                absZ: droneZ,
                z: droneZ - state.worldZ,
                forwardSpeed: getCruisingSpeed() * 0.66,
                hp: maxHp,
                maxHp,
                hitFlash: 0,
                radius: 56,
                height: 82,
                phase: Math.random() * Math.PI * 2,
                rot: 0
            });
            return 380;
        }

        if (lvl === 2) {
            // SEKTOR 2 (CYBER METROPOLIS): Bariera Laserowa (2 emitery) LUB Policyjny Reflektor Skanujący
            state.metroMechToggle = ((state.metroMechToggle || 0) + 1) % 2;
            if (state.metroMechToggle === 1) {
                const pairStarts = [-360, -180, 0, 180];
                const p0 = pairStarts[Math.floor(Math.random() * pairStarts.length)];
                const p1 = p0 + 180;
                entities.push({
                    kind: 'LASER_BARRIER',
                    leftX: p0 - 44,
                    rightX: p1 + 44,
                    x: (p0 + p1) * 0.5,
                    y: 0,
                    absZ: baseAbsZ,
                    z: spawnRelZ,
                    radius: 48,
                    height: 92,
                    hitFlash: 0
                });
                // Ścieżka złotych monet za barierą jako nagroda za zestrzelenie bocznego emitera!
                const rewardLane = Math.random() < 0.5 ? p0 : p1;
                for (let c = 1; c <= 3; c++) {
                    const cZ = baseAbsZ + c * 78;
                    entities.push({
                        kind: 'COIN',
                        x: rewardLane,
                        y: 36,
                        absZ: cZ,
                        z: cZ - state.worldZ,
                        radius: 36,
                        rot: c * 0.4
                    });
                }
                return 540;
            } else {
                // Policyjny Reflektor Skanujący + 1 boczny wieżowiec
                entities.push({
                    kind: 'POLICE_SCANNER',
                    x: 0,
                    y: 0,
                    absZ: baseAbsZ,
                    z: spawnRelZ,
                    radius: 66,
                    height: 195,
                    phase: Math.random() * Math.PI * 2,
                    drained: false
                });
                const sideObsX = Math.random() < 0.5 ? -360 : 360;
                entities.push({
                    kind: 'OBSTACLE',
                    type: 'MONOLITH',
                    lvl,
                    destructible: false,
                    armorHp: 3,
                    hitFlash: 0,
                    x: sideObsX,
                    baseX: sideObsX,
                    y: 0,
                    absZ: baseAbsZ + 40,
                    z: spawnRelZ + 40,
                    radius: 48,
                    height: 185,
                    rot: 0,
                    phase: 0,
                    nearMissed: false
                });
                return 520;
            }
        }

        if (lvl === 3) {
            // SOLAR FLARE (Slot 4): złote gejzery koronalne i ciasny klaster reaktorów.
            state.coreMechToggle = ((state.coreMechToggle || 0) + 1) % 2;
            if (state.coreMechToggle === 1) {
                // 2 Gejzery Magmowe zsynchronizowane z taktem utworu + monety pomiędzy nimi
                const gLanes = Math.random() < 0.5 ? [-180, 180] : [-360, 0];
                for (let g = 0; g < gLanes.length; g++) {
                    entities.push({
                        kind: 'MAGMA_GEYSER',
                        x: gLanes[g],
                        y: 0,
                        absZ: baseAbsZ,
                        z: spawnRelZ,
                        radius: 52,
                        height: 148,
                        beatOffset: g * 2,
                        skimmed: false,
                        solarFlare: true
                    });
                }
                const coinLane = gLanes[0] === -180 ? 0 : 180;
                for (let c = 0; c < 3; c++) {
                    const cZ = baseAbsZ - 65 + c * 68;
                    entities.push({
                        kind: 'COIN',
                        x: coinLane,
                        y: 36,
                        absZ: cZ,
                        z: cZ - state.worldZ,
                        radius: 36,
                        rot: c * 0.45
                    });
                }
                return 520;
            } else {
                // Klaster Łańcuchowy: 1 niestabilny Reaktor Łańcuchowy pośrodku 2 pancernych monolitów!
                const centerLane = [-180, 0, 180][Math.floor(Math.random() * 3)];
                entities.push({
                    kind: 'OBSTACLE',
                    type: 'CRYSTAL_BARRIER',
                    lvl,
                    destructible: true,
                    isChainReactor: true,
                    armorHp: 1,
                    hitFlash: 0,
                    x: centerLane,
                    baseX: centerLane,
                    y: 0,
                    absZ: baseAbsZ,
                    z: spawnRelZ,
                    radius: 56,
                    height: 142,
                    rot: 0,
                    phase: 0,
                    nearMissed: false
                });
                for (const s of [-1, 1]) {
                    const flankX = centerLane + s * 180;
                    entities.push({
                        kind: 'OBSTACLE',
                        type: 'MONOLITH',
                        lvl,
                        destructible: false,
                        armorHp: 3,
                        hitFlash: 0,
                        x: flankX,
                        baseX: flankX,
                        y: 0,
                        absZ: baseAbsZ + 28,
                        z: spawnRelZ + 28,
                        radius: 48,
                        height: 185,
                        rot: 0,
                        phase: 0,
                        nearMissed: false
                    });
                }
                return 540;
            }
        }

        if (lvl === 4) {
            // STREFA 3 (CRIMSON CORE): rytmiczne gejzery i klaster Reaktorów Łańcuchowych.
            const gLanes = [-180, 180];
            for (let g=0; g<gLanes.length; g++) {
                entities.push({ kind:'MAGMA_GEYSER', x:gLanes[g], y:0, absZ:baseAbsZ, z:spawnRelZ,
                    radius:52, height:148, beatOffset:g*2, skimmed:false });
            }
            return 520;
        }

        if (lvl === 5) {
            // STREFA 4 (EMERALD MATRIX): Brama Przenikania Fazowego (Ghost Mode) przed ścianą zapór Firewall!
            const entryX = [-180, 0, 180][Math.floor(Math.random() * 3)];
            const gateZ = baseAbsZ - 170;

            entities.push({
                kind: 'PHASE_GATE',
                x: entryX,
                y: 0,
                absZ: gateZ,
                z: gateZ - state.worldZ,
                radius: 62,
                rot: 0,
                triggered: false
            });

            // 3 zapory Firewall ustawione bezpośrednio za bramą (przelatujesz przez nie na wylot w trybie Ducha Matrycy!)
            const wallLanes = [entryX - 180, entryX, entryX + 180];
            for (let w = 0; w < wallLanes.length; w++) {
                const wx = wallLanes[w];
                if (Math.abs(wx) > 360) continue;
                const wZ = baseAbsZ + 55;
                entities.push({
                    kind: 'OBSTACLE',
                    type: 'MONOLITH',
                    lvl,
                    destructible: false,
                    armorHp: 3,
                    hitFlash: 0,
                    x: wx,
                    baseX: wx,
                    y: 0,
                    absZ: wZ,
                    z: wZ - state.worldZ,
                    radius: 48,
                    height: 185,
                    rot: 0,
                    phase: 0,
                    nearMissed: false,
                    phasePassed: false
                });
            }

            // Linia 4 złotych monet dokładnie na wprost za ścianą Firewall
            for (let c = 0; c < 4; c++) {
                const cZ = baseAbsZ + 165 + c * 74;
                entities.push({
                    kind: 'COIN',
                    x: entryX,
                    y: 36,
                    absZ: cZ,
                    z: cZ - state.worldZ,
                    radius: 36,
                    rot: c * 0.45
                });
            }
            return 720;
        }

        if (lvl === 6) {
        // STREFA 5 (ASTRAL VOID): Studnia Grawitacyjna LUB Deszcz Skośnych Meteorytów Astralnych
        state.voidMechToggle = ((state.voidMechToggle || 0) + 1) % 2;
        if (state.voidMechToggle === 1) {
            const wellSide = Math.random() < 0.5 ? -1 : 1;
            const wellX = wellSide * 360;
            entities.push({
                kind: 'GRAVITY_WELL',
                x: wellX,
                y: 28,
                absZ: baseAbsZ,
                z: spawnRelZ,
                radius: 42,
                pullRangeZ: 580,
                rot: 0,
                slingshotAwarded: false
            });
            // Pojedynczy kryształ i monety po przeciwnej stronie toru (wymaga kontrowania sterami!)
            const safeX = -wellSide * 180;
            for (let c = 0; c < 4; c++) {
                const cZ = baseAbsZ - 90 + c * 72;
                entities.push({
                    kind: 'COIN',
                    x: safeX,
                    y: 36,
                    absZ: cZ,
                    z: cZ - state.worldZ,
                    radius: 36,
                    rot: c * 0.45
                });
            }
            return 560;
        } else {
            // 2 Płonące Meteoryty Astralne przecinające szosę po skosie (z czytelnym znacznikiem na asfalcie!)
            const dirSide = Math.random() < 0.5 ? -1 : 1;
            const impacts = [dirSide * 180, -dirSide * 180];
            for (let m = 0; m < 2; m++) {
                const mAbsZ = baseAbsZ + m * 210;
                const sSide = m === 0 ? -dirSide : dirSide;
                entities.push({
                    kind: 'ASTRAL_METEOR',
                    startX: sSide * 490,
                    impactX: impacts[m],
                    x: sSide * 490,
                    y: 165,
                    absZ: mAbsZ,
                    z: mAbsZ - state.worldZ,
                    spawnSpanZ: Math.max(600, (mAbsZ - state.worldZ) - SHIP_REL_Z),
                    radius: 54,
                    height: 88,
                    rot: m * 1.1,
                    hitFlash: 0,
                    nearMissed: false
                });
            }
            return 640;
        }
        }
        return 0;
    }

    function spawnWaveAtZ(spawnRelZ, difficulty) {
        const baseAbsZ = state.worldZ + spawnRelZ;
        const lvl = state.zoneIndex % ZONES.length;

        // Reżyser rzadkich wydarzeń (maks. 3-4 na poziom, z bezpiecznym buforem przed Bossem)
        if (!boss.active && state.countdownTimer <= 0 && state.nextEventIdx < state.sectorEvents.length) {
            const nextEv = state.sectorEvents[state.nextEventIdx];
            if (state.distance >= nextEv.dist && state.nextZoneDistance - state.distance > 280) {
                state.nextEventIdx++;
                return spawnRareEventAtZ(nextEv.type, spawnRelZ);
            }
        }

        // Unikalne mechaniki dla każdego z 5 sektorów (co 4-5 fal, poza walką z Bossem)
        if (!boss.active && state.countdownTimer <= 0 && state.warpTransitionTimer <= 0) {
            state.mechanicWaveCooldown--;
            if (state.mechanicWaveCooldown <= 0 && (state.nextZoneDistance - state.distance) > 220) {
                state.mechanicWaveCooldown = (lvl === 0 ? 5 : 4) + Math.floor(Math.random() * 2);
                const sigGap = spawnSectorSignatureSetPiece(lvl, spawnRelZ);
                if (sigGap > 0) return sigGap;
            }
        }

        state.archCounter++;
        if (state.archCounter % 10 === 0) {
            const snappedArchZ = Math.round(baseAbsZ / SEGMENT_LEN) * SEGMENT_LEN;
            const kind = getZoneKind(lvl);
            const style = kind === 'QUANTUM_GRID' ? 'QUANTUM_GRID' : (kind === 'SOLAR_FLARE' ? 'SOLAR_CROWN' : (kind === 'OUTRUN_SUNSET' ? 'CURVED' : (kind === 'CYBER_METROPOLIS' ? 'GANTRY' : (kind === 'CRIMSON_CORE' ? 'PYRAMID' : (kind === 'EMERALD_MATRIX' ? 'MATRIX_GATE' : 'ASTRAL_CROWN')))));
            entities.push({
                kind: 'ARCH',
                archStyle: style,
                x: 0,
                y: 0,
                absZ: snappedArchZ,
                z: snappedArchZ - state.worldZ,
                rot: 0
            });
        }

        if (boss.active) {
            const lanes = [-360, -180, 0, 180, 360];
            const freeLane = lanes[Math.floor(Math.random() * lanes.length)];
            state.powerupWaveCooldown--;
            if (state.powerupWaveCooldown <= 0) {
                state.powerupWaveCooldown = 14 + Math.floor(Math.random() * 5);
                entities.push({
                    kind: 'POWERUP',
                    powerType: pickSmartPowerupType(),
                    x: freeLane,
                    y: 48,
                    absZ: baseAbsZ,
                    z: baseAbsZ - state.worldZ,
                    radius: 54,
                    rot: 0
                });
            } else if (Math.random() < 0.68) {
                for (let c = 0; c < 3; c++) {
                    const cAbsZ = baseAbsZ + c * 72;
                    entities.push({
                        kind: 'COIN',
                        x: freeLane,
                        y: 36,
                        absZ: cAbsZ,
                        z: cAbsZ - state.worldZ,
                        radius: 36,
                        rot: c * 0.45
                    });
                }
            }
            return 0;
        }

        const lanes = [-360, -180, 0, 180, 360];
        for (let i = lanes.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = lanes[i];
            lanes[i] = lanes[j];
            lanes[j] = tmp;
        }

        // Większa czytelność toru: mniej zatłoczone fale i obiekty idealnie w osiach pasów
        let obstacleCount = 1;
        if (lvl === 3 && difficulty > 0.38) {
            obstacleCount = Math.random() < 0.64 ? 2 : 1;
            if (difficulty > 0.76 && Math.random() < 0.22) obstacleCount = 3;
        } else if (difficulty > 0.76) {
            obstacleCount = Math.random() < 0.38 ? 3 : 2;
        } else if (difficulty > 0.38) {
            obstacleCount = Math.random() < 0.56 ? 2 : 1;
        } else if (difficulty > 0.16) {
            obstacleCount = Math.random() < 0.28 ? 2 : 1;
        }

        for (let i = 0; i < obstacleCount; i++) {
            const lx = lanes[i];
            const rollType = Math.random();
            let type = 'CRYSTAL_BARRIER';
            if (rollType > 0.72) type = 'MONOLITH';
            else if (rollType > 0.54 && difficulty > 0.22) type = 'SLIDER';
            else if (rollType > 0.30) type = 'SPIKED';

            const baseDestructible = (type === 'CRYSTAL_BARRIER' || type === 'SPIKED');
            // Sektor 3: część zielonych kryształów to wybuchowe Reaktory Łańcuchowe; Sektor 4: część brył to rytmiczne Bloki Glitch!
            const isChainReactor = lvl === 3
                ? (baseDestructible && i < 2 && obstacleCount >= 2 && Math.random() < 0.72)
                : ((lvl === 4) && baseDestructible && i === 0 && obstacleCount >= 2 && Math.random() < 0.55);
            const isGlitch = ((lvl === 5 || lvl === 7) && i === 0 && Math.random() < 0.52);
            const destructible = isGlitch ? true : baseDestructible;
            entities.push({
                kind: 'OBSTACLE',
                type,
                lvl,
                destructible,
                isChainReactor,
                isGlitch,
                beatOffset: (i * 2) % 4,
                armorHp: destructible ? 1 : 3,
                hitFlash: 0,
                x: lx,
                baseX: lx,
                y: 0,
                absZ: baseAbsZ + (lvl === 3 ? i * 36 : 0),
                z: spawnRelZ + (lvl === 3 ? i * 36 : 0),
                radius: type === 'SLIDER' ? 58 : (type === 'CRYSTAL_BARRIER' ? 54 : 48),
                height: type === 'MONOLITH' ? 185 : (type === 'CRYSTAL_BARRIER' ? 138 : (type === 'SLIDER' ? 92 : 122)),
                rot: Math.random() * Math.PI * 2,
                phase: Math.random() * Math.PI * 2,
                nearMissed: false
            });
        }

        state.powerupWaveCooldown--;
        const freeLaneA = lanes[obstacleCount];
        const freeLaneB = (obstacleCount + 1 < lanes.length) ? lanes[obstacleCount + 1] : freeLaneA;

        if (state.powerupWaveCooldown <= 0) {
            state.powerupWaveCooldown = 15 + Math.floor(Math.random() * 6);
            entities.push({
                kind: 'POWERUP',
                powerType: pickSmartPowerupType(),
                x: freeLaneA,
                y: 48,
                absZ: baseAbsZ,
                z: spawnRelZ,
                radius: 54,
                rot: Math.random() * Math.PI * 2
            });
        } else if (Math.random() < 0.78) {
            const coinCount = 3 + Math.floor(Math.random() * 2);
            const curveCoins = (Math.random() < 0.28 && freeLaneB !== freeLaneA);
            const spacingZ = 72;
            const startZ = baseAbsZ - ((coinCount - 1) * spacingZ) * 0.5;

            for (let c = 0; c < coinCount; c++) {
                const t = coinCount > 1 ? (c / (coinCount - 1)) : 0;
                const smoothT = t * t * (3 - 2 * t);
                const cx = curveCoins ? (freeLaneA + (freeLaneB - freeLaneA) * smoothT) : freeLaneA;
                const cAbsZ = startZ + c * spacingZ;
                entities.push({
                    kind: 'COIN',
                    x: cx,
                    y: 36,
                    absZ: cAbsZ,
                    z: cAbsZ - state.worldZ,
                    radius: 36,
                    rot: c * 0.45
                });
            }
        }
        return 0;
    }

    function pickSmartPowerupType() {
        const maxSh = getEffectiveMaxShields();
        const roll = Math.random();
        if (state.shields < maxSh) {
            if (roll < 0.44) return 'SHIELD';
            if (roll < 0.74) return 'TRIDENT';
            return 'MAGNET';
        }
        if (roll < 0.42) return 'TRIDENT';
        if (roll < 0.76) return 'MAGNET';
        return 'SHIELD';
    }

    function applyPowerupEffect(powerType, lx, rz) {
        const maxSh = getEffectiveMaxShields();
        if (powerType === 'TRIDENT') {
            state.tridentTimer = 9.0;
            state.plasmaCharge = 100;
            state.flashAlpha = 0.28;
            state.flashColor = '#ff2cf5';
            audio.playPowerup(0);
            spawnParticles3D(lx, 46, rz, 28, '#ff2cf5', 1.25);
            spawnShockwave3D(lx, rz, [255, 44, 245], 210, 0.45, 16);
            spawnTransientLight3D(lx, 48, rz, [255, 44, 245], 480, 1.35, 0.45);
            addFloatingText(player.laneX, 72, player.z + 22, '🔱 TRÓJZĄB PLAZMOWY (9s)!', '#ff66ff');
        } else if (powerType === 'SHIELD') {
            if (state.shields < maxSh) {
                state.shields++;
                updateShieldsUI();
                addFloatingText(player.laneX, 72, player.z + 22, `🛡️ NANO-NAPRAWA (+1 OSŁONA)!`, '#00e5ff');
            } else {
                state.overShield = true;
                updateShieldsUI();
                addFloatingText(player.laneX, 72, player.z + 22, '🛡️ NAD-TARCZA AKTYWNA!', '#80f8ff');
            }
            state.flashAlpha = 0.28;
            state.flashColor = '#00e5ff';
            audio.playPowerup(1);
            spawnParticles3D(lx, 46, rz, 28, '#00e5ff', 1.25);
            spawnShockwave3D(lx, rz, [0, 229, 255], 210, 0.45, 16);
            spawnTransientLight3D(lx, 48, rz, [0, 229, 255], 480, 1.35, 0.45);
        } else {
            state.magnetTimer = 10.0;
            if (!state.turboActive) {
                state.turboCharge = Math.min(100, state.turboCharge + 45);
            }
            state.flashAlpha = 0.28;
            state.flashColor = '#ffab00';
            audio.playPowerup(2);
            spawnParticles3D(lx, 46, rz, 28, '#ffab00', 1.25);
            spawnShockwave3D(lx, rz, [255, 171, 0], 210, 0.45, 16);
            spawnTransientLight3D(lx, 48, rz, [255, 171, 0], 480, 1.35, 0.45);
            addFloatingText(player.laneX, 72, player.z + 22, '🧲 MAGNES MONET + 45% TURBO!', '#ffd54f');
        }
    }

    function handleObstacleHit(obs) {
        if (getZoneKind(state.zoneIndex) === 'POLICE_LOCKDOWN') {
            state.policeOverheat = Math.min(100, state.policeOverheat + 34);
            state.plasmaCharge = Math.max(0, state.plasmaCharge - 18);
            state.turboCharge = Math.max(0, state.turboCharge - 10);
        }
        if (state.overShield) {
            state.overShield = false;
            updateShieldsUI();
            state.invulnTimer = 1.6;
            camera.shake = 14;
            state.flashAlpha = 0.38;
            state.flashColor = '#00e5ff';
            audio.playSmash();
            audio.playShieldRegen();
            spawnDebris3D(obs.x, 52, obs.z, 22, [0, 210, 255], [255, 255, 255], 1.3);
            spawnParticles3D(obs.x, 42, obs.z, 30, '#00e5ff', 1.35);
            spawnShockwave3D(obs.x, obs.z, [0, 229, 255], 270, 0.52, 22);
            spawnTransientLight3D(obs.x, 45, obs.z, [0, 229, 255], 540, 1.6, 0.48);
            addFloatingText(player.laneX, 70, player.z + 20, '🛡️ NAD-TARCZA ODBIŁA UDERZENIE!', '#00e5ff');
            return;
        }

        const maxSh = getEffectiveMaxShields();
        state.shields--;
        updateShieldsUI();

        if (state.shields <= 0) {
            triggerGameOver();
            return;
        }

        // Przetrwanie uderzenia dzięki tarczy + chwilowa nietykalność
        state.invulnTimer = 2.0;
        state.combo = 1;
        state.comboShieldAwarded = false;
        camera.shake = 18;
        state.flashAlpha = 0.48;
        state.flashColor = '#ff1744';
        audio.playShieldHit();

        spawnDebris3D(obs.x, 52, obs.z, 16, activeZone.obstacleRgb, [255, 190, 120], 1.15);
        spawnParticles3D(obs.x, 42, obs.z, 26, '#ff4da6', 1.25);
        spawnShockwave3D(obs.x, obs.z, [255, 23, 68], 250, 0.5, 20);
        spawnTransientLight3D(obs.x, 45, obs.z, [255, 35, 85], 520, 1.5, 0.48);
        addFloatingText(player.laneX, 66, player.z + 20, `OSŁONA USZKODZONA! (${state.shields}/${maxSh})`, '#ff5252');
    }

    function triggerGameOver() {
        const ship = getCurrentShip();
        player.alive = false;
        state.mode = 'GAMEOVER';
        state.shopOpenTimer = 0;
        state.pendingWarp = null;
        ui.shopScreen.classList.add('hidden');
        state.turboActive = false;
        audio.setTurbo(false);
        audio.setAirborne(false);
        audio.setTunnel(false);
        audio.playCrash();

        camera.shake = 28;
        state.flashAlpha = 0.78;
        state.flashColor = '#ff1744';

        spawnDebris3D(player.laneX, 22, player.z, 30, ship.matColors[0], ship.matEdges[0], 1.35);
        spawnDebris3D(player.laneX, 26, player.z, 22, ship.matColors[1], ship.matEdges[1], 1.25);
        spawnParticles3D(player.laneX, 24, player.z, 45, ship.accentHex, 1.5);
        spawnParticles3D(player.laneX, 28, player.z, 35, '#ffcc00', 1.3);
        spawnShockwave3D(player.laneX, player.z, [255, 45, 95], 330, 0.65, 26);
        spawnTransientLight3D(player.laneX, 34, player.z, [255, 90, 40], 650, 1.9, 0.65);

        const finalPts = Math.floor(state.score);
        const finalDist = Math.floor(state.distance);
        const rankInfo = computeRunRank(finalPts, state.maxCombo, state.bossesDefeated);

        ui.resRankLetter.textContent = rankInfo.letter;
        ui.resRankLetter.className = `rank-letter ${rankInfo.css}`;
        ui.resRankTitle.textContent = rankInfo.title;
        ui.resRankDesc.textContent = `Pokonani Bossowie: ${state.bossesDefeated} • Maks. Combo: x${state.maxCombo} • Statek: ${ship.name}`;

        saveRunAndRenderLeaderboard(finalPts, finalDist, ship.name, rankInfo);

        ui.gameOverSubtitle.textContent = `Myśliwiec ${ship.name} uległ dezintegracji`;
        ui.resScore.textContent = finalPts.toLocaleString('pl-PL');
        ui.resBest.textContent = `REKORD: ${highScore.toLocaleString('pl-PL')}`;
        ui.resDist.textContent = `${finalDist} m`;
        ui.resCombo.textContent = `x${state.maxCombo}`;
        ui.resBosses.textContent = String(state.bossesDefeated);

        setTimeout(() => {
            if (state.mode === 'GAMEOVER') {
                ui.gameOverScreen.classList.remove('hidden');
            }
        }, 680);
    }

    /* ====================================================================
       8. AKTUALIZACJA SMUG 3D ZA SKRZYDŁAMI (WORLD-SPACE RIBBON TRAILS)
       ==================================================================== */
    const tmpWingTipsWorld = [
        { x: 0, y: 0, z: 0 },
        { x: 0, y: 0, z: 0 },
        { x: 0, y: 0, z: 0 },
        { x: 0, y: 0, z: 0 }
    ];

    function updateWingTrails(dt) {
        const ship = getCurrentShip();
        const tips = ship.wingtips || [ship.wingtipLeft, ship.wingtipRight];
        const tipCount = Math.min(allWingTrails.length, tips.length);

        for (let t = tipCount; t < allWingTrails.length; t++) {
            allWingTrails[t].length = 0;
        }

        // Węzły wstęg są zapisane w prawdziwych współrzędnych świata 3D — osuwają się za kamerę naturalnie
        const cullZ = camera.z + NEAR_Z;
        for (let i = leftWingTrail.length - 1; i >= 0; i--) {
            let allBehind = true;
            for (let t = 0; t < tipCount; t++) {
                const node = allWingTrails[t][i];
                if (node && node.z > cullZ) {
                    allBehind = false;
                    break;
                }
            }
            if (allBehind) {
                for (let t = 0; t < tipCount; t++) {
                    if (allWingTrails[t].length > i) allWingTrails[t].splice(i, 1);
                }
            }
        }

        if (!player.alive) return;

        for (let t = 0; t < tipCount; t++) {
            const wp = transformShipPoint(tips[t][0], tips[t][1], tips[t][2]);
            tmpWingTipsWorld[t].x = wp[0];
            tmpWingTipsWorld[t].y = wp[1];
            tmpWingTipsWorld[t].z = wp[2];
        }

        trailSampleAccum += dt;

        if (trailSampleAccum >= 0.015 || leftWingTrail.length === 0) {
            trailSampleAccum = 0;
            for (let t = 0; t < tipCount; t++) {
                const tr = allWingTrails[t];
                const tp = tmpWingTipsWorld[t];
                tr.unshift({
                    x: tp.x, y: tp.y, z: tp.z,
                    rx: player.bxX, ry: player.bxY, rz: player.bxZ,
                    px: shipFrame.x, py: shipFrame.y, pz: shipFrame.z,
                    ux: shipFrame.ux, uy: shipFrame.uy, uz: shipFrame.uz
                });
                if (tr.length > RIBBON_MAX_NODES) {
                    tr.pop();
                }
            }
        } else {
            for (let t = 0; t < tipCount; t++) {
                const n0 = allWingTrails[t][0];
                if (!n0) continue;
                const tp = tmpWingTipsWorld[t];
                n0.x = tp.x;
                n0.y = tp.y;
                n0.z = tp.z;
                n0.rx = player.bxX;
                n0.ry = player.bxY;
                n0.rz = player.bxZ;
                n0.px = shipFrame.x;
                n0.py = shipFrame.y;
                n0.pz = shipFrame.z;
                n0.ux = shipFrame.ux;
                n0.uy = shipFrame.uy;
                n0.uz = shipFrame.uz;
            }
        }
    }

    /* ====================================================================
       9. PĘTLA AKTUALIZACJI LOGIKI (UPDATE)
       ==================================================================== */
    const shipFrame = {
        x: 0, y: 0, z: 0, slopeX: 0, slopeY: 0,
        rx: 1, ry: 0, rz: 0,
        ux: 0, uy: 1, uz: 0,
        tx: 0, ty: 0, tz: 1
    };

    function update(dt) {
        if (state.mode === 'PAUSED') {
            return;
        }

        audio.update();
        audio.pollAudioPulses(dt);
        state.kickPulse = audio.kickPulse;
        state.snarePulse = audio.snarePulse;
        lerpActiveZone(state.zoneIndex, state.cycle, dt);

        const curZoneMod = state.zoneIndex % ZONES.length;
        const targetMetro = curZoneMod === 1 ? 1 : 0;
        state.metroBlend += (targetMetro - state.metroBlend) * Math.min(1, dt * 1.25);

        const targetCore = curZoneMod === 2 ? 1 : 0;
        state.coreBlend += (targetCore - state.coreBlend) * Math.min(1, dt * 1.25);

        const targetMatrix = curZoneMod === 3 ? 1 : 0;
        state.matrixBlend += (targetMatrix - state.matrixBlend) * Math.min(1, dt * 1.25);

        const targetVoid = curZoneMod === 4 ? 1 : 0;
        state.voidBlend += (targetVoid - state.voidBlend) * Math.min(1, dt * 1.25);

        if (camera.shake > 0) {
            camera.shake = Math.max(0, camera.shake - dt * 36);
        }
        if (state.flashAlpha > 0) {
            state.flashAlpha = Math.max(0, state.flashAlpha - dt * 1.8);
        }
        if (state.invulnTimer > 0) {
            state.invulnTimer = Math.max(0, state.invulnTimer - dt);
        }
        if (state.curbSparkTimer > 0) {
            state.curbSparkTimer = Math.max(0, state.curbSparkTimer - dt);
        }
        if (state.teleportSteerGrace > 0) {
            state.teleportSteerGrace = Math.max(0, state.teleportSteerGrace - dt);
        }
        if (state.fireCooldown > 0) {
            state.fireCooldown = Math.max(0, state.fireCooldown - dt);
        }
        if (state.muzzleFlash > 0) {
            state.muzzleFlash = Math.max(0, state.muzzleFlash - dt);
        }
        if (state.mode === 'PLAYING') {
            if (state.policeOverheat > 0) {
                state.policeOverheat = Math.max(0, state.policeOverheat - dt * 7);
            }
            if (state.tridentTimer > 0) {
                state.tridentTimer = Math.max(0, state.tridentTimer - dt);
            }
            if (state.magnetTimer > 0) {
                state.magnetTimer = Math.max(0, state.magnetTimer - dt);
            }
            if (state.phaseShiftTimer > 0) {
                state.phaseShiftTimer = Math.max(0, state.phaseShiftTimer - dt);
            }
        }
        if (state.skyLightningFlash > 0) {
            state.skyLightningFlash = Math.max(0, state.skyLightningFlash - dt * 2.8);
        }

        // Etap 2C: Cykliczne geometryczne błyskawice 3D za górami / wieżowcami (częstsze w Cyber Metropolis i podczas TURBO)
        // Rzadsze, lżejsze błyskawice geometryczne na horyzoncie
        state.lightningTimer -= dt;
        if (state.lightningTimer <= 0) {
            const isPlaying = state.mode === 'PLAYING';
            spawnLightningBolt3D(isPlaying);
            const stormFactor = (curZoneMod >= 1 || boss.active) ? 0.75 : 1.1;
            state.lightningTimer = (7.5 + Math.random() * 6.0) * stormFactor;
        }

        const ship = getCurrentShip();
        const maxSh = getEffectiveMaxShields();

        if (state.mode !== 'PLAYING') {
            if (state.mode === 'SHOP') {
                // Autopilot Zbrojowni Orbitalnej: muzyka gra na żywo z odblokowanymi warstwami (shaker, counterpoint, shimmer)!
                audio.syncDynamics(2, 3, 0.25, state.zoneIndex, true, false, 0, state.cycle, {
                    overShield: false,
                    tridentActive: false,
                    boostPadActive: false,
                    laneNorm: 0,
                    bossProgress: 0,
                    bossPhase: 0
                });
                state.speed += (420 - state.speed) * Math.min(1, dt * 4);
                const shopDz = state.speed * dt;
                state.worldZ += shopDz;
                player.laneX += (0 - player.laneX) * Math.min(1, dt * 4.5);
                player.vx = 0;
                player.hoverPhase += dt * 5.5;
                player.roll += (Math.sin(player.hoverPhase * 0.5) * 0.08 - player.roll) * Math.min(1, dt * 6);
                player.pitch += (0.015 - player.pitch) * Math.min(1, dt * 6);
                player.yaw += (0 - player.yaw) * Math.min(1, dt * 6);
                camera.fov += (445 - camera.fov) * Math.min(1, dt * 4);
                syncShipAndTangentCamera(dt, false);
                updateWingTrails(dt);
                updateParticlesAndTexts(dt, shopDz);
                return;
            }

            audio.syncDynamics(1, maxSh, 0, state.zoneIndex, false, false, 0, state.cycle);
            if (state.mode === 'MENU') {
                state.worldZ = 0;
                leftWingTrail.length = 0;
                rightWingTrail.length = 0;
                extraWingTrailA.length = 0;
                extraWingTrailB.length = 0;
                syncHangarCamera(dt);
                updateParticlesAndTexts(dt, 0);
            } else {
                const overDz = state.speed * 0.16 * dt;
                state.worldZ += overDz;
                for (let i = 0; i < entities.length; i++) {
                    entities[i].z = entities[i].absZ - state.worldZ;
                }
                syncShipAndTangentCamera(dt, false);
                updateWingTrails(dt);
                updateParticlesAndTexts(dt, overDz);
            }
            return;
        }
        // STAŁA, KOMFORTOWA PRĘDKOŚĆ PRZELOTOWA! Przyspieszenie powyżej niej zachodzi WYŁĄCZNIE na żądanie gracza (TURBO / Boost Pad)
        state.baseSpeed = getCruisingSpeed();

        // Postęp w obrębie sektora oraz taktyczne urozmaicenie fal (bez podkręcania prędkości!)
        const secSpan = Math.max(1, state.nextZoneDistance - state.zoneStartDistance);
        const bossProg = boss.active ? 1 : clamp((state.distance - state.zoneStartDistance) / secSpan, 0, 1);
        const difficulty = clamp(curZoneMod * 0.16 + (state.cycle - 1) * 0.18 + bossProg * 0.18, 0, 0.95);

        let activeBossPhase = 0;
        if (boss.active) {
            if (bossHasWingGenerators(boss.tier)) {
                const gensAlive = (boss.leftWingHp > 0 ? 1 : 0) + (boss.rightWingHp > 0 ? 1 : 0);
                activeBossPhase = gensAlive === 0 ? 2 : (gensAlive === 1 ? 1 : 0);
            } else {
                const hpRatio = boss.hp / Math.max(1, boss.maxHp);
                activeBossPhase = hpRatio < 0.35 ? 2 : (hpRatio < 0.68 ? 1 : 0);
            }
        }

        audio.syncDynamics(state.combo, state.shields, difficulty, state.zoneIndex, true, boss.active, boss.tier, state.cycle, {
            overShield: state.overShield,
            tridentActive: state.tridentTimer > 0 || upgrades.spread >= 2,
            boostPadActive: state.boostPadTimer > 0,
            laneNorm: player.laneX / (ROAD_HALF_WIDTH - 62),
            bossProgress: bossProg,
            bossPhase: activeBossPhase
        });

        // Obsługa procedury startowej 3... 2... 1... OGIEŃ! i płynnego najazdu kamery
        if (state.camIntroBlend > 0) {
            state.camIntroBlend = Math.max(0, state.camIntroBlend - dt * 0.58);
        }
        if (state.countdownTimer > 0) {
            state.countdownTimer = Math.max(0, state.countdownTimer - dt);
            const nextStage = Math.ceil(state.countdownTimer / 0.8);
            if (nextStage < state.countdownStage && nextStage >= 1) {
                state.countdownStage = nextStage;
                triggerCountdownStage(nextStage);
            } else if (state.countdownTimer <= 0 && state.countdownStage > 0) {
                state.countdownStage = 0;
                state.goBannerTimer = 0.78;
                triggerCountdownStage(0);
            }
        } else if (state.goBannerTimer > 0) {
            state.goBannerTimer -= dt;
            if (state.goBannerTimer <= 0) {
                ui.countdownOverlay.classList.add('hidden');
            }
        }

        const turboGainMult = getEffectiveTurboGainMult();
        if (state.turboActive) {
            state.turboTimer -= dt;
            state.turboCharge = Math.max(0, (state.turboTimer / getEffectiveTurboDuration()) * 100);
            if (state.turboTimer <= 0) {
                state.turboActive = false;
                state.turboCharge = 0;
                audio.setTurbo(false);
            }
        } else if (state.countdownTimer <= 0) {
            state.turboCharge = Math.min(100, state.turboCharge + dt * 3.8 * turboGainMult);
        }

        // Pasywna regeneracja kondensatorów plazmy dopasowana do wybranej maszyny i ulepszeń
        state.plasmaCharge = Math.min(100, state.plasmaCharge + dt * (state.turboActive ? 38 : getEffectivePlasmaRegen()));
        if (input.fire && state.fireCooldown <= 0) {
            tryFirePlasma();
        }

        if (state.boostPadTimer > 0) {
            state.boostPadTimer = Math.max(0, state.boostPadTimer - dt);
        }
        if (state.warpTransitionTimer > 0) {
            state.warpTransitionTimer = Math.max(0, state.warpTransitionTimer - dt);
            state.invulnTimer = Math.max(state.invulnTimer, 0.35);
            // Wstrzymujemy generowanie zwykłych przeszkód, dopóki myśliwiec leci przez Tunel Międzysektorowy
            if (state.warpTransitionTimer > 0.75) {
                state.spawnTimer = Math.max(state.spawnTimer, 0.55);
            }
        }

        const launchThrottle = state.countdownTimer > 0
            ? (1 - (state.countdownTimer / 2.4) * 0.58)
            : 1.0;
        // Świadome przyspieszanie na żądanie gracza: wyłącznie TURBO, zielony Boost Pad lub impuls Przenikania Fazowego!
        const turboMultSpeed = state.turboActive ? getEffectiveTurboSpeedMult() : 1.0;
        const boostPadMult = state.boostPadTimer > 0 ? 1.38 : 1.0;
        const phaseMult = state.phaseShiftTimer > 0 ? 1.16 : 1.0;
        const speedMult = Math.max(turboMultSpeed, boostPadMult, phaseMult);
        const targetSpeed = state.baseSpeed * speedMult * launchThrottle;
        state.speed += (targetSpeed - state.speed) * Math.min(1, dt * 6.2);

        // Stabilne FOV przy przelocie; dynamiczne rozszerzenie podczas TURBO, Boost Pada i w Portalu
        const targetFov = state.turboActive
            ? 362
            : (state.warpTransitionTimer > 0 ? 384 : (state.boostPadTimer > 0 ? 392 : (450 - player.jumpY * 0.16)));
        camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 5);

        const dz = state.speed * dt;
        state.worldZ += dz;
        const turboMult = state.turboActive ? 2 : 1;
        if (state.countdownTimer <= 0) {
            // Podczas walki z Bossem lub dokowania do Zbrojowni wstrzymujemy licznik dystansu nowego sektora
            if (!boss.active && state.shopOpenTimer <= 0) {
                state.distance += dz * 0.068;
            }
            state.score += dz * 0.05 * state.combo * turboMult;
        }

        // Osiągnięcie końca poziomu wywołuje Bossa Sektora (a na końcu Poziomu 3 — Wielkiego Bossa OMEGA OVERLORD!)
        if (!boss.active && state.shopOpenTimer <= 0 && state.distance >= state.nextZoneDistance) {
            spawnSectorBoss();
        }

        updateBoss(dt);

        if (state.shopOpenTimer > 0) {
            state.shopOpenTimer -= dt;
            state.invulnTimer = Math.max(state.invulnTimer, 0.5);
            state.spawnTimer = Math.max(state.spawnTimer, 1.5);
            if (state.shopOpenTimer <= 0) {
                state.shopOpenTimer = 0;
                openInterLevelShop();
                return;
            }
        }

        // Wygaszanie licznika Combo
        if (state.combo > 1) {
            state.comboTimer -= dt;
            if (state.comboTimer <= 0) {
                state.combo = 1;
                state.comboShieldAwarded = false;
            }
        }

        // Łagodny, wyczuwalny dryf odśrodkowy na ciasnych łukach + zwrotność wybranego statku
        const shipAbsZ = state.worldZ + SHIP_REL_Z;

        // Detekcja przebywania wewnątrz Tunelu Świetlnego 3D (zamknięty, rezonansowy filtr audio)
        let insideAnyTunnel = false;
        for (let ti = state.activeTunnels.length - 1; ti >= 0; ti--) {
            const tun = state.activeTunnels[ti];
            if (shipAbsZ > tun.endZ + 220) {
                state.activeTunnels.splice(ti, 1);
                continue;
            }
            if (shipAbsZ >= tun.startZ && shipAbsZ <= tun.endZ) {
                insideAnyTunnel = true;
            }
        }
        if (state.inTunnel !== insideAnyTunnel) {
            state.inTunnel = insideAnyTunnel;
            audio.setTunnel(insideAnyTunnel);
        }

        // Fizyka paraboli lotu po wybiciu ze Skoczni 3D + potężny Bass Drop przy lądowaniu
        let airPitch = 0;
        if (player.airborne) {
            const u = (shipAbsZ - player.jumpStartZ) / Math.max(1, player.jumpSpanZ);
            if (u >= 1.0) {
                player.airborne = false;
                player.jumpY = 0;
                audio.setAirborne(false);
                audio.playBassDrop();
                camera.shake = Math.max(camera.shake, 7.5);
                state.flashAlpha = 0.15;
                state.flashColor = '#00f3ff';
                spawnShockwave3D(player.laneX, player.z, [0, 243, 255], 210, 0.36, 15);
                if (player.airRingsHit > 0) {
                    const landBonus = 250 * player.airRingsHit * state.combo;
                    state.score += landBonus;
                    addFloatingText(player.laneX, 56, player.z + 20, `💥 BASS DROP! +${landBonus}`, '#00f3ff');
                }
            } else {
                const uc = Math.max(0, u);
                player.jumpY = 4 * 122 * uc * (1 - uc);
                airPitch = clamp(0.40 * (1 - 2 * uc), -0.24, 0.28);
            }
        }

        const sPrev = (getRoadX(shipAbsZ) - getRoadX(shipAbsZ - 60)) / 60;
        const sNext = (getRoadX(shipAbsZ + 60) - getRoadX(shipAbsZ)) / 60;
        const curvature = (sNext - sPrev) / 60;

        const effSteer = getEffectiveSteerMult();
        const maxSteerSpeed = 820 * effSteer;
        const limitX = ROAD_HALF_WIDTH - 62;
        const maxDriftVel = maxSteerSpeed * 0.22;
        const driftVel = clamp(-curvature * state.speed * 135, -maxDriftVel, maxDriftVel);

        // Sektor 5 (ASTRAL VOID): Przyciąganie boczne aktywnych Studni Grawitacyjnych (TURBO neutralizuje przyciąganie!)
        let gravityVel = 0;
        state.inGravityField = false;
        if (!state.turboActive && player.alive) {
            for (let gi = 0; gi < entities.length; gi++) {
                const ge = entities[gi];
                if (ge.kind !== 'GRAVITY_WELL') continue;
                const gRelZ = ge.absZ - state.worldZ;
                if (gRelZ > player.z - 40 && gRelZ < player.z + ge.pullRangeZ) {
                    state.inGravityField = true;
                    const prox = 1 - clamp(Math.abs(gRelZ - player.z) / ge.pullRangeZ, 0, 1);
                    const gDiff = ge.x - player.laneX;
                    const dirSign = Math.abs(gDiff) < 8 ? 0 : Math.sign(gDiff);
                    gravityVel += dirSign * (195 + prox * 175);
                }
            }
            gravityVel = clamp(gravityVel, -360, 360);
        }

        if (input.pointerActive) {
            const diff = input.pointerTargetX - player.laneX;
            player.vx = clamp(diff * 10.5 * effSteer, -maxSteerSpeed * 1.25, maxSteerSpeed * 1.25);
            player.laneX += (player.vx + driftVel * 0.35 + gravityVel * 0.82) * dt;
        } else {
            let dir = 0;
            if (input.left) dir -= 1;
            if (input.right) dir += 1;
            if (dir !== 0) {
                player.vx += dir * (3600 * effSteer) * dt;
                player.vx = clamp(player.vx, -maxSteerSpeed, maxSteerSpeed);
            } else {
                player.vx *= Math.pow(0.0009, dt);
            }
            player.laneX += (player.vx + driftVel + gravityVel) * dt;
        }

        // Twarde utrzymanie myśliwca w granicach energetycznych barier szosy + subtelne iskry przy otarciu
        let touchedCurb = 0;
        if (player.laneX <= -limitX) {
            player.laneX = -limitX;
            if (player.vx < 0) player.vx = 0;
            touchedCurb = -1;
        } else if (player.laneX >= limitX) {
            player.laneX = limitX;
            if (player.vx > 0) player.vx = 0;
            touchedCurb = 1;
        }

        if (touchedCurb !== 0 && state.curbSparkTimer <= 0) {
            state.curbSparkTimer = 0.055;
            spawnParticles3D(
                player.laneX + touchedCurb * 26,
                12,
                SHIP_REL_Z - 14,
                3,
                '#00f3ff',
                0.55
            );
            camera.shake = Math.max(camera.shake, 1.8);
        }

        // Lokalny przechył, pochylenie i lekki skręt dziobu względem ramki stycznej drogi (R, U, T)
        player.hoverPhase += dt * (state.turboActive ? 14 : 7);
        const effLatVel = player.vx + driftVel * 0.4;
        const targetRoll = clamp(-(effLatVel / maxSteerSpeed) * 0.52, -0.64, 0.64);
        player.roll += (targetRoll - player.roll) * Math.min(1, dt * 13);

        const targetPitch = player.airborne ? airPitch : (state.turboActive ? 0.055 : 0.012);
        player.pitch += (targetPitch - player.pitch) * Math.min(1, dt * 10);

        const targetYaw = clamp((player.vx / maxSteerSpeed) * 0.15, -0.18, 0.18);
        player.yaw += (targetYaw - player.yaw) * Math.min(1, dt * 11);

        // Synchronizacja pozycji 3D myśliwca oraz stycznej kamery pościgowej Look-At
        syncShipAndTangentCamera(dt, false);

        // Aktualizacja wstęg 3D ciągnących się za końcówkami skrzydeł w przestrzeni świata
        updateWingTrails(dt);

        // Generowanie nowych fal przeszkód na horyzoncie (większe odstępy = znacznie lepsza czytelność!)
        state.spawnTimer -= dt;
        if (state.spawnTimer <= 0) {
            const customGap = spawnWaveAtZ(FAR_Z, difficulty);
            if (customGap > 0) {
                state.spawnTimer = customGap / Math.max(420, state.baseSpeed);
            } else {
                const minGap = 445;
                const maxGap = 640 - difficulty * 110;
                const distGap = minGap + Math.random() * Math.max(80, maxGap - minGap);
                state.spawnTimer = distGap / Math.max(400, state.baseSpeed);
            }
        }

        // Aktualizacja obiektów zakotwiczonych w stałym absZ drogi i detekcja kolizji
        for (let i = entities.length - 1; i >= 0; i--) {
            if (i >= entities.length) i = entities.length - 1;
            if (i < 0) break;
            const e = entities[i];
            if (!e) continue;
            const prevZ = e.z;
            e.z = e.absZ - state.worldZ;
            if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt * 5.5);

            if (e.kind === 'COIN') {
                e.rot += dt * 3.5;
                const passiveRange = upgrades.magnet > 0 ? (115 + upgrades.magnet * 135) : 0;
                const magnetRange = state.magnetTimer > 0 ? 720 : passiveRange;
                if (magnetRange > 0 && player.alive && e.z > player.z - 25 && e.z < player.z + magnetRange) {
                    const pullFactor = clamp(1 - (e.z - player.z) / magnetRange, 0.22, 1);
                    const pullStrength = state.magnetTimer > 0 ? 1.0 : (0.55 + upgrades.magnet * 0.15);
                    const pullRate = Math.min(1, dt * (7.5 + pullFactor * 14) * pullStrength);
                    e.x += (player.laneX - e.x) * pullRate;
                    e.y += ((24 + player.jumpY) - e.y) * Math.min(1, dt * 8);
                    if (e.z < player.z + 220) {
                        e.absZ -= state.speed * 0.38 * pullStrength * dt;
                        e.z = e.absZ - state.worldZ;
                    }
                }
            } else if (e.kind === 'POWERUP' || e.kind === 'AIR_RING' || e.kind === 'PHASE_GATE' || e.kind === 'GRAVITY_WELL') {
                e.rot += dt * 2.6;
            } else if (e.kind === 'OBSTACLE' && e.type === 'SPIKED') {
                e.rot += dt * 1.6;
            } else if (e.kind === 'VAULT_DRONE') {
                e.absZ += e.forwardSpeed * dt;
                if (e.absZ > state.worldZ + FAR_Z - 40) {
                    e.absZ = state.worldZ + FAR_Z - 40;
                }
                e.z = e.absZ - state.worldZ;
                e.phase += dt * 1.85;
                e.x = Math.sin(e.phase) * 300;
                e.rot += dt * 3.0;
            } else if (e.kind === 'POLICE_SCANNER') {
                e.phase += dt * 1.95;
                e.x = Math.sin(e.phase) * 310;
            } else if (e.kind === 'ASTRAL_METEOR') {
                e.rot += dt * 3.4;
                const span = Math.max(300, e.spawnSpanZ || 1800);
                const prog = clamp(1 - (e.z - player.z) / span, 0, 1.12);
                e.x = e.startX + (e.impactX - e.startX) * Math.min(1, prog);
                e.y = 165 + (30 - 165) * Math.min(1, prog);
            }

            // Sektor 4: Rytmiczne przełączanie stanu Bloków Glitch co 2 ćwierćnuty (zielony = wrażliwy, czerwony = zapora)
            if (e.kind === 'OBSTACLE' && e.isGlitch) {
                const glitchOpen = (Math.floor(((audio.quarterBeat || 0) + (e.beatOffset || 0)) / 2) % 2) === 0;
                e.destructible = glitchOpen;
            }

            if (e.kind === 'WARP_GATE_RIB') {
                e.rot += dt * 1.15;
                if (e.z < -250) entities.splice(i, 1);
                continue;
            }

            if (e.kind === 'ARCH' || e.kind === 'TUNNEL_RIB') {
                if (e.z < -220) entities.splice(i, 1);
                continue;
            }

            if (e.kind === 'OBSTACLE' && e.type === 'SLIDER') {
                e.phase += dt * 2.4;
                e.x = clamp(e.baseX + Math.sin(e.phase) * 140, -limitX, limitX);
            }

            const inZWindow = (e.z <= player.z + 44 && prevZ >= player.z - 40) || Math.abs(e.z - player.z) < 40;

            if (inZWindow && player.alive) {
                const dx = Math.abs(e.x - player.laneX);

                if (e.kind === 'RAMP') {
                    if (!e.triggered && !player.airborne && dx < e.radius + 14) {
                        e.triggered = true;
                        player.airborne = true;
                        player.jumpStartZ = e.absZ - 32;
                        player.jumpSpanZ = 820;
                        player.jumpY = 18;
                        player.airRingsHit = 0;
                        audio.setAirborne(true);
                        audio.playJumpLaunch();
                        camera.shake = Math.max(camera.shake, 5);
                        addFloatingText(player.laneX, 64, player.z + 24, '▲ SKOK WYSOKOŚCIOWY!', '#00f3ff');
                    }
                } else if (e.kind === 'AIR_RING') {
                    const shipCenterY = 18 + player.jumpY;
                    if (dx < e.radius + ship.hitRadius + 24 && Math.abs(shipCenterY - e.y) < 64) {
                        player.airRingsHit++;
                        state.combo = Math.min(12, state.combo + 1);
                        state.maxCombo = Math.max(state.maxCombo, state.combo);
                        state.comboTimer = getEffectiveComboDuration() + 0.2;
                        const ringPts = 320 * state.combo * turboMult;
                        state.score += ringPts;
                        addCredits(12);
                        if (!state.turboActive) state.turboCharge = Math.min(100, state.turboCharge + 14 * turboGainMult);
                        state.plasmaCharge = Math.min(100, state.plasmaCharge + 24);
                        audio.playAirRing(e.ringIdx);
                        spawnParticles3D(e.x, e.y, e.z, 8, '#00f3ff', 0.9);
                        addFloatingText(e.x, e.y + 18, e.z, `◎ PIERŚCIEŃ +${ringPts}`, '#80f8ff');
                        entities.splice(i, 1);
                        continue;
                    }
                } else if (e.kind === 'BOOST_PAD') {
                    if (!e.triggered && player.jumpY < 32 && dx < e.radius + 14) {
                        e.triggered = true;
                        state.boostPadTimer = 2.0;
                        state.invulnTimer = Math.max(state.invulnTimer, 0.55);
                        if (!state.turboActive) state.turboCharge = Math.min(100, state.turboCharge + 30 * turboGainMult);
                        state.plasmaCharge = Math.min(100, state.plasmaCharge + 55);
                        const boostPts = 300 * state.combo * turboMult;
                        state.score += boostPts;
                        addCredits(12);
                        state.flashAlpha = 0.14;
                        state.flashColor = '#32ff6e';
                        camera.shake = Math.max(camera.shake, 5.5);
                        audio.playBoostRiser();
                        addFloatingText(player.laneX, 54, player.z + 22, `⚡ DOPALACZ PASOWY! +${boostPts}`, '#32ff6e');
                    }
                } else if (e.kind === 'COIN') {
                    const pickupExtra = state.magnetTimer > 0 ? 48 : (14 + upgrades.magnet * 10);
                    if (player.jumpY < 48 && dx < e.radius + ship.hitRadius + pickupExtra) {
                        state.combo = Math.min(12, state.combo + 1);
                        state.maxCombo = Math.max(state.maxCombo, state.combo);
                        state.comboTimer = getEffectiveComboDuration();

                        if (state.combo >= 10 && !state.comboShieldAwarded && state.shields < maxSh) {
                            state.comboShieldAwarded = true;
                            regenerateOneShield('COMBO x10: +1 OSŁONA!');
                        }

                        const coinMult = 1 + upgrades.magnet * 0.20;
                        const gained = Math.round(95 * state.combo * turboMult * coinMult);
                        state.score += gained;
                        addCredits(6 * coinMult);

                        if (!state.turboActive) {
                            state.turboCharge = Math.min(100, state.turboCharge + 8.5 * turboGainMult);
                        }
                        state.plasmaCharge = Math.min(100, state.plasmaCharge + 15);

                        // Brak wyskakujących napisów przy zwykłych monetach = przejrzysty tor przed dziobem!
                        spawnParticles3D(e.x, e.y, e.z, 6, '#ffd54f', 0.75);
                        audio.playCollect(state.combo);

                        entities.splice(i, 1);
                        continue;
                    }
                } else if (e.kind === 'POWERUP') {
                    if (player.jumpY < 62 && dx < e.radius + ship.hitRadius + 22) {
                        const puScore = 350 * state.combo * turboMult;
                        state.score += puScore;
                        state.combo = Math.min(12, state.combo + 1);
                        state.maxCombo = Math.max(state.maxCombo, state.combo);
                        state.comboTimer = getEffectiveComboDuration() + 0.5;
                        applyPowerupEffect(e.powerType, e.x, e.z);
                        entities.splice(i, 1);
                        continue;
                    }
                } else if (e.kind === 'OBSTACLE') {
                    // W trakcie wysokiego lotu ze skoczni (jumpY > 56) myśliwiec przelatuje bezpiecznie ponad przeszkodami!
                    if (player.jumpY > 56) {
                        if (!e.nearMissed && dx < e.radius + 45 && e.z <= player.z) {
                            e.nearMissed = true;
                            state.score += 120 * state.combo;
                        }
                    } else if (state.phaseShiftTimer > 0) {
                        // Tryb Przenikania Fazowego (Duch Matrycy): myśliwiec przenika na wylot przez każdą przeszkodę!
                        if (!e.phasePassed && dx < e.radius + ship.hitRadius + 10) {
                            e.phasePassed = true;
                            const phPts = 220 * state.combo * turboMult;
                            const phCred = addCredits(10);
                            state.score += phPts;
                            spawnParticles3D(e.x, 34, e.z, 8, '#00ffaa', 0.95);
                            audio.playPhasePass();
                            addFloatingText(player.laneX, 62, player.z + 18, `👻 PRZENIKNIĘCIE! +${phCred} ₵`, '#00ffaa');
                        }
                    } else {
                        const hitDist = e.radius + ship.hitRadius;
                        if (dx < hitDist) {
                            if (state.turboActive || state.boostPadTimer > 1.45) {
                                const smashPts = 250 * state.combo;
                                state.score += smashPts;
                                addCredits(6);
                                camera.shake = 10;
                                const smashRgb = e.destructible ? [0, 240, 115] : [60, 68, 92];
                                spawnDebris3D(e.x, 55, e.z, 14, smashRgb, [255, 220, 90], 1.15);
                                entities.splice(i, 1);
                                if (e.isChainReactor) {
                                    const ch = triggerChainDetonation(e, turboMult, turboGainMult);
                                    addFloatingText(e.x, 76, e.z, `💥 ŁAŃCUCH x${ch.chained + 1}! +${ch.bonusCreds + 14} ₵`, '#ffd54f');
                                } else {
                                    spawnShockwave3D(e.x, e.z, [255, 204, 0], 220, 0.38, 16);
                                    addFloatingText(e.x, 68, e.z, `STARANOWANO! +${smashPts}`, '#ffcc00');
                                    audio.playSmash();
                                }
                                continue;
                            } else if (state.invulnTimer <= 0) {
                                entities.splice(i, 1);
                                handleObstacleHit(e);
                                if (state.mode !== 'PLAYING') return;
                                continue;
                            }
                        } else if (!e.nearMissed && dx < hitDist + 56 && e.z <= player.z) {
                            e.nearMissed = true;
                            const nearPts = 150 * state.combo * turboMult;
                            state.score += nearPts;
                            addCredits(5);
                            state.combo = Math.min(12, state.combo + 1);
                            state.maxCombo = Math.max(state.maxCombo, state.combo);
                            state.comboTimer = getEffectiveComboDuration();
                            if (state.combo >= 10 && !state.comboShieldAwarded && state.shields < maxSh) {
                                state.comboShieldAwarded = true;
                                regenerateOneShield('COMBO x10: +1 OSŁONA!');
                            }
                            if (!state.turboActive) {
                                state.turboCharge = Math.min(100, state.turboCharge + 14 * turboGainMult);
                            }
                            state.plasmaCharge = Math.min(100, state.plasmaCharge + 18);
                            addFloatingText(player.laneX, 58, player.z + 16, `BLISKO! +${nearPts}`, '#00f3ff');
                            audio.playNearMiss();
                        }
                    }
                                } else if (e.kind === 'VAULT_DRONE') {
                    // Staranowanie Drona Skarbcowego na TURBO daje pełny Jackpot!
                    if ((state.turboActive || state.boostPadTimer > 1.3) && dx < e.radius + ship.hitRadius + 10) {
                        const jpCred = addCredits(65 * state.cycle);
                        state.score += 850 * state.combo * turboMult;
                        spawnDebris3D(e.x, e.y, e.z, 20, [255, 195, 25], [255, 255, 200], 1.35);
                        spawnShockwave3D(e.x, e.z, [255, 215, 60], 250, 0.44, 18);
                        audio.playVaultJackpot();
                        addFloatingText(e.x, 78, e.z, `💰 SKARBIEC ROZBITY! +${jpCred} ₵`, '#ffd54f');
                        entities.splice(i, 1);
                        continue;
                    }
                } else if (e.kind === 'LASER_BARRIER') {
                    if (player.jumpY <= 58 && player.laneX >= e.leftX - 18 && player.laneX <= e.rightX + 18) {
                        if (state.phaseShiftTimer > 0) {
                            if (!e.phasePassed) {
                                e.phasePassed = true;
                                const phCred = addCredits(12);
                                audio.playPhasePass();
                                addFloatingText(player.laneX, 62, e.z, `👻 PRZENIKNIĘCIE! +${phCred} ₵`, '#00ffaa');
                            }
                        } else if (state.turboActive || state.boostPadTimer > 1.45) {
                            const sCred = addCredits(15);
                            state.score += 300 * state.combo;
                            spawnDebris3D(player.laneX, 45, e.z, 14, [0, 225, 255], [255, 80, 140], 1.2);
                            audio.playSmash();
                            addFloatingText(player.laneX, 68, e.z, `BARIERA PRZEBICIE! +${sCred} ₵`, '#00f3ff');
                            entities.splice(i, 1);
                            continue;
                        } else if (state.invulnTimer <= 0) {
                            entities.splice(i, 1);
                            handleObstacleHit({ x: player.laneX, z: e.z });
                            if (state.mode !== 'PLAYING') return;
                            continue;
                        }
                    }
                } else if (e.kind === 'POLICE_SCANNER') {
                    if (!e.drained && player.jumpY < 74 && !state.turboActive && state.phaseShiftTimer <= 0 && dx < e.radius + ship.hitRadius * 0.55) {
                        e.drained = true;
                        state.plasmaCharge = Math.max(0, state.plasmaCharge - 38);
                        state.turboCharge = Math.max(0, state.turboCharge - 15);
                        state.flashAlpha = 0.16;
                        state.flashColor = '#00e5ff';
                        camera.shake = Math.max(camera.shake, 4);
                        audio.playScannerDrain();
                        addFloatingText(player.laneX, 62, player.z + 18, '📡 SKANER: -38% PLAZMY!', '#00e5ff');
                    }
                } else if (e.kind === 'MAGMA_GEYSER') {
                    const beatPhase = ((audio.quarterBeat || 0) + (e.beatOffset || 0)) % 4;
                    const isErupting = (beatPhase === 3);
                    if (isErupting && player.jumpY < 85 && state.phaseShiftTimer <= 0) {
                        if (dx < e.radius + ship.hitRadius - 4) {
                            if (state.turboActive || state.boostPadTimer > 1.45) {
                                addCredits(18);
                                spawnParticles3D(e.x, 50, e.z, 10, '#ffcc00', 1.1);
                                entities.splice(i, 1);
                                continue;
                            } else if (state.invulnTimer <= 0) {
                                entities.splice(i, 1);
                                handleObstacleHit(e);
                                if (state.mode !== 'PLAYING') return;
                                continue;
                            }
                        }
                    } else if (!e.skimmed && dx < e.radius + 32 && e.z <= player.z) {
                        e.skimmed = true;
                        const gCred = addCredits(8);
                        state.score += 140 * state.combo;
                        addFloatingText(e.x, 48, player.z + 14, `🔥 RYTM RDZENIA! +${gCred} ₵`, '#ffab40');
                    }
                } else if (e.kind === 'PHASE_GATE') {
                    if (!e.triggered && player.jumpY < 68 && dx < e.radius + ship.hitRadius + 14) {
                        e.triggered = true;
                        state.phaseShiftTimer = 2.6;
                        state.combo = Math.min(12, state.combo + 1);
                        state.maxCombo = Math.max(state.maxCombo, state.combo);
                        state.comboTimer = getEffectiveComboDuration();
                        const pCred = addCredits(16);
                        state.score += 300 * state.combo * turboMult;
                        state.flashAlpha = 0.16;
                        state.flashColor = '#00ffaa';
                        spawnParticles3D(player.laneX, 26, player.z + 10, 10, '#00ffaa', 1.05);
                        audio.playPhaseTeleport();
                        addFloatingText(player.laneX, 64, player.z + 20, `👻 PRZENIKANIE FAZOWE (2.6s)! +${pCred} ₵`, '#00ffaa');
                    }
                } else if (e.kind === 'GRAVITY_WELL') {
                    if (player.jumpY < 58 && dx < e.radius + ship.hitRadius * 0.65 && state.phaseShiftTimer <= 0) {
                        if (!state.turboActive && state.invulnTimer <= 0) {
                            entities.splice(i, 1);
                            handleObstacleHit(e);
                            if (state.mode !== 'PLAYING') return;
                            continue;
                        }
                    } else if (!e.slingshotAwarded && dx < 240 && e.z <= player.z) {
                        e.slingshotAwarded = true;
                        const slCred = addCredits(15);
                        state.score += 240 * state.combo * turboMult;
                        if (!state.turboActive) {
                            state.turboCharge = Math.min(100, state.turboCharge + 18 * turboGainMult);
                        }
                        audio.playNearMiss();
                        addFloatingText(player.laneX, 58, player.z + 18, `🌀 ASYSTA GRAWITACYJNA! +${slCred} ₵`, '#ffd54f');
                    }
                } else if (e.kind === 'ASTRAL_METEOR') {
                    const shipCenterY = 18 + player.jumpY;
                    if (Math.abs(shipCenterY - e.y) < 48 && state.phaseShiftTimer <= 0) {
                        const hitDist = e.radius + ship.hitRadius - 6;
                        if (dx < hitDist) {
                            if (state.turboActive || state.boostPadTimer > 1.45) {
                                const mCred = addCredits(22);
                                state.score += 380 * state.combo;
                                spawnDebris3D(e.x, e.y, e.z, 16, [255, 195, 55], [180, 110, 255], 1.25);
                                audio.playSmash();
                                addFloatingText(e.x, 66, e.z, `☄️ METEOR ROZBITY! +${mCred} ₵`, '#ffd54f');
                                entities.splice(i, 1);
                                continue;
                            } else if (state.invulnTimer <= 0) {
                                entities.splice(i, 1);
                                handleObstacleHit(e);
                                if (state.mode !== 'PLAYING') return;
                                continue;
                            }
                        } else if (!e.nearMissed && dx < hitDist + 56 && e.z <= player.z) {
                            e.nearMissed = true;
                            addCredits(15);
                            audio.playNearMiss();
                        }
                    }
                }
            }

            if (e.z < -120) {
                entities.splice(i, 1);
            }
        }

        // Faza 3 + Etap 2B: Ruch pocisków plazmowych (w tym skośnych wiązek Trójzębu) i detekcja trafień
        for (let b = projectiles3D.length - 1; b >= 0; b--) {
            const bolt = projectiles3D[b];
            bolt.prevAbsZ = bolt.absZ;
            bolt.absZ += bolt.speed * dt;
            if (bolt.vx) {
                bolt.laneX += bolt.vx * dt;
            }
            bolt.life -= dt;

            const relZ = bolt.absZ - state.worldZ;
            if (bolt.life <= 0 || relZ > FAR_Z + 60 || Math.abs(bolt.laneX) > ROAD_HALF_WIDTH + 90) {
                projectiles3D.splice(b, 1);
                continue;
            }

            let boltConsumed = false;

            // Detekcja trafień plazmą w aktywnego Bossa (w tym w boczne Generatory OMEGA-III oraz Pylony CHRONOS PRIME!)
            if (boss.active) {
                const bossAbsZ = state.worldZ + boss.relZ;
                if (bossAbsZ >= bolt.prevAbsZ - 48 && bossAbsZ <= bolt.absZ + 48) {
                    const baseDmg = bolt.dmg || 1;
                    const hitDmg = bolt.isOverclock ? baseDmg * 2 : baseDmg;

                    if (bossHasWingGenerators(boss.tier) && (boss.leftWingHp > 0 || boss.rightWingHp > 0)) {
                        const wOff = getBossWingOffset(boss.tier);
                        const leftX = boss.x - wOff;
                        const rightX = boss.x + wOff;
                        const partName = boss.tier === 6 ? 'PYLON' : 'GENERATOR';

                        if (boss.leftWingHp > 0 && Math.abs(bolt.laneX - leftX) <= 70) {
                            boss.leftWingHp = Math.max(0, boss.leftWingHp - hitDmg);
                            boss.leftFlash = 1.0;
                            state.score += 140 * state.combo;
                            spawnParticles3D(leftX, boss.y, boss.relZ - 20, 10, '#00ff88', 1.0);
                            if (boss.leftWingHp === 0) {
                                spawnDebris3D(leftX, boss.y, boss.relZ, 18, [255, 70, 30], [0, 255, 136], 1.35);
                                spawnShockwave3D(leftX, boss.relZ, [0, 255, 136], 210, 0.4, 16);
                                const gCred = addCredits((boss.tier === 6 ? 110 : 80) * state.cycle);
                                addFloatingText(leftX, boss.y + 45, boss.relZ, `LEWY ${partName} ZNISZCZONY! +${gCred} ₵`, '#00ff88');
                                audio.playShatter(state.combo);
                            } else {
                                audio.playBossHit(false);
                            }
                            syncBossHUD();
                            boltConsumed = true;
                        } else if (boss.rightWingHp > 0 && Math.abs(bolt.laneX - rightX) <= 70) {
                            boss.rightWingHp = Math.max(0, boss.rightWingHp - hitDmg);
                            boss.rightFlash = 1.0;
                            state.score += 140 * state.combo;
                            spawnParticles3D(rightX, boss.y, boss.relZ - 20, 10, '#00ff88', 1.0);
                            if (boss.rightWingHp === 0) {
                                spawnDebris3D(rightX, boss.y, boss.relZ, 18, [255, 70, 30], [0, 255, 136], 1.35);
                                spawnShockwave3D(rightX, boss.relZ, [0, 255, 136], 210, 0.4, 16);
                                const gCred = addCredits((boss.tier === 6 ? 110 : 80) * state.cycle);
                                addFloatingText(rightX, boss.y + 45, boss.relZ, `PRAWY ${partName} ZNISZCZONY! +${gCred} ₵`, '#00ff88');
                                audio.playShatter(state.combo);
                            } else {
                                audio.playBossHit(false);
                            }
                            syncBossHUD();
                            boltConsumed = true;
                        } else if (Math.abs(bolt.laneX - boss.x) <= 80) {
                            boss.hitFlash = 0.5;
                            audio.playRicochet();
                            addFloatingText(boss.x, boss.y + 52, boss.relZ, `TARCZA! CELUJ W ${boss.tier === 6 ? 'PYLONY' : 'SKRZYDŁA'}!`, '#ff9100');
                            boltConsumed = true;
                        }

                        if (boltConsumed && boss.leftWingHp === 0 && boss.rightWingHp === 0 && boss.hp === boss.maxHp) {
                            showZoneBanner('TARCZA PRZEŁAMANA!', 'RDZEŃ ODSŁONIĘTY • PEŁNY OGIEŃ!');
                        }
                    } else {
                        const coreRadius = boss.tier === 6 ? 92 : (boss.tier === 4 ? 86 : (boss.tier === 2 ? 78 : 70));
                        if (Math.abs(bolt.laneX - boss.x) <= coreRadius) {
                            boss.hp = Math.max(0, boss.hp - hitDmg);
                            boss.hitFlash = 1.0;
                            state.score += 160 * state.combo;
                            if (!state.turboActive) {
                                state.turboCharge = Math.min(100, state.turboCharge + 4.5 * turboGainMult);
                            }
                            spawnParticles3D(bolt.laneX, boss.y, boss.relZ - 24, 8, '#ffcc00', 1.0);
                            audio.playBossHit(boss.hp <= 0);
                            syncBossHUD();
                            boltConsumed = true;

                            if (boss.hp <= 0) {
                                defeatSectorBoss();
                            }
                        }
                    }
                }
            }

            if (boltConsumed) {
                projectiles3D.splice(b, 1);
                continue;
            }

            for (let i = entities.length - 1; i >= 0; i--) {
                if (i >= entities.length) i = entities.length - 1;
                if (i < 0) break;
                const e = entities[i];
                if (!e || bolt.lastHitObs === e) continue;

                // 1) Sektor 1: Ostrzał Drona Skarbcowego (każde trafienie rozsypuje monety, rozbicie daje Jackpot!)
                if (e.kind === 'VAULT_DRONE') {
                    if (e.absZ >= bolt.prevAbsZ - 46 && e.absZ <= bolt.absZ + 46 && Math.abs(bolt.laneX - e.x) <= e.radius + 26) {
                        const hitDmg = (bolt.dmg || 1) * (bolt.isOverclock ? 2 : 1);
                        e.hp -= hitDmg;
                        e.hitFlash = 1.0;
                        bolt.lastHitObs = e;
                        const hitRelZ = e.absZ - state.worldZ;

                        // Rozsypanie złotych monet na asfalt za dronem przy trafieniu
                        const dropLane = clamp(Math.round(e.x / 180) * 180, -360, 360);
                        entities.push({
                            kind: 'COIN',
                            x: dropLane,
                            y: 36,
                            absZ: e.absZ - 58,
                            z: hitRelZ - 58,
                            radius: 36,
                            rot: Math.random() * 3
                        });

                        if (e.hp <= 0) {
                            state.combo = Math.min(12, state.combo + 1);
                            state.maxCombo = Math.max(state.maxCombo, state.combo);
                            state.comboTimer = getEffectiveComboDuration();
                            const jpCred = addCredits(65 * state.cycle);
                            state.score += 850 * state.combo * turboMult;
                            if (!state.turboActive) state.turboCharge = Math.min(100, state.turboCharge + 18 * turboGainMult);

                            for (const cShift of [-180, 180]) {
                                const cLane = clamp(dropLane + cShift, -360, 360);
                                entities.push({
                                    kind: 'COIN',
                                    x: cLane,
                                    y: 36,
                                    absZ: e.absZ - 20,
                                    z: hitRelZ - 20,
                                    radius: 36,
                                    rot: 0.6
                                });
                            }
                            spawnDebris3D(e.x, e.y, hitRelZ, 22, [255, 196, 25], [255, 250, 195], 1.4);
                            spawnParticles3D(e.x, e.y, hitRelZ, 18, '#ffd54f', 1.2);
                            spawnShockwave3D(e.x, hitRelZ, [255, 215, 60], 260, 0.45, 20);
                            camera.shake = Math.max(camera.shake, 8.5);
                            audio.playVaultJackpot();
                            addFloatingText(e.x, 82, hitRelZ, `💰 SKARBIEC ROZBITY! +${jpCred} ₵`, '#ffd54f');
                            entities.splice(i, 1);
                        } else {
                            addCredits(8);
                            state.score += 140 * state.combo;
                            spawnParticles3D(e.x, e.y, hitRelZ - 16, 8, '#ffd54f', 0.95);
                            audio.playCollect(state.combo);
                        }
                        boltConsumed = true;
                        break;
                    }
                    continue;
                }

                // 2) Sektor 2: Trafienie w Boczny Emiter Bariery Laserowej wyłącza całą barierę!
                if (e.kind === 'LASER_BARRIER') {
                    if (e.absZ >= bolt.prevAbsZ - 38 && e.absZ <= bolt.absZ + 38 && bolt.heightY <= 98) {
                        const hitLeft = Math.abs(bolt.laneX - e.leftX) <= 56;
                        const hitRight = Math.abs(bolt.laneX - e.rightX) <= 56;
                        const hitRelZ = e.absZ - state.worldZ;
                        if (hitLeft || hitRight || upgrades.pierce >= 2) {
                            const emX = hitLeft ? e.leftX : (hitRight ? e.rightX : bolt.laneX);
                            state.combo = Math.min(12, state.combo + 1);
                            state.maxCombo = Math.max(state.maxCombo, state.combo);
                            state.comboTimer = getEffectiveComboDuration();
                            const bCred = addCredits(18);
                            state.score += 340 * state.combo * turboMult;
                            if (!state.turboActive) state.turboCharge = Math.min(100, state.turboCharge + 14 * turboGainMult);
                            spawnDebris3D(emX, 46, hitRelZ, 18, [0, 225, 255], [255, 255, 255], 1.25);
                            spawnShockwave3D(emX, hitRelZ, [0, 243, 255], 225, 0.42, 16);
                            audio.playShatter(state.combo);
                            addFloatingText(e.x, 82, hitRelZ, `🔌 BARIERA WYŁĄCZONA! +${bCred} ₵`, '#00f3ff');
                            entities.splice(i, 1);
                            if (bolt.pierceLeft && bolt.pierceLeft > 0) {
                                bolt.pierceLeft--;
                                continue;
                            }
                            boltConsumed = true;
                            break;
                        } else if (bolt.laneX > e.leftX && bolt.laneX < e.rightX) {
                            e.hitFlash = 1.0;
                            spawnParticles3D(bolt.laneX, 42, hitRelZ - 12, 6, '#ff4081', 0.85);
                            audio.playRicochet();
                            boltConsumed = true;
                            break;
                        }
                    }
                    continue;
                }

                // 3) Sektor 5: Zestrzelenie Skośnego Meteorytu Astralnego w locie za podwójne kredyty!
                if (e.kind === 'ASTRAL_METEOR') {
                    if (e.absZ >= bolt.prevAbsZ - 46 && e.absZ <= bolt.absZ + 46) {
                        if (Math.abs(bolt.laneX - e.x) <= e.radius + 32 && Math.abs(bolt.heightY - e.y) <= 135) {
                            const hitRelZ = e.absZ - state.worldZ;
                            state.combo = Math.min(12, state.combo + 1);
                            state.maxCombo = Math.max(state.maxCombo, state.combo);
                            state.comboTimer = getEffectiveComboDuration();
                            const mCred = addCredits(22);
                            state.score += 380 * state.combo * turboMult;
                            if (!state.turboActive) state.turboCharge = Math.min(100, state.turboCharge + 14 * turboGainMult);
                            spawnDebris3D(e.x, e.y, hitRelZ, 20, [255, 205, 65], [175, 110, 255], 1.35);
                            spawnParticles3D(e.x, e.y, hitRelZ, 16, '#ffd54f', 1.15);
                            spawnShockwave3D(e.x, hitRelZ, [255, 208, 65], 230, 0.42, 16);
                            camera.shake = Math.max(camera.shake, 7.5);
                            audio.playShatter(state.combo);
                            addFloatingText(e.x, e.y + 32, hitRelZ, `☄️ METEOR ROZBITY! +${mCred} ₵`, '#ffd54f');
                            entities.splice(i, 1);
                            if (bolt.pierceLeft && bolt.pierceLeft > 0) {
                                bolt.pierceLeft--;
                                continue;
                            }
                            boltConsumed = true;
                            break;
                        }
                    }
                    continue;
                }

                if (e.kind !== 'OBSTACLE') continue;

                if (e.absZ >= bolt.prevAbsZ - 34 && e.absZ <= bolt.absZ + 34) {
                    if (Math.abs(bolt.laneX - e.x) <= e.radius + 26 && bolt.heightY <= e.height + 26) {
                        const hitRelZ = e.absZ - state.worldZ;
                        if (e.destructible) {
                            state.combo = Math.min(12, state.combo + 1);
                            state.maxCombo = Math.max(state.maxCombo, state.combo);
                            state.comboTimer = getEffectiveComboDuration();
                            if (state.combo >= 10 && !state.comboShieldAwarded && state.shields < maxSh) {
                                state.comboShieldAwarded = true;
                                regenerateOneShield('COMBO x10: +1 OSŁONA!');
                            }

                            const destroyPts = (e.isGlitch ? 260 : 180) * state.combo * turboMult;
                            state.score += destroyPts;
                            const baseCred = addCredits(e.isGlitch ? 14 : 7);
                            if (!state.turboActive) {
                                state.turboCharge = Math.min(100, state.turboCharge + 10 * turboGainMult);
                            }

                            spawnDebris3D(e.x, 56, hitRelZ, 24, e.isChainReactor ? [255, 200, 40] : [0, 235, 115], [165, 255, 210], 1.32);
                            spawnParticles3D(e.x, 48, hitRelZ, 28, e.isChainReactor ? '#ffd54f' : '#00ff88', 1.28);
                            spawnTransientLight3D(e.x, 52, hitRelZ, [0, 255, 136], 520, 1.55, 0.44);

                            entities.splice(i, 1);

                            if (e.isChainReactor) {
                                const ch = triggerChainDetonation(e, turboMult, turboGainMult);
                                camera.shake = Math.max(camera.shake, 11);
                                addFloatingText(e.x, 86, hitRelZ, `💥 ŁAŃCUCH x${ch.chained + 1}! +${baseCred + ch.bonusCreds} ₵`, '#ffd54f');
                            } else {
                                spawnShockwave3D(e.x, hitRelZ, [0, 255, 136], 230, 0.46, 18);
                                if (hitRelZ > player.z + 280 && state.powerupWaveCooldown > 4 && Math.random() < 0.055) {
                                    state.powerupWaveCooldown += 5;
                                    entities.push({
                                        kind: 'POWERUP',
                                        powerType: pickSmartPowerupType(),
                                        x: e.x,
                                        y: 48,
                                        absZ: e.absZ,
                                        z: hitRelZ,
                                        radius: 54,
                                        rot: 0
                                    });
                                    addFloatingText(e.x, 96, hitRelZ, `⚡ WYPADŁ POWER-UP!`, '#ff66ff');
                                } else if (e.isGlitch) {
                                    addFloatingText(e.x, 78, hitRelZ, `GLITCH PRZEŁAMANY! +${baseCred} ₵`, '#00ffaa');
                                } else {
                                    addFloatingText(e.x, 78, hitRelZ, `ROZBITO! +${destroyPts}`, '#00ff88');
                                }
                                camera.shake = Math.max(camera.shake, 7.5);
                                audio.playShatter(state.combo);
                            }

                            // Głowice Przebijające (Poz. 1+): wiązka przebija rozbity zielony reaktor i leci dalej!
                            if (bolt.pierceLeft && bolt.pierceLeft > 0) {
                                bolt.pierceLeft--;
                                continue;
                            }
                            boltConsumed = true;
                            break;
                        } else if (upgrades.pierce >= 2) {
                            // Głowice Przebijające Poz. 2 (Łamacz Pancerza): kruszenie pancernych monolitów i ślizgaczy!
                            const dmgAmt = (bolt.dmg || 1) * (bolt.isOverclock ? 2 : 1) * (upgrades.pierce >= 3 ? 2 : 1);
                            if (e.armorHp === undefined) e.armorHp = 3;
                            e.armorHp -= dmgAmt;
                            e.hitFlash = 1.0;
                            bolt.lastHitObs = e;

                            if (e.armorHp <= 0) {
                                state.combo = Math.min(12, state.combo + 1);
                                state.maxCombo = Math.max(state.maxCombo, state.combo);
                                state.comboTimer = getEffectiveComboDuration();
                                const armorPts = 260 * state.combo * turboMult;
                                state.score += armorPts;
                                const armCred = addCredits(12);
                                if (!state.turboActive) {
                                    state.turboCharge = Math.min(100, state.turboCharge + 12 * turboGainMult);
                                }
                                spawnDebris3D(e.x, 58, hitRelZ, 24, [82, 94, 128], [255, 190, 75], 1.35);
                                spawnParticles3D(e.x, 50, hitRelZ, 22, '#ffb300', 1.2);
                                spawnShockwave3D(e.x, hitRelZ, [255, 175, 40], 235, 0.44, 18);
                                addFloatingText(e.x, 82, hitRelZ, `PANCERZ ROZBITY! +${armCred} ₵`, '#ffb300');
                                camera.shake = Math.max(camera.shake, 8.5);
                                audio.playShatter(state.combo);
                                audio.playSmash();
                                entities.splice(i, 1);
                            } else {
                                spawnParticles3D(e.x, 46, hitRelZ - 16, 8, '#ffab00', 0.95);
                                audio.playBossHit(false);
                            }
                            boltConsumed = true;
                            break;
                        } else {
                            // Standardowy rykoszet od pancernej przeszkody
                            e.hitFlash = 1.0;
                            spawnParticles3D(e.x, 44, hitRelZ - 16, 6, '#ff9100', 0.85);
                            audio.playRicochet();
                            boltConsumed = true;
                            break;
                        }
                    }
                }
            }

            if (boltConsumed) {
                projectiles3D.splice(b, 1);
            }
        }

        // Skaner celownika 3D (Target-Lock): namierza odsłonięte moduły Bossa, reaktory oraz (z Łamaczem Pancerza) pancerne przeszkody
        state.lockedTarget = null;
        state.aimWarningArmor = false;
        if (player.alive) {
            let bestRelZ = Infinity;
            let nearestInCorridor = null;

            if (boss.active) {
                const bAbsZ = state.worldZ + boss.relZ;
                if (bossHasWingGenerators(boss.tier) && (boss.leftWingHp > 0 || boss.rightWingHp > 0)) {
                    const wOff = getBossWingOffset(boss.tier);
                    const lx = boss.x - wOff;
                    const rx = boss.x + wOff;
                    if (boss.leftWingHp > 0 && Math.abs(player.laneX - lx) <= 74) {
                        nearestInCorridor = { destructible: true, x: lx, absZ: bAbsZ, z: boss.relZ, radius: 52, height: boss.y + 42, isBossPart: true };
                        bestRelZ = boss.relZ;
                    } else if (boss.rightWingHp > 0 && Math.abs(player.laneX - rx) <= 74) {
                        nearestInCorridor = { destructible: true, x: rx, absZ: bAbsZ, z: boss.relZ, radius: 52, height: boss.y + 42, isBossPart: true };
                        bestRelZ = boss.relZ;
                    } else if (Math.abs(player.laneX - boss.x) <= 78) {
                        state.aimWarningArmor = true;
                    }
                } else if (Math.abs(player.laneX - boss.x) <= 86) {
                    nearestInCorridor = { destructible: true, x: boss.x, absZ: bAbsZ, z: boss.relZ, radius: 66, height: boss.y + 54, isBossPart: true };
                    bestRelZ = boss.relZ;
                }
            }

            for (let i = 0; i < entities.length; i++) {
                const e = entities[i];
                if (e.z <= player.z + 45 || e.z >= 1850) continue;

                if (e.kind === 'VAULT_DRONE' || e.kind === 'ASTRAL_METEOR') {
                    if (Math.abs(e.x - player.laneX) <= e.radius + 30 && e.z < bestRelZ) {
                        bestRelZ = e.z;
                        nearestInCorridor = {
                            destructible: true,
                            x: e.x,
                            absZ: e.absZ,
                            z: e.z,
                            radius: e.radius,
                            height: e.kind === 'ASTRAL_METEOR' ? (e.y + 34) : 82,
                            customLockLabel: e.kind === 'VAULT_DRONE' ? `◈ SKARBIEC [${Math.ceil(e.hp)} HP] ◈` : '◈ METEOR [STRZAŁ] ◈'
                        };
                    }
                } else if (e.kind === 'LASER_BARRIER') {
                    const nearL = Math.abs(e.leftX - player.laneX) <= 58;
                    const nearR = Math.abs(e.rightX - player.laneX) <= 58;
                    if ((nearL || nearR) && e.z < bestRelZ) {
                        bestRelZ = e.z;
                        nearestInCorridor = {
                            destructible: true,
                            x: nearL ? e.leftX : e.rightX,
                            absZ: e.absZ,
                            z: e.z,
                            radius: 44,
                            height: 88,
                            customLockLabel: '◈ EMITER BARIERY ◈'
                        };
                    } else if (player.laneX > e.leftX && player.laneX < e.rightX && e.z < bestRelZ) {
                        bestRelZ = e.z;
                        nearestInCorridor = { destructible: upgrades.pierce >= 2, x: player.laneX, absZ: e.absZ, z: e.z, radius: 44, height: 75 };
                    }
                } else if (e.kind === 'OBSTACLE') {
                    if (Math.abs(e.x - player.laneX) <= e.radius + 26 && e.z < bestRelZ) {
                        bestRelZ = e.z;
                        nearestInCorridor = e;
                    }
                }
            }
            if (nearestInCorridor) {
                if (nearestInCorridor.destructible || upgrades.pierce >= 2) {
                    state.lockedTarget = nearestInCorridor;
                } else {
                    state.aimWarningArmor = true;
                }
            }
        }

        updateParticlesAndTexts(dt, dz);
        updateHUD();
    }

    function updateParticlesAndTexts(dt, dz) {
        const worldShift = dz !== undefined ? dz : 0;

        for (let i = particles3D.length - 1; i >= 0; i--) {
            const p = particles3D[i];
            p.lx += p.vx * dt;
            p.ly += p.vy * dt;
            p.z += p.vz * dt - worldShift;
            p.vy -= 420 * dt;
            if (p.ly < 0) {
                p.ly = 0;
                p.vy *= -0.45;
            }
            p.life -= dt;
            if (p.life <= 0 || p.z <= -30) {
                particles3D.splice(i, 1);
            }
        }

        for (let i = debris3D.length - 1; i >= 0; i--) {
            const d = debris3D[i];
            d.lx += d.vx * dt;
            d.ly += d.vy * dt;
            d.z += d.vz * dt - worldShift;
            d.vy -= 560 * dt;
            if (d.ly < 4) {
                d.ly = 4;
                d.vy = Math.abs(d.vy) * 0.52;
                d.vx *= 0.85;
            }
            d.rx += d.vrx * dt;
            d.ry += d.vry * dt;
            d.rz += d.vrz * dt;
            d.life -= dt;
            if (d.life <= 0 || d.z <= -30) {
                debris3D.splice(i, 1);
            }
        }

        for (let i = floatingTexts.length - 1; i >= 0; i--) {
            const ft = floatingTexts[i];
            ft.ly += 48 * dt;
            ft.z -= worldShift * 0.35;
            ft.life -= dt;
            if (ft.life <= 0) {
                floatingTexts.splice(i, 1);
            }
        }

        for (let i = transientLights3D.length - 1; i >= 0; i--) {
            transientLights3D[i].life -= dt;
            if (transientLights3D[i].life <= 0) {
                transientLights3D.splice(i, 1);
            }
        }

        for (let i = shockwaves3D.length - 1; i >= 0; i--) {
            shockwaves3D[i].life -= dt;
            if (shockwaves3D[i].life <= 0) {
                shockwaves3D.splice(i, 1);
            }
        }

        for (let i = lightnings3D.length - 1; i >= 0; i--) {
            lightnings3D[i].life -= dt;
            if (lightnings3D[i].life <= 0) {
                lightnings3D.splice(i, 1);
            }
        }
    }

    const hudCache = { score: '', credits: '', dist: '', speed: '', combo: '', bpFill: '', bpBoss: '', bpStart: '', danger: false };
    function updateHUD() {
        const scoreStr = Math.floor(state.score).toLocaleString('pl-PL');
        if (hudCache.score !== scoreStr) { hudCache.score = scoreStr; ui.score.textContent = scoreStr; }

        const credStr = `${state.credits.toLocaleString('pl-PL')} ₵`;
        if (hudCache.credits !== credStr) { hudCache.credits = credStr; ui.credits.textContent = credStr; }

        const distStr = `${Math.floor(state.distance)} m`;
        if (hudCache.dist !== distStr) { hudCache.dist = distStr; ui.dist.textContent = distStr; }

        const speedStr = `${Math.round(state.speed * 0.44)} km/h`;
        if (hudCache.speed !== speedStr) { hudCache.speed = speedStr; ui.speed.textContent = speedStr; }

        const comboStr = `x${state.combo}`;
        if (hudCache.combo !== comboStr) { hudCache.combo = comboStr; ui.combo.textContent = comboStr; }

        // Pasek postępu dystansu do Bossa Sektora: [START] ───✈───── [☠ BOSS]
        const sectorLen = Math.max(1, state.nextZoneDistance - state.zoneStartDistance);
        const sectorProg = boss.active ? 100 : clamp(((state.distance - state.zoneStartDistance) / sectorLen) * 100, 0, 100);
        const progWidthStr = `${sectorProg.toFixed(1)}%`;
        if (hudCache.bpFill !== progWidthStr) {
            hudCache.bpFill = progWidthStr;
            ui.bpFill.style.width = progWidthStr;
            ui.bpShip.style.left = progWidthStr;
        }

        const startTag = state.cycle > 1 ? `[START C${state.cycle}]` : '[START]';
        if (hudCache.bpStart !== startTag) { hudCache.bpStart = startTag; ui.bpStartLabel.textContent = startTag; }

        const remMeters = Math.max(0, Math.ceil(state.nextZoneDistance - state.distance));
        const zMod = state.zoneIndex % ZONES.length;
        const bossTitleShort = zMod === 4 ? '☠ CHRONOS' : (zMod === 3 ? '⚠ VIPER' : (zMod === 2 ? '⚠ OMEGA' : '☠ BOSS'));
        const bossTag = boss.active ? `[${bossTitleShort} • WALKA!]` : `[${bossTitleShort} • ${remMeters} m]`;
        if (hudCache.bpBoss !== bossTag) { hudCache.bpBoss = bossTag; ui.bpBossLabel.textContent = bossTag; }

        const isDanger = boss.active || remMeters < 350;
        if (hudCache.danger !== isDanger) {
            hudCache.danger = isDanger;
            ui.bpBox.classList.toggle('danger', isDanger);
        }

        const pct = Math.floor(state.turboCharge);
        ui.turboFill.style.width = `${pct}%`;
        ui.turboPct.textContent = state.turboActive ? 'AKTYWNY!' : `${pct}%`;

        if (state.turboActive) {
            ui.turboLabel.textContent = '🚀 HIPERNAPĘD TURBO (x2 PKT)';
            ui.turboBox.classList.add('turbo-ready');
        } else if (pct >= 100) {
            ui.turboLabel.textContent = '🚀 TURBO GOTOWE! [SPACJA]';
            ui.turboBox.classList.add('turbo-ready');
        } else {
            ui.turboLabel.textContent = '🚀 DOPALACZ TURBO [SPACJA]';
            ui.turboBox.classList.remove('turbo-ready');
        }

        const pPct = Math.floor(state.plasmaCharge);
        const ship = getCurrentShip();
        const freeFire = state.turboActive || state.tridentTimer > 0;
        ui.plasmaFill.style.width = freeFire ? '100%' : `${pPct}%`;
        if (state.tridentTimer > 0) {
            ui.plasmaPct.textContent = `${state.tridentTimer.toFixed(1)}s`;
            ui.plasmaLabel.textContent = upgrades.spread >= 1 ? '🔱 HYPER-TRÓJZĄB [5x WIĄZKA]' : '🔱 TRÓJZĄB PLAZMOWY [3x WIĄZKA]';
            ui.plasmaBox.classList.add('plasma-overclock');
        } else if (state.turboActive) {
            ui.plasmaPct.textContent = 'OVERCLOCK!';
            ui.plasmaLabel.textContent = '⚡ PLAZMA BEZ LIMITU [W / ↑]';
            ui.plasmaBox.classList.add('plasma-overclock');
        } else {
            ui.plasmaPct.textContent = `${pPct}%`;
            ui.plasmaLabel.textContent = pPct < getEffectivePlasmaCost()
                ? '⚡ ŁADOWANIE PLAZMY...'
                : (upgrades.spread >= 2 ? '🔱 STAŁY TRÓJZĄB [W / ↑ / F]' : '⚡ DZIAŁKA PLAZMOWE [W / ↑ / F]');
            ui.plasmaBox.classList.remove('plasma-overclock');
        }

        // Pigułki aktywnych Power-Upów z odliczaniem czasu
        let puHtml = '';
        if (state.empCharges > 0) {
            puHtml += `<button type="button" class="pu-pill pu-pill-emp" data-action="emp" title="Kliknij lub naciśnij Q, aby odpalić Bombę EMP"><span>💣 EMP ×${state.empCharges}</span><span class="pu-time">[Q]</span></button>`;
        }
        if (state.phaseShiftTimer > 0) {
            puHtml += `<div class="pu-pill pu-pill-phase"><span>👻 PRZENIKANIE</span><span class="pu-time">${state.phaseShiftTimer.toFixed(1)}s</span></div>`;
        }
        if (state.overShield) {
            puHtml += `<div class="pu-pill pu-pill-overshield"><span>🛡️ NAD-TARCZA</span><span class="pu-time">GOTOWA</span></div>`;
        }
        if (state.tridentTimer > 0) {
            puHtml += `<div class="pu-pill pu-pill-trident"><span>🔱 TRÓJZĄB</span><span class="pu-time">${state.tridentTimer.toFixed(1)}s</span></div>`;
        }
        if (state.magnetTimer > 0) {
            puHtml += `<div class="pu-pill pu-pill-magnet"><span>🧲 MAGNES</span><span class="pu-time">${state.magnetTimer.toFixed(1)}s</span></div>`;
        }
        if (player.airborne) {
            puHtml += `<div class="pu-pill pu-pill-overshield"><span>▲ LOT WYSOKOŚCIOWY</span><span class="pu-time">HPF</span></div>`;
        }
        if (state.warpTransitionTimer > 0) {
            puHtml += `<div class="pu-pill pu-pill-overshield"><span>🌀 PORTAL SEKTOROWY</span><span class="pu-time">${state.warpTransitionTimer.toFixed(1)}s</span></div>`;
        } else if (state.inTunnel) {
            puHtml += `<div class="pu-pill pu-pill-trident"><span>🚇 TUNEL ŚWIETLNY</span><span class="pu-time">FILTR</span></div>`;
        }
        if (state.boostPadTimer > 0) {
            puHtml += `<div class="pu-pill pu-pill-magnet"><span>⚡ BOOST PAD</span><span class="pu-time">${state.boostPadTimer.toFixed(1)}s</span></div>`;
        }
        if (state.inGravityField) {
            puHtml += `<div class="pu-pill pu-pill-trident"><span>🌀 POLE GRAWITACJI</span><span class="pu-time">KONTRUJ!</span></div>`;
        }
        if (ui.powerups.innerHTML !== puHtml) {
            ui.powerups.innerHTML = puHtml;
        }
    }

    /* ====================================================================
       10. RENDEROWANIE SCENY 3D NA CANVASIE 2D
       ==================================================================== */
    function rebuildFramePointLights() {
        frameLightCount = 0;

        // Zoptymalizowane oświetlenie (maks. 4 kluczowe źródła: myśliwiec, Boss oraz najbliższe wybuchy)
        if (player.alive) {
            const ship = getCurrentShip();
            const acc = state.turboActive ? [80, 245, 255] : ship.accentRgb;
            const rad = state.turboActive ? 390 : 210;
            const inten = state.turboActive ? 1.0 : 0.45;
            pushFramePointLight(player.worldX, player.worldY + 6, player.worldZ - 14, acc[0], acc[1], acc[2], rad, inten);
        }

        if (boss.active) {
            const bAbsZ = state.worldZ + boss.relZ;
            getRoadFrame(bAbsZ, tmpRoadHelperFrame);
            const bp = frameToWorld(tmpRoadHelperFrame, boss.x, boss.y, 0);
            const bCol = boss.tier === 6
                ? [255, 208, 65]
                : (boss.tier === 7
                    ? [180, 150, 255]
                    : (boss.tier === 5
                        ? [0, 255, 145]
                        : (boss.tier === 4
                            ? [255, 95, 25]
                            : (boss.tier === 3
                                ? [255, 188, 56]
                                : (boss.tier === 2
                                    ? [0, 225, 255]
                                    : (boss.tier === 1 ? [255, 45, 145] : [70, 180, 255]))))));
            pushFramePointLight(bp[0], bp[1], bp[2], bCol[0], bCol[1], bCol[2], 460, 1.05);
        }

        for (let i = transientLights3D.length - 1; i >= 0 && frameLightCount < MAX_FRAME_LIGHTS; i--) {
            const tl = transientLights3D[i];
            if (tl.absZ < camera.z - 80 || tl.absZ - camera.z > FAR_Z) continue;
            getRoadFrame(tl.absZ, tmpRoadHelperFrame);
            const wp = frameToWorld(tmpRoadHelperFrame, tl.lx, tl.ly, 0);
            const fade = tl.life / tl.maxLife;
            pushFramePointLight(wp[0], wp[1], wp[2], tl.r, tl.g, tl.b, tl.radius, tl.intensity * fade);
        }

        if (projectiles3D.length > 0 && frameLightCount < MAX_FRAME_LIGHTS) {
            const b = projectiles3D[projectiles3D.length - 1];
            if (b.absZ > camera.z && b.absZ - camera.z < 1400) {
                getRoadFrame(b.absZ, tmpRoadHelperFrame);
                const wp = frameToWorld(tmpRoadHelperFrame, b.laneX, b.heightY + 6, 8);
                const pCol = b.boltRgb || [230, 75, 255];
                pushFramePointLight(wp[0], wp[1], wp[2], pCol[0], pCol[1], pCol[2], 260, 0.85);
            }
        }
    }

    function render() {
        const zone = activeZone;
        updateCameraMatrices();
        rebuildFramePointLights();
        faceCount = 0;

        const shakeX = camera.shake > 0 ? (Math.random() - 0.5) * camera.shake * 1.4 : 0;
        const shakeY = camera.shake > 0 ? (Math.random() - 0.5) * camera.shake * 1.4 : 0;
        const cx = W * 0.5 + shakeX;
        const cy = (state.mode === 'MENU' ? H * 0.36 : H * 0.45) + shakeY;

        // 1. Niebo, gwiazdy warp i słońce Synthwave (w tym Zaćmienie w Strefie 2 i Jądro Reaktora w Strefie 3)
        renderSkyAndSun(zone, cx, cy);

        // 2. Zbieranie poligonów 3D z proceduralnymi "teksturami" powierzchni
        enqueueCurvedHighwayDeck3D(zone);
        enqueueShadedMountains3D(zone);
        enqueueLightnings3D();

        if (state.mode === 'MENU') {
            enqueueHangarPlatform3D(zone);
        }

        for (let i = 0; i < entities.length; i++) {
            const e = entities[i];
            if (e.kind === 'COIN') enqueueGoldenCoin3D(e, zone);
            else if (e.kind === 'POWERUP') enqueuePowerupGate3D(e, zone);
            else if (e.kind === 'ARCH') enqueueHighwayArch3D(e, zone);
            else if (e.kind === 'RAMP') enqueueJumpRamp3D(e);
            else if (e.kind === 'AIR_RING') enqueueAirRing3D(e);
            else if (e.kind === 'TUNNEL_RIB') enqueueTunnelRib3D(e, zone);
            else if (e.kind === 'WARP_GATE_RIB') enqueueWarpGateRib3D(e);
            else if (e.kind === 'BOOST_PAD') enqueueBoostPad3D(e);
            else if (e.kind === 'VAULT_DRONE') enqueueVaultDrone3D(e, zone);
            else if (e.kind === 'LASER_BARRIER') enqueueLaserBarrier3D(e, zone);
            else if (e.kind === 'POLICE_SCANNER') enqueuePoliceScanner3D(e, zone);
            else if (e.kind === 'MAGMA_GEYSER') enqueueMagmaGeyser3D(e, zone);
            else if (e.kind === 'PHASE_GATE') enqueuePhaseGate3D(e);
            else if (e.kind === 'GRAVITY_WELL') enqueueGravityWell3D(e);
            else if (e.kind === 'ASTRAL_METEOR') enqueueAstralMeteor3D(e, zone);
            else enqueueFacetedObstacle3D(e, zone);
        }

        // Aktywny Boss Sektora + wiązki jego lasera 3D
        if (boss.active) {
            enqueueSectorBoss3D(zone);
        }

        // Celownik laserowy na asfalcie i holograficzny pierścień 3D TARGET-LOCK
        if (state.mode === 'PLAYING' && player.alive) {
            enqueueLaserSightAndTargetLock3D();
        }

        // Fale uderzeniowe 3D rozchodzące się po krzywiźnie asfaltu
        enqueueShockwaves3D();

        // Pociski plazmowe 3D wraz z odbiciami na mokrej jezdni
        enqueuePlasmaBolts3D();

        // Smugi 3D za skrzydłami (Ribbon Trails) wrzucane do kolejki Z-depth
        enqueueWingRibbonTrails3D();

        if (player.alive) {
            enqueuePlayerInterceptor3D(zone);
        }

        for (let i = 0; i < debris3D.length; i++) {
            enqueueDebrisPiece3D(debris3D[i], zone);
        }

        // 4. Sortowanie głębi, przycinanie do bliskiej płaszczyzny i rysowanie poligonów
        flushFacesQueue(cx, cy);

        // 5. Poświaty addytywne, flary dysz oraz iskry 3D
        renderAdditiveGlowsAndParticles(cx, cy);

        // 6. Etykieta HUD 2D nad namierzonym celem TARGET-LOCK oraz napisy punktowe 3D -> 2D
        renderTargetLockHUD(cx, cy);
        renderFloatingTexts(cx, cy);

        // 7. Ultralekka ramka krawędziowa TURBO (zero pełnoekranowego createRadialGradient!)
        if (state.turboActive) {
            ctx.save();
            ctx.fillStyle = `rgba(0, 243, 255, ${(0.14 + state.kickPulse * 0.10).toFixed(3)})`;
            const bw = 8;
            ctx.fillRect(0, 0, W, bw);
            ctx.fillRect(0, H - bw, W, bw);
            ctx.fillRect(0, bw, bw, H - bw * 2);
            ctx.fillRect(W - bw, bw, bw, H - bw * 2);
            ctx.restore();
        }

        if (state.flashAlpha > 0.005) {
            ctx.save();
            ctx.globalAlpha = state.flashAlpha;
            ctx.fillStyle = state.flashColor;
            ctx.fillRect(0, 0, W, H);
            ctx.restore();
        }
    }

    const tmpHorizonCam = { x: 0, y: 0, z: 0 };

    function renderSkyAndSun(zone, cx, cy) {
        const farAbsZ = state.worldZ + SHIP_REL_Z + FAR_Z;
        const farX = getRoadX(farAbsZ);
        const farY = getRoadY(farAbsZ);

        const dx = farX - camera.x;
        const dy = farY - camera.y;
        const dz = farAbsZ - camera.z;

        const hCamX = dx * camera.rx + dy * camera.ry + dz * camera.rz;
        const hCamY = dx * camera.ux + dy * camera.uy + dz * camera.uz;
        const hCamZ = Math.max(200, dx * camera.fx + dy * camera.fy + dz * camera.fz);

        const invHZ = camera.fov / hCamZ;
        const horizonX = clamp(hCamX * invHZ, -W * 0.42, W * 0.42);
        const horizonY = clamp(-hCamY * invHZ, -H * 0.34, H * 0.32);

        const kick = state.kickPulse;
        const snare = state.snarePulse;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(camera.roll);

        const diag = Math.hypot(W, H);

        const skyGrad = ctx.createLinearGradient(0, -diag * 0.6, 0, horizonY + 6);
        skyGrad.addColorStop(0, rgbCss(zone.skyTopRgb));
        skyGrad.addColorStop(0.68, rgbCss(zone.skyMidRgb));
        skyGrad.addColorStop(1, rgbCss(zone.skyHorizonRgb));
        ctx.fillStyle = skyGrad;
        ctx.fillRect(-diag, -diag, diag * 2, diag + horizonY + 8);

        // Gwiazdy Warp zgrupowane w JEDEN wywołany batch ctx.stroke() (zamiast 110 osobnych ścieżek!)
        const warpFactor = state.turboActive ? 4.4 : Math.max(1, state.speed / 720);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.76)';
        ctx.lineWidth = 1.35;
        const starCenterX = horizonX * 0.65;
        ctx.beginPath();
        for (let i = 0; i < stars.length; i++) {
            const st = stars[i];
            st.z -= (state.speed * 0.014) * warpFactor;
            if (st.z <= 20) st.z += 1000;

            const proj1 = 420 / st.z;
            const proj2 = 420 / (st.z + 28 * warpFactor);
            const dirX = Math.cos(st.angle) * st.radius * W * 0.9;
            const dirY = -Math.sin(st.angle) * st.radius * H * 0.75;

            const sy1 = horizonY + dirY * proj1;
            if (sy1 < horizonY - 2) {
                ctx.moveTo(starCenterX + dirX * proj1, sy1);
                ctx.lineTo(starCenterX + dirX * proj2, horizonY + dirY * proj2);
            }
        }
        ctx.stroke();

        // Zachodzące słońce Synthwave (bez createRadialGradient w pętli — używamy pre-renderowanego sprite'a!)
        const sunRadius = Math.min(W, H) * 0.24;
        const sunX = horizonX * 0.68;
        const sunY = horizonY - sunRadius * 0.16;

        // Brak obróconego ctx.clip() (który alokował wielomegapikselowe maski GPU co klatkę i resetował proces GPU!)

        // Pre-renderowana łuna za słońcem pulsująca ze stopą perkusji
        const haloSpr = getGlowSprite(
            getZoneKind(state.zoneIndex) === 'SOLAR_FLARE'
                ? 'rgba(255,214,92,0.46)'
                : (state.voidBlend > 0.5 ? 'rgba(255,205,70,0.44)'
                    : (state.matrixBlend > 0.5 ? 'rgba(0,255,148,0.40)'
                        : (state.coreBlend > 0.5 ? 'rgba(255,120,30,0.42)'
                            : (state.metroBlend > 0.5 ? 'rgba(130,60,255,0.42)' : 'rgba(255,30,140,0.42)')))),
            getZoneKind(state.zoneIndex) === 'SOLAR_FLARE'
                ? 'rgba(173,92,17,0.14)'
                : (state.matrixBlend > 0.5 ? 'rgba(0,180,100,0.12)' : 'rgba(255,0,127,0.12)')
        );
        const haloR = sunRadius * (1.85 + kick * 0.22);
        ctx.drawImage(haloSpr, sunX - haloR, sunY - haloR, haloR * 2, haloR * 2);

        const sunGrad = ctx.createLinearGradient(sunX, sunY - sunRadius, sunX, sunY + sunRadius * 0.45);
        if (getZoneKind(state.zoneIndex) === 'SOLAR_FLARE') {
            sunGrad.addColorStop(0, '#fff0a1');
            sunGrad.addColorStop(0.48, '#ffc34b');
            sunGrad.addColorStop(1, '#c56b12');
        } else {
            sunGrad.addColorStop(0, rgbCss(zone.sunTopRgb));
            sunGrad.addColorStop(0.55, '#ff5e62');
            sunGrad.addColorStop(1, rgbCss(zone.sunBottomRgb));
        }

        const sunPulseR = sunRadius * (1 + kick * 0.028);
        ctx.fillStyle = sunGrad;
        ctx.beginPath();
        ctx.arc(sunX, sunY, sunPulseR, 0, Math.PI * 2);
        ctx.fill();

        const stripeOffset = (state.worldZ * 0.015) % 1;
        ctx.fillStyle = getZoneKind(state.zoneIndex) === 'SOLAR_FLARE' ? '#241104' : rgbCss(zone.skyMidRgb);
        for (let i = 0; i < 7; i++) {
            const progress = (i + stripeOffset) / 7;
            const cutY = sunY - sunPulseR * 0.08 + progress * (sunPulseR * 0.92);
            const thickness = 1.6 + Math.pow(progress, 1.8) * (sunPulseR * 0.13);
            ctx.fillRect(sunX - sunPulseR - 4, cutY, sunPulseR * 2 + 8, thickness);
        }

        // SOLAR FLARE: tarcza słoneczna z metaliczną koroną i poziomymi, szerokimi wycięciami Synthwave.
        if (getZoneKind(state.zoneIndex) === 'SOLAR_FLARE') {
            ctx.save();
            ctx.translate(sunX, sunY);
            ctx.rotate(Math.sin(state.worldZ * 0.00018) * 0.018);

            ctx.strokeStyle = 'rgba(255, 224, 124, 0.92)';
            ctx.lineWidth = 4.2 + kick * 3.0;
            ctx.beginPath();
            ctx.arc(0, 0, sunPulseR + 7, 0, Math.PI * 2);
            ctx.stroke();

            ctx.strokeStyle = 'rgba(173, 92, 17, 0.88)';
            ctx.lineWidth = 7.0 + snare * 2.5;
            ctx.beginPath();
            ctx.arc(0, 0, sunPulseR + 12 + snare * 4, 0, Math.PI * 2);
            ctx.stroke();

            ctx.strokeStyle = 'rgba(255, 196, 72, 0.72)';
            ctx.lineWidth = 1.8 + snare * 2.0;
            const coronaCount = 18;
            ctx.beginPath();
            for (let c = 0; c < coronaCount; c++) {
                const a = (c / coronaCount) * Math.PI * 2;
                const serration = (c % 3 === 0 ? 18 : 9) + kick * 7;
                const rInner = sunPulseR + 12;
                const rOuter = rInner + serration;
                ctx.moveTo(Math.cos(a) * rInner, Math.sin(a) * rInner);
                ctx.lineTo(Math.cos(a) * rOuter, Math.sin(a) * rOuter);
            }
            ctx.stroke();

            ctx.restore();
        }

        // POZIOM 1: Obramowanie Słońca pulsujące dokładnie w rytm stopy i werbla!
        const sunVis1 = getZoneKind(state.zoneIndex) === 'SOLAR_FLARE'
            ? 0
            : clamp(1 - state.metroBlend - state.coreBlend - state.matrixBlend - state.voidBlend, 0, 1);
        if (sunVis1 > 0.02) {
            ctx.save();
            ctx.strokeStyle = `rgba(255, 240, 140, ${((0.38 + kick * 0.58) * sunVis1).toFixed(3)})`;
            ctx.lineWidth = 1.8 + kick * 3.4;
            ctx.beginPath();
            ctx.arc(sunX, sunY, sunPulseR + 1.5 + kick * 3.5, 0, Math.PI * 2);
            ctx.stroke();

            if (snare > 0.04) {
                ctx.strokeStyle = `rgba(0, 243, 255, ${(snare * 0.72 * sunVis1).toFixed(3)})`;
                ctx.lineWidth = 1.4 + snare * 2.6;
                ctx.beginPath();
                ctx.arc(sunX, sunY, sunPulseR + 7 + (1 - snare) * 14, Math.PI * 0.95, Math.PI * 2.05);
                ctx.stroke();
            }
            ctx.restore();
        }

        // POZIOM 2 (Cyber Metropolis): Pierścień Zaćmienia i rdzeń orbitalny zsynchronizowane ze stopą i werblem!
        if (state.metroBlend > 0.01) {
            ctx.save();
            ctx.globalAlpha = state.metroBlend;
            const ecY = sunY - sunRadius * 0.04;

            ctx.fillStyle = '#050417';
            ctx.beginPath();
            ctx.arc(sunX, ecY, sunRadius * 0.64, 0, Math.PI * 2);
            ctx.fill();

            // Główny pierścień Zaćmienia pulsujący ze stopą (Cyber-Breakbeat Kick)
            const ringR = sunRadius * (0.68 + kick * 0.055);
            ctx.strokeStyle = snare > 0.35 ? '#d8ffff' : '#00f3ff';
            ctx.lineWidth = 2.2 + kick * 3.2;
            ctx.beginPath();
            ctx.arc(sunX, ecY, ringR, 0, Math.PI * 2);
            ctx.stroke();

            // Zewnętrzna korona rezonansowa wyzwalana uderzeniem werbla (Snare)
            if (snare > 0.04) {
                ctx.strokeStyle = `rgba(195, 115, 255, ${(snare * 0.85).toFixed(3)})`;
                ctx.lineWidth = 1.5 + snare * 2.5;
                ctx.beginPath();
                ctx.arc(sunX, ecY, sunRadius * (0.74 + (1 - snare) * 0.09), 0, Math.PI * 2);
                ctx.stroke();
            }

            // Obracający się romb rdzenia wewnątrz zaćmienia pulsujący z werblem
            const coreRot = state.worldZ * 0.0008;
            const dRad = sunRadius * (0.33 + snare * 0.075 + kick * 0.025);
            ctx.strokeStyle = snare > 0.25 ? 'rgba(235, 200, 255, 0.96)' : 'rgba(175, 110, 255, 0.88)';
            ctx.lineWidth = 1.9 + snare * 2.2;
            ctx.beginPath();
            for (let k = 0; k < 4; k++) {
                const a = coreRot + (k * Math.PI * 0.5);
                const px = sunX + Math.cos(a) * dRad;
                const py = ecY + Math.sin(a) * dRad;
                if (k === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();

            // Odchudzona sylwetka wieżowców (20 budynków zamiast 34 dla wyższego FPS)
            const citySpan = Math.max(W, 1100);
            const bCount = 20;
            const bStep = (citySpan * 1.26) / bCount;
            const startX = sunX * 0.35 - citySpan * 0.63;

            for (let b = 0; b < bCount; b++) {
                const seed = Math.sin(b * 19.37 + 4.1) * 43758.5453;
                const frac = seed - Math.floor(seed);
                const distCenter = Math.abs((b / bCount) - 0.5) * 2;
                const bh = (28 + frac * 100 * (1 - distCenter * 0.42)) * state.metroBlend;
                const bw = bStep * (0.70 + (b % 3) * 0.12);
                const bx = startX + b * bStep;
                const by = horizonY - bh;

                ctx.fillStyle = '#06051a';
                ctx.fillRect(bx, by, bw, bh + 2);
                ctx.strokeStyle = (b % 2 === 0) ? 'rgba(0, 225, 255, 0.52)' : 'rgba(165, 85, 255, 0.52)';
                ctx.lineWidth = 1.0;
                ctx.strokeRect(bx, by, bw, bh + 1);

                ctx.fillStyle = (b % 3 === 0) ? 'rgba(0, 243, 255, 0.38)' : 'rgba(190, 110, 255, 0.32)';
                for (let wy = by + 9; wy < horizonY - 8; wy += 14) {
                    ctx.fillRect(bx + 5, wy, Math.max(3, bw - 10), 2.4);
                }
            }

            ctx.restore();
        }

        // QUANTUM GRID: cyfrowa brama na horyzoncie z rombami i siatką.
        if (getZoneKind(state.zoneIndex) === 'QUANTUM_GRID') {
            ctx.save();
            const qY = sunY - sunRadius * 0.02;
            ctx.fillStyle = '#090718';
            ctx.beginPath();
            ctx.arc(sunX, qY, sunRadius * 0.58, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = snare > 0.28 ? '#d7c7ff' : 'rgba(142, 112, 255, 0.88)';
            ctx.lineWidth = 2.0 + snare * 2.4;
            ctx.beginPath();
            ctx.arc(sunX, qY, sunRadius * (0.68 + kick * 0.035), 0, Math.PI * 2);
            ctx.stroke();

            ctx.strokeStyle = 'rgba(92, 225, 255, 0.78)';
            ctx.lineWidth = 1.4 + kick * 1.8;
            const gridSpin = state.worldZ * 0.0007;
            for (let g=-4; g<=4; g++) {
                const gx = sunX + g * sunRadius * 0.13;
                ctx.beginPath();
                ctx.moveTo(gx-sunRadius*.18, qY-sunRadius*.52);
                ctx.lineTo(gx+sunRadius*.18, qY+sunRadius*.52);
                ctx.stroke();
            }
            ctx.strokeStyle = 'rgba(180, 135, 255, 0.72)';
            for (let r=-3; r<=3; r++) {
                const ry = qY+r*sunRadius*.16+Math.sin(gridSpin+r)*sunRadius*.025;
                ctx.beginPath();
                ctx.moveTo(sunX-sunRadius*.62, ry);
                ctx.lineTo(sunX+sunRadius*.62, ry);
                ctx.stroke();
            }
            ctx.restore();
        }

        // POZIOM 3 (CRIMSON CORE): Pierścienie magnetyczne Rdzenia pulsujące ze stopą i werblem!
        if (state.coreBlend > 0.01) {
            ctx.save();
            ctx.globalAlpha = state.coreBlend;
            const cY = sunY - sunRadius * 0.05;
            const spin = state.worldZ * 0.0009;

            for (let r = 0; r < 2; r++) {
                const beatAmt = r === 0 ? kick : snare;
                const rad = sunRadius * (0.81 + r * 0.23 + beatAmt * 0.075);
                ctx.strokeStyle = beatAmt > 0.35
                    ? 'rgba(255, 250, 195, 0.98)'
                    : (r === 0 ? 'rgba(255, 210, 80, 0.88)' : 'rgba(255, 110, 40, 0.86)');
                ctx.lineWidth = 2.4 + beatAmt * 3.0;
                ctx.beginPath();
                for (let k = 0; k < 6; k++) {
                    const a = spin * (r === 0 ? 1 : -0.7) + (k / 6) * Math.PI * 2;
                    const px = sunX + Math.cos(a) * rad;
                    const py = cY + Math.sin(a) * rad * 0.88;
                    if (k === 0) ctx.moveTo(px, py);
                    else ctx.lineTo(px, py);
                }
                ctx.closePath();
                ctx.stroke();
            }

            ctx.fillStyle = '#190205';
            ctx.beginPath();
            ctx.arc(sunX, cY, sunRadius * 0.44, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = snare > 0.4 ? '#ffffff' : '#ffcc00';
            ctx.beginPath();
            ctx.arc(sunX, cY, sunRadius * (0.19 + kick * 0.065), 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        }

        // POZIOM 4 (EMERALD MATRIX): Holograficzna Cybersfera Matrycy z kaskadami kodu na horyzoncie!
        if (state.matrixBlend > 0.01) {
            ctx.save();
            ctx.globalAlpha = state.matrixBlend;
            const mY = sunY - sunRadius * 0.03;

            ctx.fillStyle = '#02150e';
            ctx.beginPath();
            ctx.arc(sunX, mY, sunRadius * 0.72, 0, Math.PI * 2);
            ctx.fill();

            // Siatka południków i równoleżników Cybersfery
            ctx.strokeStyle = snare > 0.3 ? '#b9ffe0' : '#00ff95';
            ctx.lineWidth = 1.6 + kick * 2.2;
            ctx.beginPath();
            ctx.arc(sunX, mY, sunRadius * (0.74 + kick * 0.045), 0, Math.PI * 2);
            ctx.stroke();

            // Pionowe strumienie kodu Matrycy wewnątrz tarczy sfery
            const streamCols = 11;
            const scroll = state.worldZ * 0.022;
            for (let sc = -5; sc <= 5; sc++) {
                const nx = sc / 5.5;
                const chordH = Math.sqrt(Math.max(0.05, 1 - nx * nx)) * sunRadius * 0.68;
                const sx = sunX + nx * sunRadius * 0.68;
                const phase = ((scroll + Math.abs(sc) * 1.37) % 1);
                const headY = mY - chordH + phase * (chordH * 1.7);
                const tailLen = sunRadius * 0.28;

                ctx.fillStyle = (sc & 1) === 0 ? 'rgba(0, 255, 148, 0.72)' : 'rgba(140, 255, 210, 0.82)';
                ctx.fillRect(sx - 2, Math.max(mY - chordH, headY - tailLen), 4, Math.min(tailLen, chordH));
            }

            // Obracający się ośmiokątny pierścień kodujący wokół sfery
            const mSpin = state.worldZ * 0.0007;
            const octR = sunRadius * (0.88 + snare * 0.06);
            ctx.strokeStyle = 'rgba(0, 255, 155, 0.75)';
            ctx.lineWidth = 1.6 + snare * 2.0;
            ctx.beginPath();
            for (let k = 0; k < 8; k++) {
                const a = mSpin + (k / 8) * Math.PI * 2;
                const px = sunX + Math.cos(a) * octR;
                const py = mY + Math.sin(a) * octR;
                if (k === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
            ctx.restore();
        }

        // POZIOM 5 (ASTRAL VOID): Supermasywna Czarna Dziura z dyskiem akrecyjnym na horyzoncie!
        if (state.voidBlend > 0.01) {
            ctx.save();
            ctx.globalAlpha = state.voidBlend;
            const bhY = sunY - sunRadius * 0.06;

            // Zewnętrzna soczewka grawitacyjna (pierścień fotonowy)
            ctx.strokeStyle = snare > 0.35 ? '#ffffff' : 'rgba(140, 225, 255, 0.85)';
            ctx.lineWidth = 2.0 + snare * 2.6;
            ctx.beginPath();
            ctx.arc(sunX, bhY, sunRadius * (0.64 + kick * 0.05), 0, Math.PI * 2);
            ctx.stroke();

            // Czarny Horyzont Zdarzeń Osobliwości
            ctx.fillStyle = '#020109';
            ctx.beginPath();
            ctx.arc(sunX, bhY, sunRadius * 0.58, 0, Math.PI * 2);
            ctx.fill();

            // Złoty pierścień fotonowy tuż przy horyzoncie zdarzeń
            ctx.strokeStyle = '#ffd54f';
            ctx.lineWidth = 2.6 + kick * 3.0;
            ctx.beginPath();
            ctx.arc(sunX, bhY, sunRadius * (0.58 + kick * 0.025), 0, Math.PI * 2);
            ctx.stroke();

            // Nachylony, wirujący Dysk Akrecyjny (elipsa przecinająca osobliwość)
            ctx.save();
            ctx.translate(sunX, bhY);
            ctx.rotate(-0.18 + Math.sin(state.worldZ * 0.0003) * 0.05);
            const diskRx = sunRadius * (1.36 + kick * 0.08);
            const diskRy = sunRadius * (0.24 + snare * 0.04);

            ctx.strokeStyle = 'rgba(255, 208, 70, 0.92)';
            ctx.lineWidth = 4.2 + kick * 2.5;
            ctx.beginPath();
            ctx.ellipse(0, 0, diskRx, diskRy, 0, -0.15, Math.PI + 0.15);
            ctx.stroke();

            ctx.strokeStyle = 'rgba(165, 235, 255, 0.88)';
            ctx.lineWidth = 2.0 + snare * 2.0;
            ctx.beginPath();
            ctx.ellipse(0, 0, diskRx * 0.84, diskRy * 0.72, 0, -0.1, Math.PI + 0.1);
            ctx.stroke();
            ctx.restore();

            ctx.restore();
        }

        // Nieprzezroczyste podłoże rysowane PO Słońcu/Zaćmieniu/Rdzeniu naturalnie odcina dół tarczy na horyzoncie bez użycia ctx.clip()!
        const groundGrad = ctx.createLinearGradient(0, horizonY, 0, diag * 0.75);
        groundGrad.addColorStop(0, rgbCss(zone.fogRgb));
        groundGrad.addColorStop(0.45, '#090216');
        groundGrad.addColorStop(1, '#04010a');
        ctx.fillStyle = groundGrad;
        ctx.fillRect(-diag, horizonY, diag * 2, diag);

        // Świecąca linia horyzontu lekko pulsująca z uderzeniem stopy
        ctx.strokeStyle = kick > 0.5 ? '#ffffff' : rgbCss(zone.skyHorizonRgb);
        ctx.lineWidth = 2.0 + kick * 1.6;
        ctx.beginPath();
        ctx.moveTo(-diag, horizonY);
        ctx.lineTo(diag, horizonY);
        ctx.stroke();

        ctx.restore();
    }

    const frNear = {
        x: 0, y: 0, z: 0, slopeX: 0, slopeY: 0,
        rx: 1, ry: 0, rz: 0, ux: 0, uy: 1, uz: 0, tx: 0, ty: 0, tz: 1
    };
    const frFar = {
        x: 0, y: 0, z: 0, slopeX: 0, slopeY: 0,
        rx: 1, ry: 0, rz: 0, ux: 0, uy: 1, uz: 0, tx: 0, ty: 0, tz: 1
    };
    const DECK_SPLITS = [-ROAD_HALF_WIDTH, -270, -90, 90, 270, ROAD_HALF_WIDTH];
    const LANE_DIVIDERS = [-270, -90, 90, 270];
    const tmpDeckLight = [0, 0, 0];

    function enqueueCurvedHighwayDeck3D(zone) {
        const baseRow = Math.floor(state.worldZ / SEGMENT_LEN);
        const dr = zone.roadDeckRgb[0], dg = zone.roadDeckRgb[1], db = zone.roadDeckRgb[2];
        const sr = zone.sunLightRgb[0], sg = zone.sunLightRgb[1], sb = zone.sunLightRgb[2];
        const fr = zone.fogRgb[0], fg = zone.fogRgb[1], fb = zone.fogRgb[2];
        const gr = zone.gridRgb[0], gg = zone.gridRgb[1], gb = zone.gridRgb[2];

        for (let s = MOUNTAIN_SEGMENTS; s >= -1; s--) {
            const rowIdx = baseRow + s;
            const absZ1 = rowIdx * SEGMENT_LEN;
            const absZ2 = absZ1 + SEGMENT_LEN;
            if (absZ2 <= camera.z + NEAR_Z) continue;

            const distMid = ((absZ1 + absZ2) * 0.5) - camera.z;
            if (distMid > FAR_Z + 140) continue;

            getRoadFrame(absZ1, frNear);
            getRoadFrame(absZ2, frFar);

            const fog = Math.pow(clamp(distMid / FAR_Z, 0, 1), 1.48);
            const isEvenRow = (rowIdx & 1) === 0;
            const shadeMult = isEvenRow ? 1.12 : 0.90;
            const isReflectiveZone = distMid < REFLECTION_MAX_DIST;
            const deckAlpha = isReflectiveZone
                ? (0.74 + 0.26 * clamp(distMid / REFLECTION_MAX_DIST, 0, 1))
                : 1.0;

            // 5 pasów płyt asfaltu z proceduralną "teksturą" płyt kompozytowych (szachownica mikro-tonów + pasy ostrzegawcze lasera Bossa)
            for (let k = 0; k < 5; k++) {
                const xA = DECK_SPLITS[k];
                const xB = DECK_SPLITS[k + 1];
                const laneCenter = (xA + xB) * 0.5;
                const centerSheen = (k === 2 ? 0.10 : (k === 1 || k === 3 ? 0.05 : 0.015)) * (1 - fog);
                const tilePattern = (((rowIdx + k) & 1) === 0) ? 1.07 : 0.94;

                const q0 = [frNear.x + frNear.rx * xA, frNear.y, frNear.z + frNear.rz * xA];
                const q1 = [frNear.x + frNear.rx * xB, frNear.y, frNear.z + frNear.rz * xB];
                const q2 = [frFar.x  + frFar.rx  * xB, frFar.y,  frFar.z  + frFar.rz  * xB];
                const q3 = [frFar.x  + frFar.rx  * xA, frFar.y,  frFar.z  + frFar.rz  * xA];

                let dlr = 0, dlg = 0, dlb = 0;
                if (frameLightCount > 0 && distMid < 520) {
                    const midX = (q0[0] + q2[0]) * 0.5;
                    const midY = (q0[1] + q2[1]) * 0.5;
                    const midZ = (q0[2] + q2[2]) * 0.5;
                    sampleDeckPointLights(midX, midY, midZ, tmpDeckLight);
                    dlr = tmpDeckLight[0];
                    dlg = tmpDeckLight[1];
                    dlb = tmpDeckLight[2];
                }

                // Telegrafowanie ataku laserowego Bossa bezpośrednio na płytach zagrożonego pasa
                if (boss.active && boss.laserState !== 'IDLE' && absZ1 < state.worldZ + boss.relZ) {
                    for (let bl = 0; bl < boss.laserLanes.length; bl++) {
                        if (Math.abs(boss.laserLanes[bl] - laneCenter) < 30) {
                            if (boss.laserState === 'WARN') {
                                const blink = 0.5 + 0.5 * Math.sin(performance.now() * 0.025 + s * 0.6);
                                dlr += 210 * blink;
                                dlg += 35 * blink;
                                dlb += 20 * blink;
                            } else {
                                dlr += 255;
                                dlg += 160;
                                dlb += 90;
                            }
                        }
                    }
                }

                const rr = clamp(((dr * shadeMult * tilePattern + 10 * (1 - fog) + sr * centerSheen + dlr) * (1 - fog) + fr * fog) | 0, 0, 255);
                const rg = clamp(((dg * shadeMult * tilePattern + 5 * (1 - fog) + sg * centerSheen + dlg) * (1 - fog) + fg * fog) | 0, 0, 255);
                const rb = clamp(((db * shadeMult * tilePattern + 22 * (1 - fog) + sb * centerSheen + dlb) * (1 - fog) + fb * fog) | 0, 0, 255);

                const deckColor = isReflectiveZone
                    ? `rgba(${rr},${rg},${rb},${deckAlpha.toFixed(3)})`
                    : `rgb(${rr},${rg},${rb})`;

                pushFlatFace([q0, q1, q2, q3], deckColor, '', 0, 56, false, true);
            }

            const vis = Math.pow(1 - clamp(distMid / FAR_Z, 0, 1), 1.48);
            if (vis > 0.025) {
                const kickP = state.kickPulse;
                const snareP = state.snarePulse;

                // Poprzeczna neonowa spoina segmentu (rozbłyskuje mocniej na werblu)
                const seamHalf = 2.0 + snareP * 0.9;
                const sFL = frameToWorld(frFar, -ROAD_HALF_WIDTH, 0.25, -seamHalf);
                const sFR = frameToWorld(frFar,  ROAD_HALF_WIDTH, 0.25, -seamHalf);
                const sBR = frameToWorld(frFar,  ROAD_HALF_WIDTH, 0.25,  seamHalf);
                const sBL = frameToWorld(frFar, -ROAD_HALF_WIDTH, 0.25,  seamHalf);
                pushFlatFace([sFL, sFR, sBR, sBL], `rgba(${gr},${gg},${gb},${(vis * (0.18 + snareP * 0.24)).toFixed(3)})`, '', 0, 49, true, true);

                // Krawężniki szosy zsynchronizowane ze stopą (parzyste segmenty) i werblem (nieparzyste segmenty)!
                let kerbCol;
                if (isEvenRow) {
                    const kr = (kickP * 195) | 0;
                    const kb = 255;
                    const ka = clamp((0.68 + kickP * 0.32) * vis, 0, 1);
                    kerbCol = `rgba(${kr},248,${kb},${ka.toFixed(3)})`;
                } else {
                    const nr = clamp((gr + snareP * (255 - gr)) | 0, 0, 255);
                    const ng = clamp((gg + snareP * (245 - gg)) | 0, 0, 255);
                    const nb = clamp((gb + snareP * (255 - gb)) | 0, 0, 255);
                    const na = clamp((0.64 + snareP * 0.36) * vis, 0, 1);
                    kerbCol = `rgba(${nr},${ng},${nb},${na.toFixed(3)})`;
                }
                const kerbExpand = (isEvenRow ? kickP * 7.5 : snareP * 6.5);
                for (const side of [-1, 1]) {
                    const railIn = side * (ROAD_HALF_WIDTH - 10);
                    const railOut = side * (ROAD_HALF_WIDTH + 6 + kerbExpand);
                    const r0 = [frNear.x + frNear.rx * railIn,  frNear.y + 0.4, frNear.z + frNear.rz * railIn];
                    const r1 = [frNear.x + frNear.rx * railOut, frNear.y + 0.4, frNear.z + frNear.rz * railOut];
                    const r2 = [frFar.x  + frFar.rx  * railOut, frFar.y  + 0.4, frFar.z  + frFar.rz  * railOut];
                    const r3 = [frFar.x  + frFar.rx  * railIn,  frFar.y  + 0.4, frFar.z  + frFar.rz  * railIn];
                    pushFlatFace([r0, r1, r2, r3], kerbCol, '', 0, 48, true, true);
                }

                // Przerywane linie podziału 5 pasów ruchu
                if (isEvenRow) {
                    const lineCol = `rgba(${gr},${gg},${gb},${(0.62 * vis).toFixed(3)})`;
                    for (let d = 0; d < LANE_DIVIDERS.length; d++) {
                        const lx = LANE_DIVIDERS[d];
                        const l0 = [frNear.x + frNear.rx * (lx - 2.6), frNear.y + 0.35, frNear.z + frNear.rz * (lx - 2.6)];
                        const l1 = [frNear.x + frNear.rx * (lx + 2.6), frNear.y + 0.35, frNear.z + frNear.rz * (lx + 2.6)];
                        const l2 = [frFar.x  + frFar.rx  * (lx + 2.6), frFar.y  + 0.35, frFar.z  + frFar.rz  * (lx + 2.6)];
                        const l3 = [frFar.x  + frFar.rx  * (lx - 2.6), frFar.y  + 0.35, frFar.z  + frFar.rz  * (lx - 2.6)];
                        pushFlatFace([l0, l1, l2, l3], lineCol, '', 0, 48, true);
                    }
                } else if (state.metroBlend > 0.25 && (rowIdx % 4 === 1)) {
                    // Holograficzne szewrony prędkości na środkowym pasie w Cyber Metropolis
                    const chAlpha = (0.42 * vis * state.metroBlend).toFixed(3);
                    const chTip = frameToWorld(frFar, 0, 0.45, 0);
                    const chL   = frameToWorld(frNear, -44, 0.45, 0);
                    const chR   = frameToWorld(frNear,  44, 0.45, 0);
                    pushFlatFace([chL, chTip, chR], `rgba(0, 235, 255, ${chAlpha})`, '', 0, 48, true);
                }
            }
        }
    }

    function enqueueLightnings3D() {
        for (let i = 0; i < lightnings3D.length; i++) {
            const bolt = lightnings3D[i];
            const alpha = clamp(bolt.life / bolt.maxLife, 0, 1);
            const col = `rgba(${bolt.rgb[0]},${bolt.rgb[1]},${bolt.rgb[2]},${(alpha * 0.92).toFixed(3)})`;
            const coreCol = `rgba(255,255,255,${(alpha * 0.95).toFixed(3)})`;

            const drawChain = (nodes, halfW) => {
                for (let k = 0; k < nodes.length - 1; k++) {
                    const a = nodes[k];
                    const b = nodes[k + 1];
                    pushFlatFace([
                        [a[0] - halfW, a[1], a[2]],
                        [a[0] + halfW, a[1], a[2]],
                        [b[0] + halfW * 0.85, b[1], b[2]],
                        [b[0] - halfW * 0.85, b[1], b[2]]
                    ], coreCol, col, 1.2, -10, true);
                }
            };

            drawChain(bolt.mainNodes, 7.5);
            for (let b = 0; b < bolt.branches.length; b++) {
                drawChain(bolt.branches[b], 3.8);
            }
        }
    }

    function enqueueShockwaves3D() {
        for (let i = 0; i < shockwaves3D.length; i++) {
            const sw = shockwaves3D[i];
            if (sw.absZ <= camera.z + NEAR_Z || sw.absZ - camera.z > FAR_Z) continue;
            getRoadFrame(sw.absZ, entFrame);

            const t = 1 - (sw.life / sw.maxLife);
            const rOut = sw.startRadius + (sw.maxRadius - sw.startRadius) * t;
            const rIn = Math.max(4, rOut - sw.width * (1 - t * 0.5));
            const crest = sw.crestH * (1 - t);
            const alpha = clamp((1 - t) * 0.85, 0.04, 0.85).toFixed(3);
            const fill = `rgba(${sw.r},${sw.g},${sw.b},${alpha})`;

            const segs = 8;
            for (let k = 0; k < segs; k++) {
                const a0 = (k / segs) * Math.PI * 2;
                const a1 = ((k + 1) / segs) * Math.PI * 2;
                const c0 = Math.cos(a0), s0 = Math.sin(a0);
                const c1 = Math.cos(a1), s1 = Math.sin(a1);

                const p0 = frameToWorld(entFrame, sw.laneX + c0 * rIn,  1.0,       s0 * rIn);
                const p1 = frameToWorld(entFrame, sw.laneX + c0 * rOut, 1.0 + crest, s0 * rOut);
                const p2 = frameToWorld(entFrame, sw.laneX + c1 * rOut, 1.0 + crest, s1 * rOut);
                const p3 = frameToWorld(entFrame, sw.laneX + c1 * rIn,  1.0,       s1 * rIn);
                pushFlatFace([p0, p1, p2, p3], fill, '#ffffff', 0.85, 6, true);
            }
        }
    }

    function enqueuePlasmaBolts3D() {
        for (let i = 0; i < projectiles3D.length; i++) {
            const b = projectiles3D[i];
            const distCam = b.absZ - camera.z;
            if (b.absZ <= camera.z + NEAR_Z || distCam > FAR_Z) continue;

            getRoadFrame(b.absZ, entFrame);
            const sc = b.scale || 1;
            const lenF = 34 * sc;
            const lenB = 26 * sc;
            const rad = 4.6 * sc;

            const nose = frameToWorld(entFrame, b.laneX, b.heightY, lenF);
            const tail = frameToWorld(entFrame, b.laneX, b.heightY, -lenB);
            const mTop = frameToWorld(entFrame, b.laneX, b.heightY + rad, 0);
            const mBot = frameToWorld(entFrame, b.laneX, b.heightY - rad, 0);
            const mRgt = frameToWorld(entFrame, b.laneX + rad * 1.25, b.heightY, 0);
            const mLft = frameToWorld(entFrame, b.laneX - rad * 1.25, b.heightY, 0);

            let fillCol, edgeCol;
            if (b.boltRgb) {
                fillCol = b.isOverclock
                    ? 'rgba(175, 255, 75, 0.96)'
                    : (b.isTrident ? 'rgba(0, 255, 165, 0.95)' : `rgba(${b.boltRgb[0]}, ${b.boltRgb[1]}, ${b.boltRgb[2]}, 0.94)`);
                edgeCol = b.isOverclock ? '#ffffb0' : '#dcffe6';
            } else {
                fillCol = b.isOverclock
                    ? 'rgba(255, 230, 80, 0.94)'
                    : (b.isTrident ? 'rgba(255, 60, 245, 0.94)' : 'rgba(215, 45, 255, 0.92)');
                edgeCol = b.isOverclock ? '#00f3ff' : '#ffffff';
            }

            const boltFaces = [
                [mTop, mRgt, nose],
                [mRgt, mBot, nose],
                [mBot, mLft, nose],
                [mLft, mTop, nose],
                [mRgt, mTop, tail],
                [mLft, mBot, tail]
            ];

            for (let f = 0; f < boltFaces.length; f++) {
                pushFlatFace(boltFaces[f], fillCol, edgeCol, 0.9, -3, true, true);
            }
        }
    }

    const mntOpts = { specular: 0.34, shininess: 16, rim: 0.28, edgeAlpha: 0.48, lineWidth: 0.95, skipPointLights: true };
    const mntLitFacadeOpts = { specular: 0.65, shininess: 26, rim: 0.42, emissive: 0.32, edgeAlpha: 0.85, lineWidth: 1.05, skipPointLights: true };

    function enqueueShadedMountains3D(zone) {
        const baseRow = Math.floor(state.worldZ / SEGMENT_LEN);
        const cols = MNT_OFFSETS.length;
        const baseCol = zone.terrainBaseRgb;
        const edgeCol = zone.mountainEdgeRgb;
        // Drugi odcień warstwowy do proceduralnego "teksturowania" zboczy, fasad wieżowców i żył magmowych!
        const strataDark = [
            (baseCol[0] * 0.68) | 0,
            (baseCol[1] * 0.68) | 0,
            (baseCol[2] * 0.74) | 0
        ];
        const windowFacadeCol = [26, 74, 138];
        const magmaVeinCol = [135, 26, 14];
        const matrixCircuitCol = [0, 96, 58];
        const astralPrismCol = [74, 48, 148];

        for (let s = MOUNTAIN_SEGMENTS; s >= -1; s--) {
            const rowIdx = baseRow + s;
            const absZ1 = rowIdx * SEGMENT_LEN;
            const absZ2 = absZ1 + SEGMENT_LEN;
            if (absZ2 <= camera.z + NEAR_Z) continue;

            const distMid = ((absZ1 + absZ2) * 0.5) - camera.z;
            if (distMid > FAR_Z + 140) continue;

            getRoadFrame(absZ1, frNear);
            getRoadFrame(absZ2, frFar);

            for (const side of [-1, 1]) {
                for (let c = 0; c < cols - 1; c++) {
                    const xIn = side * (ROAD_HALF_WIDTH + MNT_OFFSETS[c]);
                    const xOut = side * (ROAD_HALF_WIDTH + MNT_OFFSETS[c + 1]);

                    const h00 = getMountainHeight(side, c, rowIdx);
                    const h10 = getMountainHeight(side, c + 1, rowIdx);
                    const h01 = getMountainHeight(side, c, rowIdx + 1);
                    const h11 = getMountainHeight(side, c + 1, rowIdx + 1);

                    const p00 = frameToWorld(frNear, xIn,  h00, 0);
                    const p10 = frameToWorld(frNear, xOut, h10, 0);
                    const p01 = frameToWorld(frFar,  xIn,  h01, 0);
                    const p11 = frameToWorld(frFar,  xOut, h11, 0);

                    // Proceduralna "tekstura" zależna od poziomu (zero kosztu fizyki, czysty kolor poligonu!)
                    const avgH = (h00 + h10 + h01 + h11) * 0.25;
                    let cellBase = (((rowIdx + c) & 1) === 0) ? baseCol : strataDark;
                    let cellEdge = edgeCol;
                    let cellOpts = mntOpts;

                    if (state.metroBlend > 0.5) {
                        // Cyber Metropolis: Rozświetlone pasy okien na wewnętrznych ścianach wieżowców
                        const isWindowBand = (avgH > 65) && (((rowIdx * 3 + c) % 3) === 0);
                        if (isWindowBand) {
                            cellBase = windowFacadeCol;
                            cellEdge = [0, 240, 255];
                            cellOpts = mntLitFacadeOpts;
                        }
                    } else if (state.coreBlend > 0.5) {
                        // Crimson Core: Żarzące się żyły magmowe w dolinach i na ostrych graniach
                        const isMagmaVein = (((rowIdx + c * 2) % 4) === 0);
                        if (isMagmaVein) {
                            cellBase = magmaVeinCol;
                            cellEdge = [255, 185, 30];
                            cellOpts = mntLitFacadeOpts;
                        }
                    } else if (state.matrixBlend > 0.5) {
                        // Emerald Matrix: Świecące ścieżki obwodów drukowanych na tarasach danych
                        const isCircuit = (((rowIdx * 2 + c) % 3) === 0);
                        if (isCircuit) {
                            cellBase = matrixCircuitCol;
                            cellEdge = [0, 255, 148];
                            cellOpts = mntLitFacadeOpts;
                        }
                    } else if (state.voidBlend > 0.5) {
                        // Astral Void: Złoto-błękitne pryzmaty gwiezdne na zboczach monolitów
                        const isAstralVein = (((rowIdx + c * 3) % 4) === 0);
                        if (isAstralVein) {
                            cellBase = astralPrismCol;
                            cellEdge = [255, 215, 85];
                            cellOpts = mntLitFacadeOpts;
                        }
                    }

                    if (side === 1) {
                        pushShadedFace([p00, p01, p11], cellBase, cellEdge, cellOpts, zone, 22);
                        pushShadedFace([p00, p11, p10], strataDark, cellEdge, mntOpts, zone, 22);
                    } else {
                        pushShadedFace([p00, p11, p01], cellBase, cellEdge, cellOpts, zone, 22);
                        pushShadedFace([p00, p10, p11], strataDark, cellEdge, mntOpts, zone, 22);
                    }
                }
            }
        }
    }

    const hangarRimOpts = { specular: 1.25, shininess: 38, rim: 0.55, emissive: 0.2, edgeAlpha: 0.85, lineWidth: 1.15 };

    function enqueueHangarPlatform3D(zone) {
        getRoadFrame(SHIP_REL_Z, entFrame);
        const ship = getCurrentShip();
        const acc = ship.accentRgb;
        const segs = 12;
        const rIn = 46;
        const rMid = 64;
        const rOut = 74;
        const hTop = 3.6;
        const spin = hangar.turntableAngle;

        for (let i = 0; i < segs; i++) {
            const a0 = (i / segs) * Math.PI * 2 + spin * 0.35;
            const a1 = ((i + 1) / segs) * Math.PI * 2 + spin * 0.35;
            const c0 = Math.cos(a0), s0 = Math.sin(a0);
            const c1 = Math.cos(a1), s1 = Math.sin(a1);

            const pIn0  = frameToWorld(entFrame, c0 * rIn,  hTop, s0 * rIn);
            const pIn1  = frameToWorld(entFrame, c1 * rIn,  hTop, s1 * rIn);
            const pMid0 = frameToWorld(entFrame, c0 * rMid, hTop, s0 * rMid);
            const pMid1 = frameToWorld(entFrame, c1 * rMid, hTop, s1 * rMid);
            const pOut0 = frameToWorld(entFrame, c0 * rOut, 0.5,  s0 * rOut);
            const pOut1 = frameToWorld(entFrame, c1 * rOut, 0.5,  s1 * rOut);

            // Górny pierścień platformy (otwarty środek ukazuje pełne odbicie 3D myśliwca w mokrym asfalcie!)
            pushShadedFace([pIn0, pIn1, pMid1, pMid0], [24, 16, 48], acc, hangarRimOpts, zone, 12);
            // Fazowany zewnętrzny skos platformy
            pushShadedFace([pMid0, pMid1, pOut1, pOut0], [16, 10, 34], acc, hangarRimOpts, zone, 14);

            if (i % 2 === 0) {
                const g0 = frameToWorld(entFrame, c0 * (rIn - 3), hTop + 0.4, s0 * (rIn - 3));
                const g1 = frameToWorld(entFrame, c1 * (rIn - 3), hTop + 0.4, s1 * (rIn - 3));
                pushFlatFace(
                    [g0, g1, pIn1, pIn0],
                    `rgba(${acc[0]},${acc[1]},${acc[2]},0.72)`,
                    '#ffffff',
                    0.9,
                    10,
                    true
                );
            }
        }
    }

    function enqueueSingleWingRibbon(trail, rgb, baseWidth, reflLimit) {
        const count = trail.length;
        if (count < 2) return;

        const r = state.turboActive ? 255 : rgb[0];
        const g = state.turboActive ? 215 : rgb[1];
        const b = state.turboActive ? 60  : rgb[2];
        const maxW = state.turboActive ? baseWidth * 1.5 : baseWidth;

        for (let i = 0; i < count - 1; i++) {
            const n0 = trail[i];
            const n1 = trail[i + 1];
            if (n0.z <= camera.z + NEAR_Z && n1.z <= camera.z + NEAR_Z) continue;

            const t0 = 1 - i / count;
            const t1 = 1 - (i + 1) / count;
            const w0 = maxW * t0;
            const w1 = maxW * t1;
            const alpha = (state.turboActive ? 0.68 : 0.50) * t0 * t0;
            if (alpha < 0.02) continue;

            const q = [
                [n0.x - n0.rx * w0, n0.y - n0.ry * w0, n0.z - n0.rz * w0],
                [n0.x + n0.rx * w0, n0.y + n0.ry * w0, n0.z + n0.rz * w0],
                [n1.x + n1.rx * w1, n1.y + n1.ry * w1, n1.z + n1.rz * w1],
                [n1.x - n1.rx * w1, n1.y - n1.ry * w1, n1.z - n1.rz * w1]
            ];

            pushFlatFace(q, `rgba(${r},${g},${b},${alpha.toFixed(3)})`, '', 0, 2, true, true);


        }
    }

    function enqueueWingRibbonTrails3D() {
        if (state.mode === 'MENU') return;
        const ship = getCurrentShip();
        const cols = ship.ribbonColors || [ship.ribbonLeftRgb, ship.ribbonRightRgb];
        const isQuad = cols.length > 2;
        const baseW = isQuad ? 2.45 : 2.9;
        const reflLim = isQuad ? 8 : 12;

        for (let t = 0; t < cols.length && t < allWingTrails.length; t++) {
            enqueueSingleWingRibbon(allWingTrails[t], cols[t], baseW, reflLim);
        }
    }

    const shipHullOpts = { specular: 1.15, shininess: 36, rim: 0.45, edgeAlpha: 0.82, lineWidth: 1.05 };
    const shipGlassOpts = { specular: 1.95, shininess: 68, rim: 0.72, emissive: 0.25, edgeAlpha: 0.92, lineWidth: 1.1 };
    const shipPhaseOpts = { specular: 1.6, shininess: 48, rim: 0.85, emissive: 0.42, edgeAlpha: 0.95, lineWidth: 1.15, alpha: 0.42 };

    function enqueuePlayerInterceptor3D(zone) {
        // Efekt migotania kadłuba w trakcie po-kolizyjnej nietykalności
        if (state.invulnTimer > 0 && Math.floor(state.invulnTimer * 18) % 2 === 0) {
            return;
        }

        const ship = getCurrentShip();
        const tris = ship.mesh;

        // Cień kontaktowy pod kadłubem myśliwca na tafli jezdni (maleje wraz z wysokością skoku!)
        if (state.mode !== 'MENU') {
            const jumpScale = 1 / (1 + player.jumpY * 0.015);
            const shW = ship.shadowHalfW * (1 - Math.abs(player.roll) * 0.22) * jumpScale;
            const shNose = frameToWorld(shipFrame, player.laneX, 0.75, ship.shadowFrontZ * jumpScale);
            const shRight = frameToWorld(shipFrame, player.laneX + shW, 0.75, ship.shadowBackZ * 0.65 * jumpScale);
            const shTail = frameToWorld(shipFrame, player.laneX, 0.75, (ship.shadowBackZ - 4) * jumpScale);
            const shLeft = frameToWorld(shipFrame, player.laneX - shW, 0.75, ship.shadowBackZ * 0.65 * jumpScale);
            pushFlatFace([shNose, shRight, shTail, shLeft], `rgba(3, 1, 10, ${(0.66 * jumpScale).toFixed(2)})`, '', 0, 34, false, true);
        }

        const reflectShip = player.jumpY < 55;
        // Trójkąty kadłuba, skrzydeł i kabiny wybranego myśliwca + odbicie planarne 3D blisko asfaltu
        for (let i = 0; i < tris.length; i++) {
            const t = tris[i];
            const va = transformShipPoint(t.a[0], t.a[1], t.a[2]);
            const vb = transformShipPoint(t.b[0], t.b[1], t.b[2]);
            const vc = transformShipPoint(t.c[0], t.c[1], t.c[2]);
            const fVerts = [va, vb, vc];

            const matIdx = t.mat || 0;
            const isPhasing = state.phaseShiftTimer > 0;
            const baseCol = isPhasing ? [0, 215, 155] : (ship.matColors[matIdx] || ship.matColors[0]);
            const edgeCol = isPhasing ? [175, 255, 230] : (ship.matEdges[matIdx] || ship.matEdges[0]);
            const opts = isPhasing ? shipPhaseOpts : (matIdx === 2 ? shipGlassOpts : shipHullOpts);

            pushShadedFace(fVerts, baseCol, edgeCol, opts, zone);
            if (reflectShip) {
                pushReflectedShadedFace(fVerts, shipFrame, baseCol, edgeCol, opts, zone);
            }
        }

        // Stożki płomieni odrzutowych 3D z dysz myśliwca + odbicie w mokrym asfalcie
        const pulse = 0.86 + Math.sin(player.hoverPhase * 2.9) * 0.18;
        const flameLen = (state.turboActive ? 42 : (state.mode === 'MENU' ? 17 : 25)) * pulse;
        const flameR = state.turboActive ? 3.5 : 2.4;
        const flameFill = state.turboActive ? 'rgba(255, 232, 95, 0.92)' : `rgba(${ship.accentRgb[0]},${ship.accentRgb[1]},${ship.accentRgb[2]},0.86)`;
        const flameEdge = state.turboActive ? 'rgba(0, 243, 255, 0.95)' : 'rgba(255, 255, 255, 0.85)';

        for (let n = 0; n < ship.nozzles.length; n++) {
            const nz = ship.nozzles[n];
            const tip = transformShipPoint(nz[0], nz[1], nz[2] - flameLen);
            const pT = transformShipPoint(nz[0], nz[1] + flameR, nz[2]);
            const pB = transformShipPoint(nz[0], nz[1] - flameR, nz[2]);
            const pR = transformShipPoint(nz[0] + flameR, nz[1], nz[2]);
            const pL = transformShipPoint(nz[0] - flameR, nz[1], nz[2]);

            const coneFaces = [
                [pT, pR, tip],
                [pR, pB, tip],
                [pB, pL, tip],
                [pL, pT, tip]
            ];
            for (let c = 0; c < coneFaces.length; c++) {
                pushFlatFace(coneFaces[c], flameFill, flameEdge, 0.85, -1, true, true);
                if (reflectShip) {
                    pushReflectedFlatFace(coneFaces[c], shipFrame, flameFill, '', 0, true);
                }
            }
        }

        // Holograficzna kopuła 3D aktywnej Nad-Tarczy (Over-Shield) lub pierścień Magnesu wokół myśliwca
        if ((state.mode === 'PLAYING' || state.mode === 'SHOP') && (state.overShield || state.magnetTimer > 0)) {
            const auraSegs = 10;
            const spinA = player.hoverPhase * 0.55;
            if (state.overShield) {
                const radX = ship.shadowHalfW + 8;
                const radZ = 48;
                for (let k = 0; k < auraSegs; k++) {
                    if (k % 2 === 1) continue;
                    const a0 = (k / auraSegs) * Math.PI * 2 + spinA;
                    const a1 = ((k + 0.72) / auraSegs) * Math.PI * 2 + spinA;
                    const q = [
                        transformShipPoint(Math.cos(a0) * radX, 2, Math.sin(a0) * radZ),
                        transformShipPoint(Math.cos(a0) * radX * 0.86, 12, Math.sin(a0) * radZ * 0.86),
                        transformShipPoint(Math.cos(a1) * radX * 0.86, 12, Math.sin(a1) * radZ * 0.86),
                        transformShipPoint(Math.cos(a1) * radX, 2, Math.sin(a1) * radZ)
                    ];
                    pushFlatFace(q, 'rgba(0, 229, 255, 0.30)', 'rgba(200, 255, 255, 0.85)', 1.0, -4, true);
                }
            }
            if (state.magnetTimer > 0) {
                const mRad = ship.shadowHalfW + 16 + Math.sin(player.hoverPhase * 1.4) * 3;
                for (let k = 0; k < 8; k++) {
                    if (k % 2 === 0) continue;
                    const a0 = (k / 8) * Math.PI * 2 - spinA * 1.3;
                    const a1 = ((k + 0.65) / 8) * Math.PI * 2 - spinA * 1.3;
                    const q = [
                        frameToWorld(shipFrame, player.laneX + Math.cos(a0) * (mRad - 4), 3.0, Math.sin(a0) * (mRad - 4)),
                        frameToWorld(shipFrame, player.laneX + Math.cos(a0) * mRad,       3.0, Math.sin(a0) * mRad),
                        frameToWorld(shipFrame, player.laneX + Math.cos(a1) * mRad,       3.0, Math.sin(a1) * mRad),
                        frameToWorld(shipFrame, player.laneX + Math.cos(a1) * (mRad - 4), 3.0, Math.sin(a1) * (mRad - 4))
                    ];
                    pushFlatFace(q, 'rgba(255, 185, 0, 0.55)', '#ffe57f', 0.9, 10, true);
                }
            }
        }
    }

    const entFrame = {
        x: 0, y: 0, z: 0, slopeX: 0, slopeY: 0,
        rx: 1, ry: 0, rz: 0, ux: 0, uy: 1, uz: 0, tx: 0, ty: 0, tz: 1
    };

    const coinOpts = { specular: 1.75, shininess: 56, rim: 0.75, emissive: 0.34, edgeAlpha: 0.92, lineWidth: 1.15, doubleSided: true };

    // Etap 2B: Obrotowa, ośmiokątna ZŁOTA MONETA-PIERŚCIEŃ 3D z otworem w środku (100% odróżnialna od szmaragdowych skał!)
    function enqueueGoldenCoin3D(e, zone) {
        const absZ = e.absZ;
        const distCam = absZ - camera.z;
        if (absZ <= camera.z + NEAR_Z || distCam > FAR_Z + 80) return;

        getRoadFrame(absZ, entFrame);
        const bobH = e.y + Math.sin(e.rot * 1.6) * 4.5;
        const rOut = 23;
        const rIn = 10.5;
        const halfThick = 4.0;
        const sides = 6;
        const ca = Math.cos(e.rot);
        const sa = Math.sin(e.rot);

        const goldFace = [255, 196, 12];
        const goldRim  = [225, 145, 0];
        const goldEdge = [255, 250, 185];

        if (distCam < 950) {
            pushFlatFace([
                frameToWorld(entFrame, e.x - 15, 0.65, 0),
                frameToWorld(entFrame, e.x,      0.65, -15),
                frameToWorld(entFrame, e.x + 15, 0.65, 0),
                frameToWorld(entFrame, e.x,      0.65, 15)
            ], 'rgba(255, 195, 0, 0.22)', '', 0, 38, true, true);
        }

        const transformCoinLocal = (px, py, pz) => {
            const rx = px * ca + pz * sa;
            const rz = -px * sa + pz * ca;
            return frameToWorld(entFrame, e.x + rx, bobH + py, rz);
        };

        const isNear = distCam < 820;
        const outF = new Array(sides);
        const inF  = new Array(sides);
        const outB = isNear ? new Array(sides) : null;
        const inB  = isNear ? new Array(sides) : null;

        for (let k = 0; k < sides; k++) {
            const ang = (k / sides) * Math.PI * 2;
            const cx = Math.cos(ang), cy = Math.sin(ang);
            outF[k] = transformCoinLocal(cx * rOut, cy * rOut, isNear ? -halfThick : 0);
            inF[k]  = transformCoinLocal(cx * rIn,  cy * rIn,  isNear ? -halfThick : 0);
            if (isNear) {
                outB[k] = transformCoinLocal(cx * rOut, cy * rOut, halfThick);
                inB[k]  = transformCoinLocal(cx * rIn,  cy * rIn,  halfThick);
            }
        }

        for (let k = 0; k < sides; k++) {
            const nk = (k + 1) % sides;
            pushShadedFace([outF[k], outF[nk], inF[nk], inF[k]], goldFace, goldEdge, coinOpts, zone);
            if (isNear) {
                pushShadedFace([inB[k], inB[nk], outB[nk], outB[k]], goldFace, goldEdge, coinOpts, zone);
                pushShadedFace([outB[k], outB[nk], outF[nk], outF[k]], goldRim,  goldEdge, coinOpts, zone);
            }
        }
    }

    function getPowerupPalette(powerType) {
        if (powerType === 'TRIDENT') {
            return { rgb: [255, 44, 245], edge: [255, 195, 255], hex: '#ff2cf5', label: '🔱 TRÓJZĄB' };
        }
        if (powerType === 'SHIELD') {
            return { rgb: [0, 229, 255], edge: [215, 255, 255], hex: '#00e5ff', label: '🛡️ TARCZA' };
        }
        return { rgb: [255, 171, 0], edge: [255, 240, 170], hex: '#ffab00', label: '🧲 MAGNES' };
    }

    const powerupCoreOpts = { specular: 1.6, shininess: 50, rim: 0.78, emissive: 0.42, edgeAlpha: 0.95, lineWidth: 1.25, doubleSided: true };

    // Etap 2B: BRAMKA POWER-UP 3D — podwójna obręcz żyroskopowa + wysoki PIONOWY SŁUP ŚWIATŁA widoczny zza wzgórz!
    function enqueuePowerupGate3D(e, zone) {
        const absZ = e.absZ;
        const distCam = absZ - camera.z;
        if (absZ <= camera.z + NEAR_Z || distCam > FAR_Z + 120) return;

        getRoadFrame(absZ, entFrame);
        const pal = getPowerupPalette(e.powerType);
        const cr = pal.rgb[0], cg = pal.rgb[1], cb = pal.rgb[2];
        const fogVis = 1 - Math.pow(clamp(distCam / FAR_Z, 0, 1), 1.55);
        const centerY = 50 + Math.sin(e.rot * 1.5) * 5;
        const reflectHere = distCam < REFLECTION_MAX_DIST;

        // 1. PIONOWY SŁUP ŚWIATŁA (Sky Beacon 3D) bijący wysoko w niebo (y = 0 -> 350)
        if (fogVis > 0.04) {
            const bwBase = 24;
            const bwTop = 7;
            const beaconH = 350;
            const bAlpha = (0.24 * fogVis).toFixed(3);
            const coreAlpha = (0.44 * fogVis).toFixed(3);

            // Krzyżujące się dwie płaszczyzny słupa światła 3D (widoczne pod każdym kątem zakrętu)
            pushFlatFace([
                frameToWorld(entFrame, e.x - bwBase, 1, 0),
                frameToWorld(entFrame, e.x + bwBase, 1, 0),
                frameToWorld(entFrame, e.x + bwTop, beaconH, 0),
                frameToWorld(entFrame, e.x - bwTop, beaconH, 0)
            ], `rgba(${cr},${cg},${cb},${bAlpha})`, '', 0, 14, true);

            pushFlatFace([
                frameToWorld(entFrame, e.x - bwBase * 0.36, 1, -6),
                frameToWorld(entFrame, e.x + bwBase * 0.36, 1,  6),
                frameToWorld(entFrame, e.x + bwTop * 0.35, beaconH * 0.85,  2),
                frameToWorld(entFrame, e.x - bwTop * 0.35, beaconH * 0.85, -2)
            ], `rgba(255,255,255,${coreAlpha})`, '', 0, 13, true);

            // Świecący pierścień lądowiska na asfalcie
            const padR = 56;
            pushFlatFace([
                frameToWorld(entFrame, e.x - padR, 0.8, 0),
                frameToWorld(entFrame, e.x,        0.8, -padR),
                frameToWorld(entFrame, e.x + padR, 0.8, 0),
                frameToWorld(entFrame, e.x,        0.8,  padR)
            ], `rgba(${cr},${cg},${cb},${(0.32 * fogVis).toFixed(3)})`, pal.hex, 1.3, 36, true);
        }

        // 2. ZEWNĘTRZNA OBRĘCZ PORTALOWA 3D (10 segmentów rozpiętych w poprzek pasa ruchu — przelatujesz przez środek!)
        const outerSegs = 10;
        const rOuter1 = 44;
        const rOuter2 = 53;
        for (let k = 0; k < outerSegs; k++) {
            const a0 = (k / outerSegs) * Math.PI * 2 + e.rot * 0.7;
            const a1 = ((k + 1) / outerSegs) * Math.PI * 2 + e.rot * 0.7;
            const c0 = Math.cos(a0), s0 = Math.sin(a0);
            const c1 = Math.cos(a1), s1 = Math.sin(a1);

            const q = [
                frameToWorld(entFrame, e.x + c0 * rOuter1, centerY + s0 * rOuter1, 0),
                frameToWorld(entFrame, e.x + c0 * rOuter2, centerY + s0 * rOuter2, 0),
                frameToWorld(entFrame, e.x + c1 * rOuter2, centerY + s1 * rOuter2, 0),
                frameToWorld(entFrame, e.x + c1 * rOuter1, centerY + s1 * rOuter1, 0)
            ];
            const segAlpha = (k % 2 === 0) ? 0.88 : 0.45;
            pushFlatFace(q, `rgba(${cr},${cg},${cb},${segAlpha})`, '#ffffff', 1.0, -2, true);
            if (reflectHere && k % 2 === 0) {
                pushReflectedFlatFace(q, entFrame, `rgba(${cr},${cg},${cb},0.55)`, '', 0, true);
            }
        }

        // 3. WEWNĘTRZNY PIERŚCIEŃ ŻYROSKOPOWY 3D (obracający się w osi Z/X) + Rdzeń Ikony 3D
        const innerSegs = 8;
        const rIn1 = 27;
        const rIn2 = 33;
        const tilt = Math.sin(e.rot * 1.3) * 0.65;
        const ct = Math.cos(tilt), st = Math.sin(tilt);

        for (let k = 0; k < innerSegs; k++) {
            if (k % 2 === 1) continue;
            const a0 = (k / innerSegs) * Math.PI * 2 - e.rot * 1.5;
            const a1 = ((k + 0.78) / innerSegs) * Math.PI * 2 - e.rot * 1.5;
            const x0 = Math.cos(a0), y0 = Math.sin(a0);
            const x1 = Math.cos(a1), y1 = Math.sin(a1);

            const qIn = [
                frameToWorld(entFrame, e.x + x0 * rIn1 * ct, centerY + y0 * rIn1, x0 * rIn1 * st * 28 * 0.04),
                frameToWorld(entFrame, e.x + x0 * rIn2 * ct, centerY + y0 * rIn2, x0 * rIn2 * st * 28 * 0.04),
                frameToWorld(entFrame, e.x + x1 * rIn2 * ct, centerY + y1 * rIn2, x1 * rIn2 * st * 28 * 0.04),
                frameToWorld(entFrame, e.x + x1 * rIn1 * ct, centerY + y1 * rIn1, x1 * rIn1 * st * 28 * 0.04)
            ];
            pushFlatFace(qIn, 'rgba(255, 255, 255, 0.85)', pal.hex, 1.0, -4, true);
        }

        // Centralny ośmiościan emblematu Power-Upa
        const coreR = 16;
        const cR = Math.cos(e.rot * 1.8), sR = Math.sin(e.rot * 1.8);
        const topP = frameToWorld(entFrame, e.x, centerY + coreR * 1.25, 0);
        const botP = frameToWorld(entFrame, e.x, centerY - coreR * 1.25, 0);
        const eq = [
            frameToWorld(entFrame, e.x + cR * coreR, centerY, sR * coreR),
            frameToWorld(entFrame, e.x - sR * coreR, centerY, cR * coreR),
            frameToWorld(entFrame, e.x - cR * coreR, centerY, -sR * coreR),
            frameToWorld(entFrame, e.x + sR * coreR, centerY, -cR * coreR)
        ];
        for (let k = 0; k < 4; k++) {
            const nk = (k + 1) % 4;
            pushShadedFace([eq[k], topP, eq[nk]], pal.rgb, pal.edge, powerupCoreOpts, zone);
            pushShadedFace([eq[nk], botP, eq[k]], pal.rgb, pal.edge, powerupCoreOpts, zone);
        }
    }

    const obsOpts = { specular: 1.18, shininess: 40, rim: 0.42, edgeAlpha: 0.78, lineWidth: 1.2 };
    const crystalBarrierOpts = { specular: 1.48, shininess: 48, rim: 0.72, emissive: 0.38, edgeAlpha: 0.9, lineWidth: 1.25 };

    // Laser prowadzący po krzywiźnie szosy + obracający się w 3D romb namierzania TARGET-LOCK
    function enqueueLaserSightAndTargetLock3D() {
        if (player.jumpY > 28) return;
        const shipAbsZ = state.worldZ + SHIP_REL_Z;
        const locked = state.lockedTarget;
        const maxSightDist = locked ? Math.min(1650, locked.z - SHIP_REL_Z - 20) : 580;
        const segStep = 95;

        let beamFill = 'rgba(0, 243, 255, 0.20)';
        const isArmorBreakLock = !!(locked && !locked.destructible);
        if (locked) {
            beamFill = isArmorBreakLock ? 'rgba(255, 185, 40, 0.48)' : 'rgba(0, 255, 136, 0.48)';
        } else if (state.aimWarningArmor) {
            beamFill = 'rgba(255, 75, 35, 0.34)';
        }

        // Przerywana wiązka laserowa biegnąca po asfalcie przed dziobem myśliwca
        for (let d = 55; d < maxSightDist; d += segStep) {
            const zA = shipAbsZ + d;
            const zB = shipAbsZ + Math.min(maxSightDist, d + segStep * 0.56);
            if (zB <= zA + 8) continue;

            getRoadFrame(zA, frNear);
            getRoadFrame(zB, frFar);
            const fade = 1 - clamp(d / 1650, 0, 0.85);
            const hw = (locked ? 3.4 : 2.1) * fade;

            const q0 = frameToWorld(frNear, player.laneX - hw, 0.9, 0);
            const q1 = frameToWorld(frNear, player.laneX + hw, 0.9, 0);
            const q2 = frameToWorld(frFar,  player.laneX + hw, 0.9, 0);
            const q3 = frameToWorld(frFar,  player.laneX - hw, 0.9, 0);
            pushFlatFace([q0, q1, q2, q3], beamFill, '', 0, 25, true);
        }

        // Holograficzny pierścień 3D TARGET-LOCK wokół namierzonego szmaragdowego reaktora
        if (locked && locked.absZ > camera.z + NEAR_Z) {
            getRoadFrame(locked.absZ, entFrame);
            const centerY = locked.type === 'SPIKED' ? 62 : locked.height * 0.52;
            const spin = state.worldZ * 0.008;
            const pulse = 1 + Math.sin(state.worldZ * 0.025) * 0.08;
            const rOut = (locked.radius + 20) * pulse;
            const rIn = rOut - 7.5;
            const segs = 8;

            for (let i = 0; i < segs; i++) {
                if (i % 2 === 1) continue; // 4 zakrzywione klamry celownicze 3D
                const a0 = (i / segs) * Math.PI * 2 + spin;
                const a1 = ((i + 0.72) / segs) * Math.PI * 2 + spin;
                const c0 = Math.cos(a0), s0 = Math.sin(a0);
                const c1 = Math.cos(a1), s1 = Math.sin(a1);

                const p0 = frameToWorld(entFrame, locked.x + c0 * rIn,  centerY + s0 * rIn,  -26);
                const p1 = frameToWorld(entFrame, locked.x + c0 * rOut, centerY + s0 * rOut, -26);
                const p2 = frameToWorld(entFrame, locked.x + c1 * rOut, centerY + s1 * rOut, -26);
                const p3 = frameToWorld(entFrame, locked.x + c1 * rIn,  centerY + s1 * rIn,  -26);

                pushFlatFace([p0, p1, p2, p3], isArmorBreakLock ? 'rgba(255, 185, 40, 0.82)' : 'rgba(0, 255, 136, 0.78)', '#ffffff', 1.1, -18, true);
                if (locked.absZ - camera.z < REFLECTION_MAX_DIST) {
                    pushReflectedFlatFace([p0, p1, p2, p3], entFrame, 'rgba(0, 255, 136, 0.55)', '', 0, true);
                }
            }
        }
    }

    function renderTargetLockHUD(cx, cy) {
        if (state.mode !== 'PLAYING') return;

        // Czytelne etykiety 3D -> 2D nad zbliżającymi się bramkami POWER-UP (widoczne już z daleka!)
        ctx.save();
        ctx.textAlign = 'center';
        for (let i = 0; i < entities.length; i++) {
            const e = entities[i];
            const isChainObs = (e.kind === 'OBSTACLE' && e.isChainReactor);
            const isSpecial = (e.kind === 'POWERUP' || e.kind === 'RAMP' || e.kind === 'BOOST_PAD' ||
                               e.kind === 'VAULT_DRONE' || e.kind === 'PHASE_GATE' || e.kind === 'GRAVITY_WELL' || isChainObs);
            if (!isSpecial) continue;
            if (e.absZ <= camera.z + NEAR_Z || e.z > 1550) continue;
            getRoadFrame(e.absZ, entFrame);
            let lblY = 34;
            let lblText = '⚡ BOOST';
            let lblHex = '#32ff6e';
            if (e.kind === 'POWERUP') {
                const pal = getPowerupPalette(e.powerType);
                lblText = pal.label;
                lblHex = pal.hex;
                lblY = 118;
            } else if (e.kind === 'RAMP') {
                lblText = '▲ SKOCZNIA';
                lblHex = '#00f3ff';
                lblY = 64;
            } else if (e.kind === 'VAULT_DRONE') {
                lblText = `💰 SKARBIEC [${Math.ceil(e.hp)}]`;
                lblHex = '#ffd54f';
                lblY = 98;
            } else if (e.kind === 'PHASE_GATE') {
                lblText = '🌀 BRAMA FAZOWA';
                lblHex = '#00ffaa';
                lblY = 106;
            } else if (e.kind === 'GRAVITY_WELL') {
                lblText = '🌀 WIR GRAWITACJI';
                lblHex = '#ff80ff';
                lblY = 86;
            } else if (isChainObs) {
                lblText = '💥 ŁAŃCUCH';
                lblHex = '#ffd54f';
                lblY = 156;
            }
            const lblPt = frameToWorld(entFrame, e.x, lblY, 0);
            worldToCameraFast(lblPt[0], lblPt[1], lblPt[2], tmpP1);
            if (tmpP1.z <= NEAR_Z) continue;
            const sp = projectCamPoint(tmpP1, cx, cy);
            ctx.globalAlpha = clamp(1 - e.z / 1550, 0.25, 1);
            ctx.font = '900 11.5px "Segoe UI", system-ui, sans-serif';
            ctx.lineWidth = 3;
            ctx.strokeStyle = 'rgba(5, 2, 16, 0.9)';
            ctx.strokeText(lblText, sp.x, sp.y);
            ctx.fillStyle = lblHex;
            ctx.fillText(lblText, sp.x, sp.y);
        }
        ctx.restore();

        if (!player.alive || !state.lockedTarget) return;
        const locked = state.lockedTarget;
        if (locked.absZ <= camera.z + NEAR_Z) return;

        getRoadFrame(locked.absZ, entFrame);
        const topPt = frameToWorld(entFrame, locked.x, locked.height + 26, 0);
        worldToCameraFast(topPt[0], topPt[1], topPt[2], tmpP1);
        if (tmpP1.z <= NEAR_Z) return;

        const sp = projectCamPoint(tmpP1, cx, cy);
        const isArmorTarget = !locked.destructible;
        const lockTxt = locked.customLockLabel
            ? locked.customLockLabel
            : (locked.isBossPart
                ? '◈ CEL [RDZEŃ BOSSA] ◈'
                : (locked.isChainReactor
                    ? '◈ REAKTOR ŁAŃCUCHOWY ◈'
                    : (locked.isGlitch
                        ? '◈ GLITCH [OTWARTY] ◈'
                        : (isArmorTarget ? `◈ PANCERZ [${Math.ceil(locked.armorHp || 3)} HP] ◈` : '◈ CEL [STRZAŁ] ◈'))));
        ctx.save();
        ctx.textAlign = 'center';
        ctx.font = '900 12px "Segoe UI", system-ui, sans-serif';
        ctx.lineWidth = 3;
        ctx.strokeStyle = 'rgba(4, 12, 8, 0.92)';
        ctx.strokeText(lockTxt, sp.x, sp.y);
        ctx.fillStyle = isArmorTarget ? '#ffcc40' : '#00ff88';
        ctx.fillText(lockTxt, sp.x, sp.y);
        ctx.restore();
    }

    /* ====================================================================
       10B. MODELE 3D BOSSÓW (HELIOS-I, AEGIS-II ORAZ WIELKI OMEGA OVERLORD)
       ==================================================================== */
    const bossArmorOpts = { specular: 1.35, shininess: 44, rim: 0.55, edgeAlpha: 0.88, lineWidth: 1.25 };
    const bossCoreOpts = { specular: 1.8, shininess: 60, rim: 0.8, emissive: 0.45, edgeAlpha: 0.95, lineWidth: 1.3 };

    function enqueueBossOctaModule(FW, cx, cy, cz, rx, ry, rz, baseRgb, edgeRgb, opts, zone, doReflect) {
        const top = FW(cx, cy + ry, cz);
        const bot = FW(cx, cy - ry, cz);
        const pF  = FW(cx, cy, cz - rz);
        const pB  = FW(cx, cy, cz + rz);
        const pR  = FW(cx + rx, cy, cz);
        const pL  = FW(cx - rx, cy, cz);

        const faces = [
            [pF, pR, top], [pR, pB, top], [pB, pL, top], [pL, pF, top],
            [pR, pF, bot], [pB, pR, bot], [pL, pB, bot], [pF, pL, bot]
        ];
        for (let i = 0; i < faces.length; i++) {
            pushShadedFace(faces[i], baseRgb, edgeRgb, opts, zone);
            if (doReflect && i < 4) {
                pushReflectedShadedFace(faces[i], entFrame, baseRgb, edgeRgb, opts, zone);
            }
        }
    }

    function enqueueSectorBoss3D(zone) {
        const bAbsZ = state.worldZ + boss.relZ;
        const distCam = bAbsZ - camera.z;
        if (bAbsZ <= camera.z + NEAR_Z || distCam > FAR_Z + 200) return;

        getRoadFrame(bAbsZ, entFrame);
        const cr = Math.cos(boss.roll), sr = Math.sin(boss.roll);
        const hoverY = boss.y + Math.sin(boss.rot * 1.4) * 7;
        const doReflect = distCam < REFLECTION_MAX_DIST;

        // Transformacja uwzględniająca przechył Bossa podczas zmiany pasów
        const FW = (lx, ly, lz) => {
            const dx = lx * cr - ly * sr;
            const dy = lx * sr + ly * cr;
            return frameToWorld(entFrame, boss.x + dx, hoverY + dy, lz);
        };

        // Cień kontaktowy pod Bossem na asfalcie
        const shSpan = boss.tier === 6 ? 210 : (boss.tier === 4 ? 195 : (boss.tier === 5 ? 125 : (boss.tier === 2 ? 115 : (boss.tier === 0 ? 105 : 88))));
        pushFlatFace([
            frameToWorld(entFrame, boss.x - shSpan, 0.85, -45),
            frameToWorld(entFrame, boss.x + shSpan, 0.85, -45),
            frameToWorld(entFrame, boss.x + shSpan, 0.85,  45),
            frameToWorld(entFrame, boss.x - shSpan, 0.85,  45)
        ], 'rgba(4, 1, 12, 0.72)', '', 0, 36, false, true);

        const hitMix = boss.hitFlash;
        const flashWhite = [255, 245, 220];

        if (boss.tier === 0) {
            // POLICE LOCKDOWN BOSS: ENFORCER-0 — grafitowy przechwytujący inter­ceptor z czerwono-niebieską sygnaturą.
            const hullCol = hitMix > 0.1 ? flashWhite : [18, 28, 46];
            const coreCol = hitMix > 0.1 ? flashWhite : [70, 180, 255];
            enqueueBossOctaModule(FW, 0, 0, 0, 74, 30, 40, hullCol, [255, 95, 45], bossArmorOpts, zone, doReflect);
            enqueueBossOctaModule(FW, 0, 0, -38, 28, 20, 22, coreCol, [225, 245, 255], bossCoreOpts, zone, false);
            for (const s of [-1, 1]) {
                const sx = s * (70 + Math.sin(boss.rot*1.5)*8);
                enqueueBossOctaModule(FW, sx, 4, 4, 20, 20, 44, [28, 58, 88], [255, 70, 45], bossArmorOpts, zone, doReflect);
                pushFlatFace([FW(s*32,18,8),FW(s*108,28,-12),FW(s*108,-8,-12),FW(s*32,-12,8)], s<0?'rgba(70,180,255,0.78)':'rgba(255,70,45,0.78)', '#ffffff', 1.2,-2,true);
            }
        } else if (boss.tier === 1) {
            // BOSS 1: HELIOS-I (Strażnik Horyzontu - złoto-magentowy dron solarny z 4 wirującymi ostrzami pryzmatycznymi)
            const hullCol = hitMix > 0.1 ? flashWhite : [68, 18, 86];
            const coreCol = hitMix > 0.1 ? flashWhite : [0, 235, 125];
            const wingCol = [255, 165, 20];

            enqueueBossOctaModule(FW, 0, 0, 0, 56, 36, 44, hullCol, [255, 60, 175], bossArmorOpts, zone, doReflect);
            // Wrażliwy szmaragdowy rdzeń z przodu od strony gracza
            enqueueBossOctaModule(FW, 0, 0, -32, 26, 24, 22, coreCol, [200, 255, 230], bossCoreOpts, zone, false);

            // 4 obracające się łopaty solarne wokół rdzenia
            for (let k = 0; k < 4; k++) {
                const a = boss.rot + (k * Math.PI * 0.5);
                const ca = Math.cos(a), sa = Math.sin(a);
                const pIn1 = FW(ca * 48 - sa * 12, sa * 48 + ca * 12, 4);
                const pIn2 = FW(ca * 48 + sa * 12, sa * 48 - ca * 12, 4);
                const pTip = FW(ca * 112, sa * 112, -8);
                pushShadedFace([pIn1, pTip, pIn2], wingCol, [255, 245, 160], bossCoreOpts, zone);
                pushShadedFace([pIn2, pTip, pIn1], wingCol, [255, 245, 160], bossCoreOpts, zone);
            }
        } else if (boss.tier === 2) {
            // BOSS 2: AEGIS-II (Egzekutor Metropolis - dwuskrzydłowa kanonierka korporacyjna z tarczami bocznymi)
            const hullCol = hitMix > 0.1 ? flashWhite : [22, 36, 78];
            const coreCol = hitMix > 0.1 ? flashWhite : [0, 240, 140];
            const podCol  = [40, 20, 88];

            enqueueBossOctaModule(FW, 0, 0, 0, 68, 32, 48, hullCol, [0, 235, 255], bossArmorOpts, zone, doReflect);
            enqueueBossOctaModule(FW, 0, -2, -36, 30, 22, 22, coreCol, [190, 255, 235], bossCoreOpts, zone, false);

            // Dwie pancerne gondole skrzydłowe z pylonami laserowymi
            for (const s of [-1, 1]) {
                const wx = s * 92;
                enqueueBossOctaModule(FW, wx, 4, 8, 28, 38, 42, podCol, [175, 95, 255], bossArmorOpts, zone, doReflect);
                // Łącznik skrzydła z proceduralnym pasem świetlnym
                pushFlatFace([
                    FW(s * 48, 6, -12),
                    FW(s * 76, 8, -8),
                    FW(s * 76, -4, -8),
                    FW(s * 48, -4, -12)
                ], 'rgba(0, 235, 255, 0.82)', '#ffffff', 1.0, 0, true);
            }
        } else if (boss.tier === 3) {
            // SOLAR FLARE BOSS: FLARE-0 — smukły złoto-bursztynowy procesor.
            const hullCol = hitMix > 0.1 ? flashWhite : [82,42,10];
            const coreCol = hitMix > 0.1 ? flashWhite : [255,188,56];
            enqueueBossOctaModule(FW,0,0,0,72,26,38,hullCol,[255,238,164],bossArmorOpts,zone,doReflect);
            enqueueBossOctaModule(FW,0,0,-38,24,18,20,coreCol,[255,255,220],bossCoreOpts,zone,false);
            for(const s of [-1,1]){
                enqueueBossOctaModule(FW,s*78,4,4,18,26,48,[140,68,12],[255,178,42],bossArmorOpts,zone,doReflect);
                pushShadedFace([FW(s*46,18,8),FW(s*118,22,-18),FW(s*54,-10,-12)],[255,132,20],[255,238,150],bossCoreOpts,zone);
            }
        } else if (boss.tier === 5) {
            // BOSS 4: VIPER-IV (Fantom Matrycy - zwinny cyber-wąż przechwytujący z podwójnym ogonem i kłami reaktorowymi)
            const hullCol = hitMix > 0.1 ? flashWhite : [10, 48, 36];
            const finCol  = [18, 84, 62];
            const coreCol = hitMix > 0.1 ? flashWhite : [0, 255, 145];

            enqueueBossOctaModule(FW, 0, 0, 0, 62, 26, 54, hullCol, [0, 255, 148], bossArmorOpts, zone, doReflect);
            enqueueBossOctaModule(FW, 0, -2, -40, 28, 20, 24, coreCol, [210, 255, 235], bossCoreOpts, zone, false);

            // Dwa wygięte do przodu kły skrzydłowe + pulsujące ogony stingerów
            for (const s of [-1, 1]) {
                const sway = Math.sin(boss.rot * 2.2 + s) * 10;
                enqueueBossOctaModule(FW, s * 86, 6 + sway * 0.4, -14, 22, 18, 48, finCol, [80, 255, 190], bossArmorOpts, zone, doReflect);
                enqueueBossOctaModule(FW, s * 46, 26, 28, 14, 28, 30, hullCol, [0, 243, 255], bossArmorOpts, zone, false);
            }
        } else if (boss.tier === 6) {
            // FINAŁOWY BOSS 6: CHRONOS PRIME (Władca Osobliwości - 3-modułowy Astralny Pancernik z Pylonami Czasoprzestrzeni i Aureolą Akrecyjną!)
            const shieldsUp = (boss.leftWingHp > 0 || boss.rightWingHp > 0);
            const hullCol = hitMix > 0.1 ? flashWhite : [26, 14, 62];
            const crownCol = [54, 28, 110];
            const coreCol = hitMix > 0.1 ? flashWhite : (shieldsUp ? [95, 55, 140] : [0, 255, 145]);

            enqueueBossOctaModule(FW, 0, 0, 10, 94, 52, 66, hullCol, [255, 208, 65], bossArmorOpts, zone, doReflect);
            enqueueBossOctaModule(FW, 0, 54, 14, 46, 38, 38, crownCol, [140, 230, 255], bossArmorOpts, zone, false);
            enqueueBossOctaModule(FW, 0, -4, -46, 40, 36, 28, coreCol, shieldsUp ? [255, 195, 65] : [215, 255, 235], bossCoreOpts, zone, false);

            // Wirująca złota aureola osobliwości nad koroną Chronosa
            const haloSegs = 8;
            const hRadIn = 64, hRadOut = 78;
            for (let k = 0; k < haloSegs; k++) {
                const a0 = boss.rot * 0.9 + (k / haloSegs) * Math.PI * 2;
                const a1 = boss.rot * 0.9 + ((k + 1) / haloSegs) * Math.PI * 2;
                pushFlatFace([
                    FW(Math.cos(a0) * hRadIn,  82, 14 + Math.sin(a0) * hRadIn * 0.5),
                    FW(Math.cos(a0) * hRadOut, 82, 14 + Math.sin(a0) * hRadOut * 0.5),
                    FW(Math.cos(a1) * hRadOut, 82, 14 + Math.sin(a1) * hRadOut * 0.5),
                    FW(Math.cos(a1) * hRadIn,  82, 14 + Math.sin(a1) * hRadIn * 0.5)
                ], (k & 1) === 0 ? 'rgba(255, 210, 70, 0.88)' : 'rgba(130, 225, 255, 0.78)', '#ffffff', 1.0, -3, true);
            }

            // 2 Orbitujące Pylony Czasoprzestrzeni (na x = -155 oraz x = +155)
            const pylons = [
                { side: -1, hp: boss.leftWingHp, flash: boss.leftFlash },
                { side:  1, hp: boss.rightWingHp, flash: boss.rightFlash }
            ];
            for (let w = 0; w < pylons.length; w++) {
                const wg = pylons[w];
                if (wg.hp <= 0) continue;
                const wx = wg.side * 155;
                const bobP = Math.sin(boss.rot * 2 + wg.side) * 8;
                const wCol = wg.flash > 0.1 ? flashWhite : [0, 215, 115];

                enqueueBossOctaModule(FW, wg.side * 102, 4, 8, 38, 16, 24, [38, 22, 82], [255, 205, 65], bossArmorOpts, zone, false);
                enqueueBossOctaModule(FW, wx, bobP, -6, 44, 52, 42, wCol, [205, 255, 230], bossCoreOpts, zone, doReflect);

                pushFlatFace([
                    FW(wx - wg.side * 30, bobP + 2, -26),
                    FW(wg.side * 44, 4, -50),
                    FW(wg.side * 44, -6, -50),
                    FW(wx - wg.side * 30, bobP - 6, -26)
                ], 'rgba(255, 208, 70, 0.82)', '#80e8ff', 1.0, -4, true);
            }

            if (shieldsUp) {
                const shR = 68;
                for (let k = 0; k < 6; k++) {
                    const a0 = -boss.rot * 0.9 + (k / 6) * Math.PI * 2;
                    const a1 = -boss.rot * 0.9 + ((k + 1) / 6) * Math.PI * 2;
                    pushFlatFace([
                        FW(0, -4, -68),
                        FW(Math.cos(a0) * shR, -4 + Math.sin(a0) * shR, -64),
                        FW(Math.cos(a1) * shR, -4 + Math.sin(a1) * shR, -64)
                    ], 'rgba(180, 95, 255, 0.34)', 'rgba(255, 215, 85, 0.9)', 1.15, -8, true);
                }
            }
        } else if (boss.tier === 7) {
            // QUANTUM GRID BOSS: GRID-0 — kobaltowo-fioletowy rdzeń w sześciennej siatce.
            const hullCol = hitMix > 0.1 ? flashWhite : [28,18,82];
            const coreCol = hitMix > 0.1 ? flashWhite : [130,95,255];
            enqueueBossOctaModule(FW,0,0,0,74,30,40,hullCol,[205,180,255],bossArmorOpts,zone,doReflect);
            enqueueBossOctaModule(FW,0,0,-38,28,20,22,coreCol,[220,245,255],bossCoreOpts,zone,false);
            for(const s of [-1,1]){
                enqueueBossOctaModule(FW,s*78,4,4,20,20,44,[75,48,170],[150,225,255],bossArmorOpts,zone,doReflect);
                pushFlatFace([FW(s*32,18,8),FW(s*108,28,-12),FW(s*108,-8,-12),FW(s*32,-12,8)],'rgba(118,95,255,0.72)','rgba(210,245,255,0.92)',1.2,-2,true);
            }
        } else if (boss.tier === 4) {
            // BOSS 4: OMEGA-III (Kolosalny, 3-modułowy Pancernik Rdzenia!)
            const shieldsUp = (boss.leftWingHp > 0 || boss.rightWingHp > 0);
            const hullCol = hitMix > 0.1 ? flashWhite : [56, 12, 18];
            const crownCol = [92, 22, 14];
            const coreCol = hitMix > 0.1 ? flashWhite : (shieldsUp ? [120, 35, 35] : [0, 250, 130]);

            // Masywny korpus główny Cytadeli Omega + górna iglica dowodzenia
            enqueueBossOctaModule(FW, 0, 0, 8, 88, 48, 62, hullCol, [255, 145, 20], bossArmorOpts, zone, doReflect);
            enqueueBossOctaModule(FW, 0, 48, 14, 42, 34, 36, crownCol, [255, 215, 80], bossArmorOpts, zone, false);
            // Centralny Reaktor Omega
            enqueueBossOctaModule(FW, 0, -4, -44, 38, 34, 26, coreCol, shieldsUp ? [255, 90, 50] : [210, 255, 230], bossCoreOpts, zone, false);

            // Ramiona nośne i 2 Zewnętrzne Generatory Pancerza (na x = -145 oraz x = +145)
            const wings = [
                { side: -1, hp: boss.leftWingHp, flash: boss.leftFlash },
                { side:  1, hp: boss.rightWingHp, flash: boss.rightFlash }
            ];
            for (let w = 0; w < wings.length; w++) {
                const wg = wings[w];
                if (wg.hp <= 0) continue;
                const wx = wg.side * 145;
                const wCol = wg.flash > 0.1 ? flashWhite : [0, 205, 105];
                const armCol = [44, 14, 20];

                // Pancerny mostek łączący skrzydło z cytadelą
                enqueueBossOctaModule(FW, wg.side * 96, 4, 8, 36, 16, 24, armCol, [255, 120, 30], bossArmorOpts, zone, false);
                // Wrażliwy szmaragdowy Generator Skrzydłowy (cel w Fazie 1!)
                enqueueBossOctaModule(FW, wx, 0, -6, 44, 42, 42, wCol, [195, 255, 225], bossCoreOpts, zone, doReflect);

                // Wiązka zasilająca biegnąca z generatora do tarczy centralnej
                pushFlatFace([
                    FW(wx - wg.side * 30, 2, -26),
                    FW(wg.side * 42, 4, -48),
                    FW(wg.side * 42, -6, -48),
                    FW(wx - wg.side * 30, -6, -26)
                ], 'rgba(255, 90, 30, 0.78)', '#ffcc00', 1.0, -4, true);
            }

            // Półprzezroczysta czerwona tarcza heksagonalna chroniąca Rdzeń Omega w Fazie 1
            if (shieldsUp) {
                const shR = 64;
                for (let k = 0; k < 6; k++) {
                    const a0 = boss.rot * 0.8 + (k / 6) * Math.PI * 2;
                    const a1 = boss.rot * 0.8 + ((k + 1) / 6) * Math.PI * 2;
                    pushFlatFace([
                        FW(0, -4, -66),
                        FW(Math.cos(a0) * shR, -4 + Math.sin(a0) * shR, -62),
                        FW(Math.cos(a1) * shR, -4 + Math.sin(a1) * shR, -62)
                    ], 'rgba(255, 45, 30, 0.34)', 'rgba(255, 180, 90, 0.85)', 1.1, -8, true);
                }
            }
        }

        // Aktywne wiązki lasera 3D wystrzeliwane przez Bossa wzdłuż namierzonych pasów szosy!
        if (boss.laserState === 'FIRE') {
            const startZ = state.worldZ + 40;
            const stepZ = 140;
            for (let bl = 0; bl < boss.laserLanes.length; bl++) {
                const laneX = boss.laserLanes[bl];
                for (let zCur = startZ; zCur < bAbsZ - 20; zCur += stepZ) {
                    const zNext = Math.min(bAbsZ - 20, zCur + stepZ);
                    getRoadFrame(zCur, frNear);
                    getRoadFrame(zNext, frFar);

                    // Pionowa i pozioma wstęga niszczycielskiego promienia 3D
                    pushFlatFace([
                        frameToWorld(frNear, laneX - 24, 18, 0),
                        frameToWorld(frNear, laneX + 24, 18, 0),
                        frameToWorld(frFar,  laneX + 24, 24, 0),
                        frameToWorld(frFar,  laneX - 24, 24, 0)
                    ], 'rgba(255, 50, 30, 0.86)', '#ffffff', 1.1, -6, true);

                    pushFlatFace([
                        frameToWorld(frNear, laneX - 9, 20, 0),
                        frameToWorld(frNear, laneX + 9, 20, 0),
                        frameToWorld(frFar,  laneX + 9, 26, 0),
                        frameToWorld(frFar,  laneX - 9, 26, 0)
                    ], 'rgba(255, 245, 200, 0.95)', '', 0, -7, true);
                }
            }
        }
    }

    function enqueueVaultDrone3D(e, zone) {
        const distCam = e.absZ - camera.z;
        if (e.absZ <= camera.z + NEAR_Z || distCam > FAR_Z) return;
        getRoadFrame(e.absZ, entFrame);

        const bobY = e.y + Math.sin(e.rot * 1.5) * 5;
        const flash = e.hitFlash > 0.1;
        const goldCol = flash ? [255, 255, 230] : [255, 195, 25];
        const darkGold = flash ? [255, 240, 180] : [185, 115, 12];
        const edgeGold = [255, 250, 180];

        // Cień drona na asfalcie
        pushFlatFace([
            frameToWorld(entFrame, e.x - 42, 0.75, -24),
            frameToWorld(entFrame, e.x + 42, 0.75, -24),
            frameToWorld(entFrame, e.x + 42, 0.75,  24),
            frameToWorld(entFrame, e.x - 42, 0.75,  24)
        ], 'rgba(255, 195, 20, 0.22)', 'rgba(255, 215, 65, 0.65)', 1.0, 36, false, true);

        // Heksagonalny złoty kadłub skarbca
        emitPrismSection(e.x, 0, 38, 28, bobY - 14, 44, 32, bobY + 6, 6, e.rot * 0.25, darkGold, goldCol, edgeGold, coinOpts, zone, bobY + 24);
        // 2 boczne obracające się kapsuły ze złotem
        for (const s of [-1, 1]) {
            emitPrismSection(e.x + s * 48, 0, 14, 18, bobY - 6, 14, 18, bobY + 12, 4, -e.rot, goldCol, [0, 235, 215], [255, 255, 255], coinOpts, zone, bobY + 18);
        }
    }

    function enqueueLaserBarrier3D(e, zone) {
        const distCam = e.absZ - camera.z;
        if (e.absZ <= camera.z + NEAR_Z || distCam > FAR_Z) return;
        getRoadFrame(e.absZ, entFrame);

        const emDark = [0, 195, 110];
        const emBright = [65, 255, 165];
        const emEdge = [200, 255, 230];

        // Dwa boczne zniszczalne emitery (zielono-cyjanowe rdzenie po bokach bariery — czytelny cel dla plazmy!)
        for (const ex of [e.leftX, e.rightX]) {
            emitPrismSection(ex, 0, 22, 22, 0, 16, 16, 74, 4, Math.PI * 0.25, emDark, emBright, emEdge, crystalBarrierOpts, zone, 92);
        }

        // Poziome wiązki lasera zaporowego rozpięte między emiterami
        const pulse = 0.72 + 0.25 * Math.sin(state.worldZ * 0.03);
        const beamCol = e.hitFlash > 0.1 ? 'rgba(255, 255, 255, 0.95)' : `rgba(255, 38, 95, ${pulse.toFixed(2)})`;
        for (const by of [24, 52]) {
            pushFlatFace([
                frameToWorld(entFrame, e.leftX + 14,  by - 5, 0),
                frameToWorld(entFrame, e.rightX - 14, by - 5, 0),
                frameToWorld(entFrame, e.rightX - 14, by + 5, 0),
                frameToWorld(entFrame, e.leftX + 14,  by + 5, 0)
            ], beamCol, '#ff99bb', 1.0, 2, true, true);
        }
    }

    function enqueuePoliceScanner3D(e, zone) {
        const distCam = e.absZ - camera.z;
        if (e.absZ <= camera.z + NEAR_Z || distCam > FAR_Z) return;
        getRoadFrame(e.absZ, entFrame);
        const police = !!e.policeZone;

        const r = e.radius;
        const droneY = 185;

        // Okrąg skanujący na asfalcie
        const segs = 6;
        const padPts = new Array(segs);
        for (let k = 0; k < segs; k++) {
            const a = (k / segs) * Math.PI * 2 + state.worldZ * 0.01;
            padPts[k] = frameToWorld(entFrame, e.x + Math.cos(a) * r, 0.85, Math.sin(a) * r);
        }
        const centerGround = frameToWorld(entFrame, e.x, 0.85, 0);
        for (let k = 0; k < segs; k++) {
            const nk = (k + 1) % segs;
            pushFlatFace([centerGround, padPts[k], padPts[nk]], police
                ? ((k & 1) === 0 ? 'rgba(70, 190, 255, 0.34)' : 'rgba(255, 70, 45, 0.24)')
                : ((k & 1) === 0 ? 'rgba(0, 229, 255, 0.30)' : 'rgba(155, 75, 255, 0.24)'), police ? '#70d6ff' : '#00f3ff', 1.0, 32, true, true);
        }

        // Półprzezroczysty stożek światła skanera z drona w dół na asfalt
        pushFlatFace([
            frameToWorld(entFrame, e.x - 10, droneY - 10, 0),
            frameToWorld(entFrame, e.x + 10, droneY - 10, 0),
            frameToWorld(entFrame, e.x + r,  1.0, 0),
            frameToWorld(entFrame, e.x - r,  1.0, 0)
        ], 'rgba(0, 229, 255, 0.17)', '', 0, 14, true, true);

        // Zawieszony wysoko policyjny dron patrolowy
        emitPrismSection(e.x, 0, 22, 22, droneY - 10, 14, 14, droneY + 10, 4, state.worldZ * 0.01, [20, 32, 74], [0, 225, 255], [255, 255, 255], obsOpts, zone, droneY + 18);
    }

    function enqueueMagmaGeyser3D(e, zone) {
        const distCam = e.absZ - camera.z;
        if (e.absZ <= camera.z + NEAR_Z || distCam > FAR_Z) return;
        getRoadFrame(e.absZ, entFrame);

        const beatPhase = ((audio.quarterBeat || 0) + (e.beatOffset || 0)) % 4;
        const isWarn = (beatPhase === 2);
        const isErupt = (beatPhase === 3);
        const solar = !!e.solarFlare;

        // Krater wulkaniczny na jezdni
        const rimCol = solar
            ? (isErupt ? [255, 150, 18] : (isWarn ? [255, 204, 74] : [82, 42, 10]))
            : (isErupt ? [255, 110, 20] : (isWarn ? [255, 175, 30] : [64, 20, 16]));
        const rimEdge = solar
            ? (isErupt ? [255, 248, 178] : (isWarn ? [255, 224, 110] : [205, 118, 32]))
            : (isErupt ? [255, 240, 130] : (isWarn ? [255, 215, 70] : [185, 65, 25]));
        emitPrismSection(e.x, 0, solar ? 42 : 50, solar ? 42 : 50, 0, solar ? 24 : 34, solar ? 24 : 34, isWarn ? (solar ? 22 : 16) : 9, 6, solar ? 0.18 : 0, [38, 12, 12], rimCol, rimEdge, crystalBarrierOpts, zone, null);

        if (isWarn) {
            // Pulsujący bąbel magmy ostrzegający na 1 ćwierćnutę przed wybuchem!
            const wR = (solar ? 24 : 30) + state.kickPulse * 12;
            pushFlatFace([
                frameToWorld(entFrame, e.x - wR, 14, 0),
                frameToWorld(entFrame, e.x,      14, -wR),
                frameToWorld(entFrame, e.x + wR, 14, 0),
                frameToWorld(entFrame, e.x,      14,  wR)
            ], 'rgba(255, 205, 45, 0.85)', '#ffffff', 1.1, 10, true, true);
        } else if (isErupt) {
            // Pionowy słup ognia i magmy w takcie erupcji!
            const hErupt = (solar ? 178 : 142) + state.kickPulse * 24;
            emitPrismSection(e.x, 0, solar ? 24 : 32, solar ? 24 : 32, 8, solar ? 8 : 14, solar ? 8 : 14, hErupt * 0.75, 6, state.worldZ * (solar ? 0.032 : 0.02), [255, 75, 15], [255, 205, 45], [255, 255, 200], crystalBarrierOpts, zone, hErupt);
            if (solar) {
                const coreR = 5 + state.kickPulse * 3;
                pushFlatFace([
                    frameToWorld(entFrame, e.x - coreR, hErupt * 0.82, 0),
                    frameToWorld(entFrame, e.x - coreR * 0.25, hErupt, 0),
                    frameToWorld(entFrame, e.x + coreR * 0.25, hErupt, 0),
                    frameToWorld(entFrame, e.x + coreR, hErupt * 0.82, 0)
                ], 'rgba(255, 248, 190, 0.78)', 'rgba(255, 184, 42, 0.98)', 3.0, -2, true, true);
            }
        }
    }

    function enqueuePhaseGate3D(e) {
        const distCam = e.absZ - camera.z;
        if (e.absZ <= camera.z + NEAR_Z || distCam > FAR_Z) return;
        getRoadFrame(e.absZ, entFrame);

        // Podświetlony korytarz fazowy na asfalcie prowadzący w głąb pasa
        pushFlatFace([
            frameToWorld(entFrame, e.x - 42, 0.9, -45),
            frameToWorld(entFrame, e.x + 42, 0.9, -45),
            frameToWorld(entFrame, e.x + 42, 0.9,  95),
            frameToWorld(entFrame, e.x - 42, 0.9,  95)
        ], 'rgba(0, 255, 170, 0.24)', '#00ffaa', 1.1, 32, true, true);

        const centerY = 50;
        const segs = 8, rIn = 42, rOut = 54;
        for (let k = 0; k < segs; k++) {
            const a0 = (k / segs) * Math.PI * 2 + e.rot;
            const a1 = ((k + 1) / segs) * Math.PI * 2 + e.rot;
            const c0 = Math.cos(a0), s0 = Math.sin(a0);
            const c1 = Math.cos(a1), s1 = Math.sin(a1);
            pushFlatFace([
                frameToWorld(entFrame, e.x + c0 * rIn,  centerY + s0 * rIn,  0),
                frameToWorld(entFrame, e.x + c0 * rOut, centerY + s0 * rOut, 0),
                frameToWorld(entFrame, e.x + c1 * rOut, centerY + s1 * rOut, 0),
                frameToWorld(entFrame, e.x + c1 * rIn,  centerY + s1 * rIn,  0)
            ], (k & 1) === 0 ? 'rgba(0, 255, 165, 0.90)' : 'rgba(0, 225, 255, 0.78)', '#ffffff', 1.0, -2, true, true);
        }
    }

    function enqueueGravityWell3D(e) {
        const distCam = e.absZ - camera.z;
        if (e.absZ <= camera.z + NEAR_Z || distCam > FAR_Z) return;
        getRoadFrame(e.absZ, entFrame);

        // Wirujący dysk akrecyjny na wysokości szosy + czarny rdzeń osobliwości
        const segs = 8;
        const rMid = 42, rAcc = 98;
        for (let k = 0; k < segs; k++) {
            const a0 = (k / segs) * Math.PI * 2 - e.rot * 1.4;
            const a1 = ((k + 1) / segs) * Math.PI * 2 - e.rot * 1.4;
            const c0 = Math.cos(a0), s0 = Math.sin(a0);
            const c1 = Math.cos(a1), s1 = Math.sin(a1);

            pushFlatFace([
                frameToWorld(entFrame, e.x + c0 * rMid, 4.0, s0 * rMid),
                frameToWorld(entFrame, e.x + c0 * rAcc, 2.0, s0 * rAcc),
                frameToWorld(entFrame, e.x + c1 * rAcc, 2.0, s1 * rAcc),
                frameToWorld(entFrame, e.x + c1 * rMid, 4.0, s1 * rMid)
            ], (k & 1) === 0 ? 'rgba(180, 75, 255, 0.52)' : 'rgba(255, 205, 65, 0.48)', '#ffd54f', 0.9, 24, true, true);

            // Pionowa sfera horyzontu zdarzeń
            pushFlatFace([
                frameToWorld(entFrame, e.x, e.y, 0),
                frameToWorld(entFrame, e.x + c0 * 32, e.y + s0 * 32, 0),
                frameToWorld(entFrame, e.x + c1 * 32, e.y + s1 * 32, 0)
            ], 'rgba(8, 2, 22, 0.96)', '#ffab40', 1.1, 2, false, true);
        }
    }

    function enqueueAstralMeteor3D(e, zone) {
        const distCam = e.absZ - camera.z;
        if (e.absZ <= camera.z + NEAR_Z || distCam > FAR_Z) return;
        getRoadFrame(e.absZ, entFrame);

        // Czytelny celownik miejsca przecięcia pasa ruchu na asfalcie (impactX)!
        const mR = 48;
        pushFlatFace([
            frameToWorld(entFrame, e.impactX - mR, 0.9, 0),
            frameToWorld(entFrame, e.impactX,      0.9, -mR),
            frameToWorld(entFrame, e.impactX + mR, 0.9, 0),
            frameToWorld(entFrame, e.impactX,      0.9,  mR)
        ], 'rgba(255, 185, 40, 0.30)', '#ffd54f', 1.2, 34, true, true);

        // Płonąca bryła meteorytu astralnego
        emitPrismSection(e.x, 0, 12, 12, e.y - 26, 30, 30, e.y, 5, e.rot, [255, 120, 30], [255, 215, 75], [255, 255, 220], crystalBarrierOpts, zone, e.y + 28);

        // Smuga ognia ciągnąca się po skosie za meteorytem
        const dirBackX = clamp((e.startX - e.impactX) * 0.22, -95, 95);
        pushFlatFace([
            frameToWorld(entFrame, e.x - 14, e.y + 8, 0),
            frameToWorld(entFrame, e.x + 14, e.y - 8, 0),
            frameToWorld(entFrame, e.x + dirBackX, e.y + 52, 65)
        ], 'rgba(255, 195, 55, 0.75)', '#ff6d00', 0.9, 4, true, true);
    }

    function enqueueJumpRamp3D(e) {
        const distCam = e.absZ - camera.z;
        if (e.absZ <= camera.z + NEAR_Z || distCam > FAR_Z) return;
        getRoadFrame(e.absZ, entFrame);

        const hw = 66, zF = -68, zB = 62, hTop = 40;
        const pFL = frameToWorld(entFrame, e.x - hw, 0.8, zF);
        const pFR = frameToWorld(entFrame, e.x + hw, 0.8, zF);
        const pTR = frameToWorld(entFrame, e.x + hw, hTop, zB);
        const pTL = frameToWorld(entFrame, e.x - hw, hTop, zB);
        const pBL = frameToWorld(entFrame, e.x - hw, 0.8, zB);
        const pBR = frameToWorld(entFrame, e.x + hw, 0.8, zB);

        pushFlatFace([pFL, pFR, pTR, pTL], 'rgba(14, 28, 68, 0.92)', '#00f3ff', 1.35, 14, false, true);
        pushFlatFace([pFL, pTL, pBL], 'rgba(8, 16, 44, 0.9)', '#00f3ff', 1.0, 15, false, true);
        pushFlatFace([pFR, pBR, pTR], 'rgba(8, 16, 44, 0.9)', '#00f3ff', 1.0, 15, false, true);

        const pulseIdx = Math.floor(state.worldZ * 0.018) % 3;
        for (let c = 0; c < 3; c++) {
            const t0 = 0.14 + c * 0.27;
            const t1 = t0 + 0.18;
            const z0 = zF + (zB - zF) * t0, y0 = 1.5 + (hTop - 0.8) * t0;
            const z1 = zF + (zB - zF) * t1, y1 = 1.5 + (hTop - 0.8) * t1;
            const active = (c === pulseIdx);
            pushFlatFace([
                frameToWorld(entFrame, e.x - hw * 0.68, y0, z0),
                frameToWorld(entFrame, e.x, y1, z1),
                frameToWorld(entFrame, e.x + hw * 0.68, y0, z0)
            ], active ? 'rgba(255, 235, 95, 0.94)' : 'rgba(0, 243, 255, 0.56)', '', 0, 12, true, true);
        }
    }

    function enqueueAirRing3D(e) {
        const distCam = e.absZ - camera.z;
        if (e.absZ <= camera.z + NEAR_Z || distCam > FAR_Z) return;
        getRoadFrame(e.absZ, entFrame);

        const segs = 8, rIn = 40, rOut = 50;
        for (let k = 0; k < segs; k++) {
            const a0 = (k / segs) * Math.PI * 2 + e.rot;
            const a1 = ((k + 1) / segs) * Math.PI * 2 + e.rot;
            const c0 = Math.cos(a0), s0 = Math.sin(a0);
            const c1 = Math.cos(a1), s1 = Math.sin(a1);
            pushFlatFace([
                frameToWorld(entFrame, e.x + c0 * rIn,  e.y + s0 * rIn,  0),
                frameToWorld(entFrame, e.x + c0 * rOut, e.y + s0 * rOut, 0),
                frameToWorld(entFrame, e.x + c1 * rOut, e.y + s1 * rOut, 0),
                frameToWorld(entFrame, e.x + c1 * rIn,  e.y + s1 * rIn,  0)
            ], (k & 1) === 0 ? 'rgba(0, 243, 255, 0.88)' : 'rgba(255, 215, 70, 0.82)', '#ffffff', 0.95, -2, true, true);
        }
    }

    function enqueueWarpGateRib3D(e) {
        const distCam = e.absZ - camera.z;
        if (e.absZ <= camera.z + NEAR_Z || distCam > FAR_Z + 140) return;
        getRoadFrame(e.absZ, entFrame);

        const cr = e.rgb[0], cg = e.rgb[1], cb = e.rgb[2];
        const centerY = 128;
        const rxIn = ROAD_HALF_WIDTH + 18, ryIn = 175;
        const rxOut = rxIn + 24, ryOut = ryIn + 22;
        const segs = 8;

        // Obracający się ośmiokątny pierścień hiperprzestrzenny otaczający całą szosę
        for (let k = 0; k < segs; k++) {
            const a0 = (k / segs) * Math.PI * 2 + e.rot * 0.25;
            const a1 = ((k + 1) / segs) * Math.PI * 2 + e.rot * 0.25;
            const c0 = Math.cos(a0), s0 = Math.sin(a0);
            const c1 = Math.cos(a1), s1 = Math.sin(a1);

            const y0In = Math.max(0, centerY + s0 * ryIn);
            const y0Out = Math.max(0, centerY + s0 * ryOut);
            const y1In = Math.max(0, centerY + s1 * ryIn);
            const y1Out = Math.max(0, centerY + s1 * ryOut);
            if (y0Out <= 1 && y1Out <= 1) continue;

            pushFlatFace([
                frameToWorld(entFrame, c0 * rxIn,  y0In,  0),
                frameToWorld(entFrame, c0 * rxOut, y0Out, 0),
                frameToWorld(entFrame, c1 * rxOut, y1Out, 0),
                frameToWorld(entFrame, c1 * rxIn,  y1In,  0)
            ], (k & 1) === 0 ? `rgba(${cr},${cg},${cb},0.72)` : 'rgba(0, 243, 255, 0.58)', '#ffffff', 1.0, 4, true, true);
        }

        // Podłużne promienie warp łączące kolejne pierścienie portalu
        if (e.nextAbsZ > e.absZ) {
            getRoadFrame(e.nextAbsZ, frFar);
            const rails = [ [-rxIn, 95], [-rxIn * 0.65, 255], [0, 295], [rxIn * 0.65, 255], [rxIn, 95] ];
            for (let r = 0; r < rails.length; r++) {
                const lx = rails[r][0], ly = rails[r][1];
                pushFlatFace([
                    frameToWorld(entFrame, lx - 6, ly, 0),
                    frameToWorld(entFrame, lx + 6, ly, 0),
                    frameToWorld(frFar,    lx + 6, ly, 0),
                    frameToWorld(frFar,    lx - 6, ly, 0)
                ], r === 2 ? 'rgba(255, 240, 150, 0.62)' : `rgba(${cr},${cg},${cb},0.42)`, '', 0, 7, true, true);
            }
        }
    }

    function enqueueTunnelRib3D(e, zone) {
        const distCam = e.absZ - camera.z;
        if (e.absZ <= camera.z + NEAR_Z || distCam > FAR_Z + 120) return;
        getRoadFrame(e.absZ, entFrame);

        const gr = zone.gridRgb[0] | 0, gg = zone.gridRgb[1] | 0, gb = zone.gridRgb[2] | 0;
        const wOut = ROAD_HALF_WIDTH + 22, wMid = ROAD_HALF_WIDTH - 65;
        const hWall = 155, hCeil = 258, zHalf = 10;

        const nodes = [
            [-wOut, 0], [-wOut, hWall], [-wMid, hCeil],
            [ wMid, hCeil], [ wOut, hWall], [ wOut, 0]
        ];
        const ribFill = `rgba(${gr},${gg},${gb},0.52)`;
        for (let k = 0; k < nodes.length - 1; k++) {
            const n0 = nodes[k], n1 = nodes[k + 1];
            pushFlatFace([
                frameToWorld(entFrame, n0[0], n0[1], -zHalf),
                frameToWorld(entFrame, n1[0], n1[1], -zHalf),
                frameToWorld(entFrame, n1[0], n1[1],  zHalf),
                frameToWorld(entFrame, n0[0], n0[1],  zHalf)
            ], ribFill, '#00f3ff', 1.1, 6, true, true);
        }

        if (e.nextAbsZ > e.absZ) {
            getRoadFrame(e.nextAbsZ, frFar);
            const railPts = [ [-wOut + 4, hWall], [0, hCeil], [wOut - 4, hWall] ];
            for (let r = 0; r < railPts.length; r++) {
                const rx = railPts[r][0], ry = railPts[r][1];
                pushFlatFace([
                    frameToWorld(entFrame, rx - 5, ry, 0),
                    frameToWorld(entFrame, rx + 5, ry, 0),
                    frameToWorld(frFar,    rx + 5, ry, 0),
                    frameToWorld(frFar,    rx - 5, ry, 0)
                ], r === 1 ? 'rgba(0, 243, 255, 0.54)' : `rgba(${gr},${gg},${gb},0.36)`, '', 0, 8, true, true);
            }
        }
    }

    function enqueueBoostPad3D(e) {
        const distCam = e.absZ - camera.z;
        if (e.absZ <= camera.z + NEAR_Z || distCam > FAR_Z) return;
        getRoadFrame(e.absZ, entFrame);

        const hw = 56, zLen = 70;
        pushFlatFace([
            frameToWorld(entFrame, e.x - hw, 0.75, -zLen),
            frameToWorld(entFrame, e.x + hw, 0.75, -zLen),
            frameToWorld(entFrame, e.x + hw, 0.75,  zLen),
            frameToWorld(entFrame, e.x - hw, 0.75,  zLen)
        ], 'rgba(0, 52, 34, 0.88)', '#32ff6e', 1.3, 34, false, true);

        const pulseIdx = Math.floor(state.worldZ * 0.022) % 3;
        for (let c = 0; c < 3; c++) {
            const z0 = -44 + c * 38;
            const active = (c === pulseIdx);
            pushFlatFace([
                frameToWorld(entFrame, e.x - hw * 0.72, 1.15, z0 - 10),
                frameToWorld(entFrame, e.x,             1.15, z0 + 16),
                frameToWorld(entFrame, e.x + hw * 0.72, 1.15, z0 - 10)
            ], active ? 'rgba(200, 255, 110, 0.95)' : 'rgba(50, 255, 110, 0.58)', '', 0, 32, true, true);
        }
    }

    // Lekki ekstruder graniastosłupów/ostrosłupów low-poly z normalnymi skierowanymi na zewnątrz
    function emitPrismSection(cx, cz, rx0, rz0, y0, rx1, rz1, y1, sides, rot, colA, colB, edgeCol, opts, zone, capTopY) {
        const bPts = new Array(sides);
        const tPts = new Array(sides);
        for (let k = 0; k < sides; k++) {
            const a = (k / sides) * Math.PI * 2 + rot;
            const ca = Math.cos(a), sa = Math.sin(a);
            bPts[k] = frameToWorld(entFrame, cx + ca * rx0, y0, cz + sa * rz0);
            tPts[k] = frameToWorld(entFrame, cx + ca * rx1, y1, cz + sa * rz1);
        }
        const apex = (capTopY !== null && capTopY !== undefined)
            ? frameToWorld(entFrame, cx, capTopY, cz)
            : null;

        for (let k = 0; k < sides; k++) {
            const nk = (k + 1) % sides;
            pushShadedFace([bPts[k], tPts[k], tPts[nk], bPts[nk]], (k & 1) === 0 ? colA : colB, edgeCol, opts, zone);
            if (apex) {
                pushShadedFace([tPts[k], apex, tPts[nk]], colB, edgeCol, opts, zone);
            }
        }
    }

    function enqueueFacetedObstacle3D(e, zone) {
        const absZ = e.absZ;
        const distCam = absZ - camera.z;
        if (absZ <= camera.z + NEAR_Z || distCam > FAR_Z + 60) return;

        getRoadFrame(absZ, entFrame);
        const lvl = (e.lvl !== undefined ? e.lvl : state.zoneIndex) % ZONES.length;
        const flashMix = e.hitFlash || 0;

        // Spójny język taktyczny we wszystkich 5 sektorach: Grafit+Czerwień = Pancerz, Szmaragd = Reaktor!
        const glitchOpen = (e.isGlitch && e.destructible);
        const glitchLocked = (e.isGlitch && !e.destructible);
        const armorCracked = (!e.destructible && e.armorHp !== undefined && e.armorHp < 3);
        const armorDark = glitchOpen
            ? [0, 210, 140]
            : (flashMix > 0.02
                ? [clamp(40 + 215 * flashMix, 0, 255), clamp(44 + 170 * flashMix, 0, 255), clamp(62 + 110 * flashMix, 0, 255)]
                : (glitchLocked ? [86, 16, 28] : (armorCracked ? [56, 38, 48] : [34, 38, 56])));
        const armorLight = glitchOpen
            ? [95, 255, 215]
            : (flashMix > 0.02 ? [255, 225, 180] : (glitchLocked ? [210, 34, 62] : (armorCracked ? [96, 62, 54] : [58, 66, 94])));
        const armorWarnEdge = glitchOpen
            ? [210, 255, 240]
            : (flashMix > 0.02 ? [255, 255, 220] : (armorCracked ? [255, 195, 50] : [255, 68, 25]));
        const armorSteelEdge = glitchOpen ? [165, 255, 225] : (armorCracked ? [255, 155, 50] : [135, 152, 190]);

        const emDark = glitchLocked ? [86, 16, 28] : (e.isChainReactor ? [225, 155, 10] : (e.isGlitch ? [0, 225, 155] : [0, 198, 92]));
        const emBright = glitchLocked ? [225, 38, 65] : (e.isChainReactor ? [95, 255, 180] : (e.isGlitch ? [110, 255, 230] : [58, 255, 155]));
        const emEdge = glitchLocked ? [255, 145, 120] : (e.isChainReactor ? [255, 245, 160] : [185, 255, 220]);
        const gx = (e.isGlitch && !e.destructible) ? (e.x + Math.sin(state.worldZ * 0.09 + e.phase) * 5) : e.x;

        const padR = e.radius * 0.95;
        pushFlatFace([
            frameToWorld(entFrame, e.x - padR, 0.65, 0),
            frameToWorld(entFrame, e.x,        0.65, -padR),
            frameToWorld(entFrame, e.x + padR, 0.65, 0),
            frameToWorld(entFrame, e.x,        0.65,  padR)
        ], e.destructible ? 'rgba(0, 44, 24, 0.72)' : 'rgba(5, 4, 14, 0.78)',
           e.destructible ? 'rgba(0, 255, 136, 0.65)' : (armorCracked ? 'rgba(255, 195, 50, 0.8)' : 'rgba(255, 68, 25, 0.55)'), 1.1, 38, false, true);
        if (lvl === 0) {
            const outerR = padR * 1.16;
            pushFlatFace([
                frameToWorld(entFrame, e.x - outerR, 0.72, 0),
                frameToWorld(entFrame, e.x,         0.72, -outerR),
                frameToWorld(entFrame, e.x + outerR, 0.72, 0),
                frameToWorld(entFrame, e.x,         0.72,  outerR)
            ], 'rgba(255, 174, 38, 0.12)', 'rgba(255, 234, 150, 0.95)', 2.2, 39, true, true);
            pushFlatFace([
                frameToWorld(entFrame, e.x - padR * 0.82, 0.74, 0),
                frameToWorld(entFrame, e.x,               0.74, -padR * 0.82),
                frameToWorld(entFrame, e.x + padR * 0.82, 0.74, 0),
                frameToWorld(entFrame, e.x,               0.74,  padR * 0.82)
            ], 'rgba(255, 126, 18, 0.10)', 'rgba(164, 78, 12, 0.82)', 5.0, 40, true, true);
        }

        if (e.type === 'MONOLITH') {
            if (lvl === 0) {
                // POLICE LOCKDOWN: grafitowy, spiczasty blok policyjnej bariery.
                emitPrismSection(e.x, 0, 38,38,0,10,10,178,6,0.12,[18,28,46],[70,180,255],[255,110,70],obsOpts,zone,184);
                emitPrismSection(e.x,0,10,10,178,24,24,218,6,-0.12,[42,52,68],[255,70,45],[255,230,180],crystalBarrierOpts,zone,224);
            } else if (getZoneKind(lvl) === 'QUANTUM_GRID') {
                // QUANTUM GRID: rombowy monolit w siatce i podwójnym cyjanowo-fioletowym obrysie.
                const qSpin = state.worldZ * 0.012 + e.phase;
                emitPrismSection(e.x, 0, 42, 42, 0, 18, 18, 168, 4, qSpin, [28,18,82], [118,76,255], [205,160,255], obsOpts, zone, 174);
                emitPrismSection(e.x, 0, 18, 18, 168, 36, 36, 198, 4, -qSpin, [55,42,120], [95,220,255], [220,245,255], crystalBarrierOpts, zone, 202);
            } else if (getZoneKind(lvl) === 'SOLAR_FLARE') {
                // SOLAR FLARE: smukły, ostrokrawędziowy pylon złoto-bursztynowy.
                emitPrismSection(e.x, 0, 34, 34, 0, 10, 10, 118, 6, 0.15, [82, 42, 10], [255, 188, 56], [255, 238, 164], crystalBarrierOpts, zone, null);
                emitPrismSection(e.x, 0, 10, 10, 118, 28, 28, 205, 6, -0.12, [122, 62, 14], [255, 142, 20], [255, 220, 110], obsOpts, zone, 214);
                emitPrismSection(e.x, 0, 28, 28, 205, 4, 4, 248, 6, 0.24, [255, 156, 24], [255, 226, 120], [255, 246, 190], crystalBarrierOpts, zone, 252);
            } else if (getZoneKind(lvl) === 'OUTRUN_SUNSET') {
                // SEKTOR 1: Smukły 4-ścienny Obelisk Piramidalny OutRun
                emitPrismSection(e.x, 0, 46, 46, 0, 30, 30, 140, 4, 0, armorDark, armorLight, armorSteelEdge, obsOpts, zone, null);
                emitPrismSection(e.x, 0, 32, 32, 140, 34, 34, 154, 4, 0, [220, 48, 18], [255, 95, 30], [255, 210, 120], crystalBarrierOpts, zone, 186);
            } else if (getZoneKind(lvl) === 'CYBER_METROPOLIS') {
                // SEKTOR 2: Kaskadowy Wieżowiec Korporacyjny Metropolis
                const boxRot = Math.PI * 0.25;
                emitPrismSection(e.x, 0, 48, 38, 0, 46, 36, 108, 4, boxRot, armorDark, armorLight, armorSteelEdge, obsOpts, zone, 110);
                emitPrismSection(e.x, 0, 32, 28, 110, 28, 24, 170, 4, boxRot, armorLight, armorDark, armorWarnEdge, obsOpts, zone, 186);
            } else if (getZoneKind(lvl) === 'CRIMSON_CORE') {
                // SEKTOR 3: Magnetyczny Pylon Klepsydrowy Crimson Core
                emitPrismSection(e.x, 0, 48, 48, 0, 17, 17, 92, 6, 0, armorDark, armorLight, armorWarnEdge, obsOpts, zone, null);
                emitPrismSection(e.x, 0, 17, 17, 92, 44, 44, 158, 6, 0, [195, 42, 18], armorDark, [255, 140, 40], obsOpts, zone, 188);
            } else if (getZoneKind(lvl) === 'EMERALD_MATRIX') {
                // SEKTOR 4 (EMERALD MATRIX): Trójblokowa Kolumna Zapory Sieciowej (Firewall Stack - skręcone bloki pancerne)
                emitPrismSection(e.x, 0, 46, 46, 0,   46, 46, 58,  4, 0.2, armorDark, armorLight, armorSteelEdge, obsOpts, zone, 60);
                emitPrismSection(e.x, 0, 40, 40, 62,  40, 40, 120, 4, 0.98, [185, 38, 22], armorDark, armorWarnEdge, obsOpts, zone, 122);
                emitPrismSection(e.x, 0, 34, 34, 124, 28, 28, 178, 4, 0.2, armorLight, armorDark, armorWarnEdge, obsOpts, zone, 188);
            } else {
                // SEKTOR 5 (ASTRAL VOID): Sześcioboczna Cytadela Obsydianowa z Lewitującą Koroną Osobliwości
                emitPrismSection(e.x, 0, 48, 48, 0,   26, 26, 134, 6, 0.5, armorDark, armorLight, armorSteelEdge, obsOpts, zone, 142);
                const floatY = 152 + Math.sin(state.worldZ * 0.012 + e.phase) * 5;
                emitPrismSection(e.x, 0, 36, 36, floatY, 10, 10, floatY + 34, 6, -state.worldZ * 0.008, [220, 58, 24], [255, 145, 35], [255, 220, 110], crystalBarrierOpts, zone, floatY + 38);
            }
        } else if (e.type === 'SLIDER') {
            if (lvl === 0) {
                emitPrismSection(e.x,0,68,18,8,48,8,76,6,0.12,[18,28,46],[70,180,255],[255,110,70],obsOpts,zone,82);
            } else if (getZoneKind(lvl) === 'QUANTUM_GRID') {
                // QUANTUM GRID: latająca płytka rombów i cybernetyczna siatka.
                emitPrismSection(e.x, 0, 58, 58, 12, 12, 12, 68, 4, state.worldZ*0.015+e.phase, [28,20,78], [130,95,255], [210,180,255], obsOpts, zone, null);
                emitPrismSection(e.x, 0, 12, 12, 68, 52, 52, 92, 4, -state.worldZ*0.012, [80,55,180], [90,225,255], [225,240,255], crystalBarrierOpts, zone, 98);
            } else if (getZoneKind(lvl) === 'SOLAR_FLARE') {
                // SOLAR FLARE: niska, smukła i ostro zakończona płytka słoneczna.
                emitPrismSection(e.x, 0, 72, 18, 8, 56, 10, 34, 6, 0.2, [92, 48, 12], [255, 184, 48], [255, 238, 170], obsOpts, zone, null);
                emitPrismSection(e.x, 0, 56, 10, 34, 28, 8, 74, 6, -0.2, [255, 132, 18], [255, 210, 90], [255, 248, 190], crystalBarrierOpts, zone, 80);
            } else if (getZoneKind(lvl) === 'OUTRUN_SUNSET') {
                // SEKTOR 1: Opływowy Klin Ślizgacza (Hover-Wedge)
                emitPrismSection(e.x, 0, 62, 26, 8, 66, 30, 52, 6, 0, armorLight, armorDark, armorWarnEdge, obsOpts, zone, null);
                emitPrismSection(e.x, 0, 66, 30, 52, 40, 18, 86, 6, 0, armorDark, armorLight, armorSteelEdge, obsOpts, zone, 92);
            } else if (getZoneKind(lvl) === 'CYBER_METROPOLIS') {
                // SEKTOR 2: Dron Zaporowy H-Shield
                const boxRot = Math.PI * 0.25;
                emitPrismSection(e.x - 42, 0, 18, 28, 6, 16, 24, 90, 4, boxRot, armorDark, armorLight, armorWarnEdge, obsOpts, zone, 94);
                emitPrismSection(e.x + 42, 0, 18, 28, 6, 16, 24, 90, 4, boxRot, armorDark, armorLight, armorWarnEdge, obsOpts, zone, 94);
                pushFlatFace([
                    frameToWorld(entFrame, e.x - 32, 38, -4),
                    frameToWorld(entFrame, e.x + 32, 38, -4),
                    frameToWorld(entFrame, e.x + 32, 58, -4),
                    frameToWorld(entFrame, e.x - 32, 58, -4)
                ], 'rgba(255, 62, 24, 0.92)', '#ffd180', 1.1, -1, true, true);
            } else if (getZoneKind(lvl) === 'CRIMSON_CORE') {
                // SEKTOR 3: Wirująca Pancerna Piła Tarczowa (Cyber-Saw)
                const sawSpin = state.worldZ * 0.014 + e.phase;
                emitPrismSection(e.x, 0, 24, 24, 14, 68, 68, 46, 6, sawSpin, armorDark, [215, 45, 20], armorWarnEdge, obsOpts, zone, null);
                emitPrismSection(e.x, 0, 68, 68, 46, 22, 22, 80, 6, sawSpin, [215, 45, 20], armorLight, [255, 190, 80], obsOpts, zone, 88);
            } else if (getZoneKind(lvl) === 'EMERALD_MATRIX') {
                // SEKTOR 4 (EMERALD MATRIX): Dwuostrzowy Strażnik Skanujący (Twin-Blade Firewall Drone)
                emitPrismSection(e.x, 0, 66, 20, 14, 52, 16, 34, 4, 0, armorDark, armorLight, armorWarnEdge, obsOpts, zone, 36);
                emitPrismSection(e.x, 0, 66, 20, 56, 52, 16, 78, 4, 0, armorLight, armorDark, armorWarnEdge, obsOpts, zone, 82);
                emitPrismSection(e.x, 0, 22, 22, 34, 22, 22, 58, 4, state.worldZ * 0.015, [235, 58, 20], [255, 120, 30], [255, 220, 120], crystalBarrierOpts, zone, null);
            } else {
                // SEKTOR 5 (ASTRAL VOID): Wahadło Osobliwości (dyski ciemnej materii + pierścień ostrzegawczy)
                const orbSpin = state.worldZ * 0.01 + e.phase;
                emitPrismSection(e.x, 0, 14, 14, 12, 46, 46, 50, 6, orbSpin, armorDark, armorLight, armorSteelEdge, obsOpts, zone, null);
                emitPrismSection(e.x, 0, 46, 46, 50, 14, 14, 88, 6, orbSpin, armorLight, armorDark, armorWarnEdge, obsOpts, zone, 92);
                pushFlatFace([
                    frameToWorld(entFrame, e.x - 66, 50, -6),
                    frameToWorld(entFrame, e.x + 66, 50, -6),
                    frameToWorld(entFrame, e.x + 66, 55,  6),
                    frameToWorld(entFrame, e.x - 66, 55,  6)
                ], 'rgba(255, 78, 28, 0.9)', '#ffe082', 1.0, -2, true, true);
            }
        } else if (e.type === 'CRYSTAL_BARRIER') {
            if (lvl === 0) {
                emitPrismSection(e.x-24,0,14,14,0,8,8,150,4,0.2,[18,28,46],[70,180,255],[255,110,70],crystalBarrierOpts,zone,158);
                emitPrismSection(e.x+24,0,14,14,0,8,8,150,4,-0.2,[18,28,46],[255,70,45],[255,230,180],crystalBarrierOpts,zone,158);
            } else if (getZoneKind(lvl) === 'QUANTUM_GRID') {
                // QUANTUM GRID: sześcienna brama glitch z ruchomymi satelitami rombowymi.
                const qSp = state.worldZ*0.012+e.phase;
                emitPrismSection(e.x, 0, 32,32,24,32,32,96,4,qSp,[24,18,74],[130,95,255],[215,185,255],crystalBarrierOpts,zone,108);
                emitPrismSection(e.x-Math.cos(qSp)*34,0,10,10,52,10,10,82,4,-qSp,[75,48,170],[90,225,255],[220,245,255],crystalBarrierOpts,zone,88);
                emitPrismSection(e.x+Math.cos(qSp)*34,0,10,10,52,10,10,82,4,-qSp,[75,48,170],[90,225,255],[220,245,255],crystalBarrierOpts,zone,88);
            } else if (getZoneKind(lvl) === 'SOLAR_FLARE') {
                // SOLAR FLARE: para długich bursztynowych kolców z płonącym okiem rdzenia.
                emitPrismSection(e.x - 28, 0, 12, 12, 0, 7, 7, 126, 4, 0.12, [125, 62, 10], [255, 178, 42], [255, 246, 174], crystalBarrierOpts, zone, 138);
                emitPrismSection(e.x + 28, 0, 12, 12, 0, 7, 7, 126, 4, -0.12, [125, 62, 10], [255, 178, 42], [255, 246, 174], crystalBarrierOpts, zone, 138);
                emitPrismSection(e.x, 0, 3, 3, 58, 18, 18, 82, 6, state.worldZ * 0.014, [255, 142, 18], [255, 232, 130], [255, 255, 220], crystalBarrierOpts, zone, 96);
            } else if (getZoneKind(lvl) === 'OUTRUN_SUNSET') {
                // SEKTOR 1: Trio Kwarcowe
                emitPrismSection(e.x,       0, 21, 21, 0, 15, 15, 102, 4, 0.3, emDark, emBright, emEdge, crystalBarrierOpts, zone, 138);
                emitPrismSection(e.x - 26, -4, 15, 15, 0, 11, 11, 74,  4, 0.8, emDark, emBright, emEdge, crystalBarrierOpts, zone, 102);
                emitPrismSection(e.x + 26,  4, 15, 15, 0, 11, 11, 76,  4, 0.1, emDark, emBright, emEdge, crystalBarrierOpts, zone, 105);
            } else if (getZoneKind(lvl) === 'CYBER_METROPOLIS') {
                // SEKTOR 2: Lewitujący Stos Ogniw Danych
                const sp = state.worldZ * 0.005 + e.phase;
                emitPrismSection(e.x, 0, 28, 28, 8,  28, 28, 42,  4, sp,        emDark, emBright, emEdge, crystalBarrierOpts, zone, 45);
                emitPrismSection(e.x, 0, 24, 24, 52, 24, 24, 86,  4, -sp * 1.3, emBright, emDark, emEdge, crystalBarrierOpts, zone, 89);
                emitPrismSection(e.x, 0, 20, 20, 96, 18, 18, 128, 4, sp * 1.1,  emDark, emBright, emEdge, crystalBarrierOpts, zone, 138);
            } else if (getZoneKind(lvl) === 'CRIMSON_CORE') {
                // SEKTOR 3: Brama Podwójnego Kła z okiem plazmowym
                emitPrismSection(e.x - 28, 0, 17, 17, 0, 9, 9, 108, 4, 0.2, emDark, emBright, emEdge, crystalBarrierOpts, zone, 138);
                emitPrismSection(e.x + 28, 0, 17, 17, 0, 9, 9, 108, 4, 0.6, emDark, emBright, emEdge, crystalBarrierOpts, zone, 138);
                const eyeY = 68 + Math.sin(state.worldZ * 0.015 + e.phase) * 7;
                emitPrismSection(e.x, 0, 2, 2, eyeY - 18, 15, 15, eyeY, 4, state.worldZ * 0.01, emBright, [180, 255, 220], [255, 255, 255], crystalBarrierOpts, zone, eyeY + 18);
            } else if (getZoneKind(lvl) === 'EMERALD_MATRIX') {
                // SEKTOR 4 (EMERALD MATRIX): Hiper-Sześcian Matrycy z 2 satelitami bitowymi
                const mSp = state.worldZ * 0.008 + e.phase;
                emitPrismSection(e.x, 0, 28, 28, 36, 28, 28, 92, 4, mSp, emDark, emBright, emEdge, crystalBarrierOpts, zone, 108);
                const satX = Math.cos(mSp * 1.4) * 34;
                const satZ = Math.sin(mSp * 1.4) * 22;
                emitPrismSection(e.x - satX, -satZ, 11, 11, 18, 11, 11, 44, 4, -mSp, emBright, emDark, [255, 255, 255], crystalBarrierOpts, zone, 50);
                emitPrismSection(e.x + satX,  satZ, 11, 11, 84, 11, 11, 110, 4, -mSp, emBright, emDark, [255, 255, 255], crystalBarrierOpts, zone, 116);
            } else {
                // SEKTOR 5 (ASTRAL VOID): Gwiezdny Pryzmat Sześcioboczny z aureolą
                emitPrismSection(e.x, 0, 8, 8, 6, 30, 30, 72, 6, e.phase, emDark, emBright, emEdge, crystalBarrierOpts, zone, 140);
                const rIn = 38, rOut = 46;
                for (let k = 0; k < 6; k += 2) {
                    const a0 = (k / 6) * Math.PI * 2 - state.worldZ * 0.01;
                    const a1 = ((k + 1.1) / 6) * Math.PI * 2 - state.worldZ * 0.01;
                    pushFlatFace([
                        frameToWorld(entFrame, e.x + Math.cos(a0) * rIn,  72, Math.sin(a0) * rIn),
                        frameToWorld(entFrame, e.x + Math.cos(a0) * rOut, 72, Math.sin(a0) * rOut),
                        frameToWorld(entFrame, e.x + Math.cos(a1) * rOut, 72, Math.sin(a1) * rOut),
                        frameToWorld(entFrame, e.x + Math.cos(a1) * rIn,  72, Math.sin(a1) * rIn)
                    ], 'rgba(80, 255, 175, 0.85)', '#ffffff', 0.9, -2, true, true);
                }
            }
        } else {
            // SPIKED (Lewitujące Miny / Reaktory Plazmowe)
            const hC = 62 + Math.sin(e.rot * 1.8) * 6;
            if (lvl === 0) {
                // QUANTUM GRID: wirujący kwantowy romb z czterema ostro zakończonymi węzłami.
                emitPrismSection(e.x,0,14,14,hC-34,14,14,hC+34,4,-e.rot,[24,18,74],[130,95,255],[215,185,255],crystalBarrierOpts,zone,hC+40);
                for(let k=0;k<4;k++){
                    const a=e.rot*1.7+k*Math.PI*.5;
                    const p0=frameToWorld(entFrame,e.x+Math.cos(a)*12,hC+6,Math.sin(a)*12);
                    const p1=frameToWorld(entFrame,e.x+Math.cos(a+.38)*58,hC,Math.sin(a+.38)*58);
                    const p2=frameToWorld(entFrame,e.x+Math.cos(a+.75)*16,hC-6,Math.sin(a+.75)*16);
                    pushShadedFace([p0,p1,p2],[135,95,255],[220,245,255],crystalBarrierOpts,zone);
                }
            } else if (getZoneKind(lvl) === 'SOLAR_FLARE') {
                // SEKTOR 1: 6-ramienna Gwiazda Kolczasta
                emitPrismSection(e.x, 0, 3, 3, hC - 40, 24, 24, hC, 4, e.rot, emDark, emBright, emEdge, crystalBarrierOpts, zone, hC + 40);
                for (let k = 0; k < 4; k++) {
                    const a = e.rot + k * Math.PI * 0.5;
                    const tip = frameToWorld(entFrame, e.x + Math.cos(a) * 50, hC, Math.sin(a) * 50);
                    const bL  = frameToWorld(entFrame, e.x + Math.cos(a - 0.35) * 20, hC + 8, Math.sin(a - 0.35) * 20);
                    const bR  = frameToWorld(entFrame, e.x + Math.cos(a + 0.35) * 20, hC + 8, Math.sin(a + 0.35) * 20);
                    const bB  = frameToWorld(entFrame, e.x + Math.cos(a) * 20, hC - 10, Math.sin(a) * 20);
                    pushShadedFace([bL, tip, bR], emBright, emEdge, crystalBarrierOpts, zone);
                    pushShadedFace([bR, tip, bB], emDark, emEdge, crystalBarrierOpts, zone);
                }
            } else if (lvl === 1) {
                // SEKTOR 2: Żyroskopowy Rdzeń AI
                emitPrismSection(e.x, 0, 20, 20, hC - 18, 20, 20, hC + 18, 4, e.rot, emDark, emBright, emEdge, crystalBarrierOpts, zone, hC + 22);
                const rIn = 36, rOut = 44;
                for (let k = 0; k < 6; k += 2) {
                    const a0 = (k / 6) * Math.PI * 2 + e.rot * 1.4;
                    const a1 = ((k + 1.1) / 6) * Math.PI * 2 + e.rot * 1.4;
                    pushFlatFace([
                        frameToWorld(entFrame, e.x + Math.cos(a0) * rIn,  hC + Math.sin(a0) * rIn,  0),
                        frameToWorld(entFrame, e.x + Math.cos(a0) * rOut, hC + Math.sin(a0) * rOut, 0),
                        frameToWorld(entFrame, e.x + Math.cos(a1) * rOut, hC + Math.sin(a1) * rOut, 0),
                        frameToWorld(entFrame, e.x + Math.cos(a1) * rIn,  hC + Math.sin(a1) * rIn,  0)
                    ], 'rgba(50, 255, 145, 0.85)', '#ffffff', 0.9, -2, true, true);
                    pushFlatFace([
                        frameToWorld(entFrame, e.x + Math.cos(a0) * rIn,  hC, Math.sin(a0) * rIn),
                        frameToWorld(entFrame, e.x + Math.cos(a0) * rOut, hC, Math.sin(a0) * rOut),
                        frameToWorld(entFrame, e.x + Math.cos(a1) * rOut, hC, Math.sin(a1) * rOut),
                        frameToWorld(entFrame, e.x + Math.cos(a1) * rIn,  hC, Math.sin(a1) * rIn)
                    ], 'rgba(0, 243, 200, 0.78)', '#ffffff', 0.9, -2, true, true);
                }
            } else if (lvl === 2) {
                // SEKTOR 3: Podwójny Czworościan Gwiaździsty (Merkaba)
                emitPrismSection(e.x, 0, 44, 44, hC - 26, 4, 4, hC + 44, 3, e.rot * 1.3, emDark, emBright, emEdge, crystalBarrierOpts, zone, null);
                emitPrismSection(e.x, 0, 4, 4, hC - 44, 44, 44, hC + 26, 3, -e.rot * 1.3 + 1.05, emBright, emDark, [235, 255, 245], crystalBarrierOpts, zone, hC + 30);
            } else if (getZoneKind(lvl) === 'CRIMSON_CORE') {
                // STREFA 3 (CRIMSON CORE): podwójny Merkaba.
                emitPrismSection(e.x,0,44,44,hC-26,4,4,hC+44,3,e.rot*1.3,[85,18,12],[255,150,30],[255,220,120],crystalBarrierOpts,zone,null);
                emitPrismSection(e.x,0,4,4,hC-44,44,44,hC+26,3,-e.rot*1.3+1.05,[255,130,24],[110,20,12],[255,245,180],crystalBarrierOpts,zone,hC+30);
            } else if (getZoneKind(lvl) === 'EMERALD_MATRIX') {
                // STREFA 4 (EMERALD MATRIX): Wirujący Wirus Shuriken 4-ramienny
                emitPrismSection(e.x, 0, 14, 14, hC - 32, 14, 14, hC + 32, 4, -e.rot, emDark, emBright, emEdge, crystalBarrierOpts, zone, hC + 38);
                for (let k = 0; k < 4; k++) {
                    const a = e.rot * 1.8 + k * Math.PI * 0.5;
                    const p0 = frameToWorld(entFrame, e.x + Math.cos(a) * 14, hC + 5, Math.sin(a) * 14);
                    const p1 = frameToWorld(entFrame, e.x + Math.cos(a + 0.32) * 52, hC, Math.sin(a + 0.32) * 52);
                    const p2 = frameToWorld(entFrame, e.x + Math.cos(a + 0.75) * 18, hC - 5, Math.sin(a + 0.75) * 18);
                    pushShadedFace([p0, p1, p2], emBright, [230, 255, 240], crystalBarrierOpts, zone);
                }
            } else {
                // SEKTOR 5 (ASTRAL VOID): Pulsar Supernowej (smukły dwustożek + krzyżujące się pierścienie)
                emitPrismSection(e.x, 0, 3, 3, hC - 46, 26, 26, hC, 6, e.rot, emDark, emBright, emEdge, crystalBarrierOpts, zone, hC + 46);
                const rA = 42;
                for (let k = 0; k < 4; k++) {
                    const a0 = e.rot * 1.5 + k * Math.PI * 0.5;
                    const a1 = a0 + 0.65;
                    pushFlatFace([
                        frameToWorld(entFrame, e.x + Math.cos(a0) * (rA - 7), hC + Math.sin(a0) * (rA - 7) * 0.6, Math.sin(a0) * (rA - 7)),
                        frameToWorld(entFrame, e.x + Math.cos(a0) * rA,       hC + Math.sin(a0) * rA * 0.6,       Math.sin(a0) * rA),
                        frameToWorld(entFrame, e.x + Math.cos(a1) * rA,       hC + Math.sin(a1) * rA * 0.6,       Math.sin(a1) * rA),
                        frameToWorld(entFrame, e.x + Math.cos(a1) * (rA - 7), hC + Math.sin(a1) * (rA - 7) * 0.6, Math.sin(a1) * (rA - 7))
                    ], 'rgba(95, 255, 190, 0.88)', '#ffffff', 0.9, -2, true, true);
                }
            }
        }

        if (e.isChainReactor) {
            // Pulsujący złoto-szmaragdowy pierścień fali uderzeniowej wokół Reaktora Łańcuchowego
            const cRad = 54 + state.kickPulse * 12;
            for (let k = 0; k < 4; k++) {
                const a0 = state.worldZ * 0.014 + k * Math.PI * 0.5;
                const a1 = a0 + 0.95;
                pushFlatFace([
                    frameToWorld(entFrame, e.x + Math.cos(a0) * (cRad - 7), 64, Math.sin(a0) * (cRad - 7)),
                    frameToWorld(entFrame, e.x + Math.cos(a0) * cRad,       64, Math.sin(a0) * cRad),
                    frameToWorld(entFrame, e.x + Math.cos(a1) * cRad,       64, Math.sin(a1) * cRad),
                    frameToWorld(entFrame, e.x + Math.cos(a1) * (cRad - 7), 64, Math.sin(a1) * (cRad - 7))
                ], 'rgba(255, 215, 55, 0.88)', '#ffffff', 1.0, -3, true, true);
            }
        } else if (e.isGlitch) {
            // Holograficzna ramka stanu Bloku Glitch (zielona = otwarty na strzał, czerwona = zaszyfrowana zapora!)
            const gCol = e.destructible ? 'rgba(0, 255, 165, 0.82)' : 'rgba(255, 45, 75, 0.86)';
            pushFlatFace([
                frameToWorld(entFrame, gx - 38, 128, -10),
                frameToWorld(entFrame, gx + 38, 128, -10),
                frameToWorld(entFrame, gx + 38, 136, -10),
                frameToWorld(entFrame, gx - 38, 136, -10)
            ], gCol, '#ffffff', 1.0, -4, true, true);
        }
    }

    const archOpts = { specular: 0.85, shininess: 28, rim: 0.38, edgeAlpha: 0.78, lineWidth: 1.15, skipPointLights: true };

    function enqueueHighwayArch3D(e, zone) {
        const absZ = e.absZ;
        const distCam = absZ - camera.z;
        if (absZ <= camera.z + NEAR_Z || distCam > FAR_Z + 140) return;

        getRoadFrame(absZ, entFrame);
        const zF = -22;
        const zB = 22;
        const reflectHere = false;
        const structRgb = [26, 14, 52];
        const darkStructRgb = [14, 7, 30];
        const neonEdge = zone.gridRgb;
        const FW = (lx, ly, lz) => frameToWorld(entFrame, lx, ly, lz);

        const emitArchFace = (verts, baseCol, edge, doRefl) => {
            pushShadedFace(verts, baseCol, edge, archOpts, zone);
            if (reflectHere && doRefl) {
                pushReflectedShadedFace(verts, entFrame, baseCol, edge, archOpts, zone);
            }
        };

        // W Strefie 4 (EMERALD MATRIX): Heksagonalna Brama Danych (Matrix Hex-Portal)
        if (e.archStyle === 'MATRIX_GATE') {
            const pIn = ROAD_HALF_WIDTH + 10;
            const pOut = ROAD_HALF_WIDTH + 72;
            const midIn = ROAD_HALF_WIDTH - 95;
            const hKnee = 195;
            const hTop = 315;
            const cA = [8, 38, 28];
            const cB = [4, 22, 16];
            const emE = [0, 255, 148];

            for (const s of [-1, 1]) {
                const x0i = s * pIn, x0o = s * pOut;
                const x1i = s * pIn, x1o = s * pOut;
                const x2i = s * midIn, x2o = s * (midIn + 56);
                if (s === 1) {
                    emitArchFace([FW(x0i, 0, zF), FW(x1i, hKnee, zF), FW(x1o, hKnee, zF), FW(x0o, 0, zF)], cA, emE, false);
                    emitArchFace([FW(x1i, hKnee, zF), FW(x2i, hTop, zF), FW(x2o, hTop, zF), FW(x1o, hKnee, zF)], cB, emE, false);
                } else {
                    emitArchFace([FW(x0o, 0, zF), FW(x1o, hKnee, zF), FW(x1i, hKnee, zF), FW(x0i, 0, zF)], cA, emE, false);
                    emitArchFace([FW(x1o, hKnee, zF), FW(x2o, hTop, zF), FW(x2i, hTop, zF), FW(x1i, hKnee, zF)], cB, emE, false);
                }
            }
            const spanT = midIn + 56;
            emitArchFace([FW(-spanT, hTop - 36, zF), FW(-spanT, hTop, zF), FW(spanT, hTop, zF), FW(spanT, hTop - 36, zF)], cA, emE, false);
            return;
        }

        // W Strefie 5 (ASTRAL VOID): Królewska Korona Astralna (Astral Crown Spire)
        if (e.archStyle === 'ASTRAL_CROWN') {
            const pIn = ROAD_HALF_WIDTH + 14;
            const pOut = ROAD_HALF_WIDTH + 86;
            const tipX = 110;
            const hSpire = 385;
            const cA = [28, 16, 68];
            const cB = [46, 26, 104];
            const goldE = [255, 210, 75];
            const cyanE = [130, 225, 255];

            for (const s of [-1, 1]) {
                const xBi = s * pIn, xBo = s * pOut, xTip = s * tipX;
                if (s === 1) {
                    emitArchFace([FW(xBi, 0, zF), FW(xTip, hSpire, zF), FW(xBo, 0, zF)], cA, goldE, false);
                    emitArchFace([FW(xBi, 0, zB), FW(xTip, hSpire, zB), FW(xTip, hSpire, zF), FW(xBi, 0, zF)], cB, cyanE, false);
                } else {
                    emitArchFace([FW(xBo, 0, zF), FW(xTip, hSpire, zF), FW(xBi, 0, zF)], cA, goldE, false);
                    emitArchFace([FW(xBi, 0, zF), FW(xTip, hSpire, zF), FW(xTip, hSpire, zB), FW(xBi, 0, zB)], cB, cyanE, false);
                }
            }
            const fogVisA = 1 - Math.pow(clamp(distCam / FAR_Z, 0, 1), 1.45);
            if (fogVisA > 0.08) {
                pushFlatFace([
                    FW(0, 345, -6),
                    FW(34, 305, -6),
                    FW(0, 265, -6),
                    FW(-34, 305, -6)
                ], `rgba(255, 215, 80, ${(0.82 * fogVisA).toFixed(3)})`, '#80e8ff', 1.1, 3, true);
            }
            return;
        }

        // W Strefie 3 (CRIMSON CORE): Monumentalny Piramidalny Portal Rdzenia (Triangular Core Spire)
        if (e.archStyle === 'PYRAMID') {
            const pOut = ROAD_HALF_WIDTH + 95;
            const pIn  = ROAD_HALF_WIDTH + 18;
            const apexY = 410;
            const innerApexY = 335;
            const cDark = [38, 10, 14];
            const cMid  = [68, 18, 18];
            const goldE = [255, 185, 35];
            const redE  = [255, 55, 20];

            for (const s of [-1, 1]) {
                const xO = s * pOut;
                const xI = s * pIn;
                if (s === 1) {
                    emitArchFace([FW(xI, 0, zF), FW(0, innerApexY, zF), FW(0, apexY, zF), FW(xO, 0, zF)], cMid, goldE, true);
                    emitArchFace([FW(xI, 0, zB), FW(0, innerApexY, zB), FW(0, innerApexY, zF), FW(xI, 0, zF)], cDark, redE, true);
                } else {
                    emitArchFace([FW(xO, 0, zF), FW(0, apexY, zF), FW(0, innerApexY, zF), FW(xI, 0, zF)], cMid, goldE, true);
                    emitArchFace([FW(xI, 0, zF), FW(0, innerApexY, zF), FW(0, innerApexY, zB), FW(xI, 0, zB)], cDark, redE, true);
                }
            }

            // Zawieszony pod szczytem piramidy żarzący się romb reaktora
            const fogVisP = 1 - Math.pow(clamp(distCam / FAR_Z, 0, 1), 1.45);
            if (fogVisP > 0.08) {
                pushFlatFace([
                    FW(0, innerApexY - 12, -6),
                    FW(28, innerApexY - 46, -6),
                    FW(0, innerApexY - 82, -6),
                    FW(-28, innerApexY - 46, -6)
                ], `rgba(255, 195, 40, ${(0.78 * fogVisP).toFixed(3)})`, '#ffffff', 1.1, 3, true);
            }
            return;
        }

        // W Strefie 2 (Cyber Metropolis): Kanciasta, industrialna bramownica estakady (Cyber-Gantry) zamiast łuku
        if (e.archStyle === 'GANTRY') {
            const pIn = ROAD_HALF_WIDTH + 8;
            const pOut = ROAD_HALF_WIDTH + 76;
            const topIn = ROAD_HALF_WIDTH - 48;
            const hBeamBot = 255;
            const hBeamTop = 308;
            const mColA = [16, 20, 52];
            const mColB = [10, 12, 34];
            const cyanEdge = [0, 235, 255];
            const violetEdge = [155, 75, 255];

            // Pochylone, brutalistyczne pylony boczne
            for (const s of [-1, 1]) {
                const xBi = s * pIn, xBo = s * pOut;
                const xTi = s * topIn, xTo = s * (topIn + 64);
                if (s === 1) {
                    emitArchFace([FW(xBi, 0, zF), FW(xTi, hBeamTop, zF), FW(xTo, hBeamTop, zF), FW(xBo, 0, zF)], mColA, cyanEdge, true);
                    emitArchFace([FW(xBi, 0, zB), FW(xTi, hBeamTop, zB), FW(xTi, hBeamTop, zF), FW(xBi, 0, zF)], mColB, violetEdge, true);
                } else {
                    emitArchFace([FW(xBo, 0, zF), FW(xTo, hBeamTop, zF), FW(xTi, hBeamTop, zF), FW(xBi, 0, zF)], mColA, cyanEdge, true);
                    emitArchFace([FW(xBi, 0, zF), FW(xTi, hBeamTop, zF), FW(xTi, hBeamTop, zB), FW(xBi, 0, zB)], mColB, violetEdge, true);
                }
            }

            // Masywna, pozioma belka mostowa nad wszystkimi 5 pasami
            const spanTop = topIn + 64;
            emitArchFace([FW(-spanTop, hBeamBot, zF), FW(-spanTop, hBeamTop, zF), FW(spanTop, hBeamTop, zF), FW(spanTop, hBeamBot, zF)], mColA, violetEdge, false);
            emitArchFace([FW(-topIn, hBeamBot, zB), FW(-topIn, hBeamBot, zF), FW(topIn, hBeamBot, zF), FW(topIn, hBeamBot, zB)], mColB, cyanEdge, false);

            // Pionowe żebra świetlne nad każdym z 5 pasów ruchu
            const laneCenters = [-360, -180, 0, 180, 360];
            const fogVisG = 1 - Math.pow(clamp(distCam / FAR_Z, 0, 1), 1.45);
            if (fogVisG > 0.08) {
                for (let k = 0; k < laneCenters.length; k++) {
                    const lx = laneCenters[k];
                    const finCol = (k % 2 === 0)
                        ? `rgba(0, 235, 255, ${(0.58 * fogVisG).toFixed(3)})`
                        : `rgba(165, 85, 255, ${(0.58 * fogVisG).toFixed(3)})`;
                    pushFlatFace([
                        FW(lx - 7, hBeamBot - 34, -4),
                        FW(lx + 7, hBeamBot - 34, -4),
                        FW(lx + 11, hBeamBot, -4),
                        FW(lx - 11, hBeamBot, -4)
                    ], finCol, '#ffffff', 0.9, 4, true);
                }
            }
            return;
        }

        // Zaokrąglony, 8-segmentowy łuk mega-bramy 3D rozpięty płynnie nad całą szerokością autostrady
        const archSegs = 8;
        const spanIn = ROAD_HALF_WIDTH + 6;
        const spanOut = ROAD_HALF_WIDTH + 68;
        const baseH = 95;
        const archRiseIn = 245;
        const archRiseOut = 292;

        // Pionowe cokoły bazowe po obu stronach szosy
        for (const s of [-1, 1]) {
            const xi = s * spanIn;
            const xo = s * spanOut;
            if (s === 1) {
                emitArchFace([FW(xi, 0, zF), FW(xi, baseH, zF), FW(xo, baseH, zF), FW(xo, 0, zF)], structRgb, neonEdge, true);
                emitArchFace([FW(xi, 0, zB), FW(xi, baseH, zB), FW(xi, baseH, zF), FW(xi, 0, zF)], darkStructRgb, [0, 243, 255], true);
            } else {
                emitArchFace([FW(xo, 0, zF), FW(xo, baseH, zF), FW(xi, baseH, zF), FW(xi, 0, zF)], structRgb, neonEdge, true);
                emitArchFace([FW(xi, 0, zF), FW(xi, baseH, zF), FW(xi, baseH, zB), FW(xi, 0, zB)], darkStructRgb, [0, 243, 255], true);
            }
        }

        // Gładki łuk z 8 segmentów trapezowych 3D (ściana przednia, wewnętrzne podniebienie i grzbiet)
        for (let i = 0; i < archSegs; i++) {
            const a0 = (i / archSegs) * Math.PI;
            const a1 = ((i + 1) / archSegs) * Math.PI;

            // Od prawej (+X) przez szczyt do lewej (-X)
            const xIn0 = Math.cos(a0) * spanIn;
            const yIn0 = baseH + Math.sin(a0) * archRiseIn;
            const xOut0 = Math.cos(a0) * spanOut;
            const yOut0 = baseH + Math.sin(a0) * archRiseOut;

            const xIn1 = Math.cos(a1) * spanIn;
            const yIn1 = baseH + Math.sin(a1) * archRiseIn;
            const xOut1 = Math.cos(a1) * spanOut;
            const yOut1 = baseH + Math.sin(a1) * archRiseOut;

            const segCol = (i & 1) === 0 ? structRgb : darkStructRgb;
            const doRefl = (i === 0 || i === archSegs - 1);

            // Przednia fasada segmentu łuku
            emitArchFace([
                FW(xIn0, yIn0, zF), FW(xOut0, yOut0, zF),
                FW(xOut1, yOut1, zF), FW(xIn1, yIn1, zF)
            ], segCol, neonEdge, doRefl);

            // Wewnętrzne, podświetlone podniebienie łuku (widoczne od dołu podczas przejazdu!)
            emitArchFace([
                FW(xIn0, yIn0, zB), FW(xIn0, yIn0, zF),
                FW(xIn1, yIn1, zF), FW(xIn1, yIn1, zB)
            ], darkStructRgb, [0, 243, 255], doRefl);
        }

        // Usunięto wewnętrzną poziomą belkę skanującą łuku, aby nie zasłaniała przeszkód na horyzoncie
    }

    const debrisOpts = { specular: 0.9, shininess: 24, rim: 0.4, doubleSided: true, edgeAlpha: 0.85, lineWidth: 1.2, skipPointLights: true };
    function enqueueDebrisPiece3D(d, zone) {
        const absZ = state.worldZ + d.z;
        if (absZ <= camera.z + NEAR_Z) return;

        getRoadFrame(absZ, entFrame);
        const center = frameToWorld(entFrame, d.lx, d.ly, 0);

        const cxR = Math.cos(d.rx), sxR = Math.sin(d.rx);
        const cyR = Math.cos(d.ry), syR = Math.sin(d.ry);
        const czR = Math.cos(d.rz), szR = Math.sin(d.rz);

        const verts = new Array(3);
        for (let i = 0; i < 3; i++) {
            const p = d.pts[i];
            const x1 = p[0] * czR - p[1] * szR;
            const y1 = p[0] * szR + p[1] * czR;
            const y2 = y1 * cxR - p[2] * sxR;
            const z2 = y1 * sxR + p[2] * cxR;
            const x3 = x1 * cyR + z2 * syR;
            const z3 = -x1 * syR + z2 * cyR;
            verts[i] = [center[0] + x3, center[1] + y2, center[2] + z3];
        }

        pushShadedFace(verts, d.baseRgb, d.edgeRgb, debrisOpts, zone);
    }

    // Super-wydajny renderer poświat oparty na pre-renderowanych sprite'ach Canvas (zero alokacji createRadialGradient w pętli!)
    function renderAdditiveGlowsAndParticles(cx, cy) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';

        const powerSpriteTrident = getGlowSprite('#ffffff', 'rgba(255,44,245,0.65)');
        const powerSpriteShield  = getGlowSprite('#ffffff', 'rgba(0,229,255,0.65)');
        const powerSpriteMagnet  = getGlowSprite('#ffffff', 'rgba(255,171,0,0.65)');

        // Lekka poświata tylko dla rzadkich bramek Power-Up (monety mają już wyraźny złoty połysk 3D)
        for (let i = 0; i < entities.length; i++) {
            const e = entities[i];
            if (e.kind !== 'POWERUP') continue;
            const absZ = e.absZ;
            if (absZ <= camera.z + NEAR_Z || absZ - camera.z > FAR_Z) continue;

            getRoadFrame(absZ, entFrame);
            const bobH = 50 + Math.sin(e.rot * 1.5) * 5;
            const center = frameToWorld(entFrame, e.x, bobH, 0);
            worldToCameraFast(center[0], center[1], center[2], tmpP1);
            if (tmpP1.z <= NEAR_Z) continue;

            const sp = projectCamPoint(tmpP1, cx, cy);
            const r = clamp(68 * sp.scale, 10, 260);
            if (sp.x + r < 0 || sp.x - r > W || sp.y + r < 0 || sp.y - r > H) continue;
            const spr = e.powerType === 'TRIDENT' ? powerSpriteTrident : (e.powerType === 'SHIELD' ? powerSpriteShield : powerSpriteMagnet);
            ctx.globalAlpha = clamp(1 - tmpP1.z / FAR_Z, 0.15, 0.85);
            ctx.drawImage(spr, sp.x - r, sp.y - r, r * 2, r * 2);
        }

        if (player.alive) {
            const ship = getCurrentShip();
            const toShipX = player.worldX - camera.x;
            const toShipY = player.worldY - camera.y;
            const toShipZ = player.worldZ - camera.z;
            const rearFacingDot = toShipX * player.bzX + toShipY * player.bzY + toShipZ * player.bzZ;

            if (rearFacingDot > 15) {
                const nozzleSpr = getGlowSprite('#ffffff', state.turboActive ? '#ffd54f' : ship.accentHex);
                const flareScale = ship.nozzles.length > 2 ? 0.82 : 1.0;
                ctx.globalAlpha = 0.92;
                for (let n = 0; n < ship.nozzles.length; n++) {
                    const nz = ship.nozzles[n];
                    const nozzle = transformShipPoint(nz[0], nz[1], nz[2] - 1.0);
                    worldToCameraFast(nozzle[0], nozzle[1], nozzle[2], tmpP1);
                    if (tmpP1.z > NEAR_Z) {
                        const sp = projectCamPoint(tmpP1, cx, cy);
                        const r = clamp((state.turboActive ? 46 : 28) * flareScale * (sp.scale * 0.38), 8, 180);
                        if (sp.x + r > 0 && sp.x - r < W && sp.y + r > 0 && sp.y - r < H) {
                            ctx.drawImage(nozzleSpr, sp.x - r, sp.y - r, r * 2, r * 2);
                        }
                    }
                }
            }
        }

        // Minimalistyczne, ostre geometryczne iskry (maks. 18 na ekranie)
        for (let i = 0; i < particles3D.length; i++) {
            const p = particles3D[i];
            const absZ = state.worldZ + p.z;
            if (absZ <= camera.z + NEAR_Z) continue;
            const wp = roadToWorld(p.lx, p.ly, p.z);
            worldToCameraFast(wp[0], wp[1], wp[2], tmpP1);
            if (tmpP1.z <= NEAR_Z) continue;
            const invZ = camera.fov / tmpP1.z;
            const sx = cx + tmpP1.x * invZ;
            const sy = cy - tmpP1.y * invZ;
            const sz = Math.max(1.5, p.size * invZ * 0.34);

            ctx.globalAlpha = clamp(p.life / p.maxLife, 0, 1);
            ctx.fillStyle = p.color;
            ctx.fillRect(sx - sz, sy - sz, sz * 2, sz * 2);
        }

        ctx.restore();
    }

    function renderFloatingTexts(cx, cy) {
        if (floatingTexts.length === 0) return;
        ctx.save();
        ctx.textAlign = 'center';
        ctx.font = '900 15px "Segoe UI", system-ui, sans-serif';
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = 'rgba(5, 2, 16, 0.9)';

        for (let i = 0; i < floatingTexts.length; i++) {
            const ft = floatingTexts[i];
            const wp = roadToWorld(ft.lx, ft.ly, ft.z);
            worldToCameraFast(wp[0], wp[1], wp[2], tmpP1);
            if (tmpP1.z <= NEAR_Z) continue;
            const sp = projectCamPoint(tmpP1, cx, cy);
            ctx.globalAlpha = clamp(ft.life, 0, 1);
            ctx.strokeText(ft.text, sp.x, sp.y);
            ctx.fillStyle = ft.color;
            ctx.fillText(ft.text, sp.x, sp.y);
        }
        ctx.restore();
    }

    /* ====================================================================
       11. GŁÓWNA PĘTLA CZASU RZECZYWISTEGO (REQUESTANIMATIONFRAME)
       ==================================================================== */
    let lastTime = performance.now();
    function loop(now) {
        const rawDt = (now - lastTime) / 1000;
        lastTime = now;
        if (rawDt > 0.35 && state.mode === 'PLAYING') {
            // Krótka ochrona osłon po ewentualnym przycięciu karty / systemu operacyjnego
            state.invulnTimer = Math.max(state.invulnTimer, 0.6);
        }
        const dt = Math.min(0.035, Math.max(0.001, rawDt));

        update(dt);
        render();

        requestAnimationFrame(loop);
    }

    if (document.readyState === 'complete') {
        requestAnimationFrame(loop);
    } else {
        window.addEventListener('load', function() {
            requestAnimationFrame(loop);
        });
    }
})();
