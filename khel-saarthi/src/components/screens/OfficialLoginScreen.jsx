// src/components/screens/OfficialLoginScreen.jsx
import React from 'react';
import AppHeader from '../layout/AppHeader';

export default function OfficialLoginScreen({ onBack }) {
  return (
    <div className="min-h-dvh bg-white">
      <AppHeader title="Official Login" onBack={onBack} />
      <main className="mx-auto max-w-md px-4 py-10 text-center text-gray-600">
        Official portal will be available soon.
      </main>
    </div>
  );
}