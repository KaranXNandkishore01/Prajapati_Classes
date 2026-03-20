import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Trash2, Search, Mail, User, Clock, CheckCircle } from 'lucide-react';
import api from '../../utils/api';
import ManagerHeader from '../../components/Admin/ManagerHeader';

const FeedbackManager = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/feedback');
      setFeedbacks(data);
    } catch (err) {
      console.error('Error fetching feedbacks:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Mark this feedback as resolved and remove it from the system?')) {
      try {
        await api.delete(`/feedback/${id}`);
        setFeedbacks(feedbacks.filter(f => f._id !== id));
      } catch (err) {
        console.error('Delete failed:', err);
      }
    }
  };

  const filteredFeedbacks = feedbacks.filter(f => {
    const searchName = f.isGuest ? f.name : f.student?.name;
    const searchEmail = f.isGuest ? f.email : f.student?.email;
    return f.subject?.toLowerCase().includes(searchTerm.toLowerCase()) || 
           searchName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
           searchEmail?.toLowerCase().includes(searchTerm.toLowerCase());
  });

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
        badge="Communication"
        title="Student Feedback"
        description="Review, process, and resolve inquiries and feedback submitted directly by students."
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <div className="grid lg:grid-cols-1 gap-6">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-6"
        >
          {loading ? (
            <div className="p-20 flex justify-center text-emerald-500">
               <div className="w-8 h-8 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
            </div>
          ) : filteredFeedbacks.length > 0 ? (
            filteredFeedbacks.map((feedback) => (
              <motion.div 
                key={feedback._id} 
                variants={itemVariants}
                className="group glass-card p-6 border border-white/60 bg-white/40 hover:bg-white/60 flex flex-col md:flex-row items-start gap-6 transition-all duration-500 hover:shadow-md hover-lift-glow rounded-[2rem]"
              >
                <div className="flex-1 space-y-4 w-full">
                   <div className="flex items-start justify-between">
                     <div className="space-y-1">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center border border-indigo-100/50 shadow-sm text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                              <MessageSquare size={18} />
                           </div>
                           <h4 className="text-xl font-black text-slate-900 tracking-tight">{feedback.subject}</h4>
                        </div>
                     </div>
                     <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5 bg-white/50 px-3 py-1.5 rounded-full border border-white/60 shadow-sm">
                        <Clock size={12} className="text-slate-400" />
                        {new Date(feedback.createdAt).toLocaleDateString()}
                     </span>
                   </div>

                   <p className="text-slate-600 text-sm leading-relaxed p-4 bg-white/40 rounded-2xl border border-white/50 backdrop-blur-sm relative italic">
                      "{feedback.content}"
                      <span className="absolute -left-2 top-4 w-4 h-4 bg-white/40 border-l border-b border-white/50 transform rotate-45"></span>
                   </p>

                   <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mt-6 pt-6 border-t border-white/60">
                      <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
                         <div className="flex items-center gap-2 group/user cursor-pointer">
                            <span className="w-7 h-7 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 border border-slate-200 group-hover/user:border-emerald-300 group-hover/user:text-emerald-500 transition-colors">
                              <User size={12} />
                            </span>
                            <span className="group-hover/user:text-slate-900 transition-colors">
                                {feedback.isGuest ? feedback.name : feedback.student?.name || 'Unknown User'}
                            </span>
                            {feedback.isGuest && <span className="text-[9px] bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded uppercase tracking-widest ml-1 font-bold">Public</span>}
                         </div>
                         <div className="w-1 h-1 rounded-full bg-slate-300"></div>
                         <div className="flex items-center gap-2 text-slate-400 cursor-copy hover:text-indigo-500 transition-colors">
                            <Mail size={12} />
                            <span>{feedback.isGuest ? feedback.email : feedback.student?.email || 'N/A'}</span>
                         </div>
                      </div>

                      <button 
                        onClick={() => handleDelete(feedback._id)}
                        className="flex-shrink-0 flex items-center gap-2 px-5 py-2.5 bg-rose-50 text-rose-500 hover:bg-rose-500 hover:text-white hover:shadow-lg hover:shadow-rose-500/20 rounded-xl transition-all font-bold text-xs uppercase tracking-wider border border-rose-100 hover:border-transparent group/btn active:scale-95"
                      >
                         <CheckCircle size={14} className="group-hover/btn:scale-110 transition-transform" /> 
                         Mark Resolved
                      </button>
                   </div>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-20 text-center glass-card bg-white/30 rounded-[3rem] border-2 border-dashed border-white/60"
            >
               <div className="w-16 h-16 bg-white/80 rounded-2xl shadow-sm border border-white flex items-center justify-center mx-auto mb-6 text-emerald-500">
                  <CheckCircle size={28} />
               </div>
               <h3 className="font-bold text-xl text-slate-900 tracking-tight">Inbox Zero!</h3>
               <p className="text-sm text-slate-500 mt-2 font-medium leading-relaxed max-w-sm mx-auto">All student feedback and inquiries have been successfully resolved.</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default FeedbackManager;
