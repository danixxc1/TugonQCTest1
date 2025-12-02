import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'yellow' | 'success' | 'outline';
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  type = 'button',
  fullWidth = false,
  disabled = false,
  loading = false,
  size = 'md',
  className = ''
}: ButtonProps) {
  const baseClasses = 'rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md inline-flex items-center justify-center gap-2';
  
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3',
    lg: 'px-8 py-4 text-lg'
  };

  const variantClasses = {
    primary: 'bg-[#0038A8] text-white hover:bg-[#002a75] active:bg-[#001f5c]',
    secondary: 'bg-[#CE1126] text-white hover:bg-[#a00e1e] active:bg-[#800b17]',
    danger: 'bg-[#CE1126] text-white hover:bg-[#a00e1e] active:bg-[#800b17]',
    yellow: 'bg-[#FCD116] text-[#0038A8] hover:bg-[#e6bd00] active:bg-[#cca300] border-2 border-[#FCD116]',
    success: 'bg-[#28a745] text-white hover:bg-[#218838] active:bg-[#1c6e30]',
    outline: 'bg-white text-gray-700 border-2 border-gray-300 hover:border-[#0038A8] hover:text-[#0038A8]'
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${widthClass} ${className}`}
    >
      {loading && <Loader2 size={18} className="animate-spin" />}
      {children}
    </button>
  );
}