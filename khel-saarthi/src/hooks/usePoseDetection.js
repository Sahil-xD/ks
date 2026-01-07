// src/hooks/usePoseDetection.js
import { useRef, useCallback } from 'react';
import { POSE_MODE, TASKS_VISION_URL, MEDIAPIPE_CONFIG } from '../config/constants';

export function usePoseDetection() {
  const poseRef = useRef(null);

  const loadPose = useCallback(async () => {
    if (POSE_MODE === "off") return false;
    if (poseRef.current) return true;

    try {
      let FilesetResolver, PoseLandmarker, baseUrl, modelAssetPath;

      if (POSE_MODE === "local") {
        const mod = await import("@mediapipe/tasks-vision");
        ({ FilesetResolver, PoseLandmarker } = mod);
        baseUrl = MEDIAPIPE_CONFIG.baseUrl.local;
        modelAssetPath = MEDIAPIPE_CONFIG.modelAssetPath.local;
      } else {
        const mod = await import(/* @vite-ignore */ TASKS_VISION_URL);
        ({ FilesetResolver, PoseLandmarker } = mod);
        baseUrl = MEDIAPIPE_CONFIG.baseUrl.cdn;
        modelAssetPath = MEDIAPIPE_CONFIG.modelAssetPath.cdn;
      }

      const fileset = await FilesetResolver.forVisionTasks(baseUrl);
      poseRef.current = await PoseLandmarker.createFromOptions(fileset, {
        baseOptions: { modelAssetPath },
        runningMode: "VIDEO",
        numPoses: 1,
      });
      return true;
    } catch (e) {
      console.warn("Pose load failed (recording still works):", e);
      return false;
    }
  }, []);

  const detectPose = useCallback(async (videoElement, timestamp) => {
    if (!poseRef.current || !videoElement || videoElement.readyState < 2) {
      return null;
    }
    
    try {
      const result = await poseRef.current.detectForVideo(videoElement, timestamp);
      return result?.landmarks?.[0] || null;
    } catch (e) {
      return null;
    }
  }, []);

  const cleanup = useCallback(() => {
    try {
      poseRef.current?.close?.();
    } catch {}
    poseRef.current = null;
  }, []);

  return { loadPose, detectPose, cleanup };
}