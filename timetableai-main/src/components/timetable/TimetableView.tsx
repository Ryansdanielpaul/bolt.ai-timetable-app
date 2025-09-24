import React from 'react';
import { useData, Timetable } from '../../contexts/DataContext';
import GlassCard from '../ui/GlassCard';

interface TimetableViewProps {
  timetable: Timetable;
  filterByTeacher?: string;
}

const TimetableView: React.FC<TimetableViewProps> = ({ timetable, filterByTeacher }) => {
  const { subjects, teachers, rooms } = useData();

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const timeSlots = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00'];

  const getSlotInfo = (day: string, time: string) => {
    const slot = timetable.weekSchedule.find(
      s => s.day === day && s.startTime === time
    );
    
    if (!slot || !slot.subjectId) return null;
    
    if (filterByTeacher && slot.teacherId !== filterByTeacher) return null;

    const subject = subjects.find(s => s.id === slot.subjectId);
    const teacher = teachers.find(t => t.id === slot.teacherId);
    const room = rooms.find(r => r.id === slot.roomId);

    return { slot, subject, teacher, room };
  };

  return (
    <div className="overflow-x-auto">
      <div className="min-w-4xl">
        <div className="grid grid-cols-8 gap-2">
          {/* Header */}
          <div className="p-3 font-medium text-gray-700 dark:text-gray-300">Time</div>
          {days.map(day => (
            <div key={day} className="p-3 font-medium text-gray-700 dark:text-gray-300 text-center">
              {day}
            </div>
          ))}

          {/* Time slots */}
          {timeSlots.map(time => (
            <React.Fragment key={time}>
              <div className="p-3 text-sm text-gray-600 dark:text-gray-400 font-medium">
                {time}
              </div>
              {days.map(day => {
                const slotInfo = getSlotInfo(day, time);
                
                return (
                  <div key={`${day}-${time}`} className="min-h-16">
                    {slotInfo ? (
                      <div className={`p-2 rounded-lg text-xs h-full ${
                        slotInfo.subject?.type === 'theory'
                          ? 'bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800'
                          : 'bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800'
                      }`}>
                        <div className="font-medium text-gray-900 dark:text-white">
                          {slotInfo.subject?.name || 'Unknown Subject'}
                        </div>
                        <div className="text-gray-600 dark:text-gray-400 mt-1">
                          {slotInfo.teacher?.name || 'TBA'}
                        </div>
                        <div className="text-gray-500 dark:text-gray-500">
                          {slotInfo.room?.name || 'TBA'}
                        </div>
                      </div>
                    ) : (
                      <div className="p-2 h-full bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700 border-dashed"></div>
                    )}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TimetableView;