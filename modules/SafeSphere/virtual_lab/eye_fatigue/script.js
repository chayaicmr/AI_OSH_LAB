// MediaPipe FaceMesh eye landmark indices (468/478 topology)
// Order: [inner/outerCorner, topSideA, topCenter, topSideB, outer/innerCorner, bottomSideB, bottomCenter, bottomSideA]
const LEFT_EYE_INDICES = [362, 385, 386, 387, 263, 373, 374, 380];
const RIGHT_EYE_INDICES = [33, 160, 159, 158, 133, 153, 145, 144];

// MediaPipe FaceMesh eyelid margins never collapse to 0 on closure (closed EAR ~0.10-0.16, droopy ~0.16-0.20).
// Ratios are calibrated relative to the user's open-eye baseline EAR.
const SENSITIVITY_MAP = {
    low: { closeRatio: 0.58, openRatio: 0.68 },
    normal: { closeRatio: 0.64, openRatio: 0.73 },
    high: { closeRatio: 0.70, openRatio: 0.78 }
};

function distance2DAspect(p1, p2, aspectRatio = 1) {
    if (!p1 || !p2) return 0;
    const dx = (p1.x - p2.x) * aspectRatio;
    const dy = p1.y - p2.y;
    return Math.hypot(dx, dy);
}

/**
 * Computes center-weighted 8-point Eye Aspect Ratio (EAR) with aspect-ratio correction.
 * Emphasizes the central pupil aperture (2x weight) to capture droopy/sluggish eyelids accurately.
 */
function compute6PointEAR(landmarks, indices, aspectRatio = 1) {
    if (!landmarks || landmarks.length <= Math.max(...indices)) return 0;
    if (indices.length === 8) {
        const [c1, tA, tC, tB, c2, bB, bC, bA] = indices.map((i) => landmarks[i]);
        const vA = distance2DAspect(tA, bA, aspectRatio);
        const vC = distance2DAspect(tC, bC, aspectRatio);
        const vB = distance2DAspect(tB, bB, aspectRatio);
        const h = distance2DAspect(c1, c2, aspectRatio);
        if (h < 1e-6) return 0;
        return (vA + 2 * vC + vB) / (4 * h);
    }

    // Fallback for classic 6-point array [c1, t1, t2, c2, b2, b1]
    const [p1, p2, p3, p4, p5, p6] = indices.map((i) => landmarks[i]);
    const v1 = distance2DAspect(p2, p6, aspectRatio);
    const v2 = distance2DAspect(p3, p5, aspectRatio);
    const h = distance2DAspect(p1, p4, aspectRatio);
    if (h < 1e-6) return 0;
    return (v1 + v2) / (2 * h);
}

/**
 * Computes adaptive gamma + contrast stretch parameters for low-light frames.
 */
function computeLowLightParams(meanLuma) {
    if (meanLuma >= 95) {
        return { boostActive: false, gamma: 1.0, blackPoint: 0, whitePoint: 255 };
    }
    const darkness = Math.max(0, Math.min(1, (95 - meanLuma) / 75));
    const gamma = 1.0 - darkness * 0.52;
    const blackPoint = Math.round(darkness * 8);
    const whitePoint = Math.round(255 - darkness * 95);
    return {
        boostActive: true,
        gamma,
        blackPoint,
        whitePoint: Math.max(blackPoint + 60, whitePoint)
    };
}

/**
 * Builds a 256-entry RGB lookup table for fast per-frame low-light enhancement.
 */
function buildEnhancementLUT({ gamma, blackPoint, whitePoint }) {
    const lut = new Uint8ClampedArray(256);
    const span = Math.max(1, whitePoint - blackPoint);
    for (let i = 0; i < 256; i++) {
        const norm = Math.max(0, Math.min(1, (i - blackPoint) / span));
        lut[i] = Math.round(Math.pow(norm, gamma) * 255);
    }
    return lut;
}

/**
 * Computes a robust open-eye baseline EAR from calibration samples (median, clamped).
 */
function computeBaselineEAR(samples) {
    const valid = samples.filter((v) => v >= 0.16 && v <= 0.50).sort((a, b) => a - b);
    if (valid.length === 0) return 0.28;
    const rawBase = valid[Math.floor((valid.length - 1) * 0.50)];
    return Math.max(0.18, Math.min(0.42, rawBase));
}

/**
 * Evaluates eye closed/droopy state using personal baseline EAR and hysteresis.
 */
function evaluateEyeClosure({ ear, baselineEAR, currentlyClosed, sensitivity = 'normal' }) {
    const ratios = SENSITIVITY_MAP[sensitivity] || SENSITIVITY_MAP.normal;
    const base = baselineEAR >= 0.14 ? baselineEAR : 0.28;
    const closeThreshold = base * ratios.closeRatio;
    const openThreshold = base * ratios.openRatio;

    const nextClosed = currentlyClosed ? ear < openThreshold : ear < closeThreshold;
    return { nextClosed, closeThreshold, openThreshold };
}

/**
 * Computes rolling 60-second Blink Rate (bpm) and time-weighted PERCLOS (% closed over last 60s).
 * Requires >= 15s of post-calibration data before flagging PERCLOS fatigue.
 */
function computeRollingMetrics(blinkTimestamps, closureSamples, nowMs, monitoringStartMs) {
    const cutoff = nowMs - 60000;
    const activeBlinks = blinkTimestamps.filter((t) => t >= cutoff);
    const activeSamples = closureSamples.filter((s) => s.t >= cutoff);

    const elapsedSec = Math.max(1, (nowMs - monitoringStartMs) / 1000);
    const windowSec = Math.min(60, elapsedSec);
    const bpm = elapsedSec >= 5 ? Math.round((activeBlinks.length / windowSec) * 60) : null;

    let perclos = 0;
    if (activeSamples.length >= 10 && elapsedSec >= 15) {
        let totalMs = 0;
        let closedMs = 0;
        for (let i = 1; i < activeSamples.length; i++) {
            const dt = Math.min(500, Math.max(1, activeSamples[i].t - activeSamples[i - 1].t));
            totalMs += dt;
            if (activeSamples[i].closed) closedMs += dt;
        }
        perclos = totalMs >= 10000 ? Math.round((closedMs / totalMs) * 100) : 0;
    }

    return { activeBlinks, activeSamples, bpm, perclos, elapsedSec };
}

if (typeof document !== 'undefined') {
    const videoElement = document.getElementsByClassName('input_video')[0];
    const canvasElement = document.getElementsByClassName('output_canvas')[0];
    const canvasCtx = canvasElement.getContext('2d');
    const videoContainer = document.getElementById('video-container');
    const startBtn = document.getElementById('start-btn');
    const overlayStartBtn = document.getElementById('overlay-start-btn');
    const idleOverlay = document.getElementById('camera-idle-overlay');
    const recalibrateBtn = document.getElementById('recalibrate-btn');
    const statusDot = document.querySelector('.dot');
    const statusText = document.getElementById('status-text');
    const sessionTimerEl = document.getElementById('session-timer');
    const lowLightPill = document.getElementById('lowlight-pill');
    const calibrationBanner = document.getElementById('calibration-banner');
    const drowsyBanner = document.getElementById('drowsy-banner');

    // Stats & Controls
    const eyeStateTile = document.getElementById('eye-state-tile');
    const perclosTile = document.getElementById('perclos-tile');
    const blinkRateEl = document.getElementById('blink-rate');
    const eyeStateEl = document.getElementById('eye-state');
    const closedTimeEl = document.getElementById('closed-time');
    const perclosEl = document.getElementById('perclos-val');
    const earValEl = document.getElementById('ear-val');
    const baselineValEl = document.getElementById('baseline-val');
    const lumaValEl = document.getElementById('luma-val');
    const lumaBadgeEl = document.getElementById('luma-badge');
    const earFillEl = document.getElementById('ear-fill');
    const earThresholdMarkEl = document.getElementById('ear-threshold-mark');
    const alertOverlay = document.getElementById('alert-overlay');

    const delaySelect = document.getElementById('delay-select');
    const sensitivitySelect = document.getElementById('sensitivity-select');
    const lowLightToggle = document.getElementById('lowlight-toggle');
    const muteToggle = document.getElementById('mute-toggle');

    // Offscreen canvases for fast luma probing and low-light enhancement
    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = 48;
    sampleCanvas.height = 36;
    const sampleCtx = sampleCanvas.getContext('2d', { willReadFrequently: true });

    const processCanvas = document.createElement('canvas');
    const processCtx = processCanvas.getContext('2d', { willReadFrequently: true });

    // State
    let isMonitoring = false;
    let isSending = false;
    let mediaStream = null;
    let rafId = null;
    let backgroundInterval = null;
    let sessionStartMs = 0;
    let metricsStartMs = 0; // Starts AFTER calibration completes

    let eyesClosedStartTime = 0;
    let pendingReopenStartTime = 0;
    let lastOpenTransitionTime = 0;
    let lastBlinkRecordedTime = 0;
    let lastPerclosBeepTime = 0;
    let isEyesClosed = false;
    let smoothedEAR = null;
    let baselineEAR = 0;
    let calibrationSamples = [];
    let calibrationAttemptFrames = 0;
    let blinkTimestamps = [];
    let closureSamples = [];
    let lastFaceSeenMs = 0;
    let emaLuma = 128;
    let consecutiveFrameErrors = 0;
    let isFaceMeshInitialized = false;

    const OPEN_FLICKER_GRACE_MS = 220; // Preserve drowsy timer across brief eyelid flutter
    const PERCLOS_ALERT_THRESHOLD = 28; // Sustained sluggishness alert threshold (%)
    const PERCLOS_BEEP_COOLDOWN_MS = 20000;

    // Audio
    let audioCtx = null;
    let alarmOscillator = null;
    let alarmGain = null;
    let silentOsc = null;

    function initAudio() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        if (!silentOsc) {
            silentOsc = audioCtx.createOscillator();
            const silentGain = audioCtx.createGain();
            silentGain.gain.value = 0.0005;
            silentOsc.connect(silentGain);
            silentGain.connect(audioCtx.destination);
            silentOsc.start();
        }
    }

    function showBanner(text, isWarningOnly = false) {
        if (!drowsyBanner) return;
        drowsyBanner.textContent = text;
        drowsyBanner.classList.toggle('banner-warn', isWarningOnly);
        drowsyBanner.classList.remove('hidden');
    }

    function hideBanner() {
        if (!drowsyBanner) return;
        drowsyBanner.classList.add('hidden');
        drowsyBanner.classList.remove('banner-warn');
    }

    function playWarningChime() {
        if (muteToggle?.checked || alarmOscillator || !audioCtx) return;
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(660, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.01, audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.22, audioCtx.currentTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.45);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.46);
    }

    function startAlarm(reasonText = 'DROWSINESS ALERT — OPEN EYES TO SILENCE') {
        alertOverlay.classList.remove('hidden');
        alertOverlay.classList.add('active');
        showBanner(reasonText, false);
        videoContainer?.classList.add('state-alert');

        if (muteToggle?.checked || alarmOscillator || !audioCtx) return;

        if (audioCtx.state === 'suspended') audioCtx.resume();
        alarmOscillator = audioCtx.createOscillator();
        alarmGain = audioCtx.createGain();
        alarmOscillator.type = 'sawtooth';
        alarmOscillator.frequency.setValueAtTime(920, audioCtx.currentTime);
        alarmGain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        alarmGain.gain.linearRampToValueAtTime(0.45, audioCtx.currentTime + 0.12);

        alarmOscillator.connect(alarmGain);
        alarmGain.connect(audioCtx.destination);
        alarmOscillator.start();
    }

    function stopAlarm(keepBanner = false) {
        alertOverlay.classList.remove('active');
        alertOverlay.classList.add('hidden');
        if (!keepBanner) hideBanner();
        videoContainer?.classList.remove('state-alert');

        if (alarmOscillator) {
            try {
                alarmOscillator.stop();
                alarmOscillator.disconnect();
            } catch {
                // ignore if already stopped
            }
            alarmOscillator = null;
            alarmGain = null;
        }
    }

    muteToggle?.addEventListener('change', () => {
        if (muteToggle.checked && alarmOscillator) {
            try {
                alarmOscillator.stop();
                alarmOscillator.disconnect();
            } catch {
                // ignore
            }
            alarmOscillator = null;
            alarmGain = null;
        }
    });

    function resetCalibration() {
        baselineEAR = 0;
        calibrationSamples = [];
        calibrationAttemptFrames = 0;
        smoothedEAR = null;
        isEyesClosed = false;
        eyesClosedStartTime = 0;
        pendingReopenStartTime = 0;
        lastOpenTransitionTime = 0;
        lastBlinkRecordedTime = 0;
        lastPerclosBeepTime = 0;
        blinkTimestamps = [];
        closureSamples = [];
        metricsStartMs = Date.now();

        baselineValEl.innerText = '--';
        blinkRateEl.innerText = '--';
        perclosEl.innerText = '0';
        closedTimeEl.innerText = '0.0';
        eyeStateEl.innerText = 'Calibrating';
        eyeStateEl.className = 'value state-normal';
        eyeStateTile?.classList.remove('tile-danger', 'tile-warn');
        perclosTile?.classList.remove('tile-danger', 'tile-warn');
        stopAlarm();

        if (isMonitoring) {
            calibrationBanner.classList.remove('hidden');
        }
    }

    recalibrateBtn?.addEventListener('click', resetCalibration);

    function prepareFrameForFaceMesh() {
        const vw = videoElement.videoWidth || 640;
        const vh = videoElement.videoHeight || 480;

        if (canvasElement.width !== vw || canvasElement.height !== vh) {
            canvasElement.width = vw;
            canvasElement.height = vh;
        }
        if (processCanvas.width !== vw || processCanvas.height !== vh) {
            processCanvas.width = vw;
            processCanvas.height = vh;
        }

        sampleCtx.drawImage(videoElement, 0, 0, sampleCanvas.width, sampleCanvas.height);
        const sampleData = sampleCtx.getImageData(0, 0, sampleCanvas.width, sampleCanvas.height).data;
        let lumaSum = 0;
        const totalPixels = sampleData.length / 4;
        for (let i = 0; i < sampleData.length; i += 4) {
            lumaSum += 0.299 * sampleData[i] + 0.587 * sampleData[i + 1] + 0.114 * sampleData[i + 2];
        }
        const instantLuma = lumaSum / Math.max(1, totalPixels);
        emaLuma = emaLuma * 0.75 + instantLuma * 0.25;
        lumaValEl.innerText = Math.round(emaLuma);

        const params = computeLowLightParams(emaLuma);
        if (lumaBadgeEl) {
            lumaBadgeEl.innerText = params.boostActive ? 'Dim Light' : 'Good Light';
            lumaBadgeEl.className = `luma-badge ${params.boostActive ? 'luma-dim' : 'luma-good'}`;
        }
        const useBoost = Boolean(lowLightToggle?.checked) && params.boostActive;

        if (useBoost) {
            lowLightPill.classList.remove('hidden');
            processCtx.drawImage(videoElement, 0, 0, vw, vh);
            const imgData = processCtx.getImageData(0, 0, vw, vh);
            const pixels = imgData.data;
            const lut = buildEnhancementLUT(params);
            for (let i = 0; i < pixels.length; i += 4) {
                pixels[i] = lut[pixels[i]];
                pixels[i + 1] = lut[pixels[i + 1]];
                pixels[i + 2] = lut[pixels[i + 2]];
            }
            processCtx.putImageData(imgData, 0, 0);
            return processCanvas;
        }

        lowLightPill.classList.add('hidden');
        return videoElement;
    }

    function updateEarGauge(ear, closeThreshold, baseEAR, closed) {
        if (!earFillEl) return;
        const maxRef = Math.max(0.36, (baseEAR || 0.29) * 1.25);
        const pct = Math.max(0, Math.min(100, (ear / maxRef) * 100));
        earFillEl.style.width = `${pct}%`;

        if (earThresholdMarkEl) {
            const markPct = Math.max(10, Math.min(90, (closeThreshold / maxRef) * 100));
            earThresholdMarkEl.style.left = `${markPct}%`;
        }

        earFillEl.style.background = closed
            ? 'linear-gradient(90deg, #ff2e63, #fb7185)'
            : 'linear-gradient(90deg, #10b981, #00f3ff)';
    }

    function formatSessionClock(ms) {
        const totalSec = Math.max(0, Math.floor(ms / 1000));
        const m = String(Math.floor(totalSec / 60)).padStart(2, '0');
        const s = String(totalSec % 60).padStart(2, '0');
        return `${m}:${s}`;
    }

    function onResults(results) {
        if (!isMonitoring) return;

        const nowMs = Date.now();
        if (sessionTimerEl) {
            sessionTimerEl.innerText = formatSessionClock(nowMs - sessionStartMs);
        }
        const w = canvasElement.width;
        const h = canvasElement.height;
        const aspectRatio = h > 0 ? w / h : 4 / 3;

        canvasCtx.save();
        canvasCtx.clearRect(0, 0, w, h);
        canvasCtx.drawImage(results.image, 0, 0, w, h);

        if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
            lastFaceSeenMs = nowMs;
            statusDot.classList.remove('warn');
            statusDot.classList.add('active');
            statusText.innerText = 'Active';

            const landmarks = results.multiFaceLandmarks[0];
            if (typeof drawConnectors === 'function') {
                if (typeof FACEMESH_TESSELATION !== 'undefined') {
                    drawConnectors(canvasCtx, landmarks, FACEMESH_TESSELATION, {
                        color: '#C0C0C038',
                        lineWidth: 0.8
                    });
                }
                if (typeof FACEMESH_RIGHT_EYE !== 'undefined') {
                    drawConnectors(canvasCtx, landmarks, FACEMESH_RIGHT_EYE, {
                        color: '#00f3ff',
                        lineWidth: 1.5
                    });
                }
                if (typeof FACEMESH_LEFT_EYE !== 'undefined') {
                    drawConnectors(canvasCtx, landmarks, FACEMESH_LEFT_EYE, {
                        color: '#00f3ff',
                        lineWidth: 1.5
                    });
                }
            }

            const leftEAR = compute6PointEAR(landmarks, LEFT_EYE_INDICES, aspectRatio);
            const rightEAR = compute6PointEAR(landmarks, RIGHT_EYE_INDICES, aspectRatio);
            const rawEAR = leftEAR > 0 && rightEAR > 0 ? (leftEAR + rightEAR) / 2 : Math.max(leftEAR, rightEAR);
            if (rawEAR <= 0) {
                canvasCtx.restore();
                return;
            }
            smoothedEAR = smoothedEAR === null ? rawEAR : smoothedEAR * 0.25 + rawEAR * 0.75;
            earValEl.innerText = smoothedEAR.toFixed(2);

            // Phase 1: Baseline Calibration (NO fatigue/PERCLOS recording during calibration!)
            if (baselineEAR === 0) {
                calibrationAttemptFrames++;
                if (rawEAR >= 0.16 && rawEAR <= 0.50) {
                    calibrationSamples.push(rawEAR);
                }
                if (calibrationSamples.length >= 20 || calibrationAttemptFrames >= 45) {
                    baselineEAR = computeBaselineEAR(calibrationSamples);
                    baselineValEl.innerText = baselineEAR.toFixed(2);
                    calibrationBanner.classList.add('hidden');
                    metricsStartMs = nowMs;
                    closureSamples = [];
                    blinkTimestamps = [];
                } else {
                    calibrationBanner.classList.remove('hidden');
                    const sensitivity = sensitivitySelect?.value || 'normal';
                    const previewRatio = (SENSITIVITY_MAP[sensitivity] || SENSITIVITY_MAP.normal).closeRatio;
                    updateEarGauge(smoothedEAR, 0.28 * previewRatio, 0.28, false);
                    canvasCtx.restore();
                    return;
                }
            }

            // Phase 2: Real-Time Fatigue & Drowsiness Evaluation
            const sensitivity = sensitivitySelect?.value || 'normal';
            const fatigueThresholdMs = Number(delaySelect?.value || 1500);
            const { nextClosed, closeThreshold } = evaluateEyeClosure({
                ear: smoothedEAR,
                baselineEAR,
                currentlyClosed: isEyesClosed,
                sensitivity
            });

            updateEarGauge(smoothedEAR, closeThreshold, baselineEAR, nextClosed);
            closureSamples.push({ t: nowMs, closed: nextClosed });

            if (nextClosed) {
                if (!isEyesClosed) {
                    isEyesClosed = true;
                    if (
                        pendingReopenStartTime > 0 &&
                        nowMs - lastOpenTransitionTime <= OPEN_FLICKER_GRACE_MS
                    ) {
                        eyesClosedStartTime = pendingReopenStartTime;
                    } else {
                        eyesClosedStartTime = nowMs;
                    }
                    pendingReopenStartTime = 0;
                }
                const timeClosed = nowMs - eyesClosedStartTime;
                closedTimeEl.innerText = (timeClosed / 1000).toFixed(1);

                eyeStateEl.innerText = timeClosed >= fatigueThresholdMs ? 'Drowsy!' : 'Closed';
                eyeStateEl.className = 'value state-closed';
                eyeStateTile?.classList.remove('tile-warn');
                eyeStateTile?.classList.add('tile-danger');

                if (timeClosed >= fatigueThresholdMs) {
                    startAlarm('DROWSINESS ALERT — OPEN EYES TO SILENCE');
                }
            } else {
                if (isEyesClosed) {
                    const closedDuration = nowMs - eyesClosedStartTime;
                    if (
                        closedDuration >= 20 &&
                        closedDuration <= 600 &&
                        nowMs - lastBlinkRecordedTime >= 180
                    ) {
                        blinkTimestamps.push(nowMs);
                        lastBlinkRecordedTime = nowMs;
                    }
                    if (closedDuration >= 400) {
                        // Preserve drowsy closure start across brief eyelid flutter
                        pendingReopenStartTime = eyesClosedStartTime;
                        lastOpenTransitionTime = nowMs;
                    }
                    isEyesClosed = false;
                    closedTimeEl.innerText = '0.0';
                } else if (
                    pendingReopenStartTime > 0 &&
                    nowMs - lastOpenTransitionTime > OPEN_FLICKER_GRACE_MS
                ) {
                    pendingReopenStartTime = 0;
                }
                eyeStateEl.innerText = 'Open';
                eyeStateEl.className = 'value state-normal';
                eyeStateTile?.classList.remove('tile-danger', 'tile-warn');
            }

            const rolling = computeRollingMetrics(
                blinkTimestamps,
                closureSamples,
                nowMs,
                metricsStartMs
            );
            blinkTimestamps = rolling.activeBlinks;
            closureSamples = rolling.activeSamples;
            blinkRateEl.innerText = rolling.bpm === null ? '--' : rolling.bpm;
            perclosEl.innerText = rolling.perclos;

            // Sustained sluggishness / PERCLOS handling on PERCLOS tile (keep Eye State accurate to open/closed)
            if (!isEyesClosed) {
                if (rolling.perclos >= PERCLOS_ALERT_THRESHOLD) {
                    perclosTile?.classList.remove('tile-warn');
                    perclosTile?.classList.add('tile-danger');
                    stopAlarm(true);
                    showBanner(`HIGH FATIGUE RISK (PERCLOS ${rolling.perclos}%) — TAKE A BREAK`, true);
                    if (nowMs - lastPerclosBeepTime >= PERCLOS_BEEP_COOLDOWN_MS) {
                        lastPerclosBeepTime = nowMs;
                        playWarningChime();
                    }
                } else if (rolling.perclos >= 15) {
                    perclosTile?.classList.remove('tile-danger');
                    perclosTile?.classList.add('tile-warn');
                    stopAlarm();
                } else {
                    perclosTile?.classList.remove('tile-danger', 'tile-warn');
                    stopAlarm();
                }
            }
        } else if (nowMs - lastFaceSeenMs > 1500) {
            statusDot.classList.remove('active');
            statusDot.classList.add('warn');
            statusText.innerText = 'Face Not Detected — Check Light/Angle';
            stopAlarm();
            isEyesClosed = false;
            smoothedEAR = null;
            pendingReopenStartTime = 0;
            closedTimeEl.innerText = '0.0';
            earValEl.innerText = '--';
            eyeStateEl.innerText = 'No Face';
            eyeStateEl.className = 'value state-warn';
            eyeStateTile?.classList.remove('tile-danger', 'tile-warn');
            perclosTile?.classList.remove('tile-danger', 'tile-warn');
            if (earFillEl) earFillEl.style.width = '0%';
        }

        canvasCtx.restore();
    }

    let faceMesh = null;
    function getFaceMeshInstance() {
        if (faceMesh) return faceMesh;
        if (typeof FaceMesh === 'undefined') {
            throw new Error('MediaPipe FaceMesh failed to load. Please check your internet connection.');
        }
        faceMesh = new FaceMesh({
            locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`
        });
        faceMesh.setOptions({
            maxNumFaces: 1,
            refineLandmarks: true,
            minDetectionConfidence: 0.4,
            minTrackingConfidence: 0.4
        });
        faceMesh.onResults(onResults);
        return faceMesh;
    }

    async function processCurrentFrame() {
        if (!isMonitoring || isSending || videoElement.readyState < 2 || !faceMesh) return;
        isSending = true;
        try {
            const source = prepareFrameForFaceMesh();
            await faceMesh.send({ image: source });
            consecutiveFrameErrors = 0;
        } catch (err) {
            consecutiveFrameErrors++;
            console.error('FaceMesh frame error:', err);
            if (consecutiveFrameErrors >= 5) {
                statusDot.classList.remove('active');
                statusDot.classList.add('warn');
                statusText.innerText = 'AI Model Error — Try Reloading Page';
            }
        } finally {
            isSending = false;
        }
    }

    function frameLoop() {
        if (!isMonitoring) return;
        if (!document.hidden) {
            processCurrentFrame();
        }
        rafId = requestAnimationFrame(frameLoop);
    }

    function handleVisibilityChange() {
        if (document.hidden && isMonitoring) {
            if (!backgroundInterval) {
                backgroundInterval = setInterval(processCurrentFrame, 350);
            }
        } else if (backgroundInterval) {
            clearInterval(backgroundInterval);
            backgroundInterval = null;
        }
    }

    function stopMonitoring() {
        isMonitoring = false;
        if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
        if (backgroundInterval) {
            clearInterval(backgroundInterval);
            backgroundInterval = null;
        }
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        stopAlarm();

        if (mediaStream) {
            mediaStream.getTracks().forEach((t) => t.stop());
            mediaStream = null;
        }
        videoElement.srcObject = null;
        canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);

        isEyesClosed = false;
        smoothedEAR = null;
        pendingReopenStartTime = 0;
        lastOpenTransitionTime = 0;
        lastBlinkRecordedTime = 0;
        lastPerclosBeepTime = 0;
        consecutiveFrameErrors = 0;
        idleOverlay?.classList.remove('hidden');
        sessionTimerEl?.classList.add('hidden');
        calibrationBanner.classList.add('hidden');
        lowLightPill.classList.add('hidden');
        recalibrateBtn.classList.add('hidden');
        eyeStateTile?.classList.remove('tile-danger', 'tile-warn');
        perclosTile?.classList.remove('tile-danger', 'tile-warn');
        eyeStateEl.innerText = 'Open';
        eyeStateEl.className = 'value state-normal';
        earValEl.innerText = '--';
        baselineValEl.innerText = '--';
        lumaValEl.innerText = '--';
        blinkRateEl.innerText = '--';
        closedTimeEl.innerText = '0.0';
        perclosEl.innerText = '0';
        if (earFillEl) earFillEl.style.width = '0%';
        if (lumaBadgeEl) {
            lumaBadgeEl.innerText = 'Standby';
            lumaBadgeEl.className = 'luma-badge';
        }
        statusDot.classList.remove('active', 'warn');
        statusText.innerText = 'Stopped';
        startBtn.innerText = 'Start Monitoring';
        startBtn.classList.remove('stop-mode');
        startBtn.disabled = false;
    }

    function waitForVideoReady(video, timeoutMs = 2500) {
        if (video.readyState >= 2 && video.videoWidth > 0) {
            return Promise.resolve();
        }
        return new Promise((resolve) => {
            let done = false;
            const finish = () => {
                if (done) return;
                done = true;
                video.removeEventListener('loadeddata', onReady);
                video.removeEventListener('canplay', onReady);
                clearTimeout(timer);
                resolve();
            };
            const onReady = () => {
                if (video.videoWidth > 0) finish();
            };
            const timer = setTimeout(finish, timeoutMs);
            video.addEventListener('loadeddata', onReady);
            video.addEventListener('canplay', onReady);
        });
    }

    overlayStartBtn?.addEventListener('click', () => startBtn.click());

    startBtn.addEventListener('click', async () => {
        if (isMonitoring) {
            stopMonitoring();
            return;
        }

        initAudio();
        startBtn.innerText = 'Initializing...';
        startBtn.disabled = true;

        try {
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                throw new Error('Camera API not supported in this browser.');
            }

            const mesh = getFaceMeshInstance();

            mediaStream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: 'user',
                    width: { ideal: 640 },
                    height: { ideal: 480 }
                },
                audio: false
            });

            videoElement.srcObject = mediaStream;
            await videoElement.play();
            await waitForVideoReady(videoElement);

            if (!isFaceMeshInitialized && typeof mesh.initialize === 'function') {
                startBtn.innerText = 'Loading AI Model...';
                statusText.innerText = 'Loading AI Model...';
                await mesh.initialize();
                isFaceMeshInitialized = true;
            }

            isMonitoring = true;
            sessionStartMs = Date.now();
            lastFaceSeenMs = sessionStartMs;
            idleOverlay?.classList.add('hidden');
            sessionTimerEl?.classList.remove('hidden');
            if (sessionTimerEl) sessionTimerEl.innerText = '00:00';
            resetCalibration();

            document.addEventListener('visibilitychange', handleVisibilityChange);
            rafId = requestAnimationFrame(frameLoop);

            startBtn.innerText = 'Stop Monitoring';
            startBtn.classList.add('stop-mode');
            startBtn.disabled = false;
            recalibrateBtn.classList.remove('hidden');
            statusDot.classList.add('active');
            statusText.innerText = 'Active';
        } catch (error) {
            console.error('Camera Start Error:', error);
            stopMonitoring();
            statusDot.classList.add('warn');
            statusText.innerText = error?.message || 'Camera Error';
        }
    });
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        compute6PointEAR,
        computeLowLightParams,
        buildEnhancementLUT,
        computeBaselineEAR,
        evaluateEyeClosure,
        computeRollingMetrics,
        LEFT_EYE_INDICES,
        RIGHT_EYE_INDICES
    };
}
