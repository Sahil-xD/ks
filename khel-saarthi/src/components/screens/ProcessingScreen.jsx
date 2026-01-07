// src/components/screens/ProcessingScreen.jsx
import React from 'react';
import AppHeader from '../layout/AppHeader';
import { toRenderableText } from '../../utils/validation';

export default function ProcessingScreen({ testTitle, fileName }) {
  return (
    <div className="min-h-dvh bg-white">
      <AppHeader title="Processing…" />
      <main className="mx-auto max-w-md px-4 py-10">
        <div className="mx-auto w-40 h-40 rounded-full border-8 border-emerald-100 grid place-items-center animate-pulse">
          <div className="w-24 h-24 rounded-full border-8 border-emerald-200" />
        </div>
        <div className="text-center mt-6">
          <div className="font-semibold">Analyzing {toRenderableText(testTitle, "Test")}</div>
          <div className="text-sm text-gray-600 mt-1">{toRenderableText(fileName, "video.webm")}</div>
          <div className="text-xs text-gray-500 mt-3">
            AI: estimating reps/time, consistency & flags…
          </div>
        </div>
      </main>
    </div>
  );
}