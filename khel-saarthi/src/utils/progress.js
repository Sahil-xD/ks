// src/utils/progress.js

export function l1AllDone(progress, athlete, testIds) {
  const set = progress[athlete] || {};
  return testIds.every(id => !!set[id]);
}

export function l1Missing(progress, athlete, allTests) {
  const set = progress[athlete] || {};
  return allTests.filter(t => !set[t.id]).map(t => t.title);
}

export function markL1Completed(progress, athlete, testId) {
  const set = progress[athlete] || {};
  return { ...progress, [athlete]: { ...set, [testId]: true } };
}