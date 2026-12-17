/**
 * Temporal posture & ergonomic activity tracker for live camera and video streams.
 * Tracks:
 *  - Rolling score smoothing (median/mode over recent frames to suppress single-frame noise)
 *  - Static posture duration (> 60s within +/- 7 deg on core joints)
 *  - Repetitive upper-limb/trunk movement frequency (> 4 cycles/min)
 *  - Rapid large-range posture transitions (REBA activity flag)
 *  - Session / video summary statistics (peak, average, time/frames per action level)
 */

export class ErgonomicTemporalTracker {
  constructor({ windowMs = 60000, smoothWindow = 5 } = {}) {
    this.windowMs = windowMs;
    this.smoothWindow = smoothWindow;
    this.reset();
  }

  reset() {
    this.samples = [];
    this.recentScores = [];
    this.staticStartMs = null;
    this.lastAnchorAngles = null;
    this.repetitionTimestamps = [];
    this.motionState = 'idle'; // tracks arm/trunk excursion cycles
    this.lastRapidChangeMs = -Infinity;
    this.summary = {
      frames: 0,
      scoreSum: 0,
      peakScore: 0,
      peakTimeSec: 0,
      actionCounts: {},
    };
  }

  update(angles, rawScore, actionLevel, timestampMs) {
    if (!angles || !rawScore) return null;

    // 1. Static posture tracking (within +/- 7 deg of anchor on trunk, neck, upperArm, lowerArm)
    const key = {
      trunk: angles.trunkFlexionDeg,
      neck: angles.neckFlexionDeg,
      upperArm: angles.upperArmFlexionDeg,
      lowerArm: angles.lowerArmFlexionDeg,
    };

    if (!this.lastAnchorAngles) {
      this.lastAnchorAngles = key;
      this.staticStartMs = timestampMs;
    } else {
      const maxDelta = Math.max(
        Math.abs(key.trunk - this.lastAnchorAngles.trunk),
        Math.abs(key.neck - this.lastAnchorAngles.neck),
        Math.abs(key.upperArm - this.lastAnchorAngles.upperArm),
        Math.abs(key.lowerArm - this.lastAnchorAngles.lowerArm)
      );

      if (maxDelta > 7) {
        // Check for rapid large-range change vs previous sample
        const prev = this.samples[this.samples.length - 1];
        if (prev && timestampMs - prev.timestampMs > 0 && timestampMs - prev.timestampMs < 1500) {
          const jump = Math.max(
            Math.abs(key.trunk - prev.key.trunk),
            Math.abs(key.upperArm - prev.key.upperArm)
          );
          if (jump >= 35) {
            this.lastRapidChangeMs = timestampMs;
          }
        }
        this.lastAnchorAngles = key;
        this.staticStartMs = timestampMs;
      }
    }

    // 2. Repetition cycle detection (upperArm > 35 deg or trunk > 25 deg excursion cycle)
    const excursion = Math.max(Math.abs(key.upperArm), Math.abs(key.trunk));
    if (this.motionState === 'idle' && excursion > 35) {
      this.motionState = 'active';
    } else if (this.motionState === 'active' && excursion < 20) {
      this.motionState = 'idle';
      this.repetitionTimestamps.push(timestampMs);
    }

    // Prune outside 60s window
    const cutoff = timestampMs - this.windowMs;
    this.repetitionTimestamps = this.repetitionTimestamps.filter((t) => t >= cutoff);
    this.samples.push({ timestampMs, key });
    while (this.samples.length > 0 && this.samples[0].timestampMs < cutoff) {
      this.samples.shift();
    }

    const staticSeconds =
      this.staticStartMs !== null ? Math.max(0, (timestampMs - this.staticStartMs) / 1000) : 0;
    const isStaticOver1Min = staticSeconds >= 60;
    const repetitionsPerMin = this.repetitionTimestamps.length;
    const isRepeatedOver4Min = repetitionsPerMin > 4;
    const isRapidChange = timestampMs - this.lastRapidChangeMs <= 10000;

    // 3. Smooth score over recent frames (median)
    this.recentScores.push(rawScore);
    if (this.recentScores.length > this.smoothWindow) {
      this.recentScores.shift();
    }
    const sorted = [...this.recentScores].sort((a, b) => a - b);
    const smoothedScore = sorted[Math.floor(sorted.length / 2)];

    // 4. Summary stats
    this.summary.frames += 1;
    this.summary.scoreSum += rawScore;
    if (rawScore > this.summary.peakScore) {
      this.summary.peakScore = rawScore;
      this.summary.peakTimeSec = timestampMs / 1000;
    }
    const lvlKey = String(actionLevel);
    this.summary.actionCounts[lvlKey] = (this.summary.actionCounts[lvlKey] || 0) + 1;

    return {
      smoothedScore,
      staticSeconds,
      isStaticOver1Min,
      repetitionsPerMin,
      isRepeatedOver4Min,
      isRapidChange,
      autoMuscleUse: isStaticOver1Min || isRepeatedOver4Min ? 1 : 0,
      autoRebaActivity:
        (isStaticOver1Min ? 1 : 0) +
        (isRepeatedOver4Min ? 1 : 0) +
        (isRapidChange ? 1 : 0),
      summary: {
        ...this.summary,
        avgScore:
          this.summary.frames > 0
            ? Number((this.summary.scoreSum / this.summary.frames).toFixed(2))
            : 0,
      },
    };
  }
}
