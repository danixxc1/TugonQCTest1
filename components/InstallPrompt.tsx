import React from 'react';
import { Download, X } from 'lucide-react';

interface InstallPromptProps {
  onInstall: () => void;
  onDismiss: () => void;
}

export function InstallPrompt({ onInstall, onDismiss }: InstallPromptProps) {
  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-sm bg-white rounded-lg shadow-2xl p-6 z-50 border-2 border-[#0038A8]">
      <button
        onClick={onDismiss}
        className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
      >
        <X size={20} />
      </button>

      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-[#FCD116] rounded-full flex items-center justify-center flex-shrink-0">
          <Download size={24} className="text-[#0038A8]" />
        </div>
        
        <div className="flex-1">
          <h4 className="text-[#0038A8] mb-2">Install TugonQC</h4>
          <p className="text-gray-600 text-sm mb-4">
            Install our app for quick access and offline functionality.
          </p>
          <div className="flex gap-2">
            <button
              onClick={onInstall}
              className="px-4 py-2 bg-[#0038A8] text-white rounded-lg hover:bg-[#002a75] transition-colors text-sm"
            >
              Install
            </button>
            <button
              onClick={onDismiss}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
            >
              Not Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
