import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { StatsCards } from './components/StatsCards';
import { ScheduleView } from './components/ScheduleView';
import { TaskView } from './components/TaskView';
import { GradesView } from './components/GradesView';
import { CourseMaterialsView } from './components/CourseMaterialsView';
import { RankingView } from './components/RankingView';
import { AttendanceView } from './components/AttendanceView';
import { TeacherDashboard } from './components/TeacherDashboard';
import { LoginView } from './components/LoginView';
import { STATS_DATA, STUDENTS_DATA, SCHEDULE_DATA, MATERIALS_DATA, TASKS_DATA, GRADES_DATA } from './constants';
import { Calendar, ClipboardList, TrendingUp, BookOpen, Trophy, MapPin } from 'lucide-react';
import { Student, ScheduleItem, CourseMaterial, Task, Grade } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState<'student' | 'teacher'>('student');
  const [activeTab, setActiveTab] = useState<'schedule' | 'tasks' | 'grades' | 'materials' | 'ranking' | 'attendance'>('schedule');

  // Centralized Data State
  const [students, setStudents] = useState<Student[]>(STUDENTS_DATA);
  const [schedule, setSchedule] = useState<ScheduleItem[]>(SCHEDULE_DATA);
  const [materials, setMaterials] = useState<CourseMaterial[]>(MATERIALS_DATA);
  const [tasks, setTasks] = useState<Task[]>(TASKS_DATA);
  const [grades, setGrades] = useState<Grade[]>(GRADES_DATA);

  // Dynamic Stats Calculation
  const stats = useMemo(() => {
    // Calculate unique subjects from all sources to ensure accuracy
    const uniqueSubjects = new Set([
      ...grades.map(g => g.subject),
      ...schedule.map(s => s.subject),
      ...tasks.map(t => t.subject),
      ...materials.map(m => m.subject)
    ]);

    const pendingTasks = tasks.filter(t => t.status === 'pending' || t.status === 'overdue').length;
    const completedTasks = tasks.filter(t => t.status === 'completed').length;
    const averageGrade = grades.length > 0 
      ? Number((grades.reduce((acc, curr) => acc + curr.total, 0) / grades.length).toFixed(1))
      : 0;

    return {
      totalSubjects: uniqueSubjects.size,
      pendingTasks,
      averageGrade,
      completedTasks
    };
  }, [grades, schedule, tasks, materials]);

  const handleLogin = (selectedRole: 'student' | 'teacher') => {
    setRole(selectedRole);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveTab('schedule');
  };

  if (!isAuthenticated) {
    return <LoginView onLogin={handleLogin} />;
  }

  if (role === 'teacher') {
    return (
      <div className="relative">
        <TeacherDashboard 
          onLogout={handleLogout}
          students={students} setStudents={setStudents}
          schedule={schedule} setSchedule={setSchedule}
          materials={materials} setMaterials={setMaterials}
          tasks={tasks} setTasks={setTasks}
          grades={grades} setGrades={setGrades}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#667eea] to-[#764ba2] pb-20 relative">
      <Navbar onLogout={handleLogout} />

      <main className="container mx-auto px-4 pt-24">
        {/* Welcome Section */}
        <div className="text-white mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold mb-2">Selamat Pagi, Ahmad! 👋</h1>
          <p className="opacity-90">Siap untuk belajar hari ini? Berikut ringkasan aktivitasmu.</p>
        </div>

        <StatsCards stats={stats} />

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/20 backdrop-blur-md p-1.5 rounded-2xl flex flex-wrap justify-center gap-2 shadow-lg border border-white/20">
            <button
              onClick={() => setActiveTab('schedule')}
              className={`px-4 md:px-6 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all duration-300 ${
                activeTab === 'schedule' 
                  ? 'bg-white text-indigo-600 shadow-md transform scale-105' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <Calendar className="w-4 h-4" /> <span className="hidden md:inline">Jadwal</span>
            </button>
            <button
              onClick={() => setActiveTab('materials')}
              className={`px-4 md:px-6 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all duration-300 ${
                activeTab === 'materials' 
                  ? 'bg-white text-indigo-600 shadow-md transform scale-105' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <BookOpen className="w-4 h-4" /> <span className="hidden md:inline">Materi</span>
            </button>
            <button
              onClick={() => setActiveTab('tasks')}
              className={`px-4 md:px-6 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all duration-300 ${
                activeTab === 'tasks' 
                  ? 'bg-white text-indigo-600 shadow-md transform scale-105' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <ClipboardList className="w-4 h-4" /> <span className="hidden md:inline">Tugas</span>
            </button>
            <button
              onClick={() => setActiveTab('grades')}
              className={`px-4 md:px-6 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all duration-300 ${
                activeTab === 'grades' 
                  ? 'bg-white text-indigo-600 shadow-md transform scale-105' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <TrendingUp className="w-4 h-4" /> <span className="hidden md:inline">Nilai</span>
            </button>
            <button
              onClick={() => setActiveTab('ranking')}
              className={`px-4 md:px-6 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all duration-300 ${
                activeTab === 'ranking' 
                  ? 'bg-white text-indigo-600 shadow-md transform scale-105' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <Trophy className="w-4 h-4" /> <span className="hidden md:inline">Ranking</span>
            </button>
            <button
              onClick={() => setActiveTab('attendance')}
              className={`px-4 md:px-6 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all duration-300 ${
                activeTab === 'attendance' 
                  ? 'bg-white text-indigo-600 shadow-md transform scale-105' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <MapPin className="w-4 h-4" /> <span className="hidden md:inline">Absen</span>
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="transition-all duration-500 ease-in-out">
          {activeTab === 'schedule' && <ScheduleView data={schedule} />}
          {activeTab === 'tasks' && <TaskView data={tasks} />}
          {activeTab === 'grades' && <GradesView data={grades} />}
          {activeTab === 'materials' && <CourseMaterialsView data={materials} />}
          {activeTab === 'ranking' && <RankingView />}
          {activeTab === 'attendance' && <AttendanceView />}
        </div>
      </main>
    </div>
  );
};

export default App;