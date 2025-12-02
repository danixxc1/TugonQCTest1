import React, { useState } from 'react';
import { Card } from '../components/Card';
import { StatusBadge } from '../components/StatusBadge';
import { Report, ReportStatus } from '../types';
import { Search, Filter, Eye } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface AllReportsPageProps {
  reports: Report[];
  onNavigate: (page: string, reportId?: string) => void;
}

export function AllReportsPage({ reports, onNavigate }: AllReportsPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<ReportStatus | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.userName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || report.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || report.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const categoryLabels: Record<string, string> = {
    pothole: 'Pothole',
    streetlight: 'Streetlight',
    drainage: 'Drainage',
    garbage: 'Garbage',
    traffic: 'Traffic',
    other: 'Other'
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-[#0038A8]">All Reports</h1>
        <p className="text-gray-600 mt-2">
          Review and manage citizen reports
        </p>
      </div>

      {/* Search and Filters */}
      <Card>
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by report ID, description, or submitter..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
            />
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <Filter size={18} className="text-gray-600" />
              <span className="text-gray-700">Filters:</span>
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as ReportStatus | 'all')}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
            >
              <option value="all">All Categories</option>
              <option value="pothole">Pothole</option>
              <option value="streetlight">Streetlight</option>
              <option value="drainage">Drainage</option>
              <option value="garbage">Garbage</option>
              <option value="traffic">Traffic</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Reports Table/List */}
      <Card padding="sm">
        {filteredReports.length > 0 ? (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm text-gray-700">Photo</th>
                    <th className="px-4 py-3 text-left text-sm text-gray-700">Report ID</th>
                    <th className="px-4 py-3 text-left text-sm text-gray-700">Category</th>
                    <th className="px-4 py-3 text-left text-sm text-gray-700">Submitted By</th>
                    <th className="px-4 py-3 text-left text-sm text-gray-700">Date</th>
                    <th className="px-4 py-3 text-left text-sm text-gray-700">Status</th>
                    <th className="px-4 py-3 text-left text-sm text-gray-700">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredReports.map((report, index) => (
                    <tr
                      key={report.id}
                      className={`${index !== filteredReports.length - 1 ? 'border-b border-gray-200' : ''} hover:bg-gray-50 transition-colors`}
                    >
                      <td className="px-4 py-3">
                        {report.photoUrl && (
                          <div className="w-12 h-12 rounded overflow-hidden">
                            <ImageWithFallback
                              src={report.photoUrl}
                              alt={report.id}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3 text-sm text-[#0038A8]">
                        {report.id}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900">
                        {categoryLabels[report.category]}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {report.userName}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {new Date(report.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={report.status} size="sm" />
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => onNavigate('report-update', report.id)}
                          className="flex items-center gap-2 text-[#0038A8] hover:underline text-sm"
                        >
                          <Eye size={16} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile List */}
            <div className="md:hidden space-y-4">
              {filteredReports.map((report) => (
                <div
                  key={report.id}
                  onClick={() => onNavigate('report-update', report.id)}
                  className="border border-gray-200 rounded-lg p-4 cursor-pointer hover:border-[#0038A8] transition-colors"
                >
                  <div className="flex gap-3">
                    {report.photoUrl && (
                      <div className="w-16 h-16 rounded overflow-hidden flex-shrink-0">
                        <ImageWithFallback
                          src={report.photoUrl}
                          alt={report.id}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-[#0038A8]">#{report.id}</span>
                        <StatusBadge status={report.status} size="sm" />
                      </div>
                      <p className="text-sm text-gray-900 mb-1">{categoryLabels[report.category]}</p>
                      <p className="text-xs text-gray-600">By: {report.userName}</p>
                      <p className="text-xs text-gray-500">{new Date(report.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">No reports found matching your filters.</p>
          </div>
        )}
      </Card>
    </div>
  );
}
