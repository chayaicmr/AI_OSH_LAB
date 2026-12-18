/**
 * 3D/2D Vector & Biomechanical Angle Utilities for MediaPipe Pose Landmarks.
 * Supports metric 3D `poseWorldLandmarks` (preferred) with aspect-ratio-corrected
 * `poseLandmarks` fallback.
 */

export const POSE_INDEX = {
  NOSE: 0,
  LEFT_EAR: 7,
  RIGHT_EAR: 8,
  LEFT_SHOULDER: 11,
  RIGHT_SHOULDER: 12,
  LEFT_ELBOW: 13,
  RIGHT_ELBOW: 14,
  LEFT_WRIST: 15,
  RIGHT_WRIST: 16,
  LEFT_PINKY: 17,
  RIGHT_PINKY: 18,
  LEFT_INDEX: 19,
  RIGHT_INDEX: 20,
  LEFT_THUMB: 21,
  RIGHT_THUMB: 22,
  LEFT_HIP: 23,
  RIGHT_HIP: 24,
  LEFT_KNEE: 25,
  RIGHT_KNEE: 26,
  LEFT_ANKLE: 27,
  RIGHT_ANKLE: 28,
};

const DEFAULT_VISIBILITY_THRESHOLD = 0.45;

export const sub = (a, b) => ({
  x: a.x - b.x,
  y: a.y - b.y,
  z: (a.z ?? 0) - (b.z ?? 0),
});

export const add = (a, b) => ({
  x: a.x + b.x,
  y: a.y + b.y,
  z: (a.z ?? 0) + (b.z ?? 0),
});

export const scale = (v, s) => ({
  x: v.x * s,
  y: v.y * s,
  z: (v.z ?? 0) * s,
});

export const midpoint = (a, b) => ({
  x: (a.x + b.x) / 2,
  y: (a.y + b.y) / 2,
  z: ((a.z ?? 0) + (b.z ?? 0)) / 2,
});

export const dot = (a, b) => a.x * b.x + a.y * b.y + (a.z ?? 0) * (b.z ?? 0);

export const cross = (a, b) => ({
  x: a.y * (b.z ?? 0) - (a.z ?? 0) * b.y,
  y: (a.z ?? 0) * b.x - a.x * (b.z ?? 0),
  z: a.x * b.y - a.y * b.x,
});

export const norm = (v) => Math.hypot(v.x, v.y, v.z ?? 0);

export const normalize = (v) => {
  const len = norm(v);
  if (len < 1e-6) return { x: 0, y: 0, z: 0 };
  return { x: v.x / len, y: v.y / len, z: (v.z ?? 0) / len };
};

export const projectPerp = (v, unitAxis) => {
  const d = dot(v, unitAxis);
  return sub(v, scale(unitAxis, d));
};

export const deg = (rad) => (rad * 180) / Math.PI;

/**
 * Angle (0..180 deg) between two vectors v1 and v2.
 */
export const vectorAngleDeg = (v1, v2) => {
  const n1 = norm(v1);
  const n2 = norm(v2);
  if (n1 < 1e-6 || n2 < 1e-6) return 0;
  const cosTheta = Math.max(-1, Math.min(1, dot(v1, v2) / (n1 * n2)));
  return deg(Math.acos(cosTheta));
};

/**
 * Calculates the 2D/3D interior angle at vertex p2 between segments p2->p1 and p2->p3.
 */
export const findAngle = (p1, p2, p3) => {
  if (!p1 || !p2 || !p3) return 0;
  return vectorAngleDeg(sub(p1, p2), sub(p3, p2));
};

export const calculateDistance = (p1, p2) => {
  if (!p1 || !p2) return 0;
  return norm(sub(p2, p1));
};

/**
 * Normalizes landmarks into an isometric 3D coordinate array.
 * Prefers metric 3D `worldLandmarks`; falls back to aspect-corrected 2D/3D `landmarks`.
 */
export const getIsometricLandmarks = (landmarks, worldLandmarks = null, aspectRatio = 16 / 9) => {
  const useWorld = Array.isArray(worldLandmarks) && worldLandmarks.length >= 33;
  const source = useWorld ? worldLandmarks : landmarks;
  if (!Array.isArray(source) || source.length < 33) return null;

  const points = source.map((lm, idx) => {
    const vis = landmarks?.[idx]?.visibility ?? lm.visibility ?? 1;
    if (useWorld) {
      return { x: lm.x, y: lm.y, z: lm.z ?? 0, visibility: vis };
    }
    return {
      x: lm.x * aspectRatio,
      y: lm.y,
      z: (lm.z ?? 0) * aspectRatio,
      visibility: vis,
    };
  });

  return { points, isWorld: useWorld };
};

export const isPointVisible = (points, index, threshold = DEFAULT_VISIBILITY_THRESHOLD) => {
  const pt = points?.[index];
  return Boolean(pt && (pt.visibility ?? 1) >= threshold);
};

const getVisibleMidpoint = (points, idxA, idxB, threshold = DEFAULT_VISIBILITY_THRESHOLD) => {
  const visA = isPointVisible(points, idxA, threshold);
  const visB = isPointVisible(points, idxB, threshold);
  if (visA && visB) return { point: midpoint(points[idxA], points[idxB]), visible: true, both: true };
  if (visA) return { point: points[idxA], visible: true, both: false };
  if (visB) return { point: points[idxB], visible: true, both: false };
  return { point: midpoint(points[idxA], points[idxB]), visible: false, both: false };
};

/**
 * Extracts all ergonomic joint angles & postural flags from MediaPipe Pose landmarks.
 */
export const extractErgonomicMetrics = (
  landmarks,
  side = 'right',
  { worldLandmarks = null, aspectRatio = 16 / 9, visibilityThreshold = DEFAULT_VISIBILITY_THRESHOLD } = {}
) => {
  const iso = getIsometricLandmarks(landmarks, worldLandmarks, aspectRatio);
  if (!iso) return null;

  const { points, isWorld } = iso;
  const up = { x: 0, y: -1, z: 0 };
  const down = { x: 0, y: 1, z: 0 };

  const shoulderInfo = getVisibleMidpoint(points, POSE_INDEX.LEFT_SHOULDER, POSE_INDEX.RIGHT_SHOULDER, visibilityThreshold);
  const hipInfo = getVisibleMidpoint(points, POSE_INDEX.LEFT_HIP, POSE_INDEX.RIGHT_HIP, visibilityThreshold);
  const earInfo = getVisibleMidpoint(points, POSE_INDEX.LEFT_EAR, POSE_INDEX.RIGHT_EAR, visibilityThreshold);

  const midShoulder = shoulderInfo.point;
  const midHip = hipInfo.point;
  const midEar = earInfo.visible
    ? earInfo.point
    : isPointVisible(points, POSE_INDEX.NOSE, visibilityThreshold)
      ? points[POSE_INDEX.NOSE]
      : earInfo.point;

  const shoulderWidth = Math.max(
    1e-3,
    norm(sub(points[POSE_INDEX.LEFT_SHOULDER], points[POSE_INDEX.RIGHT_SHOULDER]))
  );

  // Lateral right-to-left axes projected onto the horizontal (XZ) plane
  const shoulderR2LRaw = sub(points[POSE_INDEX.LEFT_SHOULDER], points[POSE_INDEX.RIGHT_SHOULDER]);
  const hipR2LRaw = sub(points[POSE_INDEX.LEFT_HIP], points[POSE_INDEX.RIGHT_HIP]);

  const shoulderR2LHoriz = normalize({ x: shoulderR2LRaw.x, y: 0, z: shoulderR2LRaw.z });
  const pelvisR2LHoriz = hipInfo.both
    ? normalize({ x: hipR2LRaw.x, y: 0, z: hipR2LRaw.z })
    : shoulderR2LHoriz;

  // Forward anatomical vector: (Right-to-Left) x Up
  let pelvisForward = normalize(cross(pelvisR2LHoriz, up));
  if (norm(pelvisForward) < 1e-4) {
    pelvisForward = { x: 0, y: 0, z: -1 };
  }

  // Safeguard against horizontally mirrored video feeds using Nose vs Mid-Ear
  let lateralSign = 1;
  if (isPointVisible(points, POSE_INDEX.NOSE, visibilityThreshold) && earInfo.visible) {
    const headForwardRaw = sub(points[POSE_INDEX.NOSE], midEar);
    const headForwardHoriz = normalize({ x: headForwardRaw.x, y: 0, z: headForwardRaw.z });
    if (norm(headForwardHoriz) > 0.1 && dot(pelvisForward, headForwardHoriz) < -0.5) {
      pelvisForward = scale(pelvisForward, -1);
      lateralSign = -1;
    }
  }

  // Trunk angles
  const trunkVec = sub(midShoulder, midHip);
  const trunkValid = shoulderInfo.visible && hipInfo.visible && norm(trunkVec) > 1e-3;
  const trunkUp = trunkValid ? normalize(trunkVec) : up;
  const trunkDown = scale(trunkUp, -1);
  let trunkRightToLeft = normalize(projectPerp(shoulderR2LRaw, trunkUp));
  if (norm(trunkRightToLeft) < 1e-4) {
    trunkRightToLeft = normalize(projectPerp(pelvisR2LHoriz, trunkUp));
  }
  // Derive trunkForward from cross(trunkRightToLeft, trunkUp) so 90 deg forward trunk flexion never collapses
  let trunkForward =
    norm(trunkRightToLeft) > 1e-4
      ? normalize(cross(scale(trunkRightToLeft, lateralSign), trunkUp))
      : normalize(projectPerp(pelvisForward, trunkUp));
  if (norm(trunkForward) < 1e-4) {
    trunkForward = pelvisForward;
  }

  const trunkFlexionDeg = trunkValid
    ? deg(Math.atan2(dot(trunkVec, pelvisForward), dot(trunkVec, up)))
    : 0;
  const trunkSagittalLen = Math.hypot(dot(trunkVec, pelvisForward), dot(trunkVec, up));
  const trunkSideBendDeg = trunkValid
    ? deg(Math.atan2(Math.abs(dot(trunkVec, pelvisR2LHoriz)), Math.max(1e-6, trunkSagittalLen)))
    : 0;
  const trunkTwistDeg =
    shoulderInfo.both && hipInfo.both
      ? vectorAngleDeg(shoulderR2LHoriz, pelvisR2LHoriz)
      : 0;

  // Neck angles relative to trunk axis (combine cervical column tilt with skull pitch/roll)
  const noseVisible = isPointVisible(points, POSE_INDEX.NOSE, visibilityThreshold);
  const usingNoseFallback = !earInfo.visible && noseVisible;
  const neckVec = sub(midEar, midShoulder);
  const neckValid = shoulderInfo.visible && (earInfo.visible || usingNoseFallback);
  const rawCervicalFlexDeg = neckValid
    ? deg(Math.atan2(dot(neckVec, trunkForward), Math.max(1e-6, dot(neckVec, trunkUp))))
    : 0;
  // Nose sits ~25 deg anterior to the ear line in neutral upright posture when ears are occluded
  const cervicalFlexDeg = usingNoseFallback ? rawCervicalFlexDeg - 25 : rawCervicalFlexDeg;

  // Skull pitch from midEar -> nose (captures chin-down/head-back nod where ears pivot in place)
  let headPitchDeg = 0;
  const hasHeadPitch = earInfo.visible && noseVisible;
  if (hasHeadPitch) {
    const headVec = sub(points[POSE_INDEX.NOSE], midEar);
    const headHoriz = Math.hypot(dot(headVec, trunkForward), dot(headVec, trunkRightToLeft));
    if (headHoriz > 1e-4) {
      // Tip of nose sits ~6 deg below tragus/ear line in neutral level gaze
      headPitchDeg = deg(Math.atan2(dot(headVec, trunkDown), headHoriz)) - 6;
    }
  }

  let neckFlexionDeg = cervicalFlexDeg;
  if (hasHeadPitch) {
    if (headPitchDeg > 0 && cervicalFlexDeg >= -5) {
      neckFlexionDeg = Math.max(cervicalFlexDeg, headPitchDeg);
    } else if (headPitchDeg < -8) {
      neckFlexionDeg = Math.min(cervicalFlexDeg, headPitchDeg);
    }
  }

  const neckSagittalLen = Math.hypot(dot(neckVec, trunkForward), dot(neckVec, trunkUp));
  const cervicalSideBendDeg =
    neckValid && shoulderInfo.both && earInfo.both
      ? deg(Math.atan2(Math.abs(dot(neckVec, trunkRightToLeft)), Math.max(1e-6, neckSagittalLen)))
      : 0;
  // Lateral head roll from left-ear to right-ear line relative to torso lateral/horizontal plane
  let earRollDeg = 0;
  if (earInfo.both) {
    const earLine = sub(points[POSE_INDEX.LEFT_EAR], points[POSE_INDEX.RIGHT_EAR]);
    const earPlaneLen = Math.hypot(dot(earLine, trunkRightToLeft), dot(earLine, trunkForward));
    earRollDeg = deg(Math.atan2(Math.abs(dot(earLine, trunkUp)), Math.max(1e-6, earPlaneLen)));
  }
  const neckSideBendDeg = Math.max(cervicalSideBendDeg, earRollDeg);

  const earR2LHoriz = earInfo.both
    ? normalize({
        x: points[POSE_INDEX.LEFT_EAR].x - points[POSE_INDEX.RIGHT_EAR].x,
        y: 0,
        z: points[POSE_INDEX.LEFT_EAR].z - points[POSE_INDEX.RIGHT_EAR].z,
      })
    : shoulderR2LHoriz;
  const neckTwistDeg =
    earInfo.both && shoulderInfo.both ? vectorAngleDeg(earR2LHoriz, shoulderR2LHoriz) : 0;

  // Side-specific Upper Arm, Lower Arm, Wrist, Legs
  const isRight = side === 'right';
  const idxShoulder = isRight ? POSE_INDEX.RIGHT_SHOULDER : POSE_INDEX.LEFT_SHOULDER;
  const idxOppShoulder = isRight ? POSE_INDEX.LEFT_SHOULDER : POSE_INDEX.RIGHT_SHOULDER;
  const idxElbow = isRight ? POSE_INDEX.RIGHT_ELBOW : POSE_INDEX.LEFT_ELBOW;
  const idxWrist = isRight ? POSE_INDEX.RIGHT_WRIST : POSE_INDEX.LEFT_WRIST;
  const idxPinky = isRight ? POSE_INDEX.RIGHT_PINKY : POSE_INDEX.LEFT_PINKY;
  const idxIndex = isRight ? POSE_INDEX.RIGHT_INDEX : POSE_INDEX.LEFT_INDEX;
  const idxHip = isRight ? POSE_INDEX.RIGHT_HIP : POSE_INDEX.LEFT_HIP;
  const idxKnee = isRight ? POSE_INDEX.RIGHT_KNEE : POSE_INDEX.LEFT_KNEE;
  const idxAnkle = isRight ? POSE_INDEX.RIGHT_ANKLE : POSE_INDEX.LEFT_ANKLE;

  const shoulder = points[idxShoulder];
  const oppShoulder = points[idxOppShoulder];
  const elbow = points[idxElbow];
  const wrist = points[idxWrist];
  const pinky = points[idxPinky];
  const index = points[idxIndex];
  const hip = points[idxHip];
  const knee = points[idxKnee];
  const ankle = points[idxAnkle];

  const upperArmVisible =
    isPointVisible(points, idxShoulder, visibilityThreshold) &&
    isPointVisible(points, idxElbow, visibilityThreshold);
  const lowerArmVisible =
    upperArmVisible && isPointVisible(points, idxWrist, visibilityThreshold);
  const wristVisible =
    lowerArmVisible &&
    isPointVisible(points, idxPinky, visibilityThreshold) &&
    isPointVisible(points, idxIndex, visibilityThreshold);

  const upperArmVec = sub(elbow, shoulder);
  // Signed sagittal upper arm angle: + forward flexion, - backward extension.
  // When raised above horizontal (dot(trunkDown) < 0), use total elevation from trunkDown
  // so overhead/abducted postures do not wrap across +-180 deg into negative extension.
  let upperArmFlexionDeg = 0;
  if (upperArmVisible) {
    const armDown = dot(upperArmVec, trunkDown);
    const armFwd = dot(upperArmVec, trunkForward);
    if (armDown < 0) {
      upperArmFlexionDeg = vectorAngleDeg(upperArmVec, trunkDown);
    } else {
      upperArmFlexionDeg = deg(Math.atan2(armFwd, armDown));
    }
  }

  // Outward direction from midline for selected arm
  const outwardDir = isRight ? scale(trunkRightToLeft, -1) : trunkRightToLeft;
  const upperArmAbductionDeg = upperArmVisible
    ? deg(
        Math.atan2(
          Math.max(0, dot(upperArmVec, outwardDir)),
          Math.max(1e-6, Math.hypot(dot(upperArmVec, trunkDown), dot(upperArmVec, trunkForward)))
        )
      )
    : 0;
  const upperArmAbducted = upperArmAbductionDeg > 20;

  // Shoulder raised: elevation relative to trunk axis OR compressed ear-to-shoulder distance
  const asymmetricRaiseDeg =
    shoulderInfo.both
      ? deg(Math.atan2(dot(sub(shoulder, oppShoulder), trunkUp), shoulderWidth))
      : 0;
  const earToShoulderRatio =
    shoulderInfo.visible && earInfo.visible ? norm(neckVec) / shoulderWidth : 0.7;
  const shoulderRaised =
    asymmetricRaiseDeg > 10 || (shoulderInfo.visible && earInfo.visible && earToShoulderRatio < 0.34);

  // Lower arm elbow flexion: 0 deg = straight arm, 90 deg = right angle
  const forearmVec = sub(wrist, elbow);
  const lowerArmFlexionDeg = lowerArmVisible ? vectorAngleDeg(upperArmVec, forearmVec) : 90;

  // Working across midline or out to side (RULA)
  const wristLateralRatio = lowerArmVisible
    ? dot(sub(wrist, midShoulder), outwardDir) / shoulderWidth
    : 0.5;
  const lowerArmAcrossOrOut = lowerArmVisible && (wristLateralRatio < -0.15 || wristLateralRatio > 1.25);

  // Wrist flexion/extension & radial/ulnar deviation using an orthonormal forearm-hand basis
  let wristFlexionDeg = 0;
  let wristDeviationDeg = 0;
  if (wristVisible && norm(forearmVec) > 1e-3) {
    const handCenter = midpoint(index, pinky);
    const handVec = sub(handCenter, wrist);
    if (norm(handVec) > 1e-3) {
      const forearmDir = normalize(forearmVec);
      const knucklePerp = projectPerp(sub(index, pinky), forearmDir);
      const knuckleAxis = normalize(knucklePerp);
      const palmNormal = normalize(cross(forearmDir, knuckleAxis));

      const forwardHand = Math.max(1e-6, dot(handVec, forearmDir));
      wristFlexionDeg = deg(Math.atan2(Math.abs(dot(handVec, palmNormal)), forwardHand));
      wristDeviationDeg =
        norm(knucklePerp) > 1e-4
          ? deg(Math.atan2(Math.abs(dot(handVec, knuckleAxis)), forwardHand))
          : 0;
    }
  }

  // Legs: knee flexion angle (0 deg = straight, 90 deg = seated/bent)
  const legSideVisible =
    isPointVisible(points, idxHip, visibilityThreshold) &&
    isPointVisible(points, idxKnee, visibilityThreshold) &&
    isPointVisible(points, idxAnkle, visibilityThreshold);

  const leftLegVisible =
    isPointVisible(points, POSE_INDEX.LEFT_HIP, visibilityThreshold) &&
    isPointVisible(points, POSE_INDEX.LEFT_KNEE, visibilityThreshold) &&
    isPointVisible(points, POSE_INDEX.LEFT_ANKLE, visibilityThreshold);
  const rightLegVisible =
    isPointVisible(points, POSE_INDEX.RIGHT_HIP, visibilityThreshold) &&
    isPointVisible(points, POSE_INDEX.RIGHT_KNEE, visibilityThreshold) &&
    isPointVisible(points, POSE_INDEX.RIGHT_ANKLE, visibilityThreshold);

  const leftKneeFlexDeg = leftLegVisible
    ? vectorAngleDeg(
        sub(points[POSE_INDEX.LEFT_KNEE], points[POSE_INDEX.LEFT_HIP]),
        sub(points[POSE_INDEX.LEFT_ANKLE], points[POSE_INDEX.LEFT_KNEE])
      )
    : 0;
  const rightKneeFlexDeg = rightLegVisible
    ? vectorAngleDeg(
        sub(points[POSE_INDEX.RIGHT_KNEE], points[POSE_INDEX.RIGHT_HIP]),
        sub(points[POSE_INDEX.RIGHT_ANKLE], points[POSE_INDEX.RIGHT_KNEE])
      )
    : 0;

  const kneeFlexionDeg = legSideVisible
    ? vectorAngleDeg(sub(knee, hip), sub(ankle, knee))
    : Math.max(leftKneeFlexDeg, rightKneeFlexDeg);

  // Unbalanced / unilateral stance detection when both legs are visible
  let legsUnbalanced = false;
  if (leftLegVisible && rightLegVisible) {
    const legLen = Math.max(
      1e-3,
      norm(sub(points[POSE_INDEX.LEFT_ANKLE], points[POSE_INDEX.LEFT_HIP]))
    );
    const ankleHeightDiff = Math.abs(
      points[POSE_INDEX.LEFT_ANKLE].y - points[POSE_INDEX.RIGHT_ANKLE].y
    );
    const bothSeatedLike = leftKneeFlexDeg > 55 && rightKneeFlexDeg > 55;
    if (!bothSeatedLike && ankleHeightDiff > 0.14 * legLen) {
      legsUnbalanced = true;
    }
  }

  return {
    isWorld,
    side,
    visibility: {
      trunk: trunkValid,
      neck: neckValid,
      upperArm: upperArmVisible,
      lowerArm: lowerArmVisible,
      wrist: wristVisible,
      legs: legSideVisible || (leftLegVisible && rightLegVisible),
    },
    angles: {
      trunkFlexionDeg,
      trunkSideBendDeg,
      trunkTwistDeg,
      neckFlexionDeg,
      neckSideBendDeg,
      neckTwistDeg,
      upperArmFlexionDeg,
      upperArmAbductionDeg,
      lowerArmFlexionDeg,
      wristFlexionDeg,
      wristDeviationDeg,
      kneeFlexionDeg,
      leftKneeFlexDeg,
      rightKneeFlexDeg,
    },
    flags: {
      shoulderRaised,
      upperArmAbducted,
      leaningForward: trunkFlexionDeg > 20,
      lowerArmAcrossOrOut,
      wristDeviated: wristDeviationDeg > 12,
      neckSideBended: neckSideBendDeg > 10,
      neckTwisted: neckTwistDeg > 15,
      trunkSideBended: trunkSideBendDeg > 10,
      trunkTwisted: trunkTwistDeg > 15,
      legsUnbalanced,
    },
  };
};
