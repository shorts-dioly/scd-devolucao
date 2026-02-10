
import React from 'react';
import { ViewState } from '../types';
import { NAV_ITEMS } from '../constants';

interface SidebarProps {
  currentView: ViewState;
  setView: (v: ViewState) => void;
  isOpen: boolean;
  setIsOpen: (o: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, isOpen, setIsOpen }) => {
  return (
    <aside 
      className={`transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] h-full flex flex-col bg-[#0f172a] text-slate-400 border-r border-slate-800/50 shadow-2xl z-20 print:hidden ${isOpen ? 'w-72' : 'w-24'}`}
    >
      <div className="p-8 flex items-center space-x-4 overflow-hidden">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex-shrink-0 flex items-center justify-center shadow-lg shadow-blue-500/20 rotate-3">
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <div className={`transition-all duration-500 ${isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
          <h1 className="font-black text-xl text-white tracking-tighter leading-none">SDA</h1>
          <p className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em]">Armas & Materiais</p>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-8">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as ViewState)}
            className={`w-full flex items-center p-4 rounded-2xl transition-all group relative overflow-hidden ${
              currentView === item.id 
                ? 'bg-blue-600/10 text-white' 
                : 'hover:bg-slate-800/50 hover:text-slate-200'
            }`}
          >
            {currentView === item.id && (
              <div className="absolute left-0 top-0 w-1 h-full bg-blue-500"></div>
            )}
            <svg className={`w-6 h-6 flex-shrink-0 transition-transform duration-300 ${currentView === item.id ? 'text-blue-500 scale-110' : 'group-hover:scale-110'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
            </svg>
            <span className={`ml-4 font-bold text-sm tracking-tight transition-all duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 w-0'}`}>
              {item.label}
            </span>
            {!isOpen && (
              <div className="absolute left-full ml-6 px-3 py-1 bg-slate-800 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                {item.label}
              </div>
            )}
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-800/50">
        <div className="flex items-center space-x-4 bg-slate-800/30 p-3 rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-slate-700 to-slate-600 flex-shrink-0 border-2 border-slate-700 flex items-center justify-center font-bold text-white text-xs">PC</div>
          {isOpen && (
            <div className="overflow-hidden">
              <p className="text-xs font-black text-white truncate uppercase tracking-wider">Agente Master</p>
              <p className="text-[10px] text-slate-500 font-bold truncate">Polícia Científica</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
