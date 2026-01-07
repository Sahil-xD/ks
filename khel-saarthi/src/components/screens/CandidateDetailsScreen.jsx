// src/components/screens/CandidateDetailsScreen.jsx
import React, { useState } from 'react';
import AppHeader from '../layout/AppHeader';
import { toRenderableText } from '../../utils/validation';

export default function CandidateDetailsScreen({ athleteName, onBack, onSave }) {
  const [gender, setGender] = useState("");
  const [age, setAge] = useState("");
  const [photoUrl, setPhotoUrl] = useState(null);

  function handlePhotoUpload(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setPhotoUrl(reader.result);
    reader.readAsDataURL(f);
  }

  function handleSave() {
    const profile = {
      name: athleteName,
      gender,
      age: age ? Number(age) : null,
      photoUrl: photoUrl || null
    };
    onSave(profile);
  }

  return (
    <div className="min-h-dvh bg-white">
      <AppHeader title="Candidate Details" onBack={onBack} />
      <main className="mx-auto max-w-md px-4 py-6 space-y-4">
        <div className="grid gap-3">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Name</label>
            <input 
              value={toRenderableText(athleteName, "Guest Athlete")} 
              disabled
              className="w-full rounded-2xl border border-gray-300 px-4 py-3 bg-gray-50" 
            />
          </div>
          
          <div>
            <label className="block text-sm text-gray-600 mb-1">Gender</label>
            <select 
              value={gender} 
              onChange={(e) => setGender(e.target.value)}
              className="w-full rounded-2xl border border-gray-300 px-4 py-3"
            >
              <option value="">Select</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm text-gray-600 mb-1">Age</label>
            <input 
              type="number" 
              inputMode="numeric" 
              placeholder="e.g., 18"
              value={age} 
              onChange={(e) => setAge(e.target.value)}
              className="w-full rounded-2xl border border-gray-300 px-4 py-3" 
            />
          </div>
          
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Profile Photo (optional)
            </label>
            <label className="block">
              <div className="w-full rounded-2xl border border-dashed border-gray-300 p-4 text-center cursor-pointer">
                Upload image
              </div>
              <input 
                type="file" 
                accept="image/*" 
                className="hidden"
                onChange={handlePhotoUpload} 
              />
            </label>
            {photoUrl && (
              <div className="mt-2 w-16 h-16 rounded-full overflow-hidden">
                <img src={photoUrl} className="w-full h-full object-cover" alt="Uploaded" />
              </div>
            )}
          </div>
        </div>
        
        <button 
          onClick={handleSave}
          className="w-full py-3 rounded-2xl bg-emerald-600 text-white active:scale-95"
        >
          Save & Continue
        </button>
      </main>
    </div>
  );
}