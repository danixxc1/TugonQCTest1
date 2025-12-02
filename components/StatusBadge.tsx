import React from 'react';
import { ReportStatus } from '../types';

interface StatusBadgeProps {
  status: ReportStatus;
  size?: 'sm' | 'md';
}

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm'
  };

  const statusConfig: Record<ReportStatus, { bg: string; text: string; label: string }> = {
    pending: {
      bg: 'bg-yellow-100 border border-yellow-300',
      text: 'text-yellow-800',
      label: 'Pending Review'
    },
    validated: {
      bg: 'bg-cyan-100 border border-cyan-300',
      text: 'text-cyan-800',
      label: 'Validated'
    },
    assigned: {
      bg: 'bg-blue-100 border border-blue-300',
      text: 'text-blue-800',
      label: 'Assigned to Worker'
    },
    'in-progress': {
      bg: 'bg-indigo-100 border border-indigo-300',
      text: 'text-indigo-800',
      label: 'In Progress'
    },
    'for-review': {
      bg: 'bg-purple-100 border border-purple-300',
      text: 'text-purple-800',
      label: 'For Review'
    },
    resolved: {
      bg: 'bg-green-100 border border-green-300',
      text: 'text-green-800',
      label: 'Resolved'
    },
    rejected: {
      bg: 'bg-red-100 border border-red-300',
      text: 'text-red-800',
      label: 'Rejected'
    }
  };

  const config = statusConfig[status];

  return (
    <span className={`${config.bg} ${config.text} ${sizeClasses[size]} rounded-full inline-flex items-center justify-center`}>
      {config.label}
    </span>
  );
}
