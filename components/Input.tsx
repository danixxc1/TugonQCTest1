import React from 'react';

interface InputProps {
  label?: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
  error?: string;
}

export function Input({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  required = false,
  disabled = false,
  error
}: InputProps) {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label className="text-gray-700">
          {label} {required && <span className="text-[#E63946]">*</span>}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        disabled={disabled}
        className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8] disabled:bg-gray-100 disabled:cursor-not-allowed"
      />
      {error && <span className="text-[#E63946] text-sm">{error}</span>}
    </div>
  );
}
