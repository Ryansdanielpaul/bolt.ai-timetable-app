import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Plus, MapPin, Edit, Trash2 } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import Input from '../ui/Input';

interface AddRoomFormData {
  name: string;
  type: 'classroom' | 'lab';
  capacity: number;
  availability: string[];
}

const RoomManagement: React.FC = () => {
  const { rooms, addRoom } = useData();
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState<AddRoomFormData>({
    name: '',
    type: 'classroom',
    capacity: 30,
    availability: []
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addRoom(formData);
    setFormData({
      name: '',
      type: 'classroom',
      capacity: 30,
      availability: []
    });
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Room Management</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage classrooms and laboratory spaces
          </p>
        </div>
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add New Room
        </Button>
      </div>

      {/* Add Room Form */}
      {showAddForm && (
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Add New Room</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Room Name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Room 101 or Lab A1"
              required
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Room Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as 'classroom' | 'lab' })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 backdrop-blur-sm bg-white/50 dark:bg-black/30 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                required
              >
                <option value="classroom">Classroom</option>
                <option value="lab">Laboratory</option>
              </select>
            </div>
            <Input
              label="Capacity"
              type="number"
              value={formData.capacity}
              onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) })}
              min="1"
              required
            />
            <div className="md:col-span-2 flex gap-3">
              <Button type="submit">Add Room</Button>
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

      {/* Rooms List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((room) => (
          <GlassCard key={room.id} className="p-6" hover>
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-full ${
                room.type === 'classroom'
                  ? 'bg-blue-100 dark:bg-blue-900/30'
                  : 'bg-green-100 dark:bg-green-900/30'
              }`}>
                <MapPin className={`w-6 h-6 ${
                  room.type === 'classroom'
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
              {room.name}
            </h3>
            
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex justify-between">
                <span>Type:</span>
                <span className="font-medium capitalize">{room.type}</span>
              </div>
              <div className="flex justify-between">
                <span>Capacity:</span>
                <span className="font-medium">{room.capacity} students</span>
              </div>
              <div className="flex justify-between">
                <span>Status:</span>
                <span className="font-medium text-green-600 dark:text-green-400">Available</span>
              </div>
            </div>

            <div className="mt-4">
              <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                room.type === 'classroom'
                  ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                  : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
              }`}>
                {room.type}
              </span>
            </div>

            {/* Utilization indicator */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-gray-600 dark:text-gray-400">Utilization</span>
                <span className="text-gray-700 dark:text-gray-300">75%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-gradient-to-r from-blue-600 to-green-600 h-2 rounded-full w-3/4"></div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <Button variant="outline" size="sm" className="w-full">
                View Schedule
              </Button>
            </div>
          </GlassCard>
        ))}
      </div>

      {rooms.length === 0 && (
        <GlassCard className="p-12">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No rooms yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Start by adding your first classroom or lab
            </p>
            <Button onClick={() => setShowAddForm(true)} className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add First Room
            </Button>
          </div>
        </GlassCard>
      )}
    </div>
  );
};

export default RoomManagement;