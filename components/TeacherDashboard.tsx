import React, { useState } from 'react';
import { Users, Calendar, BookOpen, ClipboardList, TrendingUp, Plus, Edit2, Trash2, X, Save, GraduationCap, UploadCloud, FileText, LogOut, ChevronDown } from 'lucide-react';
import { Student, ScheduleItem, CourseMaterial, Task, Grade } from '../types';

interface TeacherDashboardProps {
  onLogout: () => void;
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  schedule: ScheduleItem[];
  setSchedule: React.Dispatch<React.SetStateAction<ScheduleItem[]>>;
  materials: CourseMaterial[];
  setMaterials: React.Dispatch<React.SetStateAction<CourseMaterial[]>>;
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  grades: Grade[];
  setGrades: React.Dispatch<React.SetStateAction<Grade[]>>;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ 
  onLogout,
  students, setStudents,
  schedule, setSchedule,
  materials, setMaterials,
  tasks, setTasks,
  grades, setGrades
}) => {
  const [activeTab, setActiveTab] = useState<'students' | 'schedule' | 'materials' | 'tasks' | 'grades'>('students');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState<any>({});
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  // Helper to open modal for Add
  const openAddModal = () => {
    setEditingId(null);
    setFormData({});
    setUploadedFile(null);
    setIsModalOpen(true);
  };

  // Helper to open modal for Edit
  const openEditModal = (item: any) => {
    setEditingId(item.id);
    setFormData({ ...item });
    setUploadedFile(null);
    setIsModalOpen(true);
  };

  // Handle File Upload Change
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile(file);
      
      const objectUrl = URL.createObjectURL(file);
      const sizeInMB = (file.size / (1024 * 1024)).toFixed(1);
      const sizeString = `${sizeInMB} MB`;

      setFormData({
        ...formData,
        url: objectUrl,
        size: sizeString,
        ...(activeTab === 'materials' && {
            type: file.type.includes('pdf') ? 'pdf' : file.type.includes('video') ? 'video' : 'doc'
        })
      });
    }
  };

  // Helper to delete item
  const handleDelete = (id: number, type: string) => {
    if (confirm('Apakah anda yakin ingin menghapus data ini?')) {
      switch (type) {
        case 'student': setStudents(students.filter(s => s.id !== id)); break;
        case 'schedule': setSchedule(schedule.filter(s => s.id !== id)); break;
        case 'material': setMaterials(materials.filter(m => m.id !== id)); break;
        case 'task': setTasks(tasks.filter(t => t.id !== id)); break;
        case 'grade': setGrades(grades.filter(g => g.id !== id)); break;
      }
    }
  };

  // Handle Form Submit
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const id = editingId || Date.now();
    const newItem = { ...formData, id };

    switch (activeTab) {
      case 'students':
        if (editingId) setStudents(students.map(s => s.id === id ? newItem : s));
        else setStudents([...students, newItem]);
        break;
      case 'schedule':
        if (editingId) setSchedule(schedule.map(s => s.id === id ? newItem : s));
        else setSchedule([...schedule, newItem]);
        break;
      case 'materials':
        if (editingId) setMaterials(materials.map(m => m.id === id ? newItem : m));
        else setMaterials([...materials, newItem]);
        break;
      case 'tasks':
        if (editingId) setTasks(tasks.map(t => t.id === id ? newItem : t));
        else setTasks([...tasks, newItem]);
        break;
      case 'grades':
        // Recalculate total if needed
        newItem.total = (Number(newItem.midterm) + Number(newItem.final) + Number(newItem.assignment)) / 3;
        newItem.total = Number(newItem.total.toFixed(1));
        
        if (editingId) setGrades(grades.map(g => g.id === id ? newItem : g));
        else setGrades([...grades, newItem]);
        break;
    }
    setIsModalOpen(false);
  };

  const renderTableHead = (columns: string[]) => (
    <thead className="bg-gray-50/50 text-gray-500 uppercase text-xs font-semibold">
      <tr>
        {columns.map((col, idx) => <th key={idx} className="px-6 py-4 text-left">{col}</th>)}
        <th className="px-6 py-4 text-right">Aksi</th>
      </tr>
    </thead>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#667eea] to-[#764ba2] pb-20 relative font-sans">
      {/* Teacher Navbar (Glassmorphism) */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 h-16">
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-600">
            <GraduationCap className="w-8 h-8" />
            <span className="font-bold text-xl tracking-tight">Portal Guru</span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-3 pl-6 border-l border-gray-200">
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-800">Pak Budi</p>
                <p className="text-xs text-gray-500">Admin / Guru</p>
              </div>
              
              <div className="relative group cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg">
                    <Users className="w-5 h-5" />
                </div>
                 {/* Dropdown */}
                 <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right">
                    <div className="p-2">
                    <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 rounded-lg transition-colors flex items-center gap-2">
                        <Users className="w-4 h-4" /> Profile
                    </button>
                    <div className="h-px bg-gray-100 my-1"></div>
                    <button 
                        onClick={onLogout}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-2"
                    >
                        <LogOut className="w-4 h-4" /> Logout
                    </button>
                    </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 pt-24">
        {/* Welcome Section */}
        <div className="text-white mb-8 animate-fade-in flex flex-col md:flex-row justify-between items-end gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Selamat Datang, Pak Budi! 👋</h1>
            <p className="opacity-90">Kelola data siswa, materi, dan penilaian dalam satu tempat.</p>
          </div>
        </div>

        {/* Navigation Tabs (Pill Style) */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/20 backdrop-blur-md p-1.5 rounded-2xl flex flex-wrap justify-center gap-2 shadow-lg border border-white/20">
            {[
              { id: 'students', label: 'Murid', icon: Users },
              { id: 'schedule', label: 'Jadwal', icon: Calendar },
              { id: 'materials', label: 'Materi', icon: BookOpen },
              { id: 'tasks', label: 'Tugas', icon: ClipboardList },
              { id: 'grades', label: 'Nilai', icon: TrendingUp },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 md:px-6 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all duration-300 ${
                  activeTab === tab.id 
                    ? 'bg-white text-indigo-600 shadow-md transform scale-105' 
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <tab.icon className="w-4 h-4" /> <span className="hidden md:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area (Glass Card) */}
        <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/50 overflow-hidden animate-fade-in">
          <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
                <h2 className="text-xl font-bold text-gray-800 capitalize flex items-center gap-2">
                    {activeTab === 'students' && <Users className="w-6 h-6 text-indigo-600" />}
                    {activeTab === 'schedule' && <Calendar className="w-6 h-6 text-indigo-600" />}
                    {activeTab === 'materials' && <BookOpen className="w-6 h-6 text-indigo-600" />}
                    {activeTab === 'tasks' && <ClipboardList className="w-6 h-6 text-indigo-600" />}
                    {activeTab === 'grades' && <TrendingUp className="w-6 h-6 text-indigo-600" />}
                    Manajemen {activeTab}
                </h2>
                <p className="text-gray-500 text-sm mt-1">Kelola data {activeTab} dengan mudah dan cepat.</p>
            </div>
            
            <button 
                onClick={openAddModal} 
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-indigo-500/30 flex items-center gap-2 transition-all transform hover:-translate-y-1"
            >
              <Plus className="w-5 h-5" /> Tambah Data
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              {activeTab === 'students' && (
                <>
                  {renderTableHead(['NIS', 'Nama', 'Kelas', 'Email', 'Telepon'])}
                  <tbody className="divide-y divide-gray-100">
                    {students.map(item => (
                      <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-gray-600 font-mono text-sm">{item.nis}</td>
                        <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">
                                    {item.name.charAt(0)}
                                </div>
                                <span className="font-medium text-gray-900">{item.name}</span>
                            </div>
                        </td>
                        <td className="px-6 py-4"><span className="px-2 py-1 bg-gray-100 rounded text-xs font-semibold text-gray-600">{item.class}</span></td>
                        <td className="px-6 py-4 text-gray-500 text-sm">{item.email}</td>
                        <td className="px-6 py-4 text-gray-500 text-sm">{item.phone}</td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => openEditModal(item)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"><Edit2 className="w-4 h-4" /></button>
                            <button onClick={() => handleDelete(item.id, 'student')} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </>
              )}

              {activeTab === 'schedule' && (
                <>
                  {renderTableHead(['Waktu', 'Mata Pelajaran', 'Guru', 'Ruangan'])}
                  <tbody className="divide-y divide-gray-100">
                    {schedule.map(item => (
                      <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                            <span className="flex items-center gap-2 text-sm font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg w-fit">
                                <Calendar className="w-3 h-3" /> {item.time}
                            </span>
                        </td>
                        <td className="px-6 py-4 font-bold text-gray-800">{item.subject}</td>
                        <td className="px-6 py-4 text-gray-600">{item.teacher}</td>
                        <td className="px-6 py-4 text-gray-500 text-sm">{item.room}</td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => openEditModal(item)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"><Edit2 className="w-4 h-4" /></button>
                            <button onClick={() => handleDelete(item.id, 'schedule')} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </>
              )}

              {activeTab === 'materials' && (
                <>
                  {renderTableHead(['Judul', 'Mapel', 'Tipe'])}
                  <tbody className="divide-y divide-gray-100">
                    {materials.map(item => (
                      <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-900">{item.title}</td>
                        <td className="px-6 py-4 text-gray-600">{item.subject}</td>
                        <td className="px-6 py-4">
                            <span className={`uppercase text-xs font-bold px-2 py-1 rounded ${
                                item.type === 'pdf' ? 'bg-orange-100 text-orange-700' : 
                                item.type === 'video' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                            }`}>
                                {item.type}
                            </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => openEditModal(item)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"><Edit2 className="w-4 h-4" /></button>
                            <button onClick={() => handleDelete(item.id, 'material')} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </>
              )}

              {activeTab === 'tasks' && (
                <>
                  {renderTableHead(['Judul', 'Mapel', 'Deadline', 'Status'])}
                  <tbody className="divide-y divide-gray-100">
                    {tasks.map(item => (
                      <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-900">{item.title}</td>
                        <td className="px-6 py-4 text-gray-600">{item.subject}</td>
                        <td className="px-6 py-4 text-sm text-gray-500">{item.deadline}</td>
                        <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded-md text-xs font-bold ${item.status === 'completed' ? 'bg-green-100 text-green-700' : item.status === 'overdue' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                                {item.status}
                            </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => openEditModal(item)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"><Edit2 className="w-4 h-4" /></button>
                            <button onClick={() => handleDelete(item.id, 'task')} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </>
              )}

              {activeTab === 'grades' && (
                <>
                  {renderTableHead(['Siswa', 'Mapel', 'UTS', 'UAS', 'Tugas', 'Total'])}
                  <tbody className="divide-y divide-gray-100">
                    {grades.map(item => (
                      <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-900">{item.studentName || 'Siswa'}</td>
                        <td className="px-6 py-4 text-gray-600">{item.subject}</td>
                        <td className="px-6 py-4 text-center">{item.midterm}</td>
                        <td className="px-6 py-4 text-center">{item.final}</td>
                        <td className="px-6 py-4 text-center">{item.assignment}</td>
                        <td className="px-6 py-4 text-center">
                            <span className="font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">{item.total}</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => openEditModal(item)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"><Edit2 className="w-4 h-4" /></button>
                            <button onClick={() => handleDelete(item.id, 'grade')} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </>
              )}
            </table>
          </div>
        </div>
      </div>

      {/* Generic Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in transform scale-100 transition-all max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 sticky top-0 backdrop-blur-sm z-10">
              <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                {editingId ? <Edit2 className="w-5 h-5 text-indigo-600" /> : <Plus className="w-5 h-5 text-indigo-600" />}
                {editingId ? 'Edit' : 'Tambah'} Data {activeTab}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 rounded-full hover:bg-gray-200 text-gray-400 hover:text-gray-600 transition-colors"><X className="w-5 h-5" /></button>
            </div>
            
            {/* Form */}
            <form onSubmit={handleSave} className="p-6 space-y-4">
              {/* Form Content reused from previous code ... */}
              {activeTab === 'students' && (
                <>
                   <div className="space-y-1">
                     <label className="text-xs font-semibold text-gray-500 uppercase">NIS</label>
                     <input className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="Nomor Induk Siswa" value={formData.nis || ''} onChange={e => setFormData({...formData, nis: e.target.value})} required />
                   </div>
                   <div className="space-y-1">
                     <label className="text-xs font-semibold text-gray-500 uppercase">Nama Lengkap</label>
                     <input className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="Nama Lengkap Siswa" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} required />
                   </div>
                   <div className="space-y-1">
                     <label className="text-xs font-semibold text-gray-500 uppercase">Kelas</label>
                     <input className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="Contoh: XII IPA 1" value={formData.class || ''} onChange={e => setFormData({...formData, class: e.target.value})} required />
                   </div>
                   <div className="space-y-1">
                     <label className="text-xs font-semibold text-gray-500 uppercase">Email</label>
                     <input className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="email@sekolah.sch.id" type="email" value={formData.email || ''} onChange={e => setFormData({...formData, email: e.target.value})} required />
                   </div>
                   <div className="space-y-1">
                     <label className="text-xs font-semibold text-gray-500 uppercase">No. Telepon</label>
                     <input className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="08..." value={formData.phone || ''} onChange={e => setFormData({...formData, phone: e.target.value})} />
                   </div>
                </>
              )}

              {activeTab === 'schedule' && (
                <>
                   <div className="space-y-1">
                     <label className="text-xs font-semibold text-gray-500 uppercase">Waktu</label>
                     <input className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="Contoh: 07:00 - 08:30" value={formData.time || ''} onChange={e => setFormData({...formData, time: e.target.value})} required />
                   </div>
                   <div className="space-y-1">
                     <label className="text-xs font-semibold text-gray-500 uppercase">Mata Pelajaran</label>
                     <input className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="Nama Mata Pelajaran" value={formData.subject || ''} onChange={e => setFormData({...formData, subject: e.target.value})} required />
                   </div>
                   <div className="space-y-1">
                     <label className="text-xs font-semibold text-gray-500 uppercase">Guru</label>
                     <input className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="Nama Guru Pengajar" value={formData.teacher || ''} onChange={e => setFormData({...formData, teacher: e.target.value})} required />
                   </div>
                   <div className="space-y-1">
                     <label className="text-xs font-semibold text-gray-500 uppercase">Ruangan</label>
                     <input className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="Contoh: Lab Kimia" value={formData.room || ''} onChange={e => setFormData({...formData, room: e.target.value})} required />
                   </div>
                </>
              )}

              {activeTab === 'materials' && (
                <>
                   <div className="space-y-1">
                     <label className="text-xs font-semibold text-gray-500 uppercase">Judul Materi</label>
                     <input className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="Judul Materi" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} required />
                   </div>
                   <div className="space-y-1">
                     <label className="text-xs font-semibold text-gray-500 uppercase">Mata Pelajaran</label>
                     <input className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="Mata Pelajaran" value={formData.subject || ''} onChange={e => setFormData({...formData, subject: e.target.value})} required />
                   </div>
                   <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase">Tipe</label>
                        <select className="w-full p-3 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" value={formData.type || 'pdf'} onChange={e => setFormData({...formData, type: e.target.value})}>
                            <option value="pdf">PDF</option>
                            <option value="video">Video</option>
                            <option value="doc">Document</option>
                        </select>
                   </div>
                   <div className="space-y-1">
                     <label className="text-xs font-semibold text-gray-500 uppercase">Upload File</label>
                     <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center hover:bg-gray-50 hover:border-indigo-300 transition-all relative cursor-pointer group">
                        <input type="file" className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10" onChange={handleFileChange} accept=".pdf,.doc,.docx,.mp4" />
                        <div className="flex flex-col items-center gap-2">
                           <div className={`p-3 rounded-full ${uploadedFile ? 'bg-emerald-100 text-emerald-600' : 'bg-indigo-50 text-indigo-500'} group-hover:scale-110 transition-transform`}>
                               {uploadedFile ? <FileText className="w-6 h-6" /> : <UploadCloud className="w-6 h-6" />}
                           </div>
                           <div className="text-sm">
                               {uploadedFile ? (
                                   <span className="font-semibold text-emerald-600">{uploadedFile.name}</span>
                               ) : (
                                   <span className="text-gray-500">Klik atau drag file ke sini</span>
                               )}
                           </div>
                        </div>
                     </div>
                     <input className="w-full mt-2 p-3 border border-gray-200 rounded-xl text-xs text-gray-500 bg-gray-50" placeholder="URL File (terisi otomatis saat upload)" value={formData.url || ''} readOnly />
                   </div>
                </>
              )}
              
              {activeTab === 'tasks' && (
                <>
                   <div className="space-y-1">
                     <label className="text-xs font-semibold text-gray-500 uppercase">Judul Tugas</label>
                     <input className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="Judul Tugas" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} required />
                   </div>
                   <div className="space-y-1">
                     <label className="text-xs font-semibold text-gray-500 uppercase">Mata Pelajaran</label>
                     <input className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="Mata Pelajaran" value={formData.subject || ''} onChange={e => setFormData({...formData, subject: e.target.value})} required />
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase">Deadline</label>
                        <input className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" type="date" value={formData.deadline || ''} onChange={e => setFormData({...formData, deadline: e.target.value})} required />
                     </div>
                     <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase">Status</label>
                        <select className="w-full p-3 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" value={formData.status || 'pending'} onChange={e => setFormData({...formData, status: e.target.value})}>
                            <option value="pending">Pending</option>
                            <option value="completed">Completed</option>
                            <option value="overdue">Overdue</option>
                        </select>
                     </div>
                   </div>
                   <div className="space-y-1">
                     <label className="text-xs font-semibold text-gray-500 uppercase">Upload File Soal (PDF)</label>
                     <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center hover:bg-gray-50 hover:border-indigo-300 transition-all relative cursor-pointer group">
                        <input type="file" className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10" onChange={handleFileChange} accept=".pdf" />
                        <div className="flex flex-col items-center gap-2">
                           <div className={`p-3 rounded-full ${uploadedFile ? 'bg-emerald-100 text-emerald-600' : 'bg-indigo-50 text-indigo-500'} group-hover:scale-110 transition-transform`}>
                               {uploadedFile ? <FileText className="w-6 h-6" /> : <UploadCloud className="w-6 h-6" />}
                           </div>
                           <div className="text-sm">
                               {uploadedFile ? (
                                   <span className="font-semibold text-emerald-600">{uploadedFile.name}</span>
                               ) : (
                                   <span className="text-gray-500">Klik untuk upload Soal</span>
                               )}
                           </div>
                        </div>
                     </div>
                     <input className="w-full mt-2 p-3 border border-gray-200 rounded-xl text-xs text-gray-500 bg-gray-50" placeholder="URL File Soal" value={formData.url || ''} readOnly />
                   </div>
                   <div className="space-y-1">
                     <label className="text-xs font-semibold text-gray-500 uppercase">Deskripsi</label>
                     <textarea className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="Deskripsi detail tugas..." rows={3} value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} />
                   </div>
                </>
              )}

              {activeTab === 'grades' && (
                <>
                   <div className="space-y-1">
                     <label className="text-xs font-semibold text-gray-500 uppercase">Nama Siswa</label>
                     <input className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="Nama Lengkap Siswa" value={formData.studentName || ''} onChange={e => setFormData({...formData, studentName: e.target.value})} required />
                   </div>
                   <div className="space-y-1">
                     <label className="text-xs font-semibold text-gray-500 uppercase">Mata Pelajaran</label>
                     <input className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="Mata Pelajaran" value={formData.subject || ''} onChange={e => setFormData({...formData, subject: e.target.value})} required />
                   </div>
                   <div className="grid grid-cols-3 gap-3">
                     <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase">UTS</label>
                        <input className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" type="number" value={formData.midterm || ''} onChange={e => setFormData({...formData, midterm: parseFloat(e.target.value)})} required />
                     </div>
                     <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase">UAS</label>
                        <input className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" type="number" value={formData.final || ''} onChange={e => setFormData({...formData, final: parseFloat(e.target.value)})} required />
                     </div>
                     <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase">Tugas</label>
                        <input className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" type="number" value={formData.assignment || ''} onChange={e => setFormData({...formData, assignment: parseFloat(e.target.value)})} required />
                     </div>
                   </div>
                </>
              )}

              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl font-medium transition-colors">Batal</button>
                <button type="submit" className="flex-1 py-3 text-white bg-slate-800 hover:bg-slate-900 rounded-xl font-medium flex justify-center items-center gap-2 shadow-lg transition-all hover:scale-[1.02]">
                  <Save className="w-4 h-4" /> Simpan Data
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};