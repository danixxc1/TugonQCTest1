import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Select } from '../components/Select';
import { Textarea } from '../components/Textarea';
import { Button } from '../components/Button';
import { MapView } from '../components/MapView';
import { Camera, MapPin, Locate } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface SubmitReportPageProps {
  onSubmit: (category: string, description: string, photo: string, lat: number, lng: number) => void;
}

export function SubmitReportPage({ onSubmit }: SubmitReportPageProps) {
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [photoPreview, setPhotoPreview] = useState('');
  const [latitude, setLatitude] = useState(14.6760);
  const [longitude, setLongitude] = useState(121.0437);

  const categoryOptions = [
    { value: 'pothole', label: 'Pothole' },
    { value: 'streetlight', label: 'Streetlight' },
    { value: 'drainage', label: 'Drainage' },
    { value: 'garbage', label: 'Garbage Collection' },
    { value: 'traffic', label: 'Traffic Signal' },
    { value: 'other', label: 'Other' }
  ];

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const useMyLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLatitude(position.coords.latitude);
          setLongitude(position.coords.longitude);
        },
        (error) => {
          alert('Unable to get your location. Please check your browser permissions.');
        }
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(category, description, photoPreview, latitude, longitude);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-[#0038A8]">Submit a Report</h1>
        <p className="text-gray-600 mt-2">
          Help improve your community by reporting infrastructure issues
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <h3 className="text-[#0038A8] mb-6">Report Details</h3>
          
          <div className="space-y-6">
            <Select
              label="Category"
              value={category}
              onChange={setCategory}
              options={categoryOptions}
              required
              placeholder="Select issue type"
            />

            <Textarea
              label="Description"
              placeholder="Describe the issue in detail..."
              value={description}
              onChange={setDescription}
              required
              rows={6}
            />
          </div>
        </Card>

        <Card>
          <h3 className="text-[#0038A8] mb-6">Photo Evidence</h3>
          
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#0038A8] transition-colors">
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
                id="photo-upload"
              />
              <label htmlFor="photo-upload" className="cursor-pointer">
                <Camera size={48} className="text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">Click to upload a photo</p>
                <p className="text-gray-500 text-sm">PNG, JPG up to 10MB</p>
              </label>
            </div>

            {photoPreview && (
              <div className="relative rounded-lg overflow-hidden border-2 border-[#0038A8]">
                <ImageWithFallback
                  src={photoPreview}
                  alt="Preview"
                  className="w-full h-64 object-cover"
                />
                <button
                  type="button"
                  onClick={() => setPhotoPreview('')}
                  className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition-colors"
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#0038A8]">Location</h3>
            <Button
              type="button"
              variant="secondary"
              onClick={useMyLocation}
              className="flex items-center gap-2"
            >
              <Locate size={18} />
              Use My Location
            </Button>
          </div>

          <div className="space-y-4">
            <div className="h-96">
              <MapView
                latitude={latitude}
                longitude={longitude}
                zoom={15}
                interactive={true}
              />
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin size={16} />
              <span>Coordinates: {latitude.toFixed(6)}, {longitude.toFixed(6)}</span>
            </div>
          </div>
        </Card>

        <div className="flex gap-4">
          <Button type="submit" fullWidth>
            Submit Report
          </Button>
        </div>
      </form>
    </div>
  );
}
