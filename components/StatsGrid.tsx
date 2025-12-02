import React from 'react';
import { LucideIcon } from 'lucide-react';

interface Stat {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  color?: string;
  change?: {
    value: number;
    isPositive: boolean;
  };
}

interface StatsGridProps {
  stats: Stat[];
  columns?: 2 | 3 | 4;
}

export function StatsGrid({ stats, columns = 4 }: StatsGridProps) {
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
  };

  return (
    <div className={`grid ${gridCols[columns]} gap-4`}>
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                {stat.change && (
                  <p className={`text-xs mt-1 ${
                    stat.change.isPositive ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change.isPositive ? '↑' : '↓'} {Math.abs(stat.change.value)}% from last period
                  </p>
                )}
              </div>
              {Icon && (
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: stat.color ? `${stat.color}20` : '#0038A820' }}
                >
                  <Icon size={20} style={{ color: stat.color || '#0038A8' }} />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
