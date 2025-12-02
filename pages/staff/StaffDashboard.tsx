import React, { useState, useEffect } from 'react';
import { Card } from '../../components/Card';
import { PageHeader } from '../../components/PageHeader';
import { StatCard } from '../../components/StatCard';
import { QuickActions } from '../../components/QuickActions';
import { ActivityFeed, Activity } from '../../components/ActivityFeed';
import { StatusBadge } from '../../components/StatusBadge';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { reportDB } from '../../utils/supabase/database';
import { Report } from '../../types';
import { FileText, Users, AlertTriangle, CheckCircle, BarChart3, Eye, UserPlus, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

interface StaffDashboardProps {
  onNavigate: (page: string, reportId?: string) => void;
}

export function StaffDashboard({ onNavigate }: StaffDashboardProps) {
  const [reports, setReports] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadReports() {
      try {
        const data = await reportDB.getAll();
        setReports(data);
      } catch (error) {
        console.error('Error loading reports:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadReports();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  const pendingReports = reports.filter(r => r.status === 'pending');
  const needsAssignment = reports.filter(r => r.status === 'validated' && !r.assignedTo);
  const forReview = reports.filter(r => r.status === 'for-review');
  const inProgress = reports.filter(r => r.status === 'in-progress');
  const recentReports = reports.slice(0, 5);

  const COLORS = ['#FCD116', '#17a2b8', '#0038A8', '#FCD116', '#CE1126', '#28a745'];

  // Create activity feed from recent reports
  const recentActivities: Activity[] = recentReports.map(report => ({
    id: report.id,
    title: `Report ${report.id}`,
    description: `${report.categoryName} - ${report.address}`,
    timestamp: new Date(report.createdAt).toLocaleString(),
    icon: <FileText size={14} />,
    color: '#0038A8'
  }));

  // Category distribution
  const categoryData = reports.reduce((acc: any[], report) => {
    const existing = acc.find(item => item.name === report.categoryName);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: report.categoryName, value: 1 });
    }
    return acc;
  }, []);

  // Status distribution
  const statusData = [
    { name: 'Pending', value: reports.filter(r => r.status === 'pending').length },
    { name: 'Validated', value: reports.filter(r => r.status === 'validated').length },
    { name: 'Assigned', value: reports.filter(r => r.status === 'assigned').length },
    { name: 'In Progress', value: reports.filter(r => r.status === 'in-progress').length },
    { name: 'For Review', value: reports.filter(r => r.status === 'for-review').length },
    { name: 'Resolved', value: reports.filter(r => r.status === 'resolved').length },
  ].filter(item => item.value > 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Staff Dashboard"
        description="Monitor and manage citizen reports"
      />

      {/* Action Required Alerts */}
      {pendingReports.length > 0 && (
        <Card className="border-l-4 border-yellow-500 bg-yellow-50">
          <div className="flex items-start gap-3">
            <AlertTriangle size={24} className="text-yellow-600 flex-shrink-0" />
            <div className="flex-1">
              <h4 className="text-yellow-900 mb-1">
                {pendingReports.length} Report{pendingReports.length !== 1 ? 's' : ''} Awaiting Validation
              </h4>
              <p className="text-yellow-800 text-sm mb-3">
                These reports need to be reviewed and validated before they can be assigned to workers.
              </p>
              <button
                onClick={() => onNavigate('all-reports')}
                className="text-yellow-900 hover:underline font-medium text-sm"
              >
                Review Pending Reports →
              </button>
            </div>
          </div>
        </Card>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Pending Review"
          value={pendingReports.length}
          icon={FileText}
          color="#f59e0b"
          subtitle="Requires validation"
          onClick={() => onNavigate('all-reports')}
        />
        <StatCard
          title="Needs Assignment"
          value={needsAssignment.length}
          icon={Users}
          color="#0038A8"
          subtitle="Assign to workers"
          onClick={() => onNavigate('assign-worker')}
        />
        <StatCard
          title="For Review"
          value={forReview.length}
          icon={AlertTriangle}
          color="#CE1126"
          subtitle="Verify completion"
          onClick={() => onNavigate('all-reports')}
        />
        <StatCard
          title="In Progress"
          value={inProgress.length}
          icon={Clock}
          color="#FCD116"
          subtitle="Being worked on"
        />
      </div>

      {/* Quick Actions */}
      <QuickActions
        title="Staff Actions"
        actions={[
          {
            icon: Eye,
            label: 'All Reports',
            onClick: () => onNavigate('all-reports'),
            color: '#0038A8'
          },
          {
            icon: UserPlus,
            label: 'Assign Worker',
            onClick: () => onNavigate('assign-worker'),
            color: '#0038A8',
            badge: needsAssignment.length
          },
          {
            icon: BarChart3,
            label: 'Analytics',
            onClick: () => onNavigate('analytics'),
            color: '#28a745'
          },
          {
            icon: CheckCircle,
            label: 'For Review',
            onClick: () => onNavigate('all-reports'),
            color: '#CE1126',
            badge: forReview.length
          }
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Reports by Status Chart */}
        <Card>
          <h3 className="text-[#0038A8] mb-4">Reports by Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Reports by Category Chart */}
        <Card>
          <h3 className="text-[#0038A8] mb-4">Reports by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData.slice(0, 6)}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Reports */}
        <ActivityFeed
          title="Recent Reports"
          activities={recentActivities}
          maxItems={5}
        />

        {/* Validation Queue */}
        <Card>
          <h3 className="text-[#0038A8] mb-4">Validation Queue</h3>
          <div className="space-y-3">
            {pendingReports.length > 0 ? (
              pendingReports.slice(0, 5).map(report => (
                <div
                  key={report.id}
                  onClick={() => onNavigate('report-details', report.id)}
                  className="p-3 border border-gray-200 rounded-lg hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-gray-900">{report.id}</span>
                        <StatusBadge status={report.status} />
                      </div>
                      <p className="text-sm text-gray-700">{report.categoryName}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600">{report.address}</p>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <CheckCircle size={32} className="mx-auto mb-2 text-gray-300" />
                <p className="text-sm">All reports validated!</p>
              </div>
            )}
            {pendingReports.length > 5 && (
              <button
                onClick={() => onNavigate('all-reports')}
                className="w-full text-center text-[#0038A8] hover:underline text-sm py-2"
              >
                View All {pendingReports.length} Pending Reports →
              </button>
            )}
          </div>
        </Card>
      </div>

      {/* Key Metrics */}
      <Card>
        <h3 className="text-[#0038A8] mb-4">Key Performance Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-1">Total Reports</p>
            <p className="text-3xl font-bold text-gray-900">{reports.length}</p>
            <p className="text-xs text-gray-500 mt-1">All time</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Resolved</p>
            <p className="text-3xl font-bold text-[#28a745]">{reports.filter(r => r.status === 'resolved').length}</p>
            <p className="text-xs text-gray-500 mt-1">Completed reports</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">In Progress</p>
            <p className="text-3xl font-bold text-[#0038A8]">{reports.filter(r => r.status === 'in-progress' || r.status === 'assigned').length}</p>
            <p className="text-xs text-gray-500 mt-1">Active reports</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Resolution Rate</p>
            <p className="text-3xl font-bold text-[#28a745]">
              {reports.length > 0 ? Math.round((reports.filter(r => r.status === 'resolved').length / reports.length) * 100) : 0}%
            </p>
            <p className="text-xs text-gray-500 mt-1">Success rate</p>
          </div>
        </div>
      </Card>
    </div>
  );
}