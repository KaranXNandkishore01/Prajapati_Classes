import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  BookOpen, 
  Shield, 
  Activity, 
  Zap, 
  TrendingUp, 
  Target, 
  Award,
  Calendar,
  MessageSquare
} from 'lucide-react';
import useDashboardData from '../../hooks/useDashboardData.jsx';
import StatCard from '../../components/Admin/StatCard';
import InstitutionalPulse from '../../components/Admin/InstitutionalPulse';
import ActionTile from '../../components/Admin/ActionTile';
import AnalyticsChart from '../../components/Admin/AnalyticsChart';

const CommandHub = () => {
  const { stats, feed, loading } = useDashboardData();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-40 gap-6 glass-card border border-white/10 bg-white/5 mt-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] relative overflow-hidden">
        <div className="absolute inset-0 bg-emerald-500/10 blur-[100px] rounded-full"></div>
        <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-400 rounded-full animate-spin relative z-10 shadow-lg"></div>
        <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest relative z-10">Initializing Command Cluster...</p>
      </div>
    );
  }

  const statConfig = [
    { label: 'Pending Feedbacks', val: stats.pendingFeedbacks || 0, icon: <MessageSquare />, trend: 'Awaiting Review' },
    { label: 'Pending Enrollments', val: stats.pendingEnrollments || 0, icon: <Shield />, trend: 'Action Needed' },
    { label: 'Classes Today', val: stats.classesToday || 0, icon: <Calendar />, trend: 'Scheduled' }
  ];

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-10 pb-10"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10">
        <motion.div variants={itemVariants} className="space-y-4">
           <h2 className="text-4xl lg:text-5xl font-outfit font-bold text-white tracking-tight leading-none drop-shadow-md">Dashboard Overview</h2>
           <p className="text-slate-400 text-sm lg:text-base max-w-xl leading-relaxed">Overview of your institution's key metrics and recent activities.</p>
        </motion.div>
      </div>

      {/* Main Bento Grid */}
      <div className="bento-grid">
        
        {/* Top Stat Row */}
        {statConfig.map((s, i) => (
          <div key={i} className="bento-col-span-4">
            <StatCard 
              value={s.val} 
              label={s.label} 
              icon={s.icon} 
              trend={s.trend} 
              variants={itemVariants}
            />
          </div>
        ))}

        {/* Analytics Section */}
        <div className="bento-col-span-8 bento-row-span-2">
           <AnalyticsChart 
             title="Student Enrollments"
             subtitle="30-Day Overview"
             data={[45, 60, 50, 85, 70, 95, 60, 100, 80, 90, 65, 95]}
           />
        </div>

        {/* Global Academic Feed spanning depth */}
        <div className="bento-col-span-4 bento-row-span-3">
           <InstitutionalPulse feed={feed} />
        </div>

        {/* Action Tiles */}
        <div className="bento-col-span-4">
           <ActionTile 
             to="/headmaster/courses"
             title="Curriculum"
             subtitle="Academic Asset Control"
             icon={<Award />}
             highlightColor="emerald"
             dark={true}
           />
        </div>
        
        <div className="bento-col-span-4">
           <ActionTile 
             to="/headmaster/enrollments"
             title="Registry"
             subtitle="Authorization Protocol"
             icon={<Users />}
             highlightColor="blue"
             dark={false}
           />
        </div>

      </div>
    </motion.div>
  );
};

export default CommandHub;
