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
    const nose = [0, 1.5, 44];
    const noseTop = [0, 5.8, 22];
    const noseSide = [7.5, 2.0, 22];
    const noseBot = [0, -2.5, 22];
    const canopyFront = [0, 6.2, 18];
    const canopyPeak = [0, 11.2, 3];
    const canopySide = [6.2, 5.8, 2];
    const canopyRear = [0, 7.6, -14];
    const hullMidSide = [12.5, 3.2, -2];
    const hullRearTop = [0, 6.4, -26];
    const hullRearSide = [11.0, 2.6, -26];
    const hullRearBot = [0, -3.4, -26];
    const hullMidBot = [8.5, -3.2, -2];

    // Kadłub i fasetowana kopuła kabiny (mat 2 = szkło refleksyjne)
    B.addMirrorTri(nose, noseTop, noseSide, [0.5, 0.8, 0.3], 0);
    B.addMirrorTri(nose, noseSide, noseBot, [0.5, -0.8, 0.3], 3);
    B.addMirrorTri(noseTop, canopyPeak, canopySide, [0.5, 0.8, 0.2], 2);
    B.addMirrorTri(noseTop, canopySide, noseSide, [0.7, 0.5, 0.2], 2);
    B.addMirrorTri(canopyPeak, canopyRear, canopySide, [0.5, 0.8, -0.2], 2);

    B.addMirrorQuad(noseSide, canopySide, hullRearSide, hullMidSide, [0.9, 0.3, 0], 0);
    B.addMirrorTri(canopySide, canopyRear, hullRearTop, [0.5, 0.85, -0.1], 0);
    B.addMirrorTri(canopySide, hullRearTop, hullRearSide, [0.6, 0.7, -0.2], 0);
    B.addMirrorQuad(noseBot, noseSide, hullMidSide, hullMidBot, [0.4, -0.9, 0], 3);
    B.addMirrorQuad(hullMidBot, hullMidSide, hullRearSide, hullRearBot, [0.3, -0.9, -0.1], 3);
    B.addMirrorTri([0, 2.0, -27.5], hullRearTop, hullRearSide, [0, 0.2, -1], 3);
    B.addMirrorTri([0, 2.0, -27.5], hullRearSide, hullRearBot, [0, -0.2, -1], 3);

    // Skrzydła Delta + Winglety
    const wRootF = [10.5, 2.2, 12];
    const wRootR = [11.0, 2.0, -23];
    const wMid = [26.0, 1.4, -10];
    const wTipF = [38.0, 0.8, -15];
    const wTipR = [36.5, 0.8, -26];
    B.addMirrorQuad(wRootF, wMid, wTipR, wRootR, [0, 1, 0], 1);
    B.addMirrorTri(wMid, wTipF, wTipR, [0, 1, 0], 1);
    B.addMirrorQuad(wRootF, wRootR, wTipR, wMid, [0, -1, 0], 3);

    const wlTopF = [39.5, 9.2, -19];
    const wlTopR = [38.5, 10.5, -28];
    B.addMirrorQuad(wTipF, wlTopF, wlTopR, wTipR, [1, 0.15, 0], 1);

    // Stateczniki V-Tail
    const fBaseF = [8.2, 4.8, -12];
    const fBaseR = [8.6, 4.6, -25.5];
    const fTopF = [14.5, 15.8, -20];
    const fTopR = [14.0, 16.5, -29];
    B.addMirrorQuad(fBaseF, fTopF, fTopR, fBaseR, [0.9, -0.3, 0], 1);

    // Gondole 2 silników odrzutowych
    const nIn = [4.2, 2.5, -26.8], nOut = [9.8, 2.5, -26.8], nTop = [7.0, 5.4, -26.8], nBot = [7.0, -0.4, -26.8];
    const nCenter = [7.0, 2.5, -28.2];
    B.addMirrorTri(nCenter, nTop, nOut, [0, 0, -1], 2);
    B.addMirrorTri(nCenter, nOut, nBot, [0, 0, -1], 2);
    B.addMirrorTri(nCenter, nBot, nIn, [0, 0, -1], 2);
    B.addMirrorTri(nCenter, nIn, nTop, [0, 0, -1], 2);

    return B.tris;
}

function buildPhantomMesh() {
    const B = makeShipMeshBuilder();

    // 1. Smukły kadłub X-Foil w kolorach fioletu z neonowo-zielonym dziobem i kabiną (mat 2)
    const noseTip = [0, 6.4, 50];
    const nATop = [0, 7.7, 43], nASide = [2.6, 6.3, 43], nABot = [0, 5.1, 43];
    const nBTop = [0, 9.2, 22], nBSide = [4.8, 6.4, 22], nBBot = [0, 3.8, 22];

    B.addMirrorTri(noseTip, nATop, nASide, [0.5, 0.7, 0.4], 2);
    B.addMirrorTri(noseTip, nASide, nABot, [0.5, -0.7, 0.4], 2);
    B.addMirrorQuad(nATop, nBTop, nBSide, nASide, [0.55, 0.75, 0.2], 0);
    B.addMirrorQuad(nABot, nASide, nBSide, nBBot, [0.55, -0.75, 0.2], 3);

    // Fasetowana neonowo-zielona owiewka kabiny + grzbietowy cyber-rdzeń (astromech)
    const canMidTop = [0, 13.2, 6];
    const canRearTop = [0, 12.6, -6];
    const canSpineJoin = [0, 10.0, -14];
    const canSideF = [4.4, 8.8, 8];
    const canSideR = [4.6, 9.0, -8];

    B.addMirrorTri(nBTop, canMidTop, canSideF, [0.45, 0.8, 0.3], 2);
    B.addMirrorTri(nBTop, canSideF, nBSide, [0.8, 0.45, 0.2], 0);
    B.addMirrorQuad(canMidTop, canRearTop, canSideR, canSideF, [0.55, 0.8, 0], 2);
    B.addMirrorTri(canRearTop, canSpineJoin, canSideR, [0.5, 0.8, -0.3], 1);

    const midSide = [6.0, 6.5, 0], midBot = [0, 3.2, 0];
    const rearTop = [0, 9.8, -27], rearSide = [5.8, 6.5, -27], rearBot = [0, 3.4, -27];
    const rearCenter = [0, 6.5, -27.8];

    B.addMirrorTri(nBSide, canSideF, midSide, [0.9, 0.3, 0.1], 0);
    B.addMirrorTri(canSideF, canSideR, midSide, [0.9, 0.35, 0], 0);
    B.addMirrorQuad(canSideR, canSpineJoin, rearTop, rearSide, [0.6, 0.75, -0.05], 0);
    B.addMirrorTri(canSideR, rearSide, midSide, [0.95, 0.2, 0], 1);
    B.addMirrorQuad(nBBot, nBSide, midSide, midBot, [0.4, -0.9, 0.05], 3);
    B.addMirrorQuad(midBot, midSide, rearSide, rearBot, [0.4, -0.9, 0], 3);
    B.addMirrorTri(rearCenter, rearTop, rearSide, [0, 0.2, -1], 3);
    B.addMirrorTri(rearCenter, rearSide, rearBot, [0, -0.2, -1], 3);

    // Świecąca kopułka astromecha na grzbiecie za kabiną
    const droidPeak = [0, 11.8, -17];
    B.addMirrorTri([0, 9.9, -14], droidPeak, [2.2, 9.8, -17], [0.5, 0.8, 0.3], 2);
    B.addMirrorTri(droidPeak, [0, 9.7, -20], [2.2, 9.8, -17], [0.5, 0.8, -0.3], 2);

    // 2. Cztery rozchylone skrzydła S-Foil w układzie „X” (górna i dolna para + zielona krawędź spływu)
    const uwRootF = [5.5, 7.3, -3.0], uwRootRT = [5.5, 7.8, -25.5], uwRootRB = [5.5, 6.8, -25.5];
    const uwMidF = [18.5, 10.2, -8.0], uwMidRT = [18.5, 10.6, -25.2];
    const uwTipF = [31.6, 13.0, -13.0], uwTipRT = [31.6, 13.4, -25.0], uwTipRB = [31.6, 12.6, -25.0];

    B.addMirrorQuad(uwRootF, uwMidF, uwMidRT, uwRootRT, [-0.24, 0.96, 0.05], 0);
    B.addMirrorQuad(uwMidF, uwTipF, uwTipRT, uwMidRT, [-0.24, 0.96, 0.05], 1);
    B.addMirrorQuad(uwRootF, uwRootRB, uwTipRB, uwTipF, [0.24, -0.96, 0.05], 3);
    B.addMirrorQuad(uwRootRT, uwTipRT, uwTipRB, uwRootRB, [0, 0, -1], 2);

    const lwRootF = [5.5, 5.7, -3.0], lwRootRT = [5.5, 6.2, -25.5], lwRootRB = [5.5, 5.2, -25.5];
    const lwMidF = [18.5, 2.9, -8.0], lwMidRT = [18.5, 3.3, -25.2];
    const lwTipF = [31.6, 0.2, -13.0], lwTipRT = [31.6, 0.6, -25.0], lwTipRB = [31.6, -0.2, -25.0];

    B.addMirrorQuad(lwRootF, lwMidF, lwMidRT, lwRootRT, [0.24, 0.96, 0.05], 0);
    B.addMirrorQuad(lwMidF, lwTipF, lwTipRT, lwMidRT, [0.24, 0.96, 0.05], 1);
    B.addMirrorQuad(lwRootF, lwRootRB, lwTipRB, lwTipF, [-0.24, -0.96, 0.05], 3);
    B.addMirrorQuad(lwRootRT, lwTipRT, lwTipRB, lwRootRB, [0, 0, -1], 2);

    // 3. Cztery heksagonalne gondole silników przy nasadzie skrzydeł S-Foil
    function addEngineNacelle(cx, cy) {
        const segs = 6;
        const r = 2.05, rN = 1.5;
        const zF = 2.0, zR = -25.2, zN = -28.8;
        const inCenter = [cx, cy, 0.4];
        const nozCenter = [cx, cy, -29.0];

        for (let k = 0; k < segs; k++) {
            const a0 = (k / segs) * Math.PI * 2;
            const a1 = ((k + 1) / segs) * Math.PI * 2;
            const am = (a0 + a1) * 0.5;
            const c0 = Math.cos(a0), s0 = Math.sin(a0);
            const c1 = Math.cos(a1), s1 = Math.sin(a1);
            const ox = Math.cos(am), oy = Math.sin(am);

            const pF0 = [cx + c0 * r, cy + s0 * r, zF];
            const pF1 = [cx + c1 * r, cy + s1 * r, zF];
            const pR0 = [cx + c0 * r, cy + s0 * r, zR];
            const pR1 = [cx + c1 * r, cy + s1 * r, zR];
            const pN0 = [cx + c0 * rN, cy + s0 * rN, zN];
            const pN1 = [cx + c1 * rN, cy + s1 * rN, zN];

            B.addMirrorTri(inCenter, pF0, pF1, [0, 0, 1], 2);
            B.addMirrorQuad(pF0, pF1, pR1, pR0, [ox, oy, 0], (k & 1) === 0 ? 0 : 1);
            B.addMirrorQuad(pR0, pR1, pN1, pN0, [ox, oy, -0.25], 3);
            B.addMirrorTri(nozCenter, pN1, pN0, [0, 0, -1], 2);
        }
    }
    addEngineNacelle(10.0, 9.2);
    addEngineNacelle(10.0, 3.8);

    // 4. Cztery długie działka laserowe na końcach skrzydeł z neonowo-zielonymi emiterami
    function addWingtipCannon(cx, cy) {
        const rPod = 1.32, rBar = 0.58, rTip = 0.98;
        const dirs = [ [0, 1], [1, 0], [0, -1], [-1, 0] ];
        const rearC = [cx, cy, -25.6];
        const muzTip = [cx, cy, 23.8];

        for (let k = 0; k < 4; k++) {
            const d0 = dirs[k], d1 = dirs[(k + 1) % 4];
            const ox = (d0[0] + d1[0]) * 0.7, oy = (d0[1] + d1[1]) * 0.7;
            const bodyMat = d0[1] >= 0 && d1[1] >= 0 ? 1 : 3;

            const pR0 = [cx + d0[0] * rPod, cy + d0[1] * rPod, -25.4];
            const pR1 = [cx + d1[0] * rPod, cy + d1[1] * rPod, -25.4];
            const pM0 = [cx + d0[0] * rPod, cy + d0[1] * rPod, -8.5];
            const pM1 = [cx + d1[0] * rPod, cy + d1[1] * rPod, -8.5];
            const bS0 = [cx + d0[0] * rBar, cy + d0[1] * rBar, -5.5];
            const bS1 = [cx + d1[0] * rBar, cy + d1[1] * rBar, -5.5];
            const bE0 = [cx + d0[0] * rBar, cy + d0[1] * rBar, 16.5];
            const bE1 = [cx + d1[0] * rBar, cy + d1[1] * rBar, 16.5];
            const tB0 = [cx + d0[0] * rTip, cy + d0[1] * rTip, 16.8];
            const tB1 = [cx + d1[0] * rTip, cy + d1[1] * rTip, 16.8];

            B.addMirrorTri(rearC, pR1, pR0, [0, 0, -1], 2);
            B.addMirrorQuad(pR0, pR1, pM1, pM0, [ox, oy, 0], bodyMat);
            B.addMirrorQuad(pM0, pM1, bS1, bS0, [ox, oy, 0.25], 1);
            B.addMirrorQuad(bS0, bS1, bE1, bE0, [ox, oy, 0], k < 2 ? 0 : 3);
            B.addMirrorTri(muzTip, tB0, tB1, [ox, oy, 0.3], 2);
        }

        // Widełkowy tłumik płomienia na końcu lufy (charakterystyczny detal X-Winga)
        B.addMirrorQuad([cx + 0.14, cy - 2.0, 15.0], [cx + 0.14, cy + 2.0, 15.0], [cx + 0.14, cy + 1.35, 20.5], [cx + 0.14, cy - 1.35, 20.5], [1, 0, 0], 2);
        B.addMirrorQuad([cx - 0.14, cy - 2.0, 15.0], [cx - 0.14, cy + 2.0, 15.0], [cx - 0.14, cy + 1.35, 20.5], [cx - 0.14, cy - 1.35, 20.5], [-1, 0, 0], 2);
    }
    addWingtipCannon(31.8, 13.0);
    addWingtipCannon(31.8, 0.2);

    return B.tris;
}

function buildTitanMesh() {
    const B = makeShipMeshBuilder();
    // Dwukadłubowy ciężki krążownik (Twin-Prong Ramming Cruiser)
    const prongTip = [8.5, 1.8, 42];
    const prongInF = [4.2, 3.2, 24];
    const prongOutF = [13.8, 2.8, 22];
    const prongTopF = [8.8, 6.2, 20];
    const prongBotF = [8.5, -2.8, 22];

    B.addMirrorTri(prongTip, prongTopF, prongOutF, [0.6, 0.7, 0.3], 0);
    B.addMirrorTri(prongTip, prongInF, prongTopF, [-0.5, 0.7, 0.3], 0);
    B.addMirrorTri(prongTip, prongOutF, prongBotF, [0.6, -0.7, 0.3], 3);
    B.addMirrorTri(prongTip, prongBotF, prongInF, [-0.5, -0.7, 0.3], 3);

    // Centralny mostek pancerny i szeroka kabina
    const bridgeF = [0, 5.2, 20];
    const canPeak = [0, 12.2, 2];
    const canSide = [8.5, 7.6, 2];
    const hullSideM = [17.5, 4.4, -2];
    const hullRearT = [0, 8.2, -27];
    const hullRearS = [16.5, 4.0, -27];
    const hullRearB = [0, -4.0, -27];

    B.addMirrorTri(bridgeF, canPeak, canSide, [0.4, 0.85, 0.25], 2);
    B.addMirrorTri(bridgeF, canSide, prongInF, [0.5, 0.7, 0.3], 2);
    B.addMirrorTri(prongTopF, canSide, hullSideM, [0.7, 0.6, 0.1], 0);
    B.addMirrorTri(prongTopF, hullSideM, prongOutF, [0.8, 0.4, 0.2], 0);
    B.addMirrorQuad(canPeak, [0, 9.4, -16], hullRearT, canSide, [0.4, 0.9, -0.1], 0);
    B.addMirrorQuad(canSide, hullRearT, hullRearS, hullSideM, [0.7, 0.6, -0.1], 0);
    B.addMirrorQuad(prongBotF, prongOutF, hullSideM, hullRearB, [0.4, -0.9, 0], 3);
    B.addMirrorTri(hullSideM, hullRearS, hullRearB, [0.3, -0.9, -0.2], 3);

    // Masywne skrzydła pancerne + boczne tarcze bastionowe
    const wInF = [16.0, 3.6, 12];
    const wInR = [16.0, 3.4, -25];
    const wOutF = [41.0, 2.6, -6];
    const wOutR = [40.0, 2.6, -25];
    B.addMirrorQuad(wInF, wOutF, wOutR, wInR, [0, 1, 0], 1);
    B.addMirrorQuad(wInF, wInR, wOutR, wOutF, [0, -1, 0], 3);

    // Pancerne tarcze pionowe na końcach skrzydeł
    B.addMirrorQuad([41.0, -2.5, -4], [42.0, 9.8, -8], [41.2, 10.4, -27], [40.0, -2.5, -26], [1, 0.1, 0], 0);
    // Podwójne stateczniki pionowe
    B.addMirrorQuad([13.5, 6.0, -11], [16.0, 17.5, -19], [15.5, 17.8, -28], [13.5, 5.8, -26], [1, 0.1, 0], 1);

    // 4 dysze (2 pary po bokach rufy)
    for (const nx of [6.0, 12.8]) {
        const nC = [nx, 3.0, -28.2];
        B.addMirrorTri(nC, [nx, 5.6, -27], [nx + 2.5, 3.0, -27], [0, 0, -1], 2);
        B.addMirrorTri(nC, [nx + 2.5, 3.0, -27], [nx, 0.4, -27], [0, 0, -1], 2);
        B.addMirrorTri(nC, [nx, 0.4, -27], [nx - 2.5, 3.0, -27], [0, 0, -1], 2);
        B.addMirrorTri(nC, [nx - 2.5, 3.0, -27], [nx, 5.6, -27], [0, 0, -1], 2);
    }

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
        matColors: [ [36, 48, 92], [74, 22, 110], [0, 215, 255], [18, 20, 42] ],
        matEdges:  [ [0, 243, 255], [255, 45, 165], [220, 255, 255], [70, 95, 155] ],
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
        matColors: [ [86, 26, 148], [128, 38, 204], [22, 255, 96], [34, 12, 64] ],
        matEdges:  [ [50, 255, 110], [185, 95, 255], [185, 255, 205], [115, 55, 185] ],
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
        matColors: [ [68, 36, 28], [92, 52, 18], [255, 210, 75], [28, 16, 18] ],
        matEdges:  [ [255, 190, 40], [255, 75, 95], [255, 245, 200], [135, 85, 55] ],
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
