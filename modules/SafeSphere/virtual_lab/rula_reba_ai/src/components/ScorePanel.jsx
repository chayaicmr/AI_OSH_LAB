import React from 'react';
import { AlertTriangle, CheckCircle2, Activity, Clock } from 'lucide-react';

const formatDeg = (val) => `${Math.round(val ?? 0)}°`;

const ScorePanel = ({ mode, result, temporalStats = null }) => {
  if (!result || !result.score) {
    return (
      <div className="glass p-5 text-white score-panel">
        <div className="flex items-center justify-between border-b border-white-10 pb-2 mb-3">
          <h3 className="font-bold text-lg text-neon-blue">{mode.toUpperCase()} Assessment</h3>
          <span className="status-pill status-idle">Awaiting Pose</span>
        </div>
        <p className="text-muted text-sm">
          Position the subject clearly in view (head, torso, arms, and ideally legs) to compute real-time {mode.toUpperCase()} ergonomic risk and action levels.
        </p>
      </div>
    );
  }

  const {
    score,
    level,
    color,
    actionLabel,
    recommendation,
    side,
    evaluatedBoth,
    leftScore,
    rightScore,
    isWorld,
    visibility,
    angles,
    details,
    adjustments,
  } = result;

  const missingParts = [];
  if (visibility && !visibility.legs) missingParts.push('legs');
  if (visibility && !visibility.wrist) missingParts.push('hands/wrists');
  if (visibility && !visibility.trunk) missingParts.push('trunk');

  return (
    <div className="glass p-5 text-white score-panel animate-fade-in">
      {/* Header & Action Decision */}
      <div className="flex items-center justify-between border-b border-white-10 pb-2 mb-3">
        <div>
          <h3 className="font-bold text-lg text-neon-blue">
            {mode.toUpperCase()} Final Score
          </h3>
          <span className="text-xs text-muted">
            {evaluatedBoth
              ? `Evaluated: Worst Side (${side.toUpperCase()} | L:${leftScore} R:${rightScore})`
              : `Side: ${side.toUpperCase()}`}
            {' · '}
            {isWorld ? '3D Metric Pose' : '2D Aspect-Corrected'}
          </span>
        </div>
        <span
          className="risk-badge"
          style={{ backgroundColor: color, color: '#050505' }}
        >
          {level}
        </span>
      </div>

      {/* Main Score & Action Level Box */}
      <div className="score-hero">
        <div className="score-number" style={{ color }}>
          {score}
          <span className="score-max">/{mode === 'rula' ? '7' : '15'}</span>
        </div>
        <div className="action-decision-box" style={{ borderColor: color }}>
          <div className="font-bold text-sm" style={{ color }}>
            {actionLabel}
          </div>
          <p className="text-xs text-gray-300 mt-1">{recommendation}</p>
        </div>
      </div>

      {/* Table Summary Breakdown */}
      {details && (
        <div className="table-summary-grid mt-3">
          {mode === 'rula' ? (
            <>
              <div className="mini-stat">
                <span className="mini-stat-label">Table A (A1)</span>
                <span className="mini-stat-val">{details.postureScoreA}</span>
              </div>
              <div className="mini-stat">
                <span className="mini-stat-label">Arm+Load (A3)</span>
                <span className="mini-stat-val">{details.wristArmScore}</span>
              </div>
              <div className="mini-stat">
                <span className="mini-stat-label">Table B (B1)</span>
                <span className="mini-stat-val">{details.postureScoreB}</span>
              </div>
              <div className="mini-stat">
                <span className="mini-stat-label">Body+Load (B3)</span>
                <span className="mini-stat-val">{details.neckTrunkLegScore}</span>
              </div>
            </>
          ) : (
            <>
              <div className="mini-stat">
                <span className="mini-stat-label">Score A (A3)</span>
                <span className="mini-stat-val">
                  {details.postureScoreA}+{details.forceLoad}={details.scoreA}
                </span>
              </div>
              <div className="mini-stat">
                <span className="mini-stat-label">Score B (B3)</span>
                <span className="mini-stat-val">
                  {details.postureScoreB}+{details.coupling}={details.scoreB}
                </span>
              </div>
              <div className="mini-stat">
                <span className="mini-stat-label">Table C (C1)</span>
                <span className="mini-stat-val">{details.scoreC}</span>
              </div>
              <div className="mini-stat">
                <span className="mini-stat-label">Activity (C2)</span>
                <span className="mini-stat-val">+{details.activityScore}</span>
              </div>
            </>
          )}
        </div>
      )}

      {/* Segment Breakdown */}
      {details && angles && (
        <div className="segment-list mt-3">
          <div className="segment-row">
            <span>Upper Arm ({formatDeg(angles.upperArmFlexionDeg)})</span>
            <span className="segment-val">
              {details.upperArm}
              {adjustments?.uaRaisedAdj ? ' (+Raised)' : ''}
              {adjustments?.uaAbductedAdj ? ' (+Abd)' : ''}
              {adjustments?.uaSupportAdj ? ' (-Sup/Lean)' : ''}
            </span>
          </div>
          <div className="segment-row">
            <span>Lower Arm ({formatDeg(angles.lowerArmFlexionDeg)})</span>
            <span className="segment-val">
              {details.lowerArm}
              {adjustments?.laMidlineAdj ? ' (+Mid/Out)' : ''}
            </span>
          </div>
          <div className="segment-row">
            <span>
              Wrist ({visibility?.wrist ? formatDeg(angles.wristFlexionDeg) : 'Est.'})
              {mode === 'rula' ? ` · Twist ${details.wristTwist}` : ''}
            </span>
            <span className="segment-val">
              {details.wrist}
              {adjustments?.wristDevAdj || adjustments?.wristAdj ? ' (+Dev/Twist)' : ''}
            </span>
          </div>
          <div className="segment-row">
            <span>Neck ({formatDeg(angles.neckFlexionDeg)})</span>
            <span className="segment-val">
              {details.neck}
              {adjustments?.neckSideAdj ? ' (+Side)' : ''}
              {adjustments?.neckTwistAdj ? ' (+Twist)' : ''}
              {adjustments?.neckAdj ? ' (+Twist/Side)' : ''}
            </span>
          </div>
          <div className="segment-row">
            <span>Trunk ({formatDeg(angles.trunkFlexionDeg)})</span>
            <span className="segment-val">
              {details.trunk}
              {adjustments?.trunkSideAdj ? ' (+Side)' : ''}
              {adjustments?.trunkTwistAdj ? ' (+Twist)' : ''}
              {adjustments?.trunkAdj ? ' (+Twist/Side)' : ''}
            </span>
          </div>
          <div className="segment-row">
            <span>
              Legs ({visibility?.legs ? `Knee ${formatDeg(angles.kneeFlexionDeg)}` : 'Est.'})
            </span>
            <span className="segment-val">
              {details.legs}
              {adjustments?.kneeAdj ? ` (+${adjustments.kneeAdj} Knee)` : ''}
            </span>
          </div>
        </div>
      )}

      {/* Temporal / Session Metrics */}
      {temporalStats && (
        <div className="temporal-bar mt-3">
          <div className="temporal-item">
            <Clock size={13} />
            <span>Static: {Math.round(temporalStats.staticSeconds)}s</span>
          </div>
          <div className="temporal-item">
            <Activity size={13} />
            <span>Reps/min: {temporalStats.repetitionsPerMin}</span>
          </div>
          <div className="temporal-item">
            <span>Peak: {temporalStats.summary.peakScore}</span>
          </div>
          <div className="temporal-item">
            <span>Avg: {temporalStats.summary.avgScore}</span>
          </div>
        </div>
      )}

      {/* Visibility Warning */}
      {missingParts.length > 0 ? (
        <div className="visibility-warn mt-3">
          <AlertTriangle size={14} />
          <span>
            Low visibility for: {missingParts.join(', ')} (defaulted conservatively; adjust Task Modifiers if needed).
          </span>
        </div>
      ) : (
        <div className="visibility-ok mt-3">
          <CheckCircle2 size={14} />
          <span>Full body landmarks tracked cleanly.</span>
        </div>
      )}
    </div>
  );
};

export default ScorePanel;
