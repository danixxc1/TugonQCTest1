import React, { useState, useEffect } from 'react';
import { Calendar, Clock } from 'lucide-react';

interface DateTimeProps {
  showDate?: boolean;
  showTime?: boolean;
  showIcons?: boolean;
  className?: string;
}

export function DateTime({ showDate = true, showTime = true, showIcons = true, className = '' }: DateTimeProps) {
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDate = () => {
    return currentDateTime.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = () => {
    return currentDateTime.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  return (
    <div className={`flex flex-col md:flex-row md:items-center gap-1 md:gap-4 text-sm text-gray-600 ${className}`}>
      {showDate && (
        <div className="flex items-center gap-2">
          {showIcons && <Calendar size={16} className="flex-shrink-0" />}
          <span className="text-xs md:text-sm">{formatDate()}</span>
        </div>
      )}
      {showTime && (
        <div className="flex items-center gap-2">
          {showIcons && <Clock size={16} className="flex-shrink-0" />}
          <span className="font-mono text-xs md:text-sm tabular-nums">{formatTime()}</span>
        </div>
      )}
    </div>
  );
}
