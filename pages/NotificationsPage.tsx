import React from 'react';
import { Card } from '../components/Card';
import { Notification } from '../types';
import { Bell, Clock } from 'lucide-react';

interface NotificationsPageProps {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onNavigate: (page: string, reportId?: string) => void;
}

export function NotificationsPage({ notifications, onMarkAsRead, onNavigate }: NotificationsPageProps) {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-[#0038A8]">Notifications</h1>
        <p className="text-gray-600 mt-2">
          Stay updated on your report status
        </p>
      </div>

      {notifications.length > 0 ? (
        <div className="space-y-4">
          {notifications.map((notification) => (
            <Card
              key={notification.id}
              padding="md"
              className={`${!notification.read ? 'border-l-4 border-[#0038A8]' : ''} cursor-pointer hover:shadow-lg transition-shadow`}
              onClick={() => {
                onMarkAsRead(notification.id);
                onNavigate('report-details', notification.reportId);
              }}
            >
              <div className="flex gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                  !notification.read ? 'bg-[#0038A8]' : 'bg-gray-200'
                }`}>
                  <Bell size={20} className={!notification.read ? 'text-white' : 'text-gray-500'} />
                </div>

                <div className="flex-1 min-w-0">
                  <p className={`${!notification.read ? 'text-gray-900' : 'text-gray-600'} mb-2`}>
                    {notification.message}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock size={14} />
                    <span>{new Date(notification.timestamp).toLocaleString()}</span>
                  </div>
                </div>

                {!notification.read && (
                  <div className="w-3 h-3 bg-[#0038A8] rounded-full flex-shrink-0" />
                )}
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <div className="text-center py-12">
            <Bell size={48} className="text-gray-300 mx-auto mb-4" />
            <h3 className="text-gray-600 mb-2">No notifications</h3>
            <p className="text-gray-500">You're all caught up!</p>
          </div>
        </Card>
      )}
    </div>
  );
}
