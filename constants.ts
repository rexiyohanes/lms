import { Task, ScheduleItem, Grade, CourseMaterial, Stats, StudentRank, AttendanceRecord, Student } from './types';

export const SCHEDULE_DATA: ScheduleItem[] = [
  { id: 1, time: '07:00 - 08:30', subject: 'Matematika', teacher: 'Pak Budi', room: 'Ruang 101', isActive: true },
  { id: 2, time: '08:30 - 10:00', subject: 'Bahasa Indonesia', teacher: 'Bu Sari', room: 'Ruang 102', isActive: false },
  { id: 3, time: '10:15 - 11:45', subject: 'Kimia', teacher: 'Bu Dewi', room: 'Lab Kimia', isActive: false },
  { id: 4, time: '13:00 - 14:30', subject: 'Sejarah', teacher: 'Pak Ahmad', room: 'Ruang 105', isActive: false },
  { id: 5, time: '14:30 - 16:00', subject: 'Olahraga', teacher: 'Pak Joko', room: 'Lapangan', isActive: false },
  { id: 6, time: '07:00 - 08:30', subject: 'Fisika', teacher: 'Pak Bambang', room: 'Lab Fisika', isActive: false },
  { id: 7, time: '08:30 - 10:00', subject: 'Geografi', teacher: 'Bu Rina', room: 'Ruang 103', isActive: false },
  { id: 8, time: '10:15 - 11:45', subject: 'Biologi', teacher: 'Bu Susi', room: 'Lab Biologi', isActive: false }
];

export const TASKS_DATA: Task[] = [
  { 
    id: 1, 
    title: 'Essay Bahasa Indonesia', 
    subject: 'Bahasa Indonesia', 
    deadline: '2025-07-01', 
    status: 'pending',
    description: 'Tulis essay tentang "Pentingnya Literasi Digital" minimal 500 kata',
    url: 'https://pdfobject.com/pdf/sample.pdf'
  },
  { 
    id: 2, 
    title: 'Laporan Praktikum Kimia', 
    subject: 'Kimia', 
    deadline: '2025-06-30', 
    status: 'pending',
    description: 'Buat laporan praktikum tentang reaksi asam-basa',
    url: 'https://pdfobject.com/pdf/sample.pdf'
  },
  { 
    id: 3, 
    title: 'Tugas Matematika Bab 5', 
    subject: 'Matematika', 
    deadline: '2025-06-28', 
    status: 'overdue',
    description: 'Kerjakan soal-soal trigonometri halaman 125-130',
    url: 'https://pdfobject.com/pdf/sample.pdf'
  },
  { 
    id: 4, 
    title: 'Presentasi Sejarah', 
    subject: 'Sejarah', 
    deadline: '2025-07-05', 
    status: 'completed',
    description: 'Presentasi tentang kemerdekaan Indonesia',
    url: 'https://pdfobject.com/pdf/sample.pdf'
  },
  { 
    id: 5, 
    title: 'Latihan Fisika Dasar', 
    subject: 'Fisika', 
    deadline: '2025-07-10', 
    status: 'pending',
    description: 'Kerjakan LKS halaman 40-42 tentang Hukum Newton',
    url: 'https://pdfobject.com/pdf/sample.pdf'
  },
  { 
    id: 6, 
    title: 'Analisis Peta Topografi', 
    subject: 'Geografi', 
    deadline: '2025-07-12', 
    status: 'pending',
    description: 'Identifikasi pola aliran sungai pada peta lembar 45',
    url: 'https://pdfobject.com/pdf/sample.pdf'
  },
  { 
    id: 7, 
    title: 'Observasi Sel Tumbuhan', 
    subject: 'Biologi', 
    deadline: '2025-07-15', 
    status: 'pending',
    description: 'Gambar hasil pengamatan mikroskop sel bawang merah',
    url: 'https://pdfobject.com/pdf/sample.pdf'
  },
  { 
    id: 8, 
    title: 'Video Teknik Basket', 
    subject: 'Olahraga', 
    deadline: '2025-07-08', 
    status: 'completed',
    description: 'Upload video melakukan teknik lay-up shoot',
    url: 'https://pdfobject.com/pdf/sample.pdf'
  }
];

export const GRADES_DATA: Grade[] = [
  { id: 1, subject: 'Matematika', midterm: 85, final: 88, assignment: 90, total: 87.7, studentName: 'Ahmad Rizki' },
  { id: 2, subject: 'Bahasa Indonesia', midterm: 82, final: 85, assignment: 88, total: 85.0, studentName: 'Ahmad Rizki' },
  { id: 3, subject: 'Kimia', midterm: 78, final: 82, assignment: 85, total: 81.7, studentName: 'Ahmad Rizki' },
  { id: 4, subject: 'Fisika', midterm: 90, final: 92, assignment: 89, total: 90.3, studentName: 'Ahmad Rizki' },
  { id: 5, subject: 'Sejarah', midterm: 88, final: 86, assignment: 92, total: 88.7, studentName: 'Ahmad Rizki' },
  { id: 6, subject: 'Geografi', midterm: 84, final: 87, assignment: 86, total: 85.7, studentName: 'Ahmad Rizki' },
  { id: 7, subject: 'Biologi', midterm: 80, final: 85, assignment: 88, total: 84.3, studentName: 'Ahmad Rizki' },
  { id: 8, subject: 'Olahraga', midterm: 95, final: 95, assignment: 95, total: 95.0, studentName: 'Ahmad Rizki' }
];

export const MATERIALS_DATA: CourseMaterial[] = [
  { 
    id: 1, 
    title: 'Modul Trigonometri Dasar', 
    subject: 'Matematika', 
    type: 'pdf', 
    size: '2.5 MB', 
    date: '2025-06-20',
    url: 'https://pdfobject.com/pdf/sample.pdf' 
  },
  { 
    id: 2, 
    title: 'Panduan Reaksi Redoks', 
    subject: 'Kimia', 
    type: 'pdf', 
    size: '1.8 MB', 
    date: '2025-06-22',
    url: 'https://pdfobject.com/pdf/sample.pdf'
  },
  { 
    id: 3, 
    title: 'Video Pembelajaran: Perang Diponegoro', 
    subject: 'Sejarah', 
    type: 'video', 
    size: '45 MB', 
    date: '2025-06-25',
    url: '#'
  },
  { 
    id: 4, 
    title: 'Panduan Teknik Dasar Basket', 
    subject: 'Olahraga', 
    type: 'doc', 
    size: '500 KB', 
    date: '2025-01-15',
    url: '#'
  },
  { 
    id: 5, 
    title: 'Ejaan Bahasa Indonesia (EBI)', 
    subject: 'Bahasa Indonesia', 
    type: 'pdf', 
    size: '3.2 MB', 
    date: '2025-06-18',
    url: 'https://pdfobject.com/pdf/sample.pdf'
  },
  { 
    id: 6, 
    title: 'Rangkuman Rumus Fisika Kelas XII', 
    subject: 'Fisika', 
    type: 'pdf', 
    size: '1.5 MB', 
    date: '2025-06-26',
    url: 'https://pdfobject.com/pdf/sample.pdf'
  },
  { 
    id: 7, 
    title: 'Video: Lempeng Tektonik', 
    subject: 'Geografi', 
    type: 'video', 
    size: '120 MB', 
    date: '2025-06-27',
    url: '#'
  },
  { 
    id: 8, 
    title: 'Modul Genetika Dasar', 
    subject: 'Biologi', 
    type: 'pdf', 
    size: '4.1 MB', 
    date: '2025-06-28',
    url: 'https://pdfobject.com/pdf/sample.pdf'
  }
];

export const RANKING_DATA: StudentRank[] = [
  { rank: 1, name: 'Siti Aminah', class: 'XII IPA 1', points: 985, avatar: 'bg-pink-500', trend: 'stable' },
  { rank: 2, name: 'Budi Santoso', class: 'XII IPA 1', points: 972, avatar: 'bg-blue-500', trend: 'up' },
  { rank: 3, name: 'Ahmad Rizki', class: 'XII IPA 1', points: 968, avatar: 'bg-indigo-600', trend: 'down' },
  { rank: 4, name: 'Dewi Lestari', class: 'XII IPA 1', points: 950, avatar: 'bg-purple-500', trend: 'stable' },
  { rank: 5, name: 'Rudi Hartono', class: 'XII IPA 1', points: 945, avatar: 'bg-green-500', trend: 'up' },
];

export const ATTENDANCE_HISTORY: AttendanceRecord[] = [
  { id: 1, date: '2025-06-25', time: '06:55', status: 'present', location: 'Sekolah' },
  { id: 2, date: '2025-06-24', time: '07:05', status: 'late', location: 'Sekolah' },
  { id: 3, date: '2025-06-23', time: '06:50', status: 'present', location: 'Sekolah' },
  { id: 4, date: '2025-06-22', time: '-', status: 'sick', location: '-' },
  { id: 5, date: '2025-06-21', time: '-', status: 'permission', location: '-' },
];

export const STUDENTS_DATA: Student[] = [
  { id: 1, nis: '12345', name: 'Ahmad Rizki', class: 'XII IPA 1', email: 'ahmad@sekolah.sch.id', phone: '081234567890' },
  { id: 2, nis: '12346', name: 'Budi Santoso', class: 'XII IPA 1', email: 'budi@sekolah.sch.id', phone: '081234567891' },
  { id: 3, nis: '12347', name: 'Siti Aminah', class: 'XII IPA 1', email: 'siti@sekolah.sch.id', phone: '081234567892' },
  { id: 4, nis: '12348', name: 'Dewi Lestari', class: 'XII IPA 1', email: 'dewi@sekolah.sch.id', phone: '081234567893' },
  { id: 5, nis: '12349', name: 'Rudi Hartono', class: 'XII IPA 1', email: 'rudi@sekolah.sch.id', phone: '081234567894' },
];

const totalSubjects = GRADES_DATA.length;
const pendingTasks = TASKS_DATA.filter(t => t.status === 'pending' || t.status === 'overdue').length;
const completedTasks = TASKS_DATA.filter(t => t.status === 'completed').length;
const averageGrade = Number((GRADES_DATA.reduce((acc, curr) => acc + curr.total, 0) / (totalSubjects || 1)).toFixed(1));

export const STATS_DATA: Stats = {
  totalSubjects,
  pendingTasks,
  averageGrade,
  completedTasks
};