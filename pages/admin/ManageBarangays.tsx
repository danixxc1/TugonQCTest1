import React, { useState, useEffect } from 'react';
import { Card } from '../../components/Card';
import { PageHeader } from '../../components/PageHeader';
import { Button } from '../../components/Button';
import { Modal } from '../../components/Modal';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { barangayDB } from '../../utils/supabase/database';
import { Barangay } from '../../types';
import { MapPin, Search, Plus, Edit, Trash2, Users, Map, TrendingUp, Filter } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ManageBarangaysProps {
  onNavigate: (page: string) => void;
}

export function ManageBarangays({ onNavigate }: ManageBarangaysProps) {
  const [barangays, setBarangays] = useState<Barangay[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedBarangay, setSelectedBarangay] = useState<Barangay | null>(null);
  const [filterDistrict, setFilterDistrict] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [isSaving, setIsSaving] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    district: 'District 1',
    population: '',
    area: ''
  });

  const districts = ['District 1', 'District 2', 'District 3', 'District 4', 'District 5', 'District 6'];

  useEffect(() => {
    loadBarangays();
  }, []);

  async function loadBarangays() {
    try {
      const data = await barangayDB.getAll();
      setBarangays(data);
    } catch (error) {
      console.error('Error loading barangays:', error);
      toast.error('Failed to load barangays');
    } finally {
      setIsLoading(false);
    }
  }

  async function handleAddBarangay() {
    if (!formData.name || !formData.district || !formData.population || !formData.area) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      setIsSaving(true);
      await barangayDB.create({
        name: formData.name,
        district: formData.district,
        population: parseInt(formData.population),
        area: formData.area,
        active: true,
        dateCreated: new Date().toISOString()
      });

      toast.success('Barangay added successfully');
      setShowAddModal(false);
      setFormData({ name: '', district: 'District 1', population: '', area: '' });
      loadBarangays();
    } catch (error) {
      console.error('Error adding barangay:', error);
      toast.error('Failed to add barangay');
    } finally {
      setIsSaving(false);
    }
  }

  async function handleUpdateBarangay() {
    if (!selectedBarangay || !formData.name || !formData.district || !formData.population || !formData.area) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      setIsSaving(true);
      await barangayDB.update(selectedBarangay.id, {
        name: formData.name,
        district: formData.district,
        population: parseInt(formData.population),
        area: formData.area
      });

      toast.success('Barangay updated successfully');
      setShowEditModal(false);
      setSelectedBarangay(null);
      setFormData({ name: '', district: 'District 1', population: '', area: '' });
      loadBarangays();
    } catch (error) {
      console.error('Error updating barangay:', error);
      toast.error('Failed to update barangay');
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteBarangay() {
    if (!selectedBarangay) return;

    try {
      setIsSaving(true);
      await barangayDB.delete(selectedBarangay.id);
      toast.success('Barangay deleted successfully');
      setShowDeleteModal(false);
      setSelectedBarangay(null);
      loadBarangays();
    } catch (error) {
      console.error('Error deleting barangay:', error);
      toast.error('Failed to delete barangay');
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

  const handleToggleStatus = async (barangay: Barangay) => {
    try {
      const newStatus = !barangay.active;
      await barangayDB.update(barangay.id, { active: newStatus });
      
      // Update local state
      const updatedBarangays = barangays.map(b =>
        b.id === barangay.id ? { ...b, active: newStatus } : b
      );
      setBarangays(updatedBarangays);
      toast.success(`Barangay ${barangay.active ? 'deactivated' : 'activated'} successfully`);
    } catch (error) {
      console.error('Error toggling barangay status:', error);
      toast.error('Failed to update barangay status');
    }
  };

  const openEditModal = (barangay: Barangay) => {
    setSelectedBarangay(barangay);
    setFormData({
      name: barangay.name,
      district: barangay.district,
      population: String(barangay.population),
      area: barangay.area
    });
    setShowEditModal(true);
  };

  const openDeleteModal = (barangay: Barangay) => {
    setSelectedBarangay(barangay);
    setShowDeleteModal(true);
  };

  // Filter and search
  const filteredBarangays = barangays.filter(barangay => {
    const matchesSearch = barangay.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          barangay.district.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDistrict = filterDistrict === 'all' || barangay.district === filterDistrict;
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'active' && barangay.active) ||
                         (filterStatus === 'inactive' && !barangay.active);
    return matchesSearch && matchesDistrict && matchesStatus;
  });

  // Calculate statistics
  const totalPopulation = barangays.reduce((sum, b) => sum + b.population, 0);
  const activeBarangays = barangays.filter(b => b.active).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Barangay Management"
        description="Manage barangays in Quezon City"
        action={
          <Button onClick={() => setShowAddModal(true)} className="flex items-center gap-2">
            <Plus size={20} />
            Add Barangay
          </Button>
        }
      />

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#0038A8]/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <MapPin size={24} className="text-[#0038A8]" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Barangays</p>
              <p className="text-2xl text-gray-900" style={{ fontWeight: 700 }}>{barangays.length}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#28a745]/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <TrendingUp size={24} className="text-[#28a745]" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Active</p>
              <p className="text-2xl text-gray-900" style={{ fontWeight: 700 }}>{activeBarangays}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#FCD116]/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <Users size={24} className="text-[#0038A8]" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Population</p>
              <p className="text-2xl text-gray-900" style={{ fontWeight: 700 }}>{totalPopulation.toLocaleString()}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#CE1126]/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Map size={24} className="text-[#CE1126]" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Districts</p>
              <p className="text-2xl text-gray-900" style={{ fontWeight: 700 }}>{districts.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search barangays..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0038A8] focus:border-transparent"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <select
              value={filterDistrict}
              onChange={(e) => setFilterDistrict(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0038A8] focus:border-transparent appearance-none bg-white"
            >
              <option value="all">All Districts</option>
              {districts.map(district => (
                <option key={district} value={district}>{district}</option>
              ))}
            </select>
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0038A8] focus:border-transparent appearance-none bg-white"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Barangays Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-700">Barangay Name</th>
                <th className="text-left py-3 px-4 text-gray-700">District</th>
                <th className="text-left py-3 px-4 text-gray-700">Population</th>
                <th className="text-left py-3 px-4 text-gray-700">Area</th>
                <th className="text-left py-3 px-4 text-gray-700">Status</th>
                <th className="text-left py-3 px-4 text-gray-700">Date Created</th>
                <th className="text-right py-3 px-4 text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBarangays.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-gray-500">
                    No barangays found
                  </td>
                </tr>
              ) : (
                filteredBarangays.map((barangay) => (
                  <tr key={barangay.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-[#0038A8]" />
                        <span className="font-medium text-gray-900">{barangay.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{barangay.district}</td>
                    <td className="py-3 px-4 text-gray-700">{barangay.population.toLocaleString()}</td>
                    <td className="py-3 px-4 text-gray-700">{barangay.area}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleToggleStatus(barangay)}
                        className={`px-3 py-1 rounded-full text-sm ${
                          barangay.active
                            ? 'bg-[#28a745]/10 text-[#28a745]'
                            : 'bg-gray-200 text-gray-600'
                        }`}
                      >
                        {barangay.active ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-gray-700">
                      {barangay.dateCreated 
                        ? new Date(barangay.dateCreated).toLocaleDateString()
                        : 'N/A'}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(barangay)}
                          className="p-2 text-[#0038A8] hover:bg-[#0038A8]/10 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => openDeleteModal(barangay)}
                          className="p-2 text-[#CE1126] hover:bg-[#CE1126]/10 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add Barangay Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          setFormData({ name: '', district: 'District 1', population: '', area: '' });
        }}
        title="Add New Barangay"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Barangay Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0038A8] focus:border-transparent"
              placeholder="Enter barangay name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              District *
            </label>
            <select
              value={formData.district}
              onChange={(e) => setFormData({ ...formData, district: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0038A8] focus:border-transparent"
            >
              {districts.map(district => (
                <option key={district} value={district}>{district}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Population *
            </label>
            <input
              type="number"
              value={formData.population}
              onChange={(e) => setFormData({ ...formData, population: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0038A8] focus:border-transparent"
              placeholder="Enter population"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Area (km²) *
            </label>
            <input
              type="text"
              value={formData.area}
              onChange={(e) => setFormData({ ...formData, area: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0038A8] focus:border-transparent"
              placeholder="e.g., 5.2 km²"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button onClick={handleAddBarangay} fullWidth>
              Add Barangay
            </Button>
            <Button
              onClick={() => {
                setShowAddModal(false);
                setFormData({ name: '', district: 'District 1', population: '', area: '' });
              }}
              variant="secondary"
              fullWidth
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

      {/* Edit Barangay Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setSelectedBarangay(null);
          setFormData({ name: '', district: 'District 1', population: '', area: '' });
        }}
        title="Edit Barangay"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Barangay Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0038A8] focus:border-transparent"
              placeholder="Enter barangay name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              District *
            </label>
            <select
              value={formData.district}
              onChange={(e) => setFormData({ ...formData, district: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0038A8] focus:border-transparent"
            >
              {districts.map(district => (
                <option key={district} value={district}>{district}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Population *
            </label>
            <input
              type="number"
              value={formData.population}
              onChange={(e) => setFormData({ ...formData, population: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0038A8] focus:border-transparent"
              placeholder="Enter population"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Area (km²) *
            </label>
            <input
              type="text"
              value={formData.area}
              onChange={(e) => setFormData({ ...formData, area: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0038A8] focus:border-transparent"
              placeholder="e.g., 5.2 km²"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button onClick={handleUpdateBarangay} fullWidth>
              Update Barangay
            </Button>
            <Button
              onClick={() => {
                setShowEditModal(false);
                setSelectedBarangay(null);
                setFormData({ name: '', district: 'District 1', population: '', area: '' });
              }}
              variant="secondary"
              fullWidth
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setSelectedBarangay(null);
        }}
        title="Delete Barangay"
      >
        <div className="space-y-4">
          <p className="text-gray-700">
            Are you sure you want to delete <span className="font-semibold">{selectedBarangay?.name}</span>?
            This action cannot be undone.
          </p>
          <div className="flex gap-3 pt-4">
            <Button onClick={handleDeleteBarangay} variant="danger" fullWidth>
              Delete
            </Button>
            <Button
              onClick={() => {
                setShowDeleteModal(false);
                setSelectedBarangay(null);
              }}
              variant="secondary"
              fullWidth
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}