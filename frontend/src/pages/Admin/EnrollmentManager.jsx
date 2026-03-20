import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle, XCircle, Clock, User, BookOpen, Search, Filter,
  Check, AlertCircle, TrendingUp, Shield, Activity, MoreVertical,
  Mail, Calendar, X, CreditCard, Target, Zap, Plus, Trash2, GraduationCap
} from 'lucide-react';
import api from '../../utils/api';
import ManagerHeader from '../../components/Admin/ManagerHeader';

const EnrollmentManager = () => {
  const [activeTab, setActiveTab] = useState('requests'); // 'requests' | 'students'
  
  // Requests State
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Students State
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [studentSearchTerm, setStudentSearchTerm] = useState('');
  const [showAssignModal, setShowAssignModal] = useState(null); // student object

  useEffect(() => {
    if (activeTab === 'requests') {
      fetchRequests();
    } else {
      fetchStudents();
      fetchCourses();
    }
  }, [activeTab]);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/enrollment/requests');
      setRequests(data);
    } catch (err) {
      console.error('Error fetching enrollment requests:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/enrollment/students');
      setStudents(data);
    } catch (err) {
      console.error('Error fetching students:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCourses = async () => {
    try {
      const { data } = await api.get('/courses');
      setCourses(data);
    } catch (err) {
      console.error('Error fetching courses:', err);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await api.patch(`/enrollment/request/${id}`, { status });
      fetchRequests();
    } catch (err) {
      console.error('Failed to update request status:', err);
    }
  };

  const handleEnrollStudent = async (studentId, courseId) => {
    try {
      await api.post(`/enrollment/students/${studentId}/enroll/${courseId}`);
      setShowAssignModal(null);
      fetchStudents(); // Refresh data
    } catch (err) {
      console.error('Failed to enroll student:', err);
    }
  };

  const handleUnenrollStudent = async (studentId, courseId) => {
    if (window.confirm("Are you sure you want to revoke this student's access to the course?")) {
      try {
        await api.delete(`/enrollment/students/${studentId}/enroll/${courseId}`);
        fetchStudents(); // Refresh data
      } catch (err) {
        console.error('Failed to unenroll student:', err);
      }
    }
  };

  const filteredRequests = requests.filter(req => {
    const matchesFilter = filter === 'all' || req.status === filter;
    const matchesSearch = req?.student?.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          req?.course?.title?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const filteredStudents = students.filter(student => 
    student?.name?.toLowerCase().includes(studentSearchTerm.toLowerCase()) ||
    student?.email?.toLowerCase().includes(studentSearchTerm.toLowerCase())
  );

  const stats = {
    total: requests.length,
    pending: requests.filter(r => r.status === 'pending').length,
    accepted: requests.filter(r => r.status === 'accepted').length,
    rejected: requests.filter(r => r.status === 'rejected').length
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-10 pb-10">
      <ManagerHeader 
        badge="Administration"
        title="Student Operations"
        description="Review incoming course applications and orchestrate direct enrollments."
      />

      {/* Tabs */}
      <div className="flex gap-4">
         <button 
           onClick={() => setActiveTab('requests')} 
           className={`px-8 py-4 rounded-[1.5rem] font-bold transition-all flex items-center gap-3 ${activeTab === 'requests' ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/10' : 'bg-white/60 text-slate-500 hover:bg-white border border-slate-100 hover:text-slate-900 hover:shadow-sm'}`}>
           <CheckCircle size={20} />
           Application Inbox
         </button>
         <button 
           onClick={() => setActiveTab('students')} 
           className={`px-8 py-4 rounded-[1.5rem] font-bold transition-all flex items-center gap-3 ${activeTab === 'students' ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/10' : 'bg-white/60 text-slate-500 hover:bg-white border border-slate-100 hover:text-slate-900 hover:shadow-sm'}`}>
           <GraduationCap size={20} />
           Student Directory
         </button>
      </div>

      {activeTab === 'requests' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
          {/* Sophisticated Sentiment Analytics */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {[
              { label: 'Total Requests', val: stats.total, color: 'slate', icon: <Activity size={20}/>, trend: 'All Time' },
              { label: 'Pending', val: stats.pending, color: 'amber', icon: <Clock size={20}/>, trend: 'Review' },
              { label: 'Approved', val: stats.accepted, color: 'emerald', icon: <CheckCircle size={20}/>, trend: 'Accepted' },
              { label: 'Rejected', val: stats.rejected, color: 'rose', icon: <XCircle size={20}/>, trend: 'Denied' }
            ].map((s, i) => (
              <div key={i} className="glass-card p-6 border border-white/60 bg-white/40 flex flex-col justify-between group hover:bg-white/60 hover:shadow-md transition-all duration-500">
                 <div className="flex justify-between items-start mb-10">
                    <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-slate-800 group-hover:bg-slate-900 group-hover:text-white transition-all duration-500 border border-slate-100">
                       {s.icon}
                    </div>
                     <span className={`text-[10px] font-bold px-2 py-1 rounded-md tracking-wider shadow-sm border border-white/50 ${
                      s.color === 'amber' ? 'bg-amber-100/50 text-amber-600' : 
                      s.color === 'emerald' ? 'bg-emerald-100/50 text-emerald-600' : 
                      s.color === 'rose' ? 'bg-rose-100/50 text-rose-600' : 'bg-white text-slate-600'
                    }`}>
                       {s.trend}
                     </span>
                 </div>
                 <div className="space-y-1">
                    <h4 className="text-3xl font-bold text-slate-900 tracking-tight drop-shadow-sm">{s.val}</h4>
                    <p className="text-xs font-semibold text-slate-500">{s.label}</p>
                 </div>
              </div>
            ))}
          </div>

          {/* Central Control Surface */}
          <div className="flex flex-col xl:flex-row justify-between items-center gap-6">
            <div className="flex p-1.5 glass-card border border-white/60 bg-white/40 shadow-sm w-full xl:w-auto overflow-x-auto no-scrollbar gap-1 rounded-[1.2rem]">
              {['all', 'pending', 'accepted', 'rejected'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-5 py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all whitespace-nowrap ${filter === f ? 'bg-slate-900 text-white shadow-md shadow-slate-900/10' : 'text-slate-500 hover:text-slate-900 hover:bg-white/60'}`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="relative w-full xl:w-96 group">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-slate-800 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search requests..." 
                className="w-full pl-12 pr-6 py-3.5 bg-white/50 backdrop-blur-md border border-white/60 rounded-[1.2rem] text-sm font-semibold text-slate-900 outline-none focus:border-white focus:bg-white/80 transition-all placeholder:text-slate-400 shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Registry List */}
          {loading && requests.length === 0 ? (
            <div className="flex justify-center p-20"><div className="w-10 h-10 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin"></div></div>
          ) : (
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 gap-4">
              {filteredRequests.length > 0 ? filteredRequests.map(request => (
                <motion.div key={request._id} variants={itemVariants} className="group glass-card p-5 border border-white/60 bg-white/40 hover:bg-white/60 flex flex-col xl:flex-row xl:items-center justify-between gap-8 hover:shadow-md transition-all duration-500">
                  <div className="flex items-center gap-6 xl:w-[30%] min-w-0">
                     <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-slate-950 group-hover:text-white transition-all duration-500 border border-slate-100 shrink-0 shadow-sm"><User size={26} /></div>
                     <div className="min-w-0 space-y-1">
                        <h4 className="font-bold text-slate-900 text-[15px] tracking-tight truncate">{request.student?.name}</h4>
                        <div className="flex items-center gap-2 text-slate-500"><Mail size={12} /><span className="text-xs font-medium truncate tracking-tight">{request.student?.email}</span></div>
                     </div>
                  </div>
                  <div className="flex items-center gap-6 flex-1 xl:border-l xl:border-slate-50 xl:pl-8 min-w-0">
                     <div className="w-12 h-12 bg-slate-50 text-emerald-600 rounded-xl flex items-center justify-center border border-slate-50 shrink-0 group-hover:scale-110 transition-transform"><Target size={20} /></div>
                     <div className="min-w-0 space-y-1">
                       <h4 className="font-semibold text-slate-800 text-sm tracking-tight truncate">{request.course?.title}</h4>
                       <div className="flex items-center gap-4">
                         <span className="text-[10px] font-bold text-slate-500 tracking-wider">{request.course?.category}</span>
                         <div className="w-1 h-1 rounded-full bg-slate-200"></div>
                         <div className="flex items-center gap-1.5 text-slate-400"><Calendar size={12} /><span className="text-[10px] font-bold tracking-wider">{new Date(request.createdAt).toLocaleDateString()}</span></div>
                       </div>
                     </div>
                  </div>
                  <div className="flex items-center gap-4 xl:pl-8 xl:border-l xl:border-slate-50 shrink-0">
                    {request.status === 'pending' ? (
                      <div className="flex items-center gap-3 w-full sm:w-auto">
                        <button onClick={() => handleStatusUpdate(request._id, 'accepted')} className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-emerald-600 shadow-sm transition-all active:scale-95"><Check size={16} /> Approve</button>
                        <button onClick={() => handleStatusUpdate(request._id, 'rejected')} className="w-12 h-12 flex items-center justify-center text-slate-300 hover:text-rose-600 hover:bg-rose-50 border border-slate-100 hover:border-rose-100 rounded-2xl transition-all active:scale-95"><X size={20} /></button>
                      </div>
                    ) : (
                      <div className={`px-4 py-2 rounded-xl text-xs font-bold capitalize tracking-wide flex items-center gap-2 border shadow-sm ${request.status === 'accepted' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'}`}>{request.status === 'accepted' ? <Shield size={14} /> : <AlertCircle size={14} />}{request.status}</div>
                    )}
                  </div>
                </motion.div>
              )) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-32 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
                  <div className="w-16 h-16 bg-slate-50 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 text-slate-300"><Shield size={32} /></div>
                  <h3 className="font-bold text-slate-900 text-lg tracking-tight">No Requests Found</h3>
                  <p className="text-sm text-slate-500 font-medium mt-2 px-12 leading-relaxed">No applications match your current filters.</p>
                </motion.div>
              )}
            </motion.div>
          )}
        </motion.div>
      )}

      {activeTab === 'students' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
          <div className="flex flex-col xl:flex-row justify-between items-center gap-6">
            <h3 className="text-xl font-bold text-slate-900 flex-1">Student Registry</h3>
            <div className="relative w-full xl:w-96 group">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-slate-800 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search students..." 
                className="w-full pl-12 pr-6 py-3.5 bg-white/50 backdrop-blur-md border border-white/60 rounded-[1.2rem] text-sm font-semibold text-slate-900 outline-none focus:border-white focus:bg-white/80 transition-all placeholder:text-slate-400 shadow-sm"
                value={studentSearchTerm}
                onChange={(e) => setStudentSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {loading && students.length === 0 ? (
            <div className="flex justify-center p-20"><div className="w-10 h-10 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin"></div></div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredStudents.length > 0 ? filteredStudents.map(student => (
                <motion.div key={student._id} variants={itemVariants} className="glass-card p-6 border border-white/60 bg-white/40 hover:bg-white/60 flex flex-col justify-between gap-6 hover:shadow-lg transition-all duration-500">
                  <div className="flex items-center gap-5">
                     <div className="w-16 h-16 bg-slate-900 text-white rounded-[1.5rem] flex items-center justify-center font-bold text-xl shadow-md shrink-0">
                        {student.name.charAt(0).toUpperCase()}
                     </div>
                     <div className="min-w-0 space-y-1">
                        <h4 className="font-bold text-slate-900 text-lg tracking-tight truncate">{student.name}</h4>
                        <div className="flex items-center gap-2 text-slate-500"><Mail size={12} /><span className="text-xs font-medium truncate tracking-tight">{student.email}</span></div>
                     </div>
                  </div>
                  
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest pl-1">Enrolled Courses ({student.enrolledCourses.length})</p>
                    <div className="flex flex-col gap-2">
                       {student.enrolledCourses.length === 0 ? (
                         <div className="px-4 py-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-400 font-medium">No active enrollments</div>
                       ) : (
                         student.enrolledCourses.map(c => (
                           <div key={c._id} className="px-4 py-3 rounded-xl bg-indigo-50/50 border border-indigo-100/50 flex items-center justify-between group/course hover:bg-indigo-50 transition-colors">
                              <span className="text-sm font-semibold text-slate-800 truncate pr-4">{c.title}</span>
                              <button onClick={() => handleUnenrollStudent(student._id, c._id)} className="w-8 h-8 flex items-center justify-center bg-white text-rose-500 rounded-lg shadow-sm border border-rose-100 opacity-0 group-hover/course:opacity-100 hover:bg-rose-500 hover:text-white hover:border-rose-500 transition-all active:scale-95">
                                <Trash2 size={14} />
                              </button>
                           </div>
                         ))
                       )}
                    </div>
                  </div>
                  
                  <button onClick={() => setShowAssignModal(student)} className="w-full py-3.5 bg-slate-50 hover:bg-slate-900 hover:text-white border border-slate-200 text-slate-700 font-semibold rounded-2xl text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
                    <Plus size={16} /> Assign New Course
                  </button>
                </motion.div>
              )) : (
                <div className="col-span-full p-20 text-center"><p className="text-slate-500 font-medium">No students match your search.</p></div>
              )}
            </div>
          )}
        </motion.div>
      )}

      {/* Course Assignment Modal */}
      <AnimatePresence>
        {showAssignModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 lg:p-12">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowAssignModal(null)} className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="bg-white rounded-[3rem] w-full max-w-lg overflow-hidden shadow-2xl relative z-10 border border-slate-100 flex flex-col max-h-[90vh]">
              <div className="px-10 py-8 border-b border-slate-50 flex items-center justify-between">
                 <div className="space-y-1">
                    <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Assign Course</h3>
                    <p className="text-sm font-medium text-slate-500">to {showAssignModal.name}</p>
                 </div>
                 <button onClick={() => setShowAssignModal(null)} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all"><X size={20}/></button>
              </div>
              <div className="p-8 overflow-y-auto space-y-4 custom-scrollbar">
                 {courses.filter(c => !showAssignModal.enrolledCourses.some(ec => ec._id === c._id)).length === 0 ? (
                   <div className="p-10 text-center bg-slate-50 rounded-2xl"><p className="text-slate-500 font-bold">This student is already enrolled in all available courses.</p></div>
                 ) : (
                   courses.filter(c => !showAssignModal.enrolledCourses.some(ec => ec._id === c._id)).map(course => (
                     <div key={course._id} className="p-5 border border-slate-100 rounded-[1.5rem] flex items-center justify-between hover:border-slate-300 hover:shadow-md transition-all">
                       <div className="space-y-1 pr-6">
                         <h4 className="font-bold text-slate-800">{course.title}</h4>
                         <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">{course.category}</p>
                       </div>
                       <button onClick={() => handleEnrollStudent(showAssignModal._id, course._id)} className="shrink-0 px-5 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-emerald-600 transition-all active:scale-95 shadow-sm">Select</button>
                     </div>
                   ))
                 )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EnrollmentManager;
