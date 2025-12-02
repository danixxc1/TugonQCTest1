export type UserRole = 'citizen' | 'staff' | 'worker' | 'admin';

export type ReportStatus = 
  | 'pending' 
  | 'validated' 
  | 'assigned' 
  | 'in-progress' 
  | 'for-review' 
  | 'resolved' 
  | 'rejected';

export type ReportCategory = 
  | 'road-damage' 
  | 'streetlight' 
  | 'drainage' 
  | 'flooding' 
  | 'garbage' 
  | 'sidewalk'
  | 'traffic-sign'
  | 'other';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  barangay?: string;
  department?: string;
  status: 'active' | 'suspended';
  dateCreated: Date;
  phoneNumber?: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  active: boolean;
}

export interface Barangay {
  id: string;
  name: string;
  district: string;
  population: number;
  area: string;
  active: boolean;
  dateCreated: Date | string;
  createdAt?: string;
}

export interface Report {
  id: string;
  userId: string;
  userName: string;
  userBarangay: string;
  categoryId: string;
  categoryName: string;
  description: string;
  photoUrl?: string;
  latitude: number;
  longitude: number;
  address: string;
  status: ReportStatus;
  createdAt: Date;
  updatedAt: Date;
  validatedBy?: string;
  validatedAt?: Date;
  assignedTo?: string;
  assignedAt?: Date;
  resolvedAt?: Date;
  proofPhotoUrl?: string;
  proofNotes?: string;
  updates: ReportUpdate[];
}

export interface Assignment {
  id: string;
  reportId: string;
  staffId: string;
  staffName: string;
  workerId: string;
  workerName: string;
  instructions: string;
  dateAssigned: Date;
  estimatedCompletion?: Date;
  status: 'pending' | 'accepted' | 'in-progress' | 'completed';
}

export interface ReportUpdate {
  id: string;
  reportId: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  status: ReportStatus;
  notes: string;
  photoUrl?: string;
  timestamp: Date;
}

export interface Notification {
  id: string;
  userId: string;
  reportId?: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  timestamp: Date;
  link?: string;
}

export interface AnalyticsData {
  totalReports: number;
  pendingReports: number;
  inProgressReports: number;
  resolvedReports: number;
  avgResponseTime: number;
  avgResolutionTime: number;
  reportsByCategory: { category: string; count: number; color: string }[];
  reportsByBarangay: { barangay: string; count: number }[];
  monthlyTrends: { month: string; submitted: number; resolved: number }[];
  reportsByStatus: { status: string; count: number; color: string }[];
  workerPerformance: { name: string; completed: number; pending: number }[];
}

export interface SystemLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  details: string;
  timestamp: Date;
  ipAddress?: string;
}