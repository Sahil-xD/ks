// src/services/evaluators/jumpingJacksEvaluator.js
import { dist } from '../../utils/geometry';
import { DEBOUNCE_TIMES } from '../../config/constants';

export function createJumpingJacksEvaluator() {
  return {
    jState: "closed",
    jLast: 0,
    jReps: 0,
    baseShoulderWidth: null
  };
}

export function evaluateJumpingJacks(landmarks, state) {
  const R = (i) => landmarks?.[i] ? { x: landmarks[i].x, y: landmarks[i].y } : null;
  
  const Lw = R(15);
  const Rw = R(16);
  const La = R(27);
  const Ra = R(28);
  const Ls = R(11);
  const Rs = R(12);
  const head = R(0) || R(7) || R(8);
  
  // shoulder width baseline (smoothed)
  const sh = (Ls && Rs) ? dist(Ls, Rs) : 0;
  if (sh) {
    state.baseShoulderWidth = state.baseShoulderWidth 
      ? (0.9 * state.baseShoulderWidth + 0.1 * sh) 
      : sh;
  }
  
  const base = state.baseShoulderWidth || sh || 0;
  const feetApart = base && dist(La, Ra) >= 1.25 * base;
  const handsUp = !!head && Lw?.y < head.y - 0.02 && Rw?.y < head.y - 0.02;
  
  const t = performance.now();
  const debounce = DEBOUNCE_TIMES.jumpingJacks;
  
  if (state.jState === "closed" && feetApart && handsUp && t - state.jLast > debounce) {
    state.jState = "open";
    state.jLast = t;
  } else if (state.jState === "open" && !feetApart && !handsUp && t - state.jLast > debounce) {
    state.jState = "closed";
    state.jLast = t;
    state.jReps += 1;
  }
  
  return {
    testId: "jumpingjacks",
    value: state.jReps,
    unit: "reps",
    extras: { feetApart, handsUp }
  };
}