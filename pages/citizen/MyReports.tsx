import React, { useState, useEffect } from 'react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { ReportCard } from '../../components/ReportCard';
import { EmptyState } from '../../components/EmptyState';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { SearchBar } from '../../components/SearchBar';
import { StatusFilterButton } from '../../components/StatusFilterButton';
import { reportDB } from '../../utils/supabase/database';
import { authService } from '../../utils/supabase/auth';
import { Report, ReportStatus } from '../../types';
import { FileText, PlusCircle, Filter } from 'lucide-react';

interface MyReportsProps {
  onNavigate: (page: string, reportId?: string) => void;
}

export function MyReports({ onNavigate }: MyReportsProps) {
  const [reports, setReports] = useState<Report[]>([]);
  const [filteredReports, setFilteredReports] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<ReportStatus | 'all'>('all');
  const [currentUser] = useState(() => authService.getCurrentUser());

  useEffect(() => {
    async function loadReports() {
      if (!currentUser) {
        setIsLoading(false);
        return;
      }

      try {
        const data = await reportDB.getByUserId(currentUser.id);
        // Sort by creation date (newest first)
        data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setReports(data);
        setFilteredReports(data);
      } catch (error) {
        console.error('Error loading reports:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadReports();
  }, [currentUser?.id]);

  // Filter reports based on search and status
  useEffect(() => {
    let filtered = [...reports];

    // Filter by status
    if (selectedStatus !== 'all') {
      filtered = filtered.filter(r => r.status === selectedStatus);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(r =>
        r.categoryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.address.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredReports(filtered);
  }, [reports, selectedStatus, searchQuery]);

  const statusFilters: { value: ReportStatus | 'all'; label: string; count: number }[] = [
    { value: 'all', label: 'All Reports', count: reports.length },
    { value: 'pending', label: 'Pending', count: reports.filter(r => r.status === 'pending').length },
    { value: 'validated', label: 'Validated', count: reports.filter(r => r.status === 'validated').length },
    { value: 'assigned', label: 'Assigned', count: reports.filter(r => r.status === 'assigned').length },
    { value: 'in-progress', label: 'In Progress', count: reports.filter(r => r.status === 'in-progress').length },
    { value: 'for-review', label: 'For Review', count: reports.filter(r => r.status === 'for-review').length },
    { value: 'resolved', label: 'Resolved', count: reports.filter(r => r.status === 'resolved').length },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-[#0038A8] mb-2">My Reports</h1>
          <p className="text-gray-600">
            Track all your submitted reports and their progress
          </p>
        </div>
        <Button onClick={() => onNavigate('submit')}>
          <PlusCircle size={20} className="mr-2" />
          New Report
        </Button>
      </div>

      {/* Search and Filters */}
      <Card>
        <div className="space-y-4">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by ID, category, or description..."
          />

          {/* Status Filters */}
          <div className="flex flex-wrap gap-2">
            {statusFilters.map(filter => (
              <StatusFilterButton
                key={filter.value}
                label={filter.label}
                count={filter.count}
                active={selectedStatus === filter.value}
                onClick={() => setSelectedStatus(filter.value)}
              />
            ))}
          </div>
        </div>
      </Card>

      {/* Reports Grid */}
      {filteredReports.length === 0 ? (
        <EmptyState
          icon={FileText}
          title={reports.length === 0 ? "No reports yet" : "No matching reports"}
          description={
            reports.length === 0
              ? "You haven't submitted any reports yet. Start by reporting an issue in your area."
              : "Try adjusting your search or filters to find what you're looking for."
          }
          action={
            reports.length === 0 ? (
              <Button onClick={() => onNavigate('submit')}>
                <PlusCircle size={18} className="mr-2" />
                Submit Your First Report
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedStatus('all');
                }}
              >
                Clear Filters
              </Button>
            )
          }
        />
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Showing {filteredReports.length} of {reports.length} reports
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
            {filteredReports.map(report => (
              <ReportCard
                key={report.id}
                report={report}
                onClick={() => onNavigate('report-details', report.id)}
                showActions={false}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}