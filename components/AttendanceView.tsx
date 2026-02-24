import React, { useState, useEffect } from 'react';
import { ATTENDANCE_HISTORY } from '../constants';
import { MapPin, CheckCircle2, XCircle, Clock, CalendarCheck } from 'lucide-react';

export const AttendanceView: React.FC = () => {
  const [time, setTime] = useState(new Date());
  const [checkedIn, setCheckedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCheckIn = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setCheckedIn(true);
      setIsLoading(false);
    }, 1500);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present': return 'bg-green-100 text-green-700';
      case 'late': return 'bg-amber-100 text-amber-700';
      case 'sick': return 'bg-blue-100 text-blue-700';
      case 'alpha': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
      {/* Check In Card */}
      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/50 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
        <div className="p-8 text-center">
          <h5 className="text-xl font-bold text-gray-800 mb-2">Absensi Harian</h5>
          <p className="text-gray-500 text-sm mb-6">Senin, 26 Juni 2025</p>
          
          <div className="mb-8">
            <div className="text-5xl font-bold text-indigo-600 font-mono tracking-wider">
              {time.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
            </div>
            <div className="text-sm text-indigo-400 font-medium mt-1">Waktu Indonesia Barat</div>
          </div>

          {!checkedIn ? (
            <button 
              onClick={handleCheckIn}
              disabled={isLoading}
              className={`w-full py-4 rounded-xl text-lg font-bold text-white shadow-lg shadow-indigo-500/30 transition-all transform hover:-translate-y-1 active:scale-95 ${
                isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700'
              }`}
            >
              {isLoading ? 'Memproses Lokasi...' : 'ABSEN MASUK SEKARANG'}
            </button>
          ) : (
             <div className="w-full py-4 rounded-xl bg-green-50 border border-green-200 text-green-700 flex flex-col items-center justify-center animate-pulse">
                <CheckCircle2 className="w-8 h-8 mb-2" />
                <span className="font-bold text-lg">Berhasil Absen Masuk</span>
                <span className="text-sm">07:00 WIB • Di Sekolah</span>
             </div>
          )}

          <div className="mt-6 flex justify-center items-center gap-2 text-xs text-gray-500">
            <MapPin className="w-4 h-4" />
            <span>Lokasi Anda: SMAN 1 Jakarta (Akurat 5m)</span>
          </div>
        </div>
      </div>

      {/* History Card */}
      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/50 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h5 className="text-lg font-bold flex items-center gap-2 text-gray-800">
            <CalendarCheck className="w-5 h-5 text-indigo-600" />
            Riwayat Kehadiran
          </h5>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {ATTENDANCE_HISTORY.map((record) => (
              <div key={record.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-sm transition-all">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    record.status === 'present' ? 'bg-green-100 text-green-600' :
                    record.status === 'late' ? 'bg-amber-100 text-amber-600' :
                    record.status === 'sick' ? 'bg-blue-100 text-blue-600' : 'bg-red-100 text-red-600'
                  }`}>
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-800 text-sm">
                      {new Date(record.date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {record.location}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                   <div className="font-bold text-gray-800">{record.time}</div>
                   <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${getStatusColor(record.status)}`}>
                     {record.status === 'present' ? 'Hadir' : record.status === 'late' ? 'Telat' : record.status === 'sick' ? 'Sakit' : 'Ijin'}
                   </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};