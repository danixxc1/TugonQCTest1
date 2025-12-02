import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Bell, Map, Database, Download } from 'lucide-react';

export function SettingsPage() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [autoAssign, setAutoAssign] = useState(false);

  const handleBackup = () => {
    alert('Database backup initiated. You will receive an email when complete.');
  };

  const handleExport = () => {
    alert('Export started. Your data will be downloaded shortly.');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-[#0038A8]">Settings</h1>
        <p className="text-gray-600 mt-2">
          Configure system preferences and settings
        </p>
      </div>

      {/* Notification Settings */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <Bell size={24} className="text-[#0038A8]" />
          <h3 className="text-[#0038A8]">Notification Preferences</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="text-gray-900">Email Notifications</p>
              <p className="text-sm text-gray-600">Receive updates via email</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#0038A8]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0038A8]"></div>
            </label>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <p className="text-gray-900">Push Notifications</p>
              <p className="text-sm text-gray-600">Receive browser notifications</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={pushNotifications}
                onChange={(e) => setPushNotifications(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#0038A8]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0038A8]"></div>
            </label>
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-gray-900">Auto-Assign Reports</p>
              <p className="text-sm text-gray-600">Automatically assign reports to departments</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={autoAssign}
                onChange={(e) => setAutoAssign(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#0038A8]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0038A8]"></div>
            </label>
          </div>
        </div>

        <div className="mt-6">
          <Button>Save Preferences</Button>
        </div>
      </Card>

      {/* Map Settings */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <Map size={24} className="text-[#0038A8]" />
          <h3 className="text-[#0038A8]">Map Configuration</h3>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="text-gray-700 mb-2 block">Map Provider</label>
            <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]">
              <option>OpenStreetMap (Default)</option>
              <option>Google Maps</option>
              <option>Mapbox</option>
            </select>
          </div>

          <div>
            <label className="text-gray-700 mb-2 block">Default Zoom Level</label>
            <input
              type="number"
              min="10"
              max="18"
              defaultValue="15"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
            />
          </div>
        </div>

        <div className="mt-6">
          <Button>Save Map Settings</Button>
        </div>
      </Card>

      {/* Data Management */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <Database size={24} className="text-[#0038A8]" />
          <h3 className="text-[#0038A8]">Data Management</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between py-4 border-b border-gray-200">
            <div>
              <p className="text-gray-900">Database Backup</p>
              <p className="text-sm text-gray-600">Create a backup of all system data</p>
            </div>
            <Button variant="secondary" onClick={handleBackup}>
              Backup Now
            </Button>
          </div>

          <div className="flex items-center justify-between py-4">
            <div>
              <p className="text-gray-900">Export Reports</p>
              <p className="text-sm text-gray-600">Download all reports as CSV</p>
            </div>
            <Button variant="secondary" onClick={handleExport} className="flex items-center gap-2">
              <Download size={18} />
              Export
            </Button>
          </div>
        </div>
      </Card>

      {/* System Information */}
      <Card>
        <h3 className="text-[#0038A8] mb-6">System Information</h3>
        
        <div className="space-y-3 text-sm">
          <div className="flex justify-between py-2 border-b border-gray-200">
            <span className="text-gray-600">Version</span>
            <span className="text-gray-900">1.0.0</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-200">
            <span className="text-gray-600">Last Update</span>
            <span className="text-gray-900">November 28, 2024</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-gray-600">Environment</span>
            <span className="text-gray-900">Production</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
