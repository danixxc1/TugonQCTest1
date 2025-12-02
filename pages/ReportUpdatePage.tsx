import React, { useState } from 'react';
import { Card } from '../components/Card';
import { StatusBadge } from '../components/StatusBadge';
import { Button } from '../components/Button';
import { Select } from '../components/Select';
import { Textarea } from '../components/Textarea';
import { MapView } from '../components/MapView';
import { Report, ReportStatus } from '../types';
import { Calendar, MapPin, User } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface ReportUpdatePageProps {
  report: Report;
  onUpdate: (reportId: string, status: ReportStatus, notes: string) => void;
  onBack: () => void;
}

export function ReportUpdatePage({ report, onUpdate, onBack }: ReportUpdatePageProps) {
  const [status, setStatus] = useState<string>(report.status);
  const [notes, setNotes] = useState('');

  const categoryLabels: Record<string, string> = {
    pothole: 'Pothole',
    streetlight: 'Streetlight',
    drainage: 'Drainage',
    garbage: 'Garbage Collection',
    traffic: 'Traffic Signal',
    other: 'Other'
  };

  const statusOptions = [
    { value: 'pending', label: 'Pending' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'resolved', label: 'Resolved' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notes.trim()) {
      alert('Please add notes for this update');
      return;
    }
    onUpdate(report.id, status as ReportStatus, notes);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <Button variant="secondary" onClick={onBack}>
          ← Back to Reports
        </Button>
        <span className="text-gray-600">Report ID: {report.id}</span>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Report Details - Left Side */}
        <div className="lg:col-span-2 space-y-6">
          {/* Photo */}
          {report.photoUrl && (
            <div className="relative h-96 rounded-lg overflow-hidden">
              <ImageWithFallback
                src={report.photoUrl}
                alt={`Report ${report.id}`}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Details Card */}
          <Card>
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="bg-[#0038A8] text-white px-3 py-1 rounded-lg text-sm">
                    {categoryLabels[report.category]}
                  </span>
                  <StatusBadge status={report.status} />
                </div>
                <h2 className="text-[#0038A8]">{categoryLabels[report.category]} Issue</h2>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar size={18} />
                <span>Submitted: {new Date(report.createdAt).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}</span>
              </div>

              <div className="flex items-center gap-2 text-gray-600">
                <User size={18} />
                <span>Reported by: {report.userName}</span>
              </div>

              <div className="flex items-center gap-2 text-gray-600">
                <MapPin size={18} />
                <span>{report.address}</span>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <h3 className="text-gray-700 mb-2">Description</h3>
                <p className="text-gray-600">{report.description}</p>
              </div>
            </div>
          </Card>

          {/* Map */}
          <Card>
            <h3 className="text-[#0038A8] mb-6">Location</h3>
            <div className="h-96">
              <MapView
                latitude={report.latitude}
                longitude={report.longitude}
                zoom={16}
              />
            </div>
            <div className="mt-4 text-sm text-gray-600">
              <p>Coordinates: {report.latitude.toFixed(6)}, {report.longitude.toFixed(6)}</p>
            </div>
          </Card>
        </div>

        {/* Update Form - Right Side */}
        <div className="space-y-6">
          <Card>
            <h3 className="text-[#0038A8] mb-6">Update Report</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <Select
                label="Status"
                value={status}
                onChange={setStatus}
                options={statusOptions}
                required
              />

              <Textarea
                label="Staff Notes"
                placeholder="Add notes about this update..."
                value={notes}
                onChange={setNotes}
                required
                rows={6}
              />

              <Button type="submit" fullWidth>
                Save Update
              </Button>
            </form>
          </Card>

          {/* Update History */}
          <Card>
            <h3 className="text-[#0038A8] mb-6">Update History</h3>
            
            {report.updates.length > 0 ? (
              <div className="space-y-4">
                {report.updates.map((update) => (
                  <div key={update.id} className="border-l-4 border-[#0038A8] pl-4 py-2">
                    <div className="flex items-center gap-2 mb-2">
                      <StatusBadge status={update.status} size="sm" />
                      <span className="text-xs text-gray-500">
                        {new Date(update.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{update.notes}</p>
                    <p className="text-xs text-gray-500">By: {update.staffName}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">No updates yet</p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
