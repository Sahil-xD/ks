// src/components/screens/Level2Screen.jsx
import React from 'react';
import AppHeader from '../layout/AppHeader';

export default function Level2Screen({ 
  athlete, 
  profile, 
  drills, 
  uploads, 
  onBack, 
  onProfile, 
  onUpload, 
  onSubmit 
}) {
  return (
    <div className="min-h-dvh bg-white">
      <AppHeader 
        title="Level 2 – Uploads"
        onBack={onBack}
        profile={profile}
        onProfile={onProfile}
      />
      <main className="mx-auto max-w-md px-4 py-5 space-y-5">
        {drills.map((label) => (
          <div key={label} className="rounded-2xl border border-gray-200 p-4 bg-gray-50">
            <div className="font-semibold text-sm">{label}</div>
            <label className="block mt-3">
              <div className="w-full rounded-2xl border border-dashed border-gray-300 p-4 text-center cursor-pointer active:scale-[.99]">
                <div className="text-sm font-medium">Upload video</div>
                <div className="text-xs text-gray-500">MP4 / MOV / WEBM</div>
              </div>
              <input 
                type="file" 
                accept="video/*" 
                className="hidden"
                onChange={(e) => onUpload(label, e.target.files?.[0] || null)} 
              />
            </label>
            {uploads[label] && (
              <div className="mt-2 text-xs text-gray-600 truncate">
                🎥 {uploads[label].name}
              </div>
            )}
          </div>
        ))}
        <button 
          onClick={onSubmit}
          className="w-full py-3 rounded-2xl bg-emerald-600 text-white active:scale-95"
        >
          Submit to SAI
        </button>
      </main>
    </div>
  );
}