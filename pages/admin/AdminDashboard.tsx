import React, { useState, useEffect } from 'react';
import { Card } from '../../components/Card';
import { PageHeader } from '../../components/PageHeader';
import { StatCard } from '../../components/StatCard';
import { QuickActions } from '../../components/QuickActions';
import { StatsGrid } from '../../components/StatsGrid';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { reportDB, userDB, categoryDB, barangayDB } from '../../utils/supabase/database';
import { Report, User } from '../../types';
import { mockAnalytics } from '../../utils/mockData';
import { Users, FileText, Activity, TrendingUp, Settings, FolderTree, Shield, BarChart3, MapPin } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface AdminDashboardProps {
  onNavigate: (page: string, reportId?: string) => void;
}

export function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const [reports, setReports] = useState<Report[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [allReports, allUsers] = await Promise.all([
          reportDB.getAll(),
          userDB.getAll()
        ]);
        setReports(allReports);
        setUsers(allUsers);
      } catch (error) {
        console.error('Error loading admin dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === 'active').length;
  const totalReports = reports.length;
  const resolvedReports = reports.filter(r => r.status === 'resolved').length;
  const citizens = users.filter(u => u.role === 'citizen').length;
  const staff = users.filter(u => u.role === 'staff').length;
  const workers = users.filter(u => u.role === 'worker').length;

  // Calculate daily reports for trend chart
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date.toISOString().split('T')[0];
  });

  const trendData = last7Days.map(date => {
    const dayReports = reports.filter(r => r.createdAt.startsWith(date));
    return {
      date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      reports: dayReports.length
    };
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Dashboard"
        description="System overview and administration"
        badge={
          <span className="px-3 py-1 bg-[#CE1126] text-white rounded-full text-sm flex items-center gap-2">
            <Shield size={14} />
            Administrator
          </span>
        }
      />

      {/* Primary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={totalUsers}
          icon={Users}
          color="#0038A8"
          subtitle={`${activeUsers} active`}
          onClick={() => onNavigate('manage-users')}
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="Total Reports"
          value={totalReports}
          icon={FileText}
          color="#FCD116"
          subtitle="All time"
          trend={{ value: 8, isPositive: true }}
        />
        <StatCard
          title="Resolved"
          value={resolvedReports}
          icon={TrendingUp}
          color="#28a745"
          subtitle={`${Math.round((resolvedReports / totalReports) * 100)}% rate`}
          trend={{ value: 5, isPositive: true }}
        />
        <StatCard
          title="System Health"
          value="98%"
          icon={Activity}
          color="#17a2b8"
          subtitle="Operational"
        />
      </div>

      {/* Quick Actions */}
      <QuickActions
        title="Admin Actions"
        actions={[
          {
            icon: Users,
            label: 'Manage Users',
            onClick: () => onNavigate('manage-users'),
            color: '#0038A8'
          },
          {
            icon: FolderTree,
            label: 'Categories',
            onClick: () => onNavigate('manage-categories'),
            color: '#FCD116'
          },
          {
            icon: MapPin,
            label: 'Barangays',
            onClick: () => onNavigate('manage-barangays'),
            color: '#28a745'
          },
          {
            icon: BarChart3,
            label: 'Analytics',
            onClick: () => onNavigate('analytics'),
            color: '#CE1126'
          }
        ]}
      />

      {/* System Statistics */}
      <StatsGrid
        stats={[
          {
            label: 'Citizens',
            value: citizens,
            icon: Users,
            color: '#0038A8'
          },
          {
            label: 'Staff Members',
            value: staff,
            icon: Users,
            color: '#FCD116'
          },
          {
            label: 'Workers',
            value: workers,
            icon: Users,
            color: '#28a745'
          },
          {
            label: 'Admins',
            value: users.filter(u => u.role === 'admin').length,
            icon: Shield,
            color: '#CE1126'
          }
        ]}
        columns={4}
      />

      {/* Monthly Trends */}
      <Card>
        <h3 className="text-[#0038A8] mb-4">Monthly Report Trends</h3>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={mockAnalytics.monthlyTrends}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="submitted"
              stroke="#0038A8"
              strokeWidth={2}
              name="Submitted"
            />
            <Line
              type="monotone"
              dataKey="resolved"
              stroke="#28a745"
              strokeWidth={2}
              name="Resolved"
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Barangays */}
        <Card>
          <h3 className="text-[#0038A8] mb-4">Top 10 Barangays by Reports</h3>
          <div className="space-y-3">
            {mockAnalytics.reportsByBarangay.slice(0, 10).map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#0038A8] text-white rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-900">{item.barangay}</span>
                    <span className="text-sm font-semibold text-[#0038A8]">{item.count}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-[#0038A8] h-2 rounded-full transition-all"
                      style={{ width: `${(item.count / mockAnalytics.reportsByBarangay[0].count) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Worker Performance */}
        <Card>
          <h3 className="text-[#0038A8] mb-4">Worker Performance</h3>
          <div className="space-y-4">
            {mockAnalytics.workerPerformance.map((worker, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-gray-900">{worker.name}</span>
                  <span className="text-sm text-gray-600">
                    {worker.completed + worker.pending} tasks
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600 mb-1">Completed</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-[#28a745] h-2 rounded-full"
                          style={{ width: `${(worker.completed / (worker.completed + worker.pending)) * 100}%` }}
                        ></div>
                      </div>
                      <span className="font-semibold text-[#28a745]">{worker.completed}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">Pending</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-[#FCD116] h-2 rounded-full"
                          style={{ width: `${(worker.pending / (worker.completed + worker.pending)) * 100}%` }}
                        ></div>
                      </div>
                      <span className="font-semibold text-[#FCD116]">{worker.pending}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* System Health */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-[#28a745] rounded-full flex items-center justify-center flex-shrink-0">
            <Activity size={24} className="text-white" />
          </div>
          <div className="flex-1">
            <h4 className="text-[#28a745] mb-2">System Status: All Systems Operational</h4>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-gray-600 mb-1">API Status</p>
                <p className="text-[#28a745] font-medium flex items-center gap-1">
                  <span className="w-2 h-2 bg-[#28a745] rounded-full"></span>
                  Online
                </p>
              </div>
              <div>
                <p className="text-gray-600 mb-1">Database</p>
                <p className="text-[#28a745] font-medium flex items-center gap-1">
                  <span className="w-2 h-2 bg-[#28a745] rounded-full"></span>
                  Connected
                </p>
              </div>
              <div>
                <p className="text-gray-600 mb-1">Uptime</p>
                <p className="text-gray-900 font-medium">99.8%</p>
              </div>
              <div>
                <p className="text-gray-600 mb-1">Last Backup</p>
                <p className="text-gray-900 font-medium">2 hours ago</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}