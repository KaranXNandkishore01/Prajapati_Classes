import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Activity } from 'lucide-react';

const InstitutionalPulse = ({ feed }) => {
  return (
    <div className="glass-card p-8 h-full border border-white/10 bg-white/5 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] flex flex-col group transition-all duration-500 hover:bg-white/10 hover:border-white/20">
       <div className="flex items-center gap-3 mb-8">
          <div className="p-2.5 bg-white/10 rounded-xl text-slate-300 border border-white/10 group-hover:bg-emerald-500/20 group-hover:text-emerald-400 group-hover:border-emerald-500/30 transition-all shadow-inner">
             <Activity size={18} />
          </div>
          <h3 className="text-sm font-semibold tracking-wide text-white drop-shadow-sm">Activity Feed</h3>
       </div>

       <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-6">
          <AnimatePresence mode="popLayout">
            {feed.map((item, i) => (
               <motion.div 
                 key={i} 
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 className="flex gap-4 group/item cursor-default"
               >
                  <div className={`w-10 h-10 rounded-[14px] flex items-center justify-center shrink-0 transition-all ${
                    item.type === 'WARNING' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40 shadow-[0_0_15px_rgba(244,63,94,0.15)]' :
                    item.type === 'FEEDBACK' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.15)]' :
                    'bg-white/10 text-slate-300 border border-white/20 shadow-inner'
                  }`}>
                     {React.cloneElement(item.icon, { size: 16 })}
                  </div>
                  <div className="space-y-1 min-w-0 flex-1">
                     <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-white tracking-tight drop-shadow-sm">{item.title}</h4>
                        <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">{item.time}</span>
                     </div>
                     <p className="text-xs text-slate-400 font-medium leading-relaxed line-clamp-2">
                        {item.desc}
                     </p>
                  </div>
                </motion.div>
            ))}
          </AnimatePresence>

          {feed.length === 0 && (
            <div className="py-12 flex flex-col items-center justify-center h-full text-center space-y-4">
               <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl shadow-inner border border-white/10 flex items-center justify-center text-slate-500">
                  <Activity size={24} />
               </div>
               <p className="text-sm font-medium text-slate-500">No recent activity</p>
            </div>
          )}
       </div>
    </div>
  );
};

export default InstitutionalPulse;
