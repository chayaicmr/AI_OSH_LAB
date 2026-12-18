import { extractErgonomicMetrics } from './geometry.js';

/**
 * Exact RULA Implementation (McAtamney & Corlett, 1993)
 * Reference: Applied Ergonomics, 24(2), 91-99 & OHCOW RULA Worksheet
 */

// Table A1: Upper Arm (1-6) x [Lower Arm (1-3) x Wrist (1-4) x Wrist Twist (1-2)]
// Column index: (lowerArm - 1) * 8 + (wrist - 1) * 2 + (wristTwist - 1)
export const RULA_TABLE_A = [
  [1, 2, 2, 2, 2, 3, 3, 3, 2, 2, 2, 2, 3, 3, 3, 3, 2, 3, 3, 3, 3, 3, 4, 4], // Upper Arm 1
  [2, 3, 3, 3, 3, 4, 4, 4, 3, 3, 3, 3, 3, 4, 4, 4, 3, 4, 4, 4, 4, 4, 5, 5], // Upper Arm 2
  [3, 3, 4, 4, 4, 4, 5, 5, 3, 4, 4, 4, 4, 4, 5, 5, 4, 4, 4, 4, 4, 5, 5, 5], // Upper Arm 3
  [4, 4, 4, 4, 4, 5, 5, 5, 4, 4, 4, 4, 4, 5, 5, 5, 4, 4, 5, 5, 5, 5, 6, 6], // Upper Arm 4
  [5, 5, 5, 5, 5, 6, 6, 6, 5, 6, 6, 6, 6, 7, 7, 7, 6, 6, 7, 7, 7, 7, 7, 7], // Upper Arm 5
  [7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9], // Upper Arm 6
];

// Table B1: Neck (1-6) x [Trunk (1-6) x Legs (1-2)]
// Column index: (trunk - 1) * 2 + (legs - 1)
export const RULA_TABLE_B = [
  [1, 3, 2, 3, 3, 4, 5, 5, 6, 6, 7, 7], // Neck 1
  [2, 3, 2, 3, 4, 5, 5, 5, 6, 7, 7, 7], // Neck 2
  [3, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 7], // Neck 3
  [5, 5, 5, 6, 6, 7, 7, 7, 7, 7, 8, 8], // Neck 4
  [7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8], // Neck 5
  [8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9], // Neck 6
];

// Table C: Wrist & Arm Score A3 (1-8+) x Neck, Trunk & Leg Score B3 (1-7+)
export const RULA_TABLE_C = [
  [1, 2, 3, 3, 4, 5, 5], // A3 = 1
  [2, 2, 3, 4, 4, 5, 5], // A3 = 2
  [3, 3, 3, 4, 4, 5, 6], // A3 = 3
  [3, 3, 3, 4, 5, 6, 6], // A3 = 4
  [4, 4, 4, 5, 6, 7, 7], // A3 = 5
  [4, 4, 5, 6, 6, 7, 7], // A3 = 6
  [5, 5, 6, 6, 7, 7, 7], // A3 = 7
  [5, 5, 6, 7, 7, 7, 7], // A3 = 8+
];

const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

export const getRULAActionDecision = (finalScore) => {
  if (finalScore <= 2) {
    return {
      level: 'Acceptable',
      color: '#4ade80',
      actionLevel: 1,
      actionLabel: 'Action Level 1 (Score 1-2)',
      recommendation:
        'Posture is acceptable if it is not maintained or repeated for long periods.',
    };
  }
  if (finalScore <= 4) {
    return {
      level: 'Investigate Further',
      color: '#facc15',
      actionLevel: 2,
      actionLabel: 'Action Level 2 (Score 3-4)',
      recommendation: 'Further investigation is needed and changes may be required.',
    };
  }
  if (finalScore <= 6) {
    return {
      level: 'Investigate Soon',
      color: '#fb923c',
      actionLevel: 3,
      actionLabel: 'Action Level 3 (Score 5-6)',
      recommendation: 'Investigation and changes are required soon.',
    };
  }
  return {
    level: 'Investigate Immediately',
    color: '#f87171',
    actionLevel: 4,
    actionLabel: 'Action Level 4 (Score 7+)',
    recommendation: 'Investigation and changes are required immediately.',
  };
};

/**
 * Pure RULA table & decision computation from discrete step inputs or angles.
 */
export const evaluateRULATables = ({
  upperArm,
  lowerArm,
  wrist,
  wristTwist,
  muscleUseA = 0,
  forceA = 0,
  neck,
  trunk,
  legs,
  muscleUseB = 0,
  forceB = 0,
}) => {
  const ua = clamp(upperArm, 1, 6);
  const la = clamp(lowerArm, 1, 3);
  const w = clamp(wrist, 1, 4);
  const wt = clamp(wristTwist, 1, 2);

  const colA = (la - 1) * 8 + (w - 1) * 2 + (wt - 1);
  const postureScoreA = RULA_TABLE_A[ua - 1][colA];
  const wristArmScore = postureScoreA + muscleUseA + forceA; // A3

  const n = clamp(neck, 1, 6);
  const t = clamp(trunk, 1, 6);
  const l = clamp(legs, 1, 2);

  const colB = (t - 1) * 2 + (l - 1);
  const postureScoreB = RULA_TABLE_B[n - 1][colB];
  const neckTrunkLegScore = postureScoreB + muscleUseB + forceB; // B3

  const rowC = clamp(wristArmScore, 1, 8) - 1;
  const colC = clamp(neckTrunkLegScore, 1, 7) - 1;
  const finalScore = RULA_TABLE_C[rowC][colC];

  return {
    score: finalScore,
    ...getRULAActionDecision(finalScore),
    details: {
      upperArm: ua,
      lowerArm: la,
      wrist: w,
      wristTwist: wt,
      postureScoreA,
      muscleUseA,
      forceA,
      wristArmScore,
      neck: n,
      trunk: t,
      legs: l,
      postureScoreB,
      muscleUseB,
      forceB,
      neckTrunkLegScore,
    },
  };
};

const calculateSingleSideRULA = (landmarks, side, options = {}) => {
  const metrics = extractErgonomicMetrics(landmarks, side, options);
  if (!metrics) {
    return { score: 0, level: 'No Data', color: 'gray', actionLevel: 0, recommendation: '' };
  }

  const { angles, flags, visibility, isWorld } = metrics;
  const {
    wristTwist = 1,
    armSupported = false,
    trunkSupported = false,
    legsSupported = null,
    muscleUseA = 0,
    forceA = 0,
    muscleUseB = 0,
    forceB = 0,
  } = options;

  // Step 1: Upper Arm (-20..20: 1; >20 ext or 20..45 flex: 2; 45..90 flex: 3; >90 flex: 4)
  const uaDeg = angles.upperArmFlexionDeg;
  let upperArmBase = 1;
  if (uaDeg < -20) upperArmBase = 2;
  else if (uaDeg <= 20) upperArmBase = 1;
  else if (uaDeg <= 45) upperArmBase = 2;
  else if (uaDeg <= 90) upperArmBase = 3;
  else upperArmBase = 4;

  const uaRaisedAdj = flags.shoulderRaised ? 1 : 0;
  const uaAbductedAdj = flags.upperArmAbducted ? 1 : 0;
  // Single dashed box: Arm supported OR leaning forward (-1 once)
  const uaSupportAdj = armSupported || flags.leaningForward ? -1 : 0;
  const upperArm = clamp(upperArmBase + uaRaisedAdj + uaAbductedAdj + uaSupportAdj, 1, 6);

  // Step 2: Lower Arm (60..100 deg flexion: 1; <60 or >100 deg: 2)
  const laDeg = angles.lowerArmFlexionDeg;
  const lowerArmBase = laDeg >= 60 && laDeg <= 100 ? 1 : 2;
  const laMidlineAdj = flags.lowerArmAcrossOrOut ? 1 : 0;
  const lowerArm = clamp(lowerArmBase + laMidlineAdj, 1, 3);

  // Step 3: Wrist (0 deg neutral [<=7 deg tolerance]: 1; 0..15 deg: 2; >15 deg: 3)
  const wDeg = angles.wristFlexionDeg;
  let wristBase = 1;
  if (visibility.wrist) {
    if (wDeg <= 7) wristBase = 1;
    else if (wDeg <= 15) wristBase = 2;
    else wristBase = 3;
  }
  const wristDevAdj = visibility.wrist && flags.wristDeviated ? 1 : 0;
  const wrist = clamp(wristBase + wristDevAdj, 1, 4);

  // Step 4: Wrist Twist (1 mid-range, 2 near end of range)
  const twist = clamp(wristTwist, 1, 2);

  // Step 9: Neck (0..10 flex: 1; 10..20 flex: 2; >20 flex: 3; extension <-5: 4)
  const neckDeg = angles.neckFlexionDeg;
  let neckBase = 1;
  if (neckDeg < -5) neckBase = 4;
  else if (neckDeg <= 10) neckBase = 1;
  else if (neckDeg <= 20) neckBase = 2;
  else neckBase = 3;

  const neckSideAdj = flags.neckSideBended ? 1 : 0;
  const neckTwistAdj = flags.neckTwisted ? 1 : 0;
  const neck = clamp(neckBase + neckSideAdj + neckTwistAdj, 1, 6);

  // Step 10: Trunk (0 deg / supported seated: 1; 0..20: 2; 20..60: 3; >60: 4)
  const trunkDeg = angles.trunkFlexionDeg;
  let trunkBase = 1;
  if (trunkSupported && Math.abs(trunkDeg) <= 10) trunkBase = 1;
  else if (Math.abs(trunkDeg) <= 5) trunkBase = 1;
  else if (Math.abs(trunkDeg) <= 20) trunkBase = 2;
  else if (Math.abs(trunkDeg) <= 60) trunkBase = 3;
  else trunkBase = 4;

  const trunkSideAdj = flags.trunkSideBended ? 1 : 0;
  const trunkTwistAdj = flags.trunkTwisted ? 1 : 0;
  const trunk = clamp(trunkBase + trunkSideAdj + trunkTwistAdj, 1, 6);

  // Step 11: Legs (1 supported/balanced, 2 not supported/unbalanced)
  let legs = 1;
  if (legsSupported === false) legs = 2;
  else if (legsSupported === true) legs = 1;
  else if (visibility.legs && flags.legsUnbalanced) legs = 2;

  const result = evaluateRULATables({
    upperArm,
    lowerArm,
    wrist,
    wristTwist: twist,
    muscleUseA,
    forceA,
    neck,
    trunk,
    legs,
    muscleUseB,
    forceB,
  });

  return {
    ...result,
    mode: 'rula',
    side,
    isWorld,
    visibility,
    angles,
    flags,
    adjustments: {
      upperArmBase,
      uaRaisedAdj,
      uaAbductedAdj,
      uaSupportAdj,
      lowerArmBase,
      laMidlineAdj,
      wristBase,
      wristDevAdj,
      neckBase,
      neckSideAdj,
      neckTwistAdj,
      trunkBase,
      trunkSideAdj,
      trunkTwistAdj,
    },
  };
};

export const calculateRULAScore = (landmarks, side = 'right', options = {}) => {
  if (!landmarks || landmarks.length === 0) {
    return { score: 0, level: 'No Data', color: 'gray', actionLevel: 0, recommendation: '' };
  }

  if (side === 'both') {
    const rightRes = calculateSingleSideRULA(landmarks, 'right', options);
    const leftRes = calculateSingleSideRULA(landmarks, 'left', options);
    const pickRight =
      rightRes.score > leftRes.score ||
      (rightRes.score === leftRes.score &&
        (rightRes.details?.wristArmScore ?? 0) >= (leftRes.details?.wristArmScore ?? 0));
    const worst = pickRight ? rightRes : leftRes;
    return {
      ...worst,
      evaluatedBoth: true,
      leftScore: leftRes.score,
      rightScore: rightRes.score,
    };
  }

  return calculateSingleSideRULA(landmarks, side, options);
};
