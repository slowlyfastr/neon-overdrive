(function (app) {
    'use strict';

    const ZONES = [
        {
            kind: 'OUTRUN_SUNSET',
            name: 'STREFA 1: SUB BASS DRIFT',
            length: 2500,
            bossTier: 1,
            skyTopRgb: [5, 5, 9],
            skyMidRgb: [12, 11, 20],
            skyHorizonRgb: [46, 36, 56],
            fogRgb: [14, 12, 22],
            sunLightRgb: [96, 82, 112],
            specRgb: [188, 182, 198],
            ambientRgb: [12, 11, 18],
            bounceRgb: [38, 34, 52],
            terrainBaseRgb: [14, 13, 21],
            roadDeckRgb: [7, 7, 11],
            gridRgb: [78, 62, 92],
            mountainEdgeRgb: [52, 46, 68],
            sunTopRgb: [168, 152, 186],
            sunBottomRgb: [28, 22, 38],
            obstacleRgb: [204, 194, 214]
        },
        {
            kind: 'CYBER_METROPOLIS',
            name: 'STREFA 2: TAPE ECHO',
            length: 3100,
            bossTier: 2,
            skyTopRgb: [4, 7, 9],
            skyMidRgb: [9, 16, 20],
            skyHorizonRgb: [30, 52, 62],
            fogRgb: [10, 17, 22],
            sunLightRgb: [74, 112, 126],
            specRgb: [176, 198, 204],
            ambientRgb: [10, 16, 20],
            bounceRgb: [28, 48, 56],
            terrainBaseRgb: [11, 18, 22],
            roadDeckRgb: [6, 9, 11],
            gridRgb: [52, 92, 104],
            mountainEdgeRgb: [38, 62, 72],
            sunTopRgb: [124, 174, 182],
            sunBottomRgb: [14, 28, 34],
            obstacleRgb: [186, 214, 218]
        },
        {
            kind: 'CRIMSON_CORE',
            name: 'STREFA 3: DUB DELAY',
            length: 3600,
            bossTier: 4,
            skyTopRgb: [8, 5, 4],
            skyMidRgb: [18, 11, 9],
            skyHorizonRgb: [64, 34, 24],
            fogRgb: [20, 12, 10],
            sunLightRgb: [118, 68, 48],
            specRgb: [198, 176, 156],
            ambientRgb: [16, 10, 8],
            bounceRgb: [56, 30, 20],
            terrainBaseRgb: [18, 11, 9],
            roadDeckRgb: [8, 6, 5],
            gridRgb: [96, 52, 34],
            mountainEdgeRgb: [72, 40, 28],
            sunTopRgb: [168, 72, 44],
            sunBottomRgb: [24, 10, 8],
            obstacleRgb: [218, 148, 92]
        },
        {
            kind: 'SOLAR_FLARE',
            name: 'STREFA 4: LOWPASS FOG',
            length: 2800,
            bossTier: 3,
            skyTopRgb: [9, 9, 7],
            skyMidRgb: [22, 21, 16],
            skyHorizonRgb: [74, 68, 48],
            fogRgb: [26, 24, 18],
            sunLightRgb: [124, 116, 86],
            specRgb: [198, 194, 174],
            ambientRgb: [18, 17, 13],
            bounceRgb: [64, 58, 40],
            terrainBaseRgb: [22, 20, 15],
            roadDeckRgb: [10, 9, 7],
            gridRgb: [98, 88, 60],
            mountainEdgeRgb: [74, 68, 48],
            sunTopRgb: [194, 184, 142],
            sunBottomRgb: [38, 34, 22],
            obstacleRgb: [216, 206, 164]
        },
        {
            kind: 'EMERALD_MATRIX',
            name: 'STREFA 5: MOSS & ECHO',
            length: 4000,
            bossTier: 5,
            skyTopRgb: [4, 7, 6],
            skyMidRgb: [9, 17, 14],
            skyHorizonRgb: [28, 54, 44],
            fogRgb: [10, 18, 15],
            sunLightRgb: [68, 108, 88],
            specRgb: [172, 196, 182],
            ambientRgb: [9, 16, 13],
            bounceRgb: [24, 52, 40],
            terrainBaseRgb: [10, 19, 16],
            roadDeckRgb: [5, 9, 8],
            gridRgb: [46, 88, 68],
            mountainEdgeRgb: [36, 62, 50],
            sunTopRgb: [112, 164, 134],
            sunBottomRgb: [12, 26, 20],
            obstacleRgb: [196, 212, 186]
        },
        {
            kind: 'QUANTUM_GRID',
            name: 'STREFA 6: PHASE SHIFT',
            length: 4200,
            bossTier: 7,
            skyTopRgb: [5, 5, 10],
            skyMidRgb: [12, 11, 24],
            skyHorizonRgb: [44, 38, 72],
            fogRgb: [12, 11, 26],
            sunLightRgb: [88, 82, 134],
            specRgb: [188, 186, 214],
            ambientRgb: [11, 10, 22],
            bounceRgb: [36, 32, 62],
            terrainBaseRgb: [13, 12, 28],
            roadDeckRgb: [6, 6, 13],
            gridRgb: [68, 58, 108],
            mountainEdgeRgb: [52, 46, 82],
            sunTopRgb: [136, 118, 196],
            sunBottomRgb: [16, 14, 34],
            obstacleRgb: [198, 188, 224]
        },
        {
            kind: 'POLICE_LOCKDOWN',
            name: 'STREFA 7: CONCRETE RAIN',
            length: 4300,
            bossTier: 0,
            skyTopRgb: [6, 7, 8],
            skyMidRgb: [16, 18, 20],
            skyHorizonRgb: [52, 56, 62],
            fogRgb: [18, 20, 22],
            sunLightRgb: [104, 108, 114],
            specRgb: [194, 198, 202],
            ambientRgb: [14, 15, 17],
            bounceRgb: [42, 46, 50],
            terrainBaseRgb: [18, 19, 22],
            roadDeckRgb: [8, 9, 10],
            gridRgb: [78, 82, 88],
            mountainEdgeRgb: [62, 66, 72],
            sunTopRgb: [182, 186, 192],
            sunBottomRgb: [22, 24, 28],
            obstacleRgb: [212, 198, 192]
        },
        {
            kind: 'ASTRAL_VOID',
            name: 'STREFA 8: DEEP VOID',
            length: 4500,
            bossTier: 6,
            skyTopRgb: [2, 2, 3],
            skyMidRgb: [6, 6, 9],
            skyHorizonRgb: [24, 24, 30],
            fogRgb: [6, 6, 9],
            sunLightRgb: [78, 78, 88],
            specRgb: [192, 192, 202],
            ambientRgb: [6, 6, 9],
            bounceRgb: [22, 22, 28],
            terrainBaseRgb: [8, 8, 11],
            roadDeckRgb: [3, 3, 4],
            gridRgb: [56, 56, 66],
            mountainEdgeRgb: [34, 34, 42],
            sunTopRgb: [158, 158, 168],
            sunBottomRgb: [4, 4, 6],
            obstacleRgb: [218, 218, 226]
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
    const SHOW_ROUTE_OBJECT_LABELS = false;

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
        MAX_FRAME_LIGHTS,
        SHOW_ROUTE_OBJECT_LABELS
    };
})(window.GameApp = window.GameApp || {});
