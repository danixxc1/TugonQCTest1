import React, { useState, useEffect } from 'react';
import { UserRole, User } from './types';
import { 
  mockUsers, 
  mockReports, 
  mockCategories, 
  mockBarangays, 
  mockNotifications 
} from './utils/mockData';
import { authService } from './utils/supabase/auth';
import { initializeDatabase, isDatabaseInitialized } from './utils/supabase/database';
import { InitializingScreen } from './components/InitializingScreen';

// Pages
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';

// Citizen Pages
import { CitizenDashboard } from './pages/citizen/CitizenDashboard';
import { SubmitReport } from './pages/citizen/SubmitReport';
import { MyReports } from './pages/citizen/MyReports';
import { Notifications } from './pages/citizen/Notifications';
import { Profile } from './pages/citizen/Profile';

// Staff Pages
import { StaffDashboard } from './pages/staff/StaffDashboard';
import { AssignWorker } from './pages/staff/AssignWorker';
import { AllReports } from './pages/staff/AllReports';
import { Analytics } from './pages/staff/Analytics';

// Worker Pages
import { WorkerDashboard } from './pages/worker/WorkerDashboard';
import { MyTasks } from './pages/worker/MyTasks';
import { TaskDetails } from './pages/worker/TaskDetails';
import { TaskHistory } from './pages/worker/TaskHistory';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ManageUsers } from './pages/admin/ManageUsers';
import { ManageCategories } from './pages/admin/ManageCategories';
import { ManageBarangays } from './pages/admin/ManageBarangays';

// Shared Pages
import { ReportDetails } from './pages/ReportDetails';

// Components
import { Sidebar } from './components/Sidebar';
import { DateTime } from './components/DateTime';

type PageType = 
  | 'landing' 
  | 'login' 
  | 'register'
  | 'dashboard'
  | 'submit'
  | 'my-reports'
  | 'report-details'
  | 'notifications'
  | 'profile'
  | 'staff-dashboard'
  | 'all-reports'
  | 'assign-worker'
  | 'analytics'
  | 'settings'
  | 'worker-dashboard'
  | 'my-tasks'
  | 'task-details'
  | 'task-history'
  | 'admin-dashboard'
  | 'manage-users'
  | 'manage-categories'
  | 'manage-barangays';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('landing');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);

  // Initialize database and check for existing session
  useEffect(() => {
    async function initialize() {
      try {
        // Check if database is initialized (try server first, then localStorage)
        let initialized = await isDatabaseInitialized();
        
        if (!initialized) {
          console.log('Initializing database...');
          await initializeDatabase({
            users: mockUsers,
            reports: mockReports,
            categories: mockCategories,
            barangays: mockBarangays,
            notifications: mockNotifications
          });
        }
        
        // Check for existing session
        const savedUser = authService.getCurrentUser();
        if (savedUser) {
          setCurrentUser(savedUser);
          // Route to appropriate dashboard
          switch (savedUser.role) {
            case 'staff':
              setCurrentPage('staff-dashboard');
              break;
            case 'worker':
              setCurrentPage('worker-dashboard');
              break;
            case 'admin':
              setCurrentPage('admin-dashboard');
              break;
            default:
              setCurrentPage('dashboard');
          }
        }
      } catch (error) {
        console.error('Error during initialization:', error);
      } finally {
        setIsInitializing(false);
      }
    }

    initialize();
  }, []);

  const handleLogin = async (email: string, password: string, role: UserRole) => {
    // Use authentication service
    const result = await authService.login(email, password);
    
    if (result.success && result.user) {
      authService.setCurrentUser(result.user);
      setCurrentUser(result.user);
      
      // Route to appropriate dashboard
      switch (result.user.role) {
        case 'staff':
          setCurrentPage('staff-dashboard');
          break;
        case 'worker':
          setCurrentPage('worker-dashboard');
          break;
        case 'admin':
          setCurrentPage('admin-dashboard');
          break;
        default:
          setCurrentPage('dashboard');
      }
    } else {
      // Login failed - error will be handled in LoginPage
      throw new Error(result.error || 'Login failed');
    }
  };

  const handleLogout = () => {
    authService.logout();
    setCurrentUser(null);
    setCurrentPage('landing');
    setSelectedReportId(null);
  };

  const handleNavigate = (page: string, reportId?: string) => {
    setCurrentPage(page as PageType);
    if (reportId) {
      setSelectedReportId(reportId);
    }
  };

  // Show loading screen while initializing
  if (isInitializing) {
    return <InitializingScreen />;
  }

  // Render public pages (no sidebar)
  if (!currentUser) {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={handleNavigate} />;
      case 'login':
        return <LoginPage onLogin={handleLogin} onNavigate={handleNavigate} />;
      case 'register':
        return <RegisterPage onNavigate={handleNavigate} />;
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  }

  // Render authenticated pages with sidebar
  return (
    <div className="flex min-h-screen bg-[#F5F5F5]">
      {/* Sidebar */}
      <Sidebar
        role={currentUser.role}
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
        userName={currentUser.name}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      <main className="flex-1 lg:ml-64 w-full">
        {/* Header with DateTime */}
        <div className="bg-gradient-to-r from-white to-gray-50 border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4 sm:py-5 sticky top-0 z-20 shadow-sm backdrop-blur-sm">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <div className="flex-1 min-w-0">
              <h4 className="text-gray-900 font-semibold text-base sm:text-lg mb-1 truncate">
                Welcome back, {currentUser.name}
              </h4>
              <p className="text-xs sm:text-sm text-gray-600 flex items-center gap-2">
                <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span>
                {currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)} Portal
              </p>
            </div>
            <div className="hidden sm:block">
              <DateTime />
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {renderPage()}
          </div>
        </div>
      </main>
    </div>
  );

  function renderPage() {
    // Citizen Pages
    if (currentUser?.role === 'citizen') {
      switch (currentPage) {
        case 'dashboard':
          return <CitizenDashboard onNavigate={handleNavigate} />;
        case 'submit':
          return <SubmitReport onNavigate={handleNavigate} />;
        case 'my-reports':
          return <MyReports onNavigate={handleNavigate} />;
        case 'report-details':
          return selectedReportId ? (
            <ReportDetails reportId={selectedReportId} userRole="citizen" onNavigate={handleNavigate} />
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">Report not found</p>
            </div>
          );
        case 'notifications':
          return <Notifications onNavigate={handleNavigate} />;
        case 'profile':
          return <Profile onNavigate={handleNavigate} />;
        default:
          return <CitizenDashboard onNavigate={handleNavigate} />;
      }
    }

    // Staff Pages
    if (currentUser?.role === 'staff') {
      switch (currentPage) {
        case 'staff-dashboard':
          return <StaffDashboard onNavigate={handleNavigate} />;
        case 'all-reports':
          return <AllReports onNavigate={handleNavigate} />;
        case 'report-details':
          return selectedReportId ? (
            <ReportDetails reportId={selectedReportId} userRole="staff" onNavigate={handleNavigate} />
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">Report not found</p>
            </div>
          );
        case 'assign-worker':
          return <AssignWorker onNavigate={handleNavigate} reportId={selectedReportId} />;
        case 'analytics':
          return <Analytics onNavigate={handleNavigate} />;
        case 'notifications':
          return <Notifications onNavigate={handleNavigate} />;
        case 'settings':
          return <Profile onNavigate={handleNavigate} />;
        default:
          return <StaffDashboard onNavigate={handleNavigate} />;
      }
    }

    // Worker Pages
    if (currentUser?.role === 'worker') {
      switch (currentPage) {
        case 'worker-dashboard':
          return <WorkerDashboard onNavigate={handleNavigate} />;
        case 'my-tasks':
          return <MyTasks onNavigate={handleNavigate} />;
        case 'task-details':
          return selectedReportId ? (
            <TaskDetails reportId={selectedReportId} onNavigate={handleNavigate} />
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">Task not found</p>
            </div>
          );
        case 'report-details':
          return selectedReportId ? (
            <ReportDetails reportId={selectedReportId} userRole="worker" onNavigate={handleNavigate} />
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">Report not found</p>
            </div>
          );
        case 'task-history':
          return <TaskHistory onNavigate={handleNavigate} />;
        case 'notifications':
          return <Notifications onNavigate={handleNavigate} />;
        case 'profile':
          return <Profile onNavigate={handleNavigate} />;
        default:
          return <WorkerDashboard onNavigate={handleNavigate} />;
      }
    }

    // Admin Pages
    if (currentUser?.role === 'admin') {
      switch (currentPage) {
        case 'admin-dashboard':
          return <AdminDashboard onNavigate={handleNavigate} />;
        case 'manage-users':
          return <ManageUsers onNavigate={handleNavigate} />;
        case 'manage-categories':
          return <ManageCategories onNavigate={handleNavigate} />;
        case 'report-details':
          return selectedReportId ? (
            <ReportDetails reportId={selectedReportId} userRole="admin" onNavigate={handleNavigate} />
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">Report not found</p>
            </div>
          );
        case 'analytics':
          return <Analytics onNavigate={handleNavigate} />;
        case 'manage-barangays':
          return <ManageBarangays onNavigate={handleNavigate} />;
        case 'settings':
          return <Profile onNavigate={handleNavigate} />;
        default:
          return <AdminDashboard onNavigate={handleNavigate} />;
      }
    }

    return <div>Page not found</div>;
  }
}