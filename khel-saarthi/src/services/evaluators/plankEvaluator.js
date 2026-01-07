// src/services/evaluators/plankEvaluator.js
import { angleDeg } from '../../utils/geometry';
import { DEBOUNCE_TIMES } from '../../config/constants';

export function createPlankEvaluator() {
  return {
    pStart: null,
    pMax: 0,
    pGood: false,
    pGate: null
  };
}

export function evaluatePlank(landmarks, state) {
  const G = (i) => landmarks?.[i] ? { x: landmarks[i].x, y: landmarks[i].y } : null;
  
  const Sh = G(12) || G(11);
  const Hp = G(24) || G(23);
  const An = G(28) || G(27);
  
  const lineDeg = angleDeg(Sh, Hp, An);
  const midYA = (Sh?.y + An?.y) / 2;
  const hipCentered = Sh && Hp && An ? Math.abs(Hp.y - midYA) <= 0.045 : false;
  
  const good = lineDeg >= 168 && lineDeg <= 192 && hipCentered;
  const now = performance.now();
  const gateMs = DEBOUNCE_TIMES.plank;
  
  if (good) {
    if (!state.pGood) {
      state.pGood = true;
      state.pGate = now;
      state.pStart = null;
    }
    if (!state.pStart && now - state.pGate >= gateMs) {
      state.pStart = now;
    }
    if (state.pStart) {
      const sec = (now - state.pStart) / 1000;
      state.pMax = Math.max(state.pMax || 0, sec);
    }
  } else {
    state.pGood = false;
    state.pGate = null;
    state.pStart = null;
  }
  
  return {
    testId: "plank",
    value: Math.floor(state.pMax || 0),
    unit: "s",
    extras: { good }
  };
}