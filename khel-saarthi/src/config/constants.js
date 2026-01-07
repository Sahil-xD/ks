// src/config/constants.js

/**
 * POSE_MODE:
 *  - "cdn"  : (default) jsDelivr se load (internet chaiye)
 *  - "local": /public/wasm + /public/models se (no-internet deploy)
 *  - "off"  : pose band (UI/record/upload sab chalega)
 */
export const POSE_MODE = "cdn";

export const TASKS_VISION_URL = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3";

export const MEDIAPIPE_CONFIG = {
  baseUrl: {
    cdn: "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm",
    local: "/wasm"
  },
  modelAssetPath: {
    cdn: "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_full/float16/latest/pose_landmarker_full.task",
    local: "/models/pose_landmarker_full.task"
  }
};

export const TEST_ART = {
  pushups: "/drills/push-up.png",
  plank: "/drills/plank-hold.png",
};

export const TIMER_CONFIG = {
  maxDuration: 60000, // 60 seconds
  tickInterval: 1000, // 1 second
  overlayThrottle: 100, // 10 Hz
};

export const POSE_DETECTION_CONFIG = {
  runningMode: "VIDEO",
  numPoses: 1,
};

export const DEBOUNCE_TIMES = {
  pushups: 250,
  squats: 300,
  jumpingJacks: 220,
  plank: 400, // gate time
};

export const ROI_MARGINS = {
  portrait: { L: 0.10, R: 0.90, T: 0.06, B: 0.94 },
  landscape: { L: 0.12, R: 0.88, T: 0.08, B: 0.92 }
};