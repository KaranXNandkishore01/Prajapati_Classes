import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  Calendar,
  Clock,
  LogOut,
  ChevronRight,
  CheckCircle,
  Shield,
  User,
  Settings,
  Bell,
  Search,
  Zap,
  MessageSquare
} from 'lucide-react';
import logo from '../../assets/PCLogo.png';

const AdminLayout = () => {
  const [time, setTime] = useState(new Date());
  const location = useLocation();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const menuItems = [
    { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard size={18} />, path: '/headmaster/overview' },
    { id: 'courses', label: 'Course Registry', icon: <BookOpen size={18} />, path: '/headmaster/courses' },
    { id: 'notes', label: 'Study Assets', icon: <FileText size={18} />, path: '/headmaster/notes' },
    { id: 'schedule', label: 'Live Schedules', icon: <Calendar size={18} />, path: '/headmaster/schedule' },
    { id: 'timetable', label: 'Global Timetable', icon: <Clock size={18} />, path: '/headmaster/timetable' },
    { id: 'enrollments', label: 'Enrollments', icon: <CheckCircle size={18} />, path: '/headmaster/enrollments' },
    { id: 'feedback', label: 'Student Feedback', icon: <MessageSquare size={18} />, path: '/headmaster/feedback' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  const currentPathLabel = menuItems.find(item => location.pathname.includes(item.path))?.label || 'Administration';
  const user = JSON.parse(localStorage.getItem('user') || '{"name": "Administrator"}');

  return (
    <div className="flex h-screen bg-slate-50 aurora-bg admin-view-active overflow-hidden p-6 gap-6 relative">
      
      {/* Premium Floating Glass Sidebar */}
      <aside className="w-[280px] bg-white/70 backdrop-blur-3xl border border-white/80 rounded-[32px] flex flex-col relative z-50 shrink-0 shadow-[0_8px_40px_rgba(15,23,42,0.06),inset_0_0_0_1px_rgba(255,255,255,0.5)] transition-all duration-300 overflow-hidden">
        
        {/* Sublayer Gradient inside Sidebar */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 to-transparent pointer-events-none" />

        <div className="p-8 pb-6 relative z-10">
          <NavLink to="/" className="flex items-center gap-4 group/logo">
             <div className="relative">
               <div className="absolute -inset-3 bg-emerald-500/20 rounded-2xl blur-xl opacity-0 group-hover/logo:opacity-100 transition-opacity"></div>
               <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center relative z-10 overflow-hidden group-hover/logo:scale-105 transition-transform duration-500">
                 <img src={logo} alt="Prajapati Classes Logo" className="w-10 h-10 object-contain" style={{ borderRadius: '2px' }} />
               </div>
             </div>
             <div>
               <h2 className="text-slate-900 font-bold text-xl leading-none tracking-tight">PC Admin</h2>
               <p className="text-slate-500 text-[11px] font-medium mt-1">
                 Management Portal
               </p>
             </div>
          </NavLink>
        </div>

        <nav className="flex-1 px-5 mt-4 space-y-2 overflow-y-auto custom-scrollbar relative z-10">
          <div className="px-3 mb-4 mt-2">
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] opacity-80">Workspace</span>
          </div>
          {menuItems.map((item) => {
            const isActive = location.pathname.includes(item.path);
            return (
              <NavLink
                key={item.id}
                to={item.path}
                className={`
                  flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-400 group relative
                  ${isActive 
                    ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/10 scale-[1.02] -translate-y-[1px]' 
                    : 'text-slate-500 hover:bg-white/80 hover:text-slate-900'}
                `}
              >
                <div className="flex items-center gap-4 relative z-10">
                  <span className={`transition-transform duration-500 ${isActive ? 'text-emerald-400' : 'text-slate-400 group-hover:text-emerald-500'}`}>
                    {item.icon}
                  </span>
                  <span className="text-[14px] font-semibold tracking-tight">{item.label}</span>
                </div>
                {isActive && (
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399] relative z-10 animate-pulse"></div>
                )}
                {/* Hover Reveal Effect */}
                {!isActive && (
                   <div className="absolute inset-0 bg-white/40 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300"></div>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-6 mt-auto relative z-10 border-t border-slate-200/50">
          <div className="p-3.5 rounded-[20px] bg-white/50 border border-white/60 mb-4 group/user cursor-pointer hover:bg-white/90 hover:shadow-sm transition-all duration-300 backdrop-blur-md">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[14px] bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 shadow-sm transition-transform duration-500">
                  <span className="font-bold text-lg">{user.name?.[0] || 'A'}</span>
                </div>
                <div className="min-w-0 flex-1">
                   <p className="text-sm font-semibold text-slate-900 truncate">{user.name}</p>
                   <p className="text-xs text-slate-500 truncate">Administrator</p>
                </div>
             </div>
          </div>

          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-[18px] text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-all duration-300 text-xs font-black uppercase tracking-widest border border-transparent hover:border-rose-100 hover:shadow-inner"
          >
            <LogOut size={16} />
            Secure Logout
          </button>
        </div>
      </aside>

      {/* Fluid Main Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-transparent relative overflow-hidden z-10 gap-6">
        
        {/* Floating Top Header */}
        <header className="h-[88px] px-8 bg-white/70 backdrop-blur-3xl border border-white/80 rounded-[32px] flex items-center justify-between z-40 shadow-[0_8px_40px_rgba(15,23,42,0.06),inset_0_0_0_1px_rgba(255,255,255,0.5)] shrink-0">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-2xl bg-white/80 flex items-center justify-center text-slate-400 border border-slate-200 shadow-sm">
                   <Search size={18} />
                </div>
                <h1 className="text-xl font-bold text-slate-800 tracking-tight hidden md:block">
                  {currentPathLabel}
                </h1>
            </div>
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-3">
                  <button className="relative p-3 text-slate-400 hover:text-slate-900 bg-white/50 hover:bg-white rounded-2xl border border-white/60 transition-all shadow-sm">
                     <Bell size={20} />
                     <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-rose-500 border-2 border-white"></span>
                  </button>
                  <button className="p-3 text-slate-400 hover:text-slate-900 bg-white/50 hover:bg-white rounded-2xl border border-white/60 transition-all shadow-sm">
                     <Settings size={20} />
                  </button>
                </div>
            </div>
        </header>

        {/* Floating Content Container */}
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-white/60 backdrop-blur-2xl border border-white/80 rounded-[32px] p-8 lg:p-10 shadow-[0_8px_40px_rgba(15,23,42,0.06),inset_0_0_0_1px_rgba(255,255,255,0.5)] relative">
           
           {/* Inner Atmospheric Light */}
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none"></div>

           <div className="max-w-7xl mx-auto h-full relative z-10">
              <Outlet />
           </div>
        </div>
      </main>

      <div id="admin-toast-root" className="admin-toast-container z-50"></div>
    </div>
  );
};

export default AdminLayout;
