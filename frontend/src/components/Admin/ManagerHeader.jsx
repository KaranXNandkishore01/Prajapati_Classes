import React from 'react';
import { Search, Plus } from 'lucide-react';

const ManagerHeader = ({ 
  badge, 
  title, 
  description, 
  searchTerm, 
  setSearchTerm, 
  onAddClick, 
  addButtonLabel = "Add Item" 
}) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-10">
      <div className="space-y-2">
         <div className="flex items-center gap-3">
            <div className="px-3 py-1 bg-slate-900 text-white text-xs font-semibold rounded-lg shadow-sm">
              {badge}
            </div>
         </div>
         <h2 className="text-3xl font-bold text-slate-900 tracking-tight leading-none">{title}</h2>
         <p className="text-slate-500 text-sm font-medium">{description}</p>
      </div>
      
      <div className="flex items-center gap-4 w-full md:w-auto">
         {setSearchTerm !== undefined && (
           <div className="relative flex-1 md:w-72 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-slate-900 transition-colors" size={16} />
               <input 
                 type="text" 
                 placeholder="Search entries..."
                 className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-medium outline-none focus:border-slate-400 transition-all placeholder:text-slate-400 shadow-sm"
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
               />
            </div>
          )}
          
          {onAddClick && (
            <button 
              onClick={onAddClick}
              className="flex-shrink-0 flex items-center gap-2 px-5 py-3 bg-slate-900 text-white rounded-xl font-medium text-sm hover:bg-slate-800 transition-all shadow-md active:scale-95"
            >
              <Plus size={18} />
              {addButtonLabel}
            </button>
          )}
      </div>
    </div>
  );
};

export default ManagerHeader;
