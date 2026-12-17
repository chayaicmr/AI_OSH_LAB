import { extractErgonomicMetrics } from './geometry.js';

/**
 * Exact REBA Implementation (Hignett & McAtamney, 2000)
 * Reference: Applied Ergonomics, 31, 201-205 & OHCOW REBA Worksheet
 */

// Table A1: Trunk (1-5) x [Neck (1-3) x Legs (1-4)]
// Column index: (neck - 1) * 4 + (legs - 1)
export const REBA_TABLE_A = [
  [1, 2, 3, 4, 1, 2, 3, 4, 3, 3, 5, 6], // Trunk 1
  [2, 3, 4, 5, 3, 4, 5, 6, 4, 5, 6, 7], // Trunk 2
  [2, 4, 5, 6, 4, 5, 6, 7, 5, 6, 7, 8], // Trunk 3
  [3, 5, 6, 7, 5, 6, 7, 8, 6, 7, 8, 9], // Trunk 4
  [4, 6, 7, 8, 6, 7, 8, 9, 7, 8, 9, 9], // Trunk 5
];

// Table B1: Upper Arm (1-6) x [Lower Arm (1-2) x Wrist (1-3)]
// Column index: (lowerArm - 1) * 3 + (wrist - 1)
export const REBA_TABLE_B = [
  [1, 2, 2, 1, 2, 3], // Upper Arm 1
  [1, 2, 3, 2, 3, 4], // Upper Arm 2
  [3, 4, 5, 4, 5, 5], // Upper Arm 3
  [4, 5, 5, 5, 6, 7], // Upper Arm 4
  [6, 7, 8, 7, 8, 8], // Upper Arm 5
  [7, 8, 8, 8, 9, 9], // Upper Arm 6
];

// Table C1: Score A3 (1-12) x Score B3 (1-12)
export const REBA_TABLE_C = [
  [1, 1, 1, 2, 3, 3, 4, 5, 6, 7, 7, 7], // A3 = 1
  [1, 2, 2, 3, 4, 4, 5, 6, 6, 7, 7, 8], // A3 = 2
  [2, 3, 3, 3, 4, 5, 6, 7, 7, 8, 8, 8], // A3 = 3
  [3, 4, 4, 4, 5, 6, 7, 8, 8, 9, 9, 9], // A3 = 4
  [4, 4, 4, 5, 6, 7, 8, 8, 9, 9, 9, 9], // A3 = 5
  [6, 6, 6, 7, 8, 8, 9, 9, 10, 10, 10, 10], // A3 = 6
  [7, 7, 7, 8, 9, 9, 9, 10, 10, 11, 11, 11], // A3 = 7
  [8, 8, 8, 9, 10, 10, 10, 10, 10, 11, 11, 11], // A3 = 8
  [9, 9, 9, 10, 10, 10, 11, 11, 11, 12, 12, 12], // A3 = 9
  [10, 10, 10, 11, 11, 11, 11, 12, 12, 12, 12, 12], // A3 = 10
  [11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12], // A3 = 11
  [12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12], // A3 = 12
];

const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

export const getREBAActionDecision = (finalScore) => {
  if (finalScore <= 1) {
    return {
      level: 'Negligible Risk',
      color: '#4ade80',
      actionLevel: 0,
      actionLabel: 'Action Level 0 (Score 1)',
      recommendation: 'Negligible risk. No action necessary.',
    };
  }
  if (finalScore <= 3) {
    return {
      level: 'Low Risk',
      color: '#a3e635',
      actionLevel: 1,
      actionLabel: 'Action Level 1 (Score 2-3)',
      recommendation: 'Low risk. Change may be needed (action may be necessary).',
    };
  }
  if (finalScore <= 7) {
    return {
      level: 'Medium Risk',
      color: '#facc15',
      actionLevel: 2,
      actionLabel: 'Action Level 2 (Score 4-7)',
      recommendation: 'Medium risk. Further investigation; change soon (action necessary).',
    };
  }
  if (finalScore <= 10) {
    return {
      level: 'High Risk',
      color: '#fb923c',
      actionLevel: 3,
      actionLabel: 'Action Level 3 (Score 8-10)',
      recommendation: 'High risk. Investigate and implement change (action necessary soon).',
    };
  }
  return {
    level: 'Very High Risk',
    color: '#f87171',
    actionLevel: 4,
    actionLabel: 'Action Level 4 (Score 11+)',
    recommendation: 'Very high risk. Implement change (action necessary now).',
  };
};

/**
 * Pure REBA table & decision computation from discrete step inputs.
 */
export const evaluateREBATables = ({
  neck,
  trunk,
  legs,
  forceLoad = 0,
  upperArm,
  lowerArm,
  wrist,
  coupling = 0,
  activityScore = 0,
}) => {
  const n = clamp(neck, 1, 3);
  const t = clamp(trunk, 1, 5);
  const l = clamp(legs, 1, 4);

  const colA = (n - 1) * 4 + (l - 1);
  const postureScoreA = REBA_TABLE_A[t - 1][colA];
  const scoreA = postureScoreA + forceLoad; // A3

  const ua = clamp(upperArm, 1, 6);
  const la = clamp(lowerArm, 1, 2);
  const w = clamp(wrist, 1, 3);

  const colB = (la - 1) * 3 + (w - 1);
  const postureScoreB = REBA_TABLE_B[ua - 1][colB];
  const scoreB = postureScoreB + coupling; // B3

  const rowC = clamp(scoreA, 1, 12) - 1;
  const colC = clamp(scoreB, 1, 12) - 1;
  const scoreC = REBA_TABLE_C[rowC][colC];
  const finalScore = scoreC + activityScore;

  return {
    score: finalScore,
    ...getREBAActionDecision(finalScore),
    details: {
      neck: n,
      trunk: t,
      legs: l,
      postureScoreA,
      forceLoad,
      scoreA,
      upperArm: ua,
      lowerArm: la,
      wrist: w,
      postureScoreB,
      coupling,
      scoreB,
      scoreC,
      activityScore,
    },
  };
};

const calculateSingleSideREBA = (landmarks, side, options = {}) => {
  const metrics = extractErgonomicMetrics(landmarks, side, options);
  if (!metrics) {
    return { score: 0, level: 'No Data', color: 'gray', actionLevel: 0, recommendation: '' };
  }

  const { angles, flags, visibility, isWorld } = metrics;
  const {
    wristTwisted = false,
    armSupported = false,
    legsUnstableOverride = null,
    forceLoad = 0,
    coupling = 0,
    activityScore = 0,
  } = options;

  // Step 1: Neck (0..20 flex: 1; >20 flex or extension <-5: 2; +1 twisted/side-bent once)
  const neckDeg = angles.neckFlexionDeg;
  const neckBase = neckDeg >= -5 && neckDeg <= 20 ? 1 : 2;
  const neckAdj = flags.neckSideBended || flags.neckTwisted ? 1 : 0;
  const neck = clamp(neckBase + neckAdj, 1, 3);

  // Step 2: Trunk (0 upright: 1; 0..20 flex/ext: 2; 20..60 flex or >20 ext: 3; >60 flex: 4; +1 twisted/side-bent once)
  const trunkDeg = angles.trunkFlexionDeg;
  let trunkBase = 1;
  if (Math.abs(trunkDeg) <= 5) trunkBase = 1;
  else if (trunkDeg < -20) trunkBase = 3; // >20 deg extension
  else if (trunkDeg <= 20) trunkBase = 2; // 0..20 flex or 0..20 ext
  else if (trunkDeg <= 60) trunkBase = 3; // 20..60 flex
  else trunkBase = 4; // >60 flex

  const trunkAdj = flags.trunkSideBended || flags.trunkTwisted ? 1 : 0;
  const trunk = clamp(trunkBase + trunkAdj, 1, 5);

  // Step 3: Legs (1 bilateral/walking/sitting, 2 unilateral/unstable; +1 knee 30..60, +2 knee >60)
  let legsBase = 1;
  if (legsUnstableOverride === true) legsBase = 2;
  else if (legsUnstableOverride === false) legsBase = 1;
  else if (visibility.legs && flags.legsUnbalanced) legsBase = 2;

  let kneeAdj = 0;
  if (visibility.legs) {
    if (angles.kneeFlexionDeg > 60) kneeAdj = 2;
    else if (angles.kneeFlexionDeg >= 30) kneeAdj = 1;
  }
  const legs = clamp(legsBase + kneeAdj, 1, 4);

  // Step 7: Upper Arm (-20..20: 1; >20 ext or 20..45 flex: 2; 45..90 flex: 3; >90 flex: 4)
  const uaDeg = angles.upperArmFlexionDeg;
  let upperArmBase = 1;
  if (uaDeg < -20) upperArmBase = 2;
  else if (uaDeg <= 20) upperArmBase = 1;
  else if (uaDeg <= 45) upperArmBase = 2;
  else if (uaDeg <= 90) upperArmBase = 3;
  else upperArmBase = 4;

  const uaRaisedAdj = flags.shoulderRaised ? 1 : 0;
  const uaAbductedAdj = flags.upperArmAbducted ? 1 : 0;
  const uaSupportAdj = armSupported || flags.leaningForward ? -1 : 0;
  const upperArm = clamp(upperArmBase + uaRaisedAdj + uaAbductedAdj + uaSupportAdj, 1, 6);

  // Step 8: Lower Arm (60..100 flexion: 1; <60 or >100: 2)
  const laDeg = angles.lowerArmFlexionDeg;
  const lowerArm = laDeg >= 60 && laDeg <= 100 ? 1 : 2;

  // Step 9: Wrist (0..15 flex/ext: 1; >15: 2; +1 if deviated or twisted once)
  const wDeg = angles.wristFlexionDeg;
  const wristBase = visibility.wrist && wDeg > 15 ? 2 : 1;
  const wristAdj = (visibility.wrist && flags.wristDeviated) || wristTwisted ? 1 : 0;
  const wrist = clamp(wristBase + wristAdj, 1, 3);

  const result = evaluateREBATables({
    neck,
    trunk,
    legs,
    forceLoad,
    upperArm,
    lowerArm,
    wrist,
    coupling,
    activityScore,
  });

  return {
    ...result,
    mode: 'reba',
    side,
    isWorld,
    visibility,
    angles,
    flags,
    adjustments: {
      neckBase,
      neckAdj,
      trunkBase,
      trunkAdj,
      legsBase,
      kneeAdj,
      upperArmBase,
      uaRaisedAdj,
      uaAbductedAdj,
      uaSupportAdj,
      wristBase,
      wristAdj,
    },
  };
};

export const calculateREBAScore = (landmarks, side = 'right', options = {}) => {
  if (!landmarks || landmarks.length === 0) {
    return { score: 0, level: 'No Data', color: 'gray', actionLevel: 0, recommendation: '' };
  }

  if (side === 'both') {
    const rightRes = calculateSingleSideREBA(landmarks, 'right', options);
    const leftRes = calculateSingleSideREBA(landmarks, 'left', options);
    const pickRight =
      rightRes.score > leftRes.score ||
      (rightRes.score === leftRes.score &&
        (rightRes.details?.scoreB ?? 0) >= (leftRes.details?.scoreB ?? 0));
    const worst = pickRight ? rightRes : leftRes;
    return {
      ...worst,
      evaluatedBoth: true,
      leftScore: leftRes.score,
      rightScore: rightRes.score,
    };
  }

  return calculateSingleSideREBA(landmarks, side, options);
};
