import React, { useState, useEffect } from 'react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Modal } from '../../components/Modal';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { userDB, barangayDB } from '../../utils/supabase/database';
import { authService } from '../../utils/supabase/auth';
import { User, UserRole, Barangay } from '../../types';
import { Search, Plus, Edit, Trash2, UserPlus, Shield, Users as UsersIcon, X } from 'lucide-react';
import { toast } from 'sonner';

interface ManageUsersProps {
  onNavigate: (page: string) => void;
}

export function ManageUsers({ onNavigate }: ManageUsersProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [barangays, setBarangays] = useState<Barangay[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'staff' | 'worker' | 'admin'>('staff');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    department: '',
    barangay: '',
    phone: '',
    role: 'staff' as UserRole
  });

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      setIsLoading(true);
      const [allUsersData, allBarangays] = await Promise.all([
        userDB.getAll(),
        barangayDB.getAll()
      ]);
      
      const staffWorkerAdmin = allUsersData.filter(u => 
        u.role === 'staff' || u.role === 'worker' || u.role === 'admin'
      );
      setUsers(staffWorkerAdmin);
      setAllUsers(allUsersData);
      setBarangays(allBarangays);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load users');
    } finally {
      setIsLoading(false);
    }
  }

  async function handleCreateUser() {
    if (!newUser.name || !newUser.email || !newUser.password) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      // Register the new user
      const response = await authService.register({
        name: newUser.name,
        email: newUser.email,
        password: newUser.password,
        role: activeTab as UserRole,
        barangay: newUser.barangay || 'Quezon City Hall',
        address: '',
        phone: newUser.phone
      });

      if (!response.success || !response.user) {
        toast.error(response.error || 'Failed to create account');
        return;
      }

      // Update with additional info
      await userDB.update(response.user.id, {
        department: newUser.department,
        status: 'active'
      });

      toast.success(`${activeTab} account created successfully!`);
      setShowAddModal(false);
      setNewUser({
        name: '',
        email: '',
        password: '',
        department: '',
        barangay: '',
        phone: '',
        role: 'staff'
      });
      loadData();
    } catch (error: any) {
      console.error('Error creating user:', error);
      toast.error(error.message || 'Failed to create account');
    }
  }

  async function handleUpdateUser() {
    if (!editingUser) return;

    try {
      await userDB.update(editingUser.id, {
        name: editingUser.name,
        email: editingUser.email,
        department: editingUser.department,
        barangay: editingUser.barangay,
        phone: editingUser.phone,
        status: editingUser.status
      });

      toast.success('User updated successfully');
      setShowEditModal(false);
      setEditingUser(null);
      loadData();
    } catch (error) {
      console.error('Error updating user:', error);
      toast.error('Failed to update user');
    }
  }

  async function handleDeleteUser(userId: string) {
    if (!confirm('Are you sure you want to delete this user?')) return;

    try {
      await userDB.delete(userId);
      toast.success('User deleted successfully');
      loadData();
    } catch (error) {
      console.error('Error deleting user:', error);
      toast.error('Failed to delete user');
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  const currentUsers = users.filter(u => u.role === activeTab);
  const filteredUsers = currentUsers.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (user.department && user.department.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[#0038A8] mb-2">User Management</h1>
          <p className="text-gray-600">Manage staff and worker accounts</p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus size={18} className="inline mr-2" />
          Add {activeTab === 'staff' ? 'Staff' : 'Worker'}
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-l-4 border-[#0038A8]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Citizens</p>
              <p className="text-2xl font-semibold text-[#0038A8]">{allUsers.filter(u => u.role === 'citizen').length}</p>
            </div>
            <UsersIcon size={32} className="text-[#0038A8]" />
          </div>
        </Card>

        <Card className="border-l-4 border-[#CE1126]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Staff Members</p>
              <p className="text-2xl font-semibold text-[#CE1126]">{users.filter(u => u.role === 'staff').length}</p>
            </div>
            <Shield size={32} className="text-[#CE1126]" />
          </div>
        </Card>

        <Card className="border-l-4 border-[#FCD116]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Field Workers</p>
              <p className="text-2xl font-semibold text-[#FCD116]">{users.filter(u => u.role === 'worker').length}</p>
            </div>
            <UserPlus size={32} className="text-[#FCD116]" />
          </div>
        </Card>

        <Card className="border-l-4 border-[#28a745]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Active Users</p>
              <p className="text-2xl font-semibold text-[#28a745]">
                {allUsers.filter(u => u.status === 'active').length}
              </p>
            </div>
            <UsersIcon size={32} className="text-[#28a745]" />
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <Card>
        <div className="flex gap-2 border-b border-gray-200 mb-4">
          <button
            onClick={() => setActiveTab('staff')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'staff'
                ? 'text-[#0038A8] border-b-2 border-[#0038A8]'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Shield size={18} className="inline mr-2" />
            Staff Members ({users.filter(u => u.role === 'staff').length})
          </button>
          <button
            onClick={() => setActiveTab('worker')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'worker'
                ? 'text-[#0038A8] border-b-2 border-[#0038A8]'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <UserPlus size={18} className="inline mr-2" />
            Field Workers ({users.filter(u => u.role === 'worker').length})
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
          />
        </div>

        {/* Users Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">User</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Department</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Contact</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredUsers.map(user => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#0038A8] rounded-full flex items-center justify-center text-white font-semibold">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <p className="text-sm text-gray-600">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-700">{user.department || 'N/A'}</td>
                  <td className="px-4 py-3 text-gray-700">{user.phone || 'N/A'}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      user.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button className="p-2 text-[#0038A8] hover:bg-blue-50 rounded transition-colors" onClick={() => {
                        setEditingUser(user);
                        setShowEditModal(true);
                      }}>
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-[#CE1126] hover:bg-red-50 rounded transition-colors" onClick={() => handleDeleteUser(user.id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <UsersIcon size={48} className="text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">No users found</p>
            </div>
          )}
        </div>
      </Card>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[#0038A8]">Add New {activeTab === 'staff' ? 'Staff Member' : 'Field Worker'}</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  placeholder="Juan Dela Cruz"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                <input
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  placeholder="juan.delacruz@qc.gov.ph"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password *</label>
                <input
                  type="password"
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  placeholder="Enter password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                />
              </div>

              {/* Only show department and barangay for workers, not staff */}
              {activeTab === 'worker' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Department *</label>
                    <select
                      value={newUser.department}
                      onChange={(e) => setNewUser({ ...newUser, department: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                    >
                      <option value="">Select Department</option>
                      <option value="Public Works Department">Public Works Department</option>
                      <option value="Traffic Management">Traffic Management</option>
                      <option value="Field Operations">Field Operations</option>
                      <option value="Sanitation">Sanitation</option>
                      <option value="Engineering">Engineering</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Barangay *</label>
                    <select
                      value={newUser.barangay}
                      onChange={(e) => setNewUser({ ...newUser, barangay: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                    >
                      <option value="">Select Barangay</option>
                      {barangays.map(barangay => (
                        <option key={barangay.id} value={barangay.name}>{barangay.name}</option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={newUser.phone}
                  onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                  placeholder="+63 917 123 4567"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-800">
                  {activeTab === 'staff' 
                    ? 'Staff can manage all reports across all barangays.'
                    : 'Worker will be assigned tasks based on their department and barangay.'}
                </p>
              </div>

              <div className="flex gap-3">
                <Button onClick={handleCreateUser} fullWidth disabled={!newUser.name || !newUser.email || !newUser.password}>
                  <Plus size={18} className="inline mr-2" />
                  Create Account
                </Button>
                <Button onClick={() => setShowAddModal(false)} variant="secondary">
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Edit User Modal */}
      {showEditModal && editingUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[#0038A8]">Edit User</h3>
              <button onClick={() => setShowEditModal(false)} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  value={editingUser.name}
                  onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                  placeholder="Juan Dela Cruz"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                <input
                  type="email"
                  value={editingUser.email}
                  onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                  placeholder="juan.delacruz@qc.gov.ph"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                <select
                  value={editingUser.department}
                  onChange={(e) => setEditingUser({ ...editingUser, department: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                >
                  <option value="">Select Department</option>
                  <option value="Public Works Department">Public Works Department</option>
                  <option value="Traffic Management">Traffic Management</option>
                  <option value="Field Operations">Field Operations</option>
                  <option value="Sanitation">Sanitation</option>
                  <option value="Engineering">Engineering</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Barangay</label>
                <select
                  value={editingUser.barangay}
                  onChange={(e) => setEditingUser({ ...editingUser, barangay: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                >
                  <option value="">Select Barangay</option>
                  {barangays.map(barangay => (
                    <option key={barangay.id} value={barangay.name}>{barangay.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={editingUser.phone}
                  onChange={(e) => setEditingUser({ ...editingUser, phone: e.target.value })}
                  placeholder="+63 917 123 4567"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                />
              </div>

              <div className="flex gap-3">
                <Button onClick={handleUpdateUser} fullWidth>
                  <Edit size={18} className="inline mr-2" />
                  Update Account
                </Button>
                <Button onClick={() => setShowEditModal(false)} variant="secondary">
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}