import React from 'react';
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  Bell,
  User
} from 'lucide-react';
import { UserRole } from '../types';

interface MobileNavProps {
  role: UserRole;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function MobileNav({ role, currentPage, onNavigate }: MobileNavProps) {
  const citizenItems = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'submit', label: 'Submit', icon: PlusCircle },
    { id: 'my-reports', label: 'Reports', icon: FileText },
    { id: 'notifications', label: 'Alerts', icon: Bell },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  const items = role === 'citizen' ? citizenItems : citizenItems;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden z-40">
      <div className="flex justify-around items-center h-16">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors ${
                isActive
                  ? 'text-[#0038A8] bg-[#F5F7FA]'
                  : 'text-gray-500'
              }`}
            >
              <Icon size={20} />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
