import React from 'react';
import { MaterialRecord } from '../types';
import { toast } from 'react-hot-toast';

export const Dashboard: React.FC<{ records: MaterialRecord[] }> = ({ records }) => {
  const totalItems = records.length;
  const uniqueReps = new Set(records.map(r => r.rep)).size;
  
  const byRecipient = records.reduce((acc: any, curr) => {
    acc[curr.recipient] = (acc[curr.recipient] || 0) + 1;
    return acc;
  }, {});

  const byType = records.reduce((acc: any, curr) => {
    acc[curr.itemType] = (acc[curr.itemType] || 0) + 1;
    return acc;
  }, {});

  const handleGeneratePdf = async () => {
    if (records.length === 0) {
      toast.error('Não há dados para gerar o relatório.');
      return;
    }

    try {
      const filePath = await window.api.generatePdf(records);
      toast.success(`Relatório PDF gerado com sucesso.`);
      console.log('PDF salvo em:', filePath);
    } catch (err) {
      console.error(err);
      toast.error('Erro ao gerar relatório PDF.');
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* HEADER */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 pb-8">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">
            Painel de Controle SDA
          </h2>
          <p className="text-slate-500 mt-2 font-medium flex items-center">
            <span className="w-2 h-2 bg-blue-600 rounded-full mr-2 animate-pulse"></span>
            Monitoramento tático de devoluções e arsenal
          </p>
        </div>

        <button 
          onClick={handleGeneratePdf}
          className="bg-[#0f172a] text-white px-10 py-4 rounded-2xl font-black flex items-center hover:bg-blue-700 transition-all shadow-xl hover:-translate-y-1 active:scale-95"
        >
          <svg className="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
              d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
            />
          </svg>
          GERAR RELATÓRIO PDF
        </button>
      </header>

      {/* MÉTRICAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard label="Materiais Totais" value={totalItems} sub="Itens em Inventário" color="blue" />
        <MetricCard label="Processos (REP)" value={uniqueReps} sub="Casos Registrados" color="slate" />
        <MetricCard label="Instituições" value={Object.keys(byRecipient).length} sub="Destinos Vinculados" color="emerald" />
        <MetricCard label="Status Base" value="OK" sub="Integridade Local" color="indigo" />
      </div>
    </div>
  );
};

const MetricCard = ({ label, value, sub, color }: any) => {
  const styles: any = {
    blue: 'bg-blue-50 border-blue-100 text-blue-700',
    slate: 'bg-slate-50 border-slate-100 text-slate-700',
    indigo: 'bg-indigo-50 border-indigo-100 text-indigo-700',
    emerald: 'bg-emerald-50 border-emerald-100 text-emerald-700'
  };

  return (
    <div className={`p-8 rounded-[40px] border ${styles[color]} shadow-xl`}>
      <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-3">{label}</p>
      <p className="text-5xl font-black mb-2 tracking-tighter">{value}</p>
      <p className="text-xs font-bold opacity-70 uppercase tracking-tight">{sub}</p>
    </div>
  );
};
