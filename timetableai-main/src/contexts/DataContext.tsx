import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Batch {
  id: string;
  name: string;
  year: number;
  department: string;
  studentCount: number;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  hoursPerWeek: number;
  teacherId: string;
  type: 'theory' | 'lab';
  credits: number;
}

export interface Teacher {
  id: string;
  name: string;
  department: string;
  availability: string[];
  subjectsAssigned: string[];
  maxHoursPerDay: number;
}

export interface Room {
  id: string;
  name: string;
  type: 'classroom' | 'lab';
  capacity: number;
  availability: string[];
}

export interface TimeSlot {
  id: string;
  day: string;
  startTime: string;
  endTime: string;
  subjectId?: string;
  teacherId?: string;
  roomId?: string;
  batchId?: string;
}

export interface Timetable {
  id: string;
  batchId: string;
  weekSchedule: TimeSlot[];
  createdAt: Date;
  lastModified: Date;
}

interface DataContextType {
  batches: Batch[];
  subjects: Subject[];
  teachers: Teacher[];
  rooms: Room[];
  timetables: Timetable[];
  addBatch: (batch: Omit<Batch, 'id'>) => void;
  addSubject: (subject: Omit<Subject, 'id'>) => void;
  addTeacher: (teacher: Omit<Teacher, 'id'>) => void;
  addRoom: (room: Omit<Room, 'id'>) => void;
  generateTimetable: (batchId: string) => Promise<Timetable>;
  updateTimetable: (timetableId: string, schedule: TimeSlot[]) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Mock data
const mockBatches: Batch[] = [
  { id: 'cs2024', name: 'CS Batch 2024', year: 2024, department: 'Computer Science', studentCount: 60 },
  { id: 'ee2024', name: 'EE Batch 2024', year: 2024, department: 'Electrical Engineering', studentCount: 45 },
];

const mockTeachers: Teacher[] = [
  { id: 't1', name: 'Prof. Michael Chen', department: 'Computer Science', availability: ['mon-9', 'tue-9', 'wed-9'], subjectsAssigned: ['s1', 's2'], maxHoursPerDay: 6 },
  { id: 't2', name: 'Dr. Priya Sharma', department: 'Computer Science', availability: ['mon-10', 'tue-10', 'wed-10'], subjectsAssigned: ['s3'], maxHoursPerDay: 6 },
];

const mockSubjects: Subject[] = [
  { id: 's1', name: 'Data Structures', code: 'CS201', hoursPerWeek: 4, teacherId: 't1', type: 'theory', credits: 3 },
  { id: 's2', name: 'Database Systems', code: 'CS202', hoursPerWeek: 3, teacherId: 't1', type: 'theory', credits: 3 },
  { id: 's3', name: 'Programming Lab', code: 'CS203', hoursPerWeek: 3, teacherId: 't2', type: 'lab', credits: 2 },
];

const mockRooms: Room[] = [
  { id: 'r1', name: 'Room 101', type: 'classroom', capacity: 60, availability: ['mon-9', 'tue-9', 'wed-9'] },
  { id: 'r2', name: 'Lab 201', type: 'lab', capacity: 30, availability: ['mon-10', 'tue-10', 'wed-10'] },
];

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [batches, setBatches] = useState<Batch[]>(mockBatches);
  const [subjects, setSubjects] = useState<Subject[]>(mockSubjects);
  const [teachers, setTeachers] = useState<Teacher[]>(mockTeachers);
  const [rooms, setRooms] = useState<Room[]>(mockRooms);
  const [timetables, setTimetables] = useState<Timetable[]>([]);

  const addBatch = (batch: Omit<Batch, 'id'>) => {
    const newBatch = { ...batch, id: `batch_${Date.now()}` };
    setBatches(prev => [...prev, newBatch]);
  };

  const addSubject = (subject: Omit<Subject, 'id'>) => {
    const newSubject = { ...subject, id: `subject_${Date.now()}` };
    setSubjects(prev => [...prev, newSubject]);
  };

  const addTeacher = (teacher: Omit<Teacher, 'id'>) => {
    const newTeacher = { ...teacher, id: `teacher_${Date.now()}` };
    setTeachers(prev => [...prev, newTeacher]);
  };

  const addRoom = (room: Omit<Room, 'id'>) => {
    const newRoom = { ...room, id: `room_${Date.now()}` };
    setRooms(prev => [...prev, newRoom]);
  };

  const generateTimetable = async (batchId: string): Promise<Timetable> => {
    // AI-powered timetable generation logic
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate AI processing
    
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const timeSlots = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00'];
    
    const schedule: TimeSlot[] = [];
    let slotId = 0;
    
    // Generate schedule with conflict resolution
    for (const day of days) {
      for (let i = 0; i < timeSlots.length - 1; i++) {
        const startTime = timeSlots[i];
        const endTime = timeSlots[i + 1];
        
        // Simple allocation algorithm (can be enhanced with AI)
        const availableSubjects = subjects.filter(s => 
          teachers.find(t => t.id === s.teacherId)?.availability.includes(`${day.toLowerCase().slice(0,3)}-${startTime.split(':')[0]}`)
        );
        
        if (availableSubjects.length > 0 && Math.random() > 0.3) {
          const subject = availableSubjects[Math.floor(Math.random() * availableSubjects.length)];
          const teacher = teachers.find(t => t.id === subject.teacherId);
          const room = rooms.find(r => r.type === subject.type && r.availability.includes(`${day.toLowerCase().slice(0,3)}-${startTime.split(':')[0]}`));
          
          schedule.push({
            id: `slot_${slotId++}`,
            day,
            startTime,
            endTime,
            subjectId: subject.id,
            teacherId: teacher?.id,
            roomId: room?.id,
            batchId
          });
        } else {
          schedule.push({
            id: `slot_${slotId++}`,
            day,
            startTime,
            endTime,
            batchId
          });
        }
      }
    }
    
    const newTimetable: Timetable = {
      id: `timetable_${Date.now()}`,
      batchId,
      weekSchedule: schedule,
      createdAt: new Date(),
      lastModified: new Date()
    };
    
    setTimetables(prev => [...prev, newTimetable]);
    return newTimetable;
  };

  const updateTimetable = (timetableId: string, schedule: TimeSlot[]) => {
    setTimetables(prev => 
      prev.map(tt => 
        tt.id === timetableId 
          ? { ...tt, weekSchedule: schedule, lastModified: new Date() }
          : tt
      )
    );
  };

  return (
    <DataContext.Provider value={{
      batches,
      subjects,
      teachers,
      rooms,
      timetables,
      addBatch,
      addSubject,
      addTeacher,
      addRoom,
      generateTimetable,
      updateTimetable
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};