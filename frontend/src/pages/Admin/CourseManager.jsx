import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, X, Check, BookOpen, Layers, Clock, DollarSign, Tag, Info, AlertCircle, Search } from 'lucide-react';
import api from '../../utils/api';
import ManagerHeader from '../../components/Admin/ManagerHeader';

const CourseManager = () => {
  const [courses, setCourses] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [formData, setFormData] = useState({
    title: '', description: '', duration: '', price: '', category: '', image: null
  });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/courses');
      setCourses(data);
    } catch (err) {
      console.error('Error fetching courses:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('duration', formData.duration);
      data.append('price', formData.price);
      data.append('category', formData.category);
      if (formData.image instanceof File) {
        data.append('image', formData.image);
      }

      const config = { headers: { 'Content-Type': 'multipart/form-data' } };

      if (editingCourse) {
        await api.put(`/courses/${editingCourse._id}`, data, config);
      } else {
        await api.post('/courses', data, config);
      }
      setShowModal(false);
      setEditingCourse(null);
      setFormData({ title: '', description: '', duration: '', price: '', category: '', image: null });
      fetchCourses();
    } catch (err) {
      console.error('Save failed:', err);
    }
  };

  const handleEdit = (course) => {
    setEditingCourse(course);
    setFormData({
      title: course.title,
      description: course.description,
      duration: course.duration,
      price: course.price,
      category: course.category,
      image: null // Reset file input, original image path is preserved on backend unless updated
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this course from the registry?')) {
      try {
        await api.delete(`/courses/${id}`);
        fetchCourses();
      } catch (err) {
        console.error('Delete failed:', err);
      }
    }
  };

  const filteredCourses = courses.filter(c => 
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-10 pb-10">
      <ManagerHeader 
        badge="Curriculum"
        title="Course Management"
        description="Orchestrate academic offerings and curriculum scale."
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onAddClick={() => { setEditingCourse(null); setFormData({ title: '', description: '', duration: '', price: '', category: '', image: null }); setShowModal(true); }}
        addButtonLabel="Add Program"
      />

      {/* Course Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {loading ? (
          /* Skeletons */
          [1,2,3].map(i => (
            <div key={i} className="bg-white rounded-[2.5rem] border border-slate-100 p-2 overflow-hidden shadow-sm">
               <div className="h-56 bg-slate-50 skeleton rounded-[2rem] mb-6"></div>
               <div className="p-6 space-y-4">
                  <div className="h-6 w-3/4 bg-slate-50 skeleton mb-2"></div>
                  <div className="h-4 w-full bg-slate-50 skeleton"></div>
                  <div className="h-4 w-2/3 bg-slate-50 skeleton"></div>
               </div>
            </div>
          ))
        ) : (
          filteredCourses.map((course) => (
            <motion.div 
              key={course._id} 
              variants={itemVariants}
              className="group glass-card hover-lift-glow p-2 border border-white/60 bg-white/40 hover:bg-white/60 transition-all duration-500 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] flex flex-col"
            >
              <div className="h-56 bg-slate-50/50 relative overflow-hidden rounded-[2rem] shrink-0 border border-white/40">
                 {course.image ? (
                   <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                 ) : (
                   <div className="w-full h-full flex flex-col items-center justify-center text-slate-300 gap-3 bg-white/50 backdrop-blur-sm">
                      <Layers size={48} />
                   </div>
                 )}
                 
                 <div className="absolute top-6 left-6">
                    <span className="px-4 py-2 bg-white/80 backdrop-blur-md text-slate-800 text-[10px] font-semibold tracking-wide rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-white/60">
                      {course.category}
                    </span>
                 </div>
                 
                 <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-md">
                    <button onClick={() => handleEdit(course)} className="w-12 h-12 bg-white rounded-[1rem] text-slate-800 hover:bg-emerald-400 hover:text-white transition-all flex items-center justify-center shadow-lg hover:shadow-emerald-400/30 active:scale-90 border border-slate-100 hover:border-emerald-400"><Edit2 size={18}/></button>
                    <button onClick={() => handleDelete(course._id)} className="w-12 h-12 bg-white rounded-[1rem] text-slate-800 hover:bg-rose-500 hover:text-white transition-all flex items-center justify-center shadow-lg hover:shadow-rose-500/30 active:scale-90 border border-slate-100 hover:border-rose-500"><Trash2 size={18}/></button>
                 </div>
              </div>

              <div className="p-8 pb-10 flex-1 flex flex-col">
                 <h3 className="text-xl font-bold text-slate-900 tracking-tight leading-snug group-hover:text-emerald-600 transition-colors line-clamp-2">{course.title}</h3>
                 <p className="mt-4 text-slate-500 text-xs font-medium line-clamp-2 leading-relaxed tracking-wide opacity-80">{course.description}</p>
                 
                 <div className="mt-8 pt-8 border-t border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                       <Clock size={14} className="text-slate-300" />
                       <span className="text-xs font-semibold text-slate-900 tracking-wide">{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <span className="text-[10px] font-medium text-slate-400 mr-1">Price:</span>
                       <span className="text-sm font-bold text-emerald-600">₹{course.price}</span>
                    </div>
                 </div>
              </div>
            </motion.div>
          ))
        )}
      </motion.div>

      {/* Modal Interface */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 lg:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-[3rem] w-full max-w-2xl overflow-hidden shadow-2xl relative z-10 border border-slate-100 flex flex-col max-h-[90vh]"
            >
              <div className="px-10 py-8 border-b border-slate-50 flex items-center justify-between">
                 <div className="space-y-1">
                    <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{editingCourse ? 'Update Course' : 'New Course Registration'}</h3>
                 </div>
                 <button onClick={() => setShowModal(false)} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all"><X size={20}/></button>
              </div>
              
              <form onSubmit={handleSubmit} className="p-10 overflow-y-auto space-y-8 custom-scrollbar">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-3">
                      <label className="text-xs font-semibold text-slate-500 pl-1">Course Title</label>
                      <input 
                        type="text" required 
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium text-sm focus:bg-white focus:border-slate-900 outline-none transition-all placeholder:text-slate-300" 
                        placeholder="e.g. Advanced Physics"
                        value={formData.title}
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                      />
                   </div>
                   <div className="space-y-3">
                      <label className="text-xs font-semibold text-slate-500 pl-1">Category</label>
                      <input 
                        type="text" required 
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium text-sm focus:bg-white focus:border-slate-900 outline-none transition-all placeholder:text-slate-300" 
                        placeholder="e.g. Science"
                        value={formData.category}
                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                      />
                   </div>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-semibold text-slate-500 pl-1">Course Description</label>
                  <textarea 
                    rows="4" required 
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium text-sm focus:bg-white focus:border-slate-900 outline-none transition-all placeholder:text-slate-300 resize-none leading-relaxed" 
                    placeholder="Enter comprehensive course overview..."
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   <div className="space-y-3">
                      <label className="text-xs font-semibold text-slate-500 pl-1">Duration</label>
                      <input 
                        type="text" required 
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium text-sm focus:bg-white focus:border-slate-900 outline-none transition-all placeholder:text-slate-300" 
                        value={formData.duration}
                        onChange={(e) => setFormData({...formData, duration: e.target.value})}
                      />
                   </div>
                   <div className="space-y-3">
                      <label className="text-xs font-semibold text-slate-500 pl-1">Price (₹)</label>
                      <input 
                        type="number" required 
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium text-sm focus:bg-white focus:border-slate-900 outline-none transition-all placeholder:text-slate-300" 
                        value={formData.price}
                        onChange={(e) => setFormData({...formData, price: e.target.value})}
                      />
                   </div>
                   <div className="space-y-3">
                      <label className="text-xs font-semibold text-slate-500 pl-1">Course Image</label>
                      <input 
                        type="file" 
                        accept="image/*"
                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium text-sm focus:bg-white focus:border-slate-900 outline-none transition-all file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-slate-900 file:text-white hover:file:bg-emerald-600 cursor-pointer" 
                        onChange={(e) => setFormData({...formData, image: e.target.files[0]})}
                      />
                      {editingCourse && <p className="text-[10px] text-slate-400 pl-2">Leave blank to keep existing image</p>}
                   </div>
                </div>

                 <div className="pt-6 grid grid-cols-2 gap-4">
                   <button 
                     type="button"
                     onClick={() => setShowModal(false)}
                     className="w-full py-4 bg-slate-50 text-slate-500 rounded-2xl font-semibold text-sm hover:bg-slate-100 hover:text-slate-700 transition-all active:scale-[0.98]"
                   >
                      Cancel
                   </button>
                   <button 
                     type="submit" 
                     className="w-full py-4 bg-slate-900 text-white rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-emerald-600 transition-all shadow-xl shadow-slate-200 active:scale-[0.98]"
                   >
                      <Check size={18} />
                      {editingCourse ? 'Save Changes' : 'Create Course'}
                   </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CourseManager;
