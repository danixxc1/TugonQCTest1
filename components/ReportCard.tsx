import React from 'react';
import { Card } from './Card';
import { StatusBadge } from './StatusBadge';
import { Report } from '../types';
import { Calendar, MapPin, User as UserIcon } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ReportCardProps {
  report: Report;
  onClick?: () => void;
  showUser?: boolean;
  variant?: 'compact' | 'detailed';
}

export function ReportCard({ report, onClick, showUser = false, variant = 'detailed' }: ReportCardProps) {
  if (variant === 'compact') {
    return (
      <Card padding="sm" onClick={onClick} className="hover:shadow-lg transition-all cursor-pointer border-l-4" style={{ borderLeftColor: getCategoryColor(report.categoryId) }}>
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[#0038A8] text-sm">#{report.id}</span>
              <StatusBadge status={report.status} size="sm" />
            </div>
            <h4 className="text-gray-900 mb-1">{report.categoryName}</h4>
            <p className="text-gray-600 text-sm line-clamp-1">{report.description}</p>
          </div>
          {report.photoUrl && (
            <div className="w-16 h-16 rounded overflow-hidden flex-shrink-0 ml-3">
              <ImageWithFallback
                src={report.photoUrl}
                alt={`Report ${report.id}`}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      </Card>
    );
  }

  return (
    <Card padding="md" onClick={onClick} className="hover:shadow-xl transition-all cursor-pointer">
      <div className="flex gap-4">
        {report.photoUrl && (
          <div className="w-32 h-32 rounded-lg overflow-hidden flex-shrink-0">
            <ImageWithFallback
              src={report.photoUrl}
              alt={`Report ${report.id}`}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[#0038A8]">#{report.id}</span>
                <span 
                  className="px-2 py-0.5 rounded text-xs text-white"
                  style={{ backgroundColor: getCategoryColor(report.categoryId) }}
                >
                  {report.categoryName}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={report.status} />
              </div>
            </div>
          </div>
          
          <p className="text-gray-700 mb-3 line-clamp-2">{report.description}</p>
          
          <div className="flex flex-col gap-1.5 text-sm text-gray-600">
            {showUser && (
              <div className="flex items-center gap-2">
                <UserIcon size={14} />
                <span>{report.userName} • {report.userBarangay}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Calendar size={14} />
              <span>{new Date(report.createdAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={14} />
              <span className="truncate">{report.address}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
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