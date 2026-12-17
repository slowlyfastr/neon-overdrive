(function (app) {
    'use strict';

    const ZONES = [
        {
            kind: 'OUTRUN_SUNSET',
            name: 'STREFA 1: OUTRUN SUNSET',
            length: 2500,
            bossTier: 1,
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
            bossTier: 2,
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
        {
            kind: 'CRIMSON_CORE',
            name: 'STREFA 3: CRIMSON CORE',
            length: 3600,
            bossTier: 4,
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
            kind: 'SOLAR_FLARE',
            name: 'SOLAR FLARE',
            length: 2800,
            bossTier: 3,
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
            kind: 'EMERALD_MATRIX',
            name: 'STREFA 5: EMERALD MATRIX',
            length: 4000,
            bossTier: 5,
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
            kind: 'QUANTUM_GRID',
            name: 'QUANTUM GRID',
            length: 4200,
            bossTier: 7,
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
        },
        {
            kind: 'POLICE_LOCKDOWN',
            name: 'POLICE LOCKDOWN',
            length: 4300,
            bossTier: 0,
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
            kind: 'ASTRAL_VOID',
            name: 'STREFA 8: ASTRAL VOID',
            length: 4500,
            bossTier: 6,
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
        }
    ];

    const SECTOR_MECHANIC_TAGS = [
        'DRONY SKARBCOWE (KONWOJE ZŁOTA)',
        'BARIERY LASEROWE & SKANERY POLICYJNE',
        'REAKCJE ŁAŃCUCHOWE & RYTMICZNE GEJZERY',
        'REAKTORY ŁAŃCUCHOWE & GEJZERY SŁONECZNE',
        'BRAMY PRZENIKANIA FAZOWEGO & BLOKI GLITCH',
        'BRAMY FAZOWE & BLOKI KWANTOWE',
        'SKANERY POLICYJNE & STREFY PRZEGRZANIA',
        'STUDNIE GRAWITACYJNE & METEORYTY ASTRALNE'
    ];

    const ZONE_RGB_KEYS = [
        'skyTopRgb', 'skyMidRgb', 'skyHorizonRgb', 'fogRgb',
        'sunLightRgb', 'specRgb', 'ambientRgb', 'bounceRgb',
        'terrainBaseRgb', 'roadDeckRgb', 'gridRgb', 'mountainEdgeRgb',
        'sunTopRgb', 'sunBottomRgb', 'obstacleRgb'
    ];

    const NEAR_Z = 24;
    const FAR_Z = 2550;
    const ROAD_HALF_WIDTH = 520;
    const MOUNTAIN_SEGMENTS = 16;
    const SEGMENT_LEN = FAR_Z / MOUNTAIN_SEGMENTS;
    const SHIP_REL_Z = 160;
    const CAM_BACK_DIST = 165;
    const CAM_LOOK_DIST = 125;
    const MAX_FRAME_LIGHTS = 2;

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
            getDesc(tier, cycle) {
                const ptsGain = (7500 * cycle).toLocaleString('pl-PL');
                return `Zamienia 500 ₵ na natychmiastową premię +${ptsGain} PKT do Tabeli Rekordów.`;
            }
        }
    ];

    app.config = {
        ZONES,
        SECTOR_MECHANIC_TAGS,
        ZONE_RGB_KEYS,
        SHOP_ITEMS,
        NEAR_Z,
        FAR_Z,
        ROAD_HALF_WIDTH,
        MOUNTAIN_SEGMENTS,
        SEGMENT_LEN,
        SHIP_REL_Z,
        CAM_BACK_DIST,
        CAM_LOOK_DIST,
        MAX_FRAME_LIGHTS
    };
})(window.GameApp = window.GameApp || {});
