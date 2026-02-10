import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './views/Dashboard';
import { ReturnsManager } from './views/ReturnsManager';
import { AdminSettings } from './views/AdminSettings';
import { ViewState, MaterialRecord } from './types';
import { Toaster } from 'react-hot-toast';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [records, setRecords] = useState<MaterialRecord[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await window.api.loadDatabase();
        setRecords(data || []);
      } catch (err) {
        console.error(err);
      }
    };

    loadData();
  }, []);

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      <Toaster position="bottom-right" />
      
      <Sidebar 
        currentView={currentView} 
        setView={setCurrentView} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-10 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            {currentView === 'dashboard' && <Dashboard records={records} />}
            {currentView === 'inventory' && (
              <ReturnsManager records={records} onSetRecords={setRecords} />
            )}
            {currentView === 'admin' && (
              <AdminSettings records={records} onSetRecords={setRecords} />
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
