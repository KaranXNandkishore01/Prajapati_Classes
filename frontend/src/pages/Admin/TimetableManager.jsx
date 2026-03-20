import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Trash2, 
  Clock, 
  Users, 
  BookOpen, 
  Shield, 
  X, 
  Check, 
  Globe, 
  Calendar, 
  User, 
  Tag, 
  Layout, 
  Zap,
  MoreVertical,
  ChevronRight,
  Filter
} from 'lucide-react';
import api from '../../utils/api';

const TimetableManager = () => {
  const [timetable, setTimetable] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    day: 'Monday', time: '', subject: '', batch: '', teacher: ''
  });
  const [loading, setLoading] = useState(true);
  const [activeDay, setActiveDay] = useState('All');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const filterDays = ['All', ...days];

  useEffect(() => {
    fetchTimetable();
  }, []);

  const fetchTimetable = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/timetable');
      setTimetable(data);
    } catch (err) {
      console.error('Error fetching timetable:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/timetable', formData);
      setShowModal(false);
      setFormData({ day: 'Monday', time: '', subject: '', batch: '', teacher: '' });
      fetchTimetable();
    } catch (err) {
      console.error('Failed to add entry:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Erase this tactical time-slot from the registry?')) {
      try {
        await api.delete(`/timetable/${id}`);
        fetchTimetable();
      } catch (err) {
        console.error('Delete failed:', err);
      }
    }
  };

  const filteredTimetable = activeDay === 'All' 
    ? timetable 
    : timetable.filter(item => item.day === activeDay);

  const sortedTimetable = [...filteredTimetable].sort((a, b) => days.indexOf(a.day) - days.indexOf(b.day));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  if (loading && timetable.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-40 gap-4">
        <div className="w-12 h-12 border-4 border-slate-100 border-t-slate-900 rounded-full animate-spin"></div>
        <p className="text-xs font-semibold text-slate-400 tracking-wide">Loading Matrices...</p>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-10">
      {/* Universal Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div className="space-y-2">
           <div className="flex items-center gap-3">
              <div className="px-3 py-1 bg-slate-900 text-white text-xs font-semibold rounded-md shadow-sm">Timeframe</div>
              <div className="h-px w-8 bg-slate-200"></div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Schedule</span>
           </div>
           <h2 className="text-3xl font-bold text-slate-900 tracking-tight leading-none">Weekly Timetable</h2>
           <p className="text-slate-500 text-sm font-medium">Engineer and optimize daily distribution of academic classes.</p>
        </div>
        
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center gap-3 px-6 py-3.5 bg-slate-900 text-white rounded-xl font-bold text-xs hover:bg-emerald-600 transition-all shadow-md active:scale-95"
        >
          <Plus size={18} /> Add Timetable Slot
        </button>
      </div>

      {/* Weekday Pulse Filters */}
      <div className="flex items-center gap-2 p-1.5 glass-card border border-white/60 bg-white/40 rounded-[1.5rem] shadow-sm overflow-x-auto no-scrollbar">
         {filterDays.map(day => (
            <button
               key={day}
               onClick={() => setActiveDay(day)}
               className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all whitespace-nowrap ${activeDay === day ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-white/60'}`}
            >
               {day}
            </button>
         ))}
      </div>

      {/* Main Matrix Interface */}
      <div className="glass-card border border-white/60 bg-white/60 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_8px_30px_rgba(0,0,0,0.04)] overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/40 bg-white/20">
                <th className="px-8 py-6 text-xs font-semibold text-slate-400 tracking-wider">Day</th>
                <th className="px-8 py-6 text-xs font-semibold text-slate-400 tracking-wider">Time Slot</th>
                <th className="px-8 py-6 text-xs font-semibold text-slate-400 tracking-wider">Subject</th>
                <th className="px-8 py-6 text-xs font-semibold text-slate-400 tracking-wider">Class/Batch</th>
                <th className="px-8 py-6 text-xs font-semibold text-slate-400 tracking-wider">Teacher</th>
                <th className="px-8 py-6 text-xs font-semibold text-slate-400 tracking-wider text-center">Settings</th>
              </tr>
            </thead>
            <motion.tbody 
               variants={containerVariants}
               initial="hidden"
               animate="visible"
               className="divide-y divide-slate-50"
            >
              {sortedTimetable.map((item) => (
                <motion.tr 
                   key={item._id} 
                   variants={itemVariants}
                   className="hover:bg-slate-50/50 transition-colors group cursor-default"
                >
                  <td className="px-8 py-6">
                     <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full shrink-0 group-hover:scale-150 transition-transform ${item.day === 'Sunday' ? 'bg-rose-500' : 'bg-emerald-500 shadow-[0_0_8px_#10b981]'}`}></div>
                        <span className="text-sm font-bold text-slate-900 tracking-tight">{item.day}</span>
                     </div>
                  </td>
                  <td className="px-8 py-6">
                     <div className="flex items-center gap-2.5 text-slate-500 group-hover:text-slate-900 transition-colors">
                        <Clock size={16} className="text-slate-300 group-hover:text-emerald-500" /> 
                        <span className="text-sm font-semibold tracking-wide">{item.time}</span>
                     </div>
                  </td>
                  <td className="px-8 py-6">
                     <div className="flex flex-col">
                        <span className="text-base font-bold text-slate-900 tracking-tight group-hover:text-emerald-600 transition-colors">{item.subject}</span>
                     </div>
                  </td>
                  <td className="px-8 py-6">
                     <span className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold tracking-wide border border-transparent group-hover:border-slate-300 group-hover:bg-white group-hover:text-slate-900 transition-all">
                        {item.batch}
                     </span>
                  </td>
                  <td className="px-8 py-6">
                     <div className="flex items-center gap-3 text-slate-500 font-semibold text-sm transition-colors group-hover:text-slate-900">
                        <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all">
                           <User size={14} /> 
                        </div>
                        <span className="tracking-wide">{item.teacher}</span>
                     </div>
                  </td>
                  <td className="px-8 py-6 text-center">
                     <div className="flex items-center justify-center gap-2">
                        <button 
                          onClick={() => handleDelete(item._id)}
                          className="w-10 h-10 flex items-center justify-center text-slate-200 hover:text-white hover:bg-rose-500 hover:border-rose-500 rounded-xl transition-all border border-slate-50 active:scale-90"
                        >
                          <Trash2 size={16} />
                        </button>
                        <button className="w-10 h-10 flex items-center justify-center text-slate-200 hover:text-slate-950 hover:bg-slate-50 rounded-xl transition-all group/opt">
                           <MoreVertical size={16} />
                        </button>
                     </div>
                  </td>
                </motion.tr>
              ))}
            </motion.tbody>
          </table>
          
          <AnimatePresence>
            {sortedTimetable.length === 0 && (
              <motion.div 
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: -10 }}
                 className="p-32 text-center flex flex-col items-center"
              >
                 <div className="w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center mb-8 text-slate-300">
                    <Calendar size={40} />
                 </div>
                 <h3 className="text-slate-900 text-lg font-bold tracking-tight">No Events Scheduled</h3>
                 <p className="text-slate-500 text-sm font-medium mt-2">There are no classes scheduled for the selected timetable.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Premium Logic Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 lg:p-12 overflow-hidden">
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setShowModal(false)}
               className="absolute inset-0 bg-slate-950/40 backdrop-blur-xl"
            ></motion.div>
            
            <motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 20 }}
               className="bg-white rounded-[3rem] w-full max-w-2xl overflow-hidden shadow-2xl relative z-10 flex flex-col border border-white/20"
            >
              <div className="px-10 py-10 bg-slate-950 text-white shrink-0 relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px] rounded-full"></div>
                  <div className="relative z-10 flex items-center justify-between">
                     <div className="space-y-1">
                        <h3 className="text-2xl font-bold tracking-tight text-white leading-none">Add Timetable Element</h3>
                        <p className="text-xs text-white/70 font-medium opacity-80">Assign class to standard weekly schedule</p>
                     </div>
                    <button onClick={() => setShowModal(false)} className="w-12 h-12 flex items-center justify-center bg-white/5 hover:bg-white/10 text-white rounded-2xl transition-all border border-white/5"><X size={20}/></button>
                 </div>
              </div>
              
              <form onSubmit={handleSubmit} className="p-10 space-y-8 overflow-y-auto max-h-[70vh] custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-semibold text-slate-500 pl-1">Target Day</label>
                    <div className="relative">
                       <select 
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-50 rounded-2xl text-slate-900 font-semibold text-sm appearance-none outline-none focus:bg-white focus:border-slate-900 transition-all"
                        value={formData.day}
                        onChange={(e) => setFormData({...formData, day: e.target.value})}
                       >
                        {days.map(d => <option key={d} value={d}>{d}</option>)}
                       </select>
                       <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 rotate-90 pointer-events-none" size={16} />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-semibold text-slate-500 pl-1">Time Window</label>
                    <div className="relative">
                       <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                       <input 
                        type="text" placeholder="e.g. 10:00 - 11:30 AM" required
                        className="w-full pl-12 pr-5 py-4 bg-slate-50 border border-slate-50 rounded-2xl text-slate-900 font-semibold text-sm outline-none focus:bg-white focus:border-slate-900 transition-all placeholder:text-slate-400"
                        value={formData.time}
                        onChange={(e) => setFormData({...formData, time: e.target.value})}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-semibold text-slate-500 pl-1">Subject Label</label>
                  <div className="relative">
                     <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                     <input 
                      type="text" placeholder="e.g. Advanced Calculus" required
                      className="w-full pl-12 pr-5 py-4 bg-slate-50 border border-slate-50 rounded-2xl text-slate-900 font-semibold text-sm outline-none focus:bg-white focus:border-slate-900 transition-all placeholder:text-slate-400"
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-semibold text-slate-500 pl-1">Batch Name</label>
                    <div className="relative">
                       <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                       <input 
                        type="text" placeholder="e.g. Alpha-7" required
                        className="w-full pl-12 pr-5 py-4 bg-slate-50 border border-slate-50 rounded-2xl text-slate-900 font-semibold text-sm outline-none focus:bg-white focus:border-slate-900 transition-all placeholder:text-slate-400"
                        value={formData.batch}
                        onChange={(e) => setFormData({...formData, batch: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-semibold text-slate-500 pl-1">Teacher</label>
                    <div className="relative">
                       <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                       <input 
                        type="text" placeholder="Name" required
                        className="w-full pl-12 pr-5 py-4 bg-slate-50 border border-slate-50 rounded-2xl text-slate-900 font-semibold text-sm outline-none focus:bg-white focus:border-slate-900 transition-all placeholder:text-slate-400"
                        value={formData.teacher}
                        onChange={(e) => setFormData({...formData, teacher: e.target.value})}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-6 shrink-0">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-4 bg-slate-50 text-slate-500 rounded-2xl font-semibold text-sm hover:bg-slate-100 hover:text-slate-700 transition-all">Cancel</button>
                  <button type="submit" className="flex-[2] py-4 bg-slate-900 text-white rounded-2xl font-semibold text-sm hover:bg-emerald-600 shadow-md transition-all active:scale-[0.98]">Save Timetable</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TimetableManager;
