import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Plus, Users, Edit, Trash2 } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import Input from '../ui/Input';

interface AddBatchFormData {
  name: string;
  year: number;
  department: string;
  studentCount: number;
}

const BatchManagement: React.FC = () => {
  const { batches, addBatch } = useData();
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState<AddBatchFormData>({
    name: '',
    year: new Date().getFullYear(),
    department: '',
    studentCount: 0
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addBatch(formData);
    setFormData({ name: '', year: new Date().getFullYear(), department: '', studentCount: 0 });
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Batch Management</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage student batches and their information
          </p>
        </div>
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add New Batch
        </Button>
      </div>

      {/* Add Batch Form */}
      {showAddForm && (
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Add New Batch</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Batch Name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., CS Batch 2024"
              required
            />
            <Input
              label="Year"
              type="number"
              value={formData.year}
              onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
              required
            />
            <Input
              label="Department"
              type="text"
              value={formData.department}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              placeholder="e.g., Computer Science"
              required
            />
            <Input
              label="Student Count"
              type="number"
              value={formData.studentCount}
              onChange={(e) => setFormData({ ...formData, studentCount: parseInt(e.target.value) })}
              required
            />
            <div className="md:col-span-2 flex gap-3">
              <Button type="submit">Add Batch</Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowAddForm(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </GlassCard>
      )}

      {/* Batches List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {batches.map((batch) => (
          <GlassCard key={batch.id} className="p-6" hover>
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="ghost">
                  <Edit className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              {batch.name}
            </h3>
            
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex justify-between">
                <span>Year:</span>
                <span className="font-medium">{batch.year}</span>
              </div>
              <div className="flex justify-between">
                <span>Department:</span>
                <span className="font-medium">{batch.department}</span>
              </div>
              <div className="flex justify-between">
                <span>Students:</span>
                <span className="font-medium">{batch.studentCount}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <Button variant="outline" size="sm" className="w-full">
                View Details
              </Button>
            </div>
          </GlassCard>
        ))}
      </div>

      {batches.length === 0 && (
        <GlassCard className="p-12">
          <div className="text-center">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No batches yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Start by adding your first student batch
            </p>
            <Button onClick={() => setShowAddForm(true)} className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add First Batch
            </Button>
          </div>
        </GlassCard>
      )}
    </div>
  );
};

export default BatchManagement;