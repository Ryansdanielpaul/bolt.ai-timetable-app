import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Plus, User, Edit, Trash2, Clock } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import Input from '../ui/Input';

interface AddTeacherFormData {
  name: string;
  department: string;
  availability: string[];
  subjectsAssigned: string[];
  maxHoursPerDay: number;
}

const TeacherManagement: React.FC = () => {
  const { teachers, subjects, addTeacher } = useData();
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState<AddTeacherFormData>({
    name: '',
    department: '',
    availability: [],
    subjectsAssigned: [],
    maxHoursPerDay: 6
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTeacher(formData);
    setFormData({
      name: '',
      department: '',
      availability: [],
      subjectsAssigned: [],
      maxHoursPerDay: 6
    });
    setShowAddForm(false);
  };

  const departments = ['Computer Science', 'Electrical Engineering', 'Mechanical Engineering', 'Civil Engineering'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Teacher Management</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage teaching staff and their assignments
          </p>
        </div>
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add New Teacher
        </Button>
      </div>

      {/* Add Teacher Form */}
      {showAddForm && (
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Add New Teacher</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Teacher Name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Dr. John Smith"
              required
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Department
              </label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 backdrop-blur-sm bg-white/50 dark:bg-black/30 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                required
              >
                <option value="">Select department...</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
            <Input
              label="Max Hours Per Day"
              type="number"
              value={formData.maxHoursPerDay}
              onChange={(e) => setFormData({ ...formData, maxHoursPerDay: parseInt(e.target.value) })}
              min="1"
              max="8"
              required
            />
            <div className="md:col-span-2 flex gap-3">
              <Button type="submit">Add Teacher</Button>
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

      {/* Teachers List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teachers.map((teacher) => {
          const assignedSubjects = subjects.filter(s => s.teacherId === teacher.id);
          const totalHours = assignedSubjects.reduce((sum, s) => sum + s.hoursPerWeek, 0);
          
          return (
            <GlassCard key={teacher.id} className="p-6" hover>
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                  <User className="w-6 h-6 text-purple-600 dark:text-purple-400" />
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
                {teacher.name}
              </h3>
              
              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex justify-between">
                  <span>Department:</span>
                  <span className="font-medium">{teacher.department}</span>
                </div>
                <div className="flex justify-between">
                  <span>Subjects:</span>
                  <span className="font-medium">{assignedSubjects.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Hours/Week:</span>
                  <span className="font-medium">{totalHours}</span>
                </div>
                <div className="flex justify-between">
                  <span>Max Hours/Day:</span>
                  <span className="font-medium">{teacher.maxHoursPerDay}</span>
                </div>
              </div>

              {/* Workload indicator */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-gray-600 dark:text-gray-400">Workload</span>
                  <span className="text-gray-700 dark:text-gray-300">
                    {Math.round((totalHours / (teacher.maxHoursPerDay * 6)) * 100)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-600 to-green-600 h-2 rounded-full"
                    style={{ 
                      width: `${Math.min((totalHours / (teacher.maxHoursPerDay * 6)) * 100, 100)}%` 
                    }}
                  ></div>
                </div>
              </div>

              {/* Assigned Subjects */}
              {assignedSubjects.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Assigned Subjects:
                  </p>
                  <div className="space-y-1">
                    {assignedSubjects.slice(0, 2).map(subject => (
                      <div key={subject.id} className="text-xs bg-gray-100 dark:bg-gray-800 rounded px-2 py-1">
                        {subject.name}
                      </div>
                    ))}
                    {assignedSubjects.length > 2 && (
                      <div className="text-xs text-gray-500">
                        +{assignedSubjects.length - 2} more
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-4">
                <Button variant="outline" size="sm" className="w-full flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Set Availability
                </Button>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {teachers.length === 0 && (
        <GlassCard className="p-12">
          <div className="text-center">
            <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No teachers yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Start by adding your first teacher
            </p>
            <Button onClick={() => setShowAddForm(true)} className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add First Teacher
            </Button>
          </div>
        </GlassCard>
      )}
    </div>
  );
};

export default TeacherManagement;