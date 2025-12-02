import React, { useState, useEffect } from 'react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { userDB, barangayDB } from '../../utils/supabase/database';
import { authService } from '../../utils/supabase/auth';
import { User, Barangay } from '../../types';
import { User as UserIcon, Mail, Phone, MapPin, Shield, Calendar, CheckCircle } from 'lucide-react';

interface ProfileProps {
  onNavigate: (page: string) => void;
}

export function Profile({ onNavigate }: ProfileProps) {
  const [user, setUser] = useState<User | null>(authService.getCurrentUser());
  const [barangays, setBarangays] = useState<Barangay[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phoneNumber: user?.phoneNumber || '',
    barangay: user?.barangay || '',
  });

  useEffect(() => {
    async function loadData() {
      try {
        const brgs = await barangayDB.getActive();
        setBarangays(brgs);
      } catch (err) {
        console.error('Error loading barangays:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  function handleEdit() {
    setIsEditing(true);
    setError('');
    setSuccess(false);
  }

  function handleCancel() {
    setIsEditing(false);
    setFormData({
      name: user?.name || '',
      phoneNumber: user?.phoneNumber || '',
      barangay: user?.barangay || '',
    });
    setError('');
  }

  async function handleSave() {
    if (!user) return;

    setIsSaving(true);
    setError('');
    setSuccess(false);

    try {
      // Update user in database
      const updatedUser = await userDB.update(user.id, {
        name: formData.name,
        phoneNumber: formData.phoneNumber,
        barangay: formData.barangay,
      });

      // Update local state and localStorage
      setUser(updatedUser);
      authService.setCurrentUser(updatedUser);

      setIsEditing(false);
      setSuccess(true);

      // Hide success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      console.error('Error updating profile:', err);
      setError(err.message || 'Failed to update profile. Please try again.');
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">User not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-[#0038A8] mb-2">My Profile</h1>
        <p className="text-gray-600">
          Manage your account information and preferences
        </p>
      </div>

      {/* Success Message */}
      {success && (
        <Card className="border-l-4 border-green-500 bg-green-50">
          <div className="flex items-center gap-3">
            <CheckCircle size={24} className="text-green-600" />
            <p className="text-green-900">Profile updated successfully!</p>
          </div>
        </Card>
      )}

      {/* Error Message */}
      {error && (
        <Card className="border-l-4 border-red-500 bg-red-50">
          <div className="flex items-center gap-3">
            <Shield size={24} className="text-red-600" />
            <p className="text-red-900">{error}</p>
          </div>
        </Card>
      )}

      {/* Profile Information */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-gray-900">Account Information</h3>
          {!isEditing && (
            <Button variant="outline" onClick={handleEdit}>
              Edit Profile
            </Button>
          )}
        </div>

        <div className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <UserIcon size={18} className="inline mr-2" />
              Full Name
            </label>
            {isEditing ? (
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                required
              />
            ) : (
              <p className="text-gray-900 px-4 py-3 bg-gray-50 rounded-lg">{user.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Mail size={18} className="inline mr-2" />
              Email Address
            </label>
            <p className="text-gray-900 px-4 py-3 bg-gray-50 rounded-lg">{user.email}</p>
            <p className="text-sm text-gray-500 mt-1">Email cannot be changed</p>
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Phone size={18} className="inline mr-2" />
              Phone Number
            </label>
            {isEditing ? (
              <input
                type="tel"
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                placeholder="+63 917 123 4567"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
              />
            ) : (
              <p className="text-gray-900 px-4 py-3 bg-gray-50 rounded-lg">
                {user.phoneNumber || 'Not provided'}
              </p>
            )}
          </div>

          {/* Barangay */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin size={18} className="inline mr-2" />
              Barangay
            </label>
            {isEditing ? (
              <select
                value={formData.barangay}
                onChange={(e) => setFormData({ ...formData, barangay: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
              >
                <option value="">Select barangay</option>
                {barangays.map(barangay => (
                  <option key={barangay.id} value={barangay.name}>
                    {barangay.name}
                  </option>
                ))}
              </select>
            ) : (
              <p className="text-gray-900 px-4 py-3 bg-gray-50 rounded-lg">
                {user.barangay || 'Not provided'}
              </p>
            )}
          </div>

          {/* Role */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Shield size={18} className="inline mr-2" />
              Account Type
            </label>
            <p className="text-gray-900 px-4 py-3 bg-gray-50 rounded-lg capitalize">
              {user.role}
            </p>
          </div>

          {/* Member Since */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar size={18} className="inline mr-2" />
              Member Since
            </label>
            <p className="text-gray-900 px-4 py-3 bg-gray-50 rounded-lg">
              {new Date(user.dateCreated).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>
        </div>

        {isEditing && (
          <div className="flex gap-3 mt-6 pt-6 border-t border-gray-200">
            <Button
              onClick={handleSave}
              disabled={isSaving}
              loading={isSaving}
            >
              Save Changes
            </Button>
            <Button
              variant="outline"
              onClick={handleCancel}
              disabled={isSaving}
            >
              Cancel
            </Button>
          </div>
        )}
      </Card>

      {/* Account Status */}
      <Card>
        <h3 className="text-gray-900 mb-4">Account Status</h3>
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full ${
            user.status === 'active' ? 'bg-green-500' : 'bg-red-500'
          }`} />
          <span className="text-gray-900 capitalize">{user.status}</span>
        </div>
      </Card>
    </div>
  );
}
