// src/components/screens/SaiGateScreen.jsx
import React from 'react';
import AppHeader from '../layout/AppHeader';
import { LEVEL_2_DRILLS } from '../../config/defaults';

export default function SaiGateScreen({ result, profile, onBack, onProfile, onStartL2 }) {
  return (
    <div className="min-h-dvh bg-white">
      <AppHeader 
        title="SAI – Eligibility" 
        onBack={onBack}
        profile={profile}
        onProfile={onProfile}
      />
      <main className="mx-auto max-w-md px-4 py-5 space-y-5">
        <div className="rounded-2xl border border-gray-200 p-4 bg-emerald-50">
          <div className="font-semibold">
            L1 Percentile (SAI): {result.sai?.l1Percentile ?? 85}th
          </div>
          <div className="text-sm mt-1 text-emerald-700 font-medium">
            Eligible for Level 2
          </div>
        </div>
        
        <div className="rounded-2xl border border-gray-200 p-4">
          <div className="font-semibold mb-2">Level 2 – Football Drills</div>
          <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
            {LEVEL_2_DRILLS.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <button 
            onClick={onStartL2}
            className="mt-3 w-full py-3 rounded-2xl bg-emerald-600 text-white active:scale-95"
          >
            Start Level 2 Uploads
          </button>
        </div>
      </main>
    </div>
  );
}