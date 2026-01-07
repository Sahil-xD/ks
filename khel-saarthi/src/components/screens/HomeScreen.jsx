// src/components/screens/HomeScreen.jsx
import React from 'react';
import AppHeader from '../layout/AppHeader';
import { toRenderableText, isNonEmptyString, isMetricKind } from '../../utils/validation';

export default function HomeScreen({ 
  athlete, 
  profile, 
  testsCatalog, 
  l1Progress,
  testIds,
  onBack, 
  onProfile, 
  onSelectTest,
  onHistory 
}) {
  const completedCount = Object.keys(l1Progress[athlete] || {}).length;

  return (
    <div className="min-h-dvh bg-white">
      <AppHeader 
        title="Level 1 – Pick a Test"
        profile={profile || { name: athlete, gender: "", age: null }}
        onProfile={onProfile}
        onBack={onBack}
      />
      <main className="mx-auto max-w-md px-4 py-5 space-y-5">
        <div className="flex items-center justify-between">
          <div className="text-sm">
            <div className="text-gray-500">Athlete</div>
            <div className="font-semibold">{toRenderableText(athlete, "Athlete")}</div>
          </div>
          <button 
            onClick={onHistory}
            className="text-sm px-3 py-2 rounded-xl border border-gray-300 active:scale-95"
          >
            History
          </button>
        </div>

        <div className="text-xs text-gray-600">
          Progress: {completedCount} / {testIds.length} completed
        </div>

        <div className="grid grid-cols-1 gap-3">
          {Array.isArray(testsCatalog) && testsCatalog
            .filter((t) => 
              t && 
              isNonEmptyString(t.id) && 
              isNonEmptyString(t.title) && 
              isNonEmptyString(t.desc) && 
              isMetricKind(t.metric)
            )
            .map((t) => (
              <button 
                key={t.id} 
                onClick={() => onSelectTest(t.id)}
                className="text-left p-4 rounded-2xl border border-gray-200 active:scale-[.99] bg-gray-50 hover:bg-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{toRenderableText(t.icon, "")}</div>
                  <div>
                    <div className="font-semibold">{toRenderableText(t.title, "Test")}</div>
                    <div className="text-sm text-gray-600">{toRenderableText(t.desc, "")}</div>
                  </div>
                  <div className="ml-auto">
                    {l1Progress[athlete]?.[t.id] && (
                      <span className="text-[11px] px-2 py-1 rounded-lg bg-emerald-100 text-emerald-800">
                        ✓ Done
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
        </div>
      </main>
    </div>
  );
}