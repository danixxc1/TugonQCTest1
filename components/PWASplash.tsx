import React from 'react';
import { Logo } from './Logo';

export function PWASplash() {
  return (
    <div className="fixed inset-0 bg-[#0038A8] flex items-center justify-center z-50">
      <div className="text-center">
        <div className="mb-8">
          <Logo size="lg" />
        </div>
        
        <div className="flex flex-col items-center gap-3">
          <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
          <p className="text-white text-lg">Loading TugonQC...</p>
        </div>

        <div className="mt-12 text-white/80 text-sm">
          <p>Empowering citizens to build a better Quezon City</p>
        </div>
      </div>
    </div>
  );
}
