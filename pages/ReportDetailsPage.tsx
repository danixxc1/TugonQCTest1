import React from 'react';
import { Card } from '../components/Card';
import { StatusBadge } from '../components/StatusBadge';
import { Button } from '../components/Button';
import { MapView } from '../components/MapView';
import { Report } from '../types';
import { Calendar, MapPin, User, Clock } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface ReportDetailsPageProps {
  report: Report;
  onBack: () => void;
}

export function ReportDetailsPage({ report, onBack }: ReportDetailsPageProps) {
  const categoryLabels: Record<string, string> = {
    pothole: 'Pothole',
    streetlight: 'Streetlight',
    drainage: 'Drainage',
    garbage: 'Garbage Collection',
    traffic: 'Traffic Signal',
    other: 'Other'
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <Button variant="secondary" onClick={onBack}>
          ← Back
        </Button>
        <span className="text-gray-600">Report ID: {report.id}</span>
      </div>

      {/* Photo Banner */}
      {report.photoUrl && (
        <div className="relative h-96 rounded-lg overflow-hidden">
          <ImageWithFallback
            src={report.photoUrl}
            alt={`Report ${report.id}`}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Report Details */}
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

      {/* Location Map */}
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
              <div className="w-1 h-full bg-gray-200 mt-2" />
            </div>
            <div className="flex-1 pb-8">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-gray-900">Report Submitted</h3>
                <span className="text-sm text-gray-500">
                  {new Date(report.createdAt).toLocaleString()}
                </span>
              </div>
              <p className="text-gray-600">Initial report submitted by {report.userName}</p>
            </div>
          </div>

          {/* Updates */}
          {report.updates.map((update, index) => (
            <div key={update.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white ${
                  update.status === 'resolved' ? 'bg-[#4CAF50]' :
                  update.status === 'in-progress' ? 'bg-[#2196F3]' :
                  'bg-[#FFC107]'
                }`}>
                  {index + 2}
                </div>
                {index < report.updates.length - 1 && (
                  <div className="w-1 h-full bg-gray-200 mt-2" />
                )}
              </div>
              <div className="flex-1 pb-8">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-gray-900">
                    Status Updated: <StatusBadge status={update.status} size="sm" />
                  </h3>
                  <span className="text-sm text-gray-500">
                    {new Date(update.timestamp).toLocaleString()}
                  </span>
                </div>
                <p className="text-gray-600 mb-1">{update.notes}</p>
                <p className="text-sm text-gray-500">Updated by: {update.staffName}</p>
              </div>
            </div>
          ))}

          {report.updates.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <Clock size={48} className="mx-auto mb-4 text-gray-300" />
              <p>Waiting for staff review...</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
