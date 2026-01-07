// src/components/layout/AppHeader.jsx
import React from 'react';
import { toRenderableText } from '../../utils/validation';
import { initials } from '../../utils/formatters';

export default function AppHeader({ title, onBack, profile, onProfile }) {
  return (
    <div className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-gray-200">
      <div className="mx-auto max-w-md px-4 py-3 flex items-center gap-3">
        {onBack ? (
          <button 
            onClick={onBack} 
            className="p-2 rounded-xl border border-gray-200 active:scale-95" 
            aria-label="Back"
          >
            ←
          </button>
        ) : (
          <div className="w-8" />
        )}
        
        <h1 className="text-lg font-semibold flex-1">
          {toRenderableText(title, "KHEL SAARTHI")}
        </h1>
        
        {profile && (
          <button 
            onClick={onProfile} 
            className="flex items-center gap-2 active:scale-95"
          >
            <div className="text-sm font-medium hidden sm:block truncate max-w-[100px]">
              {toRenderableText(profile.name, "Profile")}
            </div>
            <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden grid place-items-center">
              {profile.photoUrl ? (
                <img 
                  src={profile.photoUrl} 
                  className="w-full h-full object-cover" 
                  alt="Profile" 
                />
              ) : (
                <span className="text-xs">
                  {initials(toRenderableText(profile.name, "A"))}
                </span>
              )}
            </div>
          </button>
        )}
      </div>
    </div>
  );
}