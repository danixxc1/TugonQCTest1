import React from 'react';
import { Card } from '../components/Card';
import { ReportCard } from '../components/ReportCard';
import { Report } from '../types';
import { Clock, Activity, CheckCircle, TrendingUp } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface StaffDashboardProps {
  reports: Report[];
  onNavigate: (page: string, reportId?: string) => void;
}

export function StaffDashboard({ reports, onNavigate }: StaffDashboardProps) {
  const stats = {
    pending: reports.filter(r => r.status === 'pending').length,
    inProgress: reports.filter(r => r.status === 'in-progress').length,
    resolved: reports.filter(r => r.status === 'resolved').length,
    total: reports.length
  };

  const recentReports = reports.slice(0, 5);

  const categoryData = [
    { name: 'Pothole', value: reports.filter(r => r.category === 'pothole').length },
    { name: 'Streetlight', value: reports.filter(r => r.category === 'streetlight').length },
    { name: 'Drainage', value: reports.filter(r => r.category === 'drainage').length },
    { name: 'Garbage', value: reports.filter(r => r.category === 'garbage').length },
    { name: 'Traffic', value: reports.filter(r => r.category === 'traffic').length },
    { name: 'Other', value: reports.filter(r => r.category === 'other').length }
  ];

  const COLORS = ['#0038A8', '#CE1126', '#FCD116', '#28a745', '#17a2b8', '#6B7280'];

  return (
    <div className="space-y-8">
      {/* Header with QC landmark */}
      <div className="relative h-48 rounded-lg overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1759860002197-9ef0e886b7ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxQaGlsaXBwaW5lJTIwZ292ZXJubWVudCUyMGJ1aWxkaW5nfGVufDF8fHx8MTc2NDMyMTQ2OHww&ixlib=rb-4.1.0&q=80&w=1080)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0038A8] to-transparent opacity-80" />
        <div className="relative h-full flex items-center px-8">
          <div className="text-white">
            <h1>Staff Dashboard</h1>
            <p className="text-xl mt-2">Manage citizen reports and track progress</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-l-4 border-[#FCD116]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Pending</p>
              <h2 className="text-[#FCD116] mt-1">{stats.pending}</h2>
            </div>
            <div className="w-12 h-12 bg-[#FCD116]/10 rounded-full flex items-center justify-center">
              <Clock size={24} className="text-[#FCD116]" />
            </div>
          </div>
        </Card>

        <Card className="border-l-4 border-[#0038A8]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">In Progress</p>
              <h2 className="text-[#0038A8] mt-1">{stats.inProgress}</h2>
            </div>
            <div className="w-12 h-12 bg-[#0038A8]/10 rounded-full flex items-center justify-center">
              <Activity size={24} className="text-[#0038A8]" />
            </div>
          </div>
        </Card>

        <Card className="border-l-4 border-[#28a745]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Resolved</p>
              <h2 className="text-[#28a745] mt-1">{stats.resolved}</h2>
            </div>
            <div className="w-12 h-12 bg-[#28a745]/10 rounded-full flex items-center justify-center">
              <CheckCircle size={24} className="text-[#28a745]" />
            </div>
          </div>
        </Card>

        <Card className="border-l-4 border-[#CE1126]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Reports</p>
              <h2 className="text-[#CE1126] mt-1">{stats.total}</h2>
            </div>
            <div className="w-12 h-12 bg-[#CE1126]/10 rounded-full flex items-center justify-center">
              <TrendingUp size={24} className="text-[#CE1126]" />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Category Breakdown */}
        <Card>
          <h3 className="text-[#0038A8] mb-6">Reports by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}: ${entry.value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Recent Reports Panel */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#0038A8]">Recent Reports</h3>
            <button
              onClick={() => onNavigate('all-reports')}
              className="text-[#0038A8] hover:underline text-sm"
            >
              View All →
            </button>
          </div>
          
          <div className="space-y-3 max-h-[300px] overflow-y-auto">
            {recentReports.map((report) => (
              <div
                key={report.id}
                onClick={() => onNavigate('report-update', report.id)}
                className="border border-gray-200 rounded-lg p-3 hover:border-[#0038A8] transition-colors cursor-pointer"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-[#0038A8]">#{report.id}</p>
                    <p className="text-gray-900 text-sm">{report.category}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    report.status === 'pending' ? 'bg-[#FCD116] text-gray-900' :
                    report.status === 'in-progress' ? 'bg-[#0038A8] text-white' :
                    'bg-[#28a745] text-white'
                  }`}>
                    {report.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
