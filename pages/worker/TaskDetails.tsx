import React, { useState, useEffect } from 'react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { StatusBadge } from '../../components/StatusBadge';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { reportDB, userDB, notificationDB } from '../../utils/supabase/database';
import { authService } from '../../utils/supabase/auth';
import { Report, ReportUpdate } from '../../types';
import { MapPin, Calendar, User, Upload, CheckCircle, ChevronLeft, Clock, Play, Send } from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

interface TaskDetailsProps {
  reportId: string;
  onNavigate: (page: string) => void;
}

export function TaskDetails({ reportId, onNavigate }: TaskDetailsProps) {
  const [report, setReport] = useState<Report | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [updateNotes, setUpdateNotes] = useState('');
  const [completionNotes, setCompletionNotes] = useState('');
  const [proofPhoto, setProofPhoto] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadReport();
  }, [reportId]);

  async function loadReport() {
    try {
      setIsLoading(true);
      const data = await reportDB.getById(reportId);
      setReport(data);
    } catch (error) {
      console.error('Error loading task:', error);
      toast.error('Failed to load task details');
    } finally {
      setIsLoading(false);
    }
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProofPhoto(reader.result as string);
        toast.success('Photo uploaded');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStartWork = async () => {
    if (!report) return;
    
    try {
      setIsSubmitting(true);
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
        userRole: 'worker',
        status: 'in-progress',
        notes: 'Worker has accepted the task and started working on it.',
        timestamp: new Date()
      };

      // Update report status
      await reportDB.update(report.id, {
        status: 'in-progress',
        updates: [...report.updates, update],
        updatedAt: new Date().toISOString()
      });

      // Notify citizen
      await notificationDB.create({
        userId: report.userId,
        title: 'Work Started',
        message: `The assigned worker has started working on your report.`,
        type: 'status_update',
        relatedId: report.id,
        read: false,
        createdAt: new Date().toISOString()
      });

      // Notify all staff
      const staffUsers = await userDB.getByRole('staff');
      for (const staff of staffUsers) {
        await notificationDB.create({
          userId: staff.id,
          title: 'Worker Started Task',
          message: `${currentUser.name} has started working on report ${report.id}.`,
          type: 'status_update',
          relatedId: report.id,
          read: false,
          createdAt: new Date().toISOString()
        });
      }

      toast.success('Task accepted and marked as In Progress');
      await loadReport();
    } catch (error) {
      console.error('Error starting work:', error);
      toast.error('Failed to start work');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddUpdate = async () => {
    if (!updateNotes.trim()) {
      toast.error('Please add update notes');
      return;
    }

    if (!report) return;

    try {
      setIsSubmitting(true);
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
        userRole: 'worker',
        status: 'in-progress',
        notes: updateNotes,
        timestamp: new Date()
      };

      // Update report
      await reportDB.update(report.id, {
        updates: [...report.updates, update],
        updatedAt: new Date().toISOString()
      });

      // Notify citizen
      await notificationDB.create({
        userId: report.userId,
        title: 'Work Progress Update',
        message: `Update on your report: ${updateNotes.substring(0, 50)}${updateNotes.length > 50 ? '...' : ''}`,
        type: 'status_update',
        relatedId: report.id,
        read: false,
        createdAt: new Date().toISOString()
      });

      // Notify all staff
      const staffUsers = await userDB.getByRole('staff');
      for (const staff of staffUsers) {
        await notificationDB.create({
          userId: staff.id,
          title: 'Worker Progress Update',
          message: `${currentUser.name} updated report ${report.id}: ${updateNotes.substring(0, 50)}${updateNotes.length > 50 ? '...' : ''}`,
          type: 'status_update',
          relatedId: report.id,
          read: false,
          createdAt: new Date().toISOString()
        });
      }

      toast.success('Progress update submitted');
      setUpdateNotes('');
      await loadReport();
    } catch (error) {
      console.error('Error adding update:', error);
      toast.error('Failed to add update');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitForReview = async () => {
    if (!proofPhoto) {
      toast.error('Please upload completion proof photo');
      return;
    }
    if (!completionNotes.trim()) {
      toast.error('Please add completion notes');
      return;
    }

    if (!report) return;

    try {
      setIsSubmitting(true);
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
        userRole: 'worker',
        status: 'for-review',
        notes: completionNotes,
        photoUrl: proofPhoto,
        timestamp: new Date()
      };

      // Update report
      await reportDB.update(report.id, {
        status: 'for-review',
        proofPhotoUrl: proofPhoto,
        proofNotes: completionNotes,
        updates: [...report.updates, update],
        updatedAt: new Date().toISOString()
      });

      // Notify citizen
      await notificationDB.create({
        userId: report.userId,
        title: 'Work Completed',
        message: 'The assigned worker has completed the work and submitted it for staff review.',
        type: 'success',
        relatedId: report.id,
        read: false,
        createdAt: new Date().toISOString()
      });

      // Notify all staff
      const staffUsers = await userDB.getByRole('staff');
      for (const staff of staffUsers) {
        await notificationDB.create({
          userId: staff.id,
          title: 'Work Ready for Review',
          message: `${currentUser.name} has completed work on report ${report.id} and submitted it for review.`,
          type: 'review',
          relatedId: report.id,
          read: false,
          createdAt: new Date().toISOString()
        });
      }

      toast.success('Task submitted for staff review');
      setTimeout(() => onNavigate('my-tasks'), 1500);
    } catch (error) {
      console.error('Error submitting for review:', error);
      toast.error('Failed to submit for review');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (!report) {
    return (
      <Card>
        <p className="text-gray-600">Task not found</p>
      </Card>
    );
  }

  const canStartWork = report.status === 'assigned';
  const canUpdateProgress = report.status === 'in-progress';
  const canSubmitForReview = report.status === 'in-progress';

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={() => onNavigate('my-tasks')}
        className="flex items-center gap-2 text-[#0038A8] hover:underline"
      >
        <ChevronLeft size={20} />
        Back to My Tasks
      </button>

      {/* Header */}
      <Card>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <h2 className="text-[#0038A8]">#{report.id}</h2>
              <StatusBadge status={report.status} />
            </div>
            <h3 className="text-gray-900 mb-4">{report.categoryName}</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <User size={16} />
                <span>Reported by: {report.userName}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar size={16} />
                <span>Submitted: {new Date(report.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Clock size={16} />
                <span>Assigned: {report.assignedAt ? new Date(report.assignedAt).toLocaleDateString() : 'N/A'}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin size={16} />
                <span>Barangay: {report.userBarangay}</span>
              </div>
            </div>
          </div>

          {report.photoUrl && (
            <div className="w-full md:w-64 h-64 rounded-lg overflow-hidden">
              <ImageWithFallback
                src={report.photoUrl}
                alt={`Task ${report.id}`}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      </Card>

      {/* Problem Description */}
      <Card>
        <h3 className="text-[#0038A8] mb-3">Problem Description</h3>
        <p className="text-gray-700 leading-relaxed">{report.description}</p>
      </Card>

      {/* Location */}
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
          <MapPin size={14} className="inline mr-1" />
          {report.address}
        </p>
      </Card>

      {/* Action Buttons - Start Work */}
      {canStartWork && (
        <Card className="bg-blue-50 border-l-4 border-[#0038A8]">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-[#0038A8] mb-1">Ready to start?</h4>
              <p className="text-gray-700 text-sm">Accept this task and mark it as in progress</p>
            </div>
            <Button onClick={handleStartWork} disabled={isSubmitting}>
              <Play size={18} className="inline mr-2" />
              Start Work
            </Button>
          </div>
        </Card>
      )}

      {/* Progress Updates */}
      {canUpdateProgress && (
        <Card>
          <h3 className="text-[#0038A8] mb-4">Add Progress Update</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Update Notes
              </label>
              <textarea
                value={updateNotes}
                onChange={(e) => setUpdateNotes(e.target.value)}
                placeholder="Describe your progress, materials used, work completed, etc."
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
              />
            </div>
            <Button onClick={handleAddUpdate} disabled={!updateNotes.trim() || isSubmitting}>
              <Send size={18} className="inline mr-2" />
              Submit Update
            </Button>
          </div>
        </Card>
      )}

      {/* Submit for Review */}
      {canSubmitForReview && (
        <Card className="bg-green-50 border-l-4 border-green-500">
          <h3 className="text-green-800 mb-4">Submit for Staff Review</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Completion Proof Photo *
              </label>
              <div className="flex items-center gap-3">
                <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-[#0038A8] transition-colors">
                  <Upload size={20} className="text-gray-400" />
                  <span className="text-gray-600">
                    {proofPhoto ? 'Photo Uploaded ✓' : 'Click to upload photo'}
                  </span>
                  <input
                    type="file"
                    onChange={handleFileUpload}
                    accept="image/*"
                    className="hidden"
                  />
                </label>
              </div>
              {proofPhoto && (
                <div className="mt-3 rounded-lg overflow-hidden">
                  <img src={proofPhoto} alt="Proof" className="w-full h-48 object-cover" />
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Completion Notes *
              </label>
              <textarea
                value={completionNotes}
                onChange={(e) => setCompletionNotes(e.target.value)}
                placeholder="Describe the work completed, materials used, and any additional information..."
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
              />
            </div>

            <Button
              onClick={handleSubmitForReview}
              disabled={!proofPhoto || !completionNotes.trim() || isSubmitting}
              fullWidth
            >
              <CheckCircle size={18} className="inline mr-2" />
              Submit for Review
            </Button>
          </div>
        </Card>
      )}

      {/* Timeline */}
      <Card>
        <h3 className="text-[#0038A8] mb-6">Work Timeline</h3>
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
              <h4 className="text-gray-900 mb-1">Report Submitted</h4>
              <p className="text-sm text-gray-500">
                {new Date(report.createdAt).toLocaleString()}
              </p>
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
                <div className="flex items-center gap-2 mb-1">
                  <StatusBadge status={update.status} size="sm" />
                  <span className="text-sm text-gray-500">
                    {new Date(update.timestamp).toLocaleString()}
                  </span>
                </div>
                <p className="text-gray-700 mb-1">{update.notes}</p>
                <p className="text-sm text-gray-500">By: {update.userName} ({update.userRole})</p>
                {update.photoUrl && (
                  <div className="mt-2 rounded overflow-hidden">
                    <img src={update.photoUrl} alt="Update" className="w-full h-32 object-cover" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}