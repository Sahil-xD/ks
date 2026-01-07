// src/components/screens/SubmittedL2Screen.jsx
import React from 'react';
import AppHeader from '../layout/AppHeader';

export default function SubmittedL2Screen({ athlete, profile, onProfile, onHistory, onBackToL1 }) {
  return (
    <div className="min-h-dvh bg-white">
      <AppHeader 
        title="Submission Received"
        onBack={onBackToL1}
        profile={profile}
        onProfile={onProfile}
      />
      <main className="mx-auto max-w-md px-4 py-6 space-y-4">
        <div className="rounded-2xl border border-gray-200 p-4 bg-emerald-50">
          <div className="font-semibold">Level 2 drills submitted to SAI</div>
          <div className="text-sm text-emerald-700 mt-1">
            Final SAI scorecard will be available in ~7 days (demo).
          </div>
        </div>
        
        <button 
          onClick={onHistory}
          className="w-full py-3 rounded-2xl border border-gray-300 active:scale-95"
        >
          View History
        </button>
        
        <button 
          onClick={onBackToL1}
          className="w-full py-3 rounded-2xl bg-emerald-600 text-white active:scale-95"
        >
          Back to Level 1
        </button>
      </main>
    </div>
  );
}