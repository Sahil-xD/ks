// src/components/screens/HistoryScreen.jsx
import React from 'react';
import AppHeader from '../layout/AppHeader';
import { formatTime } from '../../utils/formatters';
import { toRenderableText } from '../../utils/validation';

export default function HistoryScreen({ athlete, profile, history, onBack, onProfile }) {
  const list = history.filter((h) => h.athlete === athlete).reverse();

  return (
    <div className="min-h-dvh bg-white">
      <AppHeader 
        title="History" 
        onBack={onBack}
        profile={profile}
        onProfile={onProfile}
      />
      <main className="mx-auto max-w-md px-4 py-5 space-y-4">
        {list.length === 0 ? (
          <div className="text-center text-sm text-gray-600">No sessions yet.</div>
        ) : (
          list.map((r) => (
            <div key={r.id} className="rounded-2xl border border-gray-200 p-4 bg-gray-50">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-gray-600">{toRenderableText(r.testTitle, "Test")}</div>
                  <div className="font-semibold text-sm">{formatTime(r.createdAt)}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-600">Result</div>
                  <div className="font-bold">
                    {r.metrics.value} {toRenderableText(r.metrics.unit, "")}
                  </div>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2 text-center">
                {r.stageBreakdown.map((s) => (
                  <div key={s.stage} className="rounded-xl bg-white border border-gray-200 p-2">
                    <div className="text-[10px] text-gray-500">
                      {toRenderableText(s.stage.split(" ")[0], "Stage")}
                    </div>
                    <div className="text-sm font-semibold">
                      {s.stage === "Consistency" ? `${s.score}%` : `${s.score}/100`}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
}