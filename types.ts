export type TaskStatus = 'pending' | 'completed' | 'overdue';

export interface Task {
  id: number;
  title: string;
  subject: string;
  deadline: string;
  status: TaskStatus;
  description: string;
  url?: string; // Link to the question PDF
}

export interface ScheduleItem {
  id: number;
  time: string;
  subject: string;
  teacher: string;
  room: string;
  isActive: boolean;
}

export interface Grade {
  id: number;
  subject: string;
  midterm: number;
  final: number;
  assignment: number;
  total: number;
  studentName?: string; // Added for teacher view
}

export interface CourseMaterial {
  id: number;
  title: string;
  subject: string;
  type: 'pdf' | 'video' | 'doc';
  size: string;
  date: string;
  url: string; // Link to the material file
}

export interface Stats {
  totalSubjects: number;
  pendingTasks: number;
  averageGrade: number;
  completedTasks: number;
}

export interface StudentRank {
  rank: number;
  name: string;
  class: string;
  points: number;
  avatar: string;
  trend: 'up' | 'down' | 'stable';
}

export interface AttendanceRecord {
  id: number;
  date: string;
  time: string;
  status: 'present' | 'late' | 'sick' | 'alpha' | 'permission';
  location: string;
}

export interface Student {
  id: number;
  nis: string;
  name: string;
  class: string;
  email: string;
  phone: string;
}