// src/utils/random.js
// Demo fallback data generators

export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomFloat(min, max, decimals = 2) {
  const val = Math.random() * (max - min) + min;
  return parseFloat(val.toFixed(decimals));
}

export function fakeScoreFor(testId) {
  switch (testId) {
    case "sprint100m":
      return { value: randomFloat(11.5, 25.0, 2), unit: "s" };
    case "pushups":
      return { value: randomInt(10, 60), unit: "reps" };
    case "squats":
      return { value: randomInt(15, 70), unit: "reps" };
    case "jumpingjacks":
      return { value: randomInt(20, 70), unit: "reps" };
    case "plank":
      return { value: randomInt(20, 180), unit: "s" };
    default:
      return { value: 0, unit: "?" };
  }
}

export function fakeConsistency(prev) {
  if (prev == null) return randomFloat(78, 96, 1);
  const drift = randomFloat(-4, 4, 1);
  return Math.max(50, Math.min(99.9, parseFloat((prev + drift).toFixed(1))));
}