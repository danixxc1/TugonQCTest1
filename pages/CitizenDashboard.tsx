import React from 'react';
import { Card } from '../components/Card';
import { ReportCard } from '../components/ReportCard';
import { FileText, Clock, Activity, CheckCircle } from 'lucide-react';
import { Report } from '../types';

interface CitizenDashboardProps {
  reports: Report[];
  onNavigate: (page: string, reportId?: string) => void;
}

export function CitizenDashboard({ reports, onNavigate }: CitizenDashboardProps) {
  const userReports = reports.slice(0, 5);
  const stats = {
    submitted: reports.length,
    pending: reports.filter(r => r.status === 'pending').length,
    inProgress: reports.filter(r => r.status === 'in-progress').length,
    resolved: reports.filter(r => r.status === 'resolved').length
  };

  return (
    <div className="space-y-8">
      {/* Header with QC landmark */}
      <div className="relative h-48 rounded-lg overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1600071560479-b4d6a8c28fea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxVUCUyMERpbGltYW4lMjBPYmxhdGlvbiUyMHN0YXR1ZXxlbnwxfHx8fDE3NjQzMjE0NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0038A8] to-transparent opacity-80" />
        <div className="relative h-full flex items-center px-8">
          <div className="text-white">
            <h1>Welcome to TugonQC</h1>
            <p className="text-xl mt-2">Track your reports and help improve Quezon City</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-l-4 border-[#0038A8]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Submitted</p>
              <h2 className="text-[#0038A8] mt-1">{stats.submitted}</h2>
            </div>
            <div className="w-12 h-12 bg-[#0038A8]/10 rounded-full flex items-center justify-center">
              <FileText size={24} className="text-[#0038A8]" />
            </div>
          </div>
        </Card>

        <Card className="border-l-4 border-[#FFC107]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Pending</p>
              <h2 className="text-[#FFC107] mt-1">{stats.pending}</h2>
            </div>
            <div className="w-12 h-12 bg-[#FFC107]/10 rounded-full flex items-center justify-center">
              <Clock size={24} className="text-[#FFC107]" />
            </div>
          </div>
        </Card>

        <Card className="border-l-4 border-[#2196F3]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">In Progress</p>
              <h2 className="text-[#2196F3] mt-1">{stats.inProgress}</h2>
            </div>
            <div className="w-12 h-12 bg-[#2196F3]/10 rounded-full flex items-center justify-center">
              <Activity size={24} className="text-[#2196F3]" />
            </div>
          </div>
        </Card>

        <Card className="border-l-4 border-[#4CAF50]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Resolved</p>
              <h2 className="text-[#4CAF50] mt-1">{stats.resolved}</h2>
            </div>
            <div className="w-12 h-12 bg-[#4CAF50]/10 rounded-full flex items-center justify-center">
              <CheckCircle size={24} className="text-[#4CAF50]" />
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Reports */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[#0038A8]">Recent Reports</h2>
          <button
            onClick={() => onNavigate('my-reports')}
            className="text-[#0038A8] hover:underline"
          >
            View All →
          </button>
        </div>

        {userReports.length > 0 ? (
          <div className="space-y-4">
            {userReports.map((report) => (
              <ReportCard
                key={report.id}
                report={report}
                onClick={() => onNavigate('report-details', report.id)}
              />
            ))}
          </div>
        ) : (
          <Card>
            <div className="text-center py-12">
              <FileText size={48} className="text-gray-300 mx-auto mb-4" />
              <h3 className="text-gray-600 mb-2">No reports yet</h3>
              <p className="text-gray-500 mb-6">Start by submitting your first report</p>
              <button
                onClick={() => onNavigate('submit')}
                className="text-[#0038A8] hover:underline"
              >
                Submit a Report →
              </button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
