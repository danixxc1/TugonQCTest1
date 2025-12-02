import React from 'react';
import { WifiOff } from 'lucide-react';
import { Logo } from './Logo';

export function OfflineScreen() {
  return (
    <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="flex justify-center mb-8">
          <Logo size="lg" />
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <WifiOff size={48} className="text-gray-400" />
          </div>

          <h2 className="text-[#0038A8] mb-4">You are offline</h2>
          
          <p className="text-gray-600 mb-6">
            You're currently not connected to the internet. Some features may not be available, 
            but you can still view previously loaded content.
          </p>

          <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded-lg text-sm">
            <p>TugonQC will automatically reconnect when your connection is restored.</p>
          </div>

          <button
            onClick={() => window.location.reload()}
            className="mt-6 bg-[#0038A8] text-white px-6 py-3 rounded-lg hover:bg-[#002d7f] transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
}
