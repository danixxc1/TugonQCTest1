import React, { useState, useEffect } from 'react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { ReportCard } from '../../components/ReportCard';
import { EmptyState } from '../../components/EmptyState';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { SearchBar } from '../../components/SearchBar';
import { PageHeader } from '../../components/PageHeader';
import { TabNavigation, Tab } from '../../components/TabNavigation';
import { reportDB } from '../../utils/supabase/database';
import { Report, ReportStatus } from '../../types';
import { FileText } from 'lucide-react';

interface AllReportsProps {
  onNavigate: (page: string, reportId?: string) => void;
}

export function AllReports({ onNavigate }: AllReportsProps) {
  const [reports, setReports] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<ReportStatus | 'all'>('all');

  useEffect(() => {
    async function loadReports() {
      try {
        const data = await reportDB.getAll();
        // Sort by creation date (newest first)
        data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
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

  const filteredReports = reports
    .filter(report => {
      if (activeTab !== 'all' && report.status !== activeTab) return false;
      if (searchTerm && !report.id.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !report.categoryName.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !report.address.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }
      return true;
    });

  const tabs: Tab[] = [
    { id: 'all', label: 'All', count: reports.length },
    { id: 'pending', label: 'Pending', count: reports.filter(r => r.status === 'pending').length },
    { id: 'validated', label: 'Validated', count: reports.filter(r => r.status === 'validated').length },
    { id: 'assigned', label: 'Assigned', count: reports.filter(r => r.status === 'assigned').length },
    { id: 'in-progress', label: 'In Progress', count: reports.filter(r => r.status === 'in-progress').length },
    { id: 'for-review', label: 'For Review', count: reports.filter(r => r.status === 'for-review').length },
    { id: 'resolved', label: 'Resolved', count: reports.filter(r => r.status === 'resolved').length },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="All Reports"
        description="Monitor and manage all citizen reports across Quezon City"
        badge={
          <span className="px-3 py-1 bg-[#0038A8] text-white rounded-full text-sm">
            {reports.length} Total
          </span>
        }
      />

      {/* Tabs */}
      <Card padding="sm">
        <TabNavigation
          tabs={tabs}
          activeTab={activeTab}
          onChange={setActiveTab}
        />
      </Card>

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-3">
        <div className="flex-1">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search by ID, category, location, or citizen name..."
          />
        </div>
      </div>

      {/* Results */}
      <div>
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Showing <span className="font-medium text-gray-900">{filteredReports.length}</span> of{' '}
            <span className="font-medium text-gray-900">{reports.length}</span> reports
          </p>
        </div>

        {filteredReports.length > 0 ? (
          <div className="space-y-4">
            {filteredReports.map(report => (
              <ReportCard
                key={report.id}
                report={report}
                onClick={() => onNavigate('report-details', report.id)}
                variant="detailed"
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={FileText}
            title="No reports found"
            description="Try adjusting your filters or search terms to find what you're looking for"
            secondary
          />
        )}
      </div>
    </div>
  );
}