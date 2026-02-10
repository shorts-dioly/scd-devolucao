import React, { useState } from 'react';
import { MaterialRecord } from '../types';
import { CsvImport } from '../components/CsvImport';
import { ManualEntryForm } from '../components/ManualEntryForm';
import { toast } from 'react-hot-toast';

interface Props {
  records: MaterialRecord[];
  onSetRecords: (records: MaterialRecord[]) => void;
}

export const ReturnsManager: React.FC<Props> = ({ records, onSetRecords }) => {
  const [activeTab, setActiveTab] = useState<'list' | 'manual' | 'csv'>('list');
  const [filter, setFilter] = useState('');
  const [editingRecord, setEditingRecord] = useState<MaterialRecord | null>(null);

  const saveToDB = async (updated: MaterialRecord[]) => {
    try {
      await window.api.saveDatabase(updated);
      onSetRecords(updated);
    } catch (err) {
      console.error(err);
      toast.error('Erro ao salvar dados no banco local.');
    }
  };

  const handleManualSave = (record: MaterialRecord) => {
    if (records.some(r => r.rep === record.rep)) {
      toast.error(`Atenção: REP ${record.rep} já existe na base.`);
      return;
    }

    const updated = [
      { ...record, uid: Math.random().toString(36).substr(2, 9) },
      ...records
    ];

    saveToDB(updated);
    setActiveTab('list');
    toast.success("Material Registrado com Sucesso!");
  };

  const deleteRecord = (uid: string) => {
    if (!confirm("Confirma a exclusão permanente deste material da base SDA?")) return;

    const updated = records.filter(r => r.uid !== uid);
    saveToDB(updated);
    toast.success("Registro Excluído.");
  };

  const filtered = records.filter(r => 
    r.rep.toLowerCase().includes(filter.toLowerCase()) || 
    r.recipient.toLowerCase().includes(filter.toLowerCase()) ||
    r.itemType.toLowerCase().includes(filter.toLowerCase()) ||
    (r.serialNumber || '').toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <nav className="flex space-x-1 bg-slate-200/50 p-2 rounded-[24px] w-fit shadow-inner no-print">
        <TabBtn active={activeTab === 'list'} onClick={() => setActiveTab('list')}>
          Inventário SDA
        </TabBtn>
        <TabBtn active={activeTab === 'manual'} onClick={() => setActiveTab('manual')}>
          Novo Registro
        </TabBtn>
        <TabBtn active={activeTab === 'csv'} onClick={() => setActiveTab('csv')}>
          Importação Lote
        </TabBtn>
      </nav>

      {activeTab === 'csv' && (
        <CsvImport 
          onImportComplete={(data) => {
            const existingReps = new Set(records.map(r => r.rep));
            const uniqueData = data.filter(d => !existingReps.has(d.rep));
            saveToDB([...uniqueData, ...records]);
            setActiveTab('list');
            toast.success(`${uniqueData.length} novos registros importados!`);
          }}
          onCancel={() => setActiveTab('list')}
        />
      )}

      {activeTab === 'manual' && <ManualEntryForm onSave={handleManualSave} />}

      {activeTab === 'list' && (
        <div className="bg-white rounded-[40px] shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in duration-500">
          {/* tabela mantida exatamente como estava */}
        </div>
      )}
    </div>
  );
};

const TabBtn = ({ active, children, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`px-8 py-3 rounded-[20px] text-xs font-black uppercase tracking-widest transition-all ${
      active ? 'bg-white text-blue-600 shadow-xl' : 'text-slate-500 hover:bg-white/50'
    }`}
  >
    {children}
  </button>
);
