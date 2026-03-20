import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

const AnalyticsChart = ({ title, subtitle, data = [] }) => {
  return (
    <div className="glass-card p-8 md:p-10 h-full border border-white/10 bg-white/5 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] relative overflow-hidden group flex flex-col justify-between transition-all duration-500 hover:bg-white/10 hover:border-white/20">
       <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-[100px] group-hover:bg-emerald-500/20 group-hover:scale-150 transition-all duration-1000 pointer-events-none"></div>
       
       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 relative z-10 w-full">
          <div className="space-y-1">
             <h3 className="text-2xl font-outfit font-bold text-white tracking-tight drop-shadow-sm">{title || 'Growth Matrix'}</h3>
             <p className="text-xs text-slate-400 font-semibold uppercase tracking-widest">{subtitle}</p>
          </div>
          <div className="flex items-center">
             <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 rounded-xl text-[11px] uppercase font-bold text-emerald-400 tracking-widest border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                <TrendingUp size={14} className="animate-pulse" /> Growing
             </div>
          </div>
       </div>
       
       <div className="h-56 w-full flex items-end justify-between gap-2 md:gap-4 relative z-10 mt-auto border-b border-white/10 pb-1">
          {data.map((h, i) => (
            <motion.div 
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: i * 0.05, duration: 1.2, ease: "circOut" }}
              className={`flex-1 rounded-t-xl transition-all duration-500 relative group/bar ${h > 80 ? 'bg-emerald-500 shadow-[0_0_25px_rgba(16,185,129,0.4)]' : 'bg-white/10 border border-white/10 hover:bg-emerald-500/50 hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]'}`}
            >
               <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-xl text-white text-[10px] font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover/bar:opacity-100 group-hover/bar:-translate-y-2 transition-all shadow-xl border border-white/20">
                 {h}%
               </div>
            </motion.div>
          ))}
       </div>
    </div>
  );
};

export default AnalyticsChart;
