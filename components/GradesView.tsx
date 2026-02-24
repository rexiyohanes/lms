import React from 'react';
import { Grade } from '../types';
import { Award, TrendingUp } from 'lucide-react';

interface GradesViewProps {
  data: Grade[];
}

export const GradesView: React.FC<GradesViewProps> = ({ data }) => {
  return (
    <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/50 overflow-hidden animate-fade-in">
      <div className="p-6 bg-gradient-to-r from-emerald-600 to-teal-600 text-white flex justify-between items-center">
        <h5 className="text-lg font-bold flex items-center gap-2">
          <Award className="w-5 h-5" />
          Transkrip Nilai Semester Ini
        </h5>
        <div className="bg-white/20 px-4 py-1.5 rounded-lg text-sm font-medium backdrop-blur-sm">
          Semester Genap 2024/2025
        </div>
      </div>
      
      <div className="p-0 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-xs uppercase text-gray-500 font-semibold tracking-wider">
              <th className="px-6 py-4">Mata Pelajaran</th>
              <th className="px-6 py-4 text-center">UTS</th>
              <th className="px-6 py-4 text-center">UAS</th>
              <th className="px-6 py-4 text-center">Tugas</th>
              <th className="px-6 py-4 text-center">Nilai Akhir</th>
              <th className="px-6 py-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.map((grade) => (
              <tr key={grade.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <span className="font-semibold text-gray-800">{grade.subject}</span>
                </td>
                <td className="px-6 py-4 text-center text-gray-600">{grade.midterm}</td>
                <td className="px-6 py-4 text-center text-gray-600">{grade.final}</td>
                <td className="px-6 py-4 text-center text-gray-600">{grade.assignment}</td>
                <td className="px-6 py-4 text-center">
                  <div className="inline-flex items-center gap-2 font-bold text-indigo-600">
                    {grade.total}
                    <TrendingUp className="w-3 h-3 text-emerald-500" />
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-md ${
                    grade.total >= 85 ? 'bg-emerald-100 text-emerald-700' :
                    grade.total >= 75 ? 'bg-blue-100 text-blue-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>
                    {grade.total >= 85 ? 'Sangat Baik' : grade.total >= 75 ? 'Baik' : 'Cukup'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};