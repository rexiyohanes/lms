import React from 'react';
import { ScheduleItem } from '../types';
import { Clock, MapPin, User, CalendarDays } from 'lucide-react';

interface ScheduleViewProps {
  data: ScheduleItem[];
}

export const ScheduleView: React.FC<ScheduleViewProps> = ({ data }) => {
  return (
    <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/50 overflow-hidden animate-fade-in">
      <div className="p-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <h5 className="text-lg font-bold flex items-center gap-2">
          <CalendarDays className="w-5 h-5" />
          Jadwal Pelajaran Hari Ini
        </h5>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {data.map((item) => (
            <div 
              key={item.id}
              className={`group relative p-4 rounded-xl border transition-all duration-300 hover:shadow-md ${
                item.isActive 
                  ? 'bg-indigo-50 border-indigo-200 shadow-sm' 
                  : 'bg-white border-gray-100 hover:border-indigo-100'
              }`}
            >
              {item.isActive && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 rounded-l-xl"></div>
              )}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-[150px]">
                  <div className={`p-2 rounded-lg ${item.isActive ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-500'}`}>
                    <Clock className="w-5 h-5" />
                  </div>
                  <span className={`font-bold ${item.isActive ? 'text-indigo-700' : 'text-gray-700'}`}>
                    {item.time}
                  </span>
                </div>
                
                <div className="flex-1">
                  <h6 className="text-lg font-bold text-gray-800 mb-1">{item.subject}</h6>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <User className="w-4 h-4" />
                    {item.teacher}
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg text-sm">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    {item.room}
                  </div>
                  {item.isActive && (
                    <span className="hidden md:inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                      <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                      Sedang Berlangsung
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};