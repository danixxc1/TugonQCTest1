import React, { useState, useEffect } from 'react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { notificationDB } from '../../utils/supabase/database';
import { authService } from '../../utils/supabase/auth';
import { Notification } from '../../types';
import { Bell, BellOff, CheckCheck, Info, CheckCircle, AlertCircle, AlertTriangle, X } from 'lucide-react';

interface NotificationsProps {
  onNavigate: (page: string, reportId?: string) => void;
}

export function Notifications({ onNavigate }: NotificationsProps) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [showAlertModal, setShowAlertModal] = useState(false);
  const currentUser = authService.getCurrentUser();

  useEffect(() => {
    loadNotifications();
  }, [currentUser]);

  // Show alert modal if there are unread notifications (only once on mount)
  useEffect(() => {
    if (!isLoading && notifications.length > 0) {
      const unreadCount = notifications.filter(n => !n.read).length;
      if (unreadCount > 0) {
        setShowAlertModal(true);
        // Auto-dismiss after 5 seconds
        const timer = setTimeout(() => {
          setShowAlertModal(false);
        }, 5000);
        return () => clearTimeout(timer);
      }
    }
  }, [isLoading, notifications]);

  async function loadNotifications() {
    if (!currentUser) return;

    try {
      const data = await notificationDB.getByUserId(currentUser.id);
      setNotifications(data);
    } catch (error) {
      console.error('Error loading notifications:', error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleMarkAsRead(id: string) {
    try {
      await notificationDB.markAsRead(id);
      setNotifications(notifications.map(n =>
        n.id === id ? { ...n, read: true } : n
      ));
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  }

  async function handleMarkAllAsRead() {
    if (!currentUser) return;

    try {
      await notificationDB.markAllAsRead(currentUser.id);
      setNotifications(notifications.map(n => ({ ...n, read: true })));
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
    }
  }

  function handleNotificationClick(notification: Notification) {
    if (!notification.read) {
      handleMarkAsRead(notification.id);
    }
    
    if (notification.reportId) {
      onNavigate('report-details', notification.reportId);
    }
  }

  function getNotificationIcon(type: string) {
    switch (type) {
      case 'success':
        return <CheckCircle size={20} className="text-green-600" />;
      case 'warning':
        return <AlertTriangle size={20} className="text-yellow-600" />;
      case 'error':
        return <AlertCircle size={20} className="text-red-600" />;
      default:
        return <Info size={20} className="text-[#0038A8]" />;
    }
  }

  function getNotificationColor(type: string) {
    switch (type) {
      case 'success':
        return 'border-l-green-500 bg-green-50';
      case 'warning':
        return 'border-l-yellow-500 bg-yellow-50';
      case 'error':
        return 'border-l-red-500 bg-red-50';
      default:
        return 'border-l-[#0038A8] bg-blue-50';
    }
  }

  function formatTimestamp(date: Date) {
    const now = new Date();
    const notifDate = new Date(date);
    const diffMs = now.getTime() - notifDate.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
    
    return notifDate.toLocaleDateString();
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  const filteredNotifications = filter === 'unread'
    ? notifications.filter(n => !n.read)
    : notifications;

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-[#0038A8] mb-2">Notifications</h1>
          <p className="text-gray-600">
            {unreadCount > 0 
              ? `You have ${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}`
              : 'You\'re all caught up!'}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" onClick={handleMarkAllAsRead}>
            <CheckCheck size={20} className="mr-2" />
            Mark All as Read
          </Button>
        )}
      </div>

      {/* Filters */}
      <Card>
        <div className="flex gap-2">
          <Button
            variant={filter === 'all' ? 'primary' : 'outline'}
            onClick={() => setFilter('all')}
          >
            All ({notifications.length})
          </Button>
          <Button
            variant={filter === 'unread' ? 'primary' : 'outline'}
            onClick={() => setFilter('unread')}
          >
            Unread ({unreadCount})
          </Button>
        </div>
      </Card>

      {/* Notifications List */}
      {filteredNotifications.length === 0 ? (
        <EmptyState
          icon={filter === 'unread' ? BellOff : Bell}
          title={filter === 'unread' ? "No unread notifications" : "No notifications yet"}
          description={
            filter === 'unread'
              ? "All your notifications have been read."
              : "You haven't received any notifications yet. Submit a report to get started!"
          }
          action={
            filter === 'unread' ? (
              <Button onClick={() => setFilter('all')}>
                View All Notifications
              </Button>
            ) : (
              <Button onClick={() => onNavigate('submit')}>
                Submit a Report
              </Button>
            )
          }
        />
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map(notification => (
            <Card
              key={notification.id}
              className={`border-l-4 ${getNotificationColor(notification.type)} ${
                !notification.read ? 'shadow-md' : ''
              } ${notification.reportId ? 'cursor-pointer hover:shadow-lg transition-shadow' : ''}`}
              onClick={() => handleNotificationClick(notification)}
            >
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className={`text-gray-900 ${!notification.read ? 'font-semibold' : ''}`}>
                      {notification.title}
                    </h4>
                    {!notification.read && (
                      <span className="flex-shrink-0 w-2 h-2 bg-[#CE1126] rounded-full mt-1.5" />
                    )}
                  </div>
                  <p className="text-gray-700 text-sm mt-1">
                    {notification.message}
                  </p>
                  <p className="text-gray-500 text-xs mt-2">
                    {formatTimestamp(notification.timestamp)}
                  </p>
                </div>
              </div>
              {notification.reportId && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <button
                    className="text-sm text-[#0038A8] hover:underline"
                    onClick={() => handleNotificationClick(notification)}
                  >
                    View Report →
                  </button>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      {/* Alert Modal for New Notifications */}
      {showAlertModal && unreadCount > 0 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowAlertModal(false)}
          />
          
          {/* Modal Content */}
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-slideUp">
            {/* Header with gradient */}
            <div className="bg-gradient-to-r from-[#0038A8] to-[#002a75] p-6 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FCD116]/10 rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#CE1126]/10 rounded-full blur-2xl" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30">
                      <Bell size={24} className="text-white animate-pulse" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-lg">New Notifications!</h3>
                      <p className="text-white/80 text-sm">You have updates on your reports</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowAlertModal(false)}
                    className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
                  >
                    <X size={20} className="text-white" />
                  </button>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-6">
              {/* Unread count badge */}
              <div className="flex items-center justify-center mb-4">
                <div className="bg-[#CE1126] text-white px-6 py-3 rounded-full shadow-lg">
                  <span className="text-2xl font-bold">{unreadCount}</span>
                  <span className="ml-2 text-sm">unread notification{unreadCount !== 1 ? 's' : ''}</span>
                </div>
              </div>

              {/* Recent notifications preview */}
              <div className="space-y-2 mb-4">
                {notifications.filter(n => !n.read).slice(0, 3).map(notification => (
                  <div 
                    key={notification.id}
                    className={`p-3 rounded-lg border-l-4 ${getNotificationColor(notification.type)} text-sm`}
                  >
                    <div className="flex items-start gap-2">
                      {getNotificationIcon(notification.type)}
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{notification.title}</p>
                        <p className="text-gray-600 text-xs mt-0.5 line-clamp-1">{notification.message}</p>
                      </div>
                    </div>
                  </div>
                ))}
                {unreadCount > 3 && (
                  <p className="text-center text-sm text-gray-500 pt-2">
                    + {unreadCount - 3} more notification{unreadCount - 3 !== 1 ? 's' : ''}
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  fullWidth
                  onClick={() => {
                    setShowAlertModal(false);
                    setFilter('unread');
                  }}
                  className="bg-[#0038A8] hover:bg-[#002a75]"
                >
                  View All
                </Button>
                <Button
                  fullWidth
                  variant="outline"
                  onClick={() => setShowAlertModal(false)}
                >
                  Dismiss
                </Button>
              </div>
            </div>

            {/* Decorative bottom stripe */}
            <div className="h-2 bg-gradient-to-r from-[#0038A8] via-[#CE1126] to-[#FCD116]" />
          </div>
        </div>
      )}
    </div>
  );
}