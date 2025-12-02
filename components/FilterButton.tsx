import React from 'react';
import { Filter, X } from 'lucide-react';

interface FilterOption {
  label: string;
  value: string;
}

interface FilterButtonProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: FilterOption[];
  hasActiveFilter?: boolean;
}

export function FilterButton({ label, value, onChange, options, hasActiveFilter }: FilterButtonProps) {
  const displayLabel = options.find(opt => opt.value === value)?.label || label;
  const isFiltered = value !== 'all' && value !== '';

  return (
    <div className="relative inline-block">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`appearance-none pl-10 pr-8 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8] cursor-pointer transition-all ${
          isFiltered 
            ? 'border-[#0038A8] bg-[#0038A8]/5 text-[#0038A8]' 
            : 'border-gray-300 bg-white text-gray-700'
        }`}
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <Filter 
        size={16} 
        className={`absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${
          isFiltered ? 'text-[#0038A8]' : 'text-gray-400'
        }`} 
      />
      {hasActiveFilter && (
        <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#CE1126] rounded-full"></div>
      )}
    </div>
  );
}
