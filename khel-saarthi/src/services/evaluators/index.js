// Export everything from individual files directly
export * from './pushupsEvaluator';
export * from './squatsEvaluator';
export * from './jumpingJacksEvaluator';
export * from './plankEvaluator';

// Import what we need for the helper functions below
import { createPushupsEvaluator, evaluatePushups } from './pushupsEvaluator';
import { createSquatsEvaluator, evaluateSquats } from './squatsEvaluator';
import { createJumpingJacksEvaluator, evaluateJumpingJacks } from './jumpingJacksEvaluator';
import { createPlankEvaluator, evaluatePlank } from './plankEvaluator';

export function createEvaluatorState() {
  return {
    ...createPushupsEvaluator(),
    ...createSquatsEvaluator(),
    ...createJumpingJacksEvaluator(),
    ...createPlankEvaluator()
  };
}

export function evaluateTest(testId, landmarks, state) {
  switch (testId) {
    case "pushups":
      return evaluatePushups(landmarks, state);
    case "squats":
      return evaluateSquats(landmarks, state);
    case "jumpingjacks":
      return evaluateJumpingJacks(landmarks, state);
    case "plank":
      return evaluatePlank(landmarks, state);
    default:
      return null;
  }
}

export function getFinalMetric(testId, state) {
  switch (testId) {
    case "pushups":
      return { testId: "pushups", value: state.reps, unit: "reps" };
    case "squats":
      return { testId: "squats", value: state.sReps, unit: "reps" };
    case "jumpingjacks":
      return { testId: "jumpingjacks", value: state.jReps, unit: "reps" };
    case "plank":
      return { testId: "plank", value: Math.floor(state.pMax || 0), unit: "s" };
    default:
      return null;
  }
}