import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { Modal } from '../components/Modal';
import { User } from '../types';
import { UserPlus, Edit2, UserX } from 'lucide-react';

interface ManageUsersPageProps {
  staffUsers: User[];
  onAddStaff: (name: string, email: string, department: string) => void;
  onUpdateStaff: (userId: string, status: 'active' | 'suspended') => void;
}

export function ManageUsersPage({ staffUsers, onAddStaff, onUpdateStaff }: ManageUsersPageProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');

  const departmentOptions = [
    { value: 'Public Works', label: 'Public Works' },
    { value: 'Traffic Management', label: 'Traffic Management' },
    { value: 'Sanitation', label: 'Sanitation' },
    { value: 'Electrical Services', label: 'Electrical Services' },
    { value: 'IT Department', label: 'IT Department' }
  ];

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    onAddStaff(name, email, department);
    setShowAddModal(false);
    setName('');
    setEmail('');
    setDepartment('');
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[#0038A8]">Manage Users</h1>
          <p className="text-gray-600 mt-2">
            Add and manage staff accounts
          </p>
        </div>
        <Button onClick={() => setShowAddModal(true)} className="flex items-center gap-2">
          <UserPlus size={20} />
          Add Staff
        </Button>
      </div>

      {/* Staff List */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-sm text-gray-700">Name</th>
                <th className="px-4 py-3 text-left text-sm text-gray-700">Email</th>
                <th className="px-4 py-3 text-left text-sm text-gray-700">Department</th>
                <th className="px-4 py-3 text-left text-sm text-gray-700">Role</th>
                <th className="px-4 py-3 text-left text-sm text-gray-700">Status</th>
                <th className="px-4 py-3 text-left text-sm text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {staffUsers.map((user, index) => (
                <tr key={user.id} className={`${index !== staffUsers.length - 1 ? 'border-b border-gray-200' : ''}`}>
                  <td className="px-4 py-3 text-sm text-gray-900">{user.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{user.email}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{user.department}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      user.role === 'admin' ? 'bg-[#CE1126] text-white' : 'bg-[#0038A8] text-white'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      user.status === 'active' ? 'bg-[#4CAF50] text-white' : 'bg-gray-400 text-white'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      {user.status === 'active' ? (
                        <button
                          onClick={() => onUpdateStaff(user.id, 'suspended')}
                          className="text-[#E63946] hover:underline text-sm flex items-center gap-1"
                        >
                          <UserX size={16} />
                          Suspend
                        </button>
                      ) : (
                        <button
                          onClick={() => onUpdateStaff(user.id, 'active')}
                          className="text-[#4CAF50] hover:underline text-sm flex items-center gap-1"
                        >
                          <Edit2 size={16} />
                          Activate
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add Staff Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Staff Member"
        maxWidth="md"
      >
        <form onSubmit={handleAddStaff} className="space-y-6">
          <Input
            label="Full Name"
            value={name}
            onChange={setName}
            required
            placeholder="Enter staff name"
          />

          <Input
            label="Email"
            type="email"
            value={email}
            onChange={setEmail}
            required
            placeholder="staff.email@qc.gov.ph"
          />

          <Select
            label="Department"
            value={department}
            onChange={setDepartment}
            options={departmentOptions}
            required
            placeholder="Select department"
          />

          <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded-lg text-sm">
            <p>A system-generated password will be sent to the staff member's email.</p>
          </div>

          <div className="flex gap-4">
            <Button type="submit" fullWidth>
              Add Staff Member
            </Button>
            <Button
              type="button"
              variant="secondary"
              fullWidth
              onClick={() => setShowAddModal(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
