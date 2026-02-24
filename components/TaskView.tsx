import React, { useState, useRef } from 'react';
import { Task } from '../types';
import { 
  ClipboardList, UploadCloud, FileText, CheckCircle, 
  AlertTriangle, Clock, Download, X, Loader2 
} from 'lucide-react';

interface TaskViewProps {
  data: Task[];
}

export const TaskView: React.FC<TaskViewProps> = ({ data }) => {
  const [selectedTaskForUpload, setSelectedTaskForUpload] = useState<number | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedTask = data.find(t => t.id === selectedTaskForUpload);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.add('bg-indigo-50', 'border-indigo-400');
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.remove('bg-indigo-50', 'border-indigo-400');
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.remove('bg-indigo-50', 'border-indigo-400');
    if (e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === 'application/pdf') {
        setFile(droppedFile);
      } else {
        alert('Hanya file PDF yang diperbolehkan.');
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type === 'application/pdf') {
        setFile(selectedFile);
      } else {
        alert('Hanya file PDF yang diperbolehkan.');
        e.target.value = ''; // Reset input
      }
    }
  };

  const simulateUpload = () => {
    if (!file) return;
    setIsUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            alert(`Berhasil mengupload ${file.name} untuk tugas yang dipilih!`);
            setIsUploading(false);
            setFile(null);
            setUploadProgress(0);
            setSelectedTaskForUpload(null);
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const downloadTask = (taskUrl?: string, taskTitle?: string) => {
    if (!taskUrl) {
      alert("Link soal tidak tersedia.");
      return;
    }
    const link = document.createElement('a');
    link.href = taskUrl;
    link.target = '_blank';
    link.download = `Soal - ${taskTitle || 'Tugas'}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700 border-green-200';
      case 'overdue': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-amber-100 text-amber-700 border-amber-200';
    }
  };

  const getStatusIcon = (status: Task['status']) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'overdue': return <AlertTriangle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
      {/* Task List */}
      <div className="lg:col-span-2">
        <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/50 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h5 className="text-lg font-bold flex items-center gap-2 text-gray-800">
              <ClipboardList className="w-5 h-5 text-indigo-600" />
              Daftar Tugas
            </h5>
          </div>
          <div className="p-6 space-y-4">
            {data.map((task) => (
              <div 
                key={task.id}
                className={`p-5 rounded-xl border-l-4 bg-white border transition-all hover:shadow-md ${
                  task.status === 'completed' ? 'border-l-green-500' : 
                  task.status === 'overdue' ? 'border-l-red-500' : 'border-l-amber-500'
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h6 className="font-bold text-gray-900 text-lg">{task.title}</h6>
                    <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded mt-1 inline-block">
                      {task.subject}
                    </span>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 border ${getStatusColor(task.status)}`}>
                    {getStatusIcon(task.status)}
                    <span className="capitalize">{task.status}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {task.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="text-xs text-gray-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Deadline: {new Date(task.deadline).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => downloadTask(task.url, task.title)}
                      className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center gap-2 transition-colors"
                    >
                      <Download className="w-4 h-4" /> Soal
                    </button>
                    {task.status !== 'completed' && (
                      <button 
                        onClick={() => setSelectedTaskForUpload(task.id)}
                        className={`px-4 py-2 text-sm font-medium text-white rounded-lg flex items-center gap-2 transition-all ${
                          selectedTaskForUpload === task.id 
                            ? 'bg-indigo-700 ring-2 ring-offset-2 ring-indigo-500' 
                            : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-0.5 shadow-sm'
                        }`}
                      >
                        <UploadCloud className="w-4 h-4" /> Upload
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upload Area */}
      <div className="lg:col-span-1">
        <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/50 sticky top-24">
          <div className="p-6">
            
            {selectedTask ? (
               <div className="mb-6 animate-fade-in">
                 <h6 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Upload Tugas</h6>
                 <div className="text-gray-800 font-bold text-lg leading-tight">{selectedTask.title}</div>
                 <div className="text-indigo-600 text-sm font-medium mt-1">{selectedTask.subject}</div>
               </div>
            ) : (
                <div className="mb-6">
                    <h6 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Upload Tugas</h6>
                    <p className="text-sm text-gray-500">Pilih tombol "Upload" pada daftar tugas di samping untuk memulai.</p>
                </div>
            )}

            <div 
              className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
                selectedTaskForUpload ? 'cursor-pointer hover:bg-indigo-50 hover:border-indigo-400' : 'opacity-50 cursor-not-allowed bg-gray-50'
              } ${!file ? 'border-gray-300' : 'border-emerald-400 bg-emerald-50'}`}
              onDragOver={selectedTaskForUpload ? handleDragOver : undefined}
              onDragLeave={selectedTaskForUpload ? handleDragLeave : undefined}
              onDrop={selectedTaskForUpload ? handleDrop : undefined}
              onClick={() => selectedTaskForUpload && fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="application/pdf"
                onChange={handleFileChange}
                disabled={!selectedTaskForUpload || isUploading}
              />
              
              {!file ? (
                <>
                  <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <UploadCloud className="w-8 h-8" />
                  </div>
                  <p className="text-gray-900 font-medium text-sm">Drag & drop file di sini</p>
                  <p className="text-gray-500 text-xs mt-1">atau klik untuk browse (PDF)</p>
                </>
              ) : (
                <div className="relative">
                   <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText className="w-8 h-8" />
                  </div>
                  <p className="text-gray-900 font-medium text-sm truncate px-4">{file.name}</p>
                  <p className="text-gray-500 text-xs mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  {!isUploading && (
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setFile(null);
                      }}
                      className="absolute -top-2 -right-2 bg-red-100 text-red-600 rounded-full p-1 hover:bg-red-200"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              )}
            </div>

            {isUploading && (
              <div className="mt-4">
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>Uploading...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-200"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
              </div>
            )}

            <button 
              className={`w-full mt-6 py-3 px-4 rounded-xl text-sm font-semibold text-white shadow-lg transition-all ${
                file && !isUploading 
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-indigo-500/30 hover:-translate-y-1' 
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
              onClick={simulateUpload}
              disabled={!file || isUploading}
            >
              {isUploading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Uploading...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <UploadCloud className="w-4 h-4" /> Submit Tugas
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};