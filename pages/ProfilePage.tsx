import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { User } from '../types';
import { barangays } from '../utils/mockData';

interface ProfilePageProps {
  user: User;
  onUpdate: (name: string, barangay?: string) => void;
}

export function ProfilePage({ user, onUpdate }: ProfilePageProps) {
  const [name, setName] = useState(user.name);
  const [barangay, setBarangay] = useState(user.barangay || '');
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(name, barangay);
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    // Handle password change
    alert('Password changed successfully');
    setShowPasswordModal(false);
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-[#0038A8]">Profile</h1>
        <p className="text-gray-600 mt-2">
          Manage your account information
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <h3 className="text-[#0038A8] mb-6">Personal Information</h3>
          
          <div className="space-y-6">
            <Input
              label="Full Name"
              value={name}
              onChange={setName}
              required
            />

            <Input
              label="Email"
              type="email"
              value={user.email}
              onChange={() => {}}
              disabled
            />
            <p className="text-sm text-gray-500 -mt-4">
              Email cannot be changed
            </p>

            {user.role === 'citizen' && (
              <Select
                label="Barangay"
                value={barangay}
                onChange={setBarangay}
                options={barangays.map(b => ({ value: b, label: b }))}
                required
              />
            )}

            {user.role === 'staff' || user.role === 'admin' ? (
              <div>
                <label className="text-gray-700">Department</label>
                <p className="mt-2 text-gray-600">{user.department}</p>
              </div>
            ) : null}

            <div className="pt-6 border-t border-gray-200">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setShowPasswordModal(true)}
              >
                Change Password
              </Button>
            </div>

            <div className="flex gap-4">
              <Button type="submit">
                Save Changes
              </Button>
            </div>
          </div>
        </Card>
      </form>

      {/* Change Password Modal */}
      <Modal
        isOpen={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
        title="Change Password"
        maxWidth="sm"
      >
        <form onSubmit={handlePasswordChange} className="space-y-6">
          <Input
            label="Current Password"
            type="password"
            value={oldPassword}
            onChange={setOldPassword}
            required
          />

          <Input
            label="New Password"
            type="password"
            value={newPassword}
            onChange={setNewPassword}
            required
          />

          <Input
            label="Confirm New Password"
            type="password"
            value={confirmPassword}
            onChange={setConfirmPassword}
            required
          />

          <div className="flex gap-4">
            <Button type="submit" fullWidth>
              Change Password
            </Button>
            <Button
              type="button"
              variant="secondary"
              fullWidth
              onClick={() => setShowPasswordModal(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
