// src/components/screens/TestScreen.jsx
import React from 'react';
import AppHeader from '../layout/AppHeader';
import { toRenderableText } from '../../utils/validation';
import { TEST_ART } from '../../config/constants';

export default function TestScreen({ 
  test, 
  athlete,
  profile,
  onBack, 
  onProfile, 
  onStart,
  onMarkSprintDone 
}) {
  return (
    <div className="min-h-dvh bg-white">
      <AppHeader
        title={toRenderableText(test.title, "Test")}
        onBack={onBack}
        profile={profile}
        onProfile={onProfile}
      />
      <main className="mx-auto max-w-md px-4 py-5 space-y-5">
        {test.id === "sprint100m" ? (
          <>
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <div className="font-semibold mb-1">100m Sprint – GPS Mode</div>
              <ul className="list-disc pl-5 text-sm text-amber-800 space-y-1">
                <li>Turn ON GPS on your phone.</li>
                <li>Keep the phone with you and run 100m on a straight track.</li>
                <li>Video capture is disabled for this drill in Level 1.</li>
              </ul>
              <div className="text-xs text-amber-700 mt-2">
                (Future: automatic timing using GPS + IMU)
              </div>
            </div>

            <button
              onClick={onMarkSprintDone}
              className="w-full py-3 rounded-2xl bg-emerald-600 text-white font-medium active:scale-95"
            >
              Mark Sprint as Done
            </button>
          </>
        ) : (
          <>
            <div className="rounded-2xl bg-gray-50 border border-gray-200 p-4">
              <div className="font-semibold mb-1">Instructions</div>
              <ul className="text-sm text-gray-700 list-disc pl-5 space-y-1">
                <li>{toRenderableText(test.desc, "Follow on-screen instructions.")}</li>
                <li>Place the phone in a stable position with full body in frame.</li>
                <li>Good lighting improves recognition quality.</li>

                {test.id === "jumpingjacks" && (
                  <li>
                    <span className="font-medium">How it counts:</span> Start <b>CLOSED</b> (feet together, hands down) → 
                    go <b>FULLY OPEN</b> (feet wide + both wrists above head) → back to <b>CLOSED</b>. 
                    Hold ~0.25s each for proper counting.
                  </li>
                )}

                {(test.id === "pushups" || test.id === "plank") && (
                  <li>
                    Rotate your phone to <b>landscape</b>, turn on <b>Auto-rotate</b>, then{" "}
                    <b>refresh</b> once for clearer detection.
                  </li>
                )}

                {test.id === "plank" && (
                  <li>
                    <span className="font-medium">How plank is counted:</span> Timer starts only when
                    your body is straight (shoulder–hip–ankle aligned) and steady ~0.4s; it pauses if
                    form breaks.
                  </li>
                )}
              </ul>
            </div>

            {(test.id === "pushups" || test.id === "plank") && TEST_ART[test.id] && (
              <div className="rounded-2xl border border-gray-200 bg-white p-2">
                <div className="w-full aspect-video max-h-64 overflow-hidden flex items-center justify-center">
                  <img
                    src={TEST_ART[test.id]}
                    alt={`${test.title} guide`}
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            )}

            <button
              onClick={onStart}
              className="w-full py-3 rounded-2xl bg-emerald-600 text-white font-medium active:scale-95"
            >
              Start – Record
            </button>
          </>
        )}
      </main>
    </div>
  );
}