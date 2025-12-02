import React from 'react';
import { Card } from './Card';
import { Clock } from 'lucide-react';

export interface Activity {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  icon?: React.ReactNode;
  color?: string;
}

interface ActivityFeedProps {
  activities: Activity[];
  title?: string;
  maxItems?: number;
}

export function ActivityFeed({ activities, title = 'Recent Activity', maxItems = 10 }: ActivityFeedProps) {
  const displayedActivities = activities.slice(0, maxItems);

  return (
    <Card>
      <h3 className="text-[#0038A8] mb-4">{title}</h3>
      <div className="space-y-4">
        {displayedActivities.map((activity, index) => (
          <div key={activity.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <div 
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: activity.color ? `${activity.color}20` : '#0038A820' }}
              >
                {activity.icon || <Clock size={14} style={{ color: activity.color || '#0038A8' }} />}
              </div>
              {index < displayedActivities.length - 1 && (
                <div className="w-0.5 flex-1 bg-gray-200 mt-2"></div>
              )}
            </div>
            <div className="flex-1 pb-4">
              <h4 className="text-sm font-medium text-gray-900 mb-1">{activity.title}</h4>
              <p className="text-sm text-gray-600 mb-1">{activity.description}</p>
              <p className="text-xs text-gray-500">{activity.timestamp}</p>
            </div>
          </div>
        ))}
        {displayedActivities.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Clock size={32} className="mx-auto mb-2 text-gray-300" />
            <p className="text-sm">No recent activity</p>
          </div>
        )}
      </div>
    </Card>
  );
}
