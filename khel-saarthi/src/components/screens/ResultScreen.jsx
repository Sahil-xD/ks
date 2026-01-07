// src/components/screens/ResultScreen.jsx
import React from 'react';
import AppHeader from '../layout/AppHeader';
import { formatTime } from '../../utils/formatters';
import { toRenderableText } from '../../utils/validation';

export default function ResultScreen({
  result,
  profile,
  allDone,
  missingTitles,
  onBack,
  onProfile,
  onRefreshSai,
  onContinueL2,
  onNewTest,
  onHistory,
  onDoRemaining
}) {
  const raw = result.stageBreakdown.find(s => s.stage === "L1 App Score")?.score ?? 0;
  const hasSai = !!result.sai;

  return (
    <div className="min-h-dvh bg-white">
      <AppHeader 
        title="Results" 
        onBack={onBack}
        profile={profile}
        onProfile={onProfile}
      />
      <main className="mx-auto max-w-md px-4 py-5 space-y-5">
        <div className="rounded-2xl border border-gray-200 p-4 bg-gray-50">
          <div className="text-sm text-gray-600">Athlete</div>
          <div className="font-semibold">{toRenderableText(result.athlete, "Athlete")}</div>
          <div className="text-sm text-gray-600 mt-3">Test</div>
          <div className="font-semibold">{toRenderableText(result.testTitle, "Test")}</div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-white border border-gray-200">
              <div className="text-xs text-gray-600">Performance</div>
              <div className="text-xl font-bold">
                {result.metrics.value} {toRenderableText(result.metrics.unit, "")}
              </div>
              {result.metrics.duration && (
                <div className="text-xs text-gray-500">
                  Window: {toRenderableText(result.metrics.duration, "")}
                </div>
              )}
            </div>
            <div className="p-3 rounded-xl bg-white border border-gray-200">
              <div className="text-xs text-gray-600">Date</div>
              <div className="text-sm font-medium">{formatTime(result.createdAt)}</div>
              {result.fileName && (
                <div className="text-[11px] text-gray-500 truncate" title={result.fileName}>
                  🎥 {result.fileName}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 p-4">
          <div className="font-semibold mb-2">RAW Score</div>
          <div className="text-sm text-gray-700">
            {toRenderableText(result.testTitle, "Test")}: <span className="font-semibold">{raw}/100</span>
          </div>
          <div className="mt-3 text-xs text-gray-500">Breakdown</div>
          <div className="grid grid-cols-2 gap-3 mt-1">
            {result.stageBreakdown.map((s) => (
              <div key={s.stage} className="p-3 rounded-xl bg-gray-50 border border-gray-200">
                <div className="text-xs text-gray-600">{toRenderableText(s.stage, "Stage")}</div>
                <div className="text-lg font-semibold">
                  {s.stage === "Consistency" ? `${s.score}%` : `${s.score}/100`}
                </div>
              </div>
            ))}
          </div>
        </div>

        {!hasSai ? (
          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4">
            <div className="font-semibold">Wait for SAI scorecard</div>
            {!allDone ? (
              <div className="text-sm text-amber-700">
                Complete all Level 1 drills and then refresh to view your percentile.
              </div>
            ) : (
              <>
                <div className="text-sm text-amber-700">
                  All L1 drills completed. Tap refresh to fetch the demo percentile.
                </div>
                <button
                  onClick={onRefreshSai}
                  className="mt-3 w-full py-3 rounded-2xl bg-amber-600 text-white active:scale-95"
                >
                  Refresh SAI Scorecard
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-gray-200 p-4 bg-emerald-50">
            <div className="font-semibold mb-1">SAI Evaluation (Demo)</div>
            <div className="text-sm">
              Percentile: <span className="font-semibold">{result.sai.l1Percentile}th</span>
            </div>

            {!allDone ? (
              <>
                <div className="text-sm mt-2 text-emerald-800">
                  Complete all Level 1 drills to unlock Level 2.
                </div>
                {missingTitles.length > 0 && (
                  <div className="mt-2 text-xs text-gray-700">
                    Remaining: {missingTitles.join(", ")}
                  </div>
                )}
                <button 
                  onClick={onDoRemaining}
                  className="mt-3 w-full py-3 rounded-2xl border border-gray-300 active:scale-95"
                >
                  Do Remaining Level 1 Drills
                </button>
              </>
            ) : (
              <button 
                onClick={onContinueL2}
                className="mt-3 w-full py-3 rounded-2xl bg-emerald-600 text-white active:scale-95"
              >
                Continue to Level 2 Drills
              </button>
            )}
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={onNewTest}
            className="py-3 rounded-2xl border border-gray-300 active:scale-95"
          >
            New Test
          </button>
          <button 
            onClick={onHistory}
            className="py-3 rounded-2xl bg-emerald-600 text-white active:scale-95"
          >
            See History
          </button>
        </div>
      </main>
    </div>
  );
}