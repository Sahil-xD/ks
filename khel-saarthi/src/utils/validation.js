// src/utils/validation.js

export function isNonEmptyString(x) {
  return typeof x === "string" && x.trim().length > 0;
}

export function toNonEmptyString(x) {
  if (x == null) return null;
  const s = String(x).trim();
  return s ? s : null;
}

export function isMetricKind(x) {
  return x === "reps" || x === "seconds";
}

export function toRenderableText(x, fallback = "") {
  const s = toNonEmptyString(x);
  return s ?? fallback;
}

export function sanitizeTestsCatalog(input, defaultTests) {
  if (!Array.isArray(input)) return defaultTests.slice();
  
  const out = [];
  const seen = new Set();
  
  for (const row of input) {
    if (!row || typeof row !== "object") continue;
    
    const id = toNonEmptyString(row.id);
    const title = toNonEmptyString(row.title);
    const desc = toNonEmptyString(row.desc);
    const icon = toNonEmptyString(row.icon);
    const metric = isMetricKind(row.metric) ? row.metric : null;
    
    if (!id || !title || !desc || !icon || !metric) continue;
    if (seen.has(id)) continue;
    
    seen.add(id);
    out.push({ id, title, desc, icon, metric });
  }
  
  return out.length ? out : defaultTests.slice();
}