// src/components/video/VideoOverlay.jsx
import React from 'react';
import { formatTimerDisplay } from '../../utils/formatters';

export function VideoOverlay({ 
  overlay, 
  portrait, 
  recording, 
  timerMs, 
  liveMetric,
  onToggleOrientation 
}) {
  return (
    <>
      {/* Portrait/Landscape toggle */}
      <button
        onClick={onToggleOrientation}
        className="absolute top-2 left-2 px-2 py-1 text-[11px] rounded-lg bg-white/80 backdrop-blur shadow pointer-events-auto"
        title="Toggle Portrait/Landscape"
      >
        {portrait ? "Portrait 9:16" : "Landscape 16:9"}
      </button>

      {/* ROI box (advisory only) */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className={`absolute rounded-xl border-2 ${
            overlay.frame === "good" 
              ? "border-emerald-500"
              : overlay.frame === "ok" 
              ? "border-amber-500" 
              : "border-rose-500"
          }`}
          style={{
            left: portrait ? "10%" : "12%",
            right: portrait ? "10%" : "12%",
            top: portrait ? "6%" : "8%",
            bottom: portrait ? "6%" : "8%"
          }}
        />
      </div>

      {/* Horizon line at hips */}
      {overlay.hipY != null && (
        <div 
          className="absolute left-0 right-0 pointer-events-none"
          style={{ top: `${overlay.hipY * 100}%` }}
        >
          <div className="h-0.5 bg-emerald-400/80"></div>
        </div>
      )}

      {/* Distance hint */}
      {overlay.hint && (
        <div className="absolute top-2 right-2 text-[11px] bg-white/85 px-2 py-1 rounded-lg shadow">
          {overlay.hint}
        </div>
      )}

      {/* Posture chip */}
      {overlay.posture && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[12px] bg-white/85 px-3 py-1 rounded-full shadow">
          {overlay.posture}
        </div>
      )}

      {/* 60s timer */}
      {recording && (
        <div className="absolute top-2 inset-x-0 flex items-center justify-center pointer-events-none">
          <div className="flex items-center gap-2 bg-black/35 text-white text-xs px-2 py-1 rounded-lg">
            <span>{formatTimerDisplay(timerMs)}</span>
            <svg width="20" height="20" viewBox="0 0 36 36" className="block">
              <circle 
                cx="18" cy="18" r="16" 
                fill="none" 
                stroke="rgba(255,255,255,0.25)" 
                strokeWidth="4" 
              />
              <circle 
                cx="18" cy="18" r="16" 
                fill="none"
                stroke="white" 
                strokeWidth="4" 
                strokeLinecap="round"
                strokeDasharray={`${(timerMs / 60000) * 100} 100`} 
                transform="rotate(-90 18 18)" 
              />
            </svg>
          </div>
        </div>
      )}

      {/* Live metric display */}
      {liveMetric && (
        <div className="absolute bottom-2 right-2 bg-white/85 backdrop-blur px-3 py-1 rounded-xl text-xs shadow">
          <span className="font-semibold">{liveMetric.testId}</span>: {liveMetric.value} {liveMetric.unit}
        </div>
      )}
    </>
  );
}