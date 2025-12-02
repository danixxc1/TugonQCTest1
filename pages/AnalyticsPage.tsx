import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Select } from '../components/Select';
import { AnalyticsData } from '../types';
import { Clock, CheckCircle } from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

interface AnalyticsPageProps {
  analytics: AnalyticsData;
}

export function AnalyticsPage({ analytics }: AnalyticsPageProps) {
  const [timePeriod, setTimePeriod] = useState('this-month');

  const timePeriodOptions = [
    { value: 'this-month', label: 'This Month' },
    { value: 'last-month', label: 'Last Month' },
    { value: 'this-year', label: 'This Year' },
    { value: 'all-time', label: 'All Time' }
  ];

  const COLORS = ['#0038A8', '#CE1126', '#FFD036', '#4CAF50', '#2196F3', '#6B7280'];

  return (
    <div className="space-y-8">
      {/* Header with QC landmark */}
      <div className="relative h-48 rounded-lg overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1739320365494-ff3e8f18f1f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNYW5pbGElMjBjaXR5JTIwc2t5bGluZSUyMG1vZGVybnxlbnwxfHx8fDE3NjQzMjE0Njd8MA&ixlib=rb-4.1.0&q=80&w=1080)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0038A8] to-transparent opacity-80" />
        <div className="relative h-full flex items-center px-8">
          <div className="text-white">
            <h1>Analytics Dashboard</h1>
            <p className="text-xl mt-2">Track performance metrics and trends</p>
          </div>
        </div>
      </div>

      {/* Time Period Selector */}
      <Card>
        <div className="flex items-center gap-4">
          <span className="text-gray-700">Time Period:</span>
          <div className="w-64">
            <Select
              value={timePeriod}
              onChange={setTimePeriod}
              options={timePeriodOptions}
            />
          </div>
        </div>
      </Card>

      {/* Response Time Stats */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-l-4 border-[#2196F3]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-2">Average Response Time</p>
              <h2 className="text-[#2196F3]">{analytics.avgResponseTime} days</h2>
            </div>
            <div className="w-16 h-16 bg-[#2196F3]/10 rounded-full flex items-center justify-center">
              <Clock size={32} className="text-[#2196F3]" />
            </div>
          </div>
        </Card>

        <Card className="border-l-4 border-[#4CAF50]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-2">Average Resolution Time</p>
              <h2 className="text-[#4CAF50]">{analytics.avgResolveTime} days</h2>
            </div>
            <div className="w-16 h-16 bg-[#4CAF50]/10 rounded-full flex items-center justify-center">
              <CheckCircle size={32} className="text-[#4CAF50]" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Reports by Category */}
        <Card>
          <h3 className="text-[#0038A8] mb-6">Reports by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analytics.reportsByCategory}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.category}: ${entry.count}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="count"
              >
                {analytics.reportsByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Status Distribution */}
        <Card>
          <h3 className="text-[#0038A8] mb-6">Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analytics.statusDistribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="status" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#0038A8" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Monthly Trends */}
        <Card>
          <h3 className="text-[#0038A8] mb-6">Monthly Report Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analytics.monthlyTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="count" stroke="#0038A8" strokeWidth={2} name="Reports" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Top Reporting Areas */}
        <Card>
          <h3 className="text-[#0038A8] mb-6">Top Reporting Areas</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analytics.topAreas} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="barangay" type="category" width={100} />
              <Tooltip />
              <Bar dataKey="count" fill="#CE1126" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Top Areas List */}
      <Card>
        <h3 className="text-[#0038A8] mb-6">Detailed Area Statistics</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-sm text-gray-700">Rank</th>
                <th className="px-4 py-3 text-left text-sm text-gray-700">Barangay</th>
                <th className="px-4 py-3 text-left text-sm text-gray-700">Total Reports</th>
                <th className="px-4 py-3 text-left text-sm text-gray-700">Percentage</th>
              </tr>
            </thead>
            <tbody>
              {analytics.topAreas.map((area, index) => {
                const total = analytics.topAreas.reduce((sum, a) => sum + a.count, 0);
                const percentage = ((area.count / total) * 100).toFixed(1);
                return (
                  <tr key={area.barangay} className="border-b border-gray-200">
                    <td className="px-4 py-3 text-sm">#{index + 1}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{area.barangay}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{area.count}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[200px]">
                          <div
                            className="bg-[#0038A8] h-2 rounded-full"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <span>{percentage}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
