import React, { useState, useEffect } from 'react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { categoryDB, barangayDB, reportDB } from '../../utils/supabase/database';
import { authService } from '../../utils/supabase/auth';
import { notifyStaffNewReport } from '../../utils/supabase/notifications';
import { Category, Barangay, Report } from '../../types';
import { Camera, MapPin, Upload, CheckCircle, ChevronLeft, AlertCircle } from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

interface SubmitReportProps {
  onNavigate: (page: string) => void;
}

export function SubmitReport({ onNavigate }: SubmitReportProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [barangays, setBarangays] = useState<Barangay[]>([]);
  const [formData, setFormData] = useState({
    category: '',
    description: '',
    address: '',
    barangay: '',
    latitude: 14.6760,
    longitude: 121.0437
  });
  const [photo, setPhoto] = useState<string | null>(null);
  const [useCurrentLocation, setUseCurrentLocation] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const currentUser = authService.getCurrentUser();

  useEffect(() => {
    async function loadData() {
      try {
        const [cats, brgs] = await Promise.all([
          categoryDB.getActive(),
          barangayDB.getActive()
        ]);
        setCategories(cats);
        setBarangays(brgs);
      } catch (err) {
        console.error('Error loading form data:', err);
        setError('Failed to load form data. Please refresh the page.');
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGetLocation = () => {
    setUseCurrentLocation(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData({
            ...formData,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        (error) => {
          console.error('Error getting location:', error.message || error);
          setUseCurrentLocation(false);
          alert('Could not get your location. Please ensure location permissions are enabled or enter the address manually.');
        }
      );
    } else {
      setUseCurrentLocation(false);
      alert('Geolocation is not supported by your browser. Please enter the address manually.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    setSubmitting(true);
    setError('');

    try {
      const selectedCategory = categories.find(c => c.id === formData.category);
      if (!selectedCategory) {
        throw new Error('Please select a valid category');
      }

      // Generate report ID
      const allReports = await reportDB.getAll();
      const reportNumber = allReports.length + 1;
      const reportId = `RPT-${String(reportNumber).padStart(5, '0')}`;

      // Create new report
      const newReport: Report = {
        id: reportId,
        userId: currentUser.id,
        userName: currentUser.name,
        userBarangay: currentUser.barangay || '',
        categoryId: formData.category,
        categoryName: selectedCategory.name,
        description: formData.description,
        photoUrl: photo || undefined,
        latitude: formData.latitude,
        longitude: formData.longitude,
        address: formData.address,
        status: 'pending',
        createdAt: new Date(),
        updatedAt: new Date(),
        updates: []
      };

      // Save to database
      await reportDB.create(newReport);

      // Notify staff
      await notifyStaffNewReport(reportId, selectedCategory.name);

      setSubmitted(true);
      
      setTimeout(() => {
        onNavigate('my-reports');
      }, 3000);
    } catch (err: any) {
      console.error('Error submitting report:', err);
      setError(err.message || 'Failed to submit report. Please try again.');
      setSubmitting(false);
    }
  };

  const isFormValid = formData.category && formData.description && formData.address && formData.barangay && photo;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="text-center py-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={48} className="text-green-600" />
          </div>
          <h2 className="text-[#0038A8] mb-4">Report Submitted Successfully!</h2>
          <p className="text-gray-700 mb-2">
            Your report has been submitted and will be reviewed by our staff.
          </p>
          <p className="text-gray-600 text-sm mb-6">
            You will receive notifications as your report progresses through the system.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button onClick={() => onNavigate('my-reports')}>
              View My Reports
            </Button>
            <Button variant="outline" onClick={() => window.location.reload()}>
              Submit Another Report
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <button
          onClick={() => onNavigate('dashboard')}
          className="flex items-center text-gray-600 hover:text-[#0038A8] mb-4 transition-colors"
        >
          <ChevronLeft size={20} className="mr-1" />
          Back to Dashboard
        </button>
        <h1 className="text-[#0038A8] mb-2">Submit a Report</h1>
        <p className="text-gray-600">
          Help us improve Quezon City by reporting infrastructure issues in your area.
        </p>
      </div>

      {error && (
        <Card className="border-l-4 border-red-500 bg-red-50">
          <div className="flex items-center gap-3">
            <AlertCircle size={24} className="text-red-600" />
            <p className="text-red-900">{error}</p>
          </div>
        </Card>
      )}

      <form onSubmit={handleSubmit}>
        <Card>
          {/* Category Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Issue Category *
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
              required
            >
              <option value="">Select issue type</option>
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe the issue in detail..."
              rows={5}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8] resize-none"
              required
            />
            <p className="text-sm text-gray-500 mt-1">
              Be specific about the problem, its severity, and any safety concerns.
            </p>
          </div>

          {/* Photo Upload */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Photo Evidence *
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#0038A8] transition-colors">
              {photo ? (
                <div className="space-y-4">
                  <ImageWithFallback
                    src={photo}
                    alt="Report photo"
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setPhoto(null)}
                  >
                    Change Photo
                  </Button>
                </div>
              ) : (
                <div>
                  <Camera size={48} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-700 mb-2">Upload a photo of the issue</p>
                  <p className="text-sm text-gray-500 mb-4">
                    Clear photos help us understand the problem better
                  </p>
                  <label className="inline-flex items-center px-4 py-2 bg-[#0038A8] text-white rounded-lg cursor-pointer hover:bg-[#002a75] transition-colors">
                    <Upload size={20} className="mr-2" />
                    Choose Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                      required
                    />
                  </label>
                </div>
              )}
            </div>
          </div>

          {/* Location */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location *
            </label>
            <div className="space-y-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Street address or landmark"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                  required
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleGetLocation}
                >
                  <MapPin size={20} className="mr-2" />
                  Use GPS
                </Button>
              </div>
              
              <select
                value={formData.barangay}
                onChange={(e) => setFormData({ ...formData, barangay: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                required
              >
                <option value="">Select barangay</option>
                {barangays.map(barangay => (
                  <option key={barangay.id} value={barangay.name}>
                    {barangay.name}
                  </option>
                ))}
              </select>

              {useCurrentLocation && (
                <div className="flex items-center gap-2 text-sm text-green-600">
                  <CheckCircle size={16} />
                  Location detected: {formData.latitude.toFixed(4)}, {formData.longitude.toFixed(4)}
                </div>
              )}
            </div>
          </div>

          {/* Important Notice */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle size={20} className="text-[#0038A8] mt-0.5" />
              <div className="flex-1">
                <h4 className="text-[#0038A8] mb-1">Important Reminders</h4>
                <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                  <li>Ensure all information is accurate and truthful</li>
                  <li>Photos should clearly show the reported issue</li>
                  <li>You will receive updates via notifications</li>
                  <li>False reports may result in account suspension</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              type="submit"
              disabled={!isFormValid || submitting}
              loading={submitting}
              fullWidth
            >
              {submitting ? 'Submitting Report...' : 'Submit Report'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => onNavigate('dashboard')}
              disabled={submitting}
            >
              Cancel
            </Button>
          </div>
        </Card>
      </form>
    </div>
  );
}