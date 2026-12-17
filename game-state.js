(function (app) {
    'use strict';

    const config = app.config;

    const activeZone = { name: config.ZONES[0].name };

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
        rx: 1, ry: 0, rz: 0,
        ux: 0, uy: 1, uz: 0,
        fx: 0, fy: 0, fz: 1
    };

    const hangar = {
        selectedShip: 0,
        turntableAngle: 0.55,
        dragging: false,
        lastPointerX: 0,
        idleSpinTimer: 0
    };

    const upgrades = {
        plasma: 0,
        engine: 0,
        armor: 0,
        magnet: 0,
        spread: 0,
        pierce: 0,
        collector: 0
    };

    const state = {
        mode: 'MENU',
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
        nextZoneDistance: config.ZONES[0].length,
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

    const boss = {
        active: false,
        tier: 0,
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
        laserState: 'IDLE',
        laserTimer: 2.6,
        laserLanes: []
    };

    const player = {
        alive: true,
        laneX: 0,
        vx: 0,
        z: config.SHIP_REL_Z,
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
        worldZ: config.SHIP_REL_Z,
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
    const transientLights3D = [];

    const frameLights = new Array(config.MAX_FRAME_LIGHTS);
    for (let i = 0; i < config.MAX_FRAME_LIGHTS; i++) {
        frameLights[i] = { x: 0, y: 0, z: 0, r: 0, g: 0, b: 0, rad: 100, rad2: 10000, invRad2: 0.0001, intensity: 1 };
    }

    const leftWingTrail = [];
    const rightWingTrail = [];
    const extraWingTrailA = [];
    const extraWingTrailB = [];
    const allWingTrails = [leftWingTrail, rightWingTrail, extraWingTrailA, extraWingTrailB];

    app.state = {
        activeZone,
        camera,
        hangar,
        upgrades,
        state,
        boss,
        player,
        input,
        stars,
        entities,
        particles3D,
        debris3D,
        floatingTexts,
        projectiles3D,
        shockwaves3D,
        lightnings3D,
        transientLights3D,
        frameLights,
        leftWingTrail,
        rightWingTrail,
        extraWingTrailA,
        extraWingTrailB,
        allWingTrails
    };
})(window.GameApp = window.GameApp || {});
