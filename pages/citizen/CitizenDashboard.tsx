import React, { useState, useEffect } from 'react';
import { ReportCard } from '../../components/ReportCard';
import { PageHeader } from '../../components/PageHeader';
import { StatCard } from '../../components/StatCard';
import { QuickActions } from '../../components/QuickActions';
import { EmptyState } from '../../components/EmptyState';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { reportDB, notificationDB } from '../../utils/supabase/database';
import { authService } from '../../utils/supabase/auth';
import { Report, Notification } from '../../types';
import { PlusCircle, FileText, Clock, CheckCircle, Bell, TrendingUp } from 'lucide-react';

interface CitizenDashboardProps {
  onNavigate: (page: string, reportId?: string) => void;
}

export function CitizenDashboard({ onNavigate }: CitizenDashboardProps) {
  const [myReports, setMyReports] = useState<Report[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentUser] = useState(() => authService.getCurrentUser());

  useEffect(() => {
    async function loadData() {
      if (!currentUser) {
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);

        // Load user's reports
        const reports = await reportDB.getByUserId(currentUser.id);
        setMyReports(reports);

        // Load user's notifications
        const notifs = await notificationDB.getByUserId(currentUser.id);
        setNotifications(notifs);
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, [currentUser?.id]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  const pendingReports = myReports.filter(r => r.status === 'pending' || r.status === 'validated');
  const inProgressReports = myReports.filter(r => r.status === 'assigned' || r.status === 'in-progress');
  const resolvedReports = myReports.filter(r => r.status === 'resolved');
  const unreadNotifications = notifications.filter(n => !n.read).length;
  const recentReports = myReports.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title={`Welcome back, ${currentUser?.name || 'Citizen'}!`}
        description="Track your reports and help improve Quezon City"
        action={
          <Button onClick={() => onNavigate('submit')} size="lg">
            <PlusCircle size={20} className="inline mr-2" />
            Report Issue
          </Button>
        }
      />

      {/* Unread Notifications Alert */}
      {unreadNotifications > 0 && (
        <Card 
          className="border-l-4 border-[#CE1126] bg-red-50 cursor-pointer hover:shadow-lg transition-all"
          onClick={() => onNavigate('notifications')}
        >
          <div className="flex items-center gap-3">
            <Bell size={24} className="text-[#CE1126]" />
            <div className="flex-1">
              <h4 className="text-red-900 mb-1">You have {unreadNotifications} unread notification{unreadNotifications !== 1 ? 's' : ''}</h4>
              <p className="text-red-800 text-sm">Click to view updates on your reports</p>
            </div>
            <button className="text-red-900 hover:underline">
              View →
            </button>
          </div>
        </Card>
      )}

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          label="Total Reports"
          value={myReports.length}
          icon={FileText}
          color="#0038A8"
          trend={myReports.length > 0 ? '+' + myReports.length : undefined}
        />
        <StatCard
          label="Pending"
          value={pendingReports.length}
          icon={Clock}
          color="#FCD116"
        />
        <StatCard
          label="In Progress"
          value={inProgressReports.length}
          icon={TrendingUp}
          color="#0038A8"
        />
        <StatCard
          label="Resolved"
          value={resolvedReports.length}
          icon={CheckCircle}
          color="#28a745"
        />
      </div>

      {/* Quick Actions */}
      <QuickActions
        actions={[
          {
            label: 'Report New Issue',
            description: 'Submit a new infrastructure problem',
            icon: PlusCircle,
            color: '#0038A8',
            onClick: () => onNavigate('submit')
          },
          {
            label: 'My Reports',
            description: 'View all your submitted reports',
            icon: FileText,
            color: '#CE1126',
            onClick: () => onNavigate('my-reports')
          },
          {
            label: 'Notifications',
            description: `${unreadNotifications} unread updates`,
            icon: Bell,
            color: '#FCD116',
            onClick: () => onNavigate('notifications'),
            badge: unreadNotifications > 0 ? unreadNotifications : undefined
          }
        ]}
      />

      {/* Recent Reports */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-900">Recent Reports</h3>
          {myReports.length > 3 && (
            <Button variant="outline" onClick={() => onNavigate('my-reports')}>
              View All
            </Button>
          )}
        </div>

        {myReports.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="No reports yet"
            description="You haven't submitted any reports. Click the button below to report your first issue."
            action={
              <Button onClick={() => onNavigate('submit')}>
                <PlusCircle size={18} className="inline mr-2" />
                Report Your First Issue
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
            {recentReports.map(report => (
              <ReportCard
                key={report.id}
                report={report}
                onClick={() => onNavigate('report-details', report.id)}
                showActions={false}
              />
            ))}
          </div>
        )}
      </div>

      {/* Tips Card */}
      <Card className="bg-gradient-to-r from-[#0038A8] to-[#0052D4]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1 text-white">
            <h4 className="text-white mb-2">💡 Helpful Tips</h4>
            <p className="text-white/90 text-sm sm:text-base">
              Take clear photos, provide exact locations, and describe the issue in detail for faster resolution.
            </p>
          </div>
          <Button variant="secondary" onClick={() => onNavigate('submit')}>
            Report Issue
          </Button>
        </div>
      </Card>
    </div>
  );
}