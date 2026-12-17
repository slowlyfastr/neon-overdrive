(function (app) {
    'use strict';

    const ZONES = [
        {
            kind: 'OUTRUN_SUNSET',
            name: 'STREFA 1: SUB BASS DRIFT',
            length: 2500,
            bossTier: 1,
            skyTopRgb: [4, 3, 10],
            skyMidRgb: [14, 10, 26],
            skyHorizonRgb: [68, 42, 92],
            fogRgb: [16, 12, 28],
            sunLightRgb: [118, 86, 148],
            specRgb: [204, 186, 222],
            ambientRgb: [14, 11, 24],
            bounceRgb: [48, 36, 68],
            terrainBaseRgb: [18, 13, 30],
            roadDeckRgb: [7, 6, 13],
            gridRgb: [96, 64, 128],
            mountainEdgeRgb: [64, 46, 88],
            sunTopRgb: [176, 134, 214],
            sunBottomRgb: [24, 16, 38],
            obstacleRgb: [224, 196, 238]
        },
        {
            kind: 'CYBER_METROPOLIS',
            name: 'STREFA 2: TAPE ECHO',
            length: 3100,
            bossTier: 2,
            skyTopRgb: [3, 7, 11],
            skyMidRgb: [9, 20, 28],
            skyHorizonRgb: [36, 78, 98],
            fogRgb: [10, 22, 30],
            sunLightRgb: [78, 142, 164],
            specRgb: [178, 214, 224],
            ambientRgb: [9, 19, 26],
            bounceRgb: [32, 68, 82],
            terrainBaseRgb: [12, 24, 32],
            roadDeckRgb: [5, 10, 14],
            gridRgb: [56, 118, 138],
            mountainEdgeRgb: [42, 84, 102],
            sunTopRgb: [118, 198, 214],
            sunBottomRgb: [12, 28, 38],
            obstacleRgb: [188, 228, 236]
        },
        {
            kind: 'CRIMSON_CORE',
            name: 'STREFA 3: DUB DELAY',
            length: 3600,
            bossTier: 4,
            skyTopRgb: [9, 4, 3],
            skyMidRgb: [24, 10, 8],
            skyHorizonRgb: [96, 38, 24],
            fogRgb: [24, 11, 8],
            sunLightRgb: [164, 76, 46],
            specRgb: [224, 178, 148],
            ambientRgb: [20, 9, 7],
            bounceRgb: [76, 32, 18],
            terrainBaseRgb: [26, 12, 9],
            roadDeckRgb: [9, 5, 4],
            gridRgb: [132, 56, 32],
            mountainEdgeRgb: [92, 42, 26],
            sunTopRgb: [212, 96, 52],
            sunBottomRgb: [28, 10, 6],
            obstacleRgb: [238, 168, 96]
        },
        {
            kind: 'SOLAR_FLARE',
            name: 'STREFA 4: LOWPASS FOG',
            length: 2800,
            bossTier: 3,
            skyTopRgb: [9, 8, 5],
            skyMidRgb: [24, 21, 14],
            skyHorizonRgb: [86, 76, 48],
            fogRgb: [28, 25, 17],
            sunLightRgb: [148, 132, 86],
            specRgb: [216, 204, 168],
            ambientRgb: [19, 17, 12],
            bounceRgb: [68, 60, 38],
            terrainBaseRgb: [24, 21, 14],
            roadDeckRgb: [9, 8, 6],
            gridRgb: [114, 98, 58],
            mountainEdgeRgb: [82, 72, 46],
            sunTopRgb: [214, 194, 128],
            sunBottomRgb: [36, 32, 20],
            obstacleRgb: [232, 216, 164]
        },
        {
            kind: 'EMERALD_MATRIX',
            name: 'STREFA 5: MOSS & ECHO',
            length: 4000,
            bossTier: 5,
            skyTopRgb: [3, 8, 6],
            skyMidRgb: [9, 22, 16],
            skyHorizonRgb: [34, 78, 58],
            fogRgb: [10, 22, 17],
            sunLightRgb: [74, 142, 110],
            specRgb: [176, 212, 192],
            ambientRgb: [9, 20, 15],
            bounceRgb: [28, 66, 48],
            terrainBaseRgb: [12, 26, 20],
            roadDeckRgb: [5, 11, 8],
            gridRgb: [52, 114, 84],
            mountainEdgeRgb: [38, 82, 62],
            sunTopRgb: [114, 196, 152],
            sunBottomRgb: [10, 28, 20],
            obstacleRgb: [196, 228, 198]
        },
        {
            kind: 'QUANTUM_GRID',
            name: 'STREFA 6: PHASE SHIFT',
            length: 4200,
            bossTier: 7,
            skyTopRgb: [5, 4, 12],
            skyMidRgb: [15, 12, 32],
            skyHorizonRgb: [64, 48, 108],
            fogRgb: [15, 12, 32],
            sunLightRgb: [114, 92, 176],
            specRgb: [196, 186, 228],
            ambientRgb: [13, 11, 28],
            bounceRgb: [48, 38, 84],
            terrainBaseRgb: [17, 14, 36],
            roadDeckRgb: [7, 6, 15],
            gridRgb: [92, 72, 152],
            mountainEdgeRgb: [66, 52, 108],
            sunTopRgb: [164, 128, 228],
            sunBottomRgb: [18, 12, 36],
            obstacleRgb: [216, 198, 242]
        },
        {
            kind: 'POLICE_LOCKDOWN',
            name: 'STREFA 7: CONCRETE RAIN',
            length: 4300,
            bossTier: 0,
            skyTopRgb: [6, 7, 9],
            skyMidRgb: [16, 18, 22],
            skyHorizonRgb: [62, 68, 76],
            fogRgb: [18, 20, 24],
            sunLightRgb: [118, 126, 136],
            specRgb: [204, 210, 216],
            ambientRgb: [14, 16, 19],
            bounceRgb: [48, 54, 62],
            terrainBaseRgb: [19, 21, 25],
            roadDeckRgb: [8, 9, 11],
            gridRgb: [88, 96, 108],
            mountainEdgeRgb: [64, 70, 78],
            sunTopRgb: [196, 204, 214],
            sunBottomRgb: [22, 25, 30],
            obstacleRgb: [232, 224, 216]
        },
        {
            kind: 'ASTRAL_VOID',
            name: 'STREFA 8: DEEP VOID',
            length: 4500,
            bossTier: 6,
            skyTopRgb: [2, 2, 4],
            skyMidRgb: [7, 7, 11],
            skyHorizonRgb: [28, 28, 36],
            fogRgb: [7, 7, 11],
            sunLightRgb: [88, 88, 102],
            specRgb: [196, 196, 208],
            ambientRgb: [7, 7, 11],
            bounceRgb: [24, 24, 32],
            terrainBaseRgb: [9, 9, 14],
            roadDeckRgb: [3, 3, 5],
            gridRgb: [68, 68, 82],
            mountainEdgeRgb: [42, 42, 52],
            sunTopRgb: [176, 176, 192],
            sunBottomRgb: [4, 4, 6],
            obstacleRgb: [236, 236, 244]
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