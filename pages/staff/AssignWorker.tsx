import React, { useState, useEffect } from 'react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { StatusBadge } from '../../components/StatusBadge';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { reportDB, userDB, assignmentDB, notificationDB, barangayDB } from '../../utils/supabase/database';
import { authService } from '../../utils/supabase/auth';
import { Report, User, Barangay } from '../../types';
import { Users, Send, CheckCircle, Calendar, MapPin, AlertCircle } from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

interface AssignWorkerProps {
  onNavigate: (page: string) => void;
  reportId?: string | null;
}

export function AssignWorker({ onNavigate, reportId }: AssignWorkerProps) {
  const [reports, setReports] = useState<Report[]>([]);
  const [workers, setWorkers] = useState<User[]>([]);
  const [filteredWorkers, setFilteredWorkers] = useState<User[]>([]);
  const [barangays, setBarangays] = useState<Barangay[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedReport, setSelectedReport] = useState<string | null>(reportId || null);
  const [selectedWorker, setSelectedWorker] = useState<string>('');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('');
  const [selectedBarangay, setSelectedBarangay] = useState<string>('');
  const [instructions, setInstructions] = useState('');
  const [estimatedDays, setEstimatedDays] = useState('3');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const currentUser = authService.getCurrentUser();

  const departments = [
    'Public Works Department',
    'Traffic Management',
    'Field Operations',
    'Sanitation',
    'Engineering'
  ];

  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true);
        const [allReports, allUsers, allBarangays] = await Promise.all([
          reportDB.getAll(),
          userDB.getAll(),
          barangayDB.getAll()
        ]);
        
        // Filter for validated reports without assignment
        const unassignedReports = allReports.filter(r => r.status === 'validated' && !r.assignedTo);
        setReports(unassignedReports);
        
        // Filter for workers only
        const workerUsers = allUsers.filter(u => u.role === 'worker' && u.status === 'active');
        setWorkers(workerUsers);
        
        // Set barangays
        setBarangays(allBarangays);
      } catch (error) {
        console.error('Error loading data:', error);
        toast.error('Failed to load data');
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, []);

  const selectedReportData = reports.find(r => r.id === selectedReport);

  const handleAssign = async () => {
    if (!selectedReport || !selectedWorker || !instructions.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!currentUser) {
      toast.error('You must be logged in to assign workers');
      return;
    }

    try {
      setIsSubmitting(true);

      // Update report status and assignment
      const updatedReport = await reportDB.update(selectedReport, {
        status: 'assigned',
        assignedTo: selectedWorker,
        updatedAt: new Date().toISOString()
      });

      // Create assignment record
      await assignmentDB.create({
        reportId: selectedReport,
        workerId: selectedWorker,
        assignedBy: currentUser.id,
        assignedAt: new Date().toISOString(),
        instructions,
        estimatedDays: parseInt(estimatedDays),
        status: 'assigned'
      });

      // Get report and worker details for notification
      const worker = workers.find(w => w.id === selectedWorker);
      
      // Notify the worker
      await notificationDB.create({
        userId: selectedWorker,
        title: 'New Task Assigned',
        message: `You have been assigned to work on report ${selectedReport}`,
        type: 'assignment',
        relatedId: selectedReport,
        read: false,
        createdAt: new Date().toISOString()
      });

      // Notify the citizen
      if (updatedReport.userId) {
        await notificationDB.create({
          userId: updatedReport.userId,
          title: 'Worker Assigned to Your Report',
          message: `A worker has been assigned to your report. Work will begin soon.`,
          type: 'status_update',
          relatedId: selectedReport,
          read: false,
          createdAt: new Date().toISOString()
        });
      }

      toast.success('Worker assigned successfully!');
      
      // Reload data
      const allReports = await reportDB.getAll();
      const unassignedReports = allReports.filter(r => r.status === 'validated' && !r.assignedTo);
      setReports(unassignedReports);
      
      // Reset form
      setSelectedReport(null);
      setSelectedWorker('');
      setInstructions('');
      setEstimatedDays('3');
    } catch (error) {
      console.error('Error assigning worker:', error);
      toast.error('Failed to assign worker');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    // Filter workers based on selected department and barangay
    const filtered = workers.filter(worker => {
      const matchesDepartment = selectedDepartment ? worker.department === selectedDepartment : true;
      const matchesBarangay = selectedBarangay ? worker.barangay === selectedBarangay : true;
      return matchesDepartment && matchesBarangay;
    });
    setFilteredWorkers(filtered);
  }, [selectedDepartment, selectedBarangay, workers]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[#0038A8] mb-2">Assign Workers</h1>
        <p className="text-gray-600">Assign validated reports to field workers</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-l-4 border-[#0038A8]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Awaiting Assignment</p>
              <p className="text-2xl font-semibold text-[#0038A8]">{reports.length}</p>
            </div>
            <AlertCircle size={32} className="text-[#0038A8]" />
          </div>
        </Card>

        <Card className="border-l-4 border-[#28a745]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Available Workers</p>
              <p className="text-2xl font-semibold text-[#28a745]">{workers.length}</p>
            </div>
            <Users size={32} className="text-[#28a745]" />
          </div>
        </Card>

        <Card className="border-l-4 border-[#FCD116]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Assigned Today</p>
              <p className="text-2xl font-semibold text-[#FCD116]">3</p>
            </div>
            <Send size={32} className="text-[#FCD116]" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Unassigned Reports */}
        <div className="space-y-4">
          <Card>
            <h3 className="text-[#0038A8] mb-4">Reports Awaiting Assignment</h3>
            <p className="text-gray-600 text-sm mb-4">Select a report to assign to a worker</p>

            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {reports.map(report => (
                <div
                  key={report.id}
                  onClick={() => setSelectedReport(report.id)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedReport === report.id
                      ? 'border-[#0038A8] bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex gap-3">
                    {report.photoUrl && (
                      <div className="w-20 h-20 rounded overflow-hidden flex-shrink-0">
                        <ImageWithFallback
                          src={report.photoUrl}
                          alt={`Report ${report.id}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[#0038A8] text-sm">#{report.id}</span>
                        <StatusBadge status={report.status} size="sm" />
                      </div>
                      <h4 className="text-gray-900 mb-1">{report.categoryName}</h4>
                      <p className="text-gray-600 text-sm line-clamp-2 mb-2">{report.description}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <MapPin size={12} />
                        <span className="truncate">{report.userBarangay}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {reports.length === 0 && (
                <div className="text-center py-8">
                  <CheckCircle size={48} className="text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">All reports have been assigned</p>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Assignment Form */}
        <div className="space-y-4">
          {selectedReportData ? (
            <>
              <Card>
                <h3 className="text-[#0038A8] mb-4">Report Details</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-gray-600">Report ID</label>
                    <p className="font-medium text-gray-900">#{selectedReportData.id}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Category</label>
                    <p className="font-medium text-gray-900">{selectedReportData.categoryName}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Priority</label>
                    <div className="mt-1">
                      <StatusBadge status={selectedReportData.status} />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Location</label>
                    <p className="text-gray-900">{selectedReportData.address}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Description</label>
                    <p className="text-gray-700 text-sm">{selectedReportData.description}</p>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="text-[#0038A8] mb-4">Assign to Worker</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select Department
                    </label>
                    <select
                      value={selectedDepartment}
                      onChange={(e) => setSelectedDepartment(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                    >
                      <option value="">Choose a department...</option>
                      {departments.map(department => (
                        <option key={department} value={department}>
                          {department}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select Barangay
                    </label>
                    <select
                      value={selectedBarangay}
                      onChange={(e) => setSelectedBarangay(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                    >
                      <option value="">Choose a barangay...</option>
                      {barangays.map(barangay => (
                        <option key={barangay.id} value={barangay.name}>
                          {barangay.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select Worker *
                    </label>
                    <select
                      value={selectedWorker}
                      onChange={(e) => setSelectedWorker(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                    >
                      <option value="">Choose a worker...</option>
                      {filteredWorkers.map(worker => (
                        <option key={worker.id} value={worker.id}>
                          {worker.name} - {worker.department}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Estimated Completion (days)
                    </label>
                    <input
                      type="number"
                      value={estimatedDays}
                      onChange={(e) => setEstimatedDays(e.target.value)}
                      min="1"
                      max="30"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Instructions for Worker *
                    </label>
                    <textarea
                      value={instructions}
                      onChange={(e) => setInstructions(e.target.value)}
                      placeholder="Provide detailed instructions, safety requirements, materials needed, etc."
                      rows={6}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Be specific about requirements, safety measures, and expected deliverables
                    </p>
                  </div>

                  <Button
                    onClick={handleAssign}
                    fullWidth
                    disabled={!selectedWorker || !instructions.trim() || isSubmitting}
                  >
                    <Send size={18} className="inline mr-2" />
                    Assign Task to Worker
                  </Button>
                </div>
              </Card>
            </>
          ) : (
            <Card className="text-center py-12">
              <Users size={48} className="text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">Select a report from the left to assign a worker</p>
            </Card>
          )}
        </div>
      </div>

      {/* Available Workers Overview */}
      <Card>
        <h3 className="text-[#0038A8] mb-4">
          {selectedDepartment || selectedBarangay 
            ? 'Filtered Workers' 
            : 'Available Field Workers'}
        </h3>
        {selectedDepartment || selectedBarangay ? (
          <p className="text-sm text-gray-600 mb-4">
            {selectedDepartment && selectedBarangay 
              ? `Showing workers from ${selectedDepartment} in ${selectedBarangay}`
              : selectedDepartment 
              ? `Showing workers from ${selectedDepartment}`
              : `Showing workers from ${selectedBarangay}`}
          </p>
        ) : (
          <p className="text-sm text-gray-600 mb-4">
            Use the department and barangay filters above to find specific workers
          </p>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(selectedDepartment || selectedBarangay ? filteredWorkers : workers.slice(0, 9)).map(worker => (
            <div key={worker.id} className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-[#0038A8] rounded-full flex items-center justify-center text-white font-semibold">
                  {worker.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{worker.name}</p>
                  <p className="text-xs text-gray-600 truncate">{worker.department}</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 text-xs">{worker.barangay}</span>
                <span className="text-green-600 font-medium">Available</span>
              </div>
            </div>
          ))}
          
          {(selectedDepartment || selectedBarangay) && filteredWorkers.length === 0 && (
            <div className="col-span-full text-center py-8">
              <Users size={48} className="text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">No workers found matching the selected filters</p>
              <p className="text-sm text-gray-500 mt-1">Try adjusting your department or barangay selection</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}