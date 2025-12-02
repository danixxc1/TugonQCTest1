import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { StatusBadge } from '../components/StatusBadge';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { reportDB, userDB, notificationDB } from '../utils/supabase/database';
import { authService } from '../utils/supabase/auth';
import { Report, UserRole, ReportUpdate } from '../types';
import { Calendar, MapPin, User, Clock, ChevronLeft, CheckCircle, AlertCircle, Send, FileText, XCircle } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

interface ReportDetailsProps {
  reportId: string;
  userRole: UserRole;
  onNavigate: (page: string, reportId?: string) => void;
}

export function ReportDetails({ reportId, userRole, onNavigate }: ReportDetailsProps) {
  const [report, setReport] = useState<Report | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showValidateModal, setShowValidateModal] = useState(false);
  const [showInvalidateModal, setShowInvalidateModal] = useState(false);
  const [showResolveModal, setShowResolveModal] = useState(false);
  const [showReturnToWorkerModal, setShowReturnToWorkerModal] = useState(false);
  const [validationNotes, setValidationNotes] = useState('');
  const [invalidationRemark, setInvalidationRemark] = useState('');
  const [resolutionNotes, setResolutionNotes] = useState('');
  const [returnNotes, setReturnNotes] = useState('');

  useEffect(() => {
    async function loadReport() {
      try {
        setIsLoading(true);
        const data = await reportDB.getById(reportId);
        setReport(data);
      } catch (error) {
        console.error('Error loading report:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadReport();
  }, [reportId]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (!report) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card className="text-center py-12">
          <AlertCircle size={48} className="text-gray-400 mx-auto mb-3" />
          <h4 className="text-gray-900 mb-2">Report not found</h4>
          <p className="text-gray-600 mb-4">The report you're looking for doesn't exist.</p>
          <Button onClick={() => onNavigate(getBackPage(userRole))}>
            Go Back
          </Button>
        </Card>
      </div>
    );
  }

  const canValidate = userRole === 'staff' && report.status === 'pending';
  const canAssign = userRole === 'staff' && report.status === 'validated' && !report.assignedTo;
  const canReview = userRole === 'staff' && report.status === 'for-review';

  const handleValidate = async () => {
    if (!validationNotes.trim()) {
      toast.error('Please add validation notes');
      return;
    }

    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) {
        toast.error('You must be logged in');
        return;
      }

      // Create update entry
      const update: ReportUpdate = {
        id: `UPD-${Date.now()}`,
        reportId: report.id,
        userId: currentUser.id,
        userName: currentUser.name,
        userRole: 'staff',
        status: 'validated',
        notes: validationNotes,
        timestamp: new Date()
      };

      // Update report
      await reportDB.update(report.id, {
        status: 'validated',
        validatedBy: currentUser.name,
        validatedAt: new Date().toISOString(),
        updates: [...report.updates, update],
        updatedAt: new Date().toISOString()
      });

      // Notify citizen
      await notificationDB.create({
        userId: report.userId,
        title: 'Report Validated',
        message: 'Your report has been validated by staff and will be assigned to a worker shortly.',
        type: 'success',
        relatedId: report.id,
        read: false,
        createdAt: new Date().toISOString()
      });

      toast.success('Report validated successfully');
      setShowValidateModal(false);
      setValidationNotes('');
      setTimeout(() => onNavigate('all-reports'), 1500);
    } catch (error) {
      console.error('Error validating report:', error);
      toast.error('Failed to validate report');
    }
  };

  const handleInvalidate = async () => {
    if (!invalidationRemark.trim()) {
      toast.error('Please provide a reason for invalidation');
      return;
    }

    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) {
        toast.error('You must be logged in');
        return;
      }

      // Create update entry
      const update: ReportUpdate = {
        id: `UPD-${Date.now()}`,
        reportId: report.id,
        userId: currentUser.id,
        userName: currentUser.name,
        userRole: 'staff',
        status: 'rejected',
        notes: `Report invalidated: ${invalidationRemark}`,
        timestamp: new Date()
      };

      // Update report
      await reportDB.update(report.id, {
        status: 'rejected',
        updates: [...report.updates, update],
        updatedAt: new Date().toISOString()
      });

      // Notify citizen
      await notificationDB.create({
        userId: report.userId,
        title: 'Report Invalidated',
        message: `Your report has been invalidated. Reason: ${invalidationRemark}`,
        type: 'error',
        relatedId: report.id,
        read: false,
        createdAt: new Date().toISOString()
      });

      toast.success('Report invalidated and citizen notified');
      setShowInvalidateModal(false);
      setInvalidationRemark('');
      setTimeout(() => onNavigate('all-reports'), 1500);
    } catch (error) {
      console.error('Error invalidating report:', error);
      toast.error('Failed to invalidate report');
    }
  };

  const handleResolve = async () => {
    if (!resolutionNotes.trim()) {
      toast.error('Please add resolution notes');
      return;
    }

    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) {
        toast.error('You must be logged in');
        return;
      }

      // Create update entry
      const update: ReportUpdate = {
        id: `UPD-${Date.now()}`,
        reportId: report.id,
        userId: currentUser.id,
        userName: currentUser.name,
        userRole: 'staff',
        status: 'resolved',
        notes: resolutionNotes,
        timestamp: new Date()
      };

      // Update report
      await reportDB.update(report.id, {
        status: 'resolved',
        resolvedAt: new Date().toISOString(),
        updates: [...report.updates, update],
        updatedAt: new Date().toISOString()
      });

      // Notify citizen
      await notificationDB.create({
        userId: report.userId,
        title: 'Report Resolved',
        message: 'Your report has been resolved. Thank you for using TugonQC!',
        type: 'success',
        relatedId: report.id,
        read: false,
        createdAt: new Date().toISOString()
      });

      // Notify worker if assigned
      if (report.assignedTo) {
        await notificationDB.create({
          userId: report.assignedTo,
          title: 'Task Approved',
          message: `Your work on report ${report.id} has been approved and marked as resolved.`,
          type: 'success',
          relatedId: report.id,
          read: false,
          createdAt: new Date().toISOString()
        });
      }

      toast.success('Report marked as resolved');
      setShowResolveModal(false);
      setResolutionNotes('');
      setTimeout(() => onNavigate('all-reports'), 1500);
    } catch (error) {
      console.error('Error resolving report:', error);
      toast.error('Failed to resolve report');
    }
  };

  const handleReturnToWorker = async () => {
    if (!returnNotes.trim()) {
      toast.error('Please provide notes for the worker');
      return;
    }

    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) {
        toast.error('You must be logged in');
        return;
      }

      // Create update entry
      const update: ReportUpdate = {
        id: `UPD-${Date.now()}`,
        reportId: report.id,
        userId: currentUser.id,
        userName: currentUser.name,
        userRole: 'staff',
        status: 'in-progress',
        notes: `Returned to worker for revision: ${returnNotes}`,
        timestamp: new Date()
      };

      // Update report back to in-progress
      await reportDB.update(report.id, {
        status: 'in-progress',
        updates: [...report.updates, update],
        updatedAt: new Date().toISOString()
      });

      // Notify worker
      if (report.assignedTo) {
        await notificationDB.create({
          userId: report.assignedTo,
          title: 'Work Needs Revision',
          message: `Your work on report ${report.id} needs revision: ${returnNotes}`,
          type: 'warning',
          relatedId: report.id,
          read: false,
          createdAt: new Date().toISOString()
        });
      }

      toast.success('Returned to worker for revision');
      setShowReturnToWorkerModal(false);
      setReturnNotes('');
      setTimeout(() => onNavigate('all-reports'), 1500);
    } catch (error) {
      console.error('Error returning to worker:', error);
      toast.error('Failed to return to worker');
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => onNavigate(getBackPage(userRole))}
          className="flex items-center gap-2 text-[#0038A8] hover:underline"
        >
          <ChevronLeft size={20} />
          Back to {userRole === 'citizen' ? 'My Reports' : userRole === 'staff' ? 'All Reports' : 'My Tasks'}
        </button>
        <div className="text-right">
          <p className="text-gray-600 text-sm">Report ID</p>
          <p className="text-[#0038A8] font-semibold">{report.id}</p>
        </div>
      </div>

      {/* Photo Banner */}
      {report.photoUrl && (
        <Card padding="none" className="overflow-hidden">
          <div className="relative h-96">
            <ImageWithFallback
              src={report.photoUrl}
              alt={`Report ${report.id}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4">
              <StatusBadge status={report.status} />
            </div>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Report Details */}
          <Card>
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span 
                    className="px-3 py-1 rounded text-white text-sm"
                    style={{ backgroundColor: getCategoryColor(report.categoryId) }}
                  >
                    {report.categoryName}
                  </span>
                  <StatusBadge status={report.status} />
                </div>
                <h2 className="text-[#0038A8] mb-2">{report.categoryName} Issue</h2>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-gray-600">
                <User size={18} />
                <span>Reported by: <strong>{report.userName}</strong> • {report.userBarangay}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar size={18} />
                <span>Submitted: {new Date(report.createdAt).toLocaleString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin size={18} />
                <span>{report.address}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h4 className="text-gray-900 mb-2">Description</h4>
              <p className="text-gray-700 leading-relaxed">{report.description}</p>
            </div>
          </Card>

          {/* Location Map */}
          <Card>
            <h3 className="text-[#0038A8] mb-4">Location</h3>
            <div className="aspect-video rounded-lg overflow-hidden bg-gray-100 mb-3">
              <iframe
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${report.longitude - 0.01},${report.latitude - 0.01},${report.longitude + 0.01},${report.latitude + 0.01}&layer=mapnik&marker=${report.latitude},${report.longitude}`}
                className="w-full h-full border-0"
                title="Location Map"
              />
            </div>
            <p className="text-sm text-gray-600">
              Coordinates: {report.latitude.toFixed(6)}, {report.longitude.toFixed(6)}
            </p>
          </Card>

          {/* Status Timeline */}
          <Card>
            <h3 className="text-[#0038A8] mb-6">Status Timeline</h3>
            
            <div className="space-y-6">
              {/* Initial submission */}
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 bg-[#0038A8] rounded-full flex items-center justify-center text-white">
                    1
                  </div>
                  <div className="w-1 flex-1 bg-gray-200 mt-2" />
                </div>
                <div className="flex-1 pb-8">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-gray-900">Report Submitted</h4>
                    <span className="text-sm text-gray-500">
                      {new Date(report.createdAt).toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                  <p className="text-gray-600">Citizen report submitted by {report.userName}</p>
                </div>
              </div>

              {/* Updates */}
              {report.updates.map((update, index) => (
                <div key={update.id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white ${
                      update.status === 'resolved' ? 'bg-green-500' :
                      update.status === 'for-review' ? 'bg-purple-500' :
                      update.status === 'in-progress' ? 'bg-blue-500' :
                      update.status === 'assigned' ? 'bg-indigo-500' :
                      update.status === 'validated' ? 'bg-cyan-500' :
                      'bg-yellow-500'
                    }`}>
                      {index + 2}
                    </div>
                    {index < report.updates.length - 1 && (
                      <div className="w-1 flex-1 bg-gray-200 mt-2" />
                    )}
                  </div>
                  <div className="flex-1 pb-8">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <StatusBadge status={update.status} size="sm" />
                      </div>
                      <span className="text-sm text-gray-500">
                        {new Date(update.timestamp).toLocaleString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    <p className="text-gray-700 mb-1">{update.notes}</p>
                    <p className="text-sm text-gray-500">By: {update.userName} ({update.userRole})</p>
                  </div>
                </div>
              ))}

              {report.updates.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Clock size={48} className="mx-auto mb-3 text-gray-300" />
                  <p>Waiting for staff validation...</p>
                </div>
              )}
            </div>
          </Card>

          {/* Worker Proof (if completed) */}
          {report.proofPhotoUrl && (
            <Card>
              <h3 className="text-[#0038A8] mb-4">Work Completion Proof</h3>
              <div className="rounded-lg overflow-hidden mb-3">
                <ImageWithFallback
                  src={report.proofPhotoUrl}
                  alt="Completion proof"
                  className="w-full h-auto"
                />
              </div>
              {report.proofNotes && (
                <div className="bg-green-50 border-l-4 border-green-500 p-4">
                  <p className="text-gray-700">{report.proofNotes}</p>
                </div>
              )}
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Actions */}
          {userRole === 'staff' && (
            <Card>
              <h3 className="text-[#0038A8] mb-4">Staff Actions</h3>
              <div className="space-y-3">
                {canValidate && (
                  <>
                    <Button fullWidth onClick={() => setShowValidateModal(true)}>
                      <CheckCircle size={18} className="inline mr-2" />
                      Validate Report
                    </Button>
                    <Button fullWidth variant="danger" onClick={() => setShowInvalidateModal(true)}>
                      <XCircle size={18} className="inline mr-2" />
                      Invalidate Report
                    </Button>
                  </>
                )}
                {canAssign && (
                  <Button fullWidth onClick={() => onNavigate('assign-worker', report.id)}>
                    <Send size={18} className="inline mr-2" />
                    Assign to Worker
                  </Button>
                )}
                {canReview && (
                  <>
                    <Button fullWidth onClick={() => setShowResolveModal(true)}>
                      <CheckCircle size={18} className="inline mr-2" />
                      Mark as Resolved
                    </Button>
                    <Button fullWidth variant="secondary" onClick={() => setShowReturnToWorkerModal(true)}>
                      <Send size={18} className="inline mr-2" />
                      Return to Worker
                    </Button>
                  </>
                )}
              </div>
            </Card>
          )}

          {/* Report Info */}
          <Card>
            <h3 className="text-[#0038A8] mb-4">Report Information</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Status</span>
                <StatusBadge status={report.status} size="sm" />
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Category</span>
                <span className="font-medium text-gray-900">{report.categoryName}</span>
              </div>
              {report.validatedBy && (
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Validated By</span>
                  <span className="font-medium text-gray-900">{report.validatedBy}</span>
                </div>
              )}
              {report.assignedTo && (
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Assigned To</span>
                  <span className="font-medium text-gray-900">{report.assignedTo}</span>
                </div>
              )}
              {report.resolvedAt && (
                <div className="flex justify-between py-2">
                  <span className="text-gray-600">Resolved On</span>
                  <span className="font-medium text-gray-900">
                    {new Date(report.resolvedAt).toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>
          </Card>

          {/* Contact Info */}
          <Card>
            <h3 className="text-[#0038A8] mb-4">Reporter Contact</h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-600">Name</p>
              <p className="font-medium text-gray-900">{report.userName}</p>
              <p className="text-gray-600 mt-3">Barangay</p>
              <p className="font-medium text-gray-900">{report.userBarangay}</p>
            </div>
          </Card>
        </div>
      </div>

      {/* Validate Modal */}
      <Modal
        isOpen={showValidateModal}
        onClose={() => setShowValidateModal(false)}
        title="Validate Report"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            Confirm that this report is valid and should proceed to worker assignment.
          </p>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Validation Notes *
            </label>
            <textarea
              value={validationNotes}
              onChange={(e) => setValidationNotes(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0038A8] focus:border-transparent"
              rows={4}
              placeholder="Add notes about the validation..."
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button onClick={handleValidate} fullWidth>
              Validate Report
            </Button>
            <Button
              onClick={() => setShowValidateModal(false)}
              variant="secondary"
              fullWidth
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

      {/* Invalidate Modal */}
      <Modal
        isOpen={showInvalidateModal}
        onClose={() => setShowInvalidateModal(false)}
        title="Invalidate Report"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            Please provide a reason for invalidating this report. The citizen will be notified.
          </p>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Invalidation Reason *
            </label>
            <textarea
              value={invalidationRemark}
              onChange={(e) => setInvalidationRemark(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0038A8] focus:border-transparent"
              rows={4}
              placeholder="Explain why this report is invalid..."
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button onClick={handleInvalidate} variant="danger" fullWidth>
              Invalidate Report
            </Button>
            <Button
              onClick={() => setShowInvalidateModal(false)}
              variant="secondary"
              fullWidth
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

      {/* Resolve Modal */}
      <Modal
        isOpen={showResolveModal}
        onClose={() => setShowResolveModal(false)}
        title="Mark as Resolved"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            Confirm that the work has been completed satisfactorily and mark this report as resolved.
          </p>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Resolution Notes *
            </label>
            <textarea
              value={resolutionNotes}
              onChange={(e) => setResolutionNotes(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0038A8] focus:border-transparent"
              rows={4}
              placeholder="Add notes about the resolution..."
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button onClick={handleResolve} fullWidth>
              Mark as Resolved
            </Button>
            <Button
              onClick={() => setShowResolveModal(false)}
              variant="secondary"
              fullWidth
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

      {/* Return to Worker Modal */}
      <Modal
        isOpen={showReturnToWorkerModal}
        onClose={() => setShowReturnToWorkerModal(false)}
        title="Return to Worker"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            Return this report to the worker for additional work or corrections.
          </p>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Notes for Worker *
            </label>
            <textarea
              value={returnNotes}
              onChange={(e) => setReturnNotes(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0038A8] focus:border-transparent"
              rows={4}
              placeholder="Explain what needs to be corrected or completed..."
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button onClick={handleReturnToWorker} variant="secondary" fullWidth>
              Return to Worker
            </Button>
            <Button
              onClick={() => setShowReturnToWorkerModal(false)}
              variant="secondary"
              fullWidth
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function getCategoryColor(categoryId: string): string {
  const colorMap: Record<string, string> = {
    'CAT-001': '#CE1126',
    'CAT-002': '#FCD116',
    'CAT-003': '#0038A8',
    'CAT-004': '#17a2b8',
    'CAT-005': '#28a745',
    'CAT-006': '#6c757d',
    'CAT-007': '#ffc107',
    'CAT-008': '#333333'
  };
  return colorMap[categoryId] || '#0038A8';
}

function getBackPage(userRole: UserRole): string {
  if (userRole === 'citizen') return 'my-reports';
  if (userRole === 'staff') return 'all-reports';
  if (userRole === 'worker') return 'my-tasks';
  return 'admin-dashboard';
}