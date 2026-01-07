// src/utils/formatters.js

export function formatTime(ts) {
  const d = new Date(ts);
  return d.toLocaleString();
}

export function generateRecordingFilename(now = Date.now()) {
  return `recording_${now}.webm`;
}

export function safeId() {
  try {
    return crypto.randomUUID() || `id_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  } catch {
    return `id_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  }
}

export function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(s => s[0]?.toUpperCase() || "")
    .join("") || "A";
}

export function formatTimerDisplay(ms) {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}