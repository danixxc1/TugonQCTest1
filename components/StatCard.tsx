import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color?: string;
  onClick?: () => void;
  subtitle?: string;
}

export function StatCard({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  color = '#0038A8',
  onClick,
  subtitle
}: StatCardProps) {
  const clickableClasses = onClick 
    ? 'cursor-pointer hover:shadow-xl transition-all hover:scale-[1.02]'
    : '';

  return (
    <div 
      className={`rounded-lg shadow-sm p-6 relative overflow-hidden ${clickableClasses}`}
      onClick={onClick}
      style={{ 
        background: `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)` 
      }}
    >
      <div className="relative z-20">
        <div className="flex items-center justify-between mb-3">
          <div className="flex-1 pr-3">
            <p className="text-white text-sm mb-2 font-medium">{title}</p>
            <div className="text-white text-4xl mb-1" style={{ fontWeight: 700, lineHeight: '1.1' }}>
              {value}
            </div>
            {subtitle && (
              <p className="text-white/95 text-xs mt-1">{subtitle}</p>
            )}
          </div>
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm flex-shrink-0 shadow-lg">
            <Icon size={32} className="text-white" strokeWidth={2} />
          </div>
        </div>
        
        {trend && (
          <div className="flex items-center gap-1.5 text-white text-sm pt-2 border-t border-white/20">
            {trend.isPositive ? (
              <TrendingUp size={16} className="text-white" />
            ) : (
              <TrendingDown size={16} className="text-white" />
            )}
            <span className="font-semibold">
              {trend.isPositive ? '+' : ''}{trend.value}%
            </span>
            <span className="text-white/90 text-xs">vs last month</span>
          </div>
        )}
      </div>

      {/* Decorative circles */}
      <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl z-0"></div>
      <div className="absolute -right-6 -bottom-6 w-40 h-40 bg-white/10 rounded-full blur-2xl z-0"></div>
    </div>
  );
}
