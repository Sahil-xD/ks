// src/utils/storage.js

const STORAGE_KEYS = {
  HISTORY: "ks_history",
  PROFILE: "ks_profile",
  L1_PROGRESS: "ks_l1_progress"
};

export function loadHistory() {
  const saved = localStorage.getItem(STORAGE_KEYS.HISTORY);
  if (!saved) return [];
  
  try {
    const arr = JSON.parse(saved);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

export function saveHistory(history) {
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
}

export function loadProfile() {
  const saved = localStorage.getItem(STORAGE_KEYS.PROFILE);
  if (!saved) return null;
  
  try {
    return JSON.parse(saved);
  } catch {
    return null;
  }
}

export function saveProfile(profile) {
  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
}

export function loadL1Progress() {
  const saved = localStorage.getItem(STORAGE_KEYS.L1_PROGRESS);
  if (!saved) return {};
  
  try {
    return JSON.parse(saved) || {};
  } catch {
    return {};
  }
}

export function saveL1Progress(progress) {
  localStorage.setItem(STORAGE_KEYS.L1_PROGRESS, JSON.stringify(progress));
}