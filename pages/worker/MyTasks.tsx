import React, { useState, useEffect } from 'react';
import { Card } from '../../components/Card';
import { StatusBadge } from '../../components/StatusBadge';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { reportDB } from '../../utils/supabase/database';
import { authService } from '../../utils/supabase/auth';
import { Report } from '../../types';
import { Search, Filter, MapPin, Calendar, AlertTriangle } from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

interface MyTasksProps {
  onNavigate: (page: string, reportId?: string) => void;
}

export function MyTasks({ onNavigate }: MyTasksProps) {
  const [tasks, setTasks] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const currentUser = authService.getCurrentUser();

  useEffect(() => {
    async function loadTasks() {
      if (!currentUser) {
        setIsLoading(false);
        return;
      }

      try {
        const allReports = await reportDB.getAll();
        // Filter by worker ID since assignedTo stores the worker's ID
        const myTasks = allReports.filter(r => r.assignedTo === currentUser.id);
        setTasks(myTasks);
      } catch (error) {
        console.error('Error loading tasks:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadTasks();
  }, [currentUser?.id]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = 
      task.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.categoryName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.address.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const pendingCount = tasks.filter(t => t.status === 'assigned').length;
  const inProgressCount = tasks.filter(t => t.status === 'in-progress').length;
  const forReviewCount = tasks.filter(t => t.status === 'for-review').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[#0038A8] mb-2">My Tasks</h1>
          <p className="text-gray-600">Manage and update your assigned field work</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">Total Tasks</p>
          <p className="text-2xl font-semibold text-[#0038A8]">{tasks.length}</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card 
          className="cursor-pointer hover:shadow-lg transition-all border-l-4 border-[#0038A8]"
          onClick={() => setStatusFilter('assigned')}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Pending</p>
              <p className="text-2xl font-semibold text-[#0038A8]">{pendingCount}</p>
            </div>
            <div className="text-yellow-500">
              <AlertTriangle size={32} />
            </div>
          </div>
        </Card>

        <Card 
          className="cursor-pointer hover:shadow-lg transition-all border-l-4 border-[#FCD116]"
          onClick={() => setStatusFilter('in-progress')}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">In Progress</p>
              <p className="text-2xl font-semibold text-[#FCD116]">{inProgressCount}</p>
            </div>
            <div className="text-[#FCD116]">
              <Filter size={32} />
            </div>
          </div>
        </Card>

        <Card 
          className="cursor-pointer hover:shadow-lg transition-all border-l-4 border-[#CE1126]"
          onClick={() => setStatusFilter('for-review')}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">For Review</p>
              <p className="text-2xl font-semibold text-[#CE1126]">{forReviewCount}</p>
            </div>
            <div className="text-[#CE1126]">
              <Filter size={32} />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
          >
            <option value="all">All Status</option>
            <option value="assigned">Assigned</option>
            <option value="in-progress">In Progress</option>
            <option value="for-review">For Review</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
      </Card>

      {/* Tasks List */}
      <div className="space-y-4">
        {filteredTasks.map(task => (
          <Card
            key={task.id}
            onClick={() => onNavigate('task-details', task.id)}
            className="hover:shadow-lg transition-all cursor-pointer border-l-4 border-[#0038A8]"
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
                </div>
                
                <h4 className="text-gray-900 mb-2">{task.categoryName}</h4>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{task.description}</p>
                
                <div className="flex flex-col gap-1 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} />
                    <span>
                      Assigned: {new Date(task.assignedAt || task.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={14} />
                    <span className="truncate">{task.address}</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}

        {filteredTasks.length === 0 && (
          <Card className="text-center py-12">
            <Filter size={48} className="text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No tasks found</p>
            <p className="text-gray-500 text-sm mt-1">Try adjusting your filters</p>
          </Card>
        )}
      </div>

      {/* Results Summary */}
      <Card className="bg-gray-50">
        <div className="text-center text-gray-600">
          Showing {filteredTasks.length} of {tasks.length} tasks
        </div>
      </Card>
    </div>
  );
}