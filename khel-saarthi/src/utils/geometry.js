// src/utils/geometry.js

/**
 * Calculate angle between three points in degrees
 * @param {Object} A - Point with x, y coordinates
 * @param {Object} B - Vertex point
 * @param {Object} C - Point with x, y coordinates
 * @returns {number} - Angle in degrees
 */
export function angleDeg(A, B, C) {
  // null-safe to prevent runtime errors if any landmark missing
  if (!A || !B || !C) return 180;
  
  const ab = { x: A.x - B.x, y: A.y - B.y };
  const cb = { x: C.x - B.x, y: C.y - B.y };
  const dot = ab.x * cb.x + ab.y * cb.y;
  const mag1 = Math.hypot(ab.x, ab.y);
  const mag2 = Math.hypot(cb.x, cb.y);
  
  if (!mag1 || !mag2) return 180;
  
  const cos = Math.min(1, Math.max(-1, dot / (mag1 * mag2)));
  return (Math.acos(cos) * 180) / Math.PI;
}

/**
 * Calculate distance between two points
 * @param {Object} A - Point with x, y coordinates
 * @param {Object} B - Point with x, y coordinates
 * @returns {number} - Distance
 */
export function dist(A, B) {
  if (!A || !B) return 0;
  return Math.hypot(A.x - B.x, A.y - B.y);
}