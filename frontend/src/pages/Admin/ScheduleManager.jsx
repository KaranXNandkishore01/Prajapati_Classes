import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Plus, Trash2, Edit2, Clock, MapPin, Activity, Shield, Check, X, Info, User, Zap, ChevronRight } from 'lucide-react';
import api from '../../utils/api';

const ScheduleManager = () => {
  const [schedules, setSchedules] = useState([]);
  const [formData, setFormData] = useState({
    className: '', teacher: '', date: '', time: '', description: ''
  });
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/schedules');
      setSchedules(data);
    } catch (err) {
      console.error('Error fetching schedules:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (editingSchedule) {
        await api.put(`/schedules/${editingSchedule._id}`, formData);
      } else {
        await api.post('/schedules', formData);
      }
      resetForm();
      fetchSchedules();
    } catch (err) {
      console.error('Failed to schedule:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (schedule) => {
    setEditingSchedule(schedule);
    const isoDate = new Date(schedule.date).toISOString().split('T')[0];
    setFormData({
      className: schedule.className,
      teacher: schedule.teacher,
      date: isoDate,
      time: schedule.time,
      description: schedule.description || ''
    });
  };

  const resetForm = () => {
    setEditingSchedule(null);
    setFormData({ className: '', teacher: '', date: '', time: '', description: '' });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Terminate this scheduled session protocol?')) {
      try {
        await api.delete(`/schedules/${id}`);
        fetchSchedules();
      } catch (err) {
        console.error('Delete failed:', err);
      }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 }
  };

  if (loading && schedules.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-32 gap-4">
        <div className="w-12 h-12 border-4 border-slate-100 border-t-slate-900 rounded-full animate-spin"></div>
        <p className="text-xs font-semibold text-slate-400 tracking-wide">Loading Schedule...</p>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-10">
      {/* Universal Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div className="space-y-2">
           <div className="flex items-center gap-3">
              <div className="px-3 py-1 bg-slate-900 text-white text-xs font-semibold rounded-lg shadow-sm">Live Feed</div>
              <div className="h-px w-8 bg-slate-200"></div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Schedule</span>
           </div>
           <h2 className="text-3xl font-bold text-slate-900 tracking-tight leading-none">Schedule Management</h2>
           <p className="text-slate-500 text-sm font-medium">Keep track of and control upcoming classes and events.</p>
        </div>
        
        <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-xl border border-emerald-100">
           <Zap size={14} className="text-emerald-600" />
           <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider leading-none">Live</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-10">
        {/* Input Terminal */}
        <div className="lg:col-span-5 h-fit lg:sticky lg:top-28">
          <div className="glass-card p-8 border border-white/60 bg-white/40 shadow-sm relative overflow-hidden group">
            <div className="flex items-center justify-between mb-10">
              <div className="space-y-1">
                 <h3 className="font-bold text-slate-900 tracking-tight text-xl">{editingSchedule ? 'Modify Session' : 'Add Schedule'}</h3>
                 <p className="text-xs text-slate-500 font-semibold tracking-wide">{editingSchedule ? 'Update chronometrics' : 'Enter session details'}</p>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-800 group-hover:text-emerald-500 transition-colors">
                <Calendar size={18} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2.5">
                <label className="text-xs font-semibold text-slate-500 pl-1">Course Title</label>
                <input 
                  type="text" required placeholder="e.g. Quantum Physics"
                  className="w-full px-5 py-4 bg-white/50 border border-white/60 rounded-2xl text-slate-900 font-semibold text-sm focus:bg-white/80 focus:border-white outline-none transition-all placeholder:text-slate-400 shadow-sm"
                  value={formData.className}
                  onChange={(e) => setFormData({...formData, className: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2.5">
                  <label className="text-xs font-semibold text-slate-500 pl-1">Teacher</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input 
                      type="text" required placeholder="Name"
                      className="w-full pl-11 pr-4 py-4 bg-white/50 border border-white/60 rounded-2xl text-slate-900 font-semibold text-sm focus:bg-white/80 focus:border-white outline-none transition-all placeholder:text-slate-400 shadow-sm"
                      value={formData.teacher}
                      onChange={(e) => setFormData({...formData, teacher: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2.5">
                  <label className="text-xs font-semibold text-slate-500 pl-1">Time</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input 
                      type="time" required
                      className="w-full pl-11 pr-4 py-4 bg-white/50 border border-white/60 rounded-2xl text-slate-900 font-semibold text-sm focus:bg-white/80 focus:border-white outline-none transition-all shadow-sm"
                      value={formData.time}
                      onChange={(e) => setFormData({...formData, time: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <label className="text-xs font-semibold text-slate-500 pl-1">Date</label>
                <input 
                  type="date" required
                  className="w-full px-5 py-4 bg-white/50 border border-white/60 rounded-2xl text-slate-900 font-semibold text-sm focus:bg-white/80 focus:border-white outline-none transition-all shadow-sm"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
              </div>

              <div className="flex gap-4 pt-2">
                {editingSchedule && (
                  <button 
                    type="button" onClick={resetForm} disabled={isSubmitting}
                    className="w-1/3 py-4 rounded-2xl font-bold text-sm tracking-wide bg-slate-100 text-slate-500 flex items-center justify-center transition-all hover:bg-slate-200 active:scale-[0.98]"
                  >
                    <X size={18} />
                  </button>
                )}
                <button 
                  type="submit" disabled={isSubmitting}
                  className={`flex-1 py-4 rounded-2xl font-bold text-sm tracking-wide flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-md ${isSubmitting ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-slate-900 text-white hover:bg-emerald-600'}`}
                >
                  {isSubmitting ? 'Syncing...' : <><Check size={18} /> {editingSchedule ? 'Save Changes' : 'Schedule Class'}</>}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Chrono-Matrix Feed */}
        <div className="lg:col-span-7 space-y-8">
           <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-2 text-slate-500">
                <Activity size={18} />
                <span className="text-sm font-bold tracking-wide text-slate-700">Upcoming Feed</span>
              </div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">{schedules.length} Items</span>
           </div>
           
           <motion.div 
             variants={containerVariants}
             initial="hidden"
             animate="visible"
             className="space-y-5 relative"
           >
              {/* Vertical Timeline Accent */}
              <div className="absolute top-0 left-8 md:left-[5.5rem] bottom-0 w-px bg-white/60"></div>

              {schedules.map((schedule) => (
                <motion.div 
                  key={schedule._id} 
                  variants={itemVariants}
                  className="group relative z-10 flex gap-6 md:gap-10 hover-lift-glow"
                >
                   {/* Date Node */}
                   <div className="w-16 md:w-24 h-20 md:h-28 glass-card border border-white/60 bg-white/60 backdrop-blur-md rounded-[2rem] flex flex-col items-center justify-center shrink-0 group-hover:border-white transition-all duration-500 shadow-sm relative z-20">
                      <span className="text-2xl md:text-3xl font-bold text-slate-900 leading-none group-hover:scale-110 group-hover:text-emerald-600 transition-all">{new Date(schedule.date).getDate()}</span>
                      <span className="text-xs text-slate-500 font-semibold tracking-wide mt-1.5">{new Date(schedule.date).toLocaleString('default', { month: 'short' })}</span>
                   </div>

                   {/* Information Card */}
                   <div className="flex-1 glass-card p-6 md:p-8 border border-white/60 bg-white/40 flex items-center justify-between gap-6 hover:bg-white/60 transition-all duration-500 shadow-sm">
                      <div className="space-y-3 min-w-0">
                         <h4 className="text-base md:text-lg font-bold text-slate-900 tracking-tight truncate group-hover:text-emerald-600 transition-colors">{schedule.className}</h4>
                         <div className="flex flex-wrap items-center gap-5">
                            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-500">
                               <Clock size={14} className="text-emerald-500" />
                               {schedule.time}
                            </div>
                            <div className="w-1 h-1 rounded-full bg-slate-200"></div>
                            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-500">
                               <User size={14} className="text-slate-500" />
                               {schedule.teacher}
                            </div>
                         </div>
                      </div>

                      <div className="flex flex-col gap-2">
                         <button 
                           onClick={() => handleEdit(schedule)}
                           className="w-12 h-12 flex items-center justify-center text-slate-400 hover:text-white hover:bg-emerald-500 hover:border-emerald-500 border border-slate-100 rounded-2xl transition-all active:scale-[0.95]"
                         >
                           <Edit2 size={18} />
                         </button>
                         <button 
                           onClick={() => handleDelete(schedule._id)}
                           className="w-12 h-12 flex items-center justify-center text-slate-400 hover:text-white hover:bg-rose-500 hover:border-rose-500 border border-slate-100 rounded-2xl transition-all active:scale-[0.95]"
                         >
                           <Trash2 size={18} />
                         </button>
                      </div>
                   </div>
                </motion.div>
              ))}
              
              {schedules.length === 0 && (
                <motion.div 
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   className="p-32 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100 ml-28"
                >
                   <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-300">
                      <Calendar size={32} />
                   </div>
                   <h3 className="font-bold text-xl text-slate-900 tracking-tight">No Events Scheduled</h3>
                   <p className="text-sm text-slate-500 font-medium mt-2 px-12 leading-relaxed">No classes or routines detected in upcoming timeline.</p>
                </motion.div>
              )}
           </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleManager;
