import React from 'react';

interface StatusFilterButtonProps {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}

export function StatusFilterButton({ label, count, active, onClick }: StatusFilterButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg border transition-all ${
        active
          ? 'bg-[#0038A8] text-white border-[#0038A8]'
          : 'bg-white text-gray-700 border-gray-300 hover:border-[#0038A8]'
      }`}
    >
      <span className="font-medium">{label}</span>
      {count > 0 && (
        <span
          className={`ml-2 px-2 py-0.5 text-xs rounded-full ${
            active
              ? 'bg-white/20 text-white'
              : 'bg-gray-100 text-gray-600'
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
}
