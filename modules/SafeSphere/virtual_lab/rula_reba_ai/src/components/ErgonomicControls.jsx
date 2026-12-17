import React, { useState } from 'react';
import { SlidersHorizontal, ChevronDown, ChevronUp } from 'lucide-react';

export const DEFAULT_TASK_OPTIONS = {
  side: 'both',
  rulaForceCategory: 'none', // none | 2_10_int | 2_10_stat | gt10_int | gt10_stat_shock
  rebaForceCategory: 'lt5', // lt5 | 5_10 | gt10
  rebaShock: false,
  activityMode: 'auto', // auto | manual
  manualStatic: false,
  manualRepeated: false,
  manualRapidChange: false,
  coupling: 0, // 0..3
  wristTwistEndRange: false,
  armSupported: false,
  trunkSupported: false,
  legsMode: 'auto', // auto | supported | unbalanced
};

/**
 * Resolves UI task options + temporal auto-metrics into exact RULA/REBA scoring options.
 */
export const buildScoringOptions = (mode, opts, temporalStats = null) => {
  const autoStatic = temporalStats?.isStaticOver1Min ?? false;
  const autoRepeated = temporalStats?.isRepeatedOver4Min ?? false;
  const autoRapid = temporalStats?.isRapidChange ?? false;

  const isStatic = opts.activityMode === 'auto' ? autoStatic : opts.manualStatic;
  const isRepeated = opts.activityMode === 'auto' ? autoRepeated : opts.manualRepeated;
  const isRapid = opts.activityMode === 'auto' ? autoRapid : opts.manualRapidChange;

  if (mode === 'rula') {
    const muscleUse = isStatic || isRepeated ? 1 : 0;
    let force = 0;
    if (opts.rulaForceCategory === '2_10_int') force = 1;
    else if (opts.rulaForceCategory === '2_10_stat') force = 2;
    else if (opts.rulaForceCategory === 'gt10_int') force = 2;
    else if (opts.rulaForceCategory === 'gt10_stat_shock') force = 3;

    return {
      wristTwist: opts.wristTwistEndRange ? 2 : 1,
      armSupported: opts.armSupported,
      trunkSupported: opts.trunkSupported,
      legsSupported:
        opts.legsMode === 'auto' ? null : opts.legsMode === 'supported',
      muscleUseA: muscleUse,
      forceA: force,
      muscleUseB: muscleUse,
      forceB: force,
    };
  }

  // REBA
  let forceLoad = 0;
  if (opts.rebaForceCategory === '5_10') forceLoad = 1;
  else if (opts.rebaForceCategory === 'gt10') forceLoad = 2;
  if (opts.rebaShock) forceLoad += 1;

  const activityScore =
    (isStatic ? 1 : 0) + (isRepeated ? 1 : 0) + (isRapid ? 1 : 0);

  return {
    wristTwisted: opts.wristTwistEndRange,
    armSupported: opts.armSupported,
    legsUnstableOverride:
      opts.legsMode === 'auto' ? null : opts.legsMode === 'unbalanced',
    forceLoad,
    coupling: Number(opts.coupling) || 0,
    activityScore,
  };
};

const ErgonomicControls = ({ mode, options, onChange }) => {
  const [expanded, setExpanded] = useState(false);

  const update = (patch) => onChange({ ...options, ...patch });

  return (
    <div className="glass-panel p-4 w-full">
      <div className="controls-header">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="control-inline">
            <span className="control-label">Body Side:</span>
            <div className="segmented-group">
              {[
                { id: 'both', label: 'Both (Worst)' },
                { id: 'right', label: 'Right' },
                { id: 'left', label: 'Left' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`seg-btn ${options.side === item.id ? 'active' : ''}`}
                  onClick={() => update({ side: item.id })}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {mode === 'rula' ? (
            <label className="control-inline">
              <span className="control-label">Force / Load:</span>
              <select
                className="ergo-select"
                value={options.rulaForceCategory}
                onChange={(e) => update({ rulaForceCategory: e.target.value })}
              >
                <option value="none">&lt; 2 kg (0)</option>
                <option value="2_10_int">2–10 kg intermittent (+1)</option>
                <option value="2_10_stat">2–10 kg static / repeated (+2)</option>
                <option value="gt10_int">&gt; 10 kg intermittent (+2)</option>
                <option value="gt10_stat_shock">&gt; 10 kg static / shock (+3)</option>
              </select>
            </label>
          ) : (
            <label className="control-inline">
              <span className="control-label">Load:</span>
              <select
                className="ergo-select"
                value={options.rebaForceCategory}
                onChange={(e) => update({ rebaForceCategory: e.target.value })}
              >
                <option value="lt5">&lt; 5 kg (0)</option>
                <option value="5_10">5–10 kg (+1)</option>
                <option value="gt10">&gt; 10 kg (+2)</option>
              </select>
            </label>
          )}

          {mode === 'reba' && (
            <label className="control-inline">
              <span className="control-label">Coupling:</span>
              <select
                className="ergo-select"
                value={options.coupling}
                onChange={(e) => update({ coupling: Number(e.target.value) })}
              >
                <option value={0}>Good (0)</option>
                <option value={1}>Fair (+1)</option>
                <option value={2}>Poor (+2)</option>
                <option value={3}>Unacceptable (+3)</option>
              </select>
            </label>
          )}
        </div>

        <button
          type="button"
          className="btn-compact"
          onClick={() => setExpanded((prev) => !prev)}
        >
          <SlidersHorizontal size={15} />
          <span>Task Modifiers</span>
          {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>
      </div>

      {expanded && (
        <div className="controls-grid mt-4">
          <div className="control-box">
            <div className="control-box-title">Muscle Use / Activity</div>
            <div className="flex gap-2 flex-wrap">
              <button
                type="button"
                className={`seg-btn ${options.activityMode === 'auto' ? 'active' : ''}`}
                onClick={() => update({ activityMode: 'auto' })}
              >
                Auto-Detect (Video)
              </button>
              <button
                type="button"
                className={`seg-btn ${options.activityMode === 'manual' ? 'active' : ''}`}
                onClick={() => update({ activityMode: 'manual' })}
              >
                Manual Override
              </button>
            </div>
            {options.activityMode === 'manual' && (
              <div className="checkbox-stack mt-2">
                <label className="ergo-check">
                  <input
                    type="checkbox"
                    checked={options.manualStatic}
                    onChange={(e) => update({ manualStatic: e.target.checked })}
                  />
                  <span>Static posture &gt; 1 min (+1)</span>
                </label>
                <label className="ergo-check">
                  <input
                    type="checkbox"
                    checked={options.manualRepeated}
                    onChange={(e) => update({ manualRepeated: e.target.checked })}
                  />
                  <span>Repeated actions &gt; 4/min (+1)</span>
                </label>
                {mode === 'reba' && (
                  <label className="ergo-check">
                    <input
                      type="checkbox"
                      checked={options.manualRapidChange}
                      onChange={(e) => update({ manualRapidChange: e.target.checked })}
                    />
                    <span>Rapid large-range change / unstable base (+1)</span>
                  </label>
                )}
              </div>
            )}
          </div>

          <div className="control-box">
            <div className="control-box-title">Postural &amp; Support Overrides</div>
            <div className="checkbox-stack">
              <label className="ergo-check">
                <input
                  type="checkbox"
                  checked={options.armSupported}
                  onChange={(e) => update({ armSupported: e.target.checked })}
                />
                <span>Upper arm supported (-1)</span>
              </label>
              <label className="ergo-check">
                <input
                  type="checkbox"
                  checked={options.wristTwistEndRange}
                  onChange={(e) => update({ wristTwistEndRange: e.target.checked })}
                />
                <span>
                  {mode === 'rula'
                    ? 'Wrist twist at/near end of range (2)'
                    : 'Wrist twisted / bent (+1)'}
                </span>
              </label>
              {mode === 'rula' && (
                <label className="ergo-check">
                  <input
                    type="checkbox"
                    checked={options.trunkSupported}
                    onChange={(e) => update({ trunkSupported: e.target.checked })}
                  />
                  <span>Seated with trunk well supported (1)</span>
                </label>
              )}
              {mode === 'reba' && (
                <label className="ergo-check">
                  <input
                    type="checkbox"
                    checked={options.rebaShock}
                    onChange={(e) => update({ rebaShock: e.target.checked })}
                  />
                  <span>Shock or rapid force build-up (+1)</span>
                </label>
              )}
            </div>
          </div>

          <div className="control-box">
            <div className="control-box-title">Legs Posture Override</div>
            <select
              className="ergo-select w-full"
              value={options.legsMode}
              onChange={(e) => update({ legsMode: e.target.value })}
            >
              <option value="auto">Auto-detect from pose</option>
              <option value="supported">Balanced / Seated &amp; Supported (1)</option>
              <option value="unbalanced">Unbalanced / Unilateral (2)</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
};

export default ErgonomicControls;
