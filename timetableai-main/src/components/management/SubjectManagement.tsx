import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Plus, BookOpen, Edit, Trash2 } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import Input from '../ui/Input';

interface AddSubjectFormData {
  name: string;
  code: string;
  hoursPerWeek: number;
  teacherId: string;
  type: 'theory' | 'lab';
  credits: number;
}

const SubjectManagement: React.FC = () => {
  const { subjects, teachers, addSubject } = useData();
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState<AddSubjectFormData>({
    name: '',
    code: '',
    hoursPerWeek: 3,
    teacherId: '',
    type: 'theory',
    credits: 3
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addSubject(formData);
    setFormData({
      name: '',
      code: '',
      hoursPerWeek: 3,
      teacherId: '',
      type: 'theory',
      credits: 3
    });
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Subject Management</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage subjects and their assignments
          </p>
        </div>
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add New Subject
        </Button>
      </div>

      {/* Add Subject Form */}
      {showAddForm && (
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Add New Subject</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Subject Name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Data Structures"
              required
            />
            <Input
              label="Subject Code"
              type="text"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
              placeholder="e.g., CS201"
              required
            />
            <Input
              label="Hours Per Week"
              type="number"
              value={formData.hoursPerWeek}
              onChange={(e) => setFormData({ ...formData, hoursPerWeek: parseInt(e.target.value) })}
              required
            />
            <Input
              label="Credits"
              type="number"
              value={formData.credits}
              onChange={(e) => setFormData({ ...formData, credits: parseInt(e.target.value) })}
              required
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Assigned Teacher
              </label>
              <select
                value={formData.teacherId}
                onChange={(e) => setFormData({ ...formData, teacherId: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 backdrop-blur-sm bg-white/50 dark:bg-black/30 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                required
              >
                <option value="">Select a teacher...</option>
                {teachers.map(teacher => (
                  <option key={teacher.id} value={teacher.id}>
                    {teacher.name} - {teacher.department}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as 'theory' | 'lab' })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 backdrop-blur-sm bg-white/50 dark:bg-black/30 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                required
              >
                <option value="theory">Theory</option>
                <option value="lab">Lab</option>
              </select>
            </div>
            <div className="md:col-span-2 flex gap-3">
              <Button type="submit">Add Subject</Button>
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

      {/* Subjects List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((subject) => {
          const teacher = teachers.find(t => t.id === subject.teacherId);
          return (
            <GlassCard key={subject.id} className="p-6" hover>
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-full ${
                  subject.type === 'theory'
                    ? 'bg-blue-100 dark:bg-blue-900/30'
                    : 'bg-green-100 dark:bg-green-900/30'
                }`}>
                  <BookOpen className={`w-6 h-6 ${
                    subject.type === 'theory'
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-green-600 dark:text-green-400'
                  }`} />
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
                {subject.name}
              </h3>
              
              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex justify-between">
                  <span>Code:</span>
                  <span className="font-medium">{subject.code}</span>
                </div>
                <div className="flex justify-between">
                  <span>Hours/Week:</span>
                  <span className="font-medium">{subject.hoursPerWeek}</span>
                </div>
                <div className="flex justify-between">
                  <span>Credits:</span>
                  <span className="font-medium">{subject.credits}</span>
                </div>
                <div className="flex justify-between">
                  <span>Teacher:</span>
                  <span className="font-medium">{teacher?.name || 'Unassigned'}</span>
                </div>
              </div>

              <div className="mt-4">
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                  subject.type === 'theory'
                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                    : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                }`}>
                  {subject.type}
                </span>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Button variant="outline" size="sm" className="w-full">
                  View Details
                </Button>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {subjects.length === 0 && (
        <GlassCard className="p-12">
          <div className="text-center">
            <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No subjects yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Start by adding your first subject
            </p>
            <Button onClick={() => setShowAddForm(true)} className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add First Subject
            </Button>
          </div>
        </GlassCard>
      )}
    </div>
  );
};

export default SubjectManagement;