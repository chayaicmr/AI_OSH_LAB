import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Upload, X, Play, Pause, ScanSearch, RotateCcw } from 'lucide-react';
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

const formatTime = (sec) => {
  const s = Math.max(0, Math.floor(sec || 0));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
};

const FileUpload = ({ mode = 'rula' }) => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isVideo, setIsVideo] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanningVideo, setScanningVideo] = useState(false);
  const [videoReport, setVideoReport] = useState(null);
  const [taskOptions, setTaskOptions] = useState(DEFAULT_TASK_OPTIONS);
  const [result, setResult] = useState(null);
  const [temporalStats, setTemporalStats] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const imageRef = useRef(null);
  const poseRef = useRef(null);
  const posePromiseResolveRef = useRef(null);
  const rafRef = useRef(null);
  const isSendingRef = useRef(false);
  const scanCancelledRef = useRef(false);
  const cachedImagePoseRef = useRef(null);
  const trackerRef = useRef(new ErgonomicTemporalTracker());

  const modeRef = useRef(mode);
  const taskOptionsRef = useRef(taskOptions);

  useEffect(() => {
    modeRef.current = mode;
    trackerRef.current.reset();
    setVideoReport(null);
    if (isVideo) {
      setTemporalStats(null);
      setResult(null);
    }
  }, [mode, isVideo]);

  useEffect(() => {
    taskOptionsRef.current = taskOptions;
  }, [taskOptions]);

  // Initialize single shared Pose instance
  useEffect(() => {
    const pose = new Pose({
      locateFile: (fileName) =>
        `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${fileName}`,
    });
    pose.setOptions({
      modelComplexity: 1,
      smoothLandmarks: true,
      enableSegmentation: false,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5,
    });
    pose.onResults((results) => {
      if (posePromiseResolveRef.current) {
        const resolve = posePromiseResolveRef.current;
        posePromiseResolveRef.current = null;
        resolve(results);
      }
    });
    poseRef.current = pose;

    return () => {
      scanCancelledRef.current = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (poseRef.current) {
        poseRef.current.close();
        poseRef.current = null;
      }
    };
  }, []);

  // Revoke object URL on change or unmount
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const sendToPose = useCallback(async (mediaElement, timeoutMs = 20000) => {
    if (!poseRef.current) throw new Error('Pose engine is not initialized.');
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        posePromiseResolveRef.current = null;
        reject(new Error('AI pose processing timed out. Please check your network and retry.'));
      }, timeoutMs);

      posePromiseResolveRef.current = (results) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(results);
      };

      poseRef.current.send({ image: mediaElement }).catch((err) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        posePromiseResolveRef.current = null;
        reject(err);
      });
    });
  }, []);

  const drawAndScore = useCallback((results, width, height, timestampMs = null) => {
    if (!canvasRef.current) return null;
    const canvas = canvasRef.current;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(results.image, 0, 0, width, height);

    if (!results.poseLandmarks) {
      ctx.restore();
      setResult(null);
      return null;
    }

    ctx.shadowBlur = 12;
    ctx.shadowColor = '#00f3ff';
    drawConnectors(ctx, results.poseLandmarks, POSE_CONNECTIONS, {
      color: '#00f3ff',
      lineWidth: 3,
    });
    ctx.shadowColor = '#ff00ff';
    drawLandmarks(ctx, results.poseLandmarks, {
      color: '#ff00ff',
      lineWidth: 1.5,
      radius: 3.5,
    });
    ctx.shadowBlur = 0;
    ctx.restore();

    const currentMode = modeRef.current;
    const opts = taskOptionsRef.current;
    const aspectRatio = height > 0 ? width / height : 16 / 9;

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

    const activityStats =
      timestampMs !== null
        ? trackerRef.current.updateActivity(baseScore.angles, timestampMs)
        : null;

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

    if (timestampMs !== null) {
      const tStats = trackerRef.current.recordScore(
        evaluated.score,
        evaluated.actionLevel,
        timestampMs,
        activityStats
      );
      setTemporalStats(tStats);
    }

    setResult(evaluated);
    return evaluated;
  }, []);

  // Re-evaluate cached image landmarks immediately when mode or taskOptions change
  useEffect(() => {
    if (!isVideo && cachedImagePoseRef.current) {
      const { results, width, height } = cachedImagePoseRef.current;
      drawAndScore(results, width, height, null);
    }
  }, [mode, taskOptions, isVideo, drawAndScore]);

  const processFile = (selected) => {
    scanCancelledRef.current = true;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    if (preview) URL.revokeObjectURL(preview);
    const objectUrl = URL.createObjectURL(selected);
    const videoFlag = selected.type.startsWith('video/');

    setFile(selected);
    setPreview(objectUrl);
    setIsVideo(videoFlag);
    setResult(null);
    setTemporalStats(null);
    setVideoReport(null);
    setScanProgress(0);
    setScanningVideo(false);
    setIsPlaying(false);
    setErrorMsg('');
    cachedImagePoseRef.current = null;
    trackerRef.current.reset();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) processFile(droppedFile);
  };

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) processFile(selectedFile);
  };

  const clearFile = () => {
    scanCancelledRef.current = true;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview(null);
    setIsVideo(false);
    setResult(null);
    setTemporalStats(null);
    setVideoReport(null);
    setScanProgress(0);
    setScanningVideo(false);
    setIsPlaying(false);
    setErrorMsg('');
    cachedImagePoseRef.current = null;
  };

  // Draw initial preview frame for image or video
  const handleImageLoad = () => {
    if (!imageRef.current || !canvasRef.current) return;
    const img = imageRef.current;
    canvasRef.current.width = img.naturalWidth;
    canvasRef.current.height = img.naturalHeight;
    const ctx = canvasRef.current.getContext('2d');
    ctx.drawImage(img, 0, 0);
  };

  const handleVideoLoadedData = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    canvasRef.current.width = video.videoWidth || 1280;
    canvasRef.current.height = video.videoHeight || 720;
    const ctx = canvasRef.current.getContext('2d');
    ctx.drawImage(video, 0, 0, canvasRef.current.width, canvasRef.current.height);
  };

  const analyzeImage = async () => {
    if (!imageRef.current) return;
    setAnalyzing(true);
    setErrorMsg('');
    try {
      const results = await sendToPose(imageRef.current);
      const width = imageRef.current.naturalWidth;
      const height = imageRef.current.naturalHeight;
      cachedImagePoseRef.current = { results, width, height };
      const scored = drawAndScore(results, width, height, null);
      if (!scored) {
        setErrorMsg('No human pose detected in this image. Try a clearer full/upper-body view.');
      }
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to analyze image.');
    } finally {
      setAnalyzing(false);
    }
  };

  // Live playback analysis loop for uploaded video
  const playbackLoop = useCallback(async () => {
    const video = videoRef.current;
    if (!video || video.paused || video.ended || scanningVideo) {
      setIsPlaying(false);
      return;
    }

    if (video.readyState >= 2 && !isSendingRef.current) {
      isSendingRef.current = true;
      try {
        const results = await sendToPose(video);
        drawAndScore(
          results,
          video.videoWidth,
          video.videoHeight,
          video.currentTime * 1000
        );
      } catch (err) {
        console.error('Video frame error:', err);
      } finally {
        isSendingRef.current = false;
      }
    }

    rafRef.current = requestAnimationFrame(playbackLoop);
  }, [drawAndScore, scanningVideo, sendToPose]);

  const togglePlayVideo = () => {
    const video = videoRef.current;
    if (!video || scanningVideo) return;

    if (video.paused || video.ended) {
      if (video.ended) {
        video.currentTime = 0;
        trackerRef.current.reset();
      }
      video.play();
      setIsPlaying(true);
      rafRef.current = requestAnimationFrame(playbackLoop);
    } else {
      video.pause();
      setIsPlaying(false);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    }
  };

  const seekVideoTo = useCallback((video, timeSec) => {
    const duration = Number.isFinite(video.duration) ? video.duration : timeSec;
    const target = Math.max(0, Math.min(duration, timeSec));
    if (Math.abs(video.currentTime - target) < 0.01 && video.readyState >= 2) {
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        video.removeEventListener('seeked', finish);
        clearTimeout(timer);
        resolve();
      };
      const timer = setTimeout(finish, 1500);
      video.addEventListener('seeked', finish, { once: true });
      video.currentTime = target;
    });
  }, []);

  // Full frame-by-frame scan across the entire video duration
  const scanFullVideo = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (!Number.isFinite(video.duration) || video.duration <= 0) {
      setErrorMsg('Video duration could not be determined for scanning. Try "Play & Analyze" instead.');
      return;
    }

    video.pause();
    setIsPlaying(false);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    scanCancelledRef.current = false;
    setScanningVideo(true);
    setScanProgress(0);
    setVideoReport(null);
    setErrorMsg('');
    trackerRef.current.reset();

    const duration = video.duration;
    // Sample at ~5 fps, capped at 250 steps so long videos finish promptly
    const maxSamples = 250;
    const stepSec = Math.max(0.2, duration / maxSamples);
    const totalSteps = Math.max(1, Math.ceil(duration / stepSec));

    let peakScore = 0;
    let peakTimeSec = 0;
    let detectedFrames = 0;
    let scoreSum = 0;
    const levelCounts = {};

    try {
      for (let i = 0; i <= totalSteps; i++) {
        if (scanCancelledRef.current) break;

        const targetTime = Math.min(duration, i * stepSec);
        await seekVideoTo(video, targetTime);
        if (scanCancelledRef.current) break;

        const results = await sendToPose(video);
        const scored = drawAndScore(
          results,
          video.videoWidth,
          video.videoHeight,
          targetTime * 1000
        );

        if (scored && scored.score > 0) {
          detectedFrames += 1;
          scoreSum += scored.score;
          if (scored.score > peakScore) {
            peakScore = scored.score;
            peakTimeSec = targetTime;
          }
          const lvl = scored.actionLevel;
          levelCounts[lvl] = (levelCounts[lvl] || 0) + 1;
        }

        setScanProgress(Math.min(100, Math.round(((i + 1) / (totalSteps + 1)) * 100)));
      }

      if (!scanCancelledRef.current) {
        if (detectedFrames === 0) {
          setErrorMsg('No human posture detected across the sampled video frames.');
        } else {
          const decision =
            modeRef.current === 'rula'
              ? getRULAActionDecision(peakScore)
              : getREBAActionDecision(peakScore);

          setVideoReport({
            mode: modeRef.current,
            durationSec: duration,
            detectedFrames,
            peakScore,
            peakTimeSec,
            avgScore: Number((scoreSum / detectedFrames).toFixed(2)),
            peakDecision: decision,
            levelCounts,
          });
        }
      }
    } catch (err) {
      setErrorMsg(err?.message || 'Video scan failed.');
    } finally {
      setScanningVideo(false);
    }
  };

  const jumpToTimestamp = async (sec) => {
    const video = videoRef.current;
    if (!video || scanningVideo) return;
    video.pause();
    setIsPlaying(false);
    try {
      await seekVideoTo(video, sec);
      const results = await sendToPose(video);
      drawAndScore(results, video.videoWidth, video.videoHeight, sec * 1000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="analysis-workspace">
      {!file ? (
        <div
          className="glass upload-dropzone"
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => document.getElementById('fileInput').click()}
        >
          <Upload size={48} className="text-muted" />
          <h3 className="text-xl font-bold mt-4">Drag &amp; Drop or Click to Upload</h3>
          <p className="text-muted mt-2">
            Supports recorded industrial task Videos (MP4/WebM) and Posture Images (JPG/PNG)
          </p>
          <input
            type="file"
            id="fileInput"
            className="hidden"
            accept="image/*,video/*"
            onChange={handleFileSelect}
          />
        </div>
      ) : (
        <>
          <ErgonomicControls
            mode={mode}
            options={taskOptions}
            onChange={setTaskOptions}
          />

          <div className="analysis-grid">
            <div className="flex flex-col gap-4">
              <div className="video-stage glass-panel">
                {isVideo ? (
                  <video
                    ref={videoRef}
                    src={preview}
                    className="offscreen-media"
                    playsInline
                    muted
                    onLoadedData={handleVideoLoadedData}
                    onEnded={() => setIsPlaying(false)}
                  />
                ) : (
                  <img
                    ref={imageRef}
                    src={preview}
                    className="offscreen-media"
                    alt="Uploaded posture"
                    onLoad={handleImageLoad}
                  />
                )}
                <canvas ref={canvasRef} className="stage-canvas" />
              </div>

              {/* Action Toolbar */}
              <div className="flex gap-4 flex-wrap items-center justify-center">
                <button type="button" className="btn btn-glass" onClick={clearFile}>
                  <X size={18} /> Clear
                </button>

                {!isVideo ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={analyzeImage}
                    disabled={analyzing}
                  >
                    {analyzing ? 'Analyzing Pose...' : 'Analyze Image'}
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      className="btn btn-glass"
                      onClick={togglePlayVideo}
                      disabled={scanningVideo}
                    >
                      {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                      {isPlaying ? 'Pause Live' : 'Play & Analyze'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={scanFullVideo}
                      disabled={scanningVideo}
                    >
                      <ScanSearch size={18} />
                      {scanningVideo
                        ? `Scanning ${scanProgress}%...`
                        : 'Scan Entire Video'}
                    </button>
                    {scanningVideo && (
                      <button
                        type="button"
                        className="btn btn-glass"
                        onClick={() => {
                          scanCancelledRef.current = true;
                        }}
                      >
                        <RotateCcw size={16} /> Cancel
                      </button>
                    )}
                  </>
                )}
              </div>

              {scanningVideo && (
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${scanProgress}%` }}
                  />
                </div>
              )}

              {errorMsg && <div className="visibility-warn">{errorMsg}</div>}

              {videoReport && (
                <div className="glass p-5 animate-fade-in">
                  <div className="flex items-center justify-between border-b border-white-10 pb-2 mb-3">
                    <h4 className="font-bold text-neon-blue">
                      Full Video {videoReport.mode.toUpperCase()} Summary
                    </h4>
                    <span className="text-xs text-muted">
                      {videoReport.detectedFrames} frames analyzed ({formatTime(videoReport.durationSec)})
                    </span>
                  </div>
                  <div className="table-summary-grid">
                    <div className="mini-stat">
                      <span className="mini-stat-label">Peak Score</span>
                      <span
                        className="mini-stat-val"
                        style={{ color: videoReport.peakDecision.color }}
                      >
                        {videoReport.peakScore}
                      </span>
                    </div>
                    <div className="mini-stat">
                      <span className="mini-stat-label">Average Score</span>
                      <span className="mini-stat-val">{videoReport.avgScore}</span>
                    </div>
                    <div className="mini-stat">
                      <span className="mini-stat-label">Peak Action Level</span>
                      <span
                        className="mini-stat-val"
                        style={{ color: videoReport.peakDecision.color }}
                      >
                        Level {videoReport.peakDecision.actionLevel}
                      </span>
                    </div>
                    <div className="mini-stat">
                      <span className="mini-stat-label">Peak At</span>
                      <button
                        type="button"
                        className="link-btn"
                        onClick={() => jumpToTimestamp(videoReport.peakTimeSec)}
                      >
                        {formatTime(videoReport.peakTimeSec)} (Jump)
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-gray-300 mt-3">
                    <strong>Peak Action Decision:</strong> {videoReport.peakDecision.recommendation}
                  </p>
                </div>
              )}
            </div>

            <ScorePanel
              mode={mode}
              result={result}
              temporalStats={isVideo ? temporalStats : null}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default FileUpload;
