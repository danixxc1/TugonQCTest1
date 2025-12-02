import React, { useState } from 'react';
import { Card } from '../components/Card';
import { ReportCard } from '../components/ReportCard';
import { Report, ReportStatus } from '../types';
import { Filter } from 'lucide-react';

interface MyReportsPageProps {
  reports: Report[];
  onNavigate: (page: string, reportId?: string) => void;
}

export function MyReportsPage({ reports, onNavigate }: MyReportsPageProps) {
  const [filter, setFilter] = useState<ReportStatus | 'all'>('all');

  const filteredReports = filter === 'all'
    ? reports
    : reports.filter(r => r.status === filter);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-[#0038A8]">My Reports</h1>
        <p className="text-gray-600 mt-2">
          Track all your submitted reports
        </p>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter size={20} className="text-gray-600" />
            <span className="text-gray-700">Filter:</span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === 'all'
                  ? 'bg-[#0038A8] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({reports.length})
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === 'pending'
                  ? 'bg-[#FFC107] text-gray-900'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Pending ({reports.filter(r => r.status === 'pending').length})
            </button>
            <button
              onClick={() => setFilter('in-progress')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === 'in-progress'
                  ? 'bg-[#2196F3] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              In Progress ({reports.filter(r => r.status === 'in-progress').length})
            </button>
            <button
              onClick={() => setFilter('resolved')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === 'resolved'
                  ? 'bg-[#4CAF50] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Resolved ({reports.filter(r => r.status === 'resolved').length})
            </button>
          </div>
        </div>
      </Card>

      {/* Reports List */}
      {filteredReports.length > 0 ? (
        <div className="space-y-4">
          {filteredReports.map((report) => (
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
            <p className="text-gray-600">No reports found with the selected filter.</p>
          </div>
        </Card>
      )}
    </div>
  );
}
