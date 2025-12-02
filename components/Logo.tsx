import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  variant?: 'color' | 'white';
}

export function Logo({ size = 'md', showText = true, variant = 'color' }: LogoProps) {
  const sizeConfig = {
    sm: { container: 'h-8', text: 'text-lg', seal: 'w-8 h-8' },
    md: { container: 'h-12', text: 'text-2xl', seal: 'w-12 h-12' },
    lg: { container: 'h-16', text: 'text-3xl', seal: 'w-16 h-16' },
    xl: { container: 'h-20', text: 'text-4xl', seal: 'w-20 h-20' }
  };

  const config = sizeConfig[size];
  const textColor = variant === 'white' ? 'text-white' : 'text-[#0038A8]';

  return (
    <div className={`flex items-center gap-3 ${config.container}`}>
      {/* Official QC Seal - SVG placeholder */}
      <div className={`relative ${config.seal} flex-shrink-0 bg-[#0038A8] rounded-full flex items-center justify-center`}>
        <span className="text-white font-bold text-lg">QC</span>
      </div>
      
      {showText && (
        <div className="flex flex-col leading-tight">
          <span className={`${config.text} ${textColor} font-['Poppins'] font-semibold tracking-tight`}>
            TugonQC
          </span>
          {size !== 'sm' && (
            <span className={`text-xs ${variant === 'white' ? 'text-white/80' : 'text-gray-600'}`}>
              Citizen Report System
            </span>
          )}
        </div>
      )}
    </div>
  );
}