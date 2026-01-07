import { angleDeg } from '../../utils/geometry';
import { DEBOUNCE_TIMES } from '../../config/constants';

export function createSquatsEvaluator() {
  return {
    sPhase: "top",
    sLast: 0,
    sReps: 0
  };
}

export function evaluateSquats(landmarks, state) {
  const R = (i) => landmarks?.[i] ? { x: landmarks[i].x, y: landmarks[i].y } : null;
  
  const hip = R(24);
  const knee = R(26);
  const ankle = R(28);
  
  const kneeAng = angleDeg(hip, knee, ankle);
  const t = performance.now();
  const debounce = DEBOUNCE_TIMES.squats;
  
  if (state.sPhase === "top" && kneeAng < 85 && t - state.sLast > debounce) {
    state.sPhase = "bottom";
    state.sLast = t;
  } else if (state.sPhase === "bottom" && kneeAng > 165 && t - state.sLast > debounce) {
    state.sPhase = "top";
    state.sLast = t;
    state.sReps += 1;
  }
  
  return {
    testId: "squats",
    value: state.sReps,
    unit: "reps",
    extras: { kneeAng }
  };
}