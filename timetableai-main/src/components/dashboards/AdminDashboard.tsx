import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { useTheme } from '../../contexts/ThemeContext';
import { 
  Users, 
  Calendar, 
  BookOpen, 
  MapPin, 
  Settings, 
  LogOut, 
  Plus,
  Moon,
  Sun,
  BarChart3,
  Zap
} from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import TimetableGenerator from '../timetable/TimetableGenerator';
import BatchManagement from '../management/BatchManagement';
import SubjectManagement from '../management/SubjectManagement';
import TeacherManagement from '../management/TeacherManagement';
import RoomManagement from '../management/RoomManagement';
import Analytics from '../analytics/Analytics';

type AdminView = 'dashboard' | 'batches' | 'subjects' | 'teachers' | 'rooms' | 'timetables' | 'analytics';

const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const { batches, subjects, teachers, rooms, timetables } = useData();
  const { isDark, toggleTheme } = useTheme();
  const [activeView, setActiveView] = useState<AdminView>('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'batches', label: 'Batches', icon: Users },
    { id: 'subjects', label: 'Subjects', icon: BookOpen },
    { id: 'teachers', label: 'Teachers', icon: Users },
    { id: 'rooms', label: 'Rooms', icon: MapPin },
    { id: 'timetables', label: 'Timetables', icon: Calendar },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  const renderContent = () => {
    switch (activeView) {
      case 'batches':
        return <BatchManagement />;
      case 'subjects':
        return <SubjectManagement />;
      case 'teachers':
        return <TeacherManagement />;
      case 'rooms':
        return <RoomManagement />;
      case 'timetables':
        return <TimetableGenerator />;
      case 'analytics':
        return <Analytics />;
      default:
        return (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <GlassCard className="p-6" hover>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Batches</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{batches.length}</p>
                  </div>
                  <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                    <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-6" hover>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Subjects</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{subjects.length}</p>
                  </div>
                  <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full">
                    <BookOpen className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-6" hover>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Teachers</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{teachers.length}</p>
                  </div>
                  <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                    <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-6" hover>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Timetables</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{timetables.length}</p>
                  </div>
                  <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-full">
                    <Calendar className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                  </div>
                </div>
              </GlassCard>
            </div>

            {/* Quick Actions */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button 
                  onClick={() => setActiveView('batches')}
                  className="flex items-center gap-2"
                  variant="outline"
                >
                  <Plus className="w-4 h-4" />
                  Add New Batch
                </Button>
                <Button 
                  onClick={() => setActiveView('timetables')}
                  className="flex items-center gap-2"
                  variant="outline"
                >
                  <Zap className="w-4 h-4" />
                  Generate Timetable
                </Button>
                <Button 
                  onClick={() => setActiveView('analytics')}
                  className="flex items-center gap-2"
                  variant="outline"
                >
                  <BarChart3 className="w-4 h-4" />
                  View Analytics
                </Button>
              </div>
            </GlassCard>

            {/* Recent Activity */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Timetable generated for CS Batch 2024
                  </p>
                  <span className="text-xs text-gray-500 ml-auto">2 hours ago</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    New teacher Prof. Michael Chen added
                  </p>
                  <span className="text-xs text-gray-500 ml-auto">1 day ago</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Lab 201 capacity updated to 30 students
                  </p>
                  <span className="text-xs text-gray-500 ml-auto">2 days ago</span>
                </div>
              </div>
            </GlassCard>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <div className="w-64 p-6 backdrop-blur-sm bg-white/30 dark:bg-black/20 border-r border-white/30 dark:border-white/10">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900 dark:text-white">EduSched</span>
        </div>

        {/* User Info */}
        <div className="mb-8 p-4 bg-white/20 dark:bg-black/20 rounded-xl">
          <p className="font-medium text-gray-900 dark:text-white">{user?.name}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">{user?.role}</p>
        </div>

        {/* Navigation */}
        <nav className="space-y-2 mb-8">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as AdminView)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeView === item.id
                  ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-black/20'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="space-y-2">
          <button
            onClick={toggleTheme}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-black/20 transition-all duration-200"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </button>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {menuItems.find(item => item.id === activeView)?.label || 'Dashboard'}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Welcome back, {user?.name}
            </p>
          </div>

          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;