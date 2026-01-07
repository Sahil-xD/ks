// src/services/evaluators/pushupsEvaluator.js
import { angleDeg } from '../../utils/geometry';
import { DEBOUNCE_TIMES } from '../../config/constants';

export function createPushupsEvaluator() {
  return {
    phase: "top",
    lastToggle: 0,
    reps: 0
  };
}

export function evaluatePushups(landmarks, state) {
  const R = (i) => landmarks?.[i] ? { x: landmarks[i].x, y: landmarks[i].y } : null;
  
  const shoulder = R(12);
  const elbow = R(14);
  const wrist = R(16);
  const hip = R(24);
  const ankle = R(28);
  
  const elbowAng = angleDeg(shoulder, elbow, wrist);
  const hipLine = angleDeg(shoulder, hip, ankle);
  const goodPlank = (hipLine > 165 && hipLine < 195);
  
  const t = performance.now();
  const debounce = DEBOUNCE_TIMES.pushups;
  
  if (state.phase === "top" && elbowAng < 80 && goodPlank && t - state.lastToggle > debounce) {
    state.phase = "bottom";
    state.lastToggle = t;
  } else if (state.phase === "bottom" && elbowAng > 155 && t - state.lastToggle > debounce) {
    state.phase = "top";
    state.lastToggle = t;
    state.reps += 1;
  }
  
  return {
    testId: "pushups",
    value: state.reps,
    unit: "reps",
    extras: { elbowAng, goodPlank }
  };
}