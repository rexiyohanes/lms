import React, { useState } from 'react';
import { CourseMaterial } from '../types';
import { BookOpen, FileText, Video, Download, Eye, File, X } from 'lucide-react';

interface CourseMaterialsViewProps {
  data: CourseMaterial[];
}

export const CourseMaterialsView: React.FC<CourseMaterialsViewProps> = ({ data }) => {
  const [selectedMaterial, setSelectedMaterial] = useState<CourseMaterial | null>(null);

  const getIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="w-6 h-6 text-red-500" />;
      case 'pdf': return <FileText className="w-6 h-6 text-orange-500" />;
      case 'doc': return <File className="w-6 h-6 text-blue-500" />;
      default: return <FileText className="w-6 h-6 text-gray-500" />;
    }
  };

  const handleDownload = (material: CourseMaterial) => {
    const link = document.createElement('a');
    link.href = material.url;
    link.target = '_blank';
    link.download = material.title; 
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePreview = (material: CourseMaterial) => {
    if (material.type === 'pdf') {
      setSelectedMaterial(material);
    } else {
      alert('Preview saat ini hanya tersedia untuk file PDF.');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in relative">
      <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/50">
        <h5 className="text-lg font-bold flex items-center gap-2 text-gray-800 mb-2">
          <BookOpen className="w-5 h-5 text-indigo-600" />
          Materi Pembelajaran
        </h5>
        <p className="text-gray-500 text-sm">Akses dan download materi pelajaran, modul, dan video pembelajaran.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((material) => (
          <div key={material.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group">
            <div className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-orange-50 flex items-center justify-center">
                  {getIcon(material.type)}
                </div>
                <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded uppercase">
                  {material.type}
                </span>
              </div>
              
              <h6 className="font-bold text-gray-900 mb-1 line-clamp-1">{material.title}</h6>
              <p className="text-sm text-indigo-600 font-medium mb-4">{material.subject}</p>
              
              <div className="flex items-center justify-end text-xs text-gray-500 border-t border-gray-100 pt-4">
                <span>{new Date(material.date).toLocaleDateString('id-ID')}</span>
              </div>
            </div>
            
            <div className="bg-gray-50 px-5 py-3 flex gap-3">
              <button 
                onClick={() => handlePreview(material)}
                className="flex-1 py-2 rounded-lg bg-white border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-indigo-600 transition-colors flex items-center justify-center gap-2"
              >
                <Eye className="w-4 h-4" /> Preview
              </button>
              <button 
                onClick={() => handleDownload(material)}
                className="flex-1 py-2 rounded-lg bg-indigo-600 text-sm font-medium text-white hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" /> Download
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* PDF Preview Modal */}
      {selectedMaterial && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedMaterial(null)}
          ></div>
          
          <div className="bg-white w-full max-w-5xl h-[85vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col relative animate-fade-in z-10">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{selectedMaterial.title}</h3>
                  <p className="text-xs text-gray-500">{selectedMaterial.subject}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => handleDownload(selectedMaterial)}
                  className="hidden sm:flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-100 transition-colors"
                >
                  <Download className="w-4 h-4" /> Download
                </button>
                <button 
                  onClick={() => setSelectedMaterial(null)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body - PDF Viewer */}
            <div className="flex-1 bg-gray-100 overflow-hidden relative">
               <iframe 
                 src={selectedMaterial.url}
                 className="w-full h-full border-0"
                 title="PDF Preview"
               />
               <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur shadow-lg px-4 py-2 rounded-full text-xs text-gray-600 pointer-events-none opacity-0 hover:opacity-100 transition-opacity">
                 Jika file tidak muncul, <a href={selectedMaterial.url} target="_blank" rel="noreferrer" className="text-indigo-600 font-bold pointer-events-auto underline">klik di sini</a> untuk membuka.
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};