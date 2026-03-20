import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ActionTile = ({ to, title, subtitle, icon, highlightColor = "emerald", dark = false }) => {
  return (
    <Link 
      to={to}
      className={`glass-card p-10 flex flex-col justify-between relative overflow-hidden group hover:scale-[1.02] transition-all duration-500 h-full border border-white/10 bg-white/5 hover:bg-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]`}
    >
      <div className={`absolute -right-10 -top-10 w-64 h-64 blur-[80px] rounded-full transition-all duration-700 opacity-20 group-hover:opacity-60 group-hover:scale-150 pointer-events-none ${highlightColor === 'emerald' ? 'bg-emerald-500' : 'bg-indigo-500'}`}></div>
      
      <div className="relative z-10 space-y-6">
         <div className={`w-16 h-16 rounded-3xl flex items-center justify-center transition-all duration-500 bg-white/10 border border-white/10 shadow-inner group-hover:scale-110 ${highlightColor === 'emerald' ? 'group-hover:bg-emerald-500/20 group-hover:border-emerald-500/40 text-emerald-400' : 'group-hover:bg-indigo-500/20 group-hover:border-indigo-500/40 text-indigo-400'}`}>
            {React.cloneElement(icon, { size: 28, className: 'drop-shadow-[0_0_15px_currentColor]' })}
         </div>
         <div className="space-y-1">
            <h3 className={`text-2xl font-outfit font-bold tracking-tight leading-tight text-white drop-shadow-md`}>{title}</h3>
            <p className={`text-xs font-semibold tracking-wide text-slate-400 uppercase`}>
              {subtitle}
            </p>
         </div>
      </div>
      
      <div className="flex items-center justify-between relative z-10 mt-12">
         <div className="flex -space-x-4 opacity-50 group-hover:opacity-100 transition-opacity duration-500">
            {[1,2,3].map(i => (
              <div key={i} className={`w-12 h-12 rounded-2xl border-2 border-slate-900 bg-white/10 backdrop-blur-md flex items-center justify-center`}></div>
            ))}
         </div>
         <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-500 border ${highlightColor === 'emerald' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40 group-hover:bg-emerald-500 group-hover:text-white group-hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]' : 'bg-indigo-500/20 text-indigo-400 border-indigo-500/40 group-hover:bg-indigo-500 group-hover:text-white group-hover:shadow-[0_0_30px_rgba(99,102,241,0.5)]'}`}>
            <ArrowUpRight size={24} className="group-hover:rotate-45 transition-transform duration-500 drop-shadow-md" />
         </div>
      </div>
    </Link>
  );
};

export default ActionTile;
