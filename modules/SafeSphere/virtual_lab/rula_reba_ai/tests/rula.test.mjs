import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  RULA_TABLE_A,
  RULA_TABLE_B,
  RULA_TABLE_C,
  evaluateRULATables,
  calculateRULAScore,
} from '../src/utils/rula.js';
import { POSE_INDEX } from '../src/utils/geometry.js';
import { ErgonomicTemporalTracker } from '../src/utils/temporalTracker.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function makeLandmarks(overrides) {
  const arr = Array.from({ length: 33 }, () => ({ x: 0, y: 0, z: 0, visibility: 0.99 }));
  for (const [idx, pt] of Object.entries(overrides)) {
    arr[Number(idx)] = { visibility: 0.99, ...pt };
  }
  return arr;
}

const neutralPose = makeLandmarks({
  [POSE_INDEX.NOSE]: { x: 0, y: -0.72, z: -0.10 },
  [POSE_INDEX.LEFT_EAR]: { x: 0.08, y: -0.74, z: 0.0 },
  [POSE_INDEX.RIGHT_EAR]: { x: -0.08, y: -0.74, z: 0.0 },
  [POSE_INDEX.LEFT_SHOULDER]: { x: 0.20, y: -0.55, z: 0.0 },
  [POSE_INDEX.RIGHT_SHOULDER]: { x: -0.20, y: -0.55, z: 0.0 },
  [POSE_INDEX.LEFT_ELBOW]: { x: 0.22, y: -0.25, z: 0.0 },
  [POSE_INDEX.RIGHT_ELBOW]: { x: -0.22, y: -0.25, z: 0.0 },
  [POSE_INDEX.LEFT_WRIST]: { x: 0.22, y: -0.25, z: -0.25 },
  [POSE_INDEX.RIGHT_WRIST]: { x: -0.22, y: -0.25, z: -0.25 },
  [POSE_INDEX.LEFT_INDEX]: { x: 0.20, y: -0.25, z: -0.34 },
  [POSE_INDEX.RIGHT_INDEX]: { x: -0.20, y: -0.25, z: -0.34 },
  [POSE_INDEX.LEFT_PINKY]: { x: 0.24, y: -0.25, z: -0.32 },
  [POSE_INDEX.RIGHT_PINKY]: { x: -0.24, y: -0.25, z: -0.32 },
  [POSE_INDEX.LEFT_HIP]: { x: 0.12, y: 0.0, z: 0.0 },
  [POSE_INDEX.RIGHT_HIP]: { x: -0.12, y: 0.0, z: 0.0 },
  [POSE_INDEX.LEFT_KNEE]: { x: 0.12, y: 0.45, z: 0.0 },
  [POSE_INDEX.RIGHT_KNEE]: { x: -0.12, y: 0.45, z: 0.0 },
  [POSE_INDEX.LEFT_ANKLE]: { x: 0.12, y: 0.90, z: 0.0 },
  [POSE_INDEX.RIGHT_ANKLE]: { x: -0.12, y: 0.90, z: 0.0 },
});

test('RULA tables match RULA_2025.pdf worked example and Table C extremes', () => {
  const worked = evaluateRULATables({
    upperArm: 3,
    lowerArm: 2,
    wrist: 3,
    wristTwist: 1,
    muscleUseA: 1,
    forceA: 2,
    neck: 2,
    trunk: 2,
    legs: 1,
    muscleUseB: 1,
    forceB: 2,
  });
  assert.equal(worked.details.postureScoreA, 4);
  assert.equal(worked.details.wristArmScore, 7);
  assert.equal(worked.details.postureScoreB, 2);
  assert.equal(worked.details.neckTrunkLegScore, 5);
  assert.equal(worked.score, 7);
  assert.equal(worked.actionLevel, 4);

  // Table C A3=8+, B3=4 -> 7
  const highArm = evaluateRULATables({
    upperArm: 6,
    lowerArm: 3,
    wrist: 4,
    wristTwist: 2,
    neck: 2,
    trunk: 3,
    legs: 1,
  });
  assert.equal(highArm.details.wristArmScore, 9);
  assert.equal(highArm.details.neckTrunkLegScore, 4);
  assert.equal(highArm.score, 7);
});

test('Manual calculator RULA tables match AI RULA tables identically', () => {
  const manualPath = path.resolve(__dirname, '../../rula_reba_manual/rula.js');
  const code = fs.readFileSync(manualPath, 'utf8');
  const sandbox = {};
  vm.runInNewContext(
    `${code}\nthis.__tablesJson = JSON.stringify({ rulaTableA, rulaTableB, rulaTableC });`,
    sandbox
  );
  const manualTables = JSON.parse(sandbox.__tablesJson);
  assert.deepEqual(manualTables.rulaTableA, RULA_TABLE_A);
  assert.deepEqual(manualTables.rulaTableB, RULA_TABLE_B);
  assert.deepEqual(manualTables.rulaTableC, RULA_TABLE_C);
});

test('Neutral upright posture yields RULA score 1 with zero false wrist deviation', () => {
  const res = calculateRULAScore(neutralPose, 'right', { worldLandmarks: neutralPose });
  assert.equal(res.score, 1);
  assert.equal(res.details.upperArm, 1);
  assert.equal(res.details.lowerArm, 1);
  assert.equal(res.details.wrist, 1);
  assert.equal(res.flags.wristDeviated, false);
  assert.ok(res.angles.wristDeviationDeg < 5);
});

test('Side-bent trunk does not falsely trigger shoulderRaised, while true shrug does', () => {
  const theta = (15 * Math.PI) / 180;
  const sinT = Math.sin(theta);
  const cosT = Math.cos(theta);

  const sideBent = makeLandmarks({
    [POSE_INDEX.NOSE]: { x: 0.55 * sinT, y: -0.55 * cosT - 0.17, z: -0.10 },
    [POSE_INDEX.LEFT_EAR]: { x: 0.55 * sinT + 0.08 * cosT, y: -0.55 * cosT - 0.19 + 0.08 * sinT, z: 0.0 },
    [POSE_INDEX.RIGHT_EAR]: { x: 0.55 * sinT - 0.08 * cosT, y: -0.55 * cosT - 0.19 - 0.08 * sinT, z: 0.0 },
    [POSE_INDEX.LEFT_SHOULDER]: { x: 0.55 * sinT + 0.20 * cosT, y: -0.55 * cosT + 0.20 * sinT, z: 0.0 },
    [POSE_INDEX.RIGHT_SHOULDER]: { x: 0.55 * sinT - 0.20 * cosT, y: -0.55 * cosT - 0.20 * sinT, z: 0.0 },
    [POSE_INDEX.LEFT_ELBOW]: { x: 0.55 * sinT + 0.22 * cosT, y: -0.55 * cosT + 0.20 * sinT + 0.30, z: 0.0 },
    [POSE_INDEX.RIGHT_ELBOW]: { x: 0.55 * sinT - 0.22 * cosT, y: -0.55 * cosT - 0.20 * sinT + 0.30, z: 0.0 },
    [POSE_INDEX.LEFT_HIP]: { x: 0.12, y: 0.0, z: 0.0 },
    [POSE_INDEX.RIGHT_HIP]: { x: -0.12, y: 0.0, z: 0.0 },
  });

  const resSide = calculateRULAScore(sideBent, 'right', { worldLandmarks: sideBent });
  assert.equal(resSide.flags.trunkSideBended, true);
  assert.equal(resSide.flags.shoulderRaised, false);
  assert.equal(resSide.adjustments.uaRaisedAdj, 0);

  const shrugged = structuredClone(neutralPose);
  shrugged[POSE_INDEX.RIGHT_SHOULDER].y -= 0.09; // raise right shoulder by 9 cm
  const resShrug = calculateRULAScore(shrugged, 'right', { worldLandmarks: shrugged });
  assert.equal(resShrug.flags.shoulderRaised, true);
  assert.equal(resShrug.adjustments.uaRaisedAdj, 1);
});

test('90 deg forward trunk flexion preserves upper arm and neck angles', () => {
  const bent90 = makeLandmarks({
    [POSE_INDEX.NOSE]: { x: 0, y: 0.08, z: -0.76 },
    [POSE_INDEX.LEFT_EAR]: { x: 0.08, y: 0.0, z: -0.74 },
    [POSE_INDEX.RIGHT_EAR]: { x: -0.08, y: 0.0, z: -0.74 },
    [POSE_INDEX.LEFT_SHOULDER]: { x: 0.20, y: 0.0, z: -0.55 },
    [POSE_INDEX.RIGHT_SHOULDER]: { x: -0.20, y: 0.0, z: -0.55 },
    [POSE_INDEX.LEFT_ELBOW]: { x: 0.20, y: 0.30, z: -0.55 },
    [POSE_INDEX.RIGHT_ELBOW]: { x: -0.20, y: 0.30, z: -0.55 },
    [POSE_INDEX.LEFT_WRIST]: { x: 0.20, y: 0.55, z: -0.55 },
    [POSE_INDEX.RIGHT_WRIST]: { x: -0.20, y: 0.55, z: -0.55 },
    [POSE_INDEX.LEFT_HIP]: { x: 0.12, y: 0.0, z: 0.0 },
    [POSE_INDEX.RIGHT_HIP]: { x: -0.12, y: 0.0, z: 0.0 },
  });

  const res = calculateRULAScore(bent90, 'right', { worldLandmarks: bent90 });
  assert.ok(Math.abs(res.angles.trunkFlexionDeg - 90) < 1);
  assert.ok(Math.abs(res.angles.upperArmFlexionDeg - 90) < 1);
  assert.equal(res.adjustments.upperArmBase, 3);
  assert.equal(res.adjustments.uaSupportAdj, -1); // leaning forward -1
  assert.equal(res.details.upperArm, 2);
  assert.equal(res.details.trunk, 4);
});

test('Occluded ears falling back to nose do not inflate neutral neck score', () => {
  const noEars = structuredClone(neutralPose);
  noEars[POSE_INDEX.LEFT_EAR].visibility = 0.1;
  noEars[POSE_INDEX.RIGHT_EAR].visibility = 0.1;

  const res = calculateRULAScore(noEars, 'right', { worldLandmarks: noEars });
  assert.equal(res.details.neck, 1);
  assert.ok(res.angles.neckFlexionDeg >= 0 && res.angles.neckFlexionDeg <= 10);
});

test('Temporal tracker tracks static hold and includes muscleUse in smoothed/summary scores', () => {
  const tracker = new ErgonomicTemporalTracker();
  const baseAngles = { trunkFlexionDeg: 0, neckFlexionDeg: 0, upperArmFlexionDeg: 10, lowerArmFlexionDeg: 90 };

  const act1 = tracker.updateActivity(baseAngles, 0);
  assert.equal(act1.isStaticOver1Min, false);
  assert.equal(act1.autoMuscleUse, 0);

  const act2 = tracker.updateActivity(baseAngles, 61000);
  assert.equal(act2.isStaticOver1Min, true);
  assert.equal(act2.autoMuscleUse, 1);

  const stats = tracker.recordScore(3, 2, 61000, act2);
  assert.equal(stats.smoothedScore, 3);
  assert.equal(stats.summary.peakScore, 3);
});
