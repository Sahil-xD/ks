// src/components/screens/UploadScreen.jsx
import React from 'react';
import AppHeader from '../layout/AppHeader';
import VideoCapture from '../video/VideoCapture';
import { toRenderableText } from '../../utils/validation';

export default function UploadScreen({ test, athlete, profile, onBack, onProfile, onVideoReady, onLiveMetric }) {
  return (
    <div className="min-h-dvh bg-white">
      <AppHeader 
        title={`Record – ${toRenderableText(test.title, "Test")}`}
        onBack={onBack}
        profile={profile}
        onProfile={onProfile}
      />
      <main className="mx-auto max-w-md px-4 py-5 space-y-5">
        {test.id === "sprint100m" ? (
          <div className="rounded-2xl border border-gray-200 p-4 bg-amber-50">
            <div className="font-semibold mb-1">100m Sprint – GPS Mode (coming soon)</div>
            <ul className="list-disc pl-5 text-sm text-amber-800 space-y-1">
              <li>Turn ON GPS on your phone.</li>
              <li>Keep the phone with you and run 100m on a straight track.</li>
              <li>Video capture is disabled for this drill in Level 1.</li>
            </ul>
            <div className="text-xs text-amber-700 mt-2">
              (Future update: automatic timing using GPS + IMU)
            </div>
          </div>
        ) : (
          <>
            <VideoCapture
              testId={test.id}
              onLiveMetric={onLiveMetric}
              onVideoReady={onVideoReady}
            />
            <div className="text-xs text-gray-500 text-center">
              Tip: Short clips (5–15s) are enough for the demo.
            </div>
          </>
        )}
      </main>
    </div>
  );
}
