const NIOSH_AL = 3400; // NIOSH Action Limit (N)
const NIOSH_MPL = 6400; // NIOSH Maximum Permissible Limit (N)
const BAR_MAX_COMPRESSION = 6800; // 2x NIOSH AL so AL marker sits at 50%

/**
 * Computes L5/S1 sagittal-plane spinal compression using a static biomechanical model.
 * @param {object} params
 * @param {number} params.trunkAngleRad - Trunk flexion from vertical in radians (0 = upright)
 * @param {number} params.horizontalLoadArmM - Horizontal moment arm from L5/S1 to load (m)
 * @param {number} params.loadKg - Box mass in kg
 * @param {boolean} params.carryingLoad - Whether the worker is currently supporting the box
 * @param {boolean} params.exoActive - Whether back-support exoskeleton assistance is enabled
 */
function computeSpinalBiomechanics({
    trunkAngleRad,
    horizontalLoadArmM,
    loadKg,
    carryingLoad,
    exoActive
}) {
    const upperBodyWeightN = 350; // ~35 kg torso/head/arms above L5/S1
    const torsoCoMArmM = 0.22; // Distance from L5/S1 to upper-body CoM
    const erectorSpinaeArmM = 0.05; // ~5 cm internal extensor moment arm

    const theta = Math.max(0, Math.min(Math.PI / 2, trunkAngleRad));
    const loadForceN = carryingLoad ? loadKg * 9.81 : 0;

    const torsoMomentNm = upperBodyWeightN * torsoCoMArmM * Math.sin(theta);
    const loadMomentNm = loadForceN * Math.max(0, horizontalLoadArmM);
    const totalMomentNm = torsoMomentNm + loadMomentNm;

    // Back-support exoskeleton provides assistive extension torque up to ~65 N*m
    let exoAssistNm = 0;
    if (exoActive && totalMomentNm > 0) {
        const angleScale = Math.min(1, Math.max(0.25, Math.sin(theta) / 0.8));
        const maxExoTorqueNm = 65 * angleScale;
        exoAssistNm = Math.min(totalMomentNm, 0.45 * totalMomentNm, maxExoTorqueNm);
    }

    const axialLoadN = (upperBodyWeightN + loadForceN) * Math.cos(theta);
    const unassistedMuscleN = totalMomentNm / erectorSpinaeArmM;
    const assistedMuscleN = Math.max(0, totalMomentNm - exoAssistNm) / erectorSpinaeArmM;

    const unassistedCompressionN = axialLoadN + unassistedMuscleN;
    const compressionN = axialLoadN + assistedMuscleN;
    const reductionPct =
        exoActive && unassistedCompressionN > 0
            ? Math.round(((unassistedCompressionN - compressionN) / unassistedCompressionN) * 100)
            : 0;

    return {
        compressionN,
        unassistedCompressionN,
        reductionPct,
        exoAssistNm,
        totalMomentNm
    };
}

if (typeof document !== 'undefined') {
    const canvas = document.getElementById('exoCanvas');
    const ctx = canvas.getContext('2d');

    // State
    let width = 800;
    let height = 500;
    let exoActive = false;
    let lifting = false;
    let liftWeight = 25; // kg
    let liftTechnique = 'SQUAT'; // SQUAT or STOOP
    let animationTime = 0;
    let liftState = 'IDLE'; // IDLE, DOWN, GRASP, UP, HOLD, RELEASE
    let lastFrameMs = null;

    // Metrics
    let spinalCompression = 350;
    let lastReductionPct = 0;
    let fatigue = 0;

    // Key Poses (relative to floor anchor cx, cy)
    const poseStand = {
        hip: { x: 0, y: -130 },
        knee: { x: 10, y: -60 },
        foot: { x: 10, y: 0 },
        shoulder: { x: 0, y: -195 },
        head: { x: 5, y: -225 },
        hand: { x: 18, y: -115 }
    };

    const poseHold = {
        hip: { x: 0, y: -130 },
        knee: { x: 10, y: -60 },
        foot: { x: 10, y: 0 },
        shoulder: { x: 6, y: -194 },
        head: { x: 11, y: -224 },
        hand: { x: 34, y: -125 }
    };

    const poseSquat = {
        hip: { x: -36, y: -82 },
        knee: { x: 28, y: -52 },
        foot: { x: 10, y: 0 },
        shoulder: { x: 20, y: -132 },
        head: { x: 28, y: -156 },
        hand: { x: 42, y: -32 }
    };

    const poseStoop = {
        hip: { x: -18, y: -130 },
        knee: { x: 0, y: -60 },
        foot: { x: 10, y: 0 },
        shoulder: { x: 62, y: -134 },
        head: { x: 84, y: -136 },
        hand: { x: 52, y: -32 }
    };

    function resize() {
        const rect = canvas.parentElement.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = Math.max(300, rect.width);
        height = Math.max(360, rect.height);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener('resize', resize);

    window.toggleExo = function () {
        exoActive = !exoActive;
        const btn = document.getElementById('exoToggle');
        const status = btn.querySelector('.switch-status');

        if (exoActive) {
            btn.classList.add('active');
            status.textContent = 'ON';
        } else {
            btn.classList.remove('active');
            status.textContent = 'OFF';
        }
    };

    window.setTechnique = function (tech) {
        if (lifting) return;
        liftTechnique = tech;
    };

    window.liftLoad = function (weight) {
        if (lifting) return;
        lifting = true;
        liftWeight = weight;
        liftState = 'DOWN';
        animationTime = 0;
        toggleControls(true);
    };

    function toggleControls(disabled) {
        const radioButtons = document.querySelectorAll('input[name="technique"]');
        radioButtons.forEach((rb) => {
            rb.disabled = disabled;
        });

        const lift25 = document.getElementById('lift25Btn');
        const lift50 = document.getElementById('lift50Btn');
        if (lift25) lift25.disabled = disabled;
        if (lift50) lift50.disabled = disabled;

        const techArea = radioButtons[0]?.closest('div');
        if (techArea) techArea.style.opacity = disabled ? '0.5' : '1';
        if (lift25) lift25.parentElement.style.opacity = disabled ? '0.5' : '1';
    }

    function getCurrentPose() {
        const targetDown = liftTechnique === 'STOOP' ? poseStoop : poseSquat;
        const eased = easeInOutQuad(Math.max(0, Math.min(1, animationTime)));

        if (liftState === 'DOWN') {
            return interpolatePose(poseStand, targetDown, eased);
        }
        if (liftState === 'GRASP') {
            return targetDown;
        }
        if (liftState === 'UP') {
            return interpolatePose(targetDown, poseHold, eased);
        }
        if (liftState === 'HOLD') {
            return poseHold;
        }
        if (liftState === 'RELEASE') {
            return interpolatePose(poseHold, poseStand, eased);
        }
        return poseStand;
    }

    function isCarryingLoad() {
        return liftState === 'GRASP' || liftState === 'UP' || liftState === 'HOLD';
    }

    function updateAnimation(dtSec) {
        const heavyFactor = liftWeight === 50 ? 1.3 : 1.0;

        if (lifting) {
            if (liftState === 'DOWN') {
                animationTime += dtSec / (0.85 * heavyFactor);
                if (animationTime >= 1) {
                    animationTime = 0;
                    liftState = 'GRASP';
                }
            } else if (liftState === 'GRASP') {
                animationTime += dtSec / (0.45 * heavyFactor);
                if (animationTime >= 1) {
                    animationTime = 0;
                    liftState = 'UP';
                }
            } else if (liftState === 'UP') {
                animationTime += dtSec / (0.95 * heavyFactor);
                if (animationTime >= 1) {
                    animationTime = 0;
                    liftState = 'HOLD';
                }
            } else if (liftState === 'HOLD') {
                animationTime += dtSec / 1.2;
                if (animationTime >= 1) {
                    animationTime = 0;
                    liftState = 'RELEASE';
                }
            } else if (liftState === 'RELEASE') {
                animationTime += dtSec / 0.5;
                if (animationTime >= 1) {
                    animationTime = 0;
                    liftState = 'IDLE';
                    lifting = false;
                    toggleControls(false);
                }
            }
        }

        // Frame-rate-independent fatigue recovery when idle
        if (!lifting && fatigue > 0) {
            fatigue = Math.max(0, fatigue - 6 * dtSec);
        }
    }

    function calculateStrain(currentPose, dtSec) {
        const dxTrunk = currentPose.shoulder.x - currentPose.hip.x;
        const dyTrunk = -(currentPose.shoulder.y - currentPose.hip.y);
        const trunkAngleRad = Math.max(0, Math.atan2(dxTrunk, Math.max(1e-3, dyTrunk)));

        // Map horizontal hand reach from L5/S1 hip to physical meters (~0.20m upright to ~0.45m stoop / ~0.30m squat)
        const peakArmM = liftTechnique === 'STOOP' ? 0.45 : 0.30;
        const flexRatio = Math.min(1, trunkAngleRad / (liftTechnique === 'STOOP' ? 1.45 : 0.60));
        const horizontalLoadArmM = 0.20 + (peakArmM - 0.20) * flexRatio;

        const carryingLoad = isCarryingLoad();
        const bio = computeSpinalBiomechanics({
            trunkAngleRad,
            horizontalLoadArmM,
            loadKg: liftWeight,
            carryingLoad,
            exoActive
        });

        spinalCompression = bio.compressionN;
        lastReductionPct = bio.reductionPct;

        // Fatigue accumulation (rate per second, normalized by load & exoskeleton torque reduction)
        if (lifting && liftState !== 'RELEASE') {
            const loadScale = liftWeight / 25;
            const techniqueScale = liftTechnique === 'STOOP' ? 1.45 : 1.0;
            const exoScale = exoActive ? 0.55 : 1.0;
            const phaseScale = carryingLoad ? 1.0 : 0.35;
            const fatRatePerSec = 9 * loadScale * techniqueScale * exoScale * phaseScale;
            fatigue = Math.min(100, fatigue + fatRatePerSec * dtSec);
        }

        // Update DOM metrics
        document.getElementById('spineVal').textContent = `${Math.round(spinalCompression)} N`;
        const spineBarPct = Math.min(100, (spinalCompression / BAR_MAX_COMPRESSION) * 100);
        const spineBar = document.getElementById('spineBar');
        spineBar.style.width = `${spineBarPct}%`;
        spineBar.style.background = getCompressionColor(spinalCompression);

        document.getElementById('fatigueVal').textContent = `${Math.round(fatigue)}%`;
        const fatigueBar = document.getElementById('fatigueBar');
        fatigueBar.style.width = `${fatigue}%`;
        fatigueBar.style.background = getFatigueColor(fatigue);

        const safetyCard = document.getElementById('safetyCard');
        const safetyVal = safetyCard.querySelector('.metric-value');

        let statusText = '';
        if (spinalCompression > NIOSH_MPL) {
            statusText = 'CRITICAL (>MPL)';
            safetyVal.style.color = 'var(--danger)';
        } else if (spinalCompression > NIOSH_AL) {
            statusText = 'HIGH RISK (>NIOSH AL)';
            safetyVal.style.color = 'var(--danger)';
        } else if (spinalCompression > 2000) {
            statusText = 'CAUTION';
            safetyVal.style.color = 'var(--neon-yellow)';
        } else {
            statusText = 'OPTIMAL';
            safetyVal.style.color = 'var(--neon-green)';
        }

        if (exoActive && lastReductionPct > 0) {
            statusText += ` (-${lastReductionPct}%)`;
        }
        safetyVal.textContent = statusText;
    }

    function getCompressionColor(newtons) {
        if (newtons <= 2000) return 'var(--neon-green)';
        if (newtons <= NIOSH_AL) return 'var(--neon-yellow)';
        return 'var(--danger)';
    }

    function getFatigueColor(pct) {
        if (pct < 45) return 'var(--neon-green)';
        if (pct < 75) return 'var(--neon-yellow)';
        return 'var(--danger)';
    }

    function drawFloor() {
        const gradient = ctx.createLinearGradient(0, height - 100, 0, height);
        gradient.addColorStop(0, '#2a2a3e');
        gradient.addColorStop(1, '#1a1a2e');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, height - 100, width, 100);

        ctx.strokeStyle = 'rgba(255,255,255,0.1)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i < width; i += 40) {
            ctx.moveTo(i, height - 100);
            ctx.lineTo(i - (width / 2 - i) * 0.5, height);
        }
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, height - 100);
        ctx.lineTo(width, height - 100);
        ctx.strokeStyle = '#00f3ff';
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    function drawSkeleton(currentPose) {
        const cx = width / 2;
        const cy = height - 100;

        const hipX = cx + currentPose.hip.x;
        const hipY = cy + currentPose.hip.y;
        const kneeX = cx + currentPose.knee.x;
        const kneeY = cy + currentPose.knee.y;
        const footX = cx + currentPose.foot.x;
        const footY = cy + currentPose.foot.y;
        const shoulderX = cx + currentPose.shoulder.x;
        const shoulderY = cy + currentPose.shoulder.y;
        const headX = cx + currentPose.head.x;
        const headY = cy + currentPose.head.y;
        const handX = cx + currentPose.hand.x;
        const handY = cy + currentPose.hand.y;

        const drawLimb = (x1, y1, x2, y2, lineWidth, color) => {
            ctx.strokeStyle = color;
            ctx.lineWidth = lineWidth;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        };

        // Back (Left) Leg
        drawLimb(hipX - 10, hipY, kneeX - 15, kneeY - 10, 18, '#444');
        drawLimb(kneeX - 15, kneeY - 10, footX - 15, footY, 16, '#444');

        // Exo Back Struts
        if (exoActive) {
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#00f3ff';
            drawLimb(hipX - 15, hipY, kneeX - 20, kneeY - 10, 8, '#0088aa');
            drawLimb(kneeX - 20, kneeY - 10, footX - 20, footY, 8, '#0088aa');
            ctx.shadowBlur = 0;
        }

        // Torso & Spine Stress Indicator
        const strainColor = getCompressionColor(spinalCompression);
        drawLimb(hipX, hipY, shoulderX, shoulderY, 35, '#ddd');
        drawLimb(hipX, hipY, shoulderX, shoulderY, 8, strainColor);

        // Head
        ctx.fillStyle = '#eee';
        ctx.beginPath();
        ctx.arc(headX, headY, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#333';
        ctx.beginPath();
        ctx.arc(headX + 12, headY - 5, 3, 0, Math.PI * 2);
        ctx.fill();

        // Front (Right) Leg
        drawLimb(hipX, hipY, kneeX, kneeY, 20, '#ccc');
        drawLimb(kneeX, kneeY, footX, footY, 18, '#ccc');

        // Arm
        drawLimb(shoulderX, shoulderY, handX, handY, 16, '#ccc');

        // Exo Front Frame & Actuators
        if (exoActive) {
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#00f3ff';
            drawLimb(hipX - 18, hipY, shoulderX - 18, shoulderY - 8, 10, '#00f3ff');
            drawLimb(hipX - 5, hipY, kneeX - 5, kneeY, 10, '#00f3ff');
            drawLimb(kneeX - 5, kneeY, footX - 5, footY, 10, '#00f3ff');

            ctx.fillStyle = '#000';
            ctx.strokeStyle = '#00f3ff';
            ctx.lineWidth = 2;
            [
                { x: hipX - 5, y: hipY },
                { x: kneeX - 5, y: kneeY },
                { x: shoulderX - 18, y: shoulderY - 8 }
            ].forEach((p) => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });
            ctx.shadowBlur = 0;
        }
    }

    function interpolatePose(p1, p2, t) {
        const p = {};
        for (const key in p1) {
            p[key] = {
                x: p1[key].x + (p2[key].x - p1[key].x) * t,
                y: p1[key].y + (p2[key].y - p1[key].y) * t
            };
        }
        return p;
    }

    function easeInOutQuad(t) {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    }

    function drawBox(currentPose) {
        const cx = width / 2;
        const cy = height - 100;
        const boxSize = liftWeight === 50 ? 68 : 50;
        const targetDown = liftTechnique === 'STOOP' ? poseStoop : poseSquat;

        // Resting floor box position aligned with target grasp hands
        const floorBoxX = cx + targetDown.hand.x - 10;
        const floorBoxY = cy - boxSize;

        let boxX = floorBoxX;
        let boxY = floorBoxY;

        if (isCarryingLoad()) {
            const deltaX = currentPose.hand.x - targetDown.hand.x;
            const deltaY = currentPose.hand.y - targetDown.hand.y;
            boxX = floorBoxX + deltaX;
            boxY = floorBoxY + deltaY;
        }

        ctx.fillStyle = liftWeight === 50 ? '#ff4444' : '#e6a800';
        ctx.fillRect(boxX, boxY, boxSize, boxSize);

        // 3D sides
        ctx.fillStyle = liftWeight === 50 ? '#cc0000' : '#c99200';
        ctx.beginPath();
        ctx.moveTo(boxX, boxY + boxSize);
        ctx.lineTo(boxX + 10, boxY + boxSize - 10);
        ctx.lineTo(boxX + boxSize + 10, boxY + boxSize - 10);
        ctx.lineTo(boxX + boxSize, boxY + boxSize);
        ctx.fill();

        ctx.fillStyle = liftWeight === 50 ? '#ff6666' : '#ffcc00';
        ctx.beginPath();
        ctx.moveTo(boxX + boxSize, boxY);
        ctx.lineTo(boxX + boxSize + 10, boxY - 10);
        ctx.lineTo(boxX + boxSize + 10, boxY + boxSize - 10);
        ctx.lineTo(boxX + boxSize, boxY + boxSize);
        ctx.fill();

        // Centered Label
        ctx.fillStyle = '#000';
        ctx.font = 'bold 14px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${liftWeight}kg`, boxX + boxSize / 2, boxY + boxSize / 2);
    }

    function drawHUD(currentPose) {
        const dxTrunk = currentPose.shoulder.x - currentPose.hip.x;
        const dyTrunk = -(currentPose.shoulder.y - currentPose.hip.y);
        const trunkDeg = Math.round((Math.atan2(dxTrunk, Math.max(1e-3, dyTrunk)) * 180) / Math.PI);

        // Phase & Trunk Angle badge
        ctx.fillStyle = 'rgba(10, 14, 24, 0.72)';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(16, 16, 220, 56, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '600 11px Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(`PHASE: ${liftState} · ${liftTechnique}`, 28, 26);

        ctx.fillStyle = '#00f3ff';
        ctx.font = '700 14px Inter, sans-serif';
        ctx.fillText(`Trunk Flexion: ${Math.max(0, trunkDeg)}°`, 28, 45);

        if (spinalCompression > NIOSH_AL) {
            const grad = ctx.createRadialGradient(
                width / 2,
                height / 2,
                100,
                width / 2,
                height / 2,
                Math.max(width, height) * 0.65
            );
            grad.addColorStop(0, 'rgba(255, 68, 68, 0)');
            grad.addColorStop(1, 'rgba(255, 68, 68, 0.18)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);

            ctx.fillStyle = '#ff4444';
            ctx.font = 'bold 20px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const msg =
                spinalCompression > NIOSH_MPL
                    ? 'CRITICAL: EXCEEDS 6,400 N NIOSH MPL'
                    : 'HIGH SPINAL LOAD (> 3,400 N NIOSH AL)';
            ctx.fillText(msg, width / 2, 42);
        }
    }

    function animate(timestampMs) {
        if (lastFrameMs === null) lastFrameMs = timestampMs;
        const dtSec = Math.min(0.05, Math.max(0, (timestampMs - lastFrameMs) / 1000));
        lastFrameMs = timestampMs;

        ctx.clearRect(0, 0, width, height);

        updateAnimation(dtSec);
        const currentPose = getCurrentPose();
        calculateStrain(currentPose, dtSec);

        drawFloor();
        drawSkeleton(currentPose);
        drawBox(currentPose);
        drawHUD(currentPose);

        requestAnimationFrame(animate);
    }

    resize();
    requestAnimationFrame(animate);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { computeSpinalBiomechanics, NIOSH_AL, NIOSH_MPL };
}
