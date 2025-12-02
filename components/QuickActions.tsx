import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Card } from './Card';

interface QuickAction {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  color?: string;
  badge?: number;
}

interface QuickActionsProps {
  actions: QuickAction[];
  title?: string;
}

export function QuickActions({ actions, title = 'Quick Actions' }: QuickActionsProps) {
  return (
    <Card>
      <h3 className="text-[#0038A8] mb-4">{title}</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={index}
              onClick={action.onClick}
              className="relative flex flex-col items-center gap-2 p-4 rounded-lg border-2 border-gray-200 hover:border-[#0038A8] hover:shadow-md transition-all group"
            >
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform"
                style={{ backgroundColor: `${action.color || '#0038A8'}20` }}
              >
                <Icon 
                  size={24} 
                  className="text-current"
                  style={{ color: action.color || '#0038A8' }}
                />
              </div>
              <span className="text-sm text-center text-gray-700 group-hover:text-[#0038A8] transition-colors">
                {action.label}
              </span>
              {action.badge !== undefined && action.badge > 0 && (
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#CE1126] text-white rounded-full flex items-center justify-center text-xs font-semibold">
                  {action.badge > 99 ? '99+' : action.badge}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </Card>
  );
}
