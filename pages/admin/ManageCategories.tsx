import React, { useState, useEffect } from 'react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { categoryDB } from '../../utils/supabase/database';
import { Category } from '../../types';
import { Plus, Edit, Trash2, X, CheckCircle, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

interface ManageCategoriesProps {
  onNavigate: (page: string) => void;
}

export function ManageCategories({ onNavigate }: ManageCategoriesProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  
  const [newCategory, setNewCategory] = useState({
    name: '',
    description: '',
    icon: 'construction',
    color: '#0038A8',
    active: true
  });

  useEffect(() => {
    loadCategories();
  }, []);

  async function loadCategories() {
    try {
      const data = await categoryDB.getAll();
      setCategories(data);
    } catch (error) {
      console.error('Error loading categories:', error);
      toast.error('Failed to load categories');
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSaveCategory() {
    if (!newCategory.name.trim()) {
      toast.error('Please enter a category name');
      return;
    }

    try {
      setIsSaving(true);

      if (editingCategory) {
        await categoryDB.update(editingCategory.id, {
          name: newCategory.name,
          description: newCategory.description,
          icon: newCategory.icon,
          color: newCategory.color,
          active: newCategory.active
        });
        toast.success('Category updated successfully');
      } else {
        await categoryDB.create({
          name: newCategory.name,
          description: newCategory.description,
          icon: newCategory.icon,
          color: newCategory.color,
          active: newCategory.active,
          createdAt: new Date().toISOString()
        });
        toast.success('Category created successfully');
      }

      setShowAddModal(false);
      setEditingCategory(null);
      setNewCategory({ name: '', description: '', icon: 'construction', color: '#0038A8', active: true });
      loadCategories();
    } catch (error) {
      console.error('Error saving category:', error);
      toast.error('Failed to save category');
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteCategory(id: string) {
    if (!confirm('Are you sure you want to delete this category?')) return;

    try {
      await categoryDB.delete(id);
      toast.success('Category deleted successfully');
      loadCategories();
    } catch (error) {
      console.error('Error deleting category:', error);
      toast.error('Failed to delete category');
    }
  }

  function handleEditCategory(category: Category) {
    setEditingCategory(category);
    setNewCategory({
      name: category.name,
      description: category.description || '',
      icon: category.icon || 'construction',
      color: category.color || '#0038A8',
      active: category.active !== false
    });
    setShowAddModal(true);
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  const iconOptions = [
    { value: 'construction', emoji: '🚧', label: 'Construction' },
    { value: 'lightbulb', emoji: '💡', label: 'Light' },
    { value: 'water', emoji: '💧', label: 'Water' },
    { value: 'waves', emoji: '🌊', label: 'Waves' },
    { value: 'trash', emoji: '🗑️', label: 'Trash' },
    { value: 'footsteps', emoji: '👣', label: 'Footsteps' },
    { value: 'traffic-sign', emoji: '🚦', label: 'Traffic' },
    { value: 'alert', emoji: '⚠️', label: 'Alert' }
  ];

  const colorOptions = [
    '#0038A8', '#CE1126', '#FCD116', '#28a745', '#17a2b8', '#6c757d', '#ffc107', '#dc3545'
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[#0038A8] mb-2">Manage Categories</h1>
          <p className="text-gray-600">Configure report categories and issue types</p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus size={18} className="inline mr-2" />
          Add Category
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-l-4 border-[#0038A8]">
          <p className="text-gray-600 mb-1">Total Categories</p>
          <p className="text-2xl font-semibold text-[#0038A8]">{categories.length}</p>
        </Card>
        <Card className="border-l-4 border-green-500">
          <p className="text-gray-600 mb-1">Active</p>
          <p className="text-2xl font-semibold text-green-600">
            {categories.filter(c => c.active).length}
          </p>
        </Card>
        <Card className="border-l-4 border-red-500">
          <p className="text-gray-600 mb-1">Inactive</p>
          <p className="text-2xl font-semibold text-red-600">
            {categories.filter(c => !c.active).length}
          </p>
        </Card>
        <Card className="border-l-4 border-[#FCD116]">
          <p className="text-gray-600 mb-1">Most Used</p>
          <p className="text-sm font-semibold text-[#FCD116]">Road Damage</p>
          <p className="text-xs text-gray-500">145 reports</p>
        </Card>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <Card key={category.id} className="hover:shadow-lg transition-all">
            <div className="flex items-start justify-between mb-4">
              <div 
                className="w-14 h-14 rounded-full flex items-center justify-center text-2xl"
                style={{ backgroundColor: category.color + '20' }}
              >
                {getCategoryEmoji(category.icon)}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEditCategory(category)}
                  className="p-2 text-[#0038A8] hover:bg-blue-50 rounded transition-colors"
                >
                  <Edit size={16} />
                </button>
                <button
                  onClick={() => handleDeleteCategory(category.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            <h4 className="text-gray-900 mb-2">{category.name}</h4>
            <p className="text-sm text-gray-600 mb-3">{category.description}</p>

            <div className="flex items-center justify-between pt-3 border-t">
              <div 
                className="w-6 h-6 rounded-full border-2 border-gray-200"
                style={{ backgroundColor: category.color }}
              />
              <span className={`px-3 py-1 text-xs rounded-full ${
                category.active
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {category.active ? 'Active' : 'Inactive'}
              </span>
            </div>
          </Card>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {(showAddModal || editingCategory) && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[#0038A8]">
                {editingCategory ? 'Edit Category' : 'Add New Category'}
              </h3>
              <button 
                onClick={() => {
                  setShowAddModal(false);
                  setEditingCategory(null);
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category Name *</label>
                <input
                  type="text"
                  value={newCategory.name}
                  onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                  placeholder="e.g., Road Damage"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                <textarea
                  value={newCategory.description}
                  onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                  placeholder="Brief description of this category"
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Icon</label>
                <div className="grid grid-cols-4 gap-2">
                  {iconOptions.map((icon) => (
                    <button
                      key={icon.value}
                      type="button"
                      onClick={() => setNewCategory({ ...newCategory, icon: icon.value })}
                      className={`p-3 border-2 rounded-lg hover:border-[#0038A8] transition-colors ${
                        newCategory.icon === icon.value ? 'border-[#0038A8] bg-blue-50' : 'border-gray-200'
                      }`}
                    >
                      <span className="text-2xl">{icon.emoji}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
                <div className="grid grid-cols-8 gap-2">
                  {colorOptions.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setNewCategory({ ...newCategory, color })}
                      className={`w-10 h-10 rounded-lg border-2 transition-all ${
                        newCategory.color === color ? 'border-gray-900 scale-110' : 'border-gray-200'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Active Status</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newCategory.active}
                    onChange={(e) => setNewCategory({ ...newCategory, active: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0038A8]"></div>
                </label>
              </div>

              <div className="flex gap-3">
                <Button onClick={handleSaveCategory} fullWidth disabled={!newCategory.name || !newCategory.description}>
                  <CheckCircle size={18} className="inline mr-2" />
                  {editingCategory ? 'Update Category' : 'Create Category'}
                </Button>
                <Button 
                  onClick={() => {
                    setShowAddModal(false);
                    setEditingCategory(null);
                  }}
                  variant="secondary"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Usage Statistics */}
      <Card>
        <h3 className="text-[#0038A8] mb-4">Category Usage Statistics</h3>
        <div className="space-y-3">
          {categories.map((category) => {
            const reportCounts: Record<string, number> = {
              'CAT-001': 145,
              'CAT-002': 89,
              'CAT-003': 102,
              'CAT-004': 67,
              'CAT-005': 87,
              'CAT-006': 23,
              'CAT-007': 15,
              'CAT-008': 6
            };
            const count = reportCounts[category.id] || 0;
            const percentage = Math.round((count / 534) * 100);

            return (
              <div key={category.id}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{getCategoryEmoji(category.icon)}</span>
                    <span className="text-sm font-medium text-gray-900">{category.name}</span>
                  </div>
                  <span className="text-sm text-gray-600">{count} reports ({percentage}%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full transition-all"
                    style={{ width: `${percentage}%`, backgroundColor: category.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

function getCategoryEmoji(iconName: string): string {
  const emojis: Record<string, string> = {
    construction: '🚧',
    lightbulb: '💡',
    water: '💧',
    waves: '🌊',
    trash: '🗑️',
    footsteps: '👣',
    'traffic-sign': '🚦',
    alert: '⚠️'
  };
  return emojis[iconName] || '📍';
}