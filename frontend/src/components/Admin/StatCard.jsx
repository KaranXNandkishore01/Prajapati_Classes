import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

const StatCard = ({ label, value, icon, trend, variants }) => {
  return (
    <motion.div 
      variants={variants}
      whileHover={{ y: -5, scale: 1.02 }}
      className="glass-card hover-lift-glow flex flex-col justify-between group transition-all duration-400 p-8 cursor-pointer h-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]"
    >
       <div className="flex justify-between items-start mb-8 relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-slate-300 group-hover:bg-emerald-500/20 group-hover:text-emerald-400 transition-all duration-500 border border-white/10 group-hover:border-emerald-500/30 shadow-inner">
             {React.cloneElement(icon, { size: 24 })}
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 rounded-xl text-xs font-semibold text-emerald-400 tracking-wide border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
             <TrendingUp size={14} className="text-emerald-400 group-hover:animate-bounce" />
             {trend}
          </div>
       </div>
       <div className="space-y-1 relative z-10">
          <h4 className="text-4xl font-outfit font-bold text-white tracking-tight tabular-nums leading-none">
            {typeof value === 'number' ? value.toLocaleString() : value}
          </h4>
          <p className="text-sm font-medium text-slate-400 uppercase tracking-widest mt-2">
            {label}
          </p>
       </div>
    </motion.div>
  );
};

export default StatCard;
