'use strict';

/* ========================================================================
   MODELE 3D MYŚLIWCÓW (INTERCEPTOR, PHANTOM X-FOIL, TITAN) I ICH STATYSTYKI
   ======================================================================== */

// Pomocniczy generator symetrycznych siatek 3D myśliwców z automatyczną orientacją normalnych na zewnątrz bryły
function makeShipMeshBuilder() {
    const tris = [];
    function pushOrientedTri(a, b, c, outX, outY, outZ, mat) {
        const e1x = b[0] - a[0], e1y = b[1] - a[1], e1z = b[2] - a[2];
        const e2x = c[0] - a[0], e2y = c[1] - a[1], e2z = c[2] - a[2];
        const nx = e1y * e2z - e1z * e2y;
        const ny = e1z * e2x - e1x * e2z;
        const nz = e1x * e2y - e1y * e2x;
        if (nx * outX + ny * outY + nz * outZ >= 0) {
            tris.push({ a, b, c, mat });
        } else {
            tris.push({ a, b: c, c: b, mat });
        }
    }
    function addMirrorTri(a, b, c, outDir, mat) {
        pushOrientedTri(a, b, c, outDir[0], outDir[1], outDir[2], mat);
        const ma = [-a[0], a[1], a[2]];
        const mb = [-b[0], b[1], b[2]];
        const mc = [-c[0], c[1], c[2]];
        pushOrientedTri(ma, mb, mc, -outDir[0], outDir[1], outDir[2], mat);
    }
    function addMirrorQuad(a, b, c, d, outDir, mat) {
        addMirrorTri(a, b, c, outDir, mat);
        addMirrorTri(a, c, d, outDir, mat);
    }
    return { tris, pushOrientedTri, addMirrorTri, addMirrorQuad };
}

function buildInterceptorMesh() {
    const B = makeShipMeshBuilder();
    const nose = [0, 1.5, 48];
    const frontShoulder = [0, 5.5, 18];
    const canopyPeak = [0, 9, 3];
    const canopySide = [5.5, 5, 1];
    const rearSpine = [0, 4, -25];
    const rearSide = [8, 1, -26];

    B.addMirrorTri(nose, frontShoulder, [8, 1.5, 18], [0.3, 0.8, 0.3], 0);
    B.addMirrorTri(frontShoulder, canopyPeak, canopySide, [0.35, 0.85, 0.2], 2);
    B.addMirrorTri(frontShoulder, canopySide, [8, 1.5, 18], [0.7, 0.5, 0.2], 0);
    B.addMirrorTri(canopyPeak, rearSpine, canopySide, [0.3, 0.9, -0.2], 0);
    B.addMirrorTri(canopySide, rearSpine, rearSide, [0.6, 0.5, -0.4], 0);

    const wingFront = [0, 5, 18];
    const wingTip = [38, 1, -17];
    const wingRearTip = [34, 1, -27];
    const wingRearRoot = [0, 3, -26];
    B.addMirrorQuad(wingFront, wingTip, wingRearTip, wingRearRoot, [0, 1, 0], 1);
    B.addMirrorQuad([0, -1, 18], [0, -2, -26], [34, -1, -27], [38, -1, -17], [0, -1, 0], 3);

    // Thin spine accent keeps the delta silhouette readable without extra hardware.
    B.pushOrientedTri([0, 5.7, 30], [0.42, 5.35, 8], [0, 6.5, 8], 0, 1, 0, 2);
    B.pushOrientedTri([0, 5.7, 30], [0, 6.5, 8], [-0.42, 5.35, 8], 0, 1, 0, 2);

    return B.tris;
}

function buildPhantomMesh() {
    const B = makeShipMeshBuilder();
    const nose = [0, 2, 58];
    const frontSpine = [0, 7, 28];
    const canopyPeak = [0, 10, 5];
    const canopySide = [4.5, 7, 4];
    const midSide = [6, 4, -2];
    const rearSpine = [0, 7, -30];
    const rearSide = [5.5, 3, -30];

    B.addMirrorTri(nose, frontSpine, [4.5, 3, 28], [0.25, 0.8, 0.3], 0);
    B.addMirrorTri(frontSpine, canopyPeak, canopySide, [0.3, 0.9, 0.2], 2);
    B.addMirrorTri(frontSpine, canopySide, [4.5, 3, 28], [0.7, 0.5, 0.2], 0);
    B.addMirrorTri(canopyPeak, rearSpine, canopySide, [0.25, 0.95, -0.2], 0);
    B.addMirrorTri(canopySide, rearSpine, rearSide, [0.6, 0.55, -0.4], 0);
    B.addMirrorQuad([4.5, 3, 28], midSide, rearSide, [4.5, 3, -30], [0.8, 0.4, 0], 1);

    const upperWing = [[5, 7, 8], [31, 12, -10], [31, 12, -25], [5, 7, -27]];
    const lowerWing = [[5, 1, 8], [31, 0, -10], [31, 0, -25], [5, 1, -27]];
    B.addMirrorQuad(upperWing[0], upperWing[1], upperWing[2], upperWing[3], [0, 1, 0], 1);
    B.addMirrorQuad(lowerWing[0], lowerWing[3], lowerWing[2], lowerWing[1], [0, -1, 0], 3);

    // A single narrow dorsal line emphasizes the long central axis.
    B.pushOrientedTri([0, 7.4, 42], [0.4, 7.2, 1], [0, 8.1, 1], 0, 1, 0, 2);
    B.pushOrientedTri([0, 7.4, 42], [0, 8.1, 1], [-0.4, 7.2, 1], 0, 1, 0, 2);

    return B.tris;
}

function buildTitanMesh() {
    const B = makeShipMeshBuilder();
    const nose = [0, 2, 44];
    const prowShoulder = [0, 6, 22];
    const prowCorner = [17, 1, 22];
    const deckPeak = [0, 12, 2];
    const deckSide = [10, 7, 1];
    const deckRear = [0, 8, -25];
    const sideRear = [15, 3, -28];
    const tail = [0, 1, -30];

    B.addMirrorTri(nose, prowShoulder, prowCorner, [0.3, 0.8, 0.3], 0);
    B.addMirrorTri(prowShoulder, deckPeak, deckSide, [0.35, 0.9, 0.15], 2);
    B.addMirrorTri(prowShoulder, deckSide, prowCorner, [0.75, 0.5, 0.1], 0);
    B.addMirrorTri(deckPeak, deckRear, deckSide, [0.3, 0.95, -0.2], 0);
    B.addMirrorTri(deckSide, deckRear, sideRear, [0.7, 0.5, -0.3], 0);

    const plateFront = [17, 2, 18];
    const plateOuterFront = [42, 2, -5];
    const plateOuterRear = [40, 2, -28];
    const plateInnerRear = [15, 2, -29];
    B.addMirrorQuad(plateFront, plateOuterFront, plateOuterRear, plateInnerRear, [0, 1, 0], 1);
    B.addMirrorQuad([17, -2, 18], [15, -2, -29], [40, -2, -28], [42, -2, -5], [0, -1, 0], 3);
    B.addMirrorQuad(prowCorner, plateFront, plateInnerRear, sideRear, [0.8, 0.4, 0], 0);
    B.addMirrorTri(sideRear, deckRear, tail, [0.4, -0.8, -0.2], 3);

    return B.tris;
}

const SHIPS = [
    {
        id: 'INTERCEPTOR',
        name: 'INTERCEPTOR',
        title: 'INTERCEPTOR • KLASA WIELOZADANIOWA',
        perk: 'Wszechstronny napęd, 3 osłony i podwójna plazma',
        stats: {
            speedText: '80%', speedPct: 80,
            agilityText: '80%', agilityPct: 80,
            plasmaText: 'STANDARD', plasmaPct: 76,
            armorText: '3 OSŁONY', armorPct: 75
        },
        maxShields: 3,
        speedMult: 1.0,
        steerMult: 1.0,
        hitRadius: 30,
        turboDuration: 4.5,
        plasmaCost: 18,
        plasmaCooldown: 0.16,
        plasmaRegen: 22,
        boltScale: 1.0,
        accentRgb: [0, 243, 255],
        accentHex: '#00f3ff',
        ribbonLeftRgb: [0, 243, 255],
        ribbonRightRgb: [255, 0, 160],
        matColors: [ [28, 38, 46], [42, 56, 64], [21, 64, 72], [14, 18, 24] ],
        matEdges:  [ [62, 106, 118], [72, 120, 128], [96, 154, 158], [40, 58, 66] ],
        wingtipLeft: [-37.5, 1.2, -24],
        wingtipRight: [37.5, 1.2, -24],
        nozzles: [ [-7.0, 2.5, -27.2], [7.0, 2.5, -27.2] ],
        muzzles: [-18, 18],
        shadowFrontZ: 42,
        shadowBackZ: -27,
        shadowHalfW: 37,
        mesh: buildInterceptorMesh()
    },
    {
        id: 'PHANTOM',
        name: 'PHANTOM',
        title: 'PHANTOM • SZTURMOWIEC X-FOIL',
        perk: '4 skrzydła S-Foil w układzie X, 4 działka zielonej plazmy i maks. zwrotność (2 osłony)',
        stats: {
            speedText: '88%', speedPct: 88,
            agilityText: '100%', agilityPct: 100,
            plasmaText: '4x X-PLAZMA', plasmaPct: 96,
            armorText: '2 OSŁONY', armorPct: 52
        },
        maxShields: 2,
        speedMult: 1.04,
        steerMult: 1.24,
        hitRadius: 24,
        turboDuration: 4.2,
        plasmaCost: 13,
        plasmaCooldown: 0.11,
        plasmaRegen: 29,
        boltScale: 0.86,
        boltDmg: 0.5,
        boltRgb: [35, 255, 105],
        boltHex: '#23ff69',
        accentRgb: [50, 255, 110],
        accentHex: '#32ff6e',
        ribbonLeftRgb: [50, 255, 110],
        ribbonRightRgb: [185, 65, 255],
        matColors: [ [28, 38, 34], [42, 55, 47], [25, 70, 54], [15, 21, 18] ],
        matEdges:  [ [70, 112, 86], [78, 125, 94], [111, 154, 119], [42, 61, 46] ],
        wingtipLeft: [-31.8, 13.0, -25.2],
        wingtipRight: [31.8, 13.0, -25.2],
        wingtips: [
            [-31.8, 13.0, -25.2],
            [ 31.8, 13.0, -25.2],
            [-31.8,  0.2, -25.2],
            [ 31.8,  0.2, -25.2]
        ],
        ribbonColors: [
            [50, 255, 110],
            [50, 255, 110],
            [185, 65, 255],
            [185, 65, 255]
        ],
        nozzles: [
            [-10.0, 9.2, -28.8],
            [ 10.0, 9.2, -28.8],
            [-10.0, 3.8, -28.8],
            [ 10.0, 3.8, -28.8]
        ],
        muzzles: [
            [-31.8, 13.0, 24],
            [ 31.8, 13.0, 24],
            [-31.8,  0.2, 24],
            [ 31.8,  0.2, 24]
        ],
        shadowFrontZ: 49,
        shadowBackZ: -27,
        shadowHalfW: 33,
        mesh: buildPhantomMesh()
    },
    {
        id: 'TITAN',
        name: 'TITAN',
        title: 'TITAN • CIĘŻKI KRĄŻOWNIK PANCERNY',
        perk: '4 segmenty osłon, +33% dłuższe TURBO, 4 dysze i ciężka salwa plazmy',
        stats: {
            speedText: '76%', speedPct: 76,
            agilityText: '66%', agilityPct: 66,
            plasmaText: 'CIĘŻKA', plasmaPct: 84,
            armorText: '4 OSŁONY / TURBO+', armorPct: 100
        },
        maxShields: 4,
        speedMult: 0.96,
        steerMult: 0.84,
        hitRadius: 34,
        turboDuration: 6.0,
        plasmaCost: 20,
        plasmaCooldown: 0.19,
        plasmaRegen: 20,
        boltScale: 1.28,
        accentRgb: [255, 185, 0],
        accentHex: '#ffb900',
        ribbonLeftRgb: [255, 185, 0],
        ribbonRightRgb: [255, 55, 115],
        matColors: [ [39, 37, 31], [56, 50, 38], [76, 68, 46], [20, 19, 17] ],
        matEdges:  [ [106, 89, 61], [123, 104, 68], [157, 137, 89], [52, 47, 38] ],
        wingtipLeft: [-40.5, 2.6, -24],
        wingtipRight: [40.5, 2.6, -24],
        nozzles: [ [-12.8, 3.0, -27.4], [-6.0, 3.0, -27.4], [6.0, 3.0, -27.4], [12.8, 3.0, -27.4] ],
        muzzles: [-22, 22],
        shadowFrontZ: 41,
        shadowBackZ: -27,
        shadowHalfW: 41,
        mesh: buildTitanMesh()
    }
];
