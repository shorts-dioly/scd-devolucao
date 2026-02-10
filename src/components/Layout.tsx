
import React from 'react';
import { TabType } from '../types';
import { CORPORATE_BLUE } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <header style={{ backgroundColor: CORPORATE_BLUE }} className="text-white shadow-md relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-white p-2 rounded-lg shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" style={{ color: CORPORATE_BLUE }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Gestão de Devoluções</h1>
              <p className="text-xs opacity-70 uppercase tracking-widest font-semibold">Integrado ao Google Sheets</p>
            </div>
          </div>
          
          <nav className="hidden md:flex space-x-4">
            <TabButton 
              label="Formulário" 
              active={activeTab === 'manual'} 
              onClick={() => setActiveTab('manual')} 
              icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />}
            />
            <TabButton 
              label="Importar CSV" 
              active={activeTab === 'csv'} 
              onClick={() => setActiveTab('csv')} 
              icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />}
            />
            <TabButton 
              label="Banco de Dados" 
              active={activeTab === 'history'} 
              onClick={() => setActiveTab('history')} 
              icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 1.105 4.477 2 10 2s10-.895 10-2V7M4 7c0 1.105 4.477 2 10 2s10-.895 10-2M4 7c0-1.105 4.477-2 10-2s10 .895 10 2m-10 4c4.477 0 8.268-.621 9.542-1.5M4.458 9.5C5.732 10.379 9.523 11 14 11" />}
            />
          </nav>
        </div>
      </header>

      {/* Mobile Navigation */}
      <div className="md:hidden flex bg-white border-b border-gray-200 sticky top-0 z-20">
        <button 
          onClick={() => setActiveTab('manual')}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-tighter border-b-2 text-center ${activeTab === 'manual' ? 'border-[#004a99] text-[#004a99]' : 'border-transparent text-gray-400'}`}
        >
          Formulário
        </button>
        <button 
          onClick={() => setActiveTab('csv')}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-tighter border-b-2 text-center ${activeTab === 'csv' ? 'border-[#004a99] text-[#004a99]' : 'border-transparent text-gray-400'}`}
        >
          CSV
        </button>
        <button 
          onClick={() => setActiveTab('history')}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-tighter border-b-2 text-center ${activeTab === 'history' ? 'border-[#004a99] text-[#004a99]' : 'border-transparent text-gray-400'}`}
        >
          Banco
        </button>
      </div>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-gray-100 border-t border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 space-y-2 md:space-y-0">
          <div>&copy; {new Date().getFullYear()} Sistema Institucional de Materiais.</div>
          <div className="flex items-center space-x-4">
            <span>Powered by Google Apps Script</span>
            <span className="text-gray-300">|</span>
            <span>Versão 2.1.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

interface TabButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
}

const TabButton: React.FC<TabButtonProps> = ({ label, active, onClick, icon }) => (
  <button
    onClick={onClick}
    className={`flex items-center px-4 py-2 rounded-lg transition-all duration-200 text-sm font-semibold ${
      active ? 'bg-white bg-opacity-20 shadow-sm' : 'hover:bg-white hover:bg-opacity-5 text-blue-100'
    }`}
  >
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      {icon}
    </svg>
    {label}
  </button>
);
