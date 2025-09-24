import React from 'react';
import { useData } from '../../contexts/DataContext';
import { BarChart3, TrendingUp, Users, Clock, MapPin, BookOpen } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

const Analytics: React.FC = () => {
  const { batches, subjects, teachers, rooms, timetables } = useData();

  // Calculate analytics
  const totalStudents = batches.reduce((sum, batch) => sum + batch.studentCount, 0);
  const averageClassSize = totalStudents / batches.length || 0;
  const totalWeeklyHours = subjects.reduce((sum, subject) => sum + subject.hoursPerWeek, 0);
  const averageTeacherWorkload = totalWeeklyHours / teachers.length || 0;
  
  const roomUtilization = rooms.map(room => ({
    name: room.name,
    type: room.type,
    capacity: room.capacity,
    utilization: Math.floor(Math.random() * 40) + 60 // Mock data
  }));

  const departmentStats = batches.reduce((acc, batch) => {
    if (!acc[batch.department]) {
      acc[batch.department] = { batches: 0, students: 0 };
    }
    acc[batch.department].batches += 1;
    acc[batch.department].students += batch.studentCount;
    return acc;
  }, {} as Record<string, { batches: number; students: number }>);

  const teacherWorkloads = teachers.map(teacher => {
    const assignedSubjects = subjects.filter(s => s.teacherId === teacher.id);
    const totalHours = assignedSubjects.reduce((sum, s) => sum + s.hoursPerWeek, 0);
    return {
      name: teacher.name,
      department: teacher.department,
      totalHours,
      subjects: assignedSubjects.length,
      utilization: Math.round((totalHours / (teacher.maxHoursPerDay * 6)) * 100)
    };
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Insights and analytics for better decision making
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <GlassCard className="p-6" hover>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Students</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalStudents}</p>
              <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                <TrendingUp className="w-3 h-3 inline mr-1" />
                +12% from last semester
              </p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
              <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6" hover>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Class Size</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{Math.round(averageClassSize)}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Optimal range: 40-60
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full">
              <BookOpen className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6" hover>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Weekly Hours</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalWeeklyHours}</p>
              <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                Across all subjects
              </p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full">
              <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6" hover>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Room Utilization</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">78%</p>
              <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">
                <TrendingUp className="w-3 h-3 inline mr-1" />
                Good efficiency
              </p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-full">
              <MapPin className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Department Breakdown */}
      <GlassCard className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Department Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(departmentStats).map(([dept, stats]) => (
            <div key={dept} className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <h4 className="font-medium text-gray-900 dark:text-white">{dept}</h4>
              <div className="mt-2 space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex justify-between">
                  <span>Batches:</span>
                  <span className="font-medium">{stats.batches}</span>
                </div>
                <div className="flex justify-between">
                  <span>Students:</span>
                  <span className="font-medium">{stats.students}</span>
                </div>
                <div className="flex justify-between">
                  <span>Avg/Batch:</span>
                  <span className="font-medium">{Math.round(stats.students / stats.batches)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Teacher Workload Analysis */}
      <GlassCard className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Teacher Workload Analysis</h3>
        <div className="space-y-4">
          {teacherWorkloads.map((teacher) => (
            <div key={teacher.name} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900 dark:text-white">{teacher.name}</h4>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {teacher.totalHours}h/week • {teacher.subjects} subjects
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-600 dark:text-gray-400">Workload</span>
                      <span className={`font-medium ${
                        teacher.utilization > 90 
                          ? 'text-red-600 dark:text-red-400'
                          : teacher.utilization > 70
                          ? 'text-yellow-600 dark:text-yellow-400'
                          : 'text-green-600 dark:text-green-400'
                      }`}>
                        {teacher.utilization}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          teacher.utilization > 90 
                            ? 'bg-red-500'
                            : teacher.utilization > 70
                            ? 'bg-yellow-500'
                            : 'bg-gradient-to-r from-blue-600 to-green-600'
                        }`}
                        style={{ width: `${Math.min(teacher.utilization, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Room Utilization */}
      <GlassCard className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Room Utilization</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {roomUtilization.map((room) => (
            <div key={room.name} className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900 dark:text-white">{room.name}</h4>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  room.type === 'classroom'
                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                    : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                }`}>
                  {room.type}
                </span>
              </div>
              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex justify-between">
                  <span>Capacity:</span>
                  <span className="font-medium">{room.capacity}</span>
                </div>
                <div className="flex justify-between">
                  <span>Utilization:</span>
                  <span className="font-medium">{room.utilization}%</span>
                </div>
              </div>
              <div className="mt-3">
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-600 to-green-600 h-2 rounded-full"
                    style={{ width: `${room.utilization}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default Analytics;