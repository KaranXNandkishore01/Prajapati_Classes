import React, { useState, useEffect } from 'react';
import { Calendar, FileText, Bell, Clock, MessageSquare, Download, User, LogOut, BookOpen } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import BackgroundCanvas from '../components/BackgroundCanvas';
import logo from '../assets/PCLogo.png';
import './Dashboard.css';

import api from '../utils/api';

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [schedules, setSchedules] = useState([]);
  const [notes, setNotes] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [enrollmentRequests, setEnrollmentRequests] = useState([]);
  const [loading, setLoading] = useState(false);

  const [feedbackData, setFeedbackData] = useState({ subject: '', content: '' });

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      setLoading(true);
      try {
        const [schedRes, notesRes, notifRes, enrollRes] = await Promise.all([
          api.get('/schedules'),
          api.get('/notes'),
          api.get(`/auth/notifications/${user.id}`),
          api.get(`/auth/enrollment-status/${user.id}`)
        ]);
        setSchedules(schedRes.data);
        setNotes(notesRes.data);
        setNotifications(notifRes.data);
        setEnrollmentRequests(enrollRes.data);
      } catch (err) {
        console.error('Error fetching student data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const markNotificationAsRead = async (id) => {
    try {
      await api.patch(`/auth/notification/read/${id}`);
      setNotifications(notifications.map(n => n._id === id ? { ...n, isRead: true } : n));
    } catch (err) {
      console.error('Failed to mark notification as read');
    }
  };
  const renderContent = () => {
    switch (activeTab) {
      case 'timetable':
        return (
          <div className="dashboard-panel">
            <h2 className="panel-title flex items-center gap-4"><Clock className="text-primary"/> My Timetable</h2>
            <div className="glass-card mt-6">
              {schedules.length === 0 ? (
                <p className="text-muted p-4">No schedules available.</p>
              ) : schedules.map(sched => (
                <div key={sched._id} className="flex justify-between items-center glass-card mb-4 p-4 border border-white/10 shadow-lg hover:bg-white/5 transition-all">
                  <div>
                    <h4 className="font-bold text-lg text-white">{sched.className}</h4>
                    <p className="text-slate-400">{sched.teacher}</p>
                    {sched.description && <p className="text-sm text-slate-500 mt-1">{sched.description}</p>}
                  </div>
                  <div className="text-right">
                    <span className="text-primary font-bold">{sched.time}</span>
                    <p className="text-sm text-slate-400">{new Date(sched.date).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'notes':
        return (
          <div className="dashboard-panel">
            <h2 className="panel-title flex items-center gap-4"><FileText className="text-emerald"/> Study Materials</h2>
            <div className="grid mt-6 gap-4" style={{gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))'}}>
              {notes.length === 0 ? (
                <p className="text-muted">No study material uploaded yet.</p>
              ) : notes.map(note => (
                <div key={note._id} className="glass-card note-card text-center p-6">
                  <FileText size={48} className="text-emerald mx-auto mb-4" />
                  <h4 className="font-bold mb-2">{note.title}</h4>
                  <p className="text-sm text-muted mb-2">{note.subject}</p>
                  <p className="text-xs text-muted mb-4">{note.fileName}</p>
                  <a 
                    href={`/${note.filePath.replace(/\\/g, '/')}`} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="btn btn-outline w-full justify-center"
                  >
                    <Download size={16}/> Download PDF
                  </a>
                </div>
              ))}
            </div>
          </div>
        );
      case 'feedback':
        const handleFeedbackSubmit = async (e) => {
          e.preventDefault();
          try {
            await api.post('/feedback', feedbackData);
            alert('Feedback submitted successfully!');
            setFeedbackData({ subject: '', content: '' });
          } catch (err) {
            alert('Failed to submit feedback');
          }
        };

        return (
          <div className="dashboard-panel">
            <h2 className="panel-title flex items-center gap-4"><MessageSquare className="text-purple"/> Submit Feedback</h2>
            <div className="glass-card mt-6">
              <form onSubmit={handleFeedbackSubmit} className="flex flex-col gap-4">
                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="What is this regarding?" 
                    value={feedbackData.subject}
                    onChange={(e) => setFeedbackData({...feedbackData, subject: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Your Feedback</label>
                  <textarea 
                    className="form-control" 
                    rows="5" 
                    placeholder="Share your experience or suggestions..."
                    value={feedbackData.content}
                    onChange={(e) => setFeedbackData({...feedbackData, content: e.target.value})}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary">Submit Feedback</button>
              </form>
            </div>
          </div>
        );
      case 'courses':
        const pendingRequests = enrollmentRequests.filter(r => r.status === 'pending');
        
        return (
          <div className="dashboard-panel">
            <h2 className="panel-title flex items-center gap-4"><BookOpen className="text-primary"/> My Enrolled Courses</h2>
            
            {loading ? (
              <div className="grid mt-8 gap-8 md:grid-cols-2">
                {[1, 2].map(i => (
                  <div key={i} className="glass-card p-8 border border-white/10 rounded-[2rem]">
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 bg-slate-100/10 rounded-2xl skeleton"></div>
                      <div className="w-20 h-6 bg-slate-100/10 rounded-lg skeleton"></div>
                    </div>
                    <div className="h-6 w-3/4 bg-slate-100/10 rounded skeleton mb-4"></div>
                    <div className="h-10 w-full bg-slate-100/10 rounded skeleton"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid mt-8 gap-8 md:grid-cols-2">
                {/* Active Enrollments */}
                {user?.enrolledCourses?.map(course => (
                  <div key={course._id} className="relative glass-card p-8 border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.05)] hover:border-emerald-500/40 transition-all group rounded-[2rem] overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-3xl -mr-10 -mt-10"></div>
                    <div className="flex justify-between items-start mb-6 relative z-10">
                      <div className="w-12 h-12 bg-emerald-500/10 text-emerald-500 rounded-xl flex items-center justify-center border border-emerald-500/20">
                        <BookOpen size={24} />
                      </div>
                      <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-lg text-[10px] font-bold uppercase tracking-widest border border-emerald-500/30 flex items-center gap-1 shadow-[0_0_10px_rgba(16,185,129,0.2)]">Active</span>
                    </div>
                    <h4 className="text-xl font-outfit font-bold text-white mb-2 relative z-10">{course.title}</h4>
                    <p className="text-sm text-slate-400 line-clamp-2 mb-6 relative z-10">{course.description}</p>
                    <div className="flex items-center gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest relative z-10">
                       <div className="flex items-center gap-1"><Clock size={12}/> {course.duration || 'Session'}</div>
                       <div className="flex items-center gap-1 border-l pl-4 border-white/10">{course.category || 'General'}</div>
                    </div>
                  </div>
                ))}

                {/* Pending Enrollments */}
                {pendingRequests.map(req => (
                  <div key={req._id} className="relative glass-card p-8 border border-amber-500/20 shadow-[0_0_20px_rgba(245,158,11,0.05)] hover:border-amber-500/40 transition-all group rounded-[2rem] overflow-hidden opacity-80">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-3xl -mr-10 -mt-10"></div>
                    <div className="flex justify-between items-start mb-6 relative z-10">
                      <div className="w-12 h-12 bg-amber-500/10 text-amber-500 rounded-xl flex items-center justify-center border border-amber-500/20">
                        <Clock size={24} />
                      </div>
                      <span className="px-3 py-1 bg-amber-500/20 text-amber-400 rounded-lg text-[10px] font-bold uppercase tracking-widest border border-amber-500/30 flex items-center gap-1 animate-pulse"><Clock size={10}/> Pending Approval</span>
                    </div>
                    <h4 className="text-xl font-outfit font-bold text-slate-200 mb-2 relative z-10">{req.course?.title || 'Requested Course'}</h4>
                    <p className="text-sm text-slate-400 line-clamp-2 mb-6 relative z-10 text-italic">Application under review by administration.</p>
                    <div className="flex items-center gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest relative z-10">
                       <div className="flex items-center gap-1"><Clock size={12}/> {req.course?.duration || 'Session'}</div>
                       {req.course?.category && <div className="flex items-center gap-1 border-l pl-4 border-white/10">{req.course.category}</div>}
                    </div>
                  </div>
                ))}

                {(!user?.enrolledCourses?.length && !pendingRequests.length) && (
                  <div className="col-span-full p-20 text-center glass-card border flex flex-col items-center justify-center border-dashed border-white/10 rounded-[2.5rem] bg-white/5">
                     <BookOpen size={48} className="text-slate-600 mx-auto mb-6" />
                     <p className="text-slate-400 font-bold uppercase tracking-widest text-sm mb-6">No enrolled courses found</p>
                     <Link to="/courses" className="btn btn-primary inline-flex shadow-[0_4px_20px_rgba(var(--primary-rgb),0.3)] border border-primary/50 text-white">Explore Available Courses</Link>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      case 'notifications':
        return (
          <div className="dashboard-panel">
            <h2 className="panel-title flex items-center gap-4"><Bell className="text-primary"/> Notifications</h2>
            <div className="mt-6 flex flex-col gap-4">
              {notifications.length > 0 ? notifications.map(notif => (
                <div 
                  key={notif._id} 
                  className={`glass-card notification-card p-4 border-left-${notif.type === 'success' ? 'emerald' : notif.type === 'error' ? 'red' : 'primary'} shadow-md transition-all ${notif.isRead ? 'opacity-60' : 'border-r-4 border-r-primary/20'}`}
                  onClick={() => !notif.isRead && markNotificationAsRead(notif._id)}
                >
                  <div className="flex justify-between items-start">
                    <h4 className={`font-bold text-slate-800 ${notif.isRead ? '' : 'text-primary'}`}>{notif.message}</h4>
                    {!notif.isRead && <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>}
                  </div>
                  <span className="text-xs text-muted mt-2 block font-mono">
                    {new Date(notif.date).toLocaleDateString()} at {new Date(notif.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              )) : (
                <div className="p-20 text-center glass-card border-dashed border-slate-200 uppercase tracking-widest text-xs font-bold text-slate-400">
                  No notifications yet
                </div>
              )}
            </div>
          </div>
        );
      case 'profile':
      default:
        return (
          <div className="dashboard-panel">
            <h2 className="panel-title flex items-center gap-4"><User className="text-primary"/> My Profile</h2>
            <div className="glass-card mt-6 p-8 rounded-[2rem] border border-white/10 shadow-sm relative overflow-hidden">
               <div className="flex flex-col md:flex-row items-center gap-10">
                  <div className="w-32 h-32 rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-black text-4xl shadow-inner relative">
                    {user?.name?.charAt(0) || 'S'}
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-emerald-500 border-4 border-white"></div>
                  </div>
                  <div className="flex-1 space-y-6 text-center md:text-left">
                     <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Full Name</p>
                        <h3 className="text-2xl font-outfit font-bold text-slate-900">{user?.name || 'Student Name'}</h3>
                     </div>
                     <div className="grid md:grid-cols-2 gap-8">
                        <div>
                           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Email Address</p>
                           <p className="font-medium text-slate-700">{user?.email || 'email@example.com'}</p>
                        </div>
                        <div>
                           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Role Type</p>
                           <p className="font-bold text-primary uppercase tracking-widest text-xs">Student Account</p>
                        </div>
                     </div>
                  </div>
               </div>
               
               <div className="mt-12 pt-8 border-t border-white/10 flex justify-center md:justify-start">
                  <button 
                    onClick={() => { logout(); window.location.href = '/login'; }}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl bg-red-500/20 text-red-500 border border-red-500/30 font-bold text-sm hover:bg-red-500 hover:text-white transition-all duration-300 shadow-[0_4px_15px_rgba(239,68,68,0.2)]"
                  >
                    <LogOut size={16} /> Logout My Account
                  </button>
               </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="dashboard-wrapper min-h-screen pt-32">
      <BackgroundCanvas />
      <Navbar />
      
      <div className="container dashboard-grid-main flex flex-col lg-flex-row gap-10">
        <aside className="dashboard-sidebar glass-card p-4 h-fit sticky top-40 animate-fade">
          <div className="sidebar-profile-header p-6 glass border-glass mb-8 rounded-2xl">
            <div className="flex items-center gap-5">
              <div className="avatar-glow logo-glow">
                <img src={logo} alt="HQ Logo" className="w-20 h-20 object-contain" style={{ borderRadius: '2px' }} />
              </div>
              <div>
                <h3 className="text-slate-900 font-outfit font-bold tracking-wide uppercase">{user?.name?.split(' ')[0] || 'Student'}</h3>
                <span className="text-xs uppercase tracking-widest text-primary font-mono opacity-80">ACTIVE SESSION</span>
              </div>
            </div>
          </div>
          
          <nav className="sidebar-nav-modern space-y-3">
            {[
              { id: 'profile', icon: <User size={20} />, label: 'My Profile' },
              { id: 'courses', icon: <BookOpen size={20} />, label: 'My Courses' },
              { id: 'notifications', icon: <Bell size={20} />, label: 'Notifications' },
              { id: 'timetable', icon: <Clock size={20} />, label: 'Timetable' },
              { id: 'notes', icon: <FileText size={20} />, label: 'Study Materials' },
              { id: 'feedback', icon: <MessageSquare size={20} />, label: 'Feedback' }
            ].map(tab => (
              <button 
                key={tab.id}
                className={`w-full flex items-center gap-5 p-5 rounded-2xl font-outfit font-bold text-sm tracking-widest transition-all duration-300 ${activeTab === tab.id ? 'bg-primary text-white shadow-[0_4px_20px_rgba(var(--primary-rgb),0.3)]' : 'text-slate-400 hover:text-white hover:bg-white/5'}`} 
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="nav-icon">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="dashboard-view-area flex-grow animate-fade delay-1">
          <div className="glass-card p-10 min-h-[600px] border border-white/10 relative overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.3)]">
             {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;
