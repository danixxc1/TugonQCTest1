import React, { useState, useEffect } from 'react';
import { Card } from '../../components/Card';
import { StatusBadge } from '../../components/StatusBadge';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { reportDB } from '../../utils/supabase/database';
import { authService } from '../../utils/supabase/auth';
import { Report } from '../../types';
import { Search, Calendar, CheckCircle, Award, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

interface TaskHistoryProps {
  onNavigate: (page: string, reportId?: string) => void;
}

export function TaskHistory({ onNavigate }: TaskHistoryProps) {
  const [completedTasks, setCompletedTasks] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [monthFilter, setMonthFilter] = useState<string>('all');
  const currentUser = authService.getCurrentUser();

  useEffect(() => {
    async function loadHistory() {
      if (!currentUser) {
        setIsLoading(false);
        return;
      }

      try {
        const allReports = await reportDB.getAll();
        const myCompleted = allReports.filter(
          r => r.assignedTo === currentUser.id && r.status === 'resolved'
        );
        setCompletedTasks(myCompleted);
      } catch (error) {
        console.error('Error loading task history:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadHistory();
  }, [currentUser?.id]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  const filteredTasks = completedTasks.filter(task => {
    const matchesSearch =
      task.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.categoryName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSearch;
  });

  const totalTasks = completedTasks.length + 2; // Including some in-progress
  const completionRate = completedTasks.length > 0 ? Math.round((completedTasks.length / totalTasks) * 100) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[#0038A8] mb-2">Task History</h1>
        <p className="text-gray-600">View your completed tasks and performance metrics</p>
      </div>

      {/* Performance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/90 mb-1">Tasks Completed</p>
              <p className="text-3xl font-semibold text-white">{completedTasks.length}</p>
              <p className="text-white/80 text-sm mt-1">All time</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <CheckCircle size={24} />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-[#0038A8] to-[#002a75] text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/90 mb-1">Completion Rate</p>
              <p className="text-3xl font-semibold text-white">{completionRate}%</p>
              <p className="text-white/80 text-sm mt-1">Success rate</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <TrendingUp size={24} />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-[#FCD116] to-[#e6bd00]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-700 mb-1">This Month</p>
              <p className="text-3xl font-semibold text-[#333333]">2</p>
              <p className="text-gray-700 text-sm mt-1">Completed tasks</p>
            </div>
            <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center">
              <Calendar size={24} className="text-[#333333]" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-[#CE1126] to-[#a00e1e] text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/90 mb-1">Performance</p>
              <p className="text-3xl font-semibold text-white">★ 4.9</p>
              <p className="text-white/80 text-sm mt-1">Average rating</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Award size={24} />
            </div>
          </div>
        </Card>
      </div>

      {/* Achievement Badge */}
      <Card className="bg-gradient-to-r from-yellow-50 to-amber-50 border-l-4 border-[#FCD116]">
        <div className="flex items-center gap-4">
          <div className="text-5xl">🏆</div>
          <div className="flex-1">
            <h3 className="text-[#FCD116] mb-2">Top Performer Badge</h3>
            <p className="text-gray-700 mb-1">
              Congratulations! You're in the top 10% of field workers this month.
            </p>
            <p className="text-sm text-gray-600">
              Keep up the excellent work and maintain your high completion rate!
            </p>
          </div>
        </div>
      </Card>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search completed tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
            />
          </div>

          <select
            value={monthFilter}
            onChange={(e) => setMonthFilter(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
          >
            <option value="all">All Time</option>
            <option value="this-month">This Month</option>
            <option value="last-month">Last Month</option>
            <option value="this-year">This Year</option>
          </select>
        </div>
      </Card>

      {/* Completed Tasks List */}
      <div className="space-y-4">
        {filteredTasks.map(task => (
          <Card
            key={task.id}
            onClick={() => onNavigate('task-details', task.id)}
            className="hover:shadow-lg transition-all cursor-pointer border-l-4 border-green-500"
          >
            <div className="flex gap-4">
              {task.photoUrl && (
                <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src={task.photoUrl}
                    alt={`Task ${task.id}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[#0038A8]">#{task.id}</span>
                    <StatusBadge status={task.status} size="sm" />
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Completed</p>
                    <p className="text-sm font-medium text-green-600">
                      {task.resolvedAt ? new Date(task.resolvedAt).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>
                </div>

                <h4 className="text-gray-900 mb-2">{task.categoryName}</h4>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{task.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar size={14} />
                    <span>
                      {task.assignedAt && task.resolvedAt
                        ? `${Math.ceil((new Date(task.resolvedAt).getTime() - new Date(task.assignedAt).getTime()) / (1000 * 60 * 60 * 24))} days to complete`
                        : 'Duration N/A'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500">
                    {[1, 2, 3, 4, 5].map(star => (
                      <span key={star}>★</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}

        {filteredTasks.length === 0 && (
          <Card className="text-center py-12">
            <CheckCircle size={48} className="text-gray-400 mx-auto mb-3" />
            <h4 className="text-gray-900 mb-2">No completed tasks found</h4>
            <p className="text-gray-600">Completed tasks will appear here</p>
          </Card>
        )}
      </div>

      {/* Monthly Performance Chart */}
      <Card>
        <h3 className="text-[#0038A8] mb-4">Monthly Performance</h3>
        <div className="space-y-4">
          {['November 2024', 'October 2024', 'September 2024'].map((month, idx) => {
            const count = idx === 0 ? 2 : idx === 1 ? 5 : 3;
            const maxCount = 10;
            const percentage = (count / maxCount) * 100;

            return (
              <div key={month}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900">{month}</span>
                  <span className="text-sm text-gray-600">{count} tasks</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-green-500 h-3 rounded-full transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}