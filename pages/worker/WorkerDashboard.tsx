import React, { useState, useEffect } from 'react';
import { Card } from '../../components/Card';
import { PageHeader } from '../../components/PageHeader';
import { StatCard } from '../../components/StatCard';
import { QuickActions } from '../../components/QuickActions';
import { ActivityFeed, Activity } from '../../components/ActivityFeed';
import { StatusBadge } from '../../components/StatusBadge';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { reportDB, assignmentDB } from '../../utils/supabase/database';
import { authService } from '../../utils/supabase/auth';
import { Report } from '../../types';
import { ClipboardList, Clock, AlertTriangle, CheckCircle, Calendar, TrendingUp } from 'lucide-react';

interface WorkerDashboardProps {
  onNavigate: (page: string, reportId?: string) => void;
}

export function WorkerDashboard({ onNavigate }: WorkerDashboardProps) {
  const [myTasks, setMyTasks] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const currentUser = authService.getCurrentUser();

  useEffect(() => {
    async function loadMyTasks() {
      if (!currentUser) {
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        const allReports = await reportDB.getAll();
        // Filter reports assigned to this worker by ID
        const workerTasks = allReports.filter(r => r.assignedTo === currentUser.id);
        setMyTasks(workerTasks);
      } catch (error) {
        console.error('Error loading tasks:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadMyTasks();
  }, [currentUser?.id]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  const assignedTasks = myTasks.filter(r => r.status === 'assigned');
  const inProgressTasks = myTasks.filter(r => r.status === 'in-progress');
  const forReviewTasks = myTasks.filter(r => r.status === 'for-review');
  const completedTasks = myTasks.filter(r => r.status === 'resolved');

  // Create activity feed from task updates
  const recentActivities: Activity[] = myTasks
    .slice(0, 5)
    .map(task => ({
      id: task.id,
      title: `${task.id} - ${task.categoryName}`,
      description: task.address,
      timestamp: new Date(task.updatedAt).toLocaleString(),
      icon: <ClipboardList size={14} />,
      color: '#0038A8'
    }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Worker Dashboard"
        description="Manage your assigned tasks and track your progress"
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Assigned Tasks"
          value={assignedTasks.length}
          icon={ClipboardList}
          color="#0038A8"
          subtitle="Ready to start"
          onClick={() => onNavigate('my-tasks')}
        />
        <StatCard
          title="In Progress"
          value={inProgressTasks.length}
          icon={Clock}
          color="#FCD116"
          subtitle="Currently working"
        />
        <StatCard
          title="Completed"
          value={completedTasks.length}
          icon={CheckCircle}
          color="#28a745"
          subtitle="Successfully finished"
          onClick={() => onNavigate('task-history')}
        />
      </div>

      {/* Quick Actions */}
      <QuickActions
        title="Worker Actions"
        actions={[
          {
            icon: ClipboardList,
            label: 'My Tasks',
            onClick: () => onNavigate('my-tasks'),
            color: '#0038A8',
            badge: assignedTasks.length + inProgressTasks.length
          },
          {
            icon: Calendar,
            label: 'Task History',
            onClick: () => onNavigate('task-history'),
            color: '#28a745'
          },
          {
            icon: TrendingUp,
            label: 'Performance',
            onClick: () => onNavigate('task-history'),
            color: '#0038A8'
          }
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current Tasks */}
        <Card>
          <h3 className="text-[#0038A8] mb-4">Current Tasks</h3>
          <div className="space-y-3">
            {[...assignedTasks, ...inProgressTasks].length > 0 ? (
              [...assignedTasks, ...inProgressTasks].slice(0, 5).map(task => (
                <div
                  key={task.id}
                  onClick={() => onNavigate('task-details', task.id)}
                  className="p-3 border border-gray-200 rounded-lg hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-gray-900">{task.id}</span>
                        <StatusBadge status={task.status} />
                      </div>
                      <p className="text-sm text-gray-700">{task.categoryName}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">{task.address}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Clock size={12} />
                    <span>Assigned: {new Date(task.assignedAt!).toLocaleDateString()}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <CheckCircle size={32} className="mx-auto mb-2 text-gray-300" />
                <p className="text-sm">No active tasks</p>
                <p className="text-xs mt-1">New assignments will appear here</p>
              </div>
            )}
          </div>
        </Card>

        {/* Recent Activity */}
        <ActivityFeed
          title="Recent Activity"
          activities={recentActivities}
          maxItems={5}
        />
      </div>

      {/* Performance Overview */}
      <Card>
        <h3 className="text-[#0038A8] mb-4">Performance Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-1">Total Tasks</p>
            <p className="text-3xl font-bold text-gray-900">{myTasks.length}</p>
            <p className="text-xs text-gray-500 mt-1">All time</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Completion Rate</p>
            <p className="text-3xl font-bold text-[#28a745]">
              {myTasks.length > 0 ? Math.round((completedTasks.length / myTasks.length) * 100) : 0}%
            </p>
            <p className="text-xs text-gray-500 mt-1">Success rate</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Active Tasks</p>
            <p className="text-3xl font-bold text-[#FCD116]">
              {assignedTasks.length + inProgressTasks.length}
            </p>
            <p className="text-xs text-gray-500 mt-1">In progress</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Avg. Completion</p>
            <p className="text-3xl font-bold text-[#0038A8]">2.5d</p>
            <p className="text-xs text-gray-500 mt-1">Days per task</p>
          </div>
        </div>
      </Card>

      {/* Tips for Workers */}
      <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-[#0038A8] rounded-full flex items-center justify-center flex-shrink-0">
            <ClipboardList size={24} className="text-white" />
          </div>
          <div className="flex-1">
            <h4 className="text-[#0038A8] mb-2">Tips for Efficient Task Completion</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-[#0038A8] mt-0.5">•</span>
                <span>Always take before and after photos for documentation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#0038A8] mt-0.5">•</span>
                <span>Update task status regularly to keep staff informed</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#0038A8] mt-0.5">•</span>
                <span>Prioritize urgent tasks to improve response times</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#0038A8] mt-0.5">•</span>
                <span>Report any issues or blockers immediately to your supervisor</span>
              </li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}