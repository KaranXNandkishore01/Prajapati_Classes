import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, Trash2, Search, Clock, Check, X, File, Download, ExternalLink, HardDrive, Tag } from 'lucide-react';
import api from '../../utils/api';
import ManagerHeader from '../../components/Admin/ManagerHeader';

const NoteManager = () => {
  const [notes, setNotes] = useState([]);
  const [file, setFile] = useState(null);
  const [formData, setFormData] = useState({ title: '', subject: '' });
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const { data } = await api.get('/notes');
      setNotes(data);
    } catch (err) {
      console.error('Error fetching notes:', err);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    setIsUploading(true);

    const data = new FormData();
    data.append('note', file);
    data.append('title', formData.title);
    data.append('subject', formData.subject);

    try {
      await api.post('/notes/upload', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      fetchNotes();
      setFormData({ title: '', subject: '' });
      setFile(null);
    } catch (err) {
      console.error('Upload failed:', err);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Erase this asset from the repository?')) {
      try {
        await api.delete(`/notes/${id}`);
        fetchNotes();
      } catch (err) {
        console.error('Delete failed:', err);
      }
    }
  };

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    n.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <div className="space-y-10 pb-10">
      <ManagerHeader 
        badge="Repository"
        title="Study Assets"
        description="Coordinate the distribution of academic media and documentation."
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <div className="grid lg:grid-cols-12 gap-10">
        {/* Uplink Terminal */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 h-fit">
          <div className="glass-card p-8 border border-white/60 bg-white/40 shadow-sm relative overflow-hidden group">
            <div className="flex items-center justify-between mb-10">
              <div className="space-y-1">
                 <h3 className="font-bold text-slate-900 tracking-tight text-lg">Upload Note</h3>
                 <p className="text-xs text-slate-500 font-semibold tracking-wide">Add New Study Material</p>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-slate-800 shadow-sm border border-slate-100">
                <Upload size={18} />
              </div>
            </div>

            <form onSubmit={handleUpload} className="space-y-8">
              <div className="space-y-3">
                <label className="text-xs font-semibold text-slate-500 pl-1">Note Title</label>
                <input 
                  type="text" required 
                  className="w-full px-5 py-4 bg-white/50 border border-white/60 rounded-2xl text-slate-900 font-semibold text-sm focus:bg-white/80 focus:border-white outline-none transition-all placeholder:text-slate-400 shadow-sm"
                  placeholder="e.g. Physics Chapter 1"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-semibold text-slate-500 pl-1">Subject Category</label>
                <input 
                  type="text" required 
                  className="w-full px-5 py-4 bg-white/50 border border-white/60 rounded-2xl text-slate-900 font-semibold text-sm focus:bg-white/80 focus:border-white outline-none transition-all placeholder:text-slate-400 shadow-sm"
                  placeholder="e.g. Science"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                />
              </div>
              <div className="space-y-3">
                 <label className="text-xs font-semibold text-slate-500 pl-1">Upload File (PDF)</label>
                 <div className="relative">
                    <input 
                      type="file" accept=".pdf" required
                      onChange={(e) => setFile(e.target.files[0])}
                      className="hidden" id="file-upload"
                    />
                    <label htmlFor="file-upload" className="w-full flex flex-col items-center justify-center gap-4 p-8 border-2 border-dashed border-white/60 rounded-[2rem] hover:border-white hover:bg-white/30 transition-all cursor-pointer group/upload">
                       <div className={`p-4 rounded-2xl bg-white shadow-sm text-slate-400 transition-all ${file ? 'text-emerald-500 shadow-emerald-500/20' : ''}`}>
                          <FileText size={24} />
                       </div>
                       <div className="text-center">
                          <div className="text-[13px] font-semibold text-slate-600 group-hover/upload:text-slate-900 truncate max-w-[180px]">
                            {file ? file.name : 'Choose File to Upload'}
                          </div>
                          {file ? (
                             <p className="text-[10px] text-emerald-600 font-bold mt-1 uppercase tracking-wide">Ready for Upload</p>
                          ) : (
                             <p className="text-[10px] text-slate-400 font-semibold mt-1">Maximum size: 10MB</p>
                          )}
                       </div>
                    </label>
                 </div>
              </div>

              <button 
                type="submit" disabled={isUploading}
                className={`w-full py-4 rounded-2xl font-bold text-sm tracking-wide flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${isUploading ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-slate-900 text-white hover:bg-emerald-600 shadow-md'}`}
              >
                {isUploading ? (
                   <span className="flex items-center gap-3">
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                      Uploading...
                   </span>
                ) : <><Check size={18}/> Save Note</>}
              </button>
            </form>
          </div>
        </div>

        {/* Assets Matrix */}
        <div className="lg:col-span-8 space-y-8">
          <div className="flex items-center justify-between px-2">
             <div className="flex items-center gap-2 text-slate-500">
                <HardDrive size={16} />
                <span className="text-sm font-bold tracking-wide text-slate-700">All Indexed Notes</span>
             </div>
             <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">{filteredNotes.length} Items</span>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 gap-4"
          >
            {filteredNotes.map((note) => (
              <motion.div 
                key={note._id} 
                variants={itemVariants}
                className="group glass-card hover-lift-glow p-5 border border-white/60 bg-white/40 hover:bg-white/60 flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-500 hover:shadow-md"
              >
                <div className="flex items-center gap-6 flex-1 min-w-0">
                   <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:bg-slate-950 group-hover:scale-110 transition-all duration-500 shadow-sm border border-slate-100 group-hover:border-slate-900">
                      <File size={22} className="text-slate-400 group-hover:text-emerald-400 transition-colors" />
                   </div>
                   <div className="min-w-0 space-y-1.5">
                      <h4 className="text-base font-bold text-slate-900 tracking-tight truncate pr-6 transition-colors">{note.title}</h4>
                      <div className="flex items-center gap-4">
                         <div className="flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                            <Tag size={12} className="text-emerald-500" />
                            <span className="text-xs font-semibold text-slate-500 tracking-wide group-hover:text-slate-900">{note.subject}</span>
                         </div>
                         <div className="w-1 h-1 rounded-full bg-slate-200"></div>
                         <div className="flex items-center gap-1.5 text-slate-400">
                            <Clock size={12} />
                            <span className="text-xs font-semibold tracking-wide">{new Date(note.createdAt).toLocaleDateString()}</span>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                   <a 
                     href={`/${note.filePath.replace(/\\/g, '/')}`} 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-100 text-slate-600 rounded-xl font-bold text-xs hover:bg-slate-900 hover:text-white transition-all active:scale-[0.98] border border-transparent shadow-sm"
                   >
                     View Document
                     <ExternalLink size={14} className="opacity-60" />
                   </a>
                   <button 
                     onClick={() => handleDelete(note._id)}
                     className="w-12 h-12 flex items-center justify-center text-slate-200 hover:text-white hover:bg-rose-500 hover:border-rose-500 rounded-2xl transition-all border border-slate-100 group-hover:border-slate-200 active:scale-[0.98]"
                   >
                     <Trash2 size={18} />
                   </button>
                </div>
              </motion.div>
            ))}
            
            {filteredNotes.length === 0 && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-20 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100"
              >
                 <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-300">
                    <Search size={28} />
                 </div>
                 <h3 className="font-bold text-lg text-slate-900 tracking-tight">No Notes Found</h3>
                 <p className="text-sm text-slate-500 mt-2 font-medium leading-relaxed">We couldn't find any study materials matching your search.</p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default NoteManager;
