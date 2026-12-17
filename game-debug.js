(function() {
    'use strict';

    if (new URLSearchParams(window.location.search).get('debug') !== '1') return;

    const app = window.GameApp;
    if (!app || !app.config || !app.debug) {
        throw new Error('Moduł debug wymaga załadowanej konfiguracji i API GameApp.debug.');
    }

    const panelStyle = document.createElement('style');
    panelStyle.textContent =
        '#game-debug-panel{' +
            'position:fixed;top:12px;right:12px;z-index:9999;width:min(360px,calc(100vw - 24px));' +
            'max-height:calc(100vh - 24px);overflow:auto;box-sizing:border-box;padding:14px;' +
            'border:1px solid rgba(112,220,255,.55);border-radius:10px;' +
            'background:rgba(5,10,24,.9);color:#eaf7ff;' +
            'font:12px/1.45 Consolas,Monaco,monospace;box-shadow:0 6px 24px rgba(0,0,0,.4);' +
            'pointer-events:none;display:none' +
        '}' +
        '#game-debug-panel.visible{display:block;pointer-events:auto}' +
        '#game-debug-panel *{box-sizing:border-box}' +
        '#game-debug-panel .debug-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}' +
        '#game-debug-panel .debug-title{margin:0;color:#7feaff;font-size:14px;letter-spacing:.08em}' +
        '#game-debug-panel .debug-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:8px 0}' +
        '#game-debug-panel button{min-height:30px;padding:5px 7px;border:1px solid rgba(118,208,255,.36);' +
            'border-radius:5px;background:rgba(20,40,65,.82);color:#eaf7ff;font:inherit;cursor:pointer}' +
        '#game-debug-panel button:hover{border-color:#72e8ff;background:rgba(30,75,105,.92)}' +
        '#game-debug-panel .debug-close{min-width:32px;font-size:16px}' +
        '#game-debug-panel .debug-status{display:grid;grid-template-columns:80px 1fr;gap:4px 8px;' +
            'padding:8px;border-radius:6px;background:rgba(0,0,0,.25);overflow-wrap:anywhere}' +
        '#game-debug-panel .debug-label{color:#91a9be}' +
        '#game-debug-panel .debug-god{display:flex;align-items:center;gap:8px;margin:9px 0;color:#ffd56f}' +
        '#game-debug-panel .debug-god input{accent-color:#ffc857}';
    document.head.appendChild(panelStyle);

    const panel = document.createElement('aside');
    panel.id = 'game-debug-panel';
    panel.setAttribute('aria-label', 'Panel QA i debug');
    panel.setAttribute('aria-hidden', 'true');
    panel.innerHTML =
        '<div class="debug-header">' +
            '<h2 class="debug-title">PANEL QA / DEBUG</h2>' +
            '<button type="button" class="debug-close" data-debug-action="toggle" aria-label="Zamknij panel">×</button>' +
        '</div>' +
        '<div class="debug-status" aria-live="polite">' +
            '<span class="debug-label">Sektor</span><strong data-debug-value="sector">—</strong>' +
            '<span class="debug-label">Stan gry</span><strong data-debug-value="mode">—</strong>' +
            '<span class="debug-label">FPS</span><strong data-debug-value="fps">—</strong>' +
            '<span class="debug-label">Preset audio</span><strong data-debug-value="audio">—</strong>' +
        '</div>' +
        '<label class="debug-god"><input type="checkbox" data-debug-action="god-mode"> Nieśmiertelność (God Mode)</label>' +
        '<strong>Sektor / trasa</strong>' +
        '<div class="debug-grid" data-debug-sectors></div>' +
        '<div class="debug-grid">' +
            '<button type="button" data-debug-action="boss">Boss teraz</button>' +
            '<button type="button" data-debug-action="credits">+5000 $</button>' +
            '<button type="button" data-debug-action="shop">Sklep</button>' +
        '</div>' +
        '<div class="debug-label">Skrót panelu: ` / ~ lub F9</div>';
    document.body.appendChild(panel);

    const sectorButtons = panel.querySelector('[data-debug-sectors]');
    for (let i = 0; i < app.config.ZONES.length; i++) {
        const zone = app.config.ZONES[i];
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.debugAction = 'sector';
        button.dataset.sectorIndex = String(i);
        button.textContent = `${i + 1} • ${zone.name}`;
        sectorButtons.appendChild(button);
    }

    const godModeCheckbox = panel.querySelector('[data-debug-action="god-mode"]');
    godModeCheckbox.checked = !!app.debug.godMode;
    const values = {
        sector: panel.querySelector('[data-debug-value="sector"]'),
        mode: panel.querySelector('[data-debug-value="mode"]'),
        fps: panel.querySelector('[data-debug-value="fps"]'),
        audio: panel.querySelector('[data-debug-value="audio"]')
    };
    let diagnosticsTimer = 0;

    function updateDiagnostics() {
        const snapshot = app.debug.getSnapshot();
        values.sector.textContent = `${snapshot.sector}/${app.config.ZONES.length} • ${snapshot.sectorName}`;
        values.mode.textContent = snapshot.mode;
        values.fps.textContent = String(snapshot.fps);
        values.audio.textContent = snapshot.audioPreset;
    }

    function setVisible(visible) {
        panel.classList.toggle('visible', visible);
        panel.setAttribute('aria-hidden', String(!visible));
        if (diagnosticsTimer) {
            window.clearInterval(diagnosticsTimer);
            diagnosticsTimer = 0;
        }
        if (visible) {
            updateDiagnostics();
            diagnosticsTimer = window.setInterval(updateDiagnostics, 250);
        }
    }

    function togglePanel() {
        setVisible(!panel.classList.contains('visible'));
    }

    panel.addEventListener('click', function(event) {
        const button = event.target.closest('button[data-debug-action]');
        if (!button || !panel.contains(button)) return;

        const action = button.dataset.debugAction;
        if (action === 'toggle') {
            togglePanel();
        } else if (action === 'sector') {
            app.debug.jumpToSector(Number(button.dataset.sectorIndex));
            updateDiagnostics();
        } else if (action === 'boss') {
            app.debug.startBossNow();
            updateDiagnostics();
        } else if (action === 'credits') {
            app.debug.grantCredits();
            updateDiagnostics();
        } else if (action === 'shop') {
            app.debug.openShop();
            updateDiagnostics();
        }
    });

    panel.addEventListener('pointerdown', function(event) {
        event.stopPropagation();
    });

    panel.addEventListener('pointerup', function(event) {
        event.stopPropagation();
    });

    godModeCheckbox.addEventListener('change', function() {
        app.debug.setGodMode(godModeCheckbox.checked);
    });

    window.addEventListener('keydown', function(event) {
        if (event.code !== 'Backquote' && event.code !== 'F9') return;
        if (event.repeat) return;
        event.preventDefault();
        event.stopPropagation();
        togglePanel();
    }, true);
})();
