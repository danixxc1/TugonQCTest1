import { userDB } from './database';
import { User, UserRole } from '../../types';

export interface AuthResponse {
  success: boolean;
  user?: User;
  error?: string;
}

const CURRENT_USER_KEY = 'tugonqc_current_user';

export const authService = {
  /**
   * Login with email and password
   */
  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      // Get user from database
      const user = await userDB.getByEmail(email);
      
      if (!user) {
        return {
          success: false,
          error: 'Invalid email or password'
        };
      }

      if (user.status === 'suspended') {
        return {
          success: false,
          error: 'Your account has been suspended. Please contact support.'
        };
      }

      // For demo purposes, we support demo accounts with password "demo123"
      const demoAccounts = [
        'citizen@demo.com',
        'staff@demo.com',
        'worker@demo.com',
        'admin@demo.com'
      ];

      const isDemoAccount = demoAccounts.includes(email);

      if (isDemoAccount && password !== 'demo123') {
        return {
          success: false,
          error: 'Invalid email or password'
        };
      }

      // In a real app, we'd verify the password hash here
      // For now, we'll accept demo accounts or any registered user
      
      return { success: true, user };
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        error: 'An error occurred during login'
      };
    }
  },

  /**
   * Register a new user account (supports all roles)
   */
  async register(userData: {
    name: string;
    email: string;
    password: string;
    role: UserRole;
    barangay: string;
    address?: string;
    phone?: string;
  }): Promise<AuthResponse> {
    try {
      // Check if user already exists
      const existingUser = await userDB.getByEmail(userData.email);
      if (existingUser) {
        return {
          success: false,
          error: 'An account with this email already exists'
        };
      }

      // Generate new user ID based on role
      const users = await userDB.getAll();
      let newId: string;
      
      switch (userData.role) {
        case 'citizen':
          const citizenUsers = users.filter(u => u.role === 'citizen');
          newId = `CIT-${String(citizenUsers.length + 1).padStart(3, '0')}`;
          break;
        case 'staff':
          const staffUsers = users.filter(u => u.role === 'staff');
          newId = `STF-${String(staffUsers.length + 1).padStart(3, '0')}`;
          break;
        case 'worker':
          const workerUsers = users.filter(u => u.role === 'worker');
          newId = `WRK-${String(workerUsers.length + 1).padStart(3, '0')}`;
          break;
        case 'admin':
          const adminUsers = users.filter(u => u.role === 'admin');
          newId = `ADM-${String(adminUsers.length + 1).padStart(3, '0')}`;
          break;
        default:
          newId = `USR-${String(users.length + 1).padStart(3, '0')}`;
      }

      // Create new user
      const newUser: User = {
        id: newId,
        name: userData.name,
        email: userData.email,
        role: userData.role,
        barangay: userData.barangay,
        address: userData.address,
        phone: userData.phone,
        phoneNumber: userData.phone,
        status: 'active',
        dateCreated: new Date(),
        createdAt: new Date().toISOString()
      };

      const createdUser = await userDB.create(newUser);
      
      return { success: true, user: createdUser };
    } catch (error) {
      console.error('Registration error:', error);
      return {
        success: false,
        error: 'An error occurred during registration'
      };
    }
  },

  /**
   * Logout current user
   */
  logout(): void {
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  /**
   * Get current logged in user from localStorage
   */
  getCurrentUser(): User | null {
    try {
      const userJson = localStorage.getItem(CURRENT_USER_KEY);
      if (userJson) {
        const user = JSON.parse(userJson);
        // Convert date strings back to Date objects
        if (user.dateCreated) {
          user.dateCreated = new Date(user.dateCreated);
        }
        return user;
      }
      return null;
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  },

  /**
   * Save current user to localStorage
   */
  setCurrentUser(user: User): void {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null;
  },

  /**
   * Check if current user has a specific role
   */
  hasRole(role: UserRole): boolean {
    const user = this.getCurrentUser();
    return user?.role === role;
  }
};