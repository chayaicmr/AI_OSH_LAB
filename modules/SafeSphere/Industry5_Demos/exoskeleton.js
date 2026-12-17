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
    let elapsedSec = 0;
    let liftState = 'IDLE'; // IDLE, DOWN, GRASP, UP, HOLD, LOWER, STAND_UP
    let lastFrameMs = null;

    // Metrics
    let spinalCompression = 350;
    let lastReductionPct = 0;
    let lastExoAssistNm = 0;
    let fatigue = 0;

    // Rigid bone lengths (in base coordinate units)
    const BONES = {
        thigh: 72,
        shin: 64,
        upperArm: 58,
        forearm: 54
    };

    // Anchor poses (ankle planted at (10, -10) above floor y=0)
    const poseStand = {
        hip: { x: 0, y: -140 },
        ankle: { x: 10, y: -10 },
        shoulder: { x: 0, y: -214 },
        head: { x: 6, y: -246 },
        hand: { x: 20, y: -124 },
        spineBend: 0
    };

    const poseHold = {
        hip: { x: -2, y: -140 },
        ankle: { x: 10, y: -10 },
        shoulder: { x: 5, y: -213 },
        head: { x: 11, y: -245 },
        hand: { x: 42, y: -138 },
        spineBend: 0.08
    };

    const poseSquat = {
        hip: { x: -38, y: -84 },
        ankle: { x: 10, y: -10 },
        shoulder: { x: 10, y: -146 },
        head: { x: 20, y: -176 },
        hand: { x: 48, y: -32 },
        spineBend: 0.25
    };

    const poseStoop = {
        hip: { x: -20, y: -134 },
        ankle: { x: 10, y: -10 },
        shoulder: { x: 54, y: -142 },
        head: { x: 84, y: -144 },
        hand: { x: 56, y: -32 },
        spineBend: 1.0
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

    /**
     * 2-Bone Planar Inverse Kinematics solver for anatomical knee & elbow articulation.
     * @param {number} bendDir - +1 bends clockwise (elbow backward), -1 bends counter-clockwise (knee forward)
     */
    function solveTwoBoneIK(root, target, len1, len2, bendDir) {
        const dx = target.x - root.x;
        const dy = target.y - root.y;
        const rawDist = Math.hypot(dx, dy);
        const minD = Math.abs(len1 - len2) + 1;
        const maxD = len1 + len2 - 0.5;
        const dist = Math.max(minD, Math.min(maxD, rawDist));

        const baseAngle = Math.atan2(dy, dx);
        const cosAngle = Math.max(
            -1,
            Math.min(1, (len1 * len1 + dist * dist - len2 * len2) / (2 * len1 * dist))
        );
        const jointAngle = baseAngle + bendDir * Math.acos(cosAngle);

        return {
            x: root.x + len1 * Math.cos(jointAngle),
            y: root.y + len1 * Math.sin(jointAngle)
        };
    }

    function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function easeOutQuad(t) {
        return 1 - (1 - t) * (1 - t);
    }

    function interpolatePose(p1, p2, t) {
        const out = { spineBend: p1.spineBend + (p2.spineBend - p1.spineBend) * t };
        for (const key of ['hip', 'ankle', 'shoulder', 'head', 'hand']) {
            out[key] = {
                x: p1[key].x + (p2[key].x - p1[key].x) * t,
                y: p1[key].y + (p2[key].y - p1[key].y) * t
            };
        }
        return out;
    }

    function getCurrentPose() {
        const targetDown = liftTechnique === 'STOOP' ? poseStoop : poseSquat;
        const t = Math.max(0, Math.min(1, animationTime));

        if (liftState === 'IDLE') {
            // Subtle breathing idle motion
            const breath = Math.sin(elapsedSec * 2.2) * 1.6;
            return {
                ...poseStand,
                shoulder: { x: poseStand.shoulder.x, y: poseStand.shoulder.y + breath },
                head: { x: poseStand.head.x, y: poseStand.head.y + breath * 0.8 },
                hand: { x: poseStand.hand.x, y: poseStand.hand.y + breath * 0.5 }
            };
        }

        if (liftState === 'DOWN') {
            return interpolatePose(poseStand, targetDown, easeInOutCubic(t));
        }
        if (liftState === 'GRASP') {
            // Brief downward brace/settle as hands grip the load
            const settle = Math.sin(t * Math.PI) * (liftWeight === 50 ? 4 : 2);
            return {
                ...targetDown,
                hip: { x: targetDown.hip.x, y: targetDown.hip.y + settle },
                shoulder: { x: targetDown.shoulder.x, y: targetDown.shoulder.y + settle },
                head: { x: targetDown.head.x, y: targetDown.head.y + settle }
            };
        }
        if (liftState === 'UP') {
            const p = interpolatePose(targetDown, poseHold, easeInOutCubic(t));
            // Lift arc keeps box closer to the body as it rises
            const arcPull = Math.sin(t * Math.PI) * -6;
            p.hand = { x: p.hand.x + arcPull, y: p.hand.y };
            return p;
        }
        if (liftState === 'HOLD') {
            const sway = Math.sin(elapsedSec * 3.0) * (liftWeight === 50 ? 1.5 : 0.7);
            return {
                ...poseHold,
                shoulder: { x: poseHold.shoulder.x + sway, y: poseHold.shoulder.y },
                head: { x: poseHold.head.x + sway, y: poseHold.head.y },
                hand: { x: poseHold.hand.x + sway * 0.6, y: poseHold.hand.y }
            };
        }
        if (liftState === 'LOWER') {
            return interpolatePose(poseHold, targetDown, easeInOutCubic(t));
        }
        if (liftState === 'STAND_UP') {
            return interpolatePose(targetDown, poseStand, easeOutQuad(t));
        }
        return poseStand;
    }

    function isCarryingLoad() {
        return (
            liftState === 'GRASP' ||
            liftState === 'UP' ||
            liftState === 'HOLD' ||
            liftState === 'LOWER'
        );
    }

    function updateAnimation(dtSec) {
        elapsedSec += dtSec;
        const heavyFactor = liftWeight === 50 ? 1.32 : 1.0;

        if (lifting) {
            if (liftState === 'DOWN') {
                animationTime += dtSec / (0.85 * heavyFactor);
                if (animationTime >= 1) {
                    animationTime = 0;
                    liftState = 'GRASP';
                }
            } else if (liftState === 'GRASP') {
                animationTime += dtSec / (0.4 * heavyFactor);
                if (animationTime >= 1) {
                    animationTime = 0;
                    liftState = 'UP';
                }
            } else if (liftState === 'UP') {
                animationTime += dtSec / (1.0 * heavyFactor);
                if (animationTime >= 1) {
                    animationTime = 0;
                    liftState = 'HOLD';
                }
            } else if (liftState === 'HOLD') {
                animationTime += dtSec / 1.15;
                if (animationTime >= 1) {
                    animationTime = 0;
                    liftState = 'LOWER';
                }
            } else if (liftState === 'LOWER') {
                animationTime += dtSec / (0.85 * heavyFactor);
                if (animationTime >= 1) {
                    animationTime = 0;
                    liftState = 'STAND_UP';
                }
            } else if (liftState === 'STAND_UP') {
                animationTime += dtSec / 0.7;
                if (animationTime >= 1) {
                    animationTime = 0;
                    liftState = 'IDLE';
                    lifting = false;
                    toggleControls(false);
                }
            }
        }

        if (!lifting && fatigue > 0) {
            fatigue = Math.max(0, fatigue - 6 * dtSec);
        }
    }

    function calculateStrain(currentPose, dtSec) {
        const dxTrunk = currentPose.shoulder.x - currentPose.hip.x;
        const dyTrunk = -(currentPose.shoulder.y - currentPose.hip.y);
        const trunkAngleRad = Math.max(0, Math.atan2(dxTrunk, Math.max(1e-3, dyTrunk)));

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
        lastExoAssistNm = bio.exoAssistNm;

        if (lifting && liftState !== 'STAND_UP') {
            const loadScale = liftWeight / 25;
            const techniqueScale = liftTechnique === 'STOOP' ? 1.45 : 1.0;
            const exoScale = exoActive ? 0.55 : 1.0;
            const phaseScale = carryingLoad ? 1.0 : 0.35;
            const fatRatePerSec = 8.5 * loadScale * techniqueScale * exoScale * phaseScale;
            fatigue = Math.min(100, fatigue + fatRatePerSec * dtSec);
        }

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

        return { trunkAngleRad, horizontalLoadArmM, carryingLoad };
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

    function getSceneTransform() {
        const floorY = height - 74;
        const scale = Math.max(0.72, Math.min(1.38, Math.min(width / 460, (floorY - 48) / 275)));
        const cx = width * 0.45;
        return { cx, cy: floorY, scale };
    }

    function drawFloor(scene) {
        const { cy } = scene;
        const gradient = ctx.createLinearGradient(0, cy, 0, height);
        gradient.addColorStop(0, '#22263c');
        gradient.addColorStop(1, '#101322');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, cy, width, height - cy);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = -width; i < width * 2; i += 48) {
            ctx.moveTo(i, cy);
            ctx.lineTo(i - (width / 2 - i) * 0.45, height);
        }
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, cy);
        ctx.lineTo(width, cy);
        ctx.strokeStyle = '#00f3ff';
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    function drawLimb(x1, y1, x2, y2, lineWidth, color) {
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
    }

    function drawBoot(ankle, scale, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(ankle.x - 8 * scale, ankle.y);
        ctx.lineTo(ankle.x + 22 * scale, ankle.y + 4 * scale);
        ctx.lineTo(ankle.x + 24 * scale, ankle.y + 10 * scale);
        ctx.lineTo(ankle.x - 10 * scale, ankle.y + 10 * scale);
        ctx.closePath();
        ctx.fill();
    }

    function drawSceneObjectsAndWorker(currentPose, bioMetrics, scene) {
        const { cx, cy, scale } = scene;
        const toScreen = (pt) => ({
            x: cx + pt.x * scale,
            y: cy + pt.y * scale
        });

        // Solve IK joints in base coordinates, then transform to screen
        const kneeBase = solveTwoBoneIK(
            currentPose.hip,
            currentPose.ankle,
            BONES.thigh,
            BONES.shin,
            -1
        );
        const elbowBase = solveTwoBoneIK(
            currentPose.shoulder,
            currentPose.hand,
            BONES.upperArm,
            BONES.forearm,
            +1
        );

        const hip = toScreen(currentPose.hip);
        const knee = toScreen(kneeBase);
        const ankle = toScreen(currentPose.ankle);
        const shoulder = toScreen(currentPose.shoulder);
        const elbow = toScreen(elbowBase);
        const hand = toScreen(currentPose.hand);
        const head = toScreen(currentPose.head);

        // Spine Bezier control point (curves posteriorly during stoop flexion)
        const midSpineBase = {
            x: (currentPose.hip.x + currentPose.shoulder.x) / 2 - currentPose.spineBend * 14,
            y: (currentPose.hip.y + currentPose.shoulder.y) / 2 - currentPose.spineBend * 10
        };
        const spineCtrl = toScreen(midSpineBase);

        // Contact floor shadow for worker
        ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
        ctx.beginPath();
        ctx.ellipse(ankle.x + 4 * scale, cy + 2, 34 * scale, 6 * scale, 0, 0, Math.PI * 2);
        ctx.fill();

        // Box geometry & screen coords
        const boxSize = (liftWeight === 50 ? 64 : 48) * scale;
        const targetDown = liftTechnique === 'STOOP' ? poseStoop : poseSquat;
        const floorBoxX = cx + (targetDown.hand.x - 10) * scale;
        const floorBoxY = cy - boxSize;

        let boxX = floorBoxX;
        let boxY = floorBoxY;
        if (bioMetrics.carryingLoad) {
            boxX = floorBoxX + (currentPose.hand.x - targetDown.hand.x) * scale;
            boxY = floorBoxY + (currentPose.hand.y - targetDown.hand.y) * scale;
        }

        // Box shadow on floor (shrinks & softens as box rises)
        const boxElevation = Math.max(0, floorBoxY - boxY);
        const shadowScale = Math.max(0.45, 1 - boxElevation / (180 * scale));
        ctx.fillStyle = `rgba(0, 0, 0, ${0.42 * shadowScale})`;
        ctx.beginPath();
        ctx.ellipse(
            boxX + boxSize / 2 + 4 * scale,
            cy + 2,
            (boxSize * 0.65) * shadowScale,
            5 * scale * shadowScale,
            0,
            0,
            Math.PI * 2
        );
        ctx.fill();

        // 1. Far (Left) Leg + Boot + Far Arm
        const backOffset = -10 * scale;
        drawLimb(hip.x + backOffset * 0.6, hip.y, knee.x + backOffset, knee.y - 4 * scale, 16 * scale, '#3b4254');
        drawLimb(knee.x + backOffset, knee.y - 4 * scale, ankle.x + backOffset, ankle.y, 14 * scale, '#3b4254');
        drawBoot({ x: ankle.x + backOffset, y: ankle.y }, scale, '#242936');

        drawLimb(shoulder.x + backOffset * 0.4, shoulder.y, elbow.x + backOffset * 0.5, elbow.y - 3 * scale, 13 * scale, '#555e70');
        drawLimb(elbow.x + backOffset * 0.5, elbow.y - 3 * scale, hand.x + backOffset * 0.3, hand.y, 11 * scale, '#555e70');

        // 2. Exoskeleton Far Strut
        if (exoActive) {
            ctx.save();
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#00f3ff';
            drawLimb(hip.x + backOffset * 0.8, hip.y, knee.x + backOffset * 1.2, knee.y - 4 * scale, 6 * scale, '#0088aa');
            drawLimb(knee.x + backOffset * 1.2, knee.y - 4 * scale, ankle.x + backOffset * 1.2, ankle.y, 5 * scale, '#0088aa');
            ctx.restore();
        }

        // 3. Torso Jacket + Curved Spine Strain Overlay
        const strainColor = getCompressionColor(spinalCompression);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 30 * scale;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(hip.x, hip.y);
        ctx.quadraticCurveTo(spineCtrl.x, spineCtrl.y, shoulder.x, shoulder.y);
        ctx.stroke();

        // High-visibility safety vest accent
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.35)';
        ctx.lineWidth = 22 * scale;
        ctx.beginPath();
        ctx.moveTo(hip.x, hip.y);
        ctx.quadraticCurveTo(spineCtrl.x, spineCtrl.y, shoulder.x, shoulder.y);
        ctx.stroke();

        // Spinal column & 5 segmented vertebrae dots along Bezier
        ctx.strokeStyle = strainColor;
        ctx.lineWidth = 7 * scale;
        ctx.beginPath();
        ctx.moveTo(hip.x, hip.y);
        ctx.quadraticCurveTo(spineCtrl.x, spineCtrl.y, shoulder.x, shoulder.y);
        ctx.stroke();

        for (let i = 0; i <= 4; i++) {
            const u = i / 4;
            const vx = (1 - u) * (1 - u) * hip.x + 2 * (1 - u) * u * spineCtrl.x + u * u * shoulder.x;
            const vy = (1 - u) * (1 - u) * hip.y + 2 * (1 - u) * u * spineCtrl.y + u * u * shoulder.y;
            ctx.fillStyle = i === 0 ? '#ffffff' : strainColor;
            ctx.beginPath();
            ctx.arc(vx, vy, (i === 0 ? 4.5 : 3) * scale, 0, Math.PI * 2);
            ctx.fill();
        }

        // L5/S1 Disc Stress Halo when above NIOSH AL
        if (spinalCompression > NIOSH_AL) {
            const pulse = 0.5 + 0.5 * Math.sin(elapsedSec * 9);
            ctx.fillStyle = `rgba(255, 68, 68, ${0.22 + 0.25 * pulse})`;
            ctx.beginPath();
            ctx.arc(hip.x, hip.y, (16 + 6 * pulse) * scale, 0, Math.PI * 2);
            ctx.fill();
        }

        // 4. Neck, Head & Safety Hard Hat
        drawLimb(shoulder.x, shoulder.y, head.x, head.y + 8 * scale, 12 * scale, '#cbd5e1');
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath();
        ctx.arc(head.x, head.y, 18 * scale, 0, Math.PI * 2);
        ctx.fill();

        // Eye / orientation dot
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.arc(head.x + 10 * scale, head.y - 2 * scale, 2.5 * scale, 0, Math.PI * 2);
        ctx.fill();

        // Safety Helmet
        const headAngle = Math.atan2(head.y - shoulder.y, head.x - shoulder.x) + Math.PI / 2;
        ctx.save();
        ctx.translate(head.x, head.y);
        ctx.rotate(headAngle * 0.45);
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(0, -3 * scale, 20 * scale, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(-20 * scale, -4 * scale, 45 * scale, 5 * scale); // Brim
        ctx.restore();

        // 5. Near (Right) Leg & Boot
        drawLimb(hip.x, hip.y, knee.x, knee.y, 18 * scale, '#94a3b8');
        drawLimb(knee.x, knee.y, ankle.x, ankle.y, 15 * scale, '#94a3b8');
        drawBoot(ankle, scale, '#334155');

        // 6. Box (drawn behind near arm so worker visibly holds it)
        drawBoxShape(boxX, boxY, boxSize, scale);

        // 7. Near (Right) 2-Segment Arm + Glove
        drawLimb(shoulder.x, shoulder.y, elbow.x, elbow.y, 14 * scale, '#cbd5e1');
        drawLimb(elbow.x, elbow.y, hand.x, hand.y, 12 * scale, '#cbd5e1');
        ctx.fillStyle = '#00f3ff';
        ctx.beginPath();
        ctx.arc(hand.x, hand.y, 7 * scale, 0, Math.PI * 2);
        ctx.fill();

        // 8. Near-side Exoskeleton Frame, Dorsal Spring & Hip Actuator
        if (exoActive) {
            ctx.save();
            ctx.shadowBlur = 14;
            ctx.shadowColor = '#00f3ff';

            // Dorsal back frame curving outside the spine
            const exoBackCtrl = { x: spineCtrl.x - 16 * scale, y: spineCtrl.y - 6 * scale };
            ctx.strokeStyle = '#00f3ff';
            ctx.lineWidth = 8 * scale;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(hip.x - 12 * scale, hip.y);
            ctx.quadraticCurveTo(exoBackCtrl.x, exoBackCtrl.y, shoulder.x - 14 * scale, shoulder.y - 4 * scale);
            ctx.stroke();

            // Chest harness & thigh cuff struts
            drawLimb(shoulder.x - 14 * scale, shoulder.y - 4 * scale, shoulder.x + 8 * scale, shoulder.y + 8 * scale, 5 * scale, '#38bdf8');
            drawLimb(hip.x - 6 * scale, hip.y, knee.x - 4 * scale, knee.y, 8 * scale, '#00f3ff');
            drawLimb(knee.x - 4 * scale, knee.y, ankle.x - 4 * scale, ankle.y, 7 * scale, '#00f3ff');

            // Motorized / Spring Joint Nodes
            [
                { pt: { x: hip.x - 8 * scale, y: hip.y }, r: 10 * scale },
                { pt: { x: knee.x - 4 * scale, y: knee.y }, r: 7 * scale },
                { pt: { x: shoulder.x - 14 * scale, y: shoulder.y - 4 * scale }, r: 7 * scale }
            ].forEach(({ pt, r }) => {
                ctx.fillStyle = '#06121f';
                ctx.strokeStyle = '#00f3ff';
                ctx.lineWidth = 2.5 * scale;
                ctx.beginPath();
                ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });

            // Live Assistive Extension Torque Arc at Hip Actuator
            if (lastExoAssistNm > 4) {
                const arcRadius = 22 * scale;
                const spin = (elapsedSec * 3) % (Math.PI * 2);
                ctx.strokeStyle = '#4ade80';
                ctx.lineWidth = 3 * scale;
                ctx.beginPath();
                ctx.arc(hip.x - 8 * scale, hip.y, arcRadius, -Math.PI * 0.85 + spin * 0.05, -Math.PI * 0.25 + spin * 0.05);
                ctx.stroke();

                ctx.shadowBlur = 0;
                ctx.fillStyle = '#4ade80';
                ctx.font = `700 ${Math.round(11 * scale)}px Inter, sans-serif`;
                ctx.textAlign = 'right';
                ctx.fillText(`+${Math.round(lastExoAssistNm)} N·m Assist`, hip.x - 24 * scale, hip.y - 22 * scale);
            }
            ctx.restore();
        }

        // 9. Moment Arm Lever Indicator (L5/S1 hip to Load horizontal line during carry)
        if (bioMetrics.carryingLoad) {
            const boxCenterX = boxX + boxSize / 2;
            const refY = hip.y;
            ctx.save();
            ctx.setLineDash([5, 4]);
            ctx.strokeStyle = 'rgba(250, 204, 21, 0.7)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(hip.x, refY);
            ctx.lineTo(boxCenterX, refY);
            ctx.lineTo(boxCenterX, boxY + boxSize / 2);
            ctx.stroke();
            ctx.setLineDash([]);

            ctx.fillStyle = '#facc15';
            ctx.font = `600 ${Math.round(11 * scale)}px Inter, sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText(
                `H = ${Math.round(bioMetrics.horizontalLoadArmM * 100)} cm`,
                (hip.x + boxCenterX) / 2,
                refY - 10 * scale
            );
            ctx.restore();
        }
    }

    function drawBoxShape(boxX, boxY, boxSize, scale) {
        ctx.fillStyle = liftWeight === 50 ? '#ef4444' : '#eab308';
        ctx.fillRect(boxX, boxY, boxSize, boxSize);

        // Side depth panels
        const d = 10 * scale;
        ctx.fillStyle = liftWeight === 50 ? '#b91c1c' : '#a16207';
        ctx.beginPath();
        ctx.moveTo(boxX, boxY + boxSize);
        ctx.lineTo(boxX + d, boxY + boxSize - d);
        ctx.lineTo(boxX + boxSize + d, boxY + boxSize - d);
        ctx.lineTo(boxX + boxSize, boxY + boxSize);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = liftWeight === 50 ? '#f87171' : '#fde047';
        ctx.beginPath();
        ctx.moveTo(boxX + boxSize, boxY);
        ctx.lineTo(boxX + boxSize + d, boxY - d);
        ctx.lineTo(boxX + boxSize + d, boxY + boxSize - d);
        ctx.lineTo(boxX + boxSize, boxY + boxSize);
        ctx.closePath();
        ctx.fill();

        // Top rim highlight
        ctx.fillStyle = liftWeight === 50 ? '#fca5a5' : '#fef08a';
        ctx.beginPath();
        ctx.moveTo(boxX, boxY);
        ctx.lineTo(boxX + d, boxY - d);
        ctx.lineTo(boxX + boxSize + d, boxY - d);
        ctx.lineTo(boxX + boxSize, boxY);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#09090b';
        ctx.font = `bold ${Math.round(14 * scale)}px Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${liftWeight}kg`, boxX + boxSize / 2, boxY + boxSize / 2);
    }

    function drawHUD(bioMetrics) {
        const trunkDeg = Math.round((bioMetrics.trunkAngleRad * 180) / Math.PI);

        ctx.fillStyle = 'rgba(10, 14, 24, 0.76)';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(16, 16, 236, 60, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '600 11px Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(`PHASE: ${liftState} · ${liftTechnique}`, 28, 26);

        ctx.fillStyle = '#00f3ff';
        ctx.font = '700 14px Inter, sans-serif';
        ctx.fillText(`Trunk: ${trunkDeg}°  |  L5/S1: ${Math.round(spinalCompression)} N`, 28, 46);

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

            const msg =
                spinalCompression > NIOSH_MPL
                    ? 'CRITICAL: EXCEEDS 6,400 N MPL'
                    : 'HIGH SPINAL LOAD (> 3,400 N AL)';

            ctx.font = 'bold 14px Inter, sans-serif';
            const badgeW = Math.min(width - 32, ctx.measureText(msg).width + 28);
            const badgeX = width >= 560 ? width - badgeW - 16 : 16;
            const badgeY = width >= 560 ? 16 : 84;

            ctx.fillStyle = 'rgba(127, 29, 29, 0.85)';
            ctx.strokeStyle = 'rgba(248, 113, 113, 0.8)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.roundRect(badgeX, badgeY, badgeW, 38, 10);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#fecaca';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(msg, badgeX + badgeW / 2, badgeY + 19);
        }
    }

    function animate(timestampMs) {
        if (lastFrameMs === null) lastFrameMs = timestampMs;
        const dtSec = Math.min(0.05, Math.max(0, (timestampMs - lastFrameMs) / 1000));
        lastFrameMs = timestampMs;

        ctx.clearRect(0, 0, width, height);

        updateAnimation(dtSec);
        const currentPose = getCurrentPose();
        const bioMetrics = calculateStrain(currentPose, dtSec);
        const scene = getSceneTransform();

        drawFloor(scene);
        drawSceneObjectsAndWorker(currentPose, bioMetrics, scene);
        drawHUD(bioMetrics);

        requestAnimationFrame(animate);
    }

    resize();
    requestAnimationFrame(animate);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { computeSpinalBiomechanics, NIOSH_AL, NIOSH_MPL };
}
