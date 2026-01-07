// src/components/screens/CandidateHubScreen.jsx
import React from 'react';
import AppHeader from '../layout/AppHeader';

export default function CandidateHubScreen({ profile, onProfile, onStart }) {
  return (
    <div className="min-h-dvh bg-[#FAFAF7]">
      <AppHeader 
        title="KHEL SAARTHI • SAI" 
        profile={profile}
        onProfile={onProfile} 
      />
      <main className="mx-auto max-w-md px-4 py-5 space-y-5">
        <div className="rounded-2xl bg-white border border-gray-200 p-4">
          <div className="font-semibold mb-2">Step 1: Verify identity</div>
          <div className="text-sm text-gray-600">(Demo) Face and ID match ✓</div>
        </div>
        
        <div className="rounded-2xl bg-white border border-gray-200 p-4">
          <div className="font-semibold mb-3">Tutorials – Recording Tips</div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {["Lighting & framing", "Keep phone stable", "Full body in frame", "Clear background"].map((t, i) => (
              <div key={i} className="rounded-xl border border-gray-200 p-3 bg-gray-50">
                🎬 {t}
              </div>
            ))}
          </div>
        </div>
        
        <div className="rounded-2xl bg-white border border-gray-200 p-4">
          <div className="font-semibold mb-3">How it works</div>
          <ol className="list-decimal pl-5 space-y-1 text-sm text-gray-700">
            <li>Level 1: Upload/Record short clips for core drills</li>
            <li>Wait for SAI scorecard (percentile)</li>
            <li>Level 2: Upload advanced drills</li>
            <li>SAI final scorecard after 7 days</li>
          </ol>
        </div>
        
        <button 
          onClick={onStart}
          className="w-full py-3 rounded-2xl bg-emerald-600 text-white active:scale-95"
        >
          Start Level 1
        </button>
      </main>
    </div>
  );
}