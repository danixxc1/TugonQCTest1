import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Button } from './Button';
import { Card } from './Card';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  secondary?: boolean;
}

export function EmptyState({ 
  icon: Icon, 
  title, 
  description, 
  actionLabel, 
  onAction,
  secondary = false 
}: EmptyStateProps) {
  return (
    <Card className="text-center py-12">
      <div className="flex flex-col items-center max-w-md mx-auto">
        <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 ${
          secondary ? 'bg-gray-100' : 'bg-[#0038A8]/10'
        }`}>
          <Icon 
            size={40} 
            className={secondary ? 'text-gray-400' : 'text-[#0038A8]'}
          />
        </div>
        <h4 className="text-gray-900 mb-2">{title}</h4>
        <p className="text-gray-600 mb-6">{description}</p>
        {actionLabel && onAction && (
          <Button onClick={onAction}>
            {actionLabel}
          </Button>
        )}
      </div>
    </Card>
  );
}
