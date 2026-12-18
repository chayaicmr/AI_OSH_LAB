import React, { useRef, useEffect, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import { RotateCcw, CameraOff } from 'lucide-react';
import { Pose, POSE_CONNECTIONS } from '@mediapipe/pose';
import { drawConnectors, drawLandmarks } from '@mediapipe/drawing_utils';
import { calculateRULAScore, getRULAActionDecision } from '../utils/rula';
import { calculateREBAScore, getREBAActionDecision } from '../utils/reba';
import { ErgonomicTemporalTracker } from '../utils/temporalTracker';
import ErgonomicControls, {
  DEFAULT_TASK_OPTIONS,
  buildScoringOptions,
} from './ErgonomicControls';
import ScorePanel from './ScorePanel';

const CameraInput = ({ mode = 'rula' }) => {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const requestRef = useRef(null);
  const poseRef = useRef(null);
  const isSendingRef = useRef(false);
  const isMountedRef = useRef(true);
  const frameErrorCountRef = useRef(0);

  const [cameraReady, setCameraReady] = useState(false);
  const [poseReady, setPoseReady] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [taskOptions, setTaskOptions] = useState(DEFAULT_TASK_OPTIONS);
  const [result, setResult] = useState(null);
  const [temporalStats, setTemporalStats] = useState(null);

  const modeRef = useRef(mode);
  const taskOptionsRef = useRef(taskOptions);
  const trackerRef = useRef(new ErgonomicTemporalTracker());
  const lastPoseResultRef = useRef(null);

  useEffect(() => {
    modeRef.current = mode;
    trackerRef.current.reset();
    setTemporalStats(null);
  }, [mode]);

  useEffect(() => {
    taskOptionsRef.current = taskOptions;
  }, [taskOptions]);

  const evaluatePoseResults = useCallback((results) => {
    const videoWidth = results.image?.width || webcamRef.current?.video?.videoWidth || 1280;
    const videoHeight = results.image?.height || webcamRef.current?.video?.videoHeight || 720;
    const aspectRatio = videoHeight > 0 ? videoWidth / videoHeight : 16 / 9;

    const currentMode = modeRef.current;
    const opts = taskOptionsRef.current;

    // Preliminary pass for angles, then resolve auto muscle/activity modifiers before recording final score
    const baseScoringOpts = buildScoringOptions(currentMode, opts, null);
    const baseScore =
      currentMode === 'rula'
        ? calculateRULAScore(results.poseLandmarks, opts.side, {
            ...baseScoringOpts,
            worldLandmarks: results.poseWorldLandmarks,
            aspectRatio,
          })
        : calculateREBAScore(results.poseLandmarks, opts.side, {
            ...baseScoringOpts,
            worldLandmarks: results.poseWorldLandmarks,
            aspectRatio,
          });

    const nowMs = performance.now();
    const activityStats = trackerRef.current.updateActivity(baseScore.angles, nowMs);

    const finalScoringOpts = buildScoringOptions(currentMode, opts, activityStats);
    const evaluated =
      currentMode === 'rula'
        ? calculateRULAScore(results.poseLandmarks, opts.side, {
            ...finalScoringOpts,
            worldLandmarks: results.poseWorldLandmarks,
            aspectRatio,
          })
        : calculateREBAScore(results.poseLandmarks, opts.side, {
            ...finalScoringOpts,
            worldLandmarks: results.poseWorldLandmarks,
            aspectRatio,
          });

    const tStats = trackerRef.current.recordScore(
      evaluated.score,
      evaluated.actionLevel,
      nowMs,
      activityStats
    );

    // Apply rolling smoothed score & corresponding action decision when auto-smoothing
    const smoothedScoreVal = tStats?.smoothedScore || evaluated.score;
    const smoothedDecision =
      currentMode === 'rula'
        ? getRULAActionDecision(smoothedScoreVal)
        : getREBAActionDecision(smoothedScoreVal);

    return {
      scoreResult: {
        ...evaluated,
        rawScore: evaluated.score,
        score: smoothedScoreVal,
        ...smoothedDecision,
      },
      temporal: tStats,
    };
  }, []);

  const onResults = useCallback(
    (results) => {
      if (!isMountedRef.current || !canvasRef.current || !webcamRef.current?.video) {
        return;
      }

      const video = webcamRef.current.video;
      const videoWidth = video.videoWidth;
      const videoHeight = video.videoHeight;
      if (videoWidth === 0 || videoHeight === 0) return;

      const canvas = canvasRef.current;
      if (canvas.width !== videoWidth || canvas.height !== videoHeight) {
        canvas.width = videoWidth;
        canvas.height = videoHeight;
      }

      setPoseReady(true);
      frameErrorCountRef.current = 0;

      const canvasCtx = canvas.getContext('2d');
      canvasCtx.save();
      canvasCtx.clearRect(0, 0, videoWidth, videoHeight);
      canvasCtx.drawImage(results.image, 0, 0, videoWidth, videoHeight);

      if (results.poseLandmarks) {
        lastPoseResultRef.current = results;

        canvasCtx.shadowBlur = 12;
        canvasCtx.shadowColor = '#00f3ff';
        drawConnectors(canvasCtx, results.poseLandmarks, POSE_CONNECTIONS, {
          color: '#00f3ff',
          lineWidth: 3,
        });

        canvasCtx.shadowColor = '#ff00ff';
        drawLandmarks(canvasCtx, results.poseLandmarks, {
          color: '#ff00ff',
          lineWidth: 1.5,
          radius: 3.5,
        });
        canvasCtx.shadowBlur = 0;

        const { scoreResult, temporal } = evaluatePoseResults(results);
        setResult(scoreResult);
        setTemporalStats(temporal);
      } else {
        setResult(null);
      }

      canvasCtx.restore();
    },
    [evaluatePoseResults]
  );

  useEffect(() => {
    isMountedRef.current = true;
    const pose = new Pose({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`,
    });

    pose.setOptions({
      modelComplexity: 1,
      smoothLandmarks: true,
      enableSegmentation: false,
      smoothSegmentation: false,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5,
    });

    pose.onResults(onResults);
    poseRef.current = pose;

    return () => {
      isMountedRef.current = false;
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      if (poseRef.current) {
        poseRef.current.close();
        poseRef.current = null;
      }
    };
  }, [onResults]);

  const animate = useCallback(async () => {
    if (!isMountedRef.current) return;

    const video = webcamRef.current?.video;
    if (
      video &&
      video.readyState === 4 &&
      poseRef.current &&
      !isSendingRef.current
    ) {
      isSendingRef.current = true;
      try {
        await poseRef.current.send({ image: video });
      } catch (err) {
        if (isMountedRef.current) {
          console.error('Pose frame error:', err);
          frameErrorCountRef.current += 1;
          if (frameErrorCountRef.current >= 5) {
            setCameraError(
              'AI Pose model failed to initialize or process frames. Check network access and reload.'
            );
          }
        }
      } finally {
        isSendingRef.current = false;
      }
    }

    if (isMountedRef.current) {
      requestRef.current = requestAnimationFrame(animate);
    }
  }, []);

  useEffect(() => {
    if (cameraReady) {
      requestRef.current = requestAnimationFrame(animate);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [cameraReady, animate]);

  const handleResetSession = () => {
    trackerRef.current.reset();
    setTemporalStats(null);
  };

  return (
    <div className="analysis-workspace">
      <ErgonomicControls
        mode={mode}
        options={taskOptions}
        onChange={setTaskOptions}
      />

      <div className="analysis-grid">
        <div className="video-stage glass-panel">
          {!cameraError && (!cameraReady || !poseReady) && (
            <div className="stage-placeholder">
              {!cameraReady
                ? 'Loading Camera & AI Pose Model...'
                : 'Initializing AI Pose Model...'}
            </div>
          )}
          {cameraError && (
            <div className="stage-placeholder text-danger">
              <CameraOff size={32} />
              <span>{cameraError}</span>
            </div>
          )}
          <Webcam
            ref={webcamRef}
            className="offscreen-media"
            width={1280}
            height={720}
            videoConstraints={{ facingMode: 'user', width: 1280, height: 720 }}
            onUserMedia={() => {
              setCameraError('');
              setCameraReady(true);
            }}
            onUserMediaError={(err) => {
              setCameraError(
                err?.message || 'Camera access denied or no webcam device found.'
              );
            }}
          />
          <canvas ref={canvasRef} className="stage-canvas" />

          {cameraReady && (
            <button
              type="button"
              className="btn-compact stage-reset-btn"
              onClick={handleResetSession}
              title="Reset static hold timer, repetition count, and peak score"
            >
              <RotateCcw size={14} />
              <span>Reset Session</span>
            </button>
          )}
        </div>

        <ScorePanel
          mode={mode}
          result={result}
          temporalStats={temporalStats}
        />
      </div>
    </div>
  );
};

export default CameraInput;
