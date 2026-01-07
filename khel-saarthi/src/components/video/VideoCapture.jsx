// src/components/video/VideoCapture.jsx
import React, { useEffect, useRef, useState } from "react";
import { usePoseDetection } from '../../hooks/usePoseDetection';
import { VideoOverlay } from './VideoOverlay';
import { createEvaluatorState, evaluateTest, getFinalMetric } from '../../services/evaluators';
import { generateRecordingFilename } from '../../utils/formatters';
import { ROI_MARGINS, TIMER_CONFIG } from '../../config/constants';
import { angleDeg, dist } from '../../utils/geometry';

export default function VideoCapture({ onVideoReady, testId, onLiveMetric }) {
  const [streamSupported, setStreamSupported] = useState(false);
  const [recording, setRecording] = useState(false);
  const [stream, setStream] = useState(null);
  const [portrait, setPortrait] = useState(true);
  const [overlay, setOverlay] = useState({ frame: "bad", hipY: null, hint: "", posture: "" });
  const [timerMs, setTimerMs] = useState(0);
  const [liveMetric, setLocalLiveMetric] = useState(null);

  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);
  const rafRef = useRef(0);
  const aliveRef = useRef(false);
  const lastOverlayTsRef = useRef(0);
  const evalRef = useRef(createEvaluatorState());

  const { loadPose, detectPose, cleanup } = usePoseDetection();

  useEffect(() => {
    return () => {
      aliveRef.current = false;
      cancelAnimationFrame(rafRef.current);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      cleanup();
      if (stream) stream.getTracks().forEach((t) => t.stop());
    };
  }, [stream, cleanup]);

  function emitLiveMetric(m) {
    setLocalLiveMetric(m);
    onLiveMetric && onLiveMetric(m);
  }

  function updateOverlay(lm) {
    const now = performance.now();
    if (now - lastOverlayTsRef.current < TIMER_CONFIG.overlayThrottle) return;
    lastOverlayTsRef.current = now;

    const pts = lm?.filter(Boolean) || [];
    if (!pts.length) return;

    let minX = 1, minY = 1, maxX = 0, maxY = 0;
    for (const p of pts) {
      if (p.x < minX) minX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.x > maxX) maxX = p.x;
      if (p.y > maxY) maxY = p.y;
    }

    const roi = portrait ? ROI_MARGINS.portrait : ROI_MARGINS.landscape;

    let frame = "bad";
    const insideX = minX >= roi.L && maxX <= roi.R;
    const insideY = minY >= roi.T && maxY <= roi.B;
    if (insideX && insideY) frame = "good";
    else if (
      minX >= roi.L - 0.03 && maxX <= roi.R + 0.03 &&
      minY >= roi.T - 0.03 && maxY <= roi.B + 0.03
    ) frame = "ok";

    const LHIP = lm[23], RHIP = lm[24];
    const hipY = (LHIP && RHIP) ? (LHIP.y + RHIP.y) / 2 : (LHIP?.y ?? RHIP?.y ?? null);

    const LSH = lm[11], RSH = lm[12];
    const shoulderW = (LSH && RSH) ? Math.hypot(LSH.x - RSH.x, LSH.y - RSH.y) : 0;
    const roiW = roi.R - roi.L;
    let hint = "";
    if (shoulderW) {
      const rel = shoulderW / roiW;
      if (rel > 0.36) hint = "Step back";
      else if (rel < 0.16) hint = "Step closer";
    }

    let posture = "";
    if (testId === "squats") {
      const HIP = lm[24] || lm[23], KNEE = lm[26] || lm[25], ANK = lm[28] || lm[27];
      if (HIP && KNEE && ANK) {
        const kneeAng = angleDeg(HIP, KNEE, ANK);
        if (kneeAng > 130) posture = "Go lower";
        else if (kneeAng < 95) posture = "Rise up";
        else posture = "Good";
      }
    }

    setOverlay({ frame, hipY, hint, posture });
  }

  async function runLoop() {
    if (!aliveRef.current) return;

    const now = performance.now();
    const lm = await detectPose(videoRef.current, now);
    
    if (lm) {
      updateOverlay(lm);
      const metric = evaluateTest(testId, lm, evalRef.current);
      if (metric) emitLiveMetric(metric);
    }

    if (aliveRef.current) {
      rafRef.current = requestAnimationFrame(runLoop);
    }
  }

  async function initCamera() {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setStream(s);
      setStreamSupported(true);
      if (videoRef.current) {
        videoRef.current.srcObject = s;
        videoRef.current.onloadedmetadata = async () => {
          try {
            await videoRef.current.play();
          } catch {}
          await loadPose();
          cancelAnimationFrame(rafRef.current);
          aliveRef.current = true;
          runLoop();
        };
      }
    } catch {
      setStreamSupported(false);
    }
  }

  function startRecording() {
    if (!stream || typeof window.MediaRecorder === "undefined") return;

    evalRef.current = createEvaluatorState();
    setLocalLiveMetric(null);

    chunksRef.current = [];
    const mr = new MediaRecorder(stream, { mimeType: "video/webm" });
    mediaRecorderRef.current = mr;

    mr.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
    };

    mr.onstop = () => {
      aliveRef.current = false;
      cancelAnimationFrame(rafRef.current);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }

      const metric = getFinalMetric(testId, evalRef.current);
      if (metric) emitLiveMetric(metric);

      const blob = new Blob(chunksRef.current, { type: "video/webm" });
      const file = new File([blob], generateRecordingFilename(), { type: "video/webm" });
      chunksRef.current = [];
      onVideoReady(file, metric);
    };

    mr.start();
    setRecording(true);

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setTimerMs(0);
    timerRef.current = setInterval(() => {
      setTimerMs((t) => {
        const next = t + TIMER_CONFIG.tickInterval;
        if (next >= TIMER_CONFIG.maxDuration) {
          clearInterval(timerRef.current);
          timerRef.current = null;
          stopRecording();
        }
        return next;
      });
    }, TIMER_CONFIG.tickInterval);
  }

  function stopRecording() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    mediaRecorderRef.current?.stop();
    setRecording(false);
  }

  return (
    <div className="space-y-3">
      <div 
        className={`rounded-2xl overflow-hidden bg-black ${
          portrait ? "aspect-[9/16]" : "aspect-video"
        } relative flex items-center justify-center`}
      >
        {streamSupported ? (
          <>
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted 
              className="w-full h-full object-cover" 
            />
            <VideoOverlay
              overlay={overlay}
              portrait={portrait}
              recording={recording}
              timerMs={timerMs}
              liveMetric={liveMetric}
              onToggleOrientation={() => setPortrait(p => !p)}
            />
          </>
        ) : (
          <div className="text-white/80 text-sm p-4 text-center">
            Camera preview will appear here. If blocked or unsupported, Please allow Permission.
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <button 
          onClick={initCamera} 
          className="py-3 rounded-2xl border border-gray-300 active:scale-95"
        >
          {stream ? "Refresh Camera" : "Enable Camera"}
        </button>

        {recording ? (
          <button 
            onClick={stopRecording} 
            className="py-3 rounded-2xl bg-red-500 text-white active:scale-95"
          >
            Stop & Save
          </button>
        ) : (
          <button
            onClick={startRecording}
            disabled={!stream}
            className={
              "py-3 rounded-2xl text-white active:scale-95 " +
              (stream
                ? "bg-emerald-600 hover:bg-emerald-700"
                : "bg-gray-400 cursor-not-allowed")
            }
          >
            Record
          </button>
        )}
      </div>
    </div>
  );
}