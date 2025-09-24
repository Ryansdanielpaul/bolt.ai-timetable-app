import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { useTheme } from '../../contexts/ThemeContext';
import { Calendar, BookOpen, Clock, User, LogOut, Moon, Sun, Search, Download } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import Input from '../ui/Input';
import TimetableView from '../timetable/TimetableView';

const StudentDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const { subjects, timetables, batches, teachers } = useData();
  const { isDark, toggleTheme } = useTheme();
  const [activeView, setActiveView] = useState<'overview' | 'timetable' | 'subjects'>('overview');
  const [searchQuery, setSearchQuery] = useState('');

  const studentBatch = batches.find(b => b.id === user?.batchId);
  const batchTimetable = timetables.find(tt => tt.batchId === user?.batchId);
  const batchSubjects = subjects.filter(s => 
    batchTimetable?.weekSchedule.some(slot => slot.subjectId === s.id)
  );

  const filteredSubjects = batchSubjects.filter(subject =>
    subject.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    subject.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teachers.find(t => t.id === subject.teacherId)?.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderContent = () => {
    switch (activeView) {
      case 'timetable':
        return (
          <div className="space-y-6">
            <GlassCard className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Weekly Timetable</h3>
                <Button size="sm" variant="outline" className="flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Export PDF
                </Button>
              </div>
              {batchTimetable ? (
                <TimetableView timetable={batchTimetable} />
              ) : (
                <p className="text-gray-600 dark:text-gray-400">No timetable available yet.</p>
              )}
            </GlassCard>
          </div>
        );
      case 'subjects':
        return (
          <div className="space-y-6">
            <GlassCard className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Subjects</h3>
                <div className="w-72">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Search subjects or teachers..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSubjects.map((subject) => {
                  const teacher = teachers.find(t => t.id === subject.teacherId);
                  return (
                    <div key={subject.id} className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800/70 transition-colors">
                      <h4 className="font-medium text-gray-900 dark:text-white">{subject.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Code: {subject.code}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Instructor: {teacher?.name || 'TBA'}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {subject.hoursPerWeek} hours/week • {subject.credits} credits
                      </p>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-2 ${
                        subject.type === 'theory' 
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                          : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                      }`}>
                        {subject.type}
                      </span>
                    </div>
                  );
                })}
              </div>
              {filteredSubjects.length === 0 && (
                <p className="text-center text-gray-600 dark:text-gray-400 py-8">
                  No subjects found matching your search.
                </p>
              )}
            </GlassCard>
          </div>
        );
      default:
        return (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <GlassCard className="p-6" hover>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Subjects</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{batchSubjects.length}</p>
                  </div>
                  <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                    <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-6" hover>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Weekly Hours</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {batchSubjects.reduce((sum, subject) => sum + subject.hoursPerWeek, 0)}
                    </p>
                  </div>
                  <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full">
                    <Clock className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-6" hover>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Credits</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {batchSubjects.reduce((sum, subject) => sum + subject.credits, 0)}
                    </p>
                  </div>
                  <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                    <Calendar className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                </div>
              </GlassCard>
            </div>

            {/* Today's Schedule */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Today's Classes</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <div className="text-center">
                    <p className="text-sm font-medium text-blue-600 dark:text-blue-400">09:00</p>
                    <p className="text-xs text-blue-500 dark:text-blue-400">10:00</p>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">Data Structures</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Prof. Michael Chen • Room 101</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                  <div className="text-center">
                    <p className="text-sm font-medium text-green-600 dark:text-green-400">10:00</p>
                    <p className="text-xs text-green-500 dark:text-green-400">11:00</p>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">Programming Lab</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Dr. Priya Sharma • Lab 201</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                  <div className="text-center">
                    <p className="text-sm font-medium text-yellow-600 dark:text-yellow-400">14:00</p>
                    <p className="text-xs text-yellow-500 dark:text-yellow-400">15:00</p>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">Database Systems</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Prof. Michael Chen • Room 102</p>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Batch Info */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Batch Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Batch Name</p>
                  <p className="font-medium text-gray-900 dark:text-white">{studentBatch?.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Department</p>
                  <p className="font-medium text-gray-900 dark:text-white">{studentBatch?.department}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Year</p>
                  <p className="font-medium text-gray-900 dark:text-white">{studentBatch?.year}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Students</p>
                  <p className="font-medium text-gray-900 dark:text-white">{studentBatch?.studentCount}</p>
                </div>
              </div>
            </GlassCard>

            {/* Quick Actions */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button 
                  onClick={() => setActiveView('timetable')}
                  className="flex items-center gap-2"
                  variant="outline"
                >
                  <Calendar className="w-4 h-4" />
                  View Full Timetable
                </Button>
                <Button 
                  onClick={() => setActiveView('subjects')}
                  className="flex items-center gap-2"
                  variant="outline"
                >
                  <BookOpen className="w-4 h-4" />
                  Browse Subjects
                </Button>
              </div>
            </GlassCard>
          </div>
        );
    }
  };

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: Calendar },
    { id: 'timetable', label: 'Timetable', icon: Clock },
    { id: 'subjects', label: 'Subjects', icon: BookOpen },
  ];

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
          <p className="text-sm text-gray-600 dark:text-gray-400">Student • {studentBatch?.name}</p>
        </div>

        {/* Navigation */}
        <nav className="space-y-2 mb-8">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as any)}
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
        <div className="max-w-6xl mx-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {menuItems.find(item => item.id === activeView)?.label || 'Overview'}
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

export default StudentDashboard;