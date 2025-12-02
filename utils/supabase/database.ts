import { apiRequest } from './client';
import {
  User,
  Report,
  Category,
  Barangay,
  Notification,
  Assignment
} from '../../types';

// ============================================
// USER DATABASE OPERATIONS
// ============================================

export const userDB = {
  async getAll(): Promise<User[]> {
    const response = await apiRequest<{ success: boolean; data: User[] }>('/users');
    return response.data || [];
  },

  async getById(id: string): Promise<User | null> {
    try {
      const response = await apiRequest<{ success: boolean; data: User }>(`/users/${id}`);
      return response.data;
    } catch (error: any) {
      // 404 is expected when user doesn't exist - not an error
      if (error.message && error.message.includes('404')) {
        return null;
      }
      console.error('Error getting user by ID:', error);
      return null;
    }
  },

  async getByEmail(email: string): Promise<User | null> {
    try {
      const response = await apiRequest<{ success: boolean; data: User }>('/users/by-email', {
        method: 'POST',
        body: JSON.stringify({ email })
      });
      return response.data;
    } catch (error: any) {
      // 404 is expected when user doesn't exist - not an error
      if (error.message && error.message.includes('404')) {
        return null;
      }
      console.error('Error getting user by email:', error);
      return null;
    }
  },

  async getByRole(role: string): Promise<User[]> {
    const users = await this.getAll();
    return users.filter(u => u.role === role);
  },

  async create(user: User): Promise<User> {
    const response = await apiRequest<{ success: boolean; data: User }>('/users', {
      method: 'POST',
      body: JSON.stringify(user)
    });
    return response.data;
  },

  async update(id: string, updates: Partial<User>): Promise<User> {
    const response = await apiRequest<{ success: boolean; data: User }>(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await apiRequest<{ success: boolean }>(`/users/${id}`, {
      method: 'DELETE'
    });
  }
};

// ============================================
// REPORT DATABASE OPERATIONS
// ============================================

export const reportDB = {
  async getAll(): Promise<Report[]> {
    const response = await apiRequest<{ success: boolean; data: Report[] }>('/reports');
    return response.data || [];
  },

  async getById(id: string): Promise<Report | null> {
    try {
      const response = await apiRequest<{ success: boolean; data: Report }>(`/reports/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error getting report by ID:', error);
      return null;
    }
  },

  async getByUserId(userId: string): Promise<Report[]> {
    try {
      const response = await apiRequest<{ success: boolean; data: Report[] }>(`/reports/user/${userId}`);
      return response.data || [];
    } catch (error) {
      console.error('Error getting reports by user ID:', error);
      return [];
    }
  },

  async getByStatus(status: string): Promise<Report[]> {
    const reports = await this.getAll();
    return reports.filter(r => r.status === status);
  },

  async getByWorker(workerName: string): Promise<Report[]> {
    const reports = await this.getAll();
    return reports.filter(r => r.assignedTo === workerName);
  },

  async create(report: Report): Promise<Report> {
    const response = await apiRequest<{ success: boolean; data: Report }>('/reports', {
      method: 'POST',
      body: JSON.stringify(report)
    });
    return response.data;
  },

  async update(id: string, updates: Partial<Report>): Promise<Report> {
    const response = await apiRequest<{ success: boolean; data: Report }>(`/reports/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
    return response.data;
  }
};

// ============================================
// CATEGORY DATABASE OPERATIONS
// ============================================

export const categoryDB = {
  async getAll(): Promise<Category[]> {
    const response = await apiRequest<{ success: boolean; data: Category[] }>('/categories');
    return response.data || [];
  },

  async getActive(): Promise<Category[]> {
    const categories = await this.getAll();
    return categories.filter(c => c.active);
  },

  async create(category: Category): Promise<Category> {
    const response = await apiRequest<{ success: boolean; data: Category }>('/categories', {
      method: 'POST',
      body: JSON.stringify(category)
    });
    return response.data;
  },

  async update(id: string, updates: Partial<Category>): Promise<Category> {
    const response = await apiRequest<{ success: boolean; data: Category }>(`/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await apiRequest<{ success: boolean }>(`/categories/${id}`, {
      method: 'DELETE'
    });
  }
};

// ============================================
// BARANGAY DATABASE OPERATIONS
// ============================================

export const barangayDB = {
  async getAll(): Promise<Barangay[]> {
    const response = await apiRequest<{ success: boolean; data: Barangay[] }>('/barangays');
    return response.data || [];
  },

  async getActive(): Promise<Barangay[]> {
    const barangays = await this.getAll();
    return barangays.filter(b => b.active);
  },

  async create(barangay: Barangay): Promise<Barangay> {
    const response = await apiRequest<{ success: boolean; data: Barangay }>('/barangays', {
      method: 'POST',
      body: JSON.stringify(barangay)
    });
    return response.data;
  },

  async update(id: string, updates: Partial<Barangay>): Promise<Barangay> {
    const response = await apiRequest<{ success: boolean; data: Barangay }>(`/barangays/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await apiRequest<{ success: boolean }>(`/barangays/${id}`, {
      method: 'DELETE'
    });
  }
};

// ============================================
// NOTIFICATION DATABASE OPERATIONS
// ============================================

export const notificationDB = {
  async getByUserId(userId: string): Promise<Notification[]> {
    try {
      const response = await apiRequest<{ success: boolean; data: Notification[] }>(`/notifications/user/${userId}`);
      return response.data || [];
    } catch (error) {
      console.error('Error getting notifications:', error);
      return [];
    }
  },

  async create(notification: Notification): Promise<Notification> {
    const response = await apiRequest<{ success: boolean; data: Notification }>('/notifications', {
      method: 'POST',
      body: JSON.stringify(notification)
    });
    return response.data;
  },

  async markAsRead(id: string): Promise<void> {
    await apiRequest<{ success: boolean }>(`/notifications/${id}/read`, {
      method: 'PUT'
    });
  },

  async markAllAsRead(userId: string): Promise<void> {
    await apiRequest<{ success: boolean }>(`/notifications/user/${userId}/read-all`, {
      method: 'PUT'
    });
  }
};

// ============================================
// ASSIGNMENT DATABASE OPERATIONS
// ============================================

export const assignmentDB = {
  async getAll(): Promise<Assignment[]> {
    const response = await apiRequest<{ success: boolean; data: Assignment[] }>('/assignments');
    return response.data || [];
  },

  async getByReportId(reportId: string): Promise<Assignment | null> {
    try {
      const response = await apiRequest<{ success: boolean; data: Assignment }>(`/assignments/report/${reportId}`);
      return response.data;
    } catch (error) {
      console.error('Error getting assignment by report ID:', error);
      return null;
    }
  },

  async create(assignment: Assignment): Promise<Assignment> {
    const response = await apiRequest<{ success: boolean; data: Assignment }>('/assignments', {
      method: 'POST',
      body: JSON.stringify(assignment)
    });
    return response.data;
  },

  async update(id: string, updates: Partial<Assignment>): Promise<Assignment> {
    const response = await apiRequest<{ success: boolean; data: Assignment }>(`/assignments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
    return response.data;
  }
};

// ============================================
// DATABASE INITIALIZATION
// ============================================

export async function initializeDatabase(mockData: {
  users: User[];
  reports: Report[];
  categories: Category[];
  barangays: Barangay[];
  notifications: Notification[];
  assignments?: Assignment[];
}): Promise<boolean> {
  try {
    // Try server initialization
    const status = await apiRequest<{ success: boolean; initialized: boolean }>('/init/status');
    
    if (status.initialized) {
      console.log('Database already initialized');
      return true;
    }

    console.log('Initializing database with mock data...');
    
    await apiRequest<{ success: boolean; message: string }>('/init', {
      method: 'POST',
      body: JSON.stringify(mockData)
    });

    console.log('Database initialized successfully');
    return true;
  } catch (error) {
    console.error('Error initializing database:', error);
    return false;
  }
}

export async function isDatabaseInitialized(): Promise<boolean> {
  try {
    // Check server
    const status = await apiRequest<{ success: boolean; initialized: boolean }>('/init/status');
    return status.initialized;
  } catch (error) {
    console.error('Error checking database initialization:', error);
    return false;
  }
}