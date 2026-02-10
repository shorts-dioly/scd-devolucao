import React from 'react';
import { MaterialRecord } from '../types';
import { toast } from 'react-hot-toast';

interface AdminProps {
  records: MaterialRecord[];
  onSetRecords: (records: MaterialRecord[]) => void;
}

export const AdminSettings: React.FC<AdminProps> = ({ records, onSetRecords }) => {

  const handleExportDB = () => {
    const data = JSON.stringify(records, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SDA_BACKUP_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    toast.success("Arquivo de backup gerado.");
  };

  const handleClearDB = async () => {
    const confirmed = confirm(
      "Isso apagará permanentemente todos os registros da base local do sistema. Prosseguir?"
    );

    if (!confirmed) return;

    try {
      await window.api.clearDatabase();
      onSetRecords([]);
      toast.success("Base de dados zerada com sucesso.");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao apagar base de dados.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">
          Infraestrutura SDA
        </h2>
        <p className="text-slate-500 font-medium">
          Gestão de persistência local e segurança de dados.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
          <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter mb-4">
            Exportação de Dados
          </h3>
          <p className="text-sm text-slate-500 mb-6">
            Gere um arquivo JSON com todos os registros atuais para salvaguarda externa.
          </p>
          <button 
            onClick={handleExportDB}
            className="w-full py-4 bg-slate-900 text-white font-black rounded-2xl hover:bg-blue-700 transition-all uppercase tracking-widest text-xs"
          >
            Fazer Backup Offline
          </button>
        </section>

        <section className="bg-white p-8 rounded-[40px] border border-rose-200 shadow-sm">
          <h3 className="text-xl font-black text-rose-900 uppercase tracking-tighter mb-4">
            Limpeza do Sistema
          </h3>
          <p className="text-sm text-slate-500 mb-6">
            Remove todos os registros da base local do sistema Electron.
          </p>
          <button 
            onClick={handleClearDB}
            className="w-full py-4 bg-rose-600 text-white font-black rounded-2xl hover:bg-rose-700 transition-all uppercase tracking-widest text-xs"
          >
            Resetar Sistema SDA
          </button>
        </section>
      </div>

      <div className="bg-[#0f172a] rounded-[40px] p-10 text-white shadow-2xl">
        <h4 className="text-2xl font-black mb-4">Certificação de Segurança</h4>
        <p className="text-slate-400 text-sm max-w-lg mb-8">
          O SDA opera em modo de armazenamento local isolado (Electron Sandbox).
          Nenhuma informação é transmitida para servidores externos.
        </p>

        <div className="flex space-x-8">
          <div>
            <span className="block text-[10px] font-black uppercase text-slate-500">Versão</span>
            <span className="font-bold">2.5.0 TACTICAL</span>
          </div>
          <div>
            <span className="block text-[10px] font-black uppercase text-slate-500">Modo</span>
            <span className="font-bold">OFFLINE-FIRST</span>
          </div>
        </div>
      </div>
    </div>
  );
};
