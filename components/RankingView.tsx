import React from 'react';
import { RANKING_DATA } from '../constants';
import { Trophy, Medal, User, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export const RankingView: React.FC = () => {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 2: return <Medal className="w-6 h-6 text-gray-400" />;
      case 3: return <Medal className="w-6 h-6 text-amber-600" />;
      default: return <span className="font-bold text-gray-500 w-6 text-center">{rank}</span>;
    }
  };

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-red-500" />;
      default: return <Minus className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div className="animate-fade-in space-y-6">
       <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/50">
        <h5 className="text-lg font-bold flex items-center gap-2 text-gray-800 mb-2">
          <Trophy className="w-5 h-5 text-indigo-600" />
          Peringkat Kelas
        </h5>
        <p className="text-gray-500 text-sm">Peringkat berdasarkan total nilai akademik dan keaktifan.</p>
      </div>

      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/50 overflow-hidden">
        <div className="p-0 overflow-x-auto">
          <table className="w-full text-left border-collapse">
             <thead>
              <tr className="bg-indigo-50/50 border-b border-gray-100 text-xs uppercase text-gray-500 font-semibold tracking-wider">
                <th className="px-6 py-4 text-center w-20">Rank</th>
                <th className="px-6 py-4">Siswa</th>
                <th className="px-6 py-4 text-center">Poin</th>
                <th className="px-6 py-4 text-center">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {RANKING_DATA.map((student) => (
                <tr 
                  key={student.rank} 
                  className={`transition-colors ${
                    student.name === 'Ahmad Rizki' 
                      ? 'bg-indigo-50 hover:bg-indigo-100' 
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <td className="px-6 py-4">
                    <div className="flex justify-center items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        student.rank <= 3 ? 'bg-white shadow-sm border border-gray-100' : ''
                      }`}>
                        {getRankIcon(student.rank)}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full ${student.avatar} flex items-center justify-center text-white shadow-md`}>
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-800 flex items-center gap-2">
                          {student.name}
                          {student.name === 'Ahmad Rizki' && (
                            <span className="text-[10px] bg-indigo-200 text-indigo-800 px-2 py-0.5 rounded-full">You</span>
                          )}
                        </div>
                        <div className="text-xs text-gray-500">{student.class}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="font-bold text-indigo-600 text-lg">{student.points}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center">
                      {getTrendIcon(student.trend)}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};