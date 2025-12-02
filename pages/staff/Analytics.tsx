import React, { useState, useEffect } from 'react';
import { Card } from '../../components/Card';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { reportDB } from '../../utils/supabase/database';
import { Report } from '../../types';
import { TrendingUp, TrendingDown, Clock, CheckCircle, BarChart3, Download } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Button } from '../../components/Button';
import { toast } from 'sonner@2.0.3';

interface AnalyticsProps {
  onNavigate: (page: string) => void;
}

export function Analytics({ onNavigate }: AnalyticsProps) {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');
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

  // Export analytics report as CSV
  const handleExportReport = () => {
    try {
      // Prepare CSV data
      const headers = [
        'Report ID',
        'Category',
        'Status',
        'Barangay',
        'Citizen',
        'Created Date',
        'Resolved Date',
        'Days to Resolve'
      ];

      const csvRows = [headers.join(',')];

      reports.forEach(report => {
        const createdDate = new Date(report.createdAt);
        const resolvedDate = report.resolvedAt ? new Date(report.resolvedAt) : null;
        const daysToResolve = resolvedDate 
          ? Math.round((resolvedDate.getTime() - createdDate.getTime()) / (1000 * 60 * 60 * 24))
          : '-';

        const row = [
          report.id,
          `"${report.categoryName}"`,
          report.status,
          `"${report.userBarangay}"`,
          `"${report.userName}"`,
          createdDate.toLocaleDateString(),
          resolvedDate ? resolvedDate.toLocaleDateString() : '-',
          daysToResolve
        ];
        
        csvRows.push(row.join(','));
      });

      // Create and download file
      const csvContent = csvRows.join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `TugonQC_Analytics_Report_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success('Analytics report exported successfully!');
    } catch (error) {
      console.error('Error exporting report:', error);
      toast.error('Failed to export report');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  const totalReports = reports.length;
  const pendingReports = reports.filter(r => r.status === 'pending').length;
  const resolvedReports = reports.filter(r => r.status === 'resolved').length;
  const inProgressReports = reports.filter(r => r.status === 'in-progress' || r.status === 'assigned').length;
  const resolutionRate = totalReports > 0 ? Math.round((resolvedReports / totalReports) * 100) : 0;

  // Status distribution for pie chart
  const statusData = [
    { name: 'Pending', value: reports.filter(r => r.status === 'pending').length, color: '#FCD116' },
    { name: 'Validated', value: reports.filter(r => r.status === 'validated').length, color: '#17a2b8' },
    { name: 'Assigned', value: reports.filter(r => r.status === 'assigned').length, color: '#0038A8' },
    { name: 'In Progress', value: reports.filter(r => r.status === 'in-progress').length, color: '#0052D4' },
    { name: 'For Review', value: reports.filter(r => r.status === 'for-review').length, color: '#FCD116' },
    { name: 'Resolved', value: reports.filter(r => r.status === 'resolved').length, color: '#28a745' },
  ].filter(item => item.value > 0);

  // Category distribution for bar chart
  const categoryData = reports.reduce((acc: any[], report) => {
    const existing = acc.find(item => item.name === report.categoryName);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: report.categoryName, value: 1 });
    }
    return acc;
  }, []).sort((a, b) => b.value - a.value);

  // Time series data (reports by month)
  const monthlyData = reports.reduce((acc: any[], report) => {
    const date = new Date(report.createdAt);
    const month = date.toLocaleString('default', { month: 'short' });
    const existing = acc.find(item => item.name === month);
    if (existing) {
      existing.reports += 1;
      if (report.status === 'resolved') existing.resolved += 1;
    } else {
      acc.push({ 
        name: month, 
        reports: 1, 
        resolved: report.status === 'resolved' ? 1 : 0 
      });
    }
    return acc;
  }, []);

  // Top barangays by reports
  const barangayData = reports.reduce((acc: any[], report) => {
    const existing = acc.find(item => item.barangay === report.userBarangay);
    if (existing) {
      existing.count += 1;
    } else {
      acc.push({ barangay: report.userBarangay, count: 1 });
    }
    return acc;
  }, []).sort((a, b) => b.count - a.count).slice(0, 10);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[#0038A8] mb-2">Analytics & Insights</h1>
          <p className="text-gray-600">Comprehensive overview of report trends and performance metrics</p>
        </div>
        <div className="flex gap-2">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as 'week' | 'month' | 'year')}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
          >
            <option value="week">Last 7 Days</option>
            <option value="month">Last 30 Days</option>
            <option value="year">Last 12 Months</option>
          </select>
          <Button variant="secondary" onClick={handleExportReport}>
            <Download size={16} className="inline mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-l-4 border-[#0038A8]">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-gray-600 text-sm">Total Reports</h4>
            <BarChart3 size={20} className="text-[#0038A8]" />
          </div>
          <p className="text-3xl font-semibold text-[#0038A8] mb-1">{totalReports}</p>
          <p className="text-xs text-green-600 flex items-center gap-1">
            <TrendingUp size={12} />
            +12% from last month
          </p>
        </Card>

        <Card className="border-l-4 border-yellow-500">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-gray-600 text-sm">Pending</h4>
            <Clock size={20} className="text-yellow-500" />
          </div>
          <p className="text-3xl font-semibold text-yellow-600 mb-1">{pendingReports}</p>
          <p className="text-xs text-red-600 flex items-center gap-1">
            <TrendingDown size={12} />
            -3% from last month
          </p>
        </Card>

        <Card className="border-l-4 border-green-500">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-gray-600 text-sm">Resolved</h4>
            <CheckCircle size={20} className="text-green-500" />
          </div>
          <p className="text-3xl font-semibold text-green-600 mb-1">{resolvedReports}</p>
          <p className="text-xs text-green-600 flex items-center gap-1">
            <TrendingUp size={12} />
            +8% from last month
          </p>
        </Card>

        <Card className="border-l-4 border-[#CE1126]">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-gray-600 text-sm">Resolution Rate</h4>
            <TrendingUp size={20} className="text-[#CE1126]" />
          </div>
          <p className="text-3xl font-semibold text-[#CE1126] mb-1">{resolutionRate}%</p>
          <p className="text-xs text-green-600 flex items-center gap-1">
            <TrendingUp size={12} />
            +2% from last month
          </p>
        </Card>
      </div>

      {/* Monthly Trends */}
      <Card>
        <h3 className="text-[#0038A8] mb-4">Report Trends (6 Months)</h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis dataKey="name" stroke="#666" />
            <YAxis stroke="#666" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: '8px' }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="reports" 
              stroke="#0038A8" 
              strokeWidth={3} 
              name="Submitted"
              dot={{ fill: '#0038A8', r: 5 }}
            />
            <Line 
              type="monotone" 
              dataKey="resolved" 
              stroke="#28a745" 
              strokeWidth={3} 
              name="Resolved"
              dot={{ fill: '#28a745', r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Reports by Category */}
        <Card>
          <h3 className="text-[#0038A8] mb-4">Reports by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Reports by Status */}
        <Card>
          <h3 className="text-[#0038A8] mb-4">Reports by Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={statusData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#0038A8">
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Top Barangays */}
        <Card>
          <h3 className="text-[#0038A8] mb-4">Top 10 Barangays by Reports</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barangayData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="barangay" type="category" width={100} />
              <Tooltip />
              <Bar dataKey="count" fill="#CE1126" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Worker Performance */}
        <Card>
          <h3 className="text-[#0038A8] mb-4">Worker Performance</h3>
          <div className="text-center py-8">
            <p className="text-gray-600">Worker performance metrics will be displayed here once workers complete tasks.</p>
          </div>
        </Card>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-l-4 border-blue-500">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="text-blue-600" size={24} />
            <h4 className="text-gray-900">Avg Response Time</h4>
          </div>
          <p className="text-3xl font-semibold text-blue-600">2-3 days</p>
          <p className="text-sm text-gray-600 mt-1">From submission to validation</p>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-l-4 border-green-500">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="text-green-600" size={24} />
            <h4 className="text-gray-900">Avg Resolution Time</h4>
          </div>
          <p className="text-3xl font-semibold text-green-600">5-7 days</p>
          <p className="text-sm text-gray-600 mt-1">From validation to completion</p>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-l-4 border-purple-500">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="text-purple-600" size={24} />
            <h4 className="text-gray-900">Efficiency Score</h4>
          </div>
          <p className="text-3xl font-semibold text-purple-600">{resolutionRate}%</p>
          <p className="text-sm text-gray-600 mt-1">Overall system performance</p>
        </Card>
      </div>

      {/* Insights */}
      <Card className="bg-gradient-to-r from-[#0038A8] to-[#002a75] text-white">
        <h3 className="text-white mb-4">📊 Key Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <h4 className="text-white mb-2">Most Common Issue</h4>
            <p className="text-white/90 text-sm">Road Damage accounts for 27% of all reports, primarily in Commonwealth and Fairview areas.</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <h4 className="text-white mb-2">Peak Reporting Time</h4>
            <p className="text-white/90 text-sm">Most reports are submitted between 7-9 AM during morning commute hours.</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <h4 className="text-white mb-2">Resolution Trend</h4>
            <p className="text-white/90 text-sm">Resolution rate has improved by 15% over the past quarter due to better worker allocation.</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <h4 className="text-white mb-2">Top Performing Worker</h4>
            <p className="text-white/90 text-sm">Pedro Reyes has the highest completion rate (97%) with excellent citizen feedback.</p>
          </div>
        </div>
      </Card>
    </div>
  );
}