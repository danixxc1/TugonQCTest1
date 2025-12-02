import React from 'react';
import { RefreshCw } from 'lucide-react';
import { Button } from './Button';

interface UpdatePromptProps {
  onUpdate: () => void;
  onDismiss: () => void;
}

export function UpdatePrompt({ onUpdate, onDismiss }: UpdatePromptProps) {
  return (
    <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-2xl p-6 max-w-sm z-50 border-2 border-[#0038A8]">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-[#0038A8] rounded-full flex items-center justify-center flex-shrink-0">
          <RefreshCw size={24} className="text-white" />
        </div>
        
        <div className="flex-1">
          <h3 className="text-gray-900 mb-2">Update Available</h3>
          <p className="text-sm text-gray-600 mb-4">
            A new version of TugonQC is available. Update now to get the latest features and improvements.
          </p>
          
          <div className="flex gap-2">
            <Button onClick={onUpdate} className="text-sm">
              Update Now
            </Button>
            <Button variant="secondary" onClick={onDismiss} className="text-sm">
              Later
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
