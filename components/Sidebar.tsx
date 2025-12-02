import React from 'react';
import { Logo } from './Logo';
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  Bell,
  User,
  LogOut,
  BarChart3,
  Users,
  Settings,
  Briefcase,
  FolderKanban,
  Shield,
  List,
  MapPin
} from 'lucide-react';
import { UserRole } from '../types';

interface SidebarProps {
  role: UserRole;
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  userName?: string;
  isOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ role, currentPage, onNavigate, onLogout, userName, isOpen = false, onClose }: SidebarProps) {
  const citizenItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'submit', label: 'Submit Report', icon: PlusCircle },
    { id: 'my-reports', label: 'My Reports', icon: FileText },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  const staffItems = [
    { id: 'staff-dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'all-reports', label: 'All Reports', icon: FileText },
    { id: 'assign-worker', label: 'Assign Workers', icon: Briefcase },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const workerItems = [
    { id: 'worker-dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'my-tasks', label: 'My Tasks', icon: FolderKanban },
    { id: 'task-history', label: 'Task History', icon: List },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  const adminItems = [
    { id: 'admin-dashboard', label: 'Dashboard', icon: Shield },
    { id: 'manage-users', label: 'Manage Users', icon: Users },
    { id: 'manage-categories', label: 'Categories', icon: FolderKanban },
    { id: 'manage-barangays', label: 'Barangays', icon: MapPin },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const getItems = () => {
    switch (role) {
      case 'citizen': return citizenItems;
      case 'staff': return staffItems;
      case 'worker': return workerItems;
      case 'admin': return adminItems;
      default: return citizenItems;
    }
  };

  const items = getItems();

  const getRoleLabel = () => {
    switch (role) {
      case 'citizen': return 'Citizen';
      case 'staff': return 'Staff';
      case 'worker': return 'Field Worker';
      case 'admin': return 'Administrator';
      default: return '';
    }
  };

  const handleNavigate = (page: string) => {
    onNavigate(page);
    if (onClose) {
      onClose();
    }
  };

  return (
    <>
      <div className={`
        w-64 bg-gradient-to-b from-[#0038A8] via-[#002a75] to-[#001f5c] text-white h-screen flex flex-col fixed left-0 top-0 shadow-2xl z-40 
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <Logo size="md" variant="white" />
          {/* Close button for mobile */}
          <button
            onClick={onClose}
            className="lg:hidden p-1 hover:bg-white/10 rounded transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        {/* User Info */}
        <div className="px-6 py-4 border-b border-white/10 bg-white/5">
          <p className="text-xs text-white/60 mb-1">{getRoleLabel()}</p>
          <p className="text-sm truncate">{userName || 'User'}</p>
        </div>

        <nav className="flex-1 py-4 overflow-y-auto">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-6 py-3 transition-all ${
                  isActive
                    ? 'bg-[#CE1126] border-l-4 border-white text-white font-medium shadow-lg'
                    : 'hover:bg-white/10 text-white/80 hover:text-white'
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <button
          onClick={onLogout}
          className="flex items-center gap-3 px-6 py-4 hover:bg-white/10 transition-colors border-t border-white/10 text-white/80 hover:text-white"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-white/10 text-xs text-white/60">
          <p>Quezon City Government</p>
          <p>© 2024 TugonQC</p>
        </div>
      </div>
    </>
  );
}
