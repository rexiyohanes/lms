import React from 'react';
import { Stats } from '../types';
import { BookOpen, AlertCircle, Award, CheckCircle2 } from 'lucide-react';

interface StatsCardsProps {
  stats: Stats;
}

export const StatsCards: React.FC<StatsCardsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <StatItem 
        icon={<BookOpen className="w-6 h-6 text-white" />}
        value={stats.totalSubjects}
        label="Total Mapel"
        color="bg-blue-500"
      />
      <StatItem 
        icon={<AlertCircle className="w-6 h-6 text-white" />}
        value={stats.pendingTasks}
        label="Tugas Pending"
        color="bg-amber-500"
      />
      <StatItem 
        icon={<Award className="w-6 h-6 text-white" />}
        value={stats.averageGrade}
        label="Rata-rata Nilai"
        color="bg-emerald-500"
      />
      <StatItem 
        icon={<CheckCircle2 className="w-6 h-6 text-white" />}
        value={stats.completedTasks}
        label="Tugas Selesai"
        color="bg-purple-500"
      />
    </div>
  );
};

const StatItem: React.FC<{ icon: React.ReactNode; value: number | string; label: string; color: string }> = ({ icon, value, label, color }) => (
  <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20 hover:transform hover:-translate-y-1 transition-all duration-300">
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl ${color} shadow-lg shadow-indigo-500/20 flex items-center justify-center`}>
        {icon}
      </div>
      <div>
        <div className="text-2xl font-bold text-gray-800">{value}</div>
        <div className="text-sm text-gray-500 font-medium">{label}</div>
      </div>
    </div>
  </div>
);